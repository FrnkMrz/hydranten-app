import { test, expect } from '@playwright/test';

test('opens the photo editor from the main photo-object flow with the full image in view', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'The canvas-backed camera stream is supported in Chromium.');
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
  await page.route('**/interpreter', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ elements: [] }) }));

  await page.goto('/');
  await page.waitForFunction(() => typeof window.dispatchEvent === 'function' && document.querySelector('#app'));
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('hj-photo-object', { detail: { kind: 'fire_hydrant' } })));
  await expect(page.locator('#capture-btn')).toBeVisible();
  await page.waitForFunction(() => document.querySelector('#camera-feed')?.videoWidth > 0);
  await page.locator('#capture-btn').click();

  const canvas = page.locator('#photo-redact-canvas');
  const viewport = page.locator('#photo-canvas-viewport');
  await expect(canvas).toBeVisible({ timeout: 20000 });
  const bounds = await page.evaluate(() => {
    const canvasRect = document.querySelector('#photo-redact-canvas').getBoundingClientRect();
    const viewportRect = document.querySelector('#photo-canvas-viewport').getBoundingClientRect();
    return { top: canvasRect.top, bottom: canvasRect.bottom, left: canvasRect.left, right: canvasRect.right, viewportTop: viewportRect.top, viewportBottom: viewportRect.bottom, viewportLeft: viewportRect.left, viewportRight: viewportRect.right };
  });
  expect(bounds.top).toBeGreaterThanOrEqual(bounds.viewportTop);
  expect(bounds.bottom).toBeLessThanOrEqual(bounds.viewportBottom);
  expect(bounds.left).toBeGreaterThanOrEqual(bounds.viewportLeft);
  expect(bounds.right).toBeLessThanOrEqual(bounds.viewportRight);
  await expect(page.getByRole('button', { name: 'Move photo' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Review and redact photo' })).toBeVisible();
  await viewport.evaluate((element) => { element.scrollTop = 0; element.scrollLeft = 0; });
});
