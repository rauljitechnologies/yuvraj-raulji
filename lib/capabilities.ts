/**
 * The technical capability matrix.
 *
 * ── Why this exists ──────────────────────────────────────────────────────
 *
 * /expertise/ had no skills section at all. It carried the eleven technology
 * hubs and the three pillars, which answer "what do you consult on", and
 * nothing that answered "what do you actually work in". Nine of the
 * technologies named in the brief appeared nowhere on the page: custom
 * modules, B2B commerce, custom apps, Tailwind, EC2, RabbitMQ, Jenkins,
 * GitLab CI/CD, Cloudflare and n8n.
 *
 * `TECH_PROFICIENCIES` in lib/site.ts existed and was thinner, grouped
 * differently, and rendered only on /experience/ and /resume/. It now derives
 * from this file, so there is one list and three pages read it rather than two
 * lists drifting apart.
 *
 * ── No percentages, deliberately ─────────────────────────────────────────
 *
 * The brief rules out skill percentage bars and it is right to. "Magento 92%"
 * is a number with no definition behind it: nobody can say what the missing
 * 8% is, and a reader who takes it seriously is being misled by a chart.
 *
 * What replaces it is a description per category saying what the work in that
 * category actually consists of, which is the thing a technical interviewer
 * or an engineering manager is trying to establish. Where a category has a
 * figure from the verified record, the figure appears with its context, the
 * same rule CONTENT-PRINCIPLES.md section 1 applies everywhere else.
 *
 * ── The seventh category ─────────────────────────────────────────────────
 *
 * The brief names six. Measurement is the seventh and it is kept because it
 * was already on the site, it is real, and dropping it to match a list would
 * be losing accurate information to tidy a structure.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

import type { IconName } from '../components/ui/icons';

export interface CapabilityGroup {
  /** Category name, as the brief names it. */
  group: string;
  /**
   * The card's glyph, from the site's own 14-icon set.
   *
   * Held here rather than mapped in the template, so the seven cards cannot
   * fall out of step with the seven categories when one is added or reordered,
   * and so the choice is reviewable next to the category it labels. The names
   * resolve against `IconName` in components/ui/icons.tsx, which is a union:
   * a glyph that does not exist fails typecheck rather than rendering empty.
   */
  icon: IconName;
  /** What work in this category actually consists of. Never a rating. */
  description: string;
  items: readonly string[];
  /**
   * Where this sits in the verified record, when it does. Rendered under the
   * list. Omitted rather than invented.
   */
  evidence?: string;
  /** The page that covers this category in depth. */
  href?: string;
}

export const CAPABILITIES: readonly CapabilityGroup[] = [
  {
    group: 'Magento & Adobe Commerce',
    icon: 'magento',
    description:
      'Custom modules that survive upgrades, several stores on one platform, and B2B accounts with approval steps.',
    items: [
      'Magento 2',
      'Adobe Commerce',
      'Custom Modules',
      'Multi-Store & Multi-Currency',
      'B2B Commerce',
      'Magento GraphQL',
      'MSI',
      'Upgrades & Migrations',
    ],
    evidence:
      '12+ multi-store platforms carrying 500K+ SKUs and 1M+ monthly users, led from 2023. Site speed improved 60% through Varnish, Redis, full-page cache, CDN and database tuning.',
    href: '/services/magento-development/',
  },
  {
    group: 'Shopify & Shopify Plus',
    icon: 'shopify',
    description:
      'Themes your team can edit, custom apps, and checkout changes that keep working when Shopify updates.',
    items: [
      'Shopify',
      'Shopify Plus',
      'Liquid',
      'Custom Apps',
      'Storefront API',
      'Admin API',
      'Checkout Extensibility',
      'Shopify Functions',
    ],
    evidence:
      'Storefronts for consumer brands since 2018, across D2C fashion, horticulture and sports nutrition.',
    href: '/services/shopify-development/',
  },
  {
    group: 'Frontend',
    icon: 'web',
    description:
      'Storefronts and web applications. For each page I choose how it loads, and I set Core Web Vitals targets at the start.',
    items: [
      'Next.js',
      'React.js',
      'JavaScript',
      'TypeScript',
      'Tailwind CSS',
      'Core Web Vitals',
      'PWA',
    ],
    href: '/services/full-stack-development/',
  },
  {
    group: 'Backend',
    icon: 'architecture',
    description:
      'APIs and services behind the storefront, with documentation, security and clear versions.',
    items: ['PHP', 'Node.js', 'GraphQL', 'REST APIs', 'MySQL', 'PostgreSQL', 'MongoDB'],
    evidence:
      '90% of B2B order and quote processing automated, cutting approval cycle time by 40%.',
    href: '/services/api-integration/',
  },
  {
    group: 'Infrastructure & DevOps',
    icon: 'server',
    description:
      'Hosting, caching, search, queues and releases, with written steps so that more than one person can run them.',
    items: [
      'AWS',
      'EC2',
      'RDS',
      'S3',
      'Redis',
      'Varnish',
      'Elasticsearch',
      'RabbitMQ',
      'Docker',
      'Jenkins',
      'GitLab CI/CD',
      'Cloudflare',
    ],
    evidence:
      'Magento 2 on AWS with EC2, RDS, S3, load balancing and auto-scaling, from 2020.',
    href: '/services/ecommerce-architecture/',
  },
  {
    group: 'Generative AI',
    icon: 'generative',
    description:
      'Product content, assistants that answer from your own data, and automation of repeated text work. Certified with IBM and AcceleratorX in November 2026.',
    items: [
      'Generative AI',
      'LLMs',
      'RAG',
      'Embeddings',
      'Prompt Engineering',
      'n8n',
      'Workflow Automation',
      'Evaluation',
    ],
    /* No `evidence`. The certification is November 2026 and this site
       publishes no AI engagement with a measured outcome; claiming one here
       would be the exact invention CONTENT-PRINCIPLES.md section 1 forbids. */
    href: '/services/generative-ai/',
  },
  {
    group: 'Measurement',
    icon: 'analytics',
    description:
      'Tracking for the numbers you need, with each event defined before the reports are built.',
    items: ['GA4', 'Google Tag Manager', 'dataLayer', 'MoEngage', 'WebEngage', 'Technical SEO'],
    href: '/mixpanel/',
  },
];

/**
 * The shape lib/site.ts used to author by hand, derived from the matrix above.
 *
 * Kept exported under its old name because app/experience/page.tsx and
 * app/resume/page.tsx both type against it. They now show the same seven
 * categories the expertise page does, which is the point: a reader comparing
 * the resume against the expertise page should not find two different answers.
 */
export const TECH_PROFICIENCIES = CAPABILITIES.map(({ group, items }) => ({ group, items }));
