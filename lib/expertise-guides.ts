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
      'Hosted commerce with Checkout Extensibility, Shopify Functions, and an unmatched ecosystem for consumer D2C velocity.',
    thinkTwice:
      'Deep B2B contract pricing, complex multi-warehouse ERP rules, or custom checkout logic beyond Shopify Functions boundaries.',
    questions: [
      'A fully hosted SaaS commerce platform (including Shopify Plus) built around Liquid templates, Storefront/Admin APIs, Checkout Extensibility, and Shopify Functions.',
      'Consumer D2C brands in fashion, nutrition, and horticulture that prioritize launch speed, reliable peak-traffic hosting, and low infrastructure overhead.',
      'Think twice when your business relies on customer-specific B2B price matrices, intricate multi-warehouse split-fulfillment rules, or deep database-level customizations that force fragile third-party app workarounds.',
      'AI extends Shopify through semantic storefront search, automated catalogue attribute enrichment via Admin API, and grounded customer support assistants trained on live order and policy data.',
    ],
  },
  {
    slug: 'magento',
    name: 'Magento',
    group: 'commerce' as GuideGroup,
    categoryLabel: 'Enterprise Commerce',
    summary:
      'Open-source and Adobe Commerce platform built for deep B2B pricing, multi-store hierarchies, and full architectural ownership.',
    thinkTwice:
      'Small catalogues under 500 SKUs, tight budgets without dedicated DevOps/AWS ownership, or teams needing a store live in three weeks.',
    questions: [
      'An extensible PHP/MySQL enterprise commerce framework (Magento 2 & Adobe Commerce) supporting Multi-Source Inventory (MSI), GraphQL, B2B company accounts, and multi-website setups.',
      'High-SKU catalogues (50K–500K+ SKUs), B2B procurement portals, multi-currency regional stores, and operations requiring deep ERP/OMS integration.',
      'Think twice when you have a lean team without ongoing technical ownership, a straightforward D2C product line, or a timeline where infrastructure setup would delay revenue.',
      'AI extends Magento via natural-language B2B specification search, automated ERP/PDF quote parsing into cart line items, and intelligent catalogue attribute normalization.',
    ],
  },
  {
    slug: 'woocommerce',
    name: 'WooCommerce',
    group: 'commerce' as GuideGroup,
    categoryLabel: 'Content + Commerce',
    summary:
      'Flexible WordPress commerce plugin where editorial storytelling and content marketing sit directly alongside product checkout.',
    thinkTwice:
      'High-concurrency flash sales, large multi-attribute catalogues, or real-time bi-directional ERP inventory synchronization.',
    questions: [
      'An open-source commerce layer running inside WordPress, giving full control over content, templates, and checkout hooks on your own hosting.',
      'Content-led brands, niche publications, digital products, and focused catalogues where SEO content drives discovery and order volume is predictable.',
      'Think twice when SKU counts climb into the tens of thousands, flash drops create concurrent database write contention, or complex tax/warehouse rules demand enterprise middleware.',
      'AI extends WooCommerce through automated content-to-product internal linking, structured schema generation for AI search, and conversational product finders.',
    ],
  },
  {
    slug: 'wordpress',
    name: 'WordPress',
    group: 'headless' as GuideGroup,
    categoryLabel: 'Editorial CMS',
    summary:
      'Mature content management system ideal for editorial publishing, B2B marketing sites, and structured content hubs.',
    thinkTwice:
      'Complex transactional web applications, heavy real-time user dashboards, or unmaintained plugin stacks exposed without security patching.',
    questions: [
      'A PHP-based content management system with custom post types, block editing, and REST/GraphQL endpoints capable of powering standalone sites or headless content layers.',
      'Marketing teams, B2B service firms, and content-heavy brands that need fast editorial workflows without developer bottlenecks for every page.',
      'Think twice when treated as an application framework by stacking thirty unvetted plugins, or when used as the primary engine for complex transactional commerce.',
      'AI extends WordPress with automated schema/entity markup for GEO & AEO visibility, editorial brief validation, and RAG-powered knowledge search across long-form archives.',
    ],
  },
  {
    slug: 'headless-commerce',
    name: 'Headless Commerce',
    group: 'headless' as GuideGroup,
    categoryLabel: 'Decoupled Architecture',
    summary:
      'Separating the frontend presentation layer (Next.js) from backend commerce engines (Magento 2, Shopify Plus) via APIs.',
    thinkTwice:
      'Teams without dedicated frontend developers: going headless doubles your codebase and breaks plug-and-play storefront apps.',
    questions: [
      'An API-first architecture where a custom React/Next.js frontend communicates with one or more commerce, CMS, search, and ERP backends over GraphQL or REST.',
      'Multi-region or multi-channel brands combining complex backend rules with sub-second frontend UX, custom configurators, or unified B2B/D2C portals.',
      'Think twice when a well-tuned native Shopify or Magento theme already meets your UX and Core Web Vitals goals. Headless adds permanent deployment and integration cost.',
      'AI extends headless architectures cleanly because unified API gateways allow AI search, personalized merchandising, and RAG assistants to read live stock and pricing in real time.',
    ],
  },
  {
    slug: 'ai-commerce',
    name: 'AI Commerce',
    group: 'ai' as GuideGroup,
    categoryLabel: 'Applied Storefront AI',
    summary:
      'Practical AI embedded into product discovery, guided selling, and post-purchase support, grounded strictly in live catalogue data.',
    thinkTwice:
      'Unverified chatbots bolted onto messy product data: bad attributes simply produce confident, wrong product recommendations.',
    questions: [
      'The integration of embeddings, grounded LLMs, and intent-aware workflows directly into storefront discovery, bundle building, and customer operations.',
      'Stores with technical compatibility rules, large catalogues, or high pre-purchase question volume where shoppers need guided help choosing the right SKU.',
      'Think twice when your underlying product attributes, stock feeds, and return policies are inconsistent. Clean catalogue modelling must come before AI layers.',
      'AI is the core layer here: combining vector embeddings with deterministic inventory and pricing checks so every recommendation is in stock and accurate.',
    ],
  },
  {
    slug: 'ai-search',
    name: 'AI Search',
    group: 'ai' as GuideGroup,
    categoryLabel: 'GEO · AEO · AXO',
    summary:
      'Optimizing on-site search for buyer intent and structuring external catalogue entities so AI engines cite your store accurately.',
    thinkTwice:
      'Expecting keyword stuffing or generic AI-written blog spam to win citations in ChatGPT, Perplexity, or Google AI Overviews.',
    questions: [
      'Dual-sided search architecture: intent-aware on-site discovery (hybrid vector + keyword search) paired with Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), and AI Search Optimization (AXO).',
      'Brands losing organic discovery to zero-click AI answers, or stores whose internal search fails whenever shoppers type problem-based queries instead of exact SKU names.',
      'Think twice when basic technical SEO (crawl budget, canonical hygiene, index control, and real-device Core Web Vitals) is still broken.',
      'AI powers semantic query understanding on-site while structured Schema.org graphs and fact-dense product pages make your catalogue machine-readable for external answer engines.',
    ],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation',
    group: 'ai' as GuideGroup,
    categoryLabel: 'RAG · MCP · n8n',
    summary:
      'Documented, reviewable workflows using n8n, RAG, and MCP to eliminate repetitive manual operations without black-box risk.',
    thinkTwice:
      'Unstructured, ambiguous human judgment tasks or autonomous workflows lacking human approval gates and audit trails.',
    questions: [
      'Deterministic orchestration pipelines (n8n, webhooks, MCP connectors) paired with Retrieval-Augmented Generation (RAG) and strict schema validation.',
      'Operations teams spending hours manually processing B2B PDF quotes, normalizing supplier spreadsheets, triaging support tickets, or syncing ERP exceptions.',
      'Think twice when the underlying business process is undocumented or changes every week: automating chaos only produces faster exceptions.',
      'AI handles unstructured extraction and classification while n8n enforces deterministic routing, confidence thresholds, and human-in-the-loop review.',
    ],
  },
  {
    slug: 'generative-ai',
    href: '/services/generative-ai/',
    name: 'Generative AI',
    group: 'ai' as GuideGroup,
    categoryLabel: 'Applied Language Models',
    summary:
      'Language models pointed at the problems that are genuinely language problems, with an evaluation harness around them so an output can be checked rather than trusted.',
    thinkTwice:
      'Work that needs the same answer every time, or a process nobody has written down: a model is the wrong tool for both of those.',
    questions: [
      'Large language models, embeddings, retrieval and prompt design, applied through an evaluation harness and a human review step. Certified with IBM and AcceleratorX in November 2026.',
      'Teams sitting on text work that scales badly: thousands of product descriptions, supplier documents read by hand, or support questions whose answers are already written down somewhere nobody can find.',
      'Think twice when the task needs a deterministic answer, when the source data is inconsistent, or when nobody can say what a good output looks like. Without that last one there is nothing to evaluate against, and an unevaluated model is a confident guess.',
      'AI is the subject here rather than the extension. What extends it is the engineering around it: retrieval that grounds an answer in live data, schema validation on the way out, and an approval step wherever the output writes to something.',
    ],
  },
  {
    slug: 'digital-transformation',
    name: 'Digital Transformation',
    group: 'growth' as GuideGroup,
    categoryLabel: 'Sequenced Modernization',
    summary:
      'Replacing disconnected spreadsheets, legacy ERPs, and manual handoffs in sequenced phases where each step pays for the next.',
    thinkTwice:
      'Big-bang multi-year "rip and replace" programs that freeze business improvements for eighteen months before delivering value.',
    questions: [
      'A phased architectural roadmap connecting commerce storefronts, ERP/OMS, CRM, warehouse workflows, and analytics into one coherent operating model.',
      'Established manufacturers, B2B distributors, and scaling retail brands whose revenue has outgrown manual reconciliation and siloed legacy software.',
      'Think twice when stakeholders want new software without changing broken internal ownership or data governance habits.',
      'AI accelerates legacy modernization by mapping unstructured historical records, automating document ingestion, and bridging data gaps between older ERPs and modern APIs.',
    ],
  },
  {
    slug: 'nextjs',
    name: 'Next.js',
    group: 'headless' as GuideGroup,
    categoryLabel: 'React Framework',
    summary:
      'Production React framework with granular per-route rendering (Static, ISR, SSR) built for speed, SEO, and edge caching.',
    thinkTwice:
      'Simple brochure sites or basic stores where a static site or native Shopify theme achieves the same speed with zero Node.js runtime.',
    questions: [
      'A full-stack React framework enabling Static Site Generation, Incremental Static Regeneration (ISR), Server-Side Rendering (SSR), and edge middleware.',
      'Headless commerce storefronts, B2B customer portals, and custom web applications requiring strong SEO, fast TTFB, and interactive UI state.',
      'Think twice when teams ignore caching boundaries and force dynamic SSR on every route, turning a fast framework into a slow, expensive origin server.',
      'AI extends Next.js applications via streaming server actions, semantic search interfaces, and personalized dynamic components backed by edge caching.',
    ],
  },
  {
    slug: 'mixpanel',
    name: 'Mixpanel',
    group: 'growth' as GuideGroup,
    categoryLabel: 'Product & Funnel Analytics',
    summary:
      'Event-based behavioral analytics that answers how real users progress, hesitate, and convert across multi-step journeys.',
    thinkTwice:
      'Installing tracking before defining an event taxonomy: collecting fifty noisy auto-events creates dashboards nobody trusts.',
    questions: [
      'An event-driven product and funnel analytics platform focused on user cohorts, retention curves, step-by-step conversion drop-offs, and behavioral experiments.',
      'eCommerce and SaaS teams that need to diagnose exact checkout friction, subscription retention, or search-to-purchase conversion beyond surface pageviews.',
      'Think twice when you do not have someone owning a clean dataLayer contract or when basic GA4 revenue attribution is still broken.',
      'AI extends Mixpanel workflows by surfacing cohort anomalies, correlating search query patterns with downstream retention, and accelerating funnel diagnostics.',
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
    label: 'Multi-store B2B · 500K SKUs',
    tag: 'Enterprise B2B',
    recTitle: 'Magento 2 / Adobe Commerce + Redis & Elasticsearch',
    recWhy:
      'Built natively for customer-specific contract pricing, multi-warehouse MSI stock rules, and deep ERP/B2B approval workflows without fighting platform caps.',
    avoidBadge: 'Avoid Replatform Trap',
    avoidTitle: 'Standard Shopify or Custom Headless From Scratch',
    avoidWhy:
      'Forcing complex B2B price matrices and custom quote approvals into SaaS app workarounds creates fragile middleware debt and unpredictable monthly fees.',
  },
  {
    label: 'Fast D2C launch · <500 SKUs',
    tag: 'D2C Speed',
    recTitle: 'Shopify / Shopify Plus + Checkout Extensibility',
    recWhy:
      'Gets a high-converting consumer storefront live fast with hosted PCI compliance, reliable flash-sale scaling, and clean Shopify Functions for discounts.',
    avoidBadge: 'Avoid Over-Building',
    avoidTitle: 'Magento 2 or Decoupled Next.js Headless',
    avoidWhy:
      'Maintaining dedicated AWS servers, Varnish caches, and two separate codebases when standard Shopify checkout fits your model burns budget without lifting conversion.',
  },
  {
    label: 'Slow storefront theme',
    tag: 'Performance & CWV',
    recTitle: 'Theme & Cache Architecture Audit (Varnish / ISR / Liquid)',
    recWhy:
      'Most slow storefronts suffer from third-party script bloat, unindexed queries, and missing full-page cache rules, all fixable in weeks without replatforming.',
    avoidBadge: 'Avoid Premature Rewrite',
    avoidTitle: 'Rip-and-Replace Headless Migration',
    avoidWhy:
      'Rebuilding the frontend in React/Next.js while keeping the same slow backend APIs simply moves the bottleneck and doubles maintenance overhead.',
  },
  {
    label: 'PDF quotes & catalogue AI',
    tag: 'Operations & AI',
    recTitle: 'Grounded RAG + Deterministic n8n Workflows',
    recWhy:
      'Extracts structured fields from supplier PDFs and policy documents with strict schema validation, human review checkpoints, and audit logs.',
    avoidBadge: 'Avoid Hallucination Risk',
    avoidTitle: 'Unbounded Autonomous AI Agents on Live Orders',
    avoidWhy:
      'Giving an LLM direct write access to live ERP pricing or customer refunds without deterministic guardrails introduces silent data corruption.',
  },
  {
    label: 'Content-led brand',
    tag: 'Editorial + Light Shop',
    recTitle: 'WordPress + WooCommerce (or Lean Shopify Buy Layer)',
    recWhy:
      'When editorial publishing, SEO content hubs, and storytelling drive 80% of traffic for a focused product catalogue, WordPress keeps content workflows effortless.',
    avoidBadge: 'Avoid Catalog Strain',
    avoidTitle: 'WooCommerce for 100K+ SKUs & Complex ERP Sync',
    avoidWhy:
      'Post-meta table bloat under heavy concurrent checkouts and multi-warehouse ERP updates makes WooCommerce brittle at enterprise scale.',
  },
];
