/* Firebase settings for Google sign-in on the online site (GitHub Pages).
   Leave it null and the site works without sign-in (progress stays in the browser).
   To turn sign-in on, paste the "firebaseConfig" object from
   Firebase console → Project settings → Your apps → Web app, e.g.
   window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "xxx.firebaseapp.com", projectId: "xxx", appId: "..." };
   These values are not secret: every website that uses Firebase shows them. The data is protected by
   the Firestore rules in live-it-mcq-website/firestore.rules. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCNx8RwFopK2qjzi_6FYPA78iOAIQhoEAc",
  authDomain: "govt-it-exam.firebaseapp.com",
  projectId: "govt-it-exam",
  storageBucket: "govt-it-exam.firebasestorage.app",
  messagingSenderId: "859892290792",
  appId: "1:859892290792:web:8d1ee026af13c67ea9e55d"
};
