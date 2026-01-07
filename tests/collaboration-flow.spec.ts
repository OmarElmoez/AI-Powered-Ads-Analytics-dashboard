// tests/collaboration.spec.ts
import { test, expect } from "@playwright/test";
import { getInviteTokenByEmail } from "./lib/db";

test.describe("Collaboration Flow", () => {
  test("Owner invites a member, member accepts via DB token", async ({
    browser,
  }) => {
    // --- SETUP ---
    const ownerContext = await browser.newContext();
    const ownerPage = await ownerContext.newPage();
    const uniqueEmail = `test.user.${Date.now()}@example.com`;
    const testPassword = "TestPass123!";

    // --- PART 1: OWNER SENDS INVITE ---
    await ownerPage.goto("/settings/collaborations");
    await ownerPage.getByRole("button", { name: "Invite" }).click();
    await ownerPage.getByRole("textbox", { name: /Email/i }).fill(uniqueEmail);
    await ownerPage.getByRole('combobox').filter({ hasText: /Select role/i }).click();
    await ownerPage.getByRole("option", { name: "Brand Staff" }).click();
    await ownerPage.getByRole("combobox").filter({ hasText: /Select organization type/i }).click();
    await ownerPage.getByRole("option", { name: "Brand" }).click();
    await ownerPage.getByRole("button", { name: "Send invite" }).click();

    // Verify UI shows pending state (Crucial UI Check)
    await expect(ownerPage.getByText(uniqueEmail)).toBeVisible();
    await expect(ownerPage.getByText("pending")).toBeVisible();

    // --- PART 2: FETCH TOKEN FROM POSTGRES ---
    let inviteToken: string | null = null;

    // This will keep running 'getInviteTokenByEmail' every few ms until it returns a value
    await expect
      .poll(
        async () => {
          inviteToken = await getInviteTokenByEmail(uniqueEmail);
          return inviteToken;
        },
        {
          message: "Waiting for invite token to appear in Postgres",
          timeout: 10000, // Wait up to 10 seconds
        }
      )
      .toBeTruthy();

    // --- PART 3: MEMBER ACCEPTS ---
    const memberContext = await browser.newContext();
    const memberPage = await memberContext.newPage();

    // Construct the URL using the token from DB
    await memberPage.goto(`/invitations/accept/${inviteToken}`);

    // Verify Member sees the correct page (Image 3)
    await expect(memberPage.getByText("invited you to join")).toBeVisible();

    // Fill out the acceptance form
    await memberPage.getByRole("textbox", { name: /First Name/i }).fill("New");
    await memberPage.getByRole("textbox", { name: /Last Name/i }).fill("User");
    await memberPage
      .getByRole("textbox", { name: /Password/i })
      .fill(testPassword);
    await memberPage.getByRole("button", { name: "Accept Invitation" }).click();

    // Final Assertion
    await expect(memberPage).toHaveURL("/auth/sign-in");

    await memberPage.getByRole("textbox", { name: "Email" }).fill(uniqueEmail);
    await memberPage
      .getByRole("textbox", { name: "Password" })
      .fill(testPassword);
    await memberPage.getByRole("button", { name: "Sign in" }).click();

    await expect(memberPage).toHaveURL("/");
    await expect(memberPage.locator('textarea[name="message"]')).toBeVisible();
  });
});
