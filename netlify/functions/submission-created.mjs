// Netlify runs this after every verified form submission (event-triggered function: the submission is already
// stored in Netlify Forms — the lead is saved before anything else happens). Only the Sub Kit form is handled:
//   1. "Parent" — nothing (no lead, no event).
//   2. LEADS_WEBHOOK_URL — the lead goes to the lead base (Zapier / Make / Apps Script: upsert by email,
//      then the kit email and the follow-ups). A failure here never loses the lead: it stays in Netlify Forms.
//   3. META_PIXEL_ID + META_CAPI_TOKEN — the server-side Lead for Meta, same event_id as the browser's.
// Environment variables are set in Netlify → Project configuration → Environment variables.
import { capiLead, leadGroup, leadRecord } from '../lib/subkit.mjs';

const SITE = (process.env.URL || 'https://alexkey.tech').replace(/\/$/, '');
const GRAPH = process.env.META_GRAPH_VERSION || 'v23.0';

export const handler = async (event) => {
  let payload;
  try {
    payload = JSON.parse(event.body || '{}').payload;
  } catch {
    return { statusCode: 400, body: 'bad payload' };
  }
  if (!payload || payload.form_name !== 'sub-kit') return { statusCode: 200, body: 'skip' };

  const data = payload.data || {};
  if (!leadGroup(data.role, data.teacher)) return { statusCode: 200, body: 'parent — no lead' };
  const createdAt = payload.created_at || new Date().toISOString();
  const results = {};

  const webhook = process.env.LEADS_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadRecord(data, createdAt)),
      });
      results.webhook = res.status;
    } catch (e) {
      results.webhook = `error: ${e.message}`;
    }
  }

  const pixel = process.env.META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (pixel && token) {
    const body = {
      data: [capiLead(data, { createdAt, ip: data.ip, userAgent: data.user_agent, siteUrl: SITE })],
      ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
    };
    try {
      const res = await fetch(`https://graph.facebook.com/${GRAPH}/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      results.capi = res.status;
    } catch (e) {
      results.capi = `error: ${e.message}`;
    }
  }

  console.log('sub-kit lead', JSON.stringify({ group: leadGroup(data.role, data.teacher), ...results }));
  return { statusCode: 200, body: JSON.stringify(results) };
};
