import { chromium } from "playwright";

(async () => {

  const browser = await chromium.launch({
    headless: false
  });

  const context = await browser.newContext();

  const page = await context.newPage();

  await page.goto("https://chat.openai.com");

  console.log("Please login manually...");

  // wait 60 seconds for login
  await page.waitForTimeout(60000);

  // save session
  await context.storageState({ path: "auth.json" });

  console.log("Auth saved!");

  await browser.close();

})();