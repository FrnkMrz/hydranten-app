import { decodeQrImage } from '../services/qr-image.js';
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

export function renderSetup() {
  return `<div id="photo-import">
    <button id="setup-browse" type="button" class="hj-btn hj-btn-light w-full mb-2">${t('photos.chooseBrigade')}</button>
    <button id="setup-scan" type="button" class="hj-btn hj-btn-ghost w-full">${t('photos.scan')}</button>
    <input id="setup-camera" type="file" accept="image/*" capture="environment" hidden>
    <button id="setup-image" type="button" class="hj-btn hj-btn-ghost w-full mt-2 mb-4">${t('photos.image')}</button>
    <input id="setup-file" type="file" accept="image/*" hidden>
    </div>
    <dialog id="setup-dialog" aria-labelledby="setup-heading" class="hj-dialog m-auto p-5 w-[90%] max-w-sm">
      <h3 id="setup-heading" class="hj-wordmark text-xl">${t('photos.title')}</h3>
      <p id="setup-message" role="status" class="my-4 whitespace-pre-line break-words"></p>
      <button id="setup-recover" type="button" class="hj-btn hj-btn-light w-full" hidden>${t('photos.chooseBrigade')}</button>
      <div id="setup-choices" class="space-y-2 max-h-[45vh] overflow-y-auto"></div>
      <button id="setup-confirm" class="hj-btn hj-btn-light w-full" hidden>${t('photos.apply')}</button>
      <button id="setup-cancel" class="hj-btn hj-btn-ghost mt-2 w-full">${t('general.cancel')}</button>
    </dialog>`;
}

export function initSetup(element, apply) {
  const dialog = element.querySelector('#setup-dialog');
  const message = dialog.querySelector('#setup-message');
  const confirm = dialog.querySelector('#setup-confirm');
  const recover = dialog.querySelector('#setup-recover');
  const choices = dialog.querySelector('#setup-choices');
  let attempt;
  element.querySelector('#setup-browse').onclick = () => preview(null);
  recover.onclick = () => {
    dialog.close();
    void preview(null);
  };
  dialog.querySelector('#setup-cancel').onclick = () => dialog.close();
  async function preview(source) {
    if (dialog.open) return;
    const current = attempt = new AbortController();
    const active = () => dialog.open && dialog.isConnected && attempt === current;
    dialog.onclose = () => { if (!dialog.open) current.abort(); };
    choices.replaceChildren();
    recover.hidden = true;
    confirm.hidden = true;
    confirm.disabled = true;
    message.textContent = t('photos.checkSetup');
    dialog.showModal();
    let repo;
    if (source !== null) {
      let link;
      try {
        link = typeof source === 'string' ? source : await decodeQrImage(source);
      } catch {
        if (active()) {
          message.textContent = t('photos.imageFailed');
          recover.hidden = false;
        }
        return;
      }
      if (!active()) return;
      repo = setupRepo(link);
      if (!repo) {
        message.textContent = t(link ? 'photos.invalidSetup' : 'photos.noQr');
        recover.hidden = false;
        return;
      }
    }
    const timer = setTimeout(() => current.abort(), 12000);
    try {
      const reader = new PhotoReader({ registryUrl: PHOTO_REGISTRY });
      const entries = await reader.loadRegistry(current.signal);
      if (!active()) return;
      const targets = entries.filter(p => !p.test && p.sourceRepo && setupRepo(APP + '#setup=' + p.sourceRepo));
      const counts = new Map();
      for (const { sourceRepo } of targets) counts.set(sourceRepo, (counts.get(sourceRepo) || 0) + 1);
      const unique = targets.filter(p => counts.get(p.sourceRepo) === 1);
      const target = unique.find(p => p.sourceRepo === repo);
      if (target) {
        showConfirmation(target);
      } else if (repo || !unique.length) {
        message.textContent = t('photos.unknownSetup');
        recover.hidden = unique.length === 0;
      } else {
        message.textContent = t('photos.chooseBrigade');
        for (const entry of unique) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'hj-btn hj-btn-light w-full whitespace-normal break-words';
          button.textContent = entry.name || entry.sourceRepo;
          button.onclick = () => showConfirmation(entry);
          choices.append(button);
        }
      }
    } catch { if (active()) message.textContent = t('photos.setupFailed'); }
    finally { clearTimeout(timer); }

    function showConfirmation({ sourceRepo: repo, name, url }) {
      choices.replaceChildren();
      const previous = localStorage.getItem('ofm-photos-repo');
      const switching = previous && previous.toLowerCase() !== repo;
      message.textContent = [name, repo, url, '', t('photos.setupInfo'),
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
    }
  }
  for (const [button, input] of [['scan', 'camera'], ['image', 'file']]) {
    const picker = element.querySelector('#setup-' + input);
    element.querySelector('#setup-' + button).onclick = () => picker.click();
    picker.onchange = async () => {
      const file = picker.files[0];
      if (!file) return;
      try { await preview(file); }
      finally { if (picker.files[0] === file) picker.value = ''; }
    };
  }
  dialog.addEventListener('setup-link', () => void preview(APP + location.hash));
}
