import type { ReactNode } from 'react';

/**
 * The card that fills the hero's second column.
 *
 * ── What it is for ─────────────────────────────────────────────────────────
 *
 * `PageHero` grew an `aside` slot because the right 40% of the first screen
 * was empty ivory on every interior page, and the design the owner supplied
 * for /hire/, /pricing/, /how-we-work/, /resume/ and /certifications/ puts a
 * card there on all five. This is that card.
 *
 * ── One component, five pages, no page-specific props ─────────────────────
 *
 * Every one of the five asks for the same three things in the same order: a
 * mono label with an optional note opposite it, a short paragraph, and a grid
 * of small figures. What differs is only the content, so the component takes
 * content and nothing else. A `variant` prop here would be five designs
 * pretending to be one.
 *
 * ── The tiles are the point ───────────────────────────────────────────────
 *
 * They are the one place on an interior page where a figure is set as a
 * figure. The rest of the site deliberately keeps its numbers in prose — the
 * note on `Opening` in components/brand/about-sections.tsx argues that a row
 * of four big numbers is a thing an agency site does — and that argument
 * holds for a section in the middle of a page about a person. It does not
 * hold here: this is the first screen of a commercial page, the reader is
 * deciding whether to keep reading, and four facts they can take in at a
 * glance is exactly what the slot is for.
 *
 * `accent` on a tile sets its value in the red. At most one or two per card:
 * if every figure is emphasised then none of them is.
 *
 * Server component. Nothing here is interactive.
 */
export interface BriefTile {
  label: string;
  value: string;
  accent?: boolean;
}

export function HeroBrief({
  label,
  note,
  body,
  tiles,
  foot,
}: {
  /** The mono eyebrow. Says what the card is. */
  label: string;
  /** A mono note opposite the label. A time zone, a date, a count. */
  note?: string;
  /** One short paragraph. Two would make this a section, not a card. */
  body?: ReactNode;
  /** Two or four figures. Three leaves a hole in the grid. */
  tiles?: readonly BriefTile[];
  /** Anything that belongs under the tiles: a link, a list of tags. */
  foot?: ReactNode;
}) {
  return (
    <div className="yr-panel">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-line pb-4">
        <p className="m-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.18em] text-accent-bright">
          {label}
        </p>
        {note ? (
          <p className="m-0 font-mono text-eyebrow uppercase leading-none tracking-[0.12em] text-ink-faint">
            {note}
          </p>
        ) : null}
      </div>

      {body ? (
        <div className="mt-card font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary [&_b]:font-semibold [&_b]:text-ink [&_strong]:font-semibold [&_strong]:text-ink">
          {body}
        </div>
      ) : null}

      {tiles?.length ? (
        /* A <dl>, because every tile is a term and its value. Two columns at
           every width including 375: these are four short figures, and a
           single column of them is a list rather than a dashboard. */
        <dl className="m-0 mt-card grid grid-cols-2 gap-2.5">
          {tiles.map((t) => (
            <div key={t.label} className="rounded border border-line bg-[var(--bg)] p-4">
              <dt className="m-0 font-mono text-eyebrow uppercase leading-none tracking-[0.12em] text-ink-faint">
                {t.label}
              </dt>
              <dd
                className={`m-0 mt-2.5 font-manrope text-[19px] font-bold leading-[1.15] tracking-[-0.02em] [font-variant-numeric:tabular-nums] ${
                  t.accent ? 'text-accent-bright' : 'text-ink'
                }`}
              >
                {t.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {foot ? <div className="mt-card">{foot}</div> : null}
    </div>
  );
}
