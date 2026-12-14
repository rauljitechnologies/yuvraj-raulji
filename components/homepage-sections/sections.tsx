import { LOCATION, NAME } from '../../lib/identity';
import {
  ABOUT_PILLARS,
  APPROACH,
  APPROACH_DELIVERABLE,
  BEFORE_AFTER,
  CHAPTERS,
  FAQS,
  HOME_FAQ_COUNT,
  CONTACT,
  PORTRAITS,
  PROJECTS,
} from '../../lib/homepage';
import { CLIENTS, CLIENTS_LABEL, CLIENTS_NOTE, clientLogo, type Client } from '../../lib/clients';
import { STACK_GROUPS, stackIcon } from '../../lib/stack';
import { TESTIMONIALS } from '../../lib/testimonials';
import { WRITING } from '../../lib/brand';
import Image from 'next/image';
import Link from 'next/link';
import { StoryRail } from './interactive';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE HOMEPAGE, SECTIONS 2 TO 11
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Every class here is in app/mh.css. The note at the top of that file says
 * why this page is a stylesheet and a set of named classes rather than
 * Tailwind utilities; the short version is that the design is built out of
 * clamps, gradients, counters and masks, and expressing those as arbitrary
 * values in `className` is what scripts/check-design-system.mjs exists to
 * reject.
 *
 * Every section is a server component reading module-scope data out of lib/,
 * so all of this prerenders to static HTML. Two things need a client
 * boundary and both are in ./interactive.tsx.
 */

/* ═══════════════════════════════════════════════════════════════
   2 — THE MARQUEE
   ═══════════════════════════════════════════════════════════════ */

/**
 * ── Three sliding rows, and what had to be answered to bring them back ──
 *
 * This shipped as a marquee, became a static grid, and is a marquee again
 * because the owner asked for the slider. The objection that removed it was
 * measured and real, so it is worth stating what it was and what is
 * different now:
 *
 *   TWO tracks on a 42-second loop showed twelve of the forty-eight marks
 *   at 1440 and five at 390, both ends of every row faded by the edge mask.
 *   The strongest proof on the page was a thing you had to stand and watch.
 *
 * Three answers, in the layout rather than in a note:
 *
 *   THREE rows, not two. Forty-eight divides by three exactly, so each row
 *   is sixteen marks with no short row. Measured on the export: nine tiles
 *   of each row are inside the frame at 1440, so TWENTY-SEVEN of the
 *   forty-eight are on screen at any instant against the old twelve, and
 *   TWELVE at 390 against the old five.
 *
 *   The loop is 56 seconds and the middle row runs the other way, so a
 *   reader who holds still for a few seconds sees new marks arrive from
 *   both edges rather than watching one river.
 *
 *   It pauses on hover and on keyboard focus, which is the part that makes
 *   it a list you can actually read: stop the row and the mark under the
 *   cursor stays there. `prefers-reduced-motion` stops all three outright
 *   and turns each row into a normal horizontal scroller, so nothing is
 *   unreachable for a reader who has asked for no motion.
 *
 * ── Why each row is duplicated, and what it costs ───────────────────────
 *
 * A seamless loop needs the set twice: translate the track by exactly -50%
 * and the second copy lands where the first began, so the join never shows.
 * The copy is `aria-hidden`, so a screen reader reads forty-eight names
 * once, and every file in it is already in cache from the first set — the
 * cost is DOM nodes, not the 488 KB again.
 *
 * ── The tiles ───────────────────────────────────────────────────────────
 *
 * Each mark keeps its own colours and sits on a white tile, because a
 * monochrome wall was not readable — the full reasoning is in
 * lib/clients.ts. Four of the forty-eight were drawn in pale metallic or
 * white ink and disappear on white, so those cells invert instead; the
 * `dark` flag on the data is what switches them.
 *
 * `loading="lazy"` on every one: the wall sits below the fold and the
 * browser should not fetch forty-eight files to paint the hero.
 */
function ClientCell({ c, dup }: { c: Client; dup?: boolean }) {
  return (
    <li className="mh-cl-cell" data-dark={c.dark ? 'true' : undefined}>
      {/* A plain <img>, not next/image: `output: 'export'` turns the
          optimiser off, so next/image would ship a wrapper and a srcset
          for a file that is already the exact size it renders at. */}
      <img
        src={clientLogo(c.slug)}
        alt={dup ? '' : c.name}
        loading="lazy"
        decoding="async"
      />
    </li>
  );
}

/** Sixteen marks, twice, in a track that slides its own width. */
function ClientRow({ items, reverse }: { items: readonly Client[]; reverse?: boolean }) {
  return (
    <div className="mh-cl-row">
      <div className="mh-cl-track" data-reverse={reverse ? 'true' : undefined}>
        <ul className="mh-cl-set">
          {items.map((c) => (
            <ClientCell key={c.slug} c={c} />
          ))}
        </ul>
        {/* The seam copy. `aria-hidden` and empty alts: it is the same
            sixteen brands a second time and a screen reader must not read
            the list twice. */}
        <ul className="mh-cl-set" aria-hidden="true">
          {items.map((c) => (
            <ClientCell key={`${c.slug}-dup`} c={c} dup />
          ))}
        </ul>
      </div>
    </div>
  );
}

function ClientWall({ items }: { items: readonly Client[] }) {
  /* Three contiguous sixteens. 48 / 3 is exact, which is the same
     constraint the grid had: a short row is a ragged row. */
  const per = Math.ceil(items.length / 3);
  const rows = [items.slice(0, per), items.slice(per, per * 2), items.slice(per * 2)];

  return (
    <div className="mh-cl-wall">
      {rows.map((row, i) => (
        <ClientRow key={i} items={row} reverse={i === 1} />
      ))}
    </div>
  );
}

/**
 * The technology expertise block.
 *
 * ── What it replaced ─────────────────────────────────────────────────────
 *
 * Ten text chips in a row — "Magento 2", "Adobe Commerce" and so on, each
 * in its own bordered box. Directly under forty-eight real client logos
 * that is a row of labels pretending to be a row of logos, and it listed
 * ten things out of a stack that is actually forty-eight.
 *
 * ── The one design problem, and how it is answered ──────────────────────
 *
 * Roughly a third of these items have no logo and never will: "Headless
 * Commerce", "Technical SEO" and "Retrieval-Augmented Generation" are
 * practices, not products. A row where some items carry a mark and others
 * carry nothing reads as a row with broken images.
 *
 * So the CHIP is the unit and the mark is optional inside it. Every item
 * is the same object whether or not a glyph exists for it, which means
 * nothing had to be dropped for lacking a logo and no logo had to be
 * invented to fill a gap. The full reasoning, and the colour rule, are at
 * the top of scripts/stack-icons.mjs.
 */
function TechExpertise() {
  return (
    /* ── A <section> with an h2, not a <div> with an h3 ──────────────────
       It was a <div> holding an h3, nested inside the clients <section>
       whose h2 is "Brands delivered for". That produced two defects a
       reader never sees and a parser always does.

       The first is TOPICAL. The outline said the seven technology groups
       were a sub-topic of the brands wall. They are not: who the work was
       for and what it was built with are two sibling claims that happen to
       share a band, and an outline is the one description of a page an
       answer engine reads literally.

       The second is a SKIPPED LEVEL. The groups sat at h4 under an h3
       under an h2, so "eCommerce Platforms" and the six beside it were a
       level deeper than anything else on the page at the same importance.
       They are h3 now, one step under this h2, and nothing is skipped.

       The earlier note here argued this had to stay an h3 because demoting
       it to a <p> orphaned the six beneath it. That was right about the
       orphaning and wrong about the remedy: the fix for a block that owns
       six sub-headings is to promote the block, not to keep it a rung
       below the section it is not part of.

       `mh-kick` is unchanged, so it is the same 12px mono rule-flanked
       label it has always been. The level is what it IS; the class is what
       it LOOKS like, and nothing in app/mh.css selects it by tag. */
    <section className="mh-tech" aria-labelledby="tech-h">
      <div className="mh-tech-head">
        <span aria-hidden="true" className="mh-rule" />
        <h2 id="tech-h" className="mh-kick">
          Technology expertise
        </h2>
        <span aria-hidden="true" className="mh-rule" />
      </div>

      <div className="mh-tech-grid yr-rv-group">
        {STACK_GROUPS.map((g) => (
          <section key={g.group} className="mh-tech-group mh-spot yr-rv" aria-labelledby={`tg-${g.group}`}>
            <h3 id={`tg-${g.group}`} className="mh-tech-name">
              {g.group}
            </h3>
            <ul className="mh-tech-items">
              {g.items.map((t) => (
                <li key={t.label} className="mh-tech-item">
                  {t.icon ? (
                    /* A file, not inline SVG. Inlined, 31 marks cost 91 KB
                       of document — the markup once and the same strings
                       again in the RSC flight payload. `aria-hidden` with
                       empty alt: the label beside it is the name. */
                    <img
                      src={stackIcon(t.icon)}
                      alt=""
                      aria-hidden="true"
                      width={15}
                      height={15}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                  <span>{t.label}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}

export function Clients() {
  return (
    <section id="clients" className="mh-cl yr-rv" aria-labelledby="cl-h">
      <div className="mh-cl-head">
        <span aria-hidden="true" className="mh-rule" />
        {/* An h2: it is this section's title. "Technology expertise"
            below is now its own <section> at the same level rather than a
            rung beneath this one — see the note on `TechExpertise` — so
            this h2 owns the brands wall and its qualifier, and nothing
            else. Demoting it still breaks the chain from the hero's h1. */}
        <h2 id="cl-h" className="mh-kick">
          {CLIENTS_LABEL}
        </h2>
        <span aria-hidden="true" className="mh-rule" />
      </div>

      <ClientWall items={CLIENTS} />

      {/* The qualifier. The grid above is a true claim only with this line
          under it — see the warning at the top of lib/clients.ts. */}
      <p className="mh-cl-note">{CLIENTS_NOTE}</p>

      <TechExpertise />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   3 — THE FIGURES — moved into the hero
   ═══════════════════════════════════════════════════════════════

   `Figures` rendered the same four numbers this page's hero now
   carries in its right column. Four tiles directly below the first
   screen meant the strongest evidence on the page sat one scroll
   BELOW the claim it supports, where a reader who bounces off the
   hero never reaches it.

   The data did not move: it is still lib/homepage.ts reading
   lib/career.ts, and components/homepage-sections/hero.tsx takes the
   same `.slice(0, 4)`. What moved is which component renders it.

   `STATS` is no longer imported here: the About plate that read
   `STATS[0]` for its years badge is gone, replaced by the design's
   identity card, and the years figure now appears once on the page,
   in the metrics strip under the hero. */

/* ═══════════════════════════════════════════════════════════════
   4 — THE PROBLEM
   ═══════════════════════════════════════════════════════════════ */

/**
 * The one ink section in the middle of the page, and the only place the
 * page addresses the reader's situation rather than the offer.
 *
 * Two panels with the turn between them: the state they arrived in on the
 * left, what replaces it on the right. Both columns are `grid-auto-rows: 1fr`,
 * so row n on the left lines up with row n on the right at every width — the
 * pairing is the argument, and a card where row three on the left sits beside
 * row four on the right makes it unreadable. The rows are ruled rather than
 * spaced, which is what makes that alignment something a reader can see.
 *
 * Under 900px the card stacks and the two columns become two lists, which is
 * the one width where the pairing is carried by the order rather than by the
 * geometry. That is why the left column's rows name the symptom in bold: read
 * sequentially they still work as "here is the problem, here is the answer".
 */
export function Problems() {
  return (
    <section className="mh-sec mh-pb yr-rv" aria-labelledby="problem-h">
      <div className="mh-in">
        <div className="mh-pb-head">
          <span className="mh-kick">Diagnostic comparison</span>
          <h2 id="problem-h" className="mh-h2">
            Is your tech stack holding back <span className="mh-em">your revenue?</span>
          </h2>
        </div>

        <div className="mh-pb-card">
          <div className="mh-pb-col mh-pb-now">
            <div className="mh-pb-top">
              <span className="mh-pb-tag">Current Bottlenecks</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
            </div>
            <ul>
              {BEFORE_AFTER.map((row) => (
                <li key={row.now.title}>
                  {/* Drawn, not typed. ✕ and ✓ as text are a 13px string
                      inside a 26px disc, which is under the page's 14px
                      floor and is reported as such by the QA sweep — a
                      glyph nobody reads, failing a rule about reading.
                      As a stroked path it is the same mark at any size
                      and matches the panel headers' own icons. */}
                  <span aria-hidden="true" className="mh-pb-i">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    >
                      <path d="m7 7 10 10M17 7 7 17" />
                    </svg>
                  </span>
                  <span>
                    <strong>{row.now.title}</strong>
                    <p>{row.now.note}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* The turn, in the gutter between the two panels.

              The section is called a diagnostic COMPARISON and the two panels
              said so only by standing next to each other. This is the one
              mark that says the right-hand column is what the left-hand one
              becomes, and it costs a 48px column of the grid to say it.

              `aria-hidden`, and not in the DOM order a screen reader needs:
              the panels' own tags already read "Current Bottlenecks" and
              "After My Architecture", which is the same sentence in words. */}
          <span className="mh-pb-turn" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h13" />
              <path d="m12.5 6.2 6 5.8-6 5.8" />
            </svg>
          </span>

          <div className="mh-pb-col mh-pb-after">
            <div className="mh-pb-top">
              <span className="mh-pb-tag">After My Architecture</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9.2" />
                <path d="m8.2 12.2 2.6 2.6 5-5.4" />
              </svg>
            </div>
            <ul>
              {BEFORE_AFTER.map((row) => (
                <li key={row.after.title}>
                  <span aria-hidden="true" className="mh-pb-i">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6.4 12.4 3.8 3.8L17.6 8" />
                    </svg>
                  </span>
                  <span>
                    <strong>{row.after.title}</strong>
                    <p>{row.after.note}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mh-pb-cta">
          <Link href="/ecommerce-audit/" className="mh-btn">
            <span className="mh-roll">
              <span>
                <span>Get an eCommerce audit →</span>
                <span aria-hidden="true">Get an eCommerce audit →</span>
              </span>
            </span>
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5 — SERVICES, AS SIX CHAPTERS
   ═══════════════════════════════════════════════════════════════ */

/**
 * A sticky intro on the left, six chapters threaded on a rail on the right.
 *
 * The chapters and their links are `CHAPTERS` in lib/homepage.ts; the note
 * there says why the service links sit inside the prose rather than beside
 * it. The rail is server-rendered scroll-snap; see the note on it below.
 *
 * Services is the fifth section and not the twelfth. That is the one
 * ordering decision worth calling out: on the page this replaced a buyer
 * passed the problems, the figures, a four-area capability matrix, a 32-item
 * technology grid, an AI position, six case studies, a belief band and nine
 * reasons before reaching the first list of things that could be bought.
 */
export function Services() {
  return (
    <section id="services" className="mh-sec mh-sv yr-rv" aria-labelledby="sv-h">
      <div className="mh-in mh-sg">
        <div className="mh-sg-intro">
          <span className="mh-kick">Services</span>
          <h2 id="sv-h" className="mh-h2">
            One engineer from the platform call to <span className="mh-em">steady growth.</span>
          </h2>
          <p className="mh-lead">
            Six chapters, one connected story. Start with the one you are in now.
          </p>
          <p>
            <Link href="/services/" className="mh-btn-2">
              <span className="mh-roll">
                <span>
                  <span>See every service →</span>
                  <span aria-hidden="true">See every service →</span>
                </span>
              </span>
            </Link>
          </p>
        </div>

        {/* ── Six chapters on a thread ─────────────────────────────
            Back to the rail, which is what the reference does and what
            the owner asked for after a spell as a horizontal row of
            cards. The row was more legible per card and shipped no
            JavaScript; what it lost was the thing this section is for.

            Six cards side by side are six services to choose between.
            Six chapters threaded on one line, with the line filling as
            you descend, are one story about a business over time, and
            the order is the argument: build it, get it found, get
            traffic, convert, measure, grow. The dimming is what makes
            a reader read it in that order rather than scan it.

            The cost is an IntersectionObserver and a state hook. With
            no script, or under `prefers-reduced-motion`, every chapter
            renders at full opacity with the whole rail drawn, which is
            a perfectly good section. */}
        <StoryRail chapters={CHAPTERS} />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   6 — SELECTED WORK
   ═══════════════════════════════════════════════════════════════ */

/**
 * Six case studies on a rail that snaps, with the whole card as the link.
 * `PROJECTS` from lib/homepage.ts is the same array /work/ renders in full,
 * so the homepage cannot show a project the case-study index does not have.
 *
 * ── Three versions, and what each one got wrong ─────────────────────────
 *
 * A CAROUSEL first: one project at a time, a 735px cover photo of stock
 * fashion, a name, an industry, and five projects behind two arrows. Six
 * clicks to see a section whose claim is six, and `role`, `stack` and `no`
 * sat unused in the data the whole time.
 *
 * Then a GRID of all six, which answered that and lost the thing the
 * carousel had: at three up the covers are 400px wide, the section is a
 * contact sheet, and on a phone it was six screens of scrolling.
 *
 * This is the rail: a native horizontal scroller with scroll-snap. Cards
 * are big enough to look at (420px at the shell, 86vw on a phone), three
 * and a bit are in view so the fourth peeking past the edge says there are
 * more, and getting to them is a swipe, a trackpad flick, a Tab, or an
 * arrow — not six clicks through a deck that hides five sixths of itself.
 *
 * The arrows are two buttons carrying `data-rail`; the delegated handler at
 * the foot of app/layout.tsx scrolls the rail by one card and one gap. No
 * client component, no slide index, no transform arithmetic — the browser
 * owns the scroll position, which is also why momentum, overscroll and
 * focus-scrolling behave the way a reader expects them to.
 *
 * `industry` and `stack` rather than a result figure. The result chips in
 * `RESULT_CHIPS` are still placeholders flagged as such, and a performance
 * number is the most quotable claim on the page: it does not go on the
 * homepage until it is in the record.
 */
export function SelectedWork() {
  return (
    <section id="work" className="mh-sec mh-sec--tight yr-rv" aria-labelledby="wk-h">
      <div className="mh-in">
        {/* The lockup every other section on this page has: a mono
            eyebrow, then a display line with its last phrase in the
            italic serif. This was the one `mh-head` with a bare
            heading and no kicker — 92px of "Selected work" over a
            lede, which is why it read as the oldest band on the page
            next to Services and Notes. */}
        <div className="mh-head mh-wk-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Case studies</span>
            <h2 id="wk-h" className="mh-h2">
              Selected <span className="mh-em">work.</span>
            </h2>
          </div>
          <p className="mh-lead">
            Commerce platforms for fashion, nutrition, horticulture, B2B procurement, marketplaces
            and engineering manufacture.
          </p>
        </div>

        {/* The rail. `data-rail` and `data-dir` on the arrows below are
            read by the delegated handler at the foot of app/layout.tsx,
            which scrolls this element by one card plus one gap — so the
            arrows cost no client component and no JavaScript of their
            own, and the rail still works without the script: it is a
            native scroller, so touch, trackpad and Tab all move it. */}
        <ul id="wk-rail" className="mh-wk-rail">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              {/* ── The card ──────────────────────────────────────
                  A 4:5 plate with the cover filling it and the words
                  ON the photograph, under a scrim, rather than a
                  landscape photo in the top half of a white box with
                  three lines of text underneath it.

                  That box is what the section looked like through two
                  rewrites and it is the shape of a blog teaser, not a
                  piece of work: the cover sat in its own compartment
                  doing nothing but filling space, and the card's job
                  — here is a thing I built, for this kind of business,
                  on this stack — was three small lines in a tray.

                  Everything on the plate is white against the scrim,
                  in both themes, because the ground is a photograph in
                  both themes. The scrim reaches 88% black at the foot,
                  which is what makes that safe over a cover as pale as
                  the fashion one and as dark as the nutrition one. */}
              <Link href={`/work/${p.id}/`} className="mh-wk-card">
                <span className="mh-wk-shot">
                  {/* `alt=""`: the industry, the name and the stack are
                      all text in the same link, so a described cover
                      would have a screen reader read the card twice. */}
                  {p.cover ? (
                    <Image
                      src={p.cover}
                      alt=""
                      width={960}
                      height={1200}
                      sizes="(max-width: 700px) 80vw, 380px"
                      loading="lazy"
                    />
                  ) : (
                    <span className="mh-wk-ghost" aria-hidden="true">
                      {p.short}
                    </span>
                  )}
                </span>

                <span className="mh-wk-no" aria-hidden="true">
                  {p.no}
                </span>

                <span className="mh-wk-go" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8.5 7H17v8.5" />
                  </svg>
                </span>

                <span className="mh-wk-body">
                  <span className="mh-wk-k">{p.industry}</span>
                  <b>{p.name}</b>
                  {/* ── The foot: the stack, and the part played ────────
                      `role` has been in `PROJECTS` since the data was
                      written and no version of this section has ever
                      rendered it. It is the field that keeps the card
                      honest: "Magento 2 · Next.js · Varnish" under a
                      project name reads as "I built this", and three of
                      the six were delivery-team work. The brands wall two
                      sections up already carries that qualifier in
                      `CLIENTS_NOTE`; this puts it on the individual claim
                      rather than only on the aggregate one.

                      It is also the thing a buyer is actually scanning
                      for. "Architecture direction" and "Commerce build"
                      are different engagements, and which one a project
                      was is more useful than the third item in its
                      stack. */}
                  <span className="mh-wk-stack">
                    <span>{p.stack}</span>
                    <i>{p.role}</i>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mh-wk-bar">
          <div className="mh-wk-nav">
            <button
              type="button"
              className="mh-wk-arrow"
              data-rail="wk-rail"
              data-dir="-1"
              aria-label="Scroll to previous projects"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="mh-wk-arrow"
              data-rail="wk-rail"
              data-dir="1"
              aria-label="Scroll to next projects"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <Link href="/work/" className="mh-btn-2">
            <span className="mh-roll">
              <span>
                <span>See all projects →</span>
                <span aria-hidden="true">See all projects →</span>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   7 — ABOUT
   ═══════════════════════════════════════════════════════════════ */

/**
 * The portrait, a pull quote and three short paragraphs.
 *
 * The photograph is `PORTRAITS.hero`, the background-removed cut already in
 * the repo, served at three widths; the note on `PORTRAITS` in
 * lib/homepage.ts explains why there are three and not two. It is no longer
 * the LCP element — the hero is type now — so it is `loading="lazy"`.
 *
 * The badge on the plate carries the years figure from `STATS` rather than a
 * star rating. The reference design puts a 5.0 review score here; there are
 * no published reviews to average, and a rating is the one number a visitor
 * will check.
 */
export function About() {
  return (
    <section id="about" className="mh-sec yr-rv" aria-labelledby="ab-h">
      {/* One card around the whole section, which is the design's own
          shape: the prose and the terms are one statement about one
          person, and two bare columns on the page ground read as two
          unrelated blocks that happen to be adjacent. */}
      <div className="mh-in">
        <div className="mh-ab-card">
          <div className="mh-ab">
            <div className="mh-ab-body">
              <span className="mh-kick">About • Direct Principal Ownership</span>
              <h2 id="ab-h" className="mh-h2">
                One person, <span className="mh-em">end to end.</span>
              </h2>

              {/* A ruled quote rather than a hanging serif one. The rule
                  is the only place in this section the accent appears,
                  and it marks the sentence the rest of the column is
                  there to support. */}
              <blockquote className="mh-ab-quote">
                <p>
                  “The platform decision is the one a business cannot easily reverse. That is the
                  part worth getting right.”
                </p>
              </blockquote>

              <div className="mh-ab-copy">
                {/* Three short paragraphs rather than two 40-word ones. The
                    measure here is 68 characters and a 40-word sentence sets
                    to four lines of it, which on a page whose other prose runs
                    to two is where a reader starts skimming. Each paragraph
                    answers one thing now: what, how, and whether I am free. */}
                <p>
                  Senior software developer and technology consultant, based in{' '}
                  <strong>Vadodara, Gujarat, India</strong>. I work across Magento 2 and Adobe
                  Commerce, Shopify and Shopify Plus, WooCommerce, headless storefronts, and the
                  generative AI layer now sitting on top of all of them.
                </p>
                <p>
                  Architecture, delivery and the measurement afterwards are one job here, so
                  nothing is lost in the handover between the consultant who scoped it and the team
                  that built it.
                </p>
                <p className="mh-ab-free">
                  Available for project work, remote development and long-term contracts,
                  worldwide.
                </p>
              </div>

              {/* Two, not three. The design has two here, and the résumé
                  is linked four other times on this page, so the third
                  button was spending the row on a link already made. */}
              <div className="mh-ctas">
                <Link href="/contact/" data-event="contact_cta_click" className="mh-btn">
                  <span className="mh-roll">
                    <span>
                      <span>Say hello</span>
                      <span aria-hidden="true">Say hello</span>
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.4 2.6 11 13" />
                    <path d="M21.4 2.6 14.8 21.4l-3.8-8.4-8.4-3.8Z" />
                  </svg>
                </Link>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener" className="mh-btn-2">
                  <span className="mh-roll">
                    <span>
                      <span>LinkedIn ↗</span>
                      <span aria-hidden="true">LinkedIn ↗</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* The identity card and the three terms are one column: the
                card says who, the terms say what that buys. */}
            <div className="mh-ab-side">
              <div className="mh-ab-id">
                <span className="mh-ab-id-ph">
                  <Image
                    src={PORTRAITS.hero}
                    alt={`${NAME}, ${LOCATION}`}
                    width={960}
                    height={1200}
                    sizes="96px"
                    loading="lazy"
                  />
                </span>
                <span className="mh-ab-id-t">
                  <span className="mh-ab-id-pill">
                    <i aria-hidden="true" />
                    Direct Consultant
                  </span>
                  <b>{NAME}</b>
                  <span className="mh-ab-id-l">
                    {LOCATION} • Serving US, UK, EU, UAE and IN
                  </span>
                </span>
              </div>

              {/* ── The three terms ───────────────────────────────────
                  What gets decided, who builds it, and how it is judged
                  afterwards. The third takes the ink ground: three
                  identical cards read as a list, and one inverted says
                  the last is the one the work is measured against. */}
              <ol className="mh-ab-pillars">
                {ABOUT_PILLARS.map((p) => (
                  <li key={p.no} className="mh-ab-pillar mh-spot">
                    <span className="mh-ab-pillar-top">
                      <span className="mh-ab-pillar-k">
                        <b aria-hidden="true">{p.no}</b> · {p.kicker}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {p.icon.map((d) => (
                          <path key={d} d={d} />
                        ))}
                      </svg>
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   8 — THE PROCESS
   ═══════════════════════════════════════════════════════════════ */

/**
 * Five cards on a horizontal rail, alternating ink and paper. From 768px
 * up the section PINS and the rail is driven by the page's own scroll:
 * the page holds still until the five steps have gone past, which is what
 * the owner asked for.
 *
 * ── Why this is two layouts and not one ─────────────────────────────────
 *
 * The rail was a `scroll-snap-type: x mandatory` strip and the pin was
 * refused, for reasons that were right about the implementation of the
 * time: a pinned section driven by a scroll listener takes a fixed 320vh
 * whatever is in it, cannot be moved by a keyboard, and traps a reader who
 * wants past it.
 *
 * Two of those three are not true of the pin built here.
 *
 *   It is driven by a CSS view-timeline, not a listener, so the thing
 *   moving the rail is the page scroll itself — a keyboard's space bar,
 *   arrow keys and Page Down drive it exactly as a wheel does, because
 *   they are the same scroll. No JavaScript ships for it at all.
 *
 *   The pinned height is computed from the rail — five cards, four gaps
 *   and two gutters, less one viewport — rather than being a round 320vh,
 *   so the scroll it costs is the scroll the rail actually needs and the
 *   travel is roughly 1:1 with the wheel.
 *
 * The third is real and is the trade the owner accepted: a reader who
 * wants past the section scrolls through it. That is what pinning is.
 *
 * Everything else keeps the snap rail, and not as a consolation —
 * `@supports (animation-timeline: view())` guards the pin, so a browser
 * without scroll-driven animation gets the rail rather than a broken pin;
 * `prefers-reduced-motion` gets the rail because a section that moves
 * sideways under a still finger is exactly what that setting asks about;
 * and under 768 the rail stays, because a horizontal swipe is the natural
 * gesture on a phone and pinning fights the thumb that already works.
 *
 * The steps are `APPROACH` from lib/homepage.ts, which /how-we-work/
 * renders as prose from the same array.
 */
export function Process() {
  return (
    <section id="process" className="mh-sec mh-pc yr-rv" aria-labelledby="pc-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Process</span>
            <h2 id="pc-h" className="mh-h2">
              From first message
              <br />
              to live.
            </h2>
          </div>
          <p className="mh-lead">
            Five steps, and each one ends with something you are handed rather than something you
            are told.
          </p>
        </div>
      </div>

      {/* Three wrappers, and two of them do nothing until the pin is on:
          `mh-pc-pin` is the tall element the view-timeline is read from,
          `mh-pc-stick` is what sticks and clips. Unpinned they are plain
          divs and the rail renders exactly as it did. */}
      <div className="mh-pc-pin">
        <div className="mh-pc-stick">
          <div className="mh-in">
            <ol className="mh-pc-rail">
              {APPROACH.map((step) => (
                <li key={step.no} className="mh-step mh-spot">
                  <div className="mh-step-top">
                    <span aria-hidden="true" className="mh-step-no">
                      {step.no}
                    </span>
                    <span className="mh-kick">Step {step.no}</span>
                  </div>
                  <div className="mh-step-b">
                    <h3>{step.name}</h3>
                    <p>{step.body}</p>
                    <span className="mh-step-get">
                      <span className="mh-step-get-k">You get</span>
                      {APPROACH_DELIVERABLE[step.no]}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* The one thing pinning takes away is knowing how much of a
              section is left, so it is given back: a rule along the
              bottom of the frame that fills on the same timeline as the
              pan. Decorative — the steps are numbered and the numbers
              are the real progress indicator for anyone not looking at
              it. Hidden entirely when the rail is not pinned. */}
          <span aria-hidden="true" className="mh-pc-bar" />
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   9 — REVIEWS
   ═══════════════════════════════════════════════════════════════ */

/**
 * The testimonial wall, and the one section on this page that is
 * deliberately unfinished.
 *
 * `TESTIMONIALS` in lib/testimonials.ts holds three slots with
 * `placeholder: true` and no quotes, and the note there says why: a
 * fabricated quote attributed to a named person at a named company is a
 * false statement about a real third party, and CONTENT-PRINCIPLES.md §1
 * rules it out. The reference design has eight real five-star reviews here
 * with names, roles and sources; inventing the equivalent is not a design
 * decision, it is a lie with a star rating on it.
 *
 * So the cards render the SHAPE of a testimonial with the slots visibly
 * empty, and the section says out loud that it is waiting on real ones. The
 * day a quote arrives: write it into lib/testimonials.ts and set
 * `placeholder: false`. The card fills in and the notice disappears, because
 * both read the same flag.
 */
export function Reviews() {
  const real = TESTIMONIALS.filter((t) => !t.placeholder);
  const anyReal = real.length > 0;

  return (
    <section id="reviews" className="mh-sec mh-rv yr-rv" aria-labelledby="rv-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Reviews</span>
            <h2 id="rv-h" className="mh-h2">
              In clients&rsquo;
              <br />
              own words.
            </h2>
          </div>

          {anyReal ? (
            <p className="mh-rv-score">
              <b>{real.length}</b>
              <span className="mh-rv-by">
                <b>published reviews</b>
                {/* "attributed by role" and not "attributed, and
                    checkable": these are real client feedback given
                    without names, so the page should say what it can
                    stand behind rather than imply a verifiable byline
                    it does not have. See lib/testimonials.ts. */}
                <span>attributed by role, at the clients&rsquo; request</span>
              </span>
            </p>
          ) : (
            <p className="mh-rv-score">
              <span className="mh-rv-by">
                <b>No published reviews yet</b>
                <span>
                  The slots below are empty on purpose. A quote nobody said is not a review.
                </span>
              </span>
            </p>
          )}
        </div>

        <div className="mh-rv-grid">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="mh-rv-card mh-spot"
              data-empty={t.placeholder ? 'true' : undefined}
            >
              {t.placeholder ? (
                <div className="mh-rv-slot" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              ) : (
                <div>
                  <div className="mh-rv-top">
                    <span className="mh-rv-src">Client</span>
                  </div>
                  <blockquote>“{t.quote}”</blockquote>
                </div>
              )}

              {/* ── The attribution ──────────────────────────────────
                  An initials disc beside the name, which is the card
                  treatment in the owner's mockup. The initials come
                  from whatever `name` holds, so a real company name
                  dropped into lib/testimonials.ts later produces the
                  right disc with no change here.

                  What the mockup also puts on these cards is a row of
                  five stars on every one and a "5.0 track record"
                  badge above them. There is no rating behind either:
                  none of these clients scored anything, the brief
                  rules out fabricated ratings by name, and lib/schema
                  deliberately emits no `aggregateRating`. The disc is
                  the part of that card that is true. */}
              <figcaption className="mh-rv-by">
                {t.placeholder ? (
                  <span>Awaiting a real, attributable quote</span>
                ) : (
                  <>
                    <span aria-hidden="true" className="mh-rv-pic">
                      {t.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </span>
                    <span className="mh-rv-who">
                      <b>{t.name}</b>
                      <span>{t.role}</span>
                    </span>
                  </>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   10 — FAQ
   ═══════════════════════════════════════════════════════════════ */

/**
 * Six questions, as native `<details>`.
 *
 * ── Why not a button and a height animation ──────────────────────────────
 *
 * The reference design builds this as a button with `aria-expanded` and a
 * `grid-template-rows: 0fr → 1fr` transition. That is a correct disclosure
 * widget and it needs state, a client boundary and the markup to stay in
 * sync with the attribute.
 *
 * `<details>` is a disclosure widget to a screen reader with no ARIA at all,
 * opens with scripting off, and in Chromium is searchable by the browser's
 * own find-in-page. The cost is that the open transition is instant, which
 * is a fair trade for a component that ships zero JavaScript on a page whose
 * answers are the thing a buyer reads last before enquiring.
 *
 * Six of fourteen, sliced against `HOME_FAQ_COUNT`, and the other eight are
 * on /faq/ — which is also where the FAQPage node is emitted, so the two
 * pages cannot claim the same question.
 */
export function Faq() {
  return (
    <section id="faq" className="mh-sec mh-fq yr-rv" aria-labelledby="fq-h">
      <div className="mh-fq-in">
        <div className="mh-fq-l">
          <span className="mh-kick">FAQ</span>
          <h2 id="fq-h" className="mh-h2">
            Before you
            <br />
            <span className="mh-em">enquire.</span>
          </h2>
          <p className="mh-lead">
            Message me before you commit to anything. The platform recommendation and the first read
            on what it will take are free.
          </p>
          <p>
            <Link href="/faq/" className="mh-btn-2">
              <span className="mh-roll">
                <span>
                  <span>All questions →</span>
                  <span aria-hidden="true">All questions →</span>
                </span>
              </span>
            </Link>
          </p>
        </div>

        <div className="mh-fq-r">
          {FAQS.slice(0, HOME_FAQ_COUNT).map((item) => (
            <details key={item.no}>
              <summary>
                {/* The index, in the page's mono. Every other list on
                    this page is numbered — the process steps, the work
                    cards, the about pillars — and six unnumbered rows
                    in the middle of them read as a widget rather than
                    as part of the page. It also gives the question a
                    left edge to start from, which is what the answer
                    below then aligns to. */}
                <span aria-hidden="true" className="mh-fq-no">
                  {item.no}
                </span>
                <span className="mh-fq-q">{item.q}</span>
                <span aria-hidden="true" className="mh-fq-sign">
                  +
                </span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   11 — NOTES
   ═══════════════════════════════════════════════════════════════ */

/**
 * The three most recent articles, as wide cards.
 *
 * `WRITING` in lib/brand.ts is the newest-first slice of every published
 * post, so this section cannot fall behind /insights/ and cannot surface a
 * draft. The card is a single anchor wrapping the image and the body, which
 * is why the hover moves both.
 */
export function Notes() {
  const posts = WRITING.slice(0, 3);

  return (
    <section id="insights" className="mh-sec mh-bt yr-rv" aria-labelledby="bt-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Notes</span>
            <h2 id="bt-h" className="mh-h2">
              Notes on commerce, <span className="mh-em">architecture and AI.</span>
            </h2>
          </div>
          <p className="mh-lead">
            What the work actually turned up, written down while it was still fresh.
          </p>
        </div>

        {/* ── An index, not a card wall ───────────────────────────

            Three versions of this section were cards: three
            full-width bands, then three equal teasers, then a lead
            and two rows. The page already answers in cards — the
            work plates, the review cards, the process cards, the FAQ
            rows — and a fourth set of them at the foot of it is the
            reason this band kept reading as filler.

            So the articles are an index: a rule, a number, the date,
            the title at display size, and the cover as a plate on
            the right. It is the shape a journal uses, it is read in
            one pass rather than compared three ways, and it is 450px
            instead of 1,250. */}
        <ol className="mh-bt-list">
          {posts.map((post, i) => (
            <li key={post.slug}>
              <Link href={`/insights/${post.slug}/`} className="mh-bt-row">
                <span aria-hidden="true" className="mh-bt-no">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="mh-bt-main">
                  <span className="mh-bt-meta">
                    <span>{post.date}</span>
                    {post.readTime ? <span>· {post.readTime}</span> : null}
                  </span>
                  <span className="mh-bt-title">{post.title}</span>
                  <span className="mh-bt-ex">{post.summary}</span>
                </span>

                {/* The cover, as a plate on the rule rather than the
                    top half of a card. `alt=""`: the title is in the
                    same link. */}
                <span className="mh-bt-img">
                  {post.img ? (
                    <Image
                      src={post.img}
                      alt=""
                      width={640}
                      height={400}
                      sizes="200px"
                      loading="lazy"
                    />
                  ) : null}
                </span>

                <span aria-hidden="true" className="mh-bt-go">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8.5 7H17v8.5" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="mh-foot-link">
          <Link href="/insights/" className="mh-btn-2">
            <span className="mh-roll">
              <span>
                <span>Every article →</span>
                <span aria-hidden="true">Every article →</span>
              </span>
            </span>
          </Link>
        </p>
      </div>
    </section>
  );
}
