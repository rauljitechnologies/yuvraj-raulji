/**
 * /pricing/ : the rate card, and the three ways work is bought.
 *
 * ── This page used to publish no numbers at all ────────────────────────────
 *
 * It argued the position at length: one figure would be wrong for most of the
 * work, a performance diagnosis and a headless replatform differ by an order
 * of magnitude, and a quote against a real scope is more honest than a rate
 * card anyone would have to caveat. That argument was sound while there was
 * no rate card on the record, which is the only reason it was made.
 *
 * There is one now. The owner supplied the rates below directly, so they ARE
 * the record, and CONTENT-PRINCIPLES.md section 1 is satisfied the same way it
 * always is: nothing here is invented, every number traces to what he gave.
 *
 * The old `whyNoPrices` block is gone rather than softened. A page carrying
 * both a rate card and a section explaining why it has no rate card is not a
 * nuance, it is a contradiction a reader hits in one scroll.
 *
 * ── The three structures, and why they are not tiers ──────────────────────
 *
 * Hourly, dedicated monthly, and fixed-price project. They are three
 * commercial shapes rather than three sizes of one thing: a buyer picks the
 * one that matches how their work arrives, not how much of it they can
 * afford. Inside the first two, the three lines (commerce, modern web,
 * generative AI) ARE a ladder, and that is honest, because they price
 * different skills rather than different service levels.
 *
 * ── One currency, converted once ──────────────────────────────────────────
 *
 * Every figure is USD. The hourly rates were supplied that way; the monthly
 * and project figures were supplied in INR and converted at ₹92.4 to the
 * dollar, the mid-market rate in mid-December 2026, then rounded up to the
 * nearest fifty. The brief for the rounding was to keep the rupee value
 * rather than to land on clean dollar figures, so ₹1,70,000 is $1,850 and
 * not $2,000: what he earns per engagement is unchanged, and the price does
 * not quietly rise in translation.
 *
 * `amount` and `currency` are what the schema emits, so a crawler is never
 * left to infer the currency from a glyph. The `'INR'` arm of the union
 * stays: the rupee figures are what these were agreed in, and a rate that
 * moves far enough is a reason to restate them, not to re-derive which
 * currency this file is allowed to express.
 *
 * ── The rate will move, and these numbers will not ────────────────────────
 *
 * That is the intended behaviour of a published price. This is a rate card,
 * not a converter: it is restated deliberately when the owner decides to,
 * and nothing here recalculates itself at build time.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

import { CONTACT } from './site';

/**
 * One priced line.
 *
 * `display` is what the page prints and `amount` + `currency` + `period` are
 * what the Offer node emits, so the visible price and the structured one
 * cannot drift. `from` marks a floor rather than a price, which is the
 * difference between a project tier and an hourly rate and is the one thing
 * a rate card most often states ambiguously.
 */
export interface Tier {
  name: string;
  display: string;
  unit: string;
  amount: number;
  currency: 'USD' | 'INR';
  period: 'HOUR' | 'MONTH' | 'PROJECT';
  from?: boolean;
  /** The sentence under the price, where the tier needs one. */
  blurb?: string;
  /** A commercial condition, printed as a mono line. */
  note?: string;
  /** What the rate covers. */
  stack: readonly string[];
}

export const PRICING = {
  path: '/pricing/',
  label: 'Pricing',
  eyebrow: 'Pricing and engagement',
  h1: ['Flexible development.', 'Clear pricing.', { text: 'Built around your goals.', accent: true }],
  lede:
    'Whether you need dedicated development support, a long-term technology partner or a completely customized eCommerce platform, choose an engagement model that works for your business. Hourly development, dedicated monthly engagements and fixed-price project development.',
  cta: 'Discuss your project',

  title: 'Pricing & Engagement Models | Yuvraj Raulji',
  description:
    'Hourly development from $15/hour, dedicated monthly engagements from $1,850/month, and fixed-price eCommerce builds from $1,850. Magento, Shopify, Next.js and generative AI.',

  primaryKeyword: 'ecommerce development engagement models',
  secondaryKeywords: [
    'magento developer hourly rate',
    'ecommerce consulting retainer',
    'fixed scope ecommerce development',
    'contract magento engineer',
  ],
  searchIntent:
    'Commercial. A buyer working out what an engagement would look like and what it would cost.',
  audience:
    'Businesses, agencies and engineering leaders comparing how to buy senior commerce engineering.',
  purpose:
    'State the rates plainly, show the three structures work is bought in, and route to a scoped quote.',
  entities: ['Yuvraj Raulji', 'eCommerce Consulting', 'Engagement Model', 'Technical Consulting'],

  /* ═══════════════════════════════════════════════════════════════
     01 HOURLY

     Three rates, because they price three different skills. The ladder is
     real: a Magento module and a RAG pipeline are not the same hour.
     ═══════════════════════════════════════════════════════════════ */
  hourly: {
    num: '01',
    label: 'Hourly development',
    heading: ['Flexible', 'development support.'],
    body:
      'Ideal for businesses that need expert development on specific tasks, ongoing improvements or short-term technical requirements.',
    tiers: [
      {
        name: 'Magento & eCommerce Development',
        display: '$15',
        unit: 'per hour',
        amount: 15,
        currency: 'USD',
        period: 'HOUR',
        stack: [
          'Magento 2',
          'Adobe Commerce',
          'Shopify',
          'Shopify Plus',
          'WooCommerce',
          'Custom eCommerce integrations',
        ],
      },
      {
        name: 'Modern Web Development',
        display: '$20',
        unit: 'per hour',
        amount: 20,
        currency: 'USD',
        period: 'HOUR',
        stack: [
          'Next.js',
          'React.js',
          'Node.js',
          'Custom web applications',
          'REST and GraphQL APIs',
        ],
      },
      {
        name: 'Generative AI Development',
        display: '$30',
        unit: 'per hour',
        amount: 30,
        currency: 'USD',
        period: 'HOUR',
        stack: [
          'Generative AI applications',
          'LLM integrations',
          'AI agents',
          'RAG applications',
          'AI automation',
          'Custom AI workflows',
        ],
      },
    ] as readonly Tier[],
  },

  /* ═══════════════════════════════════════════════════════════════
     02 DEDICATED MONTHLY
     ═══════════════════════════════════════════════════════════════ */
  monthly: {
    num: '02',
    label: 'Dedicated monthly development',
    heading: ['A long-term', 'technology partnership.'],
    body:
      'Get consistent development capacity, structured delivery and ongoing technical support through a dedicated monthly engagement.',
    tiers: [
      {
        name: 'Magento & Shopify Development',
        display: '$1,850',
        unit: 'per month',
        amount: 1850,
        currency: 'USD',
        period: 'MONTH',
        note: 'Minimum commitment: 6 months',
        stack: ['Magento 2', 'Adobe Commerce', 'Shopify', 'Shopify Plus', 'WooCommerce'],
      },
      {
        name: 'Modern Web Development',
        display: '$2,150',
        unit: 'per month',
        amount: 2150,
        currency: 'USD',
        period: 'MONTH',
        note: 'Minimum commitment: 6 months',
        stack: ['Next.js', 'React.js', 'Node.js', 'Custom web applications'],
      },
      {
        name: 'Generative AI Development',
        display: '$2,700',
        unit: 'per month',
        amount: 2700,
        currency: 'USD',
        period: 'MONTH',
        note: 'Minimum commitment: 6 months',
        stack: [
          'Generative AI',
          'LLMs',
          'AI agents',
          'RAG',
          'API integrations',
          'Workflow automation',
        ],
      },
    ] as readonly Tier[],
    /** What the monthly fee buys, identical across the three lines. */
    includesLabel: 'Every dedicated engagement includes',
    includes: [
      'Up to 40 working hours per week',
      'Dedicated development capacity',
      'Weekly task planning',
      'Progress updates',
      'Technical implementation',
      'Development and testing',
      'Ongoing project collaboration',
    ],
  },

  /* ═══════════════════════════════════════════════════════════════
     03 FIXED-PRICE BUILDS

     `from: true` on all four. These are floors, and the footnote says so
     in the same breath rather than three screens later.
     ═══════════════════════════════════════════════════════════════ */
  projects: {
    num: '03',
    label: 'Complete eCommerce website development',
    heading: ['Build a platform', 'that grows with you.'],
    body:
      'Four starting points, from a first store to a fully customized commerce ecosystem. Every figure is a starting point rather than a quote.',
    tiers: [
      {
        name: 'Basic eCommerce Website',
        display: '$1,850',
        unit: 'starting at',
        amount: 1850,
        currency: 'USD',
        period: 'PROJECT',
        from: true,
        blurb:
          'For businesses looking to establish their online store with essential eCommerce functionality.',
        stack: [],
      },
      {
        name: 'Mid-Level eCommerce Website',
        display: '$3,250',
        unit: 'starting at',
        amount: 3250,
        currency: 'USD',
        period: 'PROJECT',
        from: true,
        blurb:
          'For growing businesses requiring customized storefronts, integrations and advanced store functionality.',
        stack: [],
      },
      {
        name: 'Advanced eCommerce Website',
        display: '$7,600',
        unit: 'starting at',
        amount: 7600,
        currency: 'USD',
        period: 'PROJECT',
        from: true,
        blurb:
          'For established businesses requiring advanced architecture, customized workflows and scalable eCommerce solutions.',
        stack: [],
      },
      {
        name: 'Enterprise & Fully Customized Development',
        display: '$16,250+',
        unit: 'starting at',
        amount: 16250,
        currency: 'USD',
        period: 'PROJECT',
        from: true,
        blurb:
          'For complex digital commerce ecosystems, headless platforms, enterprise integrations and fully customized business solutions.',
        stack: [],
      },
    ] as readonly Tier[],
    footnote:
      'Final project pricing depends on business requirements, technical complexity, integrations and project scope.',
  },

  /* ═══════════════════════════════════════════════════════════════
     04 THE PROCESS
     ═══════════════════════════════════════════════════════════════ */
  process: [
    {
      num: '01',
      title: 'Discovery',
      body: 'Understand your business, requirements, technical environment and objectives.',
    },
    {
      num: '02',
      title: 'Planning',
      body: 'Define the scope, architecture, deliverables, timeline and engagement model.',
    },
    {
      num: '03',
      title: 'Development',
      body: 'Build, integrate and implement the agreed solution.',
    },
    {
      num: '04',
      title: 'Testing and delivery',
      body: 'Validate functionality, performance, responsiveness and technical quality.',
    },
    {
      num: '05',
      title: 'Ongoing support',
      body: 'Provide continued development and optimization according to the agreed engagement.',
    },
  ],

  faqs: [
    {
      q: 'Can I hire you on an hourly basis?',
      a: 'Yes. Hourly development is available for specific tasks, enhancements, integrations and technical support, from $15 per hour for commerce work.',
    },
    {
      q: 'Do you offer long-term development contracts?',
      a: 'Yes. Dedicated monthly development engagements are available with a minimum six-month commitment, from $1,850 per month.',
    },
    {
      q: 'Do you work with international clients?',
      a: 'Yes. Remote collaboration is available for businesses and agencies across different locations, and has been the default for nine years.',
    },
    {
      q: 'Can you develop a fully customized eCommerce website?',
      a: 'Yes. Projects range from standard eCommerce implementations to complex enterprise platforms and custom digital commerce ecosystems.',
    },
    {
      q: 'Are the listed prices final?',
      a: 'Hourly and monthly rates are based on the stated engagement model. Fixed-price projects are estimated after reviewing the requirements and technical scope, so the figures above are starting points rather than quotes.',
    },
    {
      q: 'Are hosting, third-party licenses and external services included?',
      a: 'These are evaluated separately and included in the proposal only when specifically agreed.',
    },
    {
      q: 'How do I get an actual number?',
      a: `Describe the work on the contact page or email ${CONTACT.email}. You get a written scope and a figure, usually within a few days of a short call. There is no charge for the quote.`,
    },
  ],

  closing: {
    headline: ["Let's discuss", { text: 'your project.', accent: true }],
    body:
      "Have a project in mind or need ongoing development support? Share your requirements and I'll help identify the right engagement model for your business.",
  },
} as const;
