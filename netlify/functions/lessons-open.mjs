// GET /api/lessons/open?t=<token> — the link from the email. Logic: netlify/lib/lessons.mjs.
import { getStore } from '@netlify/blobs';
import { handleOpen } from '../lib/lessons.mjs';

export default (req) => handleOpen(req, { access: getStore('trial-lessons-access') });

export const config = {
  path: '/api/lessons/open',
  method: 'GET',
  rateLimit: { windowLimit: 30, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
