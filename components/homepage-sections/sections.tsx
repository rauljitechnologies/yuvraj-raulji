import {
  ABOUT_PILLARS,
  APPROACH,
  APPROACH_DELIVERABLE,
  BEFORE_AFTER,
  FAQS,
  HOME_FAQ_COUNT,
  PROJECTS,
  SERVICE_AREAS,
} from '../../lib/homepage';
import { CLIENTS, CLIENTS_NOTE, clientLogo, type Client } from '../../lib/clients';
import { STACK_GROUPS, stackIcon } from '../../lib/stack';
import { TESTIMONIALS } from '../../lib/testimonials';
import { WRITING } from '../../lib/brand';
import Image from 'next/image';
import Link from 'next/link';
import { StudioPortrait } from '../chrome/portrait-frame';
import { Photo as StepPhoto, type PhotoName } from '../chrome/person';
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
const WALL: readonly { slug: string; sells: string; wide?: true; w: number; h: number }[] = [
  { slug: 'modern-fabrics', sells: 'Fabrics', wide: true, w: 150, h: 55 },
  { slug: 'sbl-mobile-tyres', sells: 'Tyre fitting', w: 118, h: 44 },
  { slug: 'the-dj-shop', sells: 'DJ equipment', wide: true, w: 124, h: 62 },
  { slug: 'nobaj', sells: 'Beard care', w: 116, h: 37 },
  { slug: 'al-maha-optical', sells: 'Eyewear', w: 128, h: 36 },
  { slug: 'power', sells: 'Menswear', wide: true, w: 151, h: 20 },
  { slug: 'auriga', sells: 'Showers', w: 118, h: 41 },
  { slug: 'regal', sells: 'Fabrics', wide: true, w: 58, h: 65 },
  { slug: 'knectt', sells: 'Clothing', w: 70, h: 60 },
  { slug: 'prozo', sells: 'Warehousing', w: 106, h: 46 },
  { slug: 'office-khojo', sells: 'Workspaces', w: 112, h: 53 },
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
            <span className="mh-wall-sells">{c.sells}</span>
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

export function Clients() {
  return (
    <section id="clients" className="mh-night mh-brands" aria-labelledby="cl-h">
      <div className="mh-in">
        <div className="mh-brands-head">
          <h2 id="cl-h">Brands I have delivered for</h2>
          {/* The heading is a true claim only with this line beside it. See
              the note over `CLIENTS_NOTE` in lib/clients.ts. */}
          <p>{CLIENTS_NOTE}</p>
        </div>
        <ClientWall />
      </div>
    </section>
  );
}

/** Stroke paths on a 24px grid, drawn in the current colour. */
function Icon({ d }: { d: readonly string[] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {d.map((p) => (
        <path key={p} d={p} />
      ))}
    </svg>
  );
}

const ARROW = ['M5 12h14', 'm13 6 6 6-6 6'] as const;
const CHECK = ['m5 12.5 4.5 4.5L19 7.5'] as const;

function ButtonLink({ href, children, quiet }: { href: string; children: string; quiet?: true }) {
  return (
    <Link href={href} className={quiet ? 'mh-btn-2' : 'mh-btn'}>
      {children}
      <Icon d={ARROW} />
    </Link>
  );
}

/** One photograph per step of APPROACH, in its order. */
const STEP_PHOTOS: readonly PhotoName[] = ['meeting', 'home:web', 'plan', 'home:software', 'home:growth'];

const TECH = STACK_GROUPS.flatMap((g) => g.items);

/** Tools with a mark are tiles; practices have no mark and are links below. */
export function Technology() {
  return (
    <section id="technology" className="mh-sec yr-rv" aria-labelledby="tech-h">
      <div className="mh-in mh-night mh-plate">
        <div className="mh-head">
          <h2 id="tech-h" className="mh-h2">
            The tools <span className="mh-em">I build with</span>
          </h2>
          <p className="mh-lead">Chosen for each project, not by habit.</p>
        </div>

        <ul className="mh-tiles">
          {TECH.map((t) =>
            t.icon ? (
              <li key={t.label}>
                {/* A file, not inline SVG: inlined, the marks cost 91 KB of
                    document. The label beside each one is its name. */}
                <img src={stackIcon(t.icon)} alt="" width={28} height={28} loading="lazy" decoding="async" />
                {STACK_LINKS[t.label] ? (
                  <Link href={STACK_LINKS[t.label]}>{t.label}</Link>
                ) : (
                  <span>{t.label}</span>
                )}
              </li>
            ) : null,
          )}
          <li className="mh-tiles-more">
            <Icon d={ARROW} />
            <Link href="/expertise/">All expertise</Link>
          </li>
        </ul>

        <ul className="mh-chips">
          {TECH.map((t) =>
            t.icon ? null : (
              <li key={t.label}>
                {STACK_LINKS[t.label] ? <Link href={STACK_LINKS[t.label]}>{t.label}</Link> : t.label}
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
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
    <section className="mh-sec mh-white yr-rv" aria-labelledby="problem-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="problem-h" className="mh-h2">
            Something is holding <span className="mh-em">your store back</span>
          </h2>
          <p className="mh-lead">
            Pick the problem that sounds like yours. You will see what causes it and what I would do.
          </p>
        </div>

        <PhotoTabs
          id="problem"
          label="Common store problems"
          tabs={BEFORE_AFTER.map((row) => ({
            key: row.photo,
            tab: (
              <>
                <span className="mh-ico">
                  <Icon d={row.icon} />
                </span>
                {row.now.title}
              </>
            ),
            panel: (
              <div className="mh-split">
                <div className="mh-split-photo">
                  <Photo name={row.photo} sizes={SPLIT_SIZES} />
                  <p>{row.now.note}</p>
                </div>
                <div className="mh-split-say">
                  <h3>{row.after.title}</h3>
                  <ul className="mh-points">
                    {row.after.points.map(([name, note]) => (
                      <li key={name}>
                        <Icon d={CHECK} />
                        <b>{name}</b>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mh-ctas">
                    <ButtonLink href={row.link.href}>{row.link.label}</ButtonLink>
                    <ButtonLink href="/ecommerce-audit/" quiet>
                      Get an audit
                    </ButtonLink>
                  </div>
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

/** Four areas on tabs. Every item is the link to the page that explains it. */
export function Services() {
  return (
    <section id="services" className="mh-sec yr-rv" aria-labelledby="sv-h">
      <div className="mh-in">
        <div className="mh-head mh-head--mid">
          <h2 id="sv-h" className="mh-h2">
            What I can <span className="mh-em">build for you</span>
          </h2>
        </div>

        <PhotoTabs
          id="service"
          label="Service areas"
          look="pills"
          tabs={SERVICE_AREAS.map((area) => ({
            key: area.id,
            tab: area.tab,
            panel: (
              <div className="mh-area">
                <div className="mh-area-say">
                  <h3>{area.title}</h3>
                  <ul>
                    {area.items.map((item) => (
                      <li key={item.href}>
                        <span className="mh-ico">
                          <Icon d={item.icon} />
                        </span>
                        <Link href={item.href}>{item.name}</Link>
                        <p>{item.note}</p>
                      </li>
                    ))}
                  </ul>
                  <div className="mh-ctas">
                    <ButtonLink href="/services/" quiet>
                      See every service
                    </ButtonLink>
                  </div>
                </div>
                <div className="mh-area-photo">
                  <Photo name={area.id} sizes="(max-width: 900px) 92vw, 540px" />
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
    <section id="work" className="mh-sec mh-white yr-rv" aria-labelledby="wk-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="wk-h" className="mh-h2">
            Six projects, <span className="mh-em">and my part in each</span>
          </h2>
          <div>
            <ButtonLink href="/work/" quiet>
              See all projects
            </ButtonLink>
          </div>
        </div>

        <div className="mh-night mh-plate">
          <PhotoTabs
            id="work"
            label="Selected projects"
            tabs={PROJECTS.map((p) => ({
              key: p.id,
              tab: (
                <>
                  {p.cover ? (
                    <Image src={p.cover} alt="" width={640} height={480} sizes="180px" loading="lazy" />
                  ) : null}
                  {p.industry}
                </>
              ),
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
                        <dd className="mh-chips">
                          {p.stack.split(' · ').map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </dd>
                      </div>
                    </dl>
                    <div className="mh-ctas">
                      <ButtonLink href={`/work/${p.id}/`}>Read the case study</ButtonLink>
                    </div>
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
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   7 — ABOUT
   ═══════════════════════════════════════════════════════════════ */

/** The seated portrait beside a short introduction, over the three terms. */
export function About() {
  return (
    <section id="about" className="mh-sec mh-white yr-rv" aria-labelledby="ab-h">
      <div className="mh-in">
        <div className="mh-me">
          <StudioPortrait />

          <div className="mh-me-say">
            <h2 id="ab-h" className="mh-h2">
              One person, <span className="mh-em">from plan to launch</span>
            </h2>
            <p>
              I’m a Senior Software Developer and Technology Partner. I have built online stores
              since 2018, first as a Magento developer and later{' '}
              <Link href="/experience/" className="mh-inlink">
                leading a development team
              </Link>
              . I am also{' '}
              <Link href="/certifications/" className="mh-inlink">
                certified in generative AI
              </Link>
              .
            </p>
            <blockquote>
              “The platform decision is the one a business cannot easily reverse. That is the part
              worth getting right.”
            </blockquote>
            <p>Available for project work, remote development and long-term contracts, worldwide.</p>
            <div className="mh-ctas">
              <Link href="/contact/" data-event="contact_cta_click" className="mh-btn">
                Start a project
                <Icon d={ARROW} />
              </Link>
              <ButtonLink href="/about/" quiet>
                More about me
              </ButtonLink>
            </div>
          </div>
        </div>

        <ul className="mh-terms">
          {ABOUT_PILLARS.map((p) => (
            <li key={p.no}>
              <span className="mh-ico">
                <Icon d={p.icon} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   8 — THE PROCESS
   ═══════════════════════════════════════════════════════════════ */

/** Five steps on one line. /how-we-work/ renders the same `APPROACH`. */
export function Process() {
  return (
    <section id="process" className="mh-sec yr-rv" aria-labelledby="pc-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="pc-h" className="mh-h2">
            From first message <span className="mh-em">to live</span>
          </h2>
          <div>
            <ButtonLink href="/how-we-work/" quiet>
              See how I work
            </ButtonLink>
          </div>
        </div>
        <PhotoTabs
          id="process"
          label="Steps of a project"
          look="pills"
          tabs={APPROACH.map((step, i) => ({
            key: step.name.toLowerCase(),
            tab: step.name,
            panel: (
              <div className="mh-split mh-split--flip">
                <div className="mh-split-say hx-step">
                  <h3>{step.name}</h3>
                  <p>{step.body}</p>
                  <p className="hx-step-get">
                    <b>You get</b> {APPROACH_DELIVERABLE[step.no]}
                  </p>
                </div>
                <div className="mh-split-photo">
                  <StepPhoto name={STEP_PHOTOS[i % STEP_PHOTOS.length]} sizes={SPLIT_SIZES} />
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
            Questions people ask <span className="mh-em">before they start</span>
          </h2>
          <p className="mh-lead">
            Message me before you commit to anything. The platform recommendation and the first read
            on what it will take are free.
          </p>
          <p>
            <ButtonLink href="/faq/" quiet>
              All questions
            </ButtonLink>
          </p>
        </div>

        <div className="mh-fq-r">
          {FAQS.slice(0, HOME_FAQ_COUNT).map((item, i) => (
            <details key={item.no} open={i === 0}>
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
  const [lead, ...rest] = WRITING.slice(0, 5);

  return (
    <section id="insights" className="mh-sec mh-white yr-rv" aria-labelledby="bt-h">
      <div className="mh-in">
        <div className="mh-head">
          <h2 id="bt-h" className="mh-h2">
            Guides from <span className="mh-em">real store work</span>
          </h2>
          <div>
            <ButtonLink href="/insights/" quiet>
              See every article
            </ButtonLink>
          </div>
        </div>

        <ul className="mh-posts">
          {[lead, ...rest].map((post, i) => (
            <li key={post.slug} data-lead={i === 0 ? 'true' : undefined}>
              <Link href={`/insights/${post.slug}/`}>
                {/* `alt=""`: the title is in the same link. */}
                {post.img ? (
                  <Image
                    src={post.img}
                    alt=""
                    width={960}
                    height={600}
                    sizes={i === 0 ? SPLIT_SIZES : '(max-width: 900px) 92vw, 320px'}
                    loading="lazy"
                  />
                ) : null}
                <span className="mh-posts-say">
                  <b>{post.title}</b>
                  {i === 0 ? <span>{post.summary}</span> : null}
                  <small>
                    {post.date}
                    {post.readTime ? ` · ${post.readTime}` : ''}
                  </small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
