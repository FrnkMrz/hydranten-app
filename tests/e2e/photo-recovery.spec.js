import { test, expect } from '@playwright/test';
import { mockDelivery, repo } from './photo-delivery.js';

async function seed(page) {
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  await page.evaluate(async repo => {
    localStorage.setItem('language', 'de');
    localStorage.setItem('ofm-photos-repo', repo);
    localStorage.setItem('ofm-photos-enabled', 'true');
    localStorage.setItem('ofm-photos-token', 'github_pat_' + 'r'.repeat(40));
    const { saveQueuedPhotos } = await import('/src/services/photo-queue.js');
    await saveQueuedPhotos(['a', 'b', 'c'].map((id, i) => ({
      id, kind: 'fire_hydrant', name: id + '.jpg', sha: id.repeat(64), lat: 48 + i, lon: 11,
      repo: i === 2 ? 'other/photos' : repo, date: '2026-01-01', bytes: new Uint8Array([255, 216, i])
    })));
  }, repo);
}
async function open(page) {
  await page.reload();
  await page.locator('#intro-settings-btn').click();
  await page.locator('#photo-queue-open').click();
  await expect(page.locator('#photo-list article')).toHaveCount(2);
  await page.locator('#photo-batch-rights').check();
}

test('restart after a lost response recovers the same PR and keeps unconfirmed photos', async ({ page }) => {
  const calls = await mockDelivery(page, { loseResponse: true });
  await seed(page);
  await open(page);
  await page.locator('#photo-submit-all').click();
  await expect(page.locator('#photo-list-status')).toContainText('Verbindung zu GitHub');
  expect(calls).toMatchObject({ pulls: 1, refs: 1, blobs: 2 });
  calls.files = ['photos/fire_hydrant/a.jpg'];
  await open(page);
  await page.locator('#photo-submit-all').click();
  await expect(page.locator('#photo-list-status')).toContainText('#72');
  await expect(page.locator('#photo-list-status')).toContainText('Noch in der Sammlung: 1');
  expect(calls).toMatchObject({ pulls: 1, refs: 1, blobs: 2 });
  const result = await page.evaluate(async repo => {
    const store = await import('/src/services/photo-queue.js');
    const left = await store.listQueuedPhotos(repo);
    return [left.map(p => p.name), left[0].retryRequestId || null, (await store.listQueuedPhotos('other/photos')).length,
      (await store.listSubmissions(repo)).map(item => item.names)];
  }, repo);
  expect(result).toEqual([['b.jpg'], null, 1, [['a.jpg']]]);
});

test('a stale response rolls back the full receipt, and a closed PR retains both files', async ({ page }) => {
  await seed(page);
  const state = await page.evaluate(async repo => {
    const store = await import('/src/services/photo-queue.js');
    const requestId = 'a'.repeat(32);
    const batch = (await store.listQueuedPhotos(repo)).map(p => ({ ...p, retryRequestId: requestId }));
    await store.saveQueuedPhotos(batch);
    await store.saveQueuedPhoto({ ...batch[1], sha: 'changed' });
    const result = { number: 73, added: ['a.jpg', 'b.jpg'], state: 'open', merged: false };
    let failed = false;
    try { await store.commitSubmission(batch, result, requestId); } catch { failed = true; }
    const before = [(await store.listQueuedPhotos(repo)).length, (await store.listSubmissions(repo)).length];
    await store.saveQueuedPhotos(batch);
    await store.commitSubmission(batch, { ...result, state: 'closed' }, requestId);
    return { failed, before, after: (await store.listQueuedPhotos(repo)).map(p => [p.closedPrNumber, Boolean(p.retryRequestId)]) };
  }, repo);
  expect(state).toEqual({ failed: true, before: [2, 0], after: [[73, false], [73, false]] });
});

test('Rollhofen connection check reads only the confirmed directory and GitHub permissions', async ({ page }) => {
  const target = 'ff-rollhofen/fotos-quelle';
  const base = 'https://ff-rollhofen.github.io/fotos/';
  const methods = [];
  let url;
  await page.route('https://api.github.com/**', route => {
    methods.push(route.request().method());
    return route.fulfill({ json: { full_name: target, permissions: { push: true } } });
  });
  await page.route('https://frnkmrz.github.io/**', route => route.fulfill({ json: {
    format: 'open-object-photos-registry/1', publishers: [{ sourceRepo: target, url: base }]
  } }));
  await page.route(base + '**', route => {
    methods.push(route.request().method());
    expect(route.request().headers().authorization).toBeUndefined();
    url = route.request().url();
    return route.fulfill({ json: { format: 'open-object-photos/1', zoom: 18,
      publisher: 'Exercise', license: 'CC0-1.0', contact: 'test@example.org', cells: {} } });
  });
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  await page.evaluate(target => {
    localStorage.setItem('language', 'de');
    localStorage.setItem('ofm-photos-repo', target);
    localStorage.setItem('ofm-photos-enabled', 'true');
    localStorage.setItem('ofm-photos-token', 'github_pat_' + 't'.repeat(40));
  }, target);
  await page.reload();
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#photo-progress')).toContainText('Mit GitHub verbunden');
  await page.locator('#photo-check').click();
  await expect(page.locator('#photo-directory')).toHaveText('Fotoverzeichnis erreichbar');
  await expect(page.locator('#photo-progress')).toContainText('Mit GitHub verbunden');
  expect(url).toBe(base + 'manifest.json');
  expect(methods.every(method => method === 'GET')).toBe(true);
});
