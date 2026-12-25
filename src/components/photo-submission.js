import { beginPhotoLogin, cancelPhotoLogin, checkPhotoAccess, checkPhotoDirectory, clearLogin, photoSessionExpiry, photoToken, supportsPhotoLogin } from '../services/photo-login.js';
import { initSetup, renderSetup, PHOTO_REGISTRY } from './photo-setup.js';
import { saveQueuedPhoto, saveQueuedPhotos, listQueuedPhotos, deleteQueuedPhotos, commitSubmission, listSubmissions } from '../services/photo-queue.js';
import { batchRequestKey, excludePublishedSubmissionPhotos, loadActiveSubmissionPhotos, loadPublishedPhotosNear, resolveBatchRequestId, selectSubmissionBatch } from '../services/photo-limits.js';
import { PhotoReader } from '../vendor/open-object-photos/reader/index.js';
import { CONSTANTS } from '../constants.js';
import { lang, t } from '../services/i18n.js';
import { icon } from './icons.js';

const REPO_KEY = 'ofm-photos-repo';
const TOKEN_KEY = 'ofm-photos-token';
const MODE_KEY = 'ofm-photos-mode';
let expiryTimer;

export function calculatePhotoFitScale(imageWidth, imageHeight, viewportWidth, viewportHeight, padding = 16) {
  if (![imageWidth, imageHeight, viewportWidth, viewportHeight].every(Number.isFinite) || imageWidth <= 0 || imageHeight <= 0) return 0;
  const width = Math.max(0, viewportWidth - padding);
  const height = Math.max(0, viewportHeight - padding);
  if (!width || !height) return 0;
  return Math.min(width / imageWidth, height / imageHeight, 1);
}

export function localizeSubmissionProgress(message) {
  if (message.startsWith('Verbinde mit GitHub')) return t('photos.progress.connecting');
  const resumed = message.match(/^Einreichung #([0-9]+) wiedergefunden/);
  if (resumed) return t('photos.progress.resuming').replace('{number}', resumed[1]);
  const upload = message.match(/^Lade Fotos hoch: ([0-9]+) von ([0-9]+)/);
  if (upload) return t('photos.progress.uploading').replace('{done}', upload[1]).replace('{total}', upload[2]);
  if (message.startsWith('Lege Zweig an')) return t('photos.progress.creatingBranch');
  if (message.startsWith('Setze vorhandenen Einreichungszweig fort')) return t('photos.progress.resumingBranch');
  if (message.startsWith('Lege Pull Request an')) return t('photos.progress.creatingRequest');
  return t('photos.progress.working');
}

export function localizeSubmissionError(error) {
  if (error?.appLocalized) return error;
  if (error?.tokenInvalid || error?.status === 401) return new Error(t('photos.submitTokenExpired'));
  const message = String(error?.message || '').toLowerCase();
  if (/403|404|kein zugriff|keine rechte/.test(message)) return new Error(t('photos.noAccess'));
  if (/rate limit|zu viele anfragen|bremst gerade/.test(message)) return new Error(t('photos.rateLimited'));
  if (/keine verbindung|netz prüfen|network/.test(message)) return new Error(t('photos.submitNetworkError'));
  return new Error(t('photos.submitFailed'));
}

async function submitPhotos(options) {
  const { submitPhotos: submit } = await import('../vendor/open-object-photos/redact/github.js');
  try {
    return await submit({
      ...options,
      progress: (message) => options.progress?.(localizeSubmissionProgress(message)),
      beforeUpload: async () => {
        try {
          return await options.beforeUpload?.();
        } catch (error) {
          throw Object.assign(new Error(error?.message || String(error)), { appLocalized: true });
        }
      }
    });
  } catch (error) {
    if ((error?.tokenInvalid || error?.status === 401) && options.token?.startsWith('ghu_') && photoToken() === options.token) {
      clearLogin();
      throw new Error(t('photos.githubLogin'), { cause: error });
    }
    throw localizeSubmissionError(error);
  }
}

async function sha256(bytes) {
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function requestIdFor(repo, photos) {
  return (await sha256(new TextEncoder().encode(batchRequestKey(repo, photos)))).slice(0, 40);
}

function newRequestId() {
  return [...crypto.getRandomValues(new Uint8Array(20))].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function clearPhotoSettings() {
  clearTimeout(expiryTimer);
  clearLogin();
  for (const key of [TOKEN_KEY, REPO_KEY, MODE_KEY, 'ofm-photos-enabled']) localStorage.removeItem(key);
}

export function renderPhotoSettings() {
  if (!CONSTANTS.PHOTO_SUBMIT_ENABLED) return '';
  return `<section class="hj-card w-full max-w-sm p-5 mt-5 text-left" aria-labelledby="photo-settings-title">
    <h2 id="photo-settings-title" class="hj-wordmark text-xl mb-3">${t('photos.title')}</h2>
    <a class="text-xs underline text-ivory/70 inline-block mb-4" href="${lang === 'de' ? '/help/photos/' : '/help/en/photos/'}">${t('photos.help')}</a>
    <div id="photo-overview" class="mb-4 rounded-xl p-3 bg-white/5 break-words" hidden>
      <strong id="photo-progress" role="status"></strong>
      <p id="photo-current" class="text-sm mt-1"></p>
      <button id="photo-check" type="button" class="text-sm underline mt-2 py-2" hidden>${t('photos.checkConnection')}</button>
      <p id="photo-directory" class="text-sm mt-1" role="status"></p>
    </div>
    <p id="photo-login-message" role="status" class="mb-3 rounded-xl p-3 bg-white/5 text-sm" hidden></p>
    ${renderSetup()}
    <label class="flex items-start gap-3 text-sm mb-4"><input id="photo-enabled" type="checkbox" class="mt-1"><span>${t('photos.enabled')}</span></label>
    <div id="photo-settings-fields" hidden>
    <div id="photo-manual">
    <label class="block text-sm mb-1" for="photo-repo">${t('photos.repo')}</label>
    <input id="photo-repo" class="hj-input w-full mb-1" autocomplete="url">
    <p class="text-xs text-ivory/45 mb-3">${t('photos.repoExample')}</p>
    </div>
    <button id="photo-login" type="button" class="hj-btn hj-btn-light w-full mb-3" hidden>${t('photos.githubLogin')}</button>
    <div id="photo-access">
    <label class="block text-sm mb-1" for="photo-token">${t('photos.pasteToken')}</label>
    <input id="photo-token" class="hj-input w-full mb-3" type="password" autocomplete="off">
    <button id="photo-save-settings" class="hj-btn hj-btn-light w-full">${t('photos.saveSettings')}</button>
    <div class="mt-4">
    <p class="text-xs text-ivory/55 mb-3">${t('photos.tokenHelp')}</p>
    <a id="photo-token-link" class="hj-btn hj-btn-ghost w-full mb-3" target="_blank" rel="noopener noreferrer" href="https://github.com/settings/personal-access-tokens/new?name=Hydrantenj%C3%A4ger%20Fotos&expires_in=366&contents=write&pull_requests=write">${t('photos.createToken')}</a>
    </div>
    </div>
    <p id="photo-settings-status" class="mt-3 text-sm" role="status" aria-live="polite"></p>
    <div id="photo-connected" hidden>
    <button id="photo-token-delete" class="text-xs text-ivory/55 underline mt-2">${t('photos.deleteToken')}</button>
    </div>
    <label class="block text-sm mt-4" for="photo-mode">${t('photos.preferredAction')}</label>
    <select id="photo-mode" class="hj-input w-full"><option value="queue">${t('photos.save')}</option><option value="direct">${t('photos.submit')}</option></select>
    <button id="photo-queue-open" class="hj-btn hj-btn-ghost w-full mt-4">${t('photos.openQueue')}</button>
    </div>
    <div id="photo-reset-row" class="mt-5" hidden>
      <button id="photo-reset" type="button" class="hj-btn hj-btn-ghost w-full">${t('photos.reset')}</button>
      <p id="photo-reset-error" role="alert" class="text-sm"></p>
    </div>
  </section>`;
}

export function initPhotoSettings(element, onOpenQueue) {
  if (!CONSTANTS.PHOTO_SUBMIT_ENABLED) return;
  const repoInput = element.querySelector('#photo-repo');
  const tokenInput = element.querySelector('#photo-token');
  const modeInput = element.querySelector('#photo-mode');
  const status = element.querySelector('#photo-settings-status');
  const enabledInput = element.querySelector('#photo-enabled');
  const fields = element.querySelector('#photo-settings-fields');
  const resetError = element.querySelector('#photo-reset-error');
  const login = element.querySelector('#photo-login');
  const message = element.querySelector('#photo-login-message');
  const progress = element.querySelector('#photo-progress');
  const disconnect = element.querySelector('#photo-token-delete');
  const check = element.querySelector('#photo-check');
  const directory = element.querySelector('#photo-directory');
  let revision = 0;
  check.onclick = async () => {
    const target = localStorage.getItem(REPO_KEY)?.toLowerCase();
    if (!target || !supportsPhotoLogin()) return;
    refreshSetup();
    const current = revision;
    check.disabled = true;
    directory.textContent = t('photos.checkSetup');
    const reader = new PhotoReader({ registryUrl: PHOTO_REGISTRY, sourceRepo: target });
    const result = await checkPhotoDirectory(reader, target);
    if (!check.isConnected || revision !== current || !supportsPhotoLogin()) return;
    directory.textContent = t('photos.' + result);
    check.disabled = false;
  };
  login.onclick = async () => {
    message.hidden = true;
    try { await beginPhotoLogin(); }
    catch {
      message.hidden = false;
      message.textContent = t('photos.loginFailed');
      message.scrollIntoView({ block: 'center' });
    }
  };
  function renderConnection(result) {
    const verified = result === 'configured';
    progress.textContent = (verified ? '✓ ' : '') + t('photos.' + (verified ? 'githubConnected' : result));
    progress.className = verified ? 'text-green-400' : 'text-amber-300';
    login.hidden = (verified && !localStorage.getItem(TOKEN_KEY)) || result === 'progress.connecting';
  }
  function refreshSetup(verified = false) {
    const current = ++revision;
    clearTimeout(expiryTimer);
    const repo = localStorage.getItem(REPO_KEY);
    const token = repo && photoToken();
    const connected = Boolean(token);
    const pilot = supportsPhotoLogin();
    check.hidden = !pilot;
    check.disabled = false;
    directory.textContent = '';
    disconnect.textContent = pilot ? t('photos.disconnectGithub') : t('photos.deleteToken');
    login.hidden = true;
    if (pilot) {
      renderConnection(!connected ? 'disconnected' : verified ? 'configured' : 'progress.connecting');
      if (connected && enabledInput.checked && !verified) {
        void checkPhotoAccess(token).then(result => {
          if (current !== revision || !progress.isConnected || !supportsPhotoLogin()) return;
          if (photoToken() !== token) return refreshSetup();
          renderConnection(result);
        });
      }
      const until = photoSessionExpiry();
      if (until) expiryTimer = setTimeout(() => {
        if (progress.isConnected) refreshSetup();
      }, Math.max(0, until - Date.now()));
    } else {
      progress.textContent = connected ? '✓ ' + t('photos.configured') : t('photos.pasteToken');
      progress.className = connected ? 'text-green-400' : 'text-amber-300';
    }
    element.querySelector('#photo-current').textContent = repo || '';
    element.querySelector('#photo-overview').hidden = !repo || !enabledInput.checked;
    element.querySelector('#photo-import').hidden = Boolean(repo);
    element.querySelector('#photo-manual').hidden = Boolean(repo);
    element.querySelector('#photo-access').hidden = pilot || connected;
    element.querySelector('#photo-connected').hidden = !connected;
    element.querySelector('#photo-reset-row').hidden = !repo && !enabledInput.checked;
    resetError.textContent = '';
  }
  message.addEventListener('photo-verified', () => {
    message.hidden = true;
    status.textContent = '';
    tokenInput.value = '';
    refreshSetup(true);
  });
  message.addEventListener('photo-refresh', () => {
    if (supportsPhotoLogin()) refreshSetup();
  });
  enabledInput.checked = localStorage.getItem('ofm-photos-enabled') === 'true';
  fields.hidden = !enabledInput.checked;
  enabledInput.onchange = () => {
    localStorage.setItem('ofm-photos-enabled', String(enabledInput.checked));
    message.hidden = true;
    if (!enabledInput.checked) cancelPhotoLogin();
    fields.hidden = !enabledInput.checked;
    refreshSetup();
    if (enabledInput.checked) void updateTokenLink();
  };
  repoInput.value = localStorage.getItem(REPO_KEY) || '';
  modeInput.value = localStorage.getItem(MODE_KEY) || 'queue';
  element.querySelector('#photo-save-settings').onclick = async () => {
    const repo = repoInput.value.trim();
    const token = tokenInput.value.trim();
    const [{ parseRepo }, { parseToken }] = await Promise.all([
      import('../vendor/open-object-photos/redact/core.js'),
      import('../vendor/open-object-photos/redact/github.js')
    ]);
    const normalizedRepo = parseRepo(repo);
    if (!normalizedRepo || !parseToken(token)) {
      status.textContent = t('photos.tokenInvalid');
      return;
    }
    try {
      const previousRepo = localStorage.getItem(REPO_KEY);
      if (previousRepo && previousRepo !== normalizedRepo) {
        const pending = await listQueuedPhotos(previousRepo);
        if (pending.length) {
          status.textContent = t('photos.repoHasPending').replace('{count}', pending.length).replace('{repo}', previousRepo);
          return;
        }
      }
      const response = await fetch(`https://api.github.com/repos/${normalizedRepo}`, { headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' } });
      if (!repoInput.isConnected || previousRepo !== localStorage.getItem(REPO_KEY) || repoInput.value.trim() !== repo || tokenInput.value.trim() !== token) return;
      if (!response.ok) throw new Error(response.status === 401 ? t('photos.tokenExpired') : t('photos.noAccess'));
      localStorage.setItem(REPO_KEY, normalizedRepo);
      localStorage.setItem(TOKEN_KEY, token);
      clearLogin();
      localStorage.setItem(MODE_KEY, modeInput.value);
      tokenInput.value = '';
      refreshSetup();
      status.textContent = t('photos.accessReady').replace('{repo}', normalizedRepo);
      element.querySelector('#photo-overview').scrollIntoView({ block: 'center' });
    } catch (error) {
      status.textContent = error.message || t('photos.noConnection');
    }
  };
  const tokenLink = element.querySelector('#photo-token-link');
  const updateTokenLink = async () => {
    if (supportsPhotoLogin()) return;
    const { parseRepo } = await import('../vendor/open-object-photos/redact/core.js');
    const normalized = parseRepo(repoInput.value.trim());
    const targetName = normalized?.split('/')[0] || '';
    const url = new URL('https://github.com/settings/personal-access-tokens/new');
    url.searchParams.set('name', 'Hydrantenjäger Fotos');
    url.searchParams.set('expires_in', '366');
    url.searchParams.set('contents', 'write');
    url.searchParams.set('pull_requests', 'write');
    if (targetName) url.searchParams.set('target_name', targetName);
    tokenLink.href = url.href;
  };
  repoInput.oninput = () => { void updateTokenLink(); };
  refreshSetup();
  if (repoInput.value) void updateTokenLink();
  initSetup(element, (repo, switching) => {
    if (switching || !localStorage.getItem(REPO_KEY)) {
      clearLogin();
      localStorage.removeItem(TOKEN_KEY);
    }
    localStorage.setItem(REPO_KEY, repo);
    localStorage.setItem(MODE_KEY, 'direct');
    modeInput.value = 'direct';
    repoInput.value = repo;
    tokenInput.value = '';
    enabledInput.checked = true;
    enabledInput.onchange();
    const connected = photoToken();
    status.textContent = '';
    if (switching) queueButton.textContent = t('photos.openQueue');
    requestAnimationFrame(() => (connected ? element.querySelector('#photo-overview') : supportsPhotoLogin() ? login : tokenInput).scrollIntoView({ block: 'center' }));
  });
  const queueButton = element.querySelector('#photo-queue-open');
  void listQueuedPhotos(localStorage.getItem(REPO_KEY)).then((queued) => {
    queueButton.textContent = t('photos.openQueueCount').replace('{count}', queued.length);
  }).catch(() => {});
  element.querySelector('#photo-token-delete').onclick = () => {
    clearLogin();
    localStorage.removeItem(TOKEN_KEY);
    tokenInput.value = '';
    refreshSetup();
    message.hidden = true;
    status.textContent = supportsPhotoLogin() ? '' : t('photos.tokenDeleted');
  };
  element.querySelector('#photo-reset').onclick = async () => {
    const repo = localStorage.getItem(REPO_KEY);
    if (!window.confirm(t('photos.resetConfirm'))) return;
    try {
      const queued = await listQueuedPhotos(repo);
      if (!element.isConnected || repo !== localStorage.getItem(REPO_KEY)) return;
      if (queued.length) {
        resetError.textContent = t('photos.repoHasPending').replace('{count}', queued.length).replace('{repo}', repo);
        return;
      }
      clearPhotoSettings();
      element.querySelector('#photo-login-message').hidden = true;
      repoInput.value = tokenInput.value = status.textContent = '';
      modeInput.value = 'queue';
      enabledInput.checked = false;
      fields.hidden = true;
      queueButton.textContent = t('photos.openQueue');
      refreshSetup();
      void updateTokenLink();
      element.querySelector('#setup-scan').focus();
    } catch { resetError.textContent = t('photos.setupFailed'); }
  };
  modeInput.onchange = () => localStorage.setItem(MODE_KEY, modeInput.value);
  element.querySelector('#photo-queue-open').onclick = onOpenQueue;
}

export async function openPhotoQueue(element, onBack) {
  const repo = localStorage.getItem(REPO_KEY);
  const photos = await listQueuedPhotos(repo);
  const submissions = await listSubmissions(repo);
  const resubmittingClosed = photos.some((photo) => Number.isInteger(photo.closedPrNumber));
  const firstBatch = selectSubmissionBatch(photos, resubmittingClosed);
  element.innerHTML = `<section class="hj-screen h-full overflow-y-auto p-5" aria-labelledby="photo-queue-title">
    <header class="flex items-center justify-between mb-5"><h1 id="photo-queue-title" class="hj-wordmark text-2xl">${t('photos.queueTitle')}</h1><button id="photo-queue-back" class="hj-btn hj-btn-ghost">${t('photos.back')}</button></header>
    <div class="flex items-center justify-between gap-3 mb-4"><p id="photo-target" class="text-sm text-ivory/60"></p><a id="photo-manage-link" class="text-xs underline text-ivory/70" target="_blank" rel="noopener noreferrer" href="https://frnkmrz.github.io/open-object-photos/manage/">${t('photos.managePhotos')}</a></div>
    <label class="hj-card p-3 flex gap-3 items-start text-sm mb-4"><input id="photo-batch-rights" type="checkbox" class="mt-1"><span>${t('photos.approveBatch')}</span></label>
    <div id="photo-list" class="space-y-3"></div>
    <button id="photo-submit-all" class="hj-btn hj-btn-light w-full mt-5" ${photos.length ? '' : 'disabled'}>${resubmittingClosed ? t('photos.resubmitClosed') : t('photos.uploadAll').replace('{count}', firstBatch.length)}</button>
    <p id="photo-list-status" class="mt-3 text-sm" role="status" aria-live="polite"></p>
    <h2 class="hj-wordmark text-xl mt-7 mb-3">${t('photos.submitted')}</h2><div id="photo-submitted-list" class="space-y-2"></div>
  </section>`;
  element.querySelector('#photo-queue-back').onclick = onBack;
  element.querySelector('#photo-target').textContent = t('photos.target').replace('{repo}', repo || t('photos.noRepo'));
  if (repo) {
    const manageUrl = new URL('https://frnkmrz.github.io/open-object-photos/manage/');
    manageUrl.searchParams.set('repo', repo);
    element.querySelector('#photo-manage-link').href = manageUrl.href;
  } else {
    element.querySelector('#photo-manage-link').hidden = true;
  }
  const list = element.querySelector('#photo-list');
  for (const photo of photos) {
    const row = document.createElement('article');
    row.className = 'hj-card p-4 flex items-center justify-between gap-3';
    const title = document.createElement('span');
    title.textContent = `${t(`photos.kind.${photo.kind}`)} · ${photo.date}`;
    const old = Date.now() - Date.parse(photo.createdAt) > 30 * 24 * 60 * 60 * 1000;
    if (old) {
      const age = document.createElement('small');
      age.className = 'w-full text-xs text-ivory/55';
      age.textContent = t('photos.age');
      row.append(age);
    }
    const remove = document.createElement('button');
    remove.className = 'hj-btn hj-btn-ghost';
    remove.textContent = t('photos.delete');
    remove.onclick = async () => { await deleteQueuedPhotos([photo.id]); await openPhotoQueue(element, onBack); };
    const preview = document.createElement('img');
    preview.className = 'w-16 h-16 rounded-lg object-cover bg-black/20';
    preview.alt = '';
    const previewUrl = URL.createObjectURL(new Blob([photo.bytes], { type: 'image/jpeg' }));
    preview.src = previewUrl;
    preview.onload = preview.onerror = () => URL.revokeObjectURL(previewUrl);
    row.append(preview, title, remove);
    list.append(row);
  }
  const submittedList = element.querySelector('#photo-submitted-list');
  for (const submission of submissions) {
    const row = document.createElement('article');
    row.className = 'hj-card p-4 flex flex-wrap items-center justify-between gap-3';
    const info = document.createElement('span');
    info.textContent = t('photos.submissionRow').replace('{number}', submission.number).replace('{count}', submission.count).replace('{date}', new Date(submission.createdAt).toLocaleDateString());
    const link = document.createElement('a');
    link.className = 'hj-btn hj-btn-ghost';
    link.href = submission.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = t('photos.github');
    row.append(info, link);
    submittedList.append(row);
    const token = photoToken();
    const [owner, repository] = (repo || '').split('/');
    if (token && owner && repository) fetch(`https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}/pulls/${submission.number}`, { headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' } })
      .then((response) => response.ok ? response.json() : null)
      .then((pull) => {
        const status = document.createElement('span');
        status.className = 'w-full text-xs text-ivory/60';
        status.textContent = pull ? (pull.merged ? t('photos.statusMerged') : pull.state === 'closed' ? t('photos.statusClosed') : t('photos.statusOpen')) : t('photos.statusUnavailable');
        row.append(status);
      }).catch(() => {});
  }
  const submitButton = element.querySelector('#photo-submit-all');
  const controls = element.querySelectorAll('#photo-list button, #photo-queue-back, #photo-batch-rights');
  const submitBatch = async (newAttempt = false) => {
    if (submitButton.disabled) return;
    controls.forEach(control => { control.disabled = true; });
    const button = submitButton;
    button.disabled = true;
    const status = element.querySelector('#photo-list-status');
    try {
      const rightsConfirmed = element.querySelector('#photo-batch-rights').checked;
      if (!rightsConfirmed) throw new Error(t('photos.rightsNeeded'));
      if (!navigator.onLine) throw new Error(t('photos.submitNetworkError'));
      if (repo !== localStorage.getItem(REPO_KEY)) throw new Error(t('photos.noRepo'));
      if (!photoToken()) throw new Error(t(supportsPhotoLogin() ? 'photos.githubLogin' : 'photos.submitTokenExpired'));
      const batchPhotos = selectSubmissionBatch(photos, newAttempt);
      if (!batchPhotos.length) throw new Error(t('photos.noConnection'));
      const requestId = await resolveBatchRequestId(batchPhotos, newAttempt, () => requestIdFor(repo, batchPhotos), newRequestId);
      if (!batchPhotos.some((photo) => photo.retryRequestId)) {
        const updatedBatch = batchPhotos.map((photo) => ({ ...photo, retryRequestId: requestId }));
        await saveQueuedPhotos(updatedBatch);
        updatedBatch.forEach((updated) => {
          const index = photos.findIndex((photo) => photo.id === updated.id);
          if (index >= 0) photos[index] = updated;
        });
      }
      const retryBatchIds = new Set(batchPhotos.map((photo) => photo.id));
      const activeBatch = photos.filter((photo) => retryBatchIds.has(photo.id));
      if (repo !== localStorage.getItem(REPO_KEY)) throw new Error(t('photos.noRepo'));
      const result = await submitPhotos({ token: photoToken(), repo, rightsConfirmed, requestId, beforeUpload: () => verifyObjectLimits(activeBatch), via: 'die Hydrantenjäger-App', files: activeBatch.map(({ kind, name, bytes }) => ({ kind, name, bytes })), progress: (message) => { status.textContent = message; } });
      if (!activeBatch.some(item => result.added.includes(item.name))) throw new Error(t('photos.submitFailed'));
      const { closed, receipt, remaining } = await commitSubmission(activeBatch, result, requestId);
      if (!status.isConnected) return;
      if (closed) {
        for (const updated of remaining) {
          const index = photos.findIndex(photo => photo.id === updated.id);
          photos[index] = updated;
        }
        status.textContent = t('photos.previousClosed').replace('{number}', result.number);
        button.textContent = t('photos.resubmitClosed');
        button.disabled = false;
        button.onclick = () => submitBatch(true);
        return;
      }
      await openPhotoQueue(element, onBack);
      const feedback = element.querySelector('#photo-list-status');
      feedback.textContent = t('photos.batchSent').replace('{number}', receipt.number) +
        (remaining.length ? ' ' + t('photos.unconfirmed').replace('{count}', remaining.length) : '');
      feedback.scrollIntoView({ block: 'center' });
    } catch (error) {
      status.textContent = error.message || t('photos.noConnection');
      button.disabled = false;
    } finally {
      controls.forEach(control => { control.disabled = false; });
    }
  };
  submitButton.onclick = () => submitBatch(resubmittingClosed);
}

async function verifyObjectLimits(photos) {
  if (!photos.length || !navigator.onLine) throw new Error(t('photos.limitNeedsNetwork'));
  const repo = photos[0].repo;
  const { countAtObject, objectLimitMessage } = await import('../vendor/open-object-photos/redact/core.js');
  const reader = new PhotoReader({ registryUrl: PHOTO_REGISTRY, sourceRepo: repo });
  const [pending, submissions] = await Promise.all([listQueuedPhotos(repo), listSubmissions(repo)]);
  let activeSubmissions;
  try {
    activeSubmissions = await loadActiveSubmissionPhotos(repo, photoToken(), submissions);
  } catch {
    throw new Error(t('photos.limitNeedsNetwork'));
  }
  const queuedHashes = new Set(pending.map((item) => item.sha).filter(Boolean));
  for (const photo of photos) {
    let published;
    try {
      published = await loadPublishedPhotosNear(reader, photo, repo);
    } catch {
      throw new Error(t('photos.limitNeedsNetwork'));
    }
    const historyNotPublished = excludePublishedSubmissionPhotos(activeSubmissions, published).filter((item) => !queuedHashes.has(item.sha));
    const otherPending = [
      ...pending.filter((item) => item.id !== photo.id),
      ...historyNotPublished
    ];
    const limit = objectLimitMessage(photo.kind, published.length, countAtObject(photo, otherPending));
    if (limit) throw new Error(t('photos.limitReached'));
  }
}

export async function editAndQueuePhoto(element, { bitmap, location, kind, isPlaceholder, capturedAt, onBack, onDone, onConnect }) {
  if (!bitmap || isPlaceholder) throw new Error(t('photos.placeholder'));
  const [{ CHECKLIST_DE, suggestFileName, validateBeforeSave }, { renderCleanJpeg }] = await Promise.all([
    import('../vendor/open-object-photos/redact/core.js'),
    import('../vendor/open-object-photos/redact/browser.js')
  ]);
  if (!location || !Number.isFinite(location.lat) || !Number.isFinite(location.lng) || location.lat === 0 && location.lng === 0) {
    throw new Error(t('photos.locationMissing'));
  }
  const destination = localStorage.getItem(REPO_KEY);
  const rects = [];
  const today = capturedAt || new Date();
  const date = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  element.innerHTML = `<section class="hj-screen h-full flex flex-col p-4" aria-labelledby="photo-edit-title">
    <header class="flex items-center gap-3 mb-3"><button id="photo-edit-back" class="hj-btn hj-btn-ghost" type="button">${t('photos.back')}</button><h1 id="photo-edit-title" class="hj-wordmark text-2xl">${t('photos.inspect')}</h1></header>
    <p class="text-sm text-ivory/65 mb-3">${t('photos.redact')}</p>
    <div id="photo-canvas-viewport" class="flex-1 min-h-0 overflow-auto p-2"><div id="photo-canvas-stage" class="grid w-max min-w-full min-h-full place-items-center"><canvas id="photo-redact-canvas" class="block max-w-none" aria-label="${t('photos.canvasAlt')}"></canvas></div></div>
    <div id="photo-edit-tools" class="grid grid-cols-4 gap-2 my-3">
      <button id="photo-zoom-toggle" class="hj-btn hj-btn-ghost photo-tool-button" type="button" aria-label="${t('photos.zoomToggle')}" title="${t('photos.zoomToggle')}" aria-pressed="false">${icon('zoomIn')}<span class="photo-tool-active-indicator" aria-hidden="true">${icon('check', 'w-3 h-3')}</span></button>
      <button id="photo-pan-toggle" class="hj-btn hj-btn-ghost photo-tool-button" type="button" aria-label="${t('photos.move')}" title="${t('photos.move')}" aria-pressed="false">${icon('move')}<span class="photo-tool-active-indicator" aria-hidden="true">${icon('check', 'w-3 h-3')}</span></button>
      <button id="photo-undo" class="hj-btn hj-btn-ghost photo-tool-button" type="button" aria-label="${t('photos.undo')}" title="${t('photos.undo')}">${icon('undo')}</button>
      <button id="photo-clear" class="hj-btn hj-btn-ghost photo-tool-button" type="button" aria-label="${t('photos.clear')}" title="${t('photos.clear')}">${icon('trash')}</button>
    </div>
    <fieldset class="space-y-2 max-h-36 overflow-y-auto"><legend class="font-semibold mb-2">${t('photos.checklist')}</legend>${CHECKLIST_DE.slice(0, 4).map((item) => {
      const text = kind === 'water_tank' && item.id === 'object' ? t('photos.checkTank') : t(`photos.check.${item.id}`);
      return `<label class="flex gap-3 items-start text-sm"><input class="photo-check mt-1" type="checkbox" data-key="${item.id}"><span>${text}</span></label>`;
    }).join('')}<label class="flex gap-3 items-start text-sm"><input id="photo-rights" type="checkbox" class="mt-1"><span>${t('photos.rights')}</span></label></fieldset>
    <button id="photo-queue-save" class="hj-btn w-full mt-4">${t('photos.save')}</button>
    <button id="photo-direct-save" class="hj-btn w-full mt-2">${t('photos.submit')}</button>
    <p id="photo-edit-target" class="text-xs text-center mt-1 break-all"></p>
    <p id="photo-edit-status" class="mt-2 text-sm" role="status" aria-live="polite"></p>
  </section>`;
  element.querySelector('#photo-edit-target').textContent = t('photos.target').replace('{repo}', destination || t('photos.noRepo'));
  const viewport = element.querySelector('#photo-canvas-viewport');
  const canvas = element.querySelector('#photo-redact-canvas');
  canvas.width = bitmap.width; canvas.height = bitmap.height;
  canvas.style.touchAction = 'none';
  const context = canvas.getContext('2d');
  let start = null;
  let previewRect = null;
  let zoomed = false;
  let panMode = false;
  const viewportSize = () => viewport.getBoundingClientRect();
  let bounds = viewportSize();
  let fitScale = calculatePhotoFitScale(bitmap.width, bitmap.height, bounds.width, bounds.height) || 0.01;
  const applyScale = () => {
    const nextScale = fitScale * (zoomed ? 2 : 1);
    canvas.style.width = `${Math.round(bitmap.width * nextScale)}px`;
    canvas.style.height = `${Math.round(bitmap.height * nextScale)}px`;
  };
  const updateFitScale = () => {
    bounds = viewportSize();
    const nextFitScale = calculatePhotoFitScale(bitmap.width, bitmap.height, bounds.width, bounds.height);
    if (nextFitScale > 0) {
      fitScale = nextFitScale;
      applyScale();
    }
  };
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(updateFitScale) : null;
  resizeObserver?.observe(viewport);
  window.addEventListener('resize', updateFitScale);
  const cleanupLayout = () => {
    resizeObserver?.disconnect();
    window.removeEventListener('resize', updateFitScale);
  };
  applyScale();
  const preferred = localStorage.getItem(MODE_KEY) || 'queue';
  element.querySelector('#photo-queue-save').classList.add(preferred === 'queue' ? 'hj-btn-light' : 'hj-btn-ghost');
  element.querySelector('#photo-direct-save').classList.add(preferred === 'direct' ? 'hj-btn-light' : 'hj-btn-ghost');
  const paint = () => {
    context.drawImage(bitmap, 0, 0);
    context.fillStyle = '#000';
    rects.forEach((rect) => context.fillRect(rect.x, rect.y, rect.w, rect.h));
    if (previewRect) {
      context.fillStyle = 'rgba(0, 0, 0, 0.55)';
      context.fillRect(previewRect.x, previewRect.y, previewRect.w, previewRect.h);
    }
  };
  element.querySelector('#photo-edit-back').onclick = () => { cleanupLayout(); onBack?.(); };
  paint();
  updateFitScale();
  const zoomToggle = element.querySelector('#photo-zoom-toggle');
  zoomToggle.onclick = () => {
    zoomed = !zoomed;
    zoomToggle.setAttribute('aria-pressed', String(zoomed));
    zoomToggle.innerHTML = `${icon(zoomed ? 'zoomOut' : 'zoomIn')}<span class="photo-tool-active-indicator" aria-hidden="true">${icon('check', 'w-3 h-3')}</span>`;
    applyScale();
  };
  element.querySelector('#photo-pan-toggle').onclick = (event) => {
    panMode = !panMode;
    event.currentTarget.setAttribute('aria-pressed', String(panMode));
    canvas.style.touchAction = panMode ? 'auto' : 'none';
    start = null;
    previewRect = null;
    paint();
  };
  const pointOnImage = (event) => {
    const bounds = canvas.getBoundingClientRect();
    return { x: (event.clientX - bounds.left) * bitmap.width / bounds.width, y: (event.clientY - bounds.top) * bitmap.height / bounds.height };
  };
  canvas.onpointerdown = (event) => {
    if (panMode) return;
    start = pointOnImage(event);
    previewRect = { x: start.x, y: start.y, w: 0, h: 0 };
    canvas.setPointerCapture?.(event.pointerId);
  };
  canvas.onpointermove = (event) => {
    if (!start || panMode) return;
    const end = pointOnImage(event);
    previewRect = { x: Math.min(start.x, end.x), y: Math.min(start.y, end.y), w: Math.abs(end.x - start.x), h: Math.abs(end.y - start.y) };
    paint();
  };
  canvas.onpointerup = (event) => {
    if (!start || panMode) return;
    const end = pointOnImage(event);
    const rect = { x: Math.min(start.x, end.x), y: Math.min(start.y, end.y), w: Math.abs(end.x - start.x), h: Math.abs(end.y - start.y) };
    if (rect.w >= 4 && rect.h >= 4) rects.push(rect);
    start = null;
    previewRect = null;
    paint();
  };
  canvas.onpointercancel = () => { start = null; previewRect = null; paint(); };
  element.querySelector('#photo-undo').onclick = () => { rects.pop(); paint(); };
  element.querySelector('#photo-clear').onclick = () => { rects.length = 0; paint(); };
  let saving = false;
  const photoId = crypto.randomUUID();
  function finish(status, outcome) {
    cleanupLayout();
    bitmap.close?.();
    canvas.width = canvas.height = 0;
    const card = document.createElement('section');
    card.className = 'hj-screen h-full overflow-y-auto p-5 flex flex-col items-center justify-center text-center';
    const target = document.createElement('p');
    target.className = 'text-sm break-all mb-4';
    target.textContent = t('photos.target').replace('{repo}', destination);
    const heading = document.createElement('h1');
    heading.className = 'hj-wordmark text-2xl mb-3 ' + (outcome === 'statusOpen' ? 'text-green-400' : 'text-amber-300');
    heading.textContent = t('photos.' + outcome);
    const done = document.createElement('button');
    done.className = 'hj-btn hj-btn-light w-full max-w-sm mt-5';
    done.id = 'photo-done';
    done.textContent = t('general.done');
    done.onclick = () => onDone?.();
    card.append(heading, target, status);
    if (onConnect && supportsPhotoLogin() && !photoToken() && navigator.onLine) {
      const reconnect = document.createElement('button');
      reconnect.id = 'photo-reconnect';
      reconnect.className = 'hj-btn hj-btn-light w-full max-w-sm mt-4';
      reconnect.textContent = t('photos.githubLogin');
      reconnect.onclick = onConnect;
      done.classList.replace('hj-btn-light', 'hj-btn-ghost');
      status.textContent = t('photos.disconnected');
      card.append(reconnect);
    }
    card.append(done);
    element.replaceChildren(card);
    done.focus();
  }
  const save = async (direct) => {
    if (saving) return;
    saving = true;
    const buttons = [...element.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
    buttons.forEach((button) => { button.disabled = true; });
    const status = element.querySelector('#photo-edit-status');
    const checklist = Object.fromEntries([...element.querySelectorAll('.photo-check')].map((input) => [input.dataset.key, input.checked]));
    checklist.rights = element.querySelector('#photo-rights').checked;
    const errors = validateBeforeSave({ kind, lat: location.lat, lon: location.lng, checklist });
    if (errors.length) {
      status.textContent = errors.map((error) => error.startsWith('Bitte die Art') ? t('photos.kindMissing') : error.startsWith('Position fehlt') ? t('photos.locationMissing') : error.startsWith('Checkliste') ? t('photos.checklistMissing') : t('photos.rightsNeeded')).join(' ');
      saving = false; buttons.forEach((button) => { button.disabled = false; }); return;
    }
    let persisted = false;
    let outcome = 'collectionOnly';
    try {
      if (!destination || destination !== localStorage.getItem(REPO_KEY)) throw new Error(t('photos.noRepo'));
      if (location.accuracy > 20) {
        const proceed = window.confirm(t('photos.gpsWarning').replace('{accuracy}', Math.round(location.accuracy)));
        if (!proceed) { saving = false; buttons.forEach((button) => { button.disabled = false; }); return; }
      }
      const cleaned = await renderCleanJpeg(bitmap, rects, { lat: location.lat, lon: location.lng, accuracyM: location.accuracy, bearingDeg: location.bearingDeg, date });
      const name = suggestFileName(kind, date, cleaned.bytes);
      const photo = { id: photoId, repo: destination, kind, name, bytes: cleaned.bytes, sha: await sha256(cleaned.bytes), lat: location.lat, lon: location.lng, date };
      if (!photo.repo) throw new Error(t('photos.noRepo'));
      const [queued, submitted] = await Promise.all([listQueuedPhotos(photo.repo), listSubmissions(photo.repo)]);
      if (queued.some((item) => item.sha === photo.sha && item.id !== photoId) || submitted.some((item) => item.names.includes(name) || item.shas?.includes(photo.sha))) {
        throw new Error(t('photos.duplicate'));
      }
      const send = direct && navigator.onLine && Boolean(photoToken());
      if (send) photo.retryRequestId = await requestIdFor(photo.repo, [photo]);
      await saveQueuedPhoto(photo);
      persisted = true;
      if (send) {
        if (destination !== localStorage.getItem(REPO_KEY)) throw new Error(t('photos.noRepo'));
        const requestId = photo.retryRequestId;
        const result = await submitPhotos({ token: photoToken(), repo: photo.repo, rightsConfirmed: true, requestId, beforeUpload: () => verifyObjectLimits([photo]), via: 'die Hydrantenjäger-App', files: [{ kind, name, bytes: cleaned.bytes }], progress: (message) => { status.textContent = message; } });
        if (!result.added.includes(name)) throw new Error(t('photos.submitFailed'));
        const { closed } = await commitSubmission([photo], result, requestId);
        outcome = closed ? 'statusClosed' : result.merged ? 'statusMerged' : 'statusOpen';
        status.textContent = t(closed ? 'photos.previousClosed' : 'photos.sent').replace('{number}', result.number);
      } else if (direct && !navigator.onLine) status.textContent = t('photos.offline');
      else if (direct) status.textContent = t(supportsPhotoLogin() ? 'photos.githubLogin' : 'photos.submitTokenExpired');
      else status.textContent = t('photos.saved');
    } catch (error) {
      status.textContent = error.message || t('photos.error');
      if (!persisted) {
        saving = false;
        buttons.forEach(button => { button.disabled = false; });
        return;
      }
      outcome = 'checkQueue';
    }
    if (status.isConnected) finish(status, outcome);
  };
  element.querySelector('#photo-queue-save').onclick = () => save(false);
  element.querySelector('#photo-direct-save').onclick = () => save(true);
}
