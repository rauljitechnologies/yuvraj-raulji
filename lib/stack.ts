/**
 * The technology expertise block. GENERATED — do not hand-edit.
 *
 * Written by scripts/stack-icons.mjs; the taxonomy, the colour rule and
 * the reason half of these have no mark are documented at the top of that
 * file. Re-run it to refresh:
 *
 *     node scripts/stack-icons.mjs
 *
 * 48 items in 7 groups, 31 of them with a brand mark.
 *
 * `icon` is a file stem under public/assets/stack/${VERSION}/. The marks
 * are FILES and not inline SVG: inlined, 31 of them cost 91 KB of document
 * — 47 KB in the rendered HTML and the same strings again in the RSC
 * flight payload, which serialises every prop.
 *
 * Each file has its colour baked in: the brand's own hex, EXCEPT where
 * that measures under 3:1 on the #101113 ground and would be an invisible
 * graphic.
 */

export interface StackItem {
  /** The visible label, and the accessible name. */
  label: string;
  /** File stem under public/assets/stack/. Absent for a practice. */
  icon?: string;
}

/** Bump with the files. See the note above. */
export const STACK_VERSION = 'v1';

/** The src for a mark. Never build this path by hand. */
export function stackIcon(slug: string): string {
  return `/assets/stack/${STACK_VERSION}/${slug}.svg`;
}

export interface StackGroup {
  group: string;
  items: readonly StackItem[];
}

export const STACK_GROUPS: readonly StackGroup[] = [
  {
    group: 'eCommerce Platforms',
    items: [
      { label: 'Magento 2', icon: 'magento' },
      { label: 'Adobe Commerce', icon: 'adobe' },
      { label: 'Shopify', icon: 'shopify' },
      { label: 'Shopify Plus', icon: 'shopify' },
      { label: 'WooCommerce', icon: 'woocommerce' },
    ],
  },
  {
    group: 'Frontend Development',
    items: [
      { label: 'Next.js', icon: 'nextdotjs' },
      { label: 'React.js', icon: 'react' },
      { label: 'JavaScript', icon: 'javascript' },
      { label: 'TypeScript', icon: 'typescript' },
      { label: 'HTML5', icon: 'html5' },
      { label: 'CSS3', icon: 'css3' },
      { label: 'Tailwind CSS', icon: 'tailwindcss' },
    ],
  },
  {
    group: 'Backend Development',
    items: [
      { label: 'PHP', icon: 'php' },
      { label: 'Node.js', icon: 'nodedotjs' },
      { label: 'Laravel', icon: 'laravel' },
      { label: 'REST APIs' },
      { label: 'GraphQL', icon: 'graphql' },
      { label: 'MySQL', icon: 'mysql' },
      { label: 'MariaDB', icon: 'mariadb' },
    ],
  },
  {
    group: 'eCommerce Architecture',
    items: [
      { label: 'Headless Commerce' },
      { label: 'API-First Architecture' },
      { label: 'Custom Module Development' },
      { label: 'Third-Party Integrations' },
      { label: 'Multi-Store & Multi-Website' },
      { label: 'B2B & B2C Commerce' },
    ],
  },
  {
    group: 'Cloud & Infrastructure',
    items: [
      { label: 'AWS', icon: 'amazonwebservices' },
      { label: 'DigitalOcean', icon: 'digitalocean' },
      { label: 'Linux / Ubuntu', icon: 'ubuntu' },
      { label: 'Nginx', icon: 'nginx' },
      { label: 'Redis', icon: 'redis' },
      { label: 'Elasticsearch', icon: 'elasticsearch' },
      { label: 'OpenSearch', icon: 'opensearch' },
      { label: 'Docker', icon: 'docker' },
      { label: 'Git', icon: 'git' },
    ],
  },
  {
    group: 'AI & Automation',
    items: [
      { label: 'Generative AI' },
      { label: 'Large Language Models' },
      { label: 'AI Agents' },
      { label: 'Retrieval-Augmented Generation' },
      { label: 'n8n Automation', icon: 'n8n' },
      { label: 'AI API Integrations' },
    ],
  },
  {
    group: 'SEO & Digital Optimization',
    items: [
      { label: 'Technical SEO' },
      { label: 'Generative Engine Optimization' },
      { label: 'Answer Engine Optimization' },
      { label: 'AI Search Optimization' },
      { label: 'Conversion Rate Optimization' },
      { label: 'Google Analytics 4', icon: 'googleanalytics' },
      { label: 'Google Search Console', icon: 'googlesearchconsole' },
      { label: 'Google Tag Manager', icon: 'googletagmanager' },
    ],
  },
] as const;
