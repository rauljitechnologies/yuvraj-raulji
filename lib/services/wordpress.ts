import type { PlatformService } from '../platform-services';

/* ═══════════════════════════════════════════════════════════════
   WORDPRESS
   Hub: /wordpress/. Five services, each the site-side counterpart of
   a WooCommerce page, and each carrying a boundary that says so.

   The line, stated once in lib/services/woocommerce.ts and held here:

     WordPress pages are about **the site**: content model, editorial
     workflow, templates, hosting, security and the non-commerce
     stack. The reader publishes things.

     WooCommerce pages are about **the store**: catalogue, cart and
     checkout, orders, payments and the commerce plugin layer. The
     reader sells things.

   Where a subject belongs to both, it is written once on the side
   that owns it and linked from the other. Page caching, hosting and
   core security are WordPress. Cart fragments, checkout testing and
   the commerce plugin stack are WooCommerce. Neither page repeats the
   other's argument, and each names the other in visible copy so a
   search engine has the same distinction the reader does.

   No percentage appears anywhere in this file. The hub says why: none
   of the six builds on the work record is published as a WordPress
   case. The record is real and sits in the service and infrastructure
   record, including custom builds, bespoke themes, plugin development
   and production provisioning on AWS EC2, RDS and S3 with Nginx.
   ═══════════════════════════════════════════════════════════════ */

export const WORDPRESS_SERVICES: readonly PlatformService[] = [
  /* ── 01 Consulting ──────────────────────────────────────────── */
  {
    platform: 'wordpress',
    slug: 'consulting',
    label: 'WordPress consulting',
    eyebrow: 'Yuvraj Raulji | WordPress consulting',
    h1: ['WordPress is easy to start,', 'and easy to start badly.'],
    lede:
      'A well-planned WordPress site is affordable and easy to publish on. A site that grew without a plan ends up slow, risky to update and hard to redesign. I help you see which one you have and what to do about it.',
    cta: 'Discuss a WordPress decision',
    title: 'WordPress Consulting Services | Yuvraj Raulji',
    description:
      'WordPress consulting: content modelling, theme and block architecture, plugin strategy, hosting and an honest read on custom against off-the-shelf.',

    primaryKeyword: 'wordpress consulting services',
    secondaryKeywords: [
      'wordpress consultant',
      'wordpress architecture review',
      'wordpress content modelling',
      'wordpress technical audit',
    ],
    searchIntent: 'Commercial. An organization whose WordPress site has become harder to change than it should be.',
    audience: 'Marketing and technology leads responsible for a site that publishes, and for the team that has to run it.',
    purpose: 'Own the WordPress advisory query, and keep it clear of WooCommerce consulting.',
    entities: ['WordPress', 'WooCommerce', 'Technology Consultant', 'Yuvraj Raulji'],

    quickAnswer: {
      question: 'What does a WordPress consultant do?',
      answer:
        'WordPress consulting is advice on how your site is put together: how content is organized, whether the theme should use blocks, which plugins you need, how hosting and caching are set up, and when a custom plugin makes sense. The content structure matters most, because the design, search and reuse of your content all depend on it.',
      bestFor: [
        'A site that has become slow to change',
        'Content trapped in page builders nobody can restructure',
        'Deciding between a rebuild and a rescue',
        'Planning a site that has to last five years',
      ],
    },

    boundary: {
      body:
        'This page is about your website: content, templates, plugins and hosting. If your question is about products or checkout, see WooCommerce consulting.',
      href: '/woocommerce/consulting/',
      label: 'WooCommerce consulting, for your store',
    },

    problems: [
      {
        symptom: 'Everything is a page',
        impact:
          'Nothing can be listed, filtered or reused, so each new need means building pages by hand.',
      },
      {
        symptom: 'The page builder holds everything',
        impact:
          'Content, layout and styling are stored together, so a redesign means entering the content again.',
      },
      {
        symptom: 'Dozens of plugins that nobody planned',
        impact:
          'Features overlap, some authors have gone, and updates are put off because nobody knows what will break.',
      },
      {
        symptom: 'Nobody can say whether to rebuild or rescue',
        impact:
          'If the content structure is the problem, a new design will leave you with the same problem.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Start with what you publish',
        body:
          'Who writes, how often, what types of content, and what needs to be reused.',
      },
      {
        num: '02',
        title: 'Organize the content',
        body:
          'Post types, categories, fields and blocks. Templates, search and any future redesign depend on it.',
      },
      {
        num: '03',
        title: 'Review the plugins',
        body:
          'Which you need, which overlap, which are abandoned and which nobody uses.',
      },
      {
        num: '04',
        title: 'Decide what to build and what to buy',
        body:
          'Buy for common needs. Build only what is specific to you.',
      },
      {
        num: '05',
        title: 'Answer rebuild or repair',
        body:
          'With the reasons. A repair is often possible and costs much less.',
      },
    ],

    capabilities: [
      {
        group: 'Content architecture',
        items: ['Post types and taxonomies', 'Custom fields', 'Block and pattern design', 'Reuse and listing strategy'],
      },
      {
        group: 'Build decisions',
        items: ['Block theme against classic', 'Page builder exit', 'Custom plugin against off-the-shelf', 'Multisite fit'],
      },
      {
        group: 'Review',
        items: ['Plugin stack audit', 'Theme and template review', 'Hosting and caching read', 'Rebuild or rescue assessment'],
      },
      {
        group: 'Planning',
        items: ['Phasing and sequencing', 'Editorial workflow design', 'Ownership model', 'Second opinion on a proposal'],
      },
    ],

    outcomes: [
      {
        label: 'Content you can reuse',
        body:
          'With a clear structure you can list it, search it and redesign the site without entering it again.',
      },
      {
        label: 'A repair when that is enough',
        body:
          'Many sites need better structure, fewer plugins and proper caching. That costs far less than a rebuild.',
      },
    ],
    outcomesNote:
      'My WordPress experience includes custom builds, themes, plugins and hosting on AWS. The six case studies on this site are from other platforms, so ask me about this work on the call.',

    faqs: [
      {
        q: 'Should we use a page builder?',
        a: 'They are fine for a small site with one or two editors. For a larger site, they lock content and design together, so a redesign means redoing every page. Native blocks with ready-made patterns give you most of the freedom without that.',
      },
      {
        q: 'How many plugins should a WordPress site have?',
        a: 'There is no fixed number. Thirty good plugins can be healthier than twelve where two overlap and one is abandoned. Ask which ones nobody would miss.',
      },
      {
        q: 'Should we rebuild or fix what we have?',
        a: 'Repair it if the content is well organized and the problems are speed, plugins or templates. Rebuild if the content is stuck in a structure that cannot be changed.',
      },
      {
        q: 'Is WordPress still a serious choice?',
        a: 'Yes, for content sites and publishing. Its poor reputation comes from sites that were put together badly. Planned well, it can run large publications, and it can be used headless too.',
      },
      {
        q: 'Do we need custom development or will plugins do?',
        a: 'Use plugins for common needs and custom code for the things that are specific to your organization. Problems start when a plugin is forced to do something it was not made for.',
      },
    ],

    cases: ['manufacturing'],
    casesNote: 'A content-led brand site, built to be found and to bring in enquiries.',
    posts: ['magento2-seo-technical-audit', 'cro-double-conversion'],

    related: [
      {
        href: '/wordpress/',
        label: 'WordPress builds, performance and infrastructure',
        note: 'The parent page: what WordPress does well, and how it goes wrong.',
      },
      {
        href: '/woocommerce/consulting/',
        label: 'WooCommerce consulting, for your store',
        note: 'Catalogue, checkout and the commerce plugin layer.',
      },
      {
        href: '/wordpress/optimization/',
        label: 'WordPress speed work, if the symptom is performance',
        note: 'Often cheaper than the rebuild it gets mistaken for.',
      },
      {
        href: '/digital-transformation/',
        label: 'Modernizing a legacy stack into API-first systems',
        note: 'When the site is one part of a larger technology problem.',
      },
      {
        href: '/headless-commerce/consulting/',
        label: 'Testing whether a decoupled front end would pay',
        note: 'WordPress runs headless well, and rarely needs to.',
      },
      {
        href: '/ai-search/',
        label: 'AI search and being cited by answer engines',
        note: 'What a real content model makes possible, and a page builder does not.',
      },
      {
        href: '/services/custom-module-development/',
        label: 'Plugins built against the documented extension points',
        note: 'Regular updates that stay small.',
      },
      {
        href: '/wordpress/migration/',
        label: 'WordPress migration',
        note: 'If the answer is to move the site and keep its content.',
      },
    ],
    finalHeadline: ['Rebuild, or fix', 'what is already there?'],
  },

  /* ── 02 Migration ───────────────────────────────────────────── */
  {
    platform: 'wordpress',
    slug: 'migration',
    label: 'WordPress migration',
    eyebrow: 'Yuvraj Raulji | WordPress migration',
    h1: ['WordPress migration', 'that keeps the archive.'],
    lede:
      'Copying a WordPress site to a new host is quick. The risks are in the URLs, the existing redirects, the images inside your posts, and content that arrives in a form you cannot edit properly. I plan for those first.',
    cta: 'Discuss a WordPress migration',
    title: 'WordPress Migration Services | Yuvraj Raulji',
    description:
      'WordPress migrations done safely: host and domain moves, CMS platform changes, URL and redirect preservation, media library integrity and cutover.',

    primaryKeyword: 'wordpress migration services',
    secondaryKeywords: [
      'wordpress site migration',
      'migrate to wordpress',
      'wordpress host migration',
      'wordpress domain change',
    ],
    searchIntent: 'Commercial. An organization moving a WordPress site between hosts, domains or platforms.',
    audience: 'Marketing and technology leads for whom the content archive is the asset at risk.',
    purpose: 'Own the WordPress site-move query, distinct from a WooCommerce store move.',
    entities: ['WordPress', 'WooCommerce', 'Technical SEO'],

    quickAnswer: {
      question: 'What is involved in a WordPress migration?',
      answer:
        'A WordPress migration moves a site to a new host, a new domain, or from another CMS to WordPress. Files and the database copy across easily. The risks are changed URLs, lost redirects, images linked to the old address, and content from another CMS arriving as one block of code when it should be proper posts and fields.',
      bestFor: [
        'Moving off hosting that has become the constraint',
        'A domain or brand change with an archive to protect',
        'Coming onto WordPress from another CMS',
        'Consolidating several sites into one install',
      ],
    },

    boundary: {
      body:
        'This page is about moving your website: files, database, content, images, hosting and domain. If you also have a WooCommerce store, its orders and customers need a separate plan.',
      href: '/woocommerce/migration/',
      label: 'WooCommerce migration, for the store data',
    },

    problems: [
      {
        symptom: 'The existing redirects are lost in the move',
        impact:
          'They sit in a plugin or a server file that nobody listed, and links that used to work now break.',
      },
      {
        symptom: 'Image links point to the old address',
        impact:
          'A simple find-and-replace can damage stored settings, and broken images appear where nobody looks.',
      },
      {
        symptom: 'Content arrives as one block of code',
        impact:
          'It has moved, but you cannot list it, filter it or edit it properly.',
      },
      {
        symptom: 'Nobody rehearsed the move',
        impact:
          'The first attempt is on the live site, so any problem happens in front of your visitors.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'List everything, including redirects',
        body:
          'Content, images, users, plugins, scheduled tasks and every existing redirect.',
      },
      {
        num: '02',
        title: 'Decide how content will be stored',
        body:
          'If you are coming from another CMS, we choose what becomes a post, a category, a field or a block.',
      },
      {
        num: '03',
        title: 'Handle URLs and images safely',
        body:
          'Links are replaced without damaging stored data, redirects are added where addresses change, and images are checked inside posts.',
      },
      {
        num: '04',
        title: 'Rehearse on real data',
        body:
          'The whole move is tried on a copy of your live database and the result is checked.',
      },
      {
        num: '05',
        title: 'Switch with DNS planned',
        body:
          'DNS times are shortened in advance, we choose a quiet period, and the steps for going back are written down.',
      },
    ],

    capabilities: [
      {
        group: 'Moves',
        items: ['Host to host', 'Domain change', 'Another CMS to WordPress', 'Multisite consolidation'],
      },
      {
        group: 'Content',
        items: ['Post type and taxonomy mapping', 'Field and block structure', 'Author and date integrity', 'Media library transfer'],
      },
      {
        group: 'Continuity',
        items: ['Existing redirect inventory', 'Redirect mapping', 'Serialization-safe URL replacement', 'Sitemap and canonical checks'],
      },
      {
        group: 'Cutover',
        items: ['Rehearsal on production data', 'DNS and TTL planning', 'Rollback path', 'Post-move verification'],
      },
    ],

    outcomes: [
      {
        label: 'Content you can still work with',
        body:
          'Posts keep their fields and categories, so you can filter, edit and reuse them.',
      },
      {
        label: 'Old links keep working',
        body:
          'Existing redirects move too, so people following an old link still arrive.',
      },
    ],
    outcomesNote:
      'We record your rankings and traffic before the move, so you can check the same pages afterwards. None of the case studies on this site is a WordPress project.',

    faqs: [
      {
        q: 'Will moving hosts affect our search rankings?',
        a: 'It should not, if URLs stay the same, redirects move with you and the new host is at least as fast. Avoid redesigning at the same time, so that you can tell what caused any change.',
      },
      {
        q: 'What is the safest way to change domain?',
        a: 'Redirect every old URL straight to its new one, update links, images and canonicals safely, verify both domains in Search Console, and keep the old domain active.',
      },
      {
        q: 'How long does a WordPress migration take?',
        a: 'Copying usually takes hours. Listing everything, checking redirects and organizing content take longer. Coming from another CMS, the content is usually the longest part.',
      },
      {
        q: 'Can we migrate without downtime?',
        a: 'Almost. The site is prepared and checked on the new host before DNS changes. The main limit is that you should not edit content during the switch.',
      },
      {
        q: 'What about the store on the same site?',
        a: 'It needs its own plan, because orders keep coming in while you prepare. It is safer to move the site and the store one after the other.',
      },
    ],

    cases: ['manufacturing'],
    casesNote: 'A content-led site where it was important that people could find the content.',
    posts: ['magento2-seo-technical-audit', 'aws-magento2-server-setup'],

    related: [
      {
        href: '/wordpress/',
        label: 'WordPress builds, performance and infrastructure',
        note: 'The parent page, including production hosting on AWS.',
      },
      {
        href: '/woocommerce/migration/',
        label: 'WooCommerce migration, for the store data',
        note: 'Products, orders and customers, planned separately.',
      },
      {
        href: '/wordpress/consulting/',
        label: 'WordPress consulting, for the content model on arrival',
        note: 'The decision that determines whether the archive stays useful.',
      },
      {
        href: '/wordpress/optimization/',
        label: 'WordPress speed work, once the site has landed',
        note: 'A new host is a starting position, not a result.',
      },
      {
        href: '/insights/magento2-seo-technical-audit/',
        label: 'The technical SEO audit framework, applied to a move',
        note: 'Redirects, canonicals and crawling.',
      },
      {
        href: '/insights/aws-magento2-server-setup/',
        label: 'Production hosting on AWS, written out',
        note: 'EC2, RDS, S3 and Nginx, which is where these sites usually land.',
      },
      {
        href: '/services/ecommerce-architecture/',
        label: 'Architecture and platform selection, before the move',
        note: 'The decision as a document, including the option where nothing moves at all.',
      },
    ],
    finalHeadline: ['What breaks when', 'the site moves?'],
  },

  /* ── 03 Optimization ────────────────────────────────────────── */
  {
    platform: 'wordpress',
    slug: 'optimization',
    label: 'WordPress optimization',
    eyebrow: 'Yuvraj Raulji | WordPress optimization',
    h1: ['WordPress speed work that', 'goes deeper than caching.'],
    lede:
      'If your site has a caching plugin and still feels slow, the cause is usually underneath: a crowded database, a heavy theme, or plugins that load on every page. I fix those, so the site is fast for your editors as well as your visitors.',
    cta: 'Discuss WordPress performance',
    title: 'WordPress Speed Optimization | Yuvraj Raulji',
    description:
      'WordPress performance work: page and object caching done properly, database and autoload cleanup, theme and asset weight, hosting fit and Core Web Vitals.',

    primaryKeyword: 'wordpress speed optimization',
    secondaryKeywords: [
      'wordpress performance optimization',
      'slow wordpress site',
      'wordpress core web vitals',
      'wordpress caching setup',
    ],
    searchIntent: 'Commercial. A site owner whose WordPress site is slow and who has already tried a caching plugin.',
    audience: 'Marketing leads losing rankings or attention to load time on a content-led site.',
    purpose: 'Own the WordPress site-speed query, leaving cart and checkout speed to WooCommerce.',
    entities: ['WordPress', 'WooCommerce', 'Core Web Vitals', 'Technical SEO'],

    quickAnswer: {
      question: 'How do you actually speed up a WordPress site?',
      answer:
        'Set up page and object caching properly, clean the database, stop the theme and plugins loading files where they are not used, resize and convert images, and then look at hosting. A caching plugin helps visitors who are logged out. It does little for logged-in users or for the work the server does behind the cache.',
      bestFor: [
        'A site that is fast in tests and slow in use',
        'Core Web Vitals failing in field data',
        'A large content archive with slow queries',
        'Admin and editing that has become painful',
      ],
    },

    boundary: {
      body:
        'This page is about your website: caching, database, theme and hosting. Cart and checkout pages need different work, which is on the WooCommerce page.',
      href: '/woocommerce/optimization/',
      label: 'WooCommerce performance, for cart and checkout',
    },

    problems: [
      {
        symptom: 'There is a caching plugin and the site is still slow',
        impact:
          'It is often installed and never set up, so it helps only the homepage for logged-out visitors.',
      },
      {
        symptom: 'The options table is crowded',
        impact:
          'WordPress reads part of it on every request, and old plugins leave data behind. Speed tests do not show it.',
      },
      {
        symptom: 'Every plugin loads on every page',
        impact:
          'A form or slider plugin used on three pages slows down all of them.',
      },
      {
        symptom: 'The admin area is slower than the site',
        impact:
          'Publishing takes longer, and it is a sign of database problems that the cache hides from visitors.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Measure visitors and editors',
        body:
          'Real visitor data by page type, plus how the site feels when you are logged in.',
      },
      {
        num: '02',
        title: 'Set up caching properly',
        body:
          'Page caching for visitors and object caching for everything else. Many sites do not have the second one.',
      },
      {
        num: '03',
        title: 'Clean the database',
        body:
          'Old options, leftover data, expired entries and missing indexes.',
      },
      {
        num: '04',
        title: 'Load less on each page',
        body:
          'Theme and plugin files load only where they are used, and unused ones are removed.',
      },
      {
        num: '05',
        title: 'Then images, fonts and hosting',
        body:
          'Hosting comes last, because a faster server costs more every month if the site is still doing too much.',
      },
    ],

    capabilities: [
      {
        group: 'Caching',
        items: ['Page cache configuration', 'Object caching', 'CDN setup', 'Cache exclusion rules'],
      },
      {
        group: 'Database',
        items: ['Autoload cleanup', 'Transient hygiene', 'Query and index review', 'Archive-scale tuning'],
      },
      {
        group: 'Front end',
        items: ['Conditional asset loading', 'Theme weight', 'Image pipeline', 'Font loading', 'Layout stability'],
      },
      {
        group: 'Infrastructure',
        items: ['Hosting fit', 'PHP and OPcache tuning', 'Nginx configuration', 'AWS provisioning'],
      },
    ],

    outcomes: [
      {
        label: 'Fast for editors too',
        body:
          'The site does less work on each request, so the admin area improves along with the public pages.',
      },
      {
        label: 'Core Web Vitals from real visitors',
        body:
          'Measured by page type, so we work on the pages people arrive at.',
      },
    ],
    outcomesNote:
      'How much faster your site can get depends on its theme, plugins and hosting. We measure it first, then compare the same pages after the work.',

    faqs: [
      {
        q: 'Why is my WordPress site still slow with a caching plugin?',
        a: 'Page caching helps only logged-out visitors on pages that can be stored. Logged-in users and dynamic pages still wait for the full work. Object caching and a database clean-up are usually what is missing.',
      },
      {
        q: 'What is autoloaded options bloat?',
        a: 'WordPress loads some settings on every request. Plugins add to them and often leave them behind when removed, so an old site can read a lot of unused data each time.',
      },
      {
        q: 'Will better hosting fix it?',
        a: 'It helps a little. If the site loads too many files or settings, you pay more every month for the same work. Fix that first, then choose the hosting.',
      },
      {
        q: 'How many plugins is too many for speed?',
        a: 'What matters is how many run on each page. A plugin that works only on its own page costs little. One that loads everywhere slows every page.',
      },
      {
        q: 'Does speed still matter for SEO?',
        a: 'Yes, mostly when a site is very slow. The bigger effect is that people leave slow pages before reading. Watch Core Web Vitals from real visitors, because that is what Google uses.',
      },
    ],

    cases: ['manufacturing'],
    casesNote: 'A content-led site where speed and technical SEO were part of the same project.',
    posts: ['aws-magento2-server-setup', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/wordpress/',
        label: 'WordPress builds, performance and infrastructure',
        note: 'The parent page, including production hosting on AWS.',
      },
      {
        href: '/woocommerce/optimization/',
        label: 'WooCommerce performance, for cart and checkout',
        note: 'The pages page caching cannot reach.',
      },
      {
        href: '/wordpress/maintenance/',
        label: 'WordPress maintenance, which is what holds a speed gain',
        note: 'Plugin updates give performance back if nothing watches.',
      },
      {
        href: '/wordpress/consulting/',
        label: 'WordPress consulting, if speed is a symptom of the build',
        note: 'Some slowness is a content model problem wearing a performance costume.',
      },
      {
        href: '/insights/aws-magento2-server-setup/',
        label: 'Nginx, PHP-FPM and Redis tuning on AWS, written out',
        note: 'The infrastructure layer, in detail.',
      },
      {
        href: '/magento/performance/',
        label: 'Magento performance, where the same argument scales further',
        note: 'Varnish, Redis and query tuning at catalogue scale.',
      },
      {
        href: '/services/performance-optimization/',
        label: 'Performance optimization as its own engagement',
        note: 'Server response, database, caching and scripts.',
      },
    ],
    finalHeadline: ['Is your site fast,', 'or just cached?'],
  },

  /* ── 04 Integrations ────────────────────────────────────────── */
  {
    platform: 'wordpress',
    slug: 'integrations',
    label: 'WordPress integrations',
    eyebrow: 'Yuvraj Raulji | WordPress integrations',
    h1: ['WordPress integrations that', 'do not lose the enquiry.'],
    lede:
      'A contact form can show “thank you” to the visitor while the enquiry never reaches your CRM. I build WordPress integrations that save every enquiry first, try again after a failure, and alert someone when it still does not go through.',
    cta: 'Discuss a WordPress integration',
    title: 'WordPress API Integration | Yuvraj Raulji',
    description:
      'WordPress integration with CRM, marketing and business systems: the REST API, webhooks, form and lead capture reliability, retries and failure visibility.',

    primaryKeyword: 'wordpress api integration',
    secondaryKeywords: [
      'wordpress crm integration',
      'wordpress rest api development',
      'wordpress webhook integration',
      'wordpress form integration',
    ],
    searchIntent: 'Commercial. An organization whose WordPress site has to exchange data with business systems.',
    audience: 'Marketing operations and technology leads who depend on the site feeding something downstream.',
    purpose: 'Own the WordPress integration query, kept clear of WooCommerce commerce data.',
    entities: ['WordPress', 'WooCommerce', 'AI Automation', 'Digital Transformation'],

    quickAnswer: {
      question: 'How does WordPress integrate with a CRM or business system?',
      answer:
        'WordPress connects to other systems through its REST API, webhooks and scheduled tasks. Sending form enquiries to a CRM is the most common case, and it often fails without anyone noticing. A reliable setup saves the enquiry on your site first, sends it in the background, tries again if it fails, and tells a person if it cannot be delivered.',
      bestFor: [
        'Enquiry and lead flow into a CRM',
        'Content syndicated to or from other systems',
        'Membership, gating or single sign-on',
        'Replacing several overlapping connector plugins',
      ],
    },

    boundary: {
      body:
        'This page is about website data: enquiries, content, users and marketing tools. For products, stock, orders and invoices, see WooCommerce integrations.',
      href: '/woocommerce/integrations/',
      label: 'WooCommerce integrations, for commerce data',
    },

    problems: [
      {
        symptom: 'Enquiries stop and nobody knows',
        impact:
          'The form still says thank you, so visitors think they reached you and you think demand is down.',
      },
      {
        symptom: 'The form waits for another system',
        impact:
          'If the CRM is slow or offline, your visitor waits or the form fails.',
      },
      {
        symptom: 'A separate plugin for each system',
        impact:
          'Each has its own settings and errors, so problems take longer to find.',
      },
      {
        symptom: 'Enquiries are not saved on your site',
        impact:
          'If sending fails, the enquiry is lost. Saving a copy first prevents that.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Save first, then send',
        body:
          'Every enquiry is stored on your site before it goes anywhere else.',
      },
      {
        num: '02',
        title: 'Send in the background',
        body:
          'A slow CRM no longer affects the visitor.',
      },
      {
        num: '03',
        title: 'Plan for failure',
        body:
          'How many times to try again, how long to wait, and who is told if it still fails.',
      },
      {
        num: '04',
        title: 'Use one connection',
        body:
          'One place for logins, logs and errors, replacing several plugins.',
      },
      {
        num: '05',
        title: 'Tell a person',
        body:
          'Alerts go to someone who can act on them.',
      },
    ],

    capabilities: [
      {
        group: 'Systems',
        items: ['CRM', 'Marketing automation', 'Analytics and attribution', 'Membership and SSO', 'Internal business systems'],
      },
      {
        group: 'Interfaces',
        items: ['WordPress REST API', 'Custom endpoints', 'Webhooks', 'WP-Cron and queued tasks'],
      },
      {
        group: 'Lead capture',
        items: ['Form reliability', 'Local persistence', 'Spam and validation', 'Consent and data handling'],
      },
      {
        group: 'Assurance',
        items: ['Retry and dead letter', 'Delivery monitoring', 'Failure alerting', 'Connector consolidation'],
      },
    ],

    outcomes: [
      {
        label: 'Enquiries do not disappear',
        body:
          'They are saved, sent, tried again if needed, and someone is told if they still do not arrive.',
      },
      {
        label: 'One place to look',
        body:
          'A single connection makes problems quicker to find and fix.',
      },
    ],
    outcomesNote:
      'The automation results on this site come from a Magento B2B platform, not from a WordPress site.',

    faqs: [
      {
        q: 'Why do our form submissions not always reach the CRM?',
        a: 'Many form plugins send once and show a thank-you page even if the CRM did not accept it. Saving every enquiry first and trying again after a failure solves this.',
      },
      {
        q: 'Should integrations run on WP-Cron?',
        a: 'Only for jobs that can be late. WP-Cron runs when someone visits, so on a quiet site it may not run on time. Important jobs should use the server’s own scheduler.',
      },
      {
        q: 'Plugin or custom integration?',
        a: 'Use a plugin if it covers everything you need. Build one if several already overlap, if your fields need special handling, or if you need to see and fix failures yourself.',
      },
      {
        q: 'Is the WordPress REST API safe to expose?',
        a: 'Yes, if you set it up carefully. Limit what is public, require a login where needed, and limit how often it can be called. The default settings show more than many people realize.',
      },
      {
        q: 'How do we know an integration is still working?',
        a: 'Check that data is still arriving. No enquiries at all looks the same as a quiet week, so set an alert for when the normal flow stops.',
      },
    ],

    cases: ['manufacturing'],
    casesNote: 'A brand site where enquiries are the main result.',
    posts: ['ai-ecommerce-revenue-2026', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/wordpress/',
        label: 'WordPress builds, performance and infrastructure',
        note: 'The parent page, including custom plugin development.',
      },
      {
        href: '/woocommerce/integrations/',
        label: 'WooCommerce integrations, for commerce data',
        note: 'Products, stock and orders, where failure costs differently.',
      },
      {
        href: '/ai-automation/',
        label: 'AI automation for enquiry handling and routing',
        note: 'What becomes possible once the lead data is reliable.',
      },
      {
        href: '/digital-transformation/',
        label: 'Modernizing legacy stacks into API-first systems',
        note: 'The same boundary argument across the business.',
      },
      {
        href: '/wordpress/maintenance/',
        label: 'WordPress maintenance, and monitoring the integration',
        note: 'Integrations need monitoring too.',
      },
      {
        href: '/magento/integrations/',
        label: 'The contract-first argument at commerce scale',
        note: 'Where the same reasoning meets ERP and PIM boundaries.',
      },
      {
        href: '/services/api-integration/',
        label: 'API development and integration, as its own engagement',
        note: 'Idempotency, retries, and the field that has never been null before.',
      },
    ],
    finalHeadline: ['How would you know', 'if enquiries stopped?'],
  },

  /* ── 05 Maintenance ─────────────────────────────────────────── */
  {
    platform: 'wordpress',
    slug: 'maintenance',
    label: 'WordPress maintenance',
    eyebrow: 'Yuvraj Raulji | WordPress maintenance',
    h1: ['A WordPress site does not', 'sit still on its own.'],
    lede:
      'WordPress sites are scanned for known weaknesses all the time, and most hacked sites had missed an update. I keep yours updated, backed up and monitored, and I check that the backups can be restored.',
    cta: 'Discuss ongoing WordPress support',
    title: 'WordPress Maintenance Services | Yuvraj Raulji',
    description:
      'Ongoing WordPress maintenance: core and plugin update cadence, security hardening, tested backups, uptime and error monitoring, and plugin ownership.',

    primaryKeyword: 'wordpress maintenance services',
    secondaryKeywords: [
      'wordpress support services',
      'wordpress care plan',
      'wordpress security hardening',
      'wordpress update management',
    ],
    searchIntent: 'Commercial. An organization whose WordPress site is business critical and unowned.',
    audience: 'Marketing and operations leads who would not know if the site were compromised.',
    purpose: 'Own the WordPress ongoing-support query, distinct from WooCommerce store maintenance.',
    entities: ['WordPress', 'WooCommerce', 'Technology Consultant'],

    quickAnswer: {
      question: 'What does WordPress maintenance include?',
      answer:
        'WordPress maintenance covers regular updates to WordPress, themes and plugins, secure admin access, backups that are test-restored, monitoring that alerts a person, and keeping the plugin list short. Most hacked WordPress sites had a known problem with an update available, so regular updates matter more than any single security tool.',
      bestFor: [
        'A business-critical site nobody owns technically',
        'Updates deferred because the last one broke something',
        'Backups that have never been restored',
        'Sites where a compromise would go unnoticed',
      ],
    },

    boundary: {
      body:
        'This page is about your website: WordPress, plugins, hosting, security and backups. If you also have a store, its checkout needs testing after every update, which is on the WooCommerce page.',
      href: '/woocommerce/maintenance/',
      label: 'WooCommerce maintenance, when there is a store to protect',
    },

    problems: [
      {
        symptom: 'Updates are deferred because the last one broke something',
        impact:
          'The gap grows until updating becomes a project. WordPress sites are scanned all the time, so waiting is a real risk.',
      },
      {
        symptom: 'Backups have never been tested',
        impact:
          'You find out whether they work on the day you need one.',
      },
      {
        symptom: 'Too many people have admin access',
        impact:
          'Old accounts, shared logins and no two-factor. This is a common way in, and cheap to fix.',
      },
      {
        symptom: 'Nobody would notice a hack',
        impact:
          'Spam pages can sit on a site for months until Google or a customer points them out.',
      },
    ],

    approach: [
      {
        num: '01',
        title: 'Check what you have',
        body:
          'Versions, plugins, admin accounts, hosting, backups, and any sign that the site has already been hacked.',
      },
      {
        num: '02',
        title: 'Set an update schedule',
        body:
          'Security updates quickly, everything else regularly, always on a test copy first.',
      },
      {
        num: '03',
        title: 'Close the easy ways in',
        body:
          'Two-factor, unused accounts removed, correct file permissions, a different login address and no file editing from the dashboard.',
      },
      {
        num: '04',
        title: 'Test the backups',
        body:
          'Kept off the server, with older copies available, and restored on a schedule to prove they work.',
      },
      {
        num: '05',
        title: 'Watch the site',
        body:
          'Uptime, errors, changed files, SSL expiry and search engine warnings, with alerts to a person.',
      },
    ],

    capabilities: [
      {
        group: 'Updates',
        items: ['Core, theme and plugin updates', 'Security release handling', 'Staging-first routine', 'PHP version currency'],
      },
      {
        group: 'Security',
        items: ['Two-factor and account review', 'Login surface hardening', 'File permissions', 'File integrity monitoring'],
      },
      {
        group: 'Recovery',
        items: ['Off-site versioned backups', 'Scheduled restore tests', 'Rollback path', 'Incident response'],
      },
      {
        group: 'Monitoring',
        items: ['Uptime and error alerting', 'SSL expiry', 'Search Console warnings', 'Plugin list review'],
      },
    ],

    outcomes: [
      {
        label: 'Up to date, and kept that way',
        body:
          'The clearest measure is how far your site is behind the current releases.',
      },
      {
        label: 'A backup you know works',
        body:
          'Because it has been restored as a test.',
      },
    ],
    outcomesNote:
      'I do not publish uptime or response-time promises here. They depend on your hosting and the cover we agree.',

    faqs: [
      {
        q: 'How often should WordPress be updated?',
        a: 'Security updates quickly, and the rest regularly after testing on a copy. A site one month behind is easy to update. One two years behind is a project.',
      },
      {
        q: 'How do WordPress sites actually get hacked?',
        a: 'Mostly through old plugins and themes with known problems, and through weak admin access. Attacks on custom code are much rarer. Regular updates and good access control prevent most of it.',
      },
      {
        q: 'Is managed hosting the same as maintenance?',
        a: 'No. It usually covers the server, updates and backups. It does not manage your plugins, test updates on your site or notice changed templates.',
      },
      {
        q: 'How do we know our backups work?',
        a: 'Restore one to a test site, on a schedule. Problems such as missing uploads or an incomplete database do not show in the backup log.',
      },
      {
        q: 'What if we already have an in-house team?',
        a: 'Your team may only need a routine: an update schedule, a test copy, a backup test and someone who owns the plugin list. I can set that up and hand it over.',
      },
    ],

    cases: ['manufacturing'],
    casesNote: 'A brand site that brings in enquiries, so time offline costs business.',
    posts: ['aws-magento2-server-setup', 'magento2-seo-technical-audit'],

    related: [
      {
        href: '/wordpress/',
        label: 'WordPress builds, hardening and production hosting',
        note: 'The parent page, and why these stacks need an owner.',
      },
      {
        href: '/woocommerce/maintenance/',
        label: 'WooCommerce maintenance, when there is a store to protect',
        note: 'Where checkout testing joins the update routine.',
      },
      {
        href: '/wordpress/optimization/',
        label: 'WordPress speed work, and the gain updates give back',
        note: 'Performance erodes with the plugin list if nothing watches.',
      },
      {
        href: '/magento/security/',
        label: 'The same patching argument on a commerce platform',
        note: 'Where the stakes include the payment path.',
      },
      {
        href: '/wordpress/integrations/',
        label: 'WordPress integrations, and the enquiry path worth monitoring',
        note: 'The failure that is silent and commercially expensive.',
      },
      {
        href: '/insights/aws-magento2-server-setup/',
        label: 'Production hosting on AWS, written out',
        note: 'EC2, RDS, S3 and Nginx, the stack these sites run best on.',
      },
      {
        href: '/services/ecommerce-maintenance/',
        label: 'Maintenance and support across platforms',
        note: 'The same ownership written platform-neutral, with the boundary of the retainer stated.',
      },
      {
        href: '/wordpress/migration/',
        label: 'WordPress migration',
        note: 'When the host is the problem and the site has to move.',
      },
    ],
    finalHeadline: ['When did you last', 'restore a backup?'],
  },
];
