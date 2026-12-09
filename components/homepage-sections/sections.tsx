import { LOCATION, NAME } from '../../lib/identity';
import {
  APPROACH,
  APPROACH_DELIVERABLE,
  BEFORE_AFTER,
  CHAPTERS,
  FAQS,
  HOME_FAQ_COUNT,
  CONTACT,
  PORTRAITS,
  PROJECTS,
  STATS,
} from '../../lib/homepage';
import { CLIENTS, CLIENTS_LABEL, CLIENTS_NOTE, clientLogo, type Client } from '../../lib/clients';
import { STACK_GROUPS, stackIcon } from '../../lib/stack';
import { TESTIMONIALS } from '../../lib/testimonials';
import { WRITING } from '../../lib/brand';
import Image from 'next/image';
import Link from 'next/link';
import { StoryRail, WorkCarousel, type WorkItem } from './interactive';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE HOMEPAGE, SECTIONS 2 TO 11
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Every class here is in app/mh.css. The note at the top of that file says
 * why this page is a stylesheet and a set of named classes rather than
 * Tailwind utilities; the short version is that the design is built out of
 * clamps, gradients, counters and masks, and expressing those as arbitrary
 * values in `className` is what scripts/check-design-system.mjs exists to
 * reject.
 *
 * Every section is a server component reading module-scope data out of lib/,
 * so all of this prerenders to static HTML. Two things need a client
 * boundary and both are in ./interactive.tsx.
 */

/* ═══════════════════════════════════════════════════════════════
   2 — THE MARQUEE
   ═══════════════════════════════════════════════════════════════ */

/**
 * ── Why this is a grid and not a marquee ─────────────────────────────────
 *
 * It was two tracks sliding in opposite directions on a 42-second loop,
 * which is what the reference design does and what this section shipped
 * with. Measured on the live page it showed TWELVE of the forty-eight marks
 * at 1440 and FIVE at 390, with both ends of every row faded out by the
 * edge mask. To see the client list you had to stand and watch it for the
 * better part of a minute, and on a phone you never saw most of it at all.
 *
 * A marquee is the right device for a short list whose job is texture — the
 * stack row below is nine words and loses nothing to motion. It is the
 * wrong device for the single strongest piece of proof on the page. Forty
 * -eight brands are worth more shown than animated.
 *
 * So: one static grid, every mark visible, hairline-ruled. It is also
 * cheaper — 48 images instead of the 96 the duplicated tracks needed.
 *
 * ── The tiles ───────────────────────────────────────────────────────────
 *
 * Each mark keeps its own colours and sits on a white tile, because a
 * monochrome wall was not readable — the full reasoning is in
 * lib/clients.ts. Four of the forty-eight were drawn in pale metallic or
 * white ink and disappear on white, so those cells invert instead; the
 * `dark` flag on the data is what switches them.
 *
 * `loading="lazy"` on every one: the grid sits below the fold and the
 * browser should not fetch forty-eight files to paint the hero.
 */
function ClientGrid({ items }: { items: readonly Client[] }) {
  return (
    <ul className="mh-cl-grid">
      {items.map((c) => (
        <li key={c.slug} className="mh-cl-cell" data-dark={c.dark ? 'true' : undefined}>
          {/* A plain <img>, not next/image: `output: 'export'` turns the
              optimiser off, so next/image would ship a wrapper and a srcset
              for a file that is already the exact size it renders at. */}
          <img src={clientLogo(c.slug)} alt={c.name} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}

/**
 * The technology expertise block.
 *
 * ── What it replaced ─────────────────────────────────────────────────────
 *
 * Ten text chips in a row — "Magento 2", "Adobe Commerce" and so on, each
 * in its own bordered box. Directly under forty-eight real client logos
 * that is a row of labels pretending to be a row of logos, and it listed
 * ten things out of a stack that is actually forty-eight.
 *
 * ── The one design problem, and how it is answered ──────────────────────
 *
 * Roughly a third of these items have no logo and never will: "Headless
 * Commerce", "Technical SEO" and "Retrieval-Augmented Generation" are
 * practices, not products. A row where some items carry a mark and others
 * carry nothing reads as a row with broken images.
 *
 * So the CHIP is the unit and the mark is optional inside it. Every item
 * is the same object whether or not a glyph exists for it, which means
 * nothing had to be dropped for lacking a logo and no logo had to be
 * invented to fill a gap. The full reasoning, and the colour rule, are at
 * the top of scripts/stack-icons.mjs.
 */
function TechExpertise() {
  return (
    <div className="mh-tech">
      <div className="mh-tech-head">
        <span aria-hidden="true" className="mh-rule" />
        <h3 className="mh-kick">Technology expertise</h3>
        <span aria-hidden="true" className="mh-rule" />
      </div>

      <div className="mh-tech-grid yr-rv-group">
        {STACK_GROUPS.map((g) => (
          <section key={g.group} className="mh-tech-group yr-rv" aria-labelledby={`tg-${g.group}`}>
            <h4 id={`tg-${g.group}`} className="mh-tech-name">
              {g.group}
            </h4>
            <ul className="mh-tech-items">
              {g.items.map((t) => (
                <li key={t.label} className="mh-tech-item">
                  {t.icon ? (
                    /* A file, not inline SVG. Inlined, 31 marks cost 91 KB
                       of document — the markup once and the same strings
                       again in the RSC flight payload. `aria-hidden` with
                       empty alt: the label beside it is the name. */
                    <img
                      src={stackIcon(t.icon)}
                      alt=""
                      aria-hidden="true"
                      width={15}
                      height={15}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : null}
                  <span>{t.label}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

export function Clients() {
  return (
    <section id="clients" className="mh-cl yr-rv" aria-labelledby="cl-h">
      <div className="mh-cl-head">
        <span aria-hidden="true" className="mh-rule" />
        <h2 id="cl-h" className="mh-kick">
          {CLIENTS_LABEL}
        </h2>
        <span aria-hidden="true" className="mh-rule" />
      </div>

      <ClientGrid items={CLIENTS} />

      {/* The qualifier. The grid above is a true claim only with this line
          under it — see the warning at the top of lib/clients.ts. */}
      <p className="mh-cl-note">{CLIENTS_NOTE}</p>

      <TechExpertise />
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   3 — THE FIGURES — moved into the hero
   ═══════════════════════════════════════════════════════════════

   `Figures` rendered the same four numbers this page's hero now
   carries in its right column. Four tiles directly below the first
   screen meant the strongest evidence on the page sat one scroll
   BELOW the claim it supports, where a reader who bounces off the
   hero never reaches it.

   The data did not move: `STATS` is still lib/homepage.ts reading
   lib/career.ts, and components/homepage-sections/hero.tsx takes the
   same `.slice(0, 4)`. What moved is which component renders it.

   `STATS` is still imported in this file: the About plate's badge
   reads `STATS[0]` for the years figure rather than restating it. */

/* ═══════════════════════════════════════════════════════════════
   4 — THE PROBLEM
   ═══════════════════════════════════════════════════════════════ */

/**
 * The one ink section in the middle of the page, and the only place the
 * page addresses the reader's situation rather than the offer.
 *
 * Two columns inside one card: the state they arrived in on the left, what
 * replaces it on the right. Both columns are `grid-auto-rows: 1fr`, so row
 * n on the left lines up with row n on the right at every width — the pairing
 * is the argument, and a card where row three on the left sits beside row
 * four on the right makes it unreadable.
 *
 * Under 900px the card stacks and the two columns become two lists, which is
 * the one width where the pairing is carried by the order rather than by the
 * geometry. That is why the left column's rows name the symptom in bold: read
 * sequentially they still work as "here is the problem, here is the answer".
 */
export function Problems() {
  return (
    <section className="mh-sec mh-pb yr-rv" aria-labelledby="problem-h">
      <div className="mh-in">
        <div className="mh-pb-head">
          <span className="mh-kick">The problem</span>
          <h2 id="problem-h" className="mh-h2">
            Does your store sound like <span className="mh-em">this?</span>
          </h2>
          <p className="mh-lead">Four symptoms that come up first in almost every audit.</p>
        </div>

        <div className="mh-pb-card">
          <div className="mh-pb-col mh-pb-now">
            <h3>Your platform now</h3>
            <ul>
              {BEFORE_AFTER.map((row) => (
                <li key={row.now.title}>
                  <span aria-hidden="true" className="mh-pb-i">
                    ✕
                  </span>
                  <span>
                    <strong>{row.now.title}</strong>
                    <p>{row.now.note}</p>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mh-pb-col mh-pb-after">
            <h3>After the work</h3>
            <ul>
              {BEFORE_AFTER.map((row) => (
                <li key={row.after}>
                  <span aria-hidden="true" className="mh-pb-i">
                    ✓
                  </span>
                  <span>
                    <strong>{row.after}</strong>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mh-pb-cta">
          <Link href="/ecommerce-audit/" className="mh-btn">
            <span className="mh-roll">
              <span>
                <span>Get an eCommerce audit →</span>
                <span aria-hidden="true">Get an eCommerce audit →</span>
              </span>
            </span>
          </Link>
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5 — SERVICES, AS SIX CHAPTERS
   ═══════════════════════════════════════════════════════════════ */

/**
 * A sticky intro on the left, six chapters threaded on a rail on the right.
 *
 * The chapters and their links are `CHAPTERS` in lib/homepage.ts; the note
 * there says why the service links sit inside the prose rather than beside
 * it. The rail's behaviour is `StoryRail` in ./interactive.tsx.
 *
 * Services is the fifth section and not the twelfth. That is the one
 * ordering decision worth calling out: on the page this replaced a buyer
 * passed the problems, the figures, a four-area capability matrix, a 32-item
 * technology grid, an AI position, six case studies, a belief band and nine
 * reasons before reaching the first list of things that could be bought.
 */
export function Services() {
  return (
    <section id="services" className="mh-sec mh-sv yr-rv" aria-labelledby="sv-h">
      <div className="mh-in mh-sg">
        <div className="mh-sg-intro">
          <span className="mh-kick">Services</span>
          <h2 id="sv-h" className="mh-h2">
            One engineer from the platform call to <span className="mh-em">steady growth.</span>
          </h2>
          <p className="mh-lead">
            Six chapters, one connected story. Start with the one you are in now.
          </p>
          <p>
            <Link href="/services/" className="mh-btn-2">
              <span className="mh-roll">
                <span>
                  <span>See every service →</span>
                  <span aria-hidden="true">See every service →</span>
                </span>
              </span>
            </Link>
          </p>
        </div>

        <StoryRail chapters={CHAPTERS} />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   6 — SELECTED WORK
   ═══════════════════════════════════════════════════════════════ */

/**
 * Six case studies in a carousel. The slides are `PROJECTS` from
 * lib/homepage.ts, which is the same array /work/ renders in full, so the
 * homepage cannot show a project the case-study index does not have.
 *
 * `industry` rather than a result figure in the caption. The result chips in
 * `RESULT_CHIPS` are still placeholders flagged as such, and a performance
 * number is the most quotable claim on the page: it does not go on the
 * homepage until it is in the record.
 */
export function SelectedWork() {
  const items: WorkItem[] = PROJECTS.map((p) => ({
    id: p.id,
    name: p.name,
    industry: p.industry,
    cover: p.cover ?? '',
    href: `/work/${p.id}/`,
  }));

  return (
    <section id="work" className="mh-sec mh-sec--tight yr-rv" aria-labelledby="wk-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="wk-h" className="mh-h2">
            Selected work
          </h2>
          <p className="mh-lead">
            Commerce platforms for fashion, nutrition, horticulture, B2B procurement, marketplaces
            and engineering manufacture.
          </p>
        </div>

        <WorkCarousel items={items} />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   7 — ABOUT
   ═══════════════════════════════════════════════════════════════ */

/**
 * The portrait, a pull quote and three short paragraphs.
 *
 * The photograph is `PORTRAITS.hero`, the background-removed cut already in
 * the repo, served at three widths; the note on `PORTRAITS` in
 * lib/homepage.ts explains why there are three and not two. It is no longer
 * the LCP element — the hero is type now — so it is `loading="lazy"`.
 *
 * The badge on the plate carries the years figure from `STATS` rather than a
 * star rating. The reference design puts a 5.0 review score here; there are
 * no published reviews to average, and a rating is the one number a visitor
 * will check.
 */
export function About() {
  const years = STATS[0];

  return (
    <section id="about" className="mh-sec yr-rv" aria-labelledby="ab-h">
      <div className="mh-in mh-ab">
        <div className="mh-ab-plate">
          <Image
            src={PORTRAITS.hero}
            alt={`${NAME}, ${LOCATION}`}
            width={960}
            height={1200}
            sizes="(max-width: 900px) 420px, 38vw"
            loading="lazy"
          />
          <p className="mh-ab-badge">
            <b>{years.value}</b>
            <span>
              years, continuous
              <br />
              professional engineering
            </span>
          </p>
        </div>

        <div className="mh-ab-body">
          <span className="mh-kick">About</span>
          <h2 id="ab-h" className="mh-h2">
            One person, <span className="mh-em">end to end.</span>
          </h2>

          <div className="mh-ab-copy">
            <p className="mh-pull">
              “The platform decision is the one a business cannot easily reverse. That is the part
              worth getting right.”
            </p>
            {/* Three short paragraphs rather than two 40-word ones. The
                measure here is 68 characters and a 40-word sentence sets
                to four lines of it, which on a page whose other prose runs
                to two is where a reader starts skimming. Each paragraph
                answers one thing now: what, how, and whether I am free. */}
            <p>
              Senior software developer and technology consultant, based in {LOCATION}. I work
              across Magento 2 and Adobe Commerce, Shopify and Shopify Plus, WooCommerce, headless
              storefronts, and the generative AI layer now sitting on top of all of them.
            </p>
            <p>
              Architecture, delivery and the measurement afterwards are one job here, so nothing is
              lost in the handover between the consultant who scoped it and the team that built it.
            </p>
            <p>
              Available for project work, remote development and long-term contracts, worldwide.
            </p>
          </div>

          <div className="mh-ctas">
            <Link href="/contact/" data-event="contact_cta_click" className="mh-btn">
              <span className="mh-roll">
                <span>
                  <span>Say hello</span>
                  <span aria-hidden="true">Say hello</span>
                </span>
              </span>
            </Link>
            <a href={CONTACT.linkedin} target="_blank" rel="noopener" className="mh-btn-2">
              <span className="mh-roll">
                <span>
                  <span>LinkedIn ↗</span>
                  <span aria-hidden="true">LinkedIn ↗</span>
                </span>
              </span>
            </a>
            <Link href="/resume/" className="mh-btn-2">
              <span className="mh-roll">
                <span>
                  <span>Résumé</span>
                  <span aria-hidden="true">Résumé</span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   8 — THE PROCESS
   ═══════════════════════════════════════════════════════════════ */

/**
 * Five cards on a horizontal rail, alternating ink and paper.
 *
 * ── Why a scroll-snap rail and not a pinned section ──────────────────────
 *
 * The reference design pins a 320vh section and drives the rail from the
 * page's own scroll position. That reads beautifully with a mouse wheel and
 * it has three costs: it takes 320vh of document height for five cards, it
 * cannot be driven by a keyboard at all, and a reader who wants to get past
 * it has to scroll through the whole thing.
 *
 * A `scroll-snap-type: x mandatory` rail gets the same reading order, works
 * with a trackpad, a touch drag, a keyboard and a screen reader's own
 * navigation, takes the height of one card, and lets the page move on. The
 * steps are `APPROACH` from lib/homepage.ts, which /how-we-work/ renders as
 * prose from the same array.
 */
export function Process() {
  return (
    <section id="process" className="mh-sec mh-pc yr-rv" aria-labelledby="pc-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Process</span>
            <h2 id="pc-h" className="mh-h2">
              From first message
              <br />
              to live.
            </h2>
          </div>
          <p className="mh-lead">
            Five steps, and each one ends with something you are handed rather than something you
            are told.
          </p>
        </div>
      </div>

      <div className="mh-in">
        <ol className="mh-pc-rail">
          {APPROACH.map((step) => (
            <li key={step.no} className="mh-step">
              <div className="mh-step-top">
                <span aria-hidden="true" className="mh-step-no">
                  {step.no}
                </span>
                <span className="mh-kick">Step {step.no}</span>
              </div>
              <div className="mh-step-b">
                <h3>{step.name}</h3>
                <p>{step.body}</p>
                <span className="mh-step-get">You get: {APPROACH_DELIVERABLE[step.no]}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   9 — REVIEWS
   ═══════════════════════════════════════════════════════════════ */

/**
 * The testimonial wall, and the one section on this page that is
 * deliberately unfinished.
 *
 * `TESTIMONIALS` in lib/testimonials.ts holds three slots with
 * `placeholder: true` and no quotes, and the note there says why: a
 * fabricated quote attributed to a named person at a named company is a
 * false statement about a real third party, and CONTENT-PRINCIPLES.md §1
 * rules it out. The reference design has eight real five-star reviews here
 * with names, roles and sources; inventing the equivalent is not a design
 * decision, it is a lie with a star rating on it.
 *
 * So the cards render the SHAPE of a testimonial with the slots visibly
 * empty, and the section says out loud that it is waiting on real ones. The
 * day a quote arrives: write it into lib/testimonials.ts and set
 * `placeholder: false`. The card fills in and the notice disappears, because
 * both read the same flag.
 */
export function Reviews() {
  const real = TESTIMONIALS.filter((t) => !t.placeholder);
  const anyReal = real.length > 0;

  return (
    <section id="reviews" className="mh-sec mh-rv yr-rv" aria-labelledby="rv-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Reviews</span>
            <h2 id="rv-h" className="mh-h2">
              In clients&rsquo;
              <br />
              own words.
            </h2>
          </div>

          {anyReal ? (
            <p className="mh-rv-score">
              <b>{real.length}</b>
              <span className="mh-rv-by">
                <b>published reviews</b>
                {/* "attributed by role" and not "attributed, and
                    checkable": these are real client feedback given
                    without names, so the page should say what it can
                    stand behind rather than imply a verifiable byline
                    it does not have. See lib/testimonials.ts. */}
                <span>attributed by role, at the clients&rsquo; request</span>
              </span>
            </p>
          ) : (
            <p className="mh-rv-score">
              <span className="mh-rv-by">
                <b>No published reviews yet</b>
                <span>
                  The slots below are empty on purpose. A quote nobody said is not a review.
                </span>
              </span>
            </p>
          )}
        </div>

        <div className="mh-rv-grid">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.id}
              className="mh-rv-card"
              data-empty={t.placeholder ? 'true' : undefined}
            >
              {t.placeholder ? (
                <div className="mh-rv-slot" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </div>
              ) : (
                <div>
                  <div className="mh-rv-top">
                    <span className="mh-rv-src">Client</span>
                  </div>
                  <blockquote>“{t.quote}”</blockquote>
                </div>
              )}

              <figcaption className="mh-rv-by">
                {t.placeholder ? (
                  <span>Awaiting a real, attributable quote</span>
                ) : (
                  <>
                    <b>{t.name}</b>
                    <span>{t.role}</span>
                  </>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   10 — FAQ
   ═══════════════════════════════════════════════════════════════ */

/**
 * Six questions, as native `<details>`.
 *
 * ── Why not a button and a height animation ──────────────────────────────
 *
 * The reference design builds this as a button with `aria-expanded` and a
 * `grid-template-rows: 0fr → 1fr` transition. That is a correct disclosure
 * widget and it needs state, a client boundary and the markup to stay in
 * sync with the attribute.
 *
 * `<details>` is a disclosure widget to a screen reader with no ARIA at all,
 * opens with scripting off, and in Chromium is searchable by the browser's
 * own find-in-page. The cost is that the open transition is instant, which
 * is a fair trade for a component that ships zero JavaScript on a page whose
 * answers are the thing a buyer reads last before enquiring.
 *
 * Six of fourteen, sliced against `HOME_FAQ_COUNT`, and the other eight are
 * on /faq/ — which is also where the FAQPage node is emitted, so the two
 * pages cannot claim the same question.
 */
export function Faq() {
  return (
    <section id="faq" className="mh-sec mh-fq yr-rv" aria-labelledby="fq-h">
      <div className="mh-fq-in">
        <div className="mh-fq-l">
          <span className="mh-kick">FAQ</span>
          <h2 id="fq-h" className="mh-h2">
            Before you
            <br />
            <span className="mh-em">enquire.</span>
          </h2>
          <p className="mh-lead">
            Message me before you commit to anything. The platform recommendation and the first read
            on what it will take are free.
          </p>
          <p>
            <Link href="/faq/" className="mh-btn-2">
              <span className="mh-roll">
                <span>
                  <span>All questions →</span>
                  <span aria-hidden="true">All questions →</span>
                </span>
              </span>
            </Link>
          </p>
        </div>

        <div className="mh-fq-r">
          {FAQS.slice(0, HOME_FAQ_COUNT).map((item) => (
            <details key={item.no}>
              <summary>
                {item.q}
                <span aria-hidden="true" className="mh-fq-sign">
                  +
                </span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   11 — NOTES
   ═══════════════════════════════════════════════════════════════ */

/**
 * The three most recent articles, as wide cards.
 *
 * `WRITING` in lib/brand.ts is the newest-first slice of every published
 * post, so this section cannot fall behind /insights/ and cannot surface a
 * draft. The card is a single anchor wrapping the image and the body, which
 * is why the hover moves both.
 */
export function Notes() {
  const posts = WRITING.slice(0, 3);

  return (
    <section id="insights" className="mh-sec mh-bt yr-rv" aria-labelledby="bt-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <span className="mh-kick">Notes</span>
            <h2 id="bt-h" className="mh-h2">
              Notes on commerce, <span className="mh-em">architecture and AI.</span>
            </h2>
          </div>
          <p className="mh-lead">
            What the work actually turned up, written down while it was still fresh.
          </p>
        </div>

        <div className="mh-bt-list">
          {posts.map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}/`} className="mh-bt-card">
              <span className="mh-bt-img">
                {post.img ? (
                  <Image
                    src={post.img}
                    alt=""
                    width={960}
                    height={540}
                    sizes="(max-width: 760px) 100vw, 46vw"
                    loading="lazy"
                  />
                ) : null}
              </span>
              <span className="mh-bt-body">
                <span className="mh-bt-meta">
                  <span>{post.date}</span>
                  {post.readTime ? <span>· {post.readTime}</span> : null}
                </span>
                <span className="mh-bt-title">{post.title}</span>
                <span className="mh-bt-ex">{post.summary}</span>
                <span className="mh-bt-read">Read the article →</span>
              </span>
            </Link>
          ))}
        </div>

        <p className="mh-foot-link">
          <Link href="/insights/" className="mh-btn-2">
            <span className="mh-roll">
              <span>
                <span>Every article →</span>
                <span aria-hidden="true">Every article →</span>
              </span>
            </span>
          </Link>
        </p>
      </div>
    </section>
  );
}
