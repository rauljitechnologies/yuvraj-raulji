'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { track } from '../../lib/analytics';
import {
  BUDGET_OPTIONS,
  BUSINESS_TYPE_OPTIONS,
  ENGAGEMENT_OPTIONS,
  PLATFORM_HINT,
  PROJECT_EMPTY,
  SERVICE_OPTIONS,
  STAGE_OPTIONS,
  TIMELINE_OPTIONS,
  fieldErrors,
  projectSchema,
  projectToLead,
  type ProjectInput,
} from '../../lib/forms';
import { submitLead, type LeadFields, type LeadResult } from '../../lib/lead';
import { CONTACT } from '../../lib/contact';
import {
  ChoiceGroup,
  FormResult,
  Honeypot,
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
  /** 1 = what you are building. 2 = who you are and how you want to work. */
  const [step, setStep] = useState<1 | 2>(1);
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
    1: ['service', 'message', 'website', 'company', 'platform', 'stage', 'businessType'],
    2: ['name', 'email', 'country', 'budget', 'timeline', 'engagement'],
  } as const;

  const validate = (v: ProjectInput) => {
    const parsed = projectSchema.safeParse(v);
    return parsed.success ? {} : fieldErrors(parsed.error);
  };

  /** Only the errors that belong to the step being left or submitted. */
  const errorsFor = (all: Record<string, string>, which: 1 | 2) =>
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

  const set = (k: keyof ProjectInput) => (v: string) => {
    begin();
    const next = { ...f, [k]: v };
    setF(next);
    if (submitted) setErrors(validate(next));
  };

  const goTo = (n: 1 | 2) => setStep(n);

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
   * The initial render is skipped: focus belongs to the reader until they do
   * something, and stealing it on mount would yank the page to the form.
   */
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    stepRef.current?.focus();
  }, [step]);

  const continueToContact = () => {
    setSubmitted(true);
    const stepErrors = errorsFor(validate(f), 1);
    if (Object.keys(stepErrors).length) {
      setErrors(stepErrors);
      track('form_validation_error', {
        form: 'project',
        step: 1,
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
    track('form_step_completed', { form: 'project', step: 1, form_location: source });
    goTo(2);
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
    /* Submitting is only legal from step two. See the note on the keys
       below: a stray default action on step one used to get this far. */
    if (step !== 2) return;
    setSubmitted(true);

    const parsed = projectSchema.safeParse(f);
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      /* A blocker left behind on step one cannot be fixed from step two, so
         the reader is taken back to it rather than being told the form is
         invalid with nothing on screen to correct. */
      const onStepOne = Object.keys(errorsFor(errs, 1)).length > 0;
      track('form_validation_error', {
        form: 'project',
        step: onStepOne ? 1 : 2,
        field: Object.keys(errs)[0],
        form_location: source,
      });
      if (onStepOne) goTo(1);
      requestAnimationFrame(() => focusFirst(onStepOne ? errorsFor(errs, 1) : errs));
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

    if (r === 'sent') {
      /* Two events on one moment, deliberately. `generate_lead` is the GA4
         recommended event and the one marked as the conversion;
         `form_submit_success` is this funnel's last step and is not. The
         note over `LeadEvent` in lib/analytics.ts has the reasoning. */
      track('form_submit_success', { form: 'project', form_location: source });
    } else {
      track('form_submit_error', { form: 'project', outcome: r, form_location: source });
    }
  };

  if (result) {
    return (
      <FormResult
        result={result}
        tone={tone}
        sentHeading="Enquiry received"
        sentBody={
          <>
            {/*
              The brief's sentence, with "enquiry" rather than its "inquiry":
              the rest of the site uses the British spelling throughout and one
              American one in the confirmation reads as a copied string. The
              second sentence is the existing commitment, kept because "get
              back to you" with no timeframe is the part a waiting buyer
              notices, and "Replies within 24 hours" is already printed beside
              the button they just pressed.
            */}
            Thank you for your enquiry. I will review your requirements and get back to you, within
            24 hours, including if I think you do not need the project you just described.
          </>
        }
        email={CONTACT.email}
      />
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} noValidate id={id} className="yr-form relative flex flex-col gap-7">
      <Honeypot value={f.hp ?? ''} onChange={set('hp')} />

      {/* ── The progress indicator ───────────────────────────────────────
          Two segments, named. A bare "1 of 2" says how far but not what is
          coming, and the thing that keeps someone moving through a two-step
          form is knowing the second step is short. `aria-current="step"`
          carries the same fact to a screen reader; the segment widths carry
          nothing, so they are decorative and hidden. */}
      <ol className="yr-steps m-0 flex list-none gap-3 p-0" aria-label="Progress">
        {([1, 2] as const).map((n) => (
          <li
            key={n}
            className="yr-step flex-1"
            data-state={step === n ? 'current' : step > n ? 'done' : 'todo'}
            aria-current={step === n ? 'step' : undefined}
          >
            <span aria-hidden="true" className="yr-step-bar" />
            <span className="yr-step-label">
              <b>{n === 1 ? 'Your project' : 'You'}</b>
              {step > n ? <span className="sr-only"> (completed)</span> : null}
            </span>
          </li>
        ))}
      </ol>

      {/* `tabIndex={-1}` and not a focusable control: focus is moved here when
          the step changes so the new heading is announced, but it must not sit
          in the Tab order on the way back. */}
      <div ref={stepRef} tabIndex={-1} className="yr-step-head">
        <span className="yr-step-no" aria-hidden="true">
          {step === 1 ? '01' : '02'}
        </span>
        <div>
          <h3>{step === 1 ? 'What are you building?' : 'How do I reach you?'}</h3>
          <p>
            {step === 1
              ? 'The service and a few lines about the work. Everything else on this step is optional.'
              : 'Name and email are all I need. The rest is what lets me answer with something specific rather than a rate.'}
          </p>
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
      <div hidden={step !== 1} className={step === 1 ? 'flex flex-col gap-7' : undefined}>
        <ChoiceGroup
          name="service"
          legend="What do you need?"
          tone={tone}
          required
          options={SERVICE_OPTIONS}
          variant="card"
          value={f.service}
          onChange={set('service')}
          error={errors.service}
        />

        <TextArea
          name="message"
          label="Project requirements"
          tone={tone}
          required
          rows={6}
          placeholder="What you are building or fixing, the platform it is on, and what is in the way."
          value={f.message}
          onChange={set('message')}
          error={errors.message}
        />

        {/* ── The optional half, folded away ───────────────────────────────
            Five more fields shown on a first step is a first step that looks
            like a form. Folded, step one is a choice and a box, and the
            context is there for the reader who wants to give it.

            `<details>` rather than state: it opens with scripting off, it is
            a disclosure widget to a screen reader with no ARIA at all, and it
            costs nothing to render. The same argument as the FAQ. */}
        <details className="yr-more">
          <summary>
            Add context <span aria-hidden="true">(optional, and it speeds up my reply)</span>
          </summary>

          <div className="flex flex-col gap-7 pt-6">
            <div className="yr-fg yr-fg-2">
              <TextField
                name="website"
                label="Company website"
                tone={tone}
                autoComplete="url"
                placeholder="yourstore.com"
                hint="A store URL tells me the platform and the scale before I read a word."
                value={f.website ?? ''}
                onChange={set('website')}
                error={errors.website}
              />
              <TextField
                name="platform"
                label="Current platform"
                tone={tone}
                placeholder="What you are on now"
                hint={PLATFORM_HINT}
                value={f.platform ?? ''}
                onChange={set('platform')}
                error={errors.platform}
              />
            </div>

            <TextField
              name="company"
              label="Company name"
              tone={tone}
              autoComplete="organization"
              placeholder="Your company"
              value={f.company ?? ''}
              onChange={set('company')}
              error={errors.company}
            />

            <ChoiceGroup
              name="businessType"
              legend="Business type"
              tone={tone}
              options={BUSINESS_TYPE_OPTIONS}
              value={f.businessType ?? ''}
              onChange={set('businessType')}
              error={errors.businessType}
            />

            <ChoiceGroup
              name="stage"
              legend="Project stage"
              tone={tone}
              options={STAGE_OPTIONS}
              value={f.stage ?? ''}
              onChange={set('stage')}
              error={errors.stage}
            />
          </div>
        </details>
      </div>

      <div hidden={step !== 2} className={step === 2 ? 'flex flex-col gap-7' : undefined}>
        <div className="yr-fg yr-fg-2">
          <TextField
            name="name"
            label="Full name"
            tone={tone}
            required
            autoComplete="name"
            placeholder="Your name"
            value={f.name}
            onChange={set('name')}
            error={errors.name}
          />
          <TextField
            name="email"
            label="Business email"
            tone={tone}
            required
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={f.email}
            onChange={set('email')}
            error={errors.email}
          />
        </div>

        <TextField
          name="country"
          label="Country"
          tone={tone}
          autoComplete="country-name"
          placeholder="Where you are"
          hint="So I can answer inside your working day rather than mine."
          value={f.country ?? ''}
          onChange={set('country')}
          error={errors.country}
        />

        <ChoiceGroup
          name="budget"
          legend="Budget range"
          tone={tone}
          options={BUDGET_OPTIONS}
          value={f.budget ?? ''}
          onChange={set('budget')}
          error={errors.budget}
        />

        <ChoiceGroup
          name="timeline"
          legend="Timeline"
          tone={tone}
          options={TIMELINE_OPTIONS}
          value={f.timeline ?? ''}
          onChange={set('timeline')}
          error={errors.timeline}
        />

        <ChoiceGroup
          name="engagement"
          legend="How you want to work"
          tone={tone}
          options={ENGAGEMENT_OPTIONS}
          value={f.engagement ?? ''}
          onChange={set('engagement')}
          error={errors.engagement}
        />
      </div>

      {/* ── The controls ─────────────────────────────────────────────────
          `type="button"` on Continue, which matters more than it looks: a
          bare <button> inside a form defaults to submit, so Enter in any
          field on step one would have posted a half-filled form. */}
      <div className="yr-form-foot">
        {step === 2 ? (
          <button type="button" onClick={() => goTo(1)} className="yr-form-back">
            <span aria-hidden="true">&larr;</span> Back
          </button>
        ) : null}

        {/* ── The keys are the bug fix ─────────────────────────────────
            Without them React reconciles these two as the SAME <button>
            node: same tag, same position, so it mutates `type` in place
            from "button" to "submit". The click that advanced the step is
            still being dispatched, and the browser evaluates the default
            action AFTER the handler has run, by which time the node it is
            looking at says submit. Pressing Continue therefore advanced to
            step two and immediately posted the form, which failed
            validation on the two fields that had just appeared and fired a
            spurious form_validation_error on every single advance.

            Distinct keys force a new node, so there is nothing left to
            activate. The `step !== 2` guard in `submit` is the belt to this
            fix's braces: submitting is only ever legal from step two. */}
        {step === 1 ? (
          <button key="continue" type="button" onClick={continueToContact} className="yr-form-go">
            Continue <span aria-hidden="true">&rarr;</span>
          </button>
        ) : (
          <button key="send" type="submit" disabled={sending} className="yr-form-go">
            {sending ? 'Sending…' : 'Send enquiry'}
          </button>
        )}

        <p className="yr-form-note">
          {step === 1 ? (
            'One more step. Replies within 24 hours on business days.'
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
