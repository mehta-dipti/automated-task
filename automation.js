import { chromium } from "playwright";
import fs from "fs";

const scenes = [
  "Scene 1: वाइड शॉट — घने जंगल में सर्वाइवर धीरे से कदम रख रहा है, हल्की बारिश, पत्तों पर पानी के मोती, moss-covered रास्ता, पैर puddle में पड़ते ही पानी के ripples बनते हैं, हवा में गीली मिट्टी की खुशबू और drip drip की आवाज",

  "Scene 2: क्लोज़-अप — सर्वाइवर के हाथ sticks और पत्ते जांचते हुए, मिट्टी हाथों में चिपकी है, पत्तों पर चमकते droplets, background में नदी की हल्की आवाज और दूर पक्षियों की पुकार, expression focused",

  "Scene 3: वाइड शॉट — जंगल की नदी बह रही है, बारिश के ripples पानी को छू रहे हैं, ऊपर mist धीरे उठ रही है, सर्वाइवर किनारे खड़ा bamboo container पकड़े हुए, soft diffused light, शांत माहौल",

  "Scene 4: मिड शॉट — सर्वाइवर shelter के लिए छोटा clearing ढूंढता है, आसपास fallen logs, ferns और moss stones, वह झुककर मिट्टी और पत्तों को छूकर जगह evaluate करता है, चेहरे पर हल्का सुकून",

  "Scene 5: क्लोज़-अप — पैर puddle में चलते हुए, हल्का mud splash, camera low angle से footsteps track करता है, leaves और twigs softly crunch करते हैं, बारिश की steady sound",

  "Scene 6: ग्राउंड शॉट — सर्वाइवर sticks और branches arrange कर रहा है, आसपास mossy stones, wet leaves और छोटे insects, पत्तों पर जमा पानी टपक रहा है, हाथ carefully base बनाते हैं",

  "Scene 7: वाइड शॉट — झोपड़ी का पहला triangular frame तैयार, बारिश हल्की जारी, सर्वाइवर leaves adjust करता है, canopy से छनती रोशनी, background में river और birds की आवाज",

  "Scene 8: मिड शॉट — सर्वाइवर नदी से पानी इकट्ठा करता है, पत्तों में पानी भरकर bamboo jug में डालता है, हाथ पानी में डूबे, droplets गिरते हैं, ठंडी humid हवा",

  "Scene 9: क्लोज़-अप — collected पानी को leaves और bamboo containers में सजाकर रखता है, बारिश की बूंदें उन पर गिरती हैं, soft rhythmic sound, हाथ संतोष से हल्के से पानी छूते हैं",

  "Scene 10: वाइड शॉट — सर्वाइवर बड़े पत्तों के नीचे dry sticks इकट्ठा करता है, ऊपर से rain drip हो रही है, नीचे mushrooms और moss textures, वह लकड़ियाँ neatly stack करता है",

  "Scene 11: मिड शॉट — वह जंगली खाने की चीजें ढूंढता है, berries, roots, leafy greens, हाथ उन्हें साफ करके leaf basket में रखते हैं, mist ground के पास तैर रही है",

  "Scene 12: क्लोज़-अप — flint से छोटी आग जलाता है, sparks निकलते हैं, सूखी लकड़ी पकड़ती है, हल्का धुआं ऊपर उठता है, बारिश बाहर गिरती रहती है लेकिन hut सुरक्षित है",

  "Scene 13: वाइड शॉट — झोपड़ी के अंदर आग steady जल रही है, सर्वाइवर पास बैठकर लकड़ी adjust करता है, बाहर बारिश की आवाज, अंदर warm orange glow",

  "Scene 14: मिड शॉट — वह पत्तों में लिपटा खाना आग पर पकाता है, steam उठती है, earthy खुशबू, camera हाथों पर focus करता है, बाहर mist और rain blend होते हैं",

  "Scene 15: क्लोज़-अप — सर्वाइवर खाना चखता है, हल्की मुस्कान, भाप धीरे उठती है, fire की crackle sound, संतोष भरा भाव",

  "Scene 16: वाइड शॉट — वह आग के पास cross-legged बैठकर धीरे-धीरे खाता है, hut के अंदर warm light, बाहर बारिश, expression relaxed और शांत",

  "Scene 17: मिड शॉट — आग थोड़ी धीमी होती है, वह लकड़ी rearrange करता है, smoke patterns बनता है, shadows दीवारों पर flicker करते हैं",

  "Scene 18: वाइड शॉट — धुंध में ढलता सूरज, जंगल silhouettes soft, सर्वाइवर पीछे टिककर आंखें बंद करता है, puddles में light reflect होती है, calm atmosphere",

  "Scene 19: क्लोज़-अप — सर्वाइवर पत्तों की चादर ओढ़कर लेटता है, hut के अंदर warm glow, बाहर बारिश की rhythmic tapping, शरीर पूरी तरह relaxed",

  "Scene 20: एक्सटीरियर वाइड शॉट — रात हो चुकी है, जंगल में हल्की धुंध, झोपड़ी से आग की नारंगी रोशनी बाहर दिखती है, झींगुरों की आवाज, puddles moonlight में चमकते हैं, अंदर सर्वाइवर शांत बैठा है",
];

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

    // ------------------
    // STEP 1 Send Scene
    // ------------------

    await chatgptPage.bringToFront();

    await editor.click();

    await editor.fill(`
    ${scene}

    Generate:

    Image Prompt (take character reference from previously generated images): 
 
    `);

    await chatgptPage.keyboard.press("Enter");

    console.log("Scene sent");

    // wait for ChatGPT response
    await chatgptPage.waitForTimeout(25000);

    // ------------------
    // STEP 2 Extract Image Prompt
    // ------------------

    const messages = chatgptPage.locator(".markdown");

    const lastMessage = messages.last();

    const responseText = await lastMessage.innerText();

    const imagePromptMatch = responseText.match(/Image Prompt(.*)/s);

    if (!imagePromptMatch) {
      console.log("Image prompt not found");
      continue;
    }

    const imagePrompt = imagePromptMatch[1].split("Video Prompt")[0].trim();

    console.log("Image Prompt:", imagePrompt);

    // ------------------
    // STEP 3 Send Prompt to Flow
    // ------------------

    await flowPage.bringToFront();

    await flowPage.waitForSelector('div[contenteditable="true"]', {
      timeout: 60000,
    });

    const flowInput = flowPage.locator('div[contenteditable="true"]').first();

    await flowInput.click();

    await flowInput.fill(imagePrompt);

    await flowPage.keyboard.press("Enter");

    console.log("Prompt sent to Flow");
  }

  // // ------------------
  // // STEP 4 Wait for Images
  // // ------------------

  // await flowPage.waitForSelector("img", { timeout: 90000 });

  // // target first generated image
  // const firstImage = flowPage.locator("img").nth(1);

  // await firstImage.hover();

  // console.log("Hovered on image");

  // // ------------------
  // // STEP 5 Find 3-dot menu near image
  // // ------------------

  // // find button inside same container as image
  // const imageContainer = firstImage.locator(
  //   "xpath=ancestor::*[self::div or self::figure][1]",
  // );

  // const menuButton = imageContainer.locator("button").last();

  // await menuButton.waitFor({ timeout: 10000 });

  // await menuButton.click();

  // console.log("Menu clicked");

  // // ------------------
  // // STEP 6 Click Download
  // // ------------------

  // await flowPage.locator("text=Download").click();

  // console.log("Download option clicked");

  // // ------------------
  // // STEP 7 Click 2k Option
  // // ------------------

  // console.log("Clicking 1k option...");

  // // wait for 1k option to appear
  // await flowPage.waitForSelector("text=1k", { timeout: 10000 });

  // // click 1k
  // await flowPage.locator("text=1k").click();

  // console.log("1k clicked");
}

startAutomation();

// & "C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="C:\chrome-debug"
