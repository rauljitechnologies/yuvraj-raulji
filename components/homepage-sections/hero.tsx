import Link from 'next/link';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * HOMEPAGE HERO — the first screen, and the only h1 on the site's front page
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Full viewport height (`100svh`, not `100vh`, so a mobile browser's
 * collapsing toolbar does not crop the calls to action). The availability chip
 * is pinned to the top of the content box and the headline, the lede and the
 * buttons are pushed to the bottom by `justify-content: space-between`, which
 * is what gives the screen its one large empty field and puts the reading
 * matter where the thumb already is.
 *
 * ── The headline, and why it is authored as three lines ──────────────────
 *
 * Each line is a `<span style="display:block">`, so the break is a decision
 * rather than whatever the measure happens to do at 1440px. At 184px and 0.86
 * line height the three lines are one block of type with no gap between them,
 * and a reflowed break would put "that" alone on line two on a laptop.
 *
 * One word takes the gradient: the outcome. Not a whole line — a coloured line
 * reads as decoration, a coloured word reads as emphasis — and not two words,
 * because the second one then has to compete with the first.
 *
 * ── Why there is no portrait on this screen ──────────────────────────────
 *
 * The hero this replaced was a two-column grid with a cutout portrait on a red
 * plate occupying 45% of the first screen, and that portrait was the LCP
 * element: 118 KB deciding mobile LCP, measured at 3.35s under Slow 4G against
 * a 2.5s budget. The reference design puts the face in the header wordmark and
 * again in the about section, and leaves the first screen to the type.
 *
 * So the LCP element here is text. Nothing above the fold waits on an image
 * decode, and nothing above the fold waits on JavaScript either: the shapes
 * behind the headline are CSS, the pulse on the chip is a keyframe, and there
 * is no reveal wrapper in this component at all.
 *
 * ── The decorative cluster ───────────────────────────────────────────────
 *
 * Three rings on a slow 18s drift, top right, `aria-hidden`, and stopped
 * outright under `prefers-reduced-motion`. The reference renders this as a
 * custom element driving a canvas; three bordered divs with radial-gradient
 * fills get the same quiet geometry for no script and no paint cost worth
 * measuring.
 */
export function Hero() {
  return (
    <section id="top" className="mh-hero" aria-labelledby="hero-title">
      <div aria-hidden="true" className="mh-shapes">
        <i />
        <i />
        <i />
      </div>

      <div className="mh-hero-row">
        {/* The availability line, in the one place on the site it is
            unambiguously about today. It used to be a 46-character uppercase
            mono sentence in the header bar, where it competed with five nav
            links and a button for one row.

            Sentence case, not the uppercase `AVAILABILITY_CHIP` from
            lib/identity.ts: that constant is tracked at 0.12em for a 12px
            mono label, and this is a 14px sentence in the body face. The
            claim is the same one — `AVAILABILITY` states it in full in the
            footer and on /remote-collaboration/. */}
        <p className="mh-chip">
          <span aria-hidden="true" className="mh-pulse" />
          Available for project work and remote contracts
        </p>
      </div>

      <div className="mh-hero-body">
        <h1 id="hero-title" className="mh-h1">
          {/* The trailing space in each line is load-bearing. JSX drops
              whitespace that spans a newline, so with the spans set to
              `display: inline` under 560px (see app/mh.css) the three lines
              rendered as "Commerceplatformsthatdrivegrowth." */}
          <span>Commerce </span>
          <span>platforms that </span>
          <span>
            drive <b>growth.</b>
          </span>
        </h1>

        <div className="mh-hero-foot">
          {/* Two sentences, not one.

              The single-sentence version ran to 193 characters and ended
              "…with generative AI and automation on top of it", where the
              last five words carry no information and the reader has been
              holding a nine-item list open since the verb. Split at the
              list's end, the first sentence is what is built and on what,
              and the second is what it has to be. It also comes back to
              three lines at 1440 from four. */}
          <p className="mh-lead">
            I plan, architect and build commerce on Magento 2, Adobe Commerce, Shopify Plus,
            WooCommerce, Next.js, React and headless. Fast, search-ready, and with the generative
            AI and automation layer on top.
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

            <a href="#work" className="mh-btn-2 mh-btn-2--lg">
              <span className="mh-roll">
                <span>
                  <span>View my work</span>
                  <span aria-hidden="true">View my work</span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
