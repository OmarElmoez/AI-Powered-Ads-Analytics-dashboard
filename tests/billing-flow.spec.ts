import { test, expect } from "./lib/fixtures";

test.describe.configure({ mode: 'serial' });
test.describe("Billing Flow", async () => {
  // test("User upgrade his subscription plan @brand", async ({ page }) => {
  //   await page.goto("/settings/billing");

  //   const planCard = page.locator('[data-slot="card"]', {
  //     has: page.locator('[data-slot="card-title"]', {
  //       hasText: "Pro"
  //     }),
  //   });

  //   await planCard.getByRole("button", { name: /Upgrade/i }).click();

  //   await page.waitForURL(/.*billing.stripe.com.*/);
  //   await expect(page.getByText("Confirm your updates")).toBeVisible();

  //   await page.getByTestId("confirm").click();
  //   await expect(page.getByTestId("loading-spinner")).toBeHidden();
  //   await expect(page.getByText(/^Subscription updated$/)).toBeVisible({
  //     timeout: 20000,
  //   });
  //   await expect(page.getByText("Pro")).toBeVisible();

  //   await page.getByTestId("go-to-account-button").click();

  //   await expect(page.getByText("Current subscription")).toBeVisible();
  //   await expect(page.locator('[data-test="update-subscription"]')).toBeVisible();

  //   await page.getByTestId("return-to-business-link").click();
  //   await expect(page).toHaveURL("/settings/billing");
  // });

  // test("User cancel his subscription plan @brand", async ({ page }) => {
  //   await page.goto("/settings/billing");

  //   const planCard = page.locator('[data-slot="card"]', {
  //     has: page.locator('[data-slot="card-title"]', {
  //       hasText: "Essentials"
  //     }),
  //   });

  //   await planCard.getByRole("button", { name: /Cancel Subscription/i }).click();

  //   await page.waitForURL(/.*billing.stripe.com.*/);
  //   await expect(page.locator('[data-test="cancel-subscription"]')).toBeVisible();

  //   await page.locator('[data-test="cancel-subscription"]').click();
  //   await expect(page.getByTestId("loading-spinner")).toBeHidden();
  //   await expect(page.getByText('Confirm cancellation')).toBeVisible({
  //     timeout: 20000,
  //   });
  //   await expect(page.getByText("Essential")).toBeVisible();

  //   await page.getByTestId('confirm').click();
  //   await page.getByTestId('cancellation_reason_cancel').click();

  //   await page.getByTestId("return-to-business-link").click();
  //   await page.waitForURL("/settings/billing");

  //   await expect(page.getByText('Your subscription is')).toBeVisible({
  //     timeout: 15000, 
  //   });
  // });
})

