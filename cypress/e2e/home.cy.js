import { test, expect } from '@playwright/test';

import home from '../selectors/home.css'

test.describe('Home page', () => {
    test('contains correct elements when logged out', async ({ page }) => {
        await page.goto('')
        await expect(page.locator(home.feedToggleButtons)).toBeVisible();
    await expect(page.locator(home.feedToggleButtons)).toHaveCount(1);
    await expect(page.locator(home.feedToggleButtons)).toContainText('Global Feed');
    await expect(page.locator(home.feedToggleButtons)).toHaveCSS('color', 'rgb(55, 58, 60)')
        await expect(page.locator(home.articles)).toBeVisible()
        await expect(page.locator(home.sidebar)).toBeVisible()
        await expect(page.locator(home.sidebarTags)).toBeVisible()
    })

    test('contains correct elements when logged in', async ({ page }) => {
        const apiUrl = Cypress.env('apiUrl')

        // mock my feed data
        // TODO: Migrate cy.intercept - use page.route() in Playwright
        // TODO: Migrate cy.register() - This is a custom Cypress command that needs manual conversion.
//       Steps for AI/manual migration:
//       1. Check if this command was defined in cypress/support/commands.ts
//       2. Convert the command implementation to a Playwright helper function or fixture
//       3. Replace this call with the Playwright equivalent
//       4. If it's a chained command, use locator methods or page.evaluate()
//       Example: cy.nextStep() might become await page.evaluate(() => window.introJs.nextStep())
        await page.goto('')
        await expect(page.locator(home.feedToggleButtons)).toBeVisible();
    await expect(page.locator(home.feedToggleButtons)).toHaveCount(2)
        await expect(page.locator(home.articles)).toBeVisible();
    await expect(page.locator(home.articles)).toHaveCount(1)
        await expect(page.locator(home.sidebarTags)).toBeVisible()
    })

    test('can see popular tags', async ({ page }) => {
        const apiUrl = Cypress.env('apiUrl')

        // delay tag request so we can test "loading tags..." text
        // TODO: Migrate cy.intercept - use page.route() in Playwright

        await page.goto('')
        await expect(page.locator(home.sidebar)).toBeVisible();
    await expect(page.locator(home.sidebar)).toContainText('Popular Tags')
        await expect(page.locator(home.loadingTagsText)).toBeVisible();
    await expect(page.locator(home.loadingTagsText)).toContainText('Loading tags...')
        await expect(page.locator(home.sidebarTags)).not.toBeAttached()
        await expect(page.locator(home.loadingTagsText)).not.toBeAttached()
        await expect(page.locator(home.sidebarTags)).toBeVisible()
    })
})
