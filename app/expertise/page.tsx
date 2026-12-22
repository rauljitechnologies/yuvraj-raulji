import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs, Page } from '../../components/chrome/page';
import { TechnologyEcosystem } from '../../components/relocated';
import { Lines } from '../../components/homepage/motion';
import { Eager, Rv, RvGroup, RvItem } from '../../components/homepage-sections/rv';
import { Btn, Marker, Section, Shell } from '../../components/homepage/primitives';
import { ContactButton } from '../../components/homepage/contact-button';
import { Icon } from '../../components/ui/icons';
import { FitSimulator } from '../../components/expertise/fit-simulator';
import { GuideLedger } from '../../components/expertise/guide-ledger';
import { CAPABILITIES } from '../../lib/capabilities';
import { GUIDE_COUNT } from '../../lib/expertise-guides';
import { NumberWord } from '../../lib/numbers';
import { EXPERTISE_HUB, PILLARS, pillarHref } from '../../lib/expertise';
import { expertiseHubSchema, type Crumb } from '../../lib/schema';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import '../home.css';
import '../expertise.css';

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Expertise', href: '/expertise/' },
];

export const metadata: Metadata = {
  title: EXPERTISE_HUB.title,
  description: EXPERTISE_HUB.description,
  alternates: { canonical: `${SITE_URL}/expertise/` },
  openGraph: {
    title: EXPERTISE_HUB.title,
    description: EXPERTISE_HUB.description,
    url: `${SITE_URL}/expertise/`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: EXPERTISE_HUB.title,
    description: EXPERTISE_HUB.description,
    images: [OG_IMAGE],
  },
};

/**
 * The one capability category that is drawn on the ink ground.
 *
 * Matched by name rather than by index, because the index means two things
 * in app/expertise.css at once: the sixth and seventh cards are the ones
 * that take a half-row span. Reordering CAPABILITIES is a layout change as
 * well as a content one, and a name here makes that visible instead of
 * quietly moving the inversion onto whatever lands sixth.
 */
const INK_CATEGORY = 'Generative AI';

/** The hero's jump row. Four anchors, matching the four section ids below. */
const JUMPS: readonly { href: string; label: string }[] = [
  { href: '#stack', label: '01 · The stack' },
  { href: '#guides', label: '02 · The guides' },
  { href: '#advisory', label: '03 · Advisory' },
  { href: '#ecosystem', label: '04 · Ecosystem' },
];

/**
 * The three things thirty minutes is actually for, in the closing band.
 *
 * Written as a promise about the call rather than as a sales process, which
 * is the distinction the design draws: step three is what the reader leaves
 * with whether or not the work is bought.
 */
const STEPS: readonly { k: string; title: string; body: string }[] = [
  {
    k: '01',
    title: 'Bring the problem',
    body: 'The store URL, the slow workflow, the replatforming question, or the integration that keeps breaking.',
  },
  {
    k: '02',
    title: 'We name the decision',
    body: 'Whether the root of it is platform fit, data sync, search architecture or an undocumented process.',
  },
  {
    k: '03',
    title: 'You leave with a step',
    body: 'One sequenced next action, whether it is built together or handed to a team you already have.',
  },
];

/**
 * ══════════════════════════════════════════════════════════════════════════
 * EXPERTISE — the hub
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The index for the eleven technology pages at the root of the site, the
 * seven capability categories behind them, and the three advisory pillars
 * that sit before a technology has been chosen at all.
 *
 * ── The one rule the page is built on ───────────────────────────────────
 *
 * Every card names its own limit. A visitor should be able to rule a
 * technology out from this page without opening it, which is the point of a
 * hub: it should be usable on its own rather than a menu that forces a click
 * per row to find out what is behind each label. An index where every entry
 * is a recommendation reads as a menu; one where each entry names the case
 * against itself reads as a point of view, and it is the fastest way to
 * establish that this is not a vendor page.
 *
 * ── Ported from the owner's design, with three deliberate differences ───
 *
 * The page follows the standalone design he supplied ("Technology Expertise
 * & Architectural Decisions"). Three things in it are not transcribed:
 *
 *   THE CHROME IS THE SITE'S. The design draws its own floating header and
 *   its own footer. This renders through `Page`, because a nav that differs
 *   on one route is a bug wearing a mockup.
 *
 *   THE BOOKING MODAL IS THE SITE'S. The design builds a second enquiry form
 *   with its own fields and its own success state, and submits it nowhere.
 *   Every call to action here opens the existing modal, which is already
 *   wired to the live lead endpoint and already instrumented.
 *
 *   THE COPY IS THE CONTENT MODEL'S. Headings, ledes, limits and the
 *   capability record come out of lib/, so this page and the eleven pages it
 *   indexes cannot disagree about what a technology is for. See the note at
 *   the top of lib/expertise-guides.ts for the one content model written for
 *   this page specifically.
 *
 * Layout and styling live in app/expertise.css under the `yr-` namespace.
 */
export default function ExpertiseHub() {
  return (
    <Page schema={expertiseHubSchema(crumbs)} active="Expertise">
      {/*
        ── The hero ──────────────────────────────────────────────────────

        Not `PageHero`, which is one column: the claim needs the fit
        simulator beside it, because the simulator is the argument the
        headline is making and a reader who scrolls past it has only read
        the claim. Everything else about this hero is `PageHero`'s — the
        same top padding under the fixed nav, the same breadcrumb, the same
        `Lines instant` headline and the same CSS-only entrance.

        `Eager`, not `Rv`, for the same reason it is used there: a reveal
        that waits on hydration leaves the first screen painted and empty
        for seconds on a throttled phone, and this is the first screen.
      */}
      <section
        aria-labelledby="page-title"
        className="yr-section yr-section--open !pt-[118px] md:!pt-[146px]"
      >
        <Shell>
          <Breadcrumbs crumbs={crumbs} />

          <div className="yr-xhero">
            <div>
              {/* `PageHero`'s eyebrow, to the pixel: a red hairline and the
                  section name in the mono face.

                  What stood here was a pill reading "Honest limits. No
                  percentage bars." It was the design's, and it was the one
                  badge on the site: no other route has one, so it read as
                  imported rather than as part of the page. Worse, it was a
                  page talking about its own design decisions. "No
                  percentage bars" is a thing this page does not do, and a
                  reader who has never seen a skill bar is being told, in
                  the loudest position on the screen, about a problem they
                  do not have. The H1 under it already makes the actual
                  claim. */}
              <Eager as="div" className="mb-item flex items-center gap-3.5">
                <span aria-hidden="true" className="h-px w-11 bg-accent" />
                <span className="font-mono text-eyebrow font-medium uppercase leading-[1.6] tracking-[0.3em] text-ink-muted">
                  {EXPERTISE_HUB.eyebrow}
                </span>
              </Eager>

              <Lines
                as="h1"
                id="page-title"
                size="1"
                lines={EXPERTISE_HUB.h1}
                instant
                delay={0.08}
              />

              <Eager delay={0.28} className="mt-head">
                <p className="yr-lede max-w-[54ch]">{EXPERTISE_HUB.lede}</p>
              </Eager>

              <Eager delay={0.4} className="mt-head flex flex-wrap gap-3 sm:gap-4">
                <ContactButton>Discuss a project</ContactButton>
                <Btn href="/work/" variant="ghost">
                  See the work
                </Btn>
              </Eager>

              {/* The jump row. The design's own device, and the one thing
                  that makes a page this long navigable without a second
                  sticky bar. */}
              <Eager delay={0.5} className="yr-xjump">
                <span>Jump to</span>
                {JUMPS.map((j) => (
                  <a key={j.href} href={j.href}>
                    {j.label}
                  </a>
                ))}
              </Eager>
            </div>

            <Eager delay={0.34}>
              <FitSimulator />
            </Eager>
          </div>
        </Shell>
      </section>

      {/*
        ── The stack ─────────────────────────────────────────────────────

        Descriptions, not percentages. A skill bar reading "Magento 92%" is a
        number with no definition behind it, and nobody can say what the
        missing 8% is. Each category instead says what the work in it
        consists of, and carries a figure from the verified record only where
        one exists: a category with no measured number says nothing rather
        than borrowing one from a neighbour, which is why four cards close on
        a record panel and three do not.
      */}
      <Section id="stack" labelledBy="stack-title" className="yr-band">
        <Shell>
          <Marker label="The stack" />

          <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
            {/* "Seven categories. No percentage bars." and a lede arguing
                that a skill rated out of a hundred tells you nothing. Both
                were the page defending a design decision instead of using
                the space to say something: the reader is here to find out
                what the work consists of, and nobody arrived wanting a
                skill bar. The heading names the thing and the lede
                describes it. */}
            <Lines
              as="h2"
              id="stack-title"
              lines={['Seven categories,', { text: 'and what is in them.', accent: true }]}
            />
            <Rv delay={0.18}>
              <p className="m-0 max-w-[520px] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                What the work in each category actually consists of, which platforms it is done
                on, and where it sits in the record.
              </p>
            </Rv>
          </div>

          <RvGroup as="ul" className="yr-cap-grid" each={0.05}>
            {CAPABILITIES.map((c, i) => (
              <RvItem key={c.group} as="li">
                <article
                  className={`yr-cap ${
                    c.group === INK_CATEGORY ? 'yr-cap--ink theme-ink' : ''
                  }`}
                >
                  <div className="yr-cap-top">
                    <div className="yr-cap-h">
                      <span className="yr-cap-i">
                        <Icon name={c.icon} size={20} />
                      </span>
                      <h3 className="yr-cap-t">
                        {c.href ? <Link href={c.href}>{c.group}</Link> : c.group}
                      </h3>
                    </div>
                    <span aria-hidden="true" className="yr-cap-n">
                      {String(i + 1).padStart(2, '0')} / {CAPABILITIES.length}
                    </span>
                  </div>

                  <p className="yr-cap-d">{c.description}</p>

                  <ul className="yr-cap-tags">
                    {c.items.map((it) => (
                      <li key={it}>
                        <span className="yr-chip">{it}</span>
                      </li>
                    ))}
                  </ul>

                  {c.evidence ? (
                    <div className="yr-note">
                      <span className="yr-xk">Production record</span>
                      <p>{c.evidence}</p>
                    </div>
                  ) : null}
                </article>
              </RvItem>
            ))}
          </RvGroup>
        </Shell>
      </Section>

      {/*
        ── The guides ────────────────────────────────────────────────────

        One ROW per technology page, not one card: the two things a reader
        is comparing are the case for it and the case against it, and as
        two columns of a ledger those line up all the way down the page
        instead of landing at a different height in every cell. See
        components/expertise/guide-ledger.tsx for the rest of that
        argument, for why the four questions are a `<details>` rather than
        the design's modal, and why filtering is state and not a route.
      */}
      <Section id="guides" labelledBy="guides-title">
        <Shell>
          <Marker label="By technology" />

          <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
            {/* Both halves counted off the same array the ledger renders,
                so the heading cannot say nine over eleven rows again. */}
            <Lines
              as="h2"
              id="guides-title"
              lines={[
                `${NumberWord(GUIDE_COUNT)} technologies.`,
                `${NumberWord(GUIDE_COUNT)} honest limits.`,
              ]}
            />
            <Rv delay={0.18}>
              <p className="m-0 max-w-[520px] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                {EXPERTISE_HUB.body}
              </p>
            </Rv>
          </div>

          <GuideLedger />
        </Shell>
      </Section>

      {/*
        ── Advisory ──────────────────────────────────────────────────────

        The three entries on this page that are not technologies: the
        conversation that happens before one has been chosen, and the two
        kinds of ownership that start after launch. They were three full-width
        sections, one per pillar, which gave a discipline the same weight as
        the whole stack above it and put 2,400px between the first card and
        the third. Three cards in a row is the design's arrangement and the
        honest one: they are siblings, and a reader is choosing between them.

        Every card closes on `wrong`, the same field the pillar's own page
        opens with.
      */}
      <Section id="advisory" labelledBy="advisory-title" className="yr-band">
        <Shell>
          <Marker label="Advisory & ownership" />

          <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
            <Lines
              as="h2"
              id="advisory-title"
              lines={['Decisions before code.', 'Ownership after launch.']}
            />
            <Rv delay={0.18}>
              <p className="m-0 max-w-[520px] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                Three shapes of engagement for a team that needs one accountable owner rather
                than a handoff between vendors.
              </p>
            </Rv>
          </div>

          <RvGroup as="ul" className="yr-adv" each={0.07}>
            {PILLARS.map((p) => (
              <RvItem key={p.slug} as="li">
                <article className="yr-adv-card">
                  <div className="yr-adv-top">
                    <span className="yr-adv-k">{p.label}</span>
                    <Icon name={p.icon} size={20} className="yr-adv-i" />
                  </div>

                  {/* The pillar's own H1, which is already written and
                      already distinct. The line that stood here was a single
                      string reused for all three. */}
                  <h3>
                    <Link href={pillarHref(p.slug)}>{p.h1.join(' ')}</Link>
                  </h3>

                  <p>{p.lede}</p>

                  <ul className="yr-adv-list">
                    {p.stack.slice(0, 4).map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>

                  <div className="yr-note yr-note--no">
                    <span className="yr-xk yr-xk--no">Wrong choice when</span>
                    <p>{p.wrong}</p>
                  </div>

                  <p className="yr-adv-go">
                    <Link href={pillarHref(p.slug)}>{p.cta} →</Link>
                  </p>
                </article>
              </RvItem>
            ))}
          </RvGroup>
        </Shell>
      </Section>

      {/*
        The technology ecosystem, relocated from the homepage in redesign v2.

        It is additive rather than duplicative, which is worth stating because
        this page already carries two technology sections. `#stack` is seven
        CAPABILITY categories (what the work consists of) and `#guides` is the
        eleven technologies that have their own page. Neither is a list of the
        32 named technologies grouped by the layer they sit in, which is what
        this is and what a client's technical reviewer asks for.

        See components/relocated.tsx for the full move map.
      */}
      <TechnologyEcosystem />

      {/*
        ── The closing ask ───────────────────────────────────────────────

        On the ink ground, which is the one inversion in the page's lower
        half and the design's own call: the sections above it alternate
        between the ground and a lifted band, so the only way for the last
        one to read as an end rather than as a sixth band is to invert.
      */}
      <Section id="next" labelledBy="next-title" tall>
        <Shell>
          <Rv>
            <div className="yr-xnext theme-ink">
              <span className="yr-xk">Next step</span>

              <h2 id="next-title">Have a system that has outgrown the decision behind it?</h2>

              <p>
                Thirty minutes is usually enough to separate a platform limit from an
                integration bottleneck, and to decide which of the two has to change first.
              </p>

              <ul className="yr-xsteps">
                {STEPS.map((s) => (
                  <li key={s.k} className="yr-xstep">
                    <span className="yr-xk">Step {s.k}</span>
                    <b>{s.title}</b>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ul>

              <div className="yr-xnext-ctas">
                <ContactButton>Bring the problem</ContactButton>
                <Btn href="/about/" variant="ghost">
                  About Yuvraj Raulji
                </Btn>
              </div>
            </div>
          </Rv>
        </Shell>
      </Section>
    </Page>
  );
}
