'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { MORE_NAV, PRIMARY_NAV } from '../../lib/brand';
import { ThemeToggle } from './theme-toggle';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE SITE HEADER — a floating pill
 * ══════════════════════════════════════════════════════════════════════════
 *
 * One component, rendered by every route. Every value it paints with is in
 * app/mh.css under `.mh-header`, `.mh-bar`, `.mh-nav` and `.mh-sheet`.
 *
 * ── What it replaced ─────────────────────────────────────────────────────
 *
 * A full-bleed 72px `sticky` bar: transparent at the top of the page, a
 * translucent ground with a 14px blur after 8px of scroll, a wordmark, five
 * links, a More dropdown, the theme toggle and a filled red button, with a
 * hamburger and a full-height panel below 1100px.
 *
 * That bar was correct and it is not this design. This one is a pill that
 * floats 12px clear of the top edge at `min(1376px, 100% - 24px)` wide, with
 * its own hairline, an 18px backdrop blur and a 999px radius, and it holds
 * the links inside a SECOND pill with a sliding lens behind them.
 *
 * ── Three behaviours, and what each one costs ────────────────────────────
 *
 * 1. HIDE ON SCROLL DOWN. A bar this prominent cannot sit over a full-height
 *    hero permanently, so it leaves on a downward scroll past 220px and comes
 *    back on any upward one. One passive scroll listener, writing a boolean
 *    only when the value changes, reading `window.scrollY` and nothing else —
 *    no layout read, so it cannot thrash.
 *
 *    220px rather than a viewport fraction: the threshold is "has the reader
 *    committed to going down the page", and that is an absolute distance.
 *
 * 2. THE LENS. One absolutely positioned element slides behind whichever link
 *    is hovered, and rests behind the current page's link. It is driven by two
 *    custom properties written onto the nav element — `--mh-lens-x` and
 *    `--mh-lens-w` — so a hover is two style writes and no React re-render.
 *
 *    The measurement is `offsetLeft` and `offsetWidth` on the link, read in
 *    the event handler. Those are layout reads, and they are the reason this
 *    is done on `mouseenter` rather than on every `mousemove`: one read per
 *    link entered, not one per frame.
 *
 *    With no JavaScript the lens stays at `opacity: 0` and the links still
 *    read, because `data-on` colours the current link's ink as well.
 *
 * 3. THE SHEET, below 1100px. The nav pill and the CTA leave the bar and the
 *    hamburger appears. 1100 and not 768: measured, the five links, the More
 *    trigger, the toggle and the 46px button need about 900px of a pill that
 *    is itself 24px narrower than the viewport, so 768 overflows by ~130px.
 *    `nav:` is the named 1100px breakpoint in tailwind.config.ts and the
 *    media query in app/mh.css is the same number.
 *
 *    `display: none` when closed, not `visibility`, because there is a real
 *    toggle with `aria-expanded` driving it and the links must leave the tab
 *    order. That is the opposite of the More panel, which has no button and
 *    therefore needs `:focus-within` to be able to match at all.
 *
 * ── The wordmark ─────────────────────────────────────────────────────────
 *
 * The portrait, then the name whole.
 *
 * It was split for one release — Yuvraj, the face, Raulji — on the theory
 * that a disc inside a name is a mark where a disc in front of one is a
 * profile picture. Owner-rejected on sight, and he is right: at 20px the
 * two halves read as two separate words rather than as one name with a
 * device in it, and the eye has to reassemble them. The name is the thing
 * that has to be legible in a header, not the arrangement.
 *
 * It has been both. The portrait was removed when the hero was rebuilt
 * around the same photograph at 470px, because the first screen then showed
 * one face twice at a 13x size difference and the small one read as a
 * thumbnail of the large one. The hero has no photograph now, so that
 * objection is gone with it and the header is the only place on the home
 * page a visitor sees who they are reading.
 *
 * Set in the crimson at 800 — Manrope's heaviest cut, the one type calls
 * Black. The token is `--mh-accent`, which on the dark
 * scope resolves to #F85460 rather than the plain #D92D3A — the opened-up
 * cut, 5.78:1 on this ground, so it passes AA at any size. The weight is
 * the owner's choice and does not need to be load-bearing.
 *
 * The crop is its own asset rather than an `object-position` on a full
 * frame. public/assets/home/yr-mark-v2-72.webp is a square taken around the
 * head of the owner's 2048px studio headshot and composited onto #24262B,
 * the chip colour, so it sits in the translucent pill as a dark disc rather
 * than as the white studio sweep punched through it. 1.6 KB, 3.9 KB at 2x.
 *
 * `-v2-` in the filename is not decoration. Vercel serves public/ as
 * `immutable` for a year, so replacing an asset under its old name ships a
 * deploy nobody sees — which is exactly what happened to the client logos.
 * A changed image gets a changed URL.
 *
 * The small diamond that stood here in between is gone: a mark and a face in
 * front of the same name is two logos.
 */

/** Where the lens sits when nothing is hovered. */
type Lens = { x: number; w: number } | null;

/**
 * A link's left edge and width, in the nav's own coordinates.
 *
 * NOT `offsetLeft`, which was the first version and was wrong for exactly
 * one of the six items: `offsetLeft` is measured from the nearest POSITIONED
 * ancestor, and the More trigger sits inside `.mh-more`, which is
 * `position: relative`. So five links reported their position in the nav and
 * the sixth reported ~0, and hovering More sent the lens to the far left of
 * the pill.
 *
 * Two `getBoundingClientRect()` calls are two layout reads, and they happen
 * once per link entered rather than once per frame.
 */
function measure(nav: HTMLElement, el: HTMLElement): [number, number] {
  const a = nav.getBoundingClientRect();
  const b = el.getBoundingClientRect();
  return [b.left - a.left, b.width];
}

export function SiteNav({ active }: { active?: string }) {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const restRef = useRef<Lens>(null);

  /* ── Hide on scroll down ──────────────────────────────────────────────
     `last` is a ref and not state: it is read and written by the handler
     and never rendered, so holding it in state would re-render the header
     on every scroll event to no visible effect. */
  const last = useRef(0);
  useEffect(() => {
    last.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const down = y > last.current;
      last.current = y;
      /* Never hidden near the top: a reader who has scrolled 40px and
         flicked back has not asked for the bar to disappear. */
      setHidden(down && y > 220);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── The lens ─────────────────────────────────────────────────────────
     Written as custom properties straight onto the nav element. */
  const place = useCallback((el: HTMLElement | null) => {
    const nav = navRef.current;
    if (!nav) return;

    const write = (x: number, w: number) => {
      nav.style.setProperty('--mh-lens-x', `${x}px`);
      nav.style.setProperty('--mh-lens-w', `${w}px`);
      nav.style.setProperty('--mh-lens-o', '1');
    };

    if (!el) {
      const rest = restRef.current;
      if (!rest) {
        nav.style.setProperty('--mh-lens-o', '0');
        return;
      }
      write(rest.x, rest.w);
      return;
    }

    write(...measure(nav, el));
  }, []);

  /* The resting position: the current page's link, if this route has one in
     the bar. Measured after layout, once, and again whenever the active
     route changes. Not on resize — the pill's links do not reflow between
     1100px and 1376px, and above 1376px the pill is a fixed width. */
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const current = nav.querySelector<HTMLElement>('[data-on="true"]');
    if (current) {
      const [x, w] = measure(nav, current);
      restRef.current = { x, w };
    } else {
      restRef.current = null;
    }
    place(null);
  }, [active, place]);

  /* Escape closes the sheet, and the document is locked while it is open so
     a touch that misses a link cannot scroll the page behind it. `is-locked`
     is the same class components/ui-context.tsx puts on <html> for the
     enquiry modal, so the two cannot disagree about which overlay has the
     page. */
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add('is-locked');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      root.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      {/* Keyboard users land here first. The bar repeats on every page, so
          without this every page costs several tabs before the content. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-toast focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:font-body focus:text-small focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <header className="mh-header mh-night theme-band" data-hidden={hidden && !open}>
        <div className="mh-bar">
          <Link href="/" aria-label="Yuvraj Raulji, home" className="mh-logo">
            {/* A plain <img>, not next/image: `output: 'export'` turns the
                optimiser off, so next/image would ship a wrapper and a
                srcset for a 1.5 KB file that renders at exactly one size.
                Both cuts are listed anyway, for a 2x panel.

                `aria-hidden` with empty alt: the anchor around it is already
                labelled "Yuvraj Raulji, home", and a second accessible name
                for the same link is noise. */}
            <img
              className="mh-logo-cut"
              src="/assets/home/yr-mark-v2-72.webp"
              srcSet="/assets/home/yr-mark-v2-72.webp 1x, /assets/home/yr-mark-v2-144.webp 2x"
              alt=""
              aria-hidden="true"
              width={36}
              height={36}
              decoding="async"
            />
            <span className="mh-logo-text">Yuvraj Raulji</span>
          </Link>

          <nav ref={navRef} aria-label="Primary" className="mh-nav">
            {/* The lens. `aria-hidden`, and it carries no content: it is the
                moving part of a hover state, not a thing to announce. */}
            <span aria-hidden="true" className="mh-lens" />

            {PRIMARY_NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active === item.label ? 'page' : undefined}
                data-on={active === item.label}
                className="mh-link"
                onMouseEnter={(e) => place(e.currentTarget)}
                onFocus={(e) => place(e.currentTarget)}
                onMouseLeave={() => place(null)}
                onBlur={() => place(null)}
              >
                {item.label}
              </Link>
            ))}

            {/*
              More.

              Opens on `:hover` and on `:focus-within`, with no state and no
              script:

                pointer    hovering the trigger opens the panel
                keyboard   tabbing into the trigger opens it, because the
                           trigger is inside the group and `focus-within`
                           matches; tabbing past the last item closes it
                touch      hover does not exist below 1100px, and below
                           1100px this whole row is replaced by the sheet,
                           so there is no touch case to trap a reader in

              No `aria-expanded`: there is no script to keep it honest, and a
              static `aria-expanded="false"` on an element that visibly opens
              is worse than none.
            */}
            <div className="mh-more">
              <button
                type="button"
                className="mh-link"
                onMouseEnter={(e) => place(e.currentTarget)}
                onFocus={(e) => place(e.currentTarget)}
                onMouseLeave={() => place(null)}
                onBlur={() => place(null)}
              >
                More
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>

              <div className="mh-drop">
                {MORE_NAV.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <ThemeToggle className="mh-theme" />
          </nav>

          {/* The one filled thing in the bar, and the gradient dot is the
              mark that repeats from here to the closing band. */}
          <Link href="/contact/" data-event="contact_cta_click" className="mh-btn">
            <span className="mh-roll">
              <span>
                <span>Start a project</span>
                <span aria-hidden="true">Start a project</span>
              </span>
            </span>
          </Link>

          {/* Below 1100px: the toggle stays in the bar and everything else
              moves into the sheet. The toggle is deliberately outside it —
              a reader changing theme should not have to open a menu. */}
          <ThemeToggle className="mh-theme mh-theme--sm" />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="mh-burger"
          >
            <span aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <div id="mobile-nav" className="mh-sheet" data-open={open}>
        <nav aria-label="Primary, mobile">
          <ul className="mh-sheet-primary">
            {PRIMARY_NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.label ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mh-kick mt-6">More</p>
          <ul className="mh-sheet-more">
            {MORE_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact/"
            onClick={() => setOpen(false)}
            data-event="contact_cta_click"
            className="mh-btn"
          >
            Start a project
          </Link>
        </nav>
      </div>
    </>
  );
}
