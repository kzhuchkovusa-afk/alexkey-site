// Trial lessons (/trial-lessons): the request, the 30-day access and the file delivery.
// The repository is public, so neither the files nor their links live here: both are in the Netlify Blobs store
// "trial-lessons" (manifest.json + the files). See docs/trial-lessons.md.
// The logic takes its stores as arguments — tested in netlify/lib/lessons.test.mjs.
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { lessonsMail } from './lessons-mail.mjs';

export const COOKIE = 'ak_lessons';
export const ACCESS_DAYS = 30;
export const ROLES = ['Owner', 'Director or manager', 'Teacher'];
const FORM_PAGE = '/trial-lessons';
const READY_PAGE = '/trial-lessons/ready';
const MAIL_PAUSE = 10 * 60e3; // one email to an address per 10 minutes: the form must not flood someone's mailbox

const sha256 = (v) => createHash('sha256').update(v).digest('hex');
const text = (v, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const redirect = (location, headers = {}) =>
  new Response(null, { status: 303, headers: { Location: location, 'Cache-Control': 'no-store', ...headers } });

/** The request as it is saved, or null when a field is missing or wrong. */
export function parseRequest(form) {
  const lead = {
    first_name: text(form.get('first_name'), 80),
    email: text(form.get('email'), 254).toLowerCase(),
    phone: text(form.get('phone'), 40),
    website: text(form.get('website')),
    role: text(form.get('role'), 40),
    source: text(form.get('source')),
  };
  if (!lead.first_name || !ROLES.includes(lead.role)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return null;
  if (lead.phone.replace(/\D/g, '').length < 10) return null; // the website is optional
  return lead;
}

/**
 * POST from the form. The lead is saved first; if it can't be saved, nothing is given out and the visitor is asked to
 * try again. Netlify Forms (notifications, the list in the panel) gets a copy and the visitor gets an email with a link:
 * a failure in either does not stop the lessons.
 */
export async function handleRequest(req, { leads, access, sendToForms, sendMail = null, now = Date.now() }) {
  let form;
  try {
    form = new URLSearchParams(await req.text());
  } catch {
    return redirect(`${FORM_PAGE}?error=form`);
  }
  if (text(form.get('bot-field'))) return redirect(FORM_PAGE);
  const lead = parseRequest(form);
  if (!lead) return redirect(`${FORM_PAGE}?error=form`);

  const token = randomBytes(24).toString('base64url');
  const createdAt = new Date(now).toISOString();
  try {
    await leads.setJSON(`${createdAt}-${randomUUID()}`, { ...lead, created_at: createdAt });
    // Only the hash is stored: the store alone does not open the files.
    await access.setJSON(sha256(token), { expires: now + ACCESS_DAYS * 864e5 });
  } catch (e) {
    console.error('trial-lessons: request not saved', e.message);
    return redirect(`${FORM_PAGE}?error=server`);
  }
  try {
    await sendToForms(lead);
  } catch (e) {
    console.error('trial-lessons: Netlify Forms copy failed', e.message);
  }
  let mailed = false;
  try {
    mailed = await mailLink(lead.email, new URL(`/api/lessons/open?t=${token}`, req.url).href, { access, sendMail, now });
  } catch (e) {
    console.error('trial-lessons: email not sent', e.code ?? e.name);
  }
  return redirect(mailed ? `${READY_PAGE}?mail=1` : READY_PAGE, { 'Set-Cookie': cookie(token, ACCESS_DAYS * 86400) });
}

const cookie = (token, seconds) =>
  `${COOKIE}=${token}; Path=/api/lessons; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Lax`;

async function mailLink(email, link, { access, sendMail, now }) {
  if (!sendMail) return false;
  const key = `mail-${sha256(email)}`;
  const last = await access.get(key, { type: 'json', consistency: 'strong' });
  if (last && now - last.sent < MAIL_PAUSE) return false;
  await sendMail(email, lessonsMail({ link, days: ACCESS_DAYS }));
  await access.setJSON(key, { sent: now });
  return true;
}

/** GET /api/lessons/open?t=<token>: the link from the email opens the lessons on this device until the same end date. */
export async function handleOpen(req, { access, now = Date.now() }) {
  const token = new URL(req.url).searchParams.get('t') ?? '';
  const grant = /^[\w-]{32}$/.test(token) ? await access.get(sha256(token), { type: 'json', consistency: 'strong' }) : null;
  if (!grant || !(grant.expires > now)) return redirect(`${FORM_PAGE}?error=access`);
  return redirect(READY_PAGE, {
    'Set-Cookie': cookie(token, Math.floor((grant.expires - now) / 1000)),
    'Referrer-Policy': 'no-referrer',
  });
}

const cookieOf = (req) =>
  (req.headers.get('cookie') ?? '')
    .split(/;\s*/)
    .find((c) => c.startsWith(`${COOKIE}=`))
    ?.slice(COOKIE.length + 1);

/** GET /api/lessons/file/<key>: only with the cookie from a saved request; otherwise back to the form. */
export async function handleFile(req, key, { files, access, now = Date.now() }) {
  const token = cookieOf(req);
  const grant = token ? await access.get(sha256(token), { type: 'json', consistency: 'strong' }) : null;
  if (!grant || grant.expires < now) return redirect(`${FORM_PAGE}?error=access`);

  const manifest = await files.get('manifest.json', { type: 'json' });
  const item = manifest && Object.hasOwn(manifest, key) ? manifest[key] : null;
  if (!item) return new Response('Not found', { status: 404 });
  if (item.url) return redirect(item.url, { 'Referrer-Policy': 'no-referrer' });

  const body = await files.get(item.blob, { type: 'stream' });
  if (!body) {
    console.error('trial-lessons: file missing in the store', key);
    return new Response('Not found', { status: 404 });
  }
  return new Response(body, {
    headers: {
      'Content-Type': item.type,
      'Content-Disposition': `${item.type === 'application/pdf' ? 'inline' : 'attachment'}; filename="${item.name}"`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
