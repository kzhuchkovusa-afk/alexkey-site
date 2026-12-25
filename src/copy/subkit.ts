/**
 * Emergency Sub Kit — the Meta ads landing (TZ «посадочная страница и лид-форма под Emergency Sub Kit», 25.12).
 * Company: GoCoding; the person: Konstantin Zhuchkov, Managing Director. Plain American English, texts from the TZ.
 * One page, one action: no menu, no links to other sections.
 */
export const subKit = {
  seo: {
    title: 'Free Emergency Sub Kit for kids’ coding centers — GoCoding',
    description:
      'Your coding teacher calls out and class starts in two hours. Get one complete coding class, written for a staff member who has never taught coding. Free.',
  },
  company: 'GoCoding',

  hero: {
    eyebrow: 'For owners of kids’ coding and enrichment centers',
    h1: 'Your coding teacher calls out. Class starts in two hours.',
    lead: 'Get the free Emergency Sub Kit: one complete coding class, written for a staff member who has never taught coding.',
    button: 'Send me the kit',
    note: 'Free. No credit card. We won’t call you unless you book a call.',
    imageCaption: 'A real page from the lesson. Tap to see it full size.',
  },

  inside: {
    title: 'What’s in the kit',
    items: [
      'One full coding lesson with a minute-by-minute plan',
      'A one-page Sub Sheet: what to say in the first five minutes',
      'A Fix-It Page for common tech problems',
      'Two ready messages for parents',
      'The One-Teacher Risk Check: 10 quick questions',
    ],
    note: 'You need one laptop or tablet per student.',
  },

  how: {
    title: 'How it works',
    steps: ['Pick your age group.', 'Get the kit by email.', 'Put it in a folder. Open it on the day you need it.'],
  },

  form: {
    title: 'Where should we send your kit?',
    firstName: 'First name',
    email: 'Email',
    role: {
      legend: 'What best describes you?',
      options: ['Owner', 'Director or manager', 'Teacher', 'Parent'],
    },
    teacher: {
      legend: 'Who teaches coding at your center now?',
      options: ['One teacher', 'I teach it myself', 'Two or more teachers', 'We don’t teach coding yet'],
    },
    age: {
      legend: 'Age group for your kit',
      options: ['7–8', '9–10', '11+'],
    },
    submit: 'Send me the kit',
    consent: 'By sending this form, you agree to get the kit and a few follow-up emails from GoCoding. Unsubscribe anytime.',
    privacy: 'Privacy Policy',
    parent: { text: 'This kit is for centers. For kids’ classes, visit', link: 'gocoding.tech', href: 'https://gocoding.tech' },
    errors: {
      firstName: 'Enter your first name.',
      choose: 'Choose one.',
    },
  },

  about: {
    title: 'Who made this',
    // TZ: "One question came up again and again" — Konstantin to confirm. The network figure — the one confirmed on
    // the rest of the site (48 → 158 locations), instead of the TZ's "48 to 150+ cities" that waits for confirmation.
    text: 'Hi, I’m Konstantin Zhuchkov, Managing Director at GoCoding. I led franchise development while a kids’ coding network grew from 48 to 158 locations. One question came up again and again: what happens to the class when the teacher is gone? This kit is our answer for one day.',
    signature: 'Konstantin Zhuchkov · Managing Director, GoCoding',
  },

  call: {
    title: 'Want help fitting it to your center?',
    text: 'Book a free 15-minute setup call. Five minutes on your classes, five on the lesson, five on your questions. No sales pitch.',
    button: 'Book a free 15-minute setup call',
  },

  faqTitle: 'Questions',
  faq: [
    { q: 'Do I have to change my curriculum?', a: 'No. Keep it as a backup.' },
    { q: 'Can someone with no coding background teach it?', a: 'It’s written for that person. Read the first page and decide.' },
    {
      q: 'What’s the catch?',
      a: 'We license full programs to centers for $40 a month each. We hope you like the kit enough to look at them. If not, keep it anyway.',
    },
    { q: 'Will you call me?', a: 'Only if you book a call.' },
  ],
  repeat: 'Send me the kit',

  thanks: {
    title: 'Your kit is on its way.',
    download: 'Download it now',
    // Instant Form path (?src=form): the age is unknown — all three files.
    chooseAge: 'Download the kit for your age group:',
    ageLabel: (age: string) => `Ages ${age}`,
    callLead: 'Want us to fit it to your ages and laptops?',
    callButton: 'Book a free 15-minute setup call',
  },

  booked: {
    title: 'You’re booked.',
    text: 'Check your email for the invite. Before the call, have your class schedule and your laptops or tablets in mind — that’s what we’ll fit the lesson to.',
  },
};

export type SubKitAge = '7-8' | '9-10' | '11+';
/** Form value (with an en dash) → the files key. */
export const ageKey = (label: string): SubKitAge => label.replace('–', '-') as SubKitAge;
