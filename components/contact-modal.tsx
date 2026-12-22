'use client';

import { useCallback, useEffect, useRef } from 'react';
import { CONTACT } from '../lib/contact';
import { ProjectForm } from './forms/project-form';
import { useUI } from './ui-context';

/*
  The form this modal used to carry is gone, and with it `phoneOk`, the nine
  field EMPTY shape, the submit handler and the two result states. All four
  now live once, in components/forms/project-form.tsx, which this renders.
  `phoneOk` went with the phone field: the brief's field list does not include
  one, and a phone number is in the reply signature of every enquiry anyway.
*/

export function ContactModal() {
  const { contactOpen, setContactOpen } = useUI();

  const dialogRef = useRef<HTMLDivElement>(null);

  /**
   * Stable across renders, so the effect below can depend on it honestly.
   *
   * It was a plain arrow recreated every render, which left the escape-and-
   * focus-trap effect depending on `[contactOpen]` while actually closing over
   * `close`. That is the missing-dependency warning, and the usual "just add
   * it" fix would have been worse: an unstable `close` in the deps re-runs the
   * effect on every render, tearing down and re-applying the scroll lock and
   * re-firing the focus timer each time.
   *
   * `setContactOpen` is a `useState` setter from the UI context, which React
   * guarantees is stable, so this callback never changes identity and the
   * effect runs exactly when `contactOpen` flips, which is what it always
   * meant to do.
   */
  const close = useCallback(() => setContactOpen(false), [setContactOpen]);

  /*
    Modal behaviour that was missing entirely: Escape to dismiss, the page
    behind held still, and focus moved into the dialog when it opens and
    returned to the page when it closes. Without the scroll lock, dragging on
    the overlay scrolled the article underneath, which on a phone reads as the
    modal being broken.
  */
  useEffect(() => {
    if (!contactOpen) return;

    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    const { overflow, paddingRight } = document.body.style;
    /* Compensating for the scrollbar stops the page behind shifting sideways
       as it locks, which is the tell that a modal was bolted on. */
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    document.addEventListener('keydown', onKey);
    /* The form is a child component now, so there is no ref to its first
       input. Querying the dialog for it keeps the behaviour and removes the
       coupling: the dialog focuses whatever its form puts first.

       `:not([tabindex="-1"])` excludes the honeypot, and it is load-bearing:
       without it this focuses the hidden field parked at left:-9999px, which
       is both the wrong field and a horizontal jump the moment the dialog
       opens. */
    const focusTimer = setTimeout(
      () =>
        dialogRef.current
          ?.querySelector<HTMLElement>('input:not([type="hidden"]):not([tabindex="-1"])')
          ?.focus(),
      80,
    );

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      clearTimeout(focusTimer);
      opener?.focus?.();
    };
  }, [contactOpen, close]);

  /* One accessible name only. `aria-label` used to be set alongside
     `aria-labelledby` and silently won, so the heading it points at was never
     the announced name of the dialog. */
  return (
    <div
      className={`fixed inset-0 z-[1150] grid place-items-center p-4 sm:p-6 transition-all duration-[340ms] ${
        contactOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="absolute inset-0 bg-[rgb(0_0_0_/_0.9)] backdrop-blur-2xl" onClick={close} />

      <div
        ref={dialogRef}
        className={`relative z-[1] w-[min(980px,100%)] max-h-[calc(100vh-48px)] overflow-y-auto supports-[max-height:100svh]:max-h-[calc(100svh-32px)] border border-accent/25 border-t-accent/60 shadow-[0_80px_220px_rgba(0,0,0,.80),0_0_120px_rgb(var(--accent-rgb)_/_0.1)] transition-all duration-[420ms] ${
          contactOpen ? 'translate-y-0 scale-100' : 'translate-y-8 scale-[.96]'
        }`}
        style={{ background: 'var(--surface-elevated)' }}
      >
        <button
          className="absolute top-4 right-4 z-10 w-9 h-9 border border-line grid place-items-center text-ink-faint transition-all duration-200 hover:border-accent hover:text-white hover:bg-accent hover:rotate-90 active:scale-90"
          onClick={close}
          aria-label="Close"
        >
          {/*
            Drawn, not typed. This was the multiplication sign, which section 2
            of BRAND-DESIGN-GUIDELINE.md bans from the project outright. A
            stroked cross is the shape that character was standing in for
            anyway, and it scales with the button instead of with the font.
          */}
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1 L13 13 M13 1 L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/*
          On a phone and on a tablet this stacks, and the panel used to stack
          *first*: a full screen of headline, three contact rows and a social
          strip stood between the reader and the form they opened the modal to
          reach. `order` puts the form first below `lg` and restores the
          designed left-to-right arrangement at `lg`, where both fit side by
          side and the panel is doing its job rather than blocking.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr]">
          {/* ── LEFT on desktop, SECOND on mobile: brand panel ── */}
          <div
            className="relative order-2 lg:order-1 overflow-hidden p-6 sm:p-8 lg:p-10 flex flex-col gap-6 sm:gap-8 border-t border-t-line lg:border-t-0 lg:border-r lg:border-r-line"
            style={{ background: 'linear-gradient(135deg,var(--surface-elevated) 0%,var(--bg) 100%)' }}
          >
            <div
              className="absolute bottom-0 left-0 right-0 pointer-events-none"
              style={{ height: '50%', background: 'radial-gradient(ellipse 100% 80% at 50% 100%,rgb(var(--accent-rgb) / .12),transparent)' }}
            />
            <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none select-none opacity-60" aria-hidden="true">
              <p className="font-display uppercase text-[8rem] tracking-[.01em] text-accent/[0.04] whitespace-nowrap translate-y-[15%]">
                YR
              </p>
            </div>

            <div className="relative z-[1]">
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-px w-6 shrink-0 bg-accent-bright" aria-hidden="true" />
                <span className="font-mono text-eyebrow font-bold tracking-[0.32em] uppercase text-accent/60">
                  Private Consultation
                </span>
              </div>
              <h2
                id="contact-modal-title"
                className="font-display uppercase text-[clamp(1.85rem,4vw,2.25rem)] leading-[0.95] tracking-[0.01em] text-ink mb-4 break-words"
              >
                Start a
                <br />
                <span className="text-ink/40">Conversation</span>
              </h2>
              <p className="text-[.88rem] leading-[1.8] text-ink-muted max-w-[300px]">
                Tell me what is in front of you and what it is costing. I read every message myself
                and reply within 24 hours on IST business days.
              </p>
            </div>

            <div className="relative z-[1]" style={{ height: 1, background: 'linear-gradient(90deg,rgb(var(--accent-rgb) / .30),transparent)' }} />

            <div className="relative z-[1] flex flex-col gap-5">
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 group no-underline">
                <span className="w-9 h-9 border border-line bg-surface grid place-items-center shrink-0 transition-[border-color] duration-[220ms] group-hover:border-accent/40">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--accent-rgb) / .70)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <polyline points="2,4 12,13 22,4" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-eyebrow font-bold tracking-[.20em] uppercase text-ink-muted mb-0.5">Email</p>
                  <p className="text-small text-ink-secondary transition-colors duration-[220ms] group-hover:text-ink">
                    {CONTACT.email}
                  </p>
                </div>
              </a>

              <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="flex items-center gap-3 group no-underline">
                {/*
                  The glyph is recognised by its shape, not by its colour, so it
                  renders in the page ink. Section 32 of BRAND-DESIGN-GUIDELINE.md
                  allows black, white and red only, and a third-party brand green
                  is the most conspicuous way to break that rule on every page.
                */}
                <span className="w-9 h-9 border border-line bg-surface grid place-items-center shrink-0 transition-[border-color] duration-[220ms] group-hover:border-accent/55">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="rgb(var(--text-rgb) / .72)" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-eyebrow font-bold tracking-[.20em] uppercase text-ink-muted mb-0.5">WhatsApp Business</p>
                  <p className="text-small text-ink-secondary transition-colors duration-[220ms] group-hover:text-ink">
                    {CONTACT.phoneDisplay}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <span className="w-9 h-9 border border-line bg-surface grid place-items-center shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--accent-rgb) / .70)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-eyebrow font-bold tracking-[.20em] uppercase text-ink-muted mb-0.5">Location</p>
                  <p className="text-small text-ink-secondary">{CONTACT.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <a href={CONTACT.instagram} target="_blank" rel="noopener" className="grid h-[34px] w-[34px] place-items-center border border-line text-ink-secondary transition-colors duration-200 hover:border-accent hover:text-accent-bright" aria-label="Instagram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href={CONTACT.facebook} target="_blank" rel="noopener" className="grid h-[34px] w-[34px] place-items-center border border-line text-ink-secondary transition-colors duration-200 hover:border-accent hover:text-accent-bright" aria-label="Facebook">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener" className="grid h-[34px] w-[34px] place-items-center border border-line text-ink-secondary transition-colors duration-200 hover:border-accent hover:text-accent-bright" aria-label="LinkedIn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="relative z-[1] inline-flex items-center gap-2 px-3.5 py-2.5 border border-line bg-surface">
              <span className="w-1.5 h-1.5 shrink-0 bg-accent" style={{ boxShadow: '0 0 0 0 rgb(var(--accent-rgb) / .5)', animation: 'avP 1.6s infinite' }} />
              <span className="font-mono text-eyebrow font-bold tracking-[.18em] uppercase text-ink-secondary">
                Responds within 24 hours
              </span>
            </div>
          </div>

          {/* ── RIGHT on desktop, FIRST on mobile: form ── */}
          <div className="order-1 lg:order-2 p-6 sm:p-8 lg:p-10">
            {/*
              One form, shared with /contact/ and with the homepage.

              This modal carried its own nine-field implementation: name,
              email, phone, service, website, role, platform, timeline and
              message, with its own validation and its own two result states.
              The homepage carried a third. Three forms meant three field
              sets, three validation rules and three places a change had to
              be made, and two of them asked a buyer for a role and a
              timeline before he had said what the project was.

              The brief settles both halves of that: five fields, three
              required, and do not overload the site with forms. So the
              modal, the homepage and the contact page now render the same
              component, and a field is added once or not at all.

              `key` remounts it as the dialog opens and closes, which is what
              used to be `reset()`: without it a reader who sends a message,
              closes and comes back finds the confirmation still showing.
            */}
            <ProjectForm key={String(contactOpen)} tone="dark" id="modal-project-form" />
          </div>
        </div>
      </div>
    </div>
  );
}
