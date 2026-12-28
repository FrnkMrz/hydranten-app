import { mockDelivery, repo as exerciseRepo } from './photo-delivery.js';
import { test, expect } from '@playwright/test';

test('opens the photo editor via the pencil without OSM login and shows the full image', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'The canvas-backed camera stream is supported in Chromium.');
  const calls = await mockDelivery(page);
  await context.grantPermissions(['geolocation', 'camera']);
  await page.addInitScript(() => {
    localStorage.setItem('language', 'en');
    localStorage.setItem('intro_seen', 'true');

    const position = {
      coords: { latitude: 48.137154, longitude: 11.576124, accuracy: 5, heading: null },
      timestamp: Date.now()
    };
    navigator.geolocation.getCurrentPosition = (success) => success(position);
    navigator.geolocation.watchPosition = (success) => { success(position); return 1; };
    navigator.geolocation.clearWatch = () => {};

    const source = document.createElement('canvas');
    source.width = 960;
    source.height = 1280;
    source.getContext('2d').fillRect(0, 0, source.width, source.height);
    const stream = source.captureStream(1);
    navigator.mediaDevices.getUserMedia = async () => stream;
  });
  await page.route('https://pipeline.openfiremap.org/**', route => route.abort());
  await page.route('**/interpreter', route => route.fulfill({ json: { elements: [{
    type: 'node', id: 12345, lat: 48.137154, lon: 11.5765, tags: { emergency: 'fire_hydrant' }
  }] } }));
  await page.addInitScript(repo => {
    localStorage.setItem('ofm-photos-repo', repo);
    localStorage.setItem('ofm-photos-enabled', 'true');
    localStorage.setItem('ofm-photos-token', 'github_pat_' + 't'.repeat(40));
  }, exerciseRepo);
  await page.goto('/');
  await page.locator('#edit-mode-btn').tap();
  await page.locator('.hydrant-custom-icon').tap();
  await page.getByRole('button', { name: 'Add photo' }).tap();
  await expect(page.locator('#capture-btn')).toBeVisible();
  await page.waitForFunction(() => document.querySelector('#camera-feed')?.videoWidth > 0);
  await page.locator('#capture-btn').click();

  const canvas = page.locator('#photo-redact-canvas');
  await expect(canvas).toBeVisible({ timeout: 20000 });
  const toolButtons = page.locator('#photo-edit-tools button');
  await expect(toolButtons).toHaveCount(4);
  await expect(page.getByRole('button', { name: 'Toggle zoom' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Move photo' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Undo' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear all' })).toBeVisible();

  for (const viewportSize of [{ width: 360, height: 740 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewportSize);
    const toolLayout = await toolButtons.evaluateAll((buttons) => buttons.map((button) => {
      const rect = button.getBoundingClientRect();
      return { top: button.offsetTop, width: rect.width, height: rect.height };
    }));
    expect(new Set(toolLayout.map(({ top }) => top)).size).toBe(1);
    expect(toolLayout.every(({ width, height }) => width >= 44 && height >= 44)).toBe(true);
    const fittedPhoto = await canvas.evaluate((element) => element.getBoundingClientRect().height);
    expect(fittedPhoto).toBeGreaterThan(150);
  }

  await page.getByRole('button', { name: 'Toggle zoom' }).click();
  await expect(page.getByRole('button', { name: 'Toggle zoom' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#photo-zoom-toggle .photo-tool-active-indicator')).toBeVisible();
  await page.getByRole('button', { name: 'Move photo' }).click();
  await expect(page.getByRole('button', { name: 'Move photo' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#photo-pan-toggle .photo-tool-active-indicator')).toBeVisible();
  await page.getByRole('button', { name: 'Toggle zoom' }).click();
  await expect(page.getByRole('button', { name: 'Toggle zoom' })).toHaveAttribute('aria-pressed', 'false');
  const bounds = await page.evaluate(() => {
    const canvasRect = document.querySelector('#photo-redact-canvas').getBoundingClientRect();
    const viewportRect = document.querySelector('#photo-canvas-viewport').getBoundingClientRect();
    return { top: canvasRect.top, bottom: canvasRect.bottom, left: canvasRect.left, right: canvasRect.right, viewportTop: viewportRect.top, viewportBottom: viewportRect.bottom, viewportLeft: viewportRect.left, viewportRight: viewportRect.right };
  });
  expect(bounds.top).toBeGreaterThanOrEqual(bounds.viewportTop);
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.viewportBottom);
  expect(bounds.left).toBeGreaterThanOrEqual(bounds.viewportLeft);
  expect(bounds.right).toBeLessThanOrEqual(bounds.viewportRight);
  await expect(page.getByRole('heading', { name: 'Review and redact photo' })).toBeVisible();
  await expect(page.locator('#photo-edit-target')).toContainText(exerciseRepo);
  await page.locator('#photo-direct-save').click();
  expect(calls.blobs).toBe(0);
  for (const box of await page.locator('.photo-check, #photo-rights').all()) await box.check();
  await page.locator('#photo-direct-save').click();
  await expect(page.locator('#photo-edit-status')).toContainText('#72');
  await expect(page.locator('#photo-done')).toBeVisible();
  expect(calls).toMatchObject({ pulls: 1, refs: 1, blobs: 1 });
  await page.locator('#photo-done').click();
  await expect(page.locator('#intro-settings-btn')).toBeVisible();
});

test('sets up brigade photos from the German start screen without uploading', async ({ page }) => {
  const repo = 'test-wehr/fotos-quelle';
  const calls = [];
  await page.addInitScript(() => {
    localStorage.setItem('language', 'de');
    localStorage.setItem('intro_seen', 'true');
  });
  await page.route('https://api.github.com/**', route => {
    calls.push([route.request().method(), route.request().url()]);
    return route.fulfill({ json: { full_name: repo } });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'OSM Login' }).click();
  await expect(page.locator('#photo-repo')).toBeHidden();
  await page.getByLabel('Fotos an meine Feuerwehr senden').check();
  await page.getByLabel('Quell-Repo der Feuerwehr').fill(repo);
  await expect(page.getByRole('link', { name: 'GitHub-Token anlegen' })).toHaveAttribute('href', /target_name=test-wehr/);
  await page.getByLabel('Token einfügen').fill('github_pat_' + 'x'.repeat(30));
  await page.getByRole('button', { name: 'Foto-Einstellungen übernehmen' }).click();
  await expect(page.getByText('Zugang eingerichtet für ' + repo + '.')).toBeVisible();
  await page.getByLabel('Bevorzugte Aktion').selectOption({ label: 'Jetzt einreichen' });
  await page.reload();
  await page.getByRole('button', { name: 'OSM Login' }).click();
  await expect(page.getByLabel('Bevorzugte Aktion')).toHaveValue('direct');
  await page.getByRole('button', { name: /Sammlung und Einreichungen/ }).click();
  await expect(page.getByText('Ziel: ' + repo)).toBeVisible();
  expect(calls).toEqual([['GET', 'https://api.github.com/repos/' + repo]]);
});
