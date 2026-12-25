// Sub Kit leads (TZ 25.12): who counts, and what goes to Meta (Conversions API) and to the lead base.
// Pure functions — tested in netlify/lib/subkit.test.mjs.
import { createHash } from 'node:crypto';

const OWNER_ROLES = ['Owner', 'Director or manager'];
const ONE_PERSON = ['One teacher', 'I teach it myself'];

/** A — owner/director, coding rests on one person; B — owner/director otherwise; C — teacher; null — parent (no lead). */
export function leadGroup(role, teacher) {
  if (role === 'Parent') return null;
  if (OWNER_ROLES.includes(role)) return ONE_PERSON.includes(teacher) ? 'A' : 'B';
  if (role === 'Teacher') return 'C';
  return 'C';
}

const sha256 = (v) => createHash('sha256').update(v).digest('hex');
const norm = (v) => String(v ?? '').trim().toLowerCase();

/** The lead as it goes to the lead base (one card per email — the base upserts by `email`). */
export function leadRecord(data, createdAt) {
  const group = leadGroup(data.role, data.teacher);
  if (!group) return null;
  return {
    date: createdAt,
    source: data.lead_source || 'landing',
    first_name: String(data.first_name ?? '').trim(),
    email: norm(data.email),
    role: data.role,
    teacher: data.teacher,
    age: data.age,
    group,
    status: 'New',
    utm_source: data.utm_source || '',
    utm_medium: data.utm_medium || '',
    utm_campaign: data.utm_campaign || '',
    utm_content: data.utm_content || '',
    fbclid: data.fbclid || '',
    event_id: data.event_id || '',
  };
}

/** Conversions API event — the same name and event_id as the browser's Lead, so Meta counts it once. */
export function capiLead(data, { createdAt, ip, userAgent, siteUrl }) {
  const userData = {
    em: [sha256(norm(data.email))],
    ...(data.first_name ? { fn: [sha256(norm(data.first_name))] } : {}),
    ...(ip ? { client_ip_address: ip } : {}),
    ...(userAgent ? { client_user_agent: userAgent } : {}),
    ...(data.fbc ? { fbc: data.fbc } : {}),
    ...(data.fbp ? { fbp: data.fbp } : {}),
  };
  return {
    event_name: 'Lead',
    event_time: Math.floor(new Date(createdAt ?? Date.now()).getTime() / 1000),
    ...(data.event_id ? { event_id: data.event_id } : {}),
    action_source: 'website',
    event_source_url: `${siteUrl}/sub-kit`,
    user_data: userData,
    custom_data: { content_name: 'emergency-sub-kit', lead_group: leadGroup(data.role, data.teacher), age: data.age },
  };
}
