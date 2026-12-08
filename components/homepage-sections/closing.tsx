import Link from 'next/link';
import { CONTACT } from '../../lib/homepage';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE CLOSING BAND — section 12, and the ask
 * ══════════════════════════════════════════════════════════════════════════
 *
 * One heading, one sentence, one button, on the second and last ink ground
 * on the page. The gradient behind it is the same blue-to-green wash as the
 * problem section, which is what ties the page's two dark bands together.
 *
 * ── Why the button is /contact/ and not the enquiry modal ────────────────
 *
 * The modal is right for an in-page call to action: it keeps a reader who is
 * halfway down the page where they were. This one is the last thing on the
 * page, there is nothing left to keep them from, and a real URL is something
 * a reader can open in a new tab, bookmark, or arrive at from a search
 * result. The modal is still wired to the calls to action above.
 *
 * ── What the sentence does ──────────────────────────────────────────────
 *
 * It removes the last objection, which at the bottom of a consultancy page
 * is always the same one: what does it cost to find out. The answer is
 * nothing, and saying so is worth more here than another claim about the
 * work.
 *
 * `Testimonials` used to be exported from this file and is now `Reviews` in
 * ./sections.tsx, next to the other ten sections; there was no reason for
 * one of the eleven to live in its own module.
 */
export function FinalCta() {
  return (
    <section id="contact" className="mh-cta" aria-labelledby="cta-h">
      <div className="mh-cta-in">
        <div>
          <h2 id="cta-h" className="mh-h2">
            Your store deserves a platform that keeps up.
          </h2>
          <p>
            Tell me what you are hitting. You get the platform read and a straight answer on what
            it would take before anything is agreed, and a reply inside a day on IST business
            days.
          </p>
        </div>

        <div className="mh-ctas">
          <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
            <span aria-hidden="true" className="mh-dot" />
            <span className="mh-roll">
              <span>
                <span>Start a project</span>
                <span aria-hidden="true">Start a project</span>
              </span>
            </span>
          </Link>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="mh-btn-2 mh-btn-2--lg">
            <span className="mh-roll">
              <span>
                <span>WhatsApp ↗</span>
                <span aria-hidden="true">WhatsApp ↗</span>
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
