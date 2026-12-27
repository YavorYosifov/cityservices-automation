import { test, expect } from '@playwright/test';
import { resolve } from 'node:path';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/login');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('password123');
  await page.getByTestId('cs-login-submit').click();
  await page.getByTestId('cs-app-header').getByTestId('cs-nav-new-request').click();
  await page.getByRole('textbox', { name: 'Request Title' }).fill('Broken bench element');
  await page.getByRole('textbox', { name: 'Description' }).fill('There is a broken bench element in the Souht Park.');
  await page.getByTestId('cs-new-request-category').click();
  await page.getByRole('option', { name: 'Parks & Recreation' }).click();
  await page.getByRole('radio', { name: 'High' }).check();
  await page.getByTestId('cs-new-request-wizard-next').click();
  const stepTwoConteiner =  page.getByTestId('cs-new-request-step-2');
  await expect (stepTwoConteiner.getByRole('heading', {name: 'Location Details'})).toBeVisible();
  await page.getByRole('textbox', { name: 'Street Address' }).fill('Bul Bulgaria');
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1220');
  await page.getByRole('spinbutton', { name: 'GPS Coordinates' }).click();
  await page.getByRole('textbox', { name: 'Location Description' }).click();
  await page.getByRole('button', { name: 'Marker' }).click();
  await page.getByRole('textbox', { name: 'Location Description' }).fill('Neear the KFC');
  await page.locator('div').filter({ hasText: /^13\/500 characters$/ }).nth(1).click();
  await page.locator('div').filter({ hasText: /^13\/500 characters$/ }).nth(1).click();
  await page.getByTestId('cs-new-request-wizard-next').click();
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Phone' }).fill('0896990512');
  await page.getByRole('textbox', { name: 'Street Address' }).fill('asdas');
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1220');
  await page.locator('.MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-colorPrimary.MuiInputBase-fullWidth.MuiInputBase-formControl.MuiInputBase-adornedEnd').click();
  await page.getByRole('option', { name: 'Water Supply' }).click();
  await page.getByTestId('cs-new-request-wizard-next').click();
  await page.getByText('??Upload FileDrag and drop').click();
  await page.getByRole('checkbox', { name: 'Agree to terms and conditions' }).check();
  await page.getByText('Upload File').click();
  await page.getByTestId('cs-new-request-image-upload').setInputFiles(
    resolve(__dirname, 'Screenshot 2026-11-09 101252.png'),
  );
  await page.getByTestId('cs-new-request-wizard-next').click();
  
  await expect(page.getByText('Basic InformationRequest')).toBeVisible();
 // await expect (page.getByText('GPS Coordinates: 42.698211,')).toBeVisible();
  await page.locator('div').filter({ hasText: /^\+− Leaflet \| © OpenStreetMap contributors$/ }).nth(4).click();
  await page.getByText('There is a broken bench').click();
  await expect(page.getByText('There is a broken bench')).toBeVisible();
  await page.getByText('Address: Bul BulgariaCity:').click();
  await expect(page.getByText('Location DetailsAddress: Bul')).toBeVisible();
  await expect(page.locator('.MuiGrid-root.MuiGrid-item').first()).toBeVisible();
  await page.getByText('Request Title: Broken bench').click();
  await expect(page.getByText('Request Title: Broken bench')).toBeVisible();
  await expect(page.getByText('Category: Parks & Recreation')).toBeVisible();
  await page.getByText('Priority: HIGH').click();
  await expect(page.getByText('Is this an emergency?: No')).toBeVisible();

});