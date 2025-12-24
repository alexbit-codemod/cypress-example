import { test, expect } from '@playwright/test';

import settings from '../selectors/settings.css'
import profile from '../selectors/profile.css'
import header from '../selectors/header.css'

test.describe('Settings', () => {
    test.beforeEach(async ({ page }) => {
        // TODO: Migrate cy.register() - This is a custom Cypress command that needs manual conversion.
//       Steps for AI/manual migration:
//       1. Check if this command was defined in cypress/support/commands.ts
//       2. Convert the command implementation to a Playwright helper function or fixture
//       3. Replace this call with the Playwright equivalent
//       4. If it's a chained command, use locator methods or page.evaluate()
//       Example: cy.nextStep() might become await page.evaluate(() => window.introJs.nextStep())
        await page.goto('/settings')
    })

    test('can update settings', async ({ page }) => {
        const logoLink = 'https://media.giphy.com/media/jpbnoe3UIa8TU8LM13/giphy.gif'
        const username = `updated_cy${Math.random().toString().slice(2, 8)}`

        await expect(page.locator(settings.title)).toBeVisible();
    await expect(page.locator(settings.title)).toContainText('Your Settings')
        await page.locator(settings.imageField).fill(logoLink)
        await page.locator(settings.usernameField).fill(username)
        await page.locator(settings.bioField).fill('update settings')
        await page.locator(settings.submitButton).click()
        await expect(page.locator(header.navbarLinks)).toBeVisible();
    await expect(page.locator(header.navbarLinks)).toHaveCount(4);
    await expect(page.locator(header.navbarLinks)).toContainText('updated_cy')
        // navigate to profile page
        await page.goto(`/profile/${username}`)
        await expect(page.locator(profile.savedBio)).toBeVisible();
    await expect(page.locator(profile.savedBio)).toHaveText('update settings')
        await expect(page.locator(profile.image)).toHaveCSS('height', '100px');
    await expect(page.locator(profile.image)).toHaveCSS('width', '100px');
    await expect(page.locator(profile.image)).toBeVisible();
    await expect(page.locator(profile.image)).toHaveAttribute('src', logoLink)
    })
})
