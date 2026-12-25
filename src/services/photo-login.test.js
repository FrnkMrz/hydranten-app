import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { checkPhotoDirectory, clearLogin, finishPhotoLogin, pendingLogin, photoToken } from './photo-login.js';

const repo = 'ff-rollhofen/fotos-quelle';
const token = 'ghu_' + 't'.repeat(36);
const exchange = () => Response.json({ access_token: token, expires_in: 28800 });
beforeEach(() => {
  localStorage.setItem('ofm-photos-repo', repo);
  localStorage.setItem('ofm-photos-enabled', 'true');
  localStorage.setItem('ofm-photos-token', 'previous');
  localStorage.setItem('ofm-photos-login', JSON.stringify({ repo, verifier: 'v'.repeat(43), until: Date.now() + 600000 }));
  vi.stubGlobal('fetch', vi.fn());
});
afterEach(() => { localStorage.clear(); vi.unstubAllGlobals(); vi.useRealTimers(); });

it('keeps the previous access after cancellation', async () => {
  fetch.mockResolvedValue(new Response(null, { status: 403 }));
  expect(await finishPhotoLogin(pendingLogin())).toBe('loginFailed');
  expect(photoToken()).toBe('previous');
  expect(pendingLogin()).toBeNull();
});
it('does not replace access without push permission', async () => {
  fetch.mockResolvedValueOnce(exchange()).mockResolvedValueOnce(Response.json({ full_name: repo, permissions: { push: false } }));
  expect(await finishPhotoLogin(pendingLogin())).toBe('noWrite');
  expect(photoToken()).toBe('previous');
});
it('ignores a late result after reset', async () => {
  fetch.mockResolvedValueOnce(exchange());
  const done = finishPhotoLogin(pendingLogin());
  clearLogin();
  expect(await done).toBeUndefined();
  expect(fetch).toHaveBeenCalledTimes(1);
});
it('binds the login to the destination', () => {
  localStorage.setItem('ofm-photos-repo', 'other/photos');
  expect(pendingLogin()).toBeNull();
});
it('allows a later resume and expires the session', async () => {
  vi.useFakeTimers();
  fetch.mockResolvedValueOnce(new Response(null, { status: 202 })).mockResolvedValueOnce(exchange())
    .mockResolvedValueOnce(Response.json({ full_name: repo, permissions: { push: true } }));
  expect(await finishPhotoLogin(pendingLogin())).toBe('waiting');
  expect(await finishPhotoLogin(pendingLogin())).toBe('configured');
  expect(photoToken()).toBe(token);
  vi.advanceTimersByTime(28800000);
  expect(photoToken()).toBeNull();
});

it('never contacts an ambiguous or test-only directory', async () => {
  const entry = { sourceRepo: repo, url: 'https://example.org/' };
  for (const entries of [[], [entry, entry], [{ ...entry, test: true }]]) {
    const reader = { loadRegistry: async () => entries };
    expect(await checkPhotoDirectory(reader, repo)).toBe('directoryMissing');
  }
  expect(fetch).not.toHaveBeenCalled();
});
