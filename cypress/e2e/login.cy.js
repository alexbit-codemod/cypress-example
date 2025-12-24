import { test, expect } from '@playwright/test';

import login from '../selectors/login.css'
import header from '../selectors/header.css'

test.describe('Login', () => {
    // context is the same as describe
    test.describe('unsuccessful', () => {
        test('can see error message when username/password incorrect', async ({ page }) => {
            // visit ('/login') -> will visit baseUrl + /login
            // baseUrl is set in config - cypress.json file
            await page.goto('/login')

            await page.locator(login.emailField).fill('random@test.com')
            await page.locator(login.passwordField).fill('random_pass')
            await expect(page.locator(login.signInButton)).toHaveText('Login')
            await expect(page.locator(login.errorMessages)).toBeVisible();
    await expect(page.locator(login.errorMessages)).toContainText('Email not found sign in first')
        })
    })

    test.describe('successful', () => {
        test.beforeEach(async ({ page }) => {
            // we need a new user
            // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: (response) => {
                cy.wrap(response.email).as('email')
            }
            // log out - clear cookies and localstorage
            await page.context().clearCookies()
            await page.evaluate(() => localStorage.clear())
            await page.goto('/login')
        })

        test('can log in', function async ({ page }) {
            const password = Cypress.env('password')

            await page.locator(login.emailField).fill(this.email)
            await page.locator(login.passwordField).fill(password)
            await page.locator(login.signInButton).click()
            await expect(page.locator(header.navbarLinks)).toBeVisible();
    await expect(page.locator(header.navbarLinks)).toHaveCount(4);
    await expect(page.locator(header.navbarLinks)).toContainText('cy')
        })
    })
})
