/* Firebase settings for Google sign-in on the online site (GitHub Pages).
   Leave it null and the site works without sign-in (progress stays in the browser).
   To turn sign-in on, paste the "firebaseConfig" object from
   Firebase console → Project settings → Your apps → Web app, e.g.
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", appId: "..." };
   These values are not secret: every website that uses Firebase shows them. The data is protected by
   the Firestore rules in live-it-mcq-website/firestore.rules. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAEh9yS2GCMtj22g5tpLGKdUHi1fk9uRDo",
  authDomain: "govt-it-exam-d5d89.firebaseapp.com",
  projectId: "govt-it-exam-d5d89",
  storageBucket: "govt-it-exam-d5d89.firebasestorage.app",
  messagingSenderId: "255318576405",
  appId: "1:255318576405:web:a18ed92118602f63242d1c"
};
