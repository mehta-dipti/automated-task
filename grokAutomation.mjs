import { chromium } from "playwright";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const delay = ms => new Promise(res => setTimeout(res, ms));

async function runAutomation() {

    // ✅ Connect to Chrome (make sure Chrome started with debugging port)
    const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");

    console.log("Contexts:", browser.contexts().length);
    const context = browser.contexts()[0];

    // ✅ Get existing Grok page OR open new one
    let page = context.pages().find(p =>
        p.url().includes("grok")
    );

    if (!page) {
        page = await context.newPage();
        await page.goto("https://grok.com/imagine");
    }

    console.log("Connected to:", await page.url());

    // ✅ Load prompts
    const promptFile = await fs.readFile("./prompts.json", "utf-8");
    const prompts = JSON.parse(promptFile);
    console.log(prompts)

    const promptKeys = Object.keys(prompts); // ["motion prompt 1", "motion prompt 2", ...]
    for (let i = 49; i < promptKeys.length; i++) {

        try {

            const imagePath = path.join(__dirname, "downloads", `scene_${i + 1}.jpg`);

            console.log(`\n🚀 Processing image ${i + 1}`);
            console.log("Using image:", imagePath);

            // ensure page ready
            await page.waitForLoadState("networkidle");

            // activate UI
            const promptBox = page.locator('textarea, [contenteditable="true"]').first();
            await promptBox.click();

            // =========================
            // 1️⃣ Click the + button
            // =========================
            const uploadButton = page.locator('button:has(svg > path[d="M6 6L18 18M18 6L6 18"])');
            await uploadButton.click();

            await page.waitForTimeout(500);

            // =========================
            // 2️⃣ Wait for menu
            // =========================
            // await page.waitForSelector('button:has-text("Upload or drop images")', { timeout: 15000 });

            // =========================
            // 3️⃣ Click upload option
            // =========================
            // await page.locator('button:has-text("Upload or drop images")').click();

            // =========================
            // 4️⃣ Upload image (ONLY ONCE)
            // =========================
            await page.locator('input[type="file"]').setInputFiles(imagePath);

            console.log("✅ Image uploaded");

            // small wait for preview/render
            await page.waitForTimeout(3000);

            // =========================
            // 5️⃣ Enter prompt
            // =========================

            const promptText = prompts[`motion prompt ${i + 1}`]; // directly get the prompt from JSON

            await promptBox.fill(promptText+'(only add sound effects & dont add bg music)');

            await page.waitForTimeout(7000);
            // =========================
            // 6️⃣ Submit
            // =========================
            await page.keyboard.press("Enter");

            console.log("✅ Prompt submitted");

            // Click Back button
            // const backButton = page.locator('[aria-label="Back"]');
            const backButton = page.locator('div[aria-label="Back"]').first();
            await backButton.waitFor({ state: "visible", timeout: 10000 });
            await backButton.click();
            console.log('back clicked')

            // // =========================
            // // 7️⃣ Wait for generation
            // // =========================
            // await page.locator('text=Download').waitFor({ timeout: 120000 });

            // // =========================
            // // 8️⃣ Open menu (...)
            // // =========================
            // await page.locator('button:has-text("...")').first().click();

            // // =========================
            // // 9️⃣ Upscale Video
            // // =========================
            // await page.locator('text=Upscale Video').click();

            // console.log("⚡ Upscaling...");

            // await page.waitForTimeout(40000);

            // // =========================
            // // 🔟 Download video
            // // =========================
            // const [download] = await Promise.all([
            //     page.waitForEvent("download"),
            //     page.locator('text=Download').click()
            // ]);

            // const savePath = path.join(__dirname, "videos", `video_${i + 1}.mp4`);
            // await download.saveAs(savePath);

            // console.log(`💾 Saved: video_${i + 1}.mp4`);

        } catch (err) {
            console.error(`❌ Error on image ${i + 1}:`, err);
            break
        }
    }

    console.log("\n🎉 All videos completed");
}

runAutomation();