import { test, expect } from '@playwright/test';

// The docs (/help/): reachable from the app, a way back to the app on every page, legal pages linked,
// readable on a narrow phone, nothing loaded from other servers.

async function openInfoDialog(page) {
    await page.locator('#intro-info-btn').click();
    const dialog = page.locator('dialog[open]');
    await expect(dialog).toBeVisible();
    return dialog;
}

test('the app links to the docs in its language and English otherwise', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('language', 'de'));
    await page.goto('/');
    let dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/');
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('target', '_blank');

    await page.addInitScript(() => localStorage.setItem('language', 'en'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/en/');

    await page.addInitScript(() => localStorage.setItem('language', 'ru'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/en/');

    await page.addInitScript(() => localStorage.setItem('language', 'ar'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/ar/');

    await page.addInitScript(() => localStorage.setItem('language', 'cs'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/cs/');

    await page.addInitScript(() => localStorage.setItem('language', 'es'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/es/');

    await page.addInitScript(() => localStorage.setItem('language', 'fr'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/fr/');

    await page.addInitScript(() => localStorage.setItem('language', 'hr'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/hr/');

    await page.addInitScript(() => localStorage.setItem('language', 'it'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/it/');

    await page.addInitScript(() => localStorage.setItem('language', 'ja'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/ja/');

    await page.addInitScript(() => localStorage.setItem('language', 'ko'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/ko/');

    await page.addInitScript(() => localStorage.setItem('language', 'nl'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/nl/');

    await page.addInitScript(() => localStorage.setItem('language', 'pl'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/pl/');

    await page.addInitScript(() => localStorage.setItem('language', 'pt'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/pt/');

    await page.addInitScript(() => localStorage.setItem('language', 'tr'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/tr/');

    await page.addInitScript(() => localStorage.setItem('language', 'zh'));
    await page.goto('/');
    dialog = await openInfoDialog(page);
    await expect(dialog.locator('a[data-help-link]')).toHaveAttribute('href', './help/zh/');
});

for (const path of ['/help/', '/help/form/', '/help/en/', '/help/en/technology/', '/help/cs/', '/help/cs/technology/', '/help/es/', '/help/es/technology/', '/help/fr/', '/help/fr/technology/', '/help/hr/', '/help/hr/technology/', '/help/it/', '/help/it/technology/', '/help/ja/', '/help/ja/technology/', '/help/ko/', '/help/ko/technology/', '/help/nl/', '/help/nl/technology/', '/help/pl/', '/help/pl/technology/', '/help/pt/', '/help/pt/technology/', '/help/tr/', '/help/tr/technology/', '/help/zh/', '/help/zh/technology/']) {
    test(`${path} works on a narrow phone and leads back to the app`, async ({ page }) => {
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
        await expect(page.locator('#app')).toHaveCount(0);
        await expect(page.locator('h1')).toBeVisible();

        // Way back to the app in the top bar and at the end of the page
        await expect(page.locator('.topbar a.to-app')).toHaveAttribute('href', '/');
        await expect(page.locator('.topbar a.to-app')).toBeVisible();

        // Legal pages in the footer, in the page's language
        const english = ['en', 'ar', 'cs', 'es', 'fr', 'hr', 'it', 'ja', 'ko', 'nl', 'pl', 'pt', 'tr', 'zh'].includes(path.split('/')[2]);
        await expect(page.locator(`footer a[href="/impressum/${english ? '#en' : ''}"]`)).toBeVisible();
        await expect(page.locator(`footer a[href="/datenschutz/${english ? '#en' : ''}"]`)).toBeVisible();

        // Menu with all pages
        await page.locator('#menu-btn').click();
        await expect(page.locator('#menu-panel')).toBeVisible();
        await expect(page.locator('#menu-panel a[href$="/technology/"]')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.locator('#menu-panel')).toBeHidden();

        // Numbered markers are placed on the screenshots
        if (await page.locator('.spot').count()) {
            await page.locator('.spot').first().scrollIntoViewIfNeeded();
            await expect(page.locator('.spot.is-placed').first()).toBeVisible();
        }

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        expect(foreignRequests).toEqual([]);
        expect(policyViolations).toEqual([]);
    });
}

test('the language picker switches to the same page in the other language', async ({ page }) => {
    await page.goto('/help/capture/');
    await page.locator('.lang-picker summary').click();
    await page.locator('.lang-options a[hreflang="en"]').click();
    await expect(page).toHaveURL(/\/help\/en\/capture\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('"Open app" in the docs leads back to the app', async ({ page }) => {
    await page.goto('/help/en/');
    await page.locator('.topbar a.to-app').click();
    await expect(page.locator('#start-btn')).toBeVisible();
});
