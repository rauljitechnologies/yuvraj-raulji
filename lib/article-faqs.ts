/**
 * Article FAQs.
 *
 * ── Why this is a separate file ────────────────────────────────────────────
 *
 * lib/posts.ts is generated from the blog data and says so in its first line,
 * so hand-written prose does not belong in it: the next regeneration would
 * drop it. This is authored, keyed by the same slug, and read by the article
 * page when it exists.
 *
 * ── Why only one article has them ──────────────────────────────────────────
 *
 * The 19 Nov 2026 Search Console audit found that one piece,
 * magento2-seo-technical-audit, carries 61% of the site's impressions at an
 * average position of 26. It ranks for "magento seo audit", "magento website
 * audit" and "magento 2 technical audit" and takes no clicks from any of
 * them. Questions a searcher is actually asking, answered on the page, is the
 * cheapest thing that moves a page in that position.
 *
 * The rest of the articles get this when there is a reason, not to make the
 * set uniform. An FAQ written to fill a field is padding with markup on it.
 *
 * ── The rule these are written under ───────────────────────────────────────
 *
 * The answers are rendered as open text on the page, which is the only
 * condition the FAQPage markup is legitimate under. Nothing here states a
 * price, a turnaround or a result: /ecommerce-audit/ deliberately states no
 * price, and an FAQ is not the place to invent one.
 */

export interface ArticleFaq {
  q: string;
  a: string;
}

export const ARTICLE_FAQS: Record<string, readonly ArticleFaq[]> = {
  'magento2-seo-technical-audit': [
    {
      q: 'What does a Magento 2 SEO audit actually check?',
      a: 'It checks four things in order: whether Google can crawl and index your pages, whether those pages send the right signals, how fast they load, and whether your store views and languages are set up correctly.',
    },
    {
      q: 'Why does Magento 2 need a different SEO audit from any other site?',
      a: 'Because many Magento SEO problems come from the platform settings and not from your content. Filters can turn one category into thousands of URLs, products can appear under several addresses, and each store view can repeat the whole catalogue.',
    },
    {
      q: 'Which Magento 2 SEO problems are the most common?',
      a: 'Filter pages that Google crawls and indexes, wrong canonical tags, sitemaps that list blocked pages, missing structured data, and slow main images on category pages. Filter pages are often the most serious, because they take crawling away from your real pages.',
    },
    {
      q: 'Do I need an SEO extension for Magento 2?',
      a: 'Usually not for the problems in this guide, because sitemaps, canonicals and robots rules are Magento settings. An extension helps if you need hreflang, or if your team wants to edit many pages at once.',
    },
    {
      q: 'How is a technical SEO audit different from a site audit?',
      a: 'A general site audit tells you how your site is doing. A technical audit tells you why, and what to fix first. This guide gives you the steps, and an audit applies them to your store.',
    },
  ],
};
