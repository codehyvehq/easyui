import { expect, type Page, test } from '@playwright/test';

import { catalog } from '../src/catalog.ts';

/** Text drawn before its font is there is off by a pixel, so ask for every weight and wait. */
async function loadFonts(page: Page) {
    const loaded = await page.evaluate(async () => {
        const faces = await Promise.all(
            [400, 500, 600].map((weight) => document.fonts.load(`${weight} 14px Inter`, 'Aa')),
        );
        return faces.every((face) => face.length > 0);
    });
    expect(loaded, 'Inter is loaded').toBe(true);
    await page.evaluate(() => document.fonts.ready);
}

for (const { slug, width, height, opens } of catalog) {
    for (const theme of ['light', 'dark']) {
        test(`${slug} looks the same in ${theme}`, async ({ page }) => {
            const errors: Array<string> = [];
            page.on('pageerror', (error) => errors.push(error.message));

            await page.setViewportSize({ width, height });
            await page.clock.setFixedTime(new Date('2026-12-30T10:00:00'));
            await page.goto(`/preview.html?example=${slug}&theme=${theme}`);
            await expect(page.locator('#root > *').first()).toBeAttached();
            if (opens) await expect(page.locator('[aria-expanded=true]').first()).toBeAttached();
            await loadFonts(page);

            await expect(page).toHaveScreenshot(`${slug}-${theme}.png`);
            expect(errors).toEqual([]);
        });
    }
}

// The README shows these pictures, with light or dark chosen by the reader's device.
for (const name of ['banner-light', 'banner-dark', 'social']) {
    test(`the picture ${name} of the README is up to date`, async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: name === 'social' ? 640 : 520 });
        await page.goto(`/preview.html?picture=${name}&theme=${name === 'banner-dark' ? 'dark' : 'light'}`);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await loadFonts(page);
        await expect(page).toHaveScreenshot(`readme-${name}.png`, { omitBackground: true });
    });
}
