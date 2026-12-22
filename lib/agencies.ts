/**
 * /agencies/
 *
 * ── Why this page exists ────────────────────────────────────────────────────
 *
 * The Sep 2026 business diagnosis found agencies to be the highest-fit audience
 * on the site and the only one with no page at all. They buy quickly, they buy
 * repeatedly, they need no persuading that commerce technology is hard, and
 * they are not comparing this against an agency, which is the comparison the
 * rest of the site loses on authority.
 *
 * It is also the one audience for whom being one named person is the product
 * rather than the limitation. An agency cannot subcontract to another agency
 * without introducing a competitor to its own client.
 *
 * ── The objection that has to be answered first ─────────────────────────────
 *
 * Every agency evaluating a technical partner is asking one question before any
 * other: will this person take my client? Nothing else on the page matters
 * until that is answered, so it is answered in the first sentence and again,
 * explicitly and in writing, in its own section.
 *
 * ── What this page must not become ──────────────────────────────────────────
 *
 * A services page. The rest of the site sells judgement to businesses; this
 * sells capacity and depth to a partner who already owns the relationship. The
 * voice is the same, the buyer is not, and the CTA is deliberately different:
 * "a project you have already won" rather than a consultation.
 */

export interface AgencyFaq {
  q: string;
  a: string;
}

export interface AgencyItem {
  title: string;
  body: string;
}

export const AGENCIES = {
  eyebrow: 'For agencies and studios',
  h1: ['Technical commerce partner.', 'Your client stays yours.'],
  lede:
    'You have won a project that needs Magento, headless or integration skills your team does not have. I do that part under your brand, with your project manager, and I agree in writing not to approach your client.',
  cta: 'Discuss a project you have won',
  title: 'Technical Commerce Partner for Agencies | Yuvraj Raulji',
  description:
    'eCommerce technology depth for agencies and studios: Magento, headless, integrations and performance, delivered behind your brand and never in front of it.',

  primaryKeyword: 'ecommerce technical partner for agencies',
  secondaryKeywords: [
    'white label magento partner',
    'magento white label development',
    'agency shopify technical partner',
    'headless commerce partner agency',
  ],
  searchIntent: 'Transactional. An agency with work in hand and a capability gap.',
  audience:
    'Agency owner or delivery lead at a digital, SEO, marketing or design studio that has won commerce work beyond its in-house technical depth.',
  purpose:
    'Own the agency partner channel, which is the highest-fit and fastest-converting audience on the site and the only one with no page.',
  entities: [
    'Magento 2',
    'Adobe Commerce',
    'Shopify Plus',
    'WooCommerce',
    'Headless Commerce',
    'Next.js',
    'ERP',
    'Core Web Vitals',
  ],

  quickAnswer: {
    question: 'What does a technical commerce partner do for an agency?',
    answer:
      'A technical commerce partner does the part of an eCommerce project that your team cannot staff, under your brand. You keep the client, the contract and the project management. I take care of the technical side: planning, migrations, integrations and performance.',
    bestFor: [
      'A project you have won that nobody in your team has done before',
      'A client on a platform your team does not know',
      'A build that needs technical planning before anyone writes code',
    ],
  },

  /* The objection, in writing, before anything else is asked of the reader. */
  commitments: [
    {
      title: 'I do not contact your client',
      body:
        'Not during the project and not after it. Everything goes through you, unless you invite me to a call. If your client contacts me directly, I tell you and send them back to you.',
    },
    {
      title: 'I do not pitch competing services',
      body:
        'I do not sell to your client. Any further work is yours to quote.',
    },
    {
      title: 'I work under your brand',
      body:
        'I use your process, your project management and your documents. On a call, I introduce myself the way you want.',
    },
    {
      title: 'I explain the decisions',
      body:
        'I write them in plain language that you can share with your client, so your team can answer questions without me.',
    },
  ] as readonly AgencyItem[],

  takesOn: [
    {
      title: 'Technical planning before the build',
      body:
        'What the client needs, how the data should be organised and how the systems connect. Settling this early is much cheaper than changing it later.',
    },
    {
      title: 'Migrations',
      body:
        'Between Magento, Shopify and WooCommerce, in any direction. That includes products, customers, orders, redirects and a written plan for going back.',
    },
    {
      title: 'Integrations',
      body:
        'ERP, PIM, CRM, order and delivery systems, with retries, regular checks and alerts when something fails.',
    },
    {
      title: 'Speed and Core Web Vitals',
      body:
        'Caching, database work, page loading and the scripts that apps have added over the years.',
    },
    {
      title: 'A second opinion on a proposal',
      body:
        'I check whether a scope can be delivered at the price before you commit to it. It is a small job and a good first one.',
    },
  ] as readonly AgencyItem[],

  notFor: [
    {
      title: 'Extra hands for templates',
      body:
        'If you need a large volume of simple pages, a development studio will be cheaper and faster.',
    },
    {
      title: 'Simple setup work',
      body:
        'You do not need me to install a theme, set up a plugin or add content.',
    },
    {
      title: 'A team in your office',
      body:
        'I am one person and I work remotely. If the project needs several people on site, I will tell you.',
    },
  ] as readonly AgencyItem[],

  howItWorks: [
    {
      num: '01',
      title: 'Tell me about the project',
      body:
        'The platform, the client’s business, what you have promised and what you are unsure about. A short call is usually enough.',
    },
    {
      num: '02',
      title: 'I tell you if I can help',
      body:
        'If it is not a good fit, I say so before either of us spends time on a scope.',
    },
    {
      num: '03',
      title: 'You get a written scope',
      body:
        'What I do, what your team does, the order of work and what we have assumed. You can use it in your own client documents.',
    },
    {
      num: '04',
      title: 'I do the work under your brand',
      body:
        'I follow your process, use your tools and send updates in the form you need. Decisions are written down as we go.',
    },
  ],

  faqs: [
    {
      q: 'Will you approach our client directly?',
      a: 'No, and I put that in writing. Everything goes through you, I do not sell to your client during or after the project, and if they contact me I send them back to you.',
    },
    {
      q: 'Do you work white-label, under our brand?',
      a: 'Yes. I use your process and your documents. I can join client calls as part of your team, or stay in the background if you prefer.',
    },
    {
      q: 'Which platforms can you take on?',
      a: 'Magento 2, Adobe Commerce, Shopify, Shopify Plus, WooCommerce, WordPress and headless storefronts. Magento and headless are where I have the most to offer.',
    },
    {
      q: 'What size of engagement makes sense?',
      a: 'Anything from a second opinion on a proposal to the whole technical side of a platform move. Very small setup tasks are usually not worth bringing someone in for.',
    },
    {
      q: 'Can you join client calls?',
      a: 'Yes, introduced the way you prefer. It often helps to have me on the call when we explain a technical decision.',
    },
    {
      q: 'What if the project turns out to be the wrong shape?',
      a: 'I tell you early and in writing, with what I would do instead. That is much easier to handle than a problem halfway through.',
    },
  ] as readonly AgencyFaq[],

  finalHeadline: ['Won a project', 'you need help with?'],
} as const;
