import Link from 'next/link';
import { ProjectForm } from '../forms/project-form';
import { Rv, RvGroup, RvItem } from './rv';
import { CONTACT } from '../../lib/homepage';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE CLOSING BAND — section 12, and the ask
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The ask, and the form to answer it, side by side on the last band of the
 * page.
 *
 * ── Why the form is here and not one click away ─────────────────────────
 *
 * This was a heading, a sentence and two buttons: one to /contact/ and one
 * to WhatsApp. Both are a page away from the thing they are for, and the
 * bottom of a long page is the worst place to ask for another navigation —
 * a reader who has scrolled twelve sections has already decided, and what
 * they meet is a button promising a form somewhere else.
 *
 * `ProjectForm` is the site's one enquiry form and `'homepage'` has been a
 * legal `form_location` in lib/lead.ts the whole time; the homepage instance
 * the note in that component describes had simply been removed at some
 * point. It is rendered here, so the ask and the answer are the same screen,
 * and the analytics can finally tell a homepage enquiry from a modal one.
 *
 * ── What the left column is for ─────────────────────────────────────────
 *
 * A form with nothing beside it is a tax. The left column is the reason to
 * pay it: what it costs to ask (nothing), when a reply comes (one working
 * day), and what happens to the message (one inbox). Those are the three
 * objections at the moment of the ask, and each is one line.
 *
 * Under them are the two routes for a reader who does not want a form at
 * all — WhatsApp, and the address in plain text so it can be copied. /contact/
 * is still linked, quietly, for the reader who wants a page they can
 * bookmark or open in a new tab.
 *
 * ── Why the form sits on its own plate ──────────────────────────────────
 *
 * `tone="dark"` reads as a colour and is not one. tailwind.config maps the
 * tone's `text-ink` and `bg-ground` to `--text-rgb` and `--bg-rgb`, the
 * page's own ink and ground, both of which flip with the theme. The tone is
 * really "drawn for the page's ground", so the plate is `--mh-bg` and the
 * band around it is `--mh-card`: one step apart in both themes, which is
 * what separates the form from the ask without making the band a frame
 * around a second card.
 *
 * Built first as a fixed charcoal panel, on the reasoning that a build-time
 * prop cannot answer a runtime theme. On the light theme that was a black
 * plate holding a form drawn in near-black ink, which is to say an empty box
 * with a red button at the bottom of it. The note is kept because the
 * reasoning was plausible and wrong.
 *
 * `Testimonials` used to be exported from this file and is now `Reviews` in
 * ./sections.tsx, next to the other ten sections; there was no reason for
 * one of the eleven to live in its own module.
 */
export function FinalCta() {
  return (
    <section id="contact" className="mh-cta yr-rv" aria-labelledby="cta-h">
      <div className="mh-cta-in">
        {/* Staggered rather than one block: the five things on the left are
            read in order and arriving in order is what says so. `each` is
            60ms, which the page uses everywhere a list reveals. */}
        <RvGroup className="mh-cta-l" each={0.06}>
          <RvItem>
            <p className="mh-chip">
              <span aria-hidden="true" className="mh-pulse" />
              Available for project work
            </p>
          </RvItem>

          <RvItem>
            {/* No authored <br>. At the d2 step in this column the measure
                decides where the lines fall, which is what the reference
                does with this same sentence. */}
            <h2 id="cta-h" className="mh-h2">
              Your business deserves <span className="mh-em">a better website.</span>
            </h2>
          </RvItem>

          <RvItem>
            <p>
              Tell me what you are hitting. You get the platform read and a straight answer on what
              it would take before anything is agreed.
            </p>
          </RvItem>

          {/* The three objections at the moment of the ask, one line each.
              A list rather than a paragraph: a reader at the bottom of a
              long page scans, and three short lines survive a scan where a
              fourth sentence does not. */}
          <RvItem>
            <ul className="mh-cta-pts">
              <li>Free to ask: the platform recommendation and the first read cost nothing.</li>
              <li>A reply inside one working day, IST.</li>
              <li>One inbox, read by me. Nothing is sold on or passed around.</li>
            </ul>
          </RvItem>

          <RvItem>
            <div className="mh-cta-alt">
              <span className="mh-kick">Prefer not to type?</span>
              <p>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="mh-cta-link">
                  WhatsApp ↗
                </a>
                <a href={`mailto:${CONTACT.email}`} className="mh-cta-link">
                  {CONTACT.email}
                </a>
                <Link href="/contact/" data-event="contact_cta_click" className="mh-cta-link">
                  Full contact page →
                </Link>
              </p>
            </div>
          </RvItem>
        </RvGroup>

        <Rv className="mh-cta-plate" delay={0.12}>
          {/* The sheen. A conic crimson that turns once a minute behind the
              plate's own ground, masked to the edge so only the 1px rim
              carries it: the panel has a light moving around its border and
              nothing moving inside it, where someone is trying to type. */}
          <span aria-hidden="true" className="mh-cta-sheen" />
          <div className="mh-cta-form">
            <ProjectForm tone="dark" id="home-project-form" source="homepage" />
          </div>
        </Rv>
      </div>
    </section>
  );
}
