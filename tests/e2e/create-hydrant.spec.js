
import { test, expect } from '@playwright/test';
import { mockDelivery, repo } from './photo-delivery.js';

async function mockGeolocation(page, accuracy) {
    await page.addInitScript(({ accuracyMeters }) => {
        const makePosition = () => ({
            coords: {
                latitude: 48.137154,
                longitude: 11.576124,
                accuracy: accuracyMeters,
                heading: null
            },
            timestamp: Date.now()
        });

        navigator.geolocation.getCurrentPosition = success => success(makePosition());
        navigator.geolocation.watchPosition = success => {
            success(makePosition());
            return 1;
        };
        navigator.geolocation.clearWatch = () => {};
    }, { accuracyMeters: accuracy });
}

test.describe('Create Hydrant Flow', () => {

    test.beforeEach(async ({ context, browserName }) => {
        // WebKit does not expose Playwright's synthetic "camera" permission.
        // The app's camera fallback still exercises the remaining capture flow.
        const permissions = browserName === 'chromium'
            ? ['geolocation', 'camera']
            : ['geolocation'];
        await context.grantPermissions(permissions);
    });

    test('Create a new hydrant (Happy Path)', async ({ page }) => createHydrant(page));

    test('reuses the photo only after OSM success and separate consent', async ({ page, browserName }) => {
        test.skip(browserName !== 'chromium', 'Needs a canvas-backed camera stream.');
        await createHydrant(page, true);
    });

    async function createHydrant(page, withPhoto = false) {
        const delivery = withPhoto && await mockDelivery(page);
        if (withPhoto) {
            await page.addInitScript(target => {
                localStorage.setItem('ofm-photos-repo', target);
                localStorage.setItem('ofm-photos-enabled', 'true');
                localStorage.setItem('ofm-photos-token', 'github_pat_' + 't'.repeat(40));
                window.cameraStarts = 0;
                navigator.mediaDevices.getUserMedia = async () => {
                    window.cameraStarts++;
                    const source = document.createElement('canvas');
                    source.width = 960;
                    source.height = 1280;
                    source.getContext('2d').fillRect(0, 0, 960, 1280);
                    const stream = source.captureStream(1);
                    source.getContext('2d').fillRect(0, 0, 1, 1);
                    return stream;
                };
            }, repo);
        }
        // --- MOCKS ---

        // 1. Geolocation
        await mockGeolocation(page, 5);

        // 2. Auth (Seed LocalStorage)
        await page.addInitScript(() => {
            localStorage.setItem('osm-auth', JSON.stringify({
                access_token: 'mock_token',
                expires_at: Date.now() + 3600000,
                token_type: 'Bearer'
            }));
            localStorage.setItem('osm_user_name', 'PlaywrightUser');
        });

        // 3. Mock OSM API

        // 3a. Nominatim (Reverse Geocode)
        await page.route('**/nominatim.openstreetmap.org/reverse*', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    display_name: 'Marienplatz, München',
                    address: { road: 'Marienplatz', city: 'München', postcode: '80331' }
                })
            });

        });

        // 3b. Create Changeset (PUT /api/0.6/changeset/create)
        await page.route('**/api/0.6/changeset/create', async route => {
            if (route.request().method() === 'PUT') {
                await route.fulfill({ status: 200, body: '123456' }); // Return Changelog ID
            } else {
                await route.continue();
            }
        });

        // 3c. Create Node (PUT /api/0.6/node/create)
        await page.route('**/api/0.6/node/create', async route => {
            if (route.request().method() === 'PUT') {
                // Verify payload tags if needed, but for now just success
                await route.fulfill({ status: 200, body: '987654321' }); // Return Node ID
            } else {
                await route.continue();
            }
        });

        // 3d. Close Changeset (PUT /api/0.6/changeset/*/close)
        await page.route('**/api/0.6/changeset/*/close', async route => {
            await route.fulfill({ status: 200 });
        });

        // 3e. Overpass (Prevent errors on load)
        await page.route('**/interpreter', async route => {
            await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ elements: [] }) });
        });


        // --- ACTION ---

        // 1. Load App
        await page.goto('/');

        // 2. Click Start (if visible, dependent on auto-start logic but usually "Starten" is there)
        const startBtn = page.locator('#start-btn');
        await expect(startBtn).toBeVisible();
        await startBtn.click();

        // 3. Wait for Camera View
        const captureBtn = page.locator('#capture-btn');
        await expect(captureBtn).toBeVisible();

        // Wait for video or error to ensure init is done
        // In CI, we expect error usually, but let's be flexible
        await Promise.race([
            page.locator('#camera-feed').waitFor({ state: 'visible' }).catch(() => { }),
            page.locator('#camera-error').waitFor({ state: 'visible' }).catch(() => { })
        ]);

        // Short delay to ensure event listeners are attached
        await page.waitForTimeout(1000);

        if (withPhoto) await page.waitForFunction(() => document.querySelector('#camera-feed')?.videoWidth > 0);
        // 4. Capture Photo (Click Shutter)
        await captureBtn.click();

        // 5. Wait for Confirm View (Form)
        // Main.js shows a spinner "Locating Position..." first. 
        // We wait for the form buttons to be visible, which means processing is done.
        const undergroundBtn = page.locator('button[data-value="underground"]');
        await expect(undergroundBtn).toBeVisible({ timeout: 20000 }); // Give it time to fake-locate

        // 6. Fill Form
        // The form uses custom buttons for type selection, not a visible <select>
        // We need to click the button with data-value="underground"
        // (undergroundBtn is already defined and waited for above)
        await undergroundBtn.click();

        // Select Position: Sidewalk (also custom buttons likely? let's check form.js)
        // form.js: const posBtns = element.querySelectorAll('.pos-option-btn');
        // yes, they are buttons too.
        // Assuming there is a button with data-value="sidewalk"
        const sidewalkBtn = page.locator('button[data-value="sidewalk"]');
        // If not visible, we might need to scroll or it's a different UI. 
        // But let's assume standard layout.
        if (await sidewalkBtn.isVisible()) {
            await sidewalkBtn.click();
        } else {
            // Fallback to select if it somehow exists or just skip if optional
            console.log("Sidewalk button not found, skipping position select");
        }

        // Diameter is a text input
        await page.fill('#hydrant-diameter', '100');

        // 7. Submit
        const submitBtn = page.locator('#submit-img-btn');
        await submitBtn.click();

        // 8. Verify Upload Process
        // The overlay appears with "Warten auf Upload..."
        // Then verification of success -> "Erfolg! ✅" (or similar in overlay)

        // Check for success message in log overlay FIRST
        // The confirm view calls osm.createHydrant which logs "Node Created: ..."
        // Use a more specific selector for the overlay to avoid strict mode violations
        // The overlay has z-50 and is a direct child usually, or contains specific text.
        const logContent = page.locator('.z-50 .text-sm.font-mono');
        // Or better, just wait for the success text directly
        const successMsg = page.locator('text=Node Created: 987654321');
        await expect(successMsg).toBeVisible({ timeout: 20000 });

        if (withPhoto) {
            expect(delivery.blobs).toBe(0);
            await page.locator('#overlay-success-action').click();
            await expect(page.locator('#photo-redact-canvas')).toBeVisible();
            expect(await page.evaluate(() => window.cameraStarts)).toBe(1);
            expect(delivery.pulls).toBe(0);
            for (const box of await page.locator('.photo-check, #photo-rights').all()) await box.check();
            await page.locator('#photo-direct-save').click();
            await expect(page.locator('#photo-edit-status')).toContainText('#72');
            expect(delivery).toMatchObject({ pulls: 1, blobs: 1, refs: 1 });
            await page.locator('#photo-done').click();
            await expect(startBtn).toBeVisible();
            return;
        }

        // Then it should close and return to intro
        // "Done" button might appear if we mocked it that way, but let's see main.js logic:
        // onClose: (result) => { if (result) showIntro(); }
        // The overlay might auto-close or require a click if I didn't mock it to auto-close?
        // Wait, main.js says:
        /*
        showProcessOverlay(..., {
              onClose: (result) => {
                if (result) showIntro(); // Success -> Intro
        */

        // If the overlay shows "Done" button (which happens if success), we might need to click it in the test?
        // Let's check overlay.js logic or main.js logic again. 
        // In main.js: 
        /*
          if (result) {
            content += `<button id="overlay-close-btn" ...>Fertig</button>`;
          }
        */
        // So yes, we probably need to click "Fertig" or "Done" to trigger onClose!

        const closeBtn = page.locator('#overlay-close-btn');
        if (await closeBtn.isVisible()) {
            await closeBtn.click();
        } else {
            // Maybe it auto-closed?
        }

        // eventual return to Intro
        await expect(startBtn).toBeVisible({ timeout: 10000 });
    }

    test('blocks capture confirmation when GPS accuracy is worse than 40m', async ({ page }) => {
        await mockGeolocation(page, 41);
        await page.addInitScript(() => localStorage.setItem('language', 'en'));

        await page.goto('/');
        await page.locator('#start-btn').click();

        const captureBtn = page.locator('#capture-btn');
        await expect(captureBtn).toBeVisible();
        await captureBtn.click();

        await expect(page.locator('#msg-overlay-close-btn')).toBeVisible({ timeout: 20000 });
        await expect(page.locator('#app')).toContainText('No sufficiently accurate, recent location is available.');
        await expect(page.locator('button[data-value="underground"]')).toHaveCount(0);
    });

});
