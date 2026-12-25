import { decisions } from '../site.config';
import { callUrl } from './links';

/**
 * Sub Kit "Book a free 15-minute setup call": the calendar when decisions.subKit.calendarUrl is set (its redirect
 * after booking — /sub-kit/booked, the Schedule event), otherwise the /call request form with from=sub-kit-<place>
 * (/call/booked then sends Schedule too).
 */
export function subKitCallUrl(place: string): string {
  const cal = decisions.subKit.calendarUrl;
  if (!cal) return callUrl('sub-kit', place, 'programs');
  const url = new URL(cal);
  url.searchParams.set('utm_source', 'alexkey');
  url.searchParams.set('utm_medium', 'site');
  url.searchParams.set('utm_campaign', `sub-kit-${place}`);
  return url.toString();
}
