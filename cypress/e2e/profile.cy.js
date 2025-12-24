import { test, expect } from '@playwright/test';

import profile from '../selectors/profile.css'

test.describe('Profile page', () => {
    test.beforeEach(async ({ page }) => {
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: (response) => {
            // we need username to visit profile url
            cy.wrap(response.us...
    })

    test('contains correct elements', function async ({ page }) {
        await page.goto(`/profile/${this.username}`)
        await expect(page.locator(profile.editProfileButton)).toBeVisible();
    await expect(page.locator(profile.editProfileButton)).toHaveAttribute('href', '#/settings')
        await expect(page.locator(profile.userInfoArea)).toBeVisible()
        await expect(page.locator(profile.myArticlesTab)).toBeVisible();
    await expect(page.locator(profile.myArticlesTab)).toHaveCSS('color', 'rgb(92, 184, 92)')
        await expect(page.locator(profile.favouritedArticlesTab)).toBeVisible()
    })

    test('can see created articles', function async ({ page }) {
        // TODO: Migrate cy.createArticle() - This is a custom Cypress command that needs manual conversion.
//       Steps for AI/manual migration:
//       1. Check if this command was defined in cypress/support/commands.ts
//       2. Convert the command implementation to a Playwright helper function or fixture
//       3. Replace this call with the Playwright equivalent
//       4. If it's a chained command, use locator methods or page.evaluate()
//       Example: cy.nextStep() might become await page.evaluate(() => window.introJs.nextStep())
        await page.goto(`/profile/${this.username}`)
        await expect(page.locator(profile.articles)).toBeVisible();
    await expect(page.locator(profile.articles)).toHaveCount(1);
    await expect(page.locator(profile.articles)).toContainText('My post title')
    })

    it.only('can see favorited articles', function () {
        const apiUrl = Cypress.env('apiUrl')
        const authToken = JSON.parse(window.localStorage.getItem('loggedUser')).headers.Authorization
        // we already test adding favorite from UI in home spec
        // here we can use API to favourite an article and bypass UI
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: ({ slug }) => {
            // add newly created article to favorites
            cy.request({
     ...
        await page.goto(`/profile/${this.username}`)
        await page.locator(profile.favouritedArticlesTab).click()
        await expect(page.locator(profile.articles)).toBeVisible();
    await expect(page.locator(profile.articles)).toHaveCount(1);
    await expect(page.locator(profile.articles)).toContainText('My post title')
    })

    test('can see favorited articles - mock response', function async ({ page }) {
        // example how to mock favourited articles list
        // TODO: Migrate cy.intercept - use page.route() in Playwright
        await page.goto(`/profile/${this.username}`)
        await page.locator(profile.favouritedArticlesTab).click()
        await expect(page.locator(profile.articles)).toBeVisible();
    await expect(page.locator(profile.articles)).toHaveCount(1);
    await expect(page.locator(profile.articles)).toContainText('My Cypress article')
    })
})
