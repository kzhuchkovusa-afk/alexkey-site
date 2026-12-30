/**
 * /trial-lessons — five ready-to-teach trial lessons from GoCoding, given out right after the form.
 * `key` is the name of the file in the private store (netlify/lib/lessons.mjs): the site never holds the files or their
 * links. Page counts and contents checked against the files on 26.12.2026.
 */
export const trialLessons = {
  seo: {
    title: 'Free trial lessons: Minecraft, Python, Roblox, 3D and robotics',
    description:
      'Five ready-to-teach trial lessons for kids’ centers: slides, a script for the teacher and printed tasks. Free, right after a short form.',
  },
  eyebrow: 'For afterschool & tutoring centers',
  h1: 'Five trial lessons, ready to teach.',
  lead: 'Slides for the kids, a script for the teacher, tasks to print and a note for parents. We use these lessons at GoCoding to introduce kids to our courses.',
  heroNote: 'Free. The lessons open right after the form.',

  lessonsTitle: 'What you get',
  agesLabel: 'Ages',
  needsLabel: 'You need:',
  lessons: [
    {
      id: 'minecraft',
      name: 'Minecraft Education',
      ages: '7–8',
      topic: 'Make it rain chickens, print your name in the sky and build a skyscraper with code blocks.',
      needs: 'a computer or tablet per student with Minecraft Education.',
      files: [
        { key: 'minecraft-slides', label: 'Slides', note: '51 slides' },
        { key: 'minecraft-script', label: 'Teacher script', note: '13 pages' },
        { key: 'minecraft-tasks', label: 'Extra tasks', note: 'PDF' },
        { key: 'minecraft-homework', label: 'Homework', note: 'PDF' },
        { key: 'minecraft-parent-note', label: 'Note for parents', note: 'PDF' },
        { key: 'minecraft-parent-talk', label: 'What to tell parents after class', note: 'PDF' },
      ],
    },
    {
      id: 'python',
      name: 'Python',
      ages: '12+',
      topic: 'First lines of real code: print, input, variables and a survey the student writes.',
      needs: 'a computer per student with Python and VS Code.',
      files: [
        { key: 'python-slides', label: 'Slides', note: '14 slides' },
        { key: 'python-script', label: 'Teacher script', note: '13 pages' },
        { key: 'python-tasks', label: 'Crossword', note: 'PDF' },
        { key: 'python-parent-note', label: 'Note for parents', note: 'PDF' },
      ],
    },
    {
      id: 'roblox',
      name: 'Roblox Studio',
      ages: '11+',
      topic: 'Repair a broken game level: move platforms, fix a script and get past the wizard.',
      needs: 'a computer per student with Roblox Studio.',
      files: [
        { key: 'roblox-slides', label: 'Slides', note: '21 slides' },
        { key: 'roblox-script', label: 'Teacher script', note: '6 pages' },
        { key: 'roblox-level', label: 'Game level', note: 'opens in Roblox Studio' },
        { key: 'roblox-tasks', label: 'Tasks', note: 'PDF' },
        { key: 'roblox-questions', label: 'Lesson questions', note: 'PDF' },
        { key: 'roblox-parent-note', label: 'Note for parents', note: 'PDF' },
        { key: 'roblox-parent-talk', label: 'What to tell parents after class', note: 'PDF' },
      ],
    },
    {
      id: 'delightex',
      name: '3D worlds in Delightex',
      ages: '9–10',
      topic: 'Build and furnish a virtual room, then make a character talk with code blocks.',
      needs: 'a computer per student with a Delightex account.',
      files: [
        { key: 'delightex-slides', label: 'Slides', note: '49 slides' },
        { key: 'delightex-script', label: 'Teacher script', note: '14 pages' },
        { key: 'delightex-tasks', label: 'Tasks and questions', note: 'PDF' },
        { key: 'delightex-parent-note', label: 'Note for parents', note: 'PDF' },
        { key: 'delightex-parent-talk', label: 'What to tell parents after class', note: 'PDF' },
      ],
    },
    {
      id: 'robotics',
      name: 'Essential Robotics',
      ages: '9–10',
      topic: 'Build a Ferris wheel, add a motor and program it to spin.',
      // LEGO: sales ended June 30, 2026, app support until June 30, 2031 (education.lego.com/en-us/spike-update-2026, 26.12.2026)
      needs: 'LEGO Education SPIKE Essential sets and the SPIKE app. LEGO stopped selling the sets in June 2026, so this lesson is best if you already own them. The app is supported until June 30, 2031.',
      files: [
        { key: 'robotics-slides', label: 'Slides', note: '42 slides' },
        { key: 'robotics-script', label: 'Teacher script', note: '15 pages' },
        { key: 'robotics-tasks', label: 'Worksheet', note: 'PDF' },
        { key: 'robotics-parent-note', label: 'Note for parents', note: 'PDF' },
      ],
    },
  ],

  form: {
    title: 'Get all five lessons',
    firstName: 'First name',
    email: 'Email',
    phone: 'Phone number',
    website: 'Your center’s website (optional)',
    role: { legend: 'What best describes you?', options: ['Owner', 'Director or manager', 'Teacher'] },
    submit: 'Open the lessons',
    consent: 'By sending this form, you agree that GoCoding may email or call you about these lessons and our programs for kids’ centers.',
    privacy: 'Privacy Policy',
    parent: { text: 'Looking for a class for your child? Visit', link: 'gocoding.tech', href: 'https://gocoding.tech' },
    errors: {
      firstName: 'Enter your first name.',
      choose: 'Choose one.',
      form: 'Something is missing. Check your name, email, phone and role, then send the form again.',
      server: 'We could not save your request. Please send the form again in a minute.',
      access: 'Your access has ended or this is a new device. Send the form and the lessons open again.',
    },
  },

  ready: {
    title: 'Your lessons are ready.',
    text: 'Start with the teacher script: it goes slide by slide. Come back to this page in this browser for 30 days.',
    mailed: 'We also emailed you a link to these lessons. If you don’t see it, check your spam folder.',
    callLead: 'Want help choosing a lesson for your center?',
    callLabel: 'Book a free 15-minute call',
  },

  trademarks:
    'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft. LEGO, SPIKE, Roblox, Delightex and Python are trademarks of their owners, who do not sponsor or endorse these lessons.',
};
