export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAEh9yS2GCMtj22g5tpLGKdUHi1fk9uRDo',
  authDomain: 'govt-it-exam-d5d89.firebaseapp.com',
  projectId: 'govt-it-exam-d5d89',
  storageBucket: 'govt-it-exam-d5d89.firebasestorage.app',
  messagingSenderId: '255318576405',
  appId: '1:255318576405:web:a18ed92118602f63242d1c',
};

/** reCAPTCHA Enterprise site key for App Check (public by design). Empty: App Check is not started and AI grading stays off. */
export const RECAPTCHA_SITE_KEY: string = '6Ld6T1EuAAAAAJK4IuxyJapwCle1p3jmqNvfJsC3';

/** Default Firebase AI Logic server prompt template ids; Firestore public/aiConfig may override them */
export const AI_TEMPLATE = 'khata-grade-v1';
export const AI_TEXT_TEMPLATE = 'khata-grade-text-v1';

/**
 * Firebase Auth uid of the site owner, who approves course requests on /admin. Empty: nobody is admin.
 * Must match the uid in isAdmin() of firestore.rules ('SET-ADMIN-UID' there until it is replaced).
 */
export const ADMIN_UID: string = '';
