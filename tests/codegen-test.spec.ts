import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('/login');
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByTestId('cs-login-submit').click();
  await page.waitForLoadState("networkidle") // забавя браузъра докато за определен период от време няма рикуести в network таба.
  await expect(page.getByRole('heading', { name: /All Service Requests/ })).toBeVisible();
  await expect(page.getByText('Parks & Recreation')).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Roads & Infrastructure' }).nth(1)).toBeVisible();
});