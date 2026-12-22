import type { PlatformService } from '../platform-services';

/* ═══════════════════════════════════════════════════════════════
   SHOPIFY
   Hub: /shopify/, which owns the entity terms. These five own the
   service terms, one each.

   Every outcome on these five pages is descriptive, and none carries
   a percentage. That is deliberate and it matches what the hub above
   them already says in its own outcomesNote: the 60% page-load cut
   and the 90% order-processing automation came out of Magento work at
   B2B scale and belong to that platform. There is no Shopify
   engagement on the record with a published measurement, and moving a
   Magento number onto a Shopify page would cost more credibility than
   it bought.

   The two builds on the record are the plant store and the sports
   nutrition store, both D2C catalogues where the checkout and the
   product page carried the result.
   ═══════════════════════════════════════════════════════════════ */

export const SHOPIFY_SERVICES: readonly PlatformService[] = [
  /* ── 01 Consulting ──────────────────────────────────────────── */
  {
    platform: 'shopify',
    slug: 'consulting',
    label: 'Shopify consulting',
    eyebrow: 'Yuvraj Raulji | Shopify consulting',
    h1: ['Shopify advice from', 'outside the app store.'],
    lede:
      'Before you install another app or pay for Plus, it helps to know what Shopify already does for you. I look at your apps, theme and plans, and tell you what to keep, what to change and what not to build.',
    cta: 'Discuss a Shopify decision',
    title: 'Shopify Consulting Services | Yuvraj Raulji',
    description:
      'Shopify and Shopify Plus consulting: platform fit, theme architecture, app consolidation, Plus upgrade decisions and where the platform stops fitting.',

    primaryKeyword: 'shopify consulting services',
    secondaryKeywords: [
      'shopify plus consultant',
      'shopify app audit',
      'shopify architecture review',
    ],
    searchIntent: 'Commercial. A brand on Shopify facing a decision bigger than a task, or weighing Shopify against something else.',
    audience: 'Founders and eCommerce leads at the point where the next Shopify decision costs real money.',
    purpose: 'Own the Shopify advisory query, and keep it out of the delivery pages below it.',
    entities: ['Shopify', 'Shopify Plus', 'eCommerce Consultant', 'Yuvraj Raulji'],

    quickAnswer: {
      question: 'What does a Shopify consultant actually do?',
      answer:
        'Shopify consulting is independent advice on decisions that are expensive to reverse: whether to move to Shopify Plus, whether to extend or rebuild the theme, which apps are worth paying for, how to organise the catalogue, and whether Shopify is still the right platform for you.',
      bestFor: [
        'Deciding whether Shopify Plus is worth the step up',
        'An app bill that has outgrown the development budget',
        'A theme that has become unmaintainable',
        'Weighing Shopify against Magento or a headless build',
      ],
    },

    boundary: {
      body:
        'This page is about advice. If you already know you need a faster store or more sales, see the optimisation page.',
      href: '/shopify/optimization/',
      label: 'Shopify store optimisation, for speed and conversion work',
    },

    problems: [
      {
        symptom: 'You spend more on apps than on development',
        impact:
          'Several apps do the same job and some load scripts on every page, so you pay in speed as well as money.',
      },
      {
        symptom: 'Nobody can say whether Plus is worth it',
        impact:
          'People decide by revenue or after a sales call. If you do not use its features, Plus is an expensive upgrade.',
      },
      {
        symptom: 'Nobody wants to touch the theme',
        impact:
          'Several agencies have worked on it and sections are duplicated, so your team stops making changes.',
      },
      {
        symptom: 'Shopify gets the blame',
        impact:
          'Someone suggests changing platform when the real problem is product data, pricing or operations.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Understand the business first',
        body:
          'What you sell, to whom, at what margin, and what the store has to handle.',
      },
      {
        num: '02',
        title: 'Review the current setup',
        body:
          'Theme, sections, apps, scripts, integrations and checkout changes. The app list often explains most of the speed problems.',
      },
      {
        num: '03',
        title: 'Separate Shopify limits from theme problems',
        body:
          'Many things people call Shopify limits come from the theme or an app, and can be fixed without moving.',
      },
      {
        num: '04',
        title: 'Check Plus and headless',
        body:
          'I compare what each one adds with what you need. If you do not need it, I say so.',
      },
      {
        num: '05',
        title: 'Put the work in order',
        body:
          'What to do first, what can wait and what to remove, with the reasons.',
      },
    ],

    capabilities: [
      {
        group: 'Platform decisions',
        items: ['Shopify against Shopify Plus', 'Shopify against Magento', 'Theme rebuild against extension', 'Headless against Liquid'],
      },
      {
        group: 'Stack review',
        items: ['App audit and consolidation', 'Theme architecture review', 'Checkout customisation review', 'Script and pixel audit'],
      },
      {
        group: 'Commerce model',
        items: ['Catalogue and variant structure', 'Merchandising and collections', 'Markets and currency', 'Subscription and B2B fit'],
      },
      {
        group: 'Planning',
        items: ['Phasing and sequencing', 'Effort and risk shape', 'Second opinion on a proposal', 'Team and ownership model'],
      },
    ],

    outcomes: [
      {
        label: 'Fewer apps and a smaller bill',
        body:
          'Removing overlapping apps cuts a monthly cost and speeds up the store at the same time.',
      },
      {
        label: 'Staying where you are',
        body:
          'Sometimes the best advice is to keep your setup and fix something smaller. That costs much less than moving.',
      },
    ],
    outcomesNote:
      'There is no percentage on this page. The measured results on this site come from Magento projects, and I do not have a Shopify project with a published measurement.',

    faqs: [
      {
        q: 'Is Shopify Plus worth the upgrade?',
        a: 'It is, if you will use what it adds: checkout changes, Functions, Launchpad, higher API limits, extra stores and B2B. List what you cannot do today and count how many of those Plus solves.',
      },
      {
        q: 'How do I know if my Shopify theme should be rebuilt?',
        a: 'When your team avoids changing it because something might break. At that point, patching it for another year usually costs more than replacing it.',
      },
      {
        q: 'Should we go headless on Shopify?',
        a: 'Only if your storefront changes are held up by platform releases. Most stores that ask for headless want a faster theme, which costs much less.',
      },
      {
        q: 'Can you review a Shopify agency proposal?',
        a: 'Yes. I check whether it covers your app list, whether it separates Shopify limits from theme problems, and what it leaves out.',
      },
      {
        q: 'When is Shopify the wrong platform?',
        a: 'When your pricing, approvals or catalogue cannot work with a hosted checkout. That is less common than people think, so test it before you decide to move.',
      },
    ],

    cases: ['plant-store', 'sports-nutrition'],
    casesNote: 'Two D2C stores on Shopify where the product page and checkout mattered most.',
    posts: ['shopify-plus-vs-magento2-2026', 'cro-double-conversion'],

    related: [
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The parent page: what Shopify takes off your hands, and what it will not carry.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the platform is still an open question',
        note: 'Platform-neutral advice, for a decision that has not narrowed to Shopify yet.',
      },
      {
        href: '/shopify/migration/',
        label: 'Moving a store onto Shopify from another platform',
        note: 'Once the decision is made, this is the shape of the work.',
      },
      {
        href: '/magento/',
        label: 'Magento, for quotes, approvals and multi-store complexity',
        note: 'The comparison most of these conversations are decided against.',
      },
      {
        href: '/headless-commerce/consulting/',
        label: 'Testing whether headless would actually pay',
        note: 'The other proposal that arrives attached to a slow storefront.',
      },
      {
        href: '/insights/shopify-plus-vs-magento2-2026/',
        label: 'Shopify Plus against Magento 2, written out in full',
        note: 'TCO, customisation depth and B2B, compared rather than asserted.',
      },
      {
        href: '/services/shopify-development/',
        label: 'Shopify development, for the build rather than the opinion',
        note: 'Theme architecture, private apps and app consolidation, once the direction is agreed.',
      },
      {
        href: '/services/shopify-plus-development/',
        label: 'Shopify Plus, if the question is whether the tier is worth it',
        note: 'What Plus actually unlocks: checkout extensibility, Functions and B2B.',
      },
    ],
    finalHeadline: ['What is Shopify actually', 'costing you?'],
  },

  /* ── 02 Migration ───────────────────────────────────────────── */
  {
    platform: 'shopify',
    slug: 'migration',
    label: 'Shopify migration',
    eyebrow: 'Yuvraj Raulji | Shopify migration',
    h1: ['Move onto Shopify', 'and keep your rankings.'],
    lede:
      'Shopify is simpler than most platforms you might be leaving, so some things will not fit. Your catalogue has to match its variant model, your URLs will change, and some custom features may not be worth rebuilding. We decide that before anything moves.',
    cta: 'Discuss a Shopify migration',
    title: 'Shopify Migration Services | Yuvraj Raulji',
    description:
      'Migration to Shopify or Shopify Plus from Magento, WooCommerce or a legacy platform: catalogue mapping, redirect strategy, order history and cutover.',

    primaryKeyword: 'shopify migration services',
    secondaryKeywords: [
      'migrate to shopify plus',
      'magento to shopify migration',
      'woocommerce to shopify migration',
      'shopify replatforming',
    ],
    searchIntent: 'Commercial. A business that has decided to move onto Shopify and needs it done without losing traffic or history.',
    audience: 'eCommerce leads replatforming a trading store, usually off a self-hosted system they no longer want to operate.',
    purpose: 'Own the inbound-to-Shopify replatforming query.',
    entities: ['Shopify', 'Shopify Plus', 'Magento', 'WooCommerce', 'Technical SEO'],

    quickAnswer: {
      question: 'What is involved in migrating to Shopify?',
      answer:
        'A Shopify migration moves a live store from Magento, WooCommerce or an older platform to Shopify or Shopify Plus. Moving products, customers and orders is routine. The harder parts are fitting a detailed catalogue into variants and metafields, redirecting every old URL because Shopify uses its own structure, and choosing which custom features to leave behind.',
      bestFor: [
        'Leaving a self-hosted platform you no longer want to operate',
        'Consolidating several storefronts onto Shopify Markets',
        'Replacing a build nobody left documented',
        'Moving before a hosting or licence renewal',
      ],
    },

    boundary: {
      body:
        'This page is about moving to Shopify. If you are leaving Shopify because your pricing or approvals no longer fit, see the Magento migration page.',
      href: '/magento/migration/',
      label: 'Magento migration, for a move towards catalogue and workflow complexity',
    },

    problems: [
      {
        symptom: 'The catalogue does not fit the variant model',
        impact:
          'Shopify limits the options per product and uses variants and metafields. If this is not planned before the import, your team ends up with products they cannot manage.',
      },
      {
        symptom: 'Your URLs will change',
        impact:
          'Shopify sets its own paths for products and collections. Any page without a redirect loses its search traffic a few weeks later.',
      },
      {
        symptom: 'Custom features have no direct home',
        impact:
          'Each one becomes an app, a Function, or is dropped. Rebuilding everything can double the cost, and much of it is not missed.',
      },
      {
        symptom: 'Order history gets left out',
        impact:
          'Support cannot look up old orders and your customer reports start from zero. It is cheap to include now and expensive later.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Decide what stays behind',
        body:
          'We agree this list first, so you do not rebuild the old platform inside the new one.',
      },
      {
        num: '02',
        title: 'Remodel the catalogue',
        body:
          'Products, variants, options and metafields, organised for how you sell.',
      },
      {
        num: '03',
        title: 'Build the redirects',
        body:
          'Every URL with visits or links gets a new address, using your analytics and Search Console data. We check them before launch.',
      },
      {
        num: '04',
        title: 'Move customers and orders',
        body:
          'Accounts, addresses and orders, checked against the old system. Subscriptions and store credit get their own plan.',
      },
      {
        num: '05',
        title: 'Rehearse, then switch',
        body:
          'A full rehearsal with your real data, and written steps for going back.',
      },
    ],

    capabilities: [
      {
        group: 'Sources',
        items: ['Magento 2 and Adobe Commerce', 'WooCommerce', 'Legacy and custom platforms', 'Shopify to Shopify Plus'],
      },
      {
        group: 'Catalogue',
        items: ['Variant and option modelling', 'Metafield design', 'Collections and merchandising', 'Media and asset transfer'],
      },
      {
        group: 'Search preservation',
        items: ['Redirect map from search data', 'Canonical and pagination', 'Sitemap and indexation', 'Post-launch monitoring'],
      },
      {
        group: 'Cutover',
        items: ['Customer and order import', 'Payment and gateway switch', 'Rehearsal on full data', 'Rollback plan'],
      },
    ],

    outcomes: [
      {
        label: 'Search traffic kept through the move',
        body:
          'I look at search traffic in the eight weeks after launch. The store does not go live until the redirects are ready.',
      },
      {
        label: 'A simpler store than before',
        body:
          'People move to Shopify to have less to run. If every old feature comes back as an app, you lose that benefit.',
      },
    ],
    outcomesNote:
      'I do not publish traffic figures from migrations, because they belong to the businesses I did the work for.',

    faqs: [
      {
        q: 'Will migrating to Shopify hurt our SEO?',
        a: 'It can, because Shopify changes your product and category URLs. Rankings are protected by redirecting every page that has visits or links, straight to its new address, before launch.',
      },
      {
        q: 'How long does a Shopify migration take?',
        a: 'It depends on how different your product data is from Shopify’s model. Ten thousand simple products can be quicker than a thousand with many attributes.',
      },
      {
        q: 'Can we keep our custom checkout?',
        a: 'Not in its current form. Shopify runs the checkout, and changes are made with checkout extensions and Functions on Plus. Test your rules against that before you decide to move.',
      },
      {
        q: 'Does order history transfer?',
        a: 'Yes. Customers, addresses and past orders move across, and I check the values against the old system. Subscriptions and store credit usually depend on an app, so they need a separate plan.',
      },
      {
        q: 'Should we move to Shopify or stay where we are?',
        a: 'Stay if your pricing, approvals or catalogue will not work with a hosted checkout. Move if you are paying to run a flexible platform and not using the flexibility.',
      },
    ],

    cases: ['plant-store', 'sports-nutrition'],
    casesNote: 'Two D2C stores on Shopify, both with checkout changes made through apps.',
    posts: ['shopify-plus-vs-magento2-2026', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/magento-shopify-migration/',
        label: 'Magento and Shopify compared, before the direction is settled',
        note: 'The decision itself, in both directions, including when neither move is the answer.',
      },
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The parent page, including the constraints a migration has to fit.',
      },
      {
        href: '/shopify/consulting/',
        label: 'Testing whether Shopify is the right destination at all',
        note: 'Worth doing before committing to the move rather than after.',
      },
      {
        href: '/magento/migration/',
        label: 'Magento migration, for a move in the opposite direction',
        note: 'When the complexity turns out to be real rather than inherited.',
      },
      {
        href: '/woocommerce/migration/',
        label: 'WooCommerce migrations, the most common source platform',
        note: 'Where the store outgrew the plugin layer rather than the platform.',
      },
      {
        href: '/shopify/optimization/',
        label: 'Shopify store optimisation, once the migration has landed',
        note: 'A migrated store is a starting position, not a finished one.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'The technical SEO audit framework, applied to a replatform',
        note: 'Redirects, canonicals and crawl budget, which is the half that fails quietly.',
      },
      {
        href: '/services/shopify-development/',
        label: 'Shopify development, for what gets built after the move',
        note: 'The theme, the apps and the integrations the migrated store has to run on.',
      },
    ],
    finalHeadline: ['Planning a move', 'onto Shopify?'],
  },

  /* ── 03 Optimization ────────────────────────────────────────── */
  {
    platform: 'shopify',
    slug: 'optimization',
    label: 'Shopify optimisation',
    eyebrow: 'Yuvraj Raulji | Shopify optimisation',
    h1: ['Shopify is fast until', 'you make it slow.'],
    lede:
      'Shopify itself is fast. Stores slow down because of apps that load scripts on every page, old theme sections and oversized images. All three can be fixed without leaving the platform.',
    cta: 'Discuss Shopify optimisation',
    title: 'Shopify Store Optimization | Yuvraj Raulji',
    description:
      'Shopify speed and conversion work: app and script consolidation, theme and Liquid performance, Core Web Vitals, product page and checkout conversion.',

    primaryKeyword: 'shopify store optimization',
    secondaryKeywords: [
      'shopify speed optimization',
      'shopify conversion rate optimization',
      'shopify core web vitals',
      'shopify theme performance',
    ],
    searchIntent: 'Commercial. A store already on Shopify losing conversion or rankings to speed and experience.',
    audience: 'eCommerce managers accountable for conversion rate and for what paid traffic does when it lands.',
    purpose: 'Own the Shopify speed and conversion query without touching the Magento performance keyword.',
    entities: ['Shopify', 'Shopify Plus', 'Core Web Vitals', 'CRO', 'Technical SEO'],

    quickAnswer: {
      question: 'How do you make a Shopify store faster?',
      answer:
        'You cannot tune Shopify’s servers, so speed work is about what your store adds. I remove or combine apps that load scripts everywhere, cut unused theme code, serve images at the right size, delay tags that can wait, and fix content that jumps while loading. Once the pages are quick, we work on the product page, cart and checkout.',
      bestFor: [
        'Core Web Vitals failing in field data',
        'A store that got slower with every app added',
        'Paid traffic converting below its landing page benchmark',
        'Product and collection pages that feel heavy on mobile',
      ],
    },

    boundary: {
      body:
        'This page is about improving a store that stays on Shopify. If you are wondering about a new theme, Shopify Plus or another platform, start with consulting.',
      href: '/shopify/consulting/',
      label: 'Shopify consulting, for the decision behind the work',
    },

    problems: [
      {
        symptom: 'Every app adds a little weight',
        impact:
          'Scripts run on pages that do not need them and several apps do the same job. Your paid visitors land on the slow result.',
      },
      {
        symptom: 'Tests pass but real visitors get a slow page',
        impact:
          'The team works on a test score while customers on ordinary phones are still waiting.',
      },
      {
        symptom: 'The page jumps while loading',
        impact:
          'Banners and app widgets push things around, so people tap the wrong button.',
      },
      {
        symptom: 'You get traffic but few orders',
        impact:
          'Speed may be part of it, but rarely all of it. The product page and cart need their own look.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Measure real visitors',
        body:
          'Data by device and page type, because product, collection and cart pages have different problems.',
      },
      {
        num: '02',
        title: 'Check apps and scripts first',
        body:
          'What each app loads, on which pages, and whether you still need it. This is often where most of the time goes.',
      },
      {
        num: '03',
        title: 'Trim the theme',
        body:
          'Unused sections, duplicate files and slow Liquid code.',
      },
      {
        num: '04',
        title: 'Improve what people see',
        body:
          'Image sizes, loading order and a layout that does not jump.',
      },
      {
        num: '05',
        title: 'Then work on sales',
        body:
          'Product page, cart and the start of checkout, with changes tested.',
      },
    ],

    capabilities: [
      {
        group: 'Speed',
        items: ['App and script audit', 'Theme and Liquid performance', 'Image pipeline', 'Third-party tag deferral', 'Core Web Vitals'],
      },
      {
        group: 'Experience',
        items: ['Layout stability', 'Mobile product page', 'Collection and filtering', 'On-site search behaviour'],
      },
      {
        group: 'Conversion',
        items: ['Product page structure', 'Cart and checkout entry', 'Trust and payment signals', 'A/B test design'],
      },
      {
        group: 'Measurement',
        items: ['Field data by template', 'GA4 event model', 'Funnel instrumentation', 'Post-change monitoring'],
      },
    ],

    outcomes: [
      {
        label: 'The store stays fast',
        body:
          'Someone looks after the app list, the theme stays small, and monitoring shows if a release slows things down.',
      },
      {
        label: 'You can see where people leave',
        body:
          'Tracking on the product page, cart and checkout shows which step to fix.',
      },
    ],
    outcomesNote:
      'There is no percentage here. The speed figure on this site comes from Magento work, and what a Shopify store can gain depends on how many apps and scripts it carries today.',

    faqs: [
      {
        q: 'Why is my Shopify store slow?',
        a: 'Usually apps, a heavy theme and large images, in that order. Shopify looks after the servers, so the delay normally comes from what has been added to the store.',
      },
      {
        q: 'Do Shopify apps really slow the store down?',
        a: 'Many do, and it adds up. An app that loads a script on every page slows all of them, including pages where it does nothing. The first question is whether you still need each app.',
      },
      {
        q: 'How much of Core Web Vitals can I control on Shopify?',
        a: 'Quite a lot. Shopify controls the server, but you control the main image, the layout and most third-party scripts, and those cause many of the failures.',
      },
      {
        q: 'Is speed or conversion work the better investment?',
        a: 'Fix speed first, then work on conversion. Testing changes on a slow store makes the results harder to read.',
      },
      {
        q: 'Will this survive our next theme update?',
        a: 'Yes, if the work goes into the theme and app list properly. I prefer removing things to adding patches, and I leave monitoring in place.',
      },
    ],

    cases: ['plant-store', 'sports-nutrition'],
    casesNote: 'Two D2C stores where the product page and checkout mattered more than the homepage.',
    posts: ['cro-double-conversion', 'shopify-headless-nextjs-guide'],

    related: [
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The parent page, including what Shopify handles so you do not have to.',
      },
      {
        href: '/shopify/consulting/',
        label: 'Shopify consulting, for the decision behind the work',
        note: 'When the real question is the theme, Plus, or the platform itself.',
      },
      {
        href: '/shopify/maintenance/',
        label: 'Shopify maintenance, which is what holds a speed gain',
        note: 'Optimisation without monitoring erodes across the next few releases.',
      },
      {
        href: '/ai-search/',
        label: 'AI and semantic on-site search, when search is the leak',
        note: 'On a D2C catalogue, search sessions convert hardest and fail quietest.',
      },
      {
        href: '/insights/cro-double-conversion/',
        label: 'The CRO frameworks behind a better converting store',
        note: 'A/B methodology, heatmaps and checkout work, written out.',
      },
      {
        href: '/headless-commerce/optimization/',
        label: 'Storefront performance once the front end is decoupled',
        note: 'The same problem with different levers, and different costs.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Performance optimisation as its own engagement',
        note: 'Measurement first, then whichever layer turns out to dominate.',
      },
    ],
    finalHeadline: ['Where is your store', 'spending its speed?'],
  },

  /* ── 04 Integrations ────────────────────────────────────────── */
  {
    platform: 'shopify',
    slug: 'integrations',
    label: 'Shopify integrations',
    eyebrow: 'Yuvraj Raulji | Shopify integrations',
    h1: ['Connect Shopify without', 'buying four more apps.'],
    lede:
      'Many Shopify stores have a separate sync app for each system, and the apps do not agree with each other. I replace that with one connection, after we decide which system is right for each piece of data.',
    cta: 'Discuss a Shopify integration',
    title: 'Shopify Integration Services | Yuvraj Raulji',
    description:
      'Shopify integration with ERP, CRM, 3PL and marketing systems: a source of truth per field, the Admin API, webhooks, reconciliation and failure handling.',

    primaryKeyword: 'shopify integration services',
    secondaryKeywords: [
      'shopify erp integration',
      'shopify api integration',
      'shopify 3pl integration',
      'shopify crm integration',
    ],
    searchIntent: 'Commercial. A Shopify business whose store has to agree with the systems behind it.',
    audience: 'Operations and technology leads where stock, orders or customer data crosses a system boundary.',
    purpose: 'Own the Shopify integration query, with the contract-first argument.',
    entities: ['Shopify', 'Shopify Plus', 'AI Automation', 'Digital Transformation'],

    quickAnswer: {
      question: 'How does Shopify integrate with an ERP or a 3PL?',
      answer:
        'Shopify connects to other systems through its Admin API, Storefront API and webhooks, usually with a queue in between. The connection is the simple part. You also need to agree which system owns each field, how often it syncs, what happens after a failure, and how differences are found. Stores with several sync apps often still correct data by hand because nobody made those decisions.',
      bestFor: [
        'ERP or accounting as the system of record',
        '3PL and fulfilment across multiple locations',
        'Marketing and engagement platforms needing clean customer data',
        'Replacing several overlapping sync apps with one boundary',
      ],
    },

    problems: [
      {
        symptom: 'Several apps sync the same data and disagree',
        impact:
          'Staff learn which app to trust for which number, and nobody writes it down.',
      },
      {
        symptom: 'Stock is wrong often enough that people check manually',
        impact:
          'You get oversells and cancellations, and someone checks stock by hand every day.',
      },
      {
        symptom: 'Nobody knows a sync failed until a customer says so',
        impact:
          'A stuck sync looks the same as a quiet afternoon. By the time you find out, there is a customer to apologise to.',
      },
      {
        symptom: 'The sync falls behind on busy days',
        impact:
          'It was built for normal traffic, so it hits Shopify’s limits during your sale.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Decide who owns each field',
        body:
          'Stock may belong to the warehouse, price to Shopify and customer records to the CRM. We write it down.',
      },
      {
        num: '02',
        title: 'Agree the rules',
        body:
          'Which fields move, which way, how often, and what happens after a failure.',
      },
      {
        num: '03',
        title: 'Build one connection',
        body:
          'Webhooks and the Admin API through a single service, with retries. It can replace several paid apps.',
      },
      {
        num: '04',
        title: 'Plan for your busiest day',
        body:
          'Bulk updates and queues keep the sync within Shopify’s limits during a sale.',
      },
      {
        num: '05',
        title: 'Compare both sides',
        body:
          'A regular check reports differences for a person to review. It does not correct them by itself.',
      },
    ],

    capabilities: [
      {
        group: 'Systems',
        items: ['ERP and accounting', '3PL and fulfilment', 'CRM', 'PIM', 'Marketing and engagement platforms'],
      },
      {
        group: 'Interfaces',
        items: ['Admin API', 'Storefront API', 'Webhooks', 'Bulk operations', 'Shopify Flow'],
      },
      {
        group: 'Reliability',
        items: ['Per-field contract', 'Retry and dead letter', 'Rate limit handling', 'Idempotent writes'],
      },
      {
        group: 'Assurance',
        items: ['Reconciliation jobs', 'Drift alerting', 'Failure visibility', 'App consolidation'],
      },
    ],

    outcomes: [
      {
        label: 'One connection to look after',
        body:
          'You drop several monthly fees and the conflicts between the apps.',
      },
      {
        label: 'You hear about failures quickly',
        body:
          'Every sync fails sometimes. With alerts you know within minutes, before a customer tells you.',
      },
    ],
    outcomesNote:
      'The automation figures on this site, 90% of B2B order and quote processing and 40% off approval time, come from a Magento B2B platform. I do not have a Shopify integration with a published measurement.',

    faqs: [
      {
        q: 'Should we use an app or build a custom Shopify integration?',
        a: 'Use an app if your process matches how it works. Build one if your rules are specific, if several apps already overlap, or if you need to see and fix failures yourself.',
      },
      {
        q: 'How do you decide which system owns a field?',
        a: 'I ask where the information is created and who is responsible for it. Stock usually comes from the warehouse. If two systems disagree, whose number would you act on?',
      },
      {
        q: 'What happens when the ERP is unavailable?',
        a: 'With a queue, your store keeps selling and the orders are sent when the ERP is back. Without one, ERP maintenance can affect your store.',
      },
      {
        q: 'Do Shopify API rate limits cause real problems?',
        a: 'They can, if the sync was built for average traffic. Bulk operations, queues and sensible retry times keep it working on busy days.',
      },
      {
        q: 'Can Shopify Flow replace a custom integration?',
        a: 'For simple internal steps, often yes, so try it first. It is not suited to a two-way sync with an ERP, which needs retries and regular checks.',
      },
    ],

    cases: ['plant-store', 'b2b-procurement'],
    casesNote: 'A Shopify store with third-party checkout and login, and a custom B2B platform built around its integrations.',
    posts: ['ai-ecommerce-revenue-2026', 'shopify-headless-nextjs-guide'],

    related: [
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The parent page, including the app layer this work usually reduces.',
      },
      {
        href: '/magento/integrations/',
        label: 'The same contract-first argument on Magento',
        note: 'Where the workflow layer is richer and the boundary is bigger.',
      },
      {
        href: '/ai-automation/',
        label: 'AI automation for reconciliation and operations',
        note: 'Where drift detection stops being a report and starts being a process.',
      },
      {
        href: '/shopify/maintenance/',
        label: 'Shopify maintenance, and monitoring the boundary',
        note: 'An integration nobody watches fails quietly by design.',
      },
      {
        href: '/digital-transformation/',
        label: 'Modernising legacy stacks into API-first systems',
        note: 'The same argument, applied across the business rather than one store.',
      },
      {
        href: '/headless-commerce/',
        label: 'Headless commerce on the Storefront API',
        note: 'The same APIs, pointed at the storefront instead of the back office.',
      },
      {
        href: '/services/api-integration/',
        label: 'API development and integration, as its own engagement',
        note: 'The failure behaviour defined rather than discovered: retries, duplicates and null fields.',
      },
    ],
    finalHeadline: ['Which system is right', 'when they disagree?'],
  },

  /* ── 05 Maintenance ─────────────────────────────────────────── */
  {
    platform: 'shopify',
    slug: 'maintenance',
    label: 'Shopify maintenance',
    eyebrow: 'Yuvraj Raulji | Shopify maintenance',
    h1: ['Shopify runs itself.', 'Your store does not.'],
    lede:
      'Shopify looks after hosting, payments security and platform updates. Your theme, apps, integrations and product data are still yours to look after, and that is where things usually break. I take care of that part.',
    cta: 'Discuss ongoing Shopify support',
    title: 'Shopify Store Maintenance | Yuvraj Raulji',
    description:
      'Ongoing Shopify support: theme and app ownership, integration monitoring, release discipline, performance watch and the data hygiene a store quietly loses.',

    primaryKeyword: 'shopify store maintenance',
    secondaryKeywords: [
      'shopify support services',
      'shopify retainer',
      'shopify ongoing support',
      'shopify theme maintenance',
    ],
    searchIntent: 'Commercial. A Shopify business without reliable ownership of the layer above the platform.',
    audience: 'Operators whose store is business critical and whose theme changes currently depend on whoever is available.',
    purpose: 'Own the ongoing-support query for Shopify, distinct from one-off optimisation.',
    entities: ['Shopify', 'Shopify Plus', 'Technology Consultant'],

    quickAnswer: {
      question: 'What does Shopify maintenance actually cover?',
      answer:
        'Shopify maintains the platform, and store maintenance covers everything on top of it: keeping the theme safe to change, reviewing apps so they do not pile up, watching integrations and webhooks that can fail without warning, checking speed after each release, and keeping product and customer data clean.',
      bestFor: [
        'A store where theme changes wait on whoever is free',
        'App lists nobody has reviewed in a year',
        'Integrations that fail without telling anyone',
        'Teams who want changes made without a project each time',
      ],
    },

    boundary: {
      body:
        'This page is about regular care. If you want the store to be faster or sell more, that is a separate project and usually a good place to start.',
      href: '/shopify/optimization/',
      label: 'Shopify store optimisation, as a piece of work with an end',
    },

    problems: [
      {
        symptom: 'Theme changes wait for a free developer',
        impact:
          'Each change is made by whoever is available, and nobody looks after the theme as a whole.',
      },
      {
        symptom: 'The app list only ever grows',
        impact:
          'Apps are added for a campaign and never removed. They leave scripts and permissions behind.',
      },
      {
        symptom: 'Integrations fail silently',
        impact:
          'A webhook stops and nobody is told, so orders and stock slowly stop matching.',
      },
      {
        symptom: 'Speed slips after each release',
        impact:
          'The store was tuned once and is not being watched, so it slowly gets slower again.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Check what you have',
        body:
          'Theme, apps, integrations, and who knows how they work.',
      },
      {
        num: '02',
        title: 'Make theme changes routine',
        body:
          'A working copy, a review step and a way to publish that does not depend on one person.',
      },
      {
        num: '03',
        title: 'Review the apps',
        body:
          'On a schedule. Unused apps go, and duplicates get a decision.',
      },
      {
        num: '04',
        title: 'Watch the parts that fail',
        body:
          'Webhooks, sync differences, checkout errors and Core Web Vitals.',
      },
      {
        num: '05',
        title: 'Leave your team in control',
        body:
          'Documentation and training, so your team can take over if you want to.',
      },
    ],

    capabilities: [
      {
        group: 'Theme',
        items: ['Release process', 'Section and template changes', 'Theme update handling', 'Working copy discipline'],
      },
      {
        group: 'Apps',
        items: ['Scheduled app review', 'Removal and consolidation', 'Script and pixel hygiene', 'Permission review'],
      },
      {
        group: 'Monitoring',
        items: ['Webhook delivery', 'Integration drift', 'Checkout errors', 'Core Web Vitals in the field'],
      },
      {
        group: 'Data',
        items: ['Product and metafield hygiene', 'Customer data quality', 'GA4 and event integrity', 'Collection and tag structure'],
      },
    ],

    outcomes: [
      {
        label: 'Changes take less planning',
        body:
          'There is a clear way to publish and more than one person can do it.',
      },
      {
        label: 'The store stays tidy',
        body:
          'Regular reviews stop apps, scripts and unused sections from piling up.',
      },
    ],
    outcomesNote:
      'I do not publish an uptime or response-time promise here. Uptime is Shopify’s responsibility, and response times are agreed in the contract.',

    faqs: [
      {
        q: 'Does a Shopify store need maintenance at all?',
        a: 'Shopify looks after its platform. Your theme, apps, integrations and data still need care, and those are the parts that break.',
      },
      {
        q: 'What is the difference between maintenance and a retainer for changes?',
        a: 'Maintenance is reviewing, monitoring and careful releases, so fewer things go wrong. A change retainer is time for new work. Many stores need some of each.',
      },
      {
        q: 'How often should the app list be reviewed?',
        a: 'On a regular schedule. Apps are added in a hurry and nobody goes back to remove them, so a review date helps.',
      },
      {
        q: 'Do theme updates break customisation?',
        a: 'They can. That is why custom work should sit in sections and settings, and why updates are tried on a copy first.',
      },
      {
        q: 'Can you work alongside our existing agency?',
        a: 'Yes. It works well when the agency handles design and campaigns and I look after the technical side. We agree who owns the app list and releases.',
      },
    ],

    cases: ['plant-store', 'sports-nutrition'],
    casesNote: 'Two live D2C stores where a checkout or login problem means lost orders.',
    posts: ['cro-double-conversion', 'shopify-plus-vs-magento2-2026'],

    related: [
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, and where the platform stops',
        note: 'The parent page, and the line between what Shopify owns and what you do.',
      },
      {
        href: '/shopify/optimization/',
        label: 'Shopify store optimisation, as a project with an end',
        note: 'The gain that erodes without something watching it.',
      },
      {
        href: '/shopify/integrations/',
        label: 'Shopify integrations, and the boundary that fails quietly',
        note: 'The part of the stack most worth monitoring.',
      },
      {
        href: '/magento/maintenance/',
        label: 'The same discipline on a self-hosted platform',
        note: 'Where patching and hosting join the list, and the stakes rise.',
      },
      {
        href: '/wordpress/maintenance/',
        label: 'WordPress maintenance, for the content side of the stack',
        note: 'Often the other half of the same business.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the recurring problem is structural',
        note: 'Some maintenance load is a symptom rather than a workload.',
      },
      {
        href: '/services/ecommerce-maintenance/',
        label: 'Maintenance and support across platforms',
        note: 'The same ownership written platform-neutral, including what sits outside the retainer.',
      },
    ],
    finalHeadline: ['Who owns the layer', 'Shopify left to you?'],
  },
];
