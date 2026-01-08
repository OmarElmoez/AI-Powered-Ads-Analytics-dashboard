import { test, expect } from "@playwright/test";

test("User Sign Up - Log Out - Sign In Flow E2E", async ({ page }, testInfo) => {
  // 1. Setup Data
  const uniqueId = Date.now();
  const email = `testuser+${uniqueId}@gmail.com`;
  const brandName = `AutoBrand-${uniqueId}`;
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

  await page.getByRole('radio', { name: 'I manage my brand' }).click();

  await page.getByRole("button", { name: "Next" }).click();

  // 6. Setup Brand Step
  // We don't write it like "/auth/setup-workspace" since there will be /brand or /agency after it.
  await page.waitForURL(/.*\/auth\/setup-workspace.*/);
  await page.getByRole("textbox", { name: "Workspace Name" }).fill(brandName);
  await page.getByRole("button", { name: "Next" }).click();

  // 7. Plan Selection
  await page.waitForURL("/plans");
  
  // It matches any card that contains the word "Advanced" anywhere inside it, not just the card titled "Advanced".

  // const planCard = page.locator('[data-slot="card"]', {
  //   hasText: "Advanced",
  // });

  const planCard = page.locator('[data-slot="card"]', {
    has: page.locator('[data-slot="card-title"]', {
      hasText: "Advanced"
    }),
  });
  const trialButton = planCard.getByRole("button", {
    name: "Start Free Trail",
  });
  await trialButton.click();

  // 8. Stripe Interaction
  await page.waitForURL(/.*stripe.com.*/);

  // Fill Stripe Form (Standard Test Card)
  await page
    .getByRole("textbox", { name: "Card number" })
    .fill("4242 4242 4242 4242");
  await page.getByRole("textbox", { name: "Expiration" }).fill("01/26");
  await page.getByRole("textbox", { name: "CVC" }).fill("123");
  await page
    .getByRole("textbox", { name: "Cardholder name" })
    .fill("Omar Test");
  await page.getByLabel("Country or region").selectOption("Egypt");

  // Submit Payment
  // Stripe buttons often don't have standard roles, check the specific selector
  await page.getByTestId("hosted-payment-submit-button").click();
  await expect(page.getByTestId("loading-spinner")).toBeHidden();

  // 9. Success & Dashboard
  await page.waitForURL("/success-payment");

  await page.getByRole("button", { name: "Go To Dashboard" }).click();

  await page.waitForURL("/");

  await expect(page.locator('textarea[name="message"]')).toBeVisible();
  await expect(
    page.locator('button[data-slot="dropdown-menu-trigger"]')
  ).toBeVisible();

  // --- PART 2: LOG OUT ---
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

  // --- PART 4: FINAL ASSERTION ---
  await page.waitForURL("/");
  await expect(page.locator('textarea[name="message"]')).toBeVisible();

  // Save the cookies/storage to a file to be used by other tests
  // await page.context().storageState({ path: authFile });

  // Determine filename based on the running project name
  const storageMap: Record<string, string> = {
        'setup-chromium': 'tests/user-chromium.json',
        'setup-firefox':  'tests/user-firefox.json',
        'setup-webkit':   'tests/user-webkit.json',
    };

    const currentProjectName = testInfo.project.name;
    const storageFile = storageMap[currentProjectName];

    // Safety check: If we run a project setup we didn't plan for, fail loudly!
    if (!storageFile) {
        throw new Error(
            `Project "${currentProjectName}" does not have a defined storage file mapping.`
        );
    }

  await page.context().storageState({ path: storageFile });
});
