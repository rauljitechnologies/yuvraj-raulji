import Link from 'next/link';
import { HERO_METRICS, STATS } from '../../lib/homepage';
import { stackIcon } from '../../lib/stack';
import { HEADLINE, LOCATION, NAME } from '../../lib/identity';

/**
 * The six marks under the buttons.
 *
 * Not `STACK_GROUPS.flatMap(...)`: that is forty-eight items and this row
 * is six. Which six is an editorial choice about what to lead with, so it
 * is stated here rather than derived from a taxonomy that is ordered for a
 * different purpose. The slugs are the file stems in public/assets/stack.
 */
const CORE_STACK = [
  { icon: 'nextdotjs', label: 'Next.js' },
  { icon: 'react', label: 'React' },
  { icon: 'magento', label: 'Magento 2' },
  { icon: 'shopify', label: 'Shopify Plus' },
  { icon: 'nodedotjs', label: 'Node.js' },
  { icon: 'amazonwebservices', label: 'AWS' },
] as const;

/**
 * ══════════════════════════════════════════════════════════════════════════
 * HOMEPAGE HERO — the first screen, and the only h1 on the site's front page
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The composition and the type are written up over section 1 of app/mh.css.
 * What belongs here is the content decisions, because the shape of this
 * screen has been argued three times and the copy twice.
 *
 * ── The shape ────────────────────────────────────────────────────────────
 *
 * The reference design's hero: left-aligned value-proposition headline, a
 * lede, two calls to action, a client marquee underneath, no photograph.
 * That is the owner's explicit choice and it is recorded rather than argued
 * with.
 *
 * What it left was an empty right half — the reference fills that with
 * nothing and gets away with it because its headline runs the full width.
 * This one does not. So the right column carries the four figures.
 *
 * ── Why the figures, and why they are not also a section any more ────────
 *
 * They were a band of four tiles directly below this screen, which meant
 * the strongest evidence on the page sat one scroll BELOW the claim it
 * supports. A reader who bounces off the hero never reaches it.
 *
 * Moving them into the hero puts the claim and its proof in the same
 * viewport, and it is the only content that could go there honestly: it is
 * measured, it is already on the page, and it is sourced from
 * lib/career.ts rather than written to fill a column. The standalone
 * `Figures` section is gone with the move — the same four numbers twice on
 * one page is worse than an empty column.
 *
 * ── The copy, and what "SEO friendly" meant here ─────────────────────────
 *
 * The headline was "Commerce platforms that drive growth." It is a good
 * line and it contained no term anybody searches: "commerce platforms" is
 * a category nobody types, and the word a buyer types is "eCommerce".
 *
 * The lede was worse in the other direction — nine platform names in one
 * comma list, which is a keyword dump wearing a sentence, and the reader
 * has to hold the whole list open before the verb pays off.
 *
 * So the headline takes the search term and the outcome, and the platform
 * names come out of the prose entirely. They were a mono row under the
 * headline for one release; the owner removed it, and the first screen is
 * better for it — the headline, one sentence, two buttons and the figures
 * is already four things competing, and a ninth line of uppercase mono was
 * the fifth.
 *
 * The names did not leave the PAGE, which is what matters for search: the
 * stack row under the client wall carries all ten of them in visible text,
 * which is what scripts/check-keywords.mjs reads, and the <title>, the
 * meta keywords and eleven sections of prose carry them again. Nothing was
 * lost but the repetition.
 *
 * ── Where the page's own primary keyword lives ───────────────────────────
 *
 * lib/content-map.ts gives this page `yuvraj raulji`, and a
 * value-proposition h1 does not contain it.
 *
 * A signature line under the calls to action used to carry the name, both
 * halves of the positioning and the location. The owner removed it, and
 * the column is tighter for it — it was a fifth block under four.
 *
 * The name is still in the first viewport: the header wordmark sets
 * "Yuvraj" and "Raulji" either side of the portrait in the brand crimson,
 * and its link carries `aria-label="Yuvraj Raulji, home"`. The <title>,
 * the Person node, the footer and /about/ carry it in full besides, and
 * scripts/check-keywords.mjs matches word by word against the whole page,
 * so the gate holds.
 *
 * It is worth knowing that this is the weakest the homepage's own name
 * signal has been, and that the header is now carrying it alone above the
 * fold, before anything else comes out of this column.
 */

/**
 * The three marks on the hero cards.
 *
 * Inline paths, not `lucide-react`. The library is a dependency here
 * but importing from it on this screen would pull a component runtime
 * onto the page that decides the LCP; three `<path>` strings cost
 * nothing and render server-side. The shapes are lucide's own
 * layers / award / globe, which is what the owner's design uses.
 */
function CardIcon({ d }: { d: readonly string[] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      {d.map((p) => (
        <path key={p} d={p} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

const ICON_LAYERS = [
  'm12 2 9 5-9 5-9-5 9-5Z',
  'm3 12 9 5 9-5',
  'm3 17 9 5 9-5',
] as const;

const ICON_AWARD = ['M12 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z', 'm8.6 13.4-1.1 8.1L12 19l4.5 2.5-1.1-8.1'] as const;

/* The two arrows the design puts inside its buttons: a right arrow on
   the filled one and an up-right one on the outline, which is the
   convention for "this goes somewhere else on the site". */
const ICON_ARROW = ['M5 12h14', 'm13 6 6 6-6 6'] as const;

const ICON_ARROW_UP = ['M7 17 17 7', 'M8 7h9v9'] as const;

export function Hero() {
  /* Four, not five. `CAREER_STATS` has a fifth — "40+ Brands Served" —
     and the client wall two screens down now shows forty-eight marks,
     which is the same claim made better. */
  const figures = STATS.slice(0, 4);

  return (
    <>
      <section id="top" className="mh-hero" aria-labelledby="hero-title">
        <div className="mh-hero-inner">
          <div className="mh-hero-say">
            {/* Sentence case rather than the uppercase AVAILABILITY_SHORT
                constant: that one is tracked at 0.12em for a 12px mono label
                and states the claim in full in the footer and on
                /remote-collaboration/. This is the same claim at the length a
                first screen can carry. */}
            <p className="mh-chip">
              <span aria-hidden="true" className="mh-pulse" />
              Available for project work, remote development & long-term contracts
            </p>

            {/* ── The lines come from lib/identity.ts ───────────────────
                They were hard-coded here and said something different from
                `HEADLINE` in that file, which is the single-source rule that
                file exists to hold. The note over the constant carries the
                reasoning for the line itself.

                The trailing space after every line but the last is
                load-bearing. JSX drops whitespace that spans a newline, so
                with the spans set to `display: inline` under 560px (see
                app/mh.css) the lines rendered as one run-together word.

                The two-line break is still a measured decision rather than a
                default: six patterns were rendered at 152.64px against the
                1312px shell, and a break here fills it without leaving the
                sub-50px of air that does not survive the widths between the
                clamp's stops. */}
            <h1 id="hero-title" className="mh-h1">
              {HEADLINE.map((line, i) => {
                const text = typeof line === 'string' ? line : line.text;
                const accent = typeof line !== 'string' && line.accent;
                const last = i === HEADLINE.length - 1;
                return (
                  <span key={text}>
                    {accent ? <b>{text}</b> : text}
                    {last ? null : ' '}
                  </span>
                );
              })}
            </h1>

            {/* ── The foot row ─────────────────────────────────────────
                The lede and the buttons share one row below the headline,
                the lede held to its own measure on the left and the buttons
                pushed to the shell's right edge. That is the reference's
                composition, measured at 1440: a 500px paragraph at x=64 and
                the two links ending at x=1376, with the headline running the
                full 1312 above both. */}
            <div className="mh-hero-foot">
              {/* First person, which is what a hero lede on a personal
                  site should be: the page is him, not a company.

                  ── Why this is shorter than it was ──────────────────────
                  It ran 72 words with NINE bolded phrases: enterprise
                  eCommerce architecture, headless commerce, applied
                  generative AI, Magento 2 / Adobe Commerce, Shopify Plus,
                  Next.js and React storefronts, Node.js APIs. Every one of
                  those is a true claim and the paragraph was still a keyword
                  list wearing a sentence — nine competing emphases is the
                  same as none, and the reader it was written for is deciding
                  in about eight seconds whether their stack is on the list.

                  Three bolds now, and the names that came out did not leave
                  the first screen: the Core Stack row directly below carries
                  Next.js, React, Magento 2, Shopify Plus, Node.js and AWS
                  with their marks, and WooCommerce, the APIs and the rest are
                  in the chapters and the technology grid further down, which
                  is what scripts/check-keywords.mjs reads.

                  No em dash anywhere in it: check-prohibited-titles.sh fails
                  the build on one in shipped copy. */}
              <p className="mh-hero-lead">
                I’m {NAME}, a Senior Software Developer and Technology Strategist. I build
                scalable eCommerce platforms on <b>Magento 2, Adobe Commerce and Shopify Plus</b>,
                high-performance <b>headless Next.js storefronts</b>, and{' '}
                <b>production-grade AI systems</b>, so brands can modernize a legacy stack,
                automate the operations behind it, and grow what it earns.
              </p>

              <div className="mh-ctas">
                <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
                  <span className="mh-roll">
                    <span>
                      <span>Book a Strategy Call</span>
                      <span aria-hidden="true">Book a Strategy Call</span>
                    </span>
                  </span>
                  <CardIcon d={ICON_ARROW} />
                </Link>

                <Link href="/work/" data-event="cta_click" className="mh-btn-2 mh-btn--lg">
                  <span className="mh-roll">
                    <span>
                      <span>View my work</span>
                      <span aria-hidden="true">View my work</span>
                    </span>
                  </span>
                  <CardIcon d={ICON_ARROW_UP} />
                </Link>
              </div>
            </div>

            {/* ── Core expertise ───────────────────────────────────────────
                Six marks under the buttons, which is the row in the mockup.
                They are the SVGs already in public/assets/stack serving the
                technology block further down the page, so this costs six
                files of about a kilobyte each and no new asset.

                Names beside the marks, not marks alone. A logo row with no
                words is a guessing game for anyone who does not already know
                the ecosystem, and the people reading this row are deciding
                whether to enquire. */}
            <p className="mh-hero-stack">
              <span className="mh-hero-stack-l">Core Stack:</span>
              {CORE_STACK.map((t) => (
                <span key={t.label} className="mh-hero-stack-i">
                  <img src={stackIcon(t.icon)} alt="" aria-hidden="true" width={16} height={16} />
                  {t.label}
                </span>
              ))}
            </p>
          </div>

          {/* Every figure links to the page that evidences it, which is what
              `STAT_LINKS` exists for. A number on a personal site that cannot
              be checked is a number nobody believes. */}
          {/* ── The panel ─────────────────────────────────────────────
              A window frame around the portrait, three floating cards and
              a soft ribbon behind it: the composition in the owner's
              mockup. The frame's dots are decorative and `aria-hidden`;
              the cards are real text, so they are read by a screen reader
              and indexed, rather than being pixels inside an image.

              `yr-portrait-*` and not `PORTRAITS.hero`: there are two source
              photographs in the repo and the About plate already uses the
              other one, so the page does not open with the picture it
              repeats two sections later.

              The figures come from `STATS`, which reads lib/career.ts. The
              mockup's card says "5+ Years" and the record says nine, so the
              card says nine: a hero is the last place to understate a
              number that is already evidenced. */}
          <div className="mh-hero-shot">
            <span aria-hidden="true" className="mh-hero-ribbon" />

            <div className="mh-hero-frame">
              {/* A plain <img> with its own srcset, not next/image, for the
                  reason written over the client grid in ./sections.tsx:
                  `output: 'export'` turns the optimiser off, so next/image
                  ships a wrapper and whatever single file it was handed. */}
              <img
                src="/assets/home/yr-portrait-720.webp"
                srcSet="/assets/home/yr-portrait-480.webp 480w, /assets/home/yr-portrait-720.webp 720w, /assets/home/yr-portrait-1040.webp 1040w"
                sizes="(max-width: 1023px) 300px, (max-width: 1440px) 32vw, 420px"
                alt={`${NAME}, ${LOCATION}`}
                width={1040}
                height={1020}
                fetchPriority="high"
                decoding="async"
              />
              {/* The dock. Three platform names and the way the work is
                  taken on, sitting on the photograph the way the mockup
                  has it. It is the shortest statement of the offer on
                  the page, and it is on the one element a visitor looks
                  at first. */}
              <p className="mh-hero-dock">
                <span>
                  <i aria-hidden="true" />
                  Next.js • Magento 2 • Shopify Plus
                </span>
                <b>End to End</b>
              </p>
            </div>

            <p className="mh-hero-card mh-hero-card--a">
              <span className="mh-hero-card-i" aria-hidden="true">
                <CardIcon d={ICON_LAYERS} />
              </span>
              <span className="mh-hero-card-t">
                <b>{STATS[0].value} Years Exp.</b>
                <span>Senior Architect</span>
              </span>
            </p>
            <p className="mh-hero-card mh-hero-card--b">
              <span className="mh-hero-card-i" aria-hidden="true">
                <CardIcon d={ICON_AWARD} />
              </span>
              <span className="mh-hero-card-t">
                {/* The SKU figure and the certification, both of which
                    the repo can evidence: STATS[3] is the 500K+ product
                    count from lib/career.ts, and the certification is
                    IBM with AcceleratorX, November 2026, recorded in
                    lib/certifications.ts. */}
                <b>{STATS[3].value} SKUs Scaled</b>
                <span>IBM GenAI Certified</span>
              </span>
            </p>
          </div>

        </div>
      </section>

      {/* ── The record, lifted out of the hero ────────────────────────
          Four figures inside the hero made the first screen a photograph,
          a headline, a paragraph, two buttons and a four-column data
          strip. The reference's first screen carries one headline and
          almost nothing else, and the air is the whole effect; this had
          no air left to give.

          They keep their position directly under the hero, so a reader
          still meets the proof immediately, but on their own quiet band
          where they are read rather than crowded past.

          The four are `HERO_METRICS` in lib/homepage.ts, which is the
          owner's own copy, rather than the first four of `CAREER_STATS`:
          two of the four he wants here are claims about how the work is
          done rather than counts of it, and there is nothing in the
          record for those to derive from. */}
      <section className="mh-record yr-rv" aria-label="The record">
        <div className="mh-in">
          <ul className="mh-hero-figs">
            {HERO_METRICS.map((m) => (
              <li key={m.label} className={m.accent ? 'is-accent' : undefined}>
                {/* The count-up script can rewrite this text before React
                    hydrates. Unsuppressed, that mismatch made React throw the
                    server HTML away and render the page again. */}
                <span
                  suppressHydrationWarning
                  className={m.count ? 'mh-hero-fig-v mh-count' : 'mh-hero-fig-v'}
                >
                  {m.value}
                </span>
                <span className="mh-hero-fig-l">{m.label}</span>
                <span className="mh-hero-fig-n">{m.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>

  );
}
