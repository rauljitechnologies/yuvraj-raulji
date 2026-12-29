import type { Metadata } from 'next';
import { HeroCard } from '../../components/chrome/hero-brief';
import { AI_TRACKS } from '../../lib/homepage';
import { Page, PageHero } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, Section, Shell } from '../../components/homepage/primitives';
import { AiTracks, OperationsProblems } from '../../components/relocated';
import { AI_DESCRIPTION, brandAiSchema } from '../../lib/schema-brand';
import type { Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'AI & automation', href: '/ai/' },
];

const title = 'AI & Automation | Yuvraj Raulji';

export const metadata: Metadata = {
  title,
  description: AI_DESCRIPTION,
  keywords: [
    'ai automation consultant',
    'llm application development',
    'retrieval augmented generation',
    'ai agents development',
    'workflow automation',
    'ai search',
    'generative engine optimization',
  ],
  alternates: { canonical: `${SITE_URL}/ai/` },
  openGraph: {
    title,
    description: AI_DESCRIPTION,
    url: `${SITE_URL}/ai/`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: AI_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * AI and automation.
 *
 * New in redesign v2, and the destination for the homepage's AI section.
 *
 * ── Why a new route when /ai-commerce/, /ai-automation/ and /ai-search/
 *    already exist ──────────────────────────────────────────────────────
 *
 * Those three are entity pages, each owning one query and one slice of the
 * subject: AI in a commerce context, workflow automation, and search that
 * reads intent. None of them is the top of the subject, so the eight tracks
 * the homepage carried had no page to move to that would not have buried
 * them under a narrower argument.
 *
 * This page is the hub over the three. It carries the eight tracks and the
 * three operational problems, and links down to each of the specific pages
 * rather than restating them, so it takes no ground from any of them.
 */
export default function Ai() {
  return (
    <Page crumbs={crumbs} schema={brandAiSchema(crumbs)}>
      <PageHero
        photo="robot"
        aside={
          <HeroCard title="Where I work with AI" rows={AI_TRACKS.slice(0, 5).map((t) => ({ label: t.name, href: t.href }))} />
        }

        lines={['Practical AI', { text: 'for online stores.', accent: true }]}
        lede="AI automation, search, agents and content tools for eCommerce teams. This page shows the eight areas I work in, and each one links to a page with the details."
      />
      <AiTracks />
      <OperationsProblems />
      <Section id="next" labelledBy="next-title">
        <Shell>
          <div className="grid gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.1fr]">
            <Lines
              as="h2"
              id="next-title"
              lines={['Not sure AI is', { text: 'the right tool?', accent: true }]}
            />
            <Rise delay={0.12}>
              <p className="m-0 max-w-measure-md font-body text-body text-ink-secondary">
                Tell me about the process and what it costs you. If a simpler fix will do the job, I
                will say so.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <ContactButton>Discuss your project</ContactButton>
                <Btn href="/services/" variant="ghost">
                  All services
                </Btn>
              </div>
            </Rise>
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
