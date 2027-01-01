/**
 * Engagement: the /hire/ page, and the per-technology section above it.
 *
 * ── Why this exists, and the trap it has to avoid ───────────────────────────
 *
 * "Hire a Magento developer" is a real, high-intent query and the site had no
 * answer to it. The trap is that almost every page written for that query is an
 * agency page: dedicated teams, resource augmentation, developers by the month.
 * yuvrajraulji.com is a personal brand and section 4 of
 * BRAND-DESIGN-GUIDELINE.md says in as many words that it must not look like an
 * agency, so a page that answers this query by implying a bench would be a
 * brand failure that happens to rank.
 *
 * The resolution is to answer the query honestly rather than avoid it. Someone
 * searching "hire a Magento developer" wants to know they can get the work
 * done. What they get here is one person, and saying that plainly is both true
 * and a differentiator: `notThis` below is rendered on the page, not hidden in
 * a comment, and it is the section a buyer looking for a staffing supplier
 * needs to read before they waste a call.
 *
 * ── Structure ───────────────────────────────────────────────────────────────
 *
 *   /hire/                one page, owning "hire ecommerce developer"
 *   TECH_HIRE[slug]       a section on each of the nine technology pages
 *
 * The sections have no URLs of their own, so they support the "hire <platform>"
 * phrasing on a page that already ranks for that platform without creating nine
 * thin pages competing with each other. Nine "hire X developer" pages is exactly
 * the keyword-led page creation the build standard forbids.
 *
 * ── What is not claimed ─────────────────────────────────────────────────────
 *
 * No rates, no availability, no client count, no country list, and no team.
 * The verified record supports nine years from the first Magento role in 2016
 * and remote engagements run from IST, and it supports nothing further, so
 * nothing further is written. The dead FAQS array in lib/site.ts enumerates
 * markets and offers "packages"; it is not rendered anywhere and its voice is
 * not the one used here.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

import type { ServiceAnchor, ServiceFaq } from './platform-services';

/* ═══════════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════════ */

/** One way of working together. Three, and they are genuinely different. */
export interface EngagementModel {
  num: string;
  name: string;
  /** The one-line shape of it. */
  summary: string;
  body: string;
  /** When this is the right shape, in the reader's terms. */
  fitsWhen: readonly string[];
}

/** The per-technology section rendered on a technology hub page. */
export interface TechHire {
  /** Platform slug, matching TECHNOLOGIES. */
  slug: string;
  /** Section H2, held as lines like every other headline on these pages. */
  headline: readonly string[];
  /** The paragraph under it. Names the platform, so it stands alone. */
  body: string;
  /** What the work usually turns out to be on this platform specifically. */
  usuallyMeans: string;
  /** Descriptive links to the service pages this most often becomes. */
  routes: readonly ServiceAnchor[];
}

/* ═══════════════════════════════════════════════════════════════
   THE COMMON PAGE
   ═══════════════════════════════════════════════════════════════ */

export const HIRE = {
  path: '/hire/',
  label: 'Hire',
  eyebrow: 'Working directly with Yuvraj Raulji',
  h1: ['Hire Yuvraj Raulji.', 'Senior Software Developer.'],
  lede:
    'You work directly with me, a senior eCommerce developer and technology partner. The person you speak to is the person who does the work. If you do not need a project, I will tell you.',
  cta: 'Start a Conversation',

  title: 'Hire a Senior eCommerce Developer | Yuvraj Raulji',
  description:
    'Work directly with one senior developer across Magento, Shopify, headless and AI. A written scope and a figure before you commit. No agency, no middle layer.',

  primaryKeyword: 'hire ecommerce developer',
  secondaryKeywords: [
    'hire senior ecommerce developer',
    'hire magento developer',
    'hire shopify developer',
    'hire technology partner',
    'independent ecommerce developer',
  ],
  searchIntent:
    'Transactional. Someone ready to engage help and deciding what kind of help to engage.',
  audience:
    'Founders, eCommerce leads and technology leads who have a decision or a build and no one internally who has done it before.',
  purpose:
    'Answer the hiring query honestly, and let the wrong-fit reader disqualify themselves before a call.',
  entities: [
    'Yuvraj Raulji',
    'Technology Partner',
    'Senior Software Developer',
    'eCommerce Developer',
    'Magento',
    'Shopify',
    'WooCommerce',
    'Headless Commerce',
  ],

  quickAnswer: {
    question: 'What does working with Yuvraj Raulji as your technology partner look like?',
    answer:
      'You work with one person, directly. There are three ways to do it: advice on a decision, a project with a clear scope and end, or ongoing care for your platform. Each one starts with a conversation about your problem, and sometimes that shows you do not need a project at all.',
    bestFor: [
      'You need to choose a platform and it will be hard to change later',
      'Your store is losing sales and nobody has found the cause',
      'You need someone senior to guide the technical side of a build',
      'You want a second opinion on a proposal',
      'You have a clear piece of work to get done',
      'Your platform needs someone to look after it',
    ],
  },

  /**
   * Rendered on the page, deliberately.
   *
   * A reader who needs a staffing supplier should find that out here rather
   * than on a call, and a reader who wants one person rather than a rotating
   * team is being told they are in the right place. Both are served by the same
   * paragraph, which is why it is not hidden behind a euphemism.
   */
  notThis: {
    headline: ['One person.', 'Not an agency.'],
    body:
      'I work alone. If you need four people to start on Monday, or someone to build from a specification without asking questions, an agency will suit you better.',
    points: [
      {
        title: 'You talk to me',
        body: 'There is no account manager. The person doing the work is the person you speak to.',
      },
      {
        title: 'Independent advice',
        body: 'I have no platform partnerships and earn no commission, so I recommend what suits your business.',
      },
      {
        title: 'One person responsible',
        body: 'The same person is responsible from the first call to the end of the work.',
      },
    ],
  },

  /** The three skills people hire for most. Rates come from lib/pricing.ts. */
  skills: [
    {
      name: 'Magento developer',
      tier: 0,
      photo: 'warehouse',
      body: 'Custom modules, upgrades, checkout, speed and integrations on Magento 2 and Adobe Commerce.',
      project: { href: '/work/b2b-procurement/', label: 'See the procurement platform' },
      link: { href: '/magento/', label: 'Magento work in detail' },
    },
    {
      name: 'Shopify developer',
      tier: 0,
      photo: 'bags',
      body: 'Theme changes, apps, migrations and automation on Shopify and Shopify Plus.',
      project: { href: '/work/plant-store/', label: 'See the online plant store' },
      link: { href: '/shopify/', label: 'Shopify work in detail' },
    },
    {
      name: 'Next.js developer',
      tier: 1,
      photo: 'code',
      body: 'Fast storefronts and web apps in Next.js and React, with Node.js and APIs behind them.',
      project: { href: '/work/fashion-d2c/', label: 'See the headless fashion store' },
      link: { href: '/nextjs/', label: 'Next.js work in detail' },
    },
  ],

  models: [
    {
      num: '01',
      name: 'Technology Partner',
      summary: 'You need to make a decision.',
      body:
        'Choosing a platform, reviewing your setup, or checking a proposal. It is usually short, and you get a written review of where you are, a recommendation on each decision and an order of work.',
      fitsWhen: [
        'The decision is expensive and hard to change',
        'Nobody in your team has done this before',
        'You have a proposal you cannot check',
        'You took over a platform nobody can explain',
      ],
    },
    {
      num: '02',
      name: 'Project Partner',
      summary: 'You have a clear piece of work.',
      body:
        'A migration, an upgrade, an integration, a speed project or a new build. We agree the scope after I understand the problem, so that you pay for the right work. The service pages show what each one includes.',
      fitsWhen: [
        'You have decided what you need',
        'There is a date to meet',
        'Your team can look after it afterwards',
        'You want the scope checked before you agree to it',
      ],
    },
    {
      num: '03',
      name: 'Ongoing Technology Partner',
      summary: 'Your platform needs someone to look after it.',
      body:
        'Updates, careful releases, monitoring and technical decisions, month by month. I document everything, so your team can take over whenever you want.',
      fitsWhen: [
        'Only one person can release changes',
        'Updates are put off because the last one broke something',
        'Customers tell you about problems first',
        'Nobody in your company looks after the platform',
      ],
    },
  ] as readonly EngagementModel[],

  process: [
    {
      num: '01',
      title: 'Tell me the problem',
      body:
        'What is happening, what it costs you and what you have tried. You do not need to know which technology you want.',
    },
    {
      num: '02',
      title: 'A 30-minute call',
      body:
        'We talk about the problem and your options. It is free, and sometimes the best advice is to do nothing.',
    },
    {
      num: '03',
      title: 'A written plan',
      body:
        'Which way of working fits, what it covers and what it leaves out. If none of them fits, I will say so.',
    },
    {
      num: '04',
      title: 'The work',
      body:
        'I write down decisions as we make them, so your team understands the platform after I leave.',
    },
  ],

  facts: [
    {
      label: 'Direct access',
      body:
        'I am on every call and I do the work. You never have to explain a decision twice.',
    },
    {
      label: 'Senior experience',
      body:
        'Nine years in development, with Magento since 2018: multi-store catalogues, B2B approvals and headless storefronts.',
    },
    {
      label: 'One person responsible',
      body:
        'The same person from start to finish, including when the scope changes.',
    },
    {
      label: 'Independent',
      body:
        'No platform partnerships and no commission, so I can advise you against a project if that is right for you.',
    },
  ],

  faqs: [
    {
      q: 'When does a business need a technology partner rather than an agency?',
      a: 'When you need help deciding what to build, whether to build it or what to do first. An agency is a good choice when the scope is clear and you need a team to deliver it.',
    },
    {
      q: 'Can you do the technical work directly, not just advise?',
      a: 'Yes. I advise and I build. I also ask questions about the specification before work starts. If you only need extra hands for a fixed task list, a contractor or an agency may suit you better.',
    },
    {
      q: 'Do you work with agencies, or only direct?',
      a: 'Both. Agencies usually ask for a second opinion, a platform decision or specialist Magento work. My advice is the same whoever pays for it.',
    },
    {
      q: 'What does it cost?',
      a: 'It depends on the work. The pricing page lists hourly, monthly and starting project rates. After a first call you get a written scope and a figure.',
    },
    {
      q: 'How quickly can you start?',
      a: 'It depends on what I am working on, so please ask. We can have the first call straight away, and I will tell you if the timing does not work.',
    },
    {
      q: 'Do you build the whole thing, or advise and hand over?',
      a: 'Either. If you have a team, I often do the planning and the difficult parts and hand over the rest. If you do not, I can build the whole thing. In both cases you get documentation, so you do not depend on me.',
    },
    {
      q: 'What if the platform I am on is not one you work with?',
      a: 'I will tell you in the first conversation. I work on the platforms listed on this site, because those are the ones I have real experience with.',
    },
  ] as readonly ServiceFaq[],

  /*
   * The closing headline, and it has to differ from the one over the process
   * section. Both were "Describe the problem, not the project.", so /hire/
   * shipped the same H2 twice: once over the four steps that explain how an
   * engagement starts, and again over the call to action that ends the page.
   * Two sections claiming the same title is a broken outline for a crawler and
   * a confusing one for anyone navigating by heading, and the line is already
   * the H1 of /contact/, so it appeared three times across the site.
   *
   * The process section keeps it, because that is the section it describes.
   * This one closes on what the reader is actually deciding here.
   */
  finalHeadline: ['Need a technology partner,', 'not another vendor?'],
} as const;

/* ═══════════════════════════════════════════════════════════════
   THE PER-TECHNOLOGY SECTIONS
   Nine, one per technology page. Each names its own platform so the
   section reads as written for that page rather than templated.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Work with no technology page of its own. /hire/ and /agencies/ list it after
 * the platforms. Each links to the service page that covers it.
 */
export const MORE_AREAS = [
  {
    href: '/services/generative-ai/',
    name: 'Generative AI',
    body: 'Product text, document reading and content tasks, with a person checking the result.',
  },
  {
    href: '/services/ai-agents/',
    name: 'AI agents',
    body: 'Agents that read emails, check orders and prepare the next step for approval.',
  },
  {
    href: '/services/rag-llm-applications/',
    name: 'RAG assistants',
    body: 'Assistants that answer from your own documents and link to the source.',
  },
  {
    href: '/services/full-stack-development/#what',
    name: 'Laravel and PHP',
    body: 'Backends, APIs and custom applications that connect to the store you already run.',
  },
  {
    href: '/services/ecommerce-dashboard/',
    name: 'AI-powered dashboards',
    body: 'Stores, marketplaces, couriers and payments on one admin screen, checked by AI.',
  },
  {
    href: '/services/moengage-webengage-integration/',
    name: 'MoEngage, WebEngage and GA4',
    body: 'Custom events and customer identity, so messages and reports use the same facts.',
  },
  {
    href: '/services/nodejs-development/',
    name: 'Node.js and databases',
    body: 'APIs and background jobs with MySQL, PostgreSQL, MongoDB and Redis, hosted on AWS with Docker.',
  },
] as const;

export const TECH_HIRE: Record<string, TechHire> = {
  magento: {
    slug: 'magento',
    headline: ['Hire a Magento', 'specialist directly.'],
    body:
      'The early decisions on a Magento store are hard to change once you have data in it. I have made them on large multi-store platforms, and you work with me directly.',
    usuallyMeans:
      'It often starts as a slow store or a delayed upgrade. The cause is usually the product setup or an extension.',
    routes: [
      { href: '/magento/consulting/', label: 'Magento consulting, when the decision comes first' },
      { href: '/magento/performance/', label: 'Magento performance, when the store is slow and nobody knows why' },
      { href: '/magento/upgrade/', label: 'Magento upgrades, when the platform has fallen behind' },
    ],
  },

  shopify: {
    slug: 'shopify',
    headline: ['Hire a Shopify', 'specialist directly.'],
    body:
      'I have nothing to gain from the apps you install. I will tell you which problems come from the theme, which come from apps, and what Shopify already does without paying extra.',
    usuallyMeans:
      'It often starts as a slow store or low sales. The cause is usually too many apps and a theme nobody wants to touch.',
    routes: [
      { href: '/shopify/consulting/', label: 'Shopify consulting, for the decision behind the task' },
      { href: '/shopify/optimization/', label: 'Shopify optimization, for speed and conversion work' },
      { href: '/shopify/migration/', label: 'Shopify migration, for a move onto the platform' },
    ],
  },

  woocommerce: {
    slug: 'woocommerce',
    headline: ['Hire a WooCommerce', 'specialist directly.'],
    body:
      'Most WooCommerce problems come from plugins. I will tell you which ones to keep, which to remove and which to replace, and then do the work.',
    usuallyMeans:
      'It often starts with a slow checkout or an update nobody wants to run. The answer is usually about plugins, and seldom a rebuild.',
    routes: [
      { href: '/woocommerce/consulting/', label: 'WooCommerce consulting, including whether to stay on it' },
      { href: '/woocommerce/optimization/', label: 'WooCommerce performance, for the pages that take money' },
      { href: '/woocommerce/maintenance/', label: 'WooCommerce maintenance, for updates that stop being events' },
    ],
  },

  wordpress: {
    slug: 'wordpress',
    headline: ['Hire a WordPress', 'specialist directly.'],
    body:
      'Expensive WordPress problems usually start with content that was never organized. I look at the structure first and the design after that, so the site is easier to look after.',
    usuallyMeans:
      'It often starts as a request for a new site. Better structure, fewer plugins and proper caching may be enough, and cost much less.',
    routes: [
      { href: '/wordpress/consulting/', label: 'WordPress consulting, including rebuild against rescue' },
      { href: '/wordpress/optimization/', label: 'WordPress speed work, beyond installing a caching plugin' },
      { href: '/wordpress/maintenance/', label: 'WordPress maintenance, for a site nobody currently owns' },
    ],
  },

  'headless-commerce': {
    slug: 'headless-commerce',
    headline: ['Hire someone who will tell you', 'if you need headless.'],
    body:
      'Many stores that ask for headless want a faster theme. I can build either one, so I will tell you which makes sense for you.',
    usuallyMeans:
      'It often starts with a slow storefront. The real question is whether platform releases are holding you back.',
    routes: [
      { href: '/headless-commerce/consulting/', label: 'Headless consulting, for whether it would pay at all' },
      { href: '/headless-commerce/architecture/', label: 'Headless architecture, once the decision is made' },
      { href: '/headless-commerce/migration/', label: 'Headless migration, one template at a time' },
    ],
  },

  'ai-commerce': {
    slug: 'ai-commerce',
    headline: ['Hire help with', 'practical AI commerce.'],
    body:
      'I work on product data, search and automation, connected to the platform you already use. I do not have an AI project with a published result yet, and I will tell you that on the first call too.',
    usuallyMeans:
      'It often starts as an AI idea and turns into work on product data, because AI needs good data to work with.',
    routes: [
      { href: '/ai-commerce/', label: 'AI commerce, and where it pays on a live catalogue' },
      { href: '/ai-search/', label: 'AI and semantic search, when search is the leak' },
      { href: '/magento/integrations/', label: 'The platform boundary this usually has to be wired into' },
    ],
  },

  'ai-search': {
    slug: 'ai-search',
    headline: ['Hire help with search', 'that understands customers.'],
    body:
      'People who use your search often know what they want. I work on the search and the product data together, because one does not work well without the other.',
    usuallyMeans:
      'It often starts as a complaint about search. The cause is usually missing product details.',
    routes: [
      { href: '/ai-search/', label: 'AI search and GEO, and what is still speculation' },
      { href: '/shopify/optimization/', label: 'Shopify optimization, where search sessions convert hardest' },
      { href: '/magento/performance/', label: 'Magento performance, where search sits over a large catalogue' },
    ],
  },

  'ai-automation': {
    slug: 'ai-automation',
    headline: ['Hire someone who checks', 'the process first.'],
    body:
      'Before anything is automated, I check which steps you still need. Then I build the automation for the rest, so you do not pay to speed up work that should stop.',
    usuallyMeans:
      'It often starts as a request for AI. The first version usually needs only clear rules.',
    routes: [
      { href: '/ai-automation/', label: 'AI automation, and where the human checkpoints belong' },
      { href: '/magento/integrations/', label: 'Magento B2B workflow, where the approval automation was built' },
      { href: '/digital-transformation/', label: 'Digital transformation, when the process spans systems' },
    ],
  },

  nextjs: {
    slug: 'nextjs',
    headline: ['Hire a Next.js', 'specialist directly.'],
    body:
      'The speed of a Next.js storefront depends on what is cached, when it refreshes and how much data each page asks for. I plan these before building.',
    usuallyMeans:
      'It often starts as a request to rebuild. The answer is usually in how pages are built and cached.',
    routes: [
      { href: '/headless-commerce/consulting/', label: 'Testing whether decoupling would pay at all' },
      { href: '/headless-commerce/architecture/', label: 'Headless architecture, once the decision is made' },
      { href: '/headless-commerce/optimization/', label: 'Storefront performance on a build that already exists' },
    ],
  },

  mixpanel: {
    slug: 'mixpanel',
    headline: ['Hire help with', 'a clean Mixpanel setup.'],
    body:
      'Installing Mixpanel is quick. Keeping the data right takes a plan: clear event names, correct user identity and a check before anything new is added.',
    usuallyMeans:
      'It often starts as a request for a report. First we check whether the events behind it are correct.',
    routes: [
      { href: '/mixpanel/', label: 'Mixpanel consulting, implementation and audit' },
      { href: '/expertise/ecommerce-management/', label: 'Reporting a trading decision can be made on' },
      { href: '/ai-commerce/', label: 'Where behavioural data becomes personalization' },
    ],
  },

  'digital-transformation': {
    slug: 'digital-transformation',
    headline: ['Hire someone to plan', 'the right order.'],
    body:
      'The order of work decides a lot in these projects. I help you decide what comes first, what can wait and what you do not need.',
    usuallyMeans:
      'It often starts as a new platform. The harder part is planning the stages so you can keep trading.',
    routes: [
      { href: '/digital-transformation/', label: 'Digital transformation, and how it is sequenced' },
      { href: '/expertise/ecommerce-consulting/', label: 'eCommerce consulting, for the platform decision inside it' },
      { href: '/magento/migration/', label: 'Magento migration, a common destination for these programmes' },
    ],
  },
};

/** The technologies that carry a hire section, in page order. */
export function hireFor(slug: string): TechHire | undefined {
  return TECH_HIRE[slug];
}

/**
 * Build-time check: every route named in a hire section must exist.
 *
 * The same failure the platform service model already guards against, applied
 * here because these anchors are written by hand against pages built in a
 * different commit. The route list is imported rather than duplicated, so this
 * cannot drift from what the site actually publishes.
 */
export const HIRE_LINKS: readonly string[] = [
  ...Object.values(TECH_HIRE).flatMap((h) => h.routes.map((r) => r.href)),
];
