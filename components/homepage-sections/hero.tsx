import Link from 'next/link';
import { AVAILABILITY_SHORT, LOCATION, TIMEZONE } from '../../lib/identity';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * HOMEPAGE HERO — the first screen, and the only h1 on the site's front page
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The composition, the type and the LCP arithmetic are all written up over
 * section 1 of app/mh.css, next to the values that express them. What belongs
 * here is the three decisions that are made in this file rather than in the
 * stylesheet.
 *
 * ── Why the name is the h1 ───────────────────────────────────────────────
 *
 * It read "Commerce platforms that drive growth." — a value proposition, and
 * a good one, with one problem: lib/content-map.ts gives this page the
 * primary keyword `yuvraj raulji`, and the first screen did not contain it.
 * The page was ranking for a name it never said.
 *
 * So the h1 is the name and the role, both inside it, which is what the brief
 * asks for and what entity resolution wants: the <title>, this heading, the
 * Person node in lib/schema-brand.ts and the Open Graph card now state one
 * identity in the same words. Three different descriptions of one person
 * across title, heading and markup is the fastest way to stop a search engine
 * resolving an entity confidently, and that was the state of this file twice.
 *
 * The commerce vocabulary did not leave the page with the old headline. It is
 * in the lede below, in the <title>, and in all eleven sections under it.
 * scripts/check-keywords.mjs measures the page rather than the heading, and
 * it is deliberately not a rule that the keyword appears in an h1 — see the
 * note at the top of that file.
 *
 * ── Why the role is two spans and a rule ─────────────────────────────────
 *
 * "Technology Partner | Senior Software Developer" with a literal pipe is a
 * glyph a screen reader may read as "vertical line", may read as nothing, and
 * may pause on — three behaviours for one piece of punctuation that is purely
 * optical. The separator is an `<em>` styled as a 26px crimson rule and
 * hidden from the accessibility tree, so the heading announces as two phrases
 * and renders as a lockup.
 *
 * ── Why the portrait is markup and not a background ──────────────────────
 *
 * It is a real `<picture>` with AVIF first, intrinsic width and height, and
 * `fetchPriority="high"`. A CSS background cannot be preloaded by the
 * preload scanner, cannot carry dimensions, and cannot be given a priority
 * hint — and this is the one image on the site that a visitor's impression of
 * the brand actually rests on. `alt` is empty and the figure is
 * `aria-hidden`: the man's name is already the h1 two inches to its left, so
 * announcing "Yuvraj Raulji, Senior Software Developer" a second time is
 * repetition rather than description.
 */
export function Hero() {
  return (
    <section id="top" className="mh-hero" aria-labelledby="hero-title">
      <div className="mh-hero-inner">
        <div className="mh-hero-type">
          {/* Sentence case rather than the uppercase AVAILABILITY_SHORT
              constant: that one is tracked at 0.12em for a 12px mono label
              and states the claim in full in the footer and on
              /remote-collaboration/. This is the same claim, shortened to
              the length a first screen can carry. */}
          <p className="mh-chip">
            <span aria-hidden="true" className="mh-pulse" />
            Available for project work
          </p>

          <h1 id="hero-title" className="mh-h1">
            <span>Yuvraj</span>
            <i>Raulji</i>
          </h1>

          <p className="mh-hero-role">
            <span>Technology Partner</span>
            <em aria-hidden="true" />
            <span>Senior Software Developer</span>
          </p>

          <p className="mh-hero-lead">
            I plan, architect and build commerce on Magento&nbsp;2, Adobe Commerce, Shopify Plus,
            WooCommerce, Next.js and headless. Fast, search-ready, and with the generative AI and
            automation layer on top.
          </p>

          <div className="mh-ctas">
            <Link href="/work/" data-event="cta_click" className="mh-btn mh-btn--lg">
              <span className="mh-roll">
                <span>
                  <span>Explore my work</span>
                  <span aria-hidden="true">Explore my work</span>
                </span>
              </span>
            </Link>
            <Link
              href="/contact/"
              data-event="contact_cta_click"
              className="mh-btn-2 mh-btn--lg"
            >
              <span className="mh-roll">
                <span>
                  <span>Let&rsquo;s connect</span>
                  <span aria-hidden="true">Let&rsquo;s connect</span>
                </span>
              </span>
            </Link>
          </div>
        </div>

        {/*
          AVIF first, WebP second, and the WebP is also the <img> src so a
          browser that takes neither <source> still gets a sized file rather
          than the 1200x1680 original.

          The widths are the box's real ones: the column is
          clamp(300px, 33vw, 470px), so 480 covers 1x, 1040 covers 2x at the
          ceiling, and 720 covers the middle. `sizes` tells the browser that
          before layout, which is what stops it taking the 1040 on a phone.
        */}
        <div className="mh-hero-figure" aria-hidden="true">
          <picture>
            <source
              type="image/avif"
              sizes="(min-width: 900px) min(33vw, 470px), 0px"
              srcSet="/assets/home/yr-portrait-480.avif 480w, /assets/home/yr-portrait-720.avif 720w, /assets/home/yr-portrait-1040.avif 1040w"
            />
            <source
              type="image/webp"
              sizes="(min-width: 900px) min(33vw, 470px), 0px"
              srcSet="/assets/home/yr-portrait-480.webp 480w, /assets/home/yr-portrait-720.webp 720w, /assets/home/yr-portrait-1040.webp 1040w"
            />
            <img
              className="mh-hero-portrait"
              src="/assets/home/yr-portrait-720.webp"
              alt=""
              width={720}
              height={1008}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>

        <ul className="mh-hero-meta">
          <li>{LOCATION}</li>
          <li>{TIMEZONE}</li>
          <li>9+ years</li>
          <li className="mh-cue">
            <a href="#clients" aria-label={`Scroll down. ${AVAILABILITY_SHORT}`}>
              <span aria-hidden="true">Scroll</span>
              <svg width="12" height="16" viewBox="0 0 12 16" fill="none" aria-hidden="true">
                <path
                  d="M6 1v13M1.5 9.5 6 14l4.5-4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
