import { test } from "./lib/fixtures";
import { agencyAuthFlow, brandAuthFlow } from "./lib/utils";

test("Brand Sign Up @brand", async ({page}, testInfo) => {
  await brandAuthFlow(page, testInfo)
})

test("Agency Sign Up @agency", async ({page}, testInfo) => {
  await agencyAuthFlow(page, testInfo)
})