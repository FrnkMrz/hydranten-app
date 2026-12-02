// Takes the screenshots for the docs (/help/) from the running app in a phone-sized Chromium window and measures
// where the explained controls are, so the numbered markers in the pictures follow the interface on their own.
//
//   npm run dev                       (in a second terminal; or set HELP_SHOTS_URL)
//   npm run help:shots                (all docs languages)
//   npm run help:shots -- de          (one language)
//
// Writes public/help/img/<lang>-<shot>.jpg and help/shots.json (marker positions in percent).
//
// Nothing is sent to OpenStreetMap: GPS, compass, camera and the OSM login are simulated in the page, and every
// request that would change data (changesets, nodes) is answered by the script. Map tiles, hydrant data and
// object details are read live, so the pictures show real hydrants.
//
// Camera picture: put a photo of a hydrant (portrait, about 3:4) at help/shots/camera.jpg to show it in the
// camera and form screenshots. Without it the script draws a simple stand-in.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { listHelpLanguages } from '../scripts/build-help.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const imgDir = join(root, 'public', 'help', 'img');
const shotsFile = join(root, 'help', 'shots.json');
mkdirSync(imgDir, { recursive: true });

const BASE = (process.env.HELP_SHOTS_URL || 'http://localhost:5173/').replace(/\/?$/, '/');
const ONLY = process.argv.slice(2).filter((a) => /^[a-z]{2}$/.test(a));
const LANGS = listHelpLanguages(root).filter((l) => !ONLY.length || ONLY.includes(l));

// Fixed place with mapped hydrants and a defibrillator nearby: a residential street in Nuremberg.
const POSITION = { latitude: 49.4590, longitude: 11.0930, accuracy: 4 };
const HEADING = 38;
const USER = 'HydrantenFan';
const PHONE = { width: 390, height: 844 };

const cameraPhoto = join(root, 'help', 'shots', 'camera.jpg');
const cameraDataUrl = existsSync(cameraPhoto) ? `data:image/jpeg;base64,${readFileSync(cameraPhoto).toString('base64')}` : null;

/** Runs in the page before the app: fake login, GPS, compass and camera. */
function pageSetup({ lang, user, position, heading, photo }) {
  localStorage.setItem('language', lang);
  localStorage.setItem('osm-auth', JSON.stringify({ access_token: 'docs-screenshot', expires_at: Date.now() + 36e5, token_type: 'Bearer' }));
  localStorage.setItem('osm_user_name', user);
  localStorage.setItem('hydrant_count_' + user, '137');
  localStorage.setItem('hydrant_count_ts_' + user, String(Date.now()));

  const fix = () => ({ coords: { ...position, heading: null, altitude: null, altitudeAccuracy: null, speed: null }, timestamp: Date.now() });
  navigator.geolocation.getCurrentPosition = (ok) => setTimeout(() => ok(fix()), 50);
  navigator.geolocation.watchPosition = (ok) => { setTimeout(() => ok(fix()), 50); return setInterval(() => ok(fix()), 1000); };
  navigator.geolocation.clearWatch = (id) => clearInterval(id);

  // Compass: the app listens for deviceorientationabsolute (alpha counts counter-clockwise)
  const sendHeading = () => {
    for (const type of ['deviceorientationabsolute', 'deviceorientation']) {
      const e = new Event(type);
      Object.assign(e, { alpha: (360 - heading) % 360, beta: 80, gamma: 0, absolute: true, webkitCompassHeading: heading });
      window.dispatchEvent(e);
    }
  };
  setInterval(sendHeading, 120);

  // Camera: a canvas stream with the photo (or a drawn stand-in)
  const canvas = document.createElement('canvas');
  canvas.width = 1080; canvas.height = 1440;
  const ctx = canvas.getContext('2d');
  const drawStandIn = () => {
    const g = ctx.createLinearGradient(0, 0, 0, 1440);
    g.addColorStop(0, '#9fb4c4'); g.addColorStop(0.42, '#c9d3d6'); g.addColorStop(0.43, '#8c8a85'); g.addColorStop(1, '#5f5d59');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 1440);
    ctx.fillStyle = '#b9a78f'; ctx.fillRect(0, 300, 1080, 330);          // house front
    ctx.fillStyle = '#7d6c58'; for (let x = 60; x < 1080; x += 220) ctx.fillRect(x, 360, 120, 170);
    ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 4;              // paving
    for (let y = 700; y < 1440; y += 90) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1080, y); ctx.stroke(); }
    ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.beginPath(); ctx.ellipse(560, 1190, 190, 40, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c62a1f';                                            // pillar hydrant
    ctx.fillRect(450, 700, 220, 480);
    ctx.beginPath(); ctx.arc(560, 700, 110, Math.PI, 0); ctx.fill();
    ctx.fillRect(380, 820, 70, 90); ctx.fillRect(670, 820, 70, 90);
    ctx.fillStyle = '#9e1d15'; ctx.fillRect(430, 1150, 260, 40); ctx.fillRect(540, 560, 40, 40);
    ctx.fillStyle = '#e8e2d6'; ctx.fillRect(450, 760, 220, 26);
  };
  if (photo) {
    const img = new Image();
    img.onload = () => {
      const s = Math.max(1080 / img.width, 1440 / img.height);
      ctx.drawImage(img, (1080 - img.width * s) / 2, (1440 - img.height * s) / 2, img.width * s, img.height * s);
    };
    img.src = photo;
    drawStandIn();
  } else drawStandIn();
  const stream = canvas.captureStream(10);
  setInterval(() => { ctx.fillStyle = 'rgba(0,0,0,0.002)'; ctx.fillRect(0, 0, 1, 1); }, 100); // keep frames coming
  navigator.mediaDevices.getUserMedia = async () => stream;
  navigator.mediaDevices.enumerateDevices = async () => [{ kind: 'videoinput', deviceId: 'docs', label: 'Docs camera', groupId: 'docs' }];
}

const CHANGESETS = (lang) => {
  const where = ['Nürnberg', 'Fürth', 'Erlangen', 'Schnaittach', 'Lauf an der Pegnitz', 'Nürnberg'];
  const what = ['Adding Hydrant', 'Updating Hydrant #1234567', 'Adding Hydrant', 'Adding AED', 'Adding Cistern', 'Updating Hydrant #7654321'];
  return `<?xml version="1.0"?><osm>${what.map((w, i) => `<changeset id="${15800000 + 9137 * (6 - i)}" created_at="2026-11-${String(28 - i * 3).padStart(2, '0')}T1${i}:2${i}:00Z" closed_at="2026-11-${String(28 - i * 3).padStart(2, '0')}T1${i}:25:00Z" open="false" user="${USER}"><tag k="comment" v="${w} in ${where[i]} via Hydranten Jäger"/><tag k="created_by" v="Hydranten Jäger v1.9.0"/></changeset>`).join('')}</osm>`;
};

async function mockApis(page, lang) {
  // Login check and profile
  await page.route('**/api/0.6/user/details*', (r) => r.fulfill({ status: 200, contentType: 'application/xml',
    body: `<?xml version="1.0"?><osm><user id="1" display_name="${USER}" account_created="2020-01-01T00:00:00Z"><changesets count="212"/></user></osm>` }));
  await page.route('**/api/0.6/changesets?*', (r) => r.fulfill({ status: 200, contentType: 'application/xml', body: CHANGESETS(lang) }));
  // Never write to OSM
  await page.route('**/api/0.6/changeset/create', (r) => r.fulfill({ status: 200, body: '158123456' }));
  await page.route('**/api/0.6/changeset/*/close', (r) => r.fulfill({ status: 200, body: '' }));
  await page.route('**/api/0.6/node/create', (r) => r.fulfill({ status: 200, body: '12345678901' }));
  // Way check of the opened hydrant: answered as "not part of a way", so the position mode can be shown
  await page.route(/\/api\/0\.6\/node\/\d+\/ways$/, (r) => r.fulfill({ status: 200, contentType: 'application/xml', body: '<?xml version="1.0"?><osm version="0.6"></osm>' }));
  // Opening a hydrant: the real node (position, version), with example tags so the form shows filled fields.
  // Defibrillators keep their real tags. Saving is answered by the script.
  await page.route(/\/api\/0\.6\/node\/\d+(\.json)?$/, async (r) => {
    if (r.request().method() !== 'GET') return r.fulfill({ status: 200, body: '2' });
    try {
      const res = await r.fetch();
      let body = await res.text();
      if (!/k="emergency" v="defibrillator"/.test(body)) {
        const example = { emergency: 'fire_hydrant', 'fire_hydrant:type': 'underground', 'fire_hydrant:diameter': '100',
          'fire_hydrant:diameter:signed': 'yes', ref: '117', water_source: 'main' };
        const tags = Object.entries(example).map(([k, v]) => `<tag k="${k}" v="${v}"/>`).join('');
        body = body.replace(/<node([^>]*?)\/>/, '<node$1></node>').replace(/(<node[^>]*>)[\s\S]*?(<\/node>)/, `$1${tags}$2`);
      }
      const headers = res.headers();
      delete headers['content-length'];
      delete headers['content-encoding'];
      await r.fulfill({ status: res.status(), headers, body });
    } catch { /* page already closed */ }
  });
  await page.route('**/nominatim.openstreetmap.org/**', (r) => r.fulfill({ status: 200, contentType: 'application/json',
    body: JSON.stringify({ display_name: 'Hauptmarkt, Nürnberg', address: { road: 'Hauptmarkt', city: 'Nürnberg', postcode: '90403' } }) }));
  // Rank count (global Overpass query for the user): answer from the script
  await page.route('**/interpreter', async (r) => {
    const body = r.request().postData() || '';
    if (decodeURIComponent(body).includes(`user:"${USER}"`) || decodeURIComponent(body).includes(USER)) {
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ elements: [{ type: 'count', tags: { nodes: '137', total: '137' } }] }) });
    }
    return r.continue();
  });
  // Regional hydrant data (OpenFireMap pipeline): its CORS rules only admit hydrantenjaeger.de, so the script
  // fetches it itself and hands it to the page
  await page.route('https://pipeline.openfiremap.org/**', async (r) => {
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-expose-headers': '*' };
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cors });
    try {
      const res = await r.fetch();
      await r.fulfill({ response: res, headers: { ...res.headers(), ...cors } });
    } catch { /* page already closed */ }
  });
  // Avatar: none
  await page.route('**/*.gravatar.com/**', (r) => r.abort());
}

function anchor(box, where = 'center') {
  switch (where) {
    case 'below': return { x: box.x + box.width / 2, y: box.y + box.height + 14 };
    case 'above': return { x: box.x + box.width / 2, y: box.y - 14 };
    case 'right': return { x: box.x + box.width - 18, y: box.y + box.height / 2 };
    case 'left': return { x: box.x + 18, y: box.y + box.height / 2 };
    case 'outleft': return { x: box.x - 16, y: box.y + box.height / 2 };
    case 'topright': return { x: box.x + box.width - 14, y: box.y + 14 };
    case 'topleft': return { x: box.x + 14, y: box.y + 14 };
    default: return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }
}

/** Marker positions in percent of the screenshot, from element boxes. */
async function measure(page, spots) {
  const out = {};
  for (const [id, spec] of Object.entries(spots)) {
    const [target, where] = Array.isArray(spec) ? spec : [spec];
    const loc = typeof target === 'string' ? page.locator(target).first() : target;
    const box = loc ? await loc.boundingBox().catch(() => null) : null;
    if (!box) { console.warn(`  marker ${id}: not found`); continue; }
    const p = anchor(box, where);
    const x = Math.min(96, Math.max(4, 100 * p.x / PHONE.width));
    const y = Math.min(97, Math.max(3, 100 * p.y / PHONE.height));
    out[id] = { x: +x.toFixed(2), y: +y.toFixed(2) };
  }
  return out;
}

async function shoot(page, lang, name) {
  await page.screenshot({ path: join(imgDir, `${lang}-${name}.jpg`), type: 'jpeg', quality: 80 });
  console.log(`  ${lang}-${name}.jpg`);
}

const settle = (page, ms = 600) => page.waitForTimeout(ms);

/** Home screen: map zoomed out one step, hydrants loaded, status pill gone. */
async function openHome(page) {
  await page.goto(BASE);
  await page.locator('#start-btn').waitFor();
  await page.waitForFunction(() => document.querySelectorAll('.hydrant-custom-icon').length >= 2, null, { timeout: 60000 })
    .catch(() => console.warn('  (hydrant data slow)'));
  await settle(page, 1500);
  await page.locator('#intro-map').focus();
  await page.keyboard.press('Minus');
  await page.waitForFunction(() => document.querySelector('#hydrant-data-status')?.classList.contains('hidden'), null, { timeout: 30000 }).catch(() => {});
  await page.locator('#intro-map').evaluate((el) => el.blur());
  await settle(page, 2500);
}

/** The map marker closest to the upper middle of the map (so it is not at an edge). */
async function pickMarker(page, kind) {
  const inner = kind === 'aed' ? '.aed-marker-visual' : '.hydrant-marker-visual:not(.aed-marker-visual)';
  let best = null;
  for (const h of await page.locator(`.hydrant-custom-icon:has(${inner})`).all()) {
    const b = await h.boundingBox();
    if (!b || b.y < 70 || b.y > 360 || b.x < 30 || b.x > PHONE.width - 50) continue;
    const d = Math.hypot(b.x - PHONE.width / 2, b.y - 200);
    if (!best || d < best.d) best = { h, d };
  }
  return best?.h || null;
}

/** Scrolls the form so that an element sits near the top of its scroll area. */
async function scrollTo(page, selector, offset = 12) {
  await page.locator(selector).first().evaluate((el, off) => {
    const box = el.closest('.overflow-y-auto') || document.scrollingElement;
    box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - off;
  }, offset);
  await settle(page, 500);
}

async function run() {
  const browser = await chromium.launch();
  const shots = existsSync(shotsFile) ? JSON.parse(readFileSync(shotsFile, 'utf8')) : {};

  for (const lang of LANGS) {
    console.log(`[${lang}]`);
    // Keep earlier positions for anything this run cannot measure again
    const out = (shots[lang] = { ...(shots[lang] || {}) });
    const context = await browser.newContext({
      viewport: PHONE, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
      locale: lang === 'de' ? 'de-DE' : 'en-GB', timezoneId: 'Europe/Berlin',
      permissions: ['geolocation', 'camera'], geolocation: POSITION,
      serviceWorkers: 'block', reducedMotion: 'reduce',
    });
    await context.addInitScript(pageSetup, { lang, user: USER, position: POSITION, heading: HEADING, photo: cameraDataUrl });
    const page = await context.newPage();
    await mockApis(page, lang);

    // 1) Home screen
    await openHome(page);
    out.home = await measure(page, {
      hydrant: [await pickMarker(page, 'hydrant'), 'center'],
      aed: [await pickMarker(page, 'aed'), 'center'],
      me: ['.leaflet-marker-icon:not(.hydrant-custom-icon)', 'center'],
      fullscreen: '#edit-mode-btn',
      locate: '#locate-me-btn',
      steps: ['.hj-steps', 'center'],
      start: ['#start-btn', 'left'],
      language: '#lang-btn',
      account: ['#intro-settings-btn', 'above'],
      info: '#intro-info-btn',
    });
    await shoot(page, lang, 'home');

    // 1b) Info dialog
    await page.locator('#intro-info-btn').click();
    await settle(page, 800);
    await shoot(page, lang, 'info');
    await page.locator('#close-intro-info-btn').click().catch(() => page.keyboard.press('Escape'));
    await settle(page);

    // 1c) Map in full screen
    await page.locator('#edit-mode-btn').click();
    await settle(page, 1500);
    out['map-full'] = await measure(page, { close: '#close-fullscreen-btn', locate: '#locate-me-btn' });
    await shoot(page, lang, 'map-full');
    await page.locator('#close-fullscreen-btn').click();
    await settle(page);

    // 2) Camera
    await page.locator('#start-btn').click();
    await page.locator('#capture-btn').waitFor();
    await page.waitForFunction(() => /\d/.test(document.querySelector('#gps-status')?.textContent || ''), null, { timeout: 15000 }).catch(() => {});
    await settle(page, 2500);
    out.camera = await measure(page, {
      back: '#back-to-intro-btn',
      gps: ['#gps-status', 'outleft'],
      compass: ['#compass-heading', 'center'],
      shutter: '#capture-btn',
    });
    await shoot(page, lang, 'camera');

    // 3) Form after the photo
    await page.locator('#capture-btn').click();
    await page.locator('#submit-img-btn').waitFor({ timeout: 30000 });
    await settle(page, 3000);
    out['form-top'] = await measure(page, {
      back: '#retake-btn',
      marker: ['#map .leaflet-marker-icon', 'center'],
      expand: '#map-expand-btn',
      photo: ['#preview-img', 'center'],
      type: ['#type-grid-main', 'center'],
      upload: ['#submit-img-btn', 'left'],
    });
    await shoot(page, lang, 'form-top');

    // 3a) Photo enlarged: save a copy with GPS position
    await page.locator('#preview-img').click();
    await page.locator('#zoom-save-btn').waitFor({ timeout: 10000 }).catch(() => {});
    await settle(page, 800);
    out.photo = await measure(page, { save: ['#zoom-save-btn', 'above'], cancel: ['#zoom-back-btn', 'above'] });
    await shoot(page, lang, 'photo');
    await page.locator('#zoom-back-btn').click().catch(() => {});
    await settle(page, 600);

    await page.locator('#type-grid-main button[data-value="underground"]').click();
    await settle(page);
    await scrollTo(page, '#type-grid-main', 44);
    out['form-type'] = await measure(page, {
      main: ['#type-grid-main', 'center'],
      more: ['#type-grid-secondary', 'center'],
      aed: ['#type-grid-aed', 'center'],
      sign: ['#sign-container', 'center'],
    });
    await shoot(page, lang, 'form-type');

    await page.locator('button[data-value="sidewalk"]').first().click();
    await page.locator('#hydrant-diameter').fill('100');
    await page.locator('#hydrant-ref').fill('H-117').catch(() => {});
    await page.locator('#hydrant-diameter').blur();
    await scrollTo(page, '#position-container', 16);
    out['form-details'] = await measure(page, {
      position: ['#position-container', 'center'],
      diameter: ['#hydrant-diameter', 'right'],
      ref: ['#hydrant-ref', 'right'],
      source: ['#water-source-container', 'center'],
    });
    await shoot(page, lang, 'form-details');

    // 3b) Upload (answered by the script, nothing reaches OSM)
    await page.locator('#submit-img-btn').click();
    await page.locator('#overlay-close-btn').waitFor({ timeout: 30000 }).catch(() => {});
    await settle(page, 1200);
    await shoot(page, lang, 'upload');

    // 4) Edit an existing hydrant (loaded live from OSM, read only)
    await openHome(page);
    const hydrant = await pickMarker(page, 'hydrant');
    if (hydrant) {
      await hydrant.click();
      await page.locator('#confirm-title').waitFor({ timeout: 30000 });
      await page.waitForFunction(() => document.querySelectorAll('#map .leaflet-tile-loaded').length >= 4, null, { timeout: 20000 }).catch(() => {});
      await settle(page, 2500);
      out.edit = await measure(page, {
        marker: ['#map .leaflet-marker-icon', 'center'],
        way: ['#way-status', 'left'],
        change: ['#position-change-btn', 'above'],
      });
      await shoot(page, lang, 'edit');

      // Position mode with crosshair (only if OSM confirms the point is in no way)
      await page.waitForFunction(() => !document.querySelector('#position-change-btn')?.disabled, null, { timeout: 15000 }).catch(() => {});
      if (await page.locator('#position-change-btn').isEnabled()) {
        await page.locator('#position-change-btn').click();
        await settle(page, 1500);
        out['edit-position'] = await measure(page, {
          cross: ['#map-shell', 'center'],
          restore: ['#position-original-btn', 'above'],
          cancel: ['#position-cancel-btn', 'above'],
          apply: ['#position-apply-btn', 'above'],
        });
        await shoot(page, lang, 'edit-position');
        await page.locator('#position-cancel-btn').click();
        await settle(page, 800);
      } else {
        console.warn('  position change locked for this hydrant, edit-position not retaken');
      }

      // One change, so the button turns into "Update OSM"
      await page.locator('button[data-value="sidewalk"]').first().click();
      await scrollTo(page, '#confirm-title', 8);
      out['edit-form'] = await measure(page, {
        type: ['#type-grid-main', 'center'],
        position: ['#position-container', 'center'],
        update: ['#submit-img-btn', 'left'],
      });
      await shoot(page, lang, 'edit-form');
      await scrollTo(page, '#delete-section', 260);
      out['edit-delete'] = await measure(page, { delete: '#delete-hydrant-btn' });
      await shoot(page, lang, 'edit-delete');
    }

    // 5) Defibrillator (live data: one retry if OSM is slow)
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        await openHome(page);
        const aed = await pickMarker(page, 'aed');
        if (!aed) { console.warn('  no defibrillator on the map'); break; }
        await aed.click();
        await page.locator('#confirm-title').waitFor({ timeout: 30000 });
        await page.waitForFunction(() => document.querySelectorAll('#map .leaflet-tile-loaded').length >= 4, null, { timeout: 20000 }).catch(() => {});
        await settle(page, 2500);
        await scrollTo(page, '#aed-form-container', 8);
        out.aed = await measure(page, {
          where: ['#aed-location', 'right'],
          access: ['#aed-access-label', 'center'],
          hours: ['#aed-hours-label', 'center'],
        });
        await shoot(page, lang, 'aed');
        break;
      } catch (err) {
        console.warn(`  defibrillator, attempt ${attempt}: ${err.message.split('\n')[0]}`);
      }
    }

    // 6) Settings, rank, rank list, history
    const openSettings = async () => {
      await openHome(page);
      await page.locator('#intro-settings-btn').click();
      await page.locator('#gamification-container:not(.hidden)').waitFor({ timeout: 20000 }).catch(() => {});
      await settle(page, 2000);
    };
    await openSettings();
    out.settings = await measure(page, {
      style: ['#map-style-options', 'above'],
      account: ['#user-display', 'above'],
      history: ['#history-btn', 'left'],
      back: ['#back-btn', 'left'],
    });
    await shoot(page, lang, 'settings');

    await scrollTo(page, '#gamification-container', 80);
    await shoot(page, lang, 'settings-rank');

    await page.locator('#gamification-container').click();
    await page.locator('#rank-list-container').waitFor({ timeout: 15000 }).catch(() => {});
    await settle(page, 1500);
    await shoot(page, lang, 'ranks');

    await openSettings();
    await page.locator('#history-btn').click();
    await page.locator('#history-content a, #history-content li').first().waitFor({ timeout: 15000 }).catch(() => {});
    await settle(page, 1500);
    await shoot(page, lang, 'history');

    await context.close();
    // Save after every language, so one failing language does not lose the others
    writeFileSync(shotsFile, `${JSON.stringify(shots, null, 2)}\n`);
  }
  await browser.close();
}

run().catch((err) => { console.error(err); process.exit(1); });
