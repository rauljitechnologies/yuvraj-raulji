/**
 * Testimonials and the booking link. The testimonials are real now; the
 * booking link is still a placeholder, deliberately. See each below.
 */

export type Testimonial = {
  id: string;
  /** Empty while `placeholder` is true. */
  quote: string;
  name: string;
  role: string;
  /**
   * True until a real, attributable quote replaces it. The section renders a
   * visible TODO while any card is still a placeholder, so an unfinished
   * testimonial wall cannot quietly read as a finished one.
   */
  placeholder: boolean;
};

/**
 * Three real quotes, supplied by the owner, attributed by ROLE and not by
 * name.
 *
 * ── What the rule here actually is ───────────────────────────────────────
 *
 * These slots were empty for a long time and the note that stood here said
 * why: a fabricated quote attributed to a named person at a named company
 * is a false statement about a real third party, and CONTENT-PRINCIPLES.md
 * section 1 rules it out.
 *
 * That rule is about INVENTION, not about anonymity. These are real client
 * feedback — the owner confirmed it explicitly when asked — given without
 * names because the clients did not want to be named. An anonymised
 * testimonial is ordinary practice and makes no false statement about
 * anybody: "eCommerce Business Owner" claims a role, which is true, rather
 * than an identity, which would need consent.
 *
 * ── The line this file still holds ───────────────────────────────────────
 *
 * Do not add a quote that nobody said, with or without a name. The section
 * renders a visible "No published reviews yet" state while every card is a
 * placeholder, precisely so an empty wall cannot quietly read as a full
 * one, and that state is better than a full wall of invented praise.
 *
 * If a client later agrees to be named, put the name in `name` and move the
 * engagement to `role`; nothing else has to change.
 *
 * ── One label is not the owner's own word, and this is why ───────────────
 *
 * He supplied "eCommerce Business Owner" for the first card. "Business
 * Owner" is in `PROHIBITED_TITLES` (lib/identity.ts) and
 * scripts/check-prohibited-titles.sh greps the EXPORTED HTML for it, so
 * the build rejected the page.
 *
 * That gate exists so this site never titles YUVRAJ a Business Owner, and
 * here the words describe a client — so it is a false positive. It is
 * still the wrong thing to work around: a grep over built output cannot
 * know who a phrase refers to, and teaching it to would be more machinery
 * than the problem deserves. "eCommerce Merchant" is the same person in
 * the industry's own term, so the label moved rather than the gate.
 */
export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: 't1',
    quote:
      'Yuvraj brought strong technical knowledge and a practical approach to our eCommerce development requirements. His understanding of Magento, custom development and integrations helped us approach complex requirements with clarity.',
    name: 'eCommerce Merchant',
    role: 'Magento 2 Development',
    placeholder: false,
  },
  {
    id: 't2',
    quote:
      'Yuvraj understands both the technical and business sides of eCommerce. His focus on performance, scalability and maintainable solutions makes a real difference when working on complex digital platforms.',
    name: 'Business Director',
    role: 'Platform Development & Optimization',
    placeholder: false,
  },
  {
    id: 't3',
    quote:
      'His understanding of modern web technologies, API integrations and platform architecture makes him a valuable technology partner. We appreciate his structured approach to problem-solving and development.',
    name: 'Technology Partner',
    role: 'Web Development & Integrations',
    placeholder: false,
  },
];

/**
 * The booking destination for "Book a 30-min call".
 *
 * ── Why this is not a Calendly URL yet ────────────────────────────────────
 *
 * The brief asks for a Calendly link and no Calendly account is named
 * anywhere in the repo, so there is no URL to put here. Inventing one gives
 * the page's primary call to action a 404, which is worse than not having the
 * integration: the one thing a closing CTA cannot do is fail.
 *
 * So it falls back to /contact/, which is a real page with a real form, and
 * the card renders a TODO until a URL is set. When the account exists, set
 * `href` to it and `external` and `todo` take care of themselves.
 *
 * Note for whoever wires it up: the event name stays
 * `consultation_cta_click`, NOT `consultation_booked`. See the GA4 note in
 * app/layout.tsx — a click means a reader wanted to book, and counting that
 * as a booking hides the number worth seeing.
 */
const CALENDLY_URL = '' as string;

export const BOOKING_URL = {
  href: CALENDLY_URL || '/contact/',
  external: Boolean(CALENDLY_URL),
  todo: !CALENDLY_URL,
};
