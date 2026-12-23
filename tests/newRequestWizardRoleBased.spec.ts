import {test, expect} from '@playwright/test'

test ('completes steps 1 and 2 of New Request wizard', async({page}) => {

await page.goto('/login');
await page.getByRole('textbox', {name: 'Email'}).fill('john@example.com');
await page.getByRole('textbox', {name: 'Password'}).fill('password123');
await page.getByRole('button', {name: 'Login', exact: true}).click();

//Assert
await expect (page.getByRole('heading', {name: /All Service Requests/})).toBeVisible();


await page.getByRole('link', {name: 'New Request'}).click();

//Assert
await expect (page.getByRole('heading', {name: 'Submit New Service Request', level: 1})).toBeVisible();
await expect (page.getByRole('heading', {name: 'Step 1 of 5: Basic Information', level: 6} )).toBeVisible();


await page.getByRole('textbox', {name: 'Request Title'}).fill('Street pothole on a main street');
await page.getByRole('textbox', {name: 'Description'}).fill('A new pothole has appeared on the main street. It is verry dangerous for the trafic.');
await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-23'); // I can not find it, found by codegen
await page.getByRole('combobox').click();
await page.getByRole('option', {name: 'Roads & Infrastructure'}).click();
await page.getByRole('radio', {name:'High'}).click();
await page.getByRole('checkbox', {name: 'Is this an emergency?'}).click();
await page.getByRole('button', {name: 'Next'}).click();

//Assert
await expect (page.getByRole('heading', {name: 'Step 2 of 5: Location Details', level: 6} )).toBeVisible();

await page.getByRole('textbox', {name: 'Street Address'}).fill('50 Knyaz Alexander Dondukov Blvd.');
await page.getByRole('textbox', {name: 'City'}).fill('Sofia');
await page.getByRole('textbox', {name: 'Postal Code'}).fill('1000');
await page.getByRole('spinbutton', {name: 'GPS Coordinates'}).fill('42.698527986512715');
await page.getByRole('spinbutton', {name: 'Longitude'}).fill('23.333491086959842');
await page.getByRole('textbox', { name: 'Location Description' }).fill('Next to the Garden');

//Assert
await expect (page.getByText('18/500 characters')).toBeVisible(); //No get By role for that additional text

await page.getByRole('button', {name: 'Next'}).click();

    //Assert
  await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information', level:6 })).toBeVisible();
}
)