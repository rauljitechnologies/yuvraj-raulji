/**
 * Content model for the technology landing pages at the root of the site.
 *
 * These are the pages a buyer lands on from a platform search: /shopify/,
 * /magento/, /woocommerce/, /wordpress/, /headless-commerce/, /ai-commerce/,
 * /ai-search/, /ai-automation/ and /digital-transformation/.
 *
 * ── Why this file exists next to lib/expertise.ts ──────────────────────────
 *
 * The six pillars under /expertise/ answered "what does he do". These answer
 * "is this technology right for my business", which is a different search and
 * a different page. Five of the pillars were about the same subjects, so they
 * moved here rather than being duplicated: keeping both would have split the
 * ranking signal across two URLs per topic and put two pages of near-identical
 * copy on the site. The old paths redirect, in vercel.json.
 * /expertise/ecommerce-consulting/ stays where it is, because consulting is a
 * discipline rather than a technology.
 *
 * ── Provenance ─────────────────────────────────────────────────────────────
 *
 * CONTENT-PRINCIPLES.md §1 applies to every line below. Each factual claim is
 * already in the verified record (lib/site.ts, lib/home.ts, lib/brand.ts) or
 * is an opinion in Yuvraj's own voice, marked as one. Specifically:
 *
 *   - No measured outcome is attached to a technology that has not produced
 *     one, and no percentage, catalogue size or traffic figure is printed at
 *     all. The ones that stood here had no project report behind them. The
 *     Shopify page says in as many words that it has no published metric.
 *   - No client is named. Cases are described by what was built, per section 4
 *     of BRAND-DESIGN-GUIDELINE.md.
 *   - The AI pages are written as positions, not portfolios, and say so. There
 *     is no delivered AI engagement with a published measurement yet.
 *
 * ── House style ────────────────────────────────────────────────────────────
 *
 * No em-dashes and no multiplication sign anywhere in this file, per section 1
 * of BRAND-DESIGN-GUIDELINE.md. The separator in the positioning line is a
 * pipe. Every section is written so it still answers its question when an AI
 * system quotes it away from the rest of the page, which means the technology
 * is named rather than referred to as "the platform".
 */

import type { Anchor } from './expertise';
import { PRICING } from './pricing';

/* ═══════════════════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════════════════ */

/**
 * Section 02. The direct answer, written for a person who has just arrived
 * from a search and for the AI systems that now summarise these pages.
 *
 * `answer` is held to 60 to 120 words on purpose: shorter and it says nothing
 * useful, longer and it stops being extractable as a single passage.
 */
export interface QuickAnswer {
  answer: string;
  /** Business types this genuinely suits. Three to five. */
  bestFor: readonly string[];
}

/**
 * Section 03. A business problem, not a service.
 *
 * The three fields are the whole point: a symptom the reader recognises, why
 * it costs them something, and only then what the technology does about it.
 * Leading with the capability is what makes a landing page read as a brochure.
 */
export interface TechProblem {
  /** The symptom, phrased the way the person with the problem would phrase it. */
  symptom: string;
  /** Why it matters, in business terms. */
  body: string;
  /** What the technology can actually do about it. */
  opportunity: string;
  /** A button to the form, with this problem already filled in. */
  ask?: { label: string; service: string; message: string };
}

/**
 * Section 04. The five stages, identical in name across every technology page
 * because the method genuinely is the same one. The bodies are specific to the
 * technology, which is what keeps this from being the filler that repeated
 * methodology sections usually are.
 */
export interface ApproachStage {
  num: string;
  /** UNDERSTAND, ARCHITECT, BUILD, OPTIMIZE, SCALE. */
  title: string;
  /** The four things the stage covers. Rendered as a list, not a sentence. */
  covers: readonly string[];
  body: string;
}

/** Section 05. Capabilities grouped by what they are for, not listed flat. */
export interface CapabilityGroup {
  group: string;
  items: readonly string[];
}

/**
 * Section 06. One practical AI application.
 *
 * Five fields, and all five are required, because "AI-powered" with no
 * mechanism attached is the exact thing CONTENT-PRINCIPLES.md §2 bans. If an
 * application cannot be described down to where a human still has to look at
 * it and what it cannot do, it does not go on the page.
 */
export interface AiApplication {
  title: string;
  /** What it does. */
  what: string;
  /** How it works, concretely enough to be argued with. */
  how: string;
  /** Where the value shows up. */
  value: string;
  /** Where a human still reviews the output. */
  human: string;
  /** What it does not do. Never optional. */
  limit: string;
}

/** Section 07. One tier of the architecture diagram, top to bottom. */
export interface ArchLayer {
  name: string;
  detail: string;
  /** The named technologies at this tier. Only ones actually used. */
  tech: readonly string[];
}

/** Section 08. The honest two columns. */
export interface FitTest {
  goodFit: readonly string[];
  thinkTwice: readonly string[];
}

/**
 * Section 09. A comparison against genuinely alternative choices.
 *
 * `columns[0]` is always this page's technology. No row declares a winner: the
 * cells describe behaviour, and the reader draws the conclusion. A comparison
 * table that grades the page's own subject highest on every row is an
 * advertisement with gridlines.
 */
export interface Comparison {
  /** What is being compared. First entry is this page's technology. */
  columns: readonly string[];
  rows: readonly { criterion: string; cells: readonly string[] }[];
  /** The sentence that stops the table being read as a ranking. */
  note: string;
  /** Links to the pages for the other columns. */
  links: readonly Anchor[];
}

/**
 * Section 11. A business outcome.
 *
 * `metric` is optional and stays empty unless the number is in the verified
 * record. `context` is not optional when there is a metric: a percentage with
 * no account of where it happened and what was changed is unsupported, which
 * CONTENT-PRINCIPLES.md §1 treats as invention.
 */
export interface Outcome {
  /** Only from the verified record. Omitted rather than estimated. */
  metric?: string;
  label: string;
  body: string;
  /** Where the number came from. Required whenever `metric` is set. */
  context?: string;
}

/** One finished build, in words. No figure unless one is in the record. */
export interface Proof {
  title: string;
  platform: string;
  body: string;
  /** A case in lib/brand.ts, for its picture and its page. */
  caseId?: string;
  /** Where to read more when there is no case page. */
  link?: Anchor;
}

/** A job for AI on this platform, and how its result is checked. */
export interface AiJob {
  title: string;
  problem: string;
  solution: string;
  stack: readonly string[];
  /** What is measured. Never a figure: no AI result is in the record. */
  kpi: string;
  /** The page that owns the subject. */
  more: Anchor;
  ask: { label: string; message: string };
}

export interface TechFaq {
  q: string;
  a: string;
}

export interface Technology {
  slug: string;
  /** Nav and card label. Short. */
  label: string;
  /** The word that fills [TECHNOLOGY] in the section headings. */
  name: string;
  /** Eyebrow above the H1. Pipe separator, never a multiplication sign. */
  eyebrow: string;
  /** The single H1, held as lines so each break does typographic work. */
  h1: readonly string[];
  /** Two or three sentences under the H1. */
  lede: string;
  /** Hero and final calls to action, in this technology's own words. */
  cta: string;
  /** <title>, kept under about 60 characters. */
  title: string;
  /** Meta description, kept under about 155 characters. */
  description: string;

  quickAnswer: QuickAnswer;
  problems: readonly TechProblem[];
  approach: readonly ApproachStage[];
  capabilities: readonly CapabilityGroup[];
  ai: readonly AiApplication[];
  architecture: readonly ArchLayer[];
  fit: FitTest;
  comparison: Comparison;
  /** Work item ids, resolved against WORK_ITEMS in lib/home.ts at render time. */
  cases: readonly string[];
  /** Article slugs, resolved against POSTS in lib/posts.ts. */
  posts: readonly string[];
  /** One line saying why these particular cases are on this page. */
  casesNote: string;
  outcomes: readonly Outcome[];
  /** The sentence that qualifies the outcomes above. */
  outcomesNote: string;
  faqs: readonly TechFaq[];
  related: readonly Anchor[];
  /** Section 15. The closing question, held as lines like the H1. */
  finalHeadline: readonly string[];

  /* The rest is optional: only a page written to be hired from has it. */

  /** Price and risk, beside the first button. */
  heroNote?: string;
  /** Replaces the project tabs, and moves the work above "What is". */
  proof?: { items: readonly Proof[]; note: string };
  /** Cards in place of the `ai` list. The jobs also go in the Service node. */
  aiWork?: {
    lines: readonly string[];
    lede: string;
    items: readonly AiJob[];
    offer: { title: string; body: string; price: string; ask: { label: string; message: string } };
    example: {
      title: string;
      note: string;
      /** Names the source when it is not a product. */
      from?: string;
      facts: readonly string[];
      draft: string;
      /** The line a person takes out of the draft. */
      wrong: string;
      final: string;
      why: string;
    };
    note: string;
  };
  /** The Service node, when the label alone says too little. */
  service?: {
    name: string;
    type: string;
    description: string;
    audience: string;
    countries: readonly string[];
    places: readonly string[];
  };
}

/** Every technology page lives at the root. */
export function techHref(slug: string): string {
  return `/${slug}/`;
}

/**
 * The five methodology stages, by name. Exported so the pages cannot drift
 * into five different methodologies while claiming to share one.
 */
export const STAGE_NAMES = ['Understand', 'Architect', 'Build', 'Optimize', 'Scale'] as const;

/* ═══════════════════════════════════════════════════════════════
   SHOPIFY
   Search intent: commercial and informational. A buyer comparing
   platforms, or one already on Shopify whose store has stopped
   moving. Both need the same thing first: where the platform stops.
   ═══════════════════════════════════════════════════════════════ */

const SHOPIFY: Technology = {
  slug: 'shopify',
  label: 'Shopify',
  name: 'Shopify',
  eyebrow: 'Yuvraj Raulji | Shopify',
  h1: ['Shopify commerce', 'built for growth.'],
  lede:
    'Shopify looks after payments security, uptime and platform upgrades for you. That leaves the parts that affect your sales: the theme, the checkout, the apps you run and how easily people find your products. I can help with all of those.',
  cta: 'Start a project',
  heroNote: `From ${PRICING.hourly.tiers[0].display} an hour for international clients. The first 30-minute call is free.`,
  title: 'Shopify Plus Consultant & AI Automation | Yuvraj Raulji',
  description:
    'Shopify and Shopify Plus consultant in India. Themes, checkout and speed, plus AI for product data, orders and support. The first 30-minute call is free.',

  quickAnswer: {
    answer:
      'Shopify is a hosted commerce platform. It runs your storefront, checkout and payments as a service, so you do not manage servers, payment security or upgrades. It suits brands that sell their own products and want to be trading within weeks. It is less suited to negotiated pricing, quotes and multi-level approvals. Businesses that need those often look at Magento.',
    bestFor: [
      'D2C brands selling their own catalogue',
      'Retail moving online, or online and in store',
      'Growing brands without a platform team',
      'Multi-channel selling across web, social and marketplaces',
    ],
  },

  problems: [
    {
      symptom: 'Traffic is fine, conversion is not',
      body:
        'Most people leave at the checkout. Extra fields, a forced login or an unclear step is often enough to lose them.',
      opportunity:
        'We shorten the form, improve guest checkout and address entry, and check the order of payment options. Shopify Plus allows more changes, such as checkout extensions.',
      ask: {
        label: 'Fix my checkout',
        service: 'SEO, speed or conversion',
        message: 'Traffic is fine on my Shopify store, but conversion is not.',
      },
    },
    {
      symptom: 'Nobody can change the theme safely',
      body:
        'Years of edits sit on top of a purchased theme, so every small request goes to a developer.',
      opportunity:
        'With proper sections and blocks, your team can make everyday changes without a developer.',
      ask: {
        label: 'Fix my theme',
        service: 'Improve or move my store',
        message: 'Nobody can change my Shopify theme safely.',
      },
    },
    {
      symptom: 'The app bill is bigger than the development budget',
      body:
        'Several apps do the same job and some load scripts on every page. You pay in fees and in speed.',
      opportunity:
        'I check what each app costs in money, page weight and lock-in. Some can be replaced with a little Liquid code.',
      ask: {
        label: 'Fix my app bill',
        service: 'Improve or move my store',
        message: 'My Shopify app bill is too high.',
      },
    },
    {
      symptom: 'Search finds nothing for products you stock',
      body:
        'Customers use their own words, which may not match your product titles. They see an empty page and leave.',
      opportunity:
        'AI search matches meaning as well as words. We measure it by how many searches return nothing.',
      ask: {
        label: 'Fix my search',
        service: 'AI and automation',
        message: 'Search on my Shopify store finds nothing for products I stock.',
      },
    },
    {
      symptom: 'The brand has outgrown the store',
      body:
        'You want to sell abroad, sell wholesale or offer a configurator, and the theme cannot do it.',
      opportunity:
        'The answer may be Shopify Plus, a headless storefront or another platform. The costs are very different, so we compare them first.',
      ask: {
        label: 'Plan the next step',
        service: 'Improve or move my store',
        message: 'My brand has outgrown its Shopify store.',
      },
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'How you make money, who buys, how they browse, and what happens after an order. Many design requests turn out to be about products or operations, which is cheaper to fix.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'Theme sections, the app list, and connections to your ERP, CRM, delivery and analytics. It is easier to plan these before the first template.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'Liquid themes, the Storefront API where it is needed, and checkout changes that Shopify supports. Product pages are built around how your customers browse.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'Checkout first, then scripts, Core Web Vitals, collection pages and GA4 tracking.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'AI search, better product data and automated order tasks. These come after the store is already selling well.',
    },
  ],

  capabilities: [
    {
      group: 'Commerce experience',
      items: ['Theme and section architecture', 'Navigation and collections', 'On-site search', 'Product pages', 'Checkout and Shop Pay'],
    },
    {
      group: 'Integrations',
      items: ['ERP and inventory', 'CRM and marketing', 'Payment gateways', 'Fulfilment and logistics', 'GA4 and GTM'],
    },
    {
      group: 'Operations',
      items: ['Catalogue and variants', 'Order workflows', 'Inventory sync', 'Returns', 'Shopify Flow automation'],
    },
    {
      group: 'Growth',
      items: ['Conversion rate optimization', 'Core Web Vitals', 'Technical SEO', 'Retention and subscriptions', 'Multi-channel selling'],
    },
    {
      group: 'AI',
      items: ['Semantic product search', 'Recommendations', 'Better product data', 'Answering common questions', 'Operations automation'],
    },
  ],

  /* The cards in `aiWork` say this instead. */
  ai: [],

  aiWork: {
    lines: ['Generative AI and AI automation', 'for Shopify.'],
    lede: 'AI is useful when it removes a job someone repeats every week. These are the five I would look at first.',
    items: [
      {
        title: 'Product data and descriptions',
        problem: 'Hundreds of products have thin or copied descriptions, and nobody has time to rewrite them.',
        solution: 'AI drafts from your real product facts. Rules catch gaps, and a person approves before anything goes live.',
        stack: ['LLM API', 'Shopify Admin API', 'metafields', 'n8n'],
        kpi: 'Drafts approved without edits, and minutes per product.',
        more: { href: '/services/generative-ai/', label: 'Generative AI services' },
        ask: { label: 'Fix my product data', message: 'I want AI to help with product data and descriptions on my Shopify store.' },
      },
      {
        title: 'Order and report automation',
        problem: 'Your team copies orders between Shopify, sheets and the courier. Mistakes show up late.',
        solution: 'Shopify Flow handles steps inside Shopify, and n8n handles the rest. Failed steps retry and alert someone.',
        stack: ['Shopify Flow', 'n8n', 'webhooks', 'Admin API'],
        kpi: 'Manual touches per order, and failed runs caught.',
        more: { href: '/services/workflow-automation/', label: 'Workflow automation' },
        ask: { label: 'Automate my orders', message: 'I want to automate order work or reports on my Shopify store.' },
      },
      {
        title: 'Support assistant',
        problem: 'Customers keep asking “Where is my order?” and “Can I return this?”',
        solution: 'Policy answers come from your own documents. Order status comes from a live lookup after sign-in. Refunds go to a person.',
        stack: ['RAG', 'vector database', 'Customer Accounts MCP'],
        kpi: 'Tickets solved without a person, and wrong answers in a weekly sample.',
        more: { href: '/services/rag-llm-applications/', label: 'RAG and LLM applications' },
        ask: { label: 'Plan my assistant', message: 'I want an assistant that answers order and policy questions on my Shopify store.' },
      },
      {
        title: 'Search that understands meaning',
        problem: 'Shoppers type “plant for a dark corner” and see no results.',
        solution: 'Search matches meaning as well as words, then filters by stock and price.',
        stack: ['Embeddings', 'vector search', 'Storefront API'],
        kpi: 'Searches with no results, and searches that lead to the cart.',
        more: { href: '/ai-search/', label: 'AI search' },
        ask: { label: 'Improve my search', message: 'I want search on my Shopify store to understand what shoppers mean.' },
      },
      {
        title: 'MCP and AI agents',
        problem: 'AI assistants cannot reach your stock, prices or ERP safely.',
        solution: 'Use Shopify’s own MCP servers where they fit. Build a custom one only for the gaps, starting read-only.',
        stack: ['MCP', 'Shopify UCP endpoints', 'Next.js or Hydrogen', 'Node.js'],
        kpi: 'Tool calls that succeed, and actions stopped for approval.',
        more: { href: '/services/ai-agents/', label: 'AI agents' },
        ask: { label: 'Connect my store', message: 'I want to connect my Shopify store to AI agents or MCP.' },
      },
    ],
    offer: {
      title: 'Bring one task your team repeats every week.',
      body: 'On the call I tell you if it needs AI, a simple workflow or nothing.',
      price: `Generative AI work from ${PRICING.hourly.tiers[2].display} an hour. The first 30-minute call is free.`,
      ask: { label: 'Talk about one task', message: 'One task my team repeats every week is: ' },
    },
    example: {
      title: 'One product, from facts to approved text',
      note: 'An example with a made-up product.',
      facts: ['Snake plant', 'low light', 'water every two weeks', '15 cm pot'],
      draft: 'An upright plant for a dark corner. Water it every two weeks.',
      wrong: 'Safe for pets.',
      final: 'An upright plant for a dark corner. Water it every two weeks. Comes in a 15 cm pot.',
      why: 'The product facts never said it was safe for pets, so a person took that line out.',
    },
    note: 'AI is the newest part of my work, and I do not have a published AI result yet. My nine years are in the eCommerce systems it has to connect to. We start with one small job and measure it.',
  },

  architecture: [
    { name: 'Customer', detail: 'Web, mobile and social, arriving from search, paid and email.', tech: ['Browser', 'Shop app'] },
    { name: 'Storefront', detail: 'The Shopify theme, or a headless front end when the front end needs its own release cycle.', tech: ['Liquid', 'Sections', 'Hydrogen', 'Next.js'] },
    { name: 'Commerce platform', detail: 'Catalogue, pricing, cart and the hosted checkout Shopify does not hand over.', tech: ['Shopify', 'Shopify Plus', 'Checkout extensions'] },
    { name: 'APIs and events', detail: 'How everything else talks to the platform, and how the platform tells everything else what happened.', tech: ['Storefront API', 'Admin API', 'Webhooks', 'Shopify Flow'] },
    { name: 'Business systems', detail: 'The systems that were there before the store and will outlast it.', tech: ['ERP', 'CRM', 'Payments', 'Fulfilment'] },
    { name: 'Data', detail: 'Tracking events defined for your store.', tech: ['GA4', 'GTM', 'Server-side events'] },
    { name: 'AI', detail: 'Sits on the catalogue and the search layer, reading through the same APIs.', tech: ['Semantic search', 'Enrichment pipeline', 'Recommendations'] },
  ],

  fit: {
    goodFit: [
      'Speed to market matters more than platform flexibility',
      'You sell your own products',
      'Checkout reliability and PCI scope you would rather not own',
      'A team that will merchandise the store themselves after launch',
      'A merchandising cadence measured in days, not quarters',
    ],
    thinkTwice: [
      'Quote-driven pricing, negotiated terms or multi-level approvals',
      'A catalogue whose structure needs custom entity modelling',
      'Several stores with very different catalogues and rules',
      'Integration requirements that need control over the checkout server side',
      'A cost model where platform fees on volume outweigh the operating saving',
    ],
  },

  comparison: {
    columns: ['Shopify', 'Magento', 'WooCommerce'],
    rows: [
      { criterion: 'Speed to launch', cells: ['Weeks', 'Months', 'Weeks to months'] },
      { criterion: 'Customization', cells: ['Within platform limits', 'Effectively unlimited', 'Unlimited, at plugin quality'] },
      { criterion: 'Enterprise complexity', cells: ['Plus, up to a point', 'Where it is strongest', 'Rarely the right answer'] },
      { criterion: 'Operations', cells: ['Managed for you', 'You own the operating cost', 'You own the operating cost'] },
      { criterion: 'Scalability', cells: ['Handled by the platform', 'Yours to engineer', 'Yours to engineer'] },
      { criterion: 'Content ecosystem', cells: ['Adequate', 'Adequate', 'Best of the three'] },
      { criterion: 'Headless capability', cells: ['Storefront API, Hydrogen', 'GraphQL, mature', 'REST, workable'] },
      { criterion: 'AI opportunity', cells: ['Search and catalogue', 'Search, catalogue, operations', 'Search and content'] },
    ],
    note:
      'The right choice depends on what limits your business: time, complexity or content. If you will never use Magento’s flexibility, you will pay for it anyway. If you expect to sell through quotes, check that Shopify can handle them before you choose it.',
    links: [
      { href: '/magento/', label: 'Magento for quote-driven, multi-store and catalogue complexity' },
      { href: '/woocommerce/', label: 'WooCommerce for content-led commerce inside WordPress' },
      { href: '/headless-commerce/', label: 'headless commerce when the front end needs its own roadmap' },
    ],
  },

  cases: ['plant-store', 'sports-nutrition'],
  posts: ['shopify-plus-vs-magento2-2026', 'shopify-headless-nextjs-guide', 'cro-double-conversion'],
  casesNote:
    'Two D2C stores, and the Magento B2B work behind my advice on when Shopify is not enough.',
  proof: {
    items: [
      {
        title: 'Online plant store',
        platform: 'Shopify',
        caseId: 'plant-store',
        body:
          'Customers buy on their phones, so I built custom product pages and joined OTP login and GoKwik’s one-page checkout into one store. Product page features live in the theme, which avoids extra app scripts.',
      },
      {
        title: 'Sports nutrition store',
        platform: 'Magento 2 and Shopify',
        caseId: 'sports-nutrition',
        body:
          'I built the catalogue structure, filters and checkout. Most of the checkout work was removing fields and steps.',
      },
      {
        title: 'B2B platform',
        platform: 'Magento 2',
        link: { href: '/magento/#outcomes', label: 'See the Magento results' },
        body:
          'Page load times came down after work on Varnish, Redis, full-page cache, a CDN and the database. B2B orders and quotes were automated, with approval steps built in.',
      },
    ],
    note:
      'On your store, we record speed, checkout completion and failed searches before I start, then compare them after launch.',
  },
  service: {
    name: 'Shopify and Shopify Plus consulting, AI automation and generative AI',
    type: 'Shopify consulting and AI automation',
    description:
      'Shopify and Shopify Plus development, with generative AI for product data, n8n and Shopify Flow automation, RAG assistants and MCP integrations, done directly by Yuvraj Raulji.',
    audience: 'D2C brands, retailers and multi-channel sellers',
    countries: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
    places: ['Europe'],
  },

  outcomes: [
    {
      label: 'Checkout completion',
      body:
        'Fewer fields, a good guest checkout and the right payment order. For the plant store, this meant OTP login and a GoKwik one-page checkout for customers in India.',
    },
    {
      label: 'Faster store changes',
      body:
        'With sections and blocks, your team can make routine changes. You can measure it by how many go live each month without a developer.',
    },
    {
      label: 'Page weight and Core Web Vitals',
      body:
        'Removing apps that load scripts is often the biggest speed gain on an older store.',
    },
    {
      label: 'Searches that find something',
      body:
        'The share of searches with no results is easy to measure and often ignored.',
    },
  ],
  outcomesNote:
    'What changes in your store depends on where it starts, so we measure it before and after.',

  faqs: [
    {
      q: 'How much does a Shopify Plus consultant cost?',
      a: `The cost depends on scope and experience. My Shopify and Shopify Plus work starts at ${PRICING.hourly.tiers[0].display} an hour for international clients. In India, monthly work starts at ${PRICING.monthly.tiers[0].display}, with a six-month minimum. Shopify’s own platform fee is separate. Larger projects are quoted after a free first call.`,
    },
    {
      q: 'When should I migrate from Magento to Shopify?',
      a: 'Migrate when running Magento costs more than its flexibility earns you: hosting, upgrades, security patches and developer time. Stay on Magento if you depend on negotiated pricing, quotes, multi-level approvals or complex catalogues. First plan URLs, redirects, order history and integrations, where most of the risk sits.',
    },
    {
      q: 'Why is my Shopify store slow?',
      a: 'Usually because of apps. Many load scripts on every page, and some leave code behind after removal. Next come large images and heavy theme code. Test on an ordinary phone, remove unused apps, then compress images. Aim for LCP under 2.5 seconds, INP under 200 milliseconds and CLS under 0.1.',
    },
    {
      q: 'How do you use generative AI on a large Shopify catalogue?',
      a: 'Start with clean product data. The AI drafts descriptions, attributes and SEO text from your own product facts, in batches. Rules catch missing or invented details, and a person approves each batch before it goes live through the Shopify Admin API. Track the approval rate and the time per product.',
    },
    {
      q: 'Should I use Shopify Flow or n8n for automation?',
      a: 'Use Shopify Flow when the trigger and the action both sit inside Shopify, such as tagging orders or flagging low stock. Use n8n when the work crosses systems, such as an ERP, a courier, a spreadsheet or an AI model. You can use both, joined by webhooks.',
    },
    {
      q: 'Can a RAG assistant answer order and policy questions on Shopify?',
      a: 'Yes, in two separate ways. Policy answers come from RAG, which finds the right passage in your own documents and cites it. Order status comes from a live API call after the customer signs in, never from stored text. Anything unclear, and any refund, goes to a person.',
    },
    {
      q: 'Which MCP server does a Shopify store need?',
      a: 'It depends on the job. Shopify’s own MCP servers cover catalogue search, carts, checkout and signed-in customer orders. Build a custom MCP server only when an assistant must also reach your ERP, stock or pricing system. Start with read-only tools, and ask for approval before any change.',
    },
    {
      q: 'What is Shopify?',
      a: 'Shopify is a hosted eCommerce platform. It runs your storefront, products, cart and checkout, and looks after servers, security and updates. In return you pay platform fees and accept some limits on customization.',
    },
    {
      q: 'Who is Shopify best suited for?',
      a: 'Brands that sell their own products, want to start quickly and do not want to run servers. It suits D2C, retailers moving online and businesses that sell on several channels.',
    },
    {
      q: 'Is Shopify suitable for a growing commerce business?',
      a: 'Yes. Shopify handles traffic peaks, checkout, card security and updates as you grow. Think again when you need something it cannot do, whatever your revenue is.',
    },
    {
      q: 'Can Shopify integrate with ERP and CRM systems?',
      a: 'Yes, through the Admin API and webhooks. First decide which system owns customers and stock, and what happens when they disagree. Most problems come from skipping that step.',
    },
    {
      q: 'Can Shopify support headless commerce?',
      a: 'Yes, through the Storefront API with Hydrogen or Next.js. It makes sense if your storefront needs its own release schedule. If you only want a faster site, fixing the theme and apps usually costs less.',
    },
    {
      q: 'Can AI be integrated with Shopify?',
      a: 'Yes. The most useful options are AI search, product data drafted by AI and checked by a person, and product recommendations. Chat widgets are requested most often and usually help least.',
    },
    {
      q: 'How can Shopify improve eCommerce conversion?',
      a: 'Start with the checkout, then the product page, then search. Fewer fields and a good guest checkout usually do more than a new design.',
    },
    {
      q: 'Shopify or Magento: which is better?',
      a: 'It depends on your business. Shopify is quicker to launch and cheaper to run. Magento handles complicated catalogues, quotes, multiple stores and B2B better. Check whether your pricing and approval rules work in a hosted checkout.',
    },
    {
      q: 'Do you work on Shopify Plus?',
      a: 'Yes. Plus is worth paying for if you need checkout changes, several stores or higher API limits. Reaching a certain revenue is not a reason by itself.',
    },
  ],

  related: [
    { href: '/ecommerce-audit/', label: 'eCommerce technical audit', note: 'Find what the current platform is costing before deciding whether to move.' },
    {
      href: '/services/shopify-development/',
      label: 'Shopify development, for building on the platform',
      note: 'Theme architecture, private apps and app consolidation, on any plan.',
    },
    {
      href: '/services/shopify-plus-development/',
      label: 'Shopify Plus, and what the tier is for',
      note: 'Checkout extensibility, Functions and B2B, which are the only reasons to pay for it.',
    },
    { href: '/magento/', label: 'Magento commerce', note: 'Where Shopify stops fitting: quotes, approvals, multi-store.' },
    {
      href: '/magento-shopify-migration/',
      label: 'Magento to Shopify migration',
      note: 'The decision itself, its cost drivers, and when staying put is the better answer.',
    },
    { href: '/nextjs/', label: 'Next.js', note: 'For a storefront decoupled from Shopify over the Storefront API.' },
    {
      href: '/magento/migration/',
      label: 'Moving a store onto Magento 2',
      note: 'The shape of the work when the complexity turns out to be real.',
    },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'When the front end needs its own roadmap.' },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'The catalogue and search work that pays on a D2C store.' },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Being findable when the answer arrives before the link.' },
    { href: '/woocommerce/', label: 'WooCommerce', note: 'If the business is content first and commerce second.' },
    { href: '/work/', label: 'Selected work', note: 'The builds behind all of this.' },
  ],

  finalHeadline: ['Is Shopify the right', 'move for your business?'],
};

/* ═══════════════════════════════════════════════════════════════
   AI SEARCH AND GEO
   Search intent: informational and strategic. Nobody buys "AI
   search" off a landing page. They arrive trying to work out
   whether the change in search is real and what it means for a
   business that has spent a decade optimising for a ranked list.

   Written as a position, not a portfolio. The technical SEO record
   behind it is real and is named as such; there is no delivered AI
   search engagement with a published measurement, and the page
   says so rather than implying otherwise.
   ═══════════════════════════════════════════════════════════════ */

const AI_SEARCH: Technology = {
  slug: 'ai-search',
  label: 'AI Search',
  name: 'AI search',
  eyebrow: 'Yuvraj Raulji | AI Search',
  h1: ['The next search', 'experience is', 'conversational.'],
  lede:
    'Search has changed in two places. Shoppers on your site describe what they want in their own words, and keyword search often returns nothing. Outside your site, AI assistants read your pages and answer for you. I work on both, so people and machines can understand what you sell.',
  cta: 'Discuss an AI search opportunity',
  title: 'AI Search Consultant for eCommerce | Yuvraj Raulji',
  description:
    'AI search consulting for eCommerce: semantic search, Generative Engine Optimization, and being cited by AI answer engines. What works, what is speculation.',

  quickAnswer: {
    answer:
      'AI search covers two things. On your own site, it is search that understands what a shopper means, even when the words do not match the product title. Outside your site, it is making your pages easy for AI assistants to read and cite, often called Generative Engine Optimization. Both help people find you when they ask a question in their own words.',
    bestFor: [
      'Catalogues large enough that customers search rather than browse',
      'Businesses whose buyers now start in an AI assistant',
      'Content-led brands that earn traffic through explanation',
      'Any site where the no-result page is a real share of sessions',
    ],
  },

  problems: [
    {
      symptom: 'Customers search and find nothing',
      body:
        'They came ready to buy, saw an empty page and left. Few stores track how often this happens.',
      opportunity:
        'AI search matches meaning, and keyword search stays for SKUs and model numbers. We compare the number of empty results before and after.',
    },
    {
      symptom: 'AI answers describe your business wrongly',
      body:
        'People ask AI assistants what you sell and on what terms, and the answer may be incorrect.',
      opportunity:
        'Clear definitions, direct answers, schema that matches the page and a named author all help these tools read your site.',
    },
    {
      symptom: 'Rankings hold but visits fall',
      body:
        'You still rank in the same place, but people get their answer from the results page and do not click.',
      opportunity:
        'We help your content get quoted in those answers, and put more effort into searches where people still need to visit a page.',
    },
    {
      symptom: 'Search depends on a list of synonyms',
      body:
        'Each new category needs more words added by hand, and nobody keeps the list up to date.',
      opportunity:
        'AI search understands most of these words already, so the list becomes much shorter.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'I read your search logs first. They show what customers call your products and where they gave up.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'Which fields to search by meaning, which to match exactly, and how the index stays up to date with your catalogue.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'Search by meaning combined with exact matching for SKUs. On your public pages, clear content and schema for AI tools.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'We review failed searches every month, check what AI tools say about you, and correct the content behind any wrong answer.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'Better product data first, then ranking based on what customers do.',
    },
  ],

  capabilities: [
    {
      group: 'On-site search',
      items: ['Semantic and vector retrieval', 'Hybrid keyword ranking', 'Faceting and filters', 'No-result recovery', 'Search analytics'],
    },
    {
      group: 'Discovery',
      items: ['Query intent classification', 'Category and collection mapping', 'Recommendations', 'Merchandising rules'],
    },
    {
      group: 'GEO and AI visibility',
      items: ['Content structure for extraction', 'Schema.org and entity clarity', 'llms.txt', 'Citation monitoring', 'Author and record signals'],
    },
    {
      group: 'Technical SEO',
      items: ['Crawlability and indexation', 'Canonical and URL structure', 'Core Web Vitals', 'Structured data validation'],
    },
    {
      group: 'Measurement',
      items: ['Searches with no results', 'Sales from search', 'Query coverage', 'AI answer accuracy'],
    },
  ],

  ai: [
    {
      title: 'Search by meaning',
      what: 'Ranks results by what the customer means, as well as the words they use.',
      how: 'Products and searches are compared by meaning. Keyword search still handles exact codes, so a SKU search works as before.',
      value: 'Fewer searches with no results and more sales from search.',
      human: 'Someone checks the failed searches every month.',
      limit: 'It cannot make up for poor product data.',
    },
    {
      title: 'Understanding the search',
      what: 'Works out whether a customer wants one item, is comparing options, or is checking if you stock something.',
      how: 'Each type of search gets a result page that suits it.',
      value: 'Fewer dead ends, and a clearer view of what customers expect you to sell.',
      human: 'You decide whether to stock the missing products.',
      limit: 'It works well for common searches and less well for unusual ones.',
    },
    {
      title: 'Generative Engine Optimization',
      what: 'Makes your content easier for AI tools to read, understand and quote.',
      how: 'Direct answers, clear definitions, schema that matches the page, a named author and an llms.txt file.',
      value: 'You are more likely to be described correctly when people ask an AI tool.',
      human: 'Someone checks what those tools say about your business.',
      limit: 'It cannot force an AI tool to mention you, and nobody can guarantee that.',
    },
    {
      title: 'Better product data for search',
      what: 'Fills in the attributes and descriptions that search depends on.',
      how: 'It drafts missing fields from your data, supplier files and images, in batches for review.',
      value: 'Often the cheapest way to improve search, because the search engine itself stays the same.',
      human: 'A person approves everything before it goes live.',
      limit: 'If the source data is wrong, the draft will be wrong too.',
    },
  ],

  architecture: [
    { name: 'Customer', detail: 'Typing in their own language, on your site or in an assistant that answers before it links.', tech: ['On-site search', 'AI assistants'] },
    { name: 'Query layer', detail: 'Understanding the query before deciding what to retrieve.', tech: ['Intent classification', 'Query parsing'] },
    { name: 'Retrieval', detail: 'Search by meaning and by exact words, together.', tech: ['Vector index', 'Keyword index', 'Hybrid ranking'] },
    { name: 'Content and catalogue', detail: 'The source of truth. Everything above is a projection of this, and inherits its gaps.', tech: ['Product data', 'Attributes', 'Editorial content'] },
    { name: 'Structure', detail: 'Helps AI tools read and quote your content.', tech: ['Schema.org', 'llms.txt', 'Semantic HTML'] },
    { name: 'Measurement', detail: 'The numbers that decide whether any of it worked.', tech: ['Searches with no results', 'Search conversion', 'Citation checks'] },
  ],

  fit: {
    goodFit: [
      'A catalogue large enough that customers use search',
      'Search logs full of queries that return nothing',
      'Content that earns its traffic by explaining something',
      'Product data good enough to be worth retrieving',
      'Someone in the business who will read the failing queries',
    ],
    thinkTwice: [
      'A catalogue of a few dozen products, where good navigation beats any search engine',
      'Product data that is too thin for better search to help',
      'An expectation that GEO controls what an AI system says about you',
      'No baseline measurement, which makes the result unarguable in both directions',
      'A business hoping this replaces the technical SEO it has not done',
    ],
  },

  comparison: {
    columns: ['AI search', 'Keyword search', 'Classic SEO'],
    rows: [
      { criterion: 'Matches on', cells: ['Meaning', 'Exact terms', 'Terms and links'] },
      { criterion: 'Handles unseen phrasing', cells: ['Yes', 'Only with synonyms', 'Partly'] },
      { criterion: 'Exact SKU lookup', cells: ['Needs a keyword fallback', 'Its strongest case', 'Not applicable'] },
      { criterion: 'Maintenance', cells: ['Index freshness', 'Synonym lists', 'Ongoing content work'] },
      { criterion: 'Setup cost', cells: ['Moderate', 'Low', 'Low to moderate'] },
      { criterion: 'Where it acts', cells: ['On your site', 'On your site', 'In front of your site'] },
      { criterion: 'Measured by', cells: ['No-result rate, search conversion', 'Same, on a lower ceiling', 'Rankings, sessions, citations'] },
      { criterion: 'Fails by', cells: ['Confident wrong ranking', 'Returning nothing', 'Slow, visible decline'] },
    ],
    note:
      'These work together. Most good systems use AI for meaning, keywords for exact codes, and technical SEO so that pages can be found at all.',
    links: [
      { href: '/ai-commerce/', label: 'AI commerce, where search sits alongside catalogue and operations' },
      { href: '/ai-automation/', label: 'AI automation for the processes behind the catalogue' },
      { href: '/shopify/', label: 'Shopify, where semantic search is usually the first AI application worth funding' },
    ],
  },

  cases: ['manufacturing', 'b2b-procurement'],
  posts: ['magento2-seo-technical-audit', 'ai-ecommerce-revenue-2026'],
  casesNote:
    'Search and catalogue work based on technical SEO. I do not have an AI search project with a published result yet.',

  outcomes: [
    {
      label: 'A site built to be found',
      body:
        'Search and content work for an engineering manufacturer, on a site built for discovery and enquiries.',
      context:
        'From the engineering manufacturer project. It came from technical SEO, site structure and content, and not from AI.',
    },
    {
      label: 'Searches with no results',
      body:
        'Each one is a customer who told you what they wanted. It is a useful number to track and to reduce.',
    },
    {
      label: 'Sales from search',
      body:
        'People who search behave differently from people who browse, so measure them separately.',
    },
    {
      label: 'Correct AI answers',
      body:
        'Whether an AI assistant can say what you sell and to whom. You can check this by hand today.',
    },
  ],
  outcomesNote:
    'The manufacturer project was technical SEO and content work. The other items are what I would measure on an AI search project. I do not have one with a published result yet.',

  faqs: [
    {
      q: 'What is AI search?',
      a: 'AI search ranks results by what a query means, as well as the words in it. Customers can describe what they want in their own words and still find it. It is usually combined with keyword search, so SKUs and product codes still match exactly.',
    },
    {
      q: 'What is Generative Engine Optimization?',
      a: 'Generative Engine Optimization (GEO) means making your content easy for AI tools to read, understand and quote correctly. In practice that is direct answers, clear definitions, schema that matches the page, and a named author with real experience.',
    },
    {
      q: 'Is GEO different from SEO?',
      a: 'They overlap a lot. SEO helps you rank in a list of results. GEO helps you get quoted in an AI answer. Both need a site that can be crawled and structured data that matches the page.',
    },
    {
      q: 'Can you guarantee visibility in AI Overviews or ChatGPT?',
      a: 'No, and nobody else can. There is no way to submit your site or control the result. I can make your site easy to read, accurate and clearly linked to a real business.',
    },
    {
      q: 'How does semantic search actually work?',
      a: 'Text is turned into numbers that place similar meanings close together. A search is converted in the same way and matched with the closest products. That is why it can find a product when the words are different.',
    },
    {
      q: 'Will AI search replace keyword search?',
      a: 'No. Keyword search is better for product codes, model numbers and brand names. Most good systems use both and adjust the balance with real searches.',
    },
    {
      q: 'What does AI search cost to run?',
      a: 'Setting it up for your catalogue is fairly cheap. The continuing cost is keeping it up to date as products change and reviewing failed searches.',
    },
    {
      q: 'How do I measure whether AI search worked?',
      a: 'Track three numbers: searches with no results, sales from visitors who searched, and how many searches lead to a click. If you do not record them yet, do that for a month before you change anything.',
    },
    {
      q: 'Does my site need llms.txt?',
      a: 'It is cheap to add, and this site has one at /llms.txt. It is a plain description of your site for AI tools. Those tools do not have to read it, so do not expect results from it alone.',
    },
    {
      q: 'Do you have an AI search case study?',
      a: 'Not one with a published result. My search work so far is technical SEO, including a website for an engineering manufacturer. I will publish an AI search project when I have results to share.',
    },
  ],

  related: [
    {
      href: '/services/geo-aeo-optimization/',
      label: 'GEO and AEO, as a service',
      note: 'Crawler access, clear entities and passages an answer engine can quote.',
    },
    {
      href: '/services/generative-ai/',
      label: 'Generative AI integration, against the platform you are keeping',
      note: 'AI search and assistants that answer from your own data.',
    },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'Search alongside catalogue, ranking and operations.' },
    { href: '/ai-automation/', label: 'AI automation', note: 'Agents, retrieval and the workflows behind the catalogue.' },
    { href: '/shopify/', label: 'Shopify', note: 'Where semantic search is usually the first AI spend worth making.' },
    { href: '/magento/', label: 'Magento', note: 'Catalogue scale, where search failure costs the most.' },
    { href: '/digital-transformation/', label: 'Digital transformation', note: 'When the search problem is really a data problem.' },
    { href: '/insights/', label: 'Writing on search, commerce and AI', note: 'The reasoning, worked out in longer form.' },
  ],

  finalHeadline: ['Is AI search worth', 'your attention yet?'],
};

/* ═══════════════════════════════════════════════════════════════
   MAGENTO
   Search intent: commercial and technical. The deepest part of the
   record, and the platform most often recommended against.
   ═══════════════════════════════════════════════════════════════ */

const MAGENTO: Technology = {
  slug: 'magento',
  label: 'Magento',
  name: 'Magento',
  eyebrow: 'Yuvraj Raulji | Magento',
  h1: ['Magento commerce built', 'for complexity and scale.'],
  lede:
    'Magento is worth its cost when your catalogue, pricing or approval process is complicated and has to stay that way. I have worked on it for nine years, mostly on large and difficult stores. I also tell plenty of people they do not need it.',
  cta: 'Discuss your Magento architecture',
  heroNote: `From ${PRICING.hourly.tiers[0].display} an hour for international clients. The first 30-minute call is free.`,
  title: 'Magento 2 & Adobe Commerce Consultant | AI Automation',
  description:
    'Magento 2 and Adobe Commerce consultant in India. Large catalogues, B2B approvals and speed, plus AI for product data and quotes. The first call is free.',

  quickAnswer: {
    answer:
      'Magento is a commerce platform you host yourself, also sold as Adobe Commerce. It lets you design your own catalogue structure, store setup, pricing rules and approval steps. That makes it a strong choice for large catalogues, several stores or complicated B2B ordering. In return, you are responsible for hosting, caching, upgrades and the developers to look after them.',
    bestFor: [
      'B2B commerce with quotes, contracts and approvals',
      'Multi-store or multi-currency operations',
      'Catalogues large enough that indexing is a planning constraint',
      'Businesses where an ERP or PIM is the system of record',
    ],
  },

  problems: [
    {
      symptom: 'The store is slow and nobody can say why',
      body:
        'Pages take longer to start loading, and real visitors have a slow time even when tests look fine. The cause is usually the cache or the database.',
      opportunity:
        'On a busy B2B platform I used Varnish, Redis, full-page cache, a CDN and database work, with no theme changes.',
      ask: {
        label: 'Fix my store speed',
        service: 'SEO, speed or conversion',
        message: 'My Magento store is slow and nobody can say why.',
      },
    },
    {
      symptom: 'B2B orders need too many people',
      body:
        'Quotes, special prices and approvals go through email and spreadsheets, and everyone waits.',
      opportunity:
        'I built five-level approvals into Magento for development, B2B orders, quotes and vendor management. Orders and quotes then moved through the system and not through email.',
      ask: {
        label: 'Fix my approvals',
        service: 'Improve or move my store',
        message: 'B2B orders on my Magento store need too many people.',
      },
    },
    {
      symptom: 'Each new store is another copy',
      body:
        'The stores have drifted apart, so one change has to be made four times.',
      opportunity:
        'Good website, store and attribute settings let stores share what they have in common. It costs less to do this early.',
      ask: {
        label: 'Plan my stores',
        service: 'Improve or move my store',
        message: 'Each new Magento store we open is another copy.',
      },
    },
    {
      symptom: 'Search engines struggle with your catalogue',
      body:
        'Filter pages use up crawling, category pages are thin and product data is hard to read.',
      opportunity:
        'We set rules for filter pages and canonicals, and organize product data so that search engines, filters and AI tools can use it.',
      ask: {
        label: 'Fix my catalogue SEO',
        service: 'SEO, speed or conversion',
        message: 'Search engines struggle with my Magento catalogue.',
      },
    },
    {
      symptom: 'The ERP connection takes all your time',
      body:
        'Separate scripts sync stock, prices and orders, and a change on either side breaks them.',
      opportunity:
        'We agree which system owns each field and build one clear connection through the Magento API.',
      ask: {
        label: 'Fix my ERP connection',
        service: 'Connect my systems',
        message: 'The connection between Magento and my ERP takes too much time.',
      },
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'Your real pricing rules, who approves what, and which system is right for stock and price. The data model is built from these answers.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'Attribute sets, store setup, price scope and inventory. We settle these before the theme, because they are hard to change once the store has data.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'Custom modules where you need them, approval steps, and caching planned from the start.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'Core Web Vitals from real visitors, checkout, and the SEO work that large catalogues need, such as filter pages and canonicals.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'Better product data, AI search and automated quotes and approvals, all using the rules already in Magento.',
    },
  ],

  capabilities: [
    {
      group: 'Catalogue',
      items: ['Attribute set design', 'Multi-store scope', 'Layered navigation', 'Pricing rules', 'Inventory sources'],
    },
    {
      group: 'B2B commerce',
      items: ['Quotes and negotiation', 'Approval workflows', 'Company accounts', 'Contract pricing', 'Requisition lists'],
    },
    {
      group: 'Integrations',
      items: ['ERP and PIM', 'CRM', 'Payment gateways', 'OMS and fulfilment', 'GraphQL and REST APIs'],
    },
    {
      group: 'Performance',
      items: ['Varnish and Redis', 'Full-page cache', 'Database tuning', 'CDN and image pipeline', 'AWS provisioning'],
    },
    {
      group: 'AI',
      items: ['Catalogue enrichment', 'Semantic search', 'Less manual work', 'Finding differences between systems'],
    },
  ],

  /* The cards in `aiWork` say this instead. */
  ai: [],

  aiWork: {
    lines: ['Generative AI and AI automation', 'for Magento.'],
    lede: 'Large catalogues and B2B orders create a lot of repeated work. These are the five jobs I would look at first.',
    items: [
      {
        title: 'Product data at scale',
        problem: 'Thousands of products have missing attributes, so filters, search and category pages suffer.',
        solution: 'AI drafts the missing fields from supplier files. Rules check them against the attribute set, and a person approves each batch.',
        stack: ['LLM API', 'Magento REST API', 'message queues', 'n8n'],
        kpi: 'Attributes filled in, and drafts approved without edits.',
        more: { href: '/services/generative-ai/', label: 'Generative AI services' },
        ask: { label: 'Fix my product data', message: 'I want AI to help with product data on my Magento store.' },
      },
      {
        title: 'Quote and order automation',
        problem: 'Quote requests arrive by email and PDF, and someone types them in again.',
        solution: 'AI reads the document and prepares a draft. Fixed rules send it to the right person, who approves price and credit.',
        stack: ['n8n', 'LLM API', 'Magento REST API', 'approval rules'],
        kpi: 'Time from request to quote, and drafts a person had to correct.',
        more: { href: '/services/workflow-automation/', label: 'Workflow automation' },
        ask: { label: 'Automate my quotes', message: 'I want to automate quotes or orders on my Magento store.' },
      },
      {
        title: 'Assistant for B2B buyers',
        problem: 'Buyers call your sales team for specifications, delivery terms and order status.',
        solution: 'Answers come from your own documents. Prices and orders come from a live lookup after sign-in, so each company sees only its own.',
        stack: ['RAG', 'vector database', 'Magento GraphQL'],
        kpi: 'Questions solved without a person, and wrong answers in a weekly sample.',
        more: { href: '/services/rag-llm-applications/', label: 'RAG and LLM applications' },
        ask: { label: 'Plan my assistant', message: 'I want an assistant that answers buyer questions on my Magento store.' },
      },
      {
        title: 'Search that understands meaning',
        problem: 'Customers describe what they need, and search only knows your product titles.',
        solution: 'Search by meaning runs next to your current search, so SKUs and part numbers still match exactly.',
        stack: ['Embeddings', 'OpenSearch', 'Magento GraphQL'],
        kpi: 'Searches with no results, and searches that lead to the cart.',
        more: { href: '/ai-search/', label: 'AI search' },
        ask: { label: 'Improve my search', message: 'I want search on my Magento store to understand what customers mean.' },
      },
      {
        title: 'MCP and AI agents',
        problem: 'AI assistants cannot reach your catalogue, prices or ERP safely.',
        solution: 'Use Adobe’s own MCP server where your Adobe Commerce plan supports it. Build a custom one only for the gaps, starting read-only.',
        stack: ['MCP', 'Magento GraphQL', 'Next.js or PWA Studio', 'Node.js'],
        kpi: 'Tool calls that succeed, and actions stopped for approval.',
        more: { href: '/services/ai-agents/', label: 'AI agents' },
        ask: { label: 'Connect my store', message: 'I want to connect my Magento store to AI agents or MCP.' },
      },
    ],
    offer: {
      title: 'Bring one task your team repeats every week.',
      body: 'On the call I tell you if it needs AI, a simple workflow or nothing.',
      price: `Generative AI work from ${PRICING.hourly.tiers[2].display} an hour. The first 30-minute call is free.`,
      ask: { label: 'Talk about one task', message: 'One task my team repeats every week is: ' },
    },
    example: {
      title: 'One product, from facts to approved text',
      note: 'An example with a made-up product.',
      facts: ['Torx bit', 'T25', '25 mm long', 'S2 steel', 'pack of 10'],
      draft: 'T25 Torx bit, 25 mm long, in a pack of 10.',
      wrong: 'Fits every impact driver.',
      final: 'T25 Torx bit, 25 mm long, in a pack of 10. Made from S2 steel.',
      why: 'The product facts never said which tools it fits, so a person took that line out.',
    },
    note: 'I have automated B2B orders and quotes on Magento with fixed rules and no AI. AI is the newest part of my work, and I do not have a published AI result yet. We start with one small job and measure it.',
  },

  architecture: [
    { name: 'Customer', detail: 'Web and mobile, plus the B2B buyer working inside an approval chain.', tech: ['Browser', 'PWA'] },
    { name: 'Storefront', detail: 'Magento templates, or a decoupled front end when the front end needs its own release cycle.', tech: ['Luma / custom theme', 'PWA Studio', 'Next.js'] },
    { name: 'Application', detail: 'The catalogue, pricing, workflow and approval model. This is what you are paying for.', tech: ['Magento 2', 'Adobe Commerce', 'Custom modules', 'PHP'] },
    { name: 'APIs', detail: 'How the front end and every other system reach the platform.', tech: ['GraphQL', 'REST', 'Message queues'] },
    { name: 'Cache and search', detail: 'Designed with the build, not added when the site gets slow.', tech: ['Varnish', 'Redis', 'Full-page cache', 'Elasticsearch / OpenSearch'] },
    { name: 'Business systems', detail: 'Your ERP and other systems, connected with clear rules.', tech: ['ERP', 'PIM', 'CRM', 'OMS', 'Payments'] },
    { name: 'Infrastructure', detail: 'Hosting that can be rebuilt from its settings.', tech: ['AWS EC2', 'RDS', 'S3', 'Nginx', 'Auto-scaling'] },
    { name: 'AI', detail: 'Reads and writes through the same APIs, respecting the price and permission scope.', tech: ['Enrichment pipeline', 'Semantic search', 'Workflow automation'] },
  ],

  fit: {
    goodFit: [
      'More than one storefront, or more than one currency, or both',
      'Pricing that varies by customer, contract or volume',
      'An approval step between the cart and the order',
      'A catalogue large enough that indexing time is a planning constraint',
      'An ERP or PIM that is the system of record for price and stock',
    ],
    thinkTwice: [
      'A single store with a few hundred SKUs and no custom workflow',
      'No engineering capacity to own hosting, caching and upgrades',
      'A team that needs to ship merchandising changes without a developer',
      'Speed to market as the binding constraint',
      'Flexibility bought for a roadmap that has not been written yet',
    ],
  },

  comparison: {
    columns: ['Magento', 'Shopify', 'WooCommerce'],
    rows: [
      { criterion: 'Speed to launch', cells: ['Months', 'Weeks', 'Weeks to months'] },
      { criterion: 'Customization', cells: ['Effectively unlimited', 'Within platform limits', 'Unlimited, at plugin quality'] },
      { criterion: 'Enterprise complexity', cells: ['Where it is strongest', 'Plus, up to a point', 'Rarely the right answer'] },
      { criterion: 'Operations', cells: ['You own the operating cost', 'Managed for you', 'You own the operating cost'] },
      { criterion: 'Scalability', cells: ['Yours to engineer', 'Handled by the platform', 'Yours to engineer'] },
      { criterion: 'Content ecosystem', cells: ['Adequate', 'Adequate', 'Best of the three'] },
      { criterion: 'Headless capability', cells: ['GraphQL, mature', 'Storefront API, Hydrogen', 'REST, workable'] },
      { criterion: 'AI opportunity', cells: ['Search, catalogue, operations', 'Search and catalogue', 'Search and content'] },
    ],
    note:
      'Magento makes sense if you need the things it is better at. A single store with two hundred products will cost less to build and run on Shopify. Check whether your pricing and approval rules work in a hosted checkout.',
    links: [
      { href: '/shopify/', label: 'Shopify, if speed to market is the binding constraint' },
      { href: '/woocommerce/', label: 'WooCommerce for content-led commerce at a smaller scale' },
      { href: '/headless-commerce/', label: 'headless commerce on the Magento GraphQL layer' },
    ],
  },

  cases: ['b2b-procurement', 'marketplace', 'sports-nutrition'],
  posts: [
    'magento2-seo-technical-audit',
    'magento2-checkout-optimization',
    'aws-magento2-server-setup',
    'magento2-pwa-studio-headless',
    'shopify-plus-vs-magento2-2026',
  ],
  casesNote:
    'B2B approvals, a large catalogue and a simpler checkout, each on Magento 2.',

  proof: {
    items: [
      {
        title: 'Procurement and approvals platform',
        platform: 'Magento 2',
        caseId: 'b2b-procurement',
        body:
          'A request goes through quotes, several approvals and the final order in one system. I designed the approval steps, roles and permissions, and connected the ERP and CRM.',
      },
      {
        title: 'Multi-category marketplace',
        platform: 'Magento 2',
        caseId: 'marketplace',
        body:
          'One installation runs several storefronts from a single large catalogue. I led the project and decided the store setup, the catalogue structure and the custom modules.',
      },
      {
        title: 'Sports nutrition store',
        platform: 'Magento 2 and Shopify',
        caseId: 'sports-nutrition',
        body:
          'The catalogue structure, filters and checkout are my work. The checkout got simpler by removing fields and steps.',
      },
    ],
    note:
      'On your store, we record speed, failed searches and the time an approval takes before I start, then compare them after launch.',
  },
  service: {
    name: 'Magento 2 and Adobe Commerce consulting, AI automation and generative AI',
    type: 'Magento consulting and AI automation',
    description:
      'Magento 2 and Adobe Commerce development, with generative AI for product data, quote and order automation, RAG assistants and MCP integrations, done directly by Yuvraj Raulji.',
    audience: 'B2B companies, multi-store retailers and businesses with large catalogues',
    countries: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
    places: ['Europe'],
  },

  outcomes: [
    {
      label: 'Shorter page load times',
      body:
        'On a busy B2B platform, where the delay came from the server and database.',
      context:
        'The work was Varnish, Redis, full-page cache, a CDN and database tuning on Magento 2. The theme was not changed.',
    },
    {
      label: 'B2B orders and quotes automated',
      body:
        'Approval steps for development, B2B orders, quotes and vendor management, built into the platform.',
      context:
        'From the same B2B platform. It used fixed rules and no AI.',
    },
    {
      label: 'Large catalogues that stay manageable',
      body:
        'With this many products, indexing, attributes and search all need careful planning.',
      context:
        'From my work on multi-store Magento 2 platforms.',
    },
    {
      label: 'Running cost',
      body:
        'Magento is worth its hosting and maintenance only if you need what it does. A platform review checks that.',
    },
  ],
  outcomesNote:
    'This all comes from Magento work, and results depend on where each platform starts. We measure your store first, so you can see what changed.',

  faqs: [
    {
      q: 'How do you use generative AI on a large Magento catalogue?',
      a: 'Start with the attributes, because filters, search and category pages depend on them. The AI drafts missing values and descriptions from supplier files, in batches. Rules reject values that do not fit the attribute set. A person approves each batch, and you check samples after it goes live.',
    },
    {
      q: 'Can n8n automate Magento orders and quotes?',
      a: 'Yes. n8n can connect the Magento REST API to your ERP, email and spreadsheets, with retries and alerts when a step fails. Keep pricing rules and approvals inside Magento, so there is one place to check them. Use AI only where a step must read a document.',
    },
    {
      q: 'Can a RAG assistant show B2B buyers their own prices?',
      a: 'Yes, but the price should not come from RAG. RAG answers from documents such as specifications, manuals and delivery terms. Prices, stock and orders come from a live Magento call after the buyer signs in, so each company sees only its own terms. Anything negotiated goes to a person.',
    },
    {
      q: 'Does Magento have an MCP server?',
      a: 'Adobe Commerce has a Shopper MCP Server for searching products, reading product details and managing carts where supported. What you get depends on your deployment. Magento Open Source usually needs an extension or a custom MCP server on top of its APIs. Start read-only, and require approval before any change.',
    },
    {
      q: 'What is Magento?',
      a: 'Magento is an eCommerce platform that you host yourself. Adobe sells a commercial version called Adobe Commerce. It gives you a lot of control over products, pricing and workflows, which suits B2B and multi-store businesses, and it costs more to run than a hosted platform.',
    },
    {
      q: 'When is Magento the right choice?',
      a: 'When your catalogue, pricing or approvals are complicated. Common signs are several stores, prices by contract, approval before an order, or an ERP that controls stock and price. If none of these apply, a simpler platform is probably better.',
    },
    {
      q: 'Is Magento suitable for B2B commerce?',
      a: 'Yes, B2B is one of its strengths. It can handle quotes, agreed prices, company accounts and approvals. I have built five-level approval chains for development, B2B orders, quotes and vendor management.',
    },
    {
      q: 'Can Magento support multi-store commerce?',
      a: 'Yes, and it is one of the main reasons to choose it. Plan the store setup and attributes before the first store opens, because they are hard to change later.',
    },
    {
      q: 'How much Magento experience is behind this?',
      a: 'I have worked with Magento since 2018, across three commerce teams. Most recently that covers multi-store Magento 2 platforms with large catalogues, first as a senior developer and since 2023 as team lead.',
    },
    {
      q: 'Is Adobe Commerce different from Magento 2 for this work?',
      a: 'They are the same platform underneath. Adobe Commerce adds B2B features, staging and preview, and Adobe support. It is worth the licence if you would otherwise have to build those features.',
    },
    {
      q: 'Can Magento integrate with ERP and CRM systems?',
      a: 'Yes, through GraphQL, REST and message queues. Agree first which system owns each field and what happens when they disagree. That matters more than the technology.',
    },
    {
      q: 'Can Magento support headless architecture?',
      a: 'Yes, through GraphQL with PWA Studio or a Next.js storefront. It makes sense if your storefront needs its own release schedule. If you only want more speed, start with caching.',
    },
    {
      q: 'How can AI be integrated with Magento?',
      a: 'It can draft product data for a person to approve, improve search, and help with quotes, approvals and data checks. All of it works through the Magento APIs, so your price and permission rules still apply.',
    },
    {
      q: 'How can Magento performance be improved?',
      a: 'Start with caching, slow queries and indexing, because they cause most Magento slowness. Varnish, Redis, full-page cache, a CDN and database work is what I used on a busy B2B platform.',
    },
    {
      q: 'Magento or Shopify: which is better?',
      a: 'It depends on your business. Magento is better for complicated catalogues, quotes, multiple stores and B2B. Shopify is quicker to launch and cheaper to run. If your rules work in a hosted checkout, choose Shopify.',
    },
    {
      q: 'When should a business consider migrating away from Magento?',
      a: 'When you no longer use its flexibility. If you have one store, simple prices and no approvals, you may be paying for more than you need. Compare the yearly costs before deciding.',
    },
  ],

  related: [
    { href: '/ecommerce-audit/', label: 'eCommerce technical audit', note: 'Find what the platform is costing before deciding what to build next.' },
    {
      href: '/services/magento-development/',
      label: 'Magento 2 development, once the platform question is settled',
      note: 'Custom modules, multi-store setups and B2B workflows.',
    },
    {
      href: '/services/adobe-commerce-development/',
      label: 'Adobe Commerce, the licensed half of the platform',
      note: 'Company accounts, shared catalogues and purchase approvals, which Open Source does not carry.',
    },
    { href: '/shopify/', label: 'Shopify', note: 'The alternative, and often the right one.' },
    {
      href: '/magento-shopify-migration/',
      label: 'Magento to Shopify migration',
      note: 'If the alternative is the one you are seriously weighing, this is that decision.',
    },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'Decoupling the storefront from the Magento release cycle.' },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'Catalogue, search and operations, wired into the rules already here.' },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Where catalogue-scale search failure costs the most.' },
    { href: '/digital-transformation/', label: 'Digital transformation', note: 'When the Magento question is really a process question.' },
    { href: '/expertise/ecommerce-consulting/', label: 'eCommerce consulting', note: 'If the platform decision is still open.' },
  ],

  finalHeadline: ['Is Magento the right', 'move for your business?'],
};

/* ═══════════════════════════════════════════════════════════════
   WOOCOMMERCE
   Search intent: commercial and informational. Verified from the
   services record: custom builds, bespoke themes, plugin
   development, checkout and catalogue customisation, plus the
   hardening and performance tuning these stacks arrive without.

   No case study is claimed. None of the six builds on the work
   record is a WooCommerce build, so the Relevant work section does
   not render on this page and the outcomes section says why.
   ═══════════════════════════════════════════════════════════════ */

const WOOCOMMERCE: Technology = {
  slug: 'woocommerce',
  label: 'WooCommerce',
  name: 'WooCommerce',
  eyebrow: 'Yuvraj Raulji | WooCommerce',
  h1: ['WooCommerce built around', 'content and commerce.'],
  lede:
    'WooCommerce adds a store to a WordPress site. It suits businesses that sell through articles, guides and search traffic. It gets harder to manage once the catalogue or the ordering process becomes complex, and I will tell you if you are near that point.',
  cta: 'Discuss your WooCommerce project',
  heroNote: `From ${PRICING.hourly.tiers[0].display} an hour for international clients. The first 30-minute call is free.`,
  title: 'WooCommerce Consultant & AI Automation | Yuvraj Raulji',
  description:
    'WooCommerce consultant in India. Custom themes, plugins, checkout and speed, plus AI for product data, orders and search. The first 30-minute call is free.',

  quickAnswer: {
    answer:
      'WooCommerce is a free, open-source plugin that turns a WordPress site into a store. Your products, orders and checkout live in the same place as your articles and pages. It suits businesses that sell through content and have a smaller catalogue. With very large catalogues or complex pricing it becomes harder to manage.',
    bestFor: [
      'Content-led brands where editorial drives the sale',
      'Smaller catalogues with straightforward pricing',
      'Businesses already running WordPress',
      'Teams that want one system for pages and products',
    ],
  },

  problems: [
    {
      symptom: 'The site is slow and the plugin list is long',
      body:
        'Each plugin loads its own files on every page and some do the same job. The site slows down a little with each one.',
      opportunity:
        'We remove the plugins you do not need, then set up caching that works with the cart, and fix the images.',
      ask: {
        label: 'Fix my store speed',
        service: 'SEO, speed or conversion',
        message: 'My WooCommerce store is slow and the plugin list is long.',
      },
    },
    {
      symptom: 'Nobody has looked at the checkout',
      body:
        'It is the standard form with a few plugins added, more fields than you need and no record of where people leave.',
      opportunity:
        'We cut fields, improve guest checkout and payment order, and track each step.',
      ask: {
        label: 'Fix my checkout',
        service: 'SEO, speed or conversion',
        message: 'Nobody has looked at the checkout on my WooCommerce store.',
      },
    },
    {
      symptom: 'A plugin runs part of your business',
      body:
        'Pricing, subscriptions or shipping rules depend on a plugin that is no longer supported.',
      opportunity:
        'A custom plugin puts those rules in code that you own and can change.',
      ask: {
        label: 'Replace my plugin',
        service: 'Improve or move my store',
        message: 'My WooCommerce store depends on a plugin that is no longer supported.',
      },
    },
    {
      symptom: 'The store has outgrown WordPress',
      body:
        'You have many variations, several currencies or B2B prices, and each new need means another plugin.',
      opportunity:
        'This is a good time to compare Shopify and Magento, while you can still plan the move calmly.',
      ask: {
        label: 'Plan the next step',
        service: 'Improve or move my store',
        message: 'My store has outgrown WooCommerce.',
      },
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'Whether people come for your content or your products. A store that grows through articles is built differently from one that grows through its range.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'What belongs in the theme, what belongs in a custom plugin, and which plugins you need. We decide this before the build.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'Custom themes and plugins, with product and checkout changes written as code you own.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'Caching that works with the cart, images, scripts, security, and SEO details such as permalinks and category pages.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'Content and product data first, then search. After that we check whether WordPress is still the right home for the next step.',
    },
  ],

  capabilities: [
    {
      group: 'Commerce experience',
      items: ['Bespoke themes', 'Product and category templates', 'Checkout customization', 'Cart behaviour', 'Search and filtering'],
    },
    {
      group: 'Custom development',
      items: ['Plugin development', 'Pricing and shipping logic', 'Custom post types', 'REST API endpoints'],
    },
    {
      group: 'Integrations',
      items: ['Payment gateways', 'Shipping and fulfilment', 'CRM and email', 'Accounting', 'GA4 and GTM'],
    },
    {
      group: 'Performance and security',
      items: ['Object and page caching', 'Image pipeline', 'Plugin consolidation', 'Hardening', 'AWS provisioning'],
    },
    {
      group: 'Content and AI',
      items: ['Editorial and product content workflows', 'Structured data', 'Product data enrichment', 'On-site search'],
    },
  ],

  /* The cards in `aiWork` say this instead. */
  ai: [],

  aiWork: {
    lines: ['Generative AI and AI automation', 'for WooCommerce.'],
    lede: 'A content-led store has two kinds of repeated work: products and articles. These are the five jobs I would look at first.',
    items: [
      {
        title: 'Product and category text',
        problem: 'New products go live with the supplier’s text, or with none.',
        solution: 'AI drafts from your product data and your own articles, in your brand voice. An editor approves before anything goes live.',
        stack: ['LLM API', 'WooCommerce REST API', 'n8n'],
        kpi: 'Drafts approved without edits, and minutes per product.',
        more: { href: '/services/generative-ai/', label: 'Generative AI services' },
        ask: { label: 'Fix my product text', message: 'I want AI to help with product text on my WooCommerce store.' },
      },
      {
        title: 'Order and stock automation',
        problem: 'Someone copies orders into the courier, the accounts and a stock sheet.',
        solution: 'A webhook starts the workflow when an order changes. Failed steps retry and alert someone. Most of this needs no AI.',
        stack: ['n8n', 'webhooks', 'WooCommerce REST API'],
        kpi: 'Manual touches per order, and failed runs caught.',
        more: { href: '/services/workflow-automation/', label: 'Workflow automation' },
        ask: { label: 'Automate my orders', message: 'I want to automate order or stock work on my WooCommerce store.' },
      },
      {
        title: 'Assistant that knows your guides',
        problem: 'The answer is in one of your articles, but customers email you to ask.',
        solution: 'It answers from your guides and links to them. Price and stock come from a live lookup. Refunds go to a person.',
        stack: ['RAG', 'vector database', 'WooCommerce REST API'],
        kpi: 'Questions solved without a person, and wrong answers in a weekly sample.',
        more: { href: '/services/rag-llm-applications/', label: 'RAG and LLM applications' },
        ask: { label: 'Plan my assistant', message: 'I want an assistant that answers from the guides and products on my WooCommerce store.' },
      },
      {
        title: 'Search across articles and products',
        problem: 'A search finds products or articles, but not the two together.',
        solution: 'Both are matched by meaning, next to normal keyword search. Small catalogues often need better menus first, and I will say so.',
        stack: ['Embeddings', 'vector search', 'WordPress REST API'],
        kpi: 'Searches with no results, and readers who go from an article to a product.',
        more: { href: '/ai-search/', label: 'AI search' },
        ask: { label: 'Improve my search', message: 'I want search on my WooCommerce store to cover articles and products.' },
      },
      {
        title: 'MCP and AI agents',
        problem: 'You want an AI assistant to read orders or update products, without giving it the whole site.',
        solution: 'The official WordPress MCP Adapter connects it, with a separate user and limited access. WooCommerce support is still a developer preview.',
        stack: ['MCP', 'WordPress MCP Adapter', 'custom plugin'],
        kpi: 'Tasks that succeed, and actions stopped for approval.',
        more: { href: '/services/ai-agents/', label: 'AI agents' },
        ask: { label: 'Connect my store', message: 'I want to connect my WooCommerce store to AI agents or MCP.' },
      },
    ],
    offer: {
      title: 'Bring one task your team repeats every week.',
      body: 'On the call I tell you if it needs AI, a simple workflow or nothing.',
      price: `Generative AI work from ${PRICING.hourly.tiers[2].display} an hour. The first 30-minute call is free.`,
      ask: { label: 'Talk about one task', message: 'One task my team repeats every week is: ' },
    },
    example: {
      title: 'One product, from facts to approved text',
      note: 'An example with a made-up product.',
      facts: ['Flat brush set', 'three brushes', 'synthetic hair', 'wooden handles'],
      draft: 'A set of three flat brushes with wooden handles.',
      wrong: 'Certified vegan.',
      final: 'A set of three flat brushes with synthetic hair and wooden handles.',
      why: 'The product facts say nothing about a certificate, so a person took that line out.',
    },
    note: 'My automation work so far is on a Magento B2B platform, with fixed rules and no AI. AI is the newest part of my work, and I do not have a published AI result yet. We start with one small job and measure it.',
  },

  architecture: [
    { name: 'Customer', detail: 'Many arrive on an article first.', tech: ['Browser', 'Organic search'] },
    { name: 'Presentation', detail: 'A bespoke theme, with product and editorial templates designed as one system.', tech: ['WordPress theme', 'Block editor', 'PHP templates'] },
    { name: 'Application', detail: 'WordPress as the host, WooCommerce as the commerce layer inside it.', tech: ['WordPress', 'WooCommerce', 'Custom plugins'] },
    { name: 'Data', detail: 'Products, orders and content in the same database, which is the convenience and the ceiling.', tech: ['MySQL', 'Custom post types', 'WooCommerce tables'] },
    { name: 'Integrations', detail: 'Payments, shipping and the systems that pick up after the order.', tech: ['REST API', 'Webhooks', 'Payment gateways'] },
    { name: 'Delivery', detail: 'Caching that understands a logged-in customer with a cart, which naive page caching does not.', tech: ['Object cache', 'Page cache', 'CDN', 'Nginx'] },
    { name: 'AI', detail: 'Reads through the REST API, writes only into reviewed drafts.', tech: ['Enrichment pipeline', 'On-site search'] },
  ],

  fit: {
    goodFit: [
      'Content is the growth channel and commerce follows it',
      'A catalogue of hundreds of products',
      'Straightforward pricing without contract or approval logic',
      'A team already comfortable in WordPress',
      'You want pages and products in one system',
    ],
    thinkTwice: [
      'Variant complexity, multi-currency or B2B pricing rules',
      'A catalogue growing faster than the team can maintain it',
      'A plugin list already past twenty, with no owner',
      'Checkout requirements that need control at the server',
      'Uptime and PCI scope you would rather not own',
    ],
  },

  comparison: {
    columns: ['WooCommerce', 'Shopify', 'Magento'],
    rows: [
      { criterion: 'Speed to launch', cells: ['Weeks to months', 'Weeks', 'Months'] },
      { criterion: 'Customization', cells: ['Unlimited, at plugin quality', 'Within platform limits', 'Effectively unlimited'] },
      { criterion: 'Enterprise complexity', cells: ['Rarely the right answer', 'Plus, up to a point', 'Where it is strongest'] },
      { criterion: 'Operations', cells: ['You own the operating cost', 'Managed for you', 'You own the operating cost'] },
      { criterion: 'Scalability', cells: ['Fine until it is not', 'Handled by the platform', 'Yours to engineer'] },
      { criterion: 'Content ecosystem', cells: ['Best of the three', 'Adequate', 'Adequate'] },
      { criterion: 'Headless capability', cells: ['REST, workable', 'Storefront API, Hydrogen', 'GraphQL, mature'] },
      { criterion: 'AI opportunity', cells: ['Search and content', 'Search and catalogue', 'Search, catalogue, operations'] },
    ],
    note:
      'WooCommerce is the best option here for keeping content and products in one system. It is less suited to large catalogues and complicated prices, because each extra need becomes another plugin.',
    links: [
      { href: '/wordpress/', label: 'WordPress itself, when commerce is not the point' },
      { href: '/shopify/', label: 'Shopify when the catalogue outgrows the plugin layer' },
      { href: '/magento/', label: 'Magento when pricing and approvals become the business' },
    ],
  },

  cases: [],
  posts: ['cro-double-conversion', 'magento2-seo-technical-audit', 'aws-magento2-server-setup'],
  casesNote: '',

  service: {
    name: 'WooCommerce consulting, AI automation and generative AI',
    type: 'WooCommerce consulting and AI automation',
    description:
      'WooCommerce themes, plugins, checkout and speed work, with generative AI for product data, n8n order automation, RAG assistants and MCP integrations, done directly by Yuvraj Raulji.',
    audience: 'Content-led brands, publishers and smaller online stores',
    countries: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
    places: ['Europe'],
  },

  outcomes: [
    {
      label: 'Page weight and plugin count',
      body:
        'Fewer plugins means lower licence costs and faster pages.',
    },
    {
      label: 'Checkout completion',
      body:
        'WooCommerce gives you full control of the checkout, so fields, guest checkout and payment order can all be improved.',
    },
    {
      label: 'Readers who become buyers',
      body:
        'How many readers go on to a product page. For a content-led store this number matters a lot, and few stores track it.',
    },
    {
      label: 'Security',
      body:
        'Regular updates and fewer plugins. Reducing plugins helps speed and security together.',
    },
  ],
  outcomesNote:
    'My WooCommerce experience includes custom builds, themes, plugins, checkout and catalogue changes, security and speed work. The six case studies on this site are from other platforms.',

  faqs: [
    {
      q: 'Can AI write WooCommerce product descriptions in bulk?',
      a: 'Yes, as drafts. The AI works from your product data and articles, in batches, through the WooCommerce REST API. Rules catch missing or invented details, and an editor approves the text before it goes live. Give it examples of your brand voice, or every product will sound the same.',
    },
    {
      q: 'How do I automate WooCommerce orders with n8n?',
      a: 'Let WooCommerce send a webhook when an order changes. n8n then updates your courier, accounts, stock sheet or CRM, retries a failed step and alerts someone. Keep price, tax and stock rules in WooCommerce. Most order automation needs only fixed rules, without any AI.',
    },
    {
      q: 'Can a RAG assistant answer from my WooCommerce articles and products?',
      a: 'Yes, and it suits content-led stores. The assistant finds the right passage in your guides, answers from it and links to the page. Prices and stock come from a live WooCommerce lookup. Order details appear only after the customer signs in, and refunds go to a person.',
    },
    {
      q: 'Does WooCommerce support MCP?',
      a: 'Yes, as a developer preview that may still change. WooCommerce registers store tasks as WordPress abilities, and the WordPress MCP Adapter plugin lets AI assistants use them. Each assistant works with the permissions of a WordPress user, so give it a separate account with as little access as possible.',
    },
    {
      q: 'What is WooCommerce?',
      a: 'WooCommerce is a free, open-source plugin that adds a shop to WordPress. You get products, a cart, checkout and orders inside your website. The real costs are hosting, plugins and the work to keep it fast and secure.',
    },
    {
      q: 'Who is WooCommerce best suited for?',
      a: 'Businesses that sell through content: publishers with products, brands that teach their customers, and smaller catalogues with simple prices. It works well when the same people manage articles and products.',
    },
    {
      q: 'Is WooCommerce good for SEO?',
      a: 'Yes. WordPress is strong for SEO. On the store side, take care with permalinks, categories, tags, pagination and filter URLs. These are settings you can get right.',
    },
    {
      q: 'How do I make WooCommerce faster?',
      a: 'Start with the plugins, because they are usually the cause. Then add object caching, page caching that leaves out the cart and checkout, and better images. Test on an ordinary phone.',
    },
    {
      q: 'Can WooCommerce handle a large catalogue?',
      a: 'It can, with work. As the catalogue grows, keeping it fast costs more, and at some point another platform is cheaper. A warning sign is needing a new plugin for every request.',
    },
    {
      q: 'Can WooCommerce integrate with ERP and CRM systems?',
      a: 'Yes, through the REST API and webhooks. Decide first which system owns each field. Most problems come from two systems both changing stock.',
    },
    {
      q: 'Should business logic live in a plugin?',
      a: 'Rules that are specific to your business should be in a custom plugin that you own. If they sit in someone else’s plugin and it is abandoned, you have an expensive problem.',
    },
    {
      q: 'Can AI be integrated with WooCommerce?',
      a: 'Yes. It can draft product and content details for an editor to approve, and power a search that covers both articles and products. That suits WooCommerce, because customers look for answers in both.',
    },
    {
      q: 'WooCommerce or Shopify?',
      a: 'Choose WooCommerce if content brings in your customers and you want pages and products in one place. Choose Shopify if selling is the main thing and you do not want to manage hosting and security.',
    },
    {
      q: 'When should a business move off WooCommerce?',
      a: 'When plugins are standing in for things a platform should do, such as several currencies, contract prices, many variations or approvals. Plan the move before a busy season.',
    },
  ],

  related: [
    { href: '/ecommerce-audit/', label: 'eCommerce technical audit', note: 'Find what WooCommerce is costing before the stay-or-leave decision.' },
    {
      href: '/services/ecommerce-development/',
      label: 'A complete store build, platform decision included',
      note: 'For a first store, or one being replaced because it stopped keeping up.',
    },
    {
      href: '/services/ecommerce-maintenance/',
      label: 'Maintenance and support, without a developer on payroll',
      note: 'Patching, upgrades and monitoring on a store that works and needs to keep working.',
    },
    { href: '/wordpress/', label: 'WordPress', note: 'The host system, and what it is good at on its own.' },
    { href: '/shopify/', label: 'Shopify', note: 'Where most WooCommerce stores go when they outgrow it.' },
    { href: '/magento/', label: 'Magento', note: 'If the growth is in pricing and approval complexity.' },
    {
      href: '/magento/migration/',
      label: 'Migrating a WooCommerce catalogue onto Magento 2',
      note: 'Catalogue remodelling and URL preservation, which is where these moves fail.',
    },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'Decoupling the front end from WordPress.' },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Search across articles and products together.' },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'Product data and content workflows.' },
  ],

  finalHeadline: ['Is WooCommerce the right', 'move for your business?'],
};

/* ═══════════════════════════════════════════════════════════════
   WORDPRESS
   Search intent: commercial and informational. Deliberately not a
   second WooCommerce page: this one is about content platforms,
   performance and the systems behind them, and it hands the
   commerce question to /woocommerce/ rather than answering it
   twice.
   ═══════════════════════════════════════════════════════════════ */

const WORDPRESS: Technology = {
  slug: 'wordpress',
  label: 'WordPress',
  name: 'WordPress',
  eyebrow: 'Yuvraj Raulji | WordPress',
  h1: ['WordPress experiences built', 'for content and performance.'],
  lede:
    'WordPress is easy to start and easy to get wrong. With a proper content structure and good caching it is a fast, affordable way to run a marketing site or publication. Left to grow without a plan, it ends up with forty plugins and security problems.',
  cta: 'Discuss your WordPress project',
  heroNote: 'You work with me directly. The first 30-minute call is free.',
  title: 'WordPress Consultant & AI Automation | Yuvraj Raulji',
  description:
    'WordPress consultant in India. Custom themes, plugins, speed and AWS hosting, plus AI for publishing tasks, forms and search. The first call is free.',

  quickAnswer: {
    answer:
      'WordPress is an open-source content management system that runs a large share of the web. It suits marketing sites, blogs, documentation and brand sites where the team needs to publish without a developer. It does not include a store. For that you add WooCommerce, which is a separate decision.',
    bestFor: [
      'Marketing and brand platforms',
      'Publishing and editorial operations',
      'Businesses where non-developers must ship content',
      'Sites where organic search is the growth channel',
    ],
  },

  problems: [
    {
      symptom: 'Too many plugins',
      body:
        'Some were installed for a feature nobody uses now. Each one needs updates and adds a security risk.',
      opportunity:
        'We keep what you need and replace a few with custom code. That helps speed and security together.',
      ask: {
        label: 'Reduce my plugins',
        service: 'Improve or move my store',
        message: 'My WordPress site has too many plugins.',
      },
    },
    {
      symptom: 'Editors need a developer for every page',
      body:
        'The theme is too strict, or a page builder has made every page different.',
      opportunity:
        'Post types, fields and block patterns let editors build pages from ready-made parts.',
      ask: {
        label: 'Free up my editors',
        service: 'Improve or move my store',
        message: 'My editors need a developer for every page on our WordPress site.',
      },
    },
    {
      symptom: 'It is slow, even with a caching plugin',
      body:
        'The first response takes seconds because the hosting does not match the site.',
      opportunity:
        'Caching on the server, object caching, image handling and a CDN, on hosting sized for your site. I use AWS with Nginx for this.',
      ask: {
        label: 'Fix my site speed',
        service: 'SEO, speed or conversion',
        message: 'My WordPress site is slow, even with a caching plugin.',
      },
    },
    {
      symptom: 'The site is not secure',
      body:
        'Plugins are out of date and nobody looks after updates.',
      opportunity:
        'We reduce the plugins, control updates, limit user permissions and make the server easy to rebuild.',
      ask: {
        label: 'Secure my site',
        service: 'Improve or move my store',
        message: 'I am worried about the security of my WordPress site.',
      },
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'Who publishes, how often, and what stops them today. The site works if your writers can use it without help.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'Post types, categories and fields first, then the plugins and any connection to other systems.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'A custom theme with block patterns your editors can use, and custom plugins for anything specific to your business.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'Server caching, object caching, images and a CDN, plus SEO details such as permalinks, archives and structured data.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'Easier publishing steps and structured data that search engines and AI tools can read. Your people still do the writing.',
    },
  ],

  capabilities: [
    {
      group: 'Content platform',
      items: ['Custom post types', 'Taxonomies and structured fields', 'Block patterns', 'Editorial workflow', 'Multilingual'],
    },
    {
      group: 'Custom development',
      items: ['Bespoke themes', 'Plugin development', 'REST API endpoints', 'Headless front ends'],
    },
    {
      group: 'Performance',
      items: ['Server page caching', 'Object caching', 'Image pipeline', 'CDN', 'Core Web Vitals'],
    },
    {
      group: 'Infrastructure and security',
      items: ['AWS EC2, RDS and S3', 'Nginx', 'Hardening', 'Backup and recovery', 'Reproducible environments'],
    },
    {
      group: 'Search and AI',
      items: ['Technical SEO', 'Structured data', 'Publishing tasks', 'On-site search', 'AI answer readiness'],
    },
  ],

  /* The cards in `aiWork` say this instead. */
  ai: [],

  aiWork: {
    lines: ['Generative AI and AI automation', 'for WordPress.'],
    lede: 'Most of the repeated work on a WordPress site sits around the writing. These are the five jobs I would look at first.',
    items: [
      {
        title: 'Publishing tasks',
        problem: 'Every article needs a description, links, image text and a summary, and someone does them last.',
        solution: 'AI drafts them from the finished article, and an editor approves each one. The writing stays with your writers.',
        stack: ['LLM API', 'WordPress REST API', 'block editor'],
        kpi: 'Minutes per article, and suggestions an editor accepted.',
        more: { href: '/services/generative-ai/', label: 'Generative AI services' },
        ask: { label: 'Speed up publishing', message: 'I want AI to help with publishing tasks on my WordPress site.' },
      },
      {
        title: 'Form and lead automation',
        problem: 'Enquiries sit in an inbox, and some never reach the CRM.',
        solution: 'Each entry is saved, sent to the right place and tried again if a step fails. AI can sort messages by subject, and a person replies.',
        stack: ['n8n', 'webhooks', 'WordPress REST API'],
        kpi: 'Time to first reply, and entries that failed to arrive.',
        more: { href: '/services/workflow-automation/', label: 'Workflow automation' },
        ask: { label: 'Automate my forms', message: 'I want to automate form entries or leads from my WordPress site.' },
      },
      {
        title: 'Answers from your own content',
        problem: 'You have hundreds of pages, and visitors still ask questions you have already answered.',
        solution: 'An assistant answers from your published pages and links to them. If nothing fits, it says so and offers a contact form.',
        stack: ['RAG', 'embeddings', 'vector database'],
        kpi: 'Questions with no answer, and wrong answers in a weekly sample.',
        more: { href: '/services/rag-llm-applications/', label: 'RAG and LLM applications' },
        ask: { label: 'Plan my assistant', message: 'I want an assistant that answers from the content on my WordPress site.' },
      },
      {
        title: 'Content that AI tools can quote',
        problem: 'Ask an AI assistant about your business and the answer is wrong or missing.',
        solution: 'Direct answers near the top, clear definitions, a named author and schema that matches the page. Nobody can guarantee a mention.',
        stack: ['Structured data', 'technical SEO', 'content templates'],
        kpi: 'How AI tools answer a fixed list of questions about you, each month.',
        more: { href: '/services/geo-aeo-optimization/', label: 'GEO and AEO services' },
        ask: { label: 'Fix my AI answers', message: 'I want AI tools to describe my business correctly.' },
      },
      {
        title: 'MCP and AI agents',
        problem: 'You want an AI assistant to work with your site, without giving it an admin login.',
        solution: 'The official WordPress MCP Adapter connects it as a user with limited access. It starts read-only, and a person approves before anything is published.',
        stack: ['MCP', 'WordPress MCP Adapter', 'Abilities API'],
        kpi: 'Tasks that succeed, and actions stopped for approval.',
        more: { href: '/services/ai-agents/', label: 'AI agents' },
        ask: { label: 'Connect my site', message: 'I want to connect my WordPress site to AI agents or MCP.' },
      },
    ],
    offer: {
      title: 'Bring one task your team repeats every week.',
      body: 'On the call I tell you if it needs AI, a simple workflow or nothing.',
      price: `Generative AI work from ${PRICING.hourly.tiers[2].display} an hour. The first 30-minute call is free.`,
      ask: { label: 'Talk about one task', message: 'One task my team repeats every week is: ' },
    },
    example: {
      title: 'One description, from article to approved text',
      note: 'An example with a made-up article.',
      from: 'In the article',
      facts: ['River walk', '6 km', 'flat path', 'parking at the bridge'],
      draft: 'A flat 6 km river walk with parking at the bridge.',
      wrong: 'Open all year.',
      final: 'A flat 6 km river walk, with parking at the bridge.',
      why: 'The article never said when the path is open, so a person took that line out.',
    },
    note: 'My automation work so far is on a Magento B2B platform, with fixed rules and no AI. AI is the newest part of my work, and I do not have a published AI result yet. We start with one small job and measure it.',
  },

  architecture: [
    { name: 'Reader', detail: 'Usually arriving from organic search onto a single page, not the homepage.', tech: ['Browser', 'Organic search', 'AI answer engines'] },
    { name: 'Presentation', detail: 'A bespoke theme built from patterns an editor can compose with.', tech: ['WordPress theme', 'Block editor', 'Block patterns'] },
    { name: 'Application', detail: 'WordPress and only the plugins you need.', tech: ['WordPress', 'Custom plugins', 'PHP'] },
    { name: 'Content model', detail: 'The part that decides whether the site has a shape or a pile of pages.', tech: ['Custom post types', 'Taxonomies', 'Structured fields'] },
    { name: 'Delivery', detail: 'Caching on the server, with optimized images.', tech: ['Nginx', 'Page cache', 'Object cache', 'CDN'] },
    { name: 'Infrastructure', detail: 'Provisioned for the workload and rebuildable from configuration.', tech: ['AWS EC2', 'RDS', 'S3', 'Backups'] },
    { name: 'Structure', detail: 'Helps AI tools read and quote your content.', tech: ['Schema.org', 'llms.txt', 'Semantic HTML'] },
  ],

  fit: {
    goodFit: [
      'Publishing is the growth channel',
      'Non-developers need to ship pages without a ticket',
      'A content library large enough to need a real model',
      'Marketing and brand platforms with frequent change',
      'A budget where platform licence cost matters',
    ],
    thinkTwice: [
      'Selling is the main purpose of your site',
      'Nobody will own updates, backups and the security posture',
      'You need an application more than a website',
      'Complex user accounts, permissions or transactional workflow',
      'A team that wants a page builder and no content model',
    ],
  },

  comparison: {
    columns: ['WordPress', 'WordPress plus WooCommerce', 'A hosted commerce platform'],
    rows: [
      { criterion: 'Primary job', cells: ['Publishing', 'Publishing with a store', 'Selling'] },
      { criterion: 'Speed to launch', cells: ['Weeks', 'Weeks to months', 'Weeks'] },
      { criterion: 'Editorial control', cells: ['Best of the three', 'Strong', 'Limited'] },
      { criterion: 'Catalogue depth', cells: ['Not applicable', 'Modest', 'Where it is strongest'] },
      { criterion: 'Operations', cells: ['You own it', 'You own it', 'Managed for you'] },
      { criterion: 'Security burden', cells: ['Plugin surface', 'Larger plugin surface', 'Mostly the platform'] },
      { criterion: 'Cost model', cells: ['Hosting and build', 'Hosting, build, plugins', 'Platform fees on volume'] },
      { criterion: 'AI opportunity', cells: ['Content and search', 'Content, search, product data', 'Search and catalogue'] },
    ],
    note:
      'A well-planned WordPress site is cheap to run and gives your editors a lot of control. The same site built up from plugins over three years is slower and harder to maintain. The difference is in the planning.',
    links: [
      { href: '/woocommerce/', label: 'WooCommerce, when the store becomes part of the job' },
      { href: '/shopify/', label: 'Shopify, when selling is your main business' },
      { href: '/ai-search/', label: 'AI search and GEO for a content library' },
    ],
  },

  cases: [],
  posts: ['magento2-seo-technical-audit', 'aws-magento2-server-setup', 'cro-double-conversion'],
  casesNote: '',

  service: {
    name: 'WordPress consulting, AI automation and generative AI',
    type: 'WordPress consulting and AI automation',
    description:
      'WordPress themes, plugins, speed and AWS hosting, with generative AI for publishing tasks, n8n automation, RAG assistants and MCP integrations, done directly by Yuvraj Raulji.',
    audience: 'Marketing teams, publishers and businesses that grow through content',
    countries: ['India', 'United States', 'United Kingdom', 'United Arab Emirates'],
    places: ['Europe'],
  },

  outcomes: [
    {
      label: 'Pages published without a developer',
      body:
        'A good measure of whether a WordPress site is working for your team.',
    },
    {
      label: 'Time to first byte',
      body:
        'How fast the server responds. It is fixed on the server and in the hosting, more than in a plugin.',
    },
    {
      label: 'Number of plugins',
      body:
        'Fewer plugins means a faster site, less risk and easier updates.',
    },
    {
      label: 'Correct AI answers',
      body:
        'Whether an AI assistant can describe your business correctly from what you have published.',
    },
  ],
  outcomesNote:
    'My WordPress experience includes custom builds, themes, plugins, and hosting WordPress and WooCommerce on AWS with EC2, RDS, S3 and Nginx. None of the six case studies on this site is a WordPress project.',

  faqs: [
    {
      q: 'How can an editorial team use generative AI on WordPress?',
      a: 'Use it for the work around an article: titles, descriptions, internal links, image text and summaries. The AI drafts them from the finished article, and an editor approves each one. Keep opinions, experience and facts with your writers, because those are the reasons people read your site.',
    },
    {
      q: 'What can n8n automate on a WordPress site?',
      a: 'Form entries, newsletter drafts, social posts, content reports and approval reminders. n8n listens for a webhook or checks the WordPress REST API, then updates your CRM, email tool or spreadsheet. It retries a failed step and alerts someone, so an enquiry is not lost without anyone knowing.',
    },
    {
      q: 'Can a RAG assistant answer questions from my WordPress content?',
      a: 'Yes. It searches your published pages, answers from the passages it finds and links to the source. When nothing relevant exists, it should say so and offer a contact form. Update the index whenever a page changes, and keep drafts and private pages out of it.',
    },
    {
      q: 'How does MCP work with WordPress?',
      a: 'WordPress describes tasks as abilities, and the official MCP Adapter plugin offers them to AI assistants. Abilities are private until you make them public. An assistant acts as a WordPress user, so its role limits what it can do. Start with reading content, and require approval before publishing.',
    },
    {
      q: 'What is WordPress used for?',
      a: 'Publishing. It runs marketing sites, blogs, documentation and brand sites where writers need to publish without a developer.',
    },
    {
      q: 'Is WordPress good for business websites?',
      a: 'Yes, if it is planned well. A clear content structure, a custom theme, a few good plugins and server caching give you a site that is cheap to run and easy to update.',
    },
    {
      q: 'Can WordPress handle commerce?',
      a: 'Yes, with WooCommerce. If selling is the main purpose of your site, compare eCommerce platforms first.',
    },
    {
      q: 'Why is my WordPress site slow?',
      a: 'Usually the plugins, then the hosting. Plugins load files on every page, and a caching plugin cannot fix a slow server. Use fewer plugins, server caching, better images and a CDN.',
    },
    {
      q: 'How do you make WordPress secure?',
      a: 'Use fewer plugins, keep them updated, give each user only the access they need, and use hosting that can be rebuilt easily. Most risk on WordPress comes from plugins.',
    },
    {
      q: 'Should I use a page builder?',
      a: 'Usually not for a larger site. Pages become hard to maintain and slow to load. Block patterns made for your site give editors freedom and keep things consistent.',
    },
    {
      q: 'Is WordPress good for SEO?',
      a: 'Yes, it is one of the best platforms for SEO. Set up permalinks, archives, pagination, canonicals and structured data with care, because the defaults are not always right.',
    },
    {
      q: 'Can WordPress run headless?',
      a: 'Yes, through the REST API with a Next.js frontend. It makes sense if the frontend needs its own release schedule. You lose some of the WordPress preview and editing experience, which matters on a publishing site.',
    },
    {
      q: 'Can AI help with a WordPress site?',
      a: 'Yes, for publishing tasks, structured data and search. For writing, use it only for drafts that an editor reviews. Your own expertise is what readers come for.',
    },
    {
      q: 'Do you handle WordPress hosting?',
      a: 'Yes. I set up production hosting on AWS with EC2, RDS, S3 and Nginx, in a way that can be rebuilt. I do the same for Magento and WooCommerce.',
    },
  ],

  related: [
    {
      href: '/services/custom-module-development/',
      label: 'Plugins written against the documented extension points',
      note: 'So upgrades become routine.',
    },
    {
      href: '/services/ecommerce-maintenance/',
      label: 'Maintenance and support on a site that has to keep working',
      note: 'Patching, upgrades, monitoring and the occasional thing that breaks at a bad time.',
    },
    { href: '/woocommerce/', label: 'WooCommerce', note: 'When the content site needs to sell.' },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Being cited when the answer arrives before the link.' },
    { href: '/shopify/', label: 'Shopify', note: 'If selling is your main business.' },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'Next.js in front, WordPress behind.' },
    { href: '/ai-automation/', label: 'AI automation', note: 'Editorial and operational workflow.' },
    { href: '/digital-transformation/', label: 'Digital transformation', note: 'When the website is one part of a larger stack.' },
  ],

  finalHeadline: ['Is WordPress the right', 'platform for your business?'],
};

/* ═══════════════════════════════════════════════════════════════
   HEADLESS COMMERCE
   Search intent: technical and commercial. The page most likely to
   talk a reader out of the project, which is the point.
   ═══════════════════════════════════════════════════════════════ */

const HEADLESS: Technology = {
  slug: 'headless-commerce',
  label: 'Headless Commerce',
  name: 'headless commerce',
  eyebrow: 'Yuvraj Raulji | Headless Commerce',
  h1: ['Headless commerce built', 'around customer experience.'],
  lede:
    'Headless commerce separates your storefront from your commerce platform, so you can change one without waiting for the other. It is useful when that wait is slowing you down. If you mainly want a faster store, a better theme often costs less.',
  cta: 'Discuss your commerce architecture',
  title: 'Headless Commerce Consultant | Yuvraj Raulji',
  description:
    'Headless and composable commerce on Next.js, GraphQL and the Storefront API. When decoupling pays, when it only adds a deployment surface, and how.',

  quickAnswer: {
    answer:
      'Headless commerce separates the storefront your customers see from the platform that runs your catalogue, prices and orders. The storefront is its own application, often built with Next.js, and talks to the platform through an API. You can then change it without waiting for platform releases. You also have a second system to host and maintain.',
    bestFor: [
      'Front-end teams with a roadmap of their own',
      'More than one consumer of the same catalogue',
      'Content teams that ship independently of platform releases',
      'Performance budgets a platform theme cannot meet',
    ],
  },

  problems: [
    {
      symptom: 'Storefront work waits for platform releases',
      body:
        'A text change waits weeks for a release. This is the problem headless solves best.',
      opportunity:
        'A separate storefront has its own releases. Count how often you wait today before you decide.',
    },
    {
      symptom: 'The storefront is only one of your channels',
      body:
        'Your website, app and marketplace feed all need the same products and prices, and each has its own copy.',
      opportunity:
        'One API can serve them all. If you already keep several copies, headless may add little extra work.',
    },
    {
      symptom: 'The theme cannot get any faster',
      body:
        'Years of frontend code make each improvement harder than the last.',
      opportunity:
        'Sometimes a new theme is enough. If the theme really is the limit, a separate storefront lets you choose how each page loads.',
    },
    {
      symptom: 'Content and products live in separate systems',
      body:
        'Every campaign page needs work in both.',
      opportunity:
        'One storefront can show both, so a campaign page no longer needs a platform release.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'How often storefront work waits for a platform release, and for how long. If it is rare, a new theme is probably the better project.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'What the storefront handles, what the platform handles, and where the cart lives. Clear answers here prevent bugs later.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'Next.js with GraphQL or the Storefront API. For each page we decide how it loads and when its cache is refreshed.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'URLs, canonicals, structured data, pagination and filters are checked before launch, so you do not lose search traffic.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'Caching and personalization close to the visitor, and search through the same API.',
    },
  ],

  capabilities: [
    {
      group: 'Front end',
      items: ['Next.js and React', 'Rendering strategy per route', 'Design system', 'Edge caching', 'Core Web Vitals'],
    },
    {
      group: 'API layer',
      items: ['GraphQL', 'Storefront API', 'REST', 'BFF patterns', 'Schema versioning'],
    },
    {
      group: 'Commerce backend',
      items: ['Magento with PWA Studio', 'Shopify with Hydrogen', 'Cart and session', 'Pricing and promotions'],
    },
    {
      group: 'Composable',
      items: ['Headless CMS', 'Search service', 'Payments', 'Personalization', 'CDN'],
    },
    {
      group: 'Operations',
      items: ['Build pipelines', 'Preview environments', 'Observability', 'Cache invalidation'],
    },
  ],

  ai: [
    {
      title: 'Search and recommendations through the API',
      what: 'AI search and product suggestions that use the same API as your storefront.',
      how: 'A service reads your products and content, and returns ranked results for the storefront to show.',
      value: 'It is easier to add here, because the connection already exists and is documented.',
      human: 'Your product rules come first, and someone reviews failed searches.',
      limit: 'Results are only as good as your product data.',
    },
    {
      title: 'Personalized pages',
      what: 'Shows different content to different visitors without slowing the page.',
      how: 'The choice is made at the CDN, so pages can stay cached.',
      value: 'More relevant pages that still load quickly.',
      human: 'Someone looks after the visitor groups, because a badly chosen group is worse than none.',
      limit: 'It can guess wrong about who a visitor is, and customers notice.',
    },
    {
      title: 'Drafts for campaign pages',
      what: 'Drafts text for landing pages and collections.',
      how: 'It writes to the fields your storefront uses and saves them in the CMS as drafts.',
      value: 'Campaign pages take less manual work.',
      human: 'An editor approves every page.',
      limit: 'It does not know what is in stock or on offer unless you give it that data.',
    },
  ],

  architecture: [
    { name: 'Customer', detail: 'Web, app, kiosk or marketplace, all consuming the same catalogue and pricing.', tech: ['Browser', 'Native app', 'Feeds'] },
    { name: 'Front end', detail: 'Its own application with its own release cycle. This independence is the entire product.', tech: ['Next.js', 'React', 'Design system'] },
    { name: 'Rendering and cache', detail: 'Each page is built in advance, refreshed or created per visitor, with clear cache rules.', tech: ['ISR', 'Edge cache', 'CDN'] },
    { name: 'API layer', detail: 'The contract. Where it is ambiguous, bugs appear under load.', tech: ['GraphQL', 'Storefront API', 'REST', 'BFF'] },
    { name: 'Commerce platform', detail: 'Still owns catalogue, pricing, cart and orders. Headless does not remove it.', tech: ['Magento', 'Shopify', 'PWA Studio', 'Hydrogen'] },
    { name: 'Composable services', detail: 'Content, search and payments as separate services.', tech: ['Headless CMS', 'Search service', 'Payments'] },
    { name: 'AI', detail: 'Uses the same API, so it is easier to add.', tech: ['Retrieval', 'Recommendations', 'Edge personalization'] },
  ],

  fit: {
    goodFit: [
      'The front end has a roadmap of its own, with people assigned to it',
      'More than one consumer of the same catalogue and pricing',
      'A content team that needs to ship independently of platform releases',
      'A performance budget the platform theme cannot meet',
      'Capacity to own a second deployment surface, permanently',
    ],
    thinkTwice: [
      'The real request is a faster site, which is usually a theme project',
      'One team, one storefront, and no queue behind platform releases',
      'Nobody who will own rendering and cache invalidation after launch',
      'A launch date that cannot absorb SEO parity work',
      'A budget that treats the second pipeline as a one-off cost',
    ],
  },

  comparison: {
    columns: ['Headless', 'Platform theme', 'Theme rebuild'],
    rows: [
      { criterion: 'Solves', cells: ['Release coupling', 'Nothing, it is the default', 'Accumulated front-end debt'] },
      { criterion: 'Time to deliver', cells: ['Months', 'Immediate', 'Weeks'] },
      { criterion: 'Ceiling on performance', cells: ['Highest, if managed', 'Platform templates', 'High'] },
      { criterion: 'Ongoing cost', cells: ['A second pipeline, permanently', 'None beyond the platform', 'None beyond the platform'] },
      { criterion: 'Multi-channel', cells: ['Native', 'Awkward', 'Awkward'] },
      { criterion: 'SEO risk at launch', cells: ['Real, and manageable', 'None', 'Low'] },
      { criterion: 'Who must own it', cells: ['A front-end team', 'Whoever has the platform', 'Whoever has the platform'] },
      { criterion: 'AI opportunity', cells: ['Cheapest to add', 'Possible', 'Possible'] },
    ],
    note:
      'Compare headless with a new theme before you decide. A new theme gives you most of the speed in less time and adds no second system. Headless is worth the extra cost if waiting for platform releases is slowing you down.',
    links: [
      { href: '/magento/', label: 'Magento as the commerce layer, over GraphQL and PWA Studio' },
      { href: '/shopify/', label: 'Shopify as the commerce layer, over the Storefront API' },
      { href: '/ai-commerce/', label: 'AI commerce, which the API boundary makes cheaper to add' },
    ],
  },

  cases: ['fashion-d2c', 'b2b-procurement'],
  posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless', 'aws-magento2-server-setup'],
  casesNote:
    'A headless storefront and a custom B2B platform, both connected through APIs.',

  outcomes: [
    {
      label: 'Faster storefront releases',
      body:
        'How often you can publish without waiting for the platform. Measure it before you start, so you can compare.',
    },
    {
      label: 'Core Web Vitals',
      body:
        'Headless makes a fast site possible. The speed comes from how pages are built and cached.',
    },
    {
      label: 'SEO unchanged at launch',
      body:
        'URLs, canonicals, structured data and pagination carry across, so search traffic is protected.',
    },
    {
      label: 'A second system to run',
      body:
        'You will have another release process, hosting and caching to look after. Plan for it as a running cost.',
    },
  ],
  outcomesNote:
    'I have built headless storefronts. What you gain depends on your current theme and hosting, so we measure those before you decide.',

  faqs: [
    {
      q: 'What is headless commerce?',
      a: 'In headless commerce, the storefront is separate from the eCommerce platform and connects to it through an API. The platform keeps products, prices, cart and orders. The storefront controls how everything looks and loads. Composable commerce does the same with content, search and payments.',
    },
    {
      q: 'Does headless make a store faster?',
      a: 'It can, but not by itself. Speed comes from caching and how pages are built, and a good theme can do that too. A headless store without a caching plan can be slower than a well-made theme.',
    },
    {
      q: 'When is headless commerce worth it?',
      a: 'When storefront work keeps waiting for platform releases, or when several channels use the same catalogue. You can measure both before you decide. If neither applies, you mostly gain a second system to maintain.',
    },
    {
      q: 'Headless on Magento or on Shopify?',
      a: 'Both work. Magento suits complicated catalogues and B2B. Shopify with the Storefront API or Hydrogen suits D2C brands. Choose the platform for your business first, then decide about headless.',
    },
    {
      q: 'What does headless cost to run?',
      a: 'You pay for a second release process, separate hosting and someone to look after caching. These costs continue after launch, so include them in your yearly budget.',
    },
    {
      q: 'What is the SEO risk in going headless?',
      a: 'The launch itself. URLs, redirects, canonicals, structured data, pagination and filters must all carry across. Check them before launch, and wait if something is missing.',
    },
    {
      q: 'Is composable the same as headless?',
      a: 'Not quite. Headless separates the storefront from the platform. Composable also splits content, search and payments into separate services. It gives you more choice and more connections to manage.',
    },
    {
      q: 'Can we go headless incrementally?',
      a: 'Yes, and it is usually the better way. Move one page type at a time on the same domain while the old storefront serves the rest. You can stop or go back at any step.',
    },
    {
      q: 'How does AI fit into a headless architecture?',
      a: 'It uses the same API as your storefront, so search and recommendations are easier to add than on a traditional store.',
    },
    {
      q: 'Should we go headless just to use Next.js?',
      a: 'No. If your team wants modern tools but releases are not holding you back, a new theme with a proper build process gives you most of the benefit without a second system.',
    },
  ],

  related: [
    {
      href: '/services/headless-commerce/',
      label: 'Headless commerce development, once the case is made',
      note: 'The decoupled build itself, including the four conditions that justify one.',
    },
    {
      href: '/services/ecommerce-architecture/',
      label: 'Architecture as its own engagement, before any build',
      note: 'The decision written down, with what each option costs to build and to run.',
    },
    { href: '/magento/', label: 'Magento', note: 'The commerce layer, over GraphQL and PWA Studio.' },
    { href: '/nextjs/', label: 'Next.js', note: 'The framework the decoupled storefront is actually built in.' },
    {
      href: '/magento/integrations/',
      label: 'Magento API and integration boundaries',
      note: 'The same GraphQL and REST surface, pointed at the back office.',
    },
    { href: '/shopify/', label: 'Shopify', note: 'The commerce layer, over the Storefront API.' },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'What the API boundary makes cheaper to add.' },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Retrieval served through the same layer.' },
    { href: '/digital-transformation/', label: 'Digital transformation', note: 'Sequencing a decoupling without going offline.' },
    { href: '/wordpress/', label: 'WordPress', note: 'A common content peer in a composable stack.' },
  ],

  finalHeadline: ['Is headless the right', 'architecture for you?'],
};

/* ═══════════════════════════════════════════════════════════════
   AI COMMERCE
   Search intent: informational and strategic. Written as a
   position, not a portfolio. The delivery record behind it is
   automation and integration work, which is named as such.
   ═══════════════════════════════════════════════════════════════ */

const AI_COMMERCE: Technology = {
  slug: 'ai-commerce',
  label: 'AI Commerce',
  name: 'AI commerce',
  eyebrow: 'Yuvraj Raulji | AI Commerce',
  h1: ['AI is changing how', 'people discover and buy.'],
  lede:
    'AI commerce works best on specific jobs: improving product data, helping search understand what people mean, ranking products by real behaviour and taking repetitive work off your team. If the process underneath is broken, we fix that first.',
  cta: 'Discuss an AI opportunity',
  title: 'AI for eCommerce: Search and Operations | Yuvraj Raulji',
  description:
    'AI for eCommerce from a consultant who starts with the process: catalogue enrichment, semantic search and operations automation, not demos.',

  quickAnswer: {
    answer:
      'AI commerce means using machine learning and language models on the repetitive parts of an online business: improving product data, understanding what shoppers search for, choosing which products to show, and handling routine work such as quotes and reconciliation. It works best where there is a lot of similar work and a clear way to check the result.',
    bestFor: [
      'Catalogues too large to enrich or QA by hand',
      'Repeatable processes with high volume and low judgement',
      'Search logs full of queries returning nothing',
      'Operations with data reconciliation on a schedule',
    ],
  },

  problems: [
    {
      symptom: 'Too much is done by hand',
      body:
        'People spend their day on quotes, approvals, product checks and comparing data.',
      opportunity:
        'On a B2B platform, I automated order and quote approvals with fixed rules and no AI.',
    },
    {
      symptom: 'Search does not understand your customers',
      body:
        'They use words that are not in your product titles and find nothing, even when you stock the item.',
      opportunity:
        'AI search compares meaning, so you do not need to list every possible word.',
    },
    {
      symptom: 'Product data is too thin',
      body:
        'You have thousands of products with supplier text and no attributes, so filters and search work badly.',
      opportunity:
        'AI can draft the missing details and a person approves them. You can count the progress from the first day.',
    },
    {
      symptom: 'AI tools describe your business wrongly',
      body:
        'People ask AI assistants before they visit your site, and the answer may be out of date or incorrect.',
      opportunity:
        'Clear content and structured data help these tools read your site correctly.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'We map the process and remove steps you no longer need. This costs nothing and often saves the most.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'We choose tasks with a clear result and write down today’s number first, such as searches with no results or hours spent.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'It connects to your live catalogue, prices and permissions through the platform’s APIs.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'A person approves anything that affects price, stock or a promise to a customer, and we review mistakes regularly.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'Then we move to the next task: product data first, then search, then ranking, then personalization.',
    },
  ],

  capabilities: [
    {
      group: 'Catalogue',
      items: ['Attribute enrichment', 'Description drafting', 'Categorization', 'Image tagging', 'Data QA'],
    },
    {
      group: 'Discovery',
      items: ['Semantic search', 'Query understanding', 'Ranking', 'Recommendations', 'Merchandising rules'],
    },
    {
      group: 'Operations',
      items: ['Quote and approval automation', 'Data reconciliation', 'Order exception handling', 'Supplier data processing'],
    },
    {
      group: 'Customer experience',
      items: ['Pre-purchase questions', 'Order status', 'Returns guidance', 'Support deflection'],
    },
    {
      group: 'Foundations',
      items: ['Retrieval and RAG', 'Structured data', 'Workflow automation', 'Evaluation and review'],
    },
  ],

  ai: [
    {
      title: 'Better product data',
      what: 'Drafts the attributes and descriptions that your team has no time to write.',
      how: 'It reads your product data, supplier files and images, and prepares the missing fields in batches through your platform’s API.',
      value: 'More complete products, which helps filters, search and category pages.',
      human: 'A person approves everything before it goes live.',
      limit: 'It does not know your products. If the supplier file is wrong, the draft will be wrong too.',
    },
    {
      title: 'Search that understands meaning',
      what: 'Finds products even when the customer’s words do not match your titles.',
      how: 'Product text is compared by meaning. Keyword search stays for SKUs and exact names.',
      value: 'Fewer searches with no results and more sales from search. For most catalogues it is a good place to start.',
      human: 'Someone checks the failed searches every month.',
      limit: 'It cannot make up for poor product data.',
    },
    {
      title: 'Less manual work',
      what: 'Takes repeated steps out of quotes, approvals and product checks.',
      how: 'Workflows connect to your platform and approval steps. AI is used only where a step has to read a document.',
      value: 'On a B2B platform, I automated order and quote approvals.',
      human: 'A named person still approves prices, credit and promises to customers.',
      limit: 'It cannot fix a step you do not need. Remove that step first.',
    },
    {
      title: 'AI agents, where they fit',
      what: 'Systems that carry out several steps and use other tools.',
      how: 'They get a clear task, a fixed list of tools and a review before anything is final.',
      value: 'Useful when the steps change each time, such as unusual orders or messy supplier files.',
      human: 'A person approves anything that affects money, stock or a customer.',
      limit: 'Errors add up. If each step is right 95% of the time, ten steps are right only about 60% of the time.',
    },
  ],

  architecture: [
    { name: 'Customer', detail: 'Searching, browsing and asking questions in their own words.', tech: ['Storefront', 'Support', 'AI assistants'] },
    { name: 'Experience layer', detail: 'Where AI output is actually seen: search results, product pages, recommendations.', tech: ['Search UI', 'Recommendations', 'PDP content'] },
    { name: 'AI services', detail: 'Retrieval, enrichment and ranking as services, not as a feature inside one page.', tech: ['Embeddings', 'Vector index', 'LLM APIs', 'RAG'] },
    { name: 'Commerce platform', detail: 'Owns catalogue, pricing, permissions and orders. Everything above must respect it.', tech: ['Magento', 'Shopify', 'Custom platform'] },
    { name: 'Workflow', detail: 'Where operations automation runs, with the human checkpoints in it.', tech: ['n8n', 'Queues', 'Approval model'] },
    { name: 'Business systems', detail: 'ERP, PIM and CRM, still the systems of record.', tech: ['ERP', 'PIM', 'CRM'] },
    { name: 'Evaluation', detail: 'The part most projects skip, and the reason they cannot tell whether it worked.', tech: ['Baselines', 'Review queues', 'Coverage metrics'] },
  ],

  fit: {
    goodFit: [
      'A repeatable process with high volume and low judgement per instance',
      'A catalogue too large to enrich or QA by hand',
      'Search logs full of queries returning nothing',
      'Data reconciliation that people do on a schedule',
      'A defined place for a human to check the output before it matters',
    ],
    thinkTwice: [
      'A process nobody has fixed, where automation would make it permanent',
      'No baseline measurement, so the result cannot be argued either way',
      'Product data too thin for retrieval to have anything to work with',
      'An expectation that a chat widget will lift conversion',
      'Volume too low for a model to beat a well-chosen manual rule',
    ],
  },

  comparison: {
    columns: ['AI commerce', 'Deterministic automation', 'Doing nothing'],
    rows: [
      { criterion: 'Best at', cells: ['Ambiguous, unstructured input', 'Fixed rules at volume', 'Nothing, but it is free'] },
      { criterion: 'Setup cost', cells: ['Moderate', 'Low to moderate', 'None'] },
      { criterion: 'Running cost', cells: ['Per call, plus review time', 'Low', 'The manual work continues'] },
      { criterion: 'Predictability', cells: ['Statistical', 'Exact', 'Human variable'] },
      { criterion: 'Fails by', cells: ['Being confidently wrong', 'Refusing to proceed', 'Slowly, and invisibly'] },
      { criterion: 'Needs review', cells: ['Always, somewhere', 'At exceptions', 'Constantly'] },
      { criterion: 'Scales with volume', cells: ['Well', 'Very well', 'Badly'] },
      { criterion: 'Right first choice for', cells: ['Enrichment, search', 'Approvals, routing', 'Low volume'] },
    ],
    note:
      'Start with fixed rules, and use AI only where the input varies too much for them. The automation on my B2B project came from workflows and approvals, with no AI.',
    links: [
      { href: '/ai-search/', label: 'AI search and GEO, the discovery half of this' },
      { href: '/ai-automation/', label: 'AI automation for the operational half' },
      {
        href: '/services/ai-ecommerce-development/',
        label: 'AI eCommerce development, where the build and the AI are one project',
      },
      { href: '/magento/', label: 'Magento, where most of this gets wired in' },
    ],
  },

  cases: ['b2b-procurement', 'marketplace'],
  posts: ['ai-ecommerce-revenue-2026', 'magento2-seo-technical-audit'],
  casesNote:
    'Automation and catalogue projects. They used fixed rules and integrations, and they are not AI projects.',

  outcomes: [
    {
      label: 'B2B orders and quotes automated',
      body:
        'Approval steps and quotes built into the platform, using fixed rules and no AI.',
      context:
        'From a busy B2B platform on Magento 2. It used fixed rules and no AI.',
    },
    {
      label: 'Complete product data',
      body:
        'How many products have the attributes they need. You can count it before and during the work.',
    },
    {
      label: 'Searches with no results',
      body:
        'A clear measure of whether search has improved.',
    },
    {
      label: 'Hours saved',
      body:
        'The simplest business case for automation. The time an approval takes is the second number to watch.',
    },
  ],
  outcomesNote:
    'The automation above used workflows, without AI. AI is the newest part of my work, and I do not have a delivered AI project with a published result yet.',

  faqs: [
    {
      q: 'What is AI commerce?',
      a: 'AI commerce means using AI in an online store: improving product data, understanding searches, choosing which products to show and reducing manual work. Each use is a separate project with its own result to measure.',
    },
    {
      q: 'What is the most reliable AI use case in eCommerce today?',
      a: 'Product data that a person approves, and AI search. You can measure both, mistakes are easy to see, and your customers do not have to trust the AI directly.',
    },
    {
      q: 'Where should a business start with AI in commerce?',
      a: 'With the process on paper. List the steps and remove the ones nobody needs. You may find a good part of the saving before you use any technology.',
    },
    {
      q: 'Do you build AI agents for eCommerce?',
      a: 'Yes, when a task has several steps that change from case to case. The agent gets clear limits, and a person approves anything that affects price, stock or a customer. Most requests can be solved with a simpler workflow, and I will tell you if yours is one of them.',
    },
    {
      q: 'Will AI replace on-site search as we know it?',
      a: 'It will improve it. The best results combine AI for meaning with keyword search for SKUs and part numbers. Removing keyword search often makes results worse.',
    },
    {
      q: 'How do you measure whether an AI project worked?',
      a: 'Choose the number before you start: complete attributes for product data, searches with no results for search, and hours or approval time for operations. If you do not track it yet, record it for a month first.',
    },
    {
      q: 'Is a chat widget worth adding to a store?',
      a: 'Usually not as a first step. It can answer order status questions if it is connected to real order data. It should not state prices, stock or delivery dates that it cannot check.',
    },
    {
      q: 'What does AI cost to run in commerce?',
      a: 'The AI model is usually the smaller cost. Keeping data up to date and having a person review the output cost more. Budget for both every month.',
    },
    {
      q: 'Does AI commerce work on any platform?',
      a: 'It works on any platform with a good API and proper permissions, including Magento, Shopify and custom systems. It should connect through the platform, so that your rules still apply.',
    },
    {
      q: 'Is there an AI case study with published results?',
      a: 'Not yet. My automation and integration work is listed on this site, but I have no AI project with a published result. I will add one when there is one to show.',
    },
  ],

  related: [
    {
      href: '/services/rag-llm-applications/',
      label: 'RAG and LLM applications',
      note: 'Answers grounded in the catalogue, with the source attached.',
    },
    {
      href: '/services/ai-ecommerce-development/',
      label: 'AI eCommerce development',
      note: 'The build where the platform and the AI layer are one project.',
    },
    {
      href: '/services/generative-ai/',
      label: 'Generative AI against a platform you are keeping',
      note: 'The AI feature on its own, when the commerce stack is not being rebuilt.',
    },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Discovery, on your site and in front of it.' },
    { href: '/ai-automation/', label: 'AI automation', note: 'Agents, retrieval and workflow beyond the storefront.' },
    { href: '/magento/', label: 'Magento', note: 'Where the catalogue, pricing and permission rules live.' },
    { href: '/shopify/', label: 'Shopify', note: 'Where semantic search is usually the first spend worth making.' },
    { href: '/digital-transformation/', label: 'Digital transformation', note: 'The process work that has to happen first.' },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'An API boundary makes all of this cheaper to add.' },
  ],

  finalHeadline: ['Is there an AI opportunity', 'worth funding here?'],
};

/* ═══════════════════════════════════════════════════════════════
   AI AUTOMATION
   Search intent: strategic and commercial. Broader than commerce:
   this is the workflow, agent and retrieval page. It leans on the
   verified automation record and is explicit that the measured
   figure came from deterministic workflow rather than from a model.
   ═══════════════════════════════════════════════════════════════ */

const AI_AUTOMATION: Technology = {
  slug: 'ai-automation',
  label: 'AI Automation',
  name: 'AI automation',
  eyebrow: 'Yuvraj Raulji | AI Automation',
  h1: ['Turn repetitive processes', 'into intelligent workflows.'],
  lede:
    'Automation pays off on work your team does many times a day without much thought. A lot of it needs clear rules and no AI at all. I look at the process first, automate the parts that make sense, and keep a person where a decision matters.',
  cta: 'Discuss your automation challenge',
  title: 'AI Automation Consultant for Commerce | Yuvraj Raulji',
  description:
    'AI automation for commerce: agents, LLMs, RAG and MCP applied to quotes, approvals and reconciliation, with human checkpoints where output touches money.',

  quickAnswer: {
    answer:
      'AI automation uses workflow tools and language models to handle work that people do by hand. That includes fixed workflows, assistants that search your documents, and agents that can take several steps. It suits work that is repeated often and easy to check, such as quotes, approvals, reconciliation and supplier data.',
    bestFor: [
      'Operations with repeatable, high-volume steps',
      'Approval and quote processes run through email',
      'Data reconciliation done to a schedule',
      'Teams whose capacity is the growth constraint',
    ],
  },

  problems: [
    {
      symptom: 'People copy data between two systems',
      body:
        'Someone exports a file, changes the format and pastes it into another system, every day.',
      opportunity:
        'A simple workflow can do this, usually without AI. It is often the best place to start.',
    },
    {
      symptom: 'Approvals run through email',
      body:
        'Quotes and approvals go through inboxes, with no record of who approved what or how long it took.',
      opportunity:
        'On a B2B platform, I built five-level approvals that automated orders and quotes.',
    },
    {
      symptom: 'Only a few people know the answers',
      body:
        'Policies, contracts and product details are in documents nobody can search, so everyone asks the same people.',
      opportunity:
        'AI can search your documents and answer with a link to the source.',
    },
    {
      symptom: 'Every exception needs a person',
      body:
        'Normal cases are automated and everything else still needs someone, so more orders means more staff.',
      opportunity:
        'An AI agent can help here, with clear limits and a person approving the final step.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'We map how the work is done today, how often, and how long it takes. Sometimes the best answer is to stop doing it.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'Which steps follow fixed rules, which need AI, and where a person must approve.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'Fixed workflows for most of it, document search where needed, and agents only where the steps change each time. It all connects to your real systems.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'We review mistakes on a schedule and track how often the human check finds a problem.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'We move to the next process after the first has run without problems for a quarter.',
    },
  ],

  capabilities: [
    {
      group: 'Workflow',
      items: ['Approval chains', 'Quote processing', 'Order exceptions', 'Routing and escalation', 'Scheduled reconciliation'],
    },
    {
      group: 'Language models',
      items: ['Reading documents', 'Classification', 'Drafting with review', 'Summarization'],
    },
    {
      group: 'Retrieval',
      items: ['RAG over policy and contracts', 'Knowledge base search', 'Citation and provenance', 'Index freshness'],
    },
    {
      group: 'Agents and tools',
      items: ['Scoped tool access', 'MCP integrations', 'Multi-step planning', 'Action checkpoints'],
    },
    {
      group: 'Integration',
      items: ['Platform APIs', 'ERP and CRM', 'Queues and webhooks', 'Permission models'],
    },
  ],

  ai: [
    {
      title: 'Answers from your documents',
      what: 'Answers your team’s questions from the documents you already have, with a link to the source.',
      how: 'It finds the relevant passages and answers only from those.',
      value: 'Less time spent asking the same few people, and more consistent answers.',
      human: 'The person who owns a document keeps it correct.',
      limit: 'It has to be built and tested to say “I do not know” when the answer is not there.',
    },
    {
      title: 'Reading documents',
      what: 'Turns supplier files and purchase orders into structured data.',
      how: 'AI reads the document, fills in fixed fields and sends uncertain ones for review.',
      value: 'Works well when twenty suppliers send twenty different formats.',
      human: 'A person checks anything the system is unsure about.',
      limit: 'It can be wrong about a document that looks normal, so the review step matters.',
    },
    {
      title: 'Agents with clear limits',
      what: 'Handles work with several steps that change from case to case.',
      how: 'It gets a fixed list of tools, a limit on steps and a check before anything is final. MCP is one way to set this up.',
      value: 'Useful for exceptions, where most automation stops.',
      human: 'A person approves anything that affects money, stock or a customer.',
      limit: 'Errors add up. If each step is 95% right, ten steps are right only about 60% of the time.',
    },
    {
      title: 'Fixed workflows, usually the right answer',
      what: 'Rules, routing and approvals, with no AI.',
      how: 'They connect to your platform and business systems through their APIs.',
      value: 'This is how I automated B2B orders and quotes on a Magento platform.',
      human: 'Exceptions go to a named person.',
      limit: 'They cannot handle input that has no fixed format. That is where AI helps.',
    },
  ],

  architecture: [
    { name: 'Trigger', detail: 'What starts the process: an order, a document, a schedule, a threshold.', tech: ['Webhooks', 'Queues', 'Schedulers'] },
    { name: 'Orchestration', detail: 'The workflow itself, where the sequence and the branching live.', tech: ['n8n', 'Workflow engine', 'State machine'] },
    { name: 'Reasoning', detail: 'Used only where the input has no fixed format. Most steps do not need it.', tech: ['LLM APIs', 'Classification', 'Extraction'] },
    { name: 'Retrieval', detail: 'Grounding answers in real documents, with provenance attached.', tech: ['Vector index', 'RAG', 'Citations'] },
    { name: 'Tools', detail: 'A clear list of what the automation may do.', tech: ['MCP', 'Platform APIs', 'Scoped credentials'] },
    { name: 'Checkpoint', detail: 'Where a person approves before anything commits. Designed in, never added later.', tech: ['Review queue', 'Approval model'] },
    { name: 'Systems of record', detail: 'The platforms that hold the truth after the process finishes.', tech: ['ERP', 'CRM', 'Commerce platform'] },
  ],

  fit: {
    goodFit: [
      'A process performed the same way many times a week',
      'Clear inputs and a checkable output',
      'A named person who can own the exceptions',
      'Volume high enough that the review time is worth it',
      'A measurable baseline: hours, cycle time, error rate',
    ],
    thinkTwice: [
      'A process you no longer need',
      'Judgement required on every instance',
      'No appetite for a human checkpoint on financial actions',
      'Low volume, where a checklist outperforms a pipeline',
      'A brief that specifies agents before the process is understood',
    ],
  },

  comparison: {
    columns: ['Deterministic workflow', 'LLM in the loop', 'Agents'],
    rows: [
      { criterion: 'Best at', cells: ['Fixed rules at volume', 'Unstructured input', 'Varying multi-step cases'] },
      { criterion: 'Predictability', cells: ['Exact', 'Statistical', 'Lowest'] },
      { criterion: 'Setup cost', cells: ['Low to moderate', 'Moderate', 'High'] },
      { criterion: 'Running cost', cells: ['Low', 'Per call plus review', 'Per call, multiplied by steps'] },
      { criterion: 'Fails by', cells: ['Refusing to proceed', 'Being confidently wrong', 'Compounding across steps'] },
      { criterion: 'Review needed', cells: ['At exceptions', 'On low confidence', 'Before every action'] },
      { criterion: 'Debuggable', cells: ['Fully', 'Partly', 'With difficulty'] },
      { criterion: 'Try this first', cells: ['Almost always', 'When rules fail', 'Rarely, and last'] },
    ],
    note:
      'Read the table from left to right and stop at the first option that fits. My B2B approvals project came from the first column.',
    links: [
      { href: '/ai-commerce/', label: 'AI commerce, where this applies to catalogue and search' },
      { href: '/digital-transformation/', label: 'digital transformation, the process work that comes first' },
      { href: '/ai-search/', label: 'AI search and GEO, retrieval pointed outward instead of inward' },
    ],
  },

  cases: ['b2b-procurement', 'manufacturing'],
  posts: ['ai-ecommerce-revenue-2026', 'aws-magento2-server-setup'],
  casesNote:
    'Automation and integration projects. The B2B platform is where the approvals and quotes were automated, using fixed rules.',

  outcomes: [
    {
      label: 'Orders and quotes automated',
      body:
        'Five-level approvals for development, B2B orders, quotes and vendor management, using fixed rules.',
      context:
        'From a busy B2B platform on Magento 2. It used fixed rules and no AI, which shows how much simple automation can do.',
    },
    {
      label: 'Shorter wait for approvals',
      body:
        'The time people wait for an approval, which your team and customers both notice.',
      context: 'This is worth measuring before and after the work.',
    },
    {
      label: 'Shorter development cycles',
      body:
        'This came from clear workflows and approval steps in the development process.',
      context:
        'It needed no new platform.',
    },
    {
      label: 'Mistakes caught by the human check',
      body:
        'This shows how far you can trust the automation, so track it from the first day.',
    },
  ],
  outcomesNote:
    'This work was workflow and approval automation without AI. I do not have a delivered AI project with a published result yet, and I would like you to know that before we talk.',

  faqs: [
    {
      q: 'What is AI automation?',
      a: 'AI automation uses AI and workflow tools to do work that people did by hand. It covers three things: workflows with fixed rules, searching your documents for answers, and agents that carry out several steps. Most businesses need mainly the first.',
    },
    {
      q: 'What should be automated first?',
      a: 'Start where someone copies data between two systems. It happens often, usually needs no AI and gives a quick return.',
    },
    {
      q: 'Do I need AI, or just automation?',
      a: 'Usually just automation. AI helps when the input varies, such as documents in many formats or free text. If the input always looks the same, fixed rules are cheaper, faster and easier to fix.',
    },
    {
      q: 'What is RAG?',
      a: 'RAG (retrieval-augmented generation) means the AI looks up your documents before it answers. It can show its source, and you can correct an answer by correcting the document.',
    },
    {
      q: 'What is MCP?',
      a: 'MCP (Model Context Protocol) is a standard way to give an AI model access to certain tools and data. You can see exactly what it is allowed to use.',
    },
    {
      q: 'When are AI agents actually the right choice?',
      a: 'When the steps change from case to case, such as handling exceptions. If you can draw the process as a flowchart, build a normal workflow, because it will be cheaper and more predictable.',
    },
    {
      q: 'How reliable are agents in production?',
      a: 'Less reliable than a demo suggests. If each step is right 95% of the time, ten steps in a row are right only about 60% of the time. That is why agents need limits and a human check.',
    },
    {
      q: 'Where should a human stay in the loop?',
      a: 'Wherever the result affects money, stock, credit or a promise to a customer. Plan that check from the start.',
    },
    {
      q: 'How do I measure whether automation worked?',
      a: 'Track hours saved, time per case, errors, and how often the human check finds a mistake. Record the first three before you start, so you have something to compare with.',
    },
    {
      q: 'What does this cost to run?',
      a: 'The AI model is usually the smaller cost. Keeping data up to date, reviewing output and maintaining the connections cost more. Treat it as a monthly running cost.',
    },
    {
      q: 'Can you automate a process that is not documented?',
      a: 'It is better to map it first. Otherwise you may automate steps that nobody needs, and they become harder to remove. Mapping often finds much of the saving.',
    },
  ],

  related: [
    {
      href: '/services/ai-agents/',
      label: 'AI agent development',
      note: 'Scoped tools, approvals and limits, for steps a workflow cannot decide.',
    },
    {
      href: '/services/workflow-automation/',
      label: 'Workflow automation as a scoped engagement',
      note: 'The four conditions a process has to meet before automating it is an improvement.',
    },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'The same thinking, applied to catalogue and search.' },
    { href: '/ai-search/', label: 'AI search and GEO', note: 'Retrieval pointed at customers instead of at staff.' },
    { href: '/digital-transformation/', label: 'Digital transformation', note: 'Redesigning the process before automating it.' },
    { href: '/magento/', label: 'Magento', note: 'Where the approval and quote automation was built.' },
    {
      href: '/magento/integrations/',
      label: 'Magento B2B workflow and ERP integration',
      note: 'The platform side of the quote and approval automation.',
    },
    { href: '/expertise/ecommerce-consulting/', label: 'eCommerce consulting', note: 'If the question is whether to build this at all.' },
    { href: '/work/', label: 'Selected work', note: 'The record behind the automation figures.' },
  ],

  finalHeadline: ['Is this process worth', 'automating at all?'],
};

/* ═══════════════════════════════════════════════════════════════
   DIGITAL TRANSFORMATION
   Search intent: strategic and commercial. The page that has to
   resist becoming a slide deck.
   ═══════════════════════════════════════════════════════════════ */

const DIGITAL_TRANSFORMATION: Technology = {
  slug: 'digital-transformation',
  label: 'Digital Transformation',
  name: 'digital transformation',
  eyebrow: 'Yuvraj Raulji | Digital Transformation',
  h1: ['Modernize the systems', 'behind your business.'],
  lede:
    'Digital transformation does not have to be a two-year programme. I help you replace the systems that are costing you money, one at a time and in a sensible order, while the business keeps trading.',
  cta: 'Discuss a transformation plan',
  title: 'Digital Transformation Consultant | Yuvraj Raulji',
  description:
    'Digital transformation for commerce businesses: modernizing legacy stacks into API-first systems, with phased migration sequenced so trading continues.',

  quickAnswer: {
    answer:
      'Digital transformation means using technology to change how a business works. In commerce it usually covers three things: simplifying old processes, moving off outdated systems, and connecting systems so they stop breaking each other. It suits businesses that spend more time fixing their systems than improving them. Sometimes the most valuable change needs no new platform.',
    bestFor: [
      'Legacy stacks consuming most of the engineering capacity',
      'Businesses whose processes outlived the systems that shaped them',
      'Operations where every integration change is an outage',
      'Replatforming that cannot afford to go offline',
    ],
  },

  problems: [
    {
      symptom: 'Nobody wants to start the platform move',
      body:
        'People worry about the switch: URLs, redirects, order history and integrations. So it is delayed, and the old system keeps costing more.',
      opportunity:
        'In stages, you keep trading and approve one step at a time. Each step is useful even if you stop there.',
    },
    {
      symptom: 'The old system takes all your time',
      body:
        'Your developers spend most of their time keeping it running, so new work does not move.',
      opportunity:
        'Add up the maintenance hours, cost of changes and delayed projects. That is usually a strong business case.',
    },
    {
      symptom: 'Every system is connected to every other',
      body:
        'Connections were added one at a time, and a change in one place breaks another.',
      opportunity:
        'We define clear connections between systems and replace the old ones step by step.',
    },
    {
      symptom: 'Your process was built for an old system',
      body:
        'People still do approvals and checks that were needed for software you no longer use.',
      opportunity:
        'Remove those steps before you automate anything. It is the cheapest improvement you can make.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Business model', 'Customers', 'Products', 'Operations'],
      body:
        'What your current system costs: maintenance hours, changes, problems and delayed projects.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Systems', 'Integrations', 'Customer journey'],
      body:
        'We improve the process first, then decide which systems you need, how they connect and which one owns each piece of data.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Technology', 'Experience', 'Functionality'],
      body:
        'The riskiest step gets the most rehearsal and a quiet week. Nothing important goes live in your busy season.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Performance', 'CRO', 'SEO', 'Customer experience'],
      body:
        'SEO, order history and integrations are carried across and checked. Most visible problems happen at the switch, and preparation prevents them.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Automation', 'AI', 'Analytics', 'Personalization'],
      body:
        'We automate what is left. On an earlier project, clear workflows and approval steps alone made development faster.',
    },
  ],

  capabilities: [
    {
      group: 'Assessment',
      items: ['Technical due diligence', 'Cost-to-run analysis', 'Platform selection', 'Risk mapping'],
    },
    {
      group: 'Process',
      items: ['Process redesign', 'Approval modelling', 'Workflow definition', 'Role and permission design'],
    },
    {
      group: 'Architecture',
      items: ['API-first design', 'Integration boundaries', 'Service contracts', 'Cloud migration'],
    },
    {
      group: 'Migration',
      items: ['Phased rollout', 'Data migration', 'URL and redirect mapping', 'Cutover rehearsal', 'Rollback planning'],
    },
    {
      group: 'Operations',
      items: ['Workflow automation', 'Monitoring', 'Reproducible environments', 'Handover and documentation'],
    },
  ],

  ai: [
    {
      title: 'Finding out how a process works',
      what: 'Uses the records in your systems to show what happens in practice.',
      how: 'It reads order, approval and change logs, and shows which steps are skipped and where work gets stuck.',
      value: 'You get facts to work with, and some steps turn out not to be needed.',
      human: 'You decide which steps to remove.',
      limit: 'It sees only what is recorded. Work done in email and spreadsheets does not show up.',
    },
    {
      title: 'Matching data between old and new systems',
      what: 'Suggests which field in the old system belongs to which field in the new one.',
      how: 'AI compares both systems with sample data and marks the matches it is not sure about.',
      value: 'It saves time on a slow and repetitive job.',
      human: 'A person confirms every match before any data moves.',
      limit: 'It does not know your business. Two fields with the same name can mean different things.',
    },
    {
      title: 'Checking data after the move',
      what: 'Compares the new system with the old one.',
      how: 'An automatic check sorts the differences by type and importance.',
      value: 'Problems are found in the first days, when they are easier to fix.',
      human: 'A person decides which side is right.',
      limit: 'It reports differences and does not correct them.',
    },
  ],

  architecture: [
    { name: 'Current state', detail: 'What it costs to run and what it holds back.', tech: ['Cost-to-run analysis', 'Incident data', 'Change logs'] },
    { name: 'Process', detail: 'Improved first, so the new system fits the way you want to work.', tech: ['Workflow model', 'Approval chains', 'Roles'] },
    { name: 'Boundaries', detail: 'Explicit contracts between systems, with the system of record named per field.', tech: ['API contracts', 'Versioning', 'Event streams'] },
    { name: 'Target platform', detail: 'Chosen against the constraints, not the feature list.', tech: ['Commerce platform', 'ERP', 'CMS'] },
    { name: 'Migration', detail: 'Phased by risk, rehearsed, and reversible for as long as possible.', tech: ['Data mapping', 'Redirect mapping', 'Rollback plan'] },
    { name: 'Infrastructure', detail: 'Set up so it can be rebuilt easily.', tech: ['AWS', 'Containers', 'CI pipelines'] },
    { name: 'Operations', detail: 'What the business is left running once the programme ends.', tech: ['Monitoring', 'Automation', 'Documentation'] },
  ],

  fit: {
    goodFit: [
      'More engineering time spent on maintenance than on the roadmap',
      'A platform version far enough behind that upgrading is itself a project',
      'Integrations that break whenever either side changes',
      'Processes with steps nobody can explain the reason for',
      'A commercial plan that assumes capabilities the stack does not have',
    ],
    thinkTwice: [
      'The current system works and the constraint is commercial',
      'No executive sponsor who will hold the sequencing when it slips',
      'A programme that only pays at the end',
      'Peak season inside the proposed cutover window',
      'A brief that names the target platform before measuring the current one',
    ],
  },

  comparison: {
    columns: ['Transformation', 'Replatforming', 'Incremental modernization'],
    rows: [
      { criterion: 'Changes', cells: ['How the business operates', 'The system', 'One constraint at a time'] },
      { criterion: 'Typical duration', cells: ['Phased, ongoing', 'One project', 'Continuous'] },
      { criterion: 'Risk profile', cells: ['Spread across phases', 'Concentrated at cutover', 'Low per change'] },
      { criterion: 'Pays back', cells: ['Per phase, if sequenced', 'At go-live', 'Immediately, in small amounts'] },
      { criterion: 'Needs new platform', cells: ['Often not', 'By definition', 'Rarely'] },
      { criterion: 'Fails by', cells: ['Bad sequencing', 'A bad cutover', 'Losing momentum'] },
      { criterion: 'Best when', cells: ['Process and system both wrong', 'The platform is the constraint', 'The stack is mostly fine'] },
      { criterion: 'Executive attention', cells: ['Sustained', 'Concentrated', 'Minimal'] },
    ],
    note:
      'These suit problems of different sizes. A new platform changes your software, while transformation changes how you work and may not need a new platform. If your systems are mostly fine, choose the third column.',
    links: [
      { href: '/magento/', label: 'Magento, a common target for complex commerce' },
      { href: '/headless-commerce/', label: 'headless commerce, a common target for the front end' },
      { href: '/ai-automation/', label: 'AI automation, for what remains once the process is fixed' },
    ],
  },

  cases: ['b2b-procurement', 'manufacturing', 'marketplace'],
  posts: ['shopify-plus-vs-magento2-2026', 'aws-magento2-server-setup', 'ai-ecommerce-revenue-2026'],
  casesNote:
    'Three projects where the process and the order of work mattered as much as the platform.',

  outcomes: [
    {
      label: 'Shorter development cycles',
      body:
        'This came from clear workflows and approval steps in the development process.',
      context:
        'It needed no new platform.',
    },
    {
      label: 'B2B orders and quotes automated',
      body:
        'Five-level approvals for development, B2B orders, quotes and vendor management.',
      context:
        'From a busy B2B platform on Magento 2. The process changed and the platform stayed.',
    },
    {
      label: 'Running cost',
      body:
        'Maintenance hours, cost of changes and number of problems. All three should go down.',
    },
    {
      label: 'Business as usual during the switch',
      body:
        'You keep trading, your order history is safe and your search traffic is protected.',
    },
  ],
  outcomesNote:
    'Both came from process and workflow improvements. No platform was replaced to get them, so it is worth looking at your processes before buying new software.',

  faqs: [
    {
      q: 'What is digital transformation?',
      a: 'Digital transformation means changing how your business works with the help of technology. In eCommerce this often means improving old processes, updating old systems and connecting them properly. It does not always need a new platform.',
    },
    {
      q: 'Is digital transformation the same as replatforming?',
      a: 'No. Moving platform changes your software. Digital transformation changes how you work, and some of the best improvements need no new platform.',
    },
    {
      q: 'How long does a transformation programme take?',
      a: 'It depends on the scope, so I plan it in stages. Each stage should be useful by itself, which means you can pause after any of them.',
    },
    {
      q: 'Can the business keep trading during a migration?',
      a: 'Yes. The risk is in the final switch, so we prepare URLs, redirects, order history and integrations, and rehearse before it.',
    },
    {
      q: 'Where should a transformation programme start?',
      a: 'Work out what your current systems cost you: maintenance hours, cost of changes, problems and delayed projects. That gives you the business case.',
    },
    {
      q: 'What makes these programmes fail?',
      a: 'Usually the order of the work. A risky step lands at a busy time, an integration is found late, or one stage depends on another that has not started.',
    },
    {
      q: 'Do we need to replace the ERP?',
      a: 'Usually not. The problem is often how other systems connect to it. Fixing those connections costs much less and carries less risk.',
    },
    {
      q: 'How does AI fit into digital transformation?',
      a: 'After the process is fixed. Automating a bad process makes it permanent. Once the steps are right, AI and workflows can take over some of the manual work.',
    },
    {
      q: 'What if the current system works?',
      a: 'Leave it alone. Improve only the part that is costing you money. If the real problem is sales or marketing, new systems will not solve it.',
    },
    {
      q: 'Who needs to be involved from the business?',
      a: 'A senior person who can protect the plan, and the people who do the work every day. They know the steps that managers may not see.',
    },
  ],

  related: [
    {
      href: '/services/ecommerce-architecture/',
      label: 'Architecture and platform selection, written down',
      note: 'The document a modernization programme is costed from, options and failure modes included.',
    },
    {
      href: '/services/erp-crm-integration/',
      label: 'ERP and CRM integration, system by system',
      note: 'Which system owns each field, and what happens when one of them is unavailable.',
    },
    { href: '/ai-automation/', label: 'AI automation', note: 'What to automate once the process is worth keeping.' },
    { href: '/magento/', label: 'Magento', note: 'A common target platform for complex commerce.' },
    {
      href: '/magento/consulting/',
      label: 'Testing whether Magento is the right target at all',
      note: 'The platform decision, taken before the modernization programme commits to one.',
    },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'A common target architecture for the front end.' },
    { href: '/shopify/', label: 'Shopify', note: 'The simpler answer, when the complexity is not real.' },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'Where the recovered capacity usually goes next.' },
    { href: '/expertise/ecommerce-consulting/', label: 'eCommerce consulting', note: 'Where a programme like this should start.' },
  ],

  finalHeadline: ['Which part of the stack', 'is actually costing you?'],
};

/* ═══════════════════════════════════════════════════════════════
   REGISTRY

   Order is the reading order of the hub, not a ranking: the three
   commerce platforms, then the two content-led ones, then the
   architecture page, then the three AI topics, then the programme
   that contains all of them.
   ═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   MIXPANEL
   Search intent: commercial. Someone who has bought Mixpanel, or is
   about to, and needs the implementation to produce numbers anyone
   trusts.

   ── Why one page and not five ──────────────────────────────────

   The master sitemap originally carried /expertise/mixpanel-consulting/,
   -implementation/, -audit/ and -tracking/ alongside a root /mixpanel/.
   That is five pages for one product, four of which the same brief bans
   in as many words for WebEngage and MoEngage, and it would have put
   five pages in competition for one query. Approved as one root page on
   4 Sep 2026, matching the treatment its two siblings get.

   So this page has to carry consulting, implementation, audit and
   tracking design as sections rather than as URLs, which is what the
   `capabilities` groups below do.

   ── What is not claimed ────────────────────────────────────────

   No measured outcome. The analytics record on this site is GA4, GTM
   and dataLayer work; there is no published Mixpanel engagement with a
   number attached, and `outcomesNote` says so rather than borrowing the
   Magento figures.
   ═══════════════════════════════════════════════════════════════ */

const MIXPANEL: Technology = {
  slug: 'mixpanel',
  label: 'Mixpanel',
  name: 'Mixpanel',
  eyebrow: 'Yuvraj Raulji | Mixpanel',
  h1: ['Mixpanel answers product questions.', 'Most setups cannot.'],
  lede:
    'Mixpanel is useful when everyone agrees what each event means. Without a plan, events get added as people need them, names stop matching, and within a year nobody trusts the reports. I set up the plan, the naming and the tracking so the numbers stay reliable.',
  cta: 'Discuss a Mixpanel implementation',
  title: 'Mixpanel Consultant | Yuvraj Raulji',
  description:
    'Mixpanel consulting and implementation: tracking plan and event schema, funnels and retention, identity resolution, audits of an existing setup, and governance.',

  quickAnswer: {
    answer:
      'Mixpanel is a product analytics tool that records what people do in your product or store, in what order, and who comes back. That is useful for funnels, retention and comparing groups of users. It is quick to install. To stay useful, it needs a tracking plan with consistent event names, agreed properties and someone responsible for changes.',
    bestFor: [
      'Products and stores where behaviour matters more than pageviews',
      'Teams arguing about numbers from two different tools',
      'An existing Mixpanel nobody trusts any more',
      'Funnel and retention questions GA4 answers badly',
    ],
  },

  problems: [
    {
      symptom: 'Two tools give two different numbers',
      body:
        'Mixpanel and GA4 disagree, so meetings are spent arguing about the data.',
      opportunity:
        'They count different things: GA4 has its own rules, and Mixpanel follows events and users. We decide which tool answers which question and write it down.',
    },
    {
      symptom: 'Event names do not match',
      body:
        'Checkout Started, checkout_started and Started Checkout all exist, and only one person knows which is current.',
      opportunity:
        'A tracking plan with clear names, agreed properties and a check before new events are added.',
    },
    {
      symptom: 'One person is counted twice',
      body:
        'A visitor becomes a different user after signing in, so your acquisition and retention numbers are wrong.',
      opportunity:
        'We set up user identity properly at sign-up and sign-in.',
    },
    {
      symptom: 'Nobody knows what an event means',
      body:
        'Some events fire twice, and some fire when a page loads and not when someone clicks.',
      opportunity:
        'I check what fires, when and with what data, and list the errors that affect your decisions most.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Decisions', 'Questions', 'Owners', 'Current tools'],
      body:
        'Which decisions you want the data to help with, and who makes them.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Tracking plan', 'Event schema', 'Identity', 'Governance'],
      body:
        'Event names, properties and user identity, written down before any tracking is added.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Instrumentation', 'Server and client', 'QA', 'Backfill'],
      body:
        'Tracking is added from the plan, on the server where browsers may block it, and every event is checked.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Funnels', 'Retention', 'Cohorts', 'Dashboards'],
      body:
        'A small set of reports that answer your questions. Too many dashboards are as confusing as none.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Governance', 'Warehouse', 'Handover', 'Review cadence'],
      body:
        'A check for new events, a link to your data warehouse if you have one, and documentation for your team.',
    },
  ],

  capabilities: [
    {
      group: 'Consulting',
      items: ['Tool fit against GA4', 'Question and decision mapping', 'Measurement strategy', 'Second opinion on a setup'],
    },
    {
      group: 'Implementation',
      items: ['Tracking plan', 'Event and property schema', 'Client and server instrumentation', 'Identity resolution'],
    },
    {
      group: 'Audit',
      items: ['Live event review', 'Duplicate and misfiring events', 'Property drift', 'Plan against reality gap'],
    },
    {
      group: 'Reporting',
      items: ['Funnels', 'Retention and cohorts', 'Dashboards worth keeping', 'Alerting on the numbers that matter'],
    },
  ],

  ai: [
    {
      title: 'Checking your events',
      what: 'Reviews a long list of events for names and data that do not match your plan.',
      how: 'It compares your events with the tracking plan and sorts the differences by how much they matter.',
      value: 'A large workspace can be checked in a reasonable time.',
      human: 'A person approves every change, because renaming an event breaks old reports.',
      limit: 'It cannot know what an event was meant to mean if nobody wrote it down.',
    },
  ],

  architecture: [
    { name: 'Product and storefront', detail: 'Where the behaviour happens, and where most events originate.', tech: ['Web', 'App', 'Commerce platform'] },
    { name: 'Client instrumentation', detail: 'Events fired from the browser, with the caveat that ad blockers and privacy modes drop some of them.', tech: ['Mixpanel JS', 'GTM'] },
    { name: 'Server instrumentation', detail: 'The events that must not be lost: purchases, refunds, subscription state.', tech: ['Server SDK', 'Webhooks', 'Queue'] },
    { name: 'Identity', detail: 'The model that decides whether one person is one user. Set deliberately, not by default.', tech: ['Identify', 'Alias', 'Merge'] },
    { name: 'Mixpanel', detail: 'Events, user profiles, funnels, retention and cohorts.', tech: ['Mixpanel'] },
    { name: 'Downstream', detail: 'Where the data goes next, when the questions outgrow the tool.', tech: ['Warehouse', 'BI', 'Engagement platforms'] },
  ],

  fit: {
    goodFit: [
      'A product or store where the question is behaviour over time',
      'Funnels and retention that GA4 cannot answer cleanly',
      'A team that will actually act on the numbers',
      'Someone willing to own a tracking plan',
    ],
    thinkTwice: [
      'Traffic and acquisition reporting, which GA4 does well and free',
      'A team with nobody to own event governance',
      'Sites where the real gap is that nothing is instrumented at all',
      'Buying a second tool to settle an argument the first one could answer',
    ],
  },

  comparison: {
    columns: ['Mixpanel', 'GA4', 'WebEngage or MoEngage'],
    rows: [
      { criterion: 'Model', cells: ['Event and user', 'Session and event', 'Event, plus messaging'] },
      { criterion: 'Best question', cells: ['What do people do, and do they come back', 'Where did traffic come from, and what did it do', 'Who should receive what, and when'] },
      { criterion: 'Funnels and retention', cells: ['Its core strength', 'Workable, less flexible', 'Present, in service of campaigns'] },
      { criterion: 'Acts on the data', cells: ['No, it reports', 'No, it reports', 'Yes, that is the point'] },
      { criterion: 'Cost shape', cells: ['Scales with events', 'Free at most volumes', 'Scales with contacts and messages'] },
    ],
    note:
      'These tools do different jobs and many businesses use more than one. Before you buy another, check whether one you already have can answer the question.',
    /* WebEngage and MoEngage are the natural third column here and neither page
       exists yet, so they are named in the table and not linked. A link to an
       unbuilt page is the mistake the platform-service model already guards
       against; the technology registry has no such guard, so it is caught by
       hand. Add both hrefs when those pages ship. */
    links: [
      { href: '/ai-commerce/', label: 'AI commerce, where behavioural data becomes personalization' },
      { href: '/ai-automation/', label: 'AI automation, when the reporting turns into a process' },
      { href: '/expertise/ecommerce-consulting/', label: 'eCommerce consulting, for which decisions need data at all' },
    ],
  },

  cases: ['b2b-procurement', 'marketplace'],
  casesNote:
    'Two platforms where the important activity was an internal process with several steps.',
  posts: ['cro-double-conversion', 'ai-ecommerce-revenue-2026'],

  outcomes: [
    {
      label: 'Numbers your team agrees on',
      body:
        'Everyone reads the same report in the same way, so meetings are about the product.',
    },
    {
      label: 'A tracking plan you can keep',
      body:
        'Names, properties and rules in writing, so your data stays tidy after I leave.',
    },
  ],
  outcomesNote:
    'The measurement work on this site uses GA4, Google Tag Manager and the dataLayer, not Mixpanel. The same planning applies: agree the names and rules first, then add the tracking.',

  faqs: [
    {
      q: 'Do we need Mixpanel if we already have GA4?',
      a: 'Often not. GA4 covers traffic and where visitors come from, and it is free for most businesses. Mixpanel helps when you want to follow behaviour over time: who comes back, and where people leave a process. If nobody asks those questions yet, wait.',
    },
    {
      q: 'What is a tracking plan, and why does it matter so much?',
      a: 'A tracking plan lists every event, its properties, when it fires and who can change it. Without one, names drift and after a year nobody knows which event is right.',
    },
    {
      q: 'Our Mixpanel data is not trusted. Where do you start?',
      a: 'I start by checking what you already have: which events fire, when and with what data. Then I list the errors by how much they affect your decisions, and we fix the important ones first.',
    },
    {
      q: 'Should events be sent from the browser or the server?',
      a: 'Both. Purchases, refunds and subscription changes should come from the server, because browsers can block tracking. Clicks and smaller actions can come from the browser.',
    },
    {
      q: 'How does Mixpanel relate to WebEngage or MoEngage?',
      a: 'Mixpanel shows what people do. WebEngage and MoEngage send them messages. They share some features, so decide which tool does which job before you set up either.',
    },
  ],

  related: [
    {
      href: '/services/analytics-tracking/',
      label: 'GA4 and tracking implementation',
      note: 'Campaign measurement and purchase accuracy, beside product analytics.',
    },
    {
      href: '/services/api-integration/',
      label: 'The integration behind the server-side events',
      note: 'Including what happens when the same event arrives twice, which is where the numbers go wrong.',
    },
    { href: '/ai-commerce/', label: 'AI commerce', note: 'Where behavioural data becomes personalization and recommendation.' },
    { href: '/ai-automation/', label: 'AI automation', note: 'When a reported number should trigger a process instead.' },
    { href: '/shopify/optimization/', label: 'Shopify optimization', note: 'Where the funnel instrumentation usually gets used first.' },
    { href: '/magento/integrations/', label: 'Magento integrations', note: 'Server-side events across the platform boundary.' },
    { href: '/expertise/ecommerce-consulting/', label: 'eCommerce consulting', note: 'When the question is which decisions need data at all.' },
  ],

  finalHeadline: ['What decision is the', 'data supposed to inform?'],
};

/* ═══════════════════════════════════════════════════════════════
   NEXT.JS
   Search intent: commercial. Someone building or rebuilding a
   storefront in React and deciding who should do it.

   ── The boundary this page has to hold ─────────────────────────

   /headless-commerce/ owns the *decision*: whether decoupling would
   pay at all, and it is written to talk a large share of readers out
   of it. This page owns the *framework*: what you build in once that
   decision is made, and how the rendering and caching model decides
   the result.

   So this page must not re-argue decoupling. It says once, in the
   boundary paragraph, that the decision belongs upstream and links
   there. Without that line the two pages become one page written
   twice, and the weaker of them disappears.

   Tier 1, and deliberately one page. The brief bans /nextjs/consulting/,
   /nextjs/development/ and /nextjs/migration/, which is right: those
   would compete with each other and with the headless services that
   already cover the same work.

   ── What is not claimed ────────────────────────────────────────

   No percentage. The headless hub already states that no engagement
   on the record has a published performance measurement and that
   results are inseparable from the rendering choices made alongside
   them. That applies here with more force, not less, so the outcomes
   are descriptive.

   The one genuinely verifiable Next.js artifact is this site: a static
   export, self-hosted fonts, no render-blocking third party. It is
   cited as what it is rather than dressed up as a case study.
   ═══════════════════════════════════════════════════════════════ */

const NEXTJS: Technology = {
  slug: 'nextjs',
  label: 'Next.js',
  name: 'Next.js',
  eyebrow: 'Yuvraj Raulji | Next.js',
  h1: ['The framework is the easy part.', 'The rendering model is not.'],
  lede:
    'Next.js is a popular way to build a separate storefront in React. How fast it turns out depends on how each page is rendered, when the cache is refreshed and how much data each page asks for. I plan those three things before the build starts.',
  cta: 'Discuss a Next.js storefront',
  title: 'Next.js Consultant for Commerce Storefronts | Yuvraj Raulji',
  description:
    'Next.js commerce storefronts: rendering strategy, caching and revalidation, the GraphQL boundary, Core Web Vitals and SEO over Shopify and Magento back ends.',

  quickAnswer: {
    answer:
      'Next.js is a React framework often used to build storefronts that are separate from the commerce platform. You can choose how each page is made: a product page can be built in advance and refreshed when the product changes, while the cart is created for each visitor. It connects to Shopify through the Storefront API and to Magento through GraphQL.',
    bestFor: [
      'A decoupled storefront over Shopify or Magento',
      'A front end that has to release independently of the commerce platform',
      'Content and commerce served from one application',
      'Core Web Vitals that the platform theme cannot reach',
    ],
  },

  problems: [
    {
      symptom: 'The Next.js build is slower than the theme it replaced',
      body:
        'You paid for speed and did not get it.',
      opportunity:
        'Usually too many pages are built for every visitor. Caching more of them is often a settings change, with no rebuild.',
    },
    {
      symptom: 'Nobody knows what is cached',
      body:
        'Old prices and stock appear, and the team is afraid to change anything.',
      opportunity:
        'We refresh pages when a price, stock level or article changes, so the rule is easy to understand.',
    },
    {
      symptom: 'Pages ask for too much data',
      body:
        'GraphQL returns far more than the page shows, so both the storefront and the platform do extra work.',
      opportunity:
        'Each page asks only for what it needs, which speeds up both.',
    },
    {
      symptom: 'Rankings dropped after the rebuild',
      body:
        'The URLs stayed the same, but canonicals, links, headings or structured data changed.',
      opportunity:
        'We compare the new page with the old one before it goes live.',
    },
  ],

  approach: [
    {
      num: '01',
      title: 'Understand',
      covers: ['Bottleneck', 'Channels', 'Team', 'Roadmap'],
      body:
        'What is slow or delayed today, and whether a separate frontend would fix it. Sometimes it would not, and I will say so.',
    },
    {
      num: '02',
      title: 'Architect',
      covers: ['Rendering tiers', 'Invalidation', 'API boundary', 'Preview'],
      body:
        'How each page loads, what refreshes its cache and what data it needs.',
    },
    {
      num: '03',
      title: 'Build',
      covers: ['Templates', 'Cart and checkout', 'Search', 'Analytics'],
      body:
        'The storefront, plus everything that lived in the old theme: consent, reviews, search, personalization and A/B testing.',
    },
    {
      num: '04',
      title: 'Optimize',
      covers: ['Core Web Vitals', 'Bundle budgets', 'Images', 'Cache hit rate'],
      body:
        'Real visitor data by page type, cache use, and a JavaScript limit checked on every release.',
    },
    {
      num: '05',
      title: 'Scale',
      covers: ['Failure modes', 'Multi-channel', 'Handover', 'Release cadence'],
      body:
        'Each third-party service gets a time limit and a fallback. Your team gets documentation, so they can add pages themselves.',
    },
  ],

  capabilities: [
    {
      group: 'Rendering',
      items: ['Static generation', 'Incremental revalidation', 'Server components', 'Edge and CDN caching'],
    },
    {
      group: 'Commerce data',
      items: ['Shopify Storefront API', 'Magento GraphQL', 'WooCommerce REST', 'Query shape and over-fetch'],
    },
    {
      group: 'Performance',
      items: ['Core Web Vitals', 'Bundle budgets', 'Image pipeline', 'Font loading', 'Layout stability'],
    },
    {
      group: 'Search',
      items: ['Rendered markup parity', 'Canonicals and pagination', 'Structured data', 'Sitemaps and redirects'],
    },
  ],

  ai: [
    {
      title: 'Search by meaning',
      what: 'Finds products even when the customer’s words do not match your titles.',
      how: 'Product text is compared by meaning, next to keyword search for SKUs and part numbers. It uses the same API as the storefront.',
      value: 'Fewer searches with no results and more sales from search.',
      human: 'Someone reviews failed searches. Some of them show products you may want to stock.',
      limit: 'It cannot make up for poor product data.',
    },
  ],

  architecture: [
    { name: 'Customer', detail: 'Web and mobile, and any second channel the same commerce data has to serve.', tech: ['Browser', 'PWA'] },
    { name: 'Storefront', detail: 'The Next.js application: templates, rendering tiers and the cache that makes them fast.', tech: ['Next.js', 'React', 'Server components'] },
    { name: 'Edge', detail: 'Where the cached tiers are served from, and where invalidation lands.', tech: ['CDN', 'Edge cache', 'Revalidation'] },
    { name: 'Commerce APIs', detail: 'The boundary the storefront reads through. Designed around templates, not mirrored from the schema.', tech: ['Storefront API', 'GraphQL', 'REST'] },
    { name: 'Commerce platform', detail: 'Catalogue, pricing, cart and orders. Still the system of record.', tech: ['Shopify', 'Magento 2', 'WooCommerce'] },
    { name: 'Content', detail: 'Editorial served by the same application, with preview that does not bypass the cache design.', tech: ['Headless CMS', 'Draft mode'] },
  ],

  fit: {
    goodFit: [
      'Storefront work keeps waiting for platform releases',
      'One commerce backend serving more than one channel',
      'An experience the platform theme cannot express',
      'A team that will own rendering and caching afterwards',
    ],
    thinkTwice: [
      'A slow theme, which is usually cheaper to fix than to replace',
      'No second channel and no blocked release cycle',
      'Nobody to own the deployment and cache once it ships',
      'A rebuild being run at the same time as a platform migration',
    ],
  },

  comparison: {
    columns: ['Next.js', 'Platform theme', 'Hydrogen'],
    rows: [
      { criterion: 'Release cycle', cells: ['Independent of the platform', 'Tied to the platform', 'Independent, Shopify only'] },
      { criterion: 'Rendering control', cells: ['Per template, yours', 'The platform decides', 'Per route, Shopify primitives'] },
      { criterion: 'You now own', cells: ['Cache, deploys, preview, on-call', 'Very little', 'The same, on Oxygen'] },
      { criterion: 'Works with', cells: ['Shopify, Magento, WooCommerce', 'Its own platform', 'Shopify'] },
      { criterion: 'Staffing', cells: ['React, widely available', 'Platform specialists', 'React plus Shopify specifics'] },
    ],
    note:
      'A well-made theme is faster than a badly set up Next.js storefront, and many stores only need a better theme. Consider Next.js when platform releases are holding you back.',
    links: [
      { href: '/headless-commerce/consulting/', label: 'Testing whether decoupling would pay at all' },
      { href: '/shopify/optimization/', label: 'Shopify store optimization, the cheaper answer most of the time' },
      { href: '/headless-commerce/architecture/', label: 'The rendering and caching decisions in full' },
    ],
  },

  cases: ['fashion-d2c', 'b2b-procurement'],
  casesNote:
    'A headless storefront and a custom B2B platform, both connected through APIs.',
  posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless', 'cro-double-conversion'],

  outcomes: [
    {
      label: 'The speed you built it for',
      body:
        'Better caching usually closes the gap with the old theme, without a rewrite.',
    },
    {
      label: 'Your team understands the cache',
      body:
        'A new developer can see what is cached, for how long and what refreshes it.',
    },
    {
      metric: 'This site',
      label: 'This site runs on Next.js',
      body:
        'yuvrajraulji.com is a static Next.js site with its own fonts, sized images and pages built in advance. It is my own site and not a client project.',
      context: 'You can check it yourself.',
    },
  ],
  outcomesNote:
    'On a client project, results depend on how the storefront is rendered and cached. We measure yours first, then agree what to aim for.',

  faqs: [
    {
      q: 'Does Next.js make a storefront faster?',
      a: 'Not by itself. Speed depends on how pages are built and cached. Next.js lets you choose for each page: built in advance, cached and refreshed, or created per visitor. A Next.js storefront without caching can be slower than your old theme.',
    },
    {
      q: 'Next.js or Hydrogen for a Shopify storefront?',
      a: 'Hydrogen fits closely with Shopify and its Oxygen hosting. Next.js is more general, works well with other content and is easier to hire for. Think about who will look after it in two years.',
    },
    {
      q: 'Can Next.js work with Magento or WooCommerce?',
      a: 'Yes. Magento provides GraphQL and WooCommerce a REST API. A large Magento catalogue with many attributes needs more careful queries than a small WooCommerce store.',
    },
    {
      q: 'What does a Next.js storefront cost to own after launch?',
      a: 'You need to run caching, previews, releases and support for as long as you have the storefront. These costs are often missing from a build quote, so ask about them early.',
    },
    {
      q: 'Is SEO harder on a Next.js storefront?',
      a: 'It needs more care. A platform theme creates canonicals, links and structured data for you. With Next.js, your templates do it, so compare each new page with the old one before launch.',
    },
  ],

  related: [
    {
      href: '/services/nextjs-development/',
      label: 'Next.js and React development, as a build',
      note: 'App Router applications and storefronts, where the rendering decisions are made first.',
    },
    {
      href: '/services/full-stack-development/',
      label: 'Full stack applications behind the frontend',
      note: 'Portals, internal tools and Node services a commerce platform cannot be.',
    },
    { href: '/headless-commerce/', label: 'Headless commerce', note: 'The decision this page assumes has already been made.' },
    { href: '/shopify/', label: 'Shopify', note: 'The commonest commerce backend behind a Next.js storefront.' },
    { href: '/magento/', label: 'Magento', note: 'Over GraphQL, where the catalogue is the complicated part.' },
    { href: '/woocommerce/', label: 'WooCommerce', note: 'Over the REST API, when the content system stays in place.' },
    { href: '/headless-commerce/optimization/', label: 'Storefront performance', note: 'Rendering tiers, cache hit rate and bundle budgets on a live build.' },
    { href: '/work/fashion-d2c/', label: 'A headless storefront, built', note: 'The decoupled build on the record, and the decision inside it.' },
  ],

  finalHeadline: ['What renders where,', 'and when?'],
};

export const TECHNOLOGIES: Technology[] = [
  SHOPIFY,
  MAGENTO,
  WOOCOMMERCE,
  WORDPRESS,
  HEADLESS,
  AI_COMMERCE,
  AI_SEARCH,
  AI_AUTOMATION,
  DIGITAL_TRANSFORMATION,
  /* Tier 1, and the last of that tier to be built. One page: the brief bans
     /nextjs/consulting/, /development/ and /migration/, which would compete
     with each other and with the headless services that already cover it. */
  NEXTJS,
  /* Tier 2. Root level like every other platform, and one page rather than
     five: see the note above the MIXPANEL definition. */
  MIXPANEL,
];

export const TECHNOLOGIES_BY_SLUG: Record<string, Technology> = Object.fromEntries(
  TECHNOLOGIES.map((t) => [t.slug, t]),
);

/** Nav and hub links, in registry order. */
export const TECHNOLOGY_LINKS = TECHNOLOGIES.map((t) => ({
  href: techHref(t.slug),
  label: t.label,
}));

/**
 * The same links, grouped for the footer.
 *
 * Grouped here rather than sliced by index inside the footer component, so
 * adding a technology cannot silently drop it out of one column and into the
 * other. A slug named here that no longer exists throws at build time, which is
 * the failure mode to want: the alternative is a footer that quietly stops
 * linking a page.
 *
 * The footer is where these links matter most. Every older page on the site
 * collects inbound internal links from the header and footer on all 25 routes;
 * before this, the technology pages were reachable only from the hub and from
 * each other, which left the pages built to rank with the least internal link
 * equity on the site.
 */
function group(slugs: readonly string[]) {
  return slugs.map((slug) => {
    const t = TECHNOLOGIES_BY_SLUG[slug];
    if (!t) throw new Error(`Unknown technology slug in footer group: ${slug}`);
    return { href: techHref(t.slug), label: t.label };
  });
}

export const PLATFORM_LINKS = group([
  'shopify',
  'magento',
  'woocommerce',
  'wordpress',
  'headless-commerce',
  'nextjs',
  /* Added when /mixpanel/ shipped. Without it the page had exactly one inbound
     link on the whole site, from the expertise hub's generated list, and no
     chrome link at all: a Tier 2 commercial page reachable only by someone who
     had already found the hub above it. */
  'mixpanel',
]);

export const AI_LINKS = group([
  'ai-commerce',
  'ai-search',
  'ai-automation',
  'digital-transformation',
]);
