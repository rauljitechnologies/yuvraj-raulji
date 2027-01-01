import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { heroPhotoFor } from '../../../components/chrome/hero-photo';
import { PILLARS, PILLARS_BY_SLUG, pillarHref, type Pillar } from '../../../lib/expertise';
import { pillarSchema, type Crumb } from '../../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../../lib/site';
import '../../home.css';
import { FitCards, PostCards } from '../../../components/chrome/bands';
import { FaqBand, ReadNext } from '../../../components/chrome/home-sections';
import { Page } from '../../../components/chrome/page';
import type { PortraitName } from '../../../components/chrome/portrait-frame';
import { ContactButton } from '../../../components/homepage/contact-button';
import { Btn, InlineLink, Section, Shell } from '../../../components/homepage/primitives';
import { askPose } from '../../../components/chrome/portrait-frame';
import { AnswerBand, AskBand, Head, ToneHero } from '../../../components/platform/parts';
import {
  ProblemPicker,
  ProcessTabs,
  ProjectShowcase,
} from '../../../components/platform/platform-bands';
import '../../platform.css';

/**
 * Expertise pillar page.
 *
 * One route serves them all. The alternative was five near-identical page files,
 * which is five places for a section to go missing and five places to fix a
 * heading level.
 *
 * Page structure follows the brief's requirement for each expertise area in
 * order: what it means, problems solved, when a business needs it (and when it
 * does not), the approach, the stack, related case studies, related insights,
 * related expertise, questions, and a call to action. Everything below the hero
 * is content the pillar model supplies; nothing is generated to fill a slot.
 *
 * Heading levels: the H1 is the pillar name, every section opens an H2, and the
 * repeated items inside a section are H3. There is exactly one H1 per page and
 * no level is skipped.
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return PILLARS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = PILLARS_BY_SLUG[slug];
  if (!pillar) return {};

  const url = `${SITE_URL}${pillarHref(slug)}`;
  return {
    title: pillar.title,
    description: pillar.description,
    alternates: { canonical: url },
    openGraph: {
      title: pillar.title,
      description: pillar.description,
      url,
      siteName: 'Yuvraj Raulji',
      type: 'article',
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: pillar.title,
      description: pillar.description,
      images: [OG_IMAGE],
    },
  };
}

/* ── Section helpers ─────────────────────────────────────────────
   Local to this file because they encode this page's layout, not a
   sitewide pattern. A section head is the marker, the H2 and the
   optional supporting line, and it repeats eight times below.

   The shape is the homepage's: the heading and its supporting line share a
   baseline with the space between them doing the separating, rather than
   sitting in two halves of a split grid. The ordinal the marker used to draw
   is gone with the ordinals everywhere else. */

/* One mono label, used by every eyebrow inside a section below. */
const LOOK: Record<string, { tone: string; photo: PortraitName }> = {
  'ecommerce-consulting': { tone: 'royal', photo: 'suit' },
  'website-management': { tone: 'steel', photo: 'olive' },
  'ecommerce-management': { tone: 'purple', photo: 'laptop' },
};

export default async function PillarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pillar: Pillar | undefined = PILLARS_BY_SLUG[slug];
  if (!pillar) notFound();

  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: 'Expertise', href: '/expertise/' },
    { name: pillar.label, href: pillarHref(pillar.slug) },
  ];

  const look = LOOK[pillar.slug];

  return (
    <Page
      crumbs={crumbs}
      schema={pillarSchema(pillar, crumbs)}
      active="Expertise"
      scope={`yr-paper pf pf--${look.tone}`}
      footerAsk={false}
    >
      <ToneHero lines={pillar.h1} lede={pillar.lede} photo={look.photo}>
        <ContactButton>{pillar.cta}</ContactButton>
        <Btn href="#approach" variant="ghost">
          How I approach it
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={['What it', 'includes.']}
        answer={
          <>
            {pillar.what.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </>
        }
        title="What I work on"
      >
        {pillar.stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </AnswerBand>

      <Section id="problems" labelledBy="problems-title">
        <Shell>
          <Head
            id="problems-title"
            centre
            lines={['What I get', 'called about.']}
            lede="What people tell me, and what is usually behind it."
          />
          <ProblemPicker problems={pillar.problems} photo={heroPhotoFor(slug)} />
        </Shell>
      </Section>

      <Section id="signals" labelledBy="signals-title">
        <Shell>
          <Head id="signals-title" lines={['Signs that you', 'may need it.']} />
          <FitCards
            good={pillar.signals}
            twice={[pillar.wrong]}
            titles={['Signs it is time', 'And when it is the wrong call']}
          />
          <ul className="pf-links pf-links--gap">
            <li>
              <InlineLink href="/expertise/" lead>
                Every technology page also says when to choose something else
              </InlineLink>
            </li>
          </ul>
        </Shell>
      </Section>

      <Section id="approach" labelledBy="approach-title">
        <Shell>
          <Head id="approach-title" centre lines={['How I', 'work on it.']} />
          <ProcessTabs steps={pillar.approach} />
        </Shell>
      </Section>

      <Section id="cases" labelledBy="cases-title">
        <Shell>
          <Head
            id="cases-title"
            lines={['Where this', 'has been built.']}
            lede="Projects where I have done this kind of work."
          >
            <Btn href="/work/" variant="ghost">
              All case studies
            </Btn>
          </Head>
          <ProjectShowcase ids={pillar.cases} />
        </Shell>
      </Section>

      {/* FAQPage markup is built from this array, so all of it is in the HTML. */}
      <FaqBand about="this work" faqs={pillar.faqs} />

      <AskBand pose={askPose(look.photo)} lines={['Start with', 'the problem.']}>
        <p>
          Tell me what is happening and what you already run. We work out together whether this is
          the right piece of work, and if you do not need the project I will say so.
        </p>
      </AskBand>

      <Section id="related" labelledBy="more-title">
        <Shell>
          <Head
            id="more-title"
            lines={['More on', 'this subject.']}
            lede="These topics often come up together."
          />
          <ReadNext under="more-title" links={pillar.related} />
          <PostCards slugs={pillar.posts} />
        </Shell>
      </Section>
    </Page>
  );
}
