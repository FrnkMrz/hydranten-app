const worker = 'https://oop-photo-login.aedjaeger.workers.dev';
const pendingKey = 'ofm-photos-login';
const sessionKey = 'ofm-photos-session';
const repo = () => localStorage.getItem('ofm-photos-repo')?.toLowerCase();
const enabled = () => localStorage.getItem('ofm-photos-enabled') === 'true';
const validToken = value => /^ghu_[a-zA-Z0-9_]{20,255}$/.test(value);
export const supportsPhotoLogin = () => repo() === 'ff-rollhofen/fotos-quelle';
export const cancelPhotoLogin = () => localStorage.removeItem(pendingKey);

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

export function photoToken() {
  const session = read(sessionKey);
  if (session && supportsPhotoLogin() && session.repo === repo() &&
      session.until > Date.now() && validToken(session.token)) return session.token;
  localStorage.removeItem(sessionKey);
  return localStorage.getItem('ofm-photos-token');
}

export function clearLogin() {
  cancelPhotoLogin();
  localStorage.removeItem(sessionKey);
}

function encode(bytes) {
  return btoa(String.fromCharCode(...bytes)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

export async function beginPhotoLogin() {
  const verifier = encode(crypto.getRandomValues(new Uint8Array(32)));
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  if (!supportsPhotoLogin() || !enabled()) return;
  localStorage.setItem(pendingKey, JSON.stringify({ verifier, repo: repo(), until: Date.now() + 600000 }));
  const form = document.createElement('form');
  form.method = 'post';
  form.action = worker + '/begin';
  const field = document.createElement('input');
  field.type = 'hidden';
  field.name = 'challenge';
  field.value = encode(new Uint8Array(digest));
  form.append(field);
  document.body.append(form);
  form.submit();
  form.remove();
}

export function pendingLogin() {
  const item = read(pendingKey);
  if (item && item.until > Date.now() && supportsPhotoLogin() && enabled() &&
      item.repo === repo() && /^[a-zA-Z0-9_-]{43}$/.test(item.verifier)) return item;
  cancelPhotoLogin();
  return null;
}

export function photoSessionExpiry() {
  const session = read(sessionKey);
  return session?.repo === repo() && Number.isFinite(session?.until) ? session.until : null;
}

// A saved credential alone cannot tell us whether GitHub still allows uploads.
export async function checkPhotoAccess(token) {
  if (!supportsPhotoLogin() || !token) return 'disconnected';
  const target = repo();
  try {
    const access = await fetch('https://api.github.com/repos/' + target, {
      credentials: 'omit', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(10000),
      headers: { authorization: 'Bearer ' + token, accept: 'application/vnd.github+json' }
    });
    if (access.status === 401) return 'disconnected';
    if (access.status === 404) return 'noWrite';
    if (!access.ok) return 'unverified';
    const data = await access.json();
    return data.full_name?.toLowerCase() === target && data.permissions?.push === true ? 'configured' : 'noWrite';
  } catch { return 'unverified'; }
}

export async function finishPhotoLogin(item) {
  // The returning Safari tab and the installed app can have separate storage.
  // Only the context that started the flow can redeem this handoff.
  const current = () => pendingLogin()?.verifier === item.verifier;
  if (!current()) return;
  const options = { credentials: 'omit', cache: 'no-store', redirect: 'error' };
  try {
    const response = await fetch(worker + '/finish', { ...options, method: 'POST', body: item.verifier, signal: AbortSignal.timeout(15000) });
    if (!current()) return;
    if (response.status === 202) return 'waiting';
    if (!response.ok) throw new Error();
    const { access_token: token, expires_in: seconds } = await response.json();
    if (!validToken(token) || !Number.isInteger(seconds) || seconds <= 0 || seconds > 28800) throw new Error();
    const until = Date.now() + seconds * 1000;
    const result = await checkPhotoAccess(token);
    if (!current()) return;
    if (result !== 'configured' || until <= Date.now()) {
      cancelPhotoLogin();
      return result === 'configured' ? 'disconnected' : result;
    }
    localStorage.setItem(sessionKey, JSON.stringify({ repo: item.repo, token, until }));
    localStorage.removeItem('ofm-photos-token');
    cancelPhotoLogin();
    return 'configured';
  } catch {
    if (!current()) return;
    cancelPhotoLogin();
    return 'loginFailed';
  }
}

// Read only the registry and the target manifest. No location, images or
// credentials are sent to the registry or the public directory.
export async function checkPhotoDirectory(reader, target) {
  const signal = AbortSignal.timeout(10000);
  try {
    const entries = await reader.loadRegistry(signal);
    const matches = entries.filter(entry => !entry.test && entry.sourceRepo === target);
    if (matches.length !== 1) return 'directoryMissing';
    const url = new URL('manifest.json', matches[0].url);
    if (url.protocol !== 'https:' || url.username || url.password) return 'directoryMissing';
    const response = await fetch(url, { signal, credentials: 'omit', cache: 'no-store', redirect: 'error' });
    if (!response.ok) return 'directoryOffline';
    const { parseManifest } = await import('../vendor/open-object-photos/reader/index.js');
    const manifest = parseManifest(await response.json());
    return manifest.test ? 'directoryMissing' : 'directoryReady';
  } catch { return 'directoryOffline'; }
}
