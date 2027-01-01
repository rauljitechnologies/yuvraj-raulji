import { CASES } from './brand';
import { PILLARS, pillarHref } from './expertise';
import { HIRE } from './hire';
import { ALL_PLATFORM_SERVICES, serviceHref } from './platform-services';
import { AGENCIES } from './agencies';
import { AUDIT } from './audit-offer';
import { CERTS } from './certifications';
import { PRIVACY } from './legal';
import { PRICING } from './pricing';
import { SERVICE_PAGES, servicePageHref } from './service-pages';
import { SERVICES } from './services-hub';
import { REMOTE } from './remote';
import { RESUME } from './resume';
import { PARTNER } from './technology-partner';
import { MIGRATION } from './migration';
import { POSTS } from './posts';
import { TECHNOLOGIES, techHref } from './technology';

/**
 * The master SEO content map, and the gate in front of it.
 *
 * ── Why this file exists ────────────────────────────────────────────────────
 *
 * The build standard says a page is not built before its row in the content map
 * exists, and that no two pages target the same primary keyword. Until now only
 * the 26 platform services and /hire/ declared one, because they were the pages
 * built under the standard. The other 35, including all eleven technology hubs,
 * every article and every core page, declared nothing.
 *
 * That left the cannibalisation guard blind to more than half the site. It was
 * not weak, it was unaware: nothing stopped a hub, an article or a case study
 * from targeting a query one of the service pages already owned, because those
 * pages never stated what they were targeting.
 *
 * ── Why a registry and not six more fields on four interfaces ───────────────
 *
 * The alternative was adding primaryKeyword, secondaryKeywords, searchIntent,
 * audience, purpose and entities to `Technology`, `Pillar`, `Post` and
 * `CaseStudy`, then filling them in across 28 objects. That works and it
 * scatters the map across four files, so nobody can read the thing the standard
 * actually asks for: one table of every indexable URL.
 *
 * Here the 27 pages that already declare a keyword keep declaring it in their
 * own model and are read from it, so there is still exactly one source per
 * page. The 35 that have no model to hang it on are authored below.
 *
 * ── The three checks, which run at build ────────────────────────────────────
 *
 * 1. No two rows share a primary keyword.
 * 2. Every row points at a route that exists.
 * 3. **Every route has a row.** This is the one that enforces the standard: a
 *    new page that ships without a content-map row fails the build rather than
 *    quietly going live unmapped, which is how the first 35 accumulated.
 */

export interface ContentMapRow {
  url: string;
  pageType: string;
  /** The one query this page owns. Unique across the whole site. */
  primaryKeyword: string;
  secondaryKeywords: readonly string[];
  searchIntent: string;
  audience: string;
  /** Why the page exists, in one line. Governs the writing rather than rendering. */
  purpose: string;
  /** Entities the page must name consistently, for GEO. */
  entities: readonly string[];
}

/* ═══════════════════════════════════════════════════════════════
   DERIVED: the pages that already declare their own row
   ═══════════════════════════════════════════════════════════════ */

const FROM_SERVICES: ContentMapRow[] = ALL_PLATFORM_SERVICES.map((s) => ({
  url: serviceHref(s.platform, s.slug),
  pageType: 'Platform service',
  primaryKeyword: s.primaryKeyword,
  secondaryKeywords: s.secondaryKeywords,
  searchIntent: s.searchIntent,
  audience: s.audience,
  purpose: s.purpose,
  entities: s.entities,
}));

/* Declares its own row for the same reason the services do: the keyword lives
   next to the copy it governs, so the two cannot drift apart. */
const FROM_MIGRATION: ContentMapRow = {
  url: '/magento-shopify-migration/',
  pageType: 'Replatforming decision',
  primaryKeyword: MIGRATION.primaryKeyword,
  secondaryKeywords: MIGRATION.secondaryKeywords,
  searchIntent: MIGRATION.searchIntent,
  audience: MIGRATION.audience,
  purpose: MIGRATION.purpose,
  entities: MIGRATION.entities,
};

/* The agency channel. Its buyer is a partner rather than an end client, which
   is why its primary keyword cannot collide with any consulting page. */
const FROM_AGENCIES: ContentMapRow = {
  url: '/agencies/',
  pageType: 'Partner channel',
  primaryKeyword: AGENCIES.primaryKeyword,
  secondaryKeywords: AGENCIES.secondaryKeywords,
  searchIntent: AGENCIES.searchIntent,
  audience: AGENCIES.audience,
  purpose: AGENCIES.purpose,
  entities: AGENCIES.entities,
};

/* The site's one purchasable offer. Its keyword is a service query rather than
   a consultant query, which is what keeps it clear of /hire/ and of
   /expertise/ecommerce-consulting/. */
const FROM_AUDIT: ContentMapRow = {
  url: '/ecommerce-audit/',
  pageType: 'Productised offer',
  primaryKeyword: AUDIT.primaryKeyword,
  secondaryKeywords: AUDIT.secondaryKeywords,
  searchIntent: AUDIT.searchIntent,
  audience: AUDIT.audience,
  purpose: AUDIT.purpose,
  entities: AUDIT.entities,
};

/**
 * The seven service pages. Derived from their own model for the same reason
 * the platform services are: the keyword lives next to the copy it governs, so
 * the two cannot drift apart. Gate 1 is what guarantees these do not collide
 * with the platform pages they sit beside.
 */
const FROM_SERVICE_PAGES: ContentMapRow[] = SERVICE_PAGES.map((sp) => ({
  url: servicePageHref(sp.slug),
  pageType: 'Service',
  primaryKeyword: sp.primaryKeyword,
  secondaryKeywords: sp.secondaryKeywords,
  searchIntent: sp.searchIntent,
  audience: sp.audience,
  purpose: sp.purpose,
  entities: sp.entities,
}));

const FROM_HIRE: ContentMapRow = {
  url: HIRE.path,
  pageType: 'Engagement',
  primaryKeyword: HIRE.primaryKeyword,
  secondaryKeywords: HIRE.secondaryKeywords,
  searchIntent: HIRE.searchIntent,
  audience: HIRE.audience,
  purpose: HIRE.purpose,
  entities: HIRE.entities,
};

/* ═══════════════════════════════════════════════════════════════
   AUTHORED: the 35 that had no model to declare it in

   Every primary here is checked against every other one below, so a
   collision is a build failure rather than something Search Console
   reports in three months.
   ═══════════════════════════════════════════════════════════════ */

const CONSULTANT = ['Yuvraj Raulji', 'eCommerce Consultant', 'AI Consultant', 'Technology Consultant'];

/**
 * The eleven technology hubs. Each owns its entity term, never a service term.
 *
 * Two kinds of secondary were removed from these rows rather than written into
 * the pages, and the reason is the same for both. scripts/check-keywords.mjs
 * reports every secondary whose words appear nowhere on its page, and five of
 * these rows were asking for a word this site does not use about itself:
 * "expert". The copy says consultant, and it says expertise, and on the
 * platform it recommends against most often it says so out loud. Writing
 * "Shopify expert" to catch the query is the keyword-first move
 * CONTENT-PRINCIPLES.md section 3 bans, and the row was the thing that was
 * wrong, not the page.
 *
 * The others were "<platform> developer" queries on hub pages. A hub owns the
 * entity term and routes the build intent down to /services/, which is where
 * someone searching for a developer should land. Leaving the query on the hub
 * described a page that was deliberately not written to answer it.
 */
const HUB_KEYWORDS: Record<string, { primary: string; secondary: string[]; entities: string[] }> = {
  magento: {
    primary: 'magento consultant',
    secondary: [
      'magento 2 consultant',
      'adobe commerce consultant',
      'magento ecommerce consultant',
      'magento development consultant',
    ],
    entities: ['Magento', 'Magento 2', 'Adobe Commerce'],
  },
  shopify: {
    primary: 'shopify consultant',
    secondary: ['shopify plus consultant', 'shopify ecommerce consultant'],
    entities: ['Shopify', 'Shopify Plus'],
  },
  woocommerce: {
    primary: 'woocommerce consultant',
    secondary: ['woocommerce developer', 'wordpress ecommerce consultant'],
    entities: ['WooCommerce', 'WordPress'],
  },
  wordpress: {
    primary: 'wordpress consultant',
    secondary: ['wordpress architecture', 'wordpress technical consultant'],
    entities: ['WordPress', 'WooCommerce'],
  },
  'headless-commerce': {
    primary: 'headless commerce consultant',
    secondary: ['composable commerce consultant', 'decoupled storefront'],
    entities: ['Headless Commerce', 'Composable Commerce', 'Next.js'],
  },
  nextjs: {
    primary: 'next.js consultant',
    secondary: ['react commerce storefront', 'next.js ecommerce'],
    entities: ['Next.js', 'React', 'GraphQL', 'Headless Commerce'],
  },
  'ai-commerce': {
    primary: 'ai commerce consultant',
    secondary: ['ai for ecommerce', 'ai product discovery', 'catalogue enrichment'],
    entities: ['AI Commerce', 'Large Language Models', 'Retrieval-Augmented Generation'],
  },
  'ai-search': {
    primary: 'ai search consultant',
    secondary: ['semantic site search', 'generative engine optimization', 'geo consultant'],
    entities: ['AI Search', 'Generative Engine Optimization'],
  },
  'ai-automation': {
    primary: 'ai automation consultant',
    secondary: ['business process automation', 'ai agents for operations', 'workflow automation'],
    entities: ['AI Automation', 'AI Agents', 'MCP'],
  },
  'digital-transformation': {
    primary: 'digital transformation consultant',
    secondary: ['legacy modernization', 'api-first architecture', 'commerce modernization'],
    entities: ['Digital Transformation', 'API-first architecture'],
  },
  mixpanel: {
    primary: 'mixpanel consultant',
    secondary: ['mixpanel implementation', 'mixpanel audit', 'product analytics consultant'],
    entities: ['Mixpanel', 'Product analytics'],
  },
};

const FROM_HUBS: ContentMapRow[] = TECHNOLOGIES.map((t) => {
  const k = HUB_KEYWORDS[t.slug];
  if (!k) throw new Error(`Technology "${t.slug}" has no content-map row in HUB_KEYWORDS`);
  return {
    url: techHref(t.slug),
    pageType: 'Platform hub',
    primaryKeyword: k.primary,
    secondaryKeywords: k.secondary,
    searchIntent: `Commercial. A buyer evaluating ${t.name} or already on it and hitting a limit.`,
    audience: 'Founders, eCommerce leads and technology leads making a platform decision.',
    purpose: `Own the ${t.name} entity term, and route the service queries to the pages beneath it.`,
    entities: [...k.entities, ...CONSULTANT],
  };
});

/** The three expertise pillars. */
const PILLAR_KEYWORDS: Record<string, { primary: string; secondary: string[] }> = {
  'ecommerce-consulting': {
    primary: 'ecommerce consulting',
    secondary: [
      'ecommerce consultant',
      'ecommerce development consultant',
      'platform selection',
      'technical due diligence',
    ],
  },
  'website-management': {
    primary: 'website management services',
    secondary: ['website maintenance services', 'technology management', 'web estate ownership'],
  },
  'ecommerce-management': {
    primary: 'ecommerce management services',
    secondary: ['online store management', 'catalogue management', 'ecommerce operations'],
  },
};

const FROM_PILLARS: ContentMapRow[] = PILLARS.map((p) => {
  const k = PILLAR_KEYWORDS[p.slug];
  if (!k) throw new Error(`Pillar "${p.slug}" has no content-map row in PILLAR_KEYWORDS`);
  return {
    url: pillarHref(p.slug),
    pageType: 'Expertise pillar',
    primaryKeyword: k.primary,
    secondaryKeywords: k.secondary,
    searchIntent: 'Commercial. Someone buying the discipline rather than a platform.',
    audience: 'Decision makers who have a problem but not yet a platform in mind.',
    purpose: `Own the ${p.label} query, platform-neutral, and route down to the platform pages.`,
    entities: [p.label, ...CONSULTANT],
  };
});

/** The eight articles. Informational, and the easiest intent to collide by accident. */
const POST_KEYWORDS: Record<string, string[]> = {
  'magento-website-audit-checklist': ['magento website audit', 'magento site audit', 'magento audit checklist'],
  'magento2-seo-technical-audit': ['magento 2 seo audit', 'magento technical seo', 'magento crawl budget'],
  'ai-ecommerce-revenue-2026': ['ai ecommerce use cases', 'ai product recommendations', 'ai catalogue content'],
  'magento2-checkout-optimization': ['magento 2 checkout optimization', 'magento cart abandonment', 'one page checkout'],
  'magento-2-4-7-end-of-support': ['magento 2.4.7 end of support', 'magento 2.4.9 upgrade', 'magento support dates'],
  'magento-to-shopify-migration-cost': ['magento to shopify migration cost', 'shopify migration cost', 'cost to migrate magento to shopify'],
  'shopify-plus-vs-magento2-2026': ['shopify plus vs magento 2', 'magento or shopify', 'enterprise platform comparison'],
  'aws-magento2-server-setup': ['magento 2 aws hosting', 'magento server setup', 'magento varnish redis'],
  'shopify-headless-nextjs-guide': ['shopify headless next.js', 'shopify storefront api', 'hydrogen vs next.js'],
  'cro-double-conversion': ['ecommerce cro strategies', 'conversion rate optimization', 'ab testing ecommerce'],
  'magento2-pwa-studio-headless': ['magento pwa studio', 'magento headless storefront', 'venia storefront'],
};

const FROM_POSTS: ContentMapRow[] = Object.keys(POSTS).map((slug) => {
  const k = POST_KEYWORDS[slug];
  if (!k) throw new Error(`Post "${slug}" has no content-map row in POST_KEYWORDS`);
  return {
    url: `/insights/${slug}/`,
    pageType: 'Article',
    primaryKeyword: k[0],
    secondaryKeywords: k.slice(1),
    searchIntent: 'Informational. Someone researching the problem, and the engines that cite them.',
    audience: 'Practitioners and the technology leads who brief them.',
    purpose: 'Answer the question fully, and route to the commercial page it belongs to.',
    entities: [POSTS[slug].cat, ...CONSULTANT],
  };
});

/** The six case studies. Long-tail proof, one per build. */
const CASE_KEYWORDS: Record<string, string> = {
  'fashion-d2c': 'headless fashion storefront case study',
  'plant-store': 'shopify plant store case study',
  'sports-nutrition': 'sports nutrition ecommerce case study',
  'b2b-procurement': 'b2b procurement platform case study',
  marketplace: 'magento marketplace case study',
  manufacturing: 'manufacturer website case study',
};

const FROM_CASES: ContentMapRow[] = CASES.map((c) => {
  const k = CASE_KEYWORDS[c.id];
  if (!k) throw new Error(`Case study "${c.id}" has no content-map row in CASE_KEYWORDS`);
  return {
    url: `/work/${c.id}/`,
    pageType: 'Case study',
    primaryKeyword: k,
    secondaryKeywords: c.technology.map((t) => t.toLowerCase()),
    searchIntent: 'Commercial. A buyer looking for proof before a conversation.',
    audience: 'Someone with a comparable problem, checking it has been solved before.',
    purpose: 'Carry the proof, and route to the platform and service the build used.',
    entities: [c.industry, ...c.technology, ...CONSULTANT],
  };
});

/** The core pages, which have no content model of their own. */
const CORE: ContentMapRow[] = [
  {
    url: '/',
    pageType: 'Home',
    primaryKeyword: 'yuvraj raulji',
    secondaryKeywords: [
      'ecommerce ai and technology consultant',
      'ecommerce technology consultant india',
      'independent ecommerce consultant',
    ],
    searchIntent: 'Navigational and commercial. The name, or the role.',
    audience: 'Anyone arriving on the brand, from any channel.',
    purpose: 'Resolve the entity, state the positioning once, and route to the strongest pillars.',
    entities: CONSULTANT,
  },
  {
    url: '/about/',
    pageType: 'Core',
    primaryKeyword: 'about yuvraj raulji',
    secondaryKeywords: ['yuvraj raulji biography', 'ecommerce consultant background'],
    searchIntent: 'Informational. Someone deciding whether to trust the person.',
    audience: 'A buyer doing due diligence before a call.',
    purpose: 'Be authoritative for the biography, and carry the beliefs behind the work.',
    entities: CONSULTANT,
  },
  {
    url: '/work/',
    pageType: 'Core',
    primaryKeyword: 'ecommerce case studies',
    secondaryKeywords: ['magento case study', 'shopify case study', 'headless commerce case study'],
    searchIntent: 'Commercial. Looking for proof.',
    audience: 'A buyer who wants evidence before a conversation.',
    purpose: 'Index the six builds, and say plainly what is not claimed.',
    entities: ['Magento', 'Shopify', 'Headless Commerce', ...CONSULTANT],
  },
  {
    url: '/experience/',
    pageType: 'Core',
    /*
      This row used to claim "ecommerce consultant experience", and the page
      does not contain either of the first two words. That is not a copy gap
      to close: the purpose below says the page carries the employment record
      unembellished, and bending an employment record towards a consultant
      query is the keyword-first move CONTENT-PRINCIPLES.md section 3 exists
      to stop. So the row follows the page. What it actually is, in its own
      words, is the Magento developer record: Team Lead and Senior Magento
      Developer at Archer Business Solution, and earlier roles at Magento IT
      Solutions. Nothing else on the site claims the phrase, and the page it
      used to claim is /hire/, which owns "hire ecommerce developer" and is
      written for that buyer.
    */
    primaryKeyword: 'magento developer experience',
    secondaryKeywords: ['magento team lead', 'ecommerce career record', 'senior magento developer'],
    searchIntent: 'Informational. Verifying the record.',
    audience: 'Due diligence, including recruiters and procurement.',
    purpose: 'Carry the employment record, unembellished.',
    entities: CONSULTANT,
  },
  {
    url: '/expertise/',
    pageType: 'Hub',
    primaryKeyword: 'ecommerce technology expertise',
    secondaryKeywords: ['ecommerce consulting services', 'commerce platform expertise'],
    searchIntent: 'Commercial. Scanning the full capability set.',
    audience: 'A buyer who does not yet know which page they need.',
    purpose: 'Route to every platform and pillar, and never compete with them.',
    entities: CONSULTANT,
  },
  {
    url: '/insights/',
    pageType: 'Article hub',
    primaryKeyword: 'ecommerce technology insights',
    secondaryKeywords: ['magento and shopify articles', 'ecommerce architecture writing'],
    searchIntent: 'Informational. Browsing the writing.',
    audience: 'Practitioners, and the answer engines that cite them.',
    purpose: 'Index the articles and pass authority down to the commercial pillars.',
    entities: CONSULTANT,
  },
  {
    url: PARTNER.path,
    pageType: 'Core',
    primaryKeyword: PARTNER.primaryKeyword,
    secondaryKeywords: PARTNER.secondaryKeywords,
    searchIntent: PARTNER.searchIntent,
    audience: PARTNER.audience,
    purpose: PARTNER.purpose,
    entities: PARTNER.entities,
  },
  {
    url: REMOTE.path,
    pageType: 'Employment',
    primaryKeyword: REMOTE.primaryKeyword,
    secondaryKeywords: REMOTE.secondaryKeywords,
    searchIntent: REMOTE.searchIntent,
    audience: REMOTE.audience,
    purpose: REMOTE.purpose,
    entities: REMOTE.entities,
  },
  {
    url: RESUME.path,
    pageType: 'Employment',
    primaryKeyword: RESUME.primaryKeyword,
    secondaryKeywords: RESUME.secondaryKeywords,
    searchIntent: RESUME.searchIntent,
    audience: RESUME.audience,
    purpose: RESUME.purpose,
    entities: RESUME.entities,
  },
  {
    url: SERVICES.path,
    pageType: 'Hub',
    primaryKeyword: SERVICES.primaryKeyword,
    secondaryKeywords: SERVICES.secondaryKeywords,
    searchIntent: SERVICES.searchIntent,
    audience: SERVICES.audience,
    purpose: SERVICES.purpose,
    entities: SERVICES.entities,
  },
  {
    url: PRICING.path,
    pageType: 'Commercial',
    primaryKeyword: PRICING.primaryKeyword,
    secondaryKeywords: PRICING.secondaryKeywords,
    searchIntent: PRICING.searchIntent,
    audience: PRICING.audience,
    purpose: PRICING.purpose,
    entities: PRICING.entities,
  },
  {
    url: CERTS.path,
    pageType: 'Credentials',
    primaryKeyword: CERTS.primaryKeyword,
    secondaryKeywords: CERTS.secondaryKeywords,
    searchIntent: CERTS.searchIntent,
    audience: CERTS.audience,
    purpose: CERTS.purpose,
    entities: CERTS.entities,
  },
  {
    url: PRIVACY.path,
    pageType: 'Legal',
    primaryKeyword: PRIVACY.primaryKeyword,
    secondaryKeywords: PRIVACY.secondaryKeywords,
    searchIntent: PRIVACY.searchIntent,
    audience: PRIVACY.audience,
    purpose: PRIVACY.purpose,
    entities: PRIVACY.entities,
  },
  {
    url: '/contact/',
    pageType: 'Core',
    primaryKeyword: 'contact senior software developer',
    secondaryKeywords: ['contact yuvraj raulji', 'senior software developer enquiry'],
    searchIntent: 'Transactional. Ready to make contact.',
    audience: 'Someone who has already decided to write.',
    purpose: 'Take the enquiry with the least friction, and set the reply expectation.',
    entities: CONSULTANT,
  },
];

/* ═══════════════════════════════════════════════════════════════
   THE MAP, AND THE GATE
   ═══════════════════════════════════════════════════════════════ */

export const CONTENT_MAP: readonly ContentMapRow[] = [
  ...CORE,
  ...FROM_HUBS,
  ...FROM_PILLARS,
  /* ── Redesign v2: the three routes created for relocated homepage
     sections. Each one owns a query no existing page claimed, which is the
     check in part 1 below; the move map is in components/relocated.tsx. ── */
  {
    url: '/ai/',
    pageType: 'Core',
    /* Not "ai automation consultant": /ai-automation/ already owns that, and
       the gate in part 1 below caught the collision on the first build. This
       page is the hub over /ai-automation/, /ai-commerce/ and /ai-search/, so
       it owns the broader term and each spoke keeps its own. */
    primaryKeyword: 'practical ai and automation',
    secondaryKeywords: [
      'llm application development',
      'ai agents development',
      'retrieval augmented generation consultant',
    ],
    searchIntent: 'Commercial investigation. Someone deciding whether an AI idea is worth building.',
    audience: 'A business owner or technical lead with an AI brief and no way to judge it.',
    purpose:
      'Carry the eight practical AI tracks and the three operational problems that moved off the homepage, and route to /ai-commerce/, /ai-automation/ and /ai-search/ rather than restating them.',
    entities: ['Yuvraj Raulji', 'Generative AI', 'LLM', 'RAG', 'n8n', 'AI search'],
  },
  {
    url: '/how-we-work/',
    pageType: 'Core',
    /* "development", not "developer": `ENGAGEMENT_MODELS` names Fixed-Scope
       Development, Hourly Development and Contract Development, so the page
       says the word it claims. check-keywords caught the first spelling, and
       the right fix is the claim rather than padding the copy. */
    primaryKeyword: 'development engagement models',
    secondaryKeywords: [
      'fixed scope development engagement',
      'monthly retainer developer',
      'hire a technology partner not an agency',
    ],
    searchIntent: 'Commercial. Someone who has decided the work is worth buying and is asking how.',
    audience: 'A buyer comparing a single senior contractor against an agency.',
    purpose:
      'Answer "how would I buy this": the seven engagement shapes, the practical facts of working across time zones, and the agency alternative. Distinct from /remote-collaboration/, which answers whether a remote arrangement works at all.',
    entities: ['Yuvraj Raulji', 'Vadodara', 'IST', 'retainer', 'fixed scope'],
  },
  {
    url: '/faq/',
    pageType: 'Core',
    primaryKeyword: 'ecommerce project faq',
    secondaryKeywords: [
      'freelance developer project questions',
      'ecommerce project scope and timelines',
      'ecommerce developer faq',
    ],
    searchIntent: 'Informational. Removing the last objections before making contact.',
    audience: 'A buyer about to write, checking for a reason not to.',
    purpose:
      'Carry the questions past HOME_FAQ_COUNT, which the homepage no longer shows, with their own FAQPage node over exactly those so neither page claims a question it does not display.',
    entities: ['Yuvraj Raulji', 'Magento 2', 'Shopify', 'Next.js'],
  },
  ...FROM_SERVICES,
  ...FROM_SERVICE_PAGES,
  FROM_HIRE,
  FROM_MIGRATION,
  FROM_AGENCIES,
  FROM_AUDIT,
  ...FROM_CASES,
  ...FROM_POSTS,
];

/** Every indexable route the site publishes, from the same sources the sitemap uses. */
export const INDEXABLE_ROUTES: readonly string[] = [
  '/',
  '/about/',
  '/work/',
  '/experience/',
  '/expertise/',
  '/insights/',
  '/contact/',
  '/hire/',
  /* Redesign v2. */
  '/ai/',
  '/how-we-work/',
  '/faq/',
  '/magento-shopify-migration/',
  '/agencies/',
  '/ecommerce-audit/',
  PRIVACY.path,
  PARTNER.path,
  REMOTE.path,
  RESUME.path,
  SERVICES.path,
  PRICING.path,
  CERTS.path,
  ...TECHNOLOGIES.map((t) => techHref(t.slug)),
  ...PILLARS.map((p) => pillarHref(p.slug)),
  ...ALL_PLATFORM_SERVICES.map((s) => serviceHref(s.platform, s.slug)),
  ...SERVICE_PAGES.map((sp) => servicePageHref(sp.slug)),
  ...CASES.map((c) => `/work/${c.id}/`),
  ...Object.keys(POSTS).map((s) => `/insights/${s}/`),
];

/* ── 1. One primary keyword per page, across the whole site ────── */
{
  const owner = new Map<string, string>();
  for (const row of CONTENT_MAP) {
    const key = row.primaryKeyword.trim().toLowerCase();
    const prev = owner.get(key);
    if (prev) {
      throw new Error(
        `Content map: "${row.primaryKeyword}" is claimed by both ${prev} and ${row.url}`,
      );
    }
    owner.set(key, row.url);
  }
}

/* ── 2. Every row points at a route that exists ─────────────────── */
{
  const routes = new Set(INDEXABLE_ROUTES);
  for (const row of CONTENT_MAP) {
    if (!routes.has(row.url)) {
      throw new Error(`Content map: ${row.url} has a row but is not an indexable route`);
    }
  }
}

/* ── 3. Every route has a row ────────────────────────────────────
   The gate. A page that ships without a content-map row fails the build
   instead of quietly going live unmapped, which is exactly how the first
   thirty-five accumulated. */
{
  const mapped = new Set(CONTENT_MAP.map((r) => r.url));
  const missing = INDEXABLE_ROUTES.filter((u) => !mapped.has(u));
  if (missing.length) {
    throw new Error(
      `Content map: ${missing.length} route(s) have no row: ${missing.join(', ')}. ` +
        'Add one in lib/content-map.ts before the page ships.',
    );
  }
}
