import type { PlatformService } from '../platform-services';

/* ═══════════════════════════════════════════════════════════════
   HEADLESS COMMERCE
   Hub: /headless-commerce/. Four services, and the hub's own
   argument runs through all of them: headless is an organisational
   decision sold as a performance one, and most stores asking for it
   want a faster theme.

   That argument is why /headless-commerce/consulting/ leads the
   cluster and why its honest outcome is often a recommendation
   against the project. A cluster that could only ever say yes would
   be a sales funnel wearing a service page.

   No percentage appears on any of these four. The hub says why: no
   headless engagement on the record has a published performance
   measurement, and headless results are inseparable from the
   rendering and caching choices made alongside them, so a number
   without those attached transfers to nobody.
   ═══════════════════════════════════════════════════════════════ */

export const HEADLESS_SERVICES: readonly PlatformService[] = [
  /* ── 01 Consulting ──────────────────────────────────────────── */
  {
    platform: 'headless-commerce',
    slug: 'consulting',
    label: 'Headless consulting',
    eyebrow: 'Yuvraj Raulji | Headless consulting',
    h1: ['Most stores asking for headless', 'want a faster theme.'],
    lede:
      'Headless is often sold as a way to get a faster store. Its main benefit is that your storefront and your platform can change separately. If that is not a problem for you, I will probably suggest something cheaper.',
    cta: 'Test whether headless would pay',
    title: 'Headless Commerce Consulting | Yuvraj Raulji',
    description:
      'Headless commerce consulting: whether decoupling would actually pay, what it costs to own, and the cheaper answers that solve the same symptom.',

    primaryKeyword: 'headless commerce consulting',
    secondaryKeywords: [
      'is headless commerce worth it',
      'headless commerce consultant',
      'headless vs traditional commerce',
      'composable commerce advice',
    ],
    searchIntent: 'Commercial and informational. Someone weighing a headless build, often after being sold one.',
    audience: 'Founders and technology leads holding a headless proposal and no independent read on it.',
    purpose: 'Own the "should we go headless" question, and answer it honestly enough to lose some of them.',
    entities: ['Headless Commerce', 'Composable Commerce', 'Shopify', 'Magento', 'eCommerce Consultant'],

    quickAnswer: {
      question: 'Is headless commerce worth it?',
      answer:
        'Headless commerce is worth it when storefront changes have to wait for platform releases, when several channels need the same product data, or when your theme cannot do what you need. It is rarely worth it for speed alone, because a good theme on a hosted platform is already fast. You also take on hosting, caching and deployment for the new storefront.',
      bestFor: [
        'Front-end changes blocked behind commerce releases',
        'Several channels consuming the same commerce data',
        'A storefront your theme cannot support',
        'Deciding against a headless proposal already on the table',
      ],
    },

    boundary: {
      body:
        'This page helps you decide. If you have already chosen headless and need a plan for building it, see headless architecture.',
      href: '/headless-commerce/architecture/',
      label: 'Headless architecture, for a decision already made',
    },

    problems: [
      {
        symptom: 'Someone suggested headless and nobody can say why',
        impact:
          '“Faster” and “modern” are not enough reason to spend the money. It is better to find that out before the build.',
      },
      {
        symptom: 'Storefront changes wait for platform releases',
        impact:
          'Marketing changes sit in a queue. This is a good reason to go headless, if it happens often enough.',
      },
      {
        symptom: 'The last headless build stopped halfway',
        impact:
          'You now run two storefronts and make every change twice.',
      },
      {
        symptom: 'Nobody has counted the running cost',
        impact:
          'Caching, previews, deployment and support become your job, and they are often missing from the quote.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Find what is holding you back',
        body:
          'Who waits, for what, and how often. If storefront work is not waiting for platform releases, the main reason for headless is missing.',
      },
      {
        num: '02',
        title: 'Price the simpler options',
        body:
          'A new theme, fewer apps or better caching often solves the problem for much less.',
      },
      {
        num: '03',
        title: 'Count the running cost',
        body:
          'Hosting, caching, previews, releases and the people to look after them.',
      },
      {
        num: '04',
        title: 'Compare it with your plans',
        body:
          'Headless pays off over years if you add channels or release often. If neither is planned, it may not.',
      },
      {
        num: '05',
        title: 'Give you a clear answer',
        body:
          'Including no, when that is the right one.',
      },
    ],

    capabilities: [
      {
        group: 'The decision',
        items: ['Bottleneck analysis', 'Cheaper alternatives', 'Ownership cost model', 'Roadmap fit'],
      },
      {
        group: 'Options',
        items: ['Headless against theme rebuild', 'Hydrogen against Next.js', 'Full against partial decoupling', 'Composable scope'],
      },
      {
        group: 'Review',
        items: ['Headless proposal review', 'Stalled build assessment', 'Team capability read', 'Second opinion'],
      },
      {
        group: 'Planning',
        items: ['Phasing and sequencing', 'Risk shape', 'Exit and rollback position', 'Ownership model'],
      },
    ],

    outcomes: [
      {
        label: 'A decision you can explain',
        body:
          'A recommendation with reasons, and the other options we ruled out.',
      },
      {
        label: 'Often, advice not to do it',
        body:
          'Many stores want a faster theme, which costs much less than a headless build.',
      },
    ],
    outcomesNote:
      'Results depend on how each storefront is built, so we measure your current theme before recommending a move.',

    faqs: [
      {
        q: 'Does headless commerce make a store faster?',
        a: 'Not by itself. Speed comes from how pages are built and cached, and a good theme can do that too. A headless storefront without caching can be slower than the theme it replaced.',
      },
      {
        q: 'What does headless actually cost to own?',
        a: 'You need to run caching, previews, deployment and support for the storefront for as long as you have it. These costs are often missing from the build quote.',
      },
      {
        q: 'When is headless clearly the right answer?',
        a: 'When storefront work keeps waiting for platform releases, when several channels need the same product data, or when your theme cannot do what you need.',
      },
      {
        q: 'Can we go partially headless?',
        a: 'Yes. You can move one important page type and keep the rest on the theme. It gives you much of the benefit, costs less to run, and you can go back.',
      },
      {
        q: 'We already started a headless build and it stalled. What now?',
        a: 'First check whether the original reason still applies. Then either finish it or stop it properly. Running two storefronts for a long time is the most expensive choice.',
      },
    ],

    cases: ['fashion-d2c', 'b2b-procurement'],
    casesNote: 'A headless storefront and a custom B2B platform, both connected through APIs.',
    posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless'],

    related: [
      {
        href: '/headless-commerce/',
        label: 'Headless and composable commerce, and when decoupling pays',
        note: 'The parent page, with the full argument for and against.',
      },
      {
        href: '/headless-commerce/architecture/',
        label: 'Headless architecture, once the decision is made',
        note: 'Rendering, caching and the boundary, decided deliberately.',
      },
      {
        href: '/shopify/optimization/',
        label: 'Shopify store optimization, the cheaper answer most of the time',
        note: 'A faster theme is what most headless enquiries actually want.',
      },
      {
        href: '/nextjs/',
        label: 'Next.js, if the answer turns out to be yes',
        note: 'What you would be building in, and what it costs to own.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the question is bigger than the front end',
        note: 'Sometimes the storefront is not what is holding the business back.',
      },
      {
        href: '/magento/consulting/',
        label: 'Magento consulting, where PWA Studio is the version of this question',
        note: 'The same decision, framed by a self-hosted platform.',
      },
      {
        href: '/insights/shopify-headless-nextjs-guide/',
        label: 'A headless Shopify build on Next.js, written out step by step',
        note: 'What the work actually looks like, before committing to it.',
      },
      {
        href: '/services/headless-commerce/',
        label: 'Headless commerce development, once the case is made',
        note: 'The build itself, including the four conditions that justify one.',
      },
      {
        href: '/headless-commerce/migration/',
        label: 'Headless migration',
        note: 'What the move looks like once the decision is made.',
      },
    ],
    finalHeadline: ['Is headless solving', 'your bottleneck?'],
  },

  /* ── 02 Architecture ────────────────────────────────────────── */
  {
    platform: 'headless-commerce',
    slug: 'architecture',
    label: 'Headless architecture',
    eyebrow: 'Yuvraj Raulji | Headless architecture',
    h1: ['Headless architecture starts', 'with the rendering decision.'],
    lede:
      'Once you decide to go headless, the most important question is how each page gets built and cached. I settle that first, because speed, hosting cost, previews and reliability all follow from it.',
    cta: 'Discuss a headless architecture',
    title: 'Headless Commerce Architecture | Yuvraj Raulji',
    description:
      'Headless commerce architecture on Next.js, GraphQL and the Storefront API: rendering strategy, cache invalidation, the API boundary and failure modes.',

    primaryKeyword: 'headless commerce architecture',
    secondaryKeywords: [
      'composable commerce architecture',
      'headless storefront rendering strategy',
      'next.js commerce architecture',
      'storefront api design',
    ],
    searchIntent: 'Commercial. A team that has committed to headless and needs the system shaped before it is built.',
    audience: 'Technology leads and architects who will own the storefront after the build team leaves.',
    purpose: 'Own the architecture query, distinct from the go or no-go decision above it.',
    entities: ['Headless Commerce', 'Composable Commerce', 'Next.js', 'GraphQL', 'Shopify', 'Magento'],

    quickAnswer: {
      question: 'How should a headless commerce storefront be architected?',
      answer:
        'Decide how each page is rendered: which are built in advance, which are cached and refreshed, and which are created for each visitor. Product and category pages usually suit caching, while cart and account pages do not. Then plan how the cache updates when a price changes, what the API returns, how editors preview changes, and what happens when an outside service fails.',
      bestFor: [
        'A headless build about to start',
        'A storefront whose cache nobody can reason about',
        'Content preview that fights the rendering strategy',
        'Multi-channel storefronts sharing one commerce backend',
      ],
    },

    boundary: {
      body:
        'This page is for businesses that have already chosen headless. If you are not sure, start with consulting, because many stores need something simpler.',
      href: '/headless-commerce/consulting/',
      label: 'Headless consulting, for the decision itself',
    },

    problems: [
      {
        symptom: 'Nobody knows what is cached',
        impact:
          'Old prices and stock appear, and the team is afraid to change the settings.',
      },
      {
        symptom: 'Every page is built from scratch',
        impact:
          'The new storefront is slower than the old theme and costs more to run.',
      },
      {
        symptom: 'The preview does not match the live site',
        impact:
          'Editors publish content just to see how it looks.',
      },
      {
        symptom: 'One slow service holds up the page',
        impact:
          'A reviews widget has no time limit, so when it is slow your store is slow too.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Choose how each page type loads',
        body:
          'Built in advance, cached, or created per visitor, based on how often the data changes.',
      },
      {
        num: '02',
        title: 'Refresh the cache when something changes',
        body:
          'A change to price, stock or content updates the pages it affects.',
      },
      {
        num: '03',
        title: 'Keep the API small',
        body:
          'It returns what the storefront shows. Asking for too much data is a common cause of slow headless stores.',
      },
      {
        num: '04',
        title: 'Plan previews early',
        body:
          'Editors can see unpublished content in the same layout as the live site.',
      },
      {
        num: '05',
        title: 'Decide what happens when a service fails',
        body:
          'Each one gets a time limit and a fallback, so a broken widget does not take the page down.',
      },
    ],

    capabilities: [
      {
        group: 'Rendering',
        items: ['Static and cached tiers', 'Incremental revalidation', 'Per-request boundaries', 'Edge and CDN strategy'],
      },
      {
        group: 'Data',
        items: ['Storefront API design', 'GraphQL query shape', 'Over-fetch elimination', 'Search and filtering'],
      },
      {
        group: 'Platform',
        items: ['Next.js', 'Shopify Storefront API', 'Magento GraphQL and PWA Studio', 'Headless CMS boundary'],
      },
      {
        group: 'Operations',
        items: ['Cache invalidation from webhooks', 'Preview and draft mode', 'Failure modes and fallbacks', 'Deployment and rollback'],
      },
    ],

    outcomes: [
      {
        label: 'Your team understands the cache',
        body:
          'A new developer can see what is cached, for how long and what refreshes it.',
      },
      {
        label: 'Small failures stay small',
        body:
          'If a third-party service stops, the rest of the page still works.',
      },
    ],
    outcomesNote:
      'I do not quote a Lighthouse score here. Speed depends on how each storefront is built, so a score from another project would not tell you much about yours.',

    faqs: [
      {
        q: 'What rendering strategy should a headless storefront use?',
        a: 'Choose for each page type. Product and category pages usually suit caching with a refresh when data changes. Cart, checkout and account pages are created per visitor. Marketing pages can often be built in advance.',
      },
      {
        q: 'How should cache invalidation work?',
        a: 'Use webhooks from your platform, so a change to price, stock or content refreshes only the pages it affects. Refreshing on a timer means pages are either out of date or rebuilt too often.',
      },
      {
        q: 'Hydrogen or Next.js for a Shopify headless build?',
        a: 'Hydrogen fits closely with Shopify and its Oxygen hosting. Next.js is more general and it is easier to find developers for it. Think about who will look after it in two years.',
      },
      {
        q: 'Why is our GraphQL slow?',
        a: 'Usually because queries ask for much more than the page shows. Cutting them down to what each page needs fixes most of it.',
      },
      {
        q: 'How do editors preview content in a headless build?',
        a: 'With a draft mode that shows unpublished content in the same components as the live site. Plan it before launch, because adding it later often hides caching problems.',
      },
    ],

    cases: ['fashion-d2c', 'b2b-procurement'],
    casesNote: 'A headless storefront and a B2B platform, both connected through APIs.',
    posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless', 'aws-magento2-server-setup'],

    related: [
      {
        href: '/headless-commerce/',
        label: 'Headless and composable commerce, and when decoupling pays',
        note: 'The parent page, and the argument this work assumes.',
      },
      {
        href: '/headless-commerce/consulting/',
        label: 'Headless consulting, for the decision itself',
        note: 'Worth being certain about before the architecture is designed.',
      },
      {
        href: '/headless-commerce/optimization/',
        label: 'Storefront performance work on an existing headless build',
        note: 'When the architecture is set and the numbers still disappoint.',
      },
      {
        href: '/nextjs/',
        label: 'Next.js, the framework most of these are built in',
        note: 'The rendering tiers on this page, in the framework that expresses them.',
      },
      {
        href: '/magento/integrations/',
        label: 'Magento API and integration boundaries',
        note: 'The same boundary argument, pointed at the back office.',
      },
      {
        href: '/shopify/integrations/',
        label: 'Shopify APIs, webhooks and the integration contract',
        note: 'Where the invalidation events on this page come from.',
      },
      {
        href: '/insights/magento2-pwa-studio-headless/',
        label: 'PWA Studio and GraphQL performance, written out',
        note: 'Over-fetching and the 90+ Lighthouse target, in detail.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Architecture as its own engagement, deliverable included',
        note: 'A written plan: options, running costs and what can fail.',
      },
      {
        href: '/headless-commerce/migration/',
        label: 'Headless migration',
        note: 'How a live store reaches this architecture.',
      },
    ],
    finalHeadline: ['What renders where,', 'and when?'],
  },

  /* ── 03 Migration ───────────────────────────────────────────── */
  {
    platform: 'headless-commerce',
    slug: 'migration',
    label: 'Headless migration',
    eyebrow: 'Yuvraj Raulji | Headless migration',
    h1: ['Headless migration,', 'one template at a time.'],
    lede:
      'You do not have to switch to headless in one night. I move one type of page at a time behind the same domain, so each step is small, can be measured, and can be reversed if something is wrong.',
    cta: 'Discuss a headless migration',
    title: 'Headless Commerce Migration | Yuvraj Raulji',
    description:
      'Move a theme-based storefront to headless without a big-bang launch: template-by-template routing, URL and SEO continuity, and a rollback at every step.',

    primaryKeyword: 'headless commerce migration',
    secondaryKeywords: [
      'migrate to headless storefront',
      'theme to headless migration',
      'incremental headless migration',
      'replatform to next.js storefront',
    ],
    searchIntent: 'Commercial. A trading store moving from a theme to a decoupled storefront.',
    audience: 'Technology and eCommerce leads who cannot afford a launch-night cutover on a revenue-carrying store.',
    purpose: 'Own the headless replatforming query, with incrementalism as the argument.',
    entities: ['Headless Commerce', 'Next.js', 'Shopify', 'Magento', 'Technical SEO'],

    quickAnswer: {
      question: 'How do you migrate to a headless storefront?',
      answer:
        'The safest way to move to headless is in stages. A router sits in front of your domain and sends some pages to the new storefront while the rest stay on the current theme. Each step can be measured, and reversed by changing a route. Launching everything at once puts the speed, SEO and integration risks into a single day.',
      bestFor: [
        'A revenue-carrying store that cannot risk a cutover',
        'Proving the approach on one template before committing',
        'A stalled headless build that needs a route forward',
        'Teams learning the operating model as they go',
      ],
    },

    boundary: {
      body:
        'This page is about moving your current storefront to headless. Changing your eCommerce platform is a separate job, and it is safer not to do both at once.',
      href: '/shopify/migration/',
      label: 'Shopify migration, for a change of commerce platform',
    },

    problems: [
      {
        symptom: 'The whole storefront is scoped as one launch',
        impact:
          'Every risk falls on one night, and if something goes wrong your only choice is whether to carry on.',
      },
      {
        symptom: 'You are running two storefronts',
        impact:
          'The move stopped halfway, so every change is made twice.',
      },
      {
        symptom: 'Rankings dropped after the new storefront went live',
        impact:
          'Links, headings or structured data changed, and nobody compared them with the old pages.',
      },
      {
        symptom: 'Nobody listed the old integrations',
        impact:
          'Analytics, consent, reviews and search all lived in the theme, and each has to be added again.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'List everything in the theme',
        body:
          'Page types, analytics, consent, reviews, search and every other script.',
      },
      {
        num: '02',
        title: 'Put a router in front',
        body:
          'It sends each page to the old or the new storefront, so pages can move one type at a time.',
      },
      {
        num: '03',
        title: 'Move one page type and measure it',
        body:
          'Usually a content or category page first. We compare speed, sales and rankings with the old version.',
      },
      {
        num: '04',
        title: 'Keep URLs and page structure the same',
        body:
          'We compare canonicals, links, headings and structured data with the old page before it goes live.',
      },
      {
        num: '05',
        title: 'Carry on, one type at a time',
        body:
          'Each step can be reversed by changing a route.',
      },
    ],

    capabilities: [
      {
        group: 'Routing',
        items: ['Edge and proxy routing', 'Path-level cutover', 'Rollback by route', 'Domain and cookie continuity'],
      },
      {
        group: 'Continuity',
        items: ['URL preservation', 'Canonical and structured data diff', 'Internal link parity', 'Sitemap handling'],
      },
      {
        group: 'Reimplementation',
        items: ['Analytics and consent', 'Reviews and UGC', 'On-site search', 'Personalization and A/B tooling'],
      },
      {
        group: 'Assurance',
        items: ['Per-template measurement', 'Field performance comparison', 'Conversion parity checks', 'Ranking monitoring'],
      },
    ],

    outcomes: [
      {
        label: 'You can stop at any point',
        body:
          'If three page types are enough, you can leave the rest on the theme.',
      },
      {
        label: 'Results for each step',
        body:
          'You can see whether headless is helping while you can still change your mind.',
      },
    ],
    outcomesNote:
      'Every storefront is built differently, so we measure each page type before and after it moves.',

    faqs: [
      {
        q: 'Can we migrate to headless without a big-bang launch?',
        a: 'Yes. A router on your domain sends some pages to the new storefront while the theme serves the rest. Each page type moves separately and can be moved back.',
      },
      {
        q: 'Which template should move first?',
        a: 'Usually a content or category page. It is a real test of speed, caching and analytics, with less at stake than a product page.',
      },
      {
        q: 'Will a headless migration affect SEO if the URLs stay the same?',
        a: 'It can, because the new templates produce different code. Compare canonicals, internal links, headings and structured data with the old page before each move.',
      },
      {
        q: 'What usually gets forgotten?',
        a: 'Third-party tools that lived in the theme: analytics, consent, reviews, search and A/B testing. List them before you start.',
      },
      {
        q: 'Can we change commerce platform at the same time?',
        a: 'You can, but it is risky. If traffic or sales fall, you will not know which change caused it. Doing one after the other takes longer and is much safer.',
      },
    ],

    cases: ['fashion-d2c'],
    casesNote: 'A headless storefront connected to its platform through an API.',
    posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless'],

    related: [
      {
        href: '/headless-commerce/',
        label: 'Headless and composable commerce, and when decoupling pays',
        note: 'The parent page, and the case this migration assumes.',
      },
      {
        href: '/headless-commerce/architecture/',
        label: 'Headless architecture, decided before the first template moves',
        note: 'Rendering and caching, which every moved template inherits.',
      },
      {
        href: '/headless-commerce/consulting/',
        label: 'Testing whether headless would pay at all',
        note: 'The step that stops a migration nobody needed.',
      },
      {
        href: '/shopify/migration/',
        label: 'Shopify migration, for a change of commerce platform',
        note: 'The other move, and the reason not to do both at once.',
      },
      {
        href: '/magento/migration/',
        label: 'Magento migration, for a move towards workflow complexity',
        note: 'Same rule: change one thing at a time.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'The technical SEO audit framework, applied per template',
        note: 'Canonicals, structured data and internal links.',
      },
      {
        href: '/services/headless-commerce/',
        label: 'Headless commerce development, for the build itself',
        note: 'What actually gets built once the decoupling is agreed.',
      },
    ],
    finalHeadline: ['Which template', 'moves first?'],
  },

  /* ── 04 Optimization ────────────────────────────────────────── */
  {
    platform: 'headless-commerce',
    slug: 'optimization',
    label: 'Headless optimization',
    eyebrow: 'Yuvraj Raulji | Headless optimization',
    h1: ['A headless storefront is', 'only as fast as its cache.'],
    lede:
      'When a headless storefront is slow, I usually find the same three things: pages built again for every visitor, queries that ask for too much data, and JavaScript that has grown with every release. All three can be fixed.',
    cta: 'Discuss storefront performance',
    title: 'Headless Storefront Performance | Yuvraj Raulji',
    description:
      'Performance work on an existing headless storefront: rendering tiers, cache hit rate, GraphQL over-fetching, bundle size and Core Web Vitals on field data.',

    primaryKeyword: 'headless storefront performance',
    secondaryKeywords: [
      'headless commerce performance optimization',
      'next.js commerce performance',
      'graphql over-fetching storefront',
      'headless core web vitals',
    ],
    searchIntent: 'Commercial. A live headless storefront that is not delivering the speed it was built for.',
    audience: 'Technology leads who own a decoupled storefront and are being asked why it is not faster.',
    purpose: 'Own the headless performance query, distinct from architecture and from the platform performance pages.',
    entities: ['Headless Commerce', 'Next.js', 'GraphQL', 'Core Web Vitals', 'Technical SEO'],

    quickAnswer: {
      question: 'Why is our headless storefront slow?',
      answer:
        'The usual causes are pages rendered for every request when they could be cached, GraphQL queries that fetch more than the page shows, and a JavaScript bundle that has kept growing. I start with server response time and how often the cache is used, because that is normally where most of the time goes. Images and fonts come next.',
      bestFor: [
        'A headless build that is slower than the theme it replaced',
        'Core Web Vitals failing in field data',
        'Cache hit rates nobody measures',
        'Bundle size that grew without a budget',
      ],
    },

    boundary: {
      body:
        'This page is about improving a storefront you already have. If it was built without a caching plan, see headless architecture first.',
      href: '/headless-commerce/architecture/',
      label: 'Headless architecture, when the rendering model is the problem',
    },

    problems: [
      {
        symptom: 'The headless build is slower than the theme it replaced',
        impact:
          'People start to doubt the whole project. The cause is usually how pages are built and cached.',
      },
      {
        symptom: 'Nobody measures how often the cache is used',
        impact:
          'The team works on images and scripts while most of the delay comes from pages built from scratch.',
      },
      {
        symptom: 'Queries ask for too much data',
        impact:
          'Both the storefront and the platform do extra work, and you cannot see it in the browser.',
      },
      {
        symptom: 'The JavaScript keeps growing',
        impact:
          'Nobody owns the total, and the same kind of library gets added more than once.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Measure real visitors',
        body:
          'By page type and device, together with server response and how often the cache is used.',
      },
      {
        num: '02',
        title: 'Cache more pages',
        body:
          'Pages built for every visitor are moved to the cache where they can be. It is usually a settings change.',
      },
      {
        num: '03',
        title: 'Trim the queries',
        body:
          'Each page asks only for what it shows.',
      },
      {
        num: '04',
        title: 'Set a JavaScript limit',
        body:
          'Checked automatically on every release, with duplicate libraries removed.',
      },
      {
        num: '05',
        title: 'Then images and fonts',
        body:
          'Sizes, formats, loading order and a layout that does not jump.',
      },
    ],

    capabilities: [
      {
        group: 'Rendering',
        items: ['Tier review per template', 'Revalidation triggers', 'Edge caching', 'Cache hit rate measurement'],
      },
      {
        group: 'Data',
        items: ['GraphQL query shape', 'Over-fetch elimination', 'Request waterfall reduction', 'Payload budgets'],
      },
      {
        group: 'Client',
        items: ['Bundle budgets', 'Duplicate dependency removal', 'Hydration cost', 'Third-party script control'],
      },
      {
        group: 'Experience',
        items: ['Core Web Vitals in the field', 'LCP element handling', 'Layout stability', 'Font and image pipeline'],
      },
    ],

    outcomes: [
      {
        label: 'The speed you built it for',
        body:
          'Better caching usually closes the gap with the old theme, without a rewrite.',
      },
      {
        label: 'Limits that keep it fast',
        body:
          'Checks on every release stop new features from slowing it down again.',
      },
    ],
    outcomesNote:
      'What you can gain depends on how your storefront is built today, so the work starts with a measurement.',

    faqs: [
      {
        q: 'Why is our headless storefront slower than the old theme?',
        a: 'Usually because too many pages are built for every visitor. Cached pages are much faster. Moving pages to the cache, and refreshing them when data changes, normally fixes it without a rebuild.',
      },
      {
        q: 'What should we measure on a headless storefront?',
        a: 'Start with how often the cache is used and how fast the server responds. Then look at Core Web Vitals from real visitors for each page type.',
      },
      {
        q: 'How much does GraphQL over-fetching actually cost?',
        a: 'You pay twice: the visitor waits longer and your platform does more work. To find it, compare what each query returns with what the page shows.',
      },
      {
        q: 'Is bundle size still a problem with modern frameworks?',
        a: 'Yes, mostly for how quickly the page reacts to a tap. Newer frameworks help, but libraries still get added. A limit checked on every release keeps it under control.',
      },
      {
        q: 'Can this be fixed without rebuilding?',
        a: 'Usually, yes. Caching, queries and JavaScript can all be fixed in place. If the storefront was built with no caching plan at all, it may need deeper changes.',
      },
    ],

    cases: ['fashion-d2c'],
    casesNote: 'A headless storefront where caching and page loading decided the result.',
    posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless', 'cro-double-conversion'],

    related: [
      {
        href: '/headless-commerce/',
        label: 'Headless and composable commerce, and when decoupling pays',
        note: 'The parent page, including what headless does not fix on its own.',
      },
      {
        href: '/headless-commerce/architecture/',
        label: 'Headless architecture, when the rendering model is the problem',
        note: 'Tuning does not hold on a storefront with no coherent model.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento performance, where the cache is yours to configure',
        note: 'The same argument with the server side back in scope.',
      },
      {
        href: '/shopify/optimization/',
        label: 'Shopify store optimization, where the server side is not yours',
        note: 'The other end of the spectrum, and different levers entirely.',
      },
      {
        href: '/insights/shopify-headless-nextjs-guide/',
        label: 'A headless Shopify build on Next.js, with the SEO and ISR detail',
        note: 'Where the rendering tiers on this page come from in practice.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when speed is not the constraint',
        note: 'Sometimes the storefront is fast and the business problem is elsewhere.',
      },
      {
        href: '/services/nextjs-development/',
        label: 'Next.js and React development, where rendering is decided',
        note: 'Static, incremental, server and client rendering each carry a different cost.',
      },
    ],
    finalHeadline: ['How often does your', 'storefront miss the cache?'],
  },
];
