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
    'Choose hourly work, a monthly arrangement or a fixed-price project. The rates are below, and you get a written quote before anything starts.',
  cta: 'Discuss your project',

  title: 'Pricing & Engagement Models | Yuvraj Raulji',
  description:
    'Hourly development from US$15. In India, monthly work and complete online stores start at ₹1.70 lakh. Magento, Shopify, Next.js and AI.',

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
    heading: ['Pay by', 'the hour.'],
    body:
      'For single tasks, small improvements and short technical jobs.',
    tiers: [
      {
        name: 'Magento & eCommerce Development',
        display: 'US$15',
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
        display: 'US$20',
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
        display: 'US$30',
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
    heading: ['Work with me', 'every month.'],
    body:
      'For steady development over a longer period, with a plan for each week. These prices are for clients in India. If you are outside India, or need monthly AI work, ask me for a quote.',
    tiers: [
      {
        name: 'Magento & Shopify Development',
        display: '₹1.70 lakh',
        unit: 'per month',
        amount: 170000,
        currency: 'INR',
        period: 'MONTH',
        note: 'Minimum commitment: 6 months',
        stack: ['Magento 2', 'Adobe Commerce', 'Shopify', 'Shopify Plus', 'WooCommerce'],
      },
      {
        name: 'Modern Web Development',
        display: '₹2 lakh',
        unit: 'per month',
        amount: 200000,
        currency: 'INR',
        period: 'MONTH',
        note: 'Minimum commitment: 6 months',
        stack: ['Next.js', 'React.js', 'Node.js', 'Custom web applications'],
      },
      /* The monthly Generative AI line is not listed. Its weekly hours and scope
         are not agreed yet, so the page asks the reader to request a quote. */
    ] as readonly Tier[],
    /** What the monthly fee buys, identical across the three lines. */
    includesLabel: 'Every dedicated engagement includes',
    includes: [
      'Up to 40 working hours per week',
      'Time reserved for your work',
      'A plan for each week',
      'Regular updates on progress',
      'Technical planning and building',
      'Development and testing',
      'Working closely with your team',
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
    heading: ['A complete', 'online store.'],
    body:
      'Four starting points, from a first store to a large custom platform. These are starting prices for clients in India. If you are outside India, ask me for a quote.',
    tiers: [
      {
        name: 'Basic eCommerce Website',
        display: '₹1.70 lakh',
        unit: 'starting at',
        amount: 170000,
        currency: 'INR',
        period: 'PROJECT',
        from: true,
        blurb:
          'For a business opening its first online store, with the essential features.',
        stack: [],
      },
      {
        name: 'Mid-Level eCommerce Website',
        display: '₹3 lakh',
        unit: 'starting at',
        amount: 300000,
        currency: 'INR',
        period: 'PROJECT',
        from: true,
        blurb:
          'For a growing business that needs a custom storefront, integrations and more advanced features.',
        stack: [],
      },
      {
        name: 'Advanced eCommerce Website',
        display: '₹7 lakh',
        unit: 'starting at',
        amount: 700000,
        currency: 'INR',
        period: 'PROJECT',
        from: true,
        blurb:
          'For an established business that needs custom workflows and room to grow.',
        stack: [],
      },
      {
        name: 'Enterprise & Fully Customized Development',
        display: '₹15 lakh',
        unit: 'starting at',
        amount: 1500000,
        currency: 'INR',
        period: 'PROJECT',
        from: true,
        blurb:
          'For complex projects: headless storefronts, large integrations and fully custom systems.',
        stack: [],
      },
    ] as readonly Tier[],
    footnote:
      'The final price depends on your requirements, the integrations and the size of the project.',
  },

  /* ═══════════════════════════════════════════════════════════════
     04 THE PROCESS
     ═══════════════════════════════════════════════════════════════ */
  process: [
    {
      num: '01',
      title: 'Discovery',
      body: 'We talk about your business, what you need and what you use today.',
    },
    {
      num: '02',
      title: 'Planning',
      body: 'We agree the scope, the deliverables, the timeline and how we will work.',
    },
    {
      num: '03',
      title: 'Development',
      body: 'I build what we agreed and connect it to your other systems.',
    },
    {
      num: '04',
      title: 'Testing and delivery',
      body: 'I test features, speed and different screen sizes before it goes live.',
    },
    {
      num: '05',
      title: 'Ongoing support',
      body: 'I continue to improve and support it, if that is part of our agreement.',
    },
  ],

  faqs: [
    {
      q: 'Can I hire you on an hourly basis?',
      a: 'Yes. It suits single tasks, improvements, integrations and technical support. Magento and Shopify work is US$15 per hour, Next.js, React and Node.js is US$20, and generative AI is US$30.',
    },
    {
      q: 'Do you offer long-term development contracts?',
      a: 'Yes. In India, Magento, Shopify and WooCommerce work is ₹1.70 lakh per month, and Next.js, React and Node.js work is ₹2 lakh per month. The minimum is six months. For clients outside India, I send a quote.',
    },
    {
      q: 'Do you work with international clients?',
      a: 'Yes. I work remotely with businesses and agencies in different countries, and have done so for nine years.',
    },
    {
      q: 'Can you develop a fully customized eCommerce website?',
      a: 'Yes, from a standard online store to a large custom platform.',
    },
    {
      q: 'Are the listed prices final?',
      a: 'Hourly and monthly rates are as listed. Project prices are starting points, and you get an exact figure after I review what you need.',
    },
    {
      q: 'Are hosting, third-party licenses and external services included?',
      a: 'No, unless we agree it in the proposal. Hosting, licences and other services are normally paid separately.',
    },
    {
      q: 'How do I get an actual number?',
      a: `Describe the work on the contact page or email ${CONTACT.email}. You get a written scope and a figure, usually within a few days of a short call. There is no charge for the quote.`,
    },
  ],

  closing: {
    headline: ["Let's discuss", { text: 'your project.', accent: true }],
    body:
      'Tell me what you need, and I will help you choose the arrangement that suits your business.',
  },
} as const;
