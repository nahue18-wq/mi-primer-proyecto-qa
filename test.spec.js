const { test, expect } = require('@playwright/test');

test('mi primer test en Google', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});