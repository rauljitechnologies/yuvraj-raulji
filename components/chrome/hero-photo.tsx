/**
 * The photograph behind an inner page's hero.
 *
 * Named photographs live in public/assets/hero at 800 and 1600 wide. A case
 * study or an article passes its own cover instead. The image is the largest
 * paint on the page, so it is eager and high priority, and it is decorative
 * unless the caller gives it an alt text.
 */
export type HeroPhotoName =
  | 'cables'
  | 'meeting'
  | 'mountains'
  | 'telephone'
  | 'arcade'
  | 'bags'
  | 'toolkit'
  | 'bricks'
  | 'desk'
  | 'plan'
  | 'towers'
  | 'train'
  | 'shop'
  | 'warehouse'
  | 'compass'
  | 'code'
  | 'robot'
  | 'servers'
  | 'handshake'
  | 'bridge'
  | 'skyline'
  | 'maker'
  | 'bench'
  | 'harbour'
  | 'storehouse'
  | 'station'
  | 'lighthouse'
  | 'road'
  | 'rails'
  | 'counter'
  | 'rocket'
  | 'offices'
  | 'paint';

/** The hero photograph for each platform. */
export const TECH_PHOTOS: Record<string, HeroPhotoName> = {
  magento: 'warehouse',
  shopify: 'bags',
  woocommerce: 'shop',
  wordpress: 'bricks',
  'headless-commerce': 'cables',
  nextjs: 'code',
  mixpanel: 'skyline',
  'ai-commerce': 'rails',
  'ai-search': 'compass',
  'ai-automation': 'robot',
  'digital-transformation': 'train',
};

/** The photograph for a service or guide, by slug. */
const PAGE_PHOTOS: Record<string, HeroPhotoName> = {
  // /services/
  'technical-seo': 'compass',
  'ecommerce-seo': 'storehouse',
  'conversion-rate-optimization': 'counter',
  'analytics-tracking': 'skyline',
  'search-experience-optimization': 'road',
  'geo-aeo-optimization': 'lighthouse',
  'ai-agents': 'robot',
  'rag-llm-applications': 'servers',
  'ecommerce-migration': 'harbour',
  'nodejs-development': 'station',
  'magento-development': 'warehouse',
  'shopify-development': 'bags',
  'full-stack-development': 'code',
  'headless-commerce': 'cables',
  'ecommerce-architecture': 'bridge',
  'generative-ai': 'paint',
  'api-integration': 'train',
  'ecommerce-development': 'rails',
  'ecommerce-maintenance': 'bench',
  'performance-optimization': 'rocket',
  'adobe-commerce-development': 'offices',
  'shopify-plus-development': 'shop',
  'nextjs-development': 'towers',
  'custom-module-development': 'toolkit',
  'erp-crm-integration': 'handshake',
  'workflow-automation': 'maker',
  'ecommerce-dashboard': 'plan',
  'moengage-webengage-integration': 'telephone',
  'ai-ecommerce-development': 'arcade',
  // the services under each platform
  architecture: 'bridge',
  consulting: 'meeting',
  integrations: 'station',
  maintenance: 'bench',
  migration: 'harbour',
  optimization: 'rocket',
  performance: 'rocket',
  security: 'servers',
  upgrade: 'toolkit',
  // /expertise/
  'ecommerce-consulting': 'meeting',
  'website-management': 'maker',
  'ecommerce-management': 'storehouse',
};

export function heroPhotoFor(slug: string, otherwise: HeroPhotoName = 'code'): HeroPhotoName {
  return PAGE_PHOTOS[slug] ?? otherwise;
}

export type HeroImage = { src: string; srcSet?: string; alt?: string };

export function HeroPhoto({ photo }: { photo: HeroPhotoName | HeroImage }) {
  const image: HeroImage =
    typeof photo === 'string'
      ? {
          src: `/assets/hero/${photo}-1600.webp`,
          srcSet: `/assets/hero/${photo}-800.webp 800w, /assets/hero/${photo}-1600.webp 1600w`,
        }
      : photo;

  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes="100vw"
      alt={image.alt ?? ''}
      width={1600}
      height={900}
      fetchPriority="high"
      decoding="async"
      className="yr-hero-photo"
    />
  );
}
