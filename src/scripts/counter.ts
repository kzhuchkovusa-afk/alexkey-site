/**
 * Our own visit counter (netlify/functions/hit.mjs), the same as on profitforafterschool.com. No cookies.
 * The owner's browser is skipped: open any page once with ?owner=1 (?owner=0 turns counting back on).
 */
const OWNER = 'ak_owner';

function send(data: Record<string, unknown>): void {
  try {
    const owner = new URLSearchParams(location.search).get('owner');
    if (owner === '1') localStorage.setItem(OWNER, '1');
    if (owner === '0') localStorage.removeItem(OWNER);
    if (localStorage.getItem(OWNER)) return;
  } catch {
    /* storage is blocked: count the visit as usual */
  }
  fetch('/api/hit', {
    method: 'POST',
    body: JSON.stringify({ path: location.pathname, mobile: window.innerWidth < 768, ...data }),
    keepalive: true,
  }).catch(() => {
    /* a lost count must not disturb the visitor */
  });
}

const bare = (host: string) => host.replace(/^www\./, '');

export function countView(): void {
  let from = '';
  try {
    from = bare(new URL(document.referrer).hostname);
  } catch {
    /* no referrer: a direct visit */
  }
  const first = from !== bare(location.hostname);
  const utm = new URLSearchParams(location.search).get('utm_source');
  send({ first, source: first ? utm || from : '' });
}

export function countLead(form: string): void {
  send({ form });
}
