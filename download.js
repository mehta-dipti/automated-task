import { chromium } from "playwright";
import fs from "fs";

async function downloadImages() {
    console.log("Connecting to Chrome...");

    const browser = await chromium.connectOverCDP("http://localhost:9222");
    const context = browser.contexts()[0];
    const pages = context.pages();

    let flowPage;

    // find Flow tab
    for (const page of pages) {
        if (page.url().includes("labs.google")) {
            flowPage = page;
        }
    }

    if (!flowPage) {
        console.log("❌ Flow tab not found");
        return;
    }

    // create downloads folder
    if (!fs.existsSync("downloads")) {
        fs.mkdirSync("downloads");
    }

    await flowPage.bringToFront();

    console.log("⏳ Waiting for images...");

    const images = flowPage.locator("img[src]");

    // wait until images appear (adjust number if needed)
    await images.nth(5).waitFor({ timeout: 120000 });

    const totalImages = await images.count();

    console.log("Total images found:", totalImages);

    // skip first UI image
    let imageIndex = 0;

    const totalScenes = Math.floor((totalImages));

    console.log("Total scenes:", totalScenes);

    for (let i = 0; i < totalScenes; i++) {
        console.log(`\n🎬 Processing Scene ${i + 1}`);

        // ------------------ PICK 2nd IMAGE ------------------
        // const secondImage = images.nth(imageIndex + 1);               // download every 2nd image
        const secondImage = images.nth(imageIndex);

        await secondImage.waitFor({ timeout: 60000 });

        await flowPage.waitForFunction(
            (img) => img.complete && img.naturalWidth > 0,
            await secondImage.elementHandle(),
        );

        console.log("🖼️ Image ready");

        // ------------------ OPEN PREVIEW ------------------
        await secondImage.click();

        console.log("🔍 Preview opened");

        // ------------------ WAIT FOR SCENE TEXT ------------------
        let sceneText = "";

        for (let retry = 0; retry < 5; retry++) {
            try {
                const el = flowPage.locator('div[class*="hxRvgy"]').first();

                await el.waitFor({ timeout: 5000 });

                sceneText = await el.innerText();

                if (sceneText && sceneText.includes("Scene")) break;
            } catch {
                console.log("Retrying scene detection...");
                await flowPage.waitForTimeout(2000);
            }
        }

        console.log("Scene text:", sceneText.slice(0, 50));

        // ------------------ EXTRACT SCENE NUMBER ------------------
        const match = sceneText.match(/Scene\D*(\d+)/i);

        let finalSceneNumber;

        if (match) {
            finalSceneNumber = match[1];
        } else {
            finalSceneNumber = i + 1;
            console.log("⚠️ Scene not found, fallback:", finalSceneNumber);
        }

        console.log("Scene number:", finalSceneNumber);

        // ------------------ GET PREVIEW IMAGE ------------------
        const previewImage = flowPage.locator("img").last();

        await previewImage.waitFor({ timeout: 60000 });

        await flowPage.waitForFunction(
            (img) => img.complete && img.naturalWidth > 0,
            await previewImage.elementHandle(),
        );

        console.log("📸 Extracting image...");

        // ------------------ EXTRACT IMAGE (NO BLOB) ------------------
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

        // ------------------ SAVE FILE ------------------
        const filePath = `downloads/scene_${finalSceneNumber}.jpg`;

        fs.writeFileSync(filePath, base64Data, "base64");

        console.log(`✅ Saved: ${filePath}`);

        // ------------------ CLOSE PREVIEW ------------------
        await flowPage.keyboard.press("Escape");

        console.log("❌ Closed preview");

        // ------------------ WAIT BEFORE NEXT ------------------
        await flowPage.waitForTimeout(3000);

        // move to next pair
        // imageIndex += 2;                    //download every 2nd image
        imageIndex += 1;
    }

    console.log("\n🎉 All downloads completed successfully!");
}

downloadImages();


