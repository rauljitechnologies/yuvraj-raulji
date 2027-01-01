/**
 * /services/{slug}/ : the sixteen service pages.
 *
 * ── Why these exist alongside the platform pages ──────────────────────────
 *
 * The site already has eleven technology hubs and twenty-six platform service
 * pages. These sixteen are not a second copy of them, and the difference is
 * intent rather than topic:
 *
 *   /magento/                 the entity page. "Who is a Magento consultant."
 *                             Educational, long, states when Magento is the
 *                             wrong choice.
 *   /magento/consulting/      the advisory spoke. "I need an opinion."
 *   /services/magento-development/
 *                             the build page. "I have a project and I want
 *                             someone to build it." Conversion-framed, scoped,
 *                             with a process and a price conversation at the
 *                             end.
 *
 * A reader searching "magento consultant" and a reader searching "magento
 * development services" want different pages, and until now the second got
 * the first. That is the gap these fill.
 *
 * ── How they are kept from cannibalising ──────────────────────────────────
 *
 * Three mechanisms, in order of how much they are relied on:
 *
 * 1. **Distinct primary keywords, enforced at build.** Every page on this site
 *    declares one, and lib/content-map.ts throws if two claim the same string.
 *    The existing pages own the "consultant" and "<platform> consulting
 *    services" queries; these own "<x> development services", which nothing
 *    claimed. The gate is what makes this a guarantee rather than an
 *    intention.
 *
 * 2. **Every page states what it is not.** `boundary` below is rendered as
 *    visible copy near the top of each page and links to the platform page it
 *    is adjacent to. This is the same device lib/platform-services.ts uses
 *    between migration and upgrade, and the note there is worth repeating:
 *    that line is not a courtesy, it is the thing that stops the two pages
 *    merging.
 *
 * 3. **Different content, not reworded content.** The brief is explicit that
 *    the same copy must not appear on every service page, and the risk is
 *    real with sixteen of them. Each carries its own challenges, its own
 *    solution set, its own process and its own questions. Where two services
 *    genuinely share a technology, they say so and link rather than both
 *    describing it.
 *
 * ── The rule this file is written under ───────────────────────────────────
 *
 * CONTENT-PRINCIPLES.md section 1. No invented client, no invented outcome, no
 * figure without the context that says where it came from. `cases` resolves
 * against the six real builds in WORK_ITEMS; a service with no matching build
 * carries an empty array and the page renders no proof section rather than
 * borrowing someone else's.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

import type { ServiceAnchor } from './platform-services';
import { PRICING } from './pricing';
import { GROWTH_SERVICE_PAGES } from './service-pages-growth';

export interface ServiceChallenge {
  /** The symptom in the buyer's own words. */
  symptom: string;
  /** What it is costing them. */
  impact: string;
}

export interface ServiceSolution {
  name: string;
  body: string;
}

export interface ServiceTechGroup {
  group: string;
  items: readonly string[];
}

export interface ServiceStep {
  num: string;
  title: string;
  body: string;
}

export interface ServicePage {
  slug: string;
  /** Nav and card label. */
  label: string;
  /** Short label for the header dropdown, where width is tight. */
  navLabel: string;
  /**
   * Shown in the header dropdown.
   *
   * Every service is on /services/ and in the sitemap; only ten are in the
   * menu. Seventeen links plus "All services" is a 700px panel that runs off a
   * laptop screen, and a menu nobody can read in one glance is not a menu. The
   * ten are the engagements this site is pointed at: the four platform build
   * pages, the two routes in through a whole project, the frontend, the two
   * AI pages and the retainer.
   *
   * The counts in that paragraph are the only place in this file they are
   * typed rather than derived; the display copy reads them from
   * FEATURED_COUNT_WORD and SERVICE_COUNT_WORD at the bottom.
   */
  featured?: boolean;
  eyebrow: string;
  /**
   * The single H1, held as lines because each break does typographic work.
   *
   * The last line is `{ text, accent: true }` on all seventeen. Every other
   * hero on the site turns on its final line — the homepage, /about/,
   * /pricing/, the four platform hubs — and these were the one group that
   * did not, so seventeen pages carried a headline in flat ink while the
   * rest of the site carried one with a turn in it. The accent run is also
   * what the hero swoosh in app/home.css hangs off, so without it they were
   * the only pages missing the mark as well.
   *
   * The union is written out rather than imported. `DisplayLine` lives in
   * components/homepage/motion.tsx, and the note on `finalHeadline` below
   * states the rule it would break: lib/ does not depend on components/.
   * The shape is structurally identical, so `Lines` accepts it without a
   * cast, and if the two ever disagree the compiler says so at the call
   * site rather than here.
   */
  h1: readonly (string | { readonly text: string; readonly accent?: boolean })[];
  lede: string;
  cta: string;

  title: string;
  description: string;

  primaryKeyword: string;
  /**
   * The other queries this page is written to catch. Reported by
   * scripts/check-keywords.mjs, never enforced, because a page covering a
   * query in its own words rather than in the query's words is this site
   * working as intended.
   *
   * What was removed from these rows when that report was first read: every
   * "hire <x> developer" variant, because /hire/ owns the hire intent and
   * these pages open with a scope rather than an offer of employment; and the
   * "development agency" and "development company" variants, because this
   * site is one person and says so.
   */
  secondaryKeywords: readonly string[];
  searchIntent: string;
  audience: string;
  purpose: string;
  entities: readonly string[];

  /** The extractable definition. Written to stand alone when lifted. */
  quickAnswer: { question: string; answer: string };

  /** Two or three paragraphs of orientation. */
  overview: readonly string[];

  /**
   * What this page is NOT, and where to go instead. Rendered as visible copy.
   * The mechanism that keeps this page off the platform page's query.
   */
  boundary: { body: string; link: ServiceAnchor };

  /**
   * The one table only this page could carry: an order of diagnosis, a URL
   * policy, a comparison. Optional, and it is what keeps a shared template
   * from producing the same page with the nouns changed.
   */
  feature?: {
    marker: string;
    headline: readonly string[];
    intro: string;
    columns: readonly [string, string, string];
    rows: readonly (readonly [string, string, string])[];
  };

  /** A second table, for the ways one tool can be installed. */
  methods?: {
    headline: readonly string[];
    intro: string;
    columns: readonly [string, string, string];
    rows: readonly (readonly [string, string, string])[];
  };

  challenges: readonly ServiceChallenge[];
  solutions: readonly ServiceSolution[];
  technologies: readonly ServiceTechGroup[];
  process: readonly ServiceStep[];

  /** One named store and what was done there. Only what Yuvraj has confirmed; no results. */
  project?: {
    name: string;
    /** `src` without the width, for the -640 and -1200 files. */
    image: { src: string; alt: string };
    body: string;
    did: readonly string[];
  };

  /** A working example drawn under the short answer. Sample data only. */
  demo?: 'one-dashboard';

  /** WORK_ITEMS ids. Empty where no build on the record fits. */
  cases: readonly string[];

  faqs: readonly { q: string; a: string }[];
  /**
   * Where this page connects. Rendered as section 11, between the questions
   * and the closing call to action, which is the same slot the platform
   * pages and the technology hubs put it in.
   *
   * These seventeen pages shipped without one. The in-content link graph of
   * the exported site says what that cost: each of them had one or two pages
   * linking to it and three to seven links out, against thirteen to seventeen
   * out on every platform spoke. A page at the end of the funnel with no way
   * onward is a dead end for a reader and a leaf for a crawler.
   *
   * `boundary.link` is deliberately not repeated here: it is already rendered
   * high on the page, in section 04, where it does more work.
   */
  related: readonly ServiceAnchor[];
  /**
   * Plain strings, not `DisplayLine`.
   *
   * An accent on the last line would read well and `Lines` accepts it, but
   * `DisplayLine` lives in components/homepage/motion.tsx and importing it
   * here would make lib/ depend on components/, which is backwards. The
   * default `Lines` behaviour already puts the weight on the last line, so
   * the typographic emphasis is there without the dependency.
   */
  finalHeadline: readonly string[];
}

/* ═══════════════════════════════════════════════════════════════
   THE SEVENTEEN

   Ten shipped first. Six more were added to close the gap against
   the service list in the brief, and each one was added only where
   it owns a query none of the ten could own without competing with
   itself:

     adobe-commerce-development   the licensed platform, not Open Source
     shopify-plus-development     the tier, not the platform
     nextjs-development     the framework, not the application
     custom-module-development    the extension, not the build around it
     erp-crm-integration          the business systems, not the API itself
     workflow-automation          the operation, not the model

   Three existing pages gave ground so the new ones are not
   competing with their own site: Magento handed over "adobe
   commerce development" and "custom magento module development",
   Shopify handed over "shopify plus development", and full stack
   handed over the Next.js and React queries. The content-map gate
   in lib/content-map.ts is what proves it.

   The seventeenth, ai-ecommerce-development, was added for a query
   that fell between three pages and was therefore owned by none of
   them: generative-ai owns the AI feature built against a platform
   that is staying, ecommerce-development owns the store build with
   no AI in the brief, and /ai-commerce/ is the hub and owns the
   entity term rather than a service. The build where the two are
   one project had no page, so "ai ecommerce development" was a
   query this site could not answer. It takes no ground from the
   other three: each one's boundary block names it, and it names
   them back.
   ═══════════════════════════════════════════════════════════════ */

export const SERVICE_PAGES: readonly ServicePage[] = [
  /* ── 1. Magento ─────────────────────────────────────────────── */
  {
    slug: 'magento-development',
    featured: true,
    label: 'Magento 2 Development',
    navLabel: 'Magento Development',
    eyebrow: 'Magento 2 | Open Source',
    h1: ['Magento development', 'for catalogues that have', { text: 'outgrown the defaults.', accent: true }],
    lede:
      'I build custom modules, multi-store setups and B2B workflows on Magento 2, and I fix slow stores. I have nine years on the platform, mostly on stores with very large catalogues.',
    cta: 'Discuss Your Magento Project',
    title: 'Magento 2 Development Services | Yuvraj Raulji',
    description:
      'Magento 2 and Adobe Commerce development: custom modules, multi-store, B2B workflows, ERP integration and performance engineering. Large catalogues included.',
    primaryKeyword: 'magento development services',
    secondaryKeywords: [
      'magento 2 development company',
      'magento b2b development',
    ],
    searchIntent: 'Commercial. Someone with a Magento build or a Magento problem, looking for who does it.',
    audience: 'Businesses and agencies running Magento 2 or Adobe Commerce at a size where the defaults stopped being enough.',
    purpose: 'Own the Magento development query, show the depth behind it, and route an advisory reader to the consulting page instead.',
    entities: ['Magento 2', 'Adobe Commerce', 'Yuvraj Raulji', 'B2B Commerce', 'Multi-store'],
    quickAnswer: {
      question: 'What does Magento 2 development involve?',
      answer:
        'Magento 2 development covers custom modules, multi-store and multi-currency setups, B2B quotes and approvals, connections to ERP, CRM, payment and delivery systems, and the caching and database work that keeps a large catalogue fast. I have worked on large multi-store Magento 2 platforms, including caching, database tuning and automated B2B orders and quotes.',
    },
    overview: [
      'Magento works well out of the box until the business grows. The catalogue gets too big for the default indexing, a second store is added, or a customer needs an approval step before ordering. From then on you need someone who knows how the platform works inside.',
      'I write modules the way Magento expects, so upgrades stay manageable. I set up multi-store so that shared logic is written once. For B2B, I start with how your customers buy today, including the steps that only your sales team knows about.',
    ],
    boundary: {
      body:
        'This page is about building. If you are still choosing a platform, or want an opinion on someone else’s proposal, start with consulting. It costs less.',
      link: {
        href: '/magento/consulting/',
        label: 'Magento consulting, for advice before you build',
      },
    },
    challenges: [
      {
        symptom: 'The catalogue grew and the store got slow.',
        impact: 'Reindexing takes hours, category pages time out, and the only suggestion is more servers.',
      },
      {
        symptom: 'Every upgrade breaks something.',
        impact: 'Changes were made to Magento’s core code, so each release means a week of finding and fixing bugs.',
      },
      {
        symptom: 'B2B customers are handled by email and spreadsheet.',
        impact: 'Quotes, approvals and customer prices sit outside the store, with no record of who agreed what.',
      },
      {
        symptom: 'The ERP and the store disagree about stock.',
        impact: 'You oversell, and your support team spends its time correcting numbers.',
      },
    ],
    solutions: [
      {
        name: 'Custom modules',
        body: 'Built with plugins and dependency injection, the way Magento recommends. A small version upgrade should not force changes to your code.',
      },
      {
        name: 'Multiple stores and currencies',
        body: 'One setup for shared settings, with separate languages, taxes and prices for each market where you need them.',
      },
      {
        name: 'B2B quotes and approvals',
        body: 'Company accounts, user permissions and approval steps. I have built five-level approval chains for development, orders, quotes and vendor management.',
      },
      {
        name: 'Faster pages',
        body: 'Varnish, Redis, full-page cache, Elasticsearch and database work, measured before and after.',
      },
      {
        name: 'Connections to your other systems',
        body: 'ERP, CRM, payment, delivery and PIM systems, connected through REST or GraphQL, with retries when something fails.',
      },
    ],
    technologies: [
      { group: 'Platform', items: ['Magento 2', 'Adobe Commerce', 'Magento B2B', 'MSI'] },
      { group: 'Language & data', items: ['PHP', 'MySQL', 'GraphQL', 'REST APIs'] },
      { group: 'Performance', items: ['Varnish', 'Redis', 'Elasticsearch', 'RabbitMQ', 'Cloudflare'] },
      { group: 'Infrastructure', items: ['AWS EC2', 'RDS', 'S3', 'Docker', 'Jenkins', 'GitLab CI'] },
    ],
    process: [
      {
        num: '01',
        title: 'Look at the store you have',
        body: 'I go through the code, the extensions, the server and the catalogue, and tell you what is in good shape and what is not.',
      },
      {
        num: '02',
        title: 'Agree the scope',
        body: 'You get a written list of what is included and what is not, with a price. We settle the data model and the integrations at this point too.',
      },
      {
        num: '03',
        title: 'Build in small releases',
        body: 'You see working pieces on a staging site as they are finished, so a wrong turn is caught in days.',
      },
      {
        num: '04',
        title: 'Test with your catalogue',
        body: 'Checkout, search and category pages are tested with your full product data, because twelve sample products prove very little.',
      },
      {
        num: '05',
        title: 'Launch and hand over',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['b2b-procurement', 'marketplace', 'manufacturing'],
    faqs: [
      {
        q: 'Do you work on Magento 2 or Adobe Commerce?',
        a: 'Yes, both. They share the same core, so most of the work is the same. Adobe Commerce adds B2B features and staging.',
      },
      {
        q: 'Can you work on an existing Magento build you did not write?',
        a: 'Yes, and most of my Magento work is like this. I read the code first and quote after that, because an estimate made without looking is a guess.',
      },
      {
        q: 'Our Magento is on an old version. Is upgrading or rebuilding cheaper?',
        a: 'It depends on how the custom code was written. Clean code can be upgraded. Code that changes the core may cost more to carry forward than to replace. A few days of checking will tell us which you have.',
      },
      {
        q: 'Do you do Magento performance work on its own?',
        a: 'Yes. I start by finding where the time goes, then fix it and measure again.',
      },
    ],
    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The entity page above this one, including the catalogues Magento is the wrong answer for.',
      },
      {
        href: '/services/adobe-commerce-development/',
        label: 'Adobe Commerce, if the licence is in the picture',
        note: 'Company accounts, shared catalogues and purchase approvals, which Open Source does not carry.',
      },
      {
        href: '/services/custom-module-development/',
        label: 'Custom modules, against the documented extension points',
        note: 'The part of a Magento build that decides what the next upgrade costs.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento performance work on a store already live',
        note: 'Varnish, Redis, the indexers and the database, once catalogue scale is the problem.',
      },
      {
        href: '/insights/aws-magento2-server-setup/',
        label: 'The production server setup behind a build like this',
        note: 'EC2, RDS, Varnish and Redis, and why each is sized the way it is.',
      },
      {
        href: '/pricing/',
        label: 'How a build like this is scoped and priced',
        note: 'Fixed scope, retainer or hourly, and which one fits work with a defined end.',
      },
      {
        href: '/services/ecommerce-development/',
        label: 'eCommerce development, if the platform is not chosen yet',
        note: 'How to choose the platform before the build starts.',
      },
    ],

    finalHeadline: ['Magento project', 'that needs doing properly?'],
  },

  /* ── 2. Shopify ─────────────────────────────────────────────── */
  {
    slug: 'shopify-development',
    featured: true,
    label: 'Shopify Development',
    navLabel: 'Shopify Development',
    eyebrow: 'Shopify | Liquid | Apps',
    h1: ['Shopify development', 'for brands that have', { text: 'outgrown the theme.', accent: true }],
    lede:
      'Custom Shopify themes, private apps, checkout work and app clean-up. This is for stores that are selling well but have become slow or hard to change.',
    cta: 'Discuss Your Shopify Project',
    title: 'Hire a Shopify Developer | Shopify Development Services',
    description:
      'Hire a senior Shopify developer for custom themes, private apps, checkout extensions and app clean-up. A written price first, and you work with me directly.',
    primaryKeyword: 'shopify development services',
    secondaryKeywords: [
      'hire shopify developer',
      'custom shopify theme development',
      'shopify liquid development',
      'shopify theme development',
      'shopify checkout extensibility',
    ],
    searchIntent: 'Commercial. A D2C brand or agency with Shopify work that a theme editor cannot do.',
    audience: 'D2C brands on Shopify or Shopify Plus, and agencies needing senior Shopify engineering on client work.',
    purpose: 'Own the Shopify development query and separate real engineering from theme configuration.',
    entities: ['Shopify', 'Shopify Plus', 'Liquid', 'Storefront API', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'What does Shopify development cover beyond installing a theme?',
      answer:
        'Custom Shopify development covers what the theme editor cannot do. That includes custom themes your team can edit without a developer, private apps, replacing overlapping apps that slow the store down, and connections to ERP, PIM and fulfilment systems. On Shopify Plus it also includes changes to the checkout.',
    },
    overview: [
      'Shopify lets a brand launch quickly and run without a developer, and for many stores that is enough. You need development help when you want something the theme or the app store does not offer.',
      'Most projects start in one of three ways. The theme has so many custom sections that nobody wants to touch it. The store runs a dozen apps and several do the same job. Or an ERP or delivery partner has to stay in sync with Shopify in real time.',
    ],
    boundary: {
      body:
        'This page is about building on Shopify. If you are moving to Shopify from another platform, see the migration page.',
      link: {
        href: '/shopify/migration/',
        label: 'Shopify migration, for moving to Shopify',
      },
    },
    challenges: [
      {
        symptom: 'Nobody wants to touch the theme.',
        impact: 'Every change costs more than it should, and your marketing team has stopped asking.',
      },
      {
        symptom: 'You have twelve apps and each adds scripts to every page.',
        impact: 'The store is slow, the monthly bill is high and some apps do the same job.',
      },
      {
        symptom: 'You need the checkout to do something Shopify does not offer.',
        impact: 'Workarounds were added to the theme, and they break when Shopify updates.',
      },
      {
        symptom: 'Stock and orders have to match another system.',
        impact: 'Someone exports files by hand, and you oversell in between.',
      },
    ],
    solutions: [
      {
        name: 'A theme your team can edit',
        body: 'Your team can change layouts and build landing pages without opening a ticket.',
      },
      {
        name: 'Custom apps',
        body: 'Built on Shopify’s Admin and Storefront APIs and deployed under your own account.',
      },
      {
        name: 'Features your theme does not have',
        body: 'Cart rules, bundles, subscriptions and product configurators. Changing the checkout itself needs Shopify Plus, which has its own page.',
      },
      {
        name: 'Fewer apps',
        body: 'I check what each app does, replace overlapping ones with custom code where that costs less over two years, and measure page weight before and after.',
      },
      {
        name: 'Connections to your other systems',
        body: 'ERP, PIM, delivery and subscription platforms, with regular checks that both sides agree.',
      },
    ],
    technologies: [
      { group: 'Platform', items: ['Shopify', 'Shopify Plus', 'Liquid', 'Shopify Functions'] },
      { group: 'APIs', items: ['Storefront API', 'Admin API', 'GraphQL', 'Webhooks'] },
      { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'Hydrogen', 'Next.js'] },
      { group: 'Integration', items: ['ERP connectors', '3PL', 'Payment gateways', 'Klaviyo'] },
    ],
    process: [
      {
        num: '01',
        title: 'Review the theme and apps',
        body: 'I check what each app does, what it costs, and how much it slows the store down.',
      },
      {
        num: '02',
        title: 'Decide what to build',
        body: 'Some needs are met by a setting, some by an app and some by custom code. We agree which is which, with a written price.',
      },
      {
        num: '03',
        title: 'Work on a copy of the theme',
        body: 'Changes are made on an unpublished theme, so your live store keeps selling while you review them.',
      },
      {
        num: '04',
        title: 'Try it as your team would',
        body: 'Someone from your team builds a page with the new sections before launch. If they get stuck, I change the sections.',
      },
      {
        num: '05',
        title: 'Publish and hand over',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['plant-store', 'sports-nutrition', 'fashion-d2c'],
    faqs: [
      {
        q: 'How do I hire you as a Shopify developer?',
        a: `Send me your store address and what you need. We have a free 30-minute call, then you get a written scope and a price before you commit. Hourly work starts at ${PRICING.hourly.tiers[0].display} for international clients, and you work with me directly.`,
      },
      {
        q: 'Do I need Shopify Plus for custom development?',
        a: 'For most work, no. Themes, custom apps and integrations run on standard Shopify. You need Plus for deeper checkout changes, custom Functions and extra stores under one account.',
      },
      {
        q: 'Can you reduce the number of apps we are paying for?',
        a: 'Often. I check what each app does, which ones overlap, and which cost less to replace over two years. Removing apps usually makes the store faster too.',
      },
      {
        q: 'Will custom work break when Shopify updates?',
        a: 'Not if it uses the methods Shopify supports, such as extensions and Functions. Workarounds do break, and replacing them is part of this work.',
      },
      {
        q: 'Do you build headless Shopify storefronts?',
        a: 'Yes, with the Storefront API and Next.js or Hydrogen. Many stores do not need it, and the headless commerce page explains when it makes sense.',
      },
    ],
    related: [
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The entity page above this one, including the limits no build can engineer around.',
      },
      {
        href: '/services/shopify-plus-development/',
        label: 'Shopify Plus, if the work needs the tier',
        note: 'Checkout extensibility, Functions and B2B, which are the only reasons to upgrade.',
      },
      {
        href: '/shopify/integrations/',
        label: 'Shopify integrations, platform-specific',
        note: 'ERP, 3PL and payment connections, and what happens while one of them is down.',
      },
      {
        href: '/insights/shopify-headless-nextjs-guide/',
        label: 'Shopify behind a Next.js storefront, implemented',
        note: 'The Storefront API route, and the decisions made before the first component.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Performance optimization on a store already live',
        note: 'App scripts, theme weight and Core Web Vitals, measured before anything is changed.',
      },
      {
        href: '/pricing/',
        label: 'How a build like this is scoped and priced',
        note: 'A written scope and a figure before anything is committed to.',
      },
      {
        href: '/services/ecommerce-development/',
        label: 'eCommerce development, if the platform is not chosen yet',
        note: 'How to choose the platform before the build starts.',
      },
    ],

    finalHeadline: ['Shopify work', 'a theme editor cannot do?'],
  },

  /* ── 3. Full stack ──────────────────────────────────────────── */
  {
    slug: 'full-stack-development',
    label: 'Full Stack Development',
    navLabel: 'Full Stack Development',
    eyebrow: 'Next.js | React | Node.js',
    h1: ['Full stack development', 'for the product around', { text: 'the commerce platform.', accent: true }],
    lede:
      'I build internal tools, customer portals and custom applications with Next.js, React and Node.js, and connect them to the store and systems you already have.',
    cta: 'Discuss a build',
    title: 'Full Stack Development Services | Yuvraj Raulji',
    description:
      'Full stack development on Next.js, React and Node.js: customer portals, internal tools, dashboards and custom applications around your commerce platform.',
    primaryKeyword: 'full stack development services',
    secondaryKeywords: [
      'custom portal development',
      'internal tools development',
      'custom web application development',
    ],
    searchIntent: 'Commercial. Someone needing an application built, not a storefront configured.',
    audience: 'Businesses needing a custom application, portal or internal tool, usually adjacent to a commerce platform they already run.',
    purpose: 'Own the full stack development query and show that the commerce depth is what makes the application work.',
    entities: ['Next.js', 'React', 'Node.js', 'TypeScript', 'GraphQL', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'What kind of full stack work is this?',
      answer:
        'Customer and dealer portals, internal tools, reporting dashboards and custom applications, built with Next.js, React, TypeScript and Node.js. Most of them have to work with a store, an ERP or both, so connecting those systems is a large part of the job.',
    },
    overview: [
      'A lot of eCommerce work happens outside the store: the portal your dealers log in to, the tool your operations team uses to correct orders, the dashboard you check on Monday morning. A commerce platform is not made for those jobs.',
      'The screens are usually the straightforward part. The harder part is keeping the application and the systems behind it in agreement, even when one of them is slow or offline. I plan that first.',
    ],
    boundary: {
      body:
        'This page is about custom applications. If you need a store on an existing platform, see the Magento or Shopify pages.',
      link: {
        href: '/nextjs/',
        label: 'Next.js in depth, including when a framework is the wrong answer',
      },
    },
    challenges: [
      {
        symptom: 'Your operations run on spreadsheets.',
        impact: 'Only two people understand them, there is no record of changes, and training a third takes months.',
      },
      {
        symptom: 'B2B customers want to help themselves and cannot.',
        impact: 'Order status, reorders and invoices all go through email, so more customers means more admin.',
      },
      {
        symptom: 'Your main report is a manual export.',
        impact: 'You make decisions with numbers that are a week old and sometimes wrong.',
      },
      {
        symptom: 'Nobody will touch an old integration.',
        impact: 'It fails without telling anyone, and someone fixes the data by hand days later.',
      },
    ],
    solutions: [
      {
        name: 'Customer and dealer portals',
        body: 'Customers log in to see orders, reorder and download invoices. The data comes straight from your store and ERP.',
      },
      {
        name: 'Internal tools',
        body: 'The jobs your team does in spreadsheets today, with permissions, a history of changes and checks that catch mistakes.',
      },
      {
        name: 'Dashboards and reports',
        body: 'Numbers taken from the systems that own them, with each one clearly defined so two departments do not argue about revenue.',
      },
      {
        name: 'APIs and integration services',
        body: 'A service between your systems that passes data across, tries again after a failure and tells someone when it cannot.',
      },
      {
        name: 'Pages that load the right way',
        body: 'Each page is built in advance, refreshed on a schedule or created on request, depending on how often its data changes.',
      },
    ],
    technologies: [
      { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Backend', items: ['Node.js', 'PHP', 'Laravel', 'GraphQL', 'REST APIs'] },
      { group: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch'] },
      { group: 'Infrastructure', items: ['AWS', 'Vercel', 'Docker', 'GitLab CI', 'Jenkins'] },
    ],
    process: [
      {
        num: '01',
        title: 'Sit with the people who use it',
        body: 'I want to see the spreadsheet, the inbox and the workarounds before I suggest any screens.',
      },
      {
        num: '02',
        title: 'Plan the data first',
        body: 'We agree which system holds each piece of information, and what the application may read or change.',
      },
      {
        num: '03',
        title: 'Build one complete task',
        body: 'The first release does one job from start to finish, so people can use it and tell us what is missing.',
      },
      {
        num: '04',
        title: 'Test logins, limits and failures',
        body: 'I check who can see what, and what users see when the store or the ERP is not responding.',
      },
      {
        num: '05',
        title: 'Move people across',
        body: 'The old process stays available until the new one has proved itself. Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['b2b-procurement', 'manufacturing'],
    faqs: [
      {
        q: 'Do you only build things connected to eCommerce?',
        a: 'No. Most of my experience is in eCommerce, and that is where I am most useful. I also build business applications that have no store. If your project depends on a field I do not know, I will tell you.',
      },
      {
        q: 'Can you work inside our existing codebase and team?',
        a: 'Yes. I work in your repository, with your tasks and review process, for a fixed period. The pricing page explains how that works.',
      },
      {
        q: 'Do you use a database, and which one?',
        a: 'Usually PostgreSQL or MySQL, depending on your data. I also check whether the application needs its own copy at all, because two copies tend to drift apart.',
      },
      {
        q: 'What about hosting and deployment?',
        a: 'AWS if you already use it, or Vercel for a Next.js application with a small team. I write down the release steps, so more than one person can do it.',
      },
    ],
    related: [
      {
        href: '/services/ecommerce-dashboard/',
        label: 'eCommerce dashboard development',
        note: 'Orders and stock from several stores on one screen, with a demo to try.',
      },
      {
        href: '/services/nodejs-development/',
        label: 'Node.js development, for the backend alone',
        note: 'APIs, webhooks and queues without the interface.',
      },
      {
        href: '/services/nextjs-development/',
        label: 'Next.js and React development, the frontend half',
        note: 'Where each page renders, which is most of what a Next.js application is.',
      },
      {
        href: '/services/api-integration/',
        label: 'The API layer the application talks to',
        note: 'Retries, duplicates, and the field that has never been null before.',
      },
      {
        href: '/work/b2b-procurement/',
        label: 'A procurement platform on the record',
        note: 'The dealer-facing application behind the approval workflow.',
      },
      {
        href: '/work/manufacturing/',
        label: 'A manufacturer platform on the record',
        note: 'A website built for engineers.',
      },
      {
        href: '/headless-commerce/',
        label: 'Headless commerce, when the application is a storefront',
        note: 'The decision this page does not assume you have made.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Architecture first, when the system boundaries are not settled',
        note: 'What the application owns and what the platform owns, written down.',
      },
    ],

    finalHeadline: ['Something to build', 'that is not a storefront?'],
  },

  /* ── 4. Headless ────────────────────────────────────────────── */
  {
    slug: 'headless-commerce',
    featured: true,
    label: 'Headless Commerce Development',
    navLabel: 'Headless Commerce',
    eyebrow: 'Composable | API-first',
    h1: ['Headless commerce,', 'when the trade is', { text: 'actually worth making.', accent: true }],
    lede:
      'Headless storefronts built with Next.js and React over GraphQL. I also tell you when your store does not need one, because many do not.',
    cta: 'Discuss a headless build',
    title: 'Headless Commerce Development | Yuvraj Raulji',
    description:
      'Headless and composable commerce: Next.js and React storefronts over the Storefront API and GraphQL, with the trade-offs named before the decision.',
    primaryKeyword: 'headless commerce development',
    secondaryKeywords: [
      'headless ecommerce development services',
      'composable commerce development',
      'next.js headless storefront',
      'shopify headless development',
      'magento pwa development',
    ],
    searchIntent: 'Commercial, with a decision still partly open. Someone considering headless and looking for who builds it.',
    audience: 'Brands and agencies evaluating or committed to a decoupled storefront.',
    purpose: 'Own the headless development query, build well for the cases that justify it, and disqualify the ones that do not.',
    entities: ['Headless Commerce', 'Composable Commerce', 'Next.js', 'GraphQL', 'Storefront API'],
    quickAnswer: {
      question: 'When is headless commerce the right choice?',
      answer:
        'Headless makes sense when your theme cannot reach the speed you need, when one catalogue has to serve several channels, when the design is not possible in the platform’s templates, or when the frontend and backend teams need to release separately. If none of these applies, a well-built theme is cheaper to run and usually just as good for customers.',
    },
    overview: [
      'Going headless means your storefront becomes a separate application that talks to the commerce platform through an API. For some stores that is the right move. For many others, a faster theme gives most of the benefit for much less money.',
      'It helps when you need more control over page speed, over the frontend, or over how often you release changes. We check whether any of those is a real problem for you before planning a build.',
    ],
    boundary: {
      body:
        'This page is about building a headless storefront. If you have not decided yet, look at the architecture page first.',
      link: {
        href: '/headless-commerce/architecture/',
        label: 'Headless architecture, for the planning',
      },
    },
    challenges: [
      {
        symptom: 'Core Web Vitals do not improve, whatever you try.',
        impact: 'The theme limits how fast pages can be, and you are paying for ads that lead to slow pages.',
      },
      {
        symptom: 'The same products go to a website, an app and a marketplace.',
        impact: 'Three teams keep three versions of the same information.',
      },
      {
        symptom: 'Your frontend team waits for backend releases.',
        impact: 'Even a small layout change has to wait.',
      },
      {
        symptom: 'An earlier headless build is half finished.',
        impact: 'You maintain two storefronts, and there is no written plan for finishing.',
      },
    ],
    solutions: [
      {
        name: 'Deciding if you need it',
        body: 'We check whether you need it, what the current setup is costing you, and what a headless one would cost to run. Sometimes I advise against it.',
      },
      {
        name: 'Storefront setup',
        body: 'Next.js connected through the Storefront API or GraphQL, with caching planned around how often your catalogue changes.',
      },
      {
        name: 'How each page loads',
        body: 'Catalogue pages are built in advance, changing content is refreshed, and personal pages are created per visitor.',
      },
      {
        name: 'Moving in stages',
        body: 'Pages move across in stages where the risk calls for it, while the old storefront keeps selling.',
      },
      {
        name: 'Speed targets in the scope',
        body: 'Speed targets are written into the scope as numbers and measured on real devices.',
      },
    ],
    technologies: [
      { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Commerce APIs', items: ['Shopify Storefront API', 'Magento GraphQL', 'REST', 'Hydrogen'] },
      { group: 'Delivery', items: ['Vercel', 'Cloudflare', 'ISR', 'Edge caching'] },
      { group: 'Measurement', items: ['Core Web Vitals', 'Lighthouse', 'GA4', 'Real user monitoring'] },
    ],
    process: [
      {
        num: '01',
        title: 'Check that you need it',
        body: 'We compare a headless build with a faster theme, including what each costs to run every month.',
      },
      {
        num: '02',
        title: 'Choose how pages load',
        body: 'Product, category, cart and account pages each need a different approach. I write down which one and why.',
      },
      {
        num: '03',
        title: 'Build one type of page first',
        body: 'Usually the product page. We measure it on real phones before building the rest.',
      },
      {
        num: '04',
        title: 'Move over in stages',
        body: 'Where the risk calls for it, the new pages go live a few at a time while the old storefront keeps working.',
      },
      {
        num: '05',
        title: 'Watch it and hand over',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['fashion-d2c'],
    faqs: [
      {
        q: 'Will headless make our store faster?',
        a: 'It can, but not by itself. The theme no longer limits you, and the speed then depends on how well the storefront is built. A poor headless build can be slower than a good theme.',
      },
      {
        q: 'Can we go headless gradually?',
        a: 'Usually, yes. Pages move one type at a time while the old storefront serves the rest. It takes longer than switching at once, and it is safer for a store with a lot of traffic.',
      },
      {
        q: 'What does headless cost to run afterwards?',
        a: 'You will have a frontend to maintain, separate hosting to pay for, and a need for frontend developers. Include these when you decide.',
      },
      {
        q: 'Does headless work with Magento as well as Shopify?',
        a: 'Yes, through Magento GraphQL, and PWA Studio is another option. Magento gives you more control over the API and more to look after.',
      },
    ],
    related: [
      {
        href: '/headless-commerce/',
        label: 'Headless and composable commerce, and when decoupling pays',
        note: 'The entity page above this one, written to talk you out of it where it does not.',
      },
      {
        href: '/services/nextjs-development/',
        label: 'Next.js and React development, the framework underneath',
        note: 'Rendering tiers, caching and the data layer, decided before the first component.',
      },
      {
        href: '/headless-commerce/optimization/',
        label: 'Storefront performance on a decoupled build already live',
        note: 'Caching, page loading and JavaScript size.',
      },
      {
        href: '/work/fashion-d2c/',
        label: 'A decoupled storefront on the record',
        note: 'The one headless build here, and the decision inside it.',
      },
      {
        href: '/insights/shopify-headless-nextjs-guide/',
        label: 'The Shopify and Next.js route, written out',
        note: 'Storefront API, Hydrogen against plain Next.js, and where each one costs more.',
      },
      {
        href: '/insights/magento2-pwa-studio-headless/',
        label: 'The Magento and PWA Studio route, written out',
        note: 'What Venia gives you, and what you end up replacing anyway.',
      },
      {
        href: '/headless-commerce/migration/',
        label: 'Headless migration, one template at a time',
        note: 'When a live store moves to a new storefront.',
      },
    ],

    finalHeadline: ['Considering headless?', 'Start with whether to.'],
  },

  /* ── 5. Architecture ────────────────────────────────────────── */
  {
    slug: 'ecommerce-architecture',
    label: 'eCommerce Architecture',
    navLabel: 'eCommerce Architecture',
    eyebrow: 'Architecture | Scale',
    h1: ['eCommerce architecture', 'for decisions that are', { text: 'expensive to reverse.', accent: true }],
    lede:
      'I help you choose the platform, plan the integrations and design the system before anyone writes code, because those choices decide most of the cost.',
    cta: 'Discuss an architecture engagement',
    title: 'eCommerce Architecture Services | Yuvraj Raulji',
    description:
      'Enterprise eCommerce architecture: platform selection, system and integration design, multi-store structure, scale planning and technical due diligence.',
    primaryKeyword: 'ecommerce architecture services',
    secondaryKeywords: [
      'enterprise ecommerce architect',
      'ecommerce system design',
      'commerce platform selection',
      'ecommerce technical due diligence',
      'ecommerce scalability consulting',
    ],
    searchIntent: 'Commercial and high-stakes. Someone facing a decision rather than a task.',
    audience: 'Engineering leaders, operations directors and businesses facing a platform or architecture decision with real cost attached.',
    purpose: 'Own the architecture query, and be the page a reader opens before committing to a build.',
    entities: ['eCommerce Architecture', 'Enterprise eCommerce', 'System Design', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'What does an eCommerce architecture engagement produce?',
      answer:
        'You get a written document. It covers the options, what each would cost to build and run, where each could fail, and which one I recommend and why. It usually includes the platform, which system owns product and customer data, how the systems connect, and what happens at three times your current volume.',
    },
    overview: [
      'Many expensive problems come from a quick decision made two years earlier. The platform was chosen after a good sales demo. Two systems were connected directly because it was faster. The data was set up for one warehouse, and now there are three.',
      'You usually find out later, when a second brand cannot be launched or the ERP connection fails on busy days. I work through those decisions with you now and write down the reasons, while changing your mind is still cheap.',
    ],
    boundary: {
      body:
        'This page is about planning, and you get a written document. If you have already decided and need it built, see the platform pages.',
      link: {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, for platform selection and due diligence',
      },
    },
    challenges: [
      {
        symptom: 'Three vendors suggest three different platforms.',
        impact: 'Nobody in your team can check the technical claims, so the best presentation may win.',
      },
      {
        symptom: 'A second brand or market means building again.',
        impact: 'The system was planned for one store, one currency and one country.',
      },
      {
        symptom: 'Every system is connected to every other.',
        impact: 'Each new system adds more connections, and nobody can change one safely.',
      },
      {
        symptom: 'Nobody knows what happens at three times the traffic.',
        impact: 'You pay for extra servers and hope they are enough on the day.',
      },
    ],
    solutions: [
      {
        name: 'Choosing a platform, with the reasons',
        body: 'Your requirements against each option, the cost to build and run it, and what each one is bad at.',
      },
      {
        name: 'Which system owns which data',
        body: 'Which system owns products, prices, stock and customers, and what the others can do with that data.',
      },
      {
        name: 'How your systems connect',
        body: 'For each connection, we decide whether it should be instant, queued or scheduled, based on what happens when one side is down.',
      },
      {
        name: 'Several brands and markets',
        body: 'Set up so that a second brand, market or currency does not mean building again.',
      },
      {
        name: 'Planning for growth and failures',
        body: 'What breaks first as you grow, what happens then, and what it costs to raise the limit.',
      },
      {
        name: 'A second opinion',
        body: 'An independent opinion on a codebase, a proposal or a quote, if nobody in your team can check it.',
      },
    ],
    technologies: [
      { group: 'Platforms assessed', items: ['Magento 2', 'Adobe Commerce', 'Shopify Plus', 'WooCommerce', 'Headless'] },
      { group: 'Integration', items: ['REST', 'GraphQL', 'Webhooks', 'RabbitMQ', 'ETL'] },
      { group: 'Scale', items: ['Varnish', 'Redis', 'Elasticsearch', 'CDN', 'Read replicas'] },
      { group: 'Infrastructure', items: ['AWS', 'Docker', 'CI/CD', 'Observability'] },
    ],
    process: [
      {
        num: '01',
        title: 'The actual question',
        body: 'Often not the one in the brief. "Which platform" is usually "what does this business need the platform to do in three years", and the second question has a defensible answer.',
      },
      {
        num: '02',
        title: 'Read what exists',
        body: 'The codebase, the integrations, the data, the release process, and the numbers. Opinions here are worth little without reading the thing first.',
      },
      {
        num: '03',
        title: 'Options, with costs attached',
        body: 'Two or three real options, what each costs to build and to run, and what each would be bad at. An option with no stated downside has not been examined.',
      },
      {
        num: '04',
        title: 'A recommendation that can be argued with',
        body: 'One recommendation, the reasoning, and the conditions under which it would change. Written so someone who disagrees can say precisely where.',
      },
      {
        num: '05',
        title: 'A sequence, if it is wanted',
        body: 'What to do first, what can wait, and what must not start until something else is finished. Phasing is where most good architecture decisions are lost.',
      },
    ],
    cases: ['b2b-procurement', 'marketplace', 'manufacturing', 'fashion-d2c'],
    faqs: [
      {
        q: 'How long does an architecture engagement take?',
        a: 'Choosing a platform or checking a proposal usually takes one to three weeks. Planning a full platform move takes longer and works better in stages.',
      },
      {
        q: 'Will you recommend a platform you do not work on?',
        a: 'Yes. If another platform suits you better, I will say so. Otherwise the advice would not be worth paying for.',
      },
      {
        q: 'Can you review a proposal from another vendor?',
        a: 'Yes. An independent check costs a small part of the project and can prevent an expensive mistake.',
      },
      {
        q: 'Do you stay involved after the architecture is agreed?',
        a: 'Yes, if you want me to. Regular reviews during the build help the team keep to the plan, and that does not have to be a full-time arrangement.',
      },
    ],
    related: [
      {
        href: '/services/ecommerce-migration/',
        label: 'eCommerce migration, once the target is chosen',
        note: 'Turning the architecture decision into a safe cutover.',
      },
      {
        href: '/technology-partner/',
        label: 'A technology partner, beyond one decision',
        note: 'When the architecture is the first of several questions.',
      },
      {
        href: '/services/ecommerce-development/',
        label: 'The build that follows the decision',
        note: 'Once the platform is chosen, this is the shape of the work.',
      },
      {
        href: '/magento-shopify-migration/',
        label: 'Magento and Shopify compared, in both directions',
        note: 'The commonest version of this decision, including when neither move is the answer.',
      },
      {
        href: '/services/erp-crm-integration/',
        label: 'Integration architecture, system by system',
        note: 'Which system owns each field, which is the decision the rest hangs off.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Scale planning, checked against a store carrying it',
        note: 'How your current store performs under load.',
      },
      {
        href: '/ecommerce-audit/',
        label: 'An audit, if the platform is already live',
        note: 'What the current build is costing, in writing, before a new one is designed.',
      },
      {
        href: '/digital-transformation/',
        label: 'Digital transformation, when the architecture is one part of it',
        note: 'Sequencing the programme this document feeds.',
      },
    ],

    finalHeadline: ['A decision that is', 'expensive to get wrong?'],
  },

  /* ── 6. Generative AI ───────────────────────────────────────── */
  {
    slug: 'generative-ai',
    featured: true,
    label: 'Generative AI Integration',
    navLabel: 'Generative AI',
    eyebrow: 'LLMs | RAG | Automation',
    h1: ['Generative AI', 'applied to problems', { text: 'that are actually language problems.', accent: true }],
    lede:
      'I add generative AI to online stores: assistants that answer from your own data, product content at scale and workflow automation. I completed the IBM and AcceleratorX certification in November 2026.',
    cta: 'Discuss an AI project',
    title: 'Generative AI Development Services | Yuvraj Raulji',
    description:
      'Generative AI for commerce: RAG over a product catalogue, AI assistants, catalogue content at scale and workflow automation with n8n. Honestly scoped.',
    primaryKeyword: 'generative ai development services',
    secondaryKeywords: [
      'ai integration services ecommerce',
      'ai workflow automation n8n',
      'ai product description generation',
    ],
    searchIntent: 'Commercial, often exploratory. Someone with an AI idea who needs to know which half of it is real.',
    audience: 'Commerce businesses with a specific AI idea, or with a process they suspect a model could absorb.',
    purpose: 'Own the generative AI development query for commerce, and be straight about what the certification does and does not represent.',
    entities: [
      'Generative AI',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Prompt Engineering',
      'n8n',
      'IBM',
      'AcceleratorX',
    ],
    quickAnswer: {
      question: 'What generative AI work is worth doing on a commerce platform?',
      answer:
        'Work that is mostly about language: writing and translating product content, answering customer questions from your own data, search that understands a description, and sorting or summarizing text that moves between systems. A language model should not be used as a database, a pricing engine or the final decision-maker.',
    },
    overview: [
      'AI projects in commerce often go wrong when a language model is given the wrong job. It should not be guessing stock levels, working out prices or making decisions that someone has to audit later.',
      'It is very useful for reading, writing and finding information. I connect it to your catalogue and policies so the answers come from your data, and I add a review step wherever a mistake would reach a customer.',
    ],
    boundary: {
      body:
        'This page is about adding AI to a platform you are keeping. My certification is from November 2026, and I have no published AI project with a measured result yet. If you are building or replacing the platform, plan the AI work as part of that project.',
      link: {
        href: '/services/ai-ecommerce-development/',
        label: 'AI eCommerce development, for a new store',
      },
    },
    challenges: [
      {
        symptom: 'You have forty thousand products without good descriptions.',
        impact: 'Search and category pages suffer, and writing them by hand would take a year.',
      },
      {
        symptom: 'Your support team answers the same twenty questions every day.',
        impact: 'The answers are already written down somewhere.',
      },
      {
        symptom: 'Search works only if customers use your exact words.',
        impact: 'People who describe what they want find nothing and leave.',
      },
      {
        symptom: 'You launched a chatbot and had to switch it off.',
        impact: 'It made up answers, and now nobody in the company trusts AI.',
      },
    ],
    solutions: [
      {
        name: 'An assistant that uses your catalogue',
        body: 'The assistant searches your product data and answers from it, with a link to the source.',
      },
      {
        name: 'Product content in volume',
        body: 'Descriptions, attributes and translations in your tone, waiting in a queue for someone to approve.',
      },
      {
        name: 'Search by meaning',
        body: 'Shoppers can describe what they want. We measure it on the searches that return nothing today.',
      },
      {
        name: 'Automating repeated text work',
        body: 'Repetitive text work between systems, with a person checking anything that would be costly to get wrong.',
      },
      {
        name: 'Testing before launch',
        body: 'We test the feature on real questions with known answers before any customer sees it.',
      },
    ],
    technologies: [
      { group: 'Models', items: ['GPT', 'Claude', 'Gemini', 'Open models'] },
      { group: 'Technique', items: ['RAG', 'Embeddings', 'Prompt engineering', 'Evaluation', 'Tool calling'] },
      { group: 'Automation', items: ['n8n', 'Webhooks', 'Queues', 'Human-in-the-loop review'] },
      { group: 'Delivery', items: ['Node.js', 'Next.js', 'Vector stores', 'Elasticsearch'] },
    ],
    process: [
      {
        num: '01',
        title: 'Check that AI fits',
        body: 'If the task needs exact numbers or a fixed rule, ordinary software is better, and I will say so.',
      },
      {
        num: '02',
        title: 'Connect your data',
        body: 'The model answers from your catalogue, documents and policies, which prevents most made-up answers.',
      },
      {
        num: '03',
        title: 'Prepare test questions',
        body: 'We collect real questions and the right answers before building, so we can tell whether changes help.',
      },
      {
        num: '04',
        title: 'Launch with a reviewer',
        body: 'A person checks customer-facing answers until the test results show it is safe to reduce that.',
      },
      {
        num: '05',
        title: 'Keep measuring',
        body: 'We track what it answered, what it refused and what your team had to correct.',
      },
    ],
    cases: [],
    faqs: [
      {
        q: 'Will AI write our product descriptions well enough to publish?',
        a: 'Yes, if your product data is good and someone reviews the result. The more attributes a product has, the better the text. With only three fields, you get filler.',
      },
      {
        q: 'How do you stop an assistant inventing answers?',
        a: 'It answers only from your data and shows where the answer came from. We also test it with real questions before launch.',
      },
      {
        q: 'Is this proven work or is it new?',
        a: 'It is new. My certification is from November 2026, and I have no published AI project with a measured result yet. The eCommerce work underneath it is where I have nine years of experience.',
      },
      {
        q: 'What does an AI feature cost to run?',
        a: 'You pay for the AI model, for storing the search data, and for the work to keep it up to date as your catalogue changes. The last part is usually the largest and is often missing from estimates.',
      },
    ],
    related: [
      {
        href: '/ai/',
        label: 'All AI and automation services',
        note: 'Search, assistants, agents and automated tasks, side by side.',
      },
      {
        href: '/services/rag-llm-applications/',
        label: 'RAG and LLM applications, in depth',
        note: 'Retrieval, permissions and evaluation, when answers must cite your data.',
      },
      {
        href: '/services/ai-agents/',
        label: 'AI agent development',
        note: 'For work that needs an action taken and not only text written.',
      },
      {
        href: '/ai-search/',
        label: 'AI search and GEO, the discovery half',
        note: 'Semantic search on your own site, and being cited by the engines in front of it.',
      },
      {
        href: '/services/workflow-automation/',
        label: 'Workflow automation, when no model is needed',
        note: 'Most of what gets asked for as AI is a process problem with a cheaper answer.',
      },
      {
        href: '/ai-commerce/',
        label: 'AI commerce, the entity page above this',
        note: 'Catalogue, search and operations, and what is worth funding before anything else.',
      },
      {
        href: '/insights/ai-ecommerce-revenue-2026/',
        label: 'The AI use cases that actually return something',
        note: 'Written out, with the ones that do not included.',
      },
      {
        href: '/mixpanel/',
        label: 'The event record these features depend on',
        note: 'What customers searched for, saw and skipped, instrumented properly.',
      },
      {
        href: '/certifications/',
        label: 'The Generative AI certification in detail',
        note: 'IBM and AcceleratorX, November 2026, and what it does and does not establish.',
      },
    ],

    finalHeadline: ['An AI idea that needs', 'a second opinion?'],
  },

  /* ── 7. API integration ─────────────────────────────────────── */
  {
    slug: 'api-integration',
    label: 'API Development & Integration',
    navLabel: 'API Integration',
    eyebrow: 'REST | GraphQL | ERP',
    h1: ['API development', 'and the integrations', { text: 'nobody wants to own.', accent: true }],
    lede:
      'I connect your store to ERP, CRM, payment, logistics and PIM systems, and plan what should happen when one of them fails.',
    cta: 'Discuss an integration',
    title: 'API Development & Integration Services | Yuvraj Raulji',
    description:
      'API development and systems integration for commerce: ERP, CRM, payment and logistics over REST and GraphQL, with retries and observable failure.',
    primaryKeyword: 'api integration services',
    secondaryKeywords: [
      'ecommerce api development',
      'erp integration services',
      'rest api development services',
      'graphql api development',
      'third party integration ecommerce',
    ],
    searchIntent: 'Commercial and usually urgent. Something is not talking to something else.',
    audience: 'Businesses whose commerce platform has to agree with an ERP, a CRM or a fulfilment system, and currently does not.',
    purpose: 'Own the API integration query, and make the case that failure handling is the actual deliverable.',
    entities: ['API Integration', 'REST', 'GraphQL', 'ERP Integration', 'Webhooks', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'What does a commerce API integration have to get right?',
      answer:
        'Sending data from one system to another is the quick part. Most of the time goes into what happens when a system is down, when the same message arrives twice, or when a field is empty for the first time, and into making sure someone finds out. An integration needs retries, protection against duplicates and clear alerts before it is ready.',
    },
    overview: [
      'An integration can look fine at launch and go wrong quietly. Three months later someone notices the stock numbers have been drifting since a timeout that nobody saw.',
      'To avoid that, we agree which system owns each piece of data, what happens after each kind of failure, and who gets told. I also make sure any failed update can be sent again.',
    ],
    boundary: {
      body:
        'This page is about integration as a separate project. If it is one part of a larger platform build, it is usually better to include it there.',
      link: {
        href: '/magento/integrations/',
        label: 'Magento ERP and systems integration, platform-specific',
      },
    },
    challenges: [
      {
        symptom: 'Stock in the store and in the ERP does not match.',
        impact: 'You oversell, cancel orders and compare two systems by hand every day.',
      },
      {
        symptom: 'An integration stops and nobody knows.',
        impact: 'You find out days later and cannot tell how many orders were affected.',
      },
      {
        symptom: 'Some orders are created twice.',
        impact: 'The system tries again after an error and does not check whether the first attempt worked.',
      },
      {
        symptom: 'The person who built the integration has left.',
        impact: 'There is no documentation, nobody will change it, and every order depends on it.',
      },
    ],
    solutions: [
      {
        name: 'Agreeing who owns the data',
        body: 'We agree which system is right for product, price, stock, customer and order data.',
      },
      {
        name: 'Safe retries',
        body: 'Sending the same message twice does no harm, and every message can be traced.',
      },
      {
        name: 'Alerts when something fails',
        body: 'You get an alert with enough detail to act on, and failed messages can be sent again without touching the database.',
      },
      {
        name: 'REST and GraphQL APIs',
        body: 'Documented, secure APIs built for the systems that will use them.',
      },
      {
        name: 'ERP, CRM, payment and delivery systems',
        body: 'The systems your store has to work with, including older ones with poor documentation.',
      },
      {
        name: 'Taking over an old integration',
        body: 'I read it, document it and add alerts before changing anything, because your orders depend on it.',
      },
    ],
    technologies: [
      { group: 'Protocols', items: ['REST', 'GraphQL', 'Webhooks', 'SOAP', 'SFTP'] },
      { group: 'Messaging', items: ['RabbitMQ', 'Queues', 'Retries', 'Dead letter handling'] },
      { group: 'Systems', items: ['ERP', 'CRM', 'PIM', '3PL', 'Payment gateways'] },
      { group: 'Platform', items: ['Magento 2', 'Shopify', 'Node.js', 'PHP', 'AWS'] },
    ],
    process: [
      {
        num: '01',
        title: 'Map what exists',
        body: 'Every system, every connection, and who is watching each one. Many businesses have never had this list.',
      },
      {
        num: '02',
        title: 'Agree who owns what',
        body: 'One system is in charge of each field. It is easier to settle disagreements on paper than in a live store.',
      },
      {
        num: '03',
        title: 'Plan for failure',
        body: 'We decide what happens after a timeout, a duplicate, bad data or an hour of downtime.',
      },
      {
        num: '04',
        title: 'Build with logging',
        body: 'Logs and alerts go in from the first day, so problems can be found quickly.',
      },
      {
        num: '05',
        title: 'Run both side by side',
        body: 'Where there is an existing process, the new one runs next to it until the results match. Then we switch.',
      },
    ],
    cases: ['b2b-procurement', 'manufacturing', 'marketplace'],
    faqs: [
      {
        q: 'Can you integrate with our ERP? It is quite old.',
        a: 'Usually. Age matters less than how it shares data: an API, a database or scheduled files. All three can work, and I check which one you have first.',
      },
      {
        q: 'Our integration works. Why would we change it?',
        a: 'If it retries after a failure, avoids duplicates and alerts someone, leave it alone. If it does not, a busy day or an outage may be when you find out.',
      },
      {
        q: 'Should this be real-time or batched?',
        a: 'It depends on the data. Stock should be close to real time. A product export can run once a night, which costs less. Making everything instant is rarely needed.',
      },
      {
        q: 'Can you document an integration we already have?',
        a: 'Yes. You get a map of what it does, how it can fail and how to send failed messages again. It is best to do this before you need to change it.',
      },
    ],
    related: [
      {
        href: '/services/nodejs-development/',
        label: 'Node.js middleware and queues',
        note: 'When an integration needs a service of its own.',
      },
      {
        href: '/services/erp-crm-integration/',
        label: 'ERP and CRM integration, where the systems are named',
        note: 'Stock, pricing, orders and customers, and which system owns each field.',
      },
      {
        href: '/shopify/integrations/',
        label: 'Shopify integrations, platform-specific',
        note: 'The same work inside the app and webhook model Shopify gives you.',
      },
      {
        href: '/wordpress/integrations/',
        label: 'WordPress and WooCommerce integrations',
        note: 'The same work where the plugin layer is the integration surface.',
      },
      {
        href: '/services/workflow-automation/',
        label: 'The process on top, once the systems are connected',
        note: 'The step after integration, and the conditions that have to hold before it pays.',
      },
      {
        href: '/work/b2b-procurement/',
        label: 'An integration-heavy build on the record',
        note: 'Approval workflow and ERP boundaries inside one system.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Integration architecture, before any of it is built',
        note: 'The boundaries and the failure modes agreed on paper.',
      },
    ],

    finalHeadline: ['Two systems that', 'need to agree?'],
  },

  /* ── 8. eCommerce website development ───────────────────────── */
  {
    slug: 'ecommerce-development',
    featured: true,
    label: 'eCommerce Website Development',
    navLabel: 'eCommerce Development',
    eyebrow: 'Platform-agnostic | End to end',
    h1: ['eCommerce development', { text: 'for the way you sell.', accent: true }],
    lede:
      'A complete store build, from choosing the platform to handing it over. This is for a business launching its first store or replacing one it has outgrown.',
    cta: 'Discuss your store',
    title: 'eCommerce Website Development | Yuvraj Raulji',
    description:
      'End-to-end eCommerce website development: platform selection, build, integration and launch on Magento, Shopify or a headless stack. Nine years of experience.',
    primaryKeyword: 'ecommerce website development',
    secondaryKeywords: [
      'ecommerce website developer',
      'build an online store',
      'custom ecommerce website',
      'b2b ecommerce website development',
    ],
    searchIntent: 'Commercial. Someone who wants a store built and has not settled on a platform.',
    audience: 'Businesses launching a first online store, or replacing one that has outgrown its platform.',
    purpose: 'Own the generic store-build query, and get the platform decision made properly before the build starts.',
    entities: ['eCommerce Development', 'Magento 2', 'Shopify', 'Headless Commerce', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'What does end-to-end eCommerce website development involve?',
      answer:
        'Choosing the platform, planning the catalogue, building the storefront and checkout, connecting payment, shipping, ERP and accounting, moving existing products and customers, and launching with documentation. The platform choice matters most, because it affects the cost of everything after it.',
    },
    overview: [
      'The platform choice matters more than anything that comes after it. Businesses often take the one a vendor presented well, or the one their last developer knew, and pay for it later in features they cannot have.',
      'So we start there. Sometimes the answer is Shopify and the build takes three weeks. Sometimes it is Magento and it takes three months. I will tell you which one I would choose for your catalogue and why.',
    ],
    boundary: {
      body:
        'This page is about building a complete store without AI, which is what most businesses need. If you already know your platform, see its own page. If you want AI features too, plan them from the start.',
      link: {
        href: '/services/ai-ecommerce-development/',
        label: 'The same build with AI designed into it',
      },
    },
    challenges: [
      {
        symptom: 'You sell through social media and a spreadsheet.',
        impact: 'Every order is typed by hand, and the business can grow only as fast as the person typing.',
      },
      {
        symptom: 'Three vendors have quoted three platforms and three prices.',
        impact: 'Nobody in your team can check the technical claims, so it is hard to choose.',
      },
      {
        symptom: 'Your store cannot do what you need now.',
        impact: 'Workarounds have piled up, and you are not sure whether to extend it or replace it.',
      },
      {
        symptom: 'The store works but nothing is connected to it.',
        impact: 'Stock, orders and invoices are matched by hand, which takes longer as you grow.',
      },
    ],
    solutions: [
      {
        name: 'Choosing a platform, with the reasons',
        body: 'What each option costs to build and run, and what each one is bad at, in a document you can keep.',
      },
      {
        name: 'Organizing your products',
        body: 'Attributes, variants, categories and pricing set up for the way you sell. This is the most expensive part to fix later.',
      },
      {
        name: 'Storefront and checkout',
        body: 'Built to your design, works on every screen size, and tested for Core Web Vitals.',
      },
      {
        name: 'Connections to your other systems',
        body: 'Payments, shipping, tax, accounting and ERP, with a plan for when one of them fails.',
      },
      {
        name: 'Moving your existing data',
        body: 'Products, customers, orders and URLs, with redirects so you keep the search traffic you have.',
      },
      {
        name: 'Launch and handover',
        body: 'Written release steps, documentation for your team, and an agreed period when I fix anything from my work.',
      },
    ],
    technologies: [
      { group: 'Platforms', items: ['Magento 2', 'Adobe Commerce', 'Shopify', 'Shopify Plus', 'WooCommerce'] },
      { group: 'Frontend', items: ['Next.js', 'React', 'Liquid', 'Tailwind CSS'] },
      { group: 'Integration', items: ['Payment gateways', 'Shipping & 3PL', 'ERP', 'Accounting', 'PIM'] },
      { group: 'Launch', items: ['AWS', 'Cloudflare', 'Redirect mapping', 'Core Web Vitals'] },
    ],
    process: [
      {
        num: '01',
        title: 'Choose the platform',
        body: 'We compare two or three options against your catalogue, your budget and the way you sell. You get my recommendation in writing.',
      },
      {
        num: '02',
        title: 'Plan products and categories',
        body: 'Attributes, variants and pricing are planned before the design, because they are the hardest thing to change later.',
      },
      {
        num: '03',
        title: 'Build the store',
        body: 'You follow progress on a staging site and give feedback as each part is ready.',
      },
      {
        num: '04',
        title: 'Connect and import',
        body: 'Payments, shipping, tax and accounting are connected. Existing products, customers and URLs are moved across and checked.',
      },
      {
        num: '05',
        title: 'Launch and hand over',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['plant-store', 'sports-nutrition', 'marketplace'],
    faqs: [
      {
        q: 'Which platform should we use?',
        a: 'It depends on your catalogue, checkout, B2B needs and how much you want to maintain. Shopify is quick to launch and simple to run. Magento suits large catalogues and B2B rules. Headless suits storefronts that a theme cannot support. A few days of checking will give you an answer.',
      },
      {
        q: 'How long does a store build take?',
        a: 'A focused Shopify store usually takes weeks. A multi-store Magento platform with an ERP connection takes months. I can give you a better estimate once the scope is written, and that first step is free.',
      },
      {
        q: 'Can you work with our existing designer?',
        a: 'Yes. I build from your designer’s work, and I do not create brand identities myself.',
      },
      {
        q: 'What about SEO when we move platforms?',
        a: 'URLs and redirects are part of the scope. Without them, you can lose rankings that took years to build.',
      },
    ],
    related: [
      {
        href: '/services/ecommerce-migration/',
        label: 'eCommerce migration, if a store already exists',
        note: 'What transfers, what does not, and how the cutover is rehearsed.',
      },
      {
        href: '/services/ecommerce-seo/',
        label: 'eCommerce SEO, planned with the build',
        note: 'Category and filter decisions are cheapest before launch.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Platform selection as its own engagement',
        note: 'The decision written down first, when it is neither obvious nor agreed.',
      },
      {
        href: '/magento/',
        label: 'Magento, if the complexity is real',
        note: 'Catalogue scale, pricing logic and approvals, and when it is the wrong answer.',
      },
      {
        href: '/shopify/',
        label: 'Shopify, which is the right answer more often',
        note: 'Where it fits, and the point at which stores outgrow it.',
      },
      {
        href: '/woocommerce/',
        label: 'WooCommerce, for content-led commerce at a smaller scale',
        note: 'And the point a store outgrows the plugin layer.',
      },
      {
        href: '/services/ecommerce-maintenance/',
        label: 'Who keeps it running after launch',
        note: 'Patching, upgrades and monitoring, without a developer on payroll.',
      },
      {
        href: '/work/plant-store/',
        label: 'A store build on the record',
        note: 'What a complete build looks like once it is finished.',
      },
    ],

    finalHeadline: ['Store to build,', 'or replace?'],
  },

  /* ── 9. Maintenance and support ─────────────────────────────── */
  {
    slug: 'ecommerce-maintenance',
    featured: true,
    label: 'Website Maintenance & Support',
    navLabel: 'Maintenance & Support',
    eyebrow: 'Retainer | Ongoing',
    h1: ['eCommerce maintenance', { text: 'by one person.', accent: true }],
    lede:
      'Security patches, upgrades, monitoring and quick help when something breaks. This is for stores that work well and do not have a developer on the team.',
    cta: 'Get Technical Support',
    title: 'eCommerce Website Maintenance & Support | Yuvraj Raulji',
    description:
      'Ongoing maintenance for Magento, Shopify and WooCommerce stores: security patching, upgrades, monitoring and incident response, on a retainer.',
    primaryKeyword: 'ecommerce website maintenance',
    secondaryKeywords: [
      'ecommerce support retainer',
      'magento maintenance services',
      'online store support services',
      'website maintenance and support contract',
      'ongoing ecommerce development support',
    ],
    searchIntent: 'Commercial. A business with a live store and nobody technical looking after it.',
    audience: 'Businesses running a live store with no in-house developer, and agencies needing overflow support capacity.',
    purpose: 'Own the maintenance query, and make the case that unowned platforms fail predictably.',
    entities: ['Website Maintenance', 'eCommerce Support', 'Magento 2', 'Shopify', 'Security Patching'],
    quickAnswer: {
      question: 'What does eCommerce website maintenance cover?',
      answer:
        'Security patches, version upgrades, certificate renewals, uptime and error monitoring, database and cache checks, tested backups, and help during agreed hours when something breaks. It also covers small changes such as a payment method, a shipping rule or a template fix. It is usually set up as a reserved block of hours each month.',
    },
    overview: [
      'Every store needs regular care. Security updates come out, payment providers change their APIs, certificates expire and catalogues outgrow their settings. Many businesses also have backups that nobody has ever tried to restore.',
      'These things tend to go wrong on your busiest day. With a monthly retainer, most of them are handled before they cause trouble, and when something does break you are calling someone who already knows your store.',
    ],
    boundary: {
      body:
        'This page is about regular care. If something is broken now and you need one fix, hourly work suits you better than a retainer.',
      link: {
        href: '/pricing/',
        label: 'Engagement models, including hourly for a one-off',
      },
    },
    challenges: [
      {
        symptom: 'The store has not been updated for a year.',
        impact: 'Known security problems stay open, and some businesses find out only after card details are stolen.',
      },
      {
        symptom: 'The developer who built it has gone.',
        impact: 'Nothing is documented and nobody knows how to publish a change safely.',
      },
      {
        symptom: 'You hear about problems from customers.',
        impact: 'Nothing is monitored, so a fault can last for hours or days.',
      },
      {
        symptom: 'Small changes wait weeks for a quote.',
        impact: 'Even a new shipping rule becomes a project, so your team works around the store.',
      },
    ],
    solutions: [
      {
        name: 'Security updates and upgrades',
        body: 'Patches are applied on a schedule and tested before they go live. You always know which version you are on.',
      },
      {
        name: 'Monitoring',
        body: 'Uptime, errors and checkout are watched, and a person gets the alert.',
      },
      {
        name: 'Backups that are tested',
        body: 'Backups are restored as a test, so you know they work before you need one.',
      },
      {
        name: 'Speed as you grow',
        body: 'Settings that suited 5,000 products may not suit 200,000, so cache and index health are reviewed as you grow.',
      },
      {
        name: 'Small changes',
        body: 'Payment methods, shipping rules and template fixes come out of your monthly hours, with no separate quote.',
      },
      {
        name: 'Help when something breaks',
        body: 'Priority help during agreed hours from someone who already knows your store.',
      },
    ],
    technologies: [
      { group: 'Platforms', items: ['Magento 2', 'Adobe Commerce', 'Shopify', 'WooCommerce', 'WordPress'] },
      { group: 'Infrastructure', items: ['AWS', 'Nginx', 'Varnish', 'Redis', 'Cloudflare'] },
      { group: 'Monitoring', items: ['Uptime monitoring', 'Error tracking', 'Log review', 'Backup verification'] },
      { group: 'Release', items: ['Git', 'GitLab CI', 'Jenkins', 'Staging environments'] },
    ],
    process: [
      {
        num: '01',
        title: 'Check what you have',
        body: 'Versions, patches, extensions, monitoring, backups and how releases are done, all in one list.',
      },
      {
        num: '02',
        title: 'Fix what is urgent',
        body: 'Security patches and anything broken come first. This usually takes the first month.',
      },
      {
        num: '03',
        title: 'Set the routine',
        body: 'A patch schedule, monitoring, backup tests and written release steps.',
      },
      {
        num: '04',
        title: 'Work and report monthly',
        body: 'You get a summary of what changed, what broke and where the hours went. You can cancel with notice.',
      },
    ],
    cases: ['manufacturing', 'b2b-procurement'],
    faqs: [
      {
        q: 'What happens in the first month?',
        a: 'I check the store and fix urgent problems first. If it has not been maintained for a while, most of the first month goes on catching up with security updates.',
      },
      {
        q: 'Do unused hours roll over?',
        a: 'We agree that at the start, and I am flexible. You are paying for reserved time, so a quiet month means things are going well.',
      },
      {
        q: 'What if a large project comes up mid-retainer?',
        a: 'We scope and price it separately. Otherwise the project would use up your maintenance hours when the store needs them most.',
      },
      {
        q: 'Can you support a platform you did not build?',
        a: 'Yes, most of my maintenance work is on stores built by someone else. I read the code and check the setup before I change anything.',
      },
    ],
    related: [
      {
        href: '/magento/maintenance/',
        label: 'Magento support and maintenance, platform-specific',
        note: 'Patching, upgrades and the indexers, on the platform that needs it most.',
      },
      {
        href: '/shopify/maintenance/',
        label: 'Shopify store maintenance, platform-specific',
        note: 'Apps, themes and the script-tag tax, kept under control.',
      },
      {
        href: '/wordpress/maintenance/',
        label: 'WordPress maintenance, platform-specific',
        note: 'Plugins, core updates, and the hardening that has to come with them.',
      },
      {
        href: '/magento/security/',
        label: 'Security patching, where the stakes are highest',
        note: 'A patch applied once is a task. Staying patched is what this retainer is.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Performance work, which this retainer does not include',
        note: 'Diagnosis and fixing as its own engagement, measured first.',
      },
      {
        href: '/remote-collaboration/',
        label: 'How a retainer runs across time zones',
        note: 'Hours, handover, and what response actually means in practice.',
      },
      /* The seventh link, and the only one on these pages pointing at an
         expertise pillar. /expertise/website-management/ had two in-content
         links to its name, the thinnest of the three pillars, and this is the
         page whose reader is closest to it: a retainer is what owning a web
         estate looks like once it is bought. */
      {
        href: '/expertise/website-management/',
        label: 'Website management for several sites',
        note: 'The pillar above this page: owning the estate instead of patching it.',
      },
      {
        href: '/woocommerce/maintenance/',
        label: 'WooCommerce maintenance',
        note: 'Plugin updates, tested on a copy first.',
      },
    ],

    finalHeadline: ['Platform nobody', 'is looking after?'],
  },

  /* ── 10. Performance optimisation ───────────────────────────── */
  {
    slug: 'performance-optimization',
    label: 'Performance Optimization',
    navLabel: 'Performance Optimization',
    eyebrow: 'Core Web Vitals | Speed',
    h1: ['eCommerce performance:', { text: 'measure first, then fix.', accent: true }],
    lede:
      'I make online stores faster and improve Core Web Vitals. I measure first, so we fix what is slowing the store down and skip what is not.',
    cta: 'Discuss a performance audit',
    title: 'eCommerce Performance Optimization | Yuvraj Raulji',
    description:
      'eCommerce speed and Core Web Vitals work for Magento, Shopify and headless stores: caching, indexing, database and frontend delivery. Measured, not guessed.',
    primaryKeyword: 'ecommerce performance optimization',
    secondaryKeywords: [
      'ecommerce site speed optimization',
      'core web vitals ecommerce',
      'magento speed optimization service',
      'shopify speed optimization',
      'improve online store loading speed',
    ],
    searchIntent: 'Commercial and usually frustrated. A store that is slow and a team that has already tried things.',
    audience: 'Businesses losing conversion to page speed, and teams whose Core Web Vitals will not move.',
    purpose: 'Own the performance query, and establish that diagnosis precedes optimization.',
    entities: ['Core Web Vitals', 'Performance Optimization', 'Magento 2', 'Shopify', 'Varnish', 'Redis'],
    quickAnswer: {
      question: 'How do you make an eCommerce store faster?',
      answer:
        'By measuring first. The cause can be the server, the database, the cache, the search index, outside scripts or images, and in most stores one or two of these cause most of the delay. I find those, fix them and measure again. On Magento, that has meant Varnish, Redis, full-page cache, a CDN and database tuning.',
    },
    overview: [
      'By the time I see a slow store, people have usually tried a few things already: compressed images, a CDN, a caching extension. The numbers hardly moved because the cause was somewhere else.',
      'If the database is struggling on category pages, better images will not help. If twelve outside scripts are blocking the page, a bigger server will not help either. An hour of proper measurement saves weeks of guessing.',
    ],
    boundary: {
      body:
        'This page is about finding and fixing what makes your store slow. If the theme itself is the limit, a separate storefront may help, and that is a bigger decision.',
      link: {
        href: '/services/headless-commerce/',
        label: 'Headless commerce, and when the theme layer is the actual limit',
      },
    },
    challenges: [
      {
        symptom: 'Core Web Vitals do not improve, whatever you try.',
        impact: 'You are paying for ads that send people to slow pages.',
      },
      {
        symptom: 'The site is fine until it gets busy.',
        impact: 'It fails on the days that matter most, even with extra servers.',
      },
      {
        symptom: 'Category pages take seconds to load.',
        impact: 'Shoppers leave before they see your products.',
      },
      {
        symptom: 'You added a caching extension and nothing changed.',
        impact: 'You paid for a fix before anyone had found the cause.',
      },
    ],
    solutions: [
      {
        name: 'Measuring first',
        body: 'Server times, slow queries, cache use, index state and Core Web Vitals from real visitors.',
      },
      {
        name: 'Server and database',
        body: 'Slow queries, missing indexes and requests that only become a problem with your amount of data.',
      },
      {
        name: 'Caching',
        body: 'Full-page cache, Varnish and Redis, including the rules for when each is cleared.',
      },
      {
        name: 'Search and indexing',
        body: 'Elasticsearch settings and reindexing, a common cause of slow category pages on large stores.',
      },
      {
        name: 'Page loading',
        body: 'Scripts, images, fonts and third-party tags that delay the page.',
      },
      {
        name: 'Measuring again',
        body: 'The same test before and after, so you can see what changed.',
      },
    ],
    technologies: [
      { group: 'Caching', items: ['Varnish', 'Redis', 'Full-page cache', 'Cloudflare', 'CDN'] },
      { group: 'Data', items: ['MySQL profiling', 'Elasticsearch', 'Query optimization', 'Indexing'] },
      { group: 'Frontend', items: ['Core Web Vitals', 'LCP', 'INP', 'CLS', 'Image optimization'] },
      { group: 'Measurement', items: ['Lighthouse', 'CrUX', 'Real user monitoring', 'New Relic'] },
    ],
    process: [
      {
        num: '01',
        title: 'Measure the live store',
        body: 'Real devices, real data and real visitors. A copy with twelve products will not show the problem.',
      },
      {
        num: '02',
        title: 'Find the main causes',
        body: 'I rank them by how much time each one costs. One or two usually account for most of it.',
      },
      {
        num: '03',
        title: 'Fix one at a time',
        body: 'The biggest comes first, and I measure after each fix so we know what worked.',
      },
      {
        num: '04',
        title: 'Show you the difference',
        body: 'A before-and-after report under the same conditions.',
      },
      {
        num: '05',
        title: 'Leave monitoring in place',
        body: 'If the store slows down again, you find out straight away.',
      },
    ],
    cases: ['marketplace', 'b2b-procurement', 'fashion-d2c'],
    faqs: [
      {
        q: 'How much faster will our store get?',
        a: 'I cannot give you a number before I measure. Your store has its own causes and limits. After measuring, I tell you what is realistic, and we compare the same pages before and after.',
      },
      {
        q: 'Is a performance audit worth it on its own?',
        a: 'Often, yes. You learn what is wrong and roughly what each fix costs, and you can decide what to do next.',
      },
      {
        q: 'Will this help SEO?',
        a: 'It helps, because Core Web Vitals are a ranking factor, though usually a small one. The more dependable gain is that fewer people leave a slow checkout.',
      },
      {
        q: 'Do we need to replatform to be fast?',
        a: 'Usually not. Most slow stores have a problem with settings, database queries or third-party scripts. Find the cause before you think about moving.',
      },
    ],
    related: [
      {
        href: '/services/technical-seo/',
        label: 'Technical SEO, the rest of the audit',
        note: 'Crawling, rendering and indexing, once speed is not the only fault.',
      },
      {
        href: '/services/conversion-rate-optimization/',
        label: 'Conversion rate optimization',
        note: 'For when the pages are quick and the orders still do not come.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento performance, platform-specific',
        note: 'Varnish, Redis, the indexers and the database, where catalogue scale bites.',
      },
      {
        href: '/shopify/optimization/',
        label: 'Shopify optimization, platform-specific',
        note: 'Apps, theme weight and the funnel, in that order.',
      },
      {
        href: '/wordpress/optimization/',
        label: 'WordPress speed optimization, platform-specific',
        note: 'Hosting, plugins and the render path.',
      },
      {
        href: '/headless-commerce/optimization/',
        label: 'Storefront performance on a decoupled build',
        note: 'Rendering tiers, cache hit rate and bundle budgets.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'Core Web Vitals, read from the crawler side',
        note: 'The third phase of that audit is the same subject as this page.',
      },
      {
        href: '/ecommerce-audit/',
        label: 'An audit, if nothing has been measured yet',
        note: 'Where the time is actually going, in writing, before any work is scoped.',
      },
    ],

    finalHeadline: ['Slow store,', 'and nobody knows why?'],
  },

  /* ── 11. Adobe Commerce ─────────────────────────────────────── */
  {
    slug: 'adobe-commerce-development',
    featured: true,
    label: 'Adobe Commerce Development',
    navLabel: 'Adobe Commerce',
    eyebrow: 'Adobe Commerce | Commerce Cloud',
    h1: ['Adobe Commerce', 'development for the', { text: 'features you pay for.', accent: true }],
    lede:
      'B2B company accounts, shared catalogues, customer segments, Page Builder and Commerce Cloud. I help you use the Adobe Commerce features you already pay for.',
    cta: 'Discuss an Adobe Commerce project',
    title: 'Adobe Commerce Development Services | Yuvraj Raulji',
    description:
      'Adobe Commerce development: B2B company accounts and approvals, shared catalogues, customer segments, Page Builder, staging and Commerce Cloud on Fastly.',
    primaryKeyword: 'adobe commerce development services',
    secondaryKeywords: [
      'adobe commerce developer',
      'adobe commerce b2b development',
      'magento commerce development',
      'adobe commerce cloud development',
    ],
    searchIntent: 'Commercial, and usually enterprise. A business already paying for Adobe Commerce, or deciding whether to.',
    audience: 'Mid-market and enterprise merchants on Adobe Commerce, and the agencies delivering for them.',
    purpose: 'Own the Adobe Commerce development query separately from Magento Open Source, because the licence changes what the work is.',
    entities: ['Adobe Commerce', 'Magento 2', 'Commerce Cloud', 'B2B Commerce', 'Page Builder', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'How is Adobe Commerce development different from Magento Open Source?',
      answer:
        'Adobe Commerce is Magento with extra licensed features: company accounts, shared catalogues, requisition lists and purchase approvals for B2B, customer segments, Page Builder and content staging. The Cloud version adds managed hosting with Fastly and New Relic. Development means building with those features, so you do not pay twice for custom code that does the same thing.',
    },
    overview: [
      'Adobe Commerce has a large yearly licence fee, so I first check which of the paid features you use. Quite often about half are switched off, and a custom module is doing the same job less well.',
      'Then we look at how your customers buy. Company accounts, shared catalogues and approval rules cover a lot of B2B needs without custom code. Where they fall short, I extend them so you do not end up with two systems for one process.',
      'If you are on Commerce Cloud, you also have Fastly, a deployment pipeline, separate environments and New Relic. Set up properly, they make the store faster and releases safer.',
    ],
    boundary: {
      body:
        'This page is about the paid Adobe version. If you use Magento Open Source, see the Magento development page. The work is similar, without the B2B, staging and segment features.',
      link: {
        href: '/services/magento-development/',
        label: 'Magento 2 development, for Open Source builds',
      },
    },
    challenges: [
      {
        symptom: 'You pay for Adobe Commerce and use it like Open Source.',
        impact: 'You are paying for features that are switched off, while custom modules do the same job.',
      },
      {
        symptom: 'The B2B module almost fits, so someone built around it.',
        impact: 'Now there are two approval systems, and nobody is sure which one an order went through.',
      },
      {
        symptom: 'Page Builder is switched off because of the theme.',
        impact: 'Every campaign page needs a developer, so your team has stopped planning them.',
      },
      {
        symptom: 'Cloud releases are slow and stressful.',
        impact: 'Changes are saved up, which makes each release bigger and riskier.',
      },
    ],
    solutions: [
      {
        name: 'B2B with the built-in module',
        body: 'Company accounts, roles, shared catalogues, requisition lists and approval rules, using the built-in module. I have built five-level approval chains for orders, quotes and vendor management.',
      },
      {
        name: 'Customer groups and offers',
        body: 'Groups based on real customer data and order history, linked to prices, content and related products, so your team can run offers without a developer.',
      },
      {
        name: 'Page Builder that works with your theme',
        body: 'Content blocks that work with your theme, so marketing can build a page without breaking the layout.',
      },
      {
        name: 'Staging and scheduled changes',
        body: 'Prices, content and offers set up in advance and previewed, so nobody has to publish at midnight.',
      },
      {
        name: 'Commerce Cloud setup',
        body: 'Fastly caching, separate environments, deployment and New Relic alerts, set up for your store.',
      },
      {
        name: 'Checking what your licence covers',
        body: 'What the platform already does, what is missing, and which custom code you can remove. This is often the cheapest useful thing I do.',
      },
    ],
    technologies: [
      { group: 'Platform', items: ['Adobe Commerce', 'Magento 2', 'Magento B2B', 'Page Builder', 'MSI'] },
      { group: 'Cloud', items: ['Commerce Cloud', 'Fastly', 'New Relic', 'ECE Tools'] },
      { group: 'Language & data', items: ['PHP', 'MySQL', 'GraphQL', 'REST APIs'] },
      { group: 'Performance', items: ['Varnish', 'Redis', 'Elasticsearch', 'RabbitMQ'] },
    ],
    process: [
      {
        num: '01',
        title: 'Check what you already pay for',
        body: 'I list the licensed features you use, the ones you do not, and any custom code that repeats them.',
      },
      {
        num: '02',
        title: 'Match it to your buyers',
        body: 'We walk through a real order from one of your business customers and see where the B2B module fits.',
      },
      {
        num: '03',
        title: 'Configure first, then extend',
        body: 'Built-in features come first. Custom code is only for what is left.',
      },
      {
        num: '04',
        title: 'Test on staging',
        body: 'Pricing, approvals and permissions are tested with real account types before release.',
      },
      {
        num: '05',
        title: 'Release through the pipeline',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['b2b-procurement', 'marketplace'],
    faqs: [
      {
        q: 'Is Adobe Commerce worth the licence over Magento Open Source?',
        a: 'It is if you need B2B features, customer segments, staging or Adobe’s cloud hosting. List the features you would have to build, estimate their cost and compare that with the licence.',
      },
      {
        q: 'Can you work on an Adobe Commerce build somebody else delivered?',
        a: 'Yes, most of this work is on existing stores. I read the code and the admin settings together, because custom modules often repeat something the platform already does.',
      },
      {
        q: 'Do you work on Commerce Cloud or self-hosted Adobe Commerce?',
        a: 'Yes, both. On Cloud, caching uses Fastly and releases follow Adobe’s process. The work on the store itself is the same.',
      },
      {
        q: 'We are on Magento Open Source and considering Adobe Commerce. Is that a migration?',
        a: 'It is an upgrade, and your data comes with you. Most of the work is moving to the features you now pay for and removing the custom code that did their job.',
      },
    ],
    related: [
      {
        href: '/magento/',
        label: 'Magento and Adobe Commerce, and where the platform stops',
        note: 'The entity page above both build pages, licence or no licence.',
      },
      {
        href: '/services/custom-module-development/',
        label: 'Modules against the B2B and staging surfaces',
        note: 'Written so Page Builder and content staging survive the next upgrade.',
      },
      {
        href: '/magento/upgrade/',
        label: 'Upgrades on the licensed platform',
        note: 'Rehearsed and reversible, and the part the licence does not make easier.',
      },
      {
        href: '/work/b2b-procurement/',
        label: 'Company accounts and approvals on the record',
        note: 'The B2B build this tier exists for.',
      },
      {
        href: '/insights/shopify-plus-vs-magento2-2026/',
        label: 'The two licensed tiers compared',
        note: 'Adobe Commerce against Shopify Plus, cost drivers included.',
      },
      {
        href: '/pricing/',
        label: 'How a licensed-platform build is scoped',
        note: 'And why the licence is not the figure that decides the project.',
      },
    ],

    finalHeadline: ['Paying for Adobe Commerce', 'and using half of it?'],
  },

  /* ── 12. Shopify Plus ───────────────────────────────────────── */
  {
    slug: 'shopify-plus-development',
    featured: true,
    label: 'Shopify Plus Development',
    navLabel: 'Shopify Plus',
    eyebrow: 'Shopify Plus | Functions',
    h1: ['Shopify Plus work', 'that needs the tier,', { text: 'and knows why.', accent: true }],
    lede:
      'Checkout customization, Shopify Functions, B2B, expansion stores and Markets, built the way Shopify supports so they keep working after updates.',
    cta: 'Discuss a Shopify Plus project',
    title: 'Shopify Plus Development Services | Yuvraj Raulji',
    description:
      'Shopify Plus development: checkout UI extensions, Shopify Functions, B2B company accounts, expansion stores, Markets and Flow automation. Senior engineering.',
    primaryKeyword: 'shopify plus development services',
    secondaryKeywords: [
      'shopify plus developer',
      'shopify checkout extensibility development',
      'shopify functions development',
      'shopify plus b2b development',
    ],
    searchIntent: 'Commercial. A brand already on Plus, or about to upgrade and wanting to know what it buys.',
    audience: 'High-volume D2C and B2B brands on Shopify Plus, and agencies needing Plus-specific engineering.',
    purpose: 'Own the Shopify Plus query, and separate the work that genuinely requires the tier from work that does not.',
    entities: ['Shopify Plus', 'Shopify Functions', 'Checkout Extensibility', 'Shopify Markets', 'Shopify Flow', 'Yuvraj Raulji'],
    quickAnswer: {
      question: 'What can you build on Shopify Plus that you cannot build on Shopify?',
      answer:
        'Mainly the checkout. On Plus you can add content and fields to the information, shipping and payment steps, and use your own Shopify Functions for discount, delivery, payment and cart rules. Plus also adds unlimited B2B catalogues, deposits, up to nine expansion stores and higher API limits. Basic B2B now works on standard plans too. Custom themes, private apps and most integrations work on standard Shopify, so you do not need to upgrade for those.',
    },
    overview: [
      'Before you upgrade, or if you are already paying for Plus, write down what your store cannot do today. Then we check which of those things Plus solves. Often the main one is the checkout.',
      'Shopify has replaced Scripts with Functions, and checkout changes now go through supported extensions. Older customizations have to be moved across, and that is a large part of the Plus work I am asked about.',
      'Plus also includes Flow for automating daily tasks, Markets for currency and duty in each region, and expansion stores for new countries. Many brands pay for these and have never set them up.',
    ],
    boundary: {
      body:
        'This page is about work that needs Shopify Plus. Themes, custom apps and integrations run on any plan, so do not upgrade just for those.',
      link: {
        href: '/services/shopify-development/',
        label: 'Shopify development, for work that runs on any plan',
      },
    },
    challenges: [
      {
        symptom: 'Your checkout rules were written in Shopify Scripts.',
        impact: 'Shopify has replaced Scripts with Functions, and nobody has written down what yours do.',
      },
      {
        symptom: 'You moved to Plus and use nothing new.',
        impact: 'You pay a much higher fee for features that are switched off.',
      },
      {
        symptom: 'B2B customers use a separate wholesale site.',
        impact: 'You have two stores, two catalogues and two stock counts, and a person keeps them in step.',
      },
      {
        symptom: 'Every new market needs another store.',
        impact: 'Prices, duties and translations drift apart, and the brand looks different in each one.',
      },
    ],
    solutions: [
      {
        name: 'Checkout extensions',
        body: 'Extra content, fields and offers in the real checkout, using supported extensions that keep working after Shopify updates.',
      },
      {
        name: 'Shopify Functions',
        body: 'Discount, delivery, payment and cart rules, including moving your old Scripts across and documenting them.',
      },
      {
        name: 'B2B and retail in one store',
        body: 'Business customers get their own prices and payment terms in the same store as your retail customers.',
      },
      {
        name: 'Stores for each market',
        body: 'A storefront for each market, with currency and duty handled by Markets and shared operations behind them.',
      },
      {
        name: 'Flow and Launchpad',
        body: 'Order tagging, fraud checks, fulfilment rules and scheduled launches that your team can manage.',
      },
      {
        name: 'Headless storefronts',
        body: 'Hydrogen or Next.js where the storefront needs it. Many Plus stores do not, and the headless page explains why.',
      },
    ],
    technologies: [
      { group: 'Platform', items: ['Shopify Plus', 'Shopify Functions', 'Checkout extensions', 'Shopify B2B'] },
      { group: 'Operations', items: ['Shopify Flow', 'Launchpad', 'Shopify Markets', 'Expansion stores'] },
      { group: 'APIs', items: ['Storefront API', 'Admin API', 'GraphQL', 'Webhooks'] },
      { group: 'Frontend', items: ['Liquid', 'TypeScript', 'Hydrogen', 'Next.js'] },
    ],
    process: [
      {
        num: '01',
        title: 'List what the store cannot do',
        body: 'We check each item against what Plus offers, so you know whether the upgrade is worth it.',
      },
      {
        num: '02',
        title: 'Document the current checkout',
        body: 'Any existing Scripts and customizations are written down first, because often nobody remembers what they all do.',
      },
      {
        num: '03',
        title: 'Rebuild on supported tools',
        body: 'Discounts, delivery and payment rules move to Functions, and checkout changes move to UI extensions.',
      },
      {
        num: '04',
        title: 'Test real orders',
        body: 'Different countries, discount codes, business accounts and payment methods all go through a test checkout.',
      },
      {
        num: '05',
        title: 'Switch over at a quiet time',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['plant-store', 'fashion-d2c', 'sports-nutrition'],
    faqs: [
      {
        q: 'Should we upgrade to Shopify Plus?',
        a: 'List what you cannot do today. If the answer includes checkout changes, custom Functions, extra stores or higher API limits, Plus may be worth it. If nothing on your list needs Plus, stay where you are.',
      },
      {
        q: 'We still run Shopify Scripts. How bad is the migration?',
        a: 'It has to be rewritten, because Functions work differently. The difficult part is finding out what your Scripts do now, so we document that first.',
      },
      {
        q: 'Can Plus handle B2B and D2C on one store?',
        a: 'Yes. Business customers get their own accounts, prices and payment terms in the same store, so you do not need a separate wholesale site or a second stock count.',
      },
      {
        q: 'Will checkout extensions survive Shopify updates?',
        a: 'Yes, that is what they are for. Shopify supports extensions and Functions, while older methods added scripts to the page and could break.',
      },
    ],
    related: [
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The entity page above both build pages, tier or no tier.',
      },
      {
        href: '/shopify/consulting/',
        label: 'Whether the tier is worth it, before upgrading',
        note: 'The cheaper version of this conversation, and sometimes the one that ends it.',
      },
      {
        href: '/services/custom-module-development/',
        label: 'Apps and extensions on the supported surfaces',
        note: 'Admin and Storefront APIs, with no script-tag workarounds.',
      },
      {
        href: '/insights/shopify-plus-vs-magento2-2026/',
        label: 'Plus against Adobe Commerce',
        note: 'The comparison most Plus decisions are actually made against.',
      },
      {
        href: '/work/fashion-d2c/',
        label: 'A D2C build on the record',
        note: 'Where the storefront was decoupled and the checkout deliberately was not.',
      },
      {
        href: '/services/workflow-automation/',
        label: 'Flow, Launchpad and the operations around the store',
        note: 'The process work the tier makes possible, and when it pays for itself.',
      },
    ],

    finalHeadline: ['On Plus, and using', 'none of what it bought?'],
  },

  /* ── 13. Next.js and React ──────────────────────────────────── */
  {
    slug: 'nextjs-development',
    featured: true,
    label: 'Next.js & React Development',
    navLabel: 'Next.js & React',
    eyebrow: 'Next.js | React | TypeScript',
    h1: ['Next.js and React,', 'with the rendering', { text: 'decision made on purpose.', accent: true }],
    lede:
      'Next.js and React applications: storefronts, portals and interfaces on top of the APIs you already have. I plan how each page loads before writing any components.',
    cta: 'Discuss Your Next.js Project',
    title: 'Next.js & React Development Services | Yuvraj Raulji',
    description:
      'Next.js and React development: App Router architecture, server components, commerce storefronts, TypeScript, and Core Web Vitals held as a budget.',
    primaryKeyword: 'next.js development services',
    secondaryKeywords: [
      'react development services',
      'next.js ecommerce development',
      'next.js app router development',
    ],
    searchIntent: 'Commercial. A team that has chosen React or Next.js and needs someone senior to build it.',
    audience: 'Businesses building storefronts, dashboards and customer-facing applications on React, and agencies needing senior frontend engineering.',
    purpose: 'Own the Next.js and React development query, and separate it from the platform build pages and from the Next.js entity page.',
    entities: ['Next.js', 'React', 'TypeScript', 'App Router', 'Server Components', 'Core Web Vitals'],
    quickAnswer: {
      question: 'What does Next.js development involve beyond writing React?',
      answer:
        'Deciding how each page is rendered, loading data on the server where possible, setting cache rules that match how often your content changes, and using TypeScript so API changes are caught before release. It also means agreeing speed targets at the start and checking them during the build.',
    },
    overview: [
      'In Next.js, each page can be prepared in advance, built on request or rendered in the browser. Choosing the wrong option is the most common problem I find in existing projects, and it is expensive to change later. I decide it page by page at the start.',
      'The second common problem is how data is loaded. If the browser has to make three requests one after another, the visitor waits. Moving that work to the server often makes the page faster and the code simpler.',
      'This website is built the same way. It is a Next.js application exported as static files, with very little JavaScript sent to the browser.',
    ],
    boundary: {
      body:
        'This page is about building the frontend. If you are not sure Next.js is right for you, start with the Next.js overview.',
      link: {
        href: '/nextjs/',
        label: 'Next.js, and the decisions it is actually good for',
      },
    },
    challenges: [
      {
        symptom: 'The app is fast in development and slow when live.',
        impact: 'Too much runs in the browser and the JavaScript keeps growing.',
      },
      {
        symptom: 'Nobody can explain why a page loads the way it does.',
        impact: 'Each developer decided differently, so caching is hard to predict.',
      },
      {
        symptom: 'The API changed and you found out from the live site.',
        impact: 'Nothing checks that the frontend and the API still match.',
      },
      {
        symptom: 'Core Web Vitals fail on the pages that sell.',
        impact: 'Your ads lead to the slowest pages, and you see it only in a monthly report.',
      },
    ],
    solutions: [
      {
        name: 'How each page loads, in writing',
        body: 'A short document that says how each page is built and why, so the project stays consistent as it grows.',
      },
      {
        name: 'App Router structure',
        body: 'Layouts, loading states and error pages, with as little code as possible sent to the browser.',
      },
      {
        name: 'Headless storefronts',
        body: 'Next.js with the Shopify Storefront API, Magento GraphQL or your own API, including cart, catalogue and checkout.',
      },
      {
        name: 'TypeScript checks',
        body: 'If the API changes, the build fails in development before your customers see a problem.',
      },
      {
        name: 'Speed targets',
        body: 'Core Web Vitals targets are agreed at the start and checked in every build.',
      },
      {
        name: 'Accessibility',
        body: 'Clear structure, focus handling and full keyboard use, included from the start because adding them later costs more.',
      },
    ],
    technologies: [
      { group: 'Framework', items: ['Next.js', 'React', 'App Router', 'Server Components', 'Server Actions'] },
      { group: 'Language', items: ['TypeScript', 'JavaScript', 'Zod'] },
      { group: 'Styling', items: ['Tailwind CSS', 'CSS Modules', 'Design tokens'] },
      { group: 'Data & delivery', items: ['GraphQL', 'REST APIs', 'Vercel', 'Cloudflare', 'Node.js'] },
    ],
    process: [
      {
        num: '01',
        title: 'List the pages and their data',
        body: 'For each page: where the data comes from, how often it changes, and whether it differs by visitor.',
      },
      {
        num: '02',
        title: 'Choose how each page renders',
        body: 'I write the choice down with the reason, so the next developer can follow it.',
      },
      {
        num: '03',
        title: 'Build with a speed limit',
        body: 'We set Core Web Vitals targets at the start and check them during the build.',
      },
      {
        num: '04',
        title: 'Test on real devices',
        body: 'Slower phones and keyboard use are part of testing, along with the usual browsers.',
      },
      {
        num: '05',
        title: 'Deploy and hand over',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['fashion-d2c', 'manufacturing'],
    faqs: [
      {
        q: 'Should a commerce storefront be built in Next.js?',
        a: 'Sometimes. It makes sense if you need something your theme cannot do. If a good theme is enough, you would only be adding more to maintain. The headless commerce page compares the two.',
      },
      {
        q: 'Can you work on an existing React codebase?',
        a: 'Yes. I read it first and follow the patterns already there, because mixing two approaches makes a project harder to maintain.',
      },
      {
        q: 'Do you do the design as well?',
        a: 'I build from your design, and I will tell you if part of it hurts speed or accessibility. If you have no designer, I can build something clean and simple from standard components.',
      },
      {
        q: 'App Router or Pages Router?',
        a: 'App Router for new projects. If you already use Pages Router, there is no need to move everything. Both work together, so pages can move when you next change them.',
      },
    ],
    related: [
      {
        href: '/services/nodejs-development/',
        label: 'Node.js services behind the frontend',
        note: 'The API layer that keeps credentials and slow systems off the page.',
      },
      {
        href: '/services/full-stack-development/',
        label: 'The services behind the frontend',
        note: 'Node, APIs and the data layer, when the application is more than a storefront.',
      },
      {
        href: '/services/headless-commerce/',
        label: 'The same framework, pointed at a commerce API',
        note: 'Decoupled storefronts, and the four conditions that justify one.',
      },
      {
        href: '/headless-commerce/optimization/',
        label: 'Rendering tiers and cache hit rate on a live build',
        note: 'Where the rendering decisions turn into numbers.',
      },
      {
        href: '/work/fashion-d2c/',
        label: 'A Next.js storefront on the record',
        note: 'The decoupled build, and the decision inside it.',
      },
      {
        href: '/insights/shopify-headless-nextjs-guide/',
        label: 'Next.js over the Shopify Storefront API',
        note: 'Implementation, including Hydrogen against plain Next.js.',
      },
      {
        href: '/services/api-integration/',
        label: 'The APIs the application renders from',
        note: 'What happens when something fails.',
      },
      {
        href: '/headless-commerce/migration/',
        label: 'Moving a live store to a headless storefront',
        note: 'How the change is made in parts, with a way back.',
      },
    ],

    finalHeadline: ['Frontend that needs', 'deciding before building?'],
  },

  /* ── 14. Custom module development ──────────────────────────── */
  {
    slug: 'custom-module-development',
    label: 'Custom Module Development',
    navLabel: 'Custom Modules',
    eyebrow: 'Magento | Shopify | WordPress',
    h1: ['Custom modules', 'built through the platform,', { text: 'not around it.', accent: true }],
    lede:
      'Magento 2 modules, Shopify apps and WordPress plugins for the things your store needs and no extension does properly, written so they survive platform upgrades.',
    cta: 'Discuss a custom module',
    title: 'Custom Module Development | Magento, Shopify & WordPress',
    description:
      'Custom Magento 2 module development, Shopify private apps and WordPress plugins, built on documented extension points so platform upgrades do not break them.',
    primaryKeyword: 'custom magento module development',
    secondaryKeywords: [
      'custom module development services',
      'magento 2 extension development',
      'custom shopify app development',
      'custom wordpress plugin development',
    ],
    searchIntent: 'Commercial and specific. Someone who knows they need a module and wants it written properly.',
    audience: 'Merchants and agencies needing platform functionality that no existing extension provides, or whose existing one has become a liability.',
    purpose: 'Own the custom module query, which the platform build pages mention but do not answer in depth.',
    entities: ['Magento 2', 'Adobe Commerce', 'Shopify', 'WordPress', 'Dependency Injection', 'Plugins'],
    quickAnswer: {
      question: 'What makes a custom module safe to upgrade?',
      answer:
        'By using only the extension points the platform documents. On Magento 2 that means plugins, observers and dependency injection, with no core overrides. On Shopify it means the Admin and Storefront APIs. On WordPress it means hooks and filters. If a small version upgrade forces you to change the module, it was built the wrong way.',
    },
    overview: [
      'You find an extension that does eighty percent of what you need. The other twenty percent is the part that makes your business different. That is when a custom module makes sense.',
      'The real cost of a module comes later. If it is written the way the platform documents, upgrades are easy. If it overrides core files, every release means days of testing and repairs, often after the original developer has left.',
      'I keep modules as small as I can, add tests for the behaviour you depend on, and write documentation for whoever looks after them next.',
    ],
    boundary: {
      body:
        'Sometimes you do not need a module. If the platform or a good extension already does the job, I will recommend setting that up instead.',
      link: {
        href: '/services/magento-development/',
        label: 'Magento development, for the wider build around it',
      },
    },
    challenges: [
      {
        symptom: 'Every Magento upgrade means a week of fixing bugs.',
        impact: 'Custom code changes the core, so each release breaks something and upgrades are put off.',
      },
      {
        symptom: 'You bought an extension that does eighty percent of the job.',
        impact: 'Your team does the rest by hand every day, and the extension cannot be changed safely.',
      },
      {
        symptom: 'Nobody knows what the custom module does.',
        impact: 'It has no tests or documentation, and the developer has left.',
      },
      {
        symptom: 'Two modules conflict.',
        impact: 'The result depends on which one loads first, so installing something else can change it.',
      },
    ],
    solutions: [
      {
        name: 'Magento 2 modules',
        body: 'Plugins, observers and dependency injection, with no changes to Magento’s core files.',
      },
      {
        name: 'Shopify apps',
        body: 'Apps deployed under your account, with verified webhooks and handling for Shopify’s rate limits.',
      },
      {
        name: 'WordPress and WooCommerce plugins',
        body: 'Hooks and filters, proper permission checks and safe handling of anything a user types in.',
      },
      {
        name: 'Fixing an existing module',
        body: 'I read the module, write down what your business depends on, add tests, and then clean it up.',
      },
      {
        name: 'Settings your team can use',
        body: 'Settings live in the admin panel, so your team can change them without a release.',
      },
      {
        name: 'Documentation and handover',
        body: 'What it does, how to test it and what could break it, written for the next developer.',
      },
    ],
    technologies: [
      { group: 'Magento', items: ['PHP', 'Dependency Injection', 'Plugins', 'Declarative schema', 'GraphQL'] },
      { group: 'Shopify', items: ['Admin API', 'Storefront API', 'Webhooks', 'Node.js', 'OAuth'] },
      { group: 'WordPress', items: ['Hooks', 'Filters', 'WooCommerce', 'REST API'] },
      { group: 'Quality', items: ['PHPUnit', 'Static analysis', 'Git', 'CI pipelines'] },
    ],
    process: [
      {
        num: '01',
        title: 'Check whether you need one',
        body: 'If the platform or a good extension already does the job, I will suggest that and save you the build.',
      },
      {
        num: '02',
        title: 'Write down what it should do',
        body: 'Including the unusual cases, because those are where modules tend to go wrong.',
      },
      {
        num: '03',
        title: 'Build on supported extension points',
        body: 'No changes to core files, so the platform can still be upgraded.',
      },
      {
        num: '04',
        title: 'Test what you depend on',
        body: 'The tests cover the behaviour your business relies on, so the next upgrade shows quickly if anything has changed.',
      },
      {
        num: '05',
        title: 'Release and document',
        body: 'Your team gets the documentation and the release steps, and there is an agreed period afterwards when I fix anything that comes from my work.',
      },
    ],
    cases: ['b2b-procurement', 'marketplace'],
    faqs: [
      {
        q: 'How do I know whether we need a module or a configuration change?',
        a: 'First check whether the platform already does it. Many requests turn out to be an existing feature. If it is missing, we build a module, and it is often smaller than expected.',
      },
      {
        q: 'Will a custom module survive Magento upgrades?',
        a: 'Yes, if it uses the methods Magento supports: plugins, observers and declarative schema. Modules that replace core classes are the ones that break.',
      },
      {
        q: 'Can you fix a module somebody else wrote?',
        a: 'Yes. I read it, write down what your business depends on and add tests before I change anything. That way a feature does not disappear by accident.',
      },
      {
        q: 'Do you hand over the source code?',
        a: 'Yes. It goes in your repository, with the documentation.',
      },
    ],
    related: [
      {
        href: '/magento/upgrade/',
        label: 'Upgrades, which is where module quality shows up',
        note: 'Most of what makes an upgrade expensive was written years earlier.',
      },
      {
        href: '/services/adobe-commerce-development/',
        label: 'Modules on the licensed platform',
        note: 'B2B, Page Builder and staging, which carry their own extension points.',
      },
      {
        href: '/services/shopify-plus-development/',
        label: 'Shopify apps and extensions',
        note: 'Admin and Storefront APIs, and checkout extensibility on Plus.',
      },
      {
        href: '/wordpress/',
        label: 'WordPress plugins, the same discipline',
        note: 'Hooks and filters, and nothing that edits core.',
      },
      {
        href: '/work/marketplace/',
        label: 'A marketplace build on the record',
        note: 'Where custom modules carried the business logic.',
      },
      {
        href: '/services/api-integration/',
        label: 'When the module is really an integration',
        note: 'A different job, with different failure modes.',
      },
    ],

    finalHeadline: ['Platform almost', 'does what you need?'],
  },

  /* ── 15. ERP and CRM integration ────────────────────────────── */
  {
    slug: 'erp-crm-integration',
    label: 'ERP & CRM Integration',
    navLabel: 'ERP & CRM Integration',
    eyebrow: 'ERP | CRM | Middleware',
    h1: ['ERP and CRM integration', { text: 'for online stores.', accent: true }],
    lede:
      'I keep stock, prices, orders and customers in sync between your store and your ERP or CRM, with alerts and retries for when something fails.',
    cta: 'Discuss an integration',
    title: 'ERP & CRM Integration for eCommerce | Yuvraj Raulji',
    description:
      'ERP and CRM integration for Magento, Shopify and WooCommerce: stock, pricing, order and customer sync with reconciliation, retries and an audit trail.',
    primaryKeyword: 'erp integration services',
    secondaryKeywords: [
      'ecommerce erp integration',
      'crm integration services',
      'magento erp integration services',
      'shopify erp integration',
      'erp ecommerce sync',
    ],
    searchIntent: 'Commercial and operational. A business whose store and back office disagree, and it is costing them.',
    audience: 'Merchants running an ERP, CRM or WMS alongside a storefront, and agencies whose client integration is failing.',
    purpose: 'Own the ERP and CRM integration query, which the API page touches generically and this page answers in business terms.',
    entities: ['ERP Integration', 'CRM Integration', 'SAP', 'Magento 2', 'Shopify', 'Middleware'],
    quickAnswer: {
      question: 'What makes an eCommerce ERP integration reliable?',
      answer:
        'Decide three things before writing code: which system owns each field, what happens when the other system is offline, and how you will notice when they disagree. A queue with retries turns an ERP outage into a short delay. A scheduled comparison finds differences before your customers do.',
    },
    overview: [
      'The first question is who owns what. If the ERP owns stock and the store owns product descriptions, there is no conflict. When nobody has decided, each system overwrites the other and nobody knows which number is right.',
      'The second question is what happens when one side is offline. If the store calls the ERP directly, an outage can lose an order. If the update waits in a queue and tries again, the same outage only causes a short delay and an alert.',
      'I have done this on a Magento B2B platform with automated orders and quotes, where the store was connected to the systems behind it.',
    ],
    boundary: {
      body:
        'This page is about connecting business systems. If you need a new API built, see the API page.',
      link: {
        href: '/services/api-integration/',
        label: 'API development and integration, for building the interface itself',
      },
    },
    challenges: [
      {
        symptom: 'The store and the ERP disagree about stock.',
        impact: 'You oversell, cancel orders and correct numbers by hand.',
      },
      {
        symptom: 'Data moves in a CSV file every night.',
        impact: 'Anything that happens during the day is missing until the next file.',
      },
      {
        symptom: 'When the ERP is down, you lose orders.',
        impact: 'The store talks to it directly, so a problem in the back office stops sales.',
      },
      {
        symptom: 'Nobody knows which system is right.',
        impact: 'You compare reports in a weekly meeting and decide with whichever one is open.',
      },
    ],
    solutions: [
      {
        name: 'Agreeing who owns the data',
        body: 'A written list of which system is right for stock, price, customers, orders and products, agreed before any code.',
      },
      {
        name: 'Updates that retry',
        body: 'If one system is offline, updates wait and try again, and someone gets an alert.',
      },
      {
        name: 'Orders and delivery',
        body: 'Orders go to the ERP or warehouse, and status and tracking come back. A repeated message cannot create a second order.',
      },
      {
        name: 'Customers and CRM',
        body: 'Accounts, segments and order history reach your CRM, with customer consent respected.',
      },
      {
        name: 'Products and prices',
        body: 'Products, customer prices and tax rules come from the ERP or PIM and are checked on the way in.',
      },
      {
        name: 'Checks and alerts',
        body: 'A regular job compares both systems and reports any difference.',
      },
    ],
    technologies: [
      { group: 'Transport', items: ['REST APIs', 'GraphQL', 'Webhooks', 'SFTP', 'RabbitMQ'] },
      { group: 'Commerce', items: ['Magento 2', 'Adobe Commerce', 'Shopify', 'WooCommerce'] },
      { group: 'Business systems', items: ['ERP', 'CRM', 'WMS', 'PIM', 'Accounting'] },
      { group: 'Reliability', items: ['Queues', 'Idempotency', 'Retry and backoff', 'Reconciliation jobs', 'Monitoring'] },
    ],
    process: [
      {
        num: '01',
        title: 'List systems and fields',
        body: 'What each side holds and where they disagree today. Those differences are often already costing you money.',
      },
      {
        num: '02',
        title: 'Agree ownership in writing',
        body: 'The people who run each system sign off which one is right for each field.',
      },
      {
        num: '03',
        title: 'Plan for downtime',
        body: 'We decide how updates wait, retry and raise an alert when the other side is slow or offline.',
      },
      {
        num: '04',
        title: 'Build with full logging',
        body: 'Every message is recorded, so a problem can be traced in minutes.',
      },
      {
        num: '05',
        title: 'Compare, then switch',
        body: 'The new sync runs next to the old one until the results match.',
      },
    ],
    cases: ['b2b-procurement', 'marketplace', 'manufacturing'],
    faqs: [
      {
        q: 'Do you work with our specific ERP?',
        a: 'Probably. What matters is how it shares data: an API, a database, files or a tool in between. If your ERP offers only files, we use files and add regular checks.',
      },
      {
        q: 'Real-time or scheduled sync?',
        a: 'Decide for each type of data. Stock should be close to real time to avoid overselling. Product descriptions can update once a night.',
      },
      {
        q: 'Should we use middleware or point to point?',
        a: 'Two systems can connect directly. With four or more, a layer in between is easier to manage. If you do not plan to add systems, you do not need it yet.',
      },
      {
        q: 'How long does an integration take?',
        a: 'Building it is rarely the longest part. Checking what each system holds and agreeing who owns each field often takes longer, and skipping that is why integrations get rebuilt.',
      },
    ],
    related: [
      {
        href: '/services/ecommerce-dashboard/',
        label: 'eCommerce dashboard development',
        note: 'One view of the systems once they are connected.',
      },
      {
        href: '/magento/integrations/',
        label: 'Magento ERP integration, platform-specific',
        note: 'The same boundaries drawn inside the Magento model.',
      },
      {
        href: '/woocommerce/integrations/',
        label: 'WooCommerce integrations, platform-specific',
        note: 'The same boundaries where the plugin layer is the surface.',
      },
      {
        href: '/services/workflow-automation/',
        label: 'The process on top of the connected systems',
        note: 'The step after the data is reliable, which is the condition it needs.',
      },
      {
        href: '/work/b2b-procurement/',
        label: 'Order and approval flow across systems, on the record',
        note: 'Where field ownership decided the architecture.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Integration architecture, agreed on paper first',
        note: 'Ownership, queues and reconciliation, before any code.',
      },
      {
        href: '/mixpanel/',
        label: 'When a disagreement has to be visible',
        note: 'Instrumentation and reporting across the system boundary.',
      },
    ],

    finalHeadline: ['Store and back office', 'telling different stories?'],
  },

  /* ── 16. Workflow automation ────────────────────────────────── */
  {
    slug: 'workflow-automation',
    label: 'Workflow Automation',
    navLabel: 'Workflow Automation',
    eyebrow: 'n8n | Integrations | AI',
    h1: ['Workflow automation', { text: 'for repeated work.', accent: true }],
    lede:
      'I automate the repetitive work between your systems, and keep a person in charge wherever a mistake would be costly.',
    cta: 'Discuss an automation',
    title: 'Workflow Automation Services for eCommerce | Yuvraj Raulji',
    description:
      'Business and eCommerce workflow automation with n8n, APIs and AI where it earns its place: order operations, catalogue work, reporting and support.',
    primaryKeyword: 'workflow automation services',
    secondaryKeywords: [
      'business process automation services',
      'n8n automation development',
      'ecommerce workflow automation',
      'automate manual business processes',
      'ai workflow automation',
    ],
    searchIntent: 'Commercial. A business with a process absorbing people and a suspicion it should not be.',
    audience: 'Operations teams in commerce businesses, and owners watching headcount go into repetitive work.',
    purpose: 'Own the workflow automation query, and separate practical process automation from the AI page it is adjacent to.',
    entities: ['Workflow Automation', 'n8n', 'Business Process Automation', 'Generative AI', 'Integrations'],
    quickAnswer: {
      question: 'When is a process ready to automate?',
      answer:
        'When the process is repeated often, can be written down, runs on reliable data, and you know what a mistake would cost. Anything that affects money, contracts or customers should keep a person checking it. On one Magento B2B platform, I automated orders and quotes this way.',
    },
    overview: [
      'Most growing businesses have work that exists only because two systems do not talk to each other. Someone copies orders into a spreadsheet, types in a supplier list, or builds the same report every Monday.',
      'Before automating it, I write the process down with the people who do it. Quite often each person does it slightly differently, and that has to be settled first or the automation will only repeat the confusion.',
      'AI can help with parts of this, such as sorting messages, drafting text or pulling details out of a document. For steps with clear rules, a normal workflow is cheaper and more predictable, so I use that.',
    ],
    boundary: {
      body:
        'This page is about your internal processes. If you want AI inside your product or store, see the generative AI page.',
      link: {
        href: '/services/generative-ai/',
        label: 'Generative AI development, for models inside the product',
      },
    },
    challenges: [
      {
        symptom: 'Someone exports a spreadsheet every morning.',
        impact: 'A person does the work of an integration, and the data is out of date for part of each day.',
      },
      {
        symptom: 'Orders are typed into a second system.',
        impact: 'Mistakes reach your customers, and more orders means hiring someone else.',
      },
      {
        symptom: 'The same report is built again every week.',
        impact: 'Your team spends hours preparing it and has little time left to use it.',
      },
      {
        symptom: 'You automated something and nobody trusts it.',
        impact: 'It had no log and no human check, so one bad result was enough.',
      },
    ],
    solutions: [
      {
        name: 'Mapping the process first',
        body: 'We write down what happens now, including the exceptions. Often a few steps can go before anything is automated.',
      },
      {
        name: 'Orders and delivery',
        body: 'Order routing, status updates, supplier messages and returns, so normal orders need no manual work.',
      },
      {
        name: 'Products and content',
        body: 'Descriptions, attributes, categories and translations are drafted automatically and approved by a person.',
      },
      {
        name: 'Reports and alerts',
        body: 'Reports arrive on schedule, and you get an alert when something needs a decision.',
      },
      {
        name: 'AI where rules are not enough',
        body: 'AI sorts, extracts and drafts where a fixed rule cannot. Everything else stays a normal workflow.',
      },
      {
        name: 'Human approval',
        body: 'A person approves anything financial, legal or sent to a customer.',
      },
    ],
    technologies: [
      { group: 'Automation', items: ['n8n', 'Webhooks', 'Scheduled jobs', 'Queues'] },
      { group: 'AI', items: ['LLMs', 'RAG', 'Prompt engineering', 'Evaluation sets'] },
      { group: 'Integration', items: ['REST APIs', 'GraphQL', 'ERP', 'CRM', 'Spreadsheets'] },
      { group: 'Commerce', items: ['Magento 2', 'Shopify', 'WooCommerce', 'Order management'] },
    ],
    process: [
      {
        num: '01',
        title: 'Write the process down',
        body: 'With the people who do it, including the exceptions. If we cannot write it down, it is not ready to automate.',
      },
      {
        num: '02',
        title: 'Work out what it costs now',
        body: 'Hours per week, how often it goes wrong and what a mistake costs.',
      },
      {
        num: '03',
        title: 'Decide where people approve',
        body: 'We base this on what happens if the step goes wrong.',
      },
      {
        num: '04',
        title: 'Build the busiest part first',
        body: 'It runs next to the manual process until you trust it.',
      },
      {
        num: '05',
        title: 'Measure, then extend',
        body: 'If the hours have not gone down, we find out why before automating more.',
      },
    ],
    cases: ['b2b-procurement', 'marketplace'],
    faqs: [
      {
        q: 'Do we need AI to automate a process?',
        a: 'Usually not. Most wasted time comes from two systems that are not connected, and simple rules fix that. AI helps when a step needs reading, sorting or drafting.',
      },
      {
        q: 'What should not be automated?',
        a: 'A process nobody has defined, a process that uses unreliable data, and any step where a mistake is costly and hard to notice. For the last one, automate the preparation and let a person decide.',
      },
      {
        q: 'Why n8n rather than a bigger platform?',
        a: 'You can host it yourself, your team can read the workflows, and a self-hosted setup has no charge per task. If you already use another tool, I will build in that.',
      },
      {
        q: 'Who maintains the automation afterwards?',
        a: 'Your team can. The workflows are documented and made for the people who use them. I can also look after them on a monthly retainer if you prefer.',
      },
    ],
    related: [
      {
        href: '/services/ecommerce-dashboard/',
        label: 'eCommerce dashboard development',
        note: 'Instead of building the same report every week.',
      },
      {
        href: '/services/ai-agents/',
        label: 'AI agents, for steps that vary',
        note: 'The four questions that separate an agent from a workflow.',
      },
      {
        href: '/ai-automation/',
        label: 'AI automation, the entity page above this',
        note: 'Agents, retrieval and the workflows behind the catalogue.',
      },
      {
        href: '/services/erp-crm-integration/',
        label: 'The systems this automation runs on',
        note: 'Reliable data first, which is one of the four conditions.',
      },
      {
        href: '/services/api-integration/',
        label: 'The interfaces the automation calls',
        note: 'Retries, idempotency, and what happens while one side is down.',
      },
      {
        href: '/digital-transformation/',
        label: 'Redesigning the process before automating it',
        note: 'Automating a bad process makes it faster and more confusing.',
      },
      {
        href: '/insights/ai-ecommerce-revenue-2026/',
        label: 'The automation use cases that return something',
        note: 'And the ones that do not, which is the more useful half.',
      },
      {
        href: '/work/marketplace/',
        label: 'Operations at marketplace scale, on the record',
        note: 'Where the repetitive work was worth removing.',
      },
    ],

    finalHeadline: ['Process quietly', 'absorbing a salary?'],
  },
  /* ── 17. AI eCommerce development ───────────────────────────── */
  {
    slug: 'ai-ecommerce-development',
    featured: true,
    label: 'AI eCommerce Development',
    navLabel: 'AI eCommerce Development',
    eyebrow: 'Commerce build | AI in the architecture',
    h1: ['AI eCommerce development', 'where the AI parts', { text: 'actually work.', accent: true }],
    lede:
      'I build online stores with the product data, search and tracking that AI features depend on, so you can add them when they are useful. I bring nine years of commerce engineering to it.',
    cta: 'Discuss an AI-ready build',
    title: 'AI eCommerce Development | Yuvraj Raulji',
    description:
      'eCommerce development with AI in the architecture: catalogue data worth generating from, a swappable search layer, assistants grounded in live stock.',
    primaryKeyword: 'ai ecommerce development',
    secondaryKeywords: [
      'ecommerce development with ai',
      'ai powered ecommerce development',
      'ai ecommerce development services',
      'ai ready ecommerce architecture',
      'ai ecommerce developer',
    ],
    searchIntent:
      'Commercial. Someone commissioning a build or a replatform who wants the AI work to be part of it rather than a separate project in a year.',
    audience:
      'Founders and technology leads planning a build, who have been told AI should be in it and want to know what that actually requires of the platform.',
    purpose:
      'Own the AI eCommerce development query, and make the case that what decides an AI feature in commerce is the commerce data model rather than the model.',
    entities: [
      'AI eCommerce Development',
      'Generative AI',
      'Retrieval-Augmented Generation',
      'Semantic Search',
      'Magento 2',
      'Shopify',
      'Headless Commerce',
      'Yuvraj Raulji',
    ],
    quickAnswer: {
      question: 'What does an eCommerce platform need before AI features can work on it?',
      answer:
        'Detailed product attributes, a search layer that can be replaced later, a record of what customers search for and view, and safe points where an automated step can be added with a person checking it. A store with these can add AI features one at a time. A store without them needs the data work first.',
    },
    overview: [
      'When an AI feature disappoints in a store, the cause is often the data behind it. The assistant makes up an answer because it cannot see the catalogue. Product descriptions sound empty because each product has three attributes. Recommendations are poor because nobody recorded what customers did.',
      'So I treat this as a store build first. We get the platform, product data, search and event tracking right. Each of those helps your store even if you never add AI.',
      'After that, AI features go in one at a time, each with a way to check its answers. You can see whether the first one is worth having before paying for the second.',
    ],
    boundary: {
      body:
        'This page is about building a store with AI planned from the start. If you are keeping your platform and only want an AI feature, see the generative AI page. If you do not need AI, see eCommerce development, which suits most businesses better.',
      link: {
        href: '/services/generative-ai/',
        label: 'Generative AI against a platform you are keeping',
      },
    },
    challenges: [
      {
        symptom: 'Your products have only three useful attributes each.',
        impact:
          'AI has too little to work with, so the descriptions it writes say nothing.',
      },
      {
        symptom: 'You cannot change the search without rebuilding category pages.',
        impact:
          'A better search becomes a large project and keeps getting postponed.',
      },
      {
        symptom: 'Nobody knows what customers searched for last month.',
        impact:
          'Without that history you cannot tell whether an AI feature has improved anything.',
      },
      {
        symptom: 'The assistant uses product data from yesterday.',
        impact:
          'It gives customers the wrong stock or price, and they remember it.',
      },
    ],
    solutions: [
      {
        name: 'Product data that AI can use',
        body: 'Complete, consistent attributes, so generated descriptions have real facts to use.',
      },
      {
        name: 'Search you can replace later',
        body: 'Search is kept separate from the storefront, so you can move to AI search later without rebuilding pages.',
      },
      {
        name: 'Tracking from launch',
        body: 'We record searches, views and searches with no results from day one, because that history cannot be created later.',
      },
      {
        name: 'An assistant with live data',
        body: 'The assistant reads the same live products, prices and policies as your store.',
      },
      {
        name: 'Automated text work',
        body: 'Routine text work between systems, with a person checking the steps where a mistake matters.',
      },
      {
        name: 'Test questions, ready early',
        body: 'Real questions with known answers, ready before any AI feature is built.',
      },
    ],
    technologies: [
      { group: 'Platforms', items: ['Magento 2', 'Adobe Commerce', 'Shopify', 'Shopify Plus'] },
      { group: 'Storefront', items: ['Next.js', 'React', 'GraphQL', 'Headless'] },
      { group: 'AI layer', items: ['RAG', 'Embeddings', 'Vector stores', 'Evaluation', 'Tool calling'] },
      { group: 'Search & data', items: ['Elasticsearch', 'Semantic search', 'Event tracking', 'Mixpanel'] },
      { group: 'Operations', items: ['n8n', 'Webhooks', 'Queues', 'Human-in-the-loop review'] },
    ],
    process: [
      {
        num: '01',
        title: 'Check what is ready',
        body: 'Attributes, search, tracking and integrations, compared with the AI features you want.',
      },
      {
        num: '02',
        title: 'Fix the product data',
        body: 'Attributes and tracking come first. They help your store even without AI.',
      },
      {
        num: '03',
        title: 'Build the store',
        body: 'Catalogue, checkout, integrations and speed, to the same standard as any other build.',
      },
      {
        num: '04',
        title: 'Add one AI feature',
        body: 'It is tested against the questions we prepared and launched with a person reviewing it.',
      },
      {
        num: '05',
        title: 'Measure, then decide',
        body: 'If it helps, we plan the next one. If it does not, we stop and look at why.',
      },
    ],
    cases: [],
    faqs: [
      {
        q: 'Can AI be added to our existing store, or does it need a rebuild?',
        a: 'Usually it can be added, and we check that first. It gets harder if your search cannot be replaced, product data is very thin and nothing is tracked. If all three apply on an old platform, compare the cost with moving.',
      },
      {
        q: 'Will AI fix our catalogue data?',
        a: 'It can expand and translate what you have. It cannot know details that were never recorded, so we improve the attributes first.',
      },
      {
        q: 'Does this need a headless build?',
        a: 'No. AI search, assistants and product content all work with a normal Magento or Shopify store. Headless is a separate decision with its own running costs.',
      },
      {
        q: 'What AI work have you actually shipped?',
        a: 'My generative AI certification with IBM and AcceleratorX is from November 2026, and I have no published AI project with a measured result yet. My nine years of experience are in eCommerce, which these features depend on.',
      },
      {
        q: 'What does an AI feature cost to keep running?',
        a: 'You pay for the AI model, for storing the search data, and for the work to keep it up to date. The last part is usually the largest and is often missing from estimates.',
      },
    ],
    related: [
      {
        href: '/ai-commerce/',
        label: 'AI commerce, the entity page above this',
        note: 'Catalogue, search and operations, and what to fund first.',
      },
      {
        href: '/services/ecommerce-development/',
        label: 'The same build with no AI in the brief',
        note: 'The straight version, and the right page more often than this one.',
      },
      {
        href: '/ai-search/',
        label: 'Search, on your site and in front of it',
        note: 'Semantic search, and being cited by the engines that answer instead of listing.',
      },
      {
        href: '/mixpanel/',
        label: 'The event record this build depends on',
        note: 'What customers searched for, saw and skipped, captured from the start.',
      },
      {
        href: '/insights/ai-ecommerce-revenue-2026/',
        label: 'Which AI features actually return something',
        note: 'With a list of what you do not need.',
      },
      {
        href: '/certifications/',
        label: 'The Generative AI certification, dated',
        note: 'November 2026, and what it does and does not establish.',
      },
    ],

    finalHeadline: ['Planning a build', 'with AI in the brief?'],
  },

  /* Growth, AI and migration. See lib/service-pages-growth.ts. */
  ...GROWTH_SERVICE_PAGES,
];

/** `/services/{slug}/`. */
export function servicePageHref(slug: string): string {
  return `/services/${slug}/`;
}

export const SERVICE_PAGES_BY_SLUG: Record<string, ServicePage> = Object.fromEntries(
  SERVICE_PAGES.map((s) => [s.slug, s]),
);

/** Every service, for the hub's index and anywhere a full list is wanted. */
export const SERVICE_PAGE_LINKS = SERVICE_PAGES.map((s) => ({
  label: s.navLabel,
  href: servicePageHref(s.slug),
}));

/**
 * The header dropdown. The nine flagged `featured`, and nothing else.
 *
 * See the note on `featured` above for why this is not the full list. The
 * other seven are one click away from "All services" at the bottom of the same
 * panel, and from every service page's own cross-links.
 */
export const SERVICE_NAV_LINKS = SERVICE_PAGE_LINKS.filter(
  (_, i) => SERVICE_PAGES[i]!.featured,
);

/** The nine themselves, for the homepage index. */
export const FEATURED_SERVICE_PAGES = SERVICE_PAGES.filter((s) => s.featured);

/* ═══════════════════════════════════════════════════════════════
   THE COUNTS, SPELLED

   Three places said "seven services" in display copy while the
   array held ten, because the number was typed into the sentence.
   These are read from the array, so the sentence cannot drift from
   the data again. Spelled rather than numeric because the house
   display style sets counts as words.
   ═══════════════════════════════════════════════════════════════ */

const WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight',
  'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
  'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
  'twenty-one', 'twenty-two', 'twenty-three', 'twenty-four', 'twenty-five', 'twenty-six',
  'twenty-seven', 'twenty-eight', 'twenty-nine', 'thirty',
] as const;

/** `4` to `'four'`, falling back to the digits past twenty. */
export function spellCount(n: number): string {
  return WORDS[n] ?? String(n);
}

/** "sixteen" */
export const SERVICE_COUNT_WORD = spellCount(SERVICE_PAGES.length);

/** "Sixteen" */
export const SERVICE_COUNT_WORD_CAP =
  SERVICE_COUNT_WORD.charAt(0).toUpperCase() + SERVICE_COUNT_WORD.slice(1);

/** "nine" */
export const FEATURED_COUNT_WORD = spellCount(FEATURED_SERVICE_PAGES.length);

/**
 * The index on /services/, in the order a buyer thinks in. Twenty-seven cards
 * in one grid is a wall; four headed groups can be scanned. Throws at build if
 * a page is in no group, so a new service cannot be missing from the hub.
 */
const GROUPS: readonly { name: string; slugs: readonly string[] }[] = [
  {
    name: 'eCommerce platforms',
    slugs: [
      'ecommerce-development', 'ecommerce-architecture', 'ecommerce-migration', 'magento-development',
      'adobe-commerce-development', 'custom-module-development', 'shopify-development',
      'shopify-plus-development', 'headless-commerce', 'ecommerce-maintenance',
    ],
  },
  {
    name: 'Engineering and integration',
    slugs: ['nextjs-development', 'nodejs-development', 'full-stack-development', 'ecommerce-dashboard', 'api-integration', 'erp-crm-integration'],
  },
  {
    name: 'Search, speed and conversion',
    slugs: [
      'technical-seo', 'ecommerce-seo', 'performance-optimization', 'conversion-rate-optimization',
      'analytics-tracking', 'moengage-webengage-integration', 'search-experience-optimization', 'geo-aeo-optimization',
    ],
  },
  {
    name: 'AI and automation',
    slugs: ['generative-ai', 'ai-agents', 'rag-llm-applications', 'workflow-automation', 'ai-ecommerce-development'],
  },
];

export const SERVICE_PAGE_GROUPS = GROUPS.map((g) => ({
  name: g.name,
  pages: g.slugs.map((slug) => {
    const page = SERVICE_PAGES_BY_SLUG[slug];
    if (!page) throw new Error(`SERVICE_PAGE_GROUPS names an unknown service: ${slug}`);
    return page;
  }),
}));

for (const page of SERVICE_PAGES) {
  if (!GROUPS.some((g) => g.slugs.includes(page.slug))) {
    throw new Error(`${page.slug} is in no SERVICE_PAGE_GROUPS group, so /services/ would not list it.`);
  }
}
