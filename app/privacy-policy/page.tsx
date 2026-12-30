import type { Metadata } from 'next';
import { Page } from '../../components/chrome/page';
import { Rise } from '../../components/homepage/motion';
import { Section, Shell } from '../../components/homepage/primitives';
import { PRIVACY } from '../../lib/legal';
import { privacySchema, type Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import '../home.css';
import { ToneHero } from '../../components/platform/parts';
import '../platform.css';

/**
 * /privacy-policy/
 *
 * A prose page, so it is built from one measure rather than from a grid: the
 * clauses run down a single 68ch column, which is the width the rest of the
 * site sets long-form copy at. Nothing here reveals on scroll except the
 * clause blocks, and the hero does not animate at all.
 *
 * One H1 in the hero, one H2 per clause. The clause headings are the document
 * outline, so they are real headings rather than styled paragraphs: this is
 * the one page on the site a reader is likely to navigate with a screen
 * reader's heading list.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Privacy policy', href: PRIVACY.path },
];

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
  keywords: [PRIVACY.primaryKeyword, ...PRIVACY.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}${PRIVACY.path}` },
  openGraph: {
    title: PRIVACY.title,
    description: PRIVACY.description,
    url: `${SITE_URL}${PRIVACY.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PRIVACY.title,
    description: PRIVACY.description,
    images: [OG_IMAGE],
  },
};

export default function PrivacyPolicy() {
  return (
    <Page
      crumbs={crumbs}
      schema={privacySchema(crumbs)}
      scope="yr-paper pf pf--graphite"
    >
      <ToneHero lines={PRIVACY.h1} lede={PRIVACY.lede} photo="polo" foot={null} />

      <Section id="policy" labelledBy="policy-title">
        <Shell>
          {/* The date is the first thing on the page proper. A policy with no
              date does not tell a reader whether it describes the site they
              are looking at. */}
          <h2 id="policy-title" className="sr-only">
            Privacy policy clauses
          </h2>
          <Rise>
            <p className="m-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted">
              Last updated {PRIVACY.updated}
            </p>
          </Rise>

          <div className="mt-block">
            {PRIVACY.clauses.map((c, i) => (
              <Rise
                key={c.heading}
                delay={Math.min(i, 4) * 0.04}
                className="grid gap-x-12 border-t border-line py-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
              >
                <h3 className="m-0 font-manrope text-h3 font-semibold leading-[1.2] tracking-[-0.02em]">
                  {c.heading}
                </h3>
                <div className="max-w-[60ch] max-lg:mt-item [&>:first-child]:mt-0">
                {c.body.map((para) => (
                  <p
                    key={para}
                    className="m-0 mt-item break-words font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary"
                  >
                    {para}
                  </p>
                ))}
                {c.items ? (
                  <ul className="m-0 mt-item grid list-none gap-2.5 p-0">
                    {c.items.map((it) => (
                      <li
                        key={it}
                        className="flex gap-3.5 font-manrope text-[15px] font-normal leading-[1.6] text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[11px] h-px w-3 shrink-0 bg-accent/50"
                        />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                </div>
              </Rise>
            ))}
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
