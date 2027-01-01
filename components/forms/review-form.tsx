'use client';

import { CircleCheck, Lock, MessageCircle, Quote, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../../lib/contact';
import { submitReview } from '../../lib/lead';
import { Honeypot, TextArea, TextField } from './fields';

/**
 * The review form, for clients who were sent the link.
 *
 * Sending saves the review in a private sheet and emails both sides: a copy
 * with a thank you to the client, and the review to Yuvraj. WhatsApp is the
 * second way, and the one offered when the first does not work. The tick is the
 * written permission that lib/testimonials.ts asks for.
 */
const TOPICS = ['New store', 'Magento', 'Shopify', 'Upgrade or migration', 'Speed', 'Integration', 'Next.js', 'Support', 'Something else'] as const;

const SHOW_AS = [
  { value: 'My name and company', title: 'Name and company' },
  { value: 'My name only', title: 'Name only' },
  { value: 'My role only, without my name', title: 'Role only' },
] as const;

const EMPTY = { name: '', email: '', hp: '', company: '', role: '', result: '', work: '', showAs: '' };
type Fields = typeof EMPTY;

function check(f: Fields, topics: readonly string[], agreed: boolean) {
  const e: Record<string, string> = {};
  if (!topics.length) e.topics = 'Please choose at least one.';
  if (!f.work.trim()) e.work = 'Please write one line about working with me.';
  if (!f.name.trim()) e.name = 'Please add your name. The site shows it only if you choose that below.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please add your email, so I can send you a copy.';
  if (f.showAs === SHOW_AS[0].value && !f.company.trim()) e.company = 'Please add your company, or choose another way to be shown.';
  if (f.showAs === SHOW_AS[2].value && !f.role.trim()) e.role = 'Please add your role, for example Store Manager.';
  if (!f.showAs) e.showAs = 'Please choose one.';
  if (!agreed) e.agreed = 'I can publish your words only if you agree to this.';
  return e;
}

function write(f: Fields, topics: readonly string[]) {
  return [
    'Review for yuvrajraulji.com',
    '',
    `Name: ${f.name.trim()}`,
    ...(f.role.trim() ? [`Role: ${f.role.trim()}`] : []),
    ...(f.company.trim() ? [`Company: ${f.company.trim()}`] : []),
    `Yuvraj helped with: ${topics.join(', ')}`,
    '',
    `Working with Yuvraj: ${f.work.trim()}`,
    ...(f.result.trim() ? [`What changed: ${f.result.trim()}`] : []),
    '',
    `Show me as: ${f.showAs}`,
    'I agree that Yuvraj may publish these words on yuvrajraulji.com, shown as I chose. Spelling may be fixed and the text may be shortened, but the meaning must stay the same.',
  ].join('\n');
}

/** The name and the line under it, as the site would print them. */
function shownAs(f: Fields): readonly [string, string] {
  const [name, role, company] = [f.name.trim(), f.role.trim(), f.company.trim()];
  if (f.showAs === SHOW_AS[2].value) return [role || 'Your role', ''];
  if (f.showAs === SHOW_AS[1].value) return [name || 'Your name', role];
  return [name || 'Your name', [role, company].filter(Boolean).join(', ') || 'Your role and company'];
}

export function ReviewForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [topics, setTopics] = useState<readonly string[]>([]);
  const [agreed, setAgreed] = useState(false);
  const [tried, setTried] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'whatsapp'>('idle');
  const done = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  const errors = tried ? check(f, topics, agreed) : {};
  const set = (k: keyof Fields) => (v: string) => setF((old) => ({ ...old, [k]: v }));
  const [who, where] = shownAs(f);
  const words = [f.work.trim(), f.result.trim()].filter(Boolean).join(' ');

  useEffect(() => {
    if (state === 'sent') done.current?.focus();
  }, [state]);

  const send = async (by: 'site' | 'whatsapp') => {
    if (state === 'sending') return;
    setTried(true);
    const bad = Object.keys(check(f, topics, agreed));
    if (bad.length) {
      setState('idle');
      /* In the order of the page, so the first problem is the one reached. */
      const first = [...(form.current?.querySelectorAll<HTMLElement>('[name]') ?? [])].find((el) =>
        bad.includes(el.getAttribute('name') ?? ''),
      );
      first?.focus();
      return;
    }
    if (by === 'whatsapp') {
      const text = encodeURIComponent(write(f, topics));
      window.open(`${CONTACT.whatsapp.split('?')[0]}?text=${text}`, '_blank', 'noopener');
      setState('whatsapp');
      return;
    }
    setState('sending');
    const trimmed = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()])) as Fields;
    setState((await submitReview({ ...trimmed, topics: topics.join(', ') })) ? 'sent' : 'failed');
  };

  if (state === 'sent') {
    return (
      <div ref={done} tabIndex={-1} className="rvw-card rvw-done">
        <CircleCheck size={52} aria-hidden="true" />
        <h3>Thank you. I have your review.</h3>
        <p>
          A copy is on its way to your email. If you want to change or remove anything, reply to that email. Nothing goes
          on the site before I have read it.
        </p>
      </div>
    );
  }

  return (
    <div className="rvw">
      <form
        ref={form}
        noValidate
        className="rvw-card yr-form"
        onSubmit={(e) => {
          e.preventDefault();
          void send('site');
        }}
      >
        <Honeypot value={f.hp} onChange={set('hp')} />
        <fieldset aria-describedby={errors.topics ? 'topics-error' : undefined}>
          <legend>
            What did I help you with?
          </legend>
          <p className="rvw-hint">Choose all that fit.</p>
          <div className="rvw-chips">
            {TOPICS.map((t) => (
              <label key={t}>
                <input
                  type="checkbox"
                  name="topics"
                  checked={topics.includes(t)}
                  onChange={(e) => setTopics(e.target.checked ? [...topics, t] : topics.filter((x) => x !== t))}
                />
                <span>{t}</span>
              </label>
            ))}
          </div>
          {errors.topics ? <p id="topics-error" role="alert" className="yr-err">{errors.topics}</p> : null}
        </fieldset>

        <fieldset>
          <legend>How did it go?</legend>
          <div className="rvw-stack">
            <TextArea name="work" label="What was it like to work with me?" tone="dark" required rows={4} placeholder="Be honest. One or two lines are enough." value={f.work} onChange={set('work')} error={errors.work} />
            <TextArea name="result" label="What changed after the work? (optional)" tone="dark" rows={2} placeholder="For example: pages open faster, or orders reach our ERP." value={f.result} onChange={set('result')} />
          </div>
        </fieldset>

        <fieldset>
          <legend>About you</legend>
          <div className="rvw-who">
            <TextField name="name" label="Your name" tone="dark" required autoComplete="name" value={f.name} onChange={set('name')} error={errors.name} />
            <TextField name="email" type="email" label="Your email" tone="dark" required autoComplete="email" hint="For your copy. It is never shown on the site." value={f.email} onChange={set('email')} error={errors.email} />
            <TextField name="role" label="Your role" tone="dark" autoComplete="organization-title" value={f.role} onChange={set('role')} error={errors.role} />
            <TextField name="company" label="Company" tone="dark" autoComplete="organization" value={f.company} onChange={set('company')} error={errors.company} />
          </div>
        </fieldset>

        <fieldset aria-describedby={errors.showAs ? 'show-error' : undefined}>
          <legend>How may I show you on the site?</legend>
          <div className="rvw-show">
            {SHOW_AS.map((o) => (
              <label key={o.value}>
                <input type="radio" name="showAs" value={o.value} checked={f.showAs === o.value} onChange={() => set('showAs')(o.value)} />
                <span>{o.title}</span>
              </label>
            ))}
          </div>
          {errors.showAs ? <p id="show-error" role="alert" className="yr-err">{errors.showAs}</p> : null}
        </fieldset>

        <div>
          <label className="rvw-agree">
            <input
              type="checkbox"
              name="agreed"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              aria-required
              aria-invalid={errors.agreed ? true : undefined}
              aria-describedby={errors.agreed ? 'agreed-error' : undefined}
            />
            <span>
              You may publish my words on yuvrajraulji.com, shown as I chose. You may fix spelling and shorten the text,
              but not change its meaning. I can ask you to remove it at any time.
            </span>
          </label>
          {errors.agreed ? <p id="agreed-error" role="alert" className="yr-err">{errors.agreed}</p> : null}
        </div>

        <div className="rvw-send">
          <button type="submit" disabled={state === 'sending'}>
            <Send size={20} aria-hidden="true" />
            {state === 'sending' ? 'Sending…' : 'Send my review'}
          </button>
          <button type="button" onClick={() => void send('whatsapp')}>
            <MessageCircle size={20} aria-hidden="true" />
            Use WhatsApp
          </button>
        </div>
        <p className="rvw-note" role="status" data-bad={state === 'failed'}>
          {state === 'failed'
            ? 'I could not confirm that your review was sent. Your words are still here. Please try again, or use WhatsApp.'
            : state === 'whatsapp'
              ? 'WhatsApp should be open now with the message ready. Press send there to finish.'
              : 'You get a copy by email.'}
        </p>
      </form>

      {/* What the client is agreeing to, drawn as they type. */}
      <aside className="rvw-side" aria-label="Preview of your review">
        <h3>How it will look</h3>
        <figure className="rvw-preview">
          <Quote size={34} aria-hidden="true" />
          <blockquote data-empty={!words}>{words || 'Your words appear here as you type.'}</blockquote>
          <figcaption>
            <i aria-hidden="true">{who.split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</i>
            <span>
              <b>{who}</b>
              {where}
            </span>
          </figcaption>
        </figure>
        <p className="rvw-private">
          <Lock size={18} aria-hidden="true" />
          Nothing is published by itself. I read every review first, and your email is never shown.
        </p>
      </aside>
    </div>
  );
}
