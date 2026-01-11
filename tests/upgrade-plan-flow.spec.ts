import { test, expect } from "@playwright/test";

test("User upgrade his subscription plan", async ({ page }) => {
  await page.goto("/settings/billing");

  const planCard = page.locator('[data-slot="card"]', {
    has: page.locator('[data-slot="card-title"]', {
      hasText: "Pro"
    }),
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
