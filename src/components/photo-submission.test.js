import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  saveQueuedPhoto: vi.fn(),
  saveQueuedPhotos: vi.fn(),
  listQueuedPhotos: vi.fn(),
  deleteQueuedPhotos: vi.fn(),
  commitSubmission: vi.fn(),
  listSubmissions: vi.fn(),
  loadActiveSubmissionPhotos: vi.fn(),
  loadPublishedPhotosNear: vi.fn(),
  resolveBatchRequestId: vi.fn(),
  selectSubmissionBatch: vi.fn(),
  githubSubmit: vi.fn(),
  renderCleanJpeg: vi.fn(),
  suggestFileName: vi.fn(),
  validateBeforeSave: vi.fn()
}));

vi.mock('../services/photo-queue.js', () => ({
  saveQueuedPhoto: mocks.saveQueuedPhoto,
  saveQueuedPhotos: mocks.saveQueuedPhotos,
  listQueuedPhotos: mocks.listQueuedPhotos,
  deleteQueuedPhotos: mocks.deleteQueuedPhotos,
  commitSubmission: mocks.commitSubmission,
  listSubmissions: mocks.listSubmissions
}));

vi.mock('../services/photo-limits.js', () => ({
  batchRequestKey: (repo, photos) => `${repo}\n${photos.map((photo) => `${photo.id}:${photo.sha}`).sort().join(',')}`,
  excludePublishedSubmissionPhotos: (photos) => photos,
  loadActiveSubmissionPhotos: mocks.loadActiveSubmissionPhotos,
  loadPublishedPhotosNear: mocks.loadPublishedPhotosNear,
  resolveBatchRequestId: mocks.resolveBatchRequestId,
  selectSubmissionBatch: mocks.selectSubmissionBatch
}));

vi.mock('../vendor/open-object-photos/redact/core.js', () => ({
  CHECKLIST_DE: [{ id: 'object' }, { id: 'persons' }, { id: 'plates' }, { id: 'addresses' }],
  countAtObject: () => 0,
  objectLimitMessage: () => null,
  suggestFileName: mocks.suggestFileName,
  validateBeforeSave: mocks.validateBeforeSave
}));

vi.mock('../vendor/open-object-photos/redact/browser.js', () => ({
  renderCleanJpeg: mocks.renderCleanJpeg
}));

vi.mock('../vendor/open-object-photos/redact/github.js', () => ({
  submitPhotos: mocks.githubSubmit
}));

import {
  calculatePhotoFitScale,
  editAndQueuePhoto,
  localizeSubmissionError,
  localizeSubmissionProgress
} from './photo-submission.js';

const bitmap = { width: 960, height: 1280, close: vi.fn() };
const location = { lat: 49.5, lng: 11.3, accuracy: 3, bearingDeg: null };

function prepareEditor() {
  const element = document.createElement('div');
  document.body.append(element);
  Object.defineProperty(element, 'clientWidth', { configurable: true, value: 390 });
  Object.defineProperty(element, 'clientHeight', { configurable: true, value: 844 });
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function getBounds() {
    if (this.id === 'photo-canvas-viewport') return { width: 350, height: 321, left: 0, top: 0, right: 350, bottom: 321 };
    if (this.id === 'photo-redact-canvas') return { width: 960, height: 1280, left: 0, top: 0, right: 960, bottom: 1280 };
    return { width: 390, height: 844, left: 0, top: 0, right: 390, bottom: 844 };
  });
  return element;
}

function completeChecklist(element) {
  element.querySelectorAll('.photo-check').forEach((input) => { input.checked = true; });
  element.querySelector('#photo-rights').checked = true;
}

async function openEditor(element, options = {}) {
  await editAndQueuePhoto(element, {
    bitmap,
    location,
    kind: 'fire_hydrant',
    capturedAt: new Date('2026-12-08T10:00:00Z'),
    onBack: vi.fn(),
    onDone: vi.fn(),
    ...options
  });
}

describe('photo submission UI', () => {
  beforeEach(() => {
    localStorage.clear();
    localStorage.setItem('ofm-photos-repo', 'owner/photos');
    localStorage.setItem('ofm-photos-token', `github_pat_${'A'.repeat(40)}`);
    vi.stubGlobal('crypto', {
      subtle: { digest: vi.fn(async () => new Uint8Array(32).buffer) },
      randomUUID: () => 'photo-id',
      getRandomValues: (array) => array.fill(1)
    });
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
      drawImage: vi.fn(),
      fillRect: vi.fn(),
      fillStyle: '#000'
    });
    mocks.saveQueuedPhoto.mockResolvedValue(undefined);
    mocks.saveQueuedPhotos.mockResolvedValue(undefined);
    mocks.listQueuedPhotos.mockResolvedValue([]);
    mocks.deleteQueuedPhotos.mockResolvedValue(undefined);
    mocks.commitSubmission.mockImplementation(async (_, result) => ({ closed: result.state === 'closed' && !result.merged }));
    mocks.listSubmissions.mockResolvedValue([]);
    mocks.loadActiveSubmissionPhotos.mockResolvedValue([]);
    mocks.loadPublishedPhotosNear.mockResolvedValue([]);
    mocks.resolveBatchRequestId.mockImplementation(async (photos, newAttempt, makeStable, makeNew) => photos.find((photo) => photo.retryRequestId)?.retryRequestId || (newAttempt ? makeNew() : makeStable()));
    mocks.selectSubmissionBatch.mockImplementation((photos) => photos);
    mocks.renderCleanJpeg.mockImplementation(async (_bitmap, rects) => ({ bytes: new Uint8Array([255, 216, rects.length]) }));
    mocks.suggestFileName.mockReturnValue('hydrant.jpg');
    mocks.validateBeforeSave.mockReturnValue([]);
    mocks.githubSubmit.mockReset();
  });

  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('fits the whole image inside the actual viewport dimensions', () => {
    const scale = calculatePhotoFitScale(960, 1280, 350, 321);
    expect(960 * scale).toBeLessThanOrEqual(334);
    expect(1280 * scale).toBeLessThanOrEqual(305);
    expect(calculatePhotoFitScale(1280, 960, 700, 500)).toBeLessThanOrEqual(1);
  });

  it('sizes the canvas to the rendered viewport so the top edge remains reachable', async () => {
    const element = prepareEditor();
    await openEditor(element);
    const canvas = element.querySelector('#photo-redact-canvas');
    const viewport = element.querySelector('#photo-canvas-viewport');
    expect(Number.parseFloat(canvas.style.width)).toBeLessThanOrEqual(viewport.getBoundingClientRect().width - 16);
    expect(Number.parseFloat(canvas.style.height)).toBeLessThanOrEqual(viewport.getBoundingClientRect().height - 16);
  });

  it('shows a redaction preview while dragging and supports a separate pan mode', async () => {
    const element = prepareEditor();
    await openEditor(element);
    const canvas = element.querySelector('#photo-redact-canvas');
    const context = canvas.getContext('2d');
    const setPointerCapture = vi.fn();
    canvas.setPointerCapture = setPointerCapture;

    canvas.onpointerdown({ clientX: 10, clientY: 12, pointerId: 1 });
    canvas.onpointermove({ clientX: 40, clientY: 52, pointerId: 1 });
    expect(context.fillRect).toHaveBeenCalledWith(10, 12, 30, 40);
    canvas.onpointerup({ clientX: 40, clientY: 52, pointerId: 1 });
    expect(mocks.renderCleanJpeg).not.toHaveBeenCalled();

    const panToggle = element.querySelector('#photo-pan-toggle');
    panToggle.onclick({ currentTarget: panToggle });
    expect(panToggle.getAttribute('aria-pressed')).toBe('true');
    expect(canvas.style.touchAction).toBe('auto');
    expect(setPointerCapture).toHaveBeenCalledOnce();
    expect(panToggle.querySelector('.photo-tool-active-indicator')).not.toBeNull();
  });

  it('uses a single accessible toggle for zoom and fit', async () => {
    const element = prepareEditor();
    await openEditor(element);
    const zoomToggle = element.querySelector('#photo-zoom-toggle');
    expect(zoomToggle.getAttribute('aria-label')).toBe('Toggle zoom');
    expect(zoomToggle.getAttribute('aria-pressed')).toBe('false');

    zoomToggle.click();
    expect(zoomToggle.getAttribute('aria-pressed')).toBe('true');
    expect(zoomToggle.querySelector('.photo-tool-active-indicator')).not.toBeNull();
    expect(zoomToggle.querySelector('.hj-icon')).not.toBeNull();

    zoomToggle.click();
    expect(zoomToggle.getAttribute('aria-pressed')).toBe('false');
  });

  it('saves a cleaned photo to the collection', async () => {
    const element = prepareEditor();
    await openEditor(element);
    completeChecklist(element);
    await element.querySelector('#photo-queue-save').onclick();

    expect(mocks.renderCleanJpeg).toHaveBeenCalledOnce();
    expect(mocks.saveQueuedPhoto).toHaveBeenCalledOnce();
    expect(mocks.githubSubmit).not.toHaveBeenCalled();
    expect(element.querySelector('#photo-edit-status').textContent).toBe('The cleaned photo is saved in your collection.');
  });

  it('submits one photo, records the PR and removes the queued copy on success', async () => {
    const element = prepareEditor();
    await openEditor(element);
    completeChecklist(element);
    mocks.githubSubmit.mockImplementation(async (options) => {
      options.progress('Verbinde mit GitHub …');
      expect(element.querySelector('#photo-edit-status').textContent).toBe('Connecting to GitHub …');
      await options.beforeUpload();
      return { added: ['hydrant.jpg'], number: 42, url: 'https://github.com/owner/photos/pull/42', state: 'open', merged: false };
    });

    await element.querySelector('#photo-direct-save').onclick();

    expect(mocks.githubSubmit).toHaveBeenCalledOnce();
    expect(mocks.commitSubmission).toHaveBeenCalledWith([expect.objectContaining({ id: 'photo-id' })],
      expect.objectContaining({ number: 42, added: ['hydrant.jpg'] }), expect.any(String));
    expect(element.querySelector('#photo-done')).not.toBeNull();
    expect(element.querySelector('#photo-edit-status').textContent).toBe('Submitted as pull request #42.');
  });

  it('keeps a direct submission in the collection when its PR is closed', async () => {
    const element = prepareEditor();
    await openEditor(element);
    completeChecklist(element);
    mocks.githubSubmit.mockResolvedValue({ added: ['hydrant.jpg'], number: 43, url: 'https://github.com/owner/photos/pull/43', state: 'closed', merged: false });

    await element.querySelector('#photo-direct-save').onclick();

    expect(mocks.deleteQueuedPhotos).not.toHaveBeenCalled();
    expect(mocks.commitSubmission).toHaveBeenCalledWith(expect.any(Array),
      expect.objectContaining({ state: 'closed', merged: false }), expect.any(String));
    expect(element.querySelector('#photo-edit-status').textContent).toContain('#43');
  });

  it('localizes GitHub errors and keeps a failed photo queued', async () => {
    const element = prepareEditor();
    await openEditor(element);
    completeChecklist(element);
    mocks.githubSubmit.mockRejectedValue(Object.assign(new Error('German upstream message'), { tokenInvalid: true }));

    await element.querySelector('#photo-direct-save').onclick();

    expect(element.querySelector('#photo-edit-status').textContent).toContain('The GitHub token is invalid or expired.');
    expect(mocks.saveQueuedPhoto).toHaveBeenCalledTimes(1);
    expect(mocks.saveQueuedPhoto).toHaveBeenCalledWith(expect.objectContaining({ retryRequestId: expect.any(String) }));
    expect(mocks.commitSubmission).not.toHaveBeenCalled();
    expect(element.querySelector('#photo-direct-save')).toBeNull();
    expect(mocks.deleteQueuedPhotos).not.toHaveBeenCalled();
    expect(localizeSubmissionError(new Error('GitHub meldet Fehler 403'))).toHaveProperty('message', expect.stringContaining('No access'));
  });

  it('keeps the offline receipt until the user finishes and never uploads', async () => {
    const element = prepareEditor();
    const onDone = vi.fn();
    await openEditor(element, { onDone });
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    completeChecklist(element);
    await element.querySelector('#photo-direct-save').onclick();
    expect(mocks.githubSubmit).not.toHaveBeenCalled();
    expect(mocks.saveQueuedPhoto.mock.calls[0][0]).not.toHaveProperty('retryRequestId');
    expect(element.textContent).toContain('Saved on this device only');
    expect(element.textContent).toContain('owner/photos');
    expect(onDone).not.toHaveBeenCalled();
    element.querySelector('#photo-done').click();
    expect(onDone).toHaveBeenCalledOnce();
  });

  it('does not silently change the target after a photo was opened', async () => {
    const element = prepareEditor();
    await openEditor(element);
    completeChecklist(element);
    localStorage.setItem('ofm-photos-repo', 'other/photos');
    await element.querySelector('#photo-direct-save').onclick();
    expect(mocks.saveQueuedPhoto).not.toHaveBeenCalled();
    expect(mocks.githubSubmit).not.toHaveBeenCalled();
  });

  it('saves before offering a fresh sign-in and never submits automatically', async () => {
    localStorage.setItem('ofm-photos-repo', 'ff-rollhofen/fotos-quelle');
    localStorage.removeItem('ofm-photos-token');
    const element = prepareEditor();
    const onConnect = vi.fn();
    await openEditor(element, { onConnect });
    completeChecklist(element);
    await element.querySelector('#photo-direct-save').onclick();
    expect(mocks.saveQueuedPhoto).toHaveBeenCalledOnce();
    expect(element.textContent).toContain('Not connected to GitHub');
    element.querySelector('#photo-reconnect').click();
    expect(onConnect).toHaveBeenCalledOnce();
    expect(mocks.githubSubmit).not.toHaveBeenCalled();
  });

  it('uses localized submission progress labels for non-German users', () => {
    expect(localizeSubmissionProgress('Lade Fotos hoch: 2 von 5 …')).toBe('Uploading photos: 2 of 5 …');
    expect(localizeSubmissionProgress('Lege Pull Request an …')).toBe('Creating pull request …');
  });
});
