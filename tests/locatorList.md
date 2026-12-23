# Locator review

Reviewed:
- `filtersMyRequestsbystatus-test.spec.ts`
- `newRequestWizardRoleBased.spec.ts`

The notes below reflect the current test files and the rendered City Services Portal page.

## Locators that need more than a plain role, label, or text query

### My Requests: Status filter

Current test locator:

```ts
page.getByTestId('cs-requests-status-filter').getByRole('combobox')
```

The filter is one of several comboboxes, and the Status combobox has no accessible name in the page snapshot. A named role query (`getByRole('combobox', { name: 'Status' })`) finds no match. `getByLabel('Status')` resolves to the Status column header, not the filter. The test ID scopes the query to the correct filter;

### Table row filtering

These are refinements of role-based locators, rather than CSS selectors:

```ts
page.getByRole('row').filter({ hasNot: page.getByRole('columnheader') })
dataRows.filter({ hasNotText: 'Submitted' })
dataRows.nth(i)
```

- `filter({ hasNot: ... })` excludes the header row because both header and data rows have the `row` role.
- `filter({ hasNotText: ... })` finds any data row that does not contain the selected status; `getByText` alone cannot express that negative row-level condition.

No other locator in these two tests requires `getByTestId`, a CSS selector, or a raw `locator()` call.

## Locator notes for the New Request wizard

- Step 1's Category control is an unnamed combobox. The bare `getByRole('combobox')` works while it is the only combobox on that step, but could become ambiguous if another is added.
- The remaining Step 1 and Step 2 fields in the test have accessible names and use role-based locators successfully.