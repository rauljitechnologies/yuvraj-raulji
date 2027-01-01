import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { ArticleAside, ReadingProgress, TocFold } from '../../../components/insights/article-aside';
import { Page } from '../../../components/chrome/page';
import { Btn, InlineLink, Section, Shell } from '../../../components/homepage/primitives';
import { getArticle } from '../../../lib/articles';
import { ARTICLE_EXTRAS } from '../../../lib/article-extras';
import { ARTICLE_FAQS } from '../../../lib/article-faqs';
import { ROLE } from '../../../lib/identity';
import { articleSchema, type Crumb } from '../../../lib/schema';
import { POSTS, postDateISO } from '../../../lib/posts';
import { SITE_URL } from '../../../lib/site';
import { TAGS } from '../../../lib/tags';
import { articleSrcSet } from '../../../lib/images';
import { AskBand, Head, Questions, ToneHero, halves } from '../../../components/platform/parts';
import '../../platform.css';
import '../../article.css';

const TONES: Record<string, string> = {
  'ai-ecommerce-revenue-2026': 'royal',
  'aws-magento2-server-setup': 'steel',
  'cro-double-conversion': 'purple',
  'magento2-checkout-optimization': 'orange',
  'magento2-pwa-studio-headless': 'teal',
  'magento2-seo-technical-audit': 'bronze',
  'magento-website-audit-checklist': 'blue',
  'shopify-headless-nextjs-guide': 'green',
  'magento-to-shopify-migration-cost': 'blue',
  'magento-2-4-7-end-of-support': 'graphite',
  'shopify-plus-vs-magento2-2026': 'cocoa',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(POSTS).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = POSTS[slug];
  const url = `${SITE_URL}/insights/${slug}/`;
  return {
    title: p.seoTitle ?? p.title,
    description: p.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: p.title,
      description: p.excerpt,
      url,
      siteName: 'Yuvraj Raulji',
      type: 'article',
      locale: 'en_US',
      publishedTime: postDateISO(p.date),
      ...(p.updated ? { modifiedTime: postDateISO(p.updated) } : {}),
      authors: ['Yuvraj Raulji'],
      images: [{ url: p.ogImg, width: 1600, height: 900, alt: p.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: p.title,
      description: p.excerpt,
      images: [{ url: p.ogImg, alt: p.title }],
    },
  };
}

/*
  The trail. The middle crumb is named "Insights", which is what
  app/insights/page.tsx calls the same URL; this page previously called it
  "Blog & Insights", so the two BreadcrumbLists described /insights/ under two
  different names.
*/
function articleCrumbs(title: string, url: string): Crumb[] {
  return [
    { name: 'Home', href: '/' },
    { name: 'Insights', href: '/insights/' },
    { name: title, href: url.replace(SITE_URL, '') },
  ];
}

/** Chosen by hand in lib/article-extras.ts, by what a reader needs after this one. */
function relatedFor(slug: string) {
  return ARTICLE_EXTRAS[slug].next.map((s) => ({ ...POSTS[s], slug: s }));
}

/**
 * A single article.
 *
 * ── What this replaces ─────────────────────────────────────────────────────
 *
 * The same rebuild as the hub. This page assembled SiteHeader, SiteFooter, a
 * preloader, an effects layer and its own arrangement of everything else,
 * against a `.reveal-article` scope whose opacity was cleared by an
 * IntersectionObserver living in that effects layer. It now renders through
 * `Page`, which is the wrapper every other interior route uses.
 *
 * Dropping the effects layer means dropping `.reveal` with it. That class sets
 * `opacity: 0` in the server-rendered HTML and relies on the observer to clear
 * it, so a `.reveal` left behind here would be an element that never appears.
 * Everything that carried one now uses `Rise`, which animates from Motion's own
 * `whileInView` and has no such dependency, and the article body carries no
 * animation at all: a 1,600-word body is the reason somebody opened the page
 * and it should not be waiting on anything.
 *
 * ── Kept ───────────────────────────────────────────────────────────────────
 *
 * The reading-progress bar, the table of contents in both its desktop and
 * mobile placements, the share controls, the tag list, the related articles
 * and the authored HTML body, which is rendered from content/articles/ at
 * build time exactly as before.
 */
export default async function Article({ params }: Props) {
  const { slug } = await params;
  const p = POSTS[slug];
  const url = `${SITE_URL}/insights/${slug}/`;
  const { html, toc } = getArticle(slug);
  const tags = TAGS[slug] ?? [p.cat];
  const extras = ARTICLE_EXTRAS[slug];
  const related = relatedFor(slug);
  const faqs = ARTICLE_FAQS[slug] ?? [];

  /*
    The graph comes from lib/schema.ts, not from a literal built here.

    The literal that stood here declared `publisher: { '@id': '.../#person' }`
    and emitted no Person node on the page, so the publisher reference resolved
    to nothing: a bare `@id` with no `@type` and no matching node is not an
    entity Google can read, and `publisher` is required on an Article. It also
    repeated the author inline with a `jobTitle` of "E-commerce & Digital
    Transformation Consultant", contradicting the single PERSON_JOB_TITLE every
    other page on the site states.

    `articleSchema` emits the full Person node and points both `author` and
    `publisher` at it by reference, which is what ties eight articles to the
    one entity the rest of the site defines.
  */
  const sources = [...new Set([...html.matchAll(/href="(https?:\/\/[^"]+)"/g)].map((m) => m[1]))];
  const ld = articleSchema({
    slug,
    crumbs: articleCrumbs(p.title, url),
    keywords: tags,
    citation: sources,
    faqs,
  });

  return (
    <Page crumbs={articleCrumbs(p.title, url)} schema={ld} active="Insights"
      scope={`yr-paper pf pf--${TONES[slug] ?? 'graphite'}`}
      footerAsk={false}
    >
      <ReadingProgress />

      {/* The title and the article's own picture. The byline name is a link
          because /about/ needs links from page bodies, and the date is a
          <time> that agrees with the Article markup. */}
      <ToneHero
        long
        lines={halves(p.title)}
        lede={p.excerpt}
        media={
          <img
            src={p.img}
            srcSet={articleSrcSet(p.img)}
            sizes="(max-width: 899px) 92vw, 620px"
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="async"
          />
        }
        foot={
          <div className="ph-strip">
          <div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
              <p className="m-0">
                {/* The byline name is a link rather than a string. /about/ and
                    /contact/ are both "Discovered, currently not indexed" in
                    Search Console: they are linked from the header and footer
                    of all 89 pages and from the body of none, and a crawler
                    weighs a boilerplate link and an in-content one
                    differently. This is also the link an author block is
                    supposed to carry. */}
                <Link
                  href="/about/"
                  className="block font-manrope text-[15px] font-semibold leading-none transition-colors duration-200 hover:text-accent-bright"
                >
                  Yuvraj Raulji
                </Link>
                <span className="mt-2 block font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-faint">
                  {ROLE}
                </span>
              </p>
              <p className="m-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-faint">
                <time dateTime={postDateISO(p.date)}>{p.date}</time>
                {p.updated ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    Updated <time dateTime={postDateISO(p.updated)}>{p.updated}</time>
                  </>
                ) : null}
                <span aria-hidden="true"> · </span>
                {p.readTime}
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {tags.map((tag) => (
                  <li key={tag}>
                    <span className="yr-tag">{tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        }
      />

      {/* ── Body and aside ────────────────────────────────────────
          The cover carries `alt=""`: it is a decorative lead image directly
          under an H1 that already names the subject, and describing it would
          make a screen reader hear the title twice before the first paragraph. */}
      <div className="yr-shell">
        <div className="ar">
          <div className="ar-main">
            <section className="ar-short" aria-labelledby="short-title">
              <h2 id="short-title">The short answer</h2>
              <ul>
                {extras.short.map((t) => (
                  <li key={t}>
                    <Check size={20} strokeWidth={2.4} aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
            <TocFold toc={toc} />
            {/* Authored HTML from content/articles/, rendered at build time. */}
            {/* A code block scrolls sideways, so it has to be reachable by keyboard. */}
            <article
              className="prose"
              dangerouslySetInnerHTML={{ __html: html.replaceAll('<pre>', '<pre tabindex="0">') }}
            />
          </div>
          <ArticleAside toc={toc} title={p.title} services={extras.services} />
        </div>
      </div>

      {/* Rendered only where lib/article-faqs.ts has answers for this slug. */}
      {faqs.length ? <Questions lines={['The questions', 'people ask.']} faqs={faqs} /> : null}

      {related.length > 0 ? (
        <Section id="related" labelledBy="related-title">
          <Shell>
            <Head id="related-title" lines={['Related', 'writing.']}>
              <Btn href="/insights/" variant="ghost">
                Read the rest
              </Btn>
            </Head>
            <ul className="pf-more">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/insights/${r.slug}/`}>
                    <img
                      src={r.img}
                      srcSet={articleSrcSet(r.img)}
                      sizes="(max-width: 767px) 92vw, 440px"
                      alt=""
                      width={1600}
                      height={900}
                      loading="lazy"
                      decoding="async"
                    />
                    <b>{r.title}</b>
                    <span>
                      {r.cat}, {r.readTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Shell>
        </Section>
      ) : null}

      <AskBand lines={['Got this problem', 'on a live store?']}>
        <p>
          This article covers the general case. An audit looks at your own store and tells you what
          applies to it. <InlineLink href="/ecommerce-audit/">See what an audit covers</InlineLink>,
          or <InlineLink href="/contact/">discuss your project</InlineLink>.
        </p>
      </AskBand>
    </Page>
  );
}
