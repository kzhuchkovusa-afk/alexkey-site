/**
 * GA4 events from TZ «Функционал → Аналитика»:
 * demo_lesson_click, book_call_click (service), booking_completed, service_view,
 * article_read_75, outbound_programs.
 * Free book (task 03): free_book_click (links to /book), book_form_submit, book_prompt_copy, book_download.
 * Leads (25.12): generate_lead { form: 'book' | 'call' } on /book/thanks and /call/booked — the GA4 key event.
 * Meta Pixel (ads): PageView on every page (Base.astro), Lead on the same two pages, Contact on demo-lesson clicks.
 * Sub Kit landing (25.12): ViewContent on /sub-kit, Lead on /sub-kit/thanks with the form's event_id (the server sends
 * the same Lead through the Conversions API), KitDownload (custom) on a file click, Schedule when a call is booked.
 * GA4: generate_lead { form: 'sub-kit' }, kit_download, schedule_call.
 * Our own counter (scripts/counter.ts) works without GA4: page views and generate_lead.
 * Locally events are printed to the console instead of being sent.
 */

import { countLead } from './counter';

type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    __AK?: { ga: string | null; pixel: string | null; debug: boolean };
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(name: string, params: Params = {}): void {
  const cfg = window.__AK;
  if (cfg?.debug) console.info('[analytics]', name, params);
  if (cfg?.ga) window.gtag('event', name, params);
  if (name === 'generate_lead') countLead(String(params.form ?? ''));
}

/**
 * Meta Pixel event — sent only when the pixel is configured. Standard events by name; `custom` for our own
 * (KitDownload). `eventID` pairs the browser event with the server one (Conversions API) so Meta counts it once.
 */
export function trackAd(
  event: 'Lead' | 'Contact' | 'ViewContent' | 'Schedule' | 'KitDownload',
  params: Params = {},
  opts: { eventID?: string; custom?: boolean } = {},
): void {
  const cfg = window.__AK;
  if (cfg?.debug) console.info('[meta pixel]', event, params, opts.eventID ?? '');
  if (!cfg?.pixel || !window.fbq) return;
  const extra = opts.eventID ? [{ eventID: opts.eventID }] : [];
  window.fbq(opts.custom ? 'trackCustom' : 'track', event, params, ...extra);
}

/** Add a third-party script after the page is interactive, so it never competes with LCP. */
function loadLater(src: string): void {
  const inject = () => {
    const s = document.createElement('script');
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  };
  const idle = (cb: () => void) =>
    'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 3000 }) : setTimeout(cb, 1500);
  if (document.readyState === 'complete') idle(inject);
  else window.addEventListener('load', () => idle(inject), { once: true });
}

/** gtag.js — the gtag() queue is set up in Base.astro. */
export function loadGa(): void {
  const id = window.__AK?.ga;
  if (id) loadLater(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`);
}

/** fbevents.js — the fbq() queue with init and PageView is set up in Base.astro. */
export function loadPixel(): void {
  if (window.__AK?.pixel) loadLater('https://connect.facebook.net/en_US/fbevents.js');
}

/* ---------- UTM: keep the incoming label so the site's forms and the demo form see the entry ---------- */

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;
const STORE_KEY = 'ak_utm';
const TTL = 30 * 24 * 60 * 60 * 1000;

export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

/** Incoming UTM from the current URL (saved for 30 days), or the last saved one. */
export function incomingUtm(): Utm | null {
  const params = new URLSearchParams(location.search);
  const found: Utm = {};
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) found[k] = v.slice(0, 100);
  }
  try {
    if (Object.keys(found).length) {
      localStorage.setItem(STORE_KEY, JSON.stringify({ utm: found, ts: Date.now() }));
      return found;
    }
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const saved = JSON.parse(raw) as { utm: Utm; ts: number };
    return Date.now() - saved.ts < TTL ? saved.utm : null;
  } catch {
    return Object.keys(found).length ? found : null;
  }
}

/** "facebook.dm.post5" — the entry, compressed for utm_content on outbound links. */
export function entryLabel(utm: Utm | null): string | null {
  if (!utm?.utm_source) return null;
  return [utm.utm_source, utm.utm_medium, utm.utm_campaign]
    .filter(Boolean)
    .join('.')
    .replace(/[^\w.-]+/g, '-')
    .slice(0, 100);
}
