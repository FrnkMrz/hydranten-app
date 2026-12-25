import { test, expect } from '@playwright/test';

const repo = 'ff-rollhofen/fotos-quelle';
const publisher = { name: 'Freiwillige Feuerwehr Rollhofen', sourceRepo: repo, url: 'https://ff-rollhofen.github.io/fotos/' };
const registry = 'https://frnkmrz.github.io/open-object-photos/registry/publishers.json';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('language', 'de'));
  await page.route(registry, route => route.fulfill({ json: { format: 'open-object-photos-registry/1', publishers: [publisher] } }));
});

test('direct link only applies the registered target after confirmation', async ({ page }) => {
  const calls = [];
  await page.route('https://api.github.com/**', route => {
    calls.push(route.request().method());
    return route.abort();
  });
  await page.goto('/#setup=' + repo);
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText(publisher.name);
  await expect(dialog).toContainText(repo);
  await expect(page).toHaveURL(/\/$/);
  expect(await page.evaluate(() => localStorage.getItem('ofm-photos-repo'))).toBeNull();
  await page.getByText('Konfiguration übernehmen').click();
  await expect(page.locator('#photo-enabled')).toBeChecked();
  await expect(page.locator('#photo-repo')).toHaveValue(repo);
  await expect(page.locator('#photo-mode')).toHaveValue('direct');
  await expect(page.locator('#photo-access')).toBeHidden();
  await expect(page.locator('#photo-progress')).toHaveText('Nicht mit GitHub verbunden');
  expect(calls).toEqual([]);
});

test('decodes the generated PNG locally and supports cancellation', async ({ page }) => {
  await page.goto('/');
  await page.locator('#intro-settings-btn').click();
  await page.locator('#setup-file').setInputFiles('tests/e2e/fixtures/rollhofen.png');
  await expect(page.getByRole('dialog')).toContainText(repo);
  await page.getByText('Abbrechen', { exact: true }).click();
  await expect(page.locator('#photo-enabled')).not.toBeChecked();
  await expect(page.locator('#photo-repo')).toHaveValue('');
});

test('rejects unknown destinations and extra link parameters', async ({ page }) => {
  for (const id of ['other/photos', repo + '&token=fake']) {
    await page.goto('/#setup=' + id);
    await expect(page.getByRole('dialog')).toContainText(id === 'other/photos' ? 'nicht eindeutig registriert' : 'Kein gültiger');
    await expect(page.locator('#setup-confirm')).toBeHidden();
    await page.locator('#setup-cancel').click();
  }
});

test('protects a queued photo and the previous access token', async ({ page }) => {
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  await page.evaluate(async () => {
    localStorage.setItem('ofm-photos-repo', 'old/photos');
    localStorage.setItem('ofm-photos-token', 'old-token');
    const { saveQueuedPhoto } = await import('/src/services/photo-queue.js');
    await saveQueuedPhoto({ id: 'one', kind: 'fire_hydrant', name: 'demo.jpg', repo: 'old/photos', bytes: new Uint8Array([1]) });
  });
  await page.goto('/#setup=' + repo);
  await page.locator('#setup-confirm').click();
  await expect(page.locator('#setup-confirm')).toBeDisabled();
  await expect(page.locator('#setup-message')).toContainText('Im Repo old/photos liegen noch 1');
  expect(await page.evaluate(() => localStorage.getItem('ofm-photos-repo'))).toBe('old/photos');
  await page.locator('#setup-cancel').click();
  page.once('dialog', d => d.accept());
  await page.locator('#photo-reset').click();
  await expect(page.locator('#photo-reset-error')).toContainText('old/photos');
  expect(await page.evaluate(() => localStorage.getItem('ofm-photos-token'))).toBe('old-token');
});

test('only keeps the existing token for the same target', async ({ page }) => {
  await page.route('https://api.github.com/**', route => route.abort());
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  for (const previous of [repo, 'old/photos']) {
    await page.evaluate(value => {
      localStorage.setItem('ofm-photos-repo', value);
      localStorage.setItem('ofm-photos-token', 'previous');
    }, previous);
    await page.goto('/#setup=' + repo);
    await page.locator('#setup-confirm').click();
    await expect(page.locator('#setup-dialog')).not.toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem('ofm-photos-token'))).toBe(previous === repo ? 'previous' : null);
  }
});

test('both pickers read the Rollhofen QR when bitmap decoding fails', async ({ page }) => {
  await page.goto('/');
  await page.locator('#intro-settings-btn').click();
  await page.evaluate(() => {
    window.createImageBitmap = async () => { throw new Error('Unsupported file'); };
    window.BarcodeDetector = undefined;
  });
  for (const id of ['setup-camera', 'setup-file']) {
    await page.locator('#' + id).setInputFiles('tests/e2e/fixtures/rollhofen.png');
    await expect(page.locator('#setup-message')).toContainText(repo);
    await page.locator('#setup-cancel').click();
  }
});

test('unreadable image and missing QR have separate errors before registry lookup', async ({ page }) => {
  const calls = [];
  page.on('request', request => { if (request.url() === registry) calls.push(request.url()); });
  await page.goto('/');
  await page.locator('#intro-settings-btn').click();
  const file = page.locator('#setup-file');
  await file.setInputFiles({ name: 'broken.png', mimeType: 'image/png', buffer: Buffer.from('broken') });
  await expect(page.locator('#setup-message')).toContainText('nicht öffnen');
  await page.locator('#setup-cancel').click();
  const blank = await page.evaluate(() => document.createElement('canvas').toDataURL().split(',')[1]);
  await file.setInputFiles({ name: 'blank.png', mimeType: 'image/png', buffer: Buffer.from(blank, 'base64') });
  await expect(page.locator('#setup-message')).toContainText('Kein QR-Code erkannt');
  await expect(page.locator('#setup-confirm')).toBeHidden();
  expect(calls).toEqual([]);
});

test('manual access still works for brigades without GitHub sign-in', async ({ page }) => {
  const other = 'other/photos';
  await page.route(registry, route => route.fulfill({ json: {
    format: 'open-object-photos-registry/1', publishers: [{ ...publisher, sourceRepo: other }]
  } }));
  await page.route('https://api.github.com/**', route => route.fulfill({ json: { full_name: other } }));
  await page.goto('/#setup=' + other);
  await page.locator('#setup-confirm').click();
  await expect(page.locator('#photo-login')).toBeHidden();
  await expect(page.locator('#photo-token-link')).toHaveAttribute('href', /target_name=other/);
  await page.locator('#photo-token').fill('github_pat_' + 'x'.repeat(30));
  await page.locator('#photo-save-settings').click();
  const badge = page.getByText('✓ Fotozugang eingerichtet');
  await expect(badge).toBeVisible();
  await page.evaluate(() => localStorage.setItem('test-other', 'keep'));
  await page.reload();
  await page.locator('#intro-settings-btn').click();
  await expect(badge).toBeVisible();
  await expect(page.locator('#photo-token')).toBeHidden();
  const reset = page.getByRole('button', { name: 'Fotoeinrichtung zurücksetzen' });
  page.once('dialog', d => d.dismiss());
  await reset.click();
  await expect(badge).toBeVisible();
  page.once('dialog', d => d.accept());
  await reset.click();
  await expect(page.locator('#setup-scan')).toBeVisible();
  await expect(page.locator('#photo-enabled')).not.toBeChecked();
  expect(await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('ofm-photos-')))).toEqual([]);
  expect(await page.evaluate(() => localStorage.getItem('test-other'))).toBe('keep');
});

test('blank setup and failed scan never list registered brigades', async ({ page }) => {
  await page.goto('/');
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#setup-scan')).toBeVisible();
  await expect(page.locator('#setup-browse')).toHaveCount(0);
  const blank = await page.evaluate(() => document.createElement('canvas').toDataURL().split(',')[1]);
  await page.locator('#setup-camera').setInputFiles({ name: 'blank.png', mimeType: 'image/png', buffer: Buffer.from(blank, 'base64') });
  await expect(page.locator('#setup-message')).toContainText('Kein QR-Code erkannt');
  await expect(page.locator('#setup-recover, #setup-choices')).toHaveCount(0);
  await expect(page.locator('#setup-confirm')).toBeHidden();
});

test('explicit logout restores blank QR setup and retains queued photos', async ({ page }) => {
  await page.route('https://api.github.com/**', route => route.abort());
  await page.route('https://*.openstreetmap.org/**', route => route.abort());
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  await page.evaluate(async repo => {
    localStorage.setItem('osm-auth', JSON.stringify({ access_token: 'mock', expires_at: Date.now() + 3600000 }));
    localStorage.setItem('osm_user_name', 'Test');
    localStorage.setItem('ofm-photos-enabled', 'true');
    localStorage.setItem('ofm-photos-repo', repo);
    localStorage.setItem('ofm-photos-token', 'previous');
    localStorage.setItem('ofm-photos-mode', 'direct');
    const { saveQueuedPhoto } = await import('/src/services/photo-queue.js');
    await saveQueuedPhoto({ id: 'one', kind: 'fire_hydrant', name: 'demo.jpg', repo, bytes: new Uint8Array([1]) });
  }, repo);
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#photo-current')).toHaveText(repo);
  await page.evaluate(() => {
    localStorage.setItem('ofm-photos-login', 'pending');
    localStorage.setItem('ofm-photos-session', 'session');
  });
  await page.locator('#real-logout-btn').click();
  await expect(page.locator('#setup-scan')).toBeVisible();
  await expect(page.locator('#photo-enabled')).not.toBeChecked();
  await expect(page.locator('#photo-repo')).toHaveValue('');
  await expect(page.locator('#photo-overview')).toBeHidden();
  expect(await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('ofm-photos-')))).toEqual([]);
  expect(await page.evaluate(async repo => {
    const { listQueuedPhotos } = await import('/src/services/photo-queue.js');
    return (await listQueuedPhotos(repo)).length;
  }, repo)).toBe(1);
  await page.reload();
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#setup-scan')).toBeVisible();
  await expect(page.locator('#photo-current')).toBeEmpty();
});

test('GitHub returns to settings and checks write access without copying a token', async ({ page }) => {
  const worker = 'https://oop-photo-login.aedjaeger.workers.dev';
  const token = 'ghu_' + 'x'.repeat(36);
  let challenge;
  await page.route(worker + '/begin', route => {
    challenge = new URLSearchParams(route.request().postData()).get('challenge');
    return route.fulfill({ contentType: 'text/html', body: '<a href="http://localhost:5173/#photo-return">GitHub OK</a>' });
  });
  await page.route(worker + '/finish', async route => {
    const { createHash } = await import('node:crypto');
    expect(createHash('sha256').update(route.request().postData()).digest('base64url')).toBe(challenge);
    return route.fulfill({ json: { access_token: token, expires_in: 28800 }, headers: { 'Access-Control-Allow-Origin': '*' } });
  });
  await page.route('https://api.github.com/repos/' + repo, route => {
    expect(route.request().headers().authorization).toBe('Bearer ' + token);
    return route.fulfill({ json: { full_name: repo, permissions: { push: true } } });
  });
  await page.goto('/#setup=' + repo);
  await page.locator('#setup-confirm').click();
  await page.getByRole('button', { name: 'Mit GitHub anmelden' }).click();
  await page.getByText('GitHub OK').click();
  await expect(page.getByRole('dialog')).toContainText('Du kannst jetzt Fotos an die FF Rollhofen senden.');
  await page.locator('#msg-overlay-close-btn').click();
  await expect(page.locator('#photo-progress')).toHaveText('✓ Mit GitHub verbunden');
  await page.reload();
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#photo-progress')).toHaveText('✓ Mit GitHub verbunden');
  await expect(page.locator('#photo-access')).toBeHidden();
  await expect(page).toHaveURL(/5173\/$/);
  await expect(page.locator('#photo-token')).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('ofm-photos-login'))).toBeNull();
  page.once('dialog', d => d.accept());
  await page.locator('#photo-reset').click();
  await expect(page.locator('#setup-scan')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('ofm-photos-session'))).toBeNull();
});

test('installed app picks up authorization on focus even when Safari has separate storage', async ({ page }) => {
  const token = 'ghu_' + 's'.repeat(36);
  let attempts = 0;
  await page.route('https://oop-photo-login.aedjaeger.workers.dev/finish', route => route.fulfill({
    status: ++attempts === 1 ? 202 : 200,
    json: { access_token: token, expires_in: 28800 }, headers: { 'Access-Control-Allow-Origin': '*' }
  }));
  await page.route('https://api.github.com/repos/' + repo, route => route.fulfill({
    json: { full_name: repo, permissions: { push: true } }
  }));
  await page.goto('/#setup=' + repo);
  await page.locator('#setup-confirm').click();
  await expect(page.locator('#photo-login')).toBeVisible();
  await page.evaluate(repo => {
    localStorage.setItem('ofm-photos-login', JSON.stringify({ repo, verifier: 'v'.repeat(43), until: Date.now() + 600000 }));
    window.dispatchEvent(new Event('focus'));
  }, repo);
  await expect(page.getByRole('dialog')).toContainText('Du kannst jetzt Fotos an die FF Rollhofen senden.');
  await page.locator('#msg-overlay-close-btn').click();
  await expect(page.locator('#photo-progress')).toHaveText('✓ Mit GitHub verbunden');
  await expect(page.locator('#photo-login')).toBeHidden();
  await page.getByRole('button', { name: 'GitHub-Verbindung trennen' }).click();
  await expect(page.locator('#photo-progress')).toHaveText('Nicht mit GitHub verbunden');
  await expect(page.locator('#photo-login')).toBeVisible();
  await expect(page.locator('#photo-token')).toBeHidden();
  await expect(page.locator('#photo-current')).toHaveText(repo);
});

test('return in a separate tab with no verifier cannot grant access', async ({ page }) => {
  await page.goto('/#photo-return');
  await expect(page.locator('#photo-login-message')).toContainText('Wechsle zurück');
  expect(await page.evaluate(() => localStorage.getItem('ofm-photos-session'))).toBeNull();
});

test('cancelled login gives feedback and a retry instead of a token field', async ({ page }) => {
  await page.route('https://oop-photo-login.aedjaeger.workers.dev/finish', route => route.fulfill({
    status: 403, headers: { 'Access-Control-Allow-Origin': '*' }
  }));
  await page.goto('/#setup=' + repo);
  await page.locator('#setup-confirm').click();
  await page.evaluate(repo => {
    localStorage.setItem('ofm-photos-login', JSON.stringify({ repo, verifier: 'v'.repeat(43), until: Date.now() + 600000 }));
    location.hash = 'photo-return';
  }, repo);
  await expect(page.getByRole('dialog')).toContainText('Anmeldung nicht abgeschlossen');
  await page.locator('#msg-overlay-close-btn').click();
  await expect(page.locator('#photo-login')).toBeVisible();
  await expect(page.locator('#photo-access')).toBeHidden();
  await expect(page.locator('#photo-progress')).toHaveText('Nicht mit GitHub verbunden');
});

test('loss of network or permissions never displays a false success', async ({ page }) => {
  let response = 503;
  await page.route('https://api.github.com/repos/' + repo, route => route.fulfill({
    status: response, json: { full_name: repo, permissions: { push: false } }
  }));
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  await page.evaluate(repo => {
    localStorage.setItem('ofm-photos-repo', repo);
    localStorage.setItem('ofm-photos-enabled', 'true');
    localStorage.setItem('ofm-photos-session', JSON.stringify({ repo, token: 'ghu_' + 'x'.repeat(36), until: Date.now() + 600000 }));
  }, repo);
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#photo-progress')).toContainText('gerade nicht prüfbar');
  for (const [status, message] of [[200, 'Kein Schreibzugriff'], [401, 'Nicht mit GitHub verbunden']]) {
    response = status;
    await page.reload();
    await page.locator('#intro-settings-btn').click();
    await expect(page.locator('#photo-progress')).toContainText(message);
    await expect(page.locator('#photo-access')).toBeHidden();
  }
});

test('open settings stop showing connected when the session expires', async ({ page }) => {
  await page.route('https://api.github.com/repos/' + repo, route => route.fulfill({
    json: { full_name: repo, permissions: { push: true } }
  }));
  await page.clock.install();
  await page.goto('/');
  await page.locator('#intro-settings-btn').waitFor();
  await page.evaluate(repo => {
    localStorage.setItem('ofm-photos-repo', repo);
    localStorage.setItem('ofm-photos-enabled', 'true');
    localStorage.setItem('ofm-photos-session', JSON.stringify({ repo, token: 'ghu_' + 't'.repeat(36), until: Date.now() + 60000 }));
  }, repo);
  await page.locator('#intro-settings-btn').click();
  await expect(page.locator('#photo-progress')).toHaveText('✓ Mit GitHub verbunden');
  await page.clock.fastForward(61000);
  await expect(page.locator('#photo-progress')).toHaveText('Nicht mit GitHub verbunden');
  await expect(page.locator('#photo-login')).toBeVisible();
  await expect(page.locator('#photo-token')).toBeHidden();
});
