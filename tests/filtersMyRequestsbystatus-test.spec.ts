import {test, expect} from '@playwright/test'

test (' filters My Requests by status and checks every visible row has that status', async({page}) => {

await page.goto('/login');
await page.getByRole('textbox', {name: 'Email'}).fill('john@example.com');
await page.getByRole('textbox', {name: 'Password'}).fill('password123');
await page.getByRole('button', {name: 'Login', exact: true}).click();

//Assert
await expect (page.getByRole('heading', {name: /All Service Requests/})).toBeVisible();

await page.getByRole('link', {name: 'My Requests'}).click();

//Assert
await expect (page.getByRole('heading', {name: 'My Requests', level: 1})).toBeVisible();

// Filter requests by status "Submitted"
await page.getByTestId('cs-requests-status-filter').getByRole('combobox').click();
await page.getByRole('option', {name: 'Submitted'}).click();

  // Select only data rows (excluding the header which contains columnheader cells)
  const dataRows = page.getByRole('row').filter({ hasNot: page.getByRole('columnheader') });
  await expect(dataRows.first()).toBeVisible();

    // Assert
  await expect(dataRows.filter({ hasNotText: 'Submitted' })).toHaveCount(0);

    // Verify every visible row has the selected status
  const count = await dataRows.count();
  for (let i = 0; i < count; i++) {
    await expect(dataRows.nth(i)).toContainText('Submitted');
  }

});