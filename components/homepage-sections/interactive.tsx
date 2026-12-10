'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/**
 * The two parts of the homepage that need a client boundary, in one file so
 * there are two of them rather than two per section.
 *
 * Everything else on the page is a server component reading module-scope
 * data and prerenders to static HTML (next.config.mjs sets
 * `output: 'export'`). These two ship JavaScript because they are a carousel
 * and a scroll-driven rail, and both degrade to something readable without
 * it: the carousel renders its first slide, and the rail renders every
 * chapter at full opacity with the whole gradient drawn.
 */

export type WorkItem = {
  id: string;
  name: string;
  industry: string;
  cover: string;
  href: string;
};

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE WORK CAROUSEL
 * ══════════════════════════════════════════════════════════════════════════
 *
 * ── Why every slide is in the same grid cell ─────────────────────────────
 *
 * The obvious build is a wide flex track translated sideways. That lays out
 * every slide at full width side by side, which means the track is
 * `n × (100% + gap)` wide and the page has a horizontal overflow equal to the
 * whole carousel. scripts/check-overflow.mjs exists because exactly that
 * shipped here once: the previous case-study carousel leaked 1,250px of
 * horizontal scroll on the homepage, hidden behind `overflow-x: clip`.
 *
 * So every slide is `grid-area: 1 / 1` — all six in one cell, stacked — and
 * each is translated to its own position by a signed offset from the current
 * index. The track is one slide wide and tall. Nothing can overflow.
 *
 * ── The signed offset, and why it wraps ──────────────────────────────────
 *
 * `off` is the shortest distance from the current slide, forward or back, so
 * slide 0 sits to the RIGHT of slide 5 as well as to the left of slide 1. A
 * plain `k - i` makes the last-to-first step animate the whole deck past the
 * viewport; the shortest-path version steps one slot in either direction.
 *
 * Slides more than one slot away are `visibility: hidden`, with the
 * visibility transition delayed by the length of the transform transition
 * (the `transition` shorthand in app/mh.css does this), so a slide stays
 * visible while it is sliding out and is then taken out of the paint and out
 * of the tab order.
 *
 * ── Keyboard, and what `tabindex` is doing ───────────────────────────────
 *
 * Only the current slide is reachable by Tab; the rest carry
 * `tabindex="-1"` and `aria-hidden`, which is what stops a keyboard reader
 * tabbing into five offscreen links. Left and Right arrows on the region
 * move between slides, which is the behaviour `aria-roledescription=
 * "carousel"` promises.
 */
export function WorkCarousel({ items }: { items: readonly WorkItem[] }) {
  const [i, setI] = useState(0);
  const n = items.length;

  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          go(1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <div className="mh-wk-track">
        {items.map((item, k) => {
          /* The shortest signed distance from the current slide. */
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const near = Math.abs(off) <= 1;

          return (
            <a
              key={item.id}
              href={item.href}
              className="mh-wk-item"
              tabIndex={off === 0 ? 0 : -1}
              aria-hidden={off === 0 ? undefined : true}
              style={{
                transform: `translateX(calc(${off} * (100% + 32px)))`,
                visibility: near ? 'visible' : 'hidden',
              }}
            >
              <span className="mh-wk-shot">
                {/* Only the slides either side of the current one carry an
                    image. Six 16:9 covers eagerly in the DOM is six decodes
                    for one visible element; the neighbours are loaded so a
                    step is never a blank frame. */}
                {near && item.cover ? (
                  <Image
                    src={item.cover}
                    alt={`${item.name}, ${item.industry}`}
                    width={1280}
                    height={720}
                    sizes="(max-width: 700px) 100vw, 92vw"
                    loading="lazy"
                  />
                ) : null}
              </span>
              <span className="mh-wk-cap">
                <b>{item.name}</b>
                <span>{item.industry}</span>
              </span>
            </a>
          );
        })}
      </div>

      <div className="mh-wk-bar">
        <div className="mh-wk-nav">
          <button type="button" className="mh-wk-arrow" aria-label="Previous project" onClick={() => go(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <span className="mh-wk-count" aria-live="polite">
            {i + 1} / {n}
          </span>
          <button type="button" className="mh-wk-arrow" aria-label="Next project" onClick={() => go(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <Link href="/work/" className="mh-btn-2">
          <span className="mh-roll">
            <span>
              <span>See all projects</span>
              <span aria-hidden="true">See all projects</span>
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE STORY RAIL
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Wraps the six chapters and does two things: marks the one the reader is on,
 * and fills the rail's gradient to match.
 *
 * ── Why an IntersectionObserver and not a scroll handler ─────────────────
 *
 * The thing being measured is "which chapter is in the middle band of the
 * viewport", and a scroll handler answers that by reading six bounding rects
 * on every event — six forced layouts per frame while scrolling, for a
 * boolean that changes maybe six times in the whole section.
 *
 * One observer with `rootMargin: '-45% 0px -45% 0px'` collapses the root to a
 * 10%-tall band across the middle of the viewport and reports only when a
 * chapter crosses it. The browser does the geometry off the main thread, and
 * this component does one state write per chapter change.
 *
 * ── The gradient ─────────────────────────────────────────────────────────
 *
 * `--mh-done` scales the second copy of the rail on Y from the top
 * (`.mh-sg-story::after` in app/mh.css), so the accent fills downward as the
 * reader descends. It is set to `(active + 1) / n`, which puts the leading
 * edge at the bottom of the current chapter rather than at its dot — the dot
 * is where the reader is, and the fill is what they have passed.
 *
 * Both default to "everything on": with no script, `data-on` is absent and
 * CSS treats the undefined `--mh-done` as 1, so the no-JavaScript state is
 * six readable chapters and a full rail rather than six chapters at 22%
 * opacity.
 */
export type ChapterData = {
  name: string;
  title: string;
  body: readonly (string | { text: string; href: string })[];
};

export function StoryRail({ chapters }: { chapters: readonly ChapterData[] }) {
  const ref = useRef<HTMLOListElement | null>(null);
  /* `null` means "no chapter has been chosen yet", which is the state the
     server renders and the state a reduced-motion reader stays in. It is not
     the same as 0, and conflating the two dims five of six chapters before
     the reader has scrolled at all. */
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const items = Array.from(root.children) as HTMLElement[];

    /* Reduced motion: no dimming and no travelling gradient. The chapters
       are the content, and a reader who has asked for less motion has not
       asked to read them one at a time. */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const k = items.indexOf(entry.target as HTMLElement);
          if (k >= 0) setActive(k);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    for (const item of items) io.observe(item);
    return () => io.disconnect();
  }, []);

  return (
    <ol
      ref={ref}
      className="mh-sg-story"
      style={
        active === null
          ? undefined
          : ({ '--mh-done': (active + 1) / chapters.length } as React.CSSProperties)
      }
    >
      {chapters.map((chapter, k) => (
        <li key={chapter.name} data-on={active === null || active === k}>
          <span className="mh-chapter">
            Chapter {k + 1} · {chapter.name}
          </span>
          <h3>{chapter.title}</h3>
          <p>
            {chapter.body.map((part, j) =>
              typeof part === 'string' ? (
                <span key={j}>{part}</span>
              ) : (
                <Link key={j} href={part.href}>
                  {part.text}
                </Link>
              ),
            )}
          </p>
        </li>
      ))}
    </ol>
  );
}
