import type { Metadata } from 'next';
import { PRICING } from '../../lib/pricing';
import { Page, PageHero } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines, Rise, type DisplayLine } from '../../components/homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../../components/homepage/primitives';
import { HIRE, TECH_HIRE } from '../../lib/hire';
import { NumberWord } from '../../lib/numbers';
import { hireSchema, type Crumb } from '../../lib/schema';
import { OG_HIRE, SITE_URL } from '../../lib/site';
import { TECHNOLOGIES_BY_SLUG, techHref } from '../../lib/technology';
import '../home.css';
import { Check } from 'lucide-react';
import { ProcessBand, ServicePanel } from '../../components/chrome/bands';
import { AccordionBand } from '../../components/chrome/home-sections';
import { Points } from '../../components/chrome/person';
import { StudioPortrait } from '../../components/chrome/portrait-frame';
import { HeroCard } from '../../components/chrome/hero-brief';

import { ClosingPerson } from '../../components/chrome/closing-person';
import { PhotoCards, type PhotoName } from '../../components/chrome/person';

const MODEL_PHOTOS: readonly PhotoName[] = ['compass', 'plan', 'lighthouse'];

/**
 * /hire/
 *
 * The common engagement page, sitting under the nine per-technology hire
 * sections that link up to it.
 *
 * Section order, and the one unusual choice in it:
 *
 *   01 Hero          the H1, the lede, the consultation call to action
 *   02 Direct answer the extractable definition of how this works
 *   03 What this is not
 *   04 Three models  advisory, defined work, ongoing
 *   05 How it starts the four steps
 *   06 The facts     what is actually verifiable, and nothing more
 *   07 Platforms     the technologies, each with its own hire section
 *   08 FAQ           open text, because the schema has to match it
 *   09 Final CTA
 *
 * Section 03 is unusual and is the point of the page. A reader who needs a
 * staffing supplier should disqualify themselves here rather than on a call,
 * and a reader who specifically wants one person rather than a rotating team is
 * being told they are in the right place. Both are served by the same block,
 * which is why it sits third rather than being buried near the FAQ.
 *
 * Paper ground, matching the technology and service pages this links between.
 *
 * One H1 in the hero, every section opens an H2, repeated items are H3.
 */

export const metadata: Metadata = {
  title: HIRE.title,
  description: HIRE.description,
  keywords: [HIRE.primaryKeyword, ...HIRE.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}${HIRE.path}` },
  openGraph: {
    title: HIRE.title,
    description: HIRE.description,
    url: `${SITE_URL}${HIRE.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'profile',
    locale: 'en_US',
    images: [OG_HIRE],
  },
  twitter: {
    card: 'summary_large_image',
    title: HIRE.title,
    description: HIRE.description,
    images: [OG_HIRE],
  },
};

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Hire', href: HIRE.path },
];

const accentLastLine = (lines: readonly string[]): readonly DisplayLine[] =>
  lines.map((text, i) => (i === lines.length - 1 ? { text, accent: true } : text));

const BODY = 'font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary';

function Head({
  id,
  lines,
  lede,
}: {
  id: string;
  lines: readonly string[];
  lede?: string;
}) {
  return (
    <>
      <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
        <Lines as="h2" id={id} lines={accentLastLine(lines)} />
        {lede ? (
          <Rise delay={0.18}>
            <p className={`m-0 max-w-[520px] ${BODY}`}>{lede}</p>
          </Rise>
        ) : null}
      </div>
    </>
  );
}

export default function Hire() {
  /* The technologies, resolved through their hire sections so this list
     and those sections cannot describe a different set of platforms. The
     count below is read off the result for the same reason. */
  const platforms = Object.values(TECH_HIRE)
    .map((h) => ({ hire: h, tech: TECHNOLOGIES_BY_SLUG[h.slug] }))
    .filter((p) => Boolean(p.tech));

  return (
    <Page crumbs={crumbs} schema={hireSchema(crumbs)} active="Hire" scope="yr-paper" footerAsk={false}>
      {/* ── 01 Hero ─────────────────────────────────────────────── */}
      <PageHero
        photo="bench"
        lines={accentLastLine(HIRE.h1)}
        lede={HIRE.lede}
        /* The executive brief: four facts a buyer can take in before deciding
           whether to read the page. The rate is read from lib/pricing.ts, so
           it cannot differ from the pricing page. */
        aside={
          <HeroCard
            title="Direct answer"
            note="IST · GMT+5:30"
            body={
              <p className="m-0">
                I plan the work, build it and check the results after launch. <b>You deal with one
                person</b> from start to finish.
              </p>
            }
            rows={[
              { label: 'Experience', value: '9+ years' },
              { label: 'You work with', value: 'Me, directly', accent: true },
              { label: 'Working hours', value: 'India (IST)' },
              { label: 'Hourly from', value: PRICING.hourly.tiers[0].display, accent: true },
            ]}
          />
        }
      >
        <ContactButton>{HIRE.cta}</ContactButton>
        <Btn href="#models" variant="ghost">
          See how it works
        </Btn>
      </PageHero>

      {/* ── 02 Direct answer ────────────────────────────────────── */}
      <Section id="what" labelledBy="what-title">
        <Shell>
          <div className="ps-split">
            <div className="ps-stay">
              <StudioPortrait pose="glass" />
            </div>
            <div>
              <Head id="what-title" lines={[HIRE.quickAnswer.question]} />
              <p className="m-0 max-w-[62ch] font-heading text-h4 font-medium leading-[1.5] text-ink">
                {HIRE.quickAnswer.answer}
              </p>
              <h3 className="m-0 mb-4 mt-12 font-heading text-h4 font-semibold text-ink">
                Worth a conversation when
              </h3>
              <ul className="bd-checks">
                {HIRE.quickAnswer.bestFor.map((b) => (
                  <li key={b}>
                    <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Shell>
      </Section>

      {/* ── 03 What this is not ─────────────────────────────────────
          Third, not last. The wrong-fit reader should leave here rather than
          after a call, and the right-fit reader is being told the thing they
          were hoping was true. */}
      <Section id="not" labelledBy="not-title" className="theme-band yr-night">
        <Shell>
          <Head id="not-title" lines={HIRE.notThis.headline} />
          <p className="m-0 max-w-[60ch] font-heading text-h4 font-medium leading-[1.5] text-ink">
            {HIRE.notThis.body}
          </p>
          <Points items={HIRE.notThis.points} columns={3} />
        </Shell>
      </Section>

      {/* ── 04 The three models ─────────────────────────────────── */}
      <Section id="models" labelledBy="models-title">
        <Shell>
          <Head
            id="models-title"
            lines={['Three ways', 'to work together.']}
            lede="You do not have to choose now. We work out which one fits on the first call."
          />
          <PhotoCards
            items={HIRE.models.map((m, i) => ({
              title: m.name,
              body: `${m.summary} ${m.body}`,
              photo: MODEL_PHOTOS[i],
              more: (
                <>
                  <p className="font-semibold">
                    <b>It fits when</b>
                  </p>
                  <ul className="bd-checks">
                    {m.fitsWhen.map((f) => (
                      <li key={f}>
                        <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </>
              ),
            }))}
          />
        </Shell>
      </Section>

      {/* ── 05 How it starts ────────────────────────────────────── */}
      <Section id="process" labelledBy="process-title">
        <Shell>
          <ProcessBand
            heading={<Lines as="h2" id="process-title" lines={accentLastLine(['Start with', 'the problem.'])} />}
            lede="Tell me what is going wrong. We can choose the technology later."
            photo="meeting"
            steps={HIRE.process}
          />
        </Shell>
      </Section>

      {/* ── 06 The facts ────────────────────────────────────────────
          Four things that are actually verifiable. No rates, no availability,
          no client count and no country list, because the record supports none
          of those and a hiring page is the easiest place to start inventing. */}
      <Section id="facts" labelledBy="facts-title">
        <Shell>
          <Head id="facts-title" lines={['Direct access.', 'Senior expertise.']} />
          <Points items={HIRE.facts.map((f) => ({ title: f.label, body: f.body }))} columns={4} />
        </Shell>
      </Section>

      {/* ── 07 Platforms ────────────────────────────────────────────
          The technologies, each linking to its own hire section rather
          than to the top of the page, so the reader lands on the platform
          argument they were looking for. */}
      <Section id="platforms" labelledBy="platforms-title">
        <Shell>
          <Head
            id="platforms-title"
            lines={['Platforms I', 'work with.']}
            lede={`${NumberWord(platforms.length)} areas I work in. If you need something else, I will tell you on the first call.`}
          />
          <ServicePanel
            title="Where I can help"
            photo="toolkit"
            items={platforms.map(({ hire, tech }) => ({
              href: `${techHref(hire.slug)}#hire`,
              label: `Hire ${tech.name} expertise`,
              body: hire.usuallyMeans,
            }))}
          />
        </Shell>
      </Section>

      {/* ── 08 FAQ ──────────────────────────────────────────────────
          Open text, matching the FAQPage markup lib/schema.ts builds from the
          same array. */}
      <AccordionBand
        id="questions"
        lines={['What people ask', 'before the first call.']}
        lede="If yours is not here, send it to me. The first conversation is free."
        ask="Not on the list? Ask me."
        items={HIRE.faqs.map((f) => ({ title: f.q, body: f.a }))}
      />

      {/* ── 09 Final CTA ────────────────────────────────────────── */}
      <ClosingPerson
        id="next"
        pose="arms"
        heading={<Lines as="h2" id="next-title" lines={accentLastLine(HIRE.finalHeadline)} />}
      >
        <p>
          Tell me what is happening, what it costs you and what you have tried. A 30-minute call is
          usually enough to see what to do next, even if that turns out to be nothing.
        </p>
        <div className="cp-acts">
          <ContactButton>{HIRE.cta}</ContactButton>
          <Btn href="/work/" variant="ghost">
            See the work first
          </Btn>
        </div>
        {/* The smaller first step, and the one audience this page does not serve. */}
        <p>
          Want to start with something smaller?{' '}
          <InlineLink href="/ecommerce-audit/">Start with a technical audit</InlineLink>, which has a
          fixed scope and gives you a written report. Do you work at an agency?{' '}
          <InlineLink href="/agencies/">See the page for agencies</InlineLink>, which explains how I
          work under your brand.
        </p>
      </ClosingPerson>
    </Page>
  );
}
