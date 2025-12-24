import { test, expect } from '@playwright/test';

import registration from '../selectors/register.css'
import header from '../selectors/header.css'

test.describe('Register', () => {
    // https://docs.cypress.io/guides/core-concepts/variables-and-aliases.html#Aliases
    // using let is not neccessary and we use aliases in beforeEach instead
    // let username
    // let email

    test.beforeEach(async ({ page }) => {
        // we need random username and email each test
        const random = `cy${Math.random().toString().slice(2, 8)}`
        // use alias instead of let
        // TODO: Migrate random.as('username') - Playwright uses const variables instead of aliases
        // TODO: Migrate `${random}@mailinator.com`.as('email') - Playwright uses const variables instead of aliases
        await page.goto('/register')
    })

    // https://docs.cypress.io/guides/core-concepts/variables-and-aliases.html#Avoiding-the-use-of-this
    // if we want to access alias in test, we need to change arrow function => to function ()
    test('can register a new account', function async ({ page }) {
        // added delay as sometimes it can make tests flaky if typing too fast (default is 10)
        await page.locator(registration.usernameField).fill(this.username, { delay: 50 })
        await page.locator(registration.emailField).fill(this.email)
        await page.locator(registration.passwordField).fill('Cypress12')
        await page.locator(registration.signUpButton).click()
        await expect(page.locator(header.navbarLinks)).toBeVisible();
    await expect(page.locator(header.navbarLinks)).toHaveCount(4);
    await expect(page.locator(header.navbarLinks)).toContainText('cy')
    })

    test('check registration request body and response', function async ({ page }) {
        // TODO: Migrate cy.intercept - use page.route() in Playwright
        await page.locator(registration.usernameField).fill(this.username)
        await page.locator(registration.emailField).fill(this.email)
        await page.locator(registration.passwordField).fill('Cypress12{enter}')

        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: (xhr) => {
            // check request body
            expect(xhr.request.body.user.email).to.eq(t...
        await expect(page.locator(header.navbarLinks)).toBeVisible();
    await expect(page.locator(header.navbarLinks)).toHaveCount(4);
    await expect(page.locator(header.navbarLinks)).toContainText('cy')
    })
})
