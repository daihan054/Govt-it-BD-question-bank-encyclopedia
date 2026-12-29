/* Google sign-in + cloud copy of the progress, for the online site only (loaded by the built index.html).
   Firebase Auth does the login; Firestore keeps each user's progress under users/<uid>/ (see firestore.rules).
   Layout:  users/<uid>                    {json: bookmarks, settings, drafts, course, deleted (files of deleted exams)}
            users/<uid>/results/<file>     {json: one MCQ exam result}
            users/<uid>/writtenResults/<file>
            users/<uid>/practice/<date>    {json: that day's practice answers}
            users/<uid>/written/<date>     {json: that day's written self-grades}
   Every document holds one JSON string, so the app's data shape never has to fit Firestore's types. */
const CFG = window.FIREBASE_CONFIG;
const V = '10.12.2';
if (CFG && window.LIVEMCQ) start().catch(e => console.error('cloud', e));

async function start() {
  const [{ initializeApp }, A, F] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
    import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)]);
  const fb = initializeApp(CFG), auth = A.getAuth(fb), db = F.getFirestore(fb);
  const L = window.LIVEMCQ;
  await L.ready;

  const box = document.createElement('div'), btn = document.createElement('button'), menu = document.createElement('div');
  box.className = 'acct'; btn.id = 'login'; btn.textContent = 'Google দিয়ে Sign in';
  menu.className = 'acct-menu'; menu.setAttribute('role', 'menu');
  menu.innerHTML = '<a href="#/profile" role="menuitem">View profile</a><button type="button" role="menuitem" data-out>Logout</button>';
  box.append(btn, menu);
  document.getElementById('theme').before(box);
  const navProfile = document.getElementById('navProfile');
  const openMenu = on => { box.classList.toggle('open', on); btn.setAttribute('aria-expanded', on ? 'true' : 'false'); };
  const showName = (mark, user) => {
    btn.innerHTML = '';
    const name = document.createElement('span');
    name.className = 'acct-name'; name.textContent = (mark ? mark + ' ' : '') + (user.displayName || user.email || 'Account');
    btn.append(name, Object.assign(document.createElement('span'), { className: 'acct-caret', textContent: '▾' }));
  };
  menu.querySelector('a').onclick = () => openMenu(false);
  menu.querySelector('[data-out]').onclick = () => { openMenu(false); signOut(); };
  document.addEventListener('click', e => { if (!box.contains(e.target)) openMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') openMenu(false); });

  let uid = null, sent = new Map(), timer = null;
  const docs = data => {
    const out = new Map(), day = at => { const d = String(at || '').slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : 'unknown'; };
    out.set('', { bookmarks: data.bookmarks || [], settings: data.settings || {}, drafts: data.drafts || {}, course: data.course || {},
                  deleted: data.deleted || [] });
    (data.results || []).forEach(r => r.file && out.set('results/' + r.file, r));
    (data.writtenResults || []).forEach(r => r.file && out.set('writtenResults/' + r.file, r));
    for (const k of ['practice', 'written']) {
      const g = {};
      (data[k] || []).forEach(e => (g[day(e.at)] = g[day(e.at)] || []).push(e));
      Object.entries(g).forEach(([d, list]) => out.set(k + '/' + d, list));
    }
    return out;
  };
  const ref = path => path ? F.doc(db, 'users', uid, ...path.split('/')) : F.doc(db, 'users', uid);
  async function upload(data) {
    if (!uid) return;
    const writes = [];
    for (const [path, value] of docs(data)) {
      const json = JSON.stringify(value);
      if (sent.get(path) !== json) writes.push(F.setDoc(ref(path), { json, at: F.serverTimestamp() }).then(() => sent.set(path, json)));
    }
    for (const file of data.deleted || []) {          // an exam deleted on any device is removed from the cloud copy too
      if (sent.has('deleted/' + file)) continue;
      writes.push(Promise.all(['results/', 'writtenResults/'].map(k => F.deleteDoc(ref(k + file))))
        .then(() => sent.set('deleted/' + file, true)));
    }
    await Promise.all(writes);
  }
  async function download() {
    const parse = d => { try { return JSON.parse(d.data().json); } catch (e) { return null; } };
    const main = await F.getDoc(ref(''));
    const out = Object.assign({}, main.exists() ? parse(main) : {});
    for (const k of ['results', 'writtenResults', 'practice', 'written']) {
      const snap = await F.getDocs(F.collection(db, 'users', uid, k));
      out[k] = [];
      snap.forEach(d => { const v = parse(d); if (v) out[k] = out[k].concat(v); });
    }
    return out;
  }
  window.CLOUD = { push(data) { clearTimeout(timer); timer = setTimeout(() => upload(data).catch(e => console.error('cloud save', e)), 1500); } };

  async function signOut() {
    if (!confirm('Sign out করবেন? এই ব্রাউজার থেকে progress মুছে যাবে, তবে আপনার account-এ সেভ থাকবে।')) return;
    await A.signOut(auth);
    localStorage.removeItem('livemcq-state-v1');
    location.reload();
  }
  btn.onclick = () => uid ? openMenu(!box.classList.contains('open')) : signIn();
  async function signIn() {
    const provider = new A.GoogleAuthProvider();
    try { await A.signInWithPopup(auth, provider); }
    catch (e) {
      if (/popup/.test(e.code || '')) return A.signInWithRedirect(auth, provider);
      alert('Sign in হয়নি: ' + (e.message || e));
    }
  }
  L.toggleSignIn = () => uid ? signOut() : signIn();

  A.onAuthStateChanged(auth, async user => {
    uid = user ? user.uid : null; sent = new Map();
    box.classList.toggle('in', !!user); openMenu(false);
    if (navProfile) navProfile.hidden = !!user;
    if (!user) {
      btn.textContent = 'Google দিয়ে Sign in'; btn.title = ''; btn.removeAttribute('aria-haspopup');
      L.account = { signedIn: false }; L.refresh();
      return;
    }
    showName('⏳', user); btn.setAttribute('aria-haspopup', 'menu');
    L.account = { signedIn: true, name: user.displayName || '', email: user.email || '', photo: user.photoURL || '', syncing: true };
    L.refresh();
    try {
      L.merge(await download());
      await upload(L.progress());
      L.refresh();
      showName('', user);
      btn.title = (user.email || '') + ' — progress cloud-এ সেভ হচ্ছে।';
      L.account = Object.assign({}, L.account, { syncing: false, ok: true });
      L.refresh();
    } catch (e) {
      console.error('cloud load', e);
      showName('⚠️', user);
      btn.title = 'Cloud থেকে progress আনা যায়নি (Firestore rules ঠিক আছে কিনা দেখুন)।';
      L.account = Object.assign({}, L.account, { syncing: false, ok: false });
      L.refresh();
    }
  });
}
