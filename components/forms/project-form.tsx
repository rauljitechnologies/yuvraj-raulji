'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { track } from '../../lib/analytics';
import {
  BUDGET_OPTIONS,
  GOAL_OPTIONS,
  PROJECT_EMPTY,
  TIMELINE_OPTIONS,
  fieldErrors,
  projectSchema,
  projectToLead,
  type ProjectInput,
} from '../../lib/forms';
import { submitLead, type LeadFields, type LeadResult } from '../../lib/lead';
import { CONTACT } from '../../lib/contact';
import { ASK_EVENT, type Ask } from '../platform/ask-link';
import {
  FormResult,
  Honeypot,
  SelectField,
  TextArea,
  TextField,
  type Tone,
} from './fields';

/**
 * The one enquiry form.
 *
 * ── Why there is only one, and why it is this short ───────────────────────
 *
 * The site carried four implementations of this at various points: a recruiter
 * form collecting a job title, an employment type, a work arrangement and a
 * job description URL; a nine-field form of its own on the homepage; a
 * ten-field one inside the enquiry modal that renders on every interior
 * route; and this. The brief rules the first out by name and rules the rest
 * out by number, so the other three are deleted and this component is
 * rendered in all three places: /contact/, the foot of the homepage and the
 * modal.
 *
 * That consolidation is also what makes the accessibility contract hold. Four
 * forms meant four sets of validation messages, four honeypot decisions and
 * four chances to get `aria-describedby` wrong, and two of them had no
 * honeypot and no announced errors at all.
 *
 * ── Nine fields, four of them required ──────────────────────────────────
 *
 * This went to five fields on the reading that the instruction was about
 * overload. The owner's brief is explicit that it is not: it names nine
 * fields and marks four required, because the objective is qualified
 * international enquiries and an unqualified one costs a round trip before
 * it can even be priced.
 *
 * The five optional fields are optional in the schema as well as on the page,
 * so none of them can cost a submission. Only the service is new as a
 * requirement, and it is a select: one click, and it is the answer that
 * routes the enquiry.
 *
 * Company and website are separate fields again. Merged, the endpoint's
 * `website` column, which `scoreLead_` weights highest, was always empty
 * because everything arrived as `company`.
 *
 * ── Validation timing ────────────────────────────────────────────────────
 *
 * Nothing is validated until the first submit. Validating on blur tells a
 * reader who tabs through to read the form off for fields they have not
 * reached, which reads as the form being broken. After the first submit each
 * field revalidates as it is edited, so an error clears when it is fixed
 * rather than on the next submit.
 */
/** The two steps, as a type rather than two literals in six places. */
type Step = 1 | 2;

/** What each step is called, in the badge row and in its own heading. */
const STEPS: readonly { no: Step; badge: string; head: string; sub: string }[] = [
  {
    no: 1,
    badge: 'Your project',
    head: 'What do you need help with?',
    sub: 'Choose the closest match. You can explain the details next.',
  },
  {
    no: 2,
    badge: 'Your details',
    head: 'Your details.',
    sub: 'Only your name, email and message are required.',
  },
];

export function ProjectForm({
  tone = 'dark',
  id,
  /* Where this instance is rendered, carried into `generate_lead` as
     `form_location`. Defaults to the modal because that is the instance every
     call to action on the site opens, and it is the one a new call site is
     most likely to be. */
  source = 'modal',
}: {
  tone?: Tone;
  id?: string;
  source?: LeadFields['formLocation'];
}) {
  const [f, setF] = useState<ProjectInput>(PROJECT_EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<LeadResult | null>(null);
  /** 1 = what you need help with. 2 = your details. */
  const [step, setStep] = useState<Step>(1);
  /** The message a button filled in, so a second button may change it. */
  const filled = useRef('');
  /** `form_start` fires once per mount, on the first keystroke or choice. */
  const started = useRef(false);
  /*
    The form element, so the focus-the-first-error lookup below is scoped to
    this instance. It used `document.querySelector`, which on /contact/ found
    the page form's field from inside the modal's: an invalid submit in the
    dialog moved focus to a control behind the overlay, where the reader could
    neither see it nor reach it.
  */
  const formRef = useRef<HTMLFormElement>(null);
  /** Where focus goes when a step changes, so the move is announced. */
  const stepRef = useRef<HTMLDivElement>(null);

  /**
   * Which fields belong to which step.
   *
   * Declared once and used three times: to validate a step without
   * complaining about fields the reader has not been shown yet, to decide
   * which step an error belongs to, and to send a reader back to the step
   * their error is on. Three copies of this list would be three chances for
   * a required field to end up on neither step.
   */
  const STEP_FIELDS = {
    1: ['service'],
    2: ['name', 'email', 'website', 'message'],
  } as const;

  const validate = (v: ProjectInput) => {
    const parsed = projectSchema.safeParse(v);
    return parsed.success ? {} : fieldErrors(parsed.error);
  };

  /** Only the errors that belong to the step being left or submitted. */
  const errorsFor = (all: Record<string, string>, which: Step) =>
    Object.fromEntries(
      Object.entries(all).filter(([k]) => (STEP_FIELDS[which] as readonly string[]).includes(k)),
    );

  const begin = () => {
    if (started.current) return;
    started.current = true;
    /* The denominator. Without it there is a count of submissions and no
       completion rate, and a count cannot tell you whether a change helped. */
    track('form_start', { form: 'project', form_location: source });
  };

  const set = (k: keyof ProjectInput, v: string) => {
    begin();
    const next = { ...f, [k]: v };
    setF(next);
    if (submitted) setErrors(validate(next));
  };

  const goTo = (n: Step) => setStep(n);

  /** The step a given field lives on, for sending a reader back to it. */
  const stepOf = (field: string): Step =>
    (([1, 2] as const).find((n) => (STEP_FIELDS[n] as readonly string[]).includes(field)) ?? 2);

  /**
   * Focus follows the step, from an effect rather than from the click.
   *
   * It was `requestAnimationFrame` inside `goTo`, which looked right and did
   * not work: the frame fires before React has committed the new step, and
   * the commit then swaps the Continue button for the submit button, which
   * drops focus to <body>. A reader on a screen reader pressed Continue and
   * landed nowhere. From an effect keyed on `step` the move happens after the
   * commit, so nothing is left to overwrite it.
   *
   * Mount is skipped: focus belongs to the reader until they do something,
   * and stealing it on mount would yank the page to the form.
   *
   * The guard remembers WHICH step was last focused, not merely that the
   * effect has run before. A `mounted` boolean was the first version of it
   * and it skipped the wrong run: Strict Mode mounts a component, tears the
   * effect down and mounts it again on the same instance, so the boolean was
   * already true by the second run and that run focused step one. On the
   * homepage, where this form is the last band of a 17,000px page, hydration
   * ended by throwing the reader 15,000px down to it. Comparing against the
   * step itself means a repeated mount is a no-op — same step, nothing to
   * move to — and only a real change of step moves focus.
   */
  const focused = useRef<Step>(step);
  useEffect(() => {
    if (focused.current === step) return;
    focused.current = step;
    stepRef.current?.focus();
  }, [step]);

  /* A button higher up a platform page can choose the answer it was pressed
     for. What the reader has typed themselves is never replaced. */
  useEffect(() => {
    if (source !== 'platform-page') return;
    const fill = (e: Event) => {
      const { service, message } = (e as CustomEvent<Ask>).detail;
      /* Read now: React may run the update below after the ref has moved on. */
      const last = filled.current;
      setF((v) => ({
        ...v,
        service: service ?? v.service,
        message: !v.message || v.message === last ? (message ?? v.message) : v.message,
      }));
      filled.current = message ?? filled.current;
      setErrors({});
      setStep(1);
    };
    window.addEventListener(ASK_EVENT, fill);
    return () => window.removeEventListener(ASK_EVENT, fill);
  }, [source]);

  /**
   * Leave the current step for the next one, if the current one validates.
   *
   * Generic over the step rather than written twice. With three steps the
   * two-copy version would have been two places for the validation, the
   * event and the focus move to drift apart.
   */
  const advance = () => {
    const from = step;
    if (from === 2) return;
    setSubmitted(true);
    const stepErrors = errorsFor(validate(f), from);
    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors);
      track('form_validation_error', {
        form: 'project',
        step: from,
        /* The field NAME, never its value: the same event carrying what was
           typed would put a real person's details into analytics. */
        field: Object.keys(stepErrors)[0],
        form_location: source,
      });
      focusFirst(stepErrors);
      return;
    }
    setErrors({});
    setSubmitted(false);
    track('form_step_completed', { form: 'project', step: from, form_location: source });
    goTo((from + 1) as Step);
  };

  const focusFirst = (errs: Record<string, string>) => {
    const first = Object.keys(errs)[0];
    const el =
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`) ??
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${first}-error`)}`);
    el?.focus();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    /* Submitting is only legal from the last step. See the note on the keys
       below: a stray default action on step one used to get this far. */
    if (step !== 2) return;
    setSubmitted(true);

    const parsed = projectSchema.safeParse(f);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      /* A blocker left behind on an earlier step cannot be fixed from this
         one, so the reader is taken back to the earliest step that has one
         rather than being told the form is invalid with nothing on screen to
         correct. */
      const back = Math.min(...Object.keys(errs).map(stepOf)) as Step;
      track('form_validation_error', {
        form: 'project',
        step: back,
        field: Object.keys(errs)[0],
        form_location: source,
      });
      if (back !== step) goTo(back);
      requestAnimationFrame(() => focusFirst(errorsFor(errs, back)));
      return;
    }

    setErrors({});
    setSending(true);
    const r = await submitLead({
      ...projectToLead(parsed.data),
      funnel: 'project',
      formLocation: source,
    });
    setResult(r);
    setSending(false);

    /* `submitLead` records `generate_lead` itself, once per accepted enquiry. */
    if (r !== 'sent') {
      track('form_submit_error', { form: 'project', outcome: r, form_location: source });
    }
  };

  if (result) {
    return (
      <FormResult
        result={result}
        tone={tone}
        sentHeading="Message received."
        sentBody={
          <>
            {/* The design's own confirmation, with its em dash as a full
                stop: check-prohibited-titles fails the build on an em
                dash, and this string is rendered copy like any other. */}
            Thank you. I have your message and will reply by email.
          </>
        }
        email={CONTACT.email}
        /* The design's two next steps. "Send another note" remounts the
           form by resetting every piece of its state, rather than
           reloading: a reader who has just sent one enquiry and wants to
           send a second should not lose the page. */
        actions={
          <div className="yr-result-acts">
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setF(PROJECT_EMPTY);
                setErrors({});
                setSubmitted(false);
                setStep(1);
                started.current = false;
              }}
            >
              Send another note
            </button>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener">
              Connect on LinkedIn ↗
            </a>
          </div>
        }
      />
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate id={id} className="yr-form relative flex flex-col gap-7">
      <Honeypot value={f.hp ?? ''} onChange={(v) => set('hp', v)} />

      {/* ── The progress indicator ───────────────────────────────────────
          Three named badges with a hairline between them, which is the
          design's own funnel header. A bare "1 of 3" says how far but not
          what is coming, and the thing that keeps someone moving through a
          three-step form is seeing that the last one is short.
          `aria-current="step"` carries the same fact to a screen reader. */}
      <ol className="yr-steps" aria-label="Progress">
        {STEPS.map((st) => (
          <li
            key={st.no}
            className="yr-step"
            data-state={step === st.no ? 'current' : step > st.no ? 'done' : 'todo'}
            aria-current={step === st.no ? 'step' : undefined}
          >
            <b aria-hidden="true">{st.no}</b>
            <span className="yr-step-label">
              {st.badge}
              {step > st.no ? <span className="sr-only"> (completed)</span> : null}
            </span>
          </li>
        ))}
      </ol>

      {/* `tabIndex={-1}` and not a focusable control: focus is moved here when
          the step changes so the new heading is announced, but it must not sit
          in the Tab order on the way back. */}
      <div ref={stepRef} tabIndex={-1} className="yr-step-head">
        <div>
          <h3>{STEPS[step - 1].head}</h3>
          <p>{STEPS[step - 1].sub}</p>
        </div>
      </div>

      {/* Both steps stay MOUNTED and the inactive one is hidden.

          Unmounting would throw away every uncontrolled bit of browser state
          on it: the caret position, an open autofill menu, a native validation
          bubble. The values themselves are in one state object and would
          survive either way, but "preserve entered information" is about more
          than the strings. `hidden` also keeps the hidden step out of the Tab
          order and out of the accessibility tree without a second mechanism. */}
      {/* The class is applied CONDITIONALLY, and that is a bug fix, not a
          style. `hidden` is `display: none` from the reset at specificity
          0,1,0, and Tailwind's `.flex` is `display: flex` at the same
          specificity and later in the sheet, so a permanent `flex` class
          beats the attribute and the hidden step renders anyway: step two's
          name and email were on screen and in the Tab order throughout step
          one. Measured, not guessed. */}
      {/* ── Step one: the design's four goal cards ──────────────────
          A radio group that looks nothing like one. The input is a real
          <input type="radio"> inside its own <label>, visually hidden,
          so the whole card is the hit target, the arrow keys move
          between them, and a screen reader is told it is one choice of
          four. `peer-checked:` on the card does the selected state,
          which is a 2px accent edge and a lifted ground.

          The glyph is `aria-hidden`: the title beside it says the same
          thing, and an SVG announced as "layers" before the words
          "Platform Build" is noise. */}
      <div hidden={step !== 1} className={step === 1 ? 'flex flex-col gap-7' : undefined}>
        <fieldset className="yr-goals" aria-describedby={errors.service ? 'service-error' : undefined}>
          <legend className="sr-only">What do you need help with?</legend>
          {GOAL_OPTIONS.map((g) => (
            <label key={g.title} className="yr-goal">
              <input
                type="radio"
                name="service"
                value={g.title}
                checked={f.service === g.title}
                onChange={() => set('service', g.title)}
                className="sr-only peer"
              />
              <span className="yr-goal-box">
                <span className="yr-goal-top">
                  <b>
                    {g.title}
                  </b>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {g.icon.map((d) => (
                      <path key={d} d={d} />
                    ))}
                  </svg>
                </span>
                <span className="yr-goal-note">{g.note}</span>
              </span>
            </label>
          ))}
        </fieldset>

        {errors.service ? (
          <p id="service-error" role="alert" className="yr-err">
            {errors.service}
          </p>
        ) : null}
      </div>

      <div hidden={step !== 2} className={step === 2 ? 'flex flex-col gap-7' : undefined}>
        <div className="yr-fg yr-fg-3">
          <TextField
            name="name"
            label="Your Name"
            tone={tone}
            required
            autoComplete="name"
            placeholder="Rohan Mehta"
            value={f.name}
            onChange={(v) => set('name', v)}
            error={errors.name}
          />
          <TextField
            name="email"
            label="Work Email"
            tone={tone}
            required
            type="email"
            autoComplete="email"
            placeholder="rohan@company.com"
            value={f.email}
            onChange={(v) => set('email', v)}
            error={errors.email}
          />
          <TextField
            name="website"
            label="Store URL / LinkedIn"
            tone={tone}
            autoComplete="url"
            placeholder="https://yourstore.com"
            hint="A store URL tells me the platform and the scale before I read a word."
            value={f.website ?? ''}
            onChange={(v) => set('website', v)}
            error={errors.website}
          />
        </div>

        <TextArea
          name="message"
          label="What do you need?"
          tone={tone}
          required
          rows={4}
          placeholder="Your platform, what you need, and anything you have already tried."
          value={f.message}
          onChange={(v) => set('message', v)}
          error={errors.message}
        />

        {/* ── The optional half ────────────────────────────────────────
            Four fields that were wired end to end and asked for by
            nothing.

            `projectSchema` in lib/forms.ts has validated all four since
            the brief named them, `projectToLead` has mapped them,
            `submitLead` has posted them, the sheet has had a column for
            each, and `scoreLead_` in google-apps-script/Code.gs scores on
            them. The CSS below, `.yr-more` in app/globals.css, is headed
            "the optional half" and was written for exactly this block.
            Every layer existed except the one that asks, so every
            successful enquiry arrived with four empty columns and the
            lead API reported it UNSCORED. The note on `budget` in
            lib/lead.ts says so in as many words.

            ── Why a disclosure and not four more fields ───────────────
            The brief is explicit that optional fields stay optional and
            that friction is not to be added. A collapsed <details> costs
            a reader who does not want it exactly one line of height and
            no decision; it costs a reader who does want it one click.
            Four always-visible selects under a required textarea is the
            form that made these fields disappear in the first place.

            It sits BELOW the message, so the order of the step is
            still: who you are, what you need, and then the context that
            makes the reply specific rather than a rate.

            Nothing here is required and nothing here can block a
            submission: `advance` and `submit` validate against the same
            schema, and all four are `.optional()` in it. */}
        <details className="yr-more">
          {/* The label is its own element so it can be `flex: none`. As a
              bare text node it was a flex item with a shrinkable basis and
              broke over two lines at 1440 beside a parenthetical doing the
              same, which is three lines of chrome over a control that is
              one line of chrome's worth of value. */}
          <summary>
            <b>Add budget and timeline</b>
            <span>(optional, and it makes the reply specific)</span>
          </summary>

          <div className="yr-fg yr-fg-2 mt-6">
            <TextField
              name="company"
              label="Company"
              tone={tone}
              autoComplete="organization"
              placeholder="Northfield Supply Co."
              value={f.company ?? ''}
              onChange={(v) => set('company', v)}
              error={errors.company}
            />
            <TextField
              name="country"
              label="Country"
              tone={tone}
              autoComplete="country-name"
              placeholder="United Kingdom"
              hint="Only so I can answer inside your working day."
              value={f.country ?? ''}
              onChange={(v) => set('country', v)}
              error={errors.country}
            />
            <SelectField
              name="budget"
              label="Budget"
              tone={tone}
              options={BUDGET_OPTIONS}
              placeholder="Select a range"
              value={f.budget ?? ''}
              onChange={(v) => set('budget', v)}
              error={errors.budget}
            />
            <SelectField
              name="timeline"
              label="Timeline"
              tone={tone}
              options={TIMELINE_OPTIONS}
              placeholder="Select a timeline"
              value={f.timeline ?? ''}
              onChange={(v) => set('timeline', v)}
              error={errors.timeline}
            />
          </div>
        </details>
      </div>

      {/* ── The controls ─────────────────────────────────────────────────
          `type="button"` on Continue, which matters more than it looks: a
          bare <button> inside a form defaults to submit, so Enter in any
          field on step one would have posted a half-filled form. */}
      <div className="yr-form-foot">
        {step > 1 ? (
          <button type="button" onClick={() => goTo((step - 1) as Step)} className="yr-form-back">
            <span aria-hidden="true">&larr;</span> Back
          </button>
        ) : null}

        {/* ── The keys are the bug fix ─────────────────────────────────
            Without them React reconciles these two as the SAME <button>
            node: same tag, same position, so it mutates `type` in place
            from "button" to "submit". The click that advanced the step is
            still being dispatched, and the browser evaluates the default
            action AFTER the handler has run, by which time the node it is
            looking at says submit. Pressing Continue therefore advanced a
            step and immediately posted the form, which failed validation on
            the fields that had just appeared and fired a spurious
            form_validation_error on every single advance.

            Distinct keys force a new node, so there is nothing left to
            activate. The `step !== 3` guard in `submit` is the belt to this
            fix's braces: submitting is only ever legal from step two. */}
        {step < 2 ? (
          <button key="continue" type="button" onClick={advance} className="yr-form-go">
            Next: Your Details <span aria-hidden="true">&rarr;</span>
          </button>
        ) : (
          <button key="send" type="submit" disabled={sending} className="yr-form-go">
            {sending ? 'Sending…' : 'Send my project'}
          </button>
        )}

        <p className="yr-form-note">
          {step === 1 ? (
            'One short step after this.'
          ) : (
            <>
              Your details go to one inbox and are used only to answer this enquiry. See the{' '}
              <Link href="/privacy-policy/">privacy policy</Link>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
