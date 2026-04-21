import { chromium } from "playwright";

async function startAutomation() {
  console.log("Connecting to Chrome...");

  const browser = await chromium.connectOverCDP("http://localhost:9222");
  const context = browser.contexts()[0];
  const pages = context.pages();

  let chatgptPage;
  let flowPage;

  // Detect tabs
  for (const page of pages) {
    const url = page.url();

    if (url.includes("chatgpt.com") || url.includes("chat.openai.com")) {
      chatgptPage = page;
    }

    if (url.includes("labs.google") || url.includes("flow")) {
      flowPage = page;
    }
  }

  if (!chatgptPage || !flowPage) {
    console.log("Required tabs not found");
    return;
  }

  console.log("Tabs detected");

  // Get full ChatGPT response text
  const messages = chatgptPage.locator(".markdown");
  const lastMessage = messages.last();

  await lastMessage.waitFor({ timeout: 60000 });

  let fullText = await lastMessage.innerText();


  // 👉 LOOP THROUGH SCENES (USER CONTROLLED RANGE)
  const start = 1;
  const end =20;

  for (let i = start; i <= end; i++) {
    console.log(`Extracting Scene ${i}`);

    // ✅ Extract Scene Block
    const sceneRegex = new RegExp(
      `Scene\\s*${i}[\\s\\S]*?(?=Scene\\s*${i + 1}|$)`,
      "i"
    );

    

    await flowPage.waitForTimeout(5000);
    const sceneMatch = fullText.match(sceneRegex);


    if (!sceneMatch) {
      console.log(`Scene ${i} not found`);
      continue;
    }

     // Small delay to avoid overload
    await flowPage.waitForTimeout(1000);

    const sceneText = sceneMatch[0];

    // ✅ Extract ONLY Image Prompt
    const imageMatch = sceneText.match(
      /Image Prompt[:\s]*([\s\S]*?)(Motion Prompt|$)/i
    );

    if (!imageMatch) {
      console.log(`Image prompt not found for Scene ${i}`);
      continue;
    }

    const imagePrompt = imageMatch[1].trim();
    const addon='Bunty: 2d line art cartoon character with minimal lining , high quality but not in detail illustration which is a lady with mustard yellow top, blue jeans , open brown hair , big eyes, and specs, Babli: 2d line art cartoon character with minimal lining , high quality but not in detail illustration which is a simple lady with dark skin tone, dark pink western, saree, curly hair high bun , big eyes, and mole on face'

    // ✅ Send to Flow
    await flowPage.bringToFront();

    const flowInput = flowPage.locator('div[contenteditable="true"]').first();

    await flowInput.click();
    await flowInput.fill(`Scene ${i}\n${imagePrompt+addon}`);
    await flowPage.keyboard.press("Enter");

    console.log(`✅ Sent Scene ${i} to Flow`);

    // Small delay to avoid overload
    await flowPage.waitForTimeout(4000);
  }

  console.log("✅ Done");
}

startAutomation();