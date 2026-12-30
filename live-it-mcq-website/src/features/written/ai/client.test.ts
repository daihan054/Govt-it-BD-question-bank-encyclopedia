/// <reference types="node" />
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AiError, type AiFake, type AiRequest, type AiReview } from '../../../lib/aiTypes';
import { activeFake, aiErrorCode, createAiClient, defaultConfig, mergeConfig, retryWait, type AiBackend, type AiDeps } from './client';
import type { AiRetry } from '../../../lib/aiTypes';

const REQ: AiRequest = { subject: 'Networks', question: 'What is TCP?', modelAnswer: 'A protocol.', fullMarks: 10, minutes: 12, pages: [{ mimeType: 'image/jpeg', data: 'AAAA' }] };
const REVIEW = { v: 1, marks: 7 } as unknown as AiReview;

function backend(over: Partial<AiBackend> = {}) {
  const calls: string[] = [];
  const b: AiBackend & { calls: string[] } = {
    calls,
    uid: async () => 'u1',
    readConfig: async () => ({ enabled: true }),
    generate: async (template, inputs) => {
      calls.push('generate:' + template + ':' + Object.keys(inputs).sort().join(','));
      return { text: '{"ok":1}', model: template };
    },
    ...over,
  };
  return b;
}

function deps(over: Partial<AiDeps> = {}, b: AiBackend = backend()): AiDeps & { logs: string[] } {
  const logs: string[] = [];
  return {
    logs,
    host: () => 'daihan054.github.io',
    rawFake: () => undefined,
    isLocal: () => false,
    online: () => true,
    siteKey: 'site-key',
    backend: () => b,
    parse: () => REVIEW,
    log: what => logs.push(what),
    wait: async () => {},
    ...over,
  };
}

const code = async (p: Promise<unknown>) => {
  try {
    await p;
  } catch (e) {
    assert.ok(e instanceof AiError, 'expected AiError, got ' + e);
    return e.code;
  }
  return 'resolved';
};

test('the fake is honoured only on test hosts', () => {
  const f = { signedIn: true };
  for (const h of ['localhost', '127.0.0.1', 'livemcq.test']) assert.equal(activeFake(h, f), f);
  for (const h of ['daihan054.github.io', 'livemcq.test.evil.com', 'evil.localhost', '', 'LOCALHOST.example']) assert.equal(activeFake(h, f), null);
  assert.equal(activeFake('localhost', null), null);
  assert.equal(activeFake('localhost', 'yes'), null);
});

test('a fake on a production host is ignored and Firebase is used', async () => {
  const fake: AiFake = { signedIn: true, reply: {}, calls: [] };
  const b = backend();
  const c = createAiClient(deps({ rawFake: () => fake }, b));
  assert.equal(c.aiSignedIn({ signedIn: false }), false);
  await c.runAiGrade(REQ);
  assert.deepEqual(fake.calls, []);
  assert.equal(b.calls.length, 1);
});

test('error mapping', () => {
  const fetchErr = (status: number, msg: string) => Object.assign(new Error(msg), { code: 'fetch-error', customErrorData: { status } });
  assert.equal(aiErrorCode(fetchErr(429, 'Resource has been exhausted')), 'quota');
  assert.equal(aiErrorCode(new Error('[429 ] RESOURCE_EXHAUSTED')), 'quota');
  assert.equal(aiErrorCode(fetchErr(503, 'Gemini Developer API is overloaded. Please try again later.')), 'busy');
  assert.equal(aiErrorCode(new Error('[503 ] UNAVAILABLE: The model is overloaded.')), 'busy');
  assert.equal(aiErrorCode(new Error('[14,"The service is currently unavailable."]')), 'busy');
  assert.equal(aiErrorCode(fetchErr(500, 'An internal error has occurred.')), 'busy');
  assert.equal(aiErrorCode(new Error('[504 ] DEADLINE_EXCEEDED')), 'busy');
  assert.equal(aiErrorCode(fetchErr(429, 'You exceeded your current quota. Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20, description: Generate content requests per day limit exceeded on Free Tier.')), 'daily_quota');
  assert.equal(aiErrorCode(new Error('[429 ] RESOURCE_EXHAUSTED: GenerateRequestsPerDayPerProjectPerModel-FreeTier')), 'daily_quota');
  assert.equal(aiErrorCode(fetchErr(429, 'GenerateRequestsPerMinutePerProjectPerModel-FreeTier')), 'quota');
  assert.equal(aiErrorCode(fetchErr(429, 'Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 5, description: Generate content requests per minute limit exceeded')), 'quota');
  assert.equal(aiErrorCode(fetchErr(401, 'Firebase App Check token is invalid.')), 'appcheck');
  assert.equal(aiErrorCode(Object.assign(new Error('AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'), { code: 'error' })), 'appcheck');
  assert.equal(aiErrorCode(fetchErr(401, 'Request had invalid authentication credentials.')), 'signed_out');
  assert.equal(aiErrorCode(fetchErr(403, 'The caller does not have permission')), 'signed_out');
  assert.equal(aiErrorCode(Object.assign(new Error('x'), { code: 'api-not-enabled' })), 'off');
  assert.equal(aiErrorCode(new TypeError('Failed to fetch')), 'network');
  assert.equal(aiErrorCode(Object.assign(new Error('Error fetching from https://x: NetworkError'), { code: 'error' })), 'network');
  assert.equal(aiErrorCode(Object.assign(new Error('blocked'), { code: 'response-error' })), 'bad_reply');
  assert.equal(aiErrorCode(new AiError('off')), 'off');
  const ac = new AbortController();
  ac.abort();
  assert.equal(aiErrorCode(Object.assign(new Error('aborted'), { name: 'AbortError' }), ac.signal), 'cancelled');
  assert.equal(aiErrorCode(Object.assign(new Error('Timeout has expired.'), { name: 'AbortError' })), 'network');
});

test('checks run in order: local, signed out, off, offline', async () => {
  assert.equal(await code(createAiClient(deps({ isLocal: () => true }, backend({ uid: async () => null }))).runAiGrade(REQ)), 'local');
  const offAndOut = backend({ uid: async () => null, readConfig: async () => ({ enabled: false }) });
  assert.equal(await code(createAiClient(deps({}, offAndOut)).runAiGrade(REQ)), 'signed_out');
  const off = backend({ readConfig: async () => ({ enabled: false }) });
  assert.equal(await code(createAiClient(deps({ online: () => false }, off)).runAiGrade(REQ)), 'off');
  const b = backend();
  assert.equal(await code(createAiClient(deps({ online: () => false }, b)).runAiGrade(REQ)), 'network');
  assert.deepEqual(b.calls, []);
});

test('a missing aiConfig document means off; an unreadable one is an error, never on', async () => {
  const missing = backend({ readConfig: async () => null });
  const c = createAiClient(deps({}, missing));
  assert.equal((await c.getAiConfig()).enabled, false);
  assert.equal(await code(c.runAiGrade(REQ)), 'off');
  assert.deepEqual(missing.calls, []);
  const down = backend({ readConfig: async () => Promise.reject(new Error('offline')) });
  const broken = createAiClient(deps({}, down));
  await assert.rejects(broken.getAiConfig());
  assert.equal(await code(broken.runAiGrade(REQ)), 'network');
  assert.deepEqual(down.calls, []);
});

test('no site key means off, whatever Firestore says', async () => {
  const b = backend({ readConfig: async () => ({ enabled: true }) });
  const c = createAiClient(deps({ siteKey: '' }, b));
  assert.equal((await c.getAiConfig()).enabled, false);
  assert.equal(await code(c.runAiGrade(REQ)), 'off');
  assert.deepEqual(b.calls, []);
});

test('a grading is one model call and nothing is counted per user', async () => {
  const ok = backend();
  assert.equal(await createAiClient(deps({}, ok)).runAiGrade(REQ), REVIEW);
  assert.deepEqual(ok.calls, ['generate:khata-grade-v1:fullMarks,minutes,modelAnswer,pages,question,subject']);

  const failed = backend({ generate: async () => Promise.reject(Object.assign(new Error('x'), { code: 'fetch-error', customErrorData: { status: 429 } })) });
  assert.equal(await code(createAiClient(deps({}, failed)).runAiGrade(REQ)), 'quota');
  assert.deepEqual(failed.calls, []);

  const bad = backend();
  const badDeps = deps({ parse: () => { throw new AiError('bad_reply'); } }, bad);
  assert.equal(await code(createAiClient(badDeps).runAiGrade(REQ)), 'bad_reply');
  assert.deepEqual(bad.calls, ['generate:khata-grade-v1:fullMarks,minutes,modelAnswer,pages,question,subject']);
});

test('a typed answer goes to the text template with a transcript', async () => {
  const b = backend();
  await createAiClient(deps({}, b)).runAiGrade({ ...REQ, pages: undefined, transcript: 'TCP is ...' });
  assert.equal(b.calls[0], 'generate:khata-grade-text-v1:fullMarks,minutes,modelAnswer,question,subject,transcript');
});

test('abort before the call gives cancelled and no request', async () => {
  const b = backend();
  const ac = new AbortController();
  ac.abort();
  assert.equal(await code(createAiClient(deps({}, b)).runAiGrade(REQ, ac.signal)), 'cancelled');
  assert.deepEqual(b.calls, []);
});

test('config: defaults, merge, type checks, cache, a failed read is not cached', async () => {
  assert.deepEqual(defaultConfig(''), { enabled: false, maxPages: 4, template: 'khata-grade-v1', textTemplate: 'khata-grade-text-v1', msg: '' });
  assert.equal(defaultConfig('k').enabled, false);
  const merged = mergeConfig(defaultConfig('k'), { enabled: false, limit: 3, maxPages: 'x', template: 'khata-grade-v2', textTemplate: '../x', msg: 'বন্ধ', extra: 1 });
  assert.deepEqual(merged, { enabled: false, maxPages: 4, template: 'khata-grade-v2', textTemplate: 'khata-grade-text-v1', msg: 'বন্ধ' });
  assert.deepEqual(mergeConfig(defaultConfig('k'), null), defaultConfig('k'));

  let reads = 0;
  const c = createAiClient(deps({}, backend({ readConfig: async () => (reads++, { maxPages: 5 }) })));
  assert.equal((await c.getAiConfig()).maxPages, 5);
  await c.getAiConfig();
  assert.equal(reads, 1);

  let fails = 0;
  const d = deps({}, backend({ readConfig: async () => (fails++, Promise.reject(new Error('offline'))) }));
  const c2 = createAiClient(d);
  await assert.rejects(c2.getAiConfig(), /offline/);
  await assert.rejects(c2.getAiConfig(), /offline/);
  assert.equal(fails, 2);
  assert.deepEqual(d.logs, ['ai config', 'ai config']);
});

test('the fake replaces sign-in, config and the call, but still parses', async () => {
  const fake: AiFake = { signedIn: true, reply: { marks: 7 }, calls: [] };
  const b = backend({ uid: async () => { throw new Error('firebase touched'); } });
  const parsed: string[] = [];
  const c = createAiClient(deps({ host: () => 'livemcq.test', rawFake: () => fake, siteKey: '', parse: (raw, _r, model) => (parsed.push(model + ' ' + raw), REVIEW) }, b));
  assert.equal(c.aiSignedIn({ signedIn: false }), true);
  assert.equal((await c.getAiConfig()).enabled, true);
  assert.equal(await c.runAiGrade(REQ), REVIEW);
  assert.deepEqual(parsed, ['fake:khata-grade-v1 {"marks":7}']);
  assert.deepEqual(fake.calls, [REQ]);
  assert.deepEqual(b.calls, []);

  fake.config = { enabled: false };
  assert.equal(await code(c.runAiGrade(REQ)), 'off');
  fake.config = { maxPages: 2 };
  fake.error = 'quota';
  assert.equal(await code(c.runAiGrade(REQ)), 'quota');
  fake.signedIn = false;
  assert.equal(await code(c.runAiGrade(REQ)), 'signed_out');
});

test('the fake delay can be cancelled', async () => {
  const fake: AiFake = { signedIn: true, reply: '{}', delayMs: 5000, calls: [] };
  const c = createAiClient(deps({ host: () => '127.0.0.1', rawFake: () => fake }));
  const ac = new AbortController();
  const p = code(c.runAiGrade(REQ, ac.signal));
  setTimeout(() => ac.abort(), 10);
  assert.equal(await p, 'cancelled');
});

test('retry waits: a busy model 3 tries, a per-minute limit once when Google asks for a short wait', () => {
  assert.equal(retryWait('busy', 1, ''), 3000);
  assert.equal(retryWait('busy', 2, ''), 8000);
  assert.equal(retryWait('busy', 3, ''), null);
  assert.equal(retryWait('quota', 1, 'Please retry in 12.34s.'), 13500);
  assert.equal(retryWait('quota', 1, '"retryDelay": "7s"'), 7500);
  assert.equal(retryWait('quota', 1, 'RESOURCE_EXHAUSTED'), 20500);
  assert.equal(retryWait('quota', 1, 'Please retry in 55s.'), null);
  assert.equal(retryWait('quota', 2, 'Please retry in 5s.'), null);
  for (const c of ['daily_quota', 'appcheck', 'network', 'bad_reply', 'signed_out', 'off'] as const) assert.equal(retryWait(c, 1, 'retry in 1s'), null);
});

test('a busy model is retried and the grading counted once; giving up counts nothing', async () => {
  const busy = () => Object.assign(new Error('[503 ] UNAVAILABLE: overloaded'), { code: 'fetch-error', customErrorData: { status: 503 } });
  let fails = 2;
  const b = backend();
  const ok = b.generate;
  b.generate = async (t, i, s) => (fails-- > 0 ? Promise.reject(busy()) : ok(t, i, s));
  const waits: number[] = [];
  const seen: AiRetry[] = [];
  const c = createAiClient(deps({ wait: async ms => { waits.push(ms); } }, b));
  assert.equal(await c.runAiGrade(REQ, undefined, r => seen.push(r)), REVIEW);
  assert.deepEqual(waits, [3000, 8000]);
  assert.deepEqual(seen.map(r => [r.code, r.attempt, r.max]), [['busy', 2, 3], ['busy', 3, 3]]);
  assert.equal(b.calls.length, 1);

  const never = backend({ generate: async () => Promise.reject(busy()) });
  assert.equal(await code(createAiClient(deps({}, never)).runAiGrade(REQ)), 'busy');
  assert.deepEqual(never.calls, []);

  const daily = backend({ generate: async () => Promise.reject(Object.assign(new Error('per day limit exceeded'), { code: 'fetch-error', customErrorData: { status: 429 } })) });
  const dw: number[] = [];
  assert.equal(await code(createAiClient(deps({ wait: async ms => { dw.push(ms); } }, daily)).runAiGrade(REQ)), 'daily_quota');
  assert.deepEqual(dw, []);
});

test('cancelling during a retry wait stops at once', async () => {
  const b = backend({ generate: async () => Promise.reject(Object.assign(new Error('overloaded'), { customErrorData: { status: 503 } })) });
  const c = createAiClient(deps({ wait: undefined }, b));
  const ac = new AbortController();
  const p = code(c.runAiGrade(REQ, ac.signal, () => setTimeout(() => ac.abort(), 5)));
  assert.equal(await p, 'cancelled');
});

test('the fake can fail a few times and then reply', async () => {
  const fake: AiFake = { signedIn: true, reply: { marks: 7 }, error: 'busy', failTimes: 1, retryMs: 0, calls: [] };
  const seen: AiRetry[] = [];
  const c = createAiClient(deps({ host: () => 'localhost', rawFake: () => fake, wait: undefined }));
  assert.equal(await c.runAiGrade(REQ, undefined, r => seen.push(r)), REVIEW);
  assert.deepEqual(seen.map(r => [r.code, r.attempt, r.waitMs]), [['busy', 2, 0]]);
  assert.equal(fake.calls?.length, 2);
});
