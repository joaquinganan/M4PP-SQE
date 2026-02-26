// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout : 30 * 1000,
  expect : { timeout : 5000 },
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL || 'https://m4pp.netlify.app',
    testIdAttribute: 'data-qa',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  },

  projects: [
  // ---------------- SETUP PROJECTS ----------------
  {
    name: 'setup',
    testMatch: 'auth.setup.js',
    use: { ...devices['Desktop Chrome'] },
  },

  // -------------------- CHROMIUM --------------------
  {
    name: 'defaultChromium',
    testIgnore: /(?:^|\/)(landing|login).*\.spec\.js$/,
    use: { ...devices['Desktop Chrome'], storageState: 'storage/auth.json'},
    dependencies: ['setup'],
  },
  {
    name: 'publicChromium',
    testMatch: /(?:^|\/)(landing|login).*\.spec\.js$/,
    use: { ...devices['Desktop Chrome'] }
  },

  // -------------------- FIREFOX --------------------
  {
    name: 'defaultFirefox',
    testIgnore: /(?:^|\/)(landing|login).*\.spec\.js$/,
    use: { ...devices['Desktop Firefox'], storageState: 'storage/auth.json'},
    dependencies: ['setup'],
  },
  {
    name: 'publicFirefox',
    testMatch: /(?:^|\/)(landing|login).*\.spec\.js$/,
    use: { ...devices['Desktop Firefox'] }
  },

  // -------------------- WEBKIT --------------------
  {
    name: 'defaultWebkit',
    testIgnore: /(?:^|\/)(landing|login).*\.spec\.js$/,
    use: { ...devices['Desktop Safari'], storageState: 'storage/auth.json'},
    dependencies: ['setup'],
  },
  {
    name: 'publicWebkit',
    testMatch: /(?:^|\/)(landing|login).*\.spec\.js$/,
    use: { ...devices['Desktop Safari'] }
  },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

});

