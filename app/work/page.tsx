import type { Metadata } from 'next';
import { WorkCases } from '../../components/brand/work-cases';
import { Page } from '../../components/chrome/page';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, Section, Shell } from '../../components/homepage/primitives';
import { WORK_NOTE } from '../../lib/brand';
import { brandWorkSchema, WORK_DESCRIPTION } from '../../lib/schema-brand';
import type { Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import { HeroStrip } from '../../components/chrome/hero-brief';
import { AskBand, ToneHero } from '../../components/platform/parts';
import '../platform.css';

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Work', href: '/work/' },
];

/* Section 25, verbatim. */
const title = 'Yuvraj Raulji | eCommerce and Technology Work';

export const metadata: Metadata = {
  title,
  description: WORK_DESCRIPTION,
  keywords: [
    'eCommerce projects',
    'Shopify projects',
    'Magento projects',
    'headless commerce',
    'B2B commerce platform',
    'digital transformation',
    'AI commerce',
  ],
  alternates: { canonical: `${SITE_URL}/work/` },
  openGraph: {
    title,
    description: WORK_DESCRIPTION,
    url: `${SITE_URL}/work/`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title, description: WORK_DESCRIPTION, images: [OG_IMAGE] },
};

const STORES = [
  { file: 'modern-fabrics', name: 'Modern Fabrics' },
  { file: 'powerlook', name: 'Powerlook' },
  { file: 'regal', name: 'Regal' },
] as const;

/**
 * Selected work.
 *
 * Six engagements as cards, in the homepage's card language. What each card
 * shows is bounded by what the record supports: challenge, approach and
 * technology on all six, and an outcome on the one engagement that has a
 * published measured result.
 *
 * Nothing on this page links out to a third-party case-study write-up any
 * more. The full record is here, which is what the personal site should carry;
 * routing a reader off-site at the moment they are most interested was costing
 * the page its own conclusion.
 */
export default function WorkPage() {
  return (
    <Page
      crumbs={crumbs}
      schema={brandWorkSchema(crumbs)}
      active="Work"
      scope="yr-paper pf pf--purple"
      footerAsk={false}
    >
      <ToneHero
        lines={['Digital commerce,', 'technology and', 'transformation.']}
        lede="Six case studies, with the business problem, what I built and the decisions behind each one."
        photo="dusk"
        foot={<HeroStrip next={{ href: '/how-we-work/', label: 'See how I work' }} />}
      >
        <Btn href="#cases">See the six</Btn>
        <Btn href="/about/" variant="ghost">
          How I approach a build
        </Btn>
      </ToneHero>

      <Section id="cases" labelledBy="cases-title">
        <Shell>
          <div className="mb-head">
            <Lines as="h2" id="cases-title" lines={['Real work.', 'Real systems.']} />
          </div>
          <WorkCases />
        </Shell>
      </Section>

      <Section id="stores" labelledBy="stores-title">
        <Shell>
          <div className="mb-head">
            <Lines as="h2" id="stores-title" lines={['Stores I have', { text: 'worked on.', accent: true }]} />
          </div>
          <ul className="mz-screens">
            {STORES.map((s) => (
              <li key={s.file}>
                <img
                  src={`/assets/home/screen-${s.file}-1200.webp`}
                  srcSet={`/assets/home/screen-${s.file}-640.webp 640w, /assets/home/screen-${s.file}-1200.webp 1200w`}
                  sizes="(max-width: 767px) 92vw, 440px"
                  alt={`The ${s.name} online store`}
                  width={1200}
                  height={615}
                  loading="lazy"
                  decoding="async"
                />
                <b>{s.name}</b>
              </li>
            ))}
          </ul>
        </Shell>
      </Section>

      {/* ── What is not here, said out loud ─────────────────────────
          The homepage's section header, which is a heading and its supporting
          paragraph on one baseline with the space between them doing the
          separating, rather than two halves of a split grid. */}
      <Section id="note" labelledBy="note-title">
        <Shell>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-10">
            <Lines as="h2" id="note-title" lines={WORK_NOTE.headline} />
            <Rise delay={0.18} className="max-w-[460px]">
              <p className="m-0 font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                {WORK_NOTE.body}
              </p>
              <p className="m-0 mt-6 font-manrope text-[15px] font-normal leading-[1.7] text-ink-secondary">
                {WORK_NOTE.note}
              </p>
            </Rise>
          </div>
        </Shell>
      </Section>

      <AskBand lines={['Have a', 'similar problem?']}>
        <p>
          Tell me about the problem and what it costs you. A 30-minute call is usually enough to
          find the next step, and I will tell you if you do not need a project.
        </p>
      </AskBand>
    </Page>
  );
}
