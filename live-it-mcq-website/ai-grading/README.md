# AI দিয়ে Written উত্তর চেক করা — সেটআপ

হাতে লেখা written উত্তরের ছবি তুললে AI (Google Gemini) সেটা পড়ে নম্বর (পারিনি/আংশিক/ভালো পেরেছি)
আর মতামত দেয়। পুরো সাইট এটা ছাড়াও স্বাভাবিকভাবে কাজ করে — এই ফিচারটা optional, আর একদম ফ্রি।

এখানে দুইটা অংশ:
1. **Gemini API key** — Google-এর AI, ছবি থেকে হাতের লেখা পড়ে।
2. **Google Apps Script backend** — এই key-টা নিরাপদে লুকিয়ে রেখে Gemini-কে call করে।
   (সরাসরি browser থেকে key ব্যবহার করলে যে কেউ সেটা চুরি করে ফেলতে পারত, তাই এই ছোট্ট
   server-টুকু দরকার। এটাও সম্পূর্ণ ফ্রি, কোনো card লাগে না।)

---

## ধাপ ১ — Gemini API key বানানো

1. ব্রাউজারে যাও: https://aistudio.google.com/app/apikey
2. যে Gmail দিয়ে Firebase console-এ sign in করা আছে, সেই একই account দিয়ে sign in করো (তাহলে সব
   এক জায়গায় manage করা সহজ হবে)।
3. **"Create API key"** বাটনে চাপ দাও। নতুন project বানাতে বললে "Create API key in new project" বেছে নাও।
4. যে key-টা দেখাবে (`AIzaSy...` দিয়ে শুরু) সেটা কপি করে রাখো — পরে লাগবে। এটা কাউকে শেয়ার করবে না,
   আর browser-এর কোনো ফাইলেও এটা সরাসরি বসাবে না (ধাপ ৩-এ এটা Apps Script-এর ভেতরে লুকিয়ে রাখা হবে)।

ফ্রি tier-এ মিনিটে/দিনে একটা limit আছে, কিন্তু নিজের পড়াশোনার জন্য ব্যবহার করতে এটা যথেষ্টের চেয়ে বেশি।

---

## ধাপ ২ — Apps Script backend বানানো

1. যাও: https://script.google.com/ (একই Gmail account দিয়ে sign in থাকতে হবে)
2. **"নতুন প্রজেক্ট" (New project)** চাপ দাও।
3. বাম পাশে উপরে প্রজেক্টের নাম (যেমন "Untitled project") চেপে বদলে দাও — যেমন `govt-it-written-grader`।
4. মাঝের কোড এডিটরে যা লেখা আছে (`function myFunction() {...}`) সব select করে delete করো।
5. এই ফোল্ডারের **`Code.gs`** ফাইলের পুরো কনটেন্ট কপি করে এখানে paste করো।
6. উপরে **সেভ (ফ্লপি ডিস্ক আইকন)** চাপো।
7. বাম পাশের মেনুতে **⚙️ Project Settings** (গিয়ার আইকন)-এ যাও।
8. নিচে **"Script Properties"** সেকশনে **"Add script property"** চাপো:
   - Property: `GEMINI_API_KEY`
   - Value: ধাপ ১-এ কপি করা key-টা paste করো
   - **Save script properties** চাপো।

---

## ধাপ ৩ — Web App হিসেবে Deploy করা

1. উপরে ডান দিকে নীল **"Deploy" → "New deployment"** চাপো।
2. "Select type" (গিয়ার আইকন)-এ চেপে **"Web app"** বেছে নাও।
3. Description-এ কিছু একটা লেখো (যেমন "v1")।
4. **"Execute as"** → **"Me"** (তোমার account)।
5. **"Who has access"** → **"Anyone"** (এটা জরুরি — নাহলে website থেকে call করতে পারবে না)।
6. **"Deploy"** চাপো।
7. এটা প্রথমবার তোমার কাছে permission চাইবে ("Authorize access") — তোমার Google account বেছে নাও।
   Google একটা সতর্কতা দেখাবে ("Google hasn't verified this app") কারণ এটা তোমার নিজের বানানো script —
   **"Advanced"** চেপে **"Go to govt-it-written-grader (unsafe)"** চেপে এগিয়ে যাও, তারপর **Allow**।
8. এখন একটা **Web app URL** দেখাবে (`https://script.google.com/macros/s/....../exec` এই রকম) —
   এটা সম্পূর্ণ কপি করো।

---

## ধাপ ৪ — ওয়েবসাইটে URL বসানো

`live-it-mcq-website/ai-config.js` ফাইল খুলে এই লাইনটা বদলে দাও:

```js
window.AI_GRADER_URL = "এখানে ধাপ-৩-এর Web app URL টা paste করো";
```

তারপর commit + push করলেই (GitHub Actions auto deploy করে দেবে) লাইভ সাইটে
Written practice-এর "উত্তর দেখুন"-এর পরে **"AI দিয়ে চেক করুন"** অপশনটা দেখা যাবে।

---

## পরে Code.gs বদলালে

Code.gs-এ কোনো পরিবর্তন করলে শুধু সেভ করলেই হবে না — **Deploy → Manage deployments → ✏️ (edit) →
Version: "New version" → Deploy** করতে হবে, নাহলে পুরনো কোডই চলতে থাকবে। Web app URL-টা একই থাকে,
বদলাতে হয় না।

## সমস্যা হলে

- Written practice-এ "AI দিয়ে চেক করুন" বাটনটাই দেখা যাচ্ছে না → `ai-config.js`-এ URL বসানো হয়নি।
- বাটনে চাপার পর error আসছে → browser-এর console (F12) খুলে exact error message-টা দেখো এবং
  সেটা নিয়ে কথা বলো — Apps Script প্রথমবার live test করার সময় ছোটখাটো জিনিস (permission, quota,
  JSON format) ঠিক করা লাগতে পারে।
