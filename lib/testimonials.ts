/**
 * Testimonials and the booking link. Both are waiting on something real: the
 * testimonials on written client approval, the link on a booking account.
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
 * Empty until a client approves a quote in writing.
 *
 * Three quotes stood here without documented approval and were taken down on
 * the owner's instruction in December 2026. They are in the git history. Add
 * one back only when the client has approved the exact words and how they are
 * named, and never use "Technology Partner" as a client's role: it is the
 * owner's own title. The Reviews section renders nothing while this is empty.
 */
export const TESTIMONIALS: readonly Testimonial[] = [];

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
