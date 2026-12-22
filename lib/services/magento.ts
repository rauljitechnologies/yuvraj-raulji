import type { PlatformService } from '../platform-services';

/* ═══════════════════════════════════════════════════════════════
   MAGENTO
   Hub: /magento/, which owns the entity terms. These seven own the
   service terms, one each.
   ═══════════════════════════════════════════════════════════════ */

export const MAGENTO_SERVICES: readonly PlatformService[] = [
  /* ── 01 Consulting ──────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'consulting',
    label: 'Magento consulting',
    eyebrow: 'Yuvraj Raulji | Magento consulting',
    h1: ['Magento advice before', 'the build starts.'],
    lede:
      'Some Magento decisions are very hard to change once real orders are in the system: attribute sets, store scope, price scope, and which system owns stock. I help you make them carefully, and I will tell you if Magento is the wrong platform for you.',
    cta: 'Discuss a Magento decision',
    title: 'Magento Consulting Services | Yuvraj Raulji',
    description:
      'Magento 2 consulting from nine years of multi-store delivery: platform fit, data model decisions, architecture review, phasing and technical due diligence.',

    primaryKeyword: 'magento consulting services',
    secondaryKeywords: [
      'magento 2 consulting',
      'adobe commerce consulting',
      'magento architecture review',
      'magento technical due diligence',
    ],
    searchIntent: 'Commercial. A buyer deciding whether to commit to Magento, or already on it and unsure the foundation is right.',
    audience: 'Founders, heads of eCommerce and technology leads at the point of a platform or architecture decision.',
    purpose: 'Own the advisory query, and keep it out of the delivery pages below it.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'eCommerce Consultant', 'Yuvraj Raulji'],

    quickAnswer: {
      question: 'What is Magento consulting?',
      answer:
        'Magento consulting is independent advice on the decisions that are hard to undo: whether Magento suits your business, how the catalogue should be structured, which system owns stock and price, how many storefronts you need, and what to do first. Magento lets you design your own data model, so a mistake at the start costs more than it would on a hosted platform.',
      bestFor: [
        'Choosing between Magento, Adobe Commerce and a hosted platform',
        'Inheriting a Magento build nobody can explain',
        'Planning a second, third or fourth storefront',
        'Technical due diligence before an acquisition or an investment',
      ],
    },

    boundary: {
      body:
        'This page is about advice. If you have already decided to move a live store to Magento, see the migration page.',
      href: '/magento/migration/',
      label: 'Magento migration, for a store already committed to the move',
    },

    problems: [
      {
        symptom: 'Nobody can say whether Magento is the right platform',
        impact:
          'People choose by preference, or by whichever agency spoke last. Magento is wrong for many catalogues, and finding out after the build often means moving platform again.',
      },
      {
        symptom: 'The attribute set was designed in a hurry, two years ago',
        impact:
          'Every new product type needs a workaround and the filters stop making sense. It gets more expensive to fix with every product you add.',
      },
      {
        symptom: 'Two systems both think they own the price',
        impact:
          'Magento and the ERP show different prices, and your support team corrects them by hand. Nobody counts the hours.',
      },
      {
        symptom: 'The roadmap is a list of features with no order',
        impact:
          'Work gets done in the order people ask for it. A theme may be rebuilt before the store setup is settled, and then part of it has to be done again.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Understand the business',
        body:
          'How your pricing works, who approves what, and where you make your margin. The data model is built from these answers.',
      },
      {
        num: '02',
        title: 'Read the current state',
        body:
          'I go through the attribute sets, store setup, extensions, integrations and release process, and write down what I find.',
      },
      {
        num: '03',
        title: 'Check that Magento fits',
        body:
          'If a hosted platform would suit your catalogue better, I will say so.',
      },
      {
        num: '04',
        title: 'Design the data model',
        body:
          'Attribute sets, store scope, price scope and inventory, planned around your business. These come first because they are hard to change once you have orders.',
      },
      {
        num: '05',
        title: 'Put the work in order',
        body:
          'What to do first, what can wait and what not to build, with the reasons.',
      },
    ],

    capabilities: [
      {
        group: 'Platform decisions',
        items: ['Magento against hosted platforms', 'Magento 2 against Adobe Commerce', 'Build against buy', 'Headless against Luma'],
      },
      {
        group: 'Data model',
        items: ['Attribute set design', 'Store and website scope', 'Price and inventory scope', 'Category and taxonomy structure'],
      },
      {
        group: 'Review',
        items: ['Inherited build audit', 'Extension and customisation review', 'Integration boundary review', 'Technical due diligence'],
      },
      {
        group: 'Planning',
        items: ['Phasing and sequencing', 'Effort and risk shape', 'Team and ownership model', 'Second opinion on a proposal'],
      },
    ],

    outcomes: [
      {
        metric: '12+',
        label: 'Multi-store Magento 2 platforms delivered',
        body:
          'These platforms carried 500K+ SKUs and 1M+ monthly users. Their store and attribute setup is where the advice on this page comes from.',
        context:
          'From the employment record: multi-store Magento 2 delivery across B2B, B2C and marketplace models since 2018.',
      },
      {
        label: 'The decision not to build',
        body:
          'Sometimes my advice is to leave the project, or Magento, alone. You pay for the advice, so I have no reason to push you towards a build.',
      },
    ],
    outcomesNote:
      'Advice has no percentage attached to it, so I do not claim one. The figure above describes the platforms I have worked on, which is the experience the advice comes from.',

    faqs: [
      {
        q: 'What does a Magento consulting engagement actually produce?',
        a: 'A written review of where you are, a recommendation on each decision you need to make, and an order of work. If you took over the store from someone else, the review is often the first full description of the system you have had.',
      },
      {
        q: 'Is Magento worth it for a catalogue of a few hundred products?',
        a: 'Usually not. Magento is worth its running cost when your catalogue, pricing or approvals are complicated. A few hundred simple products in one store will be cheaper and easier to run on a hosted platform.',
      },
      {
        q: 'What is the difference between Magento 2 and Adobe Commerce?',
        a: 'They share the same core. Adobe Commerce adds B2B features, Page Builder, customer segments and Adobe support, for a licence fee linked to your revenue. For most businesses the question is whether the B2B features would save you building them yourself.',
      },
      {
        q: 'Can you review a proposal from another agency?',
        a: 'Yes, people often ask for this. I check whether the proposal covers the data model, whether the hard-to-change decisions come early, and what has been left out.',
      },
      {
        q: 'Do you take the build as well?',
        a: 'The advice is a separate service, and you are free to give the build to anyone. That is what allows me to recommend against Magento, or against the project.',
      },
    ],

    cases: ['marketplace', 'b2b-procurement'],
    casesNote:
      'Two Magento 2 projects where store setup and approval steps were the important decisions.',
    posts: ['shopify-plus-vs-magento2-2026', 'magento2-pwa-studio-headless'],

    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page: what Magento is for, and the situations it is the wrong choice for.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'eCommerce consulting, when the platform is still an open question',
        note: 'Platform-neutral advice, for a decision that has not narrowed to Magento yet.',
      },
      {
        href: '/magento/migration/',
        label: 'Moving a live store onto Magento 2',
        note: 'Once the decision is made, this is the shape of the work.',
      },
      {
        href: '/magento/integrations/',
        label: 'Magento ERP and CRM integration boundaries',
        note: 'The source-of-truth question, taken from decision to implementation.',
      },
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, the usual alternative',
        note: 'The other side of the comparison, written the same way.',
      },
      {
        href: '/headless-commerce/',
        label: 'Headless commerce, and when decoupling actually pays',
        note: 'Often the real question behind a Magento front-end rebuild.',
      },
      {
        href: '/services/magento-development/',
        label: 'Magento 2 development, once the decision is made',
        note: 'The build itself: custom modules, multi-store architecture and the B2B workflows.',
      },
      {
        href: '/services/adobe-commerce-development/',
        label: 'Adobe Commerce, if the licence is part of the question',
        note: 'What the paid tier adds over Open Source, which is the half of this decision nobody quotes.',
      },
    ],
    finalHeadline: ['Is Magento the right', 'answer for your catalogue?'],
  },

  /* ── 02 Migration ───────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'migration',
    label: 'Magento migration',
    eyebrow: 'Yuvraj Raulji | Magento migration',
    h1: ['Move onto Magento', 'without going offline.'],
    lede:
      'A move to Magento has four parts: rebuilding the catalogue, keeping your URLs, bringing over customers and orders, and staying open while it happens. The data transfer is usually fine. The mapping needs the most care.',
    cta: 'Discuss a Magento migration',
    title: 'Magento Migration Services | Yuvraj Raulji',
    description:
      'Magento 2 migration from Shopify, WooCommerce or a legacy platform: catalogue mapping, URL and SEO preservation, order history, and a phased cutover.',

    primaryKeyword: 'magento migration services',
    secondaryKeywords: [
      'migrate to magento 2',
      'magento data migration',
      'woocommerce to magento migration',
      'magento replatforming',
    ],
    searchIntent: 'Commercial. A business that has decided to move onto Magento and is looking for someone who has done it on a live store.',
    audience: 'eCommerce and technology leads responsible for a replatform that cannot lose traffic or orders.',
    purpose: 'Own the inbound replatforming query, distinct from a version upgrade.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'WooCommerce', 'Shopify', 'Technical SEO'],

    quickAnswer: {
      question: 'What does a Magento migration involve?',
      answer:
        'A Magento migration moves a live store from another platform to Magento 2 or Adobe Commerce. It means rebuilding the catalogue with Magento attribute sets, keeping URLs and redirects so rankings survive, moving customers and order history, and planning the switch so you keep trading. The catalogue and URL work take the most time and have the most effect on the result.',
      bestFor: [
        'Outgrowing a hosted platform on catalogue or pricing complexity',
        'Consolidating several storefronts onto one platform',
        'Moving off a legacy or unsupported system',
        'Adding B2B ordering to a business already trading B2C',
      ],
    },

    boundary: {
      body:
        'This page is about moving to Magento from another platform. Going from Magento 1 to Magento 2, or to a newer version, is covered on the upgrade page.',
      href: '/magento/upgrade/',
      label: 'Magento 2 upgrades, including Magento 1 to Magento 2',
    },

    problems: [
      {
        symptom: 'The catalogue does not fit the new model',
        impact:
          'Flat product data has to become attribute sets and configurable products. If it is copied across unchanged, it imports without errors but your team cannot manage it properly.',
      },
      {
        symptom: 'Search traffic drops after launch',
        impact:
          'URLs changed, some redirects were missed, and nobody tested the pages that were ranking.',
      },
      {
        symptom: 'Order history did not come across',
        impact:
          'Support cannot look up old orders, returns become difficult, and customer value reports start again from zero.',
      },
      {
        symptom: 'The cutover needs the shop closed',
        impact:
          'Closing the store costs sales, and doing everything in one night leaves no room for problems. Moving in stages takes more planning and carries less risk.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Map before moving',
        body:
          'Every field on the old platform gets a decision: where it goes in Magento, or that we leave it behind.',
      },
      {
        num: '02',
        title: 'Model the catalogue in Magento terms',
        body:
          'Attribute sets, product types, categories and prices, set up for how you sell today.',
      },
      {
        num: '03',
        title: 'Preserve the URLs',
        body:
          'Every page that ranks gets a redirect. Canonicals, filter URLs and the sitemap are settled at the same time.',
      },
      {
        num: '04',
        title: 'Move customers and orders',
        body:
          'Accounts, addresses, orders and any company credit terms. I check the values against the old system as well as the number of rows.',
      },
      {
        num: '05',
        title: 'Switch over in stages',
        body:
          'We rehearse with your full data and write down how to go back. Where possible, traffic moves across a part at a time.',
      },
    ],

    capabilities: [
      {
        group: 'Sources',
        items: ['WooCommerce', 'Shopify and Shopify Plus', 'Magento 1', 'Custom and legacy platforms'],
      },
      {
        group: 'Data',
        items: ['Catalogue and attributes', 'Customers and addresses', 'Order and invoice history', 'Media and digital assets'],
      },
      {
        group: 'Search preservation',
        items: ['Redirect mapping', 'Canonical strategy', 'Layered navigation URLs', 'Sitemap and crawl budget'],
      },
      {
        group: 'Cutover',
        items: ['Rehearsal on full data', 'Phased traffic move', 'Rollback plan', 'Post-launch reconciliation'],
      },
    ],

    outcomes: [
      {
        metric: '500K+',
        label: 'SKUs carried across multi-store catalogues',
        body:
          'With this many products, one badly mapped field can make a whole category unusable, so the mapping is checked carefully.',
        context:
          'From the employment record: multi-store Magento 2 platforms handling 500K+ SKUs and 1M+ monthly users.',
      },
      {
        label: 'Search visibility held through the move',
        body:
          'I judge a migration by search traffic in the eight weeks after launch. The store does not go live until the redirects are ready.',
      },
    ],
    outcomesNote:
      'I do not publish traffic figures from migrations, because they belong to the businesses I did the work for. The figure above shows the size of catalogue I have worked with. It is not a migration result.',

    faqs: [
      {
        q: 'How long does a Magento migration take?',
        a: 'It depends mostly on how tidy your data is. One store with clean data is much quicker than several stores with inconsistent attributes. I can give you a timeline after looking at the data.',
      },
      {
        q: 'Will the migration hurt our search rankings?',
        a: 'It can. To protect rankings, every ranking URL needs a direct redirect to its new page before launch, and filter pages need the right canonical settings. Some movement for a few weeks is normal even when this is done well.',
      },
      {
        q: 'Can we migrate without taking the store offline?',
        a: 'In most cases, yes. Your store keeps trading and only the final switch needs a short window. We rehearse the whole migration on a full copy first, so the real one follows steps that have already worked.',
      },
      {
        q: 'Does order history come across?',
        a: 'Yes. Customers, addresses, orders and invoices all move, along with company accounts and credit terms on B2B stores. I compare values with the old system to make sure they match.',
      },
      {
        q: 'Should we move to Magento or to Shopify Plus?',
        a: 'Choose Magento if your catalogue, pricing or approvals are complicated. Choose Shopify Plus if they are not, because it is quicker and easier to run. It is best to settle this before the migration starts.',
      },
    ],

    cases: ['marketplace', 'b2b-procurement'],
    casesNote: 'Two multi-store Magento 2 platforms with large, complex catalogues.',
    posts: ['shopify-plus-vs-magento2-2026', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/magento-shopify-migration/',
        label: 'Magento and Shopify compared, before the direction is settled',
        note: 'The decision itself, in both directions, including when neither move is the answer.',
      },
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page, including the catalogues Magento is the wrong answer for.',
      },
      {
        href: '/magento/upgrade/',
        label: 'Magento 2 upgrades, including Magento 1 to Magento 2',
        note: 'The other job people call a migration. Same platform, different version.',
      },
      {
        href: '/magento/consulting/',
        label: 'Deciding whether Magento is the right platform at all',
        note: 'Worth reading before committing to the move rather than after.',
      },
      {
        href: '/shopify/',
        label: 'Shopify and Shopify Plus, the usual alternative',
        note: 'The comparison most migrations are decided against.',
      },
      {
        href: '/woocommerce/',
        label: 'WooCommerce, and the point stores outgrow it',
        note: 'The most common platform people migrate onto Magento from.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'The Magento 2 technical SEO audit framework, written out',
        note: 'Redirects, canonicals and crawl budget, which is the half of a migration that fails quietly.',
      },
      {
        href: '/services/magento-development/',
        label: 'Magento 2 development, for the build that follows the move',
        note: 'The work that starts the day after the catalogue lands.',
      },
    ],
    finalHeadline: ['Planning a move', 'onto Magento?'],
  },

  /* ── 03 Upgrade ─────────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'upgrade',
    label: 'Magento upgrade',
    eyebrow: 'Yuvraj Raulji | Magento upgrade',
    h1: ['Upgrade Magento without', 'holding your breath.'],
    lede:
      'Many stores fall behind because the last upgrade was painful, so the next one keeps getting postponed. I break the work into smaller steps, clear out extensions you no longer need, and rehearse the upgrade before touching the live store.',
    cta: 'Discuss a Magento upgrade',
    /* Rewritten 19 Nov 2026 off the Search Console audit: this page sits at
       position 5.6 and takes no clicks. The title said what the page is and
       nothing about why to open it, and the thing a buyer deferring an
       upgrade is actually afraid of is the upgrade going wrong. */
    title: 'Magento 2 Upgrade Services | Rehearsed and Reversible',
    description:
      'Magento 2 version upgrades run as a rehearsed piece of work: extension compatibility settled first, regression tested on a copy, with a written rollback.',

    primaryKeyword: 'magento 2 upgrade services',
    secondaryKeywords: [
      'magento 1 to magento 2 upgrade',
      'magento version upgrade',
      'magento 2 upgrade cost',
      'adobe commerce upgrade',
    ],
    searchIntent: 'Commercial. A team already on Magento, behind on version, weighing the risk of moving.',
    audience: 'Technology leads and eCommerce managers carrying an ageing Magento platform they cannot take offline.',
    purpose: 'Own the version-change query so it never competes with inbound migration.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'PHP', 'Technology Consultant'],

    quickAnswer: {
      question: 'What is a Magento 2 upgrade?',
      answer:
        'A Magento 2 upgrade moves a store to a newer version. Changing the core version is usually straightforward. The time goes into extensions, custom code that changed core behaviour, and testing checkout and pricing. The whole upgrade should be rehearsed on a copy first. Moving from Magento 1 to Magento 2 is also called an upgrade, but in practice it is a rebuild.',
      bestFor: [
        'A platform two or more minor versions behind',
        'Security patches that cannot be applied cleanly',
        'A PHP version approaching end of life',
        'Magento 1 stores still trading',
      ],
    },

    boundary: {
      body:
        'This page is about staying on Magento and changing version. If you are coming from Shopify, WooCommerce or an older system, see the migration page.',
      href: '/magento/migration/',
      label: 'Magento migration, for a move from another platform',
    },

    problems: [
      {
        symptom: 'Security patches will not apply cleanly',
        impact:
          'A known security hole stays open because the patch clashes with custom code that nobody wants to touch.',
      },
      {
        symptom: 'Extensions block the version the business needs',
        impact:
          'Some extensions have no compatible release and one developer has disappeared. Each version you skip adds to the work.',
      },
      {
        symptom: 'The last upgrade broke checkout',
        impact:
          'Nobody wants to try again, so the store gets older. The usual cause is that checkout was not tested fully beforehand.',
      },
      {
        symptom: 'PHP is going out of support',
        impact:
          'Your host sets a date and the extension work has to be finished before it. Starting early gives you time to do it properly.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'List what is installed',
        body:
          'Every extension, core change and manual patch. The list is usually longer than people expect.',
      },
      {
        num: '02',
        title: 'Decide extension by extension',
        body:
          'Update it, replace it, or remove it because nobody uses it. Removing extensions often saves the most work.',
      },
      {
        num: '03',
        title: 'Rehearse on production data',
        body:
          'The full upgrade runs on a copy of your real catalogue and orders, so problems appear there first.',
      },
      {
        num: '04',
        title: 'Test everything that could break',
        body:
          'Checkout, pricing, tax, shipping, approvals and integrations. On B2B stores, pricing and approvals come first.',
      },
      {
        num: '05',
        title: 'Plan how to go back',
        body:
          'We write down what gets reversed, who does it and how long it takes, before the upgrade date.',
      },
    ],

    capabilities: [
      {
        group: 'Version moves',
        items: ['Magento 2.x to current', 'Magento 1 to Magento 2', 'Adobe Commerce upgrades', 'PHP and stack upgrades'],
      },
      {
        group: 'Compatibility',
        items: ['Extension audit', 'Core override review', 'Custom module remediation', 'Theme compatibility'],
      },
      {
        group: 'Assurance',
        items: ['Rehearsal environment', 'Checkout and pricing regression', 'Integration verification', 'Written rollback plan'],
      },
      {
        group: 'After',
        items: ['Security patch cadence', 'Upgrade schedule', 'Deployment pipeline', 'Handover to the internal team'],
      },
    ],

    outcomes: [
      {
        metric: '30%',
        label: 'Reduction in development cycle time',
        body:
          'This came from clear workflows and approval steps. The same structure makes upgrades easier, because so much of an upgrade is coordination.',
        context:
          'From the verified delivery record, while leading Magento 2 platform delivery.',
      },
      {
        label: 'The next upgrade is smaller',
        body:
          'With unused extensions gone, core files untouched and patches on a schedule, the next version is a much smaller job.',
      },
    ],
    outcomesNote:
      'I do not quote an upgrade time or cost here, because it depends on your extensions and custom code. I can give you a figure after I have seen the list.',

    faqs: [
      {
        q: 'How much does a Magento 2 upgrade cost?',
        a: 'The version change itself is fairly predictable. The cost depends on your extensions, your custom code and how much needs testing, so I give an estimate after listing them.',
      },
      {
        q: 'Is Magento 1 to Magento 2 an upgrade or a rebuild?',
        a: 'It is a rebuild. Your data moves across, but the theme, extensions and most custom modules do not. Plan it as a new Magento 2 store that starts with your existing data.',
      },
      {
        q: 'Can we skip several versions at once?',
        a: 'Often, yes. Testing is the expensive part, and skipping versions means doing it once. It depends on whether your extensions and PHP version are compatible, which we check first.',
      },
      {
        q: 'How often should Magento be upgraded?',
        a: 'Apply security patches when they are released, and plan version upgrades on a regular schedule. Stores that upgrade regularly find each one small.',
      },
      {
        q: 'What happens if the upgrade goes wrong on the night?',
        a: 'We go back to the previous version, using a plan that was written and rehearsed beforehand. The rehearsal uses a full-size copy of your data so that problems show up early.',
      },
    ],

    cases: ['marketplace'],
    casesNote: 'A multi-store Magento 2 catalogue, where extensions have a big effect on the cost of an upgrade.',
    posts: ['aws-magento2-server-setup', 'magento2-pwa-studio-headless'],

    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page, and the case for staying on Magento at all.',
      },
      {
        href: '/magento/migration/',
        label: 'Moving a live store onto Magento 2 from another platform',
        note: 'The other job called a migration. Different risks entirely.',
      },
      {
        href: '/magento/security/',
        label: 'Magento security patching and hardening',
        note: 'The reason most upgrades stop being optional.',
      },
      {
        href: '/magento/maintenance/',
        label: 'Magento support and maintenance, and the patch cadence',
        note: 'What keeps the next upgrade small.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento 2 performance and Core Web Vitals work',
        note: 'Often the first thing measured after an upgrade lands.',
      },
      {
        href: '/headless-commerce/',
        label: 'Headless commerce, and when decoupling actually pays',
        note: 'Sometimes the honest answer to a theme that will not survive the upgrade.',
      },
      {
        href: '/services/custom-module-development/',
        label: 'Custom modules written so an upgrade stays routine',
        note: 'Most of what makes an upgrade expensive is a core override somebody shipped years ago.',
      },
    ],
    finalHeadline: ['How far behind', 'is your platform?'],
  },

  /* ── 04 Performance ─────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'performance',
    label: 'Magento performance',
    eyebrow: 'Yuvraj Raulji | Magento performance',
    h1: ['Magento speed is a caching', 'problem before a front-end one.'],
    lede:
      'A slow Magento store usually has a problem behind the theme: the cache is being cleared too often, a database query is slow, or an index is out of date. I check those before anyone spends a month compressing images.',
    cta: 'Discuss Magento performance',
    title: 'Magento 2 Performance Optimization | Yuvraj Raulji',
    description:
      'Magento 2 performance: Varnish, Redis, full-page cache, database and index tuning, measured on field data. 60% improvement on a high-traffic B2B platform.',

    primaryKeyword: 'magento 2 performance optimization',
    secondaryKeywords: [
      'magento speed optimization',
      'magento core web vitals',
      'magento 2 slow',
      'magento caching',
    ],
    searchIntent: 'Commercial. A store already on Magento losing conversion or rankings to speed.',
    audience: 'eCommerce managers watching conversion fall, and technology leads watching time to first byte climb.',
    purpose: 'Own the Magento speed query with the caching-first argument the platform actually needs.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'Core Web Vitals', 'Technical SEO', 'CRO'],

    quickAnswer: {
      question: 'Why is Magento 2 slow, and what fixes it?',
      answer:
        'Magento 2 is usually slow because of the server and the data. Common causes are a full-page cache that is cleared too often, Redis or Varnish set up badly or missing, indexers that run on every save, and slow queries on a large catalogue. Fixing these improves the time to first byte, which affects every page. Images and JavaScript come after that.',
      bestFor: [
        'Time to first byte climbing under real traffic',
        'Core Web Vitals failing in field data while lab scores pass',
        'Large catalogues where indexing is a planning constraint',
        'Stores that got slower after a sale or a catalogue import',
      ],
    },

    problems: [
      {
        symptom: 'Tests look fine and customers still wait',
        impact:
          'Lighthouse passes on a fast connection while real visitors on phones get a slow page. Google uses the real visitor data.',
      },
      {
        symptom: 'The store slows down when it gets busy',
        impact:
          'It is quickest when nobody is using it. That points to caching or slow queries, and it hurts most during a campaign.',
      },
      {
        symptom: 'A single catalogue import slows the whole site',
        impact:
          'Each save triggers a reindex and clears the cache, so the team imports products at night to avoid it.',
      },
      {
        symptom: 'A slow checkout costs you orders',
        impact:
          'These customers have already decided to buy. It is the most valuable page to speed up and is often left until last.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Measure real visitors',
        body:
          'I look at real user data by device and page type, so we work on the pages that earn money.',
      },
      {
        num: '02',
        title: 'Start with the server',
        body:
          'Cache first, then queries and indexes, then the frontend. Doing it the other way round often means repeating the work.',
      },
      {
        num: '03',
        title: 'Stop the cache clearing too often',
        body:
          'Full-page cache, Varnish and Redis are set up together, with clear rules for what clears them.',
      },
      {
        num: '04',
        title: 'Tune the database and the indexers',
        body:
          'Slow queries, indexer settings and problems that only appear with a large catalogue.',
      },
      {
        num: '05',
        title: 'Then the frontend',
        body:
          'CDN, images, layout and loading order, followed by monitoring so the speed stays.',
      },
    ],

    capabilities: [
      {
        group: 'Caching',
        items: ['Varnish', 'Redis', 'Full-page cache', 'Invalidation strategy', 'CDN configuration'],
      },
      {
        group: 'Data layer',
        items: ['Query plan analysis', 'Indexer mode and scheduling', 'MySQL tuning', 'Elasticsearch and OpenSearch'],
      },
      {
        group: 'Infrastructure',
        items: ['AWS provisioning', 'PHP-FPM tuning', 'Nginx configuration', 'Cron and queue behaviour'],
      },
      {
        group: 'Front end',
        items: ['Core Web Vitals', 'Image pipeline', 'Critical path', 'Layout stability', 'Checkout speed'],
      },
    ],

    outcomes: [
      {
        metric: '60%',
        label: 'Improvement in site speed',
        body:
          'This came from caching, a CDN and database work on a high-traffic platform. The theme was not changed.',
        context:
          'From the verified delivery record: site speed improved by 60% through caching, CDN and database optimization.',
      },
      {
        label: 'Core Web Vitals from real visitors',
        body:
          'Measured on real devices for each type of page, which is the data Google uses.',
      },
    ],
    outcomesNote:
      'This figure comes from one platform. A store that already has Varnish and Redis set up well has less to gain, so please do not read it as a promise for yours.',

    faqs: [
      {
        q: 'Why is my Magento 2 store slow when the server looks idle?',
        a: 'Usually the cache is being cleared too often. Most requests then have to build the page from scratch, as if caching were off. We fix the rules that clear it.',
      },
      {
        q: 'Will a bigger server fix Magento performance?',
        a: 'It gives you some room and leaves the cause in place. If the problem is the cache, slow queries or indexing, you pay more each month for the same problem.',
      },
      {
        q: 'How do Core Web Vitals apply to Magento?',
        a: 'Google measures them on real visits, so I use that data and not one Lighthouse test. On Magento, server response usually has the biggest effect, so caching and queries matter more than image compression.',
      },
      {
        q: 'Does Magento performance work help SEO or conversion more?',
        a: 'It can help both. Speed plays a part in rankings, mostly when a store is very slow. The bigger effect is usually on sales, especially at checkout.',
      },
      {
        q: 'How long before the improvement shows up?',
        a: 'Server improvements show up straight away. Core Web Vitals reports take a few weeks because Google uses a rolling window. Any effect on sales tends to appear before an effect on rankings.',
      },
    ],

    cases: ['marketplace', 'b2b-procurement'],
    casesNote: 'Two platforms with catalogues large enough for indexing and database queries to decide the speed.',
    posts: ['magento2-seo-technical-audit', 'magento2-checkout-optimization', 'aws-magento2-server-setup'],

    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page, including what Magento costs to operate.',
      },
      {
        href: '/magento/maintenance/',
        label: 'Magento support and maintenance, which is what holds a speed gain',
        note: 'Performance work without monitoring erodes across two releases.',
      },
      {
        href: '/magento/upgrade/',
        label: 'Magento 2 upgrades, including Magento 1 to Magento 2',
        note: 'An ageing platform limits how far tuning can take you.',
      },
      {
        href: '/expertise/ecommerce-consulting/',
        label: 'Deciding which fix pays first, before any of them are scoped',
        note: 'Speed is rarely the only thing costing money, and rarely the most expensive.',
      },
      {
        href: '/insights/cro-double-conversion/',
        label: 'The CRO frameworks behind a faster checkout',
        note: 'The commercial half of a performance engagement, written out.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'The Magento 2 technical SEO audit framework, written out',
        note: 'Its third phase is Core Web Vitals, which is this page measured from the crawler side.',
      },
      {
        href: '/headless-commerce/',
        label: 'Headless commerce, and when decoupling actually pays',
        note: 'Sometimes proposed as a speed fix. Often it is not one.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Performance optimisation as its own engagement',
        note: 'The same work on any platform, and it starts with measurement rather than a checklist.',
      },
    ],
    finalHeadline: ['Where is your store', 'actually losing time?'],
  },

  /* ── 05 Maintenance ─────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'maintenance',
    label: 'Magento maintenance',
    eyebrow: 'Yuvraj Raulji | Magento maintenance',
    h1: ['Keep the platform boring,', 'on purpose.'],
    lede:
      'Good Magento maintenance keeps small problems small. Patches go in on time, more than one person can deploy, and monitoring picks up a failure before your customers do.',
    cta: 'Discuss ongoing Magento support',
    title: 'Magento Support and Maintenance | Yuvraj Raulji',
    description:
      'Ongoing Magento 2 support and maintenance: patch cadence, monitoring, deployment pipeline and the version schedule that keeps every upgrade small.',

    primaryKeyword: 'magento support and maintenance',
    secondaryKeywords: [
      'magento 2 maintenance services',
      'magento retainer',
      'magento support services',
      'magento managed support',
    ],
    searchIntent: 'Commercial. A business that has a Magento platform and no reliable ownership of it.',
    audience: 'Operators without an in-house Magento team, and teams that have one but no release discipline.',
    purpose: 'Own the ongoing-support query, distinct from the one-off performance and security engagements.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'AWS', 'Technology Consultant'],

    quickAnswer: {
      question: 'What does Magento maintenance cover?',
      answer:
        'Magento maintenance covers security patches, keeping the version close to current, monitoring, a deployment process your whole team can use, and keeping speed and integrations stable after each release. When it is done well, you have very few incidents to talk about.',
      bestFor: [
        'A platform with no in-house Magento ownership',
        'Teams whose deploys depend on one person',
        'Stores where patches are applied late or not at all',
        'Businesses that want the upgrade to stay routine',
      ],
    },

    problems: [
      {
        symptom: 'Only one person can deploy',
        impact:
          'Releases stop when that person is on holiday, and the steps are not written down anywhere.',
      },
      {
        symptom: 'Patches are late or missed',
        impact:
          'The store stays exposed for longer, and each patch you skip makes the next one harder.',
      },
      {
        symptom: 'Customers report problems first',
        impact:
          'A scheduled job or integration stops, and nobody knows until an order fails to arrive.',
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
          'Versions, patches, extensions, releases, monitoring, and who knows how it all works.',
      },
      {
        num: '02',
        title: 'Make deployment repeatable',
        body:
          'A release process that anyone on your team can run, with the same steps for staging and live.',
      },
      {
        num: '03',
        title: 'Set a patch schedule',
        body:
          'Security patches go in on a fixed schedule and upgrades are planned in the calendar.',
      },
      {
        num: '04',
        title: 'Watch the parts that fail',
        body:
          'Scheduled jobs, queues, integrations, indexes, cache and checkout errors, as well as uptime.',
      },
      {
        num: '05',
        title: 'Leave your team in control',
        body:
          'You get documentation and training, so your team can take over if you want to.',
      },
    ],

    capabilities: [
      {
        group: 'Release',
        items: ['Deployment pipeline', 'Staging parity', 'Release checklist', 'Rollback path'],
      },
      {
        group: 'Patching',
        items: ['Security patch cadence', 'Version schedule', 'Extension updates', 'PHP and stack currency'],
      },
      {
        group: 'Monitoring',
        items: ['Cron and queue health', 'Integration boundaries', 'Indexer state', 'Cache hit rate', 'Checkout errors'],
      },
      {
        group: 'Hosting',
        items: ['AWS provisioning', 'Backup and restore testing', 'Log and alert routing', 'Capacity review'],
      },
    ],

    outcomes: [
      {
        metric: '30%',
        label: 'Reduction in development cycle time',
        body:
          'This came from clear workflows and approval steps. A good release process helps with every change you make.',
        context:
          'From the verified delivery record, while leading Magento 2 platform delivery.',
      },
      {
        label: 'Fewer incidents, and shorter ones',
        body:
          'Queues and scheduled jobs usually show signs of trouble before customers notice, so monitoring them gives us time to act.',
      },
    ],
    outcomesNote:
      'I do not publish an uptime figure or response time here. Those depend on your hosting and the cover we agree, and they belong in the contract.',

    faqs: [
      {
        q: 'What is included in Magento maintenance?',
        a: 'Security patches, planning upgrades, managing releases, monitoring, and keeping speed and integrations steady. New features are normally separate, so that patching does not get pushed back.',
      },
      {
        q: 'How often should Magento security patches be applied?',
        a: 'As soon as they are released. Security releases explain the problem in enough detail for attackers to use it, so waiting for a quarterly batch leaves you exposed.',
      },
      {
        q: 'Do we need a retainer if we already have developers?',
        a: 'Maybe not. Teams with their own developers often need a better release process, a patch schedule and monitoring. I can set those up and hand them over.',
      },
      {
        q: 'What is the difference between maintenance and support?',
        a: 'Support fixes things after they break. Maintenance means patching, upgrading and monitoring so that fewer things break. Most stores need some of both.',
      },
      {
        q: 'Can maintenance cover hosting as well?',
        a: 'Yes, if you are on AWS or something similar. With Magento it makes sense to look after both, because caching, scheduled jobs and queues depend on the server and the application.',
      },
    ],

    cases: ['b2b-procurement', 'marketplace'],
    casesNote: 'Two platforms where a stopped queue or scheduled job would hold up orders.',
    posts: ['aws-magento2-server-setup', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page, including the operating burden Magento asks you to own.',
      },
      {
        href: '/magento/security/',
        label: 'Magento security patching and hardening',
        note: 'The half of maintenance with a deadline attached.',
      },
      {
        href: '/magento/upgrade/',
        label: 'Magento 2 upgrades, including Magento 1 to Magento 2',
        note: 'What a patch cadence exists to keep small.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento 2 performance and Core Web Vitals work',
        note: 'The gain that erodes without something watching it.',
      },
      {
        href: '/magento/integrations/',
        label: 'Magento ERP and CRM integration boundaries',
        note: 'The boundary that fails quietly, and so needs monitoring most.',
      },
      {
        href: '/wordpress/',
        label: 'WordPress builds, hardening and production hosting',
        note: 'The same discipline applied to the content side of a stack.',
      },
      {
        href: '/services/ecommerce-maintenance/',
        label: 'Maintenance and support across platforms',
        note: 'The same ownership written platform-neutral, including what sits outside the retainer.',
      },
    ],
    finalHeadline: ['Who owns your', 'Magento platform?'],
  },

  /* ── 06 Security ────────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'security',
    label: 'Magento security',
    eyebrow: 'Yuvraj Raulji | Magento security',
    h1: ['Magento security is a', 'patching habit, mostly.'],
    lede:
      'Most hacked Magento stores were running a known problem that already had a patch. Attackers scan for those automatically. Staying patched, limiting admin access and knowing what your extensions can do removes most of the risk.',
    cta: 'Discuss a Magento security review',
    title: 'Magento Security and Hardening | Yuvraj Raulji',
    description:
      'Magento 2 security work: patch cadence, admin and access hardening, extension risk review, and the monitoring that catches a checkout change early.',

    primaryKeyword: 'magento security',
    secondaryKeywords: [
      'magento 2 security patches',
      'magento hardening',
      'magento security audit',
      'magento vulnerability',
    ],
    searchIntent: 'Commercial and informational. A team worried about exposure, or one that has just had a scare.',
    audience: 'Technology leads accountable for a store that takes payments, and operators carrying compliance obligations.',
    purpose: 'Own the Magento security query without overlapping the maintenance retainer page.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'Technology Consultant'],

    problems: [
      {
        symptom: 'The platform is behind on security releases',
        impact:
          'Security releases describe the problem publicly, so every week without the patch is a week when attackers know about it.',
      },
      {
        symptom: 'Too many people have admin access',
        impact:
          'Old accounts, shared logins, no two-factor and an easy-to-guess admin address. This is a common way in, and cheap to fix.',
      },
      {
        symptom: 'Nobody knows what the extensions can reach',
        impact:
          'Extensions can access everything in your store, and older stores often have one whose developer no longer exists.',
      },
      {
        symptom: 'Nobody would notice a change to checkout',
        impact:
          'Card-skimming code is made to be hard to spot. Without monitoring, the first sign may be a call from your payment provider.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Check your current risk',
        body:
          'Versions, missing patches, admin accounts, extensions and custom code near the payment step, listed by how serious each one is.',
      },
      {
        num: '02',
        title: 'Apply missing patches',
        body:
          'If a patch clashes with custom code, I fix the custom code so the patch can go in.',
      },
      {
        num: '03',
        title: 'Tighten admin access',
        body:
          'Two-factor for everyone, unused accounts removed, a different admin address and separate permissions for each role.',
      },
      {
        num: '04',
        title: 'Review the extensions',
        body:
          'Which are used, which are still supported and which can go. Removing one also removes its risk.',
      },
      {
        num: '05',
        title: 'Monitor for change',
        body:
          'File monitoring, checkout content rules, admin logs and alerts that reach a person, so a change is noticed quickly.',
      },
    ],

    capabilities: [
      {
        group: 'Patching',
        items: ['Security release assessment', 'Patch application', 'Customisation conflict resolution', 'Cadence and ownership'],
      },
      {
        group: 'Access',
        items: ['Two-factor enforcement', 'Admin account review', 'Role separation', 'Admin path and session policy'],
      },
      {
        group: 'Supply chain',
        items: ['Extension inventory', 'Abandoned extension identification', 'Removal and replacement', 'Custom code review'],
      },
      {
        group: 'Detection',
        items: ['File integrity monitoring', 'Content security policy', 'Admin action logging', 'Alert routing'],
      },
    ],

    outcomes: [
      {
        label: 'Patches up to date, and kept that way',
        body:
          'The clearest measure is how far your store is behind the latest security release, and whether it stays close.',
      },
      {
        label: 'Less code to worry about',
        body:
          'Every extension we remove is one that can no longer be attacked. On older stores this can make a big difference.',
      },
    ],
    outcomesNote:
      'I do not publish security results for client stores, and I make no claims about breaches prevented, because nobody can measure that.',

    faqs: [
      {
        q: 'How do Magento stores actually get compromised?',
        a: 'Mostly through known problems that already had a patch, weak admin access and third-party extensions. Attacks on custom code are much rarer. That is why patching and access control come first.',
      },
      {
        q: 'What is a Magento security audit?',
        a: 'A check of missing patches, admin access, extensions, custom code near payments, and whether you would notice an unexpected change. You get a list in order of risk, showing which items are quick to fix.',
      },
      {
        q: 'Is Adobe Commerce more secure than Magento Open Source?',
        a: 'They share the same core and get the same security releases, so neither is safe if patches are missed. The licence adds Adobe support, but someone still has to apply the patches.',
      },
      {
        q: 'Do we need a web application firewall?',
        a: 'It helps by blocking many automated scans, and it gives you time. You still need to apply the patches.',
      },
      {
        q: 'We think we have been compromised. What first?',
        a: 'Keep the evidence before you change anything, because cleaning up too fast hides how they got in. Then contain it, tell your payment provider if checkout is affected, and find the cause so that it does not happen again.',
      },
    ],

    quickAnswer: {
      question: 'What does Magento security work involve?',
      answer:
        'Magento security work means applying security releases quickly, protecting admin access, checking what third-party extensions can reach, and noticing unexpected changes to the checkout. Security releases tell attackers about the problem as well as store owners, so applying patches on time matters more than any single tool.',
      bestFor: [
        'Platforms behind on security releases',
        'Stores taking payments with no integrity monitoring',
        'Inherited builds with an unreviewed extension list',
        'Businesses facing a compliance or customer security review',
      ],
    },

    cases: ['b2b-procurement'],
    casesNote: 'A platform with approvals and credit terms, where admin access has to be controlled carefully.',
    posts: ['aws-magento2-server-setup'],

    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page, including the operating burden that comes with self-hosting.',
      },
      {
        href: '/magento/maintenance/',
        label: 'Magento support and maintenance, and the patch cadence',
        note: 'Where a one-off security review becomes a habit.',
      },
      {
        href: '/magento/upgrade/',
        label: 'Magento 2 upgrades, including Magento 1 to Magento 2',
        note: 'The usual reason a patch will not apply cleanly.',
      },
      {
        href: '/magento/integrations/',
        label: 'Magento ERP and CRM integration boundaries',
        note: 'Credentials and access across a system boundary, treated deliberately.',
      },
      {
        href: '/wordpress/',
        label: 'WordPress builds, hardening and production hosting',
        note: 'The same argument on the platform where it is ignored most often.',
      },
      {
        href: '/magento/consulting/',
        label: 'Reading an inherited Magento build you did not commission',
        note: 'Most unreviewed extension lists arrive with a platform nobody documented.',
      },
      {
        href: '/services/ecommerce-maintenance/',
        label: 'Ongoing maintenance, which is where patching actually lives',
        note: 'A patch applied once is a task. Staying patched is a retainer.',
      },
    ],
    finalHeadline: ['How far behind', 'are your patches?'],
  },

  /* ── 07 Integrations ────────────────────────────────────────── */
  {
    platform: 'magento',
    slug: 'integrations',
    label: 'Magento integrations',
    eyebrow: 'Yuvraj Raulji | Magento integrations',
    h1: ['Name the system of record,', 'then build the boundary.'],
    lede:
      'Many integration problems come down to one question: when two systems disagree, which one is right? We answer that for every field first. After that, the connection can be tested and trusted.',
    cta: 'Discuss a Magento integration',
    title: 'Magento ERP and CRM Integration | Yuvraj Raulji',
    description:
      'Magento 2 ERP, PIM, CRM and OMS integration: explicit contract per field, REST and GraphQL APIs, queues and reconciliation. 90% of B2B approvals automated.',

    primaryKeyword: 'magento erp integration',
    secondaryKeywords: [
      'magento api integration',
      'magento crm integration',
      'magento 2 integration services',
      'magento pim integration',
    ],
    searchIntent: 'Commercial. A business whose Magento store has to agree with the systems behind it.',
    audience: 'Operations and technology leads where stock, price or order data crosses a system boundary.',
    purpose: 'Own the integration query, and carry the B2B workflow automation record.',
    entities: ['Magento', 'Magento 2', 'Adobe Commerce', 'GraphQL', 'AI Automation', 'Digital Transformation'],

    quickAnswer: {
      question: 'How does Magento integrate with an ERP?',
      answer:
        'Magento connects to an ERP, PIM, CRM or OMS through its REST and GraphQL APIs, usually with a message queue in between so one system can be offline without stopping the other. To make it reliable, you need to agree who owns each field, how often it syncs, what happens when a message fails, and how differences are found and corrected.',
      bestFor: [
        'ERP as the system of record for stock and price',
        'B2B ordering with quotes, contracts and approvals',
        'PIM-driven catalogues at scale',
        'Order and fulfilment flows spanning several systems',
      ],
    },

    problems: [
      {
        symptom: 'Stock is wrong often enough that people check manually',
        impact:
          'You get oversells and cancellations, and staff check stock by hand because they do not trust the system.',
      },
      {
        symptom: 'A small change breaks the sync',
        impact:
          'The scripts depend on exact field names, so nobody dares to change either system.',
      },
      {
        symptom: 'B2B orders wait for people',
        impact:
          'Quotes, special prices and approvals go through email and spreadsheets, and your customer sees a slow supplier.',
      },
      {
        symptom: 'Nobody can say which system is right',
        impact:
          'Magento and the ERP show different prices, and someone has to decide each time.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Decide who owns each field',
        body:
          'Stock may belong to the ERP, product text to the PIM and sale prices to Magento. We write it down field by field.',
      },
      {
        num: '02',
        title: 'Agree the rules',
        body:
          'Which fields move, in which direction, how often, and what happens after a failure. This makes the connection testable.',
      },
      {
        num: '03',
        title: 'Put a queue in between',
        body:
          'Orders keep coming in when the ERP is offline, and are sent when it returns.',
      },
      {
        num: '04',
        title: 'Build the approval steps',
        body:
          'Approvals, quotes and company accounts live inside Magento, so you can report on them and change them.',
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
        items: ['ERP', 'PIM', 'CRM', 'OMS and fulfilment', 'Payment gateways', 'Marketing and engagement platforms'],
      },
      {
        group: 'Interfaces',
        items: ['Magento REST API', 'GraphQL', 'Message queues', 'Webhooks', 'Bulk and async endpoints'],
      },
      {
        group: 'B2B workflow',
        items: ['Quotes and negotiation', 'Approval chains', 'Company accounts', 'Contract pricing', 'Requisition lists'],
      },
      {
        group: 'Assurance',
        items: ['Per-field contract', 'Failure handling and retry', 'Reconciliation jobs', 'Drift alerting'],
      },
    ],

    outcomes: [
      {
        metric: '90%',
        label: 'Of B2B order and quote processing automated',
        body:
          'Approval steps for development, B2B orders, quotes and vendor management were built into Magento, with fixed rules and no AI.',
        context:
          'From the verified delivery record on a B2B procurement platform: approximately 90% of B2B order and quote processes automated.',
      },
      {
        metric: '40%',
        label: 'Cut in approval cycle time',
        body:
          'From the same project. B2B customers notice the time spent waiting for approval more than the speed of a page.',
        context:
          'From the same B2B procurement platform, measured against the approval process it replaced.',
      },
    ],
    outcomesNote:
      'Both figures come from one B2B procurement platform and compare it with the process it replaced. If part of your approval process is already automated, expect a smaller change.',

    faqs: [
      {
        q: 'How do you decide which system owns a field?',
        a: 'I ask where the information is created and who is responsible for it. The warehouse creates stock figures, so stock usually belongs to the ERP. If two systems disagree, whose number would you act on?',
      },
      {
        q: 'Should Magento integrations be real time?',
        a: 'Only some of it. Stock should be close to real time to avoid overselling. Product text can sync on a schedule and orders can wait in a queue. Making everything instant costs more and ties the store to the ERP.',
      },
      {
        q: 'What happens when the ERP is down?',
        a: 'With a queue, your store keeps selling and the orders are sent when the ERP is back. Without one, ERP maintenance can stop your store.',
      },
      {
        q: 'Can AI help with integration work?',
        a: 'It can help find differences between systems and draft missing product details. I would not let it change values by itself, because one wrong correction can spread.',
      },
      {
        q: 'Does Magento need Adobe Commerce for B2B?',
        a: 'Not always. Adobe Commerce includes company accounts, requisition lists and quotes. You can also build these on Open Source. Compare the licence fee with the cost of building and maintaining them.',
      },
    ],

    cases: ['b2b-procurement', 'marketplace'],
    casesNote: 'The approval and quote figures on this page come from the procurement platform.',
    posts: ['ai-ecommerce-revenue-2026', 'shopify-plus-vs-magento2-2026'],

    related: [
      {
        href: '/magento/',
        label: 'Magento 2 and Adobe Commerce, and where the platform stops',
        note: 'The parent page, including why the workflow layer is what you are paying for.',
      },
      {
        href: '/ai-automation/',
        label: 'AI automation for quotes, approvals and reconciliation',
        note: 'Where the workflow above meets retrieval and agents, with human checkpoints.',
      },
      {
        href: '/digital-transformation/',
        label: 'Modernising legacy stacks into API-first systems',
        note: 'The same boundary argument, applied across the business rather than one platform.',
      },
      {
        href: '/magento/migration/',
        label: 'Moving a live store onto Magento 2 from another platform',
        note: 'Integration contracts are cheapest to define during a migration.',
      },
      {
        href: '/magento/maintenance/',
        label: 'Magento support and maintenance, and boundary monitoring',
        note: 'An integration that is not monitored fails quietly by design.',
      },
      {
        href: '/headless-commerce/',
        label: 'Headless commerce on Next.js, GraphQL and the Storefront API',
        note: 'The same APIs, pointed at the storefront instead of the back office.',
      },
      {
        href: '/services/erp-crm-integration/',
        label: 'ERP and CRM integration, taken system by system',
        note: 'Field ownership, queues, and what happens while the ERP is unavailable.',
      },
      {
        href: '/services/workflow-automation/',
        label: 'Automating the process once the systems are connected',
        note: 'The step after integration, and the four conditions that have to be true before it pays.',
      },
    ],
    finalHeadline: ['Which system is right', 'when they disagree?'],
  },
];
