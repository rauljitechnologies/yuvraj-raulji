import type { Metadata } from 'next';
import { Page, PageHero } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, InlineLink, Marker, Section, Shell } from '../../components/homepage/primitives';
import { PRICING, type Tier } from '../../lib/pricing';
import { pricingSchema, type Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import '../home.css';
import { HeroBrief } from '../../components/chrome/hero-brief';
import { StepCard } from '../../components/chrome/step-card';

/**
 * /pricing/
 *
 *   01 Hero
 *   02 Hourly development          three rates
 *   03 Dedicated monthly           three rates, one inclusions list
 *   04 Complete eCommerce builds   four starting points
 *   05 How we work                 five steps
 *   06 Questions
 *   07 Closing ask
 *
 * ── What this replaced ────────────────────────────────────────────────────
 *
 * A page that published no numbers and argued the position at length, in a
 * section sitting directly under the hero. That argument was correct while
 * there was no rate card on the record. There is one now, supplied by the
 * owner, and the argument went with it rather than being softened: a page
 * carrying both a rate card and a section explaining why it has no rate card
 * is a contradiction a reader hits in one scroll, not a nuance.
 *
 * ── The price is the heading ──────────────────────────────────────────────
 *
 * In each tier the figure is set at display size and the service name is the
 * mono line above it. That is the opposite of the usual rate card, where the
 * tier is named large and the number hides at the bottom in body copy, and it
 * is the right way round here: a reader on this page has come for the number,
 * and making them hunt for it is the thing the old page was accused of.
 *
 * The cards are the site's own `.yr-panel`, so a tier here is the same object
 * as a role on /resume/ and an engagement model on /how-we-work/.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Pricing', href: PRICING.path },
];

export const metadata: Metadata = {
  title: PRICING.title,
  description: PRICING.description,
  keywords: [PRICING.primaryKeyword, ...PRICING.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}${PRICING.path}` },
  openGraph: {
    title: PRICING.title,
    description: PRICING.description,
    url: `${SITE_URL}${PRICING.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PRICING.title,
    description: PRICING.description,
    images: [OG_IMAGE],
  },
};

const LABEL =
  'm-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted';

/**
 * The one promise each step makes, on the floor of its card.
 *
 * The supplied design puts a mono line there — "Response within 1 business
 * day", "Crystal-clear scope boundary", "Zero vendor lock-in" — and it is
 * the part of that card that is actually load-bearing: the heading says
 * what the step is called and this says what the reader gets out of it.
 *
 * Keyed by `num` rather than positionally so adding a sixth step to
 * `PRICING.process` cannot silently shift every footnote by one.
 */
const STEP_FOOT: Record<string, string> = {
  '01': 'Reply within one business day',
  '02': 'Thirty minutes, no charge',
  '03': 'Written scope, exclusions named',
  '04': 'Trading continues throughout',
  '05': 'Measured against the business number',
};

/**
 * One priced card.
 *
 * On a rate, `unit` shares the figure's baseline so "$15 per hour" reads as
 * one phrase; a unit parked on its own line turns every rate into two facts
 * the reader has to join up. On a floor it leads instead, because that is
 * where English puts it. See the note at the call site.
 */
function TierCard({ tier }: { tier: Tier }) {
  return (
    <div className="yr-panel flex h-full flex-col">
      <p className={LABEL}>{tier.name}</p>

      {/* The unit leads on a floor and trails on a rate, because English
          puts it in different places: "starting at ₹1,70,000", but
          "$15 per hour". Printed in one fixed order it read
          "₹1,70,000 starting at". */}
      <p
        className={`m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
          tier.from ? 'mt-item flex-col items-start gap-y-2' : 'mt-card'
        }`}
      >
        {tier.from ? (
          <span className="font-mono text-eyebrow font-medium uppercase tracking-[0.16em] text-ink-muted">
            {tier.unit}
          </span>
        ) : null}
        <span className="font-manrope text-[clamp(32px,4vw,44px)] font-extrabold leading-none tracking-[-0.04em] text-accent-bright [font-variant-numeric:tabular-nums]">
          {tier.display}
        </span>
        {tier.from ? null : (
          <span className="font-mono text-eyebrow font-medium uppercase tracking-[0.16em] text-ink-muted">
            {tier.unit}
          </span>
        )}
      </p>

      {tier.note ? (
        <p className="m-0 mt-tight font-mono text-eyebrow uppercase tracking-[0.12em] text-ink-faint">
          {tier.note}
        </p>
      ) : null}

      {tier.blurb ? (
        <p className="m-0 mt-item max-w-[46ch] font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary">
          {tier.blurb}
        </p>
      ) : null}

      {tier.stack.length ? (
        <ul className="m-0 mt-item grid list-none gap-2 p-0">
          {tier.stack.map((s) => (
            <li
              key={s}
              className="flex gap-3.5 font-manrope text-[15px] font-normal leading-[1.6] text-ink-secondary"
            >
              <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent/50" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** The shared section header: mono marker, two-tone heading, support line. */
function Head({
  id,
  marker,
  lines,
  body,
}: {
  id: string;
  marker: string;
  lines: readonly (string | { readonly text: string; readonly accent?: boolean })[];
  body: string;
}) {
  return (
    <>
      <Marker label={marker} />
      <div className="mb-grid flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <Lines as="h2" id={id} lines={lines} />
        <Rise delay={0.14}>
          <p className="m-0 max-w-[52ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
            {body}
          </p>
        </Rise>
      </div>
    </>
  );
}

export default function Pricing() {
  return (
    <Page schema={pricingSchema(crumbs)}>
      <PageHero
        eyebrow={PRICING.eyebrow}
        lines={PRICING.h1}
        lede={PRICING.lede}
        crumbs={crumbs}
        /* The three floors, in the hero.

           The page states every rate in full further down; this answers the
           only question a reader arrives with, which is roughly "what does
           the cheapest version of this cost". Read from the same arrays the
           sections print, so a rate cannot be restated in one place and go
           stale in the other. */
        aside={
          <HeroBrief
            label="Where it starts"
            note="USD"
            body={
              <p className="m-0">
                Three structures, not three tiers. The one that fits is the one that matches how
                your work arrives, and <b>the first conversation costs nothing</b>.
              </p>
            }
            tiles={[
              { label: 'Hourly', value: `${PRICING.hourly.tiers[0].display} / hr`, accent: true },
              { label: 'Monthly', value: PRICING.monthly.tiers[0].display },
              { label: 'Project', value: `From ${PRICING.projects.tiers[0].display}` },
              { label: 'Minimum', value: '6 months', accent: true },
            ]}
          />
        }
      >
        <ContactButton variant="primary">{PRICING.cta}</ContactButton>
        <Btn href="#hourly" variant="ghost">
          See the rates
        </Btn>
      </PageHero>

      {/* ── 02 Hourly ─────────────────────────────────────────────── */}
      <Section id="hourly" labelledBy="hourly-title">
        <Shell>
          <Head
            id="hourly-title"
            marker={PRICING.hourly.label}
            lines={PRICING.hourly.heading}
            body={PRICING.hourly.body}
          />
          <ul className="m-0 grid list-none gap-card p-0 lg:grid-cols-3">
            {PRICING.hourly.tiers.map((t, i) => (
              <Rise key={t.name} as="li" delay={Math.min(i, 2) * 0.06} className="flex">
                <TierCard tier={t} />
              </Rise>
            ))}
          </ul>
        </Shell>
      </Section>

      {/* ── 03 Dedicated monthly ──────────────────────────────────── */}
      <Section id="monthly" labelledBy="monthly-title" className="yr-band">
        <Shell>
          <Head
            id="monthly-title"
            marker={PRICING.monthly.label}
            lines={PRICING.monthly.heading}
            body={PRICING.monthly.body}
          />
          <ul className="m-0 grid list-none gap-card p-0 lg:grid-cols-3">
            {PRICING.monthly.tiers.map((t, i) => (
              <Rise key={t.name} as="li" delay={Math.min(i, 2) * 0.06} className="flex">
                <TierCard tier={t} />
              </Rise>
            ))}
          </ul>

          {/* One inclusions list, not three. The three lines above differ only
              in the skill being bought; what the month buys is identical, and
              printing it inside each card would say the same thing three
              times and make the prices harder to compare. */}
          <Rise delay={0.2} className="yr-panel mt-card">
            <p className={LABEL}>{PRICING.monthly.includesLabel}</p>
            <ul className="m-0 mt-item grid list-none gap-2.5 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {PRICING.monthly.includes.map((x) => (
                <li
                  key={x}
                  className="flex gap-3.5 font-manrope text-[15px] font-normal leading-[1.6] text-ink-secondary"
                >
                  <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent/50" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </Rise>
        </Shell>
      </Section>

      {/* ── 04 Fixed-price builds ─────────────────────────────────── */}
      <Section id="projects" labelledBy="projects-title">
        <Shell>
          <Head
            id="projects-title"
            marker={PRICING.projects.label}
            lines={PRICING.projects.heading}
            body={PRICING.projects.body}
          />
          <ul className="m-0 grid list-none gap-card p-0 sm:grid-cols-2 xl:grid-cols-4">
            {PRICING.projects.tiers.map((t, i) => (
              <Rise key={t.name} as="li" delay={Math.min(i, 3) * 0.05} className="flex">
                <TierCard tier={t} />
              </Rise>
            ))}
          </ul>

          <Rise delay={0.22} className="mt-card">
            <p className="m-0 max-w-[72ch] border-l-2 border-line pl-5 font-manrope text-[15px] font-normal leading-[1.65] text-ink-secondary">
              {PRICING.projects.footnote}
            </p>
          </Rise>
        </Shell>
      </Section>

      {/* ── 05 How we work ────────────────────────────────────────── */}
      <Section id="process" labelledBy="process-title" className="yr-band">
        <Shell>
          <Marker label="How we work" />
          <div className="mb-grid flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
            <Lines as="h2" id="process-title" lines={['Five steps,', 'in that order.']} />
            <Rise delay={0.14}>
              <p className="m-0 max-w-[52ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                The same sequence on an hourly task and an enterprise build, with the depth of each
                step scaled to the work.{' '}
                <InlineLink href="/how-we-work/">How an engagement runs, at length</InlineLink>.
              </p>
            </Rise>
          </div>

          {/* The supplied design draws this exact section as a row of
              pill-badged cards, with the step that fixes the scope marked
              and the step where the work ships inverted. Same five steps,
              same tones, our colour.

              A hairline row was the previous answer and the argument for it
              was that a sequence should not read as a menu. The badge is
              what resolves that: "Step 03" on the card is the ordinal the
              row used to carry in its left margin, so the order is still
              stated even though the cards sit side by side. */}
          <ol className="m-0 grid list-none gap-card p-0 sm:grid-cols-2 xl:grid-cols-3">
            {PRICING.process.map((step, i) => (
              <Rise key={step.num} as="li" delay={Math.min(i, 4) * 0.05} className="flex">
                <StepCard
                  badge={`Step ${step.num}`}
                  title={step.title}
                  tone={
                    i === PRICING.process.length - 1
                      ? 'inverted'
                      : step.num === '03'
                        ? 'marked'
                        : 'default'
                  }
                  foot={STEP_FOOT[step.num]}
                >
                  <p className="m-0">{step.body}</p>
                </StepCard>
              </Rise>
            ))}
          </ol>
        </Shell>
      </Section>

      {/* ── 06 Questions ──────────────────────────────────────────── */}
      <Section id="questions" labelledBy="questions-title">
        <Shell>
          <Marker label="Questions" />
          <div className="mb-grid">
            <Lines as="h2" id="questions-title" lines={['Straight', 'answers.']} />
          </div>

          <dl className="m-0 grid gap-card p-0 lg:grid-cols-2">
            {PRICING.faqs.map((f, i) => (
              <Rise key={f.q} delay={Math.min(i, 5) * 0.04} className="yr-panel">
                <dt className="m-0 font-manrope text-[clamp(18px,1.8vw,22px)] font-semibold leading-[1.25] tracking-[-0.02em]">
                  {f.q}
                </dt>
                <dd className="m-0 mt-item max-w-[62ch] font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary">
                  {f.a}
                </dd>
              </Rise>
            ))}
          </dl>
        </Shell>
      </Section>

      {/* ── 07 Closing ask ────────────────────────────────────────── */}
      <Section id="quote" labelledBy="quote-title">
        <Shell>
          <div className="grid gap-x-12 gap-y-item lg:grid-cols-2">
            <Lines as="h2" id="quote-title" lines={PRICING.closing.headline} />
            <Rise delay={0.14}>
              <p className="m-0 max-w-[48ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                {PRICING.closing.body}
              </p>
              <div className="mt-block flex flex-wrap gap-3 sm:gap-4">
                <ContactButton variant="primary">{PRICING.cta}</ContactButton>
                <Btn href="/services/" variant="ghost">
                  What I actually do
                </Btn>
              </div>
            </Rise>
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
