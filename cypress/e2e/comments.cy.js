import { test, expect } from '@playwright/test';

import article from '../selectors/article.css'

test.describe('Comments', () => {
    test.beforeEach(async ({ page }) => {
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: (response) => {
            cy.wrap(response.username).as('username')
        }
        // TODO: Migrate .then((callback) => {...}) - Promise callback needs manual conversion.
//       Steps for AI/manual migration:
//       1. Playwright requires explicit await for all async operations
//       2. Convert the callback logic to use await and Playwright's async patterns
//       3. Use page.evaluate() if you need to access browser context
//       Callback preview: ({ slug }) => {
            // listen to comments request
            cy.intercept('/api/articles/*/...
    })

    test('can add a comment to article', function async ({ page }) {
        await expect(page.locator(article.comments)).toHaveCount(0)
        await page.locator(article.commentField).fill('Cypress comment')
        await expect(page.locator(article.postCommentButton)).toContainText('Post Comment')
        await expect(page.locator(article.comments)).toBeVisible();
    await expect(page.locator(article.comments)).toHaveCount(1)
        await expect(page.locator(article.commentField)).toHaveValue('')
        await expect(page.locator(article.commentUsername)).toBeVisible();
    await expect(page.locator(article.commentUsername)).toHaveText(this.username)
    })
})
