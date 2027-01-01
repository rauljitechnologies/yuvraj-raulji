/**
 * What surrounds an article: the short answer above it, the services beside it
 * and the articles after it. The short answer only repeats what the article
 * says, so a change to one has to be made in the other.
 */
export interface ArticleExtras {
  short: readonly string[];
  services: readonly { href: string; label: string }[];
  next: readonly [string, string, string];
}

export const ARTICLE_EXTRAS: Record<string, ArticleExtras> = {
  'magento-website-audit-checklist': {
    short: [
      'Check six parts: version and security, speed, code and extensions, SEO, checkout, and tracking.',
      'Fix security problems and broken payments first. Untidy things that work can wait.',
      'Once a year is enough for most stores. Do it before an upgrade or your busy season as well.',
    ],
    services: [
      { href: '/ecommerce-audit/', label: 'eCommerce technical audit' },
      { href: '/magento/consulting/', label: 'Magento consulting' },
      { href: '/magento/maintenance/', label: 'Magento maintenance' },
    ],
    next: ['magento2-seo-technical-audit', 'magento-2-4-7-end-of-support', 'magento2-checkout-optimization'],
  },
  'magento2-seo-technical-audit': {
    short: [
      'Check crawling and indexing first. A good title does not help a page Google cannot index.',
      'In Magento 2, duplicate URLs, wrong canonical tags and oversized sitemaps are the common problems.',
      'After that, check titles, structured data, page speed and the setup of your store views.',
    ],
    services: [
      { href: '/services/technical-seo/', label: 'Technical SEO' },
      { href: '/services/ecommerce-seo/', label: 'eCommerce SEO' },
      { href: '/magento/performance/', label: 'Magento performance' },
    ],
    next: ['aws-magento2-server-setup', 'magento2-checkout-optimization', 'magento-website-audit-checklist'],
  },
  'ai-ecommerce-revenue-2026': {
    short: [
      'For most stores, product content or on-site search is the best place to start.',
      'Write down the number you want to improve before you begin.',
      'Let a person approve what AI suggests, above all for prices and product facts.',
    ],
    services: [
      { href: '/services/ai-ecommerce-development/', label: 'AI eCommerce development' },
      { href: '/services/ai-agents/', label: 'AI agents' },
      { href: '/services/ecommerce-dashboard/', label: 'AI-powered dashboard' },
    ],
    next: ['cro-double-conversion', 'shopify-plus-vs-magento2-2026', 'magento2-seo-technical-audit'],
  },
  'magento2-checkout-optimization': {
    short: [
      'Allow guest checkout and remove every field you do not need.',
      'Show all payment options, delivery cost and the return policy before the last click.',
      'Record your numbers in GA4 first, then start with the step where most people leave.',
    ],
    services: [
      { href: '/services/conversion-rate-optimization/', label: 'Conversion rate optimization' },
      { href: '/services/custom-module-development/', label: 'Custom Magento modules' },
      { href: '/services/analytics-tracking/', label: 'GA4 and tracking' },
    ],
    next: ['cro-double-conversion', 'aws-magento2-server-setup', 'magento-website-audit-checklist'],
  },
  'magento-2-4-7-end-of-support': {
    short: [
      'Standard support for 2.4.7 ends on 31 May 2027. The store keeps working, but regular fixes stop.',
      'Move to 2.4.9 if your extensions support it. It has standard support until 31 May 2029.',
      'Upgrade a copy first, and go live in April so that May is free for problems.',
    ],
    services: [
      { href: '/magento/upgrade/', label: 'Magento upgrade' },
      { href: '/magento/security/', label: 'Magento security' },
      { href: '/magento/maintenance/', label: 'Magento maintenance' },
    ],
    next: ['aws-magento2-server-setup', 'magento-to-shopify-migration-cost', 'magento-website-audit-checklist'],
  },
  'magento-to-shopify-migration-cost': {
    short: [
      'Published ranges start at about $5,000 for a small store. Large B2B stores can pass $100,000.',
      'Integrations and custom features change the price more than the number of products.',
      'Add the Shopify plan, apps and payment fees, then compare with staying on Magento for three years.',
    ],
    services: [
      { href: '/magento-shopify-migration/', label: 'Magento to Shopify migration' },
      { href: '/services/ecommerce-migration/', label: 'eCommerce migration' },
      { href: '/pricing/', label: 'My prices' },
    ],
    next: ['shopify-plus-vs-magento2-2026', 'shopify-headless-nextjs-guide', 'magento2-seo-technical-audit'],
  },
  'shopify-plus-vs-magento2-2026': {
    short: [
      'Choose Shopify Plus for a fairly standard catalogue, a quick launch and no server work.',
      'Choose Magento 2 for complex B2B, unusual prices, or full control of code and data.',
      'Compare the cost over three years. The licence is only one part of it.',
    ],
    services: [
      { href: '/services/shopify-plus-development/', label: 'Shopify Plus development' },
      { href: '/services/adobe-commerce-development/', label: 'Adobe Commerce development' },
      { href: '/magento-shopify-migration/', label: 'Magento to Shopify migration' },
    ],
    next: ['magento-to-shopify-migration-cost', 'shopify-headless-nextjs-guide', 'aws-magento2-server-setup'],
  },
  'aws-magento2-server-setup': {
    short: [
      'Use separate services for the application, database, cache, search and media.',
      'Start a new database on MySQL 8.4. Standard support for 8.0 on Amazon RDS has ended.',
      'Build the code away from the live server, then switch to it in one step.',
    ],
    services: [
      { href: '/services/performance-optimization/', label: 'Performance optimization' },
      { href: '/magento/maintenance/', label: 'Magento maintenance' },
      { href: '/magento/security/', label: 'Magento security' },
    ],
    next: ['magento2-seo-technical-audit', 'magento2-checkout-optimization', 'magento-website-audit-checklist'],
  },
  'shopify-headless-nextjs-guide': {
    short: [
      'Go headless for your own design system or several content sources, not only for speed.',
      'Next.js shows the store, and Shopify keeps products, orders and payments.',
      'Keep the private token on the server, and plan an API update every year.',
    ],
    services: [
      { href: '/services/headless-commerce/', label: 'Headless commerce' },
      { href: '/services/nextjs-development/', label: 'Next.js development' },
      { href: '/services/shopify-development/', label: 'Shopify development' },
    ],
    next: ['shopify-plus-vs-magento2-2026', 'magento2-pwa-studio-headless', 'cro-double-conversion'],
  },
  'cro-double-conversion': {
    short: [
      'Fix your tracking before you change any page.',
      'Improve the product page first, then the checkout.',
      'Test one change at a time, for at least two full weeks.',
    ],
    services: [
      { href: '/services/conversion-rate-optimization/', label: 'Conversion rate optimization' },
      { href: '/services/analytics-tracking/', label: 'GA4 and tracking' },
      { href: '/services/moengage-webengage-integration/', label: 'MoEngage and WebEngage' },
    ],
    next: ['magento2-checkout-optimization', 'ai-ecommerce-revenue-2026', 'shopify-plus-vs-magento2-2026'],
  },
  'magento2-pwa-studio-headless': {
    short: [
      'For most new stores, compare newer storefront options before you choose PWA Studio.',
      'If you already run it, keep it updated and move only when it blocks something you need.',
      'Adobe’s newer storefront does not support Magento Open Source. Next.js and Hyvä do.',
    ],
    services: [
      { href: '/services/headless-commerce/', label: 'Headless commerce' },
      { href: '/services/nextjs-development/', label: 'Next.js development' },
      { href: '/services/magento-development/', label: 'Magento development' },
    ],
    next: ['shopify-headless-nextjs-guide', 'aws-magento2-server-setup', 'shopify-plus-vs-magento2-2026'],
  },
};
