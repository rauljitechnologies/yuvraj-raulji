import Link from 'next/link';
import { AskMe } from './personal';
import { ProjectForm } from '../forms/project-form';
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
 * all — WhatsApp, and the address in plain text so it can be copied.
 *
 * A third link to /contact/ sat beside them and is gone at the owner's
 * request. The page it pointed at is the same form this card already
 * renders, so the link offered a reader at the bottom of a long page one
 * more navigation to reach what was in front of them; the nav still carries
 * it for anyone who wants a page to bookmark. The `contact_cta_click` event
 * went with it; the hero's "Start a project", the services band and the two
 * buttons in components/relocated.tsx still emit it, so the name stays live
 * in the analytics and only this one source is gone.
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
      <div className="mh-in">
        {/* One ink card holding the ask and the form side by side. Ink,
            not the card ground: this is the one place on the page the
            reader is asked for something, and the inversion is what
            marks it as the end of the argument rather than as a twelfth
            section. */}
        <div className="mh-cta-card">
          {/* Two soft lights behind the card's own ground. Gradients,
              not `filter: blur()`: a blurred shape forces its own
              composited layer and cost this page 25 Lighthouse points
              the last time one was tried here. */}
          <span aria-hidden="true" className="mh-cta-glow" />

          <div className="mh-cta-grid">
            {/* The ask. Sticky on a tall viewport, so it stays beside
                the form as the reader works down three steps rather
                than scrolling away at step two. */}
            <div className="mh-cta-ask">
              <h2 id="cta-h" className="mh-h2">
                Tell me about <span className="mh-em">your project</span>
              </h2>

              <p className="mh-cta-sub">
                Tell me what you need. You get a clear answer on what it would take, before you commit
                to anything. You can{' '}
                <Link href="/pricing/" className="mh-inlink">
                  see my prices
                </Link>{' '}
                first.
              </p>

              {/* The three objections at the moment of the ask, one line
                  each. A reader at the bottom of a long page scans, and
                  three short lines survive a scan where a fourth
                  sentence does not. */}
              <div className="mh-cta-more">
                <ul className="mh-cta-pts">
                  <li>The first conversation is free.</li>
                  <li>One inbox, read by me. Nothing is passed on.</li>
                </ul>

                <AskMe line="I read every message myself." />

                <div className="mh-cta-alt">
                  <span className="mh-kick">Prefer not to type?</span>
                  <p>
                    <a href={CONTACT.whatsapp} target="_blank" rel="noopener" className="mh-cta-link">
                      WhatsApp ↗
                    </a>
                    <a href={`mailto:${CONTACT.email}`} className="mh-cta-link">
                      {CONTACT.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="mh-cta-form">
              <ProjectForm tone="dark" id="home-project-form" source="homepage" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
