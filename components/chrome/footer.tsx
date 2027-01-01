import Link from 'next/link';
import { FOOTER_TAGLINE, NAME } from '../../lib/brand';
import { PILLAR_LINKS } from '../../lib/expertise';
import { AI_LINKS, PLATFORM_LINKS } from '../../lib/technology';
import { CONTACT, POST_COUNT } from '../../lib/site';
import { PersonPhoto } from './person';
import { FooterLit } from './footer-lit';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE SITE FOOTER — the lit card
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Rendered by all 91 routes. Every value it paints with is in app/mh.css
 * under `.mh-ft-*`, including the note on the six layers behind the content
 * and why the whole thing is sized in `cqw` rather than `vw`.
 *
 * ── What it replaced, and what came out ──────────────────────────────────
 *
 * A 512-line footer in three parts: a full closing call-to-action band (an
 * eyebrow, a two-line question, a paragraph, two buttons and a three-cell
 * "what the thirty minutes is" grid), then five link columns, then a bottom
 * bar with the copyright, the tagline, the privacy link and a back-to-top
 * anchor.
 *
 * The CTA band is the part that went. The homepage now ends with its own
 * closing band (components/homepage-sections/closing.tsx) directly above
 * this, so on the page that matters most the reader met the same ask twice
 * in a row — two dark panels, two "start a conversation" buttons, 500px
 * apart. One ask per page, and the footer is not where it belongs.
 *
 * ── What did NOT come out ────────────────────────────────────────────────
 *
 * Every link. The reference design runs three link columns with three to
 * five rows each; this runs four with everything the old footer carried,
 * because dropping twenty-five internal links off all 91 pages to match a
 * column count is a real cost paid for a layout. `--mh-ft-cols` is what the
 * grid reads, so the number is a property of the markup rather than
 * something the stylesheet assumes.
 *
 * The contact details, the location and the timezone moved into the brand
 * column rather than keeping a column of their own.
 *
 * ── Still a server component ─────────────────────────────────────────────
 *
 * All of this is static. The one part that needs the client — the reveal
 * state and the pointer-tracked glow — is `FooterLit`, which wraps nothing
 * and renders no markup of its own; see the note on it. Without it the
 * footer is simply the finished state with the glow layer at zero opacity,
 * which is the no-JavaScript rendering and a perfectly good one.
 */

/** Everything the site publishes, in the order a reader would look. */
const EXPLORE = [
  { href: '/about/', label: 'About' },
  { href: '/work/', label: 'Work' },
  { href: '/3d-store/', label: '3D store demo', file: true },
  { href: '/services/', label: 'Services' },
  { href: '/expertise/', label: 'Expertise' },
  { href: '/experience/', label: 'Experience' },
  { href: '/insights/', label: `Insights (${POST_COUNT})` },
  { href: '/ai/', label: 'AI & automation' },
  { href: '/agencies/', label: 'For agencies' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
] as const;

/**
 * The engagement column.
 *
 * Ordered for the visitor deciding whether this person can be engaged at
 * all: how to engage, what it costs, how the arrangement runs, the fastest
 * way to ask, and the record behind it. /hire/ leads because it is the page
 * the site is pointed at; the resume and the credential close, because those
 * are evidence a client checks after deciding they are interested.
 */
const ENGAGE = [
  { href: '/technology-partner/', label: 'Technology partner' },
  { href: '/hire/', label: 'Hire me' },
  { href: '/ecommerce-audit/', label: 'eCommerce audit' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/how-we-work/', label: 'How we work' },
  { href: '/remote-collaboration/', label: 'Remote collaboration' },
  { href: '/resume/', label: 'Resume' },
  { href: '/certifications/', label: 'Certifications' },
] as const;

/**
 * The five buttons.
 *
 * WhatsApp and email lead because section 14 asks for both to be easy to
 * find on desktop and on mobile, and this is the one component on every
 * page. The floating button carries WhatsApp too; see
 * components/chrome/whatsapp-float.tsx.
 *
 * Each icon is drawn here rather than pulled from lucide-react: five 19px
 * glyphs at 1.5 stroke is about 900 bytes of inline path data against a
 * runtime import on all 91 routes, and these are the only five the footer
 * will ever need.
 */
const SOCIAL = [
  {
    label: 'WhatsApp',
    href: CONTACT.whatsapp,
    path: (
      <>
        <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4l-4.5 1.1Z" />
        <path d="M9 8.6c0 3.4 2.6 6.2 6 6.4l1.2-1.3-1.9-1-1 .8a4.6 4.6 0 0 1-2.2-2.2l.8-1-1-1.9L9.6 8.6Z" />
      </>
    ),
  },
  {
    label: 'LinkedIn',
    href: CONTACT.linkedin,
    path: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
        <path d="M8 10.5V16M12 16v-5.5M12 13c0-1.6 1-2.6 2.4-2.6s2.1.9 2.1 2.4V16" />
        <circle cx="8" cy="7.7" r="0.55" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Email',
    href: `mailto:${CONTACT.email}`,
    path: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="M4 7l8 6 8-6" />
      </>
    ),
  },
  {
    label: 'Instagram',
    href: CONTACT.instagram,
    path: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17" cy="7" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Facebook',
    href: CONTACT.facebook,
    path: (
      <path d="M14.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.5-1.5H17.6V4.1A20 20 0 0 0 15.3 4c-2.3 0-3.8 1.4-3.8 3.9V10H9v3h2.5v8" />
    ),
  },
] as const;

/* The arrow that fades in on a link hover. One node, repeated 28 times, so
   it is a constant rather than 28 copies of the same path. */
const ARROW = (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path
      d="M2.5 9.5l7-7M4 2.5h5.5V8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* `file` marks a page served straight from public/. Next's router does not know
   it, so it gets a plain anchor and a full page load. */
type Item = { href: string; label: string; file?: boolean };

/**
 * A labelled column of links.
 *
 * `--mh-ft-d` staggers the reveal: the label strikes, then its rows fade up
 * 25ms apart. `base` is where the column starts in that sequence, so the
 * four columns cascade left to right instead of arriving together.
 *
 * 25ms and not 70. At 70 the last row of the last column was 1,470ms behind
 * the first, and on a phone — where the columns stack rather than sit side
 * by side — a reader was looking straight at an invisible "Contact". See the
 * note on `.mh-ft-fade` in app/mh.css.
 *
 * The label is a `p` and not an `h2`. It used to be a heading, and a footer
 * on 91 pages that puts four more headings into every document outline
 * costs every page's structure something for a word nobody navigates by.
 * `nav` plus `aria-labelledby` gives a screen-reader user the same grouping
 * without the outline.
 */
function Column({
  id,
  heading,
  items,
  base,
}: {
  id: string;
  heading: string;
  items: readonly Item[];
  base: number;
}) {
  return (
    <nav className="mh-ft-col" aria-labelledby={id}>
      <p
        id={id}
        className="mh-ft-label"
        style={{ '--mh-ft-d': `${base}ms` } as React.CSSProperties}
      >
        {heading}
      </p>
      <ul className="mh-ft-links">
        {items.map((item, k) => (
          <li
            key={item.href}
            className="mh-ft-fade"
            style={{ '--mh-ft-d': `${base + 25 * (k + 1)}ms` } as React.CSSProperties}
          >
            {item.file ? (
              <a href={item.href} className="mh-ft-link">
                <span className="mh-ft-link-t">{item.label}</span>
                {ARROW}
              </a>
            ) : (
              <Link href={item.href} className="mh-ft-link">
                <span className="mh-ft-link-t">{item.label}</span>
                {ARROW}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/**
 * @param cta  Render the closing ask at the top of the card. True everywhere
 *             except the two pages that already end with it: the home page,
 *             whose closing band sits directly above this, and /contact/,
 *             where the next step is the form on the screen.
 */
export function SiteFooter({ cta = true }: { cta?: boolean } = {}) {
  const year = new Date().getFullYear();

  return (
    <FooterLit>
      <span aria-hidden="true" className="mh-ft-rule" />

      {/* Six layers, one `aria-hidden` stack, no pointer events. The note in
          app/mh.css says what each one is for. */}
      <div aria-hidden="true" className="mh-ft-sky">
        <div className="mh-ft-wash" />
        <div className="mh-ft-grid" />
        <div className="mh-ft-bands" />
        <div className="mh-ft-beam" />
        <div className="mh-ft-glow" />
        <div className="mh-ft-grain" />
      </div>

      {cta ? (
        <div className="mh-ft-ask">
          <PersonPhoto sizes="190px" />
          <div className="mh-ft-ask-say">
            <p>
              Have a platform that has outgrown <span>the decision behind it?</span>
            </p>
            <p>
              Write to me directly. I read every message myself, and the first conversation is free.
            </p>
          </div>
          <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
            <span className="mh-roll">
              <span>
                <span>Start a project</span>
                <span aria-hidden="true">Start a project</span>
              </span>
            </span>
          </Link>
        </div>
      ) : null}

      <div className="mh-ft-inner" style={{ '--mh-ft-cols': 4 } as React.CSSProperties}>
        <div className="mh-ft-col">
          <p className="mh-ft-label" style={{ '--mh-ft-d': '40ms' } as React.CSSProperties}>
            © {year} {NAME}
          </p>

          <p
            className="mh-ft-lead mh-ft-fade"
            style={{ '--mh-ft-d': '80ms' } as React.CSSProperties}
          >
            Commerce platforms that{' '}
            <span>hold up under the catalogue, the traffic and the back office behind them.</span>
          </p>

          <ul className="mh-ft-socials">
            {SOCIAL.map((social, k) => (
              <li
                key={social.label}
                className="mh-ft-fade"
                style={{ '--mh-ft-d': `${120 + 25 * k}ms` } as React.CSSProperties}
              >
                <a
                  className="mh-ft-soc"
                  href={social.href}
                  aria-label={social.label}
                  rel="me noopener"
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social.path}
                  </svg>
                  {/* Visual only: the anchor already carries this word as its
                      accessible name, and a tooltip that repeats it is read
                      twice. */}
                  <span className="mh-ft-tip" aria-hidden="true">
                    {social.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mh-ft-credits">
            <p className="mh-ft-fade" style={{ '--mh-ft-d': '250ms' } as React.CSSProperties}>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> ·{' '}
              <a href={`tel:${CONTACT.phoneE164}`}>{CONTACT.phoneDisplay}</a>
            </p>
            <p className="mh-ft-fade" style={{ '--mh-ft-d': '285ms' } as React.CSSProperties}>
              <b>{CONTACT.location}</b> · IST, GMT+5:30
            </p>
            <p className="mh-ft-fade" style={{ '--mh-ft-d': '320ms' } as React.CSSProperties}>
              {FOOTER_TAGLINE} · <Link href="/privacy-policy/">Privacy policy</Link>
            </p>
          </div>
        </div>

        <Column id="ft-explore" heading="Explore" items={EXPLORE} base={140} />
        <Column id="ft-engage" heading="Engage" items={ENGAGE} base={200} />
        <Column id="ft-platforms" heading="Platforms" items={PLATFORM_LINKS} base={260} />
        <Column
          id="ft-practice"
          heading="Practice"
          items={[...AI_LINKS, ...PILLAR_LINKS]}
          base={320}
        />
      </div>

      {/*
        The name, set across the card.

        One letter per span so each can rise on its own 75ms behind the last.
        The visible run is `aria-hidden` and a single `sr-only` paragraph
        carries the name for a screen reader — thirteen separately announced
        letters is how a decorative wordmark becomes "Y, u, v, r, a, j".

        The space is a non-breaking space in its own span: a plain space
        between two inline-blocks is collapsible, and JSX drops whitespace
        that spans a newline, so the two words ran together.
      */}
      <div className="mh-ft-word">
        <p className="sr-only">{NAME}</p>
        <div className="mh-ft-word-box">
          <div className="mh-ft-word-in" aria-hidden="true">
            {[...NAME].map((ch, k) => (
              <span
                key={`${ch}-${k}`}
                className="mh-ft-lw"
                style={{ '--mh-ft-d': `${200 + 35 * k}ms` } as React.CSSProperties}
              >
                <span className="mh-ft-l">{ch === ' ' ? ' ' : ch}</span>
              </span>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="mh-ft-foot" />
      </div>
    </FooterLit>
  );
}
