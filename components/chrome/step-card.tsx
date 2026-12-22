import type { ReactNode } from 'react';

/**
 * The card language from the design the owner supplied for /hire/,
 * /pricing/, /how-we-work/, /resume/ and /certifications/.
 *
 * ── What it is, read off the design ───────────────────────────────────────
 *
 * Every section in those five panels is built from one card: a rounded pill
 * carrying a mono label at the top ("Step 01", "Model 03 · Monthly
 * Advisory", "MODULE 05"), a heading, a paragraph, and a mono footnote at
 * the bottom in place of a border. Nothing else varies except the tone.
 *
 * ── The three tones, and what each one MEANS ──────────────────────────────
 *
 * The design does not use them decoratively and neither does this. In every
 * row of four cards it draws, exactly one is marked and exactly one is
 * inverted, and they are always the same two positions in the argument:
 *
 *   default    the card is one of a set, read in order
 *   marked     a crimson rule and a filled pill. The one the reader should
 *              stop on: "MOST COMMON" on the engagement models, "Crystal-
 *              clear scope boundary" on step three
 *   inverted   near-black. The END of the sequence, not an upsell: step
 *              four is where the work ships, model four is the ongoing
 *              one. The /about/ timeline makes the same move for the same
 *              reason — the entry that is still running does not look like
 *              the ones that have finished
 *
 * Two marked cards in one row would mean neither is marked, so this takes a
 * tone per card and the page is responsible for using one of each.
 *
 * ── Colour is ours, shape is theirs ───────────────────────────────────────
 *
 * The owner asked for his own palette with the supplied design's layout and
 * type. So the pill is `--accent-soft` over `--accent-bright` rather than
 * the design's pink, the inverted card is `--ink` rather than its near-
 * black, and the footnote on an inverted card is the status green the site
 * already uses for a live state. Nothing here writes a hex.
 *
 * Server component.
 */
export type CardTone = 'default' | 'marked' | 'inverted';

export function StepCard({
  badge,
  note,
  title,
  children,
  foot,
  tone = 'default',
}: {
  /** The pill: a short number such as "01". Optional, and never "Step 01". */
  badge?: string;
  /** A mono note opposite the pill: a duration, a cadence, a count. */
  note?: string;
  title: string;
  children?: ReactNode;
  /** The mono line at the foot. The design uses it for the one promise
      the card is making, which is why it is not just more body copy. */
  foot?: string;
  tone?: CardTone;
}) {
  const inverted = tone === 'inverted';

  return (
    <div className={`yr-step-card yr-step-card--${tone}`}>
      {badge || note ? (
        <div className="mb-card flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {badge ? <p className="yr-step-badge">{badge}</p> : null}
          {note ? <p className="yr-step-note">{note}</p> : null}
        </div>
      ) : null}

      <h3 className="m-0 max-w-[26ch] font-manrope text-h3 font-bold leading-[1.18] tracking-[-0.025em]">
        {title}
      </h3>

      {children ? (
        <div className="mt-item font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary">
          {children}
        </div>
      ) : null}

      {/* `mt-auto`: the foot sits on the floor of the card so a row of
          them lines up, rather than floating under whichever paragraph
          happened to be shortest. */}
      {foot ? (
        <p className={`yr-step-foot mt-auto ${inverted ? 'yr-step-foot--live' : ''}`}>{foot}</p>
      ) : null}
    </div>
  );
}

/**
 * The mono key-value block the design insets into its model cards.
 *
 * `Commercial Basis: Single fixed fee agreed upfront` and so on: a tinted
 * panel, the term in mono and in the accent, the value in body copy beside
 * it. It is the one device in the design that carries the commercial terms,
 * and it reads as terms rather than as prose because of the mono.
 *
 * A `<dl>`, because that is what it is. The design draws it as a list of
 * coloured labels and a screen reader should hear it as pairs.
 */
export function SpecList({
  items,
}: {
  items: readonly { term: string; value: string }[];
}) {
  return (
    <dl className="yr-spec">
      {items.map((i) => (
        <div key={i.term}>
          <dt>{i.term}</dt>
          <dd>{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
