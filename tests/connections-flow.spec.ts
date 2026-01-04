import { test, expect } from "@playwright/test"

test("User Connect a Platform", async ({page}) => {
  await page.goto('/settings/connections')

  await expect(page.locator('div[data-slot="card-header"]')).toBeVisible()
})