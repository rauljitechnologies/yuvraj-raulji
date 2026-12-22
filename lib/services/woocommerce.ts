import type { PlatformService } from '../platform-services';

/* ═══════════════════════════════════════════════════════════════
   WOOCOMMERCE
   Hub: /woocommerce/. Five services, and every one of them carries a
   boundary pointing at its WordPress sibling.

   ── The cannibalisation problem this file exists to solve ──────

   WooCommerce runs on WordPress, so /woocommerce/{service}/ and
   /wordpress/{service}/ are five pairs of pages about one stack.
   Left to drift they would be the worst duplicate-intent problem on
   the site, and the weaker of each pair would simply disappear.

   The line is drawn once and held on all ten pages:

     WooCommerce pages are about **the store**: catalogue, variations,
     cart and checkout, orders, payments, tax and the commerce plugin
     layer. The reader sells things.

     WordPress pages are about **the site**: content model, editorial
     workflow, templates, hosting and the non-commerce stack. The
     reader publishes things.

   Where a subject genuinely belongs to both, it is written once on
   the side that owns it and linked from the other. Server tuning is
   WordPress. Cart fragments and checkout are WooCommerce. Neither
   page repeats the other's argument.

   No percentage appears anywhere in this file. The hub says why in
   its own outcomesNote: none of the six builds on the work record is
   a WooCommerce build. The WooCommerce experience is real and sits in
   the service record, and attaching a Magento performance figure to a
   WooCommerce page would be exactly the invention CONTENT-PRINCIPLES
   §1 forbids.
   ═══════════════════════════════════════════════════════════════ */

export const WOOCOMMERCE_SERVICES: readonly PlatformService[] = [
  /* ── 01 Consulting ──────────────────────────────────────────── */
  {
    platform: 'woocommerce',
    slug: 'consulting',
    label: 'WooCommerce consulting',
    eyebrow: 'Yuvraj Raulji | WooCommerce consulting',
    h1: ['Is WooCommerce still', 'the right host for this store?'],
    lede:
      'WooCommerce is a good fit while your business sells through content and search. It gets harder as the catalogue and ordering rules grow. I help you work out where you are, and what to fix, remove or replace.',
    cta: 'Discuss a WooCommerce decision',
    title: 'WooCommerce Consulting Services | Yuvraj Raulji',
    description:
      'WooCommerce consulting: platform fit, plugin stack review, catalogue and checkout architecture, and an honest read on when to leave Woo.',

    primaryKeyword: 'woocommerce consulting services',
    secondaryKeywords: [
      'woocommerce consultant',
      'woocommerce audit',
      'woocommerce plugin stack review',
      'when to leave woocommerce',
    ],
    searchIntent: 'Commercial. A store on WooCommerce deciding whether to invest in it or leave it.',
    audience: 'Owners and marketing leads of content-led stores where the site was built to publish and now has to sell.',
    purpose: 'Own the WooCommerce advisory query, and keep it separate from WordPress consulting.',
    entities: ['WooCommerce', 'WordPress', 'eCommerce Consultant', 'Yuvraj Raulji'],

    quickAnswer: {
      question: 'What does a WooCommerce consultant do?',
      answer:
        'WooCommerce consulting is independent advice on your store: whether the plugins are helping or slowing you down, how products and variations should be set up, whether to change the checkout, and whether you have outgrown WooCommerce. The most useful result is often a list of things to remove.',
      bestFor: [
        'A plugin stack nobody has reviewed in years',
        'Growth that has started to strain the commerce layer',
        'Weighing WooCommerce against Shopify or Magento',
        'An inherited store with no documentation',
      ],
    },

    boundary: {
      body:
        'This page is about your store: products, checkout, orders and plugins. For the website around it, such as content, editing and hosting, see WordPress consulting.',
      href: '/wordpress/consulting/',
      label: 'WordPress consulting, for the site rather than the store',
    },

    problems: [
      {
        symptom: 'Nobody planned the plugins together',
        impact:
          'Each solved one problem. Now two do the same job, one has been abandoned, and together they decide how your store behaves.',
      },
      {
        symptom: 'Every plugin update feels risky',
        impact:
          'So updates are put off, which leaves security holes open and makes the next update bigger.',
      },
      {
        symptom: 'The catalogue has outgrown the setup',
        impact:
          'Products have dozens of variations and admin pages time out.',
      },
      {
        symptom: 'Nobody can say whether to stay or leave',
        impact:
          'The decision depends on who is most frustrated that week. Leaving too early and staying too long both cost money.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Understand what you sell',
        body:
          'Products, pricing, order volume, delivery, and how much business comes from content and search.',
      },
      {
        num: '02',
        title: 'Review the plugins',
        body:
          'What is installed, what is still supported, what overlaps and what nobody uses.',
      },
      {
        num: '03',
        title: 'Find the real problem',
        body:
          'I test admin, checkout, orders and queries with your data. Often the cause is one plugin or one slow query.',
      },
      {
        num: '04',
        title: 'Answer whether to stay or leave',
        body:
          'Sometimes WooCommerce is fine and something smaller needs fixing. Moving is the most expensive option, so it needs good reasons.',
      },
      {
        num: '05',
        title: 'Put the work in order',
        body:
          'What to remove, what to fix and what to leave alone. Removing things usually comes first.',
      },
    ],

    capabilities: [
      {
        group: 'The decision',
        items: ['Stay against replatform', 'WooCommerce against Shopify', 'WooCommerce against Magento', 'Custom build against plugin'],
      },
      {
        group: 'Stack review',
        items: ['Plugin audit', 'Abandoned plugin identification', 'Overlap and removal', 'Theme and commerce coupling'],
      },
      {
        group: 'Commerce model',
        items: ['Product and variation structure', 'Attribute and taxonomy design', 'Checkout and payment flow', 'Tax and shipping rules'],
      },
      {
        group: 'Planning',
        items: ['Phasing and sequencing', 'Risk shape', 'Second opinion on a proposal', 'Ownership model'],
      },
    ],

    outcomes: [
      {
        label: 'A plugin list you chose',
        body:
          'Removing what you do not need can help speed, security and updates together.',
      },
      {
        label: 'A clear answer on staying or leaving',
        body:
          'With the reasons written down, so you can explain the decision to others.',
      },
    ],
    outcomesNote:
      'There is no figure on this page because none of the six case studies on this site is a WooCommerce store. My WooCommerce experience includes custom builds, themes, plugins, and checkout and catalogue changes.',

    faqs: [
      {
        q: 'When should a business move off WooCommerce?',
        a: 'When your pricing, approvals, number of stores or catalogue has outgrown what plugins can do. A slow store is not enough reason, because that is usually hosting, one plugin or a slow query.',
      },
      {
        q: 'How many plugins is too many?',
        a: 'There is no fixed number. Forty good plugins can be healthier than twelve where two overlap and one is abandoned. Start by asking which ones nobody would miss.',
      },
      {
        q: 'Is WooCommerce suitable for a large catalogue?',
        a: 'It can handle more than people think. Problems usually appear first in the admin area and with products that have many variations. Large and simple often works well. Large and complex is harder.',
      },
      {
        q: 'Should we build a custom plugin or buy one?',
        a: 'Buy one if your need matches what it does. Build one if the rules are specific to your business, because a plugin forced to do something else makes updates difficult.',
      },
      {
        q: 'Can you review a WooCommerce proposal from an agency?',
        a: 'Yes. I check whether it looks at your current plugins, whether it separates WooCommerce limits from plugin limits, and whether something could be removed when it proposes a rebuild.',
      },
    ],

    cases: [],
    posts: ['cro-double-conversion', 'shopify-plus-vs-magento2-2026'],

    related: [
      {
        href: '/woocommerce/',
        label: 'WooCommerce, and the point a store outgrows the plugin layer',
        note: 'The parent page: what Woo is good at, and where it stops.',
      },
      {
        href: '/wordpress/consulting/',
        label: 'WordPress consulting, for the site rather than the store',
        note: 'Content model, templates and the stack the store runs inside.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the platform is still an open question',
        note: 'Platform-neutral advice, before the shortlist narrows.',
      },
      {
        href: '/shopify/',
        label: 'Shopify, the usual destination when Woo stops fitting',
        note: 'Hosted checkout and operational simplicity, at the cost of flexibility.',
      },
      {
        href: '/magento/',
        label: 'Magento, when the complexity is pricing and approvals',
        note: 'The other direction, for catalogue and workflow depth.',
      },
      {
        href: '/woocommerce/optimization/',
        label: 'WooCommerce performance work, if the symptom is speed',
        note: 'Usually cheaper than the replatform it gets mistaken for.',
      },
      {
        href: '/services/ecommerce-development/',
        label: 'A complete store build, platform choice included',
        note: 'For a first store, or one being replaced because it stopped keeping up.',
      },
    ],
    finalHeadline: ['Stay on WooCommerce,', 'or leave it?'],
  },

  /* ── 02 Migration ───────────────────────────────────────────── */
  {
    platform: 'woocommerce',
    slug: 'migration',
    label: 'WooCommerce migration',
    eyebrow: 'Yuvraj Raulji | WooCommerce migration',
    h1: ['Move the store', 'without losing the content.'],
    lede:
      'A WooCommerce store usually sits on years of articles and pages that bring in search traffic. A migration has to protect that content as carefully as the products and orders, whichever direction you are moving.',
    cta: 'Discuss a WooCommerce migration',
    title: 'WooCommerce Migration Services | Yuvraj Raulji',
    description:
      'Migrating to or from WooCommerce: product and order transfer, URL and redirect strategy, preserving the content archive, and a cutover that keeps trading.',

    primaryKeyword: 'woocommerce migration services',
    secondaryKeywords: [
      'migrate to woocommerce',
      'woocommerce to shopify migration',
      'woocommerce data migration',
      'woocommerce replatforming',
    ],
    searchIntent: 'Commercial. A business moving a store onto or off WooCommerce.',
    audience: 'Owners of content-led stores where the blog archive is as valuable as the catalogue.',
    purpose: 'Own the WooCommerce replatforming query, in both directions, with content preservation as the argument.',
    entities: ['WooCommerce', 'WordPress', 'Shopify', 'Magento', 'Technical SEO'],

    quickAnswer: {
      question: 'What is involved in a WooCommerce migration?',
      answer:
        'A WooCommerce migration moves a store to WooCommerce from another platform, or from WooCommerce to Shopify or Magento. Products, customers and orders move by well-known routes. The content needs more care, because it often brings in much of the search traffic. Features that live in plugins also have to be rebuilt, replaced or dropped, and we decide which before the move.',
      bestFor: [
        'A content-led store outgrowing the plugin layer',
        'Moving onto WooCommerce to unify site and store',
        'Leaving a store whose plugin stack is unmaintainable',
        'Consolidating a separate blog and storefront',
      ],
    },

    boundary: {
      body:
        'This page is about moving your store. To move a website, a host or a domain, see WordPress migration.',
      href: '/wordpress/migration/',
      label: 'WordPress migration, for the site, host or domain',
    },

    problems: [
      {
        symptom: 'The content archive is treated as out of scope',
        impact:
          'Years of articles bring in your search traffic. If they are not in the plan, that traffic is at risk.',
      },
      {
        symptom: 'Plugin features have no direct home',
        impact:
          'Pricing, shipping and checkout rules work differently on the new platform. Rebuilding all of them can double the budget.',
      },
      {
        symptom: 'Variations do not fit the new platform',
        impact:
          'Products with many options may break its limits. It is better to find that out before the import.',
      },
      {
        symptom: 'Nobody checks the orders and customers',
        impact:
          'The number of rows matches and the values do not. Support finds out later, often during a refund.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'List the whole site',
        body:
          'Products and orders, plus every post, page and image with visits or links.',
      },
      {
        num: '02',
        title: 'Decide what replaces each plugin',
        body:
          'Rebuild it, use a feature of the new platform, or drop it.',
      },
      {
        num: '03',
        title: 'Remodel the catalogue for the destination',
        body:
          'Products, variations and attributes are planned for the new platform before the import.',
      },
      {
        num: '04',
        title: 'Keep the URLs working',
        body:
          'Redirects cover the articles as well as the products, using your real traffic and link data.',
      },
      {
        num: '05',
        title: 'Rehearse, check, switch',
        body:
          'A full rehearsal, order and customer values compared, and written steps for going back.',
      },
    ],

    capabilities: [
      {
        group: 'Directions',
        items: ['Onto WooCommerce', 'WooCommerce to Shopify', 'WooCommerce to Magento', 'Merging a separate blog and store'],
      },
      {
        group: 'Data',
        items: ['Products and variations', 'Customers and orders', 'Coupons and tax rules', 'Media library'],
      },
      {
        group: 'Content',
        items: ['Post and page archive', 'Taxonomy mapping', 'Internal link preservation', 'Author and date integrity'],
      },
      {
        group: 'Search preservation',
        items: ['Redirect map from search data', 'Canonical strategy', 'Sitemap handling', 'Post-launch monitoring'],
      },
    ],

    outcomes: [
      {
        label: 'Your content comes with you',
        body:
          'Articles and guides are part of the plan from the first day.',
      },
      {
        label: 'Fewer plugins afterwards',
        body:
          'A move is a good time to drop features you no longer use.',
      },
    ],
    outcomesNote:
      'I do not publish traffic figures here. None of the six case studies on this site is a WooCommerce store, and past migration results belong to the businesses involved.',

    faqs: [
      {
        q: 'Will we lose our blog traffic if we move the store?',
        a: 'Not if the articles are part of the migration. They need to be in the plan and the redirects from the start, because they often bring in much of the traffic and most of the links.',
      },
      {
        q: 'Can we keep WordPress and move only the store?',
        a: 'Yes, and it often makes sense. WordPress keeps the content and the store moves to a hosted platform, connected through a subdomain or a headless storefront.',
      },
      {
        q: 'How do WooCommerce variable products migrate?',
        a: 'They move easily if the new platform supports as many options, and need planning if it does not. We decide how each product type will work before importing.',
      },
      {
        q: 'What happens to our custom plugin logic?',
        a: 'For each feature we decide whether to rebuild it, replace it or drop it. Most stores find that some of it is no longer used.',
      },
      {
        q: 'Is it safe to migrate a store that is trading?',
        a: 'Yes. We rehearse with real data first, then switch during an agreed window while the old store is still available to go back to.',
      },
    ],

    cases: [],
    posts: ['shopify-plus-vs-magento2-2026', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/woocommerce/',
        label: 'WooCommerce, and the point a store outgrows the plugin layer',
        note: 'The parent page, and the case for moving at all.',
      },
      {
        href: '/wordpress/migration/',
        label: 'WordPress migration, for the site, host or domain',
        note: 'The other half of the same stack, moved separately.',
      },
      {
        href: '/woocommerce/consulting/',
        label: 'Deciding whether to leave WooCommerce in the first place',
        note: 'Replatforming deserves evidence rather than exasperation.',
      },
      {
        href: '/shopify/migration/',
        label: 'Shopify migration, the commonest destination',
        note: 'Where the variant model becomes the constraint.',
      },
      {
        href: '/magento/migration/',
        label: 'Magento migration, when the complexity is real',
        note: 'For pricing, approvals and multi-store, rather than simplicity.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'The technical SEO audit framework, applied to a replatform',
        note: 'Redirects and canonicals, across content and catalogue alike.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Architecture and platform selection, written down first',
        note: 'The options, what each costs to build and to run, and a recommendation that can be argued with.',
      },
    ],
    finalHeadline: ['Which half of the site', 'is actually moving?'],
  },

  /* ── 03 Optimization ────────────────────────────────────────── */
  {
    platform: 'woocommerce',
    slug: 'optimization',
    label: 'WooCommerce optimisation',
    eyebrow: 'Yuvraj Raulji | WooCommerce optimisation',
    h1: ['WooCommerce is slow', 'where it cannot cache.'],
    lede:
      'Caching can make your homepage fast while the cart and checkout stay slow, because WooCommerce cannot cache those pages in the same way. I work on the pages where customers pay.',
    cta: 'Discuss WooCommerce performance',
    title: 'WooCommerce Performance Optimization | Yuvraj Raulji',
    description:
      'WooCommerce speed work: cart fragments, the uncached commerce paths, database and query tuning, plugin weight, checkout experience and Core Web Vitals.',

    primaryKeyword: 'woocommerce performance optimization',
    secondaryKeywords: [
      'woocommerce speed optimization',
      'woocommerce slow checkout',
      'woocommerce cart fragments',
      'woocommerce core web vitals',
    ],
    searchIntent: 'Commercial. A WooCommerce store losing conversion or rankings to speed.',
    audience: 'Store owners and marketing leads watching mobile conversion fall on the pages that matter.',
    purpose: 'Own WooCommerce speed as a commerce problem, leaving generic site speed to WordPress.',
    entities: ['WooCommerce', 'WordPress', 'Core Web Vitals', 'CRO'],

    quickAnswer: {
      question: 'Why is WooCommerce slow, and what fixes it?',
      answer:
        'WooCommerce is usually slow on pages that cannot be fully cached: cart, checkout, account and anything with changing prices. The usual fixes are limiting cart fragments, adding object caching, improving the database queries a large catalogue creates, and stopping plugins from loading on pages that do not need them.',
      bestFor: [
        'A fast homepage and a slow cart',
        'Checkout timing out under campaign traffic',
        'Admin order screens that hang on a large store',
        'Core Web Vitals failing on product templates',
      ],
    },

    boundary: {
      body:
        'This page is about the cart, checkout, account and product pages. For the speed of your whole website, see WordPress speed optimisation.',
      href: '/wordpress/optimization/',
      label: 'WordPress speed optimisation, for the site as a whole',
    },

    problems: [
      {
        symptom: 'The homepage is fast and the cart is not',
        impact:
          'Caching helps every page except the ones where people pay, so the speed report looks better than the store feels.',
      },
      {
        symptom: 'Cart fragments run on every page',
        impact:
          'WooCommerce checks the cart on pages that do not need it, which slows the whole site. It is common and easy to fix.',
      },
      {
        symptom: 'The admin area gets slower as you grow',
        impact:
          'Order and product screens time out, so your team works from exports and spreadsheets.',
      },
      {
        symptom: 'Plugins load on every page',
        impact:
          'Including pages where they do nothing. Phones feel it most.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Measure the pages that sell',
        body:
          'Cart, checkout and product pages are measured separately, because a site average hides them.',
      },
      {
        num: '02',
        title: 'Fix the uncached pages first',
        body:
          'Limit cart fragments, add object caching and check how sessions are handled.',
      },
      {
        num: '03',
        title: 'Clean up the database',
        body:
          'Slow product queries, missing indexes and old options that load every time.',
      },
      {
        num: '04',
        title: 'Load less on each page',
        body:
          'Stop plugins loading where they are not used, and remove the ones you do not need.',
      },
      {
        num: '05',
        title: 'Then improve the checkout',
        body:
          'Images, layout and the checkout form itself.',
      },
    ],

    capabilities: [
      {
        group: 'Uncached paths',
        items: ['Cart fragment control', 'Object caching', 'Session handling', 'Dynamic pricing cost'],
      },
      {
        group: 'Data layer',
        items: ['Postmeta query tuning', 'Index review', 'Autoloaded options', 'Transient hygiene'],
      },
      {
        group: 'Front end',
        items: ['Plugin asset control', 'Image pipeline', 'Layout stability', 'Core Web Vitals by template'],
      },
      {
        group: 'Conversion',
        items: ['Checkout form design', 'Guest checkout path', 'Payment UX', 'Funnel instrumentation'],
      },
    ],

    outcomes: [
      {
        label: 'You know how fast the cart and checkout are',
        body:
          'Many stores have never measured these separately. Once you do, it is clearer what to fix.',
      },
      {
        label: 'Less work on every page',
        body:
          'With cart checks limited, unused files gone and queries fixed, the server does less each time.',
      },
    ],
    outcomesNote:
      'The 60% speed improvement on this site comes from a Magento platform. I do not have a WooCommerce project with a published measurement, so I do not claim a figure here.',

    faqs: [
      {
        q: 'Why is my WooCommerce checkout slow when the rest of the site is fast?',
        a: 'Cart, checkout and account pages are different for each visitor, so they cannot be cached like the rest. They need object caching, faster queries and fewer plugins.',
      },
      {
        q: 'Should I disable WooCommerce cart fragments?',
        a: 'Limit them to the pages that need a live cart count. That keeps the feature and removes most of the cost.',
      },
      {
        q: 'Does hosting fix WooCommerce performance?',
        a: 'Good hosting helps, but it does not remove the cause. If cart fragments, slow queries or plugins are the problem, you pay more each month for the same work.',
      },
      {
        q: 'How many plugins can a WooCommerce store carry?',
        a: 'It depends on what they do. One plugin that runs on every page can cost more than five that run only where they are needed.',
      },
      {
        q: 'Is a slow WooCommerce admin a sign we should replatform?',
        a: 'Not by itself. It is usually slow queries, missing indexes or a crowded options table, and those can be fixed. Think about moving when plugins can no longer support how you sell.',
      },
    ],

    cases: [],
    posts: ['cro-double-conversion', 'aws-magento2-server-setup'],

    related: [
      {
        href: '/woocommerce/',
        label: 'WooCommerce, and the point a store outgrows the plugin layer',
        note: 'The parent page, including the hardening these stacks arrive without.',
      },
      {
        href: '/wordpress/optimization/',
        label: 'WordPress speed optimisation, for the site as a whole',
        note: 'Page caching, hosting and templates, which this page deliberately leaves alone.',
      },
      {
        href: '/woocommerce/maintenance/',
        label: 'WooCommerce maintenance, which is what holds a speed gain',
        note: 'Plugin updates give performance back if nothing is watching.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento performance, where the same argument scales further',
        note: 'Varnish, Redis and query tuning on a platform built for it.',
      },
      {
        href: '/insights/cro-double-conversion/',
        label: 'The CRO frameworks behind a better converting checkout',
        note: 'The commercial half of a performance engagement.',
      },
      {
        href: '/woocommerce/consulting/',
        label: 'WooCommerce consulting, if speed is a symptom of something bigger',
        note: 'Sometimes the store has genuinely outgrown the plugin layer.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Performance optimisation as its own engagement',
        note: 'Measured before anything is changed, because the bottleneck is rarely where the team assumes.',
      },
    ],
    finalHeadline: ['How slow are the pages', 'that take money?'],
  },

  /* ── 04 Integrations ────────────────────────────────────────── */
  {
    platform: 'woocommerce',
    slug: 'integrations',
    label: 'WooCommerce integrations',
    eyebrow: 'Yuvraj Raulji | WooCommerce integrations',
    h1: ['One integration you own,', 'not four plugins you rent.'],
    lede:
      'WooCommerce stores often end up with several sync plugins that overlap and disagree. I replace them with one connection you control, with clear rules about which system owns what.',
    cta: 'Discuss a WooCommerce integration',
    title: 'WooCommerce Integration Services | Yuvraj Raulji',
    description:
      'WooCommerce integration with ERP, accounting, CRM and fulfilment: source of truth per field, REST API and webhooks, reconciliation and failure handling.',

    primaryKeyword: 'woocommerce integration services',
    secondaryKeywords: [
      'woocommerce erp integration',
      'woocommerce api integration',
      'woocommerce accounting integration',
      'woocommerce fulfilment integration',
    ],
    searchIntent: 'Commercial. A WooCommerce store whose data has to agree with the systems behind it.',
    audience: 'Operators whose orders, stock or invoices cross into accounting, fulfilment or an ERP.',
    purpose: 'Own the WooCommerce integration query, distinct from WordPress API work.',
    entities: ['WooCommerce', 'WordPress', 'AI Automation', 'Digital Transformation'],

    quickAnswer: {
      question: 'How do you integrate WooCommerce with an ERP or accounting system?',
      answer:
        'WooCommerce connects to other systems through its REST API and webhooks, usually with a queue in between so one can be offline without stopping the other. Many stores already have several sync plugins, so the job is often to combine them. It works reliably once you agree who owns each field, what happens after a failure, and how the two sides are compared.',
      bestFor: [
        'Accounting or ERP holding stock, price or invoices',
        'Fulfilment and 3PL order flow',
        'Several overlapping sync plugins already installed',
        'Orders being re-keyed by hand into another system',
      ],
    },

    boundary: {
      body:
        'This page is about store data: products, stock, prices, orders, customers and invoices. For forms, enquiries and other website data, see WordPress integrations.',
      href: '/wordpress/integrations/',
      label: 'WordPress API integration, for the site rather than the store',
    },

    problems: [
      {
        symptom: 'Orders are re-keyed into the accounting system by hand',
        impact:
          'It works until orders increase. Then it takes someone’s whole day and mistakes are hard to trace.',
      },
      {
        symptom: 'Several sync plugins disagree with each other',
        impact:
          'Staff learn which plugin to trust for which number, and nobody writes it down.',
      },
      {
        symptom: 'Failed syncs go unnoticed',
        impact:
          'A webhook stops, and it looks like a quiet afternoon until a customer asks about an order.',
      },
      {
        symptom: 'The sync fails during a sale',
        impact:
          'It was built for normal traffic, so it falls behind on your busiest day.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Decide who owns each field',
        body:
          'Stock may belong to the warehouse, price to the ERP and customer records to the CRM. We write it down.',
      },
      {
        num: '02',
        title: 'Check the plugins you have',
        body:
          'What each one moves, which way, and whether you still need it.',
      },
      {
        num: '03',
        title: 'Build one connection',
        body:
          'The REST API and webhooks through a single service, with retries and clear errors.',
      },
      {
        num: '04',
        title: 'Plan for your busiest day',
        body:
          'Updates are queued and sent in batches, so a sale does not overload your server.',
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
        items: ['ERP', 'Accounting', 'CRM', '3PL and fulfilment', 'Payment and tax services'],
      },
      {
        group: 'Interfaces',
        items: ['WooCommerce REST API', 'Webhooks', 'Action Scheduler', 'Custom endpoints'],
      },
      {
        group: 'Reliability',
        items: ['Per-field contract', 'Retry and dead letter', 'Queued and batched writes', 'Idempotency'],
      },
      {
        group: 'Assurance',
        items: ['Reconciliation jobs', 'Drift alerting', 'Failure visibility', 'Sync plugin consolidation'],
      },
    ],

    outcomes: [
      {
        label: 'Fewer plugins to manage',
        body:
          'One connection replaces several plugins, their fees and their conflicts.',
      },
      {
        label: 'You hear about failures quickly',
        body:
          'Every sync fails sometimes. With alerts you know within minutes.',
      },
    ],
    outcomesNote:
      'The automation figures on this site, 90% of B2B order and quote processing and 40% off approval time, come from a Magento B2B platform. I do not have a WooCommerce integration with a published measurement.',

    faqs: [
      {
        q: 'Should we use a WooCommerce sync plugin or build an integration?',
        a: 'Use a plugin if one covers your whole process. Build an integration if your rules are specific, if several plugins already overlap, or if you need to see and fix failures yourself.',
      },
      {
        q: 'Are WooCommerce webhooks reliable?',
        a: 'They work, but they can fail without telling you. You need monitoring, a way to retry, and a regular check that both systems match.',
      },
      {
        q: 'How do we stop stock being wrong?',
        a: 'Choose one system to own stock, sync from it in one direction, and compare regularly. The usual cause is two systems both writing the number.',
      },
      {
        q: 'Will an integration slow the store down?',
        a: 'It can, if it runs while a customer is waiting for a page. Queued updates avoid that. This matters more on WooCommerce because the same server runs your store.',
      },
      {
        q: 'Can AI help here?',
        a: 'It can find differences between systems and draft missing product details. A person should approve any change to the data.',
      },
    ],

    cases: [],
    posts: ['ai-ecommerce-revenue-2026', 'aws-magento2-server-setup'],

    related: [
      {
        href: '/woocommerce/',
        label: 'WooCommerce, and the point a store outgrows the plugin layer',
        note: 'The parent page, and why the plugin stack is the architecture.',
      },
      {
        href: '/wordpress/integrations/',
        label: 'WordPress API integration, for the site rather than the store',
        note: 'Forms, content APIs and enquiry data, which are not commerce.',
      },
      {
        href: '/magento/integrations/',
        label: 'The same contract-first argument on Magento',
        note: 'Where the workflow layer is richer and the boundary is bigger.',
      },
      {
        href: '/shopify/integrations/',
        label: 'Shopify integrations, where the platform absorbs more of it',
        note: 'The hosted version of the same problem.',
      },
      {
        href: '/ai-automation/',
        label: 'AI automation for reconciliation and operations',
        note: 'Where drift detection stops being a report and starts being a process.',
      },
      {
        href: '/digital-transformation/',
        label: 'Modernising legacy stacks into API-first systems',
        note: 'The same boundary argument across the business rather than one store.',
      },
      {
        href: '/services/api-integration/',
        label: 'API development and integration, as its own engagement',
        note: 'What happens when the other system is down, which is the part that takes the time.',
      },
    ],
    finalHeadline: ['How many plugins', 'are syncing your data?'],
  },

  /* ── 05 Maintenance ─────────────────────────────────────────── */
  {
    platform: 'woocommerce',
    slug: 'maintenance',
    label: 'WooCommerce maintenance',
    eyebrow: 'Yuvraj Raulji | WooCommerce maintenance',
    h1: ['Updates are the risk,', 'and skipping them is worse.'],
    lede:
      'Teams put off WooCommerce updates because one might break the checkout. I run updates on a copy of the store first and place a test order every time, so updating becomes routine.',
    cta: 'Discuss ongoing WooCommerce support',
    title: 'WooCommerce Maintenance and Support | Yuvraj Raulji',
    description:
      'Ongoing WooCommerce support: safe update routine, staging and checkout testing, plugin ownership, order and stock monitoring, backups that are restored.',

    primaryKeyword: 'woocommerce maintenance and support',
    secondaryKeywords: [
      'woocommerce support services',
      'woocommerce store maintenance',
      'woocommerce update management',
      'woocommerce care plan',
    ],
    searchIntent: 'Commercial. A trading WooCommerce store with no reliable ownership of updates or plugins.',
    audience: 'Owners of stores where an update breaking checkout would go unnoticed until a customer reported it.',
    purpose: 'Own the WooCommerce ongoing-support query, distinct from WordPress site maintenance.',
    entities: ['WooCommerce', 'WordPress', 'Technology Consultant'],

    quickAnswer: {
      question: 'What does WooCommerce maintenance involve?',
      answer:
        'WooCommerce maintenance means applying WordPress, WooCommerce and plugin updates on a staging copy first, testing the checkout after every update, keeping the plugin list under control, watching that orders and stock keep moving, and keeping backups that have been test-restored. A broken checkout can go unnoticed for days, so it gets checked every time.',
      bestFor: [
        'Stores where updates are deferred out of fear',
        'A plugin list nobody has owned in a year',
        'Checkout failures found by customers first',
        'Backups nobody has ever tested',
      ],
    },

    boundary: {
      body:
        'This page is about looking after your store: checkout tests, plugins, orders and stock. For hosting, security and WordPress itself, see WordPress maintenance.',
      href: '/wordpress/maintenance/',
      label: 'WordPress maintenance, for the site around the store',
    },

    problems: [
      {
        symptom: 'Updates are deferred because the last one broke something',
        impact:
          'The gap grows until updating becomes a project of its own, and security holes stay open meanwhile.',
      },
      {
        symptom: 'Nothing tests the checkout after a change',
        impact:
          'The store can look fine while the checkout is broken. You find out from a customer or a quiet day.',
      },
      {
        symptom: 'The plugin list grows and never shrinks',
        impact:
          'Plugins are added in a hurry and nobody removes them. Each one affects speed, security and updates.',
      },
      {
        symptom: 'Backups exist and have never been restored',
        impact:
          'You find out whether a backup works on the day you need it, which is the worst time.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Check what you have',
        body:
          'Versions, plugins, hosting, backups, and who knows how it all works.',
      },
      {
        num: '02',
        title: 'Make a proper test copy',
        body:
          'The same data and plugins as your live store, with payments in test mode.',
      },
      {
        num: '03',
        title: 'Test the checkout every time',
        body:
          'A test order after every update, including the small ones.',
      },
      {
        num: '04',
        title: 'Look after the plugin list',
        body:
          'Reviewed on a schedule, and unused plugins are removed.',
      },
      {
        num: '05',
        title: 'Watch the store',
        body:
          'Orders arriving, stock syncing, payments working, and backups that have been test-restored.',
      },
    ],

    capabilities: [
      {
        group: 'Updates',
        items: ['WooCommerce and plugin updates', 'WordPress core', 'Staging-first routine', 'Rollback path'],
      },
      {
        group: 'Testing',
        items: ['Checkout and order flow', 'Payment gateway verification', 'Tax and shipping rules', 'Regression checklist'],
      },
      {
        group: 'Plugins',
        items: ['Scheduled review', 'Removal and consolidation', 'Abandoned plugin replacement', 'Custom code upkeep'],
      },
      {
        group: 'Monitoring',
        items: ['Order flow alerting', 'Stock sync health', 'Error and log review', 'Tested backups'],
      },
    ],

    outcomes: [
      {
        label: 'Updates become routine',
        body:
          'A test copy and a test order take away most of the worry, so updates stop being put off.',
      },
      {
        label: 'The store stays tidy',
        body:
          'Regular reviews clear out old plugins, tables and scheduled tasks.',
      },
    ],
    outcomesNote:
      'I do not publish uptime or response-time promises here. They depend on your hosting and the cover we agree. The 30% development cycle figure on this site comes from Magento work.',

    faqs: [
      {
        q: 'How often should WooCommerce and its plugins be updated?',
        a: 'Regularly, with security updates as soon as possible. A store that is two versions behind is easy to update. One that is two years behind is a project.',
      },
      {
        q: 'Do we really need a staging site?',
        a: 'Yes, if you take payments. Without one, you are testing on your customers. It should match the live store, including plugins and a payment gateway in test mode.',
      },
      {
        q: 'What should be tested after an update?',
        a: 'Place a real order in test mode: add to cart, pay, check the confirmation, and check anything the order triggers, such as an email or a stock update.',
      },
      {
        q: 'Is managed WordPress hosting enough?',
        a: 'It is a good start. It covers the server and often updates and backups, but it does not test your checkout, manage your plugins or notice that a sync has stopped.',
      },
      {
        q: 'What if a plugin we depend on is abandoned?',
        a: 'We plan a replacement. If we find it during a regular review, there is time to choose. If you find it during a security alert, it is urgent.',
      },
    ],

    cases: [],
    posts: ['aws-magento2-server-setup', 'cro-double-conversion'],

    related: [
      {
        href: '/woocommerce/',
        label: 'WooCommerce, and the hardening these stacks arrive without',
        note: 'The parent page, and why the plugin layer needs an owner.',
      },
      {
        href: '/wordpress/maintenance/',
        label: 'WordPress maintenance, for the site around the store',
        note: 'Core, hosting and security, which this page leaves alone.',
      },
      {
        href: '/woocommerce/optimization/',
        label: 'WooCommerce performance, and the gain updates give back',
        note: 'Optimisation without a review erodes with the plugin list.',
      },
      {
        href: '/woocommerce/integrations/',
        label: 'WooCommerce integrations, and the boundary that fails quietly',
        note: 'The part of the stack most worth monitoring.',
      },
      {
        href: '/magento/maintenance/',
        label: 'The same discipline on a platform with a patch cadence',
        note: 'Where the stakes and the tooling both rise.',
      },
      {
        href: '/shopify/maintenance/',
        label: 'Shopify maintenance, where the platform carries more of it',
        note: 'The hosted comparison, and what it removes from the list.',
      },
      {
        href: '/services/ecommerce-maintenance/',
        label: 'Maintenance and support across platforms',
        note: 'Patching, upgrades and monitoring, with backup verification that actually restores.',
      },
    ],
    finalHeadline: ['When did you last', 'test a checkout?'],
  },
];
