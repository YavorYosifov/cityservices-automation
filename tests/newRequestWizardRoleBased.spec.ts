import {test, expect} from '@playwright/test'
import { loginAs } from './helpers/auth';
import { resolve } from 'node:path';

test.describe('New request wizard', ()=> {
  test.beforeEach(async({page})=> {
  await loginAs(page, 'Citizen');
 await page.getByRole('link', {name: 'New Request'}).click();
  });

//Test1
test ('creates a new request through all 5 steps and verifies it in My Requests', async({page}) => {
//Step 1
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

//Step 2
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

   //Step 3
    //Assert
  await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information', level:6 })).toBeVisible();
  
  await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
  await page.getByRole('textbox', { name: 'Phone', exact:true }).fill('0896990512');
  await page.getByRole('textbox', { name: 'Street Address' }).fill('asdas');
  await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
  await page.getByRole('textbox', { name: 'Postal Code' }).fill('1220');
  await page.getByRole('textbox', { name: 'Alternate Phone (Required for Emergency)' }).fill('0896990513');
 await page.getByRole('combobox', { name: 'Select affected services' }).click();
  await page.getByRole('option', { name: 'Water Supply' }).click();
  await page.getByRole('button', {name: 'Next'}).click();

  //Step 4
  //Assert
  await expect(page.getByRole('heading', { name: 'Additional Details', exact:true })).toBeVisible();

    await page.getByTestId('cs-new-request-image-upload').setInputFiles(
      resolve(__dirname, 'Screenshot 2026-11-09 101252.png'),
    );
    
  await page.getByRole('checkbox', {name: 'I agree to the terms and conditions'}).check();
  await page.getByRole('button', {name: 'Next'}).click();
  
  //Step 5
  //Assert
  await expect(page.getByRole('heading', { name: 'Step 5 of 5: Review & Submit'})).toBeVisible();

  await expect(page.getByText('Request Title: Street pothole on a main street')).toBeVisible();
  await expect(page.getByText('50 Knyaz Alexander Dondukov Blvd.')).toBeVisible();
  await expect(page.getByText('Category: Roads & Infrastructure')).toBeVisible();
  await expect (page.getByText('Priority: HIGH')).toBeVisible();
  await expect(page.getByText('Is this an emergency?: Yes')).toBeVisible();

  await page.getByRole('button', {name: 'Submit Request'}).click();

  //Step 6 The request is already submitted

  await expect (page).toHaveURL('/citizen/requests');

  const dataRows = page.getByRole('row').filter({ hasNot: page.getByRole('columnheader') });
  await expect(dataRows.first()).toBeVisible();
  await expect(dataRows.first()).toHaveText(/Street pothole on a main street/);
})

/////////////////////////////////////////////////////////////////////////////////////////////

//Test 2
test ('An error message appears when there is no Description provided', async({page}) => {
 // Leave Request Desxription empty and fill remaining required Step 1 fields

//Step 1
await page.getByRole('textbox', {name: 'Request Title'}).fill('Street pothole on a main street');
await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-23'); 
await page.getByRole('combobox').click();
await page.getByRole('option', {name: 'Roads & Infrastructure'}).click();
await page.getByRole('radio', {name:'High'}).click();
await page.getByRole('checkbox', {name: 'Is this an emergency?'}).click();
await page.getByRole('button', {name: 'Next'}).click();

//It is displayed two times, probably bug. That is the reasen for which I am using .first()
await expect (page.getByText('Please fix the following errors in this step:') .first()).toBeVisible();
await expect (page.getByText('Description: Description must be at least 30 characters').first()).toBeVisible();

await expect (page.getByRole('heading', {name: 'Step 1 of 5: Basic Information', level: 6} )).toBeVisible();
})

////////////////////////////////////////////////////////////////////////////////////////////////////////

//Test 3
test ('An error message appears when the Title is 4 charcters long', async({page}) => {
 // Write an Invalid Title which is 4 charcters long and fill remaining required Step 1 fields with valid data

//Step 1
//Assert
await page.getByRole('textbox', {name: 'Request Title'}).fill('Test');
await page.getByRole('textbox', {name: 'Description'}).fill('A new pothole has appeared on the main street. It is verry dangerous for the trafic.');
await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-23'); 
await page.getByRole('combobox').click();
await page.getByRole('option', {name: 'Roads & Infrastructure'}).click();
await page.getByRole('radio', {name:'High'}).click();
await page.getByRole('checkbox', {name: 'Is this an emergency?'}).click();
await page.getByRole('button', {name: 'Next'}).click();

//It is displayed two times, probably bug. That is the reasen for which I am using .first()
await expect (page.getByText('Please fix the following errors in this step:') .first()).toBeVisible();
await expect (page.getByText('Request Title: Title must be at least 5 characters').first()).toBeVisible();
await expect (page.getByTestId('ErrorIcon')).toBeVisible();
await expect (page.getByRole('heading', {name: 'Step 1 of 5: Basic Information', level: 6} )).toBeVisible();
})
////////////////////////////////////////////////////////////////////////////////////////////////////////////////

//Test 4
//Uplaod an Invalid file type and fill all required fileds wit valid data. Do not click next on step4.
test ('An error message appears when Invalid file type is attached', async({page}) => {
//Step 1
await page.getByRole('textbox', {name: 'Request Title'}).fill('Street pothole on a main street');
await page.getByRole('textbox', {name: 'Description'}).fill('A new pothole has appeared on the main street. It is verry dangerous for the trafic.');
await page.getByRole('textbox', { name: 'Date of Request' }).fill('2026-12-23'); // I can not find it, found by codegen
await page.getByRole('combobox').click();
await page.getByRole('option', {name: 'Roads & Infrastructure'}).click();
await page.getByRole('radio', {name:'High'}).click();
await page.getByRole('checkbox', {name: 'Is this an emergency?'}).click();
await page.getByRole('button', {name: 'Next'}).click();

//Step 2
await page.getByRole('textbox', {name: 'Street Address'}).fill('50 Knyaz Alexander Dondukov Blvd.');
await page.getByRole('textbox', {name: 'City'}).fill('Sofia');
await page.getByRole('textbox', {name: 'Postal Code'}).fill('1000');
await page.getByRole('spinbutton', {name: 'GPS Coordinates'}).fill('42.698527986512715');
await page.getByRole('spinbutton', {name: 'Longitude'}).fill('23.333491086959842');
await page.getByRole('textbox', { name: 'Location Description' }).fill('Next to the Garden');
await page.getByRole('button', {name: 'Next'}).click();

//Step 3
await page.getByRole('textbox', { name: 'Email' }).fill('john@example.com');
await page.getByRole('textbox', { name: 'Phone', exact:true }).fill('0896990512');
await page.getByRole('textbox', { name: 'Street Address' }).fill('asdas');
await page.getByRole('textbox', { name: 'City' }).fill('Sofia');
await page.getByRole('textbox', { name: 'Postal Code' }).fill('1220');
await page.getByRole('textbox', { name: 'Alternate Phone (Required for Emergency)' }).fill('0896990513');
await page.getByRole('combobox', { name: 'Select affected services' }).click();
await page.getByRole('option', { name: 'Water Supply' }).click();
await page.getByRole('button', {name: 'Next'}).click();

  //Step 4
  //Assert
await page.getByTestId('cs-new-request-image-upload').setInputFiles(
      resolve(__dirname, 'Test with txt file.txt'),
    );
    
await page.getByRole('checkbox', {name: 'I agree to the terms and conditions'}).check();
await expect(page.getByText('Please upload an image file (JPG, PNG, GIF)')).toBeVisible();
  
})

})