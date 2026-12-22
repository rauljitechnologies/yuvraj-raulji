/**
 * /ecommerce-audit/
 *
 * ── Why this page exists ────────────────────────────────────────────────────
 *
 * The Sep 2026 diagnosis found the site sells "a 30-minute consultation" and
 * nothing else. That is a request for the visitor's time with no stated
 * deliverable, and it is a weaker ask than it looks: the buyer cannot picture
 * what arrives, cannot justify it internally, and cannot say yes to it without
 * also agreeing to a sales conversation.
 *
 * A named diagnostic with a written output is easier to accept, filters out
 * buyers who will never pay, and produces a document that does the selling for
 * whatever engagement follows. It converts a stranger into a client in one step
 * rather than four.
 *
 * ── The boundary against /hire/ and /expertise/ecommerce-consulting/ ────────
 *
 * /expertise/ecommerce-consulting/ owns the service definition and the
 * informational query. /hire/ owns the engagement shapes and the decision to
 * work together. This page owns one purchasable thing. Without that split the
 * three compete, which is the cannibalisation the audit already flagged
 * between the first two.
 *
 * ── No pricing here ─────────────────────────────────────────────────────────
 *
 * Deliberately. The diagnosis recommends the offer, not the number, and
 * inventing a price would be inventing a commercial decision that is Yuvraj's
 * to make. The page is written so a price can be added in one place later.
 */

export interface AuditFaq {
  q: string;
  a: string;
}

export interface AuditItem {
  title: string;
  body: string;
}

export const AUDIT = {
  eyebrow: 'Technical audit',
  h1: ['eCommerce Technical Audit', 'with a clear plan to fix it.'],
  lede:
    'I check your live store and give you a written report, with the most important problems first. The scope is fixed, and the report ends with a recommendation. Sometimes that is to do nothing, or something smaller than you had planned.',
  cta: 'Request an audit',
  title: 'eCommerce Technical Audit | Yuvraj Raulji',
  description:
    'A fixed-scope technical audit of a live commerce store: architecture, performance, checkout, integrations, analytics and search, in one prioritised document.',

  primaryKeyword: 'ecommerce technical audit',
  secondaryKeywords: [
    'shopify performance audit',
    'magento technical audit',
    'ecommerce site audit service',
    'ecommerce architecture review',
    'independent ecommerce audit',
  ],
  searchIntent: 'Transactional. A business with a symptom and no diagnosis.',
  audience:
    'Owner, managing director or head of eCommerce on a live store, usually with flat revenue, a slow site, a failing integration or a replatforming proposal they cannot evaluate.',
  purpose:
    'Give the site one named, scoped, purchasable offer, replacing an open invitation to talk as the primary conversion.',
  entities: [
    'Magento 2',
    'Adobe Commerce',
    'Shopify Plus',
    'WooCommerce',
    'Core Web Vitals',
    'GA4',
    'ERP',
    'Technical SEO',
  ],

  quickAnswer: {
    question: 'What does an eCommerce technical audit include?',
    answer:
      'An eCommerce technical audit checks the parts of your store that affect sales: the platform and product data, speed on real devices, checkout and search, integrations, analytics, and how well search engines can read your site. You get a written report that shows what is wrong, why it matters and what to fix first. Some of the fixes are usually simple enough for your own team.',
    bestFor: [
      'You have traffic but sales are flat',
      'You have a proposal for a new platform and cannot check it',
      'Nobody has looked after the technical side for a while',
    ],
  },

  covers: [
    {
      title: 'Platform and product data',
      body:
        'Whether your catalogue, attributes and stores are set up for the way you sell, and what may cause trouble as you grow.',
    },
    {
      title: 'Speed for real visitors',
      body:
        'Core Web Vitals from real devices, caching, and scripts that have been added over the years.',
    },
    {
      title: 'Checkout',
      body:
        'Where people leave and what is causing it on your store.',
    },
    {
      title: 'Integrations',
      body:
        'ERP, PIM, CRM and delivery systems: which one owns each field, what fails without anyone noticing, and what nobody checks.',
    },
    {
      title: 'Analytics',
      body:
        'Whether your numbers are right. Double counting and missing sales are common.',
    },
    {
      title: 'SEO structure',
      body:
        'Whether search engines can read your catalogue, and whether URLs, canonicals and structured data are set up correctly.',
    },
  ] as readonly AuditItem[],

  deliverables: [
    {
      title: 'A written report',
      body:
        'Each problem, why it matters to your business and what to do about it. It is written for business owners and for the technical team.',
    },
    {
      title: 'A priority list',
      body:
        'Sorted by how much each fix helps and how much work it takes, so you can start at the top.',
    },
    {
      title: 'A call to go through it',
      body:
        'Ask questions and decide what happens next. Bring the people who will do the work.',
    },
    {
      title: 'A clear view of your platform',
      body:
        'Whether it suits you, including when the platform is fine and the problem is somewhere else.',
    },
  ] as readonly AuditItem[],

  notFor: [
    {
      title: 'Your store is not live yet',
      body:
        'There is nothing to measure yet. A review of the plan before you build is a different job and costs less.',
    },
    {
      title: 'You have already decided',
      body:
        'If the platform and budget are agreed, spend the money on the project.',
    },
    {
      title: 'You want proof for a decision',
      body:
        'The report says what I find, even if it does not match your plan.',
    },
  ] as readonly AuditItem[],

  faqs: [
    {
      q: 'What does an eCommerce technical audit include?',
      a: 'The platform and product data, speed on real devices, checkout and search, integrations, analytics and SEO structure. You get a written report with the most important problems first.',
    },
    {
      q: 'How is this different from a free consultation?',
      a: 'A consultation is a conversation. An audit is a piece of work, and you keep the report. Your team can use it whether or not we work together afterwards.',
    },
    {
      q: 'What access do you need?',
      a: 'Read access to your store admin and analytics, and a talk with someone who knows your integrations. I do not change anything on your store during an audit.',
    },
    {
      q: 'Will this turn into a sales pitch?',
      a: 'No. The report tells you what to do, and it marks the fixes your own team can handle.',
    },
    {
      q: 'Which platforms can be audited?',
      a: 'Magento 2, Adobe Commerce, Shopify, Shopify Plus, WooCommerce and headless storefronts.',
    },
    {
      q: 'What if the audit finds nothing serious?',
      a: 'Then I tell you so in the report. It is useful to know, because you can look for the problem in your products, marketing or prices.',
    },
  ] as readonly AuditFaq[],

  finalHeadline: ['Find the problem', 'before you pay to fix it.'],
} as const;
