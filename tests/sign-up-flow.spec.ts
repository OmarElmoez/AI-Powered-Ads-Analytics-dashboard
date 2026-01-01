import { test, expect } from "@playwright/test";

test('User Sign Up Flow E2E', async ({ page }) => {
  // 1. Setup Data
  const uniqueId = Date.now(); 
  const email = `testuser+${uniqueId}@gmail.com`;
  const brandName = `AutoBrand-${uniqueId}`;
  const password = "Password123!@";

  // 2. Initial Navigation
  await page.goto("/auth/sign-in");

  // 3. Navigate to Sign Up
  await page.getByRole("link", { name: "Sign up" }).click();
  await expect(page).toHaveURL(/.*\/auth/);

  // 4. Fill Sign Up Form
  await page.getByRole("textbox", { name: "First Name" }).fill("Omar");
  await page.getByRole("textbox", { name: "Last Name" }).fill("Elmoez");
  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  
  await page.getByRole("button", { name: "Sign up" }).click();

  // 5. Organization Type Step
  // Assertion: Ensure redirection happened
  await expect(page).toHaveURL(/.*\/auth\/organization-type/); 
  
  await page.locator('div').filter({ hasText: "manage my brand" }).first().click();
  await page.getByRole("button", { name: "Next" }).click();

  // 6. Setup Brand Step
  await expect(page).toHaveURL(/.*\/auth\/setup-brand/);
  await page.getByRole("textbox", { name: "Workspace Name" }).fill(brandName);
  await page.getByRole("button", { name: "Next" }).click();

  // 7. Plan Selection
  await expect(page).toHaveURL(/.*\/plans/);
  
  const trialButton = page.getByRole("button", { name: "Start Free Trail" }).nth(2);
  await expect(trialButton).toBeVisible();
  await trialButton.click();

  // 8. Stripe Interaction
  await page.waitForURL(/.*stripe.com.*/); 

  // Fill Stripe Form (Standard Test Card)
  await page.getByRole("textbox", { name: "Card number" }).fill("4242 4242 4242 4242");
  await page.getByRole("textbox", { name: "Expiration" }).fill("01/26"); 
  await page.getByRole("textbox", { name: "CVC" }).fill("123");
  await page.getByRole("textbox", { name: "Cardholder name" }).fill("Omar Test");
  
  // Submit Payment
  // Stripe buttons often don't have standard roles, check the specific selector
  await page.getByTestId("hosted-payment-submit-button").click();

  // 9. Success & Dashboard
  await page.waitForURL(/.*\/success-payment/); 
  
  await page.getByRole("button", { name: "Go To Dashboard" }).click();
  
  await expect(page).toHaveURL("/");
  
  await expect(page.getByRole('combobox')).toBeVisible();
  await expect(page.locator('textarea[name="message"]')).toBeVisible();

  // --- PART 2: LOG OUT ---
  
  // ⚠️ ACTION REQUIRED: Update selectors for your specific app header
  // Example: If logout is inside a user menu:
  await page.getByTestId('user-menu-avatar').click();
  
  // Clicking the Logout button
  await page.getByText("Log out", { exact: false }).click();
  
  // Verify we are back at Sign In
  await expect(page).toHaveURL(/.*\/auth\/sign-in/);

  // --- PART 3: SIGN IN (Re-using credentials) ---
  console.log("Starting Re-Login Flow...");

  await page.getByRole("textbox", { name: "Email" }).fill(email);
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();

  // --- PART 4: FINAL ASSERTION ---
  // Verify we are back on the dashboard
  await expect(page).toHaveURL("https://dev.app.tryautomatik.com/");
  await expect(page.locator('textarea[name="message"]')).toBeVisible();
});
