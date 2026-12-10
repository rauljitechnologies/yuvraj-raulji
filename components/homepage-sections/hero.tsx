import Link from 'next/link';
import { STATS } from '../../lib/homepage';
import { LOCATION, NAME } from '../../lib/identity';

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
 * So the headline takes the search term and the outcome, and the platform
 * names come out of the prose entirely. They were a mono row under the
 * headline for one release; the owner removed it, and the first screen is
 * better for it — the headline, one sentence, two buttons and the figures
 * is already four things competing, and a ninth line of uppercase mono was
 * the fifth.
 *
 * The names did not leave the PAGE, which is what matters for search: the
 * stack row under the client wall carries all ten of them in visible text,
 * which is what scripts/check-keywords.mjs reads, and the <title>, the
 * meta keywords and eleven sections of prose carry them again. Nothing was
 * lost but the repetition.
 *
 * ── Where the page's own primary keyword lives ───────────────────────────
 *
 * lib/content-map.ts gives this page `yuvraj raulji`, and a
 * value-proposition h1 does not contain it.
 *
 * A signature line under the calls to action used to carry the name, both
 * halves of the positioning and the location. The owner removed it, and
 * the column is tighter for it — it was a fifth block under four.
 *
 * The name is still in the first viewport: the header wordmark sets
 * "Yuvraj" and "Raulji" either side of the portrait in the brand crimson,
 * and its link carries `aria-label="Yuvraj Raulji, home"`. The <title>,
 * the Person node, the footer and /about/ carry it in full besides, and
 * scripts/check-keywords.mjs matches word by word against the whole page,
 * so the gate holds.
 *
 * It is worth knowing that this is the weakest the homepage's own name
 * signal has been, and that the header is now carrying it alone above the
 * fold, before anything else comes out of this column.
 */
export function Hero() {
  /* Four, not five. `CAREER_STATS` has a fifth — "40+ Brands Served" —
     and the client wall two screens down now shows forty-eight marks,
     which is the same claim made better. */
  const figures = STATS.slice(0, 4);

  return (
    <>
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
              {/* ── Two lines, chosen by measurement ──────────────────────
                  Six break patterns were rendered at 152.64px and measured
                  against the 1312px shell. This one fills 90% of it with 9%
                  mean raggedness; the three-line set it replaces filled 74%
                  with 27%, which is why the block read thin and stepped
                  against the reference's. The one fuller option, breaking
                  after "Turning Ideas", came to 1264px on a 1312 shell and
                  left 48px of air, which is too tight to survive the widths
                  between the clamp's stops.

                  The trailing space on the first line is load-bearing. JSX
                  drops whitespace that spans a newline, so with the spans
                  set to `display: inline` under 560px (see app/mh.css) the
                  lines rendered as one run-together word. */}
              <span>Turning Ideas Into </span>
              <span>
                Digital <b>Growth.</b>
              </span>
            </h1>

            {/* ── The foot row ─────────────────────────────────────────
                The lede and the buttons share one row below the headline,
                the lede held to its own measure on the left and the buttons
                pushed to the shell's right edge. That is the reference's
                composition, measured at 1440: a 500px paragraph at x=64 and
                the two links ending at x=1376, with the headline running the
                full 1312 above both. */}
            <div className="mh-hero-foot">
              <p className="mh-hero-lead">
                I am a Software Developer and Technology Strategist specializing in eCommerce
                development, web application architecture and digital technology solutions.
              </p>

              <div className="mh-ctas">
                <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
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
            </div>
          </div>

          {/* Every figure links to the page that evidences it, which is what
              `STAT_LINKS` exists for. A number on a personal site that cannot
              be checked is a number nobody believes. */}
          {/* ── The portrait ─────────────────────────────────────────────
              `yr-portrait-*`, not `PORTRAITS.hero`: there are two source
              photographs in the repo and the About plate already uses the
              other one, so the hero does not open with the same picture the
              page repeats two sections later.

              Three cuts and a `sizes` that states the real box. The plate is
              about 300px at 1024 and 440px at 1920, so a DPR-2 phone needs
              around 880 and the 1040 covers it; the 480 genuinely serves the
              narrow stacked layout rather than being skipped. It is the LCP
              candidate on this screen alongside the headline, so it is
              `priority` and not lazy. */}
          <div className="mh-hero-shot">
            {/* A plain <img> with its own srcset, not next/image, for the
                reason written over the client grid in ./sections.tsx:
                `output: 'export'` turns the optimiser off, so next/image
                ships a wrapper and whatever single file it was handed. It
                was handed the 1040, which then became the LCP element on
                every viewport including a phone.

                Three cuts and a `sizes` that states the real box. The
                plate is 320px below 1024 and 440px above 1440, so a DPR-1
                desktop takes the 480 at 11 KB where it was taking the 1040
                at 34 KB. `fetchpriority="high"` keeps it on the critical
                path without the wrapper. */}
            <img
              src="/assets/home/yr-portrait-720.webp"
              srcSet="/assets/home/yr-portrait-480.webp 480w, /assets/home/yr-portrait-720.webp 720w, /assets/home/yr-portrait-1040.webp 1040w"
              sizes="(max-width: 1023px) 320px, (max-width: 1440px) 34vw, 440px"
              alt={`${NAME}, ${LOCATION}`}
              /* 1240, not the file's 1456: the CSS crops this to
                 `aspect-ratio: 1040 / 1240`, and width/height exist to
                 reserve the box the page will actually draw. Stating the
                 file's own ratio reserves a taller box than the one that
                 appears. */
              width={1040}
              height={1240}
              fetchPriority="high"
              decoding="async"
            />
          </div>

        </div>
      </section>

      {/* ── The record, lifted out of the hero ────────────────────────
          Four figures inside the hero made the first screen a photograph,
          a headline, a paragraph, two buttons and a four-column data
          strip. The reference's first screen carries one headline and
          almost nothing else, and the air is the whole effect; this had
          no air left to give.

          They keep their position directly under the hero, so a reader
          still meets the proof immediately, but on their own quiet band
          where they are read rather than crowded past. */}
      <section className="mh-record yr-rv" aria-label="The record">
        <div className="mh-in">
          <ul className="mh-hero-figs">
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
    </>

  );
}
