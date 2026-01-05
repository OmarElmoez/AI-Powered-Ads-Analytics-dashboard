import { test, expect } from "@playwright/test"

test('User Sign Up With Google', async ({ page }) => {
  await page.goto('/auth/sign-in')

  const googleDiv = page.getByRole('heading', {name: /Sign (in|up) with Google/i})
  await expect(googleDiv).toBeVisible()
  await googleDiv.click()

  await page.waitForURL(/.*accounts.google.com.*/);

  await page.getByRole('textbox', { name: 'Email or phone' }).fill('omar@otomatika.tech');
  await page.getByRole('button', { name: 'Next' }).click();

  await page.getByRole('textbox', { name: 'Enter your password' }).fill('omar@2000');
  await page.getByRole('button', { name: 'Next' }).click();
})