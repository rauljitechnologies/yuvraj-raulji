import type { Metadata } from 'next';
import { HeroCard } from '../../components/chrome/hero-brief';
import { Page, PageHero } from '../../components/chrome/page';
import { WritingList } from '../../components/insights/writing-list';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, Section, Shell } from '../../components/homepage/primitives';
import { ALL_WRITING } from '../../lib/brand';
import { blogHubSchema, type Crumb } from '../../lib/schema';
import { OG_INSIGHTS, SITE_URL } from '../../lib/site';

const TITLE = 'Insights on eCommerce Technology and AI | Yuvraj Raulji';
const DESCRIPTION =
  'Practical writing on Magento 2, Shopify, headless commerce, infrastructure, analytics, SEO and AI, from hands-on e-commerce and digital transformation work.';

/*
 * One title and one description, spread into all three places.
 *
 * The page previously carried "Insights on eCommerce Technology and AI" in the
 * <title> and "Blog and Insights" in og:title and twitter:title, plus a third
 * shorter description in the Twitter card. Three names for one page is the
 * same entity-resolution problem the homepage was fixed for, and the share
 * card was advertising a page title that appears nowhere on the site.
 */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/insights/` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/insights/`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_INSIGHTS],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [OG_INSIGHTS] },
};

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Insights', href: '/insights/' },
];

/**
 * The writing hub.
 *
 * ── What this replaces ─────────────────────────────────────────────────────
 *
 * This page used to assemble its own site: SiteHeader and SiteFooter rather
 * than the nav and footer every other route renders, a 1.5s preloader, an
 * effects layer, a full-viewport poster hero set in uppercase display type, a
 * ticker, and a listing built from a sticky filter bar plus a five-slide
 * carousel plus a grid of the leftovers. The docblock on
 * components/chrome/page.tsx already named this page and /about/ as the two
 * that disagreed with the rest of the site about all of it. /about/ was moved
 * across and this one was not.
 *
 * It now renders through `Page`, so the nav, the footer, the enquiry modal,
 * the `.yr-page` token scope and the `#main` skip target are the same objects
 * they are on every other interior route, and the type is the site's
 * mixed-case Manrope scale rather than the poster face.
 *
 * ── What went ──────────────────────────────────────────────────────────────
 *
 * The counters. "8 Articles / 9+ Years Exp. / 5 Topics" was two facts about
 * the archive and one about the author, set at display size directly above the
 * archive itself; the only count worth stating is the one the filter toolbar
 * reports, and that one is live rather than typed by hand.
 *
 * The carousel. Five of the eight articles were reachable only by operating an
 * arrow or a dot, on a page whose entire job is getting somebody into an
 * article.
 */
export default function Insights() {
  return (
    <Page crumbs={crumbs} schema={blogHubSchema(crumbs)} active="Insights">
      <PageHero
        photo="code"
        aside={
          <HeroCard title="The latest articles" note={`${ALL_WRITING.length} in all`} rows={ALL_WRITING.slice(0, 4).map((w) => ({ label: w.title, href: `/insights/${w.slug}/` }))} />
        }

        lines={['Commerce and AI,', 'written for the people', { text: 'making the decision.', accent: true }]}
        lede="Practical articles on Magento 2, Shopify, headless commerce, AWS, analytics and AI. Each one covers what to do, what to measure and what can go wrong."
      >
        <Btn href="#archive">Read the archive</Btn>
        <Btn href="/ecommerce-audit/" variant="ghost">
          Get this done on your store
        </Btn>
      </PageHero>

      {/* ── The archive ───────────────────────────────────────────
          Every article, newest first. The newest is the large tile. */}
      <Section id="archive" labelledBy="archive-title">
        <Shell>
          <div className="mb-head flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
            <Lines as="h2" id="archive-title" lines={['Everything,', { text: 'by subject.', accent: true }]} />
            <Rise delay={0.18} className="max-w-[420px]">
              <p className="m-0 font-manrope text-[15px] font-normal leading-[1.7] text-ink-secondary">
                {ALL_WRITING.length} articles, newest first. Filter them by subject.
              </p>
            </Rise>
          </div>
          <WritingList />
        </Shell>
      </Section>

      {/* ── Closing ───────────────────────────────────────────────
          The interior pages end by naming the next step. This one used to end
          on a newsletter signup, and there is no newsletter. */}
      <Section id="next" labelledBy="next-title" tall>
        <Shell>
          <Lines
            as="h2"
            id="next-title"
            lines={['Reading about it is', { text: 'not the same as knowing.', accent: true }]}
          />
          <Rise delay={0.28} className="mt-block">
            <p className="yr-lede max-w-[54ch]">
              These articles cover common problems. An audit looks at your own store and tells you which
              of them apply to it.
            </p>
          </Rise>
          <Rise delay={0.4} className="mt-block flex flex-wrap gap-3 sm:gap-4">
            <Btn href="/ecommerce-audit/">See what an audit covers</Btn>
            <Btn href="/contact/" variant="ghost">
              Describe the problem
            </Btn>
          </Rise>
        </Shell>
      </Section>
    </Page>
  );
}
