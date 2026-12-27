// POST /api/hit — the visit counter. Logic: netlify/lib/stats.mjs. Read it with `npm run stats`.
import { getStore } from '@netlify/blobs';
import { hitKey, STORE } from '../lib/stats.mjs';

export default async (req, context) => {
  const key = hitKey(await req.text(), {
    origin: req.headers.get('origin'),
    host: new URL(req.url).host,
    agent: req.headers.get('user-agent'),
    country: context.geo?.country?.code,
  });
  // Previews write to their own store, so tests never mix with real visits.
  if (key) await getStore(context.deploy?.context === 'production' ? STORE : `${STORE}-preview`).set(key, '');
  return new Response(null, { status: 204 });
};

export const config = {
  path: '/api/hit',
  method: 'POST',
  rateLimit: { windowLimit: 60, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
