/**
 * Content model for /expertise/ and the one pillar page beneath it.
 *
 * Provenance rule (CONTENT-PRINCIPLES.md §1): every factual claim below is
 * either already in lib/site.ts as verified employment record, already in
 * lib/home.ts, or an opinion in Yuvraj's own voice. Nothing is inferred and no
 * outcome is attached to an engagement the record does not measure.
 *
 * Two things this file will not do, and both are deliberate:
 *
 *   - No client is named that the record does not already name publicly.
 *     Client and employer names are described rather than named, per section 4
 *     of BRAND-DESIGN-GUIDELINE.md. The rule used to be narrower, because naming a
 *     brand in marketing copy needs its permission and that permission has not
 *     been given.
 *   - No pillar claims a measured result it does not have. AI commerce is the
 *     thinnest delivery record on the site, so that page is written as a
 *     position rather than a portfolio, and says so.
 *
 * Every pillar carries a `wrong` line. CONTENT-PRINCIPLES §4: appearing to
 * recommend every technology for every business is what makes someone a vendor
 * rather than a strategist, and a buyer evaluating a platform decision reads
 * the refusals more carefully than the capabilities.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

/* ═══════════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════════ */

import type { IconName } from '../components/ui/icons';
import { GUIDE_COUNT } from './expertise-guides';
import { NumberWord } from './numbers';

export interface PillarProblem {
  /** The symptom, phrased the way the person with the problem would phrase it. */
  symptom: string;
  body: string;
}

export interface PillarStep {
  num: string;
  title: string;
  body: string;
}

export interface PillarFaq {
  q: string;
  a: string;
}

/** A descriptive internal link. Generic anchors ("learn more") are banned. */
export interface Anchor {
  href: string;
  /** The anchor text itself. Says where the link goes and why. */
  label: string;
  /** Optional one-line context rendered beside the anchor. */
  note?: string;
}

export interface Pillar {
  slug: string;
  /**
   * The glyph on the hub's card for this pillar, from the site's own set.
   *
   * On the pillar's own page the heading carries the identification; on the
   * hub three cards sit side by side and the glyph is what separates them at
   * a glance. Held here for the same reason `CapabilityGroup.icon` is: a
   * mapping kept in the template drifts the moment a pillar is reordered.
   */
  icon: IconName;
  /** Nav and card label. Short. */
  label: string;
  /** Two-digit ordering marker. Sequence is the IA, not a ranking. */
  num: string;
  /**
   * The single H1. Held as lines because each break does typographic work,
   * and the last line is the accented run.
   *
   * One accented run per headline, which is the rule the hub's own h1 note
   * states a few lines down and the rule every other hero on the site
   * follows. These three were plain, so they were also the three guides
   * missing the hero swoosh in app/home.css, which hangs off that run.
   *
   * The union is written out rather than importing `DisplayLine` from
   * components/homepage/motion.tsx: lib/ does not depend on components/.
   * Same reasoning, and same shape, as lib/service-pages.ts.
   */
  h1: readonly (string | { readonly text: string; readonly accent?: boolean })[];
  /**
   * The call to action for this pillar, in its own words.
   *
   * Section 21 of BRAND-DESIGN-GUIDELINE.md asks for a contextual CTA per page
   * and says in as many words not to put a generic one everywhere; every
   * pillar used to render "Discuss a project" twice. Written in sentence case
   * because the button styling uppercases it.
   */
  cta: string;
  /** <title>. Kept under ~60 characters so it survives the SERP pixel budget. */
  title: string;
  /** Meta description. Kept under ~155 characters for the same reason. */
  description: string;
  /** Eyebrow above the H1. The discipline, not the job title. */
  eyebrow: string;
  /** One paragraph under the H1. */
  lede: string;
  /** What the discipline actually means, in two or three paragraphs. */
  what: readonly string[];
  /** Problems this solves. */
  problems: readonly PillarProblem[];
  /** Observable signals that a business has reached this. */
  signals: readonly string[];
  /** When this is the wrong call. Every pillar has one. */
  wrong: string;
  /** How Yuvraj approaches it. Ordered. */
  approach: readonly PillarStep[];
  /** Concrete platforms and tools, not adjectives. */
  stack: readonly string[];
  /** Case-study ids, matching WorkItem.id in lib/home.ts. */
  /**
   * Work item ids, resolved against WORK_ITEMS at render time. These carried
   * the client brand names until d00fd91 renamed every case study by what the
   * build actually was; this list was not renamed with them, so the resolver
   * dropped all six ids and Related work rendered empty on all seven pillar
   * pages. An id with no match is still dropped rather than printed as a
   * broken row, which is why it failed silently for as long as it did.
   */
  cases: readonly string[];
  /** Article slugs, matching keys in lib/posts.ts. */
  posts: readonly string[];
  /** Sibling pillars, with the anchor text written for each pairing. */
  related: readonly Anchor[];
  faqs: readonly PillarFaq[];
}

export const EXPERTISE_BASE = '/expertise';

export function pillarHref(slug: string): string {
  return `${EXPERTISE_BASE}/${slug}/`;
}

/* ═══════════════════════════════════════════════════════════════
   HUB
   ═══════════════════════════════════════════════════════════════ */

export const EXPERTISE_HUB = {
  title: 'Expertise | Yuvraj Raulji, eCommerce & AI Engineering',
  description:
    'Eleven technology pages plus eCommerce consulting: Magento, Shopify, WooCommerce, headless commerce and AI. What each is for, and when it is the wrong choice.',
  eyebrow: 'Expertise',
  /* The count is read off the list rather than typed, because this said
     "Nine" while the list held eleven: two technology pages were added and
     the headline describing them did not know. See lib/numbers.ts. */
  /* The last line carries the accent, which on the hero size is the
     crimson-into-orange ramp the homepage sets "Digital Growth." in. It is
     the right line for it: the first two set the subject up and this one is
     the claim the page is actually making. One accented run per headline,
     per the note on `.yr-display__accent` in app/home.css. */
  h1: [
    `${NumberWord(GUIDE_COUNT)} technologies.`,
    'And the situation',
    { text: 'each one is wrong for.', accent: true },
  ] as const,
  lede:
    'Each page below explains what a technology is good at and when you should choose something else.',
  body:
    'Every page answers the same four questions: what it is, who it suits, where it stops and how AI can help. The topics overlap, because choosing a platform also means thinking about your process and your data.',
} as const;

/* ═══════════════════════════════════════════════════════════════
   THE PILLARS
   ═══════════════════════════════════════════════════════════════ */

export const PILLARS: Pillar[] = [
  /* ── 01 ──────────────────────────────────────────────────────── */
  {
    slug: 'ecommerce-consulting',
    icon: 'strategy',
    cta: 'Discuss a platform decision',
    label: 'eCommerce Consulting',
    num: '01',
    h1: ['eCommerce consulting', 'for decisions that', { text: 'are hard to reverse.', accent: true }],
    title: 'eCommerce Consulting | Yuvraj Raulji',
    description:
      'Independent eCommerce consulting: platform selection, build versus buy, phasing and technical due diligence, from nine years of Magento and Shopify builds.',
    eyebrow: 'eCommerce consulting',
    lede:
      'The early decisions in an eCommerce project are the most expensive ones to change. I help you choose the platform, plan the integrations and put the work in the right order before anyone starts building.',
    what: [
      'Consulting covers the decisions before the build: which platform, what to build or buy, in what order and at what total cost. It is separate from the build itself, so you can take the advice and use any team you like.',
      'I usually start by checking what you have: how it works, what it costs to change and where it holds you back. Some problems come from the platform and some from the process around it, and they need different solutions.',
      'You get a written plan: how the new setup should look, what to do first, how the systems connect and the risks at each stage. I can carry it out, or your own team can.',
    ],
    problems: [
      {
        symptom: 'Nobody agrees on the platform',
        body: 'Start with how you sell, approve, price and deliver. Once those are clear, there are usually only one or two good options left.',
      },
      {
        symptom: 'You have outgrown your setup',
        body: 'You have more products, orders or stores than it was planned for. Everything still works, but each change costs far more than it used to.',
      },
      {
        symptom: 'You have a quote you cannot check',
        body: 'I look at the scope, the order of work, the integrations and what is missing, so you do not find out through extra invoices later.',
      },
      {
        symptom: 'Your plans and your platform do not match',
        body: 'You plan to do things the platform cannot support, or you pay for features you will never use.',
      },
    ],
    signals: [
      'You are talking about a new platform and nobody has planned the switch',
      'Two vendors suggest different platforms and both sound right',
      'Changes cost more than the original build',
      'The same integration keeps breaking and nobody is responsible for it',
      'Your plans depend on something your platform cannot do',
    ],
    wrong:
      'If you have already decided and have the budget, you need someone to build it. Consulting would only add cost.',
    approach: [
      {
        num: '01',
        title: 'Look at what you have',
        body: 'Products, orders, approvals, integrations, hosting, caching and analytics. How a system works is often different from what people expect.',
      },
      {
        num: '02',
        title: 'Separate platform and process',
        body: 'A slow approval may have nothing to do with Magento, and people may leave the checkout because of the delivery cost. Finding the real cause saves the most money.',
      },
      {
        num: '03',
        title: 'Compare the limits',
        body: 'Every platform looks good in a demo. I compare what each one cannot do, such as quotes, approvals, several stores or local taxes, and what it costs to add.',
      },
      {
        num: '04',
        title: 'Plan the order of work',
        body: 'The switch is the risky part: URLs, redirects, order history and integrations. I plan it so that your store keeps trading, and I have run migrations this way.',
      },
    ],
    stack: ['Platform selection', 'Technical due diligence', 'Integration design', 'Phasing', 'Total cost modelling'],
    cases: ['b2b-procurement', 'marketplace', 'fashion-d2c'],
    posts: ['shopify-plus-vs-magento2-2026', 'magento2-seo-technical-audit', 'cro-double-conversion'],
    related: [
      {
        href: '/ecommerce-audit/',
        label: 'the technical audit, if the problem needs diagnosing first',
        note: 'A fixed-scope review with a written, prioritised output.',
      },
      { href: '/digital-transformation/', label: 'digital transformation and legacy replatforming', note: 'When you need more than one project.' },
      { href: '/magento/', label: 'Magento 2 and Adobe Commerce consulting', note: 'Where the shortlist lands for multi-store and B2B.' },
      {
        href: '/magento/consulting/',
        label: 'Magento consulting, once the shortlist has narrowed to it',
        note: 'The data model and scope decisions that come next, and are hard to reverse.',
      },
      { href: '/shopify/', label: 'Shopify and Shopify Plus consulting', note: 'Where it lands when speed to market wins.' },
    ],
    faqs: [
      {
        q: 'Do you consult without doing the build?',
        a: 'Yes, and it often works well. If you want me to do the build afterwards, I can. The plan stays the same whoever does the work.',
      },
      {
        q: 'What does a technical due diligence cover?',
        a: 'Your products and data, how orders and approvals work, integrations, hosting, caching, analytics, and what it costs to change the parts you plan to develop. You learn which problems come from the platform and which come from the process.',
      },
      {
        q: 'Can you assess a proposal from another agency?',
        a: 'Yes. I check whether the scope is complete, whether the order of work is safe, how many integrations there are and what is missing. It is a short and useful piece of work.',
      },
    ],
  },

  /* ── 02 ────────────────────────────────────────────────────────
     Website management.

     This page is the collapse of five briefed URLs into one:
     /expertise/management/, /web-management/, /technology-management/,
     /website-management/ and /website-maintenance/ all described the same
     service under different words, and the brief's own rule is that a page
     exists only when the search intent is distinct. Approved as two pages on
     5 Sep 2026, this being the site-side one.

     The boundary that matters is not against those five, which no longer
     exist. It is against the four platform maintenance pages that do:
     /magento/maintenance/, /shopify/maintenance/, /woocommerce/maintenance/
     and /wordpress/maintenance/. Those are the arrangement on one platform.
     This is the arrangement when the estate is more than one thing and nobody
     owns the whole of it, and it is written to send a single-platform reader
     down to the platform page rather than to compete with it.
     ─────────────────────────────────────────────────────────────── */
  {
    slug: 'website-management',
    icon: 'server',
    cta: 'Discuss ongoing ownership',
    label: 'Website Management',
    num: '02',
    h1: ['Website management for', { text: 'all of your sites.', accent: true }],
    title: 'Website Management Services | Yuvraj Raulji',
    description:
      'Ongoing technical ownership across a web estate: release discipline, patch cadence, monitoring, hosting and the decisions nobody currently makes.',
    eyebrow: 'Ongoing ownership',
    lede:
      'Many website problems happen because nobody is responsible. Updates are not planned, faults go unnoticed, and the one person who can release a change is on holiday. I take over that responsibility, or help your team to.',
    what: [
      'Website management means looking after your site, or several sites, all year. That includes updates, security, monitoring, releases and the small technical decisions that get expensive when they wait.',
      'It is different from support. Support fixes things after they break. Management reduces how often they break, so you should need less support over time.',
      'I document everything, so your own team can take over when you want.',
    ],
    problems: [
      {
        symptom: 'Only one person can release changes',
        body:
          'Everything waits when they are away. The steps are usually not written down, so someone else has to work them out in an emergency.',
      },
      {
        symptom: 'Updates are put off',
        body:
          'The last one broke something, so nobody wants to try again. The gap grows, and security holes stay open.',
      },
      {
        symptom: 'Customers report problems first',
        body:
          'A scheduled job stops or a form no longer sends. The homepage still loads, so the monitoring says everything is fine.',
      },
      {
        symptom: 'Nobody looks after the whole picture',
        body:
          'The website, the store and an old campaign page each belong to someone different. Problems between them belong to nobody.',
      },
    ],
    signals: [
      'You have several sites and nobody responsible for all of them',
      'Releases depend on one person',
      'Security updates are late or missed',
      'You have backups and nobody has ever restored one',
      'The same problems keep coming back',
    ],
    wrong:
      'If you have one site on one platform, choose the maintenance page for that platform, because it costs less. If your team already works well and only needs more people, hiring is the better answer.',
    approach: [
      {
        num: '01',
        title: 'List everything',
        body:
          'Every site, host, domain and certificate, who looks after it and who knows how it works.',
      },
      {
        num: '02',
        title: 'Make releases safe',
        body:
          'A release process that several people can run, with the same steps for testing and live.',
      },
      {
        num: '03',
        title: 'Set a schedule',
        body:
          'Security updates go in quickly and everything else follows a plan, so each update stays small.',
      },
      {
        num: '04',
        title: 'Watch the parts that fail',
        body:
          'Queues, scheduled jobs, integrations, forms, certificates and errors, with alerts to a person. Backups are restored as a test.',
      },
      {
        num: '05',
        title: 'Hand it over',
        body:
          'Your team gets documentation and training, and can run everything without me.',
      },
    ],
    stack: [
      'Deployment pipelines',
      'Staging parity',
      'Security patching',
      'Uptime and error monitoring',
      'Backup and restore testing',
      'DNS and certificates',
      'AWS provisioning',
      'Nginx and PHP-FPM',
      'Cloudflare',
    ],
    cases: ['manufacturing', 'b2b-procurement'],
    posts: ['aws-magento2-server-setup', 'magento2-seo-technical-audit'],
    related: [
      {
        href: '/expertise/ecommerce-management/',
        label: 'eCommerce management, for the day-to-day running of a store',
        note: 'Products, prices, stock and reports.',
      },
      {
        href: '/magento/maintenance/',
        label: 'Magento support and maintenance, when the estate is one Magento store',
        note: 'Patch cadence and release discipline on the platform that needs it most.',
      },
      {
        href: '/wordpress/maintenance/',
        label: 'WordPress maintenance, when the estate is one WordPress site',
        note: 'Core, plugins, hardening and tested backups.',
      },
      {
        href: '/shopify/maintenance/',
        label: 'Shopify maintenance, where the platform carries more of it',
        note: 'Theme, apps and integrations, since Shopify owns the platform layer.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the recurring problem is structural',
        note: 'Sometimes the same problems return because of how the systems were built.',
      },
      {
        href: '/hire/',
        label: 'How engagements work, including the ongoing shape',
        note: 'What a monthly arrangement includes.',
      },
    ],
    faqs: [
      {
        q: 'What is the difference between website management and support?',
        a: 'Support fixes what has already broken. Management means updates, monitoring and safe releases, so that fewer things break.',
      },
      {
        q: 'We only have one website. Do we need this?',
        a: 'Probably not. The maintenance page for your platform is a better fit and costs less. This is for businesses with several sites, or decisions that affect all of them.',
      },
      {
        q: 'Is managed hosting the same thing?',
        a: 'No. Managed hosting looks after the server, and often updates and backups. It does not manage your plugins, test your checkout or notice that a form has stopped sending.',
      },
      {
        q: 'Do you replace our developers?',
        a: 'No. If you have a team, they may only need a routine: an update schedule, a test copy, a backup test and someone responsible for the list. I can set that up and hand it over.',
      },
      {
        q: 'How do we know it is working?',
        a: 'You have fewer problems, updates feel normal, and a release does not depend on one person.',
      },
    ],
  },

  /* ── 03 ────────────────────────────────────────────────────────
     eCommerce management.

     The second half of the collapsed cluster, and the one that survives on
     its own merits: store operations is a genuinely different buyer from
     technical upkeep. A merchandiser asking why a collection is not selling
     and a technology lead asking why deploys wait on one person are not the
     same person and do not search the same thing.

     Its boundary runs against /expertise/website-management/ above, and it is
     stated on both pages: this one is the trading operation, that one is the
     stack underneath it.
     ─────────────────────────────────────────────────────────────── */
  {
    slug: 'ecommerce-management',
    icon: 'performance',
    cta: 'Discuss store operations',
    label: 'eCommerce Management',
    num: '03',
    h1: ['eCommerce management', { text: 'for a store that runs well.', accent: true }],
    title: 'eCommerce Management Services | Yuvraj Raulji',
    description:
      'Running an online store as an operation: catalogue and merchandising, pricing and promotions, order and stock accuracy, reporting and the trading rhythm.',
    eyebrow: 'Store operations',
    lede:
      'After launch, many stores are run by whoever has time. Product data gets untidy, offers are set up by hand and stock is checked twice. I help you set up a routine that keeps the store in order.',
    what: [
      'eCommerce management is the regular work of running an online store: keeping products correct, setting up prices and offers, keeping stock and orders accurate, and producing reports you can use.',
      'It is not marketing and it is not technical maintenance. If you decide to run an offer, this work makes sure that the products, prices and stock are right when it starts.',
      'For most stores, the biggest saving comes from removing manual corrections. If someone checks stock twice or types orders again every week, the system should be doing that work.',
    ],
    problems: [
      {
        symptom: 'Product data is untidy',
        body:
          'Details are missing, categories overlap and some products exist twice. Filters and search give the wrong results.',
      },
      {
        symptom: 'Offers are set up by hand',
        body:
          'Someone changes prices under pressure and has to change them back. Mistakes happen, and some offers run too long.',
      },
      {
        symptom: 'Nobody trusts the stock numbers',
        body:
          'After a few oversells, your team checks everything by hand. It has become part of the job and nobody counts the hours.',
      },
      {
        symptom: 'Nobody uses the reports',
        body:
          'The store, GA4 and your accounts show different numbers, so people decide by feeling.',
      },
    ],
    signals: [
      'Small product changes wait for a developer',
      'Someone types orders again or corrects stock every week',
      'Offers are started and stopped by hand',
      'The quality of product data depends on who added it',
      'Two systems show different revenue and nobody knows why',
    ],
    wrong:
      'If your store is still being built, or the platform is holding you back, solve that first. If you need someone to run campaigns, you need a marketing specialist.',
    approach: [
      {
        num: '01',
        title: 'Look at a normal week',
        body:
          'What your team does, who does it and how long it takes, especially corrections made by hand.',
      },
      {
        num: '02',
        title: 'Tidy the product data',
        body:
          'Missing details, categories, names and duplicates. Search, filters and reports all depend on this.',
      },
      {
        num: '03',
        title: 'Set up prices and offers as rules',
        body:
          'Each offer has a start and an end date in the platform, so it stops by itself.',
      },
      {
        num: '04',
        title: 'Make the numbers match',
        body:
          'We agree which system is right for each number, and a regular check shows any differences.',
      },
      {
        num: '05',
        title: 'Set a routine',
        body:
          'Weekly and monthly tasks, a few useful reports and documentation, so your team can run it without me.',
      },
    ],
    stack: [
      'Catalogue and attribute modelling',
      'Merchandising and collections',
      'Pricing and promotion rules',
      'Stock and inventory accuracy',
      'Order and fulfilment flow',
      'PIM and ERP boundaries',
      'GA4 and event reporting',
      'Mixpanel',
    ],
    cases: ['marketplace', 'sports-nutrition', 'plant-store'],
    posts: ['cro-double-conversion', 'ai-ecommerce-revenue-2026'],
    related: [
      {
        href: '/expertise/website-management/',
        label: 'Website management, for the technical side',
        note: 'Releases, updates, monitoring and hosting.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the platform itself is the constraint',
        note: 'When the platform itself is holding you back.',
      },
      {
        href: '/ai-commerce/',
        label: 'AI for catalogue enrichment and operations',
        note: 'How AI can help with product data, with a person checking.',
      },
      {
        href: '/mixpanel/',
        label: 'Mixpanel, for reports you can use',
        note: 'Agreed events and numbers your team can trust.',
      },
      {
        href: '/magento/integrations/',
        label: 'Magento integrations, for accurate stock',
        note: 'Agreeing which system owns each number.',
      },
      {
        href: '/shopify/optimization/',
        label: 'Shopify store optimisation, for speed and sales',
        note: 'Faster pages and a better checkout.',
      },
    ],
    faqs: [
      {
        q: 'What is eCommerce management?',
        a: 'It is the regular work of running a store: product data, prices, offers, stock, orders and reports. It sits between marketing and the technical side.',
      },
      {
        q: 'How is this different from website management?',
        a: 'Website management covers the technical side: releases, updates, monitoring and hosting. eCommerce management covers what is in the store: products, prices, stock and reports.',
      },
      {
        q: 'Is this the same as running our marketing?',
        a: 'No. Marketing brings people to your store. This work makes sure the products, prices and stock are right when they arrive.',
      },
      {
        q: 'Where does this usually start?',
        a: 'With the work your team does by hand each week, such as typing orders again or checking stock twice. It is usually the easiest cost to remove.',
      },
      {
        q: 'Do you need access to our platform?',
        a: 'To begin with, I only need to read products, orders and reports. If prices, stock or customer data need to change, we agree it first, and your team can see every change.',
      },
    ],
  },

];

export const PILLARS_BY_SLUG: Record<string, Pillar> = Object.fromEntries(
  PILLARS.map((p) => [p.slug, p]),
);

/** Footer and nav use this so a new pillar appears everywhere at once. */
export const PILLAR_LINKS = PILLARS.map((p) => ({
  label: p.label,
  href: pillarHref(p.slug),
}));

/* `RAULJI_TECHNOLOGIES_URL` was re-exported here so the pillar pages could
   reach it in one import. No pillar page ever did, and the constant itself is
   gone with the rest of the company references in lib/home.ts. */
