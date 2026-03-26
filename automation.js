import { chromium } from "playwright";
import fs from "fs";

const scenes = [
  "scene53: Close-up of युवक हाथों से सिर के पास पत्ते लगाता और आराम करता, camera focuses on हाथ और पत्ते, sound: बारिश और आग की हल्की आवाज़, movement: धीरे-धीरे adjustment करता, mood: आराम और संतोष, environment: नर्म पत्ते, बरसाती झोपड़ी",
  "scene54: Wide shot of बाहर जंगल में बारिश की टप-टप और धुंध का slow pan, camera shows trees, river, mist, shadow play, sound: बारिश और नदी का हल्का बहाव, movement: natural slow motion feel, mood: magical-realism और cozy forest, light: धुंध में सूरज की हल्की रौशनी",
  "scene55: Medium shot of युवक पूरी तरह सो चुका, आग धीरे-धीरे जलती रहती, camera shows झोपड़ी और बाहर का संयोजन, sound: बारिश की टप-टप और जंगल की हल्की आवाज़, movement: stillness, mood: ultimate peace, safe, connected with nature, light: आग की हल्की चमक, शांत magical forest feel",
];

const character =
  "A calm, young Indian man , short black hair slightly damp from rain, wearing simple brown-colored clothes (loose shirt and trousers), barefoot on wet forest floor,  painterly Ghibli-inspired hand-painted illustration, clean gentle linework";

async function startAutomation() {
  console.log("Connecting to Chrome...");

  const browser = await chromium.connectOverCDP("http://localhost:9222");

  const context = browser.contexts()[0];

  const pages = context.pages();

  let chatgptPage;
  let flowPage;

  // detect tabs
  for (const page of pages) {
    const url = page.url();

    if (url.includes("chatgpt.com") || url.includes("chat.openai.com")) {
      chatgptPage = page;
    }

    if (url.includes("labs.google") || url.includes("flow")) {
      flowPage = page;
    }
  }

  if (!chatgptPage) {
    console.log("ChatGPT tab not found");
    return;
  }

  if (!flowPage) {
    console.log("Flow tab not found");
    return;
  }

  console.log("Tabs detected");

  // ChatGPT editor
  const editor = chatgptPage.locator('div[contenteditable="true"]').first();

  await editor.waitFor({ timeout: 60000 });

  for (let i = 0; i < scenes.length; i++) {
    const scene = scenes[i];

    console.log("Processing:", scene);

    // STEP 1 → ChatGPT
    await chatgptPage.bringToFront();
    await editor.click();
    await editor.fill(`
${scene}

Generate:
Image Prompt:  
`);
    await chatgptPage.keyboard.press("Enter");

    await chatgptPage.waitForTimeout(25000);

    // STEP 2 → Extract Prompt
    const messages = chatgptPage.locator(".markdown");
    const lastMessage = messages.last();
    const responseText = await lastMessage.innerText();

    const match = responseText.match(
      /Image Prompt[:\s]*([\s\S]*?)(Video Prompt|$)/,
    );

    if (!match) continue;

    const imagePrompt = match[1].trim();

    // STEP 3 → Send to Flow
    await flowPage.bringToFront();
    const flowInput = flowPage.locator('div[contenteditable="true"]').first();
    await flowInput.fill(imagePrompt + "Character reference:" + character);
    await flowPage.keyboard.press("Enter");

    console.log("Prompt sent to Flow");

    //   // STEP 4 → Wait for image
    //   const images = flowPage.locator("img[src]");

    //   await images.nth(2).waitFor({ timeout: 180000 });

    //   // ✅ THIS IS THE MAIN CHANGE (2nd generated image)
    //   const secondImage = images.nth(2);

    //   await secondImage.click();

    //   console.log("Opened 2nd image");

    //   // STEP 5 → Extract image
    //   const previewImage = flowPage.locator("img").last();
    //   await previewImage.waitFor({ timeout: 60000 });

    //   const base64 = await flowPage.evaluate(
    //     (img) => {
    //       const canvas = document.createElement("canvas");
    //       canvas.width = img.naturalWidth;
    //       canvas.height = img.naturalHeight;

    //       const ctx = canvas.getContext("2d");
    //       ctx.drawImage(img, 0, 0);

    //       return canvas.toDataURL("image/jpeg", 0.95);
    //     },
    //     await previewImage.elementHandle(),
    //   );

    //   const base64Data = base64.replace(/^data:image\/jpeg;base64,/, "");

    //   // STEP 6 → Save image (INSIDE LOOP ✅)
    //   if (!fs.existsSync("downloads")) {
    //     fs.mkdirSync("downloads");
    //   }

    //   const filePath = `downloads/scene_${i + 1}.jpg`;

    //   fs.writeFileSync(filePath, base64Data, "base64");

    //   console.log("Saved:", filePath);

    //   // STEP 7 → Close preview
    //   await flowPage.keyboard.press("Escape");

    //   await flowPage.waitForTimeout(2000);
  }
}

startAutomation();

// & "C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="C:\chrome-debug"
