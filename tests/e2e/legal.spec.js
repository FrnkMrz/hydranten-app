import { test, expect } from '@playwright/test';

// Impressum und Datenschutzerklärung (28.11.2026): statische Seiten in public/, erreichbar aus dem Info-Dialog
// der Startseite, ohne Skript und ohne fremde Server.

async function openInfoDialog(page) {
    await page.locator('#intro-info-btn').click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    return dialog;
}

test('the info dialog links to the legal notice and the privacy policy, in German and otherwise in English', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('language', 'de'));
    await page.goto('/');
    let dialog = await openInfoDialog(page);
    await expect(dialog.getByRole('link', { name: 'Impressum' })).toHaveAttribute('href', './impressum/');
    await expect(dialog.getByRole('link', { name: 'Datenschutzerklärung' })).toHaveAttribute('href', './datenschutz/');
    for (const link of await dialog.locator('a[data-legal]').all()) {
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', /noopener/);
        // Computed height, not the bounding box: the dialog's opening animation scales it briefly.
        const height = await link.evaluate(el => parseFloat(getComputedStyle(el).height));
        expect(height).toBeGreaterThanOrEqual(48);
    }

    // Jede andere Sprache führt direkt zur englischen Fassung.
    await page.addInitScript(() => localStorage.setItem('language', 'pl'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.getByRole('link', { name: 'Nota prawna' })).toHaveAttribute('href', './impressum/#en');
    await expect(dialog.getByRole('link', { name: 'Polityka prywatności' })).toHaveAttribute('href', './datenschutz/#en');
});

for (const path of ['/impressum/', '/datenschutz/']) {
    test(`${path} loads as a static page without scripts, foreign hosts or overflow`, async ({ page }) => {
        const foreignRequests = [];
        const policyViolations = [];
        page.on('request', request => {
            const url = new URL(request.url());
            if (url.origin !== 'http://localhost:5173') foreignRequests.push(url.origin);
        });
        page.on('console', message => {
            if (/Content.Security.Policy/i.test(message.text())) policyViolations.push(message.text());
        });

        await page.setViewportSize({ width: 320, height: 720 });
        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        // Kein Rückfall auf die App (index.html): kein #app, kein Skript, eigene Überschrift.
        await expect(page.locator('#app')).toHaveCount(0);
        await expect(page.locator('script')).toHaveCount(0);
        await expect(page.locator('h1').first()).toBeVisible();
        await expect(page.locator('#en h1')).toBeVisible();
        await expect(page.getByText('info@openfiremap.org').first()).toBeVisible();
        await expect(page.getByText('Stand / As of:')).toBeVisible();
        // Stylesheet wurde angewendet (sonst wäre die Seite ungestaltet).
        const maxWidth = await page.locator('main').evaluate(el => getComputedStyle(el).maxWidth);
        expect(maxWidth).not.toBe('none');

        // Keine waagerechte Scrollleiste auf schmalen Handys.
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);

        // Grundlegende Barrierefreiheit: Sprache, Überschriften und benannte Links, 48-px-Tippflächen.
        await expect(page.locator('html')).toHaveAttribute('lang', 'de');
        await expect(page.locator('#en')).toHaveAttribute('lang', 'en');
        for (const link of await page.locator('a').all()) {
            expect((await link.textContent()).trim().length).toBeGreaterThan(0);
        }
        for (const link of await page.locator('.back-link, .language-switch a').all()) {
            expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(48);
        }

        expect(foreignRequests).toEqual([]);
        expect(policyViolations).toEqual([]);
    });
}

test('opening the privacy policy keeps the running app in the first tab', async ({ page, context }) => {
    await page.addInitScript(() => localStorage.setItem('language', 'de'));
    await page.goto('/');
    const dialog = await openInfoDialog(page);
    const [legalPage] = await Promise.all([
        context.waitForEvent('page'),
        dialog.getByRole('link', { name: 'Datenschutzerklärung' }).click(),
    ]);
    await legalPage.waitForLoadState();
    await expect(legalPage.locator('h1').first()).toHaveText('Datenschutzerklärung');

    // Der erste Tab ist unverändert: gleiche Adresse, der Dialog ist weiter offen.
    expect(new URL(page.url()).pathname).toBe('/');
    await expect(dialog).toBeVisible();
});
