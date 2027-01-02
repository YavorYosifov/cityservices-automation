import {test, expect, BrowserContext} from '@playwright/test'
import { loginAs } from './helpers/auth';
import {submitCitizenRequest} from './helpers/submitCitizenRequest';



const inboxUrl: string = '/clerk/inbox';
const inboxTitle: string = 'Inbox';
const statusWaitingFilter: string = 'Waiting';
const searchRequestTitle: string = 'Street pothole on a main street';
const serviceRequestHeading: string = 'Service Requests';
const noSelectedRequestHeading : string = 'Select a request to view details';
const noRequestFound: string = 'No requests found';
const tryAdjustingFilters: string = 'Try adjusting your filters';
const serchRequestField: string = 'Search requests...'; 

const priorities = ['Urgent', 'High', 'Medium', 'Low'] as const;


test.describe('Clerk Inbox', () => {
  test.beforeEach(async({page, browser}, testInfo) => {
    const requestPriority  = priorities.find((priority) => testInfo.title.includes(`${priority} priority`));
    const citizenContext: BrowserContext = await browser.newContext({baseURL: 'http://localhost:5173'});

    try {
      await submitCitizenRequest(await citizenContext.newPage(), requestPriority);
    } finally {
      await citizenContext.close();
    }

    await loginAs(page, 'Clerk');
    await page.goto(inboxUrl);
  });

  test('shows the request inbox and at least one request', async({page}) => {
    await expect(page).toHaveURL(inboxUrl);
    await expect(page.getByRole('heading', {name: inboxTitle, level: 1})).toBeVisible();
    await expect(page.getByRole('heading', {name: serviceRequestHeading})).toBeVisible();
    const list = page.getByTestId('cs-inbox-request-list');
    await expect(list.getByRole('button').first()).toBeVisible();
    await expect(page.getByRole('heading', {name: noSelectedRequestHeading, level:6})).toBeVisible();
  });

  const statuses = [
  { status: 'Submitted'},
  { status: 'In Progress'},
  { status: 'Resolved'},
  { status: 'Closed'},
  { status: 'Rejected'},
  ];
 //At the moment these test are not fully indipendat because it is not ensured that there are requests of each status.
  for (const { status } of statuses) {
   test(`filters requests by ${status} status`, async({page}) => {
    const requestCards = page.getByTestId('cs-inbox-request-list').getByRole('button');
    
    await page.getByTestId('cs-inbox-status-filter');
    await page.getByRole('combobox').nth(0).click();
    await page.getByRole('option', {name: status}).click();

    await expect(requestCards.first()).toBeVisible();
    await expect(requestCards.filter({hasNotText: status.toUpperCase()})).toHaveCount(0);
  });
}

  //  test(`filters requests by Waiting status give No requests found`, async({page}) => {
  //   const requestCards = page.getByTestId('cs-inbox-request-list').getByRole('button');
    
  //   await page.getByTestId('data-testid="cs-inbox-status-filter');
  //   await page.getByRole('combobox').nth(0).click();
  //   await page.getByRole('option', {name: statusWaitingFilter}).click();

  //   await expect(requestCards.first()).not.toBeVisible();
  //   await expect(requestCards.filter({hasNotText: statusWaitingFilter.toUpperCase()})).toHaveCount(0);
  //   await expect(page.getByText(noRequestFound)).toBeVisible();
  //    await expect(page.getByText(tryAdjustingFilters)).toBeVisible();
  // });

  for (const priority of priorities) {
      test(`filters requests by ${priority} priority`, async({page}) => {
    const requestCards = page.getByTestId('cs-inbox-request-list').getByRole('button');

    await page.getByTestId('cs-inbox-priority-filter');
    await page.getByRole('combobox').nth(1).click();
    await page.getByRole('option', {name: priority}).click();

    await expect(requestCards.first()).toBeVisible();
    await expect(requestCards.filter({hasNotText: priority.toUpperCase()})).toHaveCount(0);
  });
}

  test('searches requests by title', async({page}) => {
    const requestCards = page.getByTestId('cs-inbox-request-list').getByRole('button');

    await page.getByRole('textbox', {name: serchRequestField}).fill(searchRequestTitle);

    await expect(requestCards.first()).toBeVisible();
    await expect(requestCards.filter({hasNotText: searchRequestTitle})).toHaveCount(0);
  });

  test('shows details for a selected request', async({page}) => {
    const requestCards = page.getByTestId('cs-inbox-request-list').getByRole('button');
    const selectedRequest = requestCards.first();
    const requestId = (await selectedRequest.innerText()).split('\n')[0];

    await selectedRequest.click();

    await expect(page.getByText(`Request ID: ${requestId}`)).toBeVisible();
    await expect(page.getByRole('button', {name: 'Triage', exact: true})).toBeVisible();
    await expect(page.getByRole('button', {name: 'Reject', exact: true})).toBeVisible();
  });
});