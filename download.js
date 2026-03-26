import { chromium } from "playwright";
import fs from "fs";

const TOTAL_SCENES = 6; // change as needed

async function downloadImages() {
  const browser = await chromium.connectOverCDP("http://localhost:9222");
  const context = browser.contexts()[0];
  const pages = context.pages();

  let flowPage;

  for (const page of pages) {
    if (page.url().includes("labs.google")) {
      flowPage = page;
    }
  }

  if (!flowPage) {
    console.log("Flow tab not found");
    return;
  }

  if (!fs.existsSync("downloads")) {
    fs.mkdirSync("downloads");
  }

  await flowPage.bringToFront();

  console.log("Waiting for all images to load...");

  const images = flowPage.locator("img[src]");

  // wait until enough images exist
  await images.nth(TOTAL_SCENES * 2).waitFor({ timeout: 120000 });

  console.log("All images detected");

  let currentIndex = 1; // skip logo

  for (let i = 0; i < TOTAL_SCENES; i++) {
    console.log(`\n--- Scene ${i + 1} ---`);

    // ------------------ STEP 1: WAIT IMAGE STABLE ------------------
    const secondImage = images.nth(currentIndex + 1);

    await secondImage.waitFor({ timeout: 60000 });

    // ensure image fully loaded
    await flowPage.waitForFunction(
      (img) => img.complete && img.naturalWidth > 0,
      await secondImage.elementHandle(),
    );

    console.log("Image ready");

    // ------------------ STEP 2: CLICK IMAGE ------------------
    await secondImage.click();

    console.log("Opened preview");

    // ------------------ STEP 3: WAIT PREVIEW ------------------
    const previewImage = flowPage.locator("img").last();

    await previewImage.waitFor({ timeout: 60000 });

    await flowPage.waitForFunction(
      (img) => img.complete && img.naturalWidth > 0,
      await previewImage.elementHandle(),
    );

    console.log("Preview loaded");

    // ------------------ STEP 4: EXTRACT IMAGE ------------------
    const base64 = await flowPage.evaluate(
      (img) => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        return canvas.toDataURL("image/jpeg", 0.95);
      },
      await previewImage.elementHandle(),
    );

    const base64Data = base64.replace(/^data:image\/jpeg;base64,/, "");

    const filePath = `downloads/scene_${i + 1}.jpg`;

    fs.writeFileSync(filePath, base64Data, "base64");

    console.log("Saved:", filePath);

    // ------------------ STEP 5: CLOSE PREVIEW ------------------
    await flowPage.keyboard.press("Escape");

    console.log("Closed preview");

    // ------------------ STEP 6: WAIT BEFORE NEXT ------------------
    await flowPage.waitForTimeout(3000); // slow down intentionally

    // move to next pair
    currentIndex += 2;
  }

  console.log("\nAll downloads completed successfully");
}

downloadImages();
