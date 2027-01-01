import type { Metadata } from 'next';
import { Page } from '../../components/chrome/page';
import { RemainingFaqs } from '../../components/relocated';
import { brandFaqSchema, FAQ_DESCRIPTION } from '../../lib/schema-brand';
import type { Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import { HeroStrip } from '../../components/chrome/hero-brief';
import { ToneHero } from '../../components/platform/parts';
import '../platform.css';

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'FAQ', href: '/faq/' },
];

const title = 'eCommerce Project FAQ: Before You Hire | Yuvraj Raulji';

export const metadata: Metadata = {
  title,
  description: FAQ_DESCRIPTION,
  keywords: [
    'ecommerce developer faq',
    'magento developer questions',
    'freelance developer pricing',
    'project scope and timelines',
    'yuvraj raulji faq',
  ],
  alternates: { canonical: `${SITE_URL}/faq/` },
  openGraph: {
    title,
    description: FAQ_DESCRIPTION,
    url: `${SITE_URL}/faq/`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: FAQ_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * FAQ.
 *
 * New in redesign v2. The homepage carried all fourteen questions in one
 * section; it carries six and this page carries the other eight.
 *
 * The split is a constant, not a judgement: `HOME_FAQ_COUNT` in
 * lib/homepage.ts, which the homepage section, this page's section, the
 * homepage's `FAQPage` node and this page's `FAQPage` node all slice against.
 * The two nodes therefore partition the fourteen questions exactly, so no
 * question is claimed by two pages and none by neither. The note on that
 * constant has the reasoning.
 */
export default function Faq() {
  return (
    <Page
      crumbs={crumbs}
      schema={brandFaqSchema(crumbs)}
      scope="yr-paper pf pf--blue"
    >
      <ToneHero
        lines={['Straight', 'answers.']}
        lede="Clear answers about platforms, AI, audits and consulting. The six most common questions are on the homepage. If yours is missing, send it to me."
        photo="olive"
        foot={<HeroStrip next={{ href: '/contact/', label: 'Ask your own question' }} />}
      />
      <RemainingFaqs />
    </Page>
  );
}
