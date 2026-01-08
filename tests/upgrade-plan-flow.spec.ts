import { test, expect } from "@playwright/test";

// test.use({ storageState: { cookies: [], origins: [] } });

// test.beforeEach(async ({ page, request }) => {
//   // 2. Create a brand new user via API for this specific worker
//   const uniqueEmail = `test_${Date.now()}_${Math.random()}@example.com`;
//   const uniquePassword = "Password123!"

//   // API call to register new user
//   await request.post("/auth/signup", {
//     data: {
//       email: uniqueEmail,
//       password: uniquePassword,
//       firstName: "Omar",
//       lastName: "Elmoez",
//     },
//   });

//   // 3. Login manually (or via API) to establish a fresh session
//   await page.goto("/auth/sign-in");
//   await page.getByRole("textbox", { name: "Email" }).fill(uniqueEmail);
//   await page.getByRole("textbox", { name: "Password" }).fill(uniquePassword);
//   await page.getByRole("button", { name: "Sign in" }).click();
//   await expect(page).toHaveURL("/");
// });

test("User upgrade his subscription plan", async ({ page }) => {
  await page.goto("/settings/billing");

  const planCard = page.locator('[data-slot="card"]', {
    hasText: "Pro",
  });

  await planCard.getByRole("button", { name: /Upgrade/i }).click();

  await page.waitForURL(/.*billing.stripe.com.*/);
  await expect(page.getByText("Confirm your updates")).toBeVisible();

  await page.getByTestId("confirm").click();
  await expect(page.getByTestId("loading-spinner")).toBeHidden();
  await expect(page.getByText(/^Subscription updated$/)).toBeVisible({
    timeout: 20000,
  });
  await expect(page.getByText("Pro")).toBeVisible();

  await page.getByTestId("go-to-account-button").click();

  await expect(page.getByText("Current subscription")).toBeVisible();
  await expect(page.locator('[data-test="update-subscription"]')).toBeVisible();
  await expect(page.locator('[data-test="cancel-subscription"]')).toBeVisible();

  await page.getByTestId("return-to-business-link").click();
  await page.waitForURL("/settings/billing");
  await expect(planCard.getByRole("button", { name: /Cancel/i })).toBeVisible();
});
