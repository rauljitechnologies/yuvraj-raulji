import Link from 'next/link';
import { LOCATION, NAME, ROLE_PARTNER, ROLE_TITLE } from '../../lib/identity';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * HOMEPAGE HERO — the first screen, and the only h1 on the site's front page
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The composition and the type are written up over section 1 of app/mh.css,
 * next to the values that express them. What belongs here is why this screen
 * is shaped the way it is, because it has now been three shapes.
 *
 * ── The shape, and whose decision it was ─────────────────────────────────
 *
 * The reference design's hero is a left-aligned value-proposition headline, a
 * lede, two calls to action and then a client marquee, with no photograph —
 * the portrait appears only as a thumbnail in its navigation. This page
 * shipped that shape for a fortnight, was rebuilt around the owner's name and
 * his studio portrait, and was then returned to this shape at his explicit
 * request: the reference's structure, the brand's own colour, his own content.
 *
 * That is an owner decision about his own shopfront and it is recorded here
 * rather than argued with. What IS worth recording is the one cost, because
 * it is measurable and it has been mitigated rather than ignored.
 *
 * ── The cost: the page's own keyword ─────────────────────────────────────
 *
 * lib/content-map.ts gives this page the primary keyword `yuvraj raulji`. A
 * value-proposition h1 does not contain it, so with this shape the page is
 * once again ranking for a name its first screen does not say.
 *
 * The signature line under the calls to action is the answer. It carries the
 * name, both halves of the positioning and the location, in the first
 * viewport, in visible prose — which is what scripts/check-keywords.mjs
 * measures and what an entity resolver reads. It is not an h1, and that is a
 * real difference; it is also the difference between the keyword being on the
 * first screen and not being on it at all.
 *
 * It reads as a signature under the ask rather than as a label stuck on the
 * top, which is the one place a personal site can put its own name without
 * it competing with the offer.
 *
 * ── Why there is no portrait on this screen ──────────────────────────────
 *
 * Because the reference has none and that is the shape that was asked for.
 * The photograph is not unused: it is on /about/, which is where a reader who
 * wants to know who this is has already chosen to go, and the derivatives in
 * public/assets/home/ are the ones that page serves.
 *
 * The practical consequence is that the LCP element on this screen is text
 * again. Nothing above the fold waits on an image decode, and nothing above
 * the fold waits on JavaScript: the shapes are CSS, the pulse is a keyframe,
 * and there is no reveal wrapper in this component at all.
 */
export function Hero() {
  return (
    <section id="top" className="mh-hero" aria-labelledby="hero-title">
      <div className="mh-hero-inner">
        {/* Sentence case rather than the uppercase AVAILABILITY_SHORT
            constant: that one is tracked at 0.12em for a 12px mono label and
            states the claim in full in the footer and on
            /remote-collaboration/. This is the same claim at the length a
            first screen can carry. */}
        <p className="mh-chip">
          <span aria-hidden="true" className="mh-pulse" />
          Available for project work and remote contracts
        </p>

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

        {/* Two sentences, not one.

            The single-sentence version ran to 193 characters and ended
            "…with generative AI and automation on top of it", where the last
            five words carry no information and the reader has been holding a
            nine-item list open since the verb. Split at the list's end, the
            first sentence is what is built and on what, and the second is
            what it has to be. */}
        <p className="mh-hero-lead">
          I plan, architect and build commerce on Magento&nbsp;2, Adobe Commerce, Shopify Plus,
          WooCommerce, Next.js, React.js, Node.js and headless. Fast, search-ready, and with the
          generative AI and automation layer on top.
        </p>

        {/* Directly under the lede, which is the one change from the shape
            this page carried before. They used to sit bottom-RIGHT while the
            lede sat bottom-left, with about 400px of nothing between them, so
            the eye finished the sentence and then had to go looking for the
            next step. The reference puts them under the sentence they follow
            from and it is right to. */}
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

        {/* The signature. See the note at the top of this file: this is where
            the page's own primary keyword lives now that the h1 states the
            offer instead of the name. */}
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
    </section>
  );
}
