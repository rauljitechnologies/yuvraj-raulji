import { X } from 'lucide-react';
import type { Metadata } from 'next';
import { partnerSchema, type Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import { PARTNER } from '../../lib/technology-partner';
import { Page } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { CompareTable } from '../../components/chrome/bands';
import { Btn, InlineLink, Section, Shell } from '../../components/homepage/primitives';
import {
  AnswerBand,
  AskBand,
  Head,
  LineCards,
  Questions,
  ToneHero,
  halves,
} from '../../components/platform/parts';
import { ProcessTabs } from '../../components/platform/platform-bands';
import '../platform.css';

/**
 * /technology-partner/. The reasoning for the page, and how it stays off the
 * queries /hire/, /how-we-work/ and /agencies/ own, is in
 * lib/technology-partner.ts.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: PARTNER.label, href: PARTNER.path },
];

export const metadata: Metadata = {
  title: PARTNER.title,
  description: PARTNER.description,
  alternates: { canonical: `${SITE_URL}${PARTNER.path}` },
  openGraph: {
    title: PARTNER.title,
    description: PARTNER.description,
    url: `${SITE_URL}${PARTNER.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PARTNER.title,
    description: PARTNER.description,
    images: [OG_IMAGE],
  },
};

export default function TechnologyPartnerPage() {
  return (
    <Page
      crumbs={crumbs}
      schema={partnerSchema(crumbs)}
      scope="yr-paper pf pf--indigo"
      footerAsk={false}
    >
      <ToneHero lines={PARTNER.h1} lede={PARTNER.lede} photo="dusk">
        <ContactButton>Book a 30-minute consultation</ContactButton>
        <Btn href="/work/" variant="ghost">
          Explore related work
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={halves(PARTNER.definition.question)}
        answer={PARTNER.definition.answer}
        title="Four moments when it earns its place"
      >
        {PARTNER.duties.map((d) => (
          <li key={d.name}>
            <span>
              <b>{d.name}</b>
              {d.body}
            </span>
          </li>
        ))}
      </AnswerBand>

      <Section id="compare" labelledBy="compare-title">
        <Shell>
          <Head id="compare-title" centre lines={['Partner, agency,', 'freelancer or hire?']} />
          <CompareTable
            caption="A technology partner compared with the other ways to get the work done"
            first="Compare"
            columns={PARTNER.compare.columns.slice(1)}
            rows={PARTNER.compare.rows.map(([head, ...cells]) => ({ head, cells }))}
            lead
          />
          <ul className="pf-links pf-links--gap">
            <li>
              <InlineLink href="/how-we-work/" lead>
                The engagement models, and how each one is structured
              </InlineLink>
            </li>
          </ul>
        </Shell>
      </Section>

      <Section id="first-month" labelledBy="month-title">
        <Shell>
          <Head id="month-title" centre lines={['What the first month', 'looks like.']} />
          <ProcessTabs steps={PARTNER.month} />
        </Shell>
      </Section>

      <Section id="not-for" labelledBy="not-title" className="theme-band pf-deep">
        <Shell>
          <Head id="not-title" lines={['When I am', 'the wrong choice.']} />
          <LineCards items={PARTNER.notFor} icon={X} />
        </Shell>
      </Section>

      <Questions lines={['Asked before', 'the first call.']} faqs={PARTNER.faqs} />

      <AskBand id="start" lines={PARTNER.finalHeadline}>
        <p>
          Tell me what you are deciding and what is making it difficult. More about{' '}
          <InlineLink href="/about/">how I think and where I have worked</InlineLink>, or the{' '}
          <InlineLink href="/expertise/ecommerce-consulting/">eCommerce strategy work</InlineLink> if
          you want the consulting on its own.
        </p>
      </AskBand>
    </Page>
  );
}
