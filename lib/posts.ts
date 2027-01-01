// Auto-generated from blog data. Eleven posts, which is what POSTS below holds
// and what /insights/ and the sitemap render. The count previously read 22, a
// figure left over from an earlier data set and true of nothing in this repo.

export interface Post {
  cat: string;
  /** Optional shorter <title>. Set only where the display title would exceed
      the ~60-char SERP limit; the visible H1 always uses `title`. */
  seoTitle?: string;
  filter: string;
  date: string;
  /** Set only when the facts in the article were checked and changed. */
  updated?: string;
  readTime: string;
  /** On-page cover, self-hosted WebP. */
  img: string;
  /**
   * The same cover as JPEG, for `og:image`, `twitter:image` and the
   * `BlogPosting` image. Kept separate from `img` because X and several
   * scrapers still refuse WebP in a card, so the page gets the light format
   * and the crawlers get the compatible one.
   */
  ogImg: string;
  title: string;
  excerpt: string;
}

export const POSTS: Record<string, Post> = {
  "magento-website-audit-checklist": {
    "seoTitle": "Magento Website Audit: A Checklist You Can Run",
    "cat": "Magento 2",
    "filter": "magento-2",
    "date": "01 Jan 2027",
    "readTime": "4 min read",
    "img": "/assets/blog/magento-website-audit-checklist.webp",
    "ogImg": "/assets/blog/magento-website-audit-checklist.jpg",
    "title": "Magento Website Audit: A Checklist You Can Run Yourself",
    "excerpt": "How to audit a Magento store in six parts: security, speed, code, SEO, checkout and tracking. Includes the commands to run and what to fix first."
  },
  "magento2-seo-technical-audit": {
    "seoTitle": "Magento 2 SEO Audit: Technical Guide and Checklist",
    "cat": "Magento 2",
    "filter": "magento-2",
    "date": "12 Jun 2026",
    "updated": "01 Jan 2027",
    "readTime": "6 min read",
    "img": "/assets/blog/magento2-seo-technical-audit.webp",
    "ogImg": "/assets/blog/magento2-seo-technical-audit.jpg",
    "title": "Magento 2 SEO: The Complete Technical Audit Guide",
    "excerpt": "How to run a Magento SEO audit step by step: the admin settings to check, filters, canonical tags, sitemaps, hreflang, speed and a short checklist."
  },
  "ai-ecommerce-revenue-2026": {
    "seoTitle": "AI for eCommerce: Six Practical Use Cases",
    "cat": "AI & Automation",
    "filter": "ai-automation",
    "date": "08 Jun 2026",
    "readTime": "4 min read",
    "img": "/assets/blog/ai-ecommerce-revenue-2026.webp",
    "ogImg": "/assets/blog/ai-ecommerce-revenue-2026.jpg",
    "title": "AI for eCommerce: Six Practical Use Cases",
    "excerpt": "Six practical ways to use AI in an online store: what each one needs, what to measure and where it can go wrong."
  },
  "magento2-checkout-optimization": {
    "cat": "Magento 2",
    "filter": "magento-2",
    "date": "05 Jun 2026",
    "updated": "01 Jan 2027",
    "readTime": "4 min read",
    "img": "/assets/blog/magento2-checkout-optimization.webp",
    "ogImg": "/assets/blog/magento2-checkout-optimization.jpg",
    "title": "Magento 2 Checkout Optimization: A Practical Guide",
    "excerpt": "Six steps to a simpler Magento 2 checkout, plus the settings for persistent carts, zero subtotal orders and the success page."
  },
  "magento-2-4-7-end-of-support": {
    "seoTitle": "Magento 2.4.7 End of Support: 31 May 2027",
    "cat": "Magento 2",
    "filter": "magento-2",
    "date": "01 Jan 2027",
    "readTime": "3 min read",
    "img": "/assets/blog/magento-2-4-7-end-of-support.webp",
    "ogImg": "/assets/blog/magento-2-4-7-end-of-support.jpg",
    "title": "Magento 2.4.7 End of Support: What to Do Before 31 May 2027",
    "excerpt": "Standard support for Magento 2.4.7 ends on 31 May 2027. Which version to choose, what your server needs, what breaks, and a plan from January to May."
  },
  "magento-to-shopify-migration-cost": {
    "seoTitle": "Magento to Shopify Migration Cost in 2027",
    "cat": "Shopify",
    "filter": "shopify",
    "date": "01 Jan 2027",
    "readTime": "4 min read",
    "img": "/assets/blog/magento-to-shopify-migration-cost.webp",
    "ogImg": "/assets/blog/magento-to-shopify-migration-cost.jpg",
    "title": "Magento to Shopify Migration Cost: What You Pay For",
    "excerpt": "What a move from Magento to Shopify costs in 2027: published price ranges, the work behind them, the fees people miss, and when staying is cheaper."
  },
  "shopify-plus-vs-magento2-2026": {
    "seoTitle": "Shopify Plus vs Magento 2 in 2027: Enterprise Comparison",
    "cat": "Shopify",
    "filter": "shopify",
    "date": "10 May 2026",
    "updated": "01 Jan 2027",
    "readTime": "4 min read",
    "img": "/assets/blog/shopify-plus-vs-magento2-2026.webp",
    "ogImg": "/assets/blog/shopify-plus-vs-magento2-2026.jpg",
    "title": "Shopify Plus vs Magento 2 in 2027: Which One Fits Your Business?",
    "excerpt": "Shopify Plus and Magento 2 compared in plain words: cost, control, B2B features and speed, and which one suits which business."
  },
  "aws-magento2-server-setup": {
    "seoTitle": "Magento 2 Hosting on AWS: Server Setup Guide",
    "cat": "AWS & Server",
    "filter": "aws-server",
    "date": "15 May 2026",
    "updated": "01 Jan 2027",
    "readTime": "4 min read",
    "img": "/assets/blog/aws-magento2-server-setup.webp",
    "ogImg": "/assets/blog/aws-magento2-server-setup.jpg",
    "title": "AWS Server Setup for Magento 2: Production-Ready Guide",
    "excerpt": "How to run Magento 2 on AWS: servers, MySQL 8.4, OpenSearch, Varnish, separate caches for sessions and pages, and safe releases."
  },
  "shopify-headless-nextjs-guide": {
    "seoTitle": "Shopify Headless with Next.js: Implementation Guide",
    "cat": "Shopify",
    "filter": "shopify",
    "date": "25 Apr 2026",
    "updated": "01 Jan 2027",
    "readTime": "4 min read",
    "img": "/assets/blog/shopify-headless-nextjs-guide.webp",
    "ogImg": "/assets/blog/shopify-headless-nextjs-guide.jpg",
    "title": "Shopify Headless with Next.js: Complete Implementation Guide",
    "excerpt": "Build a headless Shopify store with Next.js 16 and the Storefront API: setup, product pages, cart, checkout, SEO and hosting."
  },
  "cro-double-conversion": {
    "cat": "SEO & CRO",
    "filter": "seo-cro",
    "date": "28 May 2026",
    "readTime": "3 min read",
    "img": "/assets/blog/cro-double-conversion.webp",
    "ogImg": "/assets/blog/cro-double-conversion.jpg",
    "title": "eCommerce CRO Strategies That Improve Conversion",
    "excerpt": "Four steps for Magento and Shopify stores: get your data right, improve the product page and checkout, and test your changes."
  },
  "magento2-pwa-studio-headless": {
    "seoTitle": "Magento PWA Studio: Demo, Setup and Alternatives",
    "cat": "Magento 2",
    "filter": "magento-2",
    "date": "20 May 2026",
    "updated": "01 Jan 2027",
    "readTime": "5 min read",
    "img": "/assets/blog/magento2-pwa-studio-headless.webp",
    "ogImg": "/assets/blog/magento2-pwa-studio-headless.jpg",
    "title": "Magento 2 PWA Studio: Should You Still Build on It?",
    "excerpt": "Magento PWA Studio explained: the Venia demo, setup steps, matching versions, and how it compares with Next.js, Hyvä and Adobe’s newer storefront."
  }
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * `Post.date` is the display string the article renders ("12 Jun 2026"), and it
 * carries no timezone. `new Date()` on it therefore resolves against whatever
 * zone the build machine is in, and on IST that lands at 18:30 UTC the previous
 * day: every article rendered "12 Jun 2026" on the page while `datePublished`,
 * `dateModified`, `article:published_time` and the sitemap `lastmod` all said
 * the 11th. Parsing to UTC midnight instead makes the build machine's zone
 * irrelevant and the four agree with the page.
 *
 * Returns null on an unparseable string rather than guessing, so each caller
 * picks its own fallback.
 */
export function postDateUTC(date: string): Date | null {
  const m = /^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})$/.exec(date.trim());
  if (!m) return null;
  const month = MONTHS.findIndex((n) => n.toLowerCase() === m[2].slice(0, 3).toLowerCase());
  if (month < 0) return null;
  return new Date(Date.UTC(Number(m[3]), month, Number(m[1])));
}

/** The same date as an ISO 8601 instant, for structured data. */
export function postDateISO(date: string): string {
  return (postDateUTC(date) ?? new Date(Date.UTC(2026, 0, 1))).toISOString();
}
