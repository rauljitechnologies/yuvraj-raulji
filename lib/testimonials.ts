/**
 * Client reviews and the booking link. Both are waiting on something real: the
 * reviews on clients, the link on a booking account.
 */

export type Testimonial = {
  id: string;
  /** What the client wrote. Spelling may be fixed and text cut, never the meaning. */
  quote: string;
  /** The client's answer to "What changed after the work?", when there is one. */
  result?: string;
  /** Exactly as the client chose to be shown: a name, or only a role. */
  name: string;
  /** Role and company, as far as the client agreed to show them. */
  role?: string;
  /** The date of the permission, from the Reviews tab of the lead sheet. Not shown. */
  approvedOn: string;
};

/**
 * Empty until a client sends a review through /review/ and agrees to it.
 *
 * Three quotes stood here without documented approval and were taken down on
 * the owner's instruction in December 2026. They are in the git history. Never
 * write a review for a client, and never use "Technology Partner" as a
 * client's role: it is the owner's own title. Put the strongest one first,
 * because it gets the large card. The homepage section shows nothing while
 * this is empty.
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
