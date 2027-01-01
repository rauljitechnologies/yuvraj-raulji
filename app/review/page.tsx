import type { Metadata } from 'next';
import { Page } from '../../components/chrome/page';
import { ReviewForm } from '../../components/forms/review-form';
import { Btn, Section, Shell } from '../../components/homepage/primitives';
import { ToneHero } from '../../components/platform/parts';
import { SITE_URL } from '../../lib/site';
import '../home.css';
import '../platform.css';
import './review.css';

/**
 * /review/ : the page Yuvraj sends to a past client.
 *
 * It is for people who have the link. No page links to it, it is not in the
 * sitemap, and it asks search engines not to list it. Nothing sent from here
 * appears on the site by itself: see lib/testimonials.ts.
 */
const title = 'Leave a review | Yuvraj Raulji';
const description = 'A short form for clients who have worked with Yuvraj Raulji.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/review/` },
  robots: { index: false, follow: false },
};

export default function ReviewPage() {
  return (
    <Page
      schema={{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: `${SITE_URL}/review/` }}
      scope="yr-paper pf pf--steel"
      footerAsk={false}
    >
      <ToneHero
        lines={['How was it', { text: 'to work with me?', accent: true }]}
        lede="If we have worked together, please tell me how it went. It takes about two minutes, and you choose how your name is shown."
        photo="polo-name"
        foot={null}
      >
        <Btn href="#write">Write my review</Btn>
      </ToneHero>
      <Section id="write" labelledBy="write-title" className="rvw-band">
        <Shell>
          <h2 id="write-title" className="sr-only">
            Write your review
          </h2>
          <ReviewForm />
        </Shell>
      </Section>
    </Page>
  );
}
