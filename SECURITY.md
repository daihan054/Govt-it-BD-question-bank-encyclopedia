# Security

## Reporting a problem

If you find a security problem in the website (https://daihan054.github.io/Govt-it-BD-question-bank-encyclopedia/), please do not open a public issue. Use GitHub's private report instead: **Security → Report a vulnerability** on this repository.

## What is public on purpose

- Everything in this repository and on the website is public: the question bank, the site's code and the Firebase web config (`apiKey`, project id). The Firebase web config identifies the project; it is not a password. Access to user data is controlled by the Firestore security rules (`live-it-mcq-website/firestore.rules`) and Firebase Authentication.
- No secret (service account key, database password, OAuth client secret, paid API key) may ever be committed. If one is committed by mistake, rotate it at once: deleting the file does not remove it from git history.

## How the site is protected

See section 13 of `live-it-mcq-website/ARCHITECTURE.md`.

## Known limits, by design

- **Style CSP.** `style-src` allows `'unsafe-inline'` because Expo's exported page, react-native-web and NativeWind insert `<style>` sheets at run time and KaTeX writes `style` attributes; a test build without it lost most of the page's styles. Scripts never get `'unsafe-inline'` or `'unsafe-eval'`.
- **Framing.** GitHub Pages cannot send headers and a `<meta>` CSP cannot set `frame-ancestors`, so the app renders nothing when it is inside a frame (`breakOutOfFrame()`, checked for `/` and `/v4` by `tests/smoke.mjs`).
- **Course video ids in git history.** Older commits of `live-it-mcq-website/legacy/app.js` held the class video ids. They are no longer in any file of the repository (`noVideoIds.test.ts` checks every file against `scripts/old-video-ids.sha256`, which holds only their hashes), but history is not rewritten: the old videos must be replaced by new copies and the old files restricted.
- **Course requests.** The email of a request must be the requester's verified Google email (Firestore rules); the name is what their Google account says and is not checked.
- **Local progress.** `localStorage` belongs to the user; only imported files and cloud data are cleaned (`cleanProgress()`, with size limits).

## Settings only the owner can change (Firebase, Google Cloud, GitHub)

These live outside the repository; no agent or script changes them.

1. Publish `live-it-mcq-website/firestore.rules` in Firebase console → Firestore Database → Rules after every change to the file.
2. Google Cloud console → APIs & Services → Credentials → the browser API key: HTTP referrers limited to the site (`daihan054.github.io/*`), API restrictions limited to Identity Toolkit, Token Service, Cloud Firestore, Firebase AI Logic and Firebase App Check.
3. App Check: enforced for Firebase AI Logic; for Firestore and Authentication keep it on monitoring until the client starts App Check for them (it now starts only on the first AI check).
4. Authentication: Google as the only provider, a minimal list of authorized domains, email enumeration protection on.
5. Spark (no-cost) plan or a budget alert.
6. GitHub: private vulnerability reporting, Dependabot security updates, secret scanning and push protection.
7. Course videos: keep the Drive files restricted (best: shared only with approved users' Google accounts), and replace any file whose id was ever public.
