// tests/collaboration.spec.ts
import { Browser, Page } from "@playwright/test";
import { getInviteTokenByEmail } from "./lib/db";
import { getIntoDashboard, subscriptionFlow } from "./lib/utils";
import { test, expect } from "./lib/fixtures";

/**
 * Helper to send invitation from /settings/collaborations page
 */
async function sendInviteFromCollaborations(
  page: Page,
  email: string,
  organizationType: "Brand" | "Agency"
) {
  await page.goto("/settings/collaborations");
  await page.getByRole("button", { name: "Invite" }).click();
  await page.getByRole("textbox", { name: /Email/i }).fill(email);
  await page
    .getByRole("combobox")
    .filter({ hasText: /Select role/i })
    .click();
  await page.getByRole("option", { name: "Brand Staff" }).click();
  await page
    .getByRole("combobox")
    .filter({ hasText: /Select organization type/i })
    .click();
  await page.getByRole("option", { name: organizationType }).click();
  await page.getByRole("button", { name: "Send invite" }).click();
}

/**
 * Helper to send invitation from /settings/brands page (Agency-only flow)
 */
async function sendInviteFromBrandCreation(
  page: Page,
  brandName: string,
  email: string
) {
  await page.goto("/settings/brands");
  await page.getByRole("link", { name: /Create Brand/i }).click();
  await page.waitForURL("/settings/brands/create");
  await page.getByRole("textbox", { name: /Brand Name/i }).fill(brandName);
  await page.getByRole("button", { name: "Next" }).click();

  await expect(
    page.getByRole("textbox", { name: /Owner Email/i })
  ).toBeVisible();
  await page.getByRole("textbox", { name: /Owner Email/i }).fill(email);
  await page.getByRole("button", { name: /Invite/i }).click();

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
  optionalFields?: { agencyName?: string }
) {
  await page.goto(`/invitations/accept/${inviteToken}`);
  await expect(page.getByRole("textbox", { name: "Email" })).toHaveValue(email);

  await page.getByRole("textbox", { name: /First Name/i }).fill(firstName);
  await page.getByRole("textbox", { name: /Last Name/i }).fill(lastName);
  await page.getByRole("textbox", { name: /Password/i }).fill(password);

  // Fill optional fields if provided
  if (optionalFields?.agencyName) {
    await expect(
      page.getByRole("textbox", { name: "Agency name" })
    ).toBeVisible();
    await page
      .getByRole("textbox", { name: "Agency name" })
      .fill(optionalFields.agencyName);
  }

  await page.getByRole("button", { name: "Accept Invitation" }).click();
}

/**
 * Helper for sign-in and dashboard navigation flow
 */
async function signInAndNavigate(
  page: Page,
  email: string,
  password: string,
  needsSubscription: boolean = false
) {
  await page.goto("/auth/sign-in");
  await expect(page.getByRole("textbox", { name: "Email" })).toBeVisible();
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();

  if (needsSubscription) {
    await subscriptionFlow(page);
  }

  await getIntoDashboard(page);
}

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
        timeout: 10000,
      }
    )
    .toBeTruthy();

  return inviteToken!;
}

const createContext = async (browser: Browser) => {
  const context = await browser.newContext();
  const contextPage = await context.newPage();

  return {context, contextPage};
}

const setupCredentials = () => {
  const uniqueEmail = `test.user.${Date.now()}@example.com`;
  const testPassword = "TestPass123!";

  return { uniqueEmail, testPassword };
};

test.describe("Collaboration Flow", () => {
  test("Owner(Brand) invites a member(non-existing Brand), member accepts via DB token @brand", async ({
    browser,
  }) => {
    const {contextPage: ownerPage, context: ownerContext} = await createContext(browser);
    const { testPassword, uniqueEmail } = setupCredentials();

    await sendInviteFromCollaborations(ownerPage, uniqueEmail, "Brand");

    const inviteToken = await waitForInviteToken(uniqueEmail);

    const {contextPage: memberPage, context: memberContext} = await createContext(browser);

    await acceptInvitation(
      memberPage,
      inviteToken,
      uniqueEmail,
      "ElNew",
      "ElUser",
      testPassword
    );

    const {contextPage: newPage, context: newContext} = await createContext(browser);
    await signInAndNavigate(newPage, uniqueEmail, testPassword);

    await ownerContext.close();
    await memberContext.close();
    await newContext.close();
  });

  test("Owner(Brand) invites a member(non-existing Agency), member accepts via DB token @brand", async ({
    browser,
  }) => {
    const {contextPage: ownerPage, context: ownerContext} = await createContext(browser);
    const { testPassword, uniqueEmail } = setupCredentials();

    await sendInviteFromCollaborations(ownerPage, uniqueEmail, "Agency");

    const inviteToken = await waitForInviteToken(uniqueEmail);

    const {contextPage: memberPage, context: memberContext} = await createContext(browser);

    await acceptInvitation(
      memberPage,
      inviteToken,
      uniqueEmail,
      "ElNew",
      "ElUser",
      testPassword,
      {
        agencyName: "AgencyName",
      }
    );

    const {contextPage: newPage, context: newContext} = await createContext(browser);
    await signInAndNavigate(newPage, uniqueEmail, testPassword);

    await ownerContext.close();
    await memberContext.close();
    await newContext.close();
  });

  test("Owner(Agency) invites a member(non-existing Brand), member accepts via DB token @agency", async ({
    browser,
  }) => {
    const {contextPage: ownerPage, context: ownerContext} = await createContext(browser);
    const { testPassword, uniqueEmail } = setupCredentials();
    const brandName = `autoBrand-${Date.now()}`;

    await sendInviteFromBrandCreation(ownerPage, brandName, uniqueEmail);

    const inviteToken = await waitForInviteToken(uniqueEmail);

    const {contextPage: memberPage, context: memberContext} = await createContext(browser);

    await acceptInvitation(
      memberPage,
      inviteToken,
      uniqueEmail,
      "ElNew",
      "ElUser",
      testPassword
    );

    const {contextPage: newPage, context: newContext} = await createContext(browser);

    await signInAndNavigate(newPage, uniqueEmail, testPassword, true);

    await ownerContext.close();
    await memberContext.close();
    await newContext.close();
  });

  // test("Owner(Agency) invites a member(existing Brand) @agency", async ({
  //   browser
  // }, testInfo) => {
  //   const {memberPage} = await createMemberContext(browser);
  //   const {email} = await brandAuthFlow(memberPage, testInfo)

  //   const brandName = `autoBrand-${Date.now()}`;

  //   const {ownerPage} = await createOwnerContext(browser)
  //   await sendInviteFromBrandCreation(ownerPage, brandName, email);

  // });
});
