// POST /api/lessons/request — the /trial-lessons form. Logic: netlify/lib/lessons.mjs.
import { getStore } from '@netlify/blobs';
import { handleRequest } from '../lib/lessons.mjs';
import { mailer } from '../lib/lessons-mail.mjs';

export default (req) =>
  handleRequest(req, {
    leads: getStore('trial-lessons-leads'),
    access: getStore('trial-lessons-access'),
    sendMail: mailer(process.env),
    // Netlify Forms knows the form from the hidden copy on /trial-lessons.
    sendToForms: async (lead) => {
      const res = await fetch(new URL('/trial-lessons', req.url), {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'trial-lessons', ...lead }).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    },
  });

export const config = {
  path: '/api/lessons/request',
  method: 'POST',
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
