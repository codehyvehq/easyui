import { expect, test } from '@playwright/test';

test('a component is found by name and shows its example, code and props', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /search/i }).click();
    await page.keyboard.type('DataTable');
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL('/components/data-table');
    await expect(page.getByRole('heading', { level: 1, name: 'DataTable' })).toBeVisible();
    await expect(page.frameLocator('iframe').getByRole('row', { name: /INV-1048/ })).toBeVisible();
    await page.getByRole('tab', { name: 'Code' }).click();
    await expect(page.getByText("from 'easyuikit'")).toBeVisible();
    await expect(page.getByRole('cell', { name: 'columns', exact: true })).toBeAttached();
});

test('the chosen theme reaches the example and stays after a reload', async ({ page }) => {
    await page.goto('/components/button');
    await page.getByRole('radio', { name: 'Dark' }).click();
    await page.reload();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await expect(page.frameLocator('iframe').locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('a whole page is a block, with its picture on the overview and the parts it is made with', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Blocks' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Blocks' })).toBeVisible();
    await page.getByRole('main').getByRole('link', { name: 'SignInPage' }).click();

    await expect(page).toHaveURL('/blocks/sign-in-page');
    await expect(page.frameLocator('iframe').getByRole('button', { name: 'Sign in' })).toBeVisible();
    await page.getByRole('link', { name: 'AuthLayout', exact: true }).click();
    await expect(page).toHaveURL('/patterns/auth-layout');
});

test('the rail shows the parts of one section at a time', async ({ page }) => {
    await page.goto('/components');
    const rail = page.getByRole('navigation').first();
    await expect(rail.getByRole('link', { name: 'DataTable' })).toBeVisible();
    await expect(rail.getByRole('link', { name: 'SignInPage' })).toHaveCount(0);
});

test('an address under the wrong section leads to the right one', async ({ page }) => {
    await page.goto('/components/sign-in-page');
    await expect(page).toHaveURL('/blocks/sign-in-page');
});
