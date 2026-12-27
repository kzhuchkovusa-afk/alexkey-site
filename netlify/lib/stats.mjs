// Visit counter: each page view is one empty blob whose key holds the whole record, so views never overwrite each
// other and a day is read with one listing. No cookies, no IP address, no browser string.
export const STORE = 'site-stats';

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|curl|wget|python|monitor/i;
const FORMS = ['trial-lessons', 'call', 'book', 'sub-kit'];
const clean = (v) => (typeof v === 'string' && /^[a-z0-9._-]{1,60}$/i.test(v) ? v.toLowerCase() : '');

/** Returns the key to save, or null when the request is not a visit to count. */
export function hitKey(text, { origin, host, agent, country, now = new Date(), id = crypto.randomUUID().slice(0, 8) }) {
  if (origin !== `https://${host}` || BOTS.test(agent ?? '') || text.length > 1000) return null;
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return null;
  }
  // Letters, digits, slashes and dashes only: our own page addresses.
  if (typeof body?.path !== 'string' || !/^\/[a-z0-9/_-]{0,120}$/i.test(body.path)) return null;
  if (body.form && !FORMS.includes(body.form)) return null;
  const iso = now.toISOString();
  const data = [body.path, clean(body.source), body.first === true ? '1' : '0', body.mobile === true ? 'phone' : 'computer', clean(country), body.form ?? ''];
  return `${iso.slice(0, 10)}/${iso.slice(11, 19)}|${data.map(encodeURIComponent).join('|')}|${id}`;
}

export function summarize(keys) {
  const report = { views: 0, visits: 0, leads: 0, pages: {}, sources: {}, countries: {}, devices: {}, forms: {} };
  const add = (group, name) => (report[group][name] = (report[group][name] ?? 0) + 1);
  for (const key of keys) {
    const [, path, source, first, device, country, form] = key.split('|').map(decodeURIComponent);
    if (form) {
      report.leads++;
      add('forms', form);
      continue;
    }
    report.views++;
    add('pages', path);
    if (first === '1') {
      report.visits++;
      add('sources', source || 'direct');
      add('countries', country || 'unknown');
      add('devices', device);
    }
  }
  return report;
}
