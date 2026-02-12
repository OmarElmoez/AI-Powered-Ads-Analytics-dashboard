// tests/collaboration.spec.ts
import { Browser, Page } from "@playwright/test";
import { getInviteTokenByEmail } from "./lib/db";
import { test, expect } from "./lib/fixtures";
import { fileURLToPath } from "url";
import path from "path";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, "storage-files", "brandData.json");

/**
 * Helper to send invitation from /settings/collaborations page
 */
async function sendInviteFromCollaborations(
  page: Page,
  email: string,
  organizationType: "Brand" | "Agency",
  expectError: boolean = false,
) {
  await page.goto("/settings/collaborations");
  await page.getByRole("button", { name: "Invite" }).click();
  await page.getByRole("textbox", { name: /Email/i }).fill(email);
  await page
    .getByRole("combobox")
    .filter({ hasText: /Select organization type/i })
    .click();
  await page.getByRole("option", { name: new RegExp(organizationType, "i") }).click();
  const yesButton = page.getByRole("button", { name: /Yes/i });

  if (await yesButton.isVisible()) {
    await yesButton.click();
  }
  await page.getByRole("button", { name: "Send invite" }).click();

  if (expectError) {
    await expect(
      page.getByText(/User already belongs to a brand/i),
    ).toBeVisible();
    return;
  }
}

/**
 * Helper to send invitation from /settings/brands page (Agency-only flow)
 */
async function sendInviteFromBrandCreation(
  page: Page,
  brandName: string,
  email: string,
  expectError: boolean = false,
) {
  await page.goto("/settings/brands");
  await page.getByRole("link", { name: /Create Brand/i }).click();
  await page.waitForURL("/settings/brands/create");
  await page.getByRole("textbox", { name: /Brand Name/i }).fill(brandName);
  await page.getByRole("button", { name: "Next" }).click();

  await expect(
    page.getByRole("textbox", { name: /Owner Email/i }),
  ).toBeVisible();
  await page.getByRole("textbox", { name: /Owner Email/i }).fill(email);
  await page.getByRole("button", { name: /Invite/i }).click();

  if (expectError) {
    // Error: User already belongs to a brand
    await expect(
      page.getByText(/User already belongs to a brand/i),
    ).toBeVisible();
    return;
  }

  // Verify UI shows pending state
  await expect(page.getByText(brandName)).toBeVisible({ timeout: 10000 });
  await expect(page.getByText("Inactive")).toBeVisible();
}

/**
 * Helper to accept invitation with optional fields
 */
async function acceptInvitation(
  page: Page,
  inviteToken: string,
  email: string,
  firstName: string,
  lastName: string,
  password: string,
  optionalFields?: { agencyName?: string },
  expectError: boolean = false,
) {
  await page.goto(`/invitations/accept/${inviteToken}`);
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(email);

  await page.getByRole("textbox", { name: /First Name/i }).fill(firstName);
  await page.getByRole("textbox", { name: /Last Name/i }).fill(lastName);
  await page.getByRole("textbox", { name: /Password/i }).fill(password);

  // Fill optional fields if provided
  if (optionalFields?.agencyName) {
    await expect(
      page.getByRole("textbox", { name: "Agency name" }),
    ).toBeVisible({ timeout: 10000 });
    await page
      .getByRole("textbox", { name: "Agency name" })
      .fill(optionalFields.agencyName);
  }

  await page.getByRole("button", { name: "Accept Invitation" }).click();
  if (expectError) {
    await expect(page.getByText(/seats are full/i)).toBeVisible();
    return;
  } 
    await expect(page).toHaveURL("/auth/sign-in");
}

/**
 * Helper for sign-in and dashboard navigation flow
 */
// async function signInAndNavigate(
//   page: Page,
//   email: string,
//   password: string,
//   needsSubscription: boolean = false,
// ) {
//   const emailInput = page.getByRole("textbox", { name: "Email" });
//   await expect(emailInput).toBeVisible({ timeout: 10000 });
//   await expect(emailInput).toBeEnabled();
//   await emailInput.fill(email);
//   await page.getByRole("textbox", { name: "Password" }).fill(password);
//   const submitButton = page.getByRole("button", { name: "Sign in" });
//   await expect(submitButton).toBeVisible({ timeout: 10000 });
//   await expect(submitButton).toBeEnabled();
//   await submitButton.click();

//   if (needsSubscription) {
//     await subscriptionFlow(page);
//   }

//   await getIntoDashboard(page);
// }

/**
 * Helper to poll for invite token from database
 */
async function waitForInviteToken(email: string): Promise<string> {
  let inviteToken: string | null = null;

  await expect
    .poll(
      async () => {
        inviteToken = await getInviteTokenByEmail(email);
        return inviteToken;
      },
      {
        message: "Waiting for invite token to appear in Postgres",
        timeout: 30000,
      },
    )
    .toBeTruthy();

  return inviteToken!;
}

const createContext = async (browser: Browser) => {
  const context = await browser.newContext();
  const contextPage = await context.newPage();

  return { context, contextPage };
};

const setupCredentials = () => {
  const uniqueEmail = `test.user.${Date.now()}@example.com`;
  const testPassword = "TestPass123!";

  return { uniqueEmail, testPassword };
};

test.describe("Collaboration Flow", () => {
  test("Owner(Brand) invites a member(non-existing Brand), member accepts via DB token @brand", async ({
    browser,
  }) => {
    const { contextPage: ownerPage, context: ownerContext } =
      await createContext(browser);
    const { testPassword, uniqueEmail } = setupCredentials();

    await sendInviteFromCollaborations(ownerPage, uniqueEmail, "Brand");

    const inviteToken = await waitForInviteToken(uniqueEmail);

    const { contextPage: memberPage, context: memberContext } =
      await createContext(browser);

    await acceptInvitation(
      memberPage,
      inviteToken,
      uniqueEmail,
      "ElNew",
      "ElUser",
      testPassword,
    );

    await ownerContext.close();
    await memberContext.close();
  });

  test("Owner(Brand) invites a member(non-existing Agency), member accepts via DB token @brand", async ({
    browser,
  }) => {
    const { contextPage: ownerPage, context: ownerContext } =
      await createContext(browser);
    const { testPassword, uniqueEmail } = setupCredentials();

    await sendInviteFromCollaborations(ownerPage, uniqueEmail, "Agency");

    const inviteToken = await waitForInviteToken(uniqueEmail);

    const { contextPage: memberPage, context: memberContext } =
      await createContext(browser);

    await acceptInvitation(
      memberPage,
      inviteToken,
      uniqueEmail,
      "ElNew",
      "ElUser",
      testPassword,
      {
        agencyName: "AgencyName",
      },
    );

    await ownerContext.close();
    await memberContext.close();
  });

  test("Owner(Agency) invites a member(non-existing Brand), member accepts via DB token @agency", async ({
    browser,
  }) => {
    const { contextPage: ownerPage, context: ownerContext } =
      await createContext(browser);
    const { testPassword, uniqueEmail } = setupCredentials();
    const brandName = `autoBrand-${Date.now()}`;

    await sendInviteFromBrandCreation(ownerPage, brandName, uniqueEmail);

    const inviteToken = await waitForInviteToken(uniqueEmail);

    const { contextPage: memberPage, context: memberContext } =
      await createContext(browser);

    await acceptInvitation(
      memberPage,
      inviteToken,
      uniqueEmail,
      "ElNew",
      "ElUser",
      testPassword,
    );

    await ownerContext.close();
    await memberContext.close();
  });

  test.describe("Invite existing Brand", async () => {
    test("Owner(Agency) invites a member(existing Brand) @brand @agency", async ({
      page,
    }, testInfo) => {
      const brandName = `autoBrand-${Date.now()}`;
      if (!fs.existsSync(DATA_PATH)) {
        throw new Error("Brand data file not found. Run the auth setup first.");
      }

      const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
      const savedEmail = data.email;

      if (testInfo.project.name.includes("agency")) {
        await sendInviteFromBrandCreation(page, brandName, savedEmail, true);
      }
    });

    test("Owner(Brand) invites a member(existing Brand) @brand", async ({
      browser,
    }) => {
      const { contextPage: ownerPage } = await createContext(browser);

      if (!fs.existsSync(DATA_PATH)) {
        throw new Error("Brand data file not found. Run the auth setup first.");
      }

      const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
      const savedEmail = data.email;

      await sendInviteFromCollaborations(ownerPage, savedEmail, "Brand", true);
    });
  });

  /**
   * when run this test by itself, make additionalSeatsToFill = 3 and seat ${i + 2} of 4
   * when run with all other tests, make additionalSeatsToFill = 2 and seat ${i + 2} of 3, since
   * there will be one added with previous test
   */

  // test("Verify Seat Limits: Fill seats, Verify Error, Remove Member, and Refill @brand", async ({
  //   browser,
  // }) => {
  //   const { contextPage: ownerPage, context: ownerContext } =
  //     await createContext(browser);

  //   const additionalSeatsToFill = 2;

  //   for (let i = 0; i < additionalSeatsToFill; i++) {
  //     await test.step(`Phase 1: Filling seat ${i + 2} of 3`, async () => {
  //       const { testPassword, uniqueEmail } = setupCredentials();

  //       await sendInviteFromCollaborations(ownerPage, uniqueEmail, "Brand");
  //       const inviteToken = await waitForInviteToken(uniqueEmail);

  //       const { contextPage: memberPage, context: memberContext } =
  //         await createContext(browser);

  //       await acceptInvitation(
  //         memberPage,
  //         inviteToken,
  //         uniqueEmail,
  //         "ElNew",
  //         "ElUser",
  //         testPassword,
  //       );

  //       await memberContext.close();
  //     });
  //   }

  //   await test.step("Phase 2: Attempt to add 5th user and verify error", async () => {
  //     const { uniqueEmail, testPassword } = setupCredentials();

  //     await sendInviteFromCollaborations(ownerPage, uniqueEmail, "Brand");
  //     const inviteToken = await waitForInviteToken(uniqueEmail);

  //     const { contextPage: memberPage, context: memberContext } =
  //       await createContext(browser);

  //     await acceptInvitation(
  //       memberPage,
  //       inviteToken,
  //       uniqueEmail,
  //       "ElNew",
  //       "ElUser",
  //       testPassword,
  //       undefined,
  //       true,
  //     );

  //     await test.step("Phase 3: Remove a member", async () => {
  //       await ownerPage.reload();

  //       await ownerPage
  //         .locator('[data-slot="dropdown-menu-trigger"]')
  //         .nth(3)
  //         .click();
  //       await ownerPage.getByRole("menuitem", { name: "Delete" }).click();
  //       await ownerPage.getByRole("button", { name: "Delete" }).click();
  //     });

  //     await acceptInvitation(
  //       memberPage,
  //       inviteToken,
  //       uniqueEmail,
  //       "ElNew",
  //       "ElUser",
  //       testPassword,
  //     );

  //     await memberContext.close();
  //   });

  //   await ownerContext.close();
  // });
});
