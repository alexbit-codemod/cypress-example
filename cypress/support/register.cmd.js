// ============================================
// CUSTOM CYPRESS COMMANDS DETECTED
// ============================================
//
// The following custom commands were found and need manual migration.
// In Playwright, custom commands are typically implemented as:
//   1. Test fixtures (recommended for reusable functionality)
//   2. Page Object Models (for page-specific helpers)
//   3. Utility functions (for simple helpers)
//
// See: https://playwright.dev/docs/test-fixtures
//
// ============================================

// Command: register
//   - Body preview: {     const apiUrl = Cypress.env('apiUrl')     const username = `cy${Math.random().toString().slice(...
//
// ============================================
// PLAYWRIGHT FIXTURE TEMPLATE
// ============================================

/*
// Create a file: tests/fixtures.ts

import { test as base } from '@playwright/test';

type CustomFixtures = {
  register: (/* params */) => Promise<void>;
};

export const test = base.extend<CustomFixtures>({
  register: async ({ page }, use) => {
    await use(async (/* params */) => {
      // TODO: Migrate the 'register' command logic here
      // Original: Cypress.Commands.add('register', ...)
    });
  },
});

export { expect } from '@playwright/test';
*/

// ============================================
// ORIGINAL CYPRESS COMMANDS FILE:
// ============================================

import { test, expect } from '@playwright/test';

Cypress.Commands.add('register', () => {
    const apiUrl = Cypress.env('apiUrl')
    const username = `cy${Math.random().toString().slice(2, 11)}`
    const email = `${username}@mailinator.com`
    const password = Cypress.env('password')

    // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: () => ({
            // we need email and username in tests
            email: email,
            us...
})
