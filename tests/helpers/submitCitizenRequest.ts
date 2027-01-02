import {expect, Page} from '@playwright/test';
import {loginAs} from './auth';

const requestTitle: string = 'Street pothole on a main street';
const requestDescription: string = 'A new pothole has appeared on the main street. It is verry dangerous for the trafic.';
const requestDate: string = '2026-12-23';
const requestCategory: string = 'Roads & Infrastructure';
const locationStreetAddress: string = '50 Knyaz Alexander Dondukov Blvd.';
const city: string = 'Sofia';
const locationPostalCode: string = '1000';
const locationDescription: string = 'Next to the Garden';
const contactEmail: string = 'john@example.com';
const contactPhone: string = '0896990512';

export async function submitCitizenRequest(
  page: Page,
  requestPriority: 'Urgent' | 'High' | 'Medium' | 'Low' = 'High',
): Promise<void> {
  await loginAs(page, 'Citizen');
  await page.goto('/citizen/requests/new');

  await page.getByRole('textbox', {name: 'Request Title'}).fill(requestTitle);
  await page.getByRole('textbox', {name: 'Description'}).fill(requestDescription);
  await page.getByRole('textbox', {name: 'Date of Request'}).fill(requestDate);
  await page.getByRole('combobox').click();
  await page.getByRole('option', {name: requestCategory}).click();
  await page.getByRole('radio', {name: requestPriority}).click();
  await page.getByRole('button', {name: 'Next'}).click();

  await page.getByRole('textbox', {name: 'Street Address'}).fill(locationStreetAddress);
  await page.getByRole('textbox', {name: 'City'}).fill(city);
  await page.getByRole('textbox', {name: 'Postal Code'}).fill(locationPostalCode);
  await page.getByRole('textbox', {name: 'Location Description'}).fill(locationDescription);
  await page.getByRole('button', {name: 'Next'}).click();

  await page.getByRole('textbox', {name: 'Email'}).fill(contactEmail);
  await page.getByRole('textbox', {name: 'Phone', exact: true}).fill(contactPhone);
  await page.getByRole('button', {name: 'Next'}).click();

  await page.getByRole('checkbox', {name: 'I agree to the terms and conditions'}).check();
  await page.getByRole('button', {name: 'Next'}).click();

  await page.getByRole('button', {name: 'Submit Request'}).click();
  await expect(page).toHaveURL('/citizen/requests');
}