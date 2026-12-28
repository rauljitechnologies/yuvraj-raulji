import { TechMore } from './tech-more';
import { LOCATION, NAME } from '../../lib/identity';
import {
  ABOUT_PILLARS,
  APPROACH,
  APPROACH_DELIVERABLE,
  BEFORE_AFTER,
  CHAPTERS,
  FAQS,
  HOME_FAQ_COUNT,
  CONTACT,
  PORTRAITS,
  PROJECTS,
} from '../../lib/homepage';
import { CLIENTS, CLIENTS_NOTE, clientLogo, type Client } from '../../lib/clients';
import { STACK_GROUPS, stackIcon } from '../../lib/stack';
import { TESTIMONIALS } from '../../lib/testimonials';
import { WRITING } from '../../lib/brand';
import Image from 'next/image';
import Link from 'next/link';
import { PhotoTabs } from './photo-tabs';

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
 * so all of this prerenders to static HTML. The tabs in
 * ./photo-tabs.tsx are the client boundary.
 */

/* ═══════════════════════════════════════════════════════════════
   2 — THE CLIENT WALL
   ═══════════════════════════════════════════════════════════════ */

/**
 * Eleven brands as photographs of what they sell, each under its own mark.
 *
 * `slug` is the slug in lib/clients.ts, so a name cannot differ between the
 * tile and the full list. `wide` tiles take four of the twelve columns and
 * the rest take two; the order below is what makes each row add up to twelve.
 */
const WALL: readonly { slug: string; wide?: true; w: number; h: number }[] = [
  { slug: 'modern-fabrics', wide: true, w: 150, h: 55 },
  { slug: 'sbl-mobile-tyres', w: 118, h: 44 },
  { slug: 'the-dj-shop', wide: true, w: 124, h: 62 },
  { slug: 'nobaj', w: 116, h: 37 },
  { slug: 'al-maha-optical', w: 128, h: 36 },
  { slug: 'power', wide: true, w: 151, h: 20 },
  { slug: 'auriga', w: 118, h: 41 },
  { slug: 'regal', wide: true, w: 58, h: 65 },
  { slug: 'knectt', w: 70, h: 60 },
  { slug: 'prozo', w: 106, h: 46 },
  { slug: 'office-khojo', w: 112, h: 53 },
];

const clientName = (slug: string) => CLIENTS.find((c) => c.slug === slug)?.name ?? '';

function ClientWall() {
  return (
    <>
      <ul className="mh-wall">
        {WALL.map((c) => (
          <li key={c.slug} className="mh-wall-cell" data-wide={c.wide}>
            {/* Plain <img>: `output: 'export'` turns the optimiser off, and
                these files are already the size they render at. */}
            <img
              className="mh-wall-photo"
              src={`/assets/home/wall/${c.slug}.webp`}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <img
              className="mh-wall-mark"
              src={`/assets/home/wall/${c.slug}-white.webp`}
              alt={clientName(c.slug)}
              width={c.w}
              height={c.h}
              loading="lazy"
              decoding="async"
            />
          </li>
        ))}
        <li className="mh-wall-cell mh-wall-count">
          <b>{CLIENTS.length}</b>
          <span>brands across India, the UK, the Gulf and Africa</span>
        </li>
      </ul>

      {/* Every mark, one press away. `<details>`, so it needs no script. */}
      <details className="mh-wall-all">
        <summary className="mh-btn-2">See all {CLIENTS.length} brands</summary>
        <ul>
          {CLIENTS.map((c: Client) => (
            <li key={c.slug} className="mh-cl-cell" data-dark={c.dark ? 'true' : undefined}>
              <img src={clientLogo(c.slug)} alt={c.name} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </details>
    </>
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
/** The technologies that have a page of their own. lib/stack.ts is generated, so
    the links live here. */
const STACK_LINKS: Record<string, string> = {
  'Magento 2': '/services/magento-development/',
  'Adobe Commerce': '/services/adobe-commerce-development/',
  Shopify: '/services/shopify-development/',
  'Shopify Plus': '/services/shopify-plus-development/',
  WooCommerce: '/woocommerce/',
  'Next.js': '/services/nextjs-development/',
  'React.js': '/services/nextjs-development/',
  'Node.js': '/services/nodejs-development/',
  'REST APIs': '/services/api-integration/',
  'Headless Commerce': '/services/headless-commerce/',
  'Custom Module Development': '/services/custom-module-development/',
  'Third-Party Integrations': '/services/erp-crm-integration/',
  'Generative AI': '/services/generative-ai/',
  'Large Language Models': '/services/rag-llm-applications/',
  'AI Agents': '/services/ai-agents/',
  'Retrieval-Augmented Generation': '/services/rag-llm-applications/',
  'n8n Automation': '/services/workflow-automation/',
  'Technical SEO': '/services/technical-seo/',
  'Generative Engine Optimization': '/services/geo-aeo-optimization/',
  'AI Search Optimization': '/ai-search/',
  'Conversion Rate Optimization': '/services/conversion-rate-optimization/',
  'Google Analytics 4': '/services/analytics-tracking/',
};

function TechExpertise() {
  return (
    /* ── A <section> with an h2, not a <div> with an h3 ──────────────────
       It was a <div> holding an h3, nested inside the clients <section>
       whose h2 is "Brands delivered for". That produced two defects a
       reader never sees and a parser always does.

       The first is TOPICAL. The outline said the seven technology groups
       were a sub-topic of the brands wall. They are not: who the work was
       for and what it was built with are two sibling claims that happen to
       share a band, and an outline is the one description of a page an
       answer engine reads literally.

       The second is a SKIPPED LEVEL. The groups sat at h4 under an h3
       under an h2, so "eCommerce Platforms" and the six beside it were a
       level deeper than anything else on the page at the same importance.
       They are h3 now, one step under this h2, and nothing is skipped.

       The earlier note here argued this had to stay an h3 because demoting
       it to a <p> orphaned the six beneath it. That was right about the
       orphaning and wrong about the remedy: the fix for a block that owns
       six sub-headings is to promote the block, not to keep it a rung
       below the section it is not part of.

       `mh-kick` is unchanged, so it is the same 12px mono rule-flanked
       label it has always been. The level is what it IS; the class is what
       it LOOKS like, and nothing in app/mh.css selects it by tag. */
    <section className="mh-tech" aria-labelledby="tech-h">
      <div className="mh-tech-head">
        <span aria-hidden="true" className="mh-rule" />
        <h2 id="tech-h" className="mh-kick">
          Technology expertise
        </h2>
        <span aria-hidden="true" className="mh-rule" />
      </div>

      <TechMore>
        {STACK_GROUPS.map((g) => (
          <section key={g.group} className="mh-tech-group mh-spot yr-rv" aria-labelledby={`tg-${g.group}`}>
            <h3 id={`tg-${g.group}`} className="mh-tech-name">
              {g.group}
            </h3>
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
                  {STACK_LINKS[t.label] ? (
                    <Link href={STACK_LINKS[t.label]}>{t.label}</Link>
                  ) : (
                    <span>{t.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </TechMore>
    </section>
  );
}

export function Clients() {
  return (
    <section id="clients" className="mh-sec mh-brands yr-rv" aria-labelledby="cl-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="cl-h" className="mh-h2">
            Brands I have <span className="mh-em">delivered for.</span>
          </h2>
          {/* The heading is a true claim only with this line beside it. See
              the note over `CLIENTS_NOTE` in lib/clients.ts. */}
          <p className="mh-lead">{CLIENTS_NOTE}</p>
        </div>
        <ClientWall />
      </div>
    </section>
  );
}

/** What the work is built with. Its own section, so the outline does not
    file the technologies under the brands. */
export function Technology() {
  return (
    <div className="mh-cl yr-rv">
      <TechExpertise />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   3 — THE PROBLEM
   ═══════════════════════════════════════════════════════════════ */

/** A photograph from public/assets/home/photo, at the two widths it ships in. */
function Photo({ name, sizes }: { name: string; sizes: string }) {
  return (
    <img
      src={`/assets/home/photo/${name}-1120.webp`}
      srcSet={`/assets/home/photo/${name}-640.webp 640w, /assets/home/photo/${name}-1120.webp 1120w`}
      sizes={sizes}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

const SPLIT_SIZES = '(max-width: 900px) 92vw, 640px';

/** One symptom per tab: the problem on its photograph, the answer beside it. */
export function Problems() {
  return (
    <section className="mh-sec yr-rv" aria-labelledby="problem-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="problem-h" className="mh-h2">
            What is holding <span className="mh-em">your store back?</span>
          </h2>
          <p className="mh-lead">Pick the one that sounds like yours.</p>
        </div>

        <PhotoTabs
          id="problem"
          label="Common store problems"
          tabs={BEFORE_AFTER.map((row) => ({
            key: row.photo,
            tab: row.now.title,
            panel: (
              <div className="mh-split">
                <div className="mh-split-photo">
                  <Photo name={row.photo} sizes={SPLIT_SIZES} />
                  <p>{row.now.note}</p>
                </div>
                <div className="mh-split-say">
                  <h3>{row.after.title}</h3>
                  <p>{row.after.note}</p>
                  <p>
                    <Link href="/ecommerce-audit/" className="mh-btn">
                      Get an eCommerce audit →
                    </Link>
                  </p>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   4 — SERVICES
   ═══════════════════════════════════════════════════════════════ */

/** Which chapters of `CHAPTERS` sit under which photograph. */
const SERVICE_CARDS = [
  { photo: 'commerce', chapters: CHAPTERS.slice(0, 2) },
  { photo: 'web', chapters: CHAPTERS.slice(2, 4) },
  { photo: 'ai', chapters: CHAPTERS.slice(4, 5) },
  { photo: 'growth', chapters: CHAPTERS.slice(5) },
] as const;

/** Four photo cards. The links to each service stay inside the sentences. */
export function Services() {
  return (
    <section id="services" className="mh-sec mh-sec--tight yr-rv" aria-labelledby="sv-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="sv-h" className="mh-h2">
            What I can <span className="mh-em">build for you.</span>
          </h2>
          <p>
            <Link href="/services/" className="mh-btn-2">
              See every service →
            </Link>
          </p>
        </div>

        <ul className="mh-offer">
          {SERVICE_CARDS.map((card) => (
            <li key={card.photo} className="mh-offer-card">
              <div className="mh-offer-photo">
                <Photo name={card.photo} sizes="(max-width: 900px) 92vw, 660px" />
              </div>
              {card.chapters.map((c) => (
                <div key={c.title} className="mh-offer-say">
                  <h3>{c.title}</h3>
                  <p>
                    {c.body.map((part, i) =>
                      typeof part === 'string' ? (
                        <span key={i}>{part}</span>
                      ) : (
                        <Link key={i} href={part.href} className="mh-inlink">
                          {part.text}
                        </Link>
                      ),
                    )}
                  </p>
                </div>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   5 — SELECTED WORK
   ═══════════════════════════════════════════════════════════════ */

/**
 * One case at a time, large, with the other five on the tabs above it.
 *
 * `PROJECTS` is the same array /work/ renders, so the two cannot disagree.
 * `role` stays on every panel: some of this was delivery-team work, and the
 * part played is what keeps the claim true.
 */
export function SelectedWork() {
  return (
    <section id="work" className="mh-sec mh-night mh-work yr-rv" aria-labelledby="wk-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="wk-h" className="mh-h2">
            Selected <span className="mh-em">work.</span>
          </h2>
          <p>
            <Link href="/work/" className="mh-btn-2">
              See all projects →
            </Link>
          </p>
        </div>

        <PhotoTabs
          id="work"
          label="Selected projects"
          compact
          tabs={PROJECTS.map((p) => ({
            key: p.id,
            tab: p.industry,
            panel: (
              <div className="mh-split mh-split--flip">
                <div className="mh-split-say">
                  <h3>{p.name}</h3>
                  <p>{p.challenge}</p>
                  <dl>
                    <div>
                      <dt>My part</dt>
                      <dd>{p.role}</dd>
                    </div>
                    <div>
                      <dt>Built with</dt>
                      <dd>{p.stack}</dd>
                    </div>
                  </dl>
                  <p>
                    <Link href={`/work/${p.id}/`} className="mh-btn">
                      Read the case study →
                    </Link>
                  </p>
                </div>
                <div className="mh-split-photo">
                  {p.cover ? (
                    <Image src={p.cover} alt="" width={1280} height={960} sizes={SPLIT_SIZES} loading="lazy" />
                  ) : null}
                </div>
              </div>
            ),
          }))}
        />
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
  return (
    <section id="about" className="mh-sec yr-rv" aria-labelledby="ab-h">
      {/* One card around the whole section, which is the design's own
          shape: the prose and the terms are one statement about one
          person, and two bare columns on the page ground read as two
          unrelated blocks that happen to be adjacent. */}
      <div className="mh-in">
        <div className="mh-ab-card">
          <div className="mh-ab">
            <div className="mh-ab-body">
              <h2 id="ab-h" className="mh-h2">
                One person, <span className="mh-em">end to end.</span>
              </h2>

              {/* A ruled quote rather than a hanging serif one. The rule
                  is the only place in this section the accent appears,
                  and it marks the sentence the rest of the column is
                  there to support. */}
              <blockquote className="mh-ab-quote">
                <p>
                  “The platform decision is the one a business cannot easily reverse. That is the
                  part worth getting right.”
                </p>
              </blockquote>

              <div className="mh-ab-copy">
                {/* Three short paragraphs rather than two 40-word ones. The
                    measure here is 68 characters and a 40-word sentence sets
                    to four lines of it, which on a page whose other prose runs
                    to two is where a reader starts skimming. Each paragraph
                    answers one thing now: what, how, and whether I am free. */}
                <p>
                  I’m a Senior Software Developer and Technology Partner in{' '}
                  <strong>Vadodara, India</strong>. I have built online stores since 2018, first as
                  a Magento developer and later{' '}
                  <Link href="/experience/" className="mh-inlink">
                    leading a development team
                  </Link>
                  . I am also{' '}
                  <Link href="/certifications/" className="mh-inlink">
                    certified in generative AI
                  </Link>
                  .
                </p>
                <p>
                  You work with me directly, from the first call to launch.{' '}
                  <Link href="/about/" className="mh-inlink">
                    More about me
                  </Link>
                </p>
                <p className="mh-ab-free">
                  Available for project work, remote development and long-term contracts,
                  worldwide.
                </p>
              </div>

              {/* Two, not three. The design has two here, and the résumé
                  is linked four other times on this page, so the third
                  button was spending the row on a link already made. */}
              <div className="mh-ctas">
                <Link href="/contact/" data-event="contact_cta_click" className="mh-btn">
                  <span className="mh-roll">
                    <span>
                      <span>Start a project</span>
                      <span aria-hidden="true">Start a project</span>
                    </span>
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.4 2.6 11 13" />
                    <path d="M21.4 2.6 14.8 21.4l-3.8-8.4-8.4-3.8Z" />
                  </svg>
                </Link>
                <a href={CONTACT.linkedin} target="_blank" rel="noopener" className="mh-btn-2">
                  <span className="mh-roll">
                    <span>
                      <span>LinkedIn ↗</span>
                      <span aria-hidden="true">LinkedIn ↗</span>
                    </span>
                  </span>
                </a>
              </div>
            </div>

            {/* The identity card and the three terms are one column: the
                card says who, the terms say what that buys. */}
            <div className="mh-ab-side">
              <div className="mh-ab-id">
                <span className="mh-ab-id-ph">
                  <Image
                    src={PORTRAITS.hero}
                    alt={`${NAME}, ${LOCATION}`}
                    width={960}
                    height={1200}
                    sizes="96px"
                    loading="lazy"
                  />
                </span>
                <span className="mh-ab-id-t">
                  <span className="mh-ab-id-pill">
                    <i aria-hidden="true" />
                    Available for projects
                  </span>
                  <b>{NAME}</b>
                  <span className="mh-ab-id-l">
                    {LOCATION} • Serving US, UK, EU, UAE and IN
                  </span>
                </span>
              </div>

              {/* ── The three terms ───────────────────────────────────
                  What gets decided, who builds it, and how it is judged
                  afterwards. The third takes the ink ground: three
                  identical cards read as a list, and one inverted says
                  the last is the one the work is measured against. */}
              <ol className="mh-ab-pillars">
                {ABOUT_PILLARS.map((p) => (
                  <li key={p.no} className="mh-ab-pillar mh-spot">
                    <span className="mh-ab-pillar-top">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {p.icon.map((d) => (
                          <path key={d} d={d} />
                        ))}
                      </svg>
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ol>
            </div>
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
 * Five cards on a horizontal rail, alternating ink and paper. From 768px
 * up the section PINS and the rail is driven by the page's own scroll:
 * the page holds still until the five steps have gone past, which is what
 * the owner asked for.
 *
 * ── Why this is two layouts and not one ─────────────────────────────────
 *
 * The rail was a `scroll-snap-type: x mandatory` strip and the pin was
 * refused, for reasons that were right about the implementation of the
 * time: a pinned section driven by a scroll listener takes a fixed 320vh
 * whatever is in it, cannot be moved by a keyboard, and traps a reader who
 * wants past it.
 *
 * Two of those three are not true of the pin built here.
 *
 *   It is driven by a CSS view-timeline, not a listener, so the thing
 *   moving the rail is the page scroll itself — a keyboard's space bar,
 *   arrow keys and Page Down drive it exactly as a wheel does, because
 *   they are the same scroll. No JavaScript ships for it at all.
 *
 *   The pinned height is computed from the rail — five cards, four gaps
 *   and two gutters, less one viewport — rather than being a round 320vh,
 *   so the scroll it costs is the scroll the rail actually needs and the
 *   travel is roughly 1:1 with the wheel.
 *
 * The third is real and is the trade the owner accepted: a reader who
 * wants past the section scrolls through it. That is what pinning is.
 *
 * Everything else keeps the snap rail, and not as a consolation —
 * `@supports (animation-timeline: view())` guards the pin, so a browser
 * without scroll-driven animation gets the rail rather than a broken pin;
 * `prefers-reduced-motion` gets the rail because a section that moves
 * sideways under a still finger is exactly what that setting asks about;
 * and under 768 the rail stays, because a horizontal swipe is the natural
 * gesture on a phone and pinning fights the thumb that already works.
 *
 * The steps are `APPROACH` from lib/homepage.ts, which /how-we-work/
 * renders as prose from the same array.
 */
export function Process() {
  return (
    <section id="process" className="mh-sec mh-pc yr-rv" aria-labelledby="pc-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
            <h2 id="pc-h" className="mh-h2">
              From first message
              <br />
              to live.
            </h2>
          </div>
          <p className="mh-lead">
            Five steps, and you get something useful at the end of each one.
          </p>
        </div>
      </div>

      {/* Three wrappers, and two of them do nothing until the pin is on:
          `mh-pc-pin` is the tall element the view-timeline is read from,
          `mh-pc-stick` is what sticks and clips. Unpinned they are plain
          divs and the rail renders exactly as it did. */}
      <div className="mh-pc-pin">
        <div className="mh-pc-stick">
          <div className="mh-in">
            <ol className="mh-pc-rail" tabIndex={0} aria-label="The five steps">
              {APPROACH.map((step) => (
                <li key={step.no} className="mh-step mh-spot">
                  <div className="mh-step-b">
                    <h3>{step.name}</h3>
                    <p>{step.body}</p>
                    <span className="mh-step-get">
                      <span className="mh-step-get-k">You get</span>
                      {APPROACH_DELIVERABLE[step.no]}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* The one thing pinning takes away is knowing how much of a
              section is left, so it is given back: a rule along the
              bottom of the frame that fills on the same timeline as the
              pan. Decorative — the steps are numbered and the numbers
              are the real progress indicator for anyone not looking at
              it. Hidden entirely when the rail is not pinned. */}
          <span aria-hidden="true" className="mh-pc-bar" />
        </div>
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

  /* No approved quotes, no section. See lib/testimonials.ts. */
  if (!anyReal) return null;

  return (
    <section id="reviews" className="mh-sec mh-rv yr-rv" aria-labelledby="rv-h">
      <div className="mh-in">
        <div className="mh-head">
          <div className="mh-head-stack">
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
              className="mh-rv-card mh-spot"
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

              {/* ── The attribution ──────────────────────────────────
                  An initials disc beside the name, which is the card
                  treatment in the owner's mockup. The initials come
                  from whatever `name` holds, so a real company name
                  dropped into lib/testimonials.ts later produces the
                  right disc with no change here.

                  What the mockup also puts on these cards is a row of
                  five stars on every one and a "5.0 track record"
                  badge above them. There is no rating behind either:
                  none of these clients scored anything, the brief
                  rules out fabricated ratings by name, and lib/schema
                  deliberately emits no `aggregateRating`. The disc is
                  the part of that card that is true. */}
              <figcaption className="mh-rv-by">
                {t.placeholder ? (
                  <span>Awaiting a real, attributable quote</span>
                ) : (
                  <>
                    <span aria-hidden="true" className="mh-rv-pic">
                      {t.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </span>
                    <span className="mh-rv-who">
                      <b>{t.name}</b>
                      <span>{t.role}</span>
                    </span>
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
          <h2 id="fq-h" className="mh-h2">
            Common
            <br />
            <span className="mh-em">questions.</span>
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
                <span className="mh-fq-q">{item.q}</span>
                <span aria-hidden="true" className="mh-fq-sign">
                  +
                </span>
              </summary>
              <p>
                {item.a}
                {item.link ? (
                  <>
                    {' '}
                    <Link href={item.link.href} className="mh-inlink">
                      {item.link.text}
                    </Link>
                  </>
                ) : null}
              </p>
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
            <h2 id="bt-h" className="mh-h2">
              Notes on commerce, <span className="mh-em">architecture and AI.</span>
            </h2>
          </div>
          <p className="mh-lead">
            What the work actually turned up, written down while it was still fresh.
          </p>
        </div>

        {/* ── An index, not a card wall ───────────────────────────

            Three versions of this section were cards: three
            full-width bands, then three equal teasers, then a lead
            and two rows. The page already answers in cards — the
            work plates, the review cards, the process cards, the FAQ
            rows — and a fourth set of them at the foot of it is the
            reason this band kept reading as filler.

            So the articles are an index: a rule, a number, the date,
            the title at display size, and the cover as a plate on
            the right. It is the shape a journal uses, it is read in
            one pass rather than compared three ways, and it is 450px
            instead of 1,250. */}
        <ol className="mh-bt-list">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/insights/${post.slug}/`} className="mh-bt-row">

                <span className="mh-bt-main">
                  <span className="mh-bt-meta">
                    <span>{post.date}</span>
                    {post.readTime ? <span>· {post.readTime}</span> : null}
                  </span>
                  <span className="mh-bt-title">{post.title}</span>
                  <span className="mh-bt-ex">{post.summary}</span>
                </span>

                {/* The cover, as a plate on the rule rather than the
                    top half of a card. `alt=""`: the title is in the
                    same link. */}
                <span className="mh-bt-img">
                  {post.img ? (
                    <Image
                      src={post.img}
                      alt=""
                      width={640}
                      height={400}
                      sizes="200px"
                      loading="lazy"
                    />
                  ) : null}
                </span>

                <span aria-hidden="true" className="mh-bt-go">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8.5 7H17v8.5" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ol>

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
