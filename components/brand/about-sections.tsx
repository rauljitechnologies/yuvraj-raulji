import {
  ABOUT_HERO,
  BELIEFS,
  BELIEFS_INTRO,
  FOCUS,
  FOCUS_INTRO,
  JOURNEY,
  PERSONAL,
  PROCESS,
  PROCESS_INTRO,
} from '../../lib/about';
import { Eager } from '../homepage-sections/rv';
import { Lines, Rise } from '../homepage/motion';
import { InlineLink, Marker, Section, Shell } from '../homepage/primitives';

/**
 * The About page body, built from the homepage's devices.
 *
 * A story, not a CV. The employment record already exists at /experience/ in
 * exactly the shape a CV should take; repeating it here in nicer type would
 * hand the reader two documents and no narrative.
 *
 * ── What the layout is made of ─────────────────────────────────────────────
 *
 * Four devices, all of them the homepage's, and none of them invented here:
 *
 *   the section header   a mono label, a two-tone heading, and the supporting
 *                        line sharing its baseline out to the right
 *   the timeline rail    a hairline down the content column with an accent node
 *                        at each entry, the scannable facts in the left margin
 *   the numbered row     a mono ordinal, the claim, and the reasoning across
 *                        one hairline-ruled row
 *   the hairline cell    cells over a 1px gap, the ground painted back in
 *
 * What they replaced: a split 1fr/1fr grid at the top of every section, a
 * bordered table of eras, five cards each opening with a 3.6rem ordinal, and a
 * flow list with a drawn connector. All of it was the older editorial language,
 * and none of it appears anywhere on the homepage.
 *
 * ── Grounds ────────────────────────────────────────────────────────────────
 *
 * Two paper bands, not three, and spaced the way the homepage spaces its two:
 * Method near the middle and Beyond the work near the end. The journey was the
 * third, which put a white band directly under the opening and made the top of
 * the page read as stripes.
 *
 * `bg-[var(--bg)]` rather than `bg-ground` inside the cell grids: the paper
 * scope redefines `--bg` but not `--bg-rgb`, so a Tailwind ground utility would
 * paint near-black cells on a white section.
 *
 * Server components throughout.
 */

/* Shared with every section header below, so the six agree by construction. */
const SUPPORT = 'm-0 max-w-[520px] font-manrope text-[17px] font-light leading-[1.7] text-ink-muted';

/* ═══════════════════════════════════════════════════════════════
   THE OPENING

   Sits directly under the page hero and carries the record: the figures, the
   platforms and the models, in prose rather than in a stat strip. A row of
   four big numbers is a thing an agency site does; a paragraph that happens to
   contain them is a thing a person does.

   Set as the homepage's position statement is set: the claim large and light,
   the evidence beside it behind an accent hairline.
   ═══════════════════════════════════════════════════════════════ */

export function Opening() {
  return (
    <Section id="opening" labelledBy="opening-title">
      <Shell>
        {/* `decorative`: the heading below is this same string, so without it a
            screen reader announces the section name twice. */}
        <Marker label="The short version" decorative />
        <h2 id="opening-title" className="sr-only">
          The short version
        </h2>
        {/*
          `Eager`, not `Rise`: this section sits directly under the hero, so on
          a tall phone its first paragraph is inside the opening viewport and
          is the largest text on screen. Measured on a throttled mobile profile
          it was the Largest Contentful Paint for /about/ at 4.1s, because a
          `Rise` ships `opacity:0` and waits for hydration. Revealed from CSS
          it paints with the document. Same reasoning as the hero; the note is
          in components/chrome/page.tsx.
        */}
        {/*
          ── The photograph, and why it is here rather than in the hero ─────

          The brief asks this page to carry a real personal photograph, and
          it had none: nine sections about a person, no person. The homepage
          hero is the right place for the portrait to ARRIVE, and this is the
          right place for it to be looked at — a reader on /about/ has
          already chosen to find out who this is.

          It sits in the second column of the opening statement rather than
          in its own band, so the first thing read on the page is still a
          sentence, and the face is beside it rather than in front of it.

          Same asset and same masks as the hero: the cutout's field is within
          a step of the ground, so both axes are dissolved and he stands on
          the page. No plate, no frame, no rounded container.
        */}
        <div className="yr-about-open">
          <Eager className="yr-about-open-say">
            <p className="m-0 max-w-[30ch] font-manrope text-[clamp(21px,2.2vw,30px)] font-light leading-[1.35] tracking-[-0.03em] text-ink/85">
              {ABOUT_HERO.opening}
            </p>
          </Eager>

          <Eager delay={0.16} className="yr-about-open-fig">
            <picture>
              <source
                type="image/avif"
                sizes="(min-width: 1024px) min(34vw, 420px), (min-width: 640px) 50vw, 100vw"
                srcSet="/assets/home/yr-portrait-480.avif 480w, /assets/home/yr-portrait-720.avif 720w, /assets/home/yr-portrait-1040.avif 1040w"
              />
              <source
                type="image/webp"
                sizes="(min-width: 1024px) min(34vw, 420px), (min-width: 640px) 50vw, 100vw"
                srcSet="/assets/home/yr-portrait-480.webp 480w, /assets/home/yr-portrait-720.webp 720w, /assets/home/yr-portrait-1040.webp 1040w"
              />
              {/* Described rather than empty, unlike the homepage's: there
                  the man's name is the h1 two inches away, and here the
                  nearest text is a sentence about his work. */}
              <img
                className="yr-portrait"
                src="/assets/home/yr-portrait-720.webp"
                alt="Yuvraj Raulji, photographed in a dark suit against a black field."
                width={720}
                height={1008}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </Eager>

          <Eager delay={0.24} className="yr-about-open-rec">
            <p className="m-0 max-w-[52ch] border-l border-accent/60 pl-6 font-manrope text-[16px] font-light leading-[1.75] text-ink-muted">
              {ABOUT_HERO.record}
            </p>
          </Eager>
        </div>
      </Shell>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   THE JOURNEY

   The same seven eras the homepage renders, at length. One story, one array;
   two versions of it would drift apart inside a month.

   ── Why it is a timeline now and not a list ──────────────────────────

   It was seven paragraphs with a 12px date in the margin and a hairline
   between each. Every entry was legible and the sequence was not: a rule
   per entry draws six separations where the section needs one continuity,
   and the year, which is the thing a reader scans for, was the smallest
   text in the row.

   So the spine runs the whole height with a node per entry, the year is set
   as a figure at h3, and each era carries `title` — a sentence saying what
   changed. Reading the seven titles in order is the arc; before, the
   heading was `shift`, and "Magento" on its own is not a story.

   No era filter, which the supplied design puts above this. Seven entries
   in date order are read top to bottom, and a control that hides four of
   them is furniture over a list short enough to take in at once. The same
   control earns its place on /expertise/, where twelve guides are compared
   rather than read in sequence.

   ── What the design was right about, and what it is now ──────────────

   Two of its devices are kept, because both carry something the timeline
   could not say on its own.

   THE OUTCOME TAGS under 2020 and 2023. Those two eras are the only ones
   with measured results against them, and until now those results were a
   clause in the middle of a paragraph. Lifted out they can be scanned,
   and the two eras that have evidence look different from the five that
   do not — which is the honest shape of a career rather than a flattened
   one. `Era.metrics`; nothing in them is a new claim.

   THE LAST ENTRY INVERTED. The design draws "Now" as a black card in a
   light column, and it is right that the live entry should not look like
   the six that are finished. The green node already said so at 7px. The
   entry is on the page's near-black ground now, which is the band
   language the rest of the site alternates in rather than a card style
   invented for one row.

   Layout in app/about.css.
   ═══════════════════════════════════════════════════════════════ */

export function Journey() {
  return (
    <Section id="journey" labelledBy="journey-title" className="yr-band">
      <Shell>
        <Marker label="The journey" />

        <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
          <Lines as="h2" id="journey-title" lines={JOURNEY.headline} />
          <Rise delay={0.18}>
            <p className={SUPPORT}>{JOURNEY.body}</p>
          </Rise>
        </div>

        <ol className="yr-tl">
          {JOURNEY.eras.map((era, i) => (
            <li
              key={era.year}
              /* The live entry, inverted. Last rather than `era.year === 'Now'`
                 so the rule is "the one still happening" and not "the one
                 called Now", which is what the green node already keys on. */
              className={i === JOURNEY.eras.length - 1 ? 'yr-tl-live' : undefined}
            >
              <Rise delay={Math.min(i, 5) * 0.05} className="yr-tl-row">
                <div className="yr-tl-when">
                  {/* A <p>, not a heading: the year labels the entry whose
                      heading is the sentence beside it. `<time>` only where
                      the value is a real date, which "Now" is not. */}
                  <p className="yr-tl-year">
                    {/^\d{4}$/.test(era.year) ? <time dateTime={era.year}>{era.year}</time> : era.year}
                  </p>
                  <span className="yr-tl-shift">{era.shift}</span>
                  <span className="yr-tl-note">{era.note}</span>
                </div>

                <div className="yr-tl-what">
                  <h3>{era.title}</h3>
                  <p>{era.body}</p>
                  {/* Only two eras have these. A <ul> rather than a row of
                      spans: it is a list of outcomes, and a reader on a
                      screen reader should hear it counted. */}
                  {era.metrics ? (
                    <ul className="yr-tl-metrics">
                      {era.metrics.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Rise>
            </li>
          ))}
        </ol>

        <Rise delay={0.2} className="mt-tail">
          <InlineLink href="/experience/" lead>
            The full employment record, role by role
          </InlineLink>
        </Rise>
      </Shell>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   WHAT I BELIEVE

   Five beliefs, each with the reasoning under it. A belief with no reasoning
   is indistinguishable from the same belief held by somebody who has never
   tested it, which is the difference this section exists to show.

   Cells over a 1px gap, which is the homepage's grid device. Five into two
   columns leaves one cell on its own row; it is given the full width rather
   than half of it and a hole beside it.
   ═══════════════════════════════════════════════════════════════ */

export function Beliefs() {
  return (
    <Section id="beliefs" labelledBy="beliefs-title">
      <Shell>
        <Marker label="Positions" />
        <div className="mb-head">
          <Lines as="h2" id="beliefs-title" lines={BELIEFS_INTRO.headline} />
        </div>

        <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-2">
          {BELIEFS.map((b, i) => (
            <li
              key={b.num}
              className={`bg-[var(--bg)] ${i === BELIEFS.length - 1 ? 'md:col-span-2' : ''}`}
            >
              <Rise
                delay={Math.min(i, 3) * 0.06}
                className="flex h-full flex-col p-7 sm:p-9 lg:p-10"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-eyebrow font-medium leading-none tracking-[0.2em] text-accent-bright"
                >
                  {b.num}
                </span>
                <h3 className="m-0 mt-6 max-w-[26ch] font-manrope text-h3 font-semibold leading-[1.22] tracking-[-0.025em]">
                  {b.claim}
                </h3>
                <p className="m-0 mt-4 max-w-[62ch] font-manrope text-[16px] font-light leading-[1.7] text-ink-muted">
                  {b.because}
                </p>
              </Rise>
            </li>
          ))}
        </ul>
      </Shell>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CURRENT FOCUS

   Seven subjects, each with the sentence saying what the hands-on work in it
   actually is, each linking to the page that carries it at length.

   It was seven bordered tags and nothing else: "AI agents", "LLMs", "AI
   search". Seven categories under a heading that says the work is pointed at
   them is a list a reader could have written themselves, and it was the one
   section on this page that asserted something without evidencing it.

   The supplied design answers the same gap with a tab strip — click a
   subject, read one sentence in a panel. That hides six of seven short lines
   behind a control and needs JavaScript to reveal text the page could have
   printed. So all seven are printed, as the method's numbered rows are, and
   the subject is the link. See the note in lib/about.ts.

   The same hairline-ruled row as `Process` below, because the two sections
   are the same shape: a short left-hand label and the reasoning across from
   it. Two devices for one shape would be one too many.
   ═══════════════════════════════════════════════════════════════ */

export function Focus() {
  return (
    <Section id="focus" labelledBy="focus-title">
      <Shell>
        <Marker label="Current focus" />

        <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
          <Lines as="h2" id="focus-title" lines={FOCUS_INTRO.headline} />
          <Rise delay={0.18}>
            <p className={SUPPORT}>{FOCUS_INTRO.body}</p>
          </Rise>
        </div>

        <ul className="m-0 list-none border-t border-line p-0">
          {FOCUS.map((f, i) => (
            <li key={f.label} className="border-b border-line">
              <Rise
                delay={Math.min(i, 4) * 0.05}
                className="grid items-baseline gap-x-8 gap-y-2 py-6 sm:gap-x-10 sm:py-7 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:py-8"
              >
                {/* An h3, not a span: each of these names a subject the
                    paragraph beside it describes, which is what a heading is.
                    The link is on the heading rather than beside it so the
                    accessible name of the link is the subject. */}
                <h3 className="m-0 font-manrope text-h3 font-semibold leading-[1.22] tracking-[-0.025em]">
                  <InlineLink href={f.href} className="yr-focus-a">
                    {f.label}
                  </InlineLink>
                </h3>
                <p className="m-0 max-w-[68ch] font-manrope text-[17px] font-light leading-[1.75] text-ink/60">
                  {f.body}
                </p>
              </Rise>
            </li>
          ))}
        </ul>
      </Shell>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOW I THINK

   Five steps, and the order is the entire content, which is why these are
   numbered rows and the beliefs above are cells: a row reads as a sequence and
   a grid does not. The device is the homepage's direct-answers table, ordinal
   in the left margin and the reasoning across from the step.
   ═══════════════════════════════════════════════════════════════ */

export function Process() {
  return (
    <Section id="process" labelledBy="process-title" className="yr-band">
      <Shell>
        <Marker label="Method" />

        <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
          <Lines as="h2" id="process-title" lines={PROCESS_INTRO.headline} />
          <Rise delay={0.18}>
            <p className={SUPPORT}>{PROCESS_INTRO.body}</p>
          </Rise>
        </div>

        <ol className="m-0 list-none border-t border-line p-0">
          {PROCESS.map((step, i) => (
            <li key={step.num} className="border-b border-line">
              <Rise
                delay={Math.min(i, 4) * 0.06}
                className="grid items-baseline gap-x-8 gap-y-3 py-7 sm:gap-x-10 sm:py-9 md:grid-cols-[44px_minmax(0,0.8fr)_minmax(0,1.5fr)] lg:grid-cols-[52px_minmax(0,0.8fr)_minmax(0,1.5fr)] lg:py-12"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-eyebrow font-medium leading-none tracking-[0.2em] text-accent"
                >
                  {step.num}
                </span>
                <h3 className="m-0 font-manrope text-h3 font-semibold leading-[1.22] tracking-[-0.025em]">
                  {step.verb} <span className="font-light text-ink-muted">{step.object}</span>
                </h3>
                <p className="m-0 max-w-[68ch] font-manrope text-[17px] font-light leading-[1.75] text-ink/60">
                  {step.body}
                </p>
              </Rise>
            </li>
          ))}
        </ol>
      </Shell>
    </Section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BEYOND THE WORK

   The human section, kept short. No photograph is invented for it: the
   photographic layout switches on when real files arrive in
   a real photograph, and until then this renders as type, which is
   finished in its own right.
   ═══════════════════════════════════════════════════════════════ */

export function Personal() {
  return (
    <Section id="personal" labelledBy="personal-title" className="yr-paper">
      <Shell>
        <Marker label="Beyond the work" />

        <div className="mb-head flex flex-wrap items-end justify-between gap-8">
          <Lines as="h2" id="personal-title" lines={PERSONAL.headline} />
          <Rise delay={0.18}>
            <p className={SUPPORT}>{PERSONAL.body}</p>
          </Rise>
        </div>

        <dl className="m-0 grid gap-px border border-line bg-line md:grid-cols-3">
          {PERSONAL.facets.map((f, i) => (
            <Rise
              key={f.label}
              delay={Math.min(i, 2) * 0.07}
              className="flex h-full flex-col bg-[var(--bg)] p-7 sm:p-9"
            >
              <dt className="m-0 font-manrope text-[19px] font-semibold leading-[1.2] tracking-[-0.02em]">
                {f.label}
              </dt>
              <dd className="m-0 mt-4 font-manrope text-[16px] font-light leading-[1.7] text-ink-muted">
                {f.body}
              </dd>
            </Rise>
          ))}
        </dl>
      </Shell>
    </Section>
  );
}
