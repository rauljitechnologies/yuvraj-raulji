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
  | 'code';

/** The hero photograph for each platform. */
export const TECH_PHOTOS: Record<string, HeroPhotoName> = {
  magento: 'warehouse',
  shopify: 'bags',
  woocommerce: 'shop',
  wordpress: 'bricks',
  'headless-commerce': 'cables',
  nextjs: 'code',
  mixpanel: 'compass',
  'ai-commerce': 'arcade',
  'ai-search': 'compass',
  'ai-automation': 'cables',
  'digital-transformation': 'train',
};

/** The photograph for a page known only by its slug, matched on its subject. */
const SUBJECTS: readonly (readonly [RegExp, HeroPhotoName])[] = [
  [/magento|adobe|erp|b2b|marketplace/, 'warehouse'],
  [/shopify|conversion/, 'bags'],
  [/migration/, 'train'],
  [/module|maintenance|support/, 'toolkit'],
  [/architecture|strategy|plan/, 'plan'],
  [/seo|search|geo|analytics|audit|sxo/, 'compass'],
  [/\bai\b|agent|rag|llm|generative|automation|api/, 'cables'],
  [/ecommerce|commerce|woo/, 'arcade'],
];

export function heroPhotoFor(slug: string): HeroPhotoName {
  return SUBJECTS.find(([subject]) => subject.test(slug))?.[1] ?? 'code';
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
