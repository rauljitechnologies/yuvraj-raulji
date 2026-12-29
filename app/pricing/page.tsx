import type { Metadata } from 'next';
import { Page, PageHero } from '../../components/chrome/page';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../../components/homepage/primitives';
import { PRICING, type Tier } from '../../lib/pricing';
import { pricingSchema, type Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import '../home.css';
import { HeroCard } from '../../components/chrome/hero-brief';
import { Check } from 'lucide-react';
import { ProcessBand } from '../../components/chrome/bands';
import { FaqBand } from '../../components/chrome/home-sections';
import { ClosingPerson } from '../../components/chrome/closing-person';
import { Photo, type PhotoName } from '../../components/chrome/person';

const HOURLY_PHOTOS: readonly PhotoName[] = ['warehouse', 'code', 'robot'];
const PROJECT_PHOTOS: readonly PhotoName[] = ['shop', 'bags', 'storehouse', 'towers'];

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
  '01': 'A short first conversation',
  '02': 'Thirty minutes, no charge',
  '03': 'Built to the written scope',
  '04': 'Checked before it goes live',
  '05': 'Only if you need it',
};

/**
 * One priced card.
 *
 * On a rate, `unit` shares the figure's baseline so "$15 per hour" reads as
 * one phrase; a unit parked on its own line turns every rate into two facts
 * the reader has to join up. On a floor it leads instead, because that is
 * where English puts it. See the note at the call site.
 */
function TierCard({ tier, photo }: { tier: Tier; photo?: PhotoName }) {
  const card = (
    <div className="yr-panel flex h-full w-full flex-col">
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
        <ul className="bd-checks mt-item">
          {tier.stack.map((s) => (
            <li key={s}>
              <Check size={18} strokeWidth={2.4} aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );

  return photo ? (
    <div className="hp-tier">
      <Photo name={photo} sizes="(max-width: 639px) 92vw, 420px" />
      {card}
    </div>
  ) : (
    card
  );
}

/** The shared section header: mono marker, two-tone heading, support line. */
function Head({
  id,
  lines,
  body,
}: {
  id: string;
  lines: readonly (string | { readonly text: string; readonly accent?: boolean })[];
  body: string;
}) {
  return (
    <>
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
    <Page crumbs={crumbs} schema={pricingSchema(crumbs)} footerAsk={false}>
      <PageHero
        photo="plan"
        lines={PRICING.h1}
        lede={PRICING.lede}
        /* The three floors, in the hero.

           The page states every rate in full further down; this answers the
           only question a reader arrives with, which is roughly "what does
           the cheapest version of this cost". Read from the same arrays the
           sections print, so a rate cannot be restated in one place and go
           stale in the other. */
        aside={
          <HeroCard
            title="Where it starts"
            note="US$ and ₹"
            body={
              <p className="m-0">
                Pick the one that suits how you work. If you are not sure, ask me, because{' '}
                <b>the first conversation is free</b>.
              </p>
            }
            rows={[
              { label: 'Hourly', value: `${PRICING.hourly.tiers[0].display} / hr`, accent: true },
              { label: 'Monthly, India', value: PRICING.monthly.tiers[0].display },
              { label: 'Project, India', value: `From ${PRICING.projects.tiers[0].display}` },
              { label: 'Monthly minimum', value: '6 months', accent: true },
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
            lines={PRICING.hourly.heading}
            body={PRICING.hourly.body}
          />
          <ul className="m-0 grid list-none gap-card p-0 lg:grid-cols-3">
            {PRICING.hourly.tiers.map((t, i) => (
              <Rise key={t.name} as="li" delay={Math.min(i, 2) * 0.06} className="flex">
                <TierCard tier={t} photo={HOURLY_PHOTOS[i % HOURLY_PHOTOS.length]} />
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
            lines={PRICING.monthly.heading}
            body={PRICING.monthly.body}
          />
          <ul className="m-0 grid list-none gap-card p-0 lg:grid-cols-2">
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
          <div className="ps-includes mt-card">
            <div>
              <h3>{PRICING.monthly.includesLabel}</h3>
              <ul className="bd-checks">
                {PRICING.monthly.includes.map((x) => (
                  <li key={x}>
                    <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <Photo name="desk" sizes="(max-width: 899px) 92vw, 560px" />
          </div>
        </Shell>
      </Section>

      {/* ── 04 Fixed-price builds ─────────────────────────────────── */}
      <Section id="projects" labelledBy="projects-title">
        <Shell>
          <Head
            id="projects-title"
            lines={PRICING.projects.heading}
            body={PRICING.projects.body}
          />
          <ul className="m-0 grid list-none gap-card p-0 sm:grid-cols-2 xl:grid-cols-4">
            {PRICING.projects.tiers.map((t, i) => (
              <Rise key={t.name} as="li" delay={Math.min(i, 3) * 0.05} className="flex">
                <TierCard tier={t} photo={PROJECT_PHOTOS[i % PROJECT_PHOTOS.length]} />
              </Rise>
            ))}
          </ul>

          <Rise delay={0.22} className="mt-card">
            <p className="m-0 max-w-[60ch] border-l-2 border-line pl-5 font-manrope text-[15px] font-normal leading-[1.65] text-ink-secondary">
              {PRICING.projects.footnote}
            </p>
          </Rise>
        </Shell>
      </Section>

      {/* ── 05 How we work ────────────────────────────────────────── */}
      <Section id="process" labelledBy="process-title" className="yr-band">
        <Shell>
          <ProcessBand
            heading={<Lines as="h2" id="process-title" lines={['How a project', 'runs.']} />}
            lede={
              <>
                Small tasks and large projects follow the same steps. Smaller ones move through them
                faster. <InlineLink href="/how-we-work/">Read more about how I work</InlineLink>.
              </>
            }
            photo="meeting"
            steps={PRICING.process.map((s) => ({
              title: s.title,
              body: s.body,
              note: STEP_FOOT[s.num],
            }))}
          />
        </Shell>
      </Section>

      {/* ── 06 Questions ──────────────────────────────────────────── */}
      <FaqBand about="pricing" faqs={PRICING.faqs} />

      {/* ── 07 Closing ask ────────────────────────────────────────── */}
      <ClosingPerson id="quote" heading={<Lines as="h2" id="quote-title" lines={PRICING.closing.headline} />}>
        <p>{PRICING.closing.body}</p>
        <div className="cp-acts">
          <ContactButton variant="primary">{PRICING.cta}</ContactButton>
          <Btn href="/services/" variant="ghost">
            See my services
          </Btn>
        </div>
      </ClosingPerson>
    </Page>
  );
}
