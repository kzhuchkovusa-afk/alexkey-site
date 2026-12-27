import type { APIRoute, GetStaticPaths } from 'astro';
import { bookCard, homeCard, pageCard } from '../../lib/og';
import { home } from '../../copy/home';
import { offers } from '../../copy/services';
import { about } from '../../copy/about';
import { book } from '../../copy/book';
import { trialLessons } from '../../copy/trial-lessons';
import { lessonPages } from '../../copy/lesson-pages';
import { subKit } from '../../copy/subkit';
import { isOn } from '../../lib/env';
import { rubricLabel, visibleArticles } from '../../lib/articles';

/** One 1200 × 630 preview per page (TZ «Шаринг»). */
type Card =
  | { kind: 'home' }
  | { kind: 'book' }
  | { kind: 'page'; label: string; chip?: string; title: string; key?: string; byline?: boolean };

export const getStaticPaths: GetStaticPaths = async () => {
  const cards: Record<string, Card> = {
    home: { kind: 'home' },
    default: { kind: 'page', label: 'GoCoding for Business', title: home.solutionTitle },
    services: { kind: 'page', label: 'Services', title: home.solutionTitle },
    about: { kind: 'page', label: 'About', title: about.lead.split('. Now')[0] + '.', key: '48 to 158 locations' },
    playbook: { kind: 'page', label: 'Playbook', title: 'Short breakdowns you can apply in your center today.' },
    'trial-lessons': { kind: 'page', label: 'Free trial lessons', title: trialLessons.h1, key: 'ready to teach' },
    call: { kind: 'page', label: 'Book a 15-min call', title: "Let's see what will work in your center" },
    privacy: { kind: 'page', label: 'Privacy Policy', title: 'Privacy Policy' },
    terms: { kind: 'page', label: 'Terms of Use', title: 'Terms of Use' },
  };
  for (const l of lessonPages) cards[`lesson-${l.id}`] = { kind: 'page', label: 'Free trial lesson', title: l.h1 };
  if (isOn('bookPage')) cards.book = { kind: 'book' };
  if (isOn('subKit')) cards['sub-kit'] = { kind: 'page', label: 'Free Emergency Sub Kit', title: subKit.hero.h1, key: 'calls out' };
  for (const o of Object.values(offers)) {
    cards[o.page] = { kind: 'page', label: o.eyebrow, title: `${o.h1.before}${o.h1.key}${o.h1.after}`, key: o.h1.key };
  }
  for (const a of await visibleArticles()) {
    cards[`playbook-${a.id}`] = { kind: 'page', label: 'Playbook', chip: rubricLabel(a.data.rubric), title: a.data.title, key: a.data.highlight, byline: true };
  }
  return Object.entries(cards).map(([slug, card]) => ({ params: { slug }, props: { card } }));
};

export const GET: APIRoute = async ({ props }) => {
  const card = props.card as Card;
  const png =
    card.kind === 'home'
      ? await homeCard({ eyebrow: home.eyebrow, title: `${home.h1.before}${home.h1.key}${home.h1.after}`, key: home.h1.key })
      : card.kind === 'book'
        ? await bookCard({ eyebrow: book.eyebrow, title: book.h1, key: 'No-Marketer', subtitle: book.subtitle, cover: 'src/assets/book/cover-dark.png' })
        : await pageCard(card);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
