import type { Metadata } from 'next';
import {
  Beliefs,
  BigStores,
  FirstJobs,
  FourJobs,
  Hero,
  Knows,
  Lead,
  Now,
  Teaches,
  Studies,
} from '../../components/brand/about-sections';
import { ClosingPerson } from '../../components/chrome/closing-person';
import { Page } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines } from '../../components/homepage/motion';
import { Btn } from '../../components/homepage/primitives';
import { ABOUT_LEDE } from '../../lib/about';
import { ABOUT_DESCRIPTION, brandAboutSchema } from '../../lib/schema-brand';
import type { Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import { ROLE_LINE } from '../../lib/identity';
import '../about.css';

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about/' },
];

const title = `About Yuvraj Raulji | ${ROLE_LINE}`;

export const metadata: Metadata = {
  title,
  description: ABOUT_DESCRIPTION,
  /**
   * The semantic field this page should own: the person, and the disciplines
   * he is an authority in. Written as entities rather than as match types, and
   * every one of them is a subject the visible page actually discusses.
   */
  keywords: [
    'Yuvraj Raulji',
    'Senior Software Developer',
    'Senior eCommerce Developer',
    'technology partner',
    'digital transformation',
    'AI business strategy',
    'commerce architecture',
  ],
  alternates: { canonical: `${SITE_URL}/about/` },
  openGraph: {
    title,
    description: ABOUT_DESCRIPTION,
    url: `${SITE_URL}/about/`,
    siteName: 'Yuvraj Raulji',
    type: 'profile',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: ABOUT_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * About: one story, a photograph and a year at a time, then what I know and
 * what I believe.
 *
 * This is the page that should define the entity for search and answer engines,
 * so its ProfilePage graph carries the full Person node. It states no company,
 * directorship or ownership, in copy or in markup.
 */
export default function About() {
  return (
    <Page crumbs={crumbs} schema={brandAboutSchema(crumbs)} active="About" footerAsk={false}>
      <Hero lede={ABOUT_LEDE} />
      <Studies />
      <FirstJobs />
      <BigStores />
      <FourJobs />
      <Lead />
      <Now />
      <Knows />
      <Teaches />
      <Beliefs />
      <ClosingPerson
        id="contact"
        pose="polo"
        heading={
          <Lines as="h2" id="contact-title" lines={['That is me.', { text: 'What about you?', accent: true }]} />
        }
      >
        <p>Tell me what you sell and what is in your way. The first conversation is free.</p>
        <div className="cp-acts">
          <ContactButton>Start a project</ContactButton>
          <Btn href="/hire/" variant="ghost">
            How hiring me works
          </Btn>
        </div>
      </ClosingPerson>
    </Page>
  );
}
