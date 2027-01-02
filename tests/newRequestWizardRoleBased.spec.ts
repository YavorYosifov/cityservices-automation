import {test, expect} from '@playwright/test'
import { loginAs } from './helpers/auth';
import { resolve } from 'node:path';

const validRequestTitle: string = 'Street pothole on a main street';
const requestDescription: string = 'A new pothole has appeared on the main street. It is verry dangerous for the trafic.';
const requestDate: string = '2026-12-23';
const requestCategory: string = 'Roads & Infrastructure';
const requestPriority: string = 'High';
const emergencyCheckboxLabel: string = 'Is this an emergency?';
const locationStreetAddress: string = '50 Knyaz Alexander Dondukov Blvd.';
const city: string = 'Sofia';
const locationPostalCode: string = '1000';
const gpsCoordinates: string = '42.698527986512715';
const longitude: string = '23.333491086959842';
const locationDescription: string = 'Next to the Garden';
const contactEmail: string = 'john@example.com';
const contactPhone: string = '0896990512';
const contactStreetAddress: string = 'asdas';
const contactPostalCode: string = '1220';
const alternatePhone: string = '0896990513';
const affectedService: string = 'Water Supply';
const validImageFile: string = 'Screenshot 2026-11-09 101252.png';
const termsAgreementCheckboxLabel: string = 'I agree to the terms and conditions';
const invalidRequestTitle: string = 'Test';
const unsupportedAttachmentFile: string = 'Test with txt file.txt';

test.describe('New request wizard', ()=> {
  //test.describe.configure({ mode: 'serial', timeout: 60_000 });

  test.beforeEach(async({page})=> {
    await loginAs(page, 'Citizen');
    await page.getByRole('link', {name: 'New Request'}).click();
  });

  //Test1
  test ('creates a new request through all 5 steps and verifies it in My Requests', async({page}) => {
    //Step 1
    await test.step('fill step 1 fields', async  ()=>{
      //Assert
      await expect (page.getByRole('heading', {name: 'Submit New Service Request', level: 1})).toBeVisible();
      await expect (page.getByRole('heading', {name: 'Step 1 of 5: Basic Information', level: 6} )).toBeVisible();


      await page.getByRole('textbox', {name: 'Request Title'}).fill(validRequestTitle);
      await page.getByRole('textbox', {name: 'Description'}).fill(requestDescription);
      await page.getByRole('textbox', { name: 'Date of Request' }).fill(requestDate); // I can not find it, found by codegen
      await page.getByRole('combobox').click();
      await page.getByRole('option', {name: requestCategory}).click();
      await page.getByRole('radio', {name: requestPriority}).click();
      await page.getByRole('checkbox', {name: emergencyCheckboxLabel}).click();
      await page.getByRole('button', {name: 'Next'}).click();
    } )

    await test.step('fill step 2 fields', async ()=> {
      //Step 2
      //Assert
      await expect (page.getByRole('heading', {name: 'Step 2 of 5: Location Details', level: 6} )).toBeVisible();

      await page.getByRole('textbox', {name: 'Street Address'}).fill(locationStreetAddress);
      await page.getByRole('textbox', {name: 'City'}).fill(city);
      await page.getByRole('textbox', {name: 'Postal Code'}).fill(locationPostalCode);
      await page.getByRole('spinbutton', {name: 'GPS Coordinates'}).fill(gpsCoordinates);
      await page.getByRole('spinbutton', {name: 'Longitude'}).fill(longitude);
      await page.getByRole('textbox', { name: 'Location Description' }).fill(locationDescription);
      //Assert
      await expect (page.getByText('18/500 characters')).toBeVisible(); //No get By role for that additional text
      await page.getByRole('button', {name: 'Next'}).click();
    })

    await test.step('fill test step 3 fields', async () => {
      //Step 3
      await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information', level:6 })).toBeVisible();

      await page.getByRole('textbox', { name: 'Email' }).fill(contactEmail);
      await page.getByRole('textbox', { name: 'Phone', exact:true }).fill(contactPhone);
      await page.getByRole('textbox', { name: 'Street Address' }).fill(contactStreetAddress);
      await page.getByRole('textbox', { name: 'City' }).fill(city);
      await page.getByRole('textbox', { name: 'Postal Code' }).fill(contactPostalCode);
      await page.getByRole('textbox', { name: 'Alternate Phone (Required for Emergency)' }).fill(alternatePhone);
      await page.getByRole('combobox', { name: 'Select affected services' }).click();
      await page.getByRole('option', { name: affectedService }).click();
      await page.getByRole('button', {name: 'Next'}).click();
    })

    await test.step('fill test 4 fields', async()=> {
      //Step 4
      //Assert
      await expect(page.getByRole('heading', { name: 'Additional Details', exact:true })).toBeVisible();

      await page.getByTestId('cs-new-request-image-upload').setInputFiles(
        resolve(__dirname, validImageFile),
      );
      await page.getByRole('checkbox', {name: termsAgreementCheckboxLabel}).check();
      await page.getByRole('button', {name: 'Next'}).click();
    })

    await test.step('fill test 5 fields', async ()=> { //Step 5
      //Assert
      await expect(page.getByRole('heading', { name: 'Step 5 of 5: Review & Submit'})).toBeVisible();

      await expect(page.getByText(`Request Title: ${validRequestTitle}`)).toBeVisible();
      await expect(page.getByText(locationStreetAddress)).toBeVisible();
      await expect(page.getByText(`Category: ${requestCategory}`)).toBeVisible();
      await expect (page.getByText('Priority: HIGH')).toBeVisible();
      await expect(page.getByText('Is this an emergency?: Yes')).toBeVisible();

      await page.getByRole('button', {name: 'Submit Request'}).click();})

    await test.step('Confirm that the reuest has been created and exists in the list of requests', async () =>{
      //Step 6 The request is already submitted
      await expect (page).toHaveURL('/citizen/requests');
      const dataRows = page.getByRole('row').filter({ hasNot: page.getByRole('columnheader') });
      await expect(dataRows.first()).toBeVisible();
      await expect(dataRows.first()).toHaveText(/Street pothole on a main street/);
    })
  })

  /////////////////////////////////////////////////////////////////////////////////////////////

  //Test 2
  test ('An error message appears when there is no Description provided', async({page}) => {
    // Leave Request Desxription empty and fill remaining required Step 1 fields

    //Step 1
    await page.getByRole('textbox', {name: 'Request Title'}).fill(validRequestTitle);
    await page.getByRole('textbox', { name: 'Date of Request' }).fill(requestDate);
    await page.getByRole('combobox').click();
    await page.getByRole('option', {name: requestCategory}).click();
    await page.getByRole('radio', {name: requestPriority}).click();
    await page.getByRole('checkbox', {name: emergencyCheckboxLabel}).click();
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
    await page.getByRole('textbox', {name: 'Request Title'}).fill(invalidRequestTitle);
    await page.getByRole('textbox', {name: 'Description'}).fill(requestDescription);
    await page.getByRole('textbox', { name: 'Date of Request' }).fill(requestDate);
    await page.getByRole('combobox').click();
    await page.getByRole('option', {name: requestCategory}).click();
    await page.getByRole('radio', {name: requestPriority}).click();
    await page.getByRole('checkbox', {name: emergencyCheckboxLabel}).click();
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
    await test.step('fill step 1 fields', async  ()=>{
      //Assert
      await expect (page.getByRole('heading', {name: 'Submit New Service Request', level: 1})).toBeVisible();
      await expect (page.getByRole('heading', {name: 'Step 1 of 5: Basic Information', level: 6} )).toBeVisible();


      await page.getByRole('textbox', {name: 'Request Title'}).fill(validRequestTitle);
      await page.getByRole('textbox', {name: 'Description'}).fill(requestDescription);
      await page.getByRole('textbox', { name: 'Date of Request' }).fill(requestDate); // I can not find it, found by codegen
      await page.getByRole('combobox').click();
      await page.getByRole('option', {name: requestCategory}).click();
      await page.getByRole('radio', {name: requestPriority}).click();
      await page.getByRole('checkbox', {name: emergencyCheckboxLabel}).click();
      await page.getByRole('button', {name: 'Next'}).click();
    } )

    await test.step('fill step 2 fields', async ()=> {
      //Step 2
      //Assert
      await expect (page.getByRole('heading', {name: 'Step 2 of 5: Location Details', level: 6} )).toBeVisible();

      await page.getByRole('textbox', {name: 'Street Address'}).fill(locationStreetAddress);
      await page.getByRole('textbox', {name: 'City'}).fill(city);
      await page.getByRole('textbox', {name: 'Postal Code'}).fill(locationPostalCode);
      await page.getByRole('spinbutton', {name: 'GPS Coordinates'}).fill(gpsCoordinates);
      await page.getByRole('spinbutton', {name: 'Longitude'}).fill(longitude);
      await page.getByRole('textbox', { name: 'Location Description' }).fill(locationDescription);
      //Assert
      await expect (page.getByText('18/500 characters')).toBeVisible(); //No get By role for that additional text
      await page.getByRole('button', {name: 'Next'}).click();
    })

    await test.step('fill test step 3 fields', async () => {
      //Step 3
      await expect(page.getByRole('heading', { name: 'Step 3 of 5: Contact Information', level:6 })).toBeVisible();

      await page.getByRole('textbox', { name: 'Email' }).fill(contactEmail);
      await page.getByRole('textbox', { name: 'Phone', exact:true }).fill(contactPhone);
      await page.getByRole('textbox', { name: 'Street Address' }).fill(contactStreetAddress);
      await page.getByRole('textbox', { name: 'City' }).fill(city);
      await page.getByRole('textbox', { name: 'Postal Code' }).fill(contactPostalCode);
      await page.getByRole('textbox', { name: 'Alternate Phone (Required for Emergency)' }).fill(alternatePhone);
      await page.getByRole('combobox', { name: 'Select affected services' }).click();
      await page.getByRole('option', { name: affectedService }).click();
      await page.getByRole('button', {name: 'Next'}).click();
    })

    await test.step('fill test step 4 fields', async () => {
      //Step 4
      //Assert
      await page.getByTestId('cs-new-request-image-upload').setInputFiles(
        resolve(__dirname, unsupportedAttachmentFile),
      );

      await page.getByRole('checkbox', {name: termsAgreementCheckboxLabel}).check();
      await expect(page.getByText('Please upload an image file (JPG, PNG, GIF)')).toBeVisible();
    })
  })
})