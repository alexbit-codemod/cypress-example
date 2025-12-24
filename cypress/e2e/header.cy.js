import { test, expect } from '@playwright/test';

import header from '../selectors/header.css'

test.describe('Header', () => {
    test('contains correct elements when logged out', async ({ page }) => {
        // when visit is empty, it will visit baseUrl
        await page.goto('')
        await expect(page.locator(header.navbarLinks)).toBeVisible();
    await expect(page.locator(header.navbarLinks)).toHaveCount(3);
    await expect(page.locator(header.navbarLinks)).toContainText('Login');
    await expect(page.locator(header.navbarLinks)).toContainText('Home');
    await expect(page.locator(header.navbarLinks)).toContainText('Sign up')
    })

    test('contains correct elements when logged in', async ({ page }) => {
        // TODO: Migrate cy.register() - This is a custom Cypress command that needs manual conversion.
//       Steps for AI/manual migration:
//       1. Check if this command was defined in cypress/support/commands.ts
//       2. Convert the command implementation to a Playwright helper function or fixture
//       3. Replace this call with the Playwright equivalent
//       4. If it's a chained command, use locator methods or page.evaluate()
//       Example: cy.nextStep() might become await page.evaluate(() => window.introJs.nextStep())
        await page.goto('')
        await expect(page.locator(header.navbarLinks)).toBeVisible();
    await expect(page.locator(header.navbarLinks)).toHaveCount(4);
    await expect(page.locator(header.navbarLinks)).toContainText('Home');
    await expect(page.locator(header.navbarLinks)).toContainText('New Article');
    await expect(page.locator(header.navbarLinks)).toContainText('Settings');
    await expect(page.locator(header.navbarLinks)).toContainText('cy')
    })
})
