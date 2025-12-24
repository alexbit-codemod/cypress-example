import { test, expect } from '@playwright/test';

import editor from '../selectors/editor.css'
import article from '../selectors/article.css'

test.describe('Article', () => {
    const seeMoreLink = 'https://github.com/helenanull/cypress-example'

    test.beforeEach(async ({ page }) => {
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: (response) => {
            cy.wrap(response.username).as('username')
        }
    })

    test('can create a new article', async ({ page }) => {
        const uniqueTitle = `Title cy${Math.random().toString().slice(2, 8)}`

        await page.goto('/editor/')
        await page.locator(editor.titleField).fill(uniqueTitle)
        await page.locator(editor.aboutField).fill('Cypress')
        await page.locator(editor.bodyField).fill(`Simple automation project ${seeMoreLink}`)
        await page.locator(editor.publishButton).click()
        await expect(page.locator(article.title)).toBeVisible();
    await expect(page.locator(article.title)).toHaveText(uniqueTitle)
        // check there are no tags added
        await expect(page.locator(article.tags)).not.toBeAttached()
    })

    test('can add tags to article', async ({ page }) => {
        const uniqueTitle = `Title cy${Math.random().toString().slice(2, 8)}`

        await page.goto('/editor/')
        await page.locator(editor.titleField).fill(uniqueTitle)
        await page.locator(editor.aboutField).fill('Cypress')
        await page.locator(editor.bodyField).fill(`Simple automation project ${seeMoreLink}`)
        await page.locator(editor.tagsField).fill('cypress, automation, training')
        await page.locator(editor.publishButton).click()
        await expect(page.locator(article.title)).toBeVisible();
    await expect(page.locator(article.title)).toHaveText(uniqueTitle)
        await expect(page.locator(article.tags)).toBeVisible();
    await expect(page.locator(article.tags)).toHaveCount(3);
    await expect(page.locator(article.tags)).toContainText('cypress');
    await expect(page.locator(article.tags)).toContainText('automation');
    await expect(page.locator(article.tags)).toContainText('training')
    })

    it.only('logged out user can see article page', function () {
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: ({ slug }) => {
            // log out to visit article as logged out user
            cy.clearCooki...
        await expect(page.locator(article.title)).toBeVisible()
        await expect(page.locator(article.banner)).toBeVisible()
        await expect(page.locator(article.author)).toBeVisible();
    await expect(page.locator(article.author)).toHaveText(this.username)
        await expect(page.locator(article.followButton)).toBeVisible();
    await expect(page.locator(article.followButton)).toContainText('Followers')
        await expect(page.locator(article.favoriteButton)).toBeVisible()
        await expect(page.locator(article.body)).toBeVisible()
        await expect(page.locator(article.commentTextForLoggedOutUsers)).toBeVisible();
    await expect(page.locator(article.commentTextForLoggedOutUsers)).toContainText('add comments on this article.')
        await expect(page.locator(article.actions)).toBeVisible()
    })

    test('can edit an article', async ({ page }) => {
        // we already know if creating an article works or not from the first test
        // we can now use a shortcut (cy.createArticle() command) to test other scenarios
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: ({ slug }) => {
            cy.visit(`/editor/${slug}`)
        }
        await expect(page.locator(editor.titleField)).toBeVisible()
        await expect(page.locator(editor.aboutField)).toBeVisible();
    await expect(page.locator(editor.aboutField)).toHaveValue(seeMoreLink)
        await page.locator(editor.bodyField).fill(`Test can edit an article. ${seeMoreLink}`)
        await page.locator(editor.publishButton).click()
        cy.url().should('contain', '/article/my-post-title-')
        await expect(page.locator(article.title)).toBeVisible()
        await expect(page.locator(article.body)).toBeVisible();
    await expect(page.locator(article.body)).toHaveText(`Test can edit an article. ${seeMoreLink}`)
    })

    test('can delete an article', async ({ page }) => {
        // TODO: Migrate cy.intercept - use page.route() in Playwright
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: ({ slug }) => {
            cy.visit(`/article/${slug}`)
        }
        await expect(page.locator(article.title)).toBeVisible()
        await page.locator(article.deleteButton).click()
        // TODO: Migrate cy.wait('@deleteRequest') - use page.waitForResponse() or similar
        await expect(page).toHaveURL(`${Cypress.config('baseUrl')}/`)
    })
})
