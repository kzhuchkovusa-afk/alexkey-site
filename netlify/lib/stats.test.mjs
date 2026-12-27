import assert from 'node:assert/strict';
import { test } from 'node:test';
import { hitKey, summarize } from './stats.mjs';

const ctx = { origin: 'https://alexkey.tech', host: 'alexkey.tech', agent: 'Mozilla/5.0', country: 'US' };
const hit = (body, over = {}) => hitKey(JSON.stringify(body), { ...ctx, ...over });

test('views, visits and leads are counted from the keys', () => {
  const r = summarize([
    hit({ path: '/', first: true, source: 'google.com', mobile: true }),
    hit({ path: '/trial-lessons/python', first: false }),
    hit({ path: '/trial-lessons/ready', form: 'trial-lessons' }),
  ]);
  assert.deepEqual([r.views, r.visits, r.leads], [2, 1, 1]);
  assert.deepEqual(r.sources, { 'google.com': 1 });
  assert.deepEqual(r.countries, { us: 1 });
  assert.deepEqual(r.forms, { 'trial-lessons': 1 });
});

test('bots, other sites, bad paths and unknown forms are ignored', () => {
  assert.equal(hit({ path: '/' }, { agent: 'Googlebot/2.1' }), null);
  assert.equal(hit({ path: '/' }, { origin: 'https://example.com' }), null);
  assert.equal(hit({ path: '/?email=a@b.c' }), null);
  assert.equal(hit({ path: '/', form: 'other' }), null);
  assert.equal(hitKey('not json', ctx), null);
  assert.equal(hit(null), null);
});

test('a source that could carry personal data is dropped', () => {
  assert.equal(summarize([hit({ path: '/', first: true, source: 'a@b.c' })]).sources.direct, 1);
});
