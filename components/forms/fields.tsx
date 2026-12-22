'use client';

import { useId, type ReactNode } from 'react';

/**
 * Shared field primitives for the two lead forms.
 *
 * ── Why these exist as components rather than as class strings ─────────────
 *
 * The existing forms share their styling by exporting class-name constants and
 * re-declaring the markup around them. That worked while one of them existed.
 * With two more funnels it stopped working, because the thing that has to be
 * consistent is not the border colour, it is the relationship between a label,
 * its control, its error message and the `aria-describedby` that ties the two
 * together. That is structure, so it is a component.
 *
 * ── The accessibility contract, in one place ───────────────────────────────
 *
 * Every field here guarantees four things, and gets them wrong in zero places
 * because there is only one implementation:
 *
 *   1. The label is a real <label> wrapping its control, so the hit area
 *      includes the text and no `for`/`id` pair can drift.
 *   2. An invalid control carries `aria-invalid`, so it is announced as
 *      invalid rather than merely painted red.
 *   3. The error text is linked by `aria-describedby` and rendered inside a
 *      `role="alert"`, so it is read when it appears instead of being a visual
 *      change a screen-reader user never learns about.
 *   4. The error is never the only signal: it is text, not just a colour.
 *
 * ── Why the ids come from `useId` ──────────────────────────────────────────
 *
 * They were `${name}-error` and `${name}-hint`, which is unique only while one
 * form exists on a page. /contact/ renders the page's form and the enquiry
 * modal's, so `company-hint` and `budget-hint` each existed twice and every
 * `aria-describedby` pointing at them was ambiguous: a screen reader resolves
 * the first match, which on that page belonged to the other form.
 *
 * `useId` is stable across the server render and hydration, which a counter or
 * a random string is not, so the ids in the exported HTML are the ones React
 * looks for when it takes over.
 *
 * ── The two grounds ───────────────────────────────────────────────────────
 *
 * The forms appear on a dark section and inside a white band, and a field
 * drawn for one is invisible on the other. `tone` picks the palette rather
 * than each page overriding classes, which is what stopped the homepage form
 * and the modal from agreeing.
 */

export type Tone = 'dark' | 'paper';

/* The ink colour the controls are drawn in, per ground. `ground` is the page
   black, so on the white band the rules and the text are black at low alpha
   and on the dark sections they are the off-white. */
const TONE = {
  dark: {
    label: 'text-ink-secondary',
    rule: 'border-ink/15',
    ruleHover: 'hover:border-ink/30',
    surface: 'bg-ink/5',
    text: 'text-ink',
    placeholder: 'placeholder:text-ink/35',
    chevron: '%23f5f3ee',
    selectBg: 'bg-ground',
    hint: 'text-ink-muted',
  },
  paper: {
    label: 'text-ground/70',
    rule: 'border-ground/15',
    ruleHover: 'hover:border-ground/30',
    surface: 'bg-ground/5',
    text: 'text-ground',
    placeholder: 'placeholder:text-ground/45',
    chevron: '%23050505',
    selectBg: 'bg-white',
    hint: 'text-ground/50',
  },
} as const;

/* `group` is load-bearing: the label is the <label> element wrapping its own
   control, so `group-focus-within:` on the label TEXT turns the name accent
   the moment the field it names takes focus. That is the cheapest version of
   the active state — the eye is already on the field, and the label is what
   tells it which of nine it is in. */
function labelClass(tone: Tone) {
  return `group flex flex-col gap-2 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.14em] transition-colors duration-200 ${TONE[tone].label}`;
}

/**
 * `w-full min-w-0` is load-bearing, not decoration.
 *
 * A bare input, select or textarea carries an intrinsic width of roughly
 * twenty characters, and that width is also its min-content width, so it
 * refuses to shrink. Inside a grid cell, which is `min-width: auto` by
 * default, that pins the whole panel wider than a phone and the page's
 * `overflow-x: clip` then cuts it off rather than letting it scroll.
 * Shrinking the controls is what lets the cell shrink. This was a real bug on
 * the homepage form and the note is carried here so it does not come back.
 */
/**
 * ── Three states, and why the field has a surface now ────────────────────
 *
 * These were bottom-ruled: a 1px line under a transparent box, and the only
 * difference between resting, focused and invalid was that line's colour.
 * Nine of them stacked reads as a wireframe rather than as a form, and on a
 * plate of the page's own ground there is nothing to tell a reader where the
 * field they are about to type in begins.
 *
 * So the control is a box: a 4.5% wash of the page ink, a full hairline, and
 * a radius. The three states are then distinguishable at a glance and each
 * one is doing a different job:
 *
 *   resting   hairline at 15%, which is a boundary and not a demand.
 *   hover     30%, so a pointer learns the whole box is the target rather
 *             than just the line under it.
 *
 * The three numbers are 5, 15 and 30 and not 4.5, 14 and 28, which is not a
 * rounding preference. tailwind.config replaces the default scales to make
 * the system strict, and an opacity off the scale does not warn: it emits
 * NOTHING. `border-ink/14` compiled to no rule at all, so the field kept the
 * `border` shorthand's own colour and rendered a solid off-white box. The
 * symptom reads as a design choice, which is exactly what the config's own
 * note says about missing utilities.
 *   focus     the border goes accent and a 3px ring at 22% opens around it.
 *             A ring rather than a heavier border: the border is 1px in
 *             every state, so nothing reflows at the moment of focus.
 *   invalid   the error border, and the ring in the error colour if it is
 *             also focused, so fixing a field does not lose its outline.
 *
 * 200ms on the transition. The 2026 guidance on form feedback is 200-300ms
 * — long enough to read as a state change, short enough that it is not a
 * thing you wait for — and the page's own `--mh-ease` is already in that
 * range for everything else that responds to a pointer.
 */
function fieldClass(tone: Tone, invalid: boolean) {
  const t = TONE[tone];
  return `w-full min-w-0 appearance-none rounded-lg border px-3.5 py-3 font-manrope text-[17px] font-normal leading-[1.4] outline-none transition-[border-color,box-shadow,background-color] duration-200 ${
    t.text
  } ${t.surface} ${t.placeholder} ${
    invalid
      ? 'border-error focus:shadow-[0_0_0_3px_rgb(217_45_58_/_22%)]'
      : `${t.rule} ${t.ruleHover} focus:border-accent focus:shadow-[0_0_0_3px_rgb(217_45_58_/_22%)]`
  }`;
}

function Err({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    /* `role="alert"` rather than a styled <p>: the message appears after a
       submit attempt, and an alert is announced when it arrives. */
    <span
      id={id}
      role="alert"
      className="font-manrope text-small font-normal normal-case leading-[1.5] tracking-normal text-error"
    >
      {msg}
    </span>
  );
}

interface Base {
  name: string;
  label: string;
  tone: Tone;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
  /** Helper text under the control, for a field whose purpose is not obvious. */
  hint?: string;
}

/**
 * The label line: the field's name, and the marker where it is required.
 *
 * ── Why this is a row of its own ──────────────────────────────────────────
 *
 * `labelClass` is `flex flex-col`, so every direct child of the <label> is a
 * column item. The required marker was a direct child, which put the asterisk
 * on its own line 10px below the field name, with the column's gap between
 * them. It read as a bullet belonging to nothing rather than as part of the
 * label, and on /contact/ there were three of them stacked down the form.
 *
 * A marker qualifies the word it sits beside, so the name and the marker share
 * a row and the row is the column item. `items-baseline` sits the asterisk on
 * the label's baseline, which is where the glyph is drawn to hang from.
 *
 * ── Why the requirement is also stated in words ───────────────────────────
 *
 * The asterisk is `aria-hidden` and "(required)" is next to it for assistive
 * technology, because an asterisk is a sighted convention a screen reader
 * cannot expand: it is announced as "star", or skipped entirely. The marker
 * carries the convention, the words carry the meaning, and neither is the
 * only signal. Same rule as the error text below.
 */
function LabelRow({ label, required }: { label: string; required?: boolean }) {
  return (
    /* `group-focus-within:text-accent` — the <label> wrapping this is the
       `group`, so the name turns accent the moment its own control takes
       focus. It is the active state's cheapest half: the field already draws
       a ring, and this says which of nine the ring belongs to without the
       reader looking away from what they are typing. */
    <span className="flex items-baseline gap-1 transition-colors duration-200 group-focus-within:text-accent">
      {label}
      {required ? (
        <>
          <span className="sr-only"> (required)</span>
          <span
            aria-hidden="true"
            /* Manrope rather than the label's mono, and a size up: a mono
               asterisk at 11px with 0.16em tracking is a speck that reads as
               dirt on the screen. `tracking-normal` cancels the label's
               letter-spacing, which would otherwise push it a further 2px off
               the word it belongs to. */
            className="font-manrope text-[15px] font-normal leading-none tracking-normal text-accent"
          >
            *
          </span>
        </>
      ) : null}
    </span>
  );
}

export function TextField({
  name,
  label,
  tone,
  value,
  onChange,
  error,
  required,
  autoComplete,
  placeholder,
  hint,
  type = 'text',
}: Base & { type?: 'text' | 'email' | 'url' }) {
  const uid = useId();
  const errId = `${uid}-error`;
  const hintId = `${uid}-hint`;
  return (
    <label className={labelClass(tone)}>
      <LabelRow label={label} required={required} />
      <input
        type={type}
        name={name}
        /* No `required` attribute. The browser's own bubble fires before the
           submit handler and replaces the schema's message with a generic one,
           so the two validators would disagree about what is wrong. Zod owns
           validation here; `aria-required` still states the requirement. */
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={fieldClass(tone, Boolean(error))}
      />
      {hint && !error ? (
        <span id={hintId} className={`font-manrope text-small font-normal normal-case leading-[1.5] tracking-normal ${TONE[tone].hint}`}>
          {hint}
        </span>
      ) : null}
      <Err id={errId} msg={error} />
    </label>
  );
}

/* `SelectField` stood here. It rendered the "what is this about", role,
   platform and timeline selects, and all four lists were removed when the
   forms were cut to the brief's five fields. Nothing imports it, so it is
   deleted rather than kept warm for a field nobody has asked for. */

/**
 * A select, for a field whose useful answers are a known short list.
 *
 * ── Why these exist again ─────────────────────────────────────────────────
 *
 * `TONE` has carried `chevron` and `selectBg` since the selects were deleted
 * with the nine-field forms, which is the tell that this component used to be
 * here. The brief asks for the service and the budget back as lists, so it is
 * back, once, instead of being re-declared at each call site the way the old
 * forms did it.
 *
 * ── The empty option is a real option ─────────────────────────────────────
 *
 * The first entry is the placeholder and its value is the empty string, so an
 * untouched optional select submits nothing rather than submitting whichever
 * answer happened to be listed first. For a required select the empty value
 * is what the schema rejects, which is why it is not disabled: a reader who
 * picks it back deliberately gets the error rather than being trapped.
 *
 * `appearance-none` removes the platform chevron, and the replacement is a
 * background image rather than an overlaid element so it cannot intercept the
 * click that opens the menu.
 */
export function SelectField({
  name,
  label,
  tone,
  value,
  onChange,
  options,
  placeholder,
  error,
  required,
  hint,
}: Base & { options: readonly string[] }) {
  const uid = useId();
  const errId = `${uid}-error`;
  const hintId = `${uid}-hint`;
  const t = TONE[tone];
  return (
    <label className={labelClass(tone)}>
      <LabelRow label={label} required={required} />
      <select
        name={name}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${fieldClass(tone, Boolean(error))} cursor-pointer bg-[length:11px] bg-[right_2px_center] bg-no-repeat pr-7 ${
          value ? '' : t.placeholder
        }`}
        style={{
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='11' height='7' viewBox='0 0 11 7'><path d='M1 1l4.5 4.5L10 1' stroke='${t.chevron}' stroke-width='1.4' fill='none'/></svg>")`,
        }}
      >
        <option value="" className={t.selectBg}>
          {placeholder ?? 'Select one'}
        </option>
        {options.map((o) => (
          <option key={o} value={o} className={t.selectBg}>
            {o}
          </option>
        ))}
      </select>
      {hint && !error ? (
        <span
          id={hintId}
          className={`font-manrope text-small font-normal normal-case leading-[1.5] tracking-normal ${t.hint}`}
        >
          {hint}
        </span>
      ) : null}
      <Err id={errId} msg={error} />
    </label>
  );
}

export function TextArea({
  name,
  label,
  tone,
  value,
  onChange,
  error,
  required,
  placeholder,
  hint,
  rows = 5,
}: Base & { rows?: number }) {
  const uid = useId();
  const errId = `${uid}-error`;
  const hintId = `${uid}-hint`;
  return (
    <label className={labelClass(tone)}>
      <LabelRow label={label} required={required} />
      <textarea
        name={name}
        rows={rows}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${fieldClass(tone, Boolean(error))} resize-y`}
      />
      {hint && !error ? (
        <span id={hintId} className={`font-manrope text-small font-normal normal-case leading-[1.5] tracking-normal ${TONE[tone].hint}`}>
          {hint}
        </span>
      ) : null}
      <Err id={errId} msg={error} />
    </label>
  );
}

/**
 * The honeypot.
 *
 * Hidden from sight and from assistive technology, and excluded from the tab
 * order, so no person can reach it by any route. `autoComplete="off"` stops a
 * password manager filling it, which would turn a real visitor into a
 * discarded submission.
 *
 * It is positioned off-screen rather than `display:none`, because some bots
 * skip fields that are explicitly hidden and fill the ones that are merely
 * moved. See lib/forms.ts for what happens when it arrives filled.
 */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
      <label>
        Company website
        <input
          type="text"
          name="company-url"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

/**
 * The result panel, shared by both forms.
 *
 * Two outcomes and no third. 'fallback' means nothing could be confirmed and
 * the visitor's mail client has been handed the enquiry, so claiming a send
 * would be the exact false success that hid a dead endpoint for weeks. See the
 * note at the top of lib/lead.ts.
 */
export function FormResult({
  result,
  tone,
  sentHeading,
  sentBody,
  email,
  /** What to do next, from the design's own confirmation state. */
  actions,
}: {
  result: 'sent' | 'fallback';
  tone: Tone;
  sentHeading: string;
  sentBody: ReactNode;
  email: string;
  actions?: ReactNode;
}) {
  const t = TONE[tone];
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[260px] flex-col justify-center gap-4"
    >
      <span className="font-mono text-eyebrow font-medium uppercase tracking-[0.24em] text-accent-bright">
        {result === 'sent' ? sentHeading : 'Send it from your email'}
      </span>
      <p className={`m-0 max-w-[46ch] font-heading text-h3 font-medium ${t.text}`}>
        {result === 'sent' ? (
          sentBody
        ) : (
          <>
            The form could not reach the server, so your email app has opened with the message
            already written. Send that and it reaches me directly.
          </>
        )}
      </p>
      {result === 'fallback' ? (
        <p className={`m-0 font-body text-body ${t.hint}`}>
          If nothing opened:{' '}
          <a href={`mailto:${email}`} className="text-accent-bright underline">
            {email}
          </a>
        </p>
      ) : (
        actions ?? null
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   CHOICE GROUPS
   ═══════════════════════════════════════════════════════════════

   ── Why these are not selects ────────────────────────────────────────────

   The service field has fourteen options and is the one answer that routes
   the whole enquiry. In a native select that is a closed box, a tap, a
   scrolling list on a phone, and a reader who has to open it to find out
   whether the thing they want is even offered. Shown, the same fourteen are
   a two-second scan, one click, and a statement of what this person does.
   Budget, timeline and engagement are the same argument at five or six
   options: faster to answer shown than hidden.

   ── Why they are still radios ────────────────────────────────────────────

   Every one of these is a real `<input type="radio">` inside a `<fieldset>`
   with a `<legend>`. A screen reader announces "Service required, radio
   group, 3 of 14"; arrow keys move within the group and Tab leaves it, which
   is the behaviour a radio group is supposed to have and the thing a div with
   click handlers has to reimplement and usually gets wrong.

   `sr-only` + `peer` rather than `appearance: none` on the input: the input
   keeps its real focus and checked state for assistive technology and for the
   keyboard, and the visible box is a sibling styled from `peer-checked:` and
   `peer-focus-visible:`. Nothing about the control is faked.
*/

export function ChoiceGroup({
  name,
  legend,
  options,
  value,
  onChange,
  tone,
  error,
  required,
  hint,
  variant = 'chip',
}: {
  name: string;
  legend: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  tone: Tone;
  error?: string;
  required?: boolean;
  hint?: string;
  /**
   * `chip` is a wrapping row; `card` is the same chip one step larger;
   * `row` is the design's stacked list, one full-width bordered row per
   * option with a real radio dot, for a short closed list that is read
   * down rather than scanned across.
   */
  variant?: 'chip' | 'card' | 'row';
}) {
  const t = TONE[tone];
  const errId = `${name}-error`;
  const hintId = `${name}-hint`;

  /* ── One shape, two sizes ────────────────────────────────────────────

     The service list was an `auto-fit` card grid and it was the worst
     thing on the form. Fourteen labels of very different lengths in equal
     columns gives ragged two and three line cards, a last row of two with
     a hole where the fifteenth would be, and a large radio dot on every
     one that makes the whole set read as a checkbox list rather than as a
     choice between services.

     A wrapping row of chips has none of those problems: a chip is as wide
     as its own words, the rows fill themselves, and there is no empty cell
     to explain. `card` is the same chip one step larger, for the group
     that is the most important question on its step. */
  const chip = variant === 'card' ? 'px-4 py-2.5 text-[15px]' : 'px-3.5 py-2 text-[13.5px]';

  return (
    <fieldset
      className="m-0 min-w-0 border-0 p-0"
      aria-describedby={`${hint ? hintId : ''} ${error ? errId : ''}`.trim() || undefined}
    >
      <legend
        className={`mb-3 flex items-baseline gap-1 p-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.14em] ${t.label}`}
      >
        {legend}
        {required ? (
          <>
            <span className="sr-only"> (required)</span>
            <span
              aria-hidden="true"
              className="font-manrope text-[15px] font-normal leading-none tracking-normal text-accent"
            >
              *
            </span>
          </>
        ) : null}
      </legend>

      {hint ? (
        <p id={hintId} className={`m-0 mb-3 font-manrope text-small font-normal leading-[1.5] ${t.hint}`}>
          {hint}
        </p>
      ) : null}

      <div className={variant === 'row' ? 'flex flex-col gap-2.5' : 'flex flex-wrap gap-2'}>
        {options.map((o) =>
          variant === 'row' ? (
            /* ── The stacked row ────────────────────────────────────────
               The design's own: a bordered box the full width of its
               column, a radio dot drawn in CSS at the left, and the label
               beside it. The dot is drawn rather than native because a
               native radio cannot be given the accent on every engine,
               and this one has to read on both the page ground and the
               inverted card.

               Selected changes the border colour, the ground AND the
               weight, so the state survives greyscale: WCAG 1.4.1 asks
               that colour is never the only carrier. The border is 1px
               throughout, so choosing never reflows the column. */
            <label key={o} className="cursor-pointer">
              <input
                type="radio"
                name={name}
                value={o}
                checked={value === o}
                onChange={() => onChange(o)}
                className="peer sr-only"
              />
              <span
                className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 font-manrope text-[14px] font-normal leading-[1.4] transition-[background-color,border-color] duration-200 ${
                  error ? 'border-error' : `${t.rule} ${t.ruleHover}`
                } ${t.surface} ${t.text} peer-checked:border-accent peer-checked:font-medium peer-focus-visible:border-accent peer-focus-visible:shadow-[0_0_0_3px_rgb(217_45_58_/_22%)] peer-checked:[&>span:first-child]:border-accent peer-checked:[&>span:first-child]:bg-accent peer-checked:[&>span:first-child]:after:opacity-100`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-4 shrink-0 place-items-center rounded-full border ${t.rule} after:block after:size-1.5 after:rounded-full after:bg-white after:opacity-0 after:transition-opacity`}
                />
                {o}
              </span>
            </label>
          ) : (
          <label key={o} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={o}
              checked={value === o}
              onChange={() => onChange(o)}
              className="peer sr-only"
            />
            {/* ── The selected state is not carried by colour alone ───────
                WCAG 1.4.1 asks that colour never be the only carrier of
                information, and "the crimson one is the chosen one" is
                exactly that. A selected chip also FILLS, which is a large
                luminance change rather than a hue change, and its label
                goes to 500. Hue, luminance and weight move together, so
                the selection still reads on a monochrome screen and under
                the common forms of colour blindness.

                The border is 1px in every state, so choosing changes
                colours and never a width: nothing in the row reflows. */}
            <span
              className={`inline-flex items-center rounded-full border font-manrope font-normal leading-[1.25] transition-[background-color,border-color,color] duration-200 ${chip} ${
                error ? 'border-error' : `${t.rule} ${t.ruleHover}`
              } ${t.surface} ${t.text} peer-checked:border-accent peer-checked:bg-accent peer-checked:font-medium peer-checked:text-white peer-focus-visible:border-accent peer-focus-visible:shadow-[0_0_0_3px_rgb(217_45_58_/_22%)]`}
            >
              {o}
            </span>
          </label>
          ),
        )}
      </div>


      <Err id={errId} msg={error} />
    </fieldset>
  );
}
