import { chromium } from "playwright";
import fs from "fs";

const scenes = [
  "scene1: घना जंगल wide shot में फैला हुआ है, हल्की बारिश हो रही है, mist धीरे-धीरे पेड़ों के बीच तैर रही है, footsteps की आवाज़ गीली पत्तियों पर softly गूंज रही है, young Indian man धीरे-धीरे पेड़ों के बीच चलता है, हाथों से पत्तियों को महसूस करता, camera close-up on उसके पैरों के पास बहते पानी की छोटी धार, birds की हल्की चहचहाहट और distant thunder भी सुनाई दे रही है",
  "scene2: Close-up of उसके हाथ, छोटे-छोटे sticks और पत्तियां जमा करते हुए, camera धीरे-धीरे ऊपर उठता है और उसके सामने वाले छोटे clearing को दिखाता है, rain drops उसके चेहरे पर softly गिर रही हैं, forest की softness और moisture feel हो रही है, sound: dripping water और हल्की wind, mood: curiosity और हल्का आराम",
  "scene3: Wide shot of river bank, flowing water softly reflect कर रहा है canopy से filtered light, man धीरे-धीरे पत्थरों पर कदम रखते हुए नदी के पास पहुंचता है, camera low angle, water surface पर small ripples दिखा रहा है, he bends down और पानी को हाथों से महसूस करता है, sound: flowing water, distant birds, fog lightly cover कर रहा है surroundings",
  "scene4: Medium shot: वह नदी से पानी भरने के लिए large leaf use करता है, close-up: leaf में पानी जमा होते हुए, हल्की drops नीचे girti हैं, rain continues softly, damp smell महसूस होती है, camera slowly pan करता है उसके face पर, slight smile दिख रहा है, sound: dripping water, gentle rustling of leaves",
  "scene5: Wide shot: forest clearing, sun rays softly canopy से filter हो रहे हैं, he lays collected sticks और leaves एक छोटी pile में, camera tracking: उसके hands carefully stones arrange कर रहे हैं fire preparation के लिए, light mist अभी भी floating है, rain की हल्की आवाज़ background में, mood: serenity, slow-living warmth",
  "scene6: Close-up: हाथों से small branches arrange कर रहे हैं fire pit में, camera slightly above, दिखा रहा है circular pattern of sticks, small droplets sticks पर softly गिर रहे हैं, sound: subtle rustling, distant river flow, man softly humming या deep breath लेता है, content feeling",
  "scene7: Medium shot: वह bamboo और large leaves से अपना hut बनाने लगता है, camera side angle, दिखा रहा है leaves को structure में लगाते हुए, rain continue softly, soil slightly muddy हो चुका है, hands carefully tie और stack कर रहे हैं leaves और sticks, sound: soft rain on leaves, sticks gently tapping",
  "scene8: Wide shot: hut slowly take shape, roof partially covered, camera top-down, दिखा रहा है forest floor की texture, wet soil और scattered leaves, man step back, structure check करता है, mood: subtle satisfaction और connection with environment, light: canopy filtered, soft golden tone",
  "scene9: Close-up: stones पर dry leaves arrange कर fire ignite करने की कोशिश, camera slightly side, smoke उठते हुए और glowing embers दिखा रहा है, sound: small crackling of fire, rain patter, man hands slightly warm हो रही हैं fire से, mood: warmth, slow sense of accomplishment",
  "scene10: Medium shot: small pot में water boil करते हुए, steam gently rise करता है, aroma of fresh forest herbs fill होती air, camera low angle: stirring motion of wooden stick, sound: boiling water, fire crackle, occasional drip from leaves, mood: calm, cozy, satisfying",
  // "scene11: Close-up: hands carefully vegetables chop करते हैं on flat stone, camera top-down, slight drizzle reflect होती surface पर, small insects chirping in background, forest alive feel, man soft humming, rhythmic chopping, mood: peaceful engagement with nature",
  // "scene12: Medium shot: fire के ऊपर cooking pot, gentle steam curl कर रहा है, camera focus on bubbling water and vegetables slowly cook होते, rain softly pattering hut roof पर, he occasionally stir करता है, small smile with satisfaction, sound: bubbling, rain, distant bird chirp",
  // "scene13: Wide shot: surrounding forest, sunset light slowly canopy में filter हो रही है, man sitting cross-legged near fire, gently stirring food, smoke और light mist merge हो रहे हैं, mood: calm evening, forest embrace, camera slowly zoom out to show him small in big forest",
  // "scene14: Close-up: firewood carefully stacked for night, small embers still glowing, hands adjust sticks for slow burn, rain light, wet soil reflect soft glow of fire, sound: subtle crackle, distant river murmur, mood: quiet care, nurturing environment",
  // "scene15: Medium shot: hut interior, man place leaves and thin bamboo mat for sleeping, camera low angle, gentle flicker of fire light illuminate walls, soft shadows on walls from canopy filtered light, sound: rain, occasional forest sounds, mood: warmth, safe, connected with forest",
  // "scene16: Close-up: hands pouring fresh river water into small cup, gentle sip, camera focus: ripples in water reflect fire glow, rain continue softly, humidity feel हो रही है, mood: refreshment, satisfaction from simple things",
  // "scene17: Wide shot: man collecting small fruits and edible roots from nearby forest, camera tracking slow, footsteps softly mud में, leaves dripping water, small insects move quietly, mood: patient gathering, serene connection with nature",
  // "scene18: Medium shot: arranging collected fruits near cooking area, camera close-up: colors, textures subtly highlight, rain softly pattering, mist swirl around, mood: subtle joy, peaceful engagement",
  // "scene19: Close-up: stirring cooked vegetables gently in pot, camera above, steam curl gracefully, hand slowly season with forest herbs, sound: bubbling, rain, distant chirping, mood: contentment, warm anticipation of meal",
  // "scene20: Wide shot: sunset fading, forest shadows grow long, man eat slowly, mindful, sitting near fire, camera slightly behind, view of forest expanse, mood: slow-living, peaceful satisfaction",
  // "scene21: Medium shot: gently tending fire, adding small twigs for slow burn, camera focus on glowing embers and smoke curl, rain slightly soften, evening air humid, mood: nurturing, calm maintenance of survival",
  // "scene22: Close-up: hands arranging leftover leaves to cover food pot for night, camera top-down, subtle textures of wet leaves visible, sound: gentle patter, forest life continue, mood: care, preparation, cozy atmosphere",
  // "scene23: Wide shot: surrounding forest night setting, mist rolling low, camera pan: stars barely visible, canopy thick, man sit quietly, listening to rain and river, mood: reflective, intimate connection with environment",
  // "scene24: Medium shot: adjusting hut structure slightly, checking for leaks, camera side angle: soft shadows and fire glow visible, rain patter soft, ambient forest sounds, mood: mindful protection, subtle satisfaction",
  // "scene25: Close-up: hands folding bamboo mat, placing under hut roof for sleep, camera slightly above, textures of wet leaves and bamboo visible, sound: dripping water, distant insect chirps, mood: calm, ready for rest",
  // "scene26: Medium shot: lying down under hut, gentle fire glow on face, camera slow pan across hut interior, cozy feel, rain continue, soft rhythm, forest night alive, mood: security, warmth, comfort",
  // "scene27: Close-up: face relaxed, slight smile, listening to forest sounds, camera slowly zoom out to show small hut in big forest, fire glow still flicker, gentle smoke rising, mood: serenity, magical realism touch",
  // "scene28: Wide shot: forest morning, mist lightly covering trees, man wake up slowly, stretch hands, barefoot on wet soil, camera low angle: dew dripping, sunlight soft, sound: morning birds, dripping water, gentle breeze, mood: fresh start, peaceful anticipation",
  // "scene29: Medium shot: collecting fresh sticks and dry leaves for morning fire, camera close-up: hands carefully select, small pile arrange, rain continue light drizzle, soil moist, mood: mindful activity, gentle preparation",
  // "scene30: Close-up: small fire lit, smoke curl gently, camera focus: embers glow, leaves dry slowly, sound: crackle, soft forest ambiance, mood: warmth, slow rhythm of morning",
  // "scene31: Medium shot: cooking morning vegetarian porridge in small pot, camera top-down: stirring motion, steam curl gracefully, forest sounds mix with rain drizzle, mood: calm, cozy, sensory satisfaction",
  // "scene32: Wide shot: river bank, man fetches fresh water in leaf container, camera low angle: ripples reflect canopy light, sound: flowing river, distant birds chirp, mood: gentle morning routine, connection with environment",
  // "scene33: Close-up: hands wash small pot with river water gently, camera slightly side: reflections on wet stones, mood: quiet satisfaction, slow-living harmony",
  // "scene34: Medium shot: inspecting hut, adjusting leaves on roof, camera top-down: dew on leaves, soft shadows, rain stops slightly, soft sunlight filter through canopy, mood: care, attention to small details",
  // "scene35: Wide shot: walking through forest, picking edible roots and small fruits, camera tracking slow, footsteps gentle, leaves dripping, soft wind rustle, mood: patient gathering, peaceful interaction with nature",
  // "scene36: Close-up: arranging food ingredients near fire area, camera top-down: colors, textures, subtle steam from earlier cooking, sound: soft forest ambiance, mood: mindful, cozy preparation",
  // "scene37: Medium shot: cooking vegetables, stirring gently, steam curl, camera side angle: glowing embers, soft reflections on pot, sound: bubbling, distant river, birds, mood: calm, sensory warmth",
  // "scene38: Wide shot: forest afternoon, light filter through misty canopy, man eat slowly, savoring each bite, camera slightly behind: forest expanse, gentle movement of leaves, mood: slow-living, contentment",
  // "scene39: Close-up: tending fire, adding twigs for steady burn, camera above: glowing embers, smoke swirl, sound: subtle crackle, distant insects, mood: nurturing, connection with survival",
  // "scene40: Medium shot: arranging leftover leaves and small fruits for storage, camera top-down: textures visible, forest ambiance, mood: mindful, organized, cozy",
  // "scene41: Wide shot: evening setting, soft golden light, mist low, man sit quietly near fire, camera slow pan: trees, river reflection, mood: reflective, serene",
  // "scene42: Close-up: hands adjust bamboo mat and leaves for night, camera low angle: textures of wet leaves, soft fire glow, sound: gentle rain patter, distant river, mood: calm preparation, cozy nesting",
  // "scene43: Medium shot: lying under hut, watching fire flicker, camera side angle: shadows dance on hut walls, rain softly, humidity, forest alive, mood: comfort, warmth, magical realism",
  // "scene44: Close-up: face relaxed, listening to subtle forest whispers, camera slow zoom out to show hut nestled in dense forest, fire glow gentle, smoke rising, mood: serenity, intimate connection with nature",
  // "scene45: Wide shot: night deep, forest quiet, mist low, camera pan: stars barely visible through thick canopy, man sleeping peacefully, wrapped in leaves, sound: soft rain, distant insects, mood: safety, calm, cozy",
  // "scene46: Medium shot: early morning, soft light filter through canopy, man wakes slowly, stretches, feet touch dew-soaked soil, camera low angle: small puddles, dripping leaves, mood: fresh start, gentle anticipation",
  // "scene47: Close-up: hands pick small sticks and dry leaves for morning fire, camera top-down: textures visible, soft dew, mood: mindful, slow-living practice",
  // "scene48: Medium shot: lighting small fire, smoke curl gently, camera side angle: embers glow, wet leaves dry slowly, sound: crackle, soft forest ambient, mood: warmth, sensory satisfaction",
  // "scene49: Wide shot: river bank, man fills fresh water in leaf containers, camera low angle: ripples reflect morning light, sound: flowing river, distant birds, mood: serene, routine survival activity",
  // "scene50: Medium shot: cooking morning food, stirring pot gently, camera top-down: steam curl, subtle forest aroma, sound: bubbling, rain drops occasionally, mood: calm, cozy, slow rhythm",
  // "scene51: Close-up: arranging cooked food and leaves near fire, camera side angle: textures, steam rising, mood: mindful, cozy preparation",
  // "scene52: Wide shot: forest afternoon, man eat slowly, savoring taste, camera slightly behind: gentle movement of leaves, soft wind, mood: contentment, slow-living harmony",
  // "scene53: Medium shot: tending fire, arranging wood for evening burn, camera close-up: glowing embers, smoke gently rise, sound: crackle, distant forest ambiance, mood: nurturing, calm",
  // "scene54: Wide shot: evening mist, soft golden light through canopy, man sit quietly near fire, listening to forest and river, camera pan slowly: vast forest expanse, mood: reflective, cozy, connected",
  // "scene55: Close-up: lying under hut, fire glow on face, soft rain patter, camera slowly zoom out to show small hut in dense forest, sound: night forest whispers, gentle river flow, mood: serenity, warmth, magical realism closure",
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
    const sceneNumber = scene.match(/Scene\s*(\d+)/i)?.[1] || i + 1;
    // attach scene number to prompt
    const taggedPrompt = `Scene ${sceneNumber}\n${imagePrompt}`;
    // 👉 Extract ONLY image prompt (before Motion Prompt)
    const imageOnlyPrompt = taggedPrompt.split(/Motion Prompt:/i)[0].trim();
    await flowInput.fill(imageOnlyPrompt);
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
