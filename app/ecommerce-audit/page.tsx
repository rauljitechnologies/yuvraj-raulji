import type { Metadata } from 'next';
import { AUDIT } from '../../lib/audit-offer';
import { auditSchema, type Crumb } from '../../lib/schema';
import { OG_EXPERTISE, SITE_URL } from '../../lib/site';
import '../home.css';
import { Page } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Btn, InlineLink, Section, Shell } from '../../components/homepage/primitives';
import {
  AnswerBand,
  AskBand,
  Head,
  Questions,
  ToneHero,
  WordCards,
} from '../../components/platform/parts';
import '../platform.css';

/**
 * /ecommerce-audit/
 *
 * The site's one purchasable thing.
 *
 * Everything else sells an engagement shape or a conversation. This sells a
 * defined piece of work with a written output, which is the offer the business
 * diagnosis found missing: a visitor could previously agree to give up thirty
 * minutes, and nothing else.
 *
 * Section order:
 *
 *   01 Hero          what it is, in the H1
 *   02 Direct answer what an audit includes, extractable
 *   03 What it covers six areas
 *   04 What arrives  the deliverables, because this is the part that makes it
 *                    a purchase rather than a meeting
 *   05 Not for       three disqualifiers
 *   06 FAQ
 *   07 Final CTA
 *
 * No price anywhere, deliberately. The offer is a recommendation; the number is
 * Yuvraj's commercial decision, and the copy is written so one can be added in
 * a single place without rewriting the page.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'eCommerce technical audit', href: '/ecommerce-audit/' },
];

export const metadata: Metadata = {
  title: AUDIT.title,
  description: AUDIT.description,
  keywords: [AUDIT.primaryKeyword, ...AUDIT.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}/ecommerce-audit/` },
  openGraph: {
    title: AUDIT.title,
    description: AUDIT.description,
    url: `${SITE_URL}/ecommerce-audit/`,
    siteName: 'Yuvraj Raulji',
    type: 'article',
    locale: 'en_US',
    images: [OG_EXPERTISE],
  },
  twitter: {
    card: 'summary_large_image',
    title: AUDIT.title,
    description: AUDIT.description,
    images: [OG_EXPERTISE],
  },
};

export default function EcommerceAudit() {
  return (
    <Page
      crumbs={crumbs}
      schema={auditSchema(crumbs, AUDIT.faqs)}
      active="Expertise"
      scope="yr-paper pf pf--bronze"
      footerAsk={false}
    >
      <ToneHero lines={AUDIT.h1} lede={AUDIT.lede} photo="olive">
        <ContactButton>{AUDIT.cta}</ContactButton>
        <Btn href="#deliverables" variant="ghost">
          What you get
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={['What does an eCommerce', 'technical audit include?']}
        answer={AUDIT.quickAnswer.answer}
        title="Usually commissioned when"
      >
        {AUDIT.quickAnswer.bestFor.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </AnswerBand>

      <Section id="covers" labelledBy="covers-title">
        <Shell>
          <Head
            id="covers-title"
            lines={['Six areas', 'I check.']}
            lede="Analytics is on the list because wrong numbers lead to wrong decisions."
          />
          <WordCards light items={AUDIT.covers} />
        </Shell>
      </Section>

      <Section id="deliverables" labelledBy="deliverables-title" className="theme-band pf-deep">
        <Shell>
          <Head id="deliverables-title" lines={['What you get', 'at the end.']}>
            <ContactButton>{AUDIT.cta}</ContactButton>
          </Head>
          <WordCards items={AUDIT.deliverables} />
        </Shell>
      </Section>

      <Section id="not" labelledBy="not-title">
        <Shell>
          <Head id="not-title" lines={['When you do not', 'need an audit.']} />
          <WordCards light items={AUDIT.notFor} />
          <ul className="pf-links pf-links--gap">
            <li>
              <InlineLink href="/expertise/ecommerce-consulting/" lead>
                What eCommerce consulting covers more broadly
              </InlineLink>
            </li>
            <li>
              <InlineLink href="/hire/" lead>
                How an ongoing engagement works
              </InlineLink>
            </li>
            <li>
              <InlineLink href="/magento-shopify-migration/" lead>
                If the question is specifically whether to replatform
              </InlineLink>
            </li>
            <li>
              <InlineLink href="/insights/magento-website-audit-checklist/" lead>
                Check a Magento store yourself first
              </InlineLink>
            </li>
          </ul>
        </Shell>
      </Section>

      <Questions id="faq" lines={['Questions about', 'the audit.']} faqs={AUDIT.faqs} />

      <AskBand lines={AUDIT.finalHeadline}>
        <p>
          Send me your store’s address, the platform and what is worrying you. I will tell you
          whether an audit is the right step.
        </p>
      </AskBand>
    </Page>
  );
}
