/* AI written-answer grader — Google Apps Script backend.
 *
 * This is the only place the Gemini API key lives (in this project's Script
 * Properties, never in the website's own files). Deploy this as a Web App
 * (see README.md in this folder for the exact steps) and paste the resulting
 * URL into ../ai-config.js as window.AI_GRADER_URL.
 *
 * The website sends { question, modelAnswer, mimeType, imageBase64 } as a
 * plain-text POST body (so the browser never needs a CORS pre-flight) and
 * gets back { grade: "no"|"part"|"ok", feedback: "..." } or { error: "..." }.
 */

var GEMINI_MODEL = 'gemini-2.0-flash';
var GRADES = ['no', 'part', 'ok'];

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    if (!body.imageBase64) return json_({ error: 'কোনো ছবি পাওয়া যায়নি।' });

    var apiKey = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
    if (!apiKey) return json_({ error: 'Script Properties-এ GEMINI_API_KEY সেট করা নেই। README.md দেখুন।' });

    var payload = {
      contents: [{
        parts: [
          { text: buildPrompt_(body.question || '', body.modelAnswer || '') },
          { inline_data: { mime_type: body.mimeType || 'image/jpeg', data: body.imageBase64 } }
        ]
      }],
      generationConfig: { temperature: 0.2, responseMimeType: 'application/json' }
    };

    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL +
      ':generateContent?key=' + apiKey;
    var res = UrlFetchApp.fetch(url, {
      method: 'post',
      contentType: 'application/json',
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });

    var data = JSON.parse(res.getContentText());
    if (data.error) return json_({ error: data.error.message || 'Gemini API থেকে ত্রুটি এসেছে।' });

    var text = data.candidates && data.candidates[0] && data.candidates[0].content &&
      data.candidates[0].content.parts[0].text;
    if (!text) return json_({ error: 'Gemini কোনো উত্তর দেয়নি (ছবিটা হয়তো অস্পষ্ট বা খালি)।' });

    var out;
    try { out = JSON.parse(text); } catch (err) { out = { grade: null, feedback: text }; }
    if (GRADES.indexOf(out.grade) === -1) out.grade = null;
    if (typeof out.feedback !== 'string') out.feedback = '';
    return json_(out);
  } catch (err) {
    return json_({ error: String(err) });
  }
}

function doGet(e) {
  return json_({ ok: true, info: 'এই URL শুধু written answer গ্রেড করার জন্য POST request নেয়।' });
}

function buildPrompt_(question, modelAnswer) {
  return 'তুমি একজন অভিজ্ঞ বাংলাদেশি সরকারি চাকরির আইটি পরীক্ষার লিখিত খাতা দেখার শিক্ষক।\n' +
    'একজন পরীক্ষার্থীর হাতে লেখা উত্তরের ছবি দেওয়া হলো। ছবিটা মনোযোগ দিয়ে পড়ো — লেখা বাংলা ও ইংরেজি ' +
    'দুটোই মিশিয়ে হতে পারে, হাতের লেখা এলোমেলো বা অস্পষ্টও হতে পারে।\n\n' +
    'প্রশ্ন:\n' + question + '\n\n' +
    'মডেল উত্তর (শুধু রেফারেন্সের জন্য দেওয়া হলো; পরীক্ষার্থী হুবহু এই ভাষায় না লিখলেও মূল পয়েন্টগুলো ' +
    'ঠিক থাকলে নম্বর দাও):\n' + modelAnswer + '\n\n' +
    'এখন নিচের JSON ফরম্যাটে উত্তর দাও, এর বাইরে একটা শব্দও লিখবে না:\n' +
    '{"grade": "no অথবা part অথবা ok (তিনটার একটা)", ' +
    '"feedback": "বাংলায় ২-৪ বাক্যে: কী ঠিক লিখেছে, কী বাদ পড়েছে বা ভুল হয়েছে, এবং কীভাবে আরও ভালো লেখা যেত"}\n\n' +
    'grade নির্ধারণের নিয়ম — "no": প্রায় কিছুই লেখেনি, খালি পাতা, বা প্রশ্নের সাথে সম্পর্কহীন কিছু লিখেছে। ' +
    '"part": কিছু সঠিক পয়েন্ট আছে কিন্তু গুরুত্বপূর্ণ অংশ বাদ পড়েছে বা ভুল আছে। ' +
    '"ok": মূল পয়েন্টগুলো মোটামুটি সঠিকভাবে লিখেছে।';
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
