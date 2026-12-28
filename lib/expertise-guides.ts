/**
 * The /expertise/ page's own content model.
 *
 * ── Why this file exists next to lib/technology.ts ──────────────────────
 *
 * lib/technology.ts is the 3,500-line source for the eleven technology
 * PAGES: their H1s, their sections, their FAQs. What the hub needs is one
 * card per technology — a category label, a sentence, the condition to think
 * twice about, and the four questions every guide answers. Reading those out
 * of the page model would mean either denormalising four fields onto it or
 * slicing prose into cards at render time, and both drift.
 *
 * `slug` is the join: every entry resolves to a page in TECHNOLOGIES, and
 * scripts/check-links.mjs fails the build if one of them stops resolving.
 *
 * ── Provenance ──────────────────────────────────────────────────────────
 *
 * Every string below is the owner's own copy, taken from the design he
 * supplied for this page. CONTENT-PRINCIPLES.md §1: the `thinkTwice` lines
 * are opinions in his voice about where a technology stops, which is the
 * same kind of claim the `wrong` field carries in lib/expertise.ts, and no
 * figure or outcome is asserted anywhere in it.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

export type GuideGroup = 'commerce' | 'headless' | 'ai' | 'growth';

export interface GuideCard {
  /**
   * Joins to TECHNOLOGIES in lib/technology.ts, unless `href` overrides it.
   * Also the React key, so it has to be unique whether or not it resolves
   * to a technology page.
   */
  slug: string;
  /**
   * Where the guide actually lives, for the entries that are not one of the
   * eleven technology pages at the root.
   *
   * Generative AI is the only one so far. It is a technology by any reading
   * and the page covering it is a service page rather than a technology
   * page, which is a fact about this site's routing and not about the
   * subject, so the row carries its own href instead of being left off the
   * list to keep a URL pattern tidy. scripts/check-links.mjs resolves it
   * either way.
   */
  href?: string;
  name: string;
  group: GuideGroup;
  /** The kind of thing it is, not the category it files under. */
  categoryLabel: string;
  summary: string;
  /** The condition under which this is the wrong tool. Every card has one. */
  thinkTwice: string;
  /** What it is, who it suits, where it stops, how AI extends it. */
  questions: readonly [string, string, string, string];
}

/** The filter row. `all` is first because most readers want the list. */
export const GUIDE_GROUPS: readonly { id: GuideGroup | 'all'; label: string }[] = [
  { id: 'all', label: 'All guides' },
  { id: 'commerce', label: 'Commerce platforms' },
  { id: 'headless', label: 'Headless & frontend' },
  { id: 'ai', label: 'AI & search' },
  { id: 'growth', label: 'Data & growth' },
];

export const GUIDES: readonly GuideCard[] = [
  {
    slug: 'shopify',
    name: 'Shopify',
    group: 'commerce' as GuideGroup,
    categoryLabel: 'Commerce Platform',
    summary:
      'A hosted platform that is quick to launch and easy to run, with a large choice of apps.',
    thinkTwice:
      'You have complex B2B prices, several warehouses with their own rules, or a checkout that Shopify cannot support.',
    questions: [
      'A hosted eCommerce platform. Shopify looks after servers, security and checkout, and you customize the theme and add apps.',
      'D2C brands that want to launch quickly, handle busy days and avoid running servers.',
      'If each customer has their own prices, stock is split across warehouses in complex ways, or you need deep changes to the system, you may end up with too many apps.',
      'AI can improve search, draft product details and answer customer questions from your order and policy data.',
    ],
  },
  {
    slug: 'magento',
    name: 'Magento',
    group: 'commerce' as GuideGroup,
    categoryLabel: 'Enterprise Commerce',
    summary:
      'A platform you host yourself, with strong support for B2B, several stores and large catalogues.',
    thinkTwice:
      'You have a small catalogue, a tight budget with nobody to look after servers, or only three weeks to launch.',
    questions: [
      'An eCommerce platform that you host and can change freely. Adobe sells a commercial version called Adobe Commerce.',
      'Large catalogues, B2B ordering, several regional stores and businesses that depend on an ERP.',
      'If you have a small team, simple products or a short deadline, Magento is more than you need.',
      'AI can improve product search, read quote requests and tidy up product details.',
    ],
  },
  {
    slug: 'woocommerce',
    name: 'WooCommerce',
    group: 'commerce' as GuideGroup,
    categoryLabel: 'Content + Commerce',
    summary:
      'A shop inside WordPress, so your content and products live in one place.',
    thinkTwice:
      'You run big flash sales, have a very large catalogue or need live stock updates with an ERP.',
    questions: [
      'A free plugin that adds a shop to WordPress. You choose the hosting and control the content, templates and checkout.',
      'Brands that sell through content, publishers, digital products and smaller catalogues.',
      'With tens of thousands of products, heavy flash sales or complex tax and warehouse rules, another platform will be easier to run.',
      'AI can suggest links between articles and products, prepare structured data and help customers find the right product.',
    ],
  },
  {
    slug: 'wordpress',
    name: 'WordPress',
    group: 'headless' as GuideGroup,
    categoryLabel: 'Editorial CMS',
    summary:
      'A content system for publishing, marketing sites and large libraries of articles.',
    thinkTwice:
      'You need a complex web application or live dashboards, or nobody will keep the plugins updated.',
    questions: [
      'A content management system with custom content types and a block editor. It can run a whole website or supply content to another frontend.',
      'Marketing teams, service businesses and publishers who want to publish without a developer.',
      'It becomes hard to maintain when dozens of plugins turn it into an application, or when it has to run a large, complex store.',
      'AI can help with structured data, content checks and search across a large archive.',
    ],
  },
  {
    slug: 'headless-commerce',
    name: 'Headless Commerce',
    group: 'headless' as GuideGroup,
    categoryLabel: 'Separate Storefront',
    summary:
      'The storefront is separate from the eCommerce platform and connects to it through an API.',
    thinkTwice:
      'You have no frontend developers. You will have two systems to maintain, and many storefront apps stop working.',
    questions: [
      'A storefront, often built in Next.js, that gets its products, content and search from other systems through APIs.',
      'Brands with several regions or channels, product configurators, or B2B and retail in one place.',
      'If a good theme already meets your needs, headless adds cost without much benefit.',
      'AI search and assistants can use the same API as the storefront, with live stock and prices.',
    ],
  },
  {
    slug: 'ai-commerce',
    name: 'AI Commerce',
    group: 'ai' as GuideGroup,
    categoryLabel: 'AI for Online Stores',
    summary:
      'AI for search, product advice and customer support, using your own product data.',
    thinkTwice:
      'Your product data is incomplete. AI will give confident answers that are wrong.',
    questions: [
      'Using AI in an online store to help customers find products and to reduce manual work.',
      'Stores with large catalogues, products that must fit together, or many questions before a purchase.',
      'If your product details, stock or policies are inconsistent, fix those first.',
      'AI is the main part here. It works best together with fixed checks on stock and price.',
    ],
  },
  {
    slug: 'ai-search',
    name: 'AI Search',
    group: 'ai' as GuideGroup,
    categoryLabel: 'GEO · AEO · AXO',
    summary:
      'Better search on your store, and content that AI tools can read and quote correctly.',
    thinkTwice:
      'You expect keyword stuffing or generic AI articles to get you mentioned in ChatGPT, Perplexity or Google AI Overviews.',
    questions: [
      'Two things: search on your site that understands meaning, and content that AI assistants can read. The second is often called GEO or AEO.',
      'Brands losing visits to AI answers, and stores where customers describe what they need and find nothing.',
      'If basic SEO is broken, such as crawling, canonicals or page speed, fix that first.',
      'AI understands the search on your site, while clear product pages and structured data help AI tools outside it.',
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    group: 'ai' as GuideGroup,
    categoryLabel: 'RAG · MCP · n8n',
    summary:
      'Workflows that take over repeated tasks, with a person checking the important steps.',
    thinkTwice:
      'The task needs human judgement, or nobody would review what the system does.',
    questions: [
      'Workflows with fixed rules, often built in n8n, with AI for the steps that involve reading or sorting text.',
      'Teams that process quotes, tidy supplier files, sort support tickets or fix ERP differences by hand.',
      'If the process is not written down or changes every week, settle that first.',
      'AI reads and sorts the input. The workflow follows fixed rules and sends uncertain cases to a person.',
    ],
  },
  {
    slug: 'generative-ai',
    href: '/services/generative-ai/',
    name: 'Generative AI',
    group: 'ai' as GuideGroup,
    categoryLabel: 'Applied Language Models',
    summary:
      'AI for work with text, tested with real examples and checked by a person.',
    thinkTwice:
      'You need exactly the same answer every time, or nobody has written the process down.',
    questions: [
      'AI models that read and write text, combined with your own data, testing and human review. I completed a certification with IBM and AcceleratorX in November 2026.',
      'Teams with a lot of text work: thousands of product descriptions, supplier documents, or support questions that are already answered somewhere.',
      'If the source data is unreliable, or nobody can say what a good answer looks like, you cannot test it.',
      'AI is the main part here. It also needs live data, checks on the output and approval before anything is saved.',
    ],
  },
  {
    slug: 'digital-transformation',
    name: 'Digital Transformation',
    group: 'growth' as GuideGroup,
    categoryLabel: 'Step-by-Step Change',
    summary:
      'Replacing spreadsheets, old systems and manual steps in stages that are useful one by one.',
    thinkTwice:
      'You plan to replace everything at once and wait a year or more for any benefit.',
    questions: [
      'A step-by-step plan to connect your store, ERP, CRM, warehouse and reports.',
      'Manufacturers, distributors and retailers who have outgrown spreadsheets and old software.',
      'New software will not help if nobody owns the process or the data.',
      'AI can help match old records, read documents and connect older systems with newer ones.',
    ],
  },
  {
    slug: 'nextjs',
    name: 'Next.js',
    group: 'headless' as GuideGroup,
    categoryLabel: 'React Framework',
    summary:
      'A React framework that lets you choose how each page loads, with good support for speed and SEO.',
    thinkTwice:
      'You need a simple website or a basic store. A static site or a normal theme will do the job.',
    questions: [
      'A framework for building websites and applications with React. Pages can be built in advance, refreshed on a schedule or created for each visitor.',
      'Headless storefronts, customer portals and web applications that need good SEO and speed.',
      'If every page is created for every visitor, it becomes slow and expensive to run.',
      'AI search and personalized content can be added while the main page stays cached.',
    ],
  },
  {
    slug: 'mixpanel',
    name: 'Mixpanel',
    group: 'growth' as GuideGroup,
    categoryLabel: 'Product & Funnel Analytics',
    summary:
      'Shows what people do step by step, and where they leave.',
    thinkTwice:
      'You have not agreed which events to track. Dozens of automatic events give you reports nobody trusts.',
    questions: [
      'An analytics tool that follows events and users over time, so you can see who comes back and where people stop.',
      'Stores and software businesses that want to understand checkout, subscriptions or search in detail.',
      'If nobody looks after the tracking, or your GA4 revenue is wrong, fix that first.',
      'AI can point out unusual changes and patterns, so you find problems faster.',
    ],
  },
];

/**
 * How many guides there are, for every sentence on the site that says so
 * out loud. The H1, the section heading, the OG alt and the schema
 * description all printed "nine" while this array held eleven, because the
 * number was prose in five files and the array was the twelfth thing to
 * change. See lib/numbers.ts.
 */
export const GUIDE_COUNT = GUIDES.length;

/** The four questions, in the order every guide answers them. */
export const GUIDE_QUESTIONS: readonly string[] = [
  'What it is',
  'Who it suits',
  'Where it stops',
  'How AI extends it',
];

/**
 * The fit simulator in the hero.
 *
 * One operational situation, one stack that fits it, one that does not. The
 * second half is the point: a page that recommends something for every
 * situation is a menu, and the reader cannot tell the difference between a
 * recommendation and a default.
 */
export interface FitScenario {
  /** The situation, as the reader would describe their own. */
  label: string;
  tag: string;
  recTitle: string;
  recWhy: string;
  avoidBadge: string;
  avoidTitle: string;
  avoidWhy: string;
}

export const FIT_SCENARIOS: readonly FitScenario[] = [
  {
    label: 'Multi-store B2B · large catalogue',
    tag: 'Enterprise B2B',
    recTitle: 'Magento 2 / Adobe Commerce + Redis & Elasticsearch',
    recWhy:
      'It supports customer prices, several warehouses, approvals and ERP connections without many extra apps.',
    avoidBadge: 'Avoid workarounds',
    avoidTitle: 'Standard Shopify or Custom Headless From Scratch',
    avoidWhy:
      'You would need many apps or a lot of custom code to handle B2B prices and quotes.',
  },
  {
    label: 'Fast D2C launch · <500 SKUs',
    tag: 'D2C Speed',
    recTitle: 'Shopify or Shopify Plus',
    recWhy:
      'You can launch quickly, and Shopify looks after hosting, card security and busy days.',
    avoidBadge: 'Avoid over-building',
    avoidTitle: 'Magento 2 or a headless storefront',
    avoidWhy:
      'You would pay for servers and extra code that a small catalogue does not need.',
  },
  {
    label: 'Slow storefront theme',
    tag: 'Performance & CWV',
    recTitle: 'A check of your theme and caching',
    recWhy:
      'Most slow stores have too many scripts, slow queries or poor caching. These can be fixed without changing platform.',
    avoidBadge: 'Avoid a rebuild',
    avoidTitle: 'Moving to headless for speed',
    avoidWhy:
      'If the server is slow, a new frontend will still wait for it, and you will have two systems to maintain.',
  },
  {
    label: 'PDF quotes & catalogue AI',
    tag: 'Operations & AI',
    recTitle: 'Document reading with fixed n8n workflows',
    recWhy:
      'AI reads the PDF, the workflow checks the result and a person approves it. Every step is logged.',
    avoidBadge: 'Avoid costly mistakes',
    avoidTitle: 'AI agents acting alone on live orders',
    avoidWhy:
      'Without checks, a wrong price or refund goes straight into your ERP.',
  },
  {
    label: 'Content-led brand',
    tag: 'Editorial + Light Shop',
    recTitle: 'WordPress with WooCommerce, or a small Shopify shop',
    recWhy:
      'Content brings in your visitors, and WordPress makes publishing easy while the shop stays simple.',
    avoidBadge: 'Avoid outgrowing it',
    avoidTitle: 'WooCommerce for 100K+ SKUs with complex ERP sync',
    avoidWhy:
      'Very large catalogues and constant stock updates make WooCommerce hard to keep fast.',
  },
];
