// node --test netlify/lib/lessons.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ACCESS_DAYS, COOKIE, handleFile, handleRequest } from './lessons.mjs';

const store = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { m, setJSON: async (k, v) => void m.set(k, v), get: async (k) => m.get(k) ?? null };
};
const good = { first_name: 'Ann', email: 'Ann@Example.com', phone: '(201) 555-0123', role: 'Owner', source: 'test' };
const post = (fields) =>
  new Request('https://x.test/api/lessons/request', { method: 'POST', body: new URLSearchParams(fields).toString() });
const deps = () => ({ leads: store(), access: store(), sent: [], async sendToForms(l) { this.sent.push(l); } });
const files = store({
  'manifest.json': {
    'py-tasks': { blob: 'py/tasks.pdf', name: 'tasks.pdf', type: 'application/pdf' },
    'py-slides': { url: 'https://slides.test/1' },
    gone: { blob: 'nope', name: 'x.pdf', type: 'application/pdf' },
  },
  'py/tasks.pdf': '%PDF',
});
const get = (cookie) => new Request('https://x.test/api/lessons/file/a', { headers: cookie ? { cookie } : {} });

async function granted(now) {
  const d = deps();
  const res = await handleRequest(post(good), { ...d, sendToForms: async (l) => d.sent.push(l), now });
  return { d, res, cookie: res.headers.get('set-cookie').split(';')[0] };
}

test('a good request is saved, copied to Forms and opens the lessons', async () => {
  const { d, res, cookie } = await granted(Date.now());
  assert.equal(res.status, 303);
  assert.equal(res.headers.get('location'), '/trial-lessons/ready');
  assert.equal([...d.leads.m.values()][0].email, 'ann@example.com');
  assert.equal(d.sent.length, 1);
  assert.equal(d.sent[0].phone, '(201) 555-0123');
  assert.equal(d.sent[0].website, '', 'the website may stay empty');
  assert.match(res.headers.get('set-cookie'), /HttpOnly; Secure; SameSite=Lax/);
  assert.ok(!JSON.stringify([...d.access.m]).includes(cookie.split('=')[1]), 'the token itself is not stored');
  const file = await handleFile(get(`a=1; ${cookie}`), 'py-tasks', { files, access: d.access });
  assert.equal(file.status, 200);
  assert.equal(await file.text(), '%PDF');
  const slides = await handleFile(get(cookie), 'py-slides', { files, access: d.access });
  assert.equal(slides.headers.get('location'), 'https://slides.test/1');
});

test('bad fields, a parent and a bot get nothing', async () => {
  for (const bad of [{ email: 'nope' }, { first_name: ' ' }, { role: 'Parent' }, { phone: '' }, { phone: '555-0123' }, { 'bot-field': 'x' }]) {
    const d = deps();
    const res = await handleRequest(post({ ...good, ...bad }), d);
    assert.equal(d.leads.m.size, 0);
    assert.equal(res.headers.get('set-cookie'), null);
    assert.match(res.headers.get('location'), /^\/trial-lessons(\?error=form)?$/);
  }
});

test('a lead that was not saved opens nothing; a failed Forms copy still does', async () => {
  const broken = { ...deps(), leads: { setJSON: async () => { throw new Error('down'); } } };
  const res = await handleRequest(post(good), broken);
  assert.equal(res.headers.get('location'), '/trial-lessons?error=server');
  assert.equal(res.headers.get('set-cookie'), null);
  const ok = await handleRequest(post(good), { ...deps(), sendToForms: async () => { throw new Error('down'); } });
  assert.equal(ok.headers.get('location'), '/trial-lessons/ready');
});

test('no cookie, a made-up cookie and an expired one go back to the form', async () => {
  const { d, cookie } = await granted(Date.now() - (ACCESS_DAYS + 1) * 864e5);
  for (const c of [null, `${COOKIE}=made-up`, cookie]) {
    const res = await handleFile(get(c), 'py-tasks', { files, access: d.access });
    assert.equal(res.headers.get('location'), '/trial-lessons?error=access');
  }
});

test('unknown keys and missing files are 404', async () => {
  const { d, cookie } = await granted(Date.now());
  for (const key of ['manifest.json', '__proto__', 'constructor', 'gone'])
    assert.equal((await handleFile(get(cookie), key, { files, access: d.access })).status, 404);
});
