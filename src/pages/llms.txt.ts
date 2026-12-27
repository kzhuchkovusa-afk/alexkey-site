import type { APIRoute } from 'astro';
import { lessonPages } from '../copy/lesson-pages';
import { trialLessons } from '../copy/trial-lessons';
import { offers } from '../copy/services';
import { person } from '../copy/shared';
import { visibleArticles } from '../lib/articles';
import { decisions } from '../site.config';

/** llms.txt — a plain-text summary of the site for AI assistants, built from the same copy as the pages. */
export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).toString();
  const articles = (await visibleArticles()).filter((a) => !a.data.placeholder);
  const body = `# ${person.name}, GoCoding for Business

> ${offers.programs.seo.description} ${decisions.prices.programs} ${decisions.prices.programsUnit}, no contract.

For owners and directors of U.S. afterschool and tutoring centers. ${person.name} is ${person.byline} in ${person.city}.

## Free trial lessons
${trialLessons.lead} All five are free after a short form: ${url('/trial-lessons')}
${lessonPages.map((l) => `- [${l.h1}](${url(`/trial-lessons/${l.id}`)}): ${l.seo.description}`).join('\n')}

## Services
${Object.values(offers).map((o) => `- [${o.eyebrow}](${url(`/${o.page}`)}): ${o.seo.description}`).join('\n')}

## Articles
${articles.map((a) => `- [${a.data.title}](${url(`/playbook/${a.id}`)}): ${a.data.gist}`).join('\n')}

## More
- [About ${person.name}](${url('/about')})
- [Book a 15-minute call](${url('/call')})
- [GoCoding for Business: all programs and prices](${decisions.companySite}/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
