import { chromium } from "playwright";
import fs from "fs";

const scenes = [
"scene1: Aarav aur Meera jeep mein khamosh baithe hain, dhool se bhara raasta. Wide shot mein sun dhundhla, sookhe ped aur lambi parchhaiyan. Jeep ki ghurghurahat, tez hawa aur door ka sannaata, dono ke chehre par thakaan aur tension.",

"scene2: Jeep gaon ke entrance par rukti hai. Slow zoom shot, khali sadak aur udta dhool. Engine band hote hi gehra sannaata chha jata hai. Meera uneasy feel karti hai.",

"scene3: Bachche door se chup dekhte hain aur gayab ho jate hain. Low angle shot, sookha rasta aur hawa mein dhool. Whisper jaisa ehsaas, Aarav alert ho jata hai.",

"scene4: Dono gaon ke andar chalte hain. Tracking shot mein khali galiyan aur sookhe darwaze. Kutton ki awaaz aati hai phir achanak band. Meera ko lagta hai koi peeche hai.",

"scene5: Purani aurat unhe kamra dikhati hai. Close interior shot, phata parda aur tooti charpai. Darwaza creak karta hai aur andhera feel hota hai.",

"scene6: Meera khidki se bawdi ka shape dekhti hai. Over-shoulder shot, hawa tez ho jati hai. Parde hilte hain, koi peeche nahi hota.",

"scene7: Aarav camera setup karta hai. Lens reflection mein halka movement dikhai deta hai. Room mein bina source footsteps sunai dete hain.",

"scene8: Meera notebook mein likh rahi hai. Top shot, pen ruk ruk kar chal raha hai. Bahar whistle jaisi awaaz, haath kaanpte hain.",

"scene9: Kamla pehli baar door se dikhti hai. Wide shot, andhere se nikalti hui. Uske aate hi hawa ruk jati hai. Aarav stare karta hai.",

"scene10: Kamla paas aakar khadi hoti hai. Medium close shot, blank smile. Chai cup ki khanak, Meera uneasy feel karti hai.",

"scene11: Teenon chup baithte hain. Slow pan faces par. Hawa sirf hiss karti hai, Kamla ka stare unusually long lagta hai.",

"scene12: Kamla achanak hasti hai. Close shot, aankhon mein khali pan. Hansi ke baad instant sannaata. Aarav freeze ho jata hai.",

"scene13: Agle din Kamla wapas aati hai. Long shot mein slow walk. Gaon unusually silent ho jata hai. Footsteps clear sunai dete hain.",

"scene14: Kamla Meera ke saath bazaar jati hai. Handheld shot, crowd distorted lagta hai. Meera ko lagta hai koi follow kar raha hai.",

"scene15: Sabzi market mein Kamla baat karti hai. Close shot, sabziyon ke beech uska face. Cutting sound tez ho jata hai. Aarav observe karta hai.",

"scene16: Aarav Kamla ki photo leta hai. POV shot, lens mein distortion. Click ke baad instant silence. Kamla react nahi karti.",

"scene17: Raat ko Kamla chhat par baithi hai. Wide shot, peeche sookha jungle. Hawa mein steps jaisa feel hota hai. Meera observe karti hai.",

"scene18: Kamla bawdi ki taraf dekhti hai. Slow zoom, nazar fixed. Door se pani ki awaaz. Atmosphere heavy ho jata hai.",

"scene19: Kamla purani baat karti hai. Close shot, voice echo jaisi. Background sound fade ho jata hai. Meera uneasy hoti hai.",

"scene20: Kamla ek moment ke liye blank ho jati hai. Extreme close shot, aankhen dark lagti hain. Wind ruk jati hai phir normal smile aati hai.",

"scene21: Meera akeli bawdi ki taraf chalti hai. Tracking shot, crack ground aur echo steps. Peeche koi shadow nahi hota.",

"scene22: Bawdi saamne dikhai deti hai. Wide shot, kala paani. Hawa completely ruk jati hai. Meera hesitate karti hai.",

"scene23: Meera paani mein jhukti hai. POV shot, reflection mein shadow appear hota hai. Turant gayab ho jata hai. Saans tez ho jati hai.",

"scene24: Meera ghabra kar peeche hat jati hai. Shaky handheld shot, heartbeat sound. Peeche kuch nahi hota.",

"scene25: Raat ka khana, Kamla bina khaye baithi hai. Close shot, empty plate. Clock ticking bahut loud lagta hai.",

"scene26: Aarav laptop par photos dekhta hai. Screen reflection mein wrong shadow. Fan achanak band ho jata hai.",

"scene27: Aarav photo zoom karta hai. Kamla ki shadow inverted dikhti hai. Screen flicker hota hai. Laptop band kar deta hai.",

"scene28: Dono chup hain, Aarav kuch nahi batata. Medium shot, room thanda lagta hai. Door se whisper aati hai.",

"scene29: Meera gaon walon se Kamla ke baare mein poochti hai. Handheld shot, log ignore karte hain. Awazein cut ho jati hain mid-sentence.",

"scene30: Ek aurat kehti hai yahan koi nahi rehta. Close shot, fixed eyes. Background blur ho jata hai. Meera shocked hoti hai.",

"scene31: Meera Kamla ka khali ghar dekhti hai. Wide shot, toota hua makaan. Reality distort hoti hai. Dhool hawa mein.",

"scene32: Mandir mein pujaari baitha hai. Dim light, heavy shadow. Bell sound fade ho jati hai. Meera tense hoti hai.",

"scene33: Pujaari Kamla ka sach batata hai. Slow push-in shot. Echo voice. Meera ka haath kaanpta hai.",

"scene34: Naam reveal hota hai Kamla/Geeta. Close shot, Meera stunned. Sudden silence break hota hai. Wind rush aata hai.",

"scene35: Raat ko Aarav uthta hai. Low light shot. Bahar footsteps sunai dete hain. Meera notice karti hai.",

"scene36: Aarav bawdi ki taraf ja raha hai. Long tracking shot. Sand par dragging footsteps. Whisper faint hoti hai.",

"scene37: Meera Aarav ko pakad leti hai. Shaky close shot. Wind loud burst. Aarav suddenly wake hota hai.",

"scene38: Aarav confuse hai. Tight framing. Silence heavy. Meera tense hai.",

"scene39: Meera phir bawdi jati hai. Wide shot, dark orange sky. Kamla already wahan hoti hai. Echo heavy.",

"scene40: Dono aamne saamne khade hain. Symmetrical framing. Wind slow motion feel hota hai. Silence intense.",

"scene41: Meera sach bolti hai. Close alternating faces. Sound almost vanish hota hai. Kamla calm rehti hai.",

"scene42: Kamla ka chehra change hone lagta hai. Extreme close shot. Skin dull hoti jati hai. Voice same rehti hai.",

"scene43: Transformation aur clear hoti hai. Fixed shot. Whisper layers sound. Meera frozen hoti hai.",

"scene44: Kamla apni kahani batati hai. Slow orbit shot. Water gurgle. Atmosphere heavy hota hai.",

"scene45: Meera ro deti hai. Close shot tear fall. Sound drop ho jata hai. Kamla still rehti hai.",

"scene46: Bawdi ka paani hilta hai. Top shot reflection. Unknown shapes move karte hain. Silence absolute hota hai.",

"scene47: Meera water mein past flashes dekhti hai. POV broken images. Door band sound. No dialogue.",

"scene48: Kamla ki death ka echo feel hota hai. Dark fade frames. Ripple intensifies. Meera shocked hoti hai.",

"scene49: Meera decide karti hai sach bahar layegi. Medium close shot. Wind slightly tez hoti hai. Kamla silent rehti hai.",

"scene50: Aarav support karta hai. Three-shot framing. Atmosphere slightly light but unstable. Whisper still present hai.",

"scene51: Kamla ka face thoda human lagta hai. Slow zoom out shot. Light flicker hoti hai. Emotional tension high hai.",

"scene52: Subah jeep ready hoti hai. Wide shot, village distant. Wind slow. Heavy silence hai.",

"scene53: Meera peeche mudkar dekhti hai. Rack focus shot, leaf motionless hai. Stillness unnatural lagti hai.",

"scene54: Jeep chal padti hai. Long shot fade out. Engine distant sound. Bawdi felt but invisible hoti hai.",

"scene55: Raat, bawdi akeli hai. Slow push into water shot. Paani mein face flash hota hai. Whisper aata hai: “आओ…”"
];


const meera='meera reference:high-quality Indian 2D illustration, soft hand-painted texture, young Indian woman, mid 20s, average height, slim build, wheatish skin tone, long dark hair tied loosely, wearing simple kurta (earthy tones) with dupatta'
const aarav='aarav reference:high-quality Indian 2D illustration, soft hand-painted texture, Indian male in late 20s, medium height, lean build, wheatish skin tone, short slightly messy black hair, light stubble beard, wearing casual shirt (faded blue) and dark jeans, camera bag strap across shoulder'
const kamla='kamla reference:high-quality Indian 2D illustration, soft hand-painted texture, 40 years old, average height, slightly thin build, dusky skin tone, hair neatly tied with oil, wearing simple rural saree (faded earthy color), face calm with faint smile but slightly empty eyes'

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
Image Prompt: and Motion Prompt:  
`);
    await chatgptPage.keyboard.press("Enter");

    await chatgptPage.waitForTimeout(25000);

    // STEP 2 → Extract Prompt
    const messages = chatgptPage.locator(".markdown");
    const lastMessage = messages.last();
    const responseText = await lastMessage.innerText();

    const match = responseText.match(
  /Image Prompt[:\s]*([\s\S]*?)(Video Prompt|$)/i
);

    if (!match) continue;

    const imagePrompt = match[1].trim()+'Generate single image not collage not pip'+meera+aarav+kamla;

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
// & "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --user-data-dir="C:\chrome-debug"
