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
import { HeroBrief } from '../../components/chrome/hero-brief';
import { StepCard } from '../../components/chrome/step-card';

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

const LABEL =
  'm-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted';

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
    <Page crumbs={crumbs} schema={hireSchema(crumbs)} active="Hire" scope="yr-paper">
      {/* ── 01 Hero ─────────────────────────────────────────────── */}
      <PageHero
        photo="meeting"
        lines={accentLastLine(HIRE.h1)}
        lede={HIRE.lede}
        /* The executive brief: four facts a buyer can take in before deciding
           whether to read the page. The rate is read from lib/pricing.ts, so
           it cannot differ from the pricing page. */
        aside={
          <HeroBrief
            label="Direct answer"
            note="IST · GMT+5:30"
            body={
              <p className="m-0">
                I plan the work, build it and check the results after launch. <b>You deal with one
                person</b> from start to finish.
              </p>
            }
            tiles={[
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
              <StudioPortrait />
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
          {/* The supplied design draws this exact section as three pill-
              badged cards with the last one inverted, and that is what this
              is now.

              ── The one thing NOT taken from it ────────────────────────

              Its middle card carries a crimson rule and a "MOST COMMON"
              tag. There is no record of which of these three is most
              common, and a coloured edge is a claim whether or not a word
              is printed next to it, so no card is marked here. The
              inversion stays, because that one is not a claim: 03 is the
              ongoing arrangement, and every dark card on this site marks
              the thing that does not end. */}
          <ol className="m-0 grid list-none gap-card p-0 lg:grid-cols-3">
            {HIRE.models.map((m, i) => (
              <Rise key={m.num} as="li" delay={Math.min(i, 3) * 0.07} className="flex">
                <StepCard
                  title={m.name}
                  tone={i === HIRE.models.length - 1 ? 'inverted' : 'default'}
                >
                  <p className="m-0 max-w-[40ch] font-medium text-ink/85">{m.summary}</p>
                  <p className="m-0 mt-item max-w-[46ch]">{m.body}</p>

                  <p className={`${LABEL} mt-grid mb-3 block`}>Fits when</p>
                  <ul className="m-0 grid list-none gap-2.5 p-0">
                    {m.fitsWhen.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] leading-[1.55]">
                        <span
                          aria-hidden="true"
                          className="mt-[10px] h-px w-2.5 shrink-0 bg-accent/60"
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </StepCard>
              </Rise>
            ))}
          </ol>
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
        items={HIRE.faqs.map((f) => ({ title: f.q, body: f.a }))}
      />

      {/* ── 09 Final CTA ────────────────────────────────────────── */}
      <Section id="next" labelledBy="next-title" tall>
        <Shell>
          <Lines as="h2" id="next-title" lines={accentLastLine(HIRE.finalHeadline)} />
          <Rise delay={0.16} className="mt-block max-w-[62ch]">
            <p className={`m-0 ${BODY}`}>
              Tell me what is happening, what it costs you and what you have tried. A 30-minute call is
              usually enough to see what to do next, even if that turns out to be nothing.
            </p>
          </Rise>
          {/* The one audience /hire/ does not serve. An agency reading this page
              is reading the wrong one, and saying so is cheaper than letting
              them self-select out of the site entirely. */}
          {/* The smaller first step. Most people arriving here are not ready to
              commit to an engagement, and an audit is the version of this that
              produces something they keep whether or not anything follows. */}
          <Rise delay={0.18} className="mt-block">
            <p className={`m-0 max-w-[62ch] ${BODY}`}>
              Want to start with something smaller?{' '}
              <InlineLink href="/ecommerce-audit/">Start with a technical audit</InlineLink>, which
              has a fixed scope and gives you a written report.
            </p>
          </Rise>
          <Rise delay={0.2} className="mt-block">
            <p className={`m-0 max-w-[62ch] ${BODY}`}>
              Do you work at an agency?{' '}
              <InlineLink href="/agencies/">See the page for agencies</InlineLink>, which
              explains how I work under your brand.
            </p>
          </Rise>
          <Rise delay={0.24} className="mt-block flex flex-wrap gap-3 sm:gap-4">
            <ContactButton>{HIRE.cta}</ContactButton>
            <Btn href="/work/" variant="ghost">
              See the work first
            </Btn>
          </Rise>
        </Shell>
      </Section>
    </Page>
  );
}
