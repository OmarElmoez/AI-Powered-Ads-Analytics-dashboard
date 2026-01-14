import { test as base } from "@playwright/test";

type MyFixtures = {
  optimizeAssets: void;
};

// Extend the base test with an automatic fixture
export const test = base.extend<MyFixtures>({
  // We name this fixture "optimizeAssets" (or whatever you like)
  optimizeAssets: [
    async ({ page }, use) => {
      // OPTIONAL: Only block assets on CI (so you still see images locally)
      // if (process.env.CI) {
        // Abort requests for images, fonts, and media using regex pattern
        await page.route(
          /\.(png|jpg|jpeg|svg|webp|gif|woff|woff2|mp4)$/i,
          (route) => route.abort()
        );
      // }

      // Pass control back to the actual test
      await use();
    },
    { auto: true },
  ], // <--- { auto: true } makes it run strictly before every test
});

// Re-export expect so you can use it directly from here
export { expect } from "@playwright/test";
