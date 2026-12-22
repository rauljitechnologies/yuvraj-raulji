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

  challenges: readonly ServiceChallenge[];
  solutions: readonly ServiceSolution[];
  technologies: readonly ServiceTechGroup[];
  process: readonly ServiceStep[];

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
      'Magento 2 and Adobe Commerce development: custom modules, multi-store, B2B workflows, ERP integration and performance engineering. 500K+ SKUs on the record.',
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
        'Magento 2 development covers custom modules, multi-store and multi-currency setups, B2B quotes and approvals, connections to ERP, CRM, payment and delivery systems, and the caching and database work that keeps a large catalogue fast. I have worked on 12+ multi-store Magento 2 platforms with 500K+ SKUs and 1M+ monthly users. On that work, site speed improved by 60% and 90% of B2B order and quote processing was automated.',
    },
    overview: [
      'Magento works well out of the box until the business grows. The catalogue gets too big for the default indexing, a second store is added, or a customer needs an approval step before ordering. From then on you need someone who knows how the platform works inside.',
      'I write modules the way Magento expects, so upgrades stay manageable. I set up multi-store so that shared logic is written once. For B2B, I start with how your customers buy today, including the steps that only your sales team knows about.',
    ],
    boundary: {
      body:
        'This page is about building. If you have not decided yet whether Magento is the right platform, or you want an opinion on a proposal from someone else, that is a different conversation and a cheaper one.',
      link: {
        href: '/magento/consulting/',
        label: 'Magento consulting, for a decision rather than a build',
      },
    },
    challenges: [
      {
        symptom: 'The catalogue grew and everything got slow.',
        impact: 'Reindexing takes hours, category pages time out, and the fix keeps being described as "more servers".',
      },
      {
        symptom: 'Every upgrade breaks something.',
        impact: 'Customisation was written around the platform instead of through it, so each release is a week of regression hunting.',
      },
      {
        symptom: 'B2B customers are handled by email and spreadsheet.',
        impact: 'Quotes, approvals and account-specific pricing live outside the system, so nothing is auditable and nothing scales.',
      },
      {
        symptom: 'The ERP and the store disagree about stock.',
        impact: 'Oversells, manual reconciliation, and a support team doing data entry.',
      },
    ],
    solutions: [
      {
        name: 'Custom modules that survive upgrades',
        body: 'Built with plugins and dependency injection, the way Magento recommends. A small version upgrade should not force changes to your code.',
      },
      {
        name: 'Multi-store and multi-currency architecture',
        body: 'One setup for shared settings, with separate languages, taxes and prices for each market where you need them.',
      },
      {
        name: 'B2B quote and approval workflows',
        body: 'Company accounts, user permissions and approval steps. I have built five-level approval chains for development, orders, quotes and vendor management.',
      },
      {
        name: 'Performance engineering',
        body: 'Varnish, Redis, full-page cache, Elasticsearch and database work, measured before and after.',
      },
      {
        name: 'Integration with the systems behind the store',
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
        a: 'Both. They are the same platform with a different licence and a different feature set on top, and most of the architecture work is identical. Adobe Commerce B2B, staging and content staging are the parts that genuinely differ.',
      },
      {
        q: 'Can you work on an existing Magento build you did not write?',
        a: 'Yes, and that is most of this work. It starts with reading the code rather than quoting on it, because the honest estimate on an unfamiliar codebase comes after a few days inside it, not before.',
      },
      {
        q: 'Our Magento is on an old version. Is upgrading or rebuilding cheaper?',
        a: 'It depends on how the customisation was written, not on how old the version is. Code written through the platform upgrades; code written around it often costs more to carry forward than to replace. That assessment is a few days of work and it is the one thing worth paying for before committing to either.',
      },
      {
        q: 'Do you do Magento performance work on its own?',
        a: 'Yes, and it is one of the more satisfying engagements because the result is measurable. It starts with finding out where the time actually goes, which is frequently not where the team assumes.',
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
    title: 'Shopify Development Services | Yuvraj Raulji',
    description:
      'Shopify and Shopify Plus development: custom themes, private apps, checkout extensions and app consolidation. Senior engineering, not a theme install.',
    primaryKeyword: 'shopify development services',
    secondaryKeywords: [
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
        'This page is about building on Shopify. Moving to Shopify from another platform is a different job with different risks, and it has its own page.',
      link: {
        href: '/shopify/migration/',
        label: 'Shopify migration, for replatforming rather than building',
      },
    },
    challenges: [
      {
        symptom: 'The theme has been customised to the point where nobody will touch it.',
        impact: 'Every change is quoted defensively, and the marketing team has stopped asking.',
      },
      {
        symptom: 'Twelve apps, each adding scripts to every page.',
        impact: 'The store is slow, the subscription bill is significant, and several apps overlap.',
      },
      {
        symptom: 'Checkout needs behaviour Shopify does not offer out of the box.',
        impact: 'Workarounds live in the theme, break on Shopify updates, and nobody is sure what is load-bearing.',
      },
      {
        symptom: 'Stock and orders have to agree with a system Shopify has never heard of.',
        impact: 'Someone is exporting CSVs on a schedule, and the gap between exports is where the oversells happen.',
      },
    ],
    solutions: [
      {
        name: 'Theme architecture a merchandiser can use',
        body: 'Your team can change layouts and build landing pages without opening a ticket.',
      },
      {
        name: 'Private and custom apps',
        body: 'Built on Shopify’s Admin and Storefront APIs and deployed under your own account.',
      },
      {
        name: 'Storefront behaviour the theme cannot express',
        body: 'Cart rules, bundles, subscriptions and product configurators. Changing the checkout itself needs Shopify Plus, which has its own page.',
      },
      {
        name: 'App consolidation',
        body: 'I check what each app does, replace overlapping ones with custom code where that costs less over two years, and measure page weight before and after.',
      },
      {
        name: 'Systems integration',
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
        q: 'Do I need Shopify Plus for custom development?',
        a: 'For most things, no. Custom themes, private apps and API integration all work on standard Shopify. Plus is what you need for checkout extensibility, Shopify Functions, scripts and multiple expansion stores, and those are the specific reasons to pay for it rather than a general sense that the business has grown.',
      },
      {
        q: 'Can you reduce the number of apps we are paying for?',
        a: 'Often, and the saving is usually page weight before it is subscription cost. The audit is the deliverable: what each app does, which ones overlap, and which are cheaper to replace than to keep over a two-year horizon.',
      },
      {
        q: 'Will custom work break when Shopify updates?',
        a: 'Not if it is built on the supported extension points, which is why checkout work goes through UI extensions and Functions rather than through script injection. Work built on workarounds does break, and some of this job is replacing exactly that.',
      },
      {
        q: 'Do you build headless Shopify storefronts?',
        a: 'Yes, over the Storefront API with Next.js or Hydrogen. It is the right answer less often than it is proposed, and the headless commerce page covers when it is and is not.',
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
        label: 'Performance optimisation on a store already live',
        note: 'App scripts, theme weight and Core Web Vitals, measured before anything is changed.',
      },
      {
        href: '/pricing/',
        label: 'How a build like this is scoped and priced',
        note: 'A written scope and a figure before anything is committed to.',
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
        'This is application development. If what you need is a storefront built on an existing commerce platform, the Magento and Shopify pages are the right ones.',
      link: {
        href: '/nextjs/',
        label: 'Next.js in depth, including when a framework is the wrong answer',
      },
    },
    challenges: [
      {
        symptom: 'The operations team runs the business out of spreadsheets.',
        impact: 'Nothing is auditable, two people know how it works, and onboarding a third takes months.',
      },
      {
        symptom: 'B2B customers want self-service and there is nowhere to send them.',
        impact: 'Order status, reordering and invoices all arrive by email, which is a cost that scales with revenue.',
      },
      {
        symptom: 'The reporting everyone relies on is a manual export.',
        impact: 'Decisions are made on numbers that are a week old and occasionally wrong.',
      },
      {
        symptom: 'An integration was built once and nobody will touch it.',
        impact: 'It fails silently, the failures are found days later, and the fix is always manual.',
      },
    ],
    solutions: [
      {
        name: 'Customer and dealer portals',
        body: 'Customers log in to see orders, reorder and download invoices. The data comes straight from your store and ERP.',
      },
      {
        name: 'Internal operations tools',
        body: 'The jobs your team does in spreadsheets today, with permissions, a history of changes and checks that catch mistakes.',
      },
      {
        name: 'Dashboards and reporting',
        body: 'Numbers taken from the systems that own them, with each one clearly defined so two departments do not argue about revenue.',
      },
      {
        name: 'API layers and integration services',
        body: 'A service between your systems that passes data across, tries again after a failure and tells someone when it cannot.',
      },
      {
        name: 'Rendering strategy that fits the content',
        body: 'Each page is built in advance, refreshed on a schedule or created on request, depending on how often its data changes.',
      },
    ],
    technologies: [
      { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Backend', items: ['Node.js', 'PHP', 'GraphQL', 'REST APIs'] },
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
        a: 'Not only, but that is where the work is strongest, because the domain knowledge is what makes the integration decisions good. A business application with no commerce component is well within scope; a project where the value is entirely in a field I have never worked in is not the best use of your budget.',
      },
      {
        q: 'Can you work inside our existing codebase and team?',
        a: 'Yes. That is contract engineering: your repository, your board, your review cycle, your definition of done, for a fixed term. The pricing page covers how it is structured.',
      },
      {
        q: 'Do you use a database, and which one?',
        a: 'Whichever the data shape argues for, which is usually PostgreSQL or MySQL. The more useful question is normally whether the application should own data at all, because a second copy of the truth is how two systems start disagreeing.',
      },
      {
        q: 'What about hosting and deployment?',
        a: 'AWS where there is existing infrastructure to fit into, Vercel where the application is Next.js and the team is small. Either way the release process gets written down, because a deploy only one person can do is a risk rather than a convenience.',
      },
    ],
    related: [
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
        note: 'The tooling around a site that had to serve engineers rather than shoppers.',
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
        'This page is about building a headless storefront. If the decision itself is still open, that is an architecture question and worth answering before a line of code.',
      link: {
        href: '/headless-commerce/architecture/',
        label: 'Headless architecture, for the decision rather than the build',
      },
    },
    challenges: [
      {
        symptom: 'Core Web Vitals will not improve no matter what gets tuned.',
        impact: 'The theme layer sets a floor, and paid traffic is being bought against a page that converts below what it should.',
      },
      {
        symptom: 'The same catalogue has to serve web, app and a marketplace feed.',
        impact: 'Three teams maintain three versions of what is meant to be one product truth.',
      },
      {
        symptom: 'The frontend team waits on backend releases to ship a layout change.',
        impact: 'Design iteration runs at the speed of the slowest deployment in the stack.',
      },
      {
        symptom: 'A previous headless build was started and is now half-finished.',
        impact: 'Two storefronts to maintain, and the migration path was never written down.',
      },
    ],
    solutions: [
      {
        name: 'The decision, before the build',
        body: 'We check whether you need it, what the current setup is costing you, and what a headless one would cost to run. Sometimes I advise against it.',
      },
      {
        name: 'Storefront architecture',
        body: 'Next.js connected through the Storefront API or GraphQL, with caching planned around how often your catalogue changes.',
      },
      {
        name: 'Rendering strategy per route',
        body: 'Catalogue pages are built in advance, changing content is refreshed, and personal pages are created per visitor.',
      },
      {
        name: 'Progressive migration',
        body: 'Pages move across in stages where the risk calls for it, while the old storefront keeps selling.',
      },
      {
        name: 'Core Web Vitals as an acceptance criterion',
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
        a: 'It can, and it is not automatic. Headless removes the ceiling the theme layer imposes; it does not deliver the improvement on its own. A poorly built headless storefront is comfortably slower than a well-tuned theme, and that outcome is common enough to plan against.',
      },
      {
        q: 'Can we go headless gradually?',
        a: 'Usually yes, route by route, with the old storefront serving everything not yet moved. It takes longer and costs more than a single cutover, and for a store with meaningful traffic it is almost always the right trade.',
      },
      {
        q: 'What does headless cost to run afterwards?',
        a: 'A frontend codebase that needs maintaining, a hosting bill that was previously inside the platform fee, and a team that needs frontend engineering available. That ongoing cost belongs in the decision, and it is the part most often left out of it.',
      },
      {
        q: 'Does headless work with Magento as well as Shopify?',
        a: 'Yes, over Magento GraphQL, and PWA Studio exists for it. The considerations differ: Magento gives more control over the API layer and more responsibility with it.',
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
        note: 'Cache hit rate, rendering tiers and bundle budgets, measured rather than assumed.',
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
        'This is design and decision work, and the deliverable is a document rather than a running system. If you have already decided and need it built, the platform pages cover the implementation.',
      link: {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, for platform selection and due diligence',
      },
    },
    challenges: [
      {
        symptom: 'Three vendors have proposed three different platforms.',
        impact: 'Nobody internally can evaluate the technical claims, and the decision is drifting toward whoever presented best.',
      },
      {
        symptom: 'Launching a second brand or market means rebuilding.',
        impact: 'The architecture assumed one of everything, and the cost of the assumption arrives all at once.',
      },
      {
        symptom: 'Every system talks to every other system directly.',
        impact: 'Point-to-point integrations grow with the square of the system count, and no one can change anything safely.',
      },
      {
        symptom: 'Nobody can say what happens at three times the traffic.',
        impact: 'Capacity is managed by over-provisioning and hoping, which is expensive and still fails on the day it matters.',
      },
    ],
    solutions: [
      {
        name: 'Platform selection with the reasoning written down',
        body: 'Your requirements against each option, the cost to build and run it, and what each one is bad at.',
      },
      {
        name: 'System and data ownership design',
        body: 'Which system owns products, prices, stock and customers, and what the others can do with that data.',
      },
      {
        name: 'Integration architecture',
        body: 'For each connection, we decide whether it should be instant, queued or scheduled, based on what happens when one side is down.',
      },
      {
        name: 'Multi-store and multi-market structure',
        body: 'Set up so that a second brand, market or currency does not mean building again.',
      },
      {
        name: 'Scale and failure planning',
        body: 'What breaks first as you grow, what happens then, and what it costs to raise the limit.',
      },
      {
        name: 'Technical due diligence',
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
        a: 'A platform selection or a due diligence read is usually one to three weeks. A full architecture for a replatform is longer and is better phased, because decisions made after reading the code are considerably better than decisions made before.',
      },
      {
        q: 'Will you recommend a platform you do not work on?',
        a: 'Yes, and it happens. A recommendation that always lands on the platforms I build for is a sales pitch with a document attached, and it is worth nothing to you.',
      },
      {
        q: 'Can you review a proposal from another vendor?',
        a: 'Yes, and it is one of the highest-value things on this page. An independent read on an estimate you cannot evaluate internally costs a fraction of the project and occasionally saves the whole of it.',
      },
      {
        q: 'Do you stay involved after the architecture is agreed?',
        a: 'Where it is useful. An architecture nobody owns during the build tends to be followed for about six weeks. That can be a review cadence rather than a full engagement.',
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
        note: 'What the architecture has to survive, measured rather than estimated.',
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
        'Work that is mostly about language: writing and translating product content, answering customer questions from your own data, search that understands a description, and sorting or summarising text that moves between systems. A language model should not be used as a database, a pricing engine or the final decision-maker.',
    },
    overview: [
      'AI projects in commerce often go wrong when a language model is given the wrong job. It should not be guessing stock levels, working out prices or making decisions that someone has to audit later.',
      'It is very useful for reading, writing and finding information. I connect it to your catalogue and policies so the answers come from your data, and I add a review step wherever a mistake would reach a customer.',
    ],
    boundary: {
      body:
        'This is AI work on a platform you are keeping. My certification is from November 2026, and there is no published AI project with a measured outcome on this site yet. If the platform itself is being built or replaced, plan the AI work as part of that project.',
      link: {
        href: '/services/ai-ecommerce-development/',
        label: 'AI designed into a commerce build, rather than added to one',
      },
    },
    challenges: [
      {
        symptom: 'Forty thousand products with no usable descriptions.',
        impact: 'Search and category pages underperform, and writing them manually is a year of work nobody will fund.',
      },
      {
        symptom: 'Support answers the same twenty questions all day.',
        impact: 'A team is being paid to retrieve information that is already written down somewhere.',
      },
      {
        symptom: 'On-site search fails unless the customer uses your exact words.',
        impact: 'A shopper describing what they want gets nothing, and leaves for a search engine that understands them.',
      },
      {
        symptom: 'A chatbot was launched and had to be turned off.',
        impact: 'It was ungrounded, so it invented answers confidently, and now the organisation distrusts the whole category.',
      },
    ],
    solutions: [
      {
        name: 'Retrieval-augmented generation over your catalogue',
        body: 'The assistant searches your product data and answers from it, with a link to the source.',
      },
      {
        name: 'Catalogue content at scale',
        body: 'Descriptions, attributes and translations in your tone, waiting in a queue for someone to approve.',
      },
      {
        name: 'Semantic search and discovery',
        body: 'Shoppers can describe what they want. We measure it on the searches that return nothing today.',
      },
      {
        name: 'Workflow automation with n8n',
        body: 'Repetitive text work between systems, with a person checking anything that would be costly to get wrong.',
      },
      {
        name: 'Evaluation before rollout',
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
        a: 'At volume, with good attribute data and a defined tone, yes, with a review step. The quality ceiling is set by your attribute data far more than by the model: rich structured attributes produce good copy, and a product with three fields produces plausible filler.',
      },
      {
        q: 'How do you stop an assistant inventing answers?',
        a: 'Ground it in your data with retrieval and make it cite what it used, then evaluate against a held-out set before launch. A model with no retrieval layer answers from training, which is exactly the failure that gets chatbots switched off.',
      },
      {
        q: 'Is this proven work or is it new?',
        a: 'The certification is from November 2026 and this site publishes no AI engagement with a measured outcome, so it is stated as applied capability rather than as a decade of practice. The commerce platform experience underneath it is the part with nine years behind it.',
      },
      {
        q: 'What does an AI feature cost to run?',
        a: 'Per-token inference, embedding storage, and the engineering to keep the retrieval layer current as the catalogue changes. The third is the one left out of most estimates and it is usually the largest.',
      },
    ],
    related: [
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

    finalHeadline: ['An AI idea that needs', 'an honest second opinion?'],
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
        'This covers integration as its own engagement. Where the integration is one part of a larger platform build, it is usually better scoped inside that project.',
      link: {
        href: '/magento/integrations/',
        label: 'Magento ERP and systems integration, platform-specific',
      },
    },
    challenges: [
      {
        symptom: 'Stock in the store and stock in the ERP disagree.',
        impact: 'Oversells, cancellations, and a support team manually reconciling two systems daily.',
      },
      {
        symptom: 'An integration fails silently.',
        impact: 'Nobody finds out for days, the recovery is manual, and nobody can say how many records were affected.',
      },
      {
        symptom: 'Orders occasionally duplicate.',
        impact: 'A retry somewhere is not idempotent, and finance is reconciling by hand.',
      },
      {
        symptom: 'The integration was built by someone who has left.',
        impact: 'It is undocumented, nobody will change it, and it is in the path of every order.',
      },
    ],
    solutions: [
      {
        name: 'Ownership defined before anything is written',
        body: 'We agree which system is right for product, price, stock, customer and order data.',
      },
      {
        name: 'Idempotent, retryable message handling',
        body: 'Sending the same message twice does no harm, and every message can be traced.',
      },
      {
        name: 'Observable failure',
        body: 'You get an alert with enough detail to act on, and failed messages can be sent again without touching the database.',
      },
      {
        name: 'REST and GraphQL API design',
        body: 'Documented, secure APIs built for the systems that will use them.',
      },
      {
        name: 'ERP, CRM, payment and logistics connectors',
        body: 'The systems your store has to work with, including older ones with poor documentation.',
      },
      {
        name: 'Rescuing an integration nobody owns',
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
        a: 'Usually, and age is rarely the obstacle. What matters is whether it exposes anything at all: an API, a database view, a scheduled file drop. All three are workable and they have very different failure characteristics, which is the thing to establish first.',
      },
      {
        q: 'Our integration works. Why would we change it?',
        a: 'If it has retries, idempotency and alerting, you would not, and that is a real answer. If none of those is true it is working by luck, and the usual trigger for finding out is a volume increase or a dependency outage.',
      },
      {
        q: 'Should this be real-time or batched?',
        a: 'Per flow, against what the business tolerates. Stock usually wants to be near-real-time; a nightly product export is fine batched and considerably cheaper to run. Making everything real-time is a common and expensive default.',
      },
      {
        q: 'Can you document an integration we already have?',
        a: 'Yes, and for anything in the order path it is worth doing before it needs changing. The output is the map, the failure modes and the replay procedure.',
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
    h1: ['An online store built', 'for the business behind it,', { text: 'not the demo.', accent: true }],
    lede:
      'A complete store build, from choosing the platform to handing it over. This is for a business launching its first store or replacing one it has outgrown.',
    cta: 'Discuss your store',
    title: 'eCommerce Website Development | Yuvraj Raulji',
    description:
      'End-to-end eCommerce website development: platform selection, build, integration and launch on Magento, Shopify or a headless stack. Nine years, 50+ projects.',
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
        'This is a whole-store build with no AI in the brief, which is the right shape more often than the alternative. If you already know the platform and need specific work on it, the platform pages are more direct; if the brief does include AI, the catalogue and search decisions in this build change and they are better made with that known.',
      link: {
        href: '/services/ai-ecommerce-development/',
        label: 'The same build with AI designed into it',
      },
    },
    challenges: [
      {
        symptom: 'We are selling through social media and a spreadsheet.',
        impact: 'Every order is manual, nothing is reportable, and the business cannot grow past the person doing the typing.',
      },
      {
        symptom: 'Three vendors have quoted three platforms and three prices.',
        impact: 'Nobody internally can evaluate the technical claims, so the decision is drifting toward whoever presented best.',
      },
      {
        symptom: 'The current store cannot do what the business now needs.',
        impact: 'Workarounds have accumulated, and nobody is sure whether to extend it or replace it.',
      },
      {
        symptom: 'The store works but nothing behind it is connected.',
        impact: 'Stock, orders and invoices are reconciled by hand, which is a cost that grows with revenue.',
      },
    ],
    solutions: [
      {
        name: 'Platform selection, with the reasoning written down',
        body: 'What each option costs to build and run, and what each one is bad at, in a document you can keep.',
      },
      {
        name: 'Catalogue and data modelling',
        body: 'Attributes, variants, categories and pricing set up for the way you sell. This is the most expensive part to fix later.',
      },
      {
        name: 'Storefront and checkout build',
        body: 'Built to your design, works on every screen size, and tested for Core Web Vitals.',
      },
      {
        name: 'Systems integration',
        body: 'Payments, shipping, tax, accounting and ERP, with a plan for when one of them fails.',
      },
      {
        name: 'Migration of what exists',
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
        a: 'It depends on catalogue size, how custom the checkout needs to be, whether you sell B2B, and how much engineering you want to own. Shopify for speed to market and low operational burden; Magento when the catalogue or the B2B rules are genuinely complex; headless when the frontend has requirements the platform theme cannot meet. The assessment is a few days and it is the cheapest part of the project.',
      },
      {
        q: 'How long does a store build take?',
        a: 'A focused Shopify build is usually weeks. A multi-store Magento platform with ERP integration is months. The honest answer comes after the scope is written, which is why that is step one and why it is free.',
      },
      {
        q: 'Can you work with our existing designer?',
        a: 'Yes, and that is the usual arrangement. I build against a design rather than creating brand systems, so a designer you already trust is an asset to the project rather than a complication.',
      },
      {
        q: 'What about SEO when we move platforms?',
        a: 'URL mapping and redirects are part of the scope, not an afterthought. A replatform that drops its old URLs loses the ranking the business has already paid for, and recovering it costs more than mapping it would have.',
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
    h1: ['Someone who owns', 'the platform', { text: 'between projects.', accent: true }],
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
        'This is ongoing ownership, not a one-off fix. If something is broken right now and you need it diagnosed, that is better as an hourly engagement than a retainer.',
      link: {
        href: '/pricing/',
        label: 'Engagement models, including hourly for a one-off',
      },
    },
    challenges: [
      {
        symptom: 'The store has not been patched in a year.',
        impact: 'Known vulnerabilities in the platform and its extensions, and a card-skimming incident is the usual way a business finds out.',
      },
      {
        symptom: 'The developer who built it has gone.',
        impact: 'Nobody knows how it deploys, nothing is documented, and every change is a risk nobody wants to take.',
      },
      {
        symptom: 'When something breaks, nobody knows until a customer says so.',
        impact: 'No monitoring, so the time between a failure and finding out is however long it takes someone to complain.',
      },
      {
        symptom: 'Small changes wait weeks for a quote.',
        impact: 'A payment method or a shipping rule becomes a project, so the business stops asking and works around its own store.',
      },
    ],
    solutions: [
      {
        name: 'Security patching and upgrades',
        body: 'Patches are applied on a schedule and tested before they go live. You always know which version you are on.',
      },
      {
        name: 'Monitoring that reaches a person',
        body: 'Uptime, errors and checkout are watched, and a person gets the alert.',
      },
      {
        name: 'Backup verification',
        body: 'Backups are restored as a test, so you know they work before you need one.',
      },
      {
        name: 'Performance as the catalogue grows',
        body: 'Settings that suited 5,000 products may not suit 200,000, so cache and index health are reviewed as you grow.',
      },
      {
        name: 'The small changes',
        body: 'Payment methods, shipping rules and template fixes come out of your monthly hours, with no separate quote.',
      },
      {
        name: 'Incident response',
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
        a: 'An audit and then the urgent fixes. On a platform that has been unmaintained for a while the first month is almost entirely catching up, and the routine work starts once the backlog of security patches is clear.',
      },
      {
        q: 'Do unused hours roll over?',
        a: 'That is agreed per arrangement and I am flexible about it. What I will not do is treat a retainer as a budget to be consumed: the point is reserved capacity, and a month where little goes wrong is the arrangement working rather than value lost.',
      },
      {
        q: 'What if a large project comes up mid-retainer?',
        a: 'It gets scoped separately. A retainer consumed by one build is not a retainer, and pretending otherwise means the maintenance stops happening precisely when the platform is changing most.',
      },
      {
        q: 'Can you support a platform you did not build?',
        a: 'Yes, and that is most of this work. It starts with reading it, which is the audit in step one, because an undocumented platform in the order path is not something to start changing on day one.',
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
        label: 'Website management as a discipline rather than a retainer',
        note: 'The pillar above this page: owning the estate instead of patching it.',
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
    h1: ['Finding out where', { text: 'the time actually goes.', accent: true }],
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
    purpose: 'Own the performance query, and establish that diagnosis precedes optimisation.',
    entities: ['Core Web Vitals', 'Performance Optimization', 'Magento 2', 'Shopify', 'Varnish', 'Redis'],
    quickAnswer: {
      question: 'How do you make an eCommerce store faster?',
      answer:
        'By measuring first. The cause can be the server, the database, the cache, the search index, outside scripts or images, and in most stores one or two of these cause most of the delay. I find those, fix them and measure again. On one Magento platform, site speed improved by 60% through Varnish, Redis, full-page cache, a CDN and database tuning.',
    },
    overview: [
      'By the time I see a slow store, people have usually tried a few things already: compressed images, a CDN, a caching extension. The numbers hardly moved because the cause was somewhere else.',
      'If the database is struggling on category pages, better images will not help. If twelve outside scripts are blocking the page, a bigger server will not help either. An hour of proper measurement saves weeks of guessing.',
    ],
    boundary: {
      body:
        'This is diagnosis and fixing. If the storefront itself is what limits the speed, a separate frontend may be the better answer, and that is a bigger decision.',
      link: {
        href: '/services/headless-commerce/',
        label: 'Headless commerce, and when the theme layer is the actual limit',
      },
    },
    challenges: [
      {
        symptom: 'Core Web Vitals will not improve no matter what we try.',
        impact: 'Paid traffic is landing on a page that converts below what it should, and the spend is unchanged.',
      },
      {
        symptom: 'The site is fine until traffic arrives.',
        impact: 'It falls over on exactly the days that matter, and the response has been to over-provision and hope.',
      },
      {
        symptom: 'Category pages take seconds to load.',
        impact: 'Shoppers abandon before the products appear, and the catalogue the business has invested in is effectively hidden.',
      },
      {
        symptom: 'Someone added a caching extension and nothing changed.',
        impact: 'Money spent on a fix for a problem that was never diagnosed, and now less confidence that anything will work.',
      },
    ],
    solutions: [
      {
        name: 'Measurement before anything else',
        body: 'Server times, slow queries, cache use, index state and Core Web Vitals from real visitors.',
      },
      {
        name: 'Backend and database',
        body: 'Slow queries, missing indexes and requests that only become a problem with your amount of data.',
      },
      {
        name: 'Caching architecture',
        body: 'Full-page cache, Varnish and Redis, including the rules for when each is cleared.',
      },
      {
        name: 'Search and indexing',
        body: 'Elasticsearch settings and reindexing, a common cause of slow category pages on large stores.',
      },
      {
        name: 'Frontend delivery',
        body: 'Scripts, images, fonts and third-party tags that delay the page.',
      },
      {
        name: 'Measured again, and written down',
        body: 'The same test before and after, so you can see what changed.',
      },
    ],
    technologies: [
      { group: 'Caching', items: ['Varnish', 'Redis', 'Full-page cache', 'Cloudflare', 'CDN'] },
      { group: 'Data', items: ['MySQL profiling', 'Elasticsearch', 'Query optimisation', 'Indexing'] },
      { group: 'Frontend', items: ['Core Web Vitals', 'LCP', 'INP', 'CLS', 'Image optimisation'] },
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
        a: 'I will not quote a number before measuring, and anyone who does is guessing. What I can say is what the record shows: 60% improvement on a large multi-store Magento platform through caching, CDN and database work. Your store has its own bottleneck and its own ceiling.',
      },
      {
        q: 'Is a performance audit worth it on its own?',
        a: 'Often yes, and it is the cheapest way to find out whether the work is worth doing. The audit tells you what is wrong and roughly what fixing each thing costs, and you can then decide, including deciding not to.',
      },
      {
        q: 'Will this help SEO?',
        a: 'Core Web Vitals are a ranking factor, so improving them helps, and it is rarely the largest factor. The more reliable benefit is conversion: a faster checkout loses fewer people who had already decided to buy.',
      },
      {
        q: 'Do we need to replatform to be fast?',
        a: 'Usually not. Most slow stores are slow because of configuration, queries and third-party scripts rather than because the platform is incapable. Replatforming for speed alone is an expensive answer to a question that has not been diagnosed.',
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
        label: 'Shopify optimisation, platform-specific',
        note: 'Apps, theme weight and the funnel, in that order.',
      },
      {
        href: '/wordpress/optimization/',
        label: 'WordPress speed optimisation, platform-specific',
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
        'This page is about the licensed platform. If you are on Magento Open Source, most of the work is the same engineering without the B2B, staging and segment modules, and that has its own page.',
      link: {
        href: '/services/magento-development/',
        label: 'Magento 2 development, for Open Source builds',
      },
    },
    challenges: [
      {
        symptom: 'We pay for Adobe Commerce and use it like Open Source.',
        impact: 'A six-figure licence funding features that are switched off, while custom modules do the same work less reliably.',
      },
      {
        symptom: 'The B2B module almost fits, so someone built around it.',
        impact: 'Two approval systems in one codebase, and nobody is certain which one a given order went through.',
      },
      {
        symptom: 'Page Builder was disabled because the theme fought it.',
        impact: 'Every campaign page is a developer ticket, and the content team has stopped planning them.',
      },
      {
        symptom: 'Cloud deploys are slow and occasionally frightening.',
        impact: 'Releases get batched up, which makes each one larger and the next one more frightening still.',
      },
    ],
    solutions: [
      {
        name: 'B2B built on the native module',
        body: 'Company accounts, roles, shared catalogues, requisition lists and approval rules, using the built-in module. I have built five-level approval chains for orders, quotes and vendor management.',
      },
      {
        name: 'Customer segments and targeted rules',
        body: 'Groups based on real customer data and order history, linked to prices, content and related products, so your team can run offers without a developer.',
      },
      {
        name: 'Page Builder that the theme supports',
        body: 'Content blocks that work with your theme, so marketing can build a page without breaking the layout.',
      },
      {
        name: 'Staging, preview and scheduled updates',
        body: 'Prices, content and offers set up in advance and previewed, so nobody has to publish at midnight.',
      },
      {
        name: 'Commerce Cloud configuration',
        body: 'Fastly caching, separate environments, deployment and New Relic alerts, set up for your store.',
      },
      {
        name: 'Licence audit before any custom build',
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
        a: 'It is when you need the B2B module, customer segments, staging or the Cloud tooling, and it is not when you need none of them. That is a short assessment rather than a long one: list what you would otherwise build, price it honestly, and compare. Businesses that answer "we would build the approval workflow and the segment engine" nearly always come out ahead on the licence.',
      },
      {
        q: 'Can you work on an Adobe Commerce build somebody else delivered?',
        a: 'Yes, and that is most of this work. It begins by reading the code and the admin configuration together, because the usual finding is a custom module shadowing a native feature, and that is visible only when you look at both.',
      },
      {
        q: 'Do you work on Commerce Cloud or self-hosted Adobe Commerce?',
        a: 'Both. Cloud changes the deployment and caching work rather than the application work: Fastly instead of your own Varnish, the ECE pipeline instead of your own CI. The architecture, the B2B model and the catalogue work are identical.',
      },
      {
        q: 'We are on Magento Open Source and considering Adobe Commerce. Is that a migration?',
        a: 'It is an upgrade path rather than a replatform, and the data comes across. The real work is adopting the modules you are now paying for, which means retiring the custom code that was standing in for them. Budget for that rather than for the move.',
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
      'Checkout customisation, Shopify Functions, B2B, expansion stores and Markets, built the way Shopify supports so they keep working after updates.',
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
        'Mainly the checkout. On Plus you can add content and fields to the checkout, and use Shopify Functions for discount, delivery, payment and cart rules. Plus also includes B2B company accounts, up to nine expansion stores, Shopify Flow and higher API limits. Custom themes, private apps and most integrations work on standard Shopify, so you do not need to upgrade for those.',
    },
    overview: [
      'Before you upgrade, or if you are already paying for Plus, write down what your store cannot do today. Then we check which of those things Plus solves. Often the main one is the checkout.',
      'Shopify has replaced Scripts with Functions, and checkout changes now go through supported extensions. Older customisations have to be moved across, and that is a large part of the Plus work I am asked about.',
      'Plus also includes Flow for automating daily tasks, Markets for currency and duty in each region, and expansion stores for new countries. Many brands pay for these and have never set them up.',
    ],
    boundary: {
      body:
        'This page is for work that needs the tier. Custom themes, private apps and integrations do not, and if that is what you need you should not be upgrading for it.',
      link: {
        href: '/services/shopify-development/',
        label: 'Shopify development, for work that runs on any plan',
      },
    },
    challenges: [
      {
        symptom: 'Our checkout customisation was written in Scripts.',
        impact: 'Scripts are retired, the logic has to move to Functions, and nobody has documented what the Scripts actually do.',
      },
      {
        symptom: 'We upgraded to Plus and are not using anything new.',
        impact: 'A materially larger monthly bill funding a tier whose distinguishing features are switched off.',
      },
      {
        symptom: 'B2B customers are handled by a separate wholesale site.',
        impact: 'Two storefronts, two catalogues and two sets of inventory truth, reconciled by a person.',
      },
      {
        symptom: 'Every new market means another store nobody has time to run.',
        impact: 'Pricing, duty and translation drift between storefronts, and the brand looks different in each one.',
      },
    ],
    solutions: [
      {
        name: 'Checkout UI extensions',
        body: 'Extra content, fields and offers in the real checkout, using supported extensions that keep working after Shopify updates.',
      },
      {
        name: 'Shopify Functions',
        body: 'Discount, delivery, payment and cart rules, including moving your old Scripts across and documenting them.',
      },
      {
        name: 'B2B on Plus',
        body: 'Business customers get their own prices and payment terms in the same store as your retail customers.',
      },
      {
        name: 'Expansion stores and Markets',
        body: 'A storefront for each market, with currency and duty handled by Markets and shared operations behind them.',
      },
      {
        name: 'Flow and Launchpad automation',
        body: 'Order tagging, fraud checks, fulfilment rules and scheduled launches that your team can manage.',
      },
      {
        name: 'Headless over the Storefront API',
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
        body: 'Any existing Scripts and customisations are written down first, because often nobody remembers what they all do.',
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
        a: 'Write down what you cannot do today, then check that list against what the tier unlocks: checkout extensibility, Functions, B2B company accounts, expansion stores, Flow and higher API limits. If nothing on your list is on that list, the upgrade buys you support and a bill. If the checkout is on your list, it is the only route.',
      },
      {
        q: 'We still run Shopify Scripts. How bad is the migration?',
        a: 'It is a rewrite rather than a port, because Functions have a different execution model. The hard part is almost never the code: it is establishing what the Scripts currently do, since the edge cases were usually added over years by people who have left. That archaeology is the first phase and it is worth doing carefully.',
      },
      {
        q: 'Can Plus handle B2B and D2C on one store?',
        a: 'Yes, and that is the strongest argument for the tier for a brand running both. Company accounts, account-specific catalogues and payment terms sit alongside the consumer storefront, which removes the separate wholesale site and the inventory reconciliation it required.',
      },
      {
        q: 'Will checkout extensions survive Shopify updates?',
        a: 'That is precisely why they exist. Extensions and Functions are supported extension points that Shopify tests against; the previous generation of checkout customisation was script injection into a page Shopify kept changing, which is why it kept breaking.',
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
        'This page is about building the frontend. If what you need is advice on whether Next.js is the right choice at all, or how it fits a commerce stack you already have, that is a consulting conversation.',
      link: {
        href: '/nextjs/',
        label: 'Next.js, and the decisions it is actually good for',
      },
    },
    challenges: [
      {
        symptom: 'The app is fast in development and slow in production.',
        impact: 'Everything renders on the client, the bundle keeps growing, and the fix keeps being described as code splitting.',
      },
      {
        symptom: 'Nobody can explain why a given page renders the way it does.',
        impact: 'Rendering strategy was decided per pull request, so caching behaviour is now unpredictable and nobody wants to change it.',
      },
      {
        symptom: 'The API changed and the frontend found out in production.',
        impact: 'Types are hand-written and optimistic, so the contract exists in a document rather than in the compiler.',
      },
      {
        symptom: 'Core Web Vitals fail on exactly the pages that convert.',
        impact: 'Paid traffic lands on the slowest route on the site, and the team only sees it in a monthly report.',
      },
    ],
    solutions: [
      {
        name: 'Rendering strategy, per route, written down',
        body: 'A short document that says how each page is built and why, so the project stays consistent as it grows.',
      },
      {
        name: 'App Router architecture',
        body: 'Layouts, loading states and error pages, with as little code as possible sent to the browser.',
      },
      {
        name: 'Commerce storefronts over a headless backend',
        body: 'Next.js with the Shopify Storefront API, Magento GraphQL or your own API, including cart, catalogue and checkout.',
      },
      {
        name: 'TypeScript across the boundary',
        body: 'If the API changes, the build fails in development before your customers see a problem.',
      },
      {
        name: 'Performance as a budget',
        body: 'Core Web Vitals targets are agreed at the start and checked in every build.',
      },
      {
        name: 'Accessibility built in',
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
        a: 'Sometimes. It is the right answer when the storefront needs behaviour or performance the platform theme layer cannot give, and the wrong one when the theme would have done and you have just taken on a frontend codebase to maintain. The headless commerce page sets out that trade-off in full, including the cases where the honest recommendation is to stay on the theme.',
      },
      {
        q: 'Can you work on an existing React codebase?',
        a: 'Yes. It starts with reading it and writing down the rendering and data-fetching patterns already in use, because the expensive mistake on an inherited codebase is introducing a second pattern alongside the first.',
      },
      {
        q: 'Do you do the design as well?',
        a: 'I build from a design, and I will push back on parts of it that will cost performance or accessibility. Where there is no designer I can work from a structure and a component system rather than a blank page, which is honest about what that produces: something clean and conventional rather than something art directed.',
      },
      {
        q: 'App Router or Pages Router?',
        a: 'App Router for new work. For an existing Pages Router application the answer is usually not to migrate wholesale: they interoperate, so new routes can go in the App Router and the old ones can move when they are being touched anyway.',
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
        note: 'Failure behaviour defined rather than discovered.',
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
        symptom: 'Every Magento upgrade turns into a week of regression hunting.',
        impact: 'Custom code overrides core classes, so each release breaks something, and upgrades get deferred until security forces one.',
      },
      {
        symptom: 'We bought an extension and it does eighty percent of the job.',
        impact: 'The remaining twenty percent is being done by hand every day, and the extension cannot be modified safely.',
      },
      {
        symptom: 'Nobody knows what the custom module actually does.',
        impact: 'No tests, no documentation, and the person who wrote it has left. It is load-bearing and untouchable.',
      },
      {
        symptom: 'Two modules fight over the same behaviour.',
        impact: 'Behaviour depends on load order, which means it changes when something unrelated is installed.',
      },
    ],
    solutions: [
      {
        name: 'Magento 2 modules on the supported surface',
        body: 'Plugins, observers and dependency injection, with no changes to Magento’s core files.',
      },
      {
        name: 'Shopify private and custom apps',
        body: 'Apps deployed under your account, with verified webhooks and handling for Shopify’s rate limits.',
      },
      {
        name: 'WordPress and WooCommerce plugins',
        body: 'Hooks and filters, proper permission checks and safe handling of anything a user types in.',
      },
      {
        name: 'Rescuing an existing module',
        body: 'I read the module, write down what your business depends on, add tests, and then clean it up.',
      },
      {
        name: 'Admin interfaces your team can use',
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
        a: 'Ask what the platform already does, and ask it before scoping. A good share of requested modules duplicate a native feature nobody knew was there, and finding that out is a short piece of work rather than a project. Where the feature genuinely does not exist, the module is the answer and the scope is usually smaller than expected.',
      },
      {
        q: 'Will a custom module survive Magento upgrades?',
        a: 'If it is written against plugins, observers and declarative schema, yes, and that is the explicit design goal. The modules that do not survive are the ones that override core classes, and that choice is almost always made for speed in week one and paid for every release afterwards.',
      },
      {
        q: 'Can you fix a module somebody else wrote?',
        a: 'Yes, and the order matters: read it, document the behaviour the business depends on, put tests around that behaviour, then change it. Refactoring an undocumented module without that first step is how a quiet working feature disappears.',
      },
      {
        q: 'Do you hand over the source code?',
        a: 'Always, in your repository, with the documentation. There is no arrangement here where the code stays with me.',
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
    h1: ['Making the store', 'and the back office', { text: 'agree.', accent: true }],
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
      'I have done this on a Magento B2B platform where 90% of order and quote processing was automated, with the store connected to the systems behind it.',
    ],
    boundary: {
      body:
        'This page is about connecting business systems. If the work is building or exposing an API rather than integrating two systems that already have them, that is the API page.',
      link: {
        href: '/services/api-integration/',
        label: 'API development and integration, for building the interface itself',
      },
    },
    challenges: [
      {
        symptom: 'The store and the ERP disagree about stock.',
        impact: 'Oversells, cancellations and a support team doing data entry to keep two systems in step.',
      },
      {
        symptom: 'Sync is a nightly CSV export.',
        impact: 'Everything that happens between exports is invisible, and the gap is exactly where the expensive mistakes live.',
      },
      {
        symptom: 'When the ERP goes down, orders are lost.',
        impact: 'A back-office outage becomes a revenue outage, because the integration was built as a direct call.',
      },
      {
        symptom: 'Nobody can say which system is right.',
        impact: 'Reconciliation is a weekly meeting, and decisions get made on whichever report is open.',
      },
    ],
    solutions: [
      {
        name: 'A field ownership map, first',
        body: 'A written list of which system is right for stock, price, customers, orders and products, agreed before any code.',
      },
      {
        name: 'Queued, retried, observable sync',
        body: 'If one system is offline, updates wait and try again, and someone gets an alert.',
      },
      {
        name: 'Order and fulfilment flow',
        body: 'Orders go to the ERP or warehouse, and status and tracking come back. A repeated message cannot create a second order.',
      },
      {
        name: 'Customer and CRM sync',
        body: 'Accounts, segments and order history reach your CRM, with customer consent respected.',
      },
      {
        name: 'Product and pricing feeds',
        body: 'Products, customer prices and tax rules come from the ERP or PIM and are checked on the way in.',
      },
      {
        name: 'Reconciliation and alerting',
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
        a: 'The question that matters is what it exposes: a REST or SOAP API, a database, a file drop, or a middleware layer. Those four cover nearly every system, and the integration pattern is chosen from them rather than from the vendor name. Where the ERP is genuinely closed, the honest answer is a file-based integration with reconciliation, and I will say so rather than quote for an API that does not exist.',
      },
      {
        q: 'Real-time or scheduled sync?',
        a: 'Per field, not per integration. Stock usually needs to be near real time because the cost of being wrong is an oversell. Product descriptions can run nightly because nobody is harmed by a six-hour delay. Deciding this per field rather than globally is what keeps the load reasonable.',
      },
      {
        q: 'Should we use middleware or point to point?',
        a: 'Point to point is fine for two systems and becomes a liability at four, because each new system multiplies the connections. If a third and fourth system are already on the roadmap, a middleware layer pays for itself; if they are not, it is architecture bought ahead of need.',
      },
      {
        q: 'How long does an integration take?',
        a: 'The build is rarely the long part. Establishing what each system actually contains, and getting agreement on who owns which field, routinely takes longer than writing the connector, and skipping it is why integrations get rebuilt.',
      },
    ],
    related: [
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
    h1: ['Automating the work', 'that is eating', { text: 'your people.', accent: true }],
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
        'When the process is repeated often, can be written down, runs on reliable data, and you know what a mistake would cost. Anything that affects money, contracts or customers should keep a person checking it. On one Magento B2B platform, 90% of order and quote processing was automated this way.',
    },
    overview: [
      'Most growing businesses have work that exists only because two systems do not talk to each other. Someone copies orders into a spreadsheet, types in a supplier list, or builds the same report every Monday.',
      'Before automating it, I write the process down with the people who do it. Quite often each person does it slightly differently, and that has to be settled first or the automation will only repeat the confusion.',
      'AI can help with parts of this, such as sorting messages, drafting text or pulling details out of a document. For steps with clear rules, a normal workflow is cheaper and more predictable, so I use that.',
    ],
    boundary: {
      body:
        'This page is about operational processes. If the question is whether a model should be in the product itself, retrieval, agents and evaluation, that is the generative AI page.',
      link: {
        href: '/services/generative-ai/',
        label: 'Generative AI development, for models inside the product',
      },
    },
    challenges: [
      {
        symptom: 'Someone exports a spreadsheet every morning.',
        impact: 'A full-time person doing integration work by hand, and a daily window where the data is wrong.',
      },
      {
        symptom: 'Orders are re-keyed into a second system.',
        impact: 'Transcription errors reaching customers, and a process that cannot scale without another hire.',
      },
      {
        symptom: 'The same report is rebuilt every week.',
        impact: 'Hours spent on assembly rather than on the decision the report exists to support.',
      },
      {
        symptom: 'We automated something and now nobody trusts it.',
        impact: 'It was built without logging or a review step, so a single bad outcome removed confidence in all of it.',
      },
    ],
    solutions: [
      {
        name: 'Process mapping before tooling',
        body: 'We write down what happens now, including the exceptions. Often a few steps can go before anything is automated.',
      },
      {
        name: 'Order and fulfilment operations',
        body: 'Order routing, status updates, supplier messages and returns, so normal orders need no manual work.',
      },
      {
        name: 'Catalogue and content operations',
        body: 'Descriptions, attributes, categories and translations are drafted automatically and approved by a person.',
      },
      {
        name: 'Reporting and alerting',
        body: 'Reports arrive on schedule, and you get an alert when something needs a decision.',
      },
      {
        name: 'AI in the judgement-shaped steps',
        body: 'AI sorts, extracts and drafts where a fixed rule cannot. Everything else stays a normal workflow.',
      },
      {
        name: 'A review step where it is warranted',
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
        a: 'Usually not, and reaching for it first is the common mistake. Most operational waste is two systems that do not talk, and the fix is an integration with rules, which is cheaper, faster and entirely predictable. A model earns its place in the judgement-shaped step: classifying, extracting or drafting where a rule cannot express the task.',
      },
      {
        q: 'What should not be automated?',
        a: 'Anything undefined, anything running on unreliable data, and anything where a mistake is expensive and undetectable. The first two get worse when automated. The third can be automated up to the decision and then handed to a person, which is nearly always the right shape.',
      },
      {
        q: 'Why n8n rather than a bigger platform?',
        a: 'Because it self-hosts, the workflows are readable by the people who own the process, and there is no per-task pricing that punishes success. Where a business already runs something else, I will build in that instead rather than add a tool to the stack for its own sake.',
      },
      {
        q: 'Who maintains the automation afterwards?',
        a: 'Your team, by design. The workflows are built to be read and changed by the operations people who own the process, documented accordingly, and I am available on a retainer where that is wanted rather than assumed.',
      },
    ],
    related: [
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
    h1: ['A store built so', 'the AI parts can', { text: 'actually work.', accent: true }],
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
        'This is a commerce build with the AI work designed into it. If the platform is staying and you want the AI feature on its own against it, that is the generative AI page rather than this one. If you want a store built and AI is not in the brief, the eCommerce development page is the straight version of the same work, and it is the right page more often than this one is.',
      link: {
        href: '/services/generative-ai/',
        label: 'Generative AI against a platform you are keeping',
      },
    },
    challenges: [
      {
        symptom: 'AI was quoted against a catalogue with three usable attributes per product.',
        impact:
          'Generated copy has nothing to work from, so it produces confident filler, and the quality ceiling was set by the attribute data before any model was chosen.',
      },
      {
        symptom: 'The search is the platform default and cannot be replaced without rebuilding the category pages.',
        impact:
          'Semantic search becomes a replatform rather than a feature, which is how it ends up postponed indefinitely.',
      },
      {
        symptom: 'Nobody can say what customers searched for last month.',
        impact:
          'There is no held-out set to evaluate against and no baseline to improve on, so any AI feature is judged on impressions rather than on evidence.',
      },
      {
        symptom: 'An assistant answers from a product feed that is a day old.',
        impact:
          'It is confidently wrong about stock and price, which is the one failure customers remember and the reason the category gets distrusted internally.',
      },
    ],
    solutions: [
      {
        name: 'A catalogue data model worth generating from',
        body: 'Complete, consistent attributes, so generated descriptions have real facts to use.',
      },
      {
        name: 'A search layer you can swap',
        body: 'Search is kept separate from the storefront, so you can move to AI search later without rebuilding pages.',
      },
      {
        name: 'Event data recorded from launch',
        body: 'We record searches, views and searches with no results from day one, because that history cannot be created later.',
      },
      {
        name: 'Assistants grounded in live catalogue data',
        body: 'The assistant reads the same live products, prices and policies as your store.',
      },
      {
        name: 'Automation at the integration boundary',
        body: 'Routine text work between systems, with a person checking the steps where a mistake matters.',
      },
      {
        name: 'An evaluation set before the feature ships',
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
        a: 'Usually it can be added, and the readiness pass is what tells you which. The three things that force a larger piece of work are a search layer that cannot be replaced, an attribute set too thin to generate from, and no event data at all. None of those is a rebuild on its own; together on an ageing platform they often cost more to work around than to replatform, and that comparison is worth making explicitly rather than discovering halfway.',
      },
      {
        q: 'Will AI fix our catalogue data?',
        a: 'It can expand and translate what is there, and it cannot invent what was never recorded. A model can write a good description from a dozen structured attributes; from a product name and a weight it produces plausible text that says nothing, and at catalogue scale that is worse than empty fields because it reads as content. The attribute work comes first in the order for that reason.',
      },
      {
        q: 'Does this need a headless build?',
        a: 'No, and I would not recommend one for that reason alone. A semantic search layer, a grounded assistant and generated catalogue content all run against a conventional Magento or Shopify build. Headless earns its place when you need independent frontend releases or several experiences off one catalogue, which is a separate decision with its own operational cost.',
      },
      {
        q: 'What AI work have you actually shipped?',
        a: 'The generative AI certification with IBM and AcceleratorX is from November 2026, and this site publishes no AI engagement with a measured outcome, so I state this as applied capability rather than as a long track record. The nine years and the fifty-plus projects are in the commerce engineering underneath it, which is the half that decides whether the AI features can work at all.',
      },
      {
        q: 'What does an AI feature cost to keep running?',
        a: 'Per-token inference, embedding storage, and the engineering to keep retrieval current as the catalogue changes. The third is the one missing from most estimates and it is usually the largest, because a catalogue that moves daily is a retrieval layer that has to move with it.',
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
        note: 'Written out, with the honest list of the ones that do not.',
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
    slugs: ['nextjs-development', 'nodejs-development', 'full-stack-development', 'api-integration', 'erp-crm-integration'],
  },
  {
    name: 'Search, speed and conversion',
    slugs: [
      'technical-seo', 'ecommerce-seo', 'performance-optimization', 'conversion-rate-optimization',
      'analytics-tracking', 'search-experience-optimization', 'geo-aeo-optimization',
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
