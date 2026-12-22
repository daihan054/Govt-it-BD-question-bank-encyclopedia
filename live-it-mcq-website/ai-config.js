/* AI written-answer grading (optional). Leave this null and the site works exactly as before —
   the "AI দিয়ে চেক করুন" button in Written practice just stays hidden.

   To turn it on: see live-it-mcq-website/ai-grading/README.md. In short — get a free Gemini API
   key, deploy ai-grading/Code.gs as a Google Apps Script Web App (it keeps the key hidden from
   the browser), then paste that Web App's URL below.
   This URL itself is not secret (same idea as firebase-config.js): anyone who has it can only
   grade one written answer at a time against this site's own question bank, through your Gemini
   quota — the Gemini API key stays inside the Apps Script project, never here. */
window.AI_GRADER_URL = "https://script.google.com/macros/s/AKfycbza8FhzfBj_KoTREO-eX2XXg2FJ36qmcY5jTJM0BOpvWCKcx1orYZYosaQ10SDBx9R6Lw/exec";
