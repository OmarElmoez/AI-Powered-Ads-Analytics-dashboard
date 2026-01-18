import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
if (!process.env.CI) {
  dotenv.config({
    path: path.resolve(__dirname, ".env"),
    quiet: true
  });
}

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: "./tests",
  /* Run tests in files in parallel */
  fullyParallel: true,
  timeout: 60000,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  // retries: process.env.CI ? 2 : 0,
  retries: 0,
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

    contextOptions: {
      reducedMotion: "reduce", // Tells the browser to turn off animations
    },

    launchOptions: {
      // If running on CI, slow down execution by 200ms per action.
      // Locally, keep it fast (0ms).
      slowMo: process.env.CI ? 200 : 0,
    },
  },

  /* Configure projects for major browsers */

  /**
   * Here setup runs globally, so chromium, firefox, and webkit share the same user
   * this causes a problem when try to upgrade plan for example.
   * So, we will change to make a user for each worker.
   */
  projects: [
    // --- CHROMIUM SETUP ---
    // --- 1. Brand Setup ---
    {
      name: "setup-chromium-brand",
      testMatch: /auth-flow-with-email\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
      grep: /@brand/,
    },
    // --- 2. Agency Setup ---
    {
      name: "setup-chromium-agency",
      testMatch: /auth-flow-with-email\.spec\.ts/,
      use: { ...devices["Desktop Chrome"] },
      grep: /@agency/,
    },
    {
      name: "chromium-brand",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "tests/storage-files/brand-user-chromium.json",
      },
      // Depends ONLY on Brand Setup
      dependencies: ["setup-chromium-brand"],
      testIgnore: /auth-flow-with-email\.spec\.ts/,
      grep: /@brand/,
    },

    // --- 4. Agency Tests ---
    {
      name: "chromium-agency",
      use: {
        ...devices["Desktop Chrome"],
        storageState: "tests/storage-files/agency-user-chromium.json",
      },
      // Depends ONLY on Agency Setup
      dependencies: ["setup-chromium-agency"],
      testIgnore: /auth-flow-with-email\.spec\.ts/,
      grep: /@agency/,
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
    // --- 1. Brand Setup ---
    // {
    //   name: "setup-webkit-brand",
    //   testMatch: /auth-flow-with-email\.spec\.ts/,
    //   use: { ...devices["Desktop Safari"] },
    //   grep: /@brand/,
    // },
    // // --- 2. Agency Setup ---
    // {
    //   name: "setup-webkit-agency",
    //   testMatch: /auth-flow-with-email\.spec\.ts/,
    //   use: { ...devices["Desktop Safari"] },
    //   grep: /@agency/,
    // },
    // {
    //   name: "webkit-brand",
    //   use: {
    //     ...devices["Desktop Safari"],
    //     storageState: "tests/storage-files/brand-user-webkit.json",
    //   },
    //   // Depends ONLY on Brand Setup
    //   dependencies: ["setup-webkit-brand"],
    //   testIgnore: /auth-flow-with-email\.spec\.ts/,
    //   grep: /@brand/,
    // },

    // // --- 4. Agency Tests ---
    // {
    //   name: "webkit-agency",
    //   use: {
    //     ...devices["Desktop Safari"],
    //     storageState: "tests/storage-files/agency-user-webkit.json",
    //   },
    //   // Depends ONLY on Agency Setup
    //   dependencies: ["setup-webkit-agency"],
    //   testIgnore: /auth-flow-with-email\.spec\.ts/,
    //   grep: /@agency/,
    // },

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
