import { test, expect, Locator } from '@playwright/test';
import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { describe } from 'node:test';

test.describe.configure({ mode: 'serial' });

test.describe ('Login Tests', () => {

  let emailInput: Locator;

  test.beforeEach(async({page})=> {
    emailInput = page.getByTestId('cs-login-email').getByRole("textbox");
  })


  test('has title' ,{tag:'@smoke'}, async ({ page }) => {
  await page.goto('/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('City Services Portal');
});


test('has login from components', async ({ page }) => {
  await page.goto('/login');


  // Expect all login form elements to be visible.
  await expect(emailInput).toBeVisible();
  await expect (page.getByTestId('cs-login-password').getByRole("textbox")).toBeVisible();
  await expect(page.getByTestId('cs-login-submit')).toBeVisible();
});

test('User can login with valid credentials for Citizen',{tag:'@smoke'}, async ({ page }) => {
  await page.goto('/');

const email = process.env.TEST_CITIZEN_EMAIL;
const password = process.env.TEST_CITIZEN_PASSWORD;

if (!email || !password) {
  throw new Error(
    'TEST_CITIZEN_EMAIL and TEST_CITIZEN_PASSWORD must be set in .env',
  );
}

  // Expect a title "to contain" a substring.
  await page.getByTestId('cs-login-email').getByRole("textbox").fill(email);
  await page.getByTestId('cs-login-password').getByRole("textbox").fill(password);
  await page.getByTestId('cs-login-submit').click();

  await expect(page).toHaveURL('/dashboard');
});

test('An error message appears when invalid password is filled',{tag:'@smoke'}, async ({page}) => {
    // Arrange
  await page.goto('/');
const email = process.env.TEST_CITIZEN_EMAIL;
const password = 'password1234';

// Check if there is no email or password
if (!email || !password) {
  throw new Error(
    'TEST_CITIZEN_EMAIL and TEST_CITIZEN_PASSWORD must be set in .env',
  );
}

 // Act
  // Fill in the email and an incorrect password
await page.getByTestId('cs-login-email').getByRole("textbox").fill(email);
await page.getByTestId('cs-login-password').getByRole("textbox").fill(password);

  // Click the login button
await page.getByTestId('cs-login-submit').click();

  // Assert
  // Verify that the error message is visible
await expect(page.getByTestId('cs-login-error')).toBeVisible();
await expect(page.getByTestId('cs-login-error')).toContainText('Invalid email or password');

// Verify that the error icon is visible
await expect(page.getByTestId('cs-login-error').getByTestId('ErrorOutlineIcon')).toBeVisible();

})

test('An error message appears when invalid email is filled', async ({page}) => {
    // Arrange
  await page.goto('/');
const email = 'jon@example.com';
const password = process.env.TEST_CITIZEN_PASSWORD;

// Check if there is no email or password
if (!email || !password) {
  throw new Error(
    'TEST_CITIZEN_EMAIL and TEST_CITIZEN_PASSWORD must be set in .env',
  );
}

 // Act
  // Fill in the email and an incorrect password
await page.getByTestId('cs-login-email').getByRole("textbox").fill(email);
await page.getByTestId('cs-login-password').getByRole("textbox").fill(password);

  // Click the login button
await page.getByTestId('cs-login-submit').click();

  // Assert
  // Verify that the error message is visible
await expect(page.getByTestId('cs-login-error')).toBeVisible();
await expect(page.getByTestId('cs-login-error')).toContainText('Invalid email or password');

// Verify that the error icon is visible
await expect(page.getByTestId('cs-login-error').getByTestId('ErrorOutlineIcon')).toBeVisible();

})
});




