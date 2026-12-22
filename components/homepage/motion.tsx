import type { CSSProperties, ReactNode } from 'react';

/**
 * The headline and the fade-and-rise used by every interior page.
 *
 * Both are the site's one reveal, `.yr-rv` in app/globals.css, driven by the
 * raw script in app/layout.tsx. They were Motion components, which cost 41 KB
 * of gzipped JavaScript on every route including the homepage, and made every
 * section that used one a client component. See the note at the top of
 * components/ui/reveal.tsx, which made the same move first.
 *
 * What differs per element is carried in custom properties: `--rv-from` is
 * where it starts, `--rv-dur` how long it takes, `--rv-delay` when. Content is
 * visible by default and only hidden once the script has armed the reveal, so
 * a missing bundle or reduced motion both leave a complete, static page.
 */

/**
 * Display headline. Each authored line rises out of its own clipped box, one
 * after the next, which is why the lines arrive as separate strings from the
 * content model rather than as one string with <br> in it.
 *
 * A line may be a plain string or `{ text, accent }`. `accent` paints that one
 * line in the primary red, which is legal here and only here: the accent is
 * 3.93:1 on the page ground, so it is restricted to text at or above 24px and
 * every headline this component renders is far above it.
 *
 * The visible text is split across several elements, so the heading carries an
 * explicit aria-label with the whole sentence: without it a screen reader
 * announces the lines as separate fragments.
 */
export type DisplayLine = string | { text: string; accent?: boolean };

const lineText = (l: DisplayLine) => (typeof l === 'string' ? l : l.text);

export function Lines({
  lines,
  as: Tag = 'h2',
  id,
  className = '',
  size = '2',
  strongFrom,
  delay = 0,
  instant = false,
}: {
  lines: readonly DisplayLine[];
  as?: 'h1' | 'h2' | 'p' | 'div';
  id?: string;
  className?: string;
  size?: '1' | '2' | '3' | 'statement';
  /**
   * Index of the line the sentence turns on. That line and everything after it
   * take the solid 600; the lines before it stay light and a shade back.
   * Defaults to the last line, which is where a headline usually lands.
   *
   * This replaces `softFrom`, which ran the other way: it dropped the trailing
   * lines to the faint tone, so an interior headline faded out exactly where
   * the homepage leans in.
   */
  strongFrom?: number;
  delay?: number;
  /**
   * Paint immediately, from CSS, with no JavaScript in the path.
   *
   * ── Why this exists ──────────────────────────────────────────────────────
   *
   * When this was a Motion component a heading arrived in the exported HTML as
   * `opacity:0` and was only cleared once the bundle had downloaded, hydrated,
   * and an IntersectionObserver had fired.
   * Below the fold that is exactly right, because the reader has to scroll to
   * reach it.
   *
   * Above the fold it is not. Measured on a throttled mobile profile (Slow 4G,
   * 4x CPU) against the exported site, the first viewport of every interior
   * page painted empty and its text became visible at 4.4 seconds, because the
   * 137KB bundle had to arrive first. That text is the Largest Contentful
   * Paint on those pages, so LCP was 4.4s against a 2.5s "good" threshold, on
   * a page with no images at all. It also meant the whole first screen was
   * invisible with scripting off.
   *
   * With `instant` the lines are plain spans carrying `.yr-enter`, the
   * CSS-only reveal in app/globals.css. The animation starts when the
   * stylesheet is parsed, so the heading is painted and complete about half a
   * second after first paint, needs no hydration, and cannot get stuck if the
   * bundle never lands. The note above `@keyframes yr-enter` makes the same
   * argument; this is the hook that lets a heading use it.
   *
   * Use it for the first screen. Leave it off everywhere else: it fires on
   * load, so an element 4000px down the page would have finished animating
   * long before anyone saw it.
   */
  instant?: boolean;
}) {
  /* A section heading turns on its last line, in the serif: the homepage's
     "Selected work." A headline that marks its own accent keeps it, and a
     one-line heading has nothing to turn. */
  const marked = lines.some((l) => typeof l !== 'string' && l.accent);
  const isAccent = (line: DisplayLine, i: number) =>
    marked
      ? typeof line !== 'string' && Boolean(line.accent)
      : size === '2' && lines.length > 1 && i === lines.length - 1;

  /* The CSS path. No motion component, so nothing here depends on the bundle.
     The per-line stagger is the same 0.09s the motion path uses, applied as an
     animation delay instead of a transition delay. */
  if (instant) {
    return (
      <Tag
        id={id}
        aria-label={lines.map(lineText).join(' ')}
        className={`yr-display yr-display--${size} ${className}`}
      >
        {lines.map((line, i) => {
          const text = lineText(line);
          const accent = isAccent(line, i);
          const strong = i >= (strongFrom ?? lines.length - 1);
          return (
            <span key={text} aria-hidden="true" className="yr-linemask">
              <span
                className={`yr-enter block ${strong ? 'yr-display__strong' : 'yr-display__soft'} ${
                  accent ? 'yr-display__accent' : ''
                }`}
                style={{ animationDelay: `${delay + i * 0.09}s` }}
              >
                {/* The trailing space is load-bearing; see the note below. */}
                {text}{' '}
              </span>
            </span>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag
      id={id}
      aria-label={lines.map(lineText).join(' ')}
      className={`yr-display yr-display--${size} ${className}`}
    >
      {lines.map((line, i) => {
        const text = lineText(line);
        const accent = isAccent(line, i);
        const strong = i >= (strongFrom ?? lines.length - 1);
        return (
          <span key={text} aria-hidden="true" className="yr-linemask">
            <span
              className={`yr-rv block ${strong ? 'yr-display__strong' : 'yr-display__soft'} ${
                accent ? 'yr-display__accent' : ''
              }`}
              style={
                {
                  '--rv-from': 'translateY(105%)',
                  '--rv-dur': '0.85s',
                  '--rv-delay': `${delay + i * 0.09}s`,
                } as CSSProperties
              }
            >
              {/*
                The trailing space is deliberate and load-bearing.

                Each line is its own element, so the heading's text nodes
                concatenate with nothing between them: "How we think about it"
                followed by "matters more." read as "itmatters more." in the
                served HTML. A browser hides that because the spans are block
                boxes, but anything reading the markup without laying it out,
                which is most AI crawlers and every social scraper, sees the
                glued form. The space costs nothing visually and separates the
                lines for them.
              */}
              {text}{' '}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}

/** Fade and rise. The workhorse for everything that is not a headline. */
export function Rise({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'p' | 'span';
}) {
  return (
    <Tag
      className={`yr-rv ${className}`}
      style={
        {
          '--rv-from': 'translateY(22px)',
          '--rv-dur': '0.62s',
          ...(delay ? { '--rv-delay': `${delay}s` } : null),
        } as CSSProperties
      }
    >
      {children}
    </Tag>
  );
}
