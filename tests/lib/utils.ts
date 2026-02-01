import { expect, Page, TestInfo } from "@playwright/test";
import { randomUUID } from "crypto";
import path from "path";
import fs from 'fs';
import { fileURLToPath } from "url";

type UserType = "brand" | "agency";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, '..', 'storage-files', 'brandData.json');

/**
 * Helper function to complete sign-up flow
 * @param page - Playwright Page object
 * @param userType - Either "brand" or "agency"
 * @returns Object with generated email, password, and workspace name
 */
export async function basicSignupFlow(page: Page, userType: UserType) {
  // 1. Setup Data
  const email = `testuser+${Date.now()}.${randomUUID()}@gmail.com`;
  const workspaceName = `AutoWorkspace-${Date.now()}`;
  const password = "Password123!@";

  // 2. Initial Navigation
  await page.goto("/auth/sign-in");

  // 3. Navigate to Sign Up
  await page.getByRole("link", { name: "Sign up" }).click();
  await expect(page).toHaveURL("/auth");

  // 4. Fill Sign Up Form
  await page.getByRole("textbox", { name: "First Name" }).fill("Omar");
  await page.getByRole("textbox", { name: "Last Name" }).fill("Elmoez");
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);

  await page.getByRole("button", { name: "Sign up" }).click();

  // 5. Organization Type Step
  // Assertion: Ensure redirection happened
  await page.waitForURL("/auth/organization-type");

  if (userType === "brand") {
    await page.getByRole("radio", { name: /^Brand/i }).click();
  } else if (userType === "agency") {
    await page.getByRole("radio", { name: /^Agency/i }).click();
  }

  await page.getByRole("button", { name: "Next" }).click();

  // We don't write it like "/auth/setup-workspace" since there will be /brand or /agency after it.
  await page.waitForURL(/.*\/auth\/setup-workspace.*/);
  await page
    .getByRole("textbox", { name: "Workspace Name" })
    .fill(workspaceName);
  await page.getByRole("button", { name: "Next" }).click();

  return { email, password };
}

/**
 * Helper function to complete the signup flow (plan selection, payment)
 */
export const subscriptionFlow = async (page: Page) => {
  // 7. Plan Selection
  await page.waitForURL("/plans");

  const planCard = page.locator('[data-slot="card"]', {
    has: page.locator('[data-slot="card-title"]', {
      hasText: "Essentials",
    }),
  });
  const trialButton = planCard.getByRole("button", {
    name: "Start Free Trial",
  });
  await trialButton.click();

  // 8. Stripe Interaction
  await page.waitForURL(/.*stripe.com.*/);

  // Fill Stripe Form (Standard Test Card)
  await page
    .getByRole("textbox", { name: "Card number" })
    .fill("4242 4242 4242 4242");
  await page.getByRole("textbox", { name: "Expiration" }).fill("02/26");
  await page.getByRole("textbox", { name: "CVC" }).fill("123");
  await page
    .getByRole("textbox", { name: "Cardholder name" })
    .fill("Omar Test");
  await page.getByLabel("Country or region").selectOption("Egypt");

  // Submit Payment
  await page.getByTestId("hosted-payment-submit-button").click();
  await expect(page.getByTestId("loading-spinner")).toBeHidden();

  // 9. Success & Dashboard
  await page.waitForURL("/success-payment");

  await page.getByRole("button", { name: "Go To Dashboard" }).click();
};

/**
 * Helper function to ensure that user reach dashboard successfully
 * @param page - Playwright Page object
 */
export const getIntoDashboard = async (page: Page) => {
  await expect(page).toHaveURL("/");
};

/**
 * Helper function to ensure logout and sign in is working well.
 * @param page - Playwright Page object
 * @param email - Email used in sign up process
 * @param password - Password used in sign up process
 */
const logoutAndLoginFlow = async (
  page: Page,
  email: string,
  password: string
) => {
  await page.locator('button[data-slot="dropdown-menu-trigger"]').click();

  // assert dropdown opened
  await expect(page.getByRole("menu")).toBeVisible();

  // Clicking the Logout button - To catch the logout icon
  await page.getByRole("menuitem").filter({ hasText: /^$/ }).click();

  // Verify we are back at Sign In
  await expect(page).toHaveURL(/.*\/auth\/sign-in/);

  // --- PART 3: SIGN IN (Re-using credentials) ---
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
};

/**
 * Helper function to save cookies after sign in to re-use by other tests.
 * @param page - Playwright Page object.
 * @param testInfo - Playwright TestInfo.
 */
const saveStorage = async (page: Page, testInfo: TestInfo, type: UserType) => {
  type TStorageMap = Record<string, string>;
  const brandStorageMap: TStorageMap = {
    "setup-chromium-brand": "tests/storage-files/brand-user-chromium.json",
    // "chromium-brand": "tests/storage-files/brand-user-chromium.json",
    "setup-webkit-brand": "tests/storage-files/brand-user-webkit.json",
    // "webkit-brand": "tests/storage-files/brand-user-webkit.json",
  };

  const agencyStorageMap: TStorageMap = {
    "setup-chromium-agency": "tests/storage-files/agency-user-chromium.json",
    // "chromium-agency": "tests/storage-files/agency-user-chromium.json",
    "setup-webkit-agency": "tests/storage-files/agency-user-webkit.json",
    // "webkit-agency": "tests/storage-files/agency-user-webkit.json",
  };

  const currentProjectName = testInfo.project.name;
  const storageFile =
    type === "agency"
      ? agencyStorageMap[currentProjectName]
      : brandStorageMap[currentProjectName];

  // Safety check: If we run a project setup we didn't plan for, fail loudly!
  if (!storageFile) {
    throw new Error(
      `Project "${currentProjectName}" does not have a defined storage file mapping.`
    );
  }

  await page.context().storageState({ path: storageFile });
};

export const brandAuthFlow = async (page: Page, testInfo: TestInfo) => {
  const { email, password } = await basicSignupFlow(page, "brand");
  await subscriptionFlow(page);
  await getIntoDashboard(page);

  await logoutAndLoginFlow(page, email, password);
  await getIntoDashboard(page);

  await saveStorage(page, testInfo, "brand");
  fs.writeFileSync(DATA_PATH, JSON.stringify({ email, password }, null, 2));
};

export const agencyAuthFlow = async (page: Page, testInfo: TestInfo) => {
  const { email, password } = await basicSignupFlow(page, "agency");
  await getIntoDashboard(page);

  await logoutAndLoginFlow(page, email, password);
  await getIntoDashboard(page);

  await saveStorage(page, testInfo, "agency");
};
