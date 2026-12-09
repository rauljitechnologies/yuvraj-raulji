import Link from 'next/link';
import { LOCATION, NAME, ROLE_PARTNER, ROLE_TITLE, SPECIALTIES } from '../../lib/identity';
import { STATS } from '../../lib/homepage';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * HOMEPAGE HERO — the first screen, and the only h1 on the site's front page
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The composition and the type are written up over section 1 of app/mh.css.
 * What belongs here is the content decisions, because the shape of this
 * screen has been argued three times and the copy twice.
 *
 * ── The shape ────────────────────────────────────────────────────────────
 *
 * The reference design's hero: left-aligned value-proposition headline, a
 * lede, two calls to action, a client marquee underneath, no photograph.
 * That is the owner's explicit choice and it is recorded rather than argued
 * with.
 *
 * What it left was an empty right half — the reference fills that with
 * nothing and gets away with it because its headline runs the full width.
 * This one does not. So the right column carries the four figures.
 *
 * ── Why the figures, and why they are not also a section any more ────────
 *
 * They were a band of four tiles directly below this screen, which meant
 * the strongest evidence on the page sat one scroll BELOW the claim it
 * supports. A reader who bounces off the hero never reaches it.
 *
 * Moving them into the hero puts the claim and its proof in the same
 * viewport, and it is the only content that could go there honestly: it is
 * measured, it is already on the page, and it is sourced from
 * lib/career.ts rather than written to fill a column. The standalone
 * `Figures` section is gone with the move — the same four numbers twice on
 * one page is worse than an empty column.
 *
 * ── The copy, and what "SEO friendly" meant here ─────────────────────────
 *
 * The headline was "Commerce platforms that drive growth." It is a good
 * line and it contained no term anybody searches: "commerce platforms" is
 * a category nobody types, and the word a buyer types is "eCommerce".
 *
 * The lede was worse in the other direction — nine platform names in one
 * comma list, which is a keyword dump wearing a sentence, and the reader
 * has to hold the whole list open before the verb pays off.
 *
 * So the two swap jobs. The headline takes the search term and the
 * outcome. The platform names come out of the prose and become a scannable
 * mono row, which is the format they were always trying to be and which
 * puts every one of them in visible text where
 * scripts/check-keywords.mjs and an entity resolver both read it. The lede
 * is then free to be a sentence about the work.
 *
 * ── Where the page's own primary keyword lives ───────────────────────────
 *
 * lib/content-map.ts gives this page `yuvraj raulji`, and a
 * value-proposition h1 does not contain it. The signature line under the
 * calls to action carries the name, both halves of the positioning and the
 * location, in the first viewport in visible prose. It is not an h1 and
 * that is a real difference; it is also the difference between the keyword
 * being on the first screen and not being there at all.
 */
export function Hero() {
  /* Four, not five. `CAREER_STATS` has a fifth — "40+ Brands Served" —
     and the client wall two screens down now shows forty-eight marks,
     which is the same claim made better. */
  const figures = STATS.slice(0, 4);

  return (
    <section id="top" className="mh-hero" aria-labelledby="hero-title">
      <div className="mh-hero-inner">
        <div className="mh-hero-say">
          {/* Sentence case rather than the uppercase AVAILABILITY_SHORT
              constant: that one is tracked at 0.12em for a 12px mono label
              and states the claim in full in the footer and on
              /remote-collaboration/. This is the same claim at the length a
              first screen can carry. */}
          <p className="mh-chip">
            <span aria-hidden="true" className="mh-pulse" />
            Available for project work and remote contracts
          </p>

          <h1 id="hero-title" className="mh-h1">
            {/* The trailing space in each line is load-bearing. JSX drops
                whitespace that spans a newline, so with the spans set to
                `display: inline` under 560px (see app/mh.css) the lines
                rendered as one run-together word. */}
            <span>eCommerce </span>
            <span>platforms that </span>
            <span>
              drive <b>growth.</b>
            </span>
          </h1>

          {/* The platform row.

              These nine names were a comma list inside the lede. As a row
              they are scannable, they are still visible text, and they stop
              the sentence below having to carry them. `SPECIALTIES` is in
              lib/identity.ts and its comment says it was sized for exactly
              this — "eight, because that is what fits on two lines at the
              narrowest breakpoint" — and then it was never used here. */}
          <ul className="mh-hero-stack" aria-label="Platforms and stack">
            {SPECIALTIES.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <p className="mh-hero-lead">
            I plan, architect and build the platform, the integrations and the search behind it,
            then keep it fast as the catalogue grows. Generative AI and automation sit on top, doing
            work that is documented and reviewable rather than magic.
          </p>

          <div className="mh-ctas">
            <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
              <span aria-hidden="true" className="mh-dot" />
              <span className="mh-roll">
                <span>
                  <span>Start a project</span>
                  <span aria-hidden="true">Start a project</span>
                </span>
              </span>
            </Link>

            <Link href="/work/" data-event="cta_click" className="mh-btn-2 mh-btn--lg">
              <span className="mh-roll">
                <span>
                  <span>View my work</span>
                  <span aria-hidden="true">View my work</span>
                </span>
              </span>
            </Link>
          </div>

          {/* The signature. See the note at the top of this file: this is
              where the page's own primary keyword lives. */}
          <p className="mh-hero-sig">
            <span className="mh-hero-sig-name">{NAME}</span>
            <span aria-hidden="true" className="mh-hero-sig-sep" />
            <span>{ROLE_PARTNER}</span>
            <span aria-hidden="true" className="mh-hero-sig-sep" />
            <span>{ROLE_TITLE}</span>
            <span aria-hidden="true" className="mh-hero-sig-sep" />
            <span>{LOCATION}</span>
          </p>
        </div>

        {/* Every figure links to the page that evidences it, which is what
            `STAT_LINKS` exists for. A number on a personal site that cannot
            be checked is a number nobody believes. */}
        <ul className="mh-hero-figs" aria-label="The record">
          {figures.map((stat) => (
            <li key={stat.label}>
              <Link href={stat.href ?? '/experience/'}>
                <span className="mh-hero-fig-v">{stat.value}</span>
                <span className="mh-hero-fig-l">{stat.label}</span>
                <span className="mh-hero-fig-n">{stat.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
