import { expect, test } from '@playwright/test';

test('the home page shows what the kit is and leads into the docs', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByText('pnpm add @codehyve/easyui', { exact: true })).toBeVisible();
    // The parts on the page are the real ones, not a picture.
    const reminders = page.getByRole('switch', { name: 'Payment reminders' });
    await reminders.click();
    await expect(reminders).not.toBeChecked();

    await page.getByRole('link', { name: 'Get started' }).first().click();
    await expect(page).toHaveURL('/docs');
    await expect(page.getByRole('heading', { level: 1, name: 'Getting started' })).toBeVisible();
});

test('an accent chosen on the home page colors its parts', async ({ page }) => {
    await page.goto('/');
    const fill = () =>
        page
            .getByRole('switch', { name: 'Payment reminders' })
            .evaluate((element) => getComputedStyle(element).backgroundColor);
    const before = await fill();
    await page.getByRole('radio', { name: 'Green' }).click();
    await expect.poll(fill).not.toBe(before);
});

test('a component is found by name and shows its example, code and props', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('ControlOrMeta+k');
    await page.keyboard.type('DataTable');
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL('/components/data-table');
    await expect(page.getByRole('heading', { level: 1, name: 'DataTable' })).toBeVisible();
    await expect(page.frameLocator('iframe').getByRole('row', { name: /INV-1048/ })).toBeVisible();
    await page.getByRole('button', { name: 'View code' }).click();
    await expect(page.getByRole('button', { name: 'Hide code' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'columns', exact: true })).toBeAttached();
});

test('a page of the docs lists its headings, and goes to the next entry', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/components/button');
    const contents = page.getByRole('navigation', { name: 'On this page' });
    await contents.getByRole('link', { name: 'Props' }).click();
    await expect(page).toHaveURL('/components/button#props');
    await expect(page.getByRole('heading', { name: 'Props', exact: true })).toBeInViewport();

    await page.getByRole('link', { name: 'Next: ButtonGroup' }).first().click();
    await expect(page).toHaveURL('/components/button-group');
    await expect(page.getByRole('heading', { level: 1, name: 'ButtonGroup' })).toBeInViewport();
});

test('an example that wraps on a phone is shown whole', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/components/button');
    const example = page.frameLocator('iframe').locator('#root');
    await expect(example.getByRole('button', { name: 'Delete workspace' })).toBeVisible();
    await expect
        .poll(() => example.evaluate((element) => element.getBoundingClientRect().bottom - innerHeight))
        .toBeLessThanOrEqual(0);
});

test('an address with a heading opens at that heading', async ({ page }) => {
    await page.goto('/docs/frameworks#next-js');
    await expect(page.getByRole('heading', { name: 'Next.js', exact: true })).toBeInViewport();
});

test('the chosen theme reaches the example and stays after a reload', async ({ page }) => {
    await page.goto('/components/button');
    await page.getByRole('button', { name: 'Theme' }).click();
    await page.getByRole('menuitemradio', { name: 'Dark' }).click();
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.frameLocator('iframe').locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('a whole page is a block, tried at the width of a phone, with the parts it is made with', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('banner').getByRole('link', { name: 'Blocks' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Blocks' })).toBeVisible();
    await page.getByRole('link', { name: 'Sign-in and first steps' }).click();

    const block = page.getByRole('region', { name: 'SignInPage' });
    await block.getByRole('radio', { name: 'Phone' }).click();
    await expect.poll(() => block.locator('iframe').evaluate((frame) => frame.clientWidth)).toBe(390);
    await expect(block.frameLocator('iframe').getByRole('button', { name: 'Sign in' })).toBeVisible();
    await block.getByRole('link', { name: 'SignInPage', exact: true }).click();

    await expect(page).toHaveURL('/blocks/sign-in-page');
    await page.getByRole('link', { name: 'AuthLayout', exact: true }).click();
    await expect(page).toHaveURL('/patterns/auth-layout');
});

test('the menu shows the parts of one section at a time', async ({ page }) => {
    await page.goto('/components');
    const menu = page.getByRole('navigation', { name: 'Docs' });
    await expect(menu.getByRole('link', { name: 'DataTable' })).toBeVisible();
    await expect(menu.getByRole('link', { name: 'AuthLayout' })).toHaveCount(0);
});

test('on a phone the menu opens from the top bar and nothing is wider than the screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const path of ['/', '/docs', '/docs/frameworks', '/components', '/components/data-table', '/blocks']) {
        await page.goto(path);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(390);
    }
    await page.goto('/components');
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'DataTable' }).click();
    await expect(page).toHaveURL('/components/data-table');
    await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('an address under the wrong section leads to the right one', async ({ page }) => {
    await page.goto('/components/sign-in-page');
    await expect(page).toHaveURL('/blocks/sign-in-page');
});

test('the live blocks load two at a time, and only those near the view', async ({ page }) => {
    const waiting: Array<() => void> = [];
    await page.route('**/preview.html*', async (route) => {
        await new Promise<void>((go) => waiting.push(go));
        await route.continue();
    });
    // Tall enough for all of them, so that only the turns hold them back. The frames hold back the
    // load event of the page itself.
    await page.setViewportSize({ width: 1440, height: 6000 });
    await page.goto('/blocks', { waitUntil: 'commit' });
    await expect.poll(() => waiting.length).toBe(2);
    await page.waitForTimeout(300);
    expect(waiting).toHaveLength(2);

    waiting.splice(0).forEach((go) => go());
    await expect.poll(() => waiting.length).toBe(2);
});
