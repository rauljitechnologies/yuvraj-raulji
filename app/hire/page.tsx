import type { Metadata } from 'next';
import { PRICING } from '../../lib/pricing';
import { Page } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines } from '../../components/homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../../components/homepage/primitives';
import { HIRE, MORE_AREAS, TECH_HIRE } from '../../lib/hire';
import { NumberWord } from '../../lib/numbers';
import { hireSchema, type Crumb } from '../../lib/schema';
import { OG_HIRE, SITE_URL } from '../../lib/site';
import { TECHNOLOGIES_BY_SLUG, techHref } from '../../lib/technology';
import '../home.css';
import '../platform.css';
import { Check } from 'lucide-react';
import { ServicePanel } from '../../components/chrome/bands';
import { AccordionBand } from '../../components/chrome/home-sections';
import { Points } from '../../components/chrome/person';
import { StudioPortrait } from '../../components/chrome/portrait-frame';
import {
  AnswerBand,
  Head,
  ToneHero,
  WordCards,
  accentLast,
  halves,
} from '../../components/platform/parts';
import { AskForm, ProcessTabs } from '../../components/platform/platform-bands';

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

export default function Hire() {
  /* The technologies, resolved through their hire sections so this list
     and those sections cannot describe a different set of platforms. The
     count below is read off the result for the same reason. */
  const platforms = Object.values(TECH_HIRE)
    .map((h) => ({ hire: h, tech: TECHNOLOGIES_BY_SLUG[h.slug] }))
    .filter((p) => Boolean(p.tech));

  return (
    <Page crumbs={crumbs} schema={hireSchema(crumbs)} active="Hire" scope="yr-paper pf pf--blue" footerAsk={false}>
      {/* ── 01 Hero ─────────────────────────────────────────────── */}
      <ToneHero lines={HIRE.h1} lede={HIRE.lede} photo="suit">
        <ContactButton>{HIRE.cta}</ContactButton>
        <Btn href="#models" variant="ghost">
          See how it works
        </Btn>
      </ToneHero>

      {/* ── 02 Direct answer ────────────────────────────────────────
          The rate is read from lib/pricing.ts, so it cannot differ from the
          pricing page. */}
      <AnswerBand
        lines={halves(HIRE.quickAnswer.question)}
        answer={HIRE.quickAnswer.answer}
        title="In short"
      >
        {[
          ['Experience', '9+ years'],
          ['You work with', 'Me, directly, from start to finish'],
          ['Working hours', 'India (IST, GMT+5:30)'],
          ['Hourly from', PRICING.hourly.tiers[0].display],
        ].map(([term, value]) => (
          <li key={term}>
            <span>
              <b>{term}</b>
              {value}
            </span>
          </li>
        ))}
      </AnswerBand>

      <Section id="when" labelledBy="when-title">
        <Shell>
          <div className="pf-hire">
            <StudioPortrait pose="glass" />
            <div>
              <Head id="when-title" lines={['Worth a', 'conversation when']} />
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

      <Section id="skills" labelledBy="skills-title">
        <Shell>
          <Head
            id="skills-title"
            lines={['Magento, Shopify', 'or Next.js?']}
            lede="Hourly rates for international clients. Monthly and project prices are on the pricing page."
          />
          <PhotoCards
            items={HIRE.skills.map((s) => ({
              title: s.name,
              photo: s.photo as PhotoName,
              body: s.body,
              link: s.link,
              more: (
                <>
                  <p>
                    <b>From {PRICING.hourly.tiers[s.tier].display} an hour</b>
                  </p>
                  <p>
                    <InlineLink href={s.project.href}>{s.project.label}</InlineLink>
                  </p>
                </>
              ),
            }))}
          />
        </Shell>
      </Section>

      {/* ── 03 What this is not ─────────────────────────────────────
          Third, not last. The wrong-fit reader should leave here rather than
          after a call, and the right-fit reader is being told the thing they
          were hoping was true. */}
      <Section id="not" labelledBy="not-title" className="theme-band pf-deep">
        <Shell>
          <Head id="not-title" lines={HIRE.notThis.headline} lede={HIRE.notThis.body} />
          <WordCards items={HIRE.notThis.points} />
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
          <Head
            id="process-title"
            centre
            lines={['Start with', 'the problem.']}
            lede="Tell me what is going wrong. We can choose the technology later."
          />
          <ProcessTabs steps={HIRE.process} />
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
            lede={`${NumberWord(platforms.length + MORE_AREAS.length)} areas I work in. If you need something else, I will tell you on the first call.`}
          />
          <ServicePanel
            title="Where I can help"
            photo="toolkit"
            items={[
              ...platforms.map(({ hire, tech }) => ({
                href: `${techHref(hire.slug)}#hire`,
                label: `Hire ${tech.name} expertise`,
                body: hire.usuallyMeans,
              })),
              ...MORE_AREAS.map((a) => ({ href: a.href, label: a.name, body: a.body })),
            ]}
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
      <Section id="next" labelledBy="next-title">
        <Shell>
          <AskForm heading={<Lines as="h2" id="next-title" lines={accentLast(HIRE.finalHeadline)} />}>
            <p>
              Tell me what is happening, what it costs you and what you have tried. A 30-minute call
              is usually enough to see what to do next, even if that turns out to be nothing.
            </p>
          </AskForm>
          {/* The smaller first step, and the one audience this page does not serve. */}
          <div className="pf-boundary">
            <p>
              Want to start with something smaller?{' '}
              <InlineLink href="/ecommerce-audit/">Start with a technical audit</InlineLink>, which
              has a fixed scope and gives you a written report. Do you work at an agency?{' '}
              <InlineLink href="/agencies/">See the page for agencies</InlineLink>, which explains
              how I work under your brand. My{' '}
              <InlineLink href="/resume/">resume</InlineLink> and{' '}
              <InlineLink href="/experience/">work experience</InlineLink> are here too.
            </p>
            <Btn href="/work/" variant="ghost">
              See the work first
            </Btn>
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
