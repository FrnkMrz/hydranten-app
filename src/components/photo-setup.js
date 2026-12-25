import { t } from '../services/i18n.js';
import { PhotoReader } from '../vendor/open-object-photos/reader/index.js';
import { listQueuedPhotos } from '../services/photo-queue.js';

export const PHOTO_REGISTRY = 'https://frnkmrz.github.io/open-object-photos/registry/publishers.json';
const APP = 'https://hydrantenjaeger.de/';

export function setupRepo(link) {
  if (typeof link !== 'string' || !link.startsWith(APP + '#setup=')) return null;
  const repo = link.slice((APP + '#setup=').length);
  return /^[a-z0-9][a-z0-9-]{0,38}\/[a-z0-9_.-]{1,100}$/i.test(repo)
    && !/^\.{1,2}$/.test(repo.split('/')[1]) ? repo.toLowerCase() : null;
}

async function decode(file) {
  const { default: jsQR } = await import('jsqr');
  const bitmap = await createImageBitmap(file);
  try {
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return jsQR(ctx.getImageData(0, 0, canvas.width, canvas.height).data, canvas.width, canvas.height)?.data;
  } finally {
    bitmap.close();
  }
}

export function renderSetup() {
  return `<button id="setup-scan" type="button" class="hj-btn hj-btn-light w-full">${t('photos.scan')}</button>
    <input id="setup-camera" type="file" accept="image/*" capture="environment" hidden>
    <button id="setup-image" type="button" class="hj-btn hj-btn-ghost w-full mt-2 mb-4">${t('photos.image')}</button>
    <input id="setup-file" type="file" accept="image/*" hidden>
    <dialog id="setup-dialog" aria-labelledby="setup-heading" class="hj-dialog m-auto p-5 w-[90%] max-w-sm">
      <h3 id="setup-heading" class="hj-wordmark text-xl">${t('photos.title')}</h3>
      <p id="setup-message" role="status" class="my-4 whitespace-pre-line break-words"></p>
      <button id="setup-confirm" class="hj-btn hj-btn-light w-full" hidden>${t('photos.apply')}</button>
      <button id="setup-cancel" class="hj-btn hj-btn-ghost mt-2 w-full">${t('general.cancel')}</button>
    </dialog>`;
}

export function initSetup(element, apply) {
  const dialog = element.querySelector('#setup-dialog');
  const message = dialog.querySelector('#setup-message');
  const confirm = dialog.querySelector('#setup-confirm');
  let attempt;
  dialog.querySelector('#setup-cancel').onclick = () => dialog.close();
  async function preview(source) {
    if (dialog.open) return;
    const current = attempt = new AbortController();
    const active = () => dialog.open && dialog.isConnected && attempt === current;
    dialog.onclose = () => current.abort();
    confirm.hidden = true;
    confirm.disabled = true;
    message.textContent = t('photos.checkSetup');
    dialog.showModal();
    let repo;
    try {
      repo = setupRepo(typeof source === 'string' ? source : await decode(source));
    } catch { /* unreadable image */ }
    if (!active()) return;
    if (!repo) { message.textContent = t('photos.invalidSetup'); return; }
    const timer = setTimeout(() => current.abort(), 12000);
    try {
      const reader = new PhotoReader({ registryUrl: PHOTO_REGISTRY });
      const entries = await reader.loadRegistry(current.signal);
      if (!active()) return;
      const matches = entries.filter(p => !p.test && p.sourceRepo === repo);
      if (matches.length !== 1) { message.textContent = t('photos.invalidSetup'); return; }
      const previous = localStorage.getItem('ofm-photos-repo');
      const switching = previous && previous.toLowerCase() !== repo;
      message.textContent = [matches[0].name, repo, matches[0].url, '', t('photos.setupInfo'),
        switching ? t('photos.switchRepo').replace('{repo}', previous) : ''].join('\n');
      confirm.hidden = false;
      confirm.disabled = false;
      confirm.onclick = async () => {
        confirm.disabled = true;
        try {
          const pending = switching ? await listQueuedPhotos(previous) : [];
          if (!active()) return;
          if (previous !== localStorage.getItem('ofm-photos-repo')) throw new Error();
          if (pending.length) {
            message.textContent = t('photos.repoHasPending').replace('{count}', pending.length).replace('{repo}', previous);
            return;
          }
          apply(switching || !previous ? repo : previous, Boolean(switching));
          dialog.close();
        } catch { if (active()) message.textContent = t('photos.setupFailed'); }
      };
    } catch { if (active()) message.textContent = t('photos.setupFailed'); }
    finally { clearTimeout(timer); }
  }
  for (const [button, input] of [['scan', 'camera'], ['image', 'file']]) {
    const picker = element.querySelector('#setup-' + input);
    element.querySelector('#setup-' + button).onclick = () => picker.click();
    picker.onchange = () => {
      const file = picker.files[0];
      picker.value = '';
      if (file) void preview(file);
    };
  }
  dialog.addEventListener('setup-link', () => void preview(APP + location.hash));
}
