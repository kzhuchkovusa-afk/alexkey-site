// node --test netlify/lib/subkit.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { capiLead, leadGroup, leadRecord } from './subkit.mjs';

test('groups follow the TZ: A, B, C, parent is not a lead', () => {
  assert.equal(leadGroup('Owner', 'One teacher'), 'A');
  assert.equal(leadGroup('Director or manager', 'I teach it myself'), 'A');
  assert.equal(leadGroup('Owner', 'Two or more teachers'), 'B');
  assert.equal(leadGroup('Director or manager', 'We don’t teach coding yet'), 'B');
  assert.equal(leadGroup('Teacher', 'One teacher'), 'C');
  assert.equal(leadGroup('Parent', 'One teacher'), null);
});

test('lead record: email normalized, parent → null', () => {
  const r = leadRecord({ first_name: ' Ann ', email: ' Ann@Center.COM ', role: 'Owner', teacher: 'One teacher', age: '9–10', lead_source: 'landing' }, '2026-12-26T10:00:00Z');
  assert.equal(r.email, 'ann@center.com');
  assert.equal(r.first_name, 'Ann');
  assert.equal(r.group, 'A');
  assert.equal(r.status, 'New');
  assert.equal(leadRecord({ role: 'Parent', email: 'x@y.z' }, ''), null);
});

test('CAPI Lead: hashed email, same event_id, website source', () => {
  const e = capiLead(
    { email: 'Ann@Center.com', first_name: 'Ann', role: 'Owner', teacher: 'One teacher', age: '7–8', event_id: 'abc-123', fbc: 'fb.1.1.x', fbp: 'fb.1.2.y' },
    { createdAt: '2026-12-26T10:00:00Z', ip: '1.2.3.4', userAgent: 'UA', siteUrl: 'https://alexkey.tech' },
  );
  assert.equal(e.event_name, 'Lead');
  assert.equal(e.event_id, 'abc-123');
  assert.equal(e.action_source, 'website');
  assert.equal(e.event_source_url, 'https://alexkey.tech/sub-kit');
  assert.equal(e.event_time, 1798279200);
  assert.equal(e.user_data.em[0], createHash('sha256').update('ann@center.com').digest('hex'));
  assert.equal(e.user_data.fn[0], createHash('sha256').update('ann').digest('hex'));
  assert.equal(e.user_data.client_ip_address, '1.2.3.4');
  assert.equal(e.user_data.fbc, 'fb.1.1.x');
  assert.equal(e.custom_data.lead_group, 'A');
});
