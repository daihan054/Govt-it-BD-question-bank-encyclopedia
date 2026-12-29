/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FAKE_HOSTS } from '../written/ai/client';
import {
  activeCourseFake,
  COURSE_FAKE_HOSTS,
  createCourseClient,
  isAdminUid,
  mergeRequests,
  NO_ACCESS,
  parseCourseVideos,
  requestDoc,
  videosFromDoc,
  type CourseAccess,
  type CourseBackend,
  type CourseDeps,
  type CourseFake,
} from './access';
import { ADMIN_UID } from '../../state/sync/firebaseConfig';

/* dummy ids of the right shape; the real ones are never in the repo */
const D1 = '1' + 'A'.repeat(32), D2 = '1' + 'B'.repeat(32), D21 = '1' + 'C'.repeat(32);
const GOOD = {
  VIDEO_BASE: '',
  DRIVE: { 1: D1, 2: D2, 21: D21 },
};

const bad = (v: unknown) => {
  const p = parseCourseVideos(v);
  assert.equal(p.ok, false, JSON.stringify(v)?.slice(0, 80));
};

test('parseCourseVideos accepts a good list, as an object or JSON text', () => {
  for (const v of [GOOD, JSON.stringify(GOOD)]) {
    const p = parseCourseVideos(v);
    assert.ok(p.ok);
    if (!p.ok) return;
    assert.equal(p.count, 3);
    assert.deepEqual(p.videos, { VIDEO_BASE: '', DRIVE: { 1: D1, 2: D2, 21: D21 } });
  }
  const p = parseCourseVideos({ DRIVE: { 500: 'abcdefghij' } });
  assert.ok(p.ok && p.videos.VIDEO_BASE === '' && p.videos.DRIVE[500] === 'abcdefghij');
  const empty = parseCourseVideos({});
  assert.ok(empty.ok && empty.count === 0 && Object.keys(empty.videos.DRIVE).length === 0);
});

test('parseCourseVideos accepts an older list with YT_IDS and drops it', () => {
  for (const yt of [{ 1: 'AAAAAAAAAAA', 2: 'BBBBBBBBBBB' }, {}, { 1: 'x' }, []]) {
    const old = { ...GOOD, YT_IDS: yt };
    for (const v of [old, JSON.stringify(old)]) {
      const p = parseCourseVideos(v);
      assert.ok(p.ok, JSON.stringify(v));
      if (!p.ok) return;
      assert.equal(p.count, 3);
      assert.deepEqual(p.videos, { VIDEO_BASE: '', DRIVE: { 1: D1, 2: D2, 21: D21 } });
      assert.ok(!('YT_IDS' in p.videos));
    }
  }
  bad({ ...GOOD, YT_IDS: {}, DRIVE: { 21: 'short' } });
});

test('parseCourseVideos refuses bad ids and class numbers', () => {
  bad({ ...GOOD, DRIVE: { 1: 'abc' } });
  bad({ ...GOOD, DRIVE: { 1: 'abc"><script>xyz' } });
  bad({ ...GOOD, DRIVE: { 1: 'abc def ghi jkl' } });
  bad({ ...GOOD, DRIVE: { 1: 'javascript:alert(1)' } });
  bad({ ...GOOD, DRIVE: { 21: 'short' } });
  bad({ ...GOOD, DRIVE: { 21: 'x'.repeat(81) } });
  bad({ ...GOOD, DRIVE: { 21: '../../etc/passwd' } });
  bad({ ...GOOD, DRIVE: { 0: 'abcdefghij' } });
  bad({ ...GOOD, DRIVE: { 501: 'abcdefghij' } });
  bad({ ...GOOD, DRIVE: { '-1': 'abcdefghij' } });
  bad({ ...GOOD, DRIVE: { '01': 'abcdefghij' } });
  bad({ ...GOOD, DRIVE: { '1.5': 'abcdefghij' } });
  bad({ ...GOOD, DRIVE: { __proto__x: 'abcdefghij' } });
});

test('parseCourseVideos refuses wrong types and shapes', () => {
  bad(null);
  bad(42);
  bad([]);
  bad('not json');
  bad('[1,2]');
  bad({ ...GOOD, extra: 1 });
  bad({ ...GOOD, YT_ID: {} });
  bad({ ...GOOD, yt_ids: {} });
  bad({ ...GOOD, DRIVE: [] });
  bad({ ...GOOD, DRIVE: D1 });
  bad({ ...GOOD, DRIVE: { 1: 12345678901 } });
  bad({ ...GOOD, DRIVE: null });
  bad({ ...GOOD, VIDEO_BASE: 5 });
  bad(JSON.parse('{"__proto__": {"x": 1}, "DRIVE": {}}'));
  bad(JSON.parse('{"__proto__": {"x": 1}, "YT_IDS": {}}'));
});

test('parseCourseVideos refuses oversized input', () => {
  bad('{' + ' '.repeat(20001) + '}');
  const drive: Record<number, string> = {};
  for (let i = 1; i <= 500; i++) drive[i] = 'b'.repeat(80);
  bad({ VIDEO_BASE: '', DRIVE: drive });
  bad(JSON.stringify({ VIDEO_BASE: '', DRIVE: drive }));
});

test('parseCourseVideos VIDEO_BASE rules', () => {
  assert.ok(parseCourseVideos({ ...GOOD, VIDEO_BASE: 'https://cdn.example.com/videos/' }).ok);
  bad({ ...GOOD, VIDEO_BASE: 'http://cdn.example.com/videos/' });
  bad({ ...GOOD, VIDEO_BASE: 'https://cdn.example.com/videos' });
  bad({ ...GOOD, VIDEO_BASE: 'javascript:alert(1)//' });
  bad({ ...GOOD, VIDEO_BASE: 'data:text/html,x/' });
  bad({ ...GOOD, VIDEO_BASE: '//cdn.example.com/' });
  bad({ ...GOOD, VIDEO_BASE: 'https://user:pw@cdn.example.com/' });
  bad({ ...GOOD, VIDEO_BASE: 'https://cdn.example.com/a b/' });
  bad({ ...GOOD, VIDEO_BASE: 'https://cdn.example.com/"onload="/' });
  bad({ ...GOOD, VIDEO_BASE: 'https://cdn.example.com/' + 'a'.repeat(200) + '/' });
});

test('videosFromDoc reads only a valid {json} document', () => {
  assert.deepEqual(videosFromDoc({ json: JSON.stringify(GOOD), at: 1 })?.DRIVE[1], D1);
  assert.deepEqual(videosFromDoc({ json: JSON.stringify({ ...GOOD, YT_IDS: { 1: 'AAAAAAAAAAA' } }), at: 1 }), GOOD);
  assert.equal(videosFromDoc(null), null);
  assert.equal(videosFromDoc({ json: 5 }), null);
  assert.equal(videosFromDoc({ json: '{"DRIVE":{"1":"bad"}}' }), null);
});

test('requestDoc has exactly name and email, capped like the rules', () => {
  assert.deepEqual(requestDoc('Rahim', 'r@example.com'), { name: 'Rahim', email: 'r@example.com' });
  const d = requestDoc('n'.repeat(300), 'e'.repeat(300));
  assert.deepEqual(Object.keys(d).sort(), ['email', 'name']);
  assert.equal(d.name.length, 100);
  assert.equal(d.email.length, 200);
  assert.equal(Array.from(requestDoc('😀'.repeat(150), '').name).length, 100);
  assert.deepEqual(requestDoc(undefined as unknown as string, undefined as unknown as string), { name: '', email: '' });
});

test('isAdminUid: nobody is admin while ADMIN_UID is empty', () => {
  assert.equal(isAdminUid('abc', ''), false);
  assert.equal(isAdminUid('', ''), false);
  assert.equal(isAdminUid(null, ''), false);
  assert.equal(isAdminUid('abc', 'abc'), true);
  assert.equal(isAdminUid('abd', 'abc'), false);
  assert.equal(isAdminUid('', 'abc'), false);
  if (!ADMIN_UID) assert.equal(isAdminUid('anything'), false);
});

test('the course fake is honoured only on test hosts', () => {
  assert.deepEqual([...COURSE_FAKE_HOSTS], [...FAKE_HOSTS]);
  const f = { status: 'granted' };
  for (const h of ['localhost', '127.0.0.1', 'livemcq.test']) assert.equal(activeCourseFake(h, f), f);
  for (const h of ['daihan054.github.io', 'evil.test', 'localhost.evil.com', '']) assert.equal(activeCourseFake(h, f), null);
  assert.equal(activeCourseFake('localhost', null), null);
  assert.equal(activeCourseFake('localhost', 'granted'), null);
});

test('mergeRequests joins requests and access, newest first', () => {
  const ts = (n: number) => ({ toMillis: () => n });
  const rows = mergeRequests(
    [
      { id: 'a', data: { name: 'A', email: 'a@x', at: ts(10) } },
      { id: 'b', data: { name: 'B', email: 5, at: ts(30) } },
    ],
    [
      { id: 'a', data: { at: ts(40) } },
      { id: 'c', data: { at: ts(20) } },
    ],
  );
  assert.deepEqual(rows, [
    { uid: 'b', name: 'B', email: '', at: 30, granted: false },
    { uid: 'c', name: '', email: '', at: 20, granted: true },
    { uid: 'a', name: 'A', email: 'a@x', at: 10, granted: true },
  ]);
});

function backend(docs: Record<string, Record<string, unknown>> = {}, user: { uid: string } | null = { uid: 'u1' }) {
  const calls: string[] = [];
  const written: Record<string, Record<string, unknown>> = {};
  const b: CourseBackend & { calls: string[]; written: typeof written } = {
    calls,
    written,
    user: async () => (user ? { uid: user.uid, name: 'User', email: 'u@x' } : null),
    get: async p => {
      calls.push('get:' + p.join('/'));
      return docs[p.join('/')] || null;
    },
    set: async (p, data) => {
      calls.push('set:' + p.join('/') + ':' + Object.keys(data).sort().join(','));
      written[p.join('/')] = data;
    },
    remove: async p => {
      calls.push('remove:' + p.join('/'));
    },
    list: async name => Object.entries(docs).filter(([k]) => k.startsWith(name + '/')).map(([k, data]) => ({ id: k.slice(name.length + 1), data })),
    localVideos: async () => null,
  };
  return b;
}

function client(b: CourseBackend, over: Partial<CourseDeps> = {}) {
  let state: CourseAccess = NO_ACCESS;
  const logs: string[] = [];
  const c = createCourseClient(
    { host: () => 'daihan054.github.io', rawFake: () => undefined, mode: () => 'static', adminUid: '', backend: () => b, log: w => logs.push(w), ...over },
    s => {
      state = s;
    },
    () => state,
  );
  return { c, logs, state: () => state };
}

test('client: signed out, none, requested, granted', async () => {
  let t = client(backend({}, null));
  await t.c.refresh();
  assert.equal(t.state().status, 'signed-out');

  t = client(backend());
  await t.c.refresh();
  assert.deepEqual(t.state(), { status: 'none', videos: null, isAdmin: false, uid: 'u1' });

  t = client(backend({ 'courseRequests/u1': { name: 'x' } }));
  await t.c.refresh();
  assert.equal(t.state().status, 'requested');

  const b = backend({ 'courseAccess/u1': { at: 1 }, 'private/courseVideos': { json: JSON.stringify(GOOD) } });
  t = client(b);
  await t.c.refresh();
  assert.equal(t.state().status, 'granted');
  assert.equal(t.state().videos?.DRIVE[2], D2);
  assert.ok(b.calls.includes('get:private/courseVideos'));
});

test('client: never reads the video list without access, and errors give none', async () => {
  const b = backend({ 'private/courseVideos': { json: JSON.stringify(GOOD) } });
  const t = client(b);
  await t.c.refresh();
  assert.equal(t.state().videos, null);
  assert.ok(!b.calls.includes('get:private/courseVideos'));

  const failing = { ...backend(), user: async () => Promise.reject(new Error('offline')) };
  const f = client(failing);
  await f.c.refresh();
  assert.deepEqual(f.state(), { status: 'none', videos: null, isAdmin: false });
  assert.deepEqual(f.logs, ['course access']);
});

test('client: admin rights need a matching non-empty ADMIN_UID', async () => {
  const b = backend({ 'courseRequests/u2': { name: 'Two', email: 't@x', at: 5 } });
  const t = client(b);
  await t.c.refresh();
  assert.equal(t.state().isAdmin, false);
  await assert.rejects(t.c.listRequests(), /not admin/);
  await assert.rejects(t.c.setGranted('u2', true), /not admin/);
  await assert.rejects(t.c.saveVideos(GOOD), /not admin/);
  assert.ok(!b.calls.some(c => c.startsWith('set:') || c.startsWith('remove:')));

  const a = client(b, { adminUid: 'u1' });
  await a.c.refresh();
  assert.equal(a.state().isAdmin, true);
  assert.equal(a.state().status, 'granted');
  assert.deepEqual((await a.c.listRequests()).map(r => r.uid), ['u2']);
  await a.c.setGranted('u2', true);
  await a.c.setGranted('u2', false);
  await assert.rejects(a.c.setGranted('bad/uid', true), /bad uid/);
  assert.equal(await a.c.saveVideos(JSON.stringify(GOOD)), 3);
  await assert.rejects(a.c.saveVideos({ ...GOOD, DRIVE: { 1: 'x' } }), /DRIVE/);
  assert.equal(await a.c.saveVideos(JSON.stringify({ ...GOOD, YT_IDS: { 1: 'AAAAAAAAAAA' } })), 3);
  assert.deepEqual(JSON.parse(b.written['private/courseVideos'].json as string), GOOD);
  assert.deepEqual(b.calls.filter(c => !c.startsWith('get:')), ['set:courseAccess/u2:', 'remove:courseAccess/u2', 'set:private/courseVideos:json', 'set:private/courseVideos:json']);
});

test('client: request and cancel write the own request document', async () => {
  const b = backend();
  const t = client(b);
  await t.c.refresh();
  await t.c.request();
  assert.equal(t.state().status, 'requested');
  await t.c.cancel();
  assert.equal(t.state().status, 'none');
  assert.deepEqual(b.calls.filter(c => !c.startsWith('get:')), ['set:courseRequests/u1:email,name', 'remove:courseRequests/u1']);
  const local = client(b, { mode: () => 'local' });
  await assert.rejects(local.c.request(), /local/);
});

test('client: a request needs the Google email that the rules compare with the token', async () => {
  for (const email of ['', 'x'.repeat(190) + '@example.com']) {
    const b = { ...backend(), user: async () => ({ uid: 'u1', name: 'User', email }) };
    const t = client(b);
    await assert.rejects(t.c.request(), /email/);
    assert.ok(!b.calls.some(c => c.startsWith('set:courseRequests')));
  }
});

test('client: local mode is granted only with a valid list from serve.py', async () => {
  let t = client(backend(), { mode: () => 'local' });
  await t.c.refresh();
  assert.deepEqual(t.state(), { status: 'none', videos: null, isAdmin: false, local: true });

  t = client({ ...backend(), localVideos: async () => GOOD }, { mode: () => 'local' });
  await t.c.refresh();
  assert.equal(t.state().status, 'granted');
  assert.equal(t.state().local, true);

  t = client({ ...backend(), localVideos: async () => ({ DRIVE: { 1: '<script>' } }) }, { mode: () => 'local' });
  await t.c.refresh();
  assert.equal(t.state().status, 'none');

  t = client(backend(), { mode: () => null });
  await t.c.refresh();
  assert.equal(t.state().status, 'loading');
});

test('client: the fake replaces Firebase only on a test host', async () => {
  const fake: CourseFake = { status: 'granted', videos: GOOD, isAdmin: true, requests: [{ uid: 'u9', name: 'N', email: '', at: 1, granted: false }], calls: [] };
  const b = backend({}, null);
  const t = client(b, { host: () => 'livemcq.test', rawFake: () => fake });
  await t.c.refresh();
  assert.equal(t.state().status, 'granted');
  assert.equal(t.state().videos?.DRIVE[21], D21);
  await t.c.setGranted('u9', true);
  assert.equal(fake.requests?.[0].granted, true);
  assert.deepEqual(fake.calls, ['grant:u9']);
  assert.deepEqual(b.calls, []);

  const prod = client(b, { host: () => 'daihan054.github.io', rawFake: () => fake });
  await prod.c.refresh();
  assert.equal(prod.state().status, 'signed-out');
});
