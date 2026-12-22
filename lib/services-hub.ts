/**
 * /services/ : the hub, and deliberately not 26 new pages.
 *
 * ── The decision this file records ─────────────────────────────────────────
 *
 * The brief asks for a /services/ page plus individual service URLs such as
 * /services/magento-development/ and /services/shopify-development/.
 *
 * Those pages already exist. They are at /magento/ and /magento/consulting/,
 * /shopify/ and /shopify/migration/, and so on: eleven technology hubs and
 * twenty-six service pages, all indexed, all linked, each with its own
 * declared primary keyword in lib/platform-services.ts and a row in the
 * content map. Building a second set under /services/ would mean two pages
 * targeting one query, which is the exact cannibalisation the model in
 * lib/platform-services.ts was written to prevent, and it would split the
 * authority the existing URLs have accumulated.
 *
 * So /services/ is a hub and nothing else. It owns the generic
 * "services" query, it routes to the pages that own the specific ones, and it
 * never competes with them. That is the same relationship /expertise/ already
 * has with its pillars, and the comment on its content-map row says so:
 * "Route to every platform and pillar, and never compete with them."
 *
 * The URL mapping, for the record:
 *
 *   brief's URL                        the page that already serves it
 *   /services/magento-development/     /magento/  and /magento/consulting/
 *   /services/shopify-development/     /shopify/  and /shopify/consulting/
 *   /services/headless-commerce/       /headless-commerce/
 *   /services/full-stack-development/  /nextjs/
 *   /services/generative-ai/           /ai-automation/  and /ai-commerce/
 *   /services/ecommerce-architecture/  /headless-commerce/architecture/
 *   /services/api-integration/         /magento/integrations/ and siblings
 *
 * ── Why the groups are not the technology list ─────────────────────────────
 *
 * The eleven technologies are how the site is organised. They are not how a
 * buyer arrives: someone with a slow store does not search for a platform,
 * they search for the problem. The four groups below are stated as the kind
 * of work rather than the tool, and each one routes into the technology pages
 * underneath it.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

import { ALL_PLATFORM_SERVICES, serviceHref } from './platform-services';
import { TECHNOLOGIES, techHref } from './technology';

export interface ServiceGroup {
  num: string;
  /** The kind of work, as the buyer would name it. */
  name: string;
  body: string;
  /** Technology slugs this group routes into. */
  platforms: readonly string[];
  /** The named capabilities inside the group. */
  capabilities: readonly string[];
}

export const SERVICES = {
  path: '/services/',
  label: 'Services',
  eyebrow: 'What I build, and what I fix',
  h1: ['Services.'],
  lede:
    'eCommerce development, custom applications, integrations and AI. There are four groups below, and each one links to pages with more detail.',
  cta: 'Discuss a project',

  title: 'Services | Magento, Shopify, Full Stack & AI Engineering',
  description:
    'Enterprise eCommerce development, headless commerce, full-stack engineering, API integration and Generative AI across Magento 2, Shopify and Next.js.',

  /* "services" alone is too broad to own and too vague to convert. This claims
     the service query qualified by what the service actually is, which no
     platform page or pillar claims. */
  primaryKeyword: 'ecommerce development services',
  secondaryKeywords: [
    'enterprise ecommerce engineering services',
    'magento and shopify development services',
    'headless commerce development services',
    'ai integration services ecommerce',
  ],
  searchIntent:
    'Commercial. Someone scanning the full offer before deciding which specific page they need.',
  audience:
    'Businesses, agencies and engineering leaders who know they need commerce engineering and not yet which kind.',
  purpose:
    'Index every service the site offers, route to the page that owns each query, and never compete with those pages.',
  entities: [
    'Yuvraj Raulji',
    'eCommerce Development',
    'Magento 2',
    'Adobe Commerce',
    'Shopify',
    'Headless Commerce',
    'Next.js',
    'Generative AI',
    'API Integration',
  ],

  quickAnswer: {
    question: 'What services does Yuvraj Raulji offer?',
    answer:
      'I build and improve online stores on Magento 2, Adobe Commerce, Shopify, Shopify Plus, WooCommerce and WordPress. I also build headless storefronts with Next.js and React, custom applications, connections to ERP and CRM systems, and AI features such as assistants and workflow automation. You can work with me by the hour, on a fixed project, on a monthly retainer or as part of your team.',
  },

  groups: [
    {
      num: '01',
      name: 'Online store platforms',
      body:
        'Building, moving and looking after online stores, including large catalogues, several stores, B2B and the systems behind them.',
      platforms: ['magento', 'shopify', 'woocommerce', 'wordpress'],
      capabilities: [
        'Magento 2 and Adobe Commerce development',
        'Shopify and Shopify Plus development',
        'Replatforming and migration',
        'Version upgrades',
        'Multi-store and multi-currency architecture',
        'B2B quote and approval workflows',
        'Performance, caching and checkout optimization',
        'Security patching and ongoing maintenance',
      ],
    },
    {
      num: '02',
      name: 'Headless commerce',
      body:
        'A separate storefront in Next.js or React, connected to your platform through an API. I explain the extra work and cost before you decide.',
      platforms: ['headless-commerce', 'nextjs'],
      capabilities: [
        'Headless storefront architecture',
        'Next.js and React storefronts',
        'GraphQL and Storefront API integration',
        'Progressive web applications',
        'Core Web Vitals and rendering strategy',
        'Composable architecture assessment',
      ],
    },
    {
      num: '03',
      name: 'Custom applications and integrations',
      body:
        'Applications your platform cannot provide, and connections between your store and your other systems.',
      platforms: ['nextjs', 'mixpanel'],
      capabilities: [
        'Full-stack development on Next.js, React and Node.js',
        'REST and GraphQL API design',
        'ERP and CRM integration',
        'Payment and logistics integration',
        'AWS infrastructure, Docker and CI/CD',
        'Analytics and event instrumentation',
      ],
    },
    {
      num: '04',
      name: 'AI and automation',
      body:
        'AI for product content, search and support, and workflows that take over repeated tasks.',
      platforms: ['ai-commerce', 'ai-automation', 'ai-search'],
      capabilities: [
        'Generative AI integration',
        'Retrieval-augmented generation over a product catalogue',
        'AI assistants for support and sales',
        'Catalogue content generation at scale',
        'Workflow automation with n8n',
        'AI search and discovery',
      ],
    },
  ] as readonly ServiceGroup[],

  /**
   * The engagement note. One paragraph, because /pricing/ is the page for it
   * and repeating that page here would make two pages compete for the same
   * query.
   */
  engagement:
    'You can work with me by the hour, on a fixed project, on a monthly retainer, as part of your team or over the long term. The pricing page shows the rates.',

  faqs: [
    {
      q: 'Which platforms do you work with?',
      a: 'Magento 2, Adobe Commerce, Shopify, Shopify Plus, WooCommerce, WordPress and headless storefronts with Next.js and React. For hosting I use AWS, with Varnish and Redis for caching.',
    },
    {
      q: 'Do you take on a single service, or only full projects?',
      a: 'Either. A speed check, an upgrade or a single integration is fine. Each platform page lists the services.',
    },
    {
      q: 'Can you work as part of our existing engineering team?',
      a: 'Yes. I work in your repository, with your tasks and review process, for a fixed term. The pricing page has the details.',
    },
    {
      q: 'Do you do AI work that is not eCommerce?',
      a: 'Yes, if it is part of a product or a business process. eCommerce is where I can help most. I do not take on pure research projects.',
    },
    {
      q: 'What if I do not know which service I need?',
      a: 'That is normal. Tell me what is going wrong, and I will tell you which service fits in my first reply.',
    },
  ],

  finalHeadline: ['Know the problem,', { text: 'not the service?', accent: true }],
} as const;

/**
 * Technologies in the order the groups reference them, deduplicated.
 *
 * Derived rather than hand-listed so a technology added to the registry cannot
 * be silently missing from the hub, which is the failure the content-map gate
 * catches for routes and nothing was catching for links.
 */
export const HUB_TECHNOLOGIES = TECHNOLOGIES.filter((t) =>
  SERVICES.groups.some((g) => g.platforms.includes(t.slug)),
);

/** Every technology, whether or not a group names it. The full index at the foot of the page. */
export const ALL_TECH_LINKS = TECHNOLOGIES.map((t) => ({
  slug: t.slug,
  label: t.label,
  href: techHref(t.slug),
  /** The individual service pages under this technology, if any. */
  services: ALL_PLATFORM_SERVICES.filter((s) => s.platform === t.slug).map((s) => ({
    label: s.label,
    href: serviceHref(s.platform, s.slug),
  })),
}));
