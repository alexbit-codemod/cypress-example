import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration - migrated from Cypress
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 15000,
  retries: {
        runMode: 1,
        openMode: 0
    },
  reporter: 'html',
  use: {
    baseURL: {
    // We've imported your old cypress plugins here.
    // You may want to clean this up later by importing these.
        setupNodeEvents: function (on, config) {
            return require('./cypress/plugins/index.js')(on, config)
        },
        baseUrl: 'https://training.bigbyte.academy/#'
    },
    viewport: { width: 1266, height: 768 },
    video: 'on-first-retry',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Uncomment to add more browsers:
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});