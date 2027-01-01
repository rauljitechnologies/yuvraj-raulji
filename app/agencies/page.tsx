import type { Metadata } from 'next';
import { AGENCIES } from '../../lib/agencies';
import { MORE_AREAS } from '../../lib/hire';
import { agenciesSchema, type Crumb } from '../../lib/schema';
import { OG_EXPERTISE, SITE_URL } from '../../lib/site';
import '../home.css';
import { Page } from '../../components/chrome/page';
import { ServicePanel } from '../../components/chrome/bands';
import { ContactButton } from '../../components/homepage/contact-button';
import { Btn, Section, Shell } from '../../components/homepage/primitives';
import {
  AnswerBand,
  AskBand,
  Head,
  Questions,
  ToneHero,
  WordCards,
} from '../../components/platform/parts';
import { ProcessTabs } from '../../components/platform/platform-bands';
import '../platform.css';

/**
 * /agencies/
 *
 * The one page on the site whose buyer is not the end client.
 *
 * Section order, and the reason the second one is where it is:
 *
 *   01 Hero          the promise, which is that the client stays theirs
 *   02 Commitments   the four written commitments, immediately
 *   03 Direct answer what a technical partner actually is
 *   04 What I take on
 *   05 What this is not
 *   06 How it works  four steps
 *   07 Platforms     linking into the existing technology pages
 *   08 FAQ
 *   09 Final CTA
 *
 * Section 02 sits above the explanation of the service, which is unusual, and
 * it is the point of the page. Every agency evaluating a technical partner is
 * asking whether that partner will take their client. Nothing below is read
 * properly until that is answered, so it is answered before anything is asked
 * of the reader.
 *
 * Section 05 exists for the same reason it exists on /hire/: an agency that
 * needs volume templating should disqualify itself here rather than three
 * weeks into a badly matched engagement.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'For agencies', href: '/agencies/' },
];

export const metadata: Metadata = {
  title: AGENCIES.title,
  description: AGENCIES.description,
  keywords: [AGENCIES.primaryKeyword, ...AGENCIES.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}/agencies/` },
  openGraph: {
    title: AGENCIES.title,
    description: AGENCIES.description,
    url: `${SITE_URL}/agencies/`,
    siteName: 'Yuvraj Raulji',
    type: 'article',
    locale: 'en_US',
    images: [OG_EXPERTISE],
  },
  twitter: {
    card: 'summary_large_image',
    title: AGENCIES.title,
    description: AGENCIES.description,
    images: [OG_EXPERTISE],
  },
};

const PLATFORMS = [
  {
    href: '/magento/',
    label: 'Magento 2 and Adobe Commerce',
    body: 'Large catalogues, several stores, B2B approvals, speed and upgrades.',
  },
  {
    href: '/shopify/',
    label: 'Shopify and Shopify Plus',
    body: 'Themes, checkout, speed and integrations, with fewer apps.',
  },
  {
    href: '/woocommerce/',
    label: 'WooCommerce',
    body: 'Custom themes and plugins, checkout changes and speed.',
  },
  {
    href: '/wordpress/',
    label: 'WordPress',
    body: 'Themes, plugins, security and hosting on AWS.',
  },
  {
    href: '/headless-commerce/',
    label: 'Headless commerce',
    body: 'A separate storefront on Magento or Shopify, when your client needs one.',
  },
  {
    href: '/nextjs/',
    label: 'Next.js',
    body: 'Fast storefronts and web applications with React.',
  },
  {
    href: '/ai-automation/',
    label: 'AI automation',
    body: 'Repeated work moved to n8n and connected tools, with AI only where it helps.',
  },
  {
    href: '/ai-search/',
    label: 'AI search',
    body: 'Product search that understands meaning, and content AI tools can quote.',
  },
  ...MORE_AREAS.map((a) => ({ href: a.href, label: a.name, body: a.body })),
];

export default function Agencies() {
  return (
    <Page
      crumbs={crumbs}
      schema={agenciesSchema(crumbs, AGENCIES.faqs)}
      active="Hire"
      scope="yr-paper pf pf--teal"
      footerAsk={false}
    >
      <ToneHero lines={AGENCIES.h1} lede={AGENCIES.lede} photo="glass">
        <ContactButton>{AGENCIES.cta}</ContactButton>
        <Btn href="/hire/" variant="ghost">
          How engagements work
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={['What does a technical', 'commerce partner do?']}
        answer={AGENCIES.quickAnswer.answer}
        title="Usually brought in for"
      >
        {AGENCIES.quickAnswer.bestFor.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </AnswerBand>

      <Section id="commitments" labelledBy="commitments-title">
        <Shell>
          <Head id="commitments-title" lines={['Four promises', 'to your agency.']} />
          <WordCards light items={AGENCIES.commitments} />
        </Shell>
      </Section>

      <Section id="scope" labelledBy="scope-title" className="theme-band pf-deep">
        <Shell>
          <Head id="scope-title" lines={['The technical work', 'I can take on.']}>
            <Btn href="/work/" variant="ghost">
              See the technical work
            </Btn>
          </Head>
          <WordCards items={AGENCIES.takesOn} />
        </Shell>
      </Section>

      <Section id="process" labelledBy="process-title">
        <Shell>
          <Head id="process-title" centre lines={['Four steps from', 'first call to delivery.']} />
          <ProcessTabs steps={AGENCIES.howItWorks} />
        </Shell>
      </Section>

      <Section id="platforms" labelledBy="platforms-title">
        <Shell>
          <Head
            id="platforms-title"
            lines={['Platforms I', 'work with.']}
            lede="Use me for one of these or for several on the same project."
          />
          <ServicePanel title="Where I can help your team" photo="toolkit" items={PLATFORMS} />
        </Shell>
      </Section>

      <Section id="not" labelledBy="not-title">
        <Shell>
          <Head id="not-title" lines={['When someone else', 'is a better choice.']} />
          <WordCards light items={AGENCIES.notFor} />
        </Shell>
      </Section>

      <Questions id="faq" lines={['What agencies ask', 'before the first project.']} faqs={AGENCIES.faqs} />

      <AskBand lines={AGENCIES.finalHeadline}>
        <p>
          Tell me the platform, what you have promised your client and what you are unsure about. If
          I am not the right person, I will say so on the first call.
        </p>
      </AskBand>
    </Page>
  );
}
