/**
 * Alex Key — единый конфиг сайта.
 *
 * Здесь всё, что по ТЗ v1.0 зависит от решений владельца и третьих сторон:
 *
 *   1. `decisions` — значения [решаешь ты]: домен, email, календарь, цены, гарантии,
 *      даты сезона, юрлицо оператора, Privacy/Terms и т. п.
 *      Пока значение — TODO(...), прод-сборка не проходит (scripts/check-config.mjs).
 *      В превью Netlify TODO-значения не показываются, локально — видны как [плейсхолдер].
 *
 *   2. `live` — флаги для пунктов [ждёт]: отзывы, «As seen in», цифры CODDY и т. д.
 *      false — пункт собран, но в публичных выкладках (прод и превью Netlify) скрыт;
 *              локально и на стенде под паролем (AK_PROTECTED_STAND=1) виден с пометкой.
 *      true  — [ждёт] снят: показываем везде, включая прод.
 *
 * Тексты страниц лежат в src/content/*.ts — правьте их там.
 */

/** Значение, которое должен задать владелец. Блокирует прод-сборку. */
export const TODO = (note: string): string => `TODO: ${note}`;

export const decisions = {
  /** Домен с https://, без слеша в конце. Варианты из ТЗ: alexkey.com, askalexkey.com, alexkey.co */
  siteUrl: 'https://alexkey.tech',

  /** Email в подвале и в Privacy. Формы в MVP нет — только ссылка mailto. */
  email: 'info@gocoding.tech',

  /**
   * Профили. Facebook — подвал и schema.org sameAs.
   * LinkedIn — под родным именем: в подвал не ставим; schema.org sameAs и /about (рядом с объяснением имени).
   */
  social: {
    facebook: 'https://www.facebook.com/alexkey0923/',
    linkedin: 'https://www.linkedin.com/in/kzhuchkov/',
  },

  /** GA4 Measurement ID, вида G-XXXXXXXXXX. Необязательный (25.12): пусто — GA4 не грузится, запуск не блокирует. */
  ga4Id: '',

  /**
   * Meta Pixel — реклама в Facebook и Instagram (решение 25.12). ID из Meta Events Manager, только цифры.
   * Необязательный: пусто — пикселя нет. События: PageView на всех страницах, Lead на /trial-lessons/ready, /book/thanks и /call/booked,
   * Contact — клик на демо-урок. С ID в Privacy появляется абзац о рекламных cookie.
   */
  metaPixelId: '1220322544000875',
  /** Подтверждение домена в Meta Business Manager: значение тега facebook-domain-verification. Пусто — тега нет. */
  metaDomainVerification: 'g6q803xrj6neqtne4gkd77x1a2kvwk',

  /** Сайт компании. Демо-урок с 26.12 — своя форма /trial-lessons (lib/links.ts → demoUrl). */
  companySite: 'https://profitforafterschool.com',

  /** Юрлицо оператора сайта — подвал, Privacy, Terms (ТЗ: ArgoPrep Center LLC, DBA GoCoding). */
  operator: {
    /** Строка в подвале после «© 2026 ·» (ТЗ: ArgoPrep Center LLC, DBA GoCoding — договоры, счета, оплата). */
    footerLine: 'ArgoPrep Center LLC (DBA GoCoding)',
    /** Полное наименование для Privacy и Terms. */
    legalName: 'ArgoPrep Center LLC (DBA GoCoding)',
    /** Почтовый адрес для Privacy и Terms. Пустая строка — без адреса, контакт — email. */
    address: '',
    /** Право, которое применяется в Terms (GoCoding — Brooklyn, NY). */
    governingLaw: 'the State of New York',
  },

  /**
   * «Last updated» в Privacy и Terms (YYYY-MM-DD). Тексты составлены без юриста по стандартной практике (решение 25.12):
   * при любой правке Privacy или Terms — обновить дату.
   */
  legalApprovedOn: '2026-12-29',

  /** Фото. Файлы кладём в src/assets/photos/. Дети — только со спины или с письменным согласием. */
  photos: {
    /** Портрет 4:5. Имя файла в src/assets/photos/. */
    portrait: 'portrait-brooklyn-4x5.jpg',
    /** Подпись под портретом: где и когда снято. Пустая строка — без подписи. */
    portraitCaption: '',
    /** Alt-текст портрета. */
    portraitAlt: 'Alex Key in Brooklyn, by the East River',
  },

  /**
   * Ссылки-подтверждения у фактов. Внешние ссылки и файлы /proof/ — под родным именем:
   * рядом с ними выводится NameNote (правило имени, ревью 24.10). Только /about и страницы услуг, не главная.
   */
  proofLinks: {
    /** CODDY 2018–2022 — профиль LinkedIn (под родным именем). */
    coddy: 'https://www.linkedin.com/in/kzhuchkov/',
    /** Сертификат IEEE Senior Member — файл в public/proof/. */
    ieee: '/proof/ieee-certificate.jpg',
    /** Страница AMA South Florida: должность «VP Technology». */
    ama: 'https://amasfl.org/konstantin-zhuchkov-director-of-ai-learning-systems/',
    /** Glonary Awards for Business Leaders 2025 — страница жюри. */
    glonary: 'https://glonaryawards.com/business_leaders/judges/konstantin-zhuchkov',
  },

  /** Цены. Программы — как на сайте компании [предложение]; услуги — [решаешь ты]. */
  prices: {
    programs: '$40',
    programsUnit: '/ month per program',
    /** Услуги — без цифры, как на главной (задача 08, 28.10). Под строкой — обоснование из priceRationale. */
    salesSystem: 'Priced after a 15-min call.',
    automation: 'Priced after a 15-min call.',
    marketing: 'Priced after a 15-min call.',
  },

  /** Обоснование цены (блок 10): от чего зависит цена услуги. */
  priceRationale: {
    /** Главная, строка про услуги — выводится целиком. */
    homeServices: 'Sales, automation and marketing: priced after a 15-min call.',
    /** Вариант из ТЗ, когда появится цифра: "Losing one family a month costs more than this system." */
    salesSystem: 'It depends on the size of your team and how many locations you run.',
    /** Вариант из ТЗ: "Costs less than a part-time admin — and works nights and weekends." */
    automation: 'It depends on the software you already use and how many steps we automate.',
    /** Вариант из ТЗ: "Less than one month of an agency retainer — and the system stays with you." */
    marketing: 'It depends on your area, your programs and the channels you already use.',
  },

  /**
   * Гарантии услуг (блок 9) на страницах услуг — необязательные (задача 08): пустая строка — плашки нет,
   * прод не блокирует. Программы — условия компании, уже в текстах. На главной гарантии услуг нет.
   */
  guarantees: {
    /** Вариант: "If it doesn't fit your center after the first session, you don't pay." */
    salesSystem: '',
    /** Вариант: "If it doesn't save your team time in the first 30 days, we keep adjusting it at no cost." */
    automation: '',
    marketing: '',
  },

  /**
   * Срочность (блок 12) страниц услуг — только правдивые даты сезона набора. Необязательные (задача 08):
   * пока строка пустая, строки срочности нет. На главной и на Programs вместо неё — firstTen.
   */
  urgency: {
    /** "Want a group running this term? Run the demo lesson by [date] — launch takes about 2 weeks." */
    programs: { date: '' },
    /** "Fix the trial before your next enrollment season — spring trials start in [month]." */
    salesSystem: { month: '' },
    /** "Set it up before [enrollment season] — the busiest weeks are the worst time to start." */
    automation: { season: '' },
    /** "Spring enrollment is decided in [months]. Start the plan by [date]." */
    marketing: { months: '', date: '' },
  },

  /** Ячейки таблицы сравнения (блок 5), помеченные на макете [confirm]. */
  compare: {
    coachCost: 'A monthly retainer',
    softwareCost: 'A monthly subscription, plus setup',
    franchiseWho: "You, by the franchisor's rules",
  },

  /**
   * Первые 10 партнёров (главная: строка под кнопками, блок 12, подпись финального призыва).
   * Обновляйте taken по мере набора. При taken >= total блок и все строки про места скрываются.
   */
  firstTen: {
    taken: 7,
    total: 10,
    included: [
      "Turnkey: we work with you until there's a result — not for a set number of calls.",
      'We launch your STEM program together — or improve the programs you already run.',
      'Help with your business model and automation, included.',
    ],
  },

  /**
   * Emergency Sub Kit — посадочная для рекламы Meta (ТЗ 25.12): /sub-kit, /sub-kit/thanks, /sub-kit/booked.
   * Страница от GoCoding, лицо — Konstantin Zhuchkov. За флагом live.subKit; включить можно, только когда здесь
   * заполнены files, lessonImage и address (check:config не пропустит).
   */
  subKit: {
    /** PDF набора по возрасту — public/downloads/sub-kit/…; пусто — файла ещё нет. */
    files: { '7-8': '', '9-10': '', '11+': '' } as Record<'7-8' | '9-10' | '11+', string>,
    /** Фото настоящей страницы урока для первого экрана — файл в src/assets/sub-kit/. */
    lessonImage: '',
    lessonImageAlt: 'A page from the Emergency Sub Kit lesson plan',
    /** Почтовый адрес компании — подвал посадочной и письма (закон CAN-SPAM). */
    address: '',
    /**
     * Запись на 15-минутный звонок: ссылка на календарь. В календаре — редирект после записи на
     * https://alexkey.tech/sub-kit/booked (событие Schedule). Пусто — кнопка ведёт на форму /call.
     */
    calendarUrl: '',
  },

  /** Книга No-Marketer Marketing: страница /book и /book/thanks (за флагом live.bookPage). PDF — в public/downloads/. */
  book: {
    /** Путь к PDF американской редакции, напр. '/downloads/….pdf'. */
    pdf: '/downloads/no-marketer-marketing-alex-key.pdf',
    /** Число страниц — FAQ «How long is it?». */
    pages: '224',
  },

  /** Главная → Where this comes from → Recognition. Каждая карточка ведёт на раздел /about. Флаги — в live. */
  recognition: {
    press: { title: 'In the press', text: 'CEO Today · TechBullion', href: '/about#press' },
    research: {
      title: 'Research',
      text: 'AI-Target Insight — a peer-reviewed paper on AI-assisted audience research (2025)',
      href: '/about#research',
    },
    awards: {
      title: 'Awards',
      mayor: 'Citation from the Office of the Mayor of New York City — for small-business achievement',
      growth: 'Growth Priorities national award — 2nd-degree laureate (2020), for interactive coding courses for kids',
      openWorld: 'Open World Leadership Program — delegate among education leaders (a U.S. Congress program)',
      href: '/about#awards',
    },
    education: {
      title: 'Education',
      text: 'Five degrees — IT, IT translation (English and French), information security management, product management and an MBA.',
      href: '/about#education',
    },
  },
};

/**
 * Пункты [ждёт]. false — скрыто в публичных выкладках, true — опубликовано.
 * Тексты этих пунктов — в src/content/*.ts рядом с местом вывода.
 */
export const live = {
  /** 8,600+ kids completed the Minecraft AI course — [ждёт: цифра CODDY] */
  coddyStudents: false,
  /** Конверсия пробных в CODDY 9% → 18% — [ждёт: разрешение CODDY] */
  coddyConversion: false,
  /** 2–3 отзыва владельцев школ CODDY — [ждёт: согласие авторов]. Данные пустые. */
  testimonialsCoddy: false,
  /** Главная → Recognition → In the press (решено 24.10) */
  pressHome: true,
  /** Recognition → Research: AI-Target Insight paper — главная и /about (решено 24.10) */
  research: true,
  /** Recognition → Awards: грамота офиса мэра Нью-Йорка — главная и /about с фото (решено 24.10) */
  awardMayor: true,
  /** Recognition → Awards: Growth Priorities 2020 — главная и /about (решено 24.10) */
  awardGrowth: true,
  /** Recognition → Awards: Open World, без года — главная и /about (решено 24.10) */
  awardOpenWorld: true,
  /** Recognition → Education: five degrees — главная и /about (решено 24.10) */
  education: true,
  /**
   * Страница /book с формой и /book/thanks (запуск — задача 04). Вместе с флагом — ссылки на /book:
   * полоса доказательств на главной, About → Research & writing, Marketing → карточка книги; абзац в Privacy.
   */
  bookPage: true,
  /** Посадочная Emergency Sub Kit (/sub-kit) — ждёт файлы набора, фото урока, адрес и ок Константина. */
  subKit: false,
  /** Главная: блок бонусов — PDF и таблиц пока нет */
  bonuses: false,
  /** Judge, AMA South Florida Marketing Awards — судейство подтверждено 24.10 */
  amaJudge: true,
  /** Jury member, Glonary Awards for Business Leaders 2025 (решено 24.10) */
  glonaryJury: true,
  /** Книга No-Marketer Marketing бонусом для партнёров — [ждёт: юрист] */
  bookBonus: false,
  /** Automation: чат-боты освободили 15–20 часов в неделю — [ждёт: разрешение и контекст] */
  caseChatbots: false,
  /** Automation: письма с AI — до 56% открытий на холодных лидах — [ждёт] */
  caseAiEmails: false,
  /** Marketing: AI-Target Insight — минус 39% стоимости лида — [ждёт: разрешение и контекст] */
  caseAiTargetInsight: false,
  /** Programs: 15-минутный звонок по запуску с Alex — «только если будешь его проводить» */
  launchCallBonus: false,
};

export type LiveFlag = keyof typeof live;
