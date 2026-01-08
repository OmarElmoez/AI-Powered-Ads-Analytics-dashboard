import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, ".env") });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: "html",
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.VITE_BASE_URL || "https://dev.app.tryautomatik.com",

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
  },

  /* Configure projects for major browsers */

  /**
   * Here setup runs globally, so chromium, firefox, and webkit share the same user
   * this causes a problem when try to upgrade plan for example.
   * So, we will change to make a user for each worker.
   */
  projects: [
    // {
    //   name: "setup",
    //   testMatch: /auth-flow-with-email\.spec\.ts/,
    // },
    // --- CHROMIUM SETUP ---

    {
      name: "setup-chromium",
      testMatch: /auth-flow-with-email\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "tests/user-chromium.json",
      },
      // use: { ...devices["Desktop Chrome"], storageState: "tests/user.json" },
      // dependencies: ["setup"],
      dependencies: ["setup-chromium"],
      testIgnore: /auth-flow-with-email\.spec\.ts/,
    },

    // // --- FIREFOX SETUP ---
    // {
    //   name: "setup-firefox",
    //   testMatch: /auth-flow-with-email\.spec\.ts/,
    //   use: { ...devices["Desktop Firefox"] },
    // },
    // {
    //   name: "firefox",
    //   use: { ...devices["Desktop Firefox"], storageState: "tests/user-firefox.json" },
    //   dependencies: ["setup-firefox"],
    //   testIgnore: /auth-flow-with-email\.spec\.ts/,
    // },

    // --- WEBKIT SETUP ---
    {
      name: "setup-webkit",
      testMatch: /auth-flow-with-email\.spec\.ts/,
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"], storageState: "tests/user-webkit.json" },
      dependencies: ["setup-webkit"],
      testIgnore: /auth-flow-with-email\.spec\.ts/,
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

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
