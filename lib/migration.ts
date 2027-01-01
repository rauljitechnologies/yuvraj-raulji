/**
 * /magento-shopify-migration/
 *
 * ── Why this page exists ────────────────────────────────────────────────────
 *
 * The Sep 2026 audit found this the clearest content gap on the site. Five
 * migration pages exist, one per platform, and each is written from the
 * destination's point of view: /shopify/migration/ covers moving on to Shopify
 * from anywhere, /magento/migration/ covers moving on to Magento from anywhere.
 * A reader deciding specifically between Magento and Shopify gets half an
 * answer from each and a complete one from neither.
 *
 * That specific pairing is also the highest commercial intent shape in commerce
 * search. It is a decision that is expensive to reverse, researched hard before
 * anyone speaks to a consultant, and the exact question "when should a business
 * migrate from Magento to Shopify" had no owning page.
 *
 * ── The boundary this page has to hold ──────────────────────────────────────
 *
 * It owns the *comparison and the decision*. It does not own the delivery work
 * on either side: /shopify/migration/ and /magento/migration/ keep that, and
 * this page links to both rather than restating them. Without that boundary
 * this becomes a third page competing with two that already rank.
 *
 * ── What is deliberately not in it ──────────────────────────────────────────
 *
 * No client names, no migration counts, no percentage improvements, no
 * timelines presented as typical. CONTENT-PRINCIPLES rules out inventing
 * experience, and none of those numbers exist in a form that could be stated
 * honestly. What the page does have is the decision logic and the mechanics,
 * which is what the reader is actually missing and what neither existing page
 * gives them in one place.
 */

export interface MigrationFaq {
  q: string;
  a: string;
}

export interface MigrationSignal {
  title: string;
  body: string;
}

export interface MigrationStep {
  num: string;
  title: string;
  body: string;
}

export const MIGRATION = {
  slug: 'magento-shopify-migration',
  eyebrow: 'Magento | Shopify | Migration',
  h1: ['Magento to Shopify,', 'and when to stay.'],
  lede:
    'Many businesses think about moving because of cost, staffing or a slow site. Sometimes a new platform solves that, and sometimes the platform is not the problem. This page covers both directions and when to stay where you are.',
  cta: 'Discuss a replatforming decision',
  title: 'Magento to Shopify Migration | Yuvraj Raulji',
  description:
    'Magento to Shopify migration: when to move, when to stay, what transfers, and how to switch without losing your search rankings.',

  primaryKeyword: 'magento to shopify migration',
  secondaryKeywords: [
    'shopify to magento migration',
    'magento 2 to shopify plus',
    'replatform magento to shopify',
    'magento shopify comparison',
    'commerce replatforming',
  ],
  searchIntent: 'Commercial investigation, immediately before a transactional decision',
  audience:
    'An owner or head of eCommerce carrying a platform they suspect is wrong, usually driven by cost, release speed or a team they can no longer staff.',
  purpose:
    'Own the specific Magento and Shopify pairing that the two per-platform migration pages each answer only half of, and answer the decision question directly enough to be quoted.',
  entities: [
    'Magento 2',
    'Adobe Commerce',
    'Shopify',
    'Shopify Plus',
    'Liquid',
    'Storefront API',
    'ERP',
    'Core Web Vitals',
    '301 redirect',
  ],

  /* The extractable answer. Placed first in the page and first in the FAQ,
     because it is the question the URL exists to answer. */
  quickAnswer: {
    question: 'When should a business migrate from Magento to Shopify?',
    answer:
      'Move from Magento to Shopify when you no longer use what makes Magento expensive. There are usually three signs: your catalogue and checkout would work on Shopify, it is hard to find or keep Magento developers, and store changes wait for technical releases. If all three are true, a move usually makes sense. If the only problem is hosting cost or a slow site, find the cause first, because the platform may be fine.',
    bestFor: [
      'Your catalogue is simpler than it used to be',
      'You have no Magento specialist in your team',
      'You sell in a few markets, and not in dozens of tax and language combinations',
    ],
  },

  /* Both directions, because a page that only argues one way is a sales page. */
  toShopify: [
    {
      title: 'You no longer use the custom features',
      body:
        'Magento is worth its cost for agreed prices, approvals, complex attributes and different catalogues per store. If you stopped using these, you are paying for more than you need.',
    },
    {
      title: 'Magento developers are hard to find',
      body:
        'When your specialist leaves, each new person needs time to learn the store, and you pay for it. Shopify looks after much more of the platform for you.',
    },
    {
      title: 'Store changes wait for releases',
      body:
        'If a new promotion or collection needs a developer, your sales team is always waiting. On Shopify they can do most of this themselves.',
    },
  ] as readonly MigrationSignal[],

  toMagento: [
    {
      title: 'Your B2B process does not fit a normal checkout',
      body:
        'Requests, quotes, approvals and budgets are more than a cart with a discount. Shopify can be extended for some of this. When most of your process runs in extensions, Magento is often cheaper to own.',
    },
    {
      title: 'Your catalogue is too complex',
      body:
        'Wide catalogues with many attributes and different settings per store are what Magento was built for. Rebuilding that on another platform takes a lot of work.',
    },
    {
      title: 'You sell in many markets',
      body:
        'A few markets are easy on either platform. With dozens of taxes, currencies, languages and catalogues, you need a proper multi-store setup. Check this before you choose.',
    },
  ] as readonly MigrationSignal[],

  /* The section that makes the page trustworthy rather than promotional. */
  stayPut: [
    {
      title: 'The site is slow',
      body:
        'On Magento, a slow site is usually a caching problem, and it can be fixed without moving. A Shopify store with a heavy theme and twenty apps can be slow too.',
    },
    {
      title: 'Hosting costs too much',
      body:
        'Hosting is usually a small part of the total cost, and Shopify has licence and app fees of its own. Add up both sides before you decide.',
    },
    {
      title: 'The current agency is not working out',
      body:
        'Then change the agency. Changing the platform costs much more, and the same problems can follow you.',
    },
  ] as readonly MigrationSignal[],

  /* What actually moves, which is the part most quotes are vague about. */
  transfers: [
    {
      title: 'Catalogue',
      body:
        'Products, variants, images and categories move with some planning. Complex attributes, settings per store and configurable products have no exact match, and they decide most of the cost.',
    },
    {
      title: 'Customers',
      body:
        'Accounts and addresses move. Passwords do not, so every customer sets a new one at their first login. Tell them in advance.',
    },
    {
      title: 'Orders',
      body:
        'Past orders move as records you can look up. You cannot process them as live orders, so decide how you will handle returns on old orders before the switch.',
    },
    {
      title: 'URLs and rankings',
      body:
        'This is the biggest risk. Every page in Google needs a redirect to its new address, and the two platforms use different URL patterns. I build the list from the pages Google knows, because the sitemap is often incomplete.',
    },
    {
      title: 'Content and SEO data',
      body:
        'Titles, descriptions, canonicals and structured data are easy to lose in a rebuild, so they are on the checklist from the start.',
    },
    {
      title: 'Integrations',
      body:
        'Your ERP, PIM, delivery and marketing tools all need connecting again. First we agree which system owns each field. Migrations often run late here because nobody has a full list.',
    },
  ] as readonly MigrationSignal[],

  steps: [
    {
      num: '01',
      title: 'Decide whether to move',
      body:
        'I look at what your platform costs, what you use and what the real problem is. Sometimes the answer is to stay.',
    },
    {
      num: '02',
      title: 'List the data and integrations',
      body:
        'Every type of data, every system that uses it and which one is right. The differences between the platforms decide the scope.',
    },
    {
      num: '03',
      title: 'Plan the redirects',
      body:
        'I check which pages Google has indexed and give each one a new address, or decide to retire it.',
    },
    {
      num: '04',
      title: 'Build the new storefront',
      body:
        'Themes do not move between the platforms, so this part is built new. It is a good time to improve the product pages, checkout and search.',
    },
    {
      num: '05',
      title: 'Check the data before the switch',
      body:
        'We compare products, customers and orders on both sides and test every integration with real records.',
    },
    {
      num: '06',
      title: 'Switch and watch',
      body:
        'After launch we check redirects, crawl errors, checkout and integrations every day for the first weeks.',
    },
  ] as readonly MigrationStep[],

  faqs: [
    {
      q: 'When should a business migrate from Magento to Shopify?',
      a: 'When you no longer use what Magento offers: your catalogue and checkout would work on Shopify, Magento developers are hard to find, and store changes wait for releases. If only one of these is true, the platform is probably not the problem.',
    },
    {
      q: 'When is moving from Shopify to Magento the right direction?',
      a: 'When B2B, a complex catalogue or many markets have outgrown Shopify, and extensions now run most of your process.',
    },
    {
      q: 'Will a migration lose search rankings?',
      a: 'It can, usually because some redirects are missing. Every indexed page needs a redirect to its new address. Rankings often move for a while after any migration, even a good one.',
    },
    {
      q: 'Does order history transfer between Magento and Shopify?',
      a: 'Yes, as records you can look up. They are not live orders, so decide before the switch how you will handle returns on them.',
    },
    {
      q: 'Do customers have to reset their passwords?',
      a: 'Yes. Accounts and addresses move, but passwords cannot be transferred. Tell your customers before the switch.',
    },
    {
      q: 'How long does a Magento to Shopify migration take?',
      a: 'It depends mostly on your integrations and product data. I can give you an estimate after listing them in step two.',
    },
    {
      q: 'How much does a Magento to Shopify migration cost?',
      a: 'Agencies publish ranges from about $5,000 for a small store to more than $100,000 for a large B2B one. Integrations and custom features decide most of it. I charge from US$15 an hour for international clients, and you get a written scope and price before any work starts.',
    },
    {
      q: 'Is Shopify Plus cheaper than Adobe Commerce?',
      a: 'Hosting and developers usually cost less. Licence, app and transaction fees can make up the difference, especially if you need to rebuild Magento features on Shopify. Compare the totals.',
    },
    {
      q: 'Can a migration happen without going offline?',
      a: 'Yes. The new store is built and checked while the old one keeps selling. The switch follows a rehearsed plan, with written steps for going back.',
    },
  ] as readonly MigrationFaq[],

  finalHeadline: ['Not sure the platform', 'is the problem?'],
} as const;
