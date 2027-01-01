import type { Metadata } from 'next';
import { MIGRATION } from '../../lib/migration';
import { migrationSchema, type Crumb } from '../../lib/schema';
import { OG_EXPERTISE, SITE_URL } from '../../lib/site';
import '../home.css';
import { Page } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines } from '../../components/homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../../components/homepage/primitives';
import {
  AnswerBand,
  AskBand,
  Head,
  Questions,
  ToneHero,
  WordCards,
  accentLast,
} from '../../components/platform/parts';
import { ProcessTabs } from '../../components/platform/platform-bands';
import '../platform.css';

/**
 * /magento-shopify-migration/
 *
 * Root level, not under either platform, because the page belongs to neither.
 * Filing it at /magento/shopify-migration/ would have made it a Magento page
 * arguing for leaving Magento, and the mirror problem under /shopify/.
 *
 * Section order, and the reason for it:
 *
 *   01 Hero            the H1 and the lede
 *   02 Direct answer   the extractable definition, first, because it is the
 *                      query this URL exists to own
 *   03 Toward Shopify  three signals
 *   04 Toward Magento  three signals, because a page that argues one way is a
 *                      sales page rather than an answer
 *   05 Stay put        the three reasons that look like platform problems and
 *                      are not. This is the section that makes the rest of the
 *                      page worth believing.
 *   06 What transfers  the part most quotes are vague about
 *   07 How it runs     six steps
 *   08 Boundary        where the delivery work actually lives
 *   09 FAQ             open text, matching the schema exactly
 *   10 Final CTA
 *
 * The boundary in section 08 is load-bearing. /shopify/migration/ and
 * /magento/migration/ own the delivery work on each side and both already rank
 * for their own terms; without an explicit hand-off this page becomes a third
 * competitor for queries they already answer.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Magento to Shopify migration', href: '/magento-shopify-migration/' },
];

export const metadata: Metadata = {
  title: MIGRATION.title,
  description: MIGRATION.description,
  keywords: [MIGRATION.primaryKeyword, ...MIGRATION.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}/magento-shopify-migration/` },
  openGraph: {
    title: MIGRATION.title,
    description: MIGRATION.description,
    url: `${SITE_URL}/magento-shopify-migration/`,
    siteName: 'Yuvraj Raulji',
    type: 'article',
    locale: 'en_US',
    images: [OG_EXPERTISE],
  },
  twitter: {
    card: 'summary_large_image',
    title: MIGRATION.title,
    description: MIGRATION.description,
    images: [OG_EXPERTISE],
  },
};

/** The signs for one platform, on that platform's own colour. */
function Signs({
  id,
  tone,
  lines,
  items,
}: {
  id: string;
  tone: 'green' | 'orange';
  lines: readonly string[];
  items: readonly { title: string; body: string }[];
}) {
  return (
    <div id={id} className={`pf--${tone}`}>
      <Lines as="h2" id={`${id}-title`} lines={accentLast(lines)} />
      <dl>
        {items.map((s) => (
          <div key={s.title}>
            <dt>{s.title}</dt>
            <dd>{s.body}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function MagentoShopifyMigration() {
  return (
    <Page
      crumbs={crumbs}
      schema={migrationSchema(crumbs, MIGRATION.faqs)}
      active="Expertise"
      scope="yr-paper pf pf--royal"
      footerAsk={false}
    >
      <ToneHero lines={MIGRATION.h1} lede={MIGRATION.lede} photo="glass">
        <ContactButton>{MIGRATION.cta}</ContactButton>
        <Btn href="#process" variant="ghost">
          How a move runs
        </Btn>
      </ToneHero>

      {/* The answer comes before the argument, so an answer engine finds a
          definition in the first passage after the h1. */}
      <AnswerBand
        lines={['When should a business', 'migrate from Magento to Shopify?']}
        answer={MIGRATION.quickAnswer.answer}
        title="Usually the right move for"
      >
        {MIGRATION.quickAnswer.bestFor.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </AnswerBand>

      <Section id="signs" labelledBy="to-shopify-title">
        <Shell>
          <div className="pf-duo">
            <Signs
              id="to-shopify"
              tone="green"
              lines={['Three signs that', 'Shopify fits better.']}
              items={MIGRATION.toShopify}
            />
            <Signs
              id="to-magento"
              tone="orange"
              lines={['Three signs that', 'Magento fits better.']}
              items={MIGRATION.toMagento}
            />
          </div>
        </Shell>
      </Section>

      <Section id="stay" labelledBy="stay-title" className="theme-band pf-deep">
        <Shell>
          <Head id="stay-title" lines={['Three problems a move', 'will not fix.']} />
          <WordCards items={MIGRATION.stayPut} />
        </Shell>
      </Section>

      <Section id="transfers" labelledBy="transfers-title">
        <Shell>
          <Head id="transfers-title" lines={['What moves,', 'and what needs care.']} />
          <WordCards light items={MIGRATION.transfers} />
        </Shell>
      </Section>

      <Section id="process" labelledBy="process-title">
        <Shell>
          <Head id="process-title" centre lines={['Six steps from', 'decision to launch.']} />
          <ProcessTabs steps={MIGRATION.steps} />
        </Shell>
      </Section>

      {/* This page owns the decision and the platform pages own the delivery.
          Saying so keeps the three from competing for the same queries. */}
      <Section id="boundary" labelledBy="boundary-title">
        <Shell>
          <Head
            id="boundary-title"
            lines={['Read more about', 'each platform.']}
            lede="When you know which way to go, these pages explain the work on each platform."
          />
          <ul className="pf-links">
            <li>
              <InlineLink href="/insights/magento-to-shopify-migration-cost/" lead>
                What a move to Shopify costs
              </InlineLink>
            </li>
            <li>
              <InlineLink href="/shopify/migration/" lead>
                Moving on to Shopify, in detail
              </InlineLink>
            </li>
            <li>
              <InlineLink href="/magento/migration/" lead>
                Moving on to Magento, in detail
              </InlineLink>
            </li>
            <li>
              <InlineLink href="/expertise/ecommerce-consulting/" lead>
                Deciding before either, with no platform in mind
              </InlineLink>
            </li>
          </ul>
        </Shell>
      </Section>

      <Questions id="faq" lines={['What people ask', 'before replatforming.']} faqs={MIGRATION.faqs} />

      <AskBand lines={MIGRATION.finalHeadline}>
        <p>
          Tell me what is going wrong and what it costs you. A 30-minute call is usually enough to
          see whether the platform is the problem.
        </p>
      </AskBand>
    </Page>
  );
}
