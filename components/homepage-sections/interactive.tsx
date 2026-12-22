'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

/**
 * The one part of the homepage that needs a client boundary.
 *
 * Everything else on the page is a server component reading module-scope
 * data and prerenders to static HTML (next.config.mjs sets
 * `output: 'export'`). This ships JavaScript because it is a scroll-driven
 * rail, and it degrades to something readable without it: every chapter at
 * full opacity with the whole gradient drawn.
 *
 * `WorkCarousel` was the other one. Selected work is a grid of six cards
 * now — the note above `SelectedWork` in ./sections.tsx says why — so the
 * slideshow, its six stacked slides and its shortest-path offset arithmetic
 * are gone rather than left in the bundle unused.
 */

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
  /** The short label after the number. Optional: a step has only its title. */
  name?: string;
  title: string;
  body: readonly (string | { text: string; href: string })[];
};

export function StoryRail({
  chapters,
  unit = 'Chapter',
}: {
  chapters: readonly ChapterData[];
  /** What one stop on the rail is called. Service pages number steps. */
  unit?: string;
}) {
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
        <li key={chapter.title} data-on={active === null || active === k}>
          <span className="mh-chapter">
            {unit} {k + 1}
            {chapter.name ? ` · ${chapter.name}` : null}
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
