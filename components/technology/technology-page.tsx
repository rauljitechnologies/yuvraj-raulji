import Link from 'next/link';
import { Page, PageHero } from '../chrome/page';
import {
  AccordionBand,
  AnswerPanel,
  Compare,
  FaqBand,
  ReadNext,
  StepRail,
  WorkCards,
} from '../chrome/home-sections';
import { MarketsNote } from '../chrome/markets-note';
import { ContactButton } from '../homepage/contact-button';
import { Lines, Rise, type DisplayLine } from '../homepage/motion';
import { Btn, InlineLink, Marker, Section, Shell, Tag } from '../homepage/primitives';
import { POSTS } from '../../lib/posts';
import { technologySchema, type Crumb } from '../../lib/schema';
import { techHref, type Technology } from '../../lib/technology';
import { serviceHref, servicesFor } from '../../lib/platform-services';
import { hireFor } from '../../lib/hire';

/**
 * The technology landing page. One component, nine pages.
 *
 * ── The ground ──────────────────────────────────────────────────────────────────
 *
 * The page is paper end to end: white ground, near-black text, red accents.
 * That is `.yr-paper` from app/home.css, passed to `Page` as `scope` so it
 * lands on <main> and every section inherits it. The class is a token swap,
 * not a set of overrides: it redeclares --bg, --text, --rule and the accent
 * channels on its own scope, so every component inside inverts without knowing
 * it has.
 *
 * The red is the reason the swap is a class and not a palette rewrite here.
 * --accent stays #C8102E on both grounds because it is the brand. What cannot
 * stay is --accent-bright: #F0485A is drawn to lift off the near-black and
 * measures 3.0:1 on the off-white, failing AA for the labels and marker
 * numbers that use it, so on the light scope it resolves back to #C8102E at
 * 5.31:1. Reach for a token and the contrast is handled; hardcode a hex and
 * it is not. scripts/check-contrast.mjs measures every one of those pairs.
 *
 * So nothing in this file styles for a ground. There is no `.yr-paper .thing`
 * rule anywhere, and there should not be one. If a section needs a colour it
 * takes a token, which is what lets the whole page change ground by one prop.
 *
 * Section order. The comparison, AI rows, process, work cards and FAQ are the
 * homepage's sections, from components/chrome/home-sections.tsx:
 *
 *   Hero, with the extractable definition beside it
 *   Problems against what can be done
 *   Services (platforms that have them), capabilities, fit, comparison
 *   Architecture, AI applications, process
 *   Work (real builds only), outcomes, FAQ, hiring
 *   The ask, with related pages and articles
 *
 * ── Headings ───────────────────────────────────────────────────────────────
 *
 * One H1, in the hero. Every section opens an H2. Repeated items inside a
 * section are H3, and a named sub-part of one of those items is an H4:
 * "Opportunity" under a problem, "Where this came from" under an outcome, and
 * the article titles under Related. No level is skipped, on any of the nine
 * pages.
 *
 * It stops at H4 because the content stops at H4. The outline runs section,
 * item, named part of an item, and there is no fifth thing under the fourth to
 * describe. The one place that looks like it goes deeper, the <dl> of "What it
 * does" / "How it works" terms in the AI section, is a definition list rather
 * than a heading level, and <dt> may not contain heading content under the
 * HTML content model, so those terms stay <dt>. Adding H5 and H6 here would
 * mean inventing nesting the page does not have, which reads to a screen
 * reader as structure that is not there.
 */

/* Headlines land in the red.

   `Lines` paints a line in --accent when it is handed `{ text, accent: true }`,
   which is how BUSINESS carries the red on the homepage. Here it marks the
   last line, the same one the default `strongFrom` sets solid at 600, so the
   weight and the colour arrive together rather than on two different lines.
   Used by the H1 and by every section H2, so the red marks where a headline
   turns rather than appearing once at the top of the page.

   Doing it here rather than in lib/technology.ts keeps the authored headlines
   as plain strings and applies the treatment to all nine pages at once. */
const accentLastLine = (lines: readonly string[]): readonly DisplayLine[] =>
  lines.map((text, i) => (i === lines.length - 1 ? { text, accent: true } : text));

/* One mono label, shared by every eyebrow below, matching the pillar pages. */
/* The services lede counts the spokes in words, and the count differs per
   platform: seven on Magento, five on Shopify, WooCommerce and WordPress, four
   on headless commerce. It read "Seven pieces" on all of them for one build,
   which is the kind of copy bug that only appears once a second cluster ships. */
const SERVICE_COUNT: Record<number, string> = {
  3: 'Three',
  4: 'Four',
  5: 'Five',
  6: 'Six',
  7: 'Seven',
  8: 'Eight',
};

const LABEL =
  'm-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted';

/* One body size, so fourteen sections cannot drift into fourteen body sizes. */
const BODY = 'font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary';

function Head({
  label,
  id,
  lines,
  lede,
}: {
  label: string;
  id: string;
  lines: readonly string[];
  lede?: string;
}) {
  return (
    <>
      <Marker label={label} />
      <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
        <Lines as="h2" id={id} lines={accentLastLine(lines)} />
        {lede ? (
          <Rise delay={0.18}>
            <p className={`m-0 max-w-[520px] ${BODY}`}>{lede}</p>
          </Rise>
        ) : null}
      </div>
    </>
  );
}

export function TechnologyPage({ tech }: { tech: Technology }) {
  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: tech.label, href: techHref(tech.slug) },
  ];

  const hasCases = tech.cases.length > 0;

  const posts = tech.posts
    .map((s) => (POSTS[s] ? { slug: s, ...POSTS[s] } : null))
    .filter((p): p is { slug: string } & (typeof POSTS)[string] => Boolean(p));

  /* The service pages under this platform, or an empty list on the eight
     technologies that do not have them yet. */
  const services = servicesFor(tech.slug);

  /* The engagement section. Present on all nine technologies. */
  const hire = hireFor(tech.slug);

  return (
    <Page schema={technologySchema(tech, crumbs)} active="Expertise" scope="yr-paper">
      {/* ── 01 Hero ─────────────────────────────────────────────── */}
      <PageHero
        eyebrow={tech.eyebrow}
        lines={accentLastLine(tech.h1)}
        lede={tech.lede}
        crumbs={crumbs}
        aside={
          <AnswerPanel question={`What is ${tech.name}?`} answer={tech.quickAnswer.answer} />
        }
      >
        <ContactButton>{tech.cta}</ContactButton>
        {/*
          Gated on the same `cases` the work section renders from.

          This was unconditional, and two of the eleven technology pages have
          no case studies attached: /woocommerce/ and /wordpress/ both shipped
          a "View relevant work" button pointing at `#work`, a section those
          pages do not render. The browser's response to an anchor with no
          target is to do nothing at all, so it read as a dead button rather
          than as a broken link, which is why it survived.

          Where there is no case study for the platform, the button goes to
          /work/ instead, which is a real page with the six builds on it.
        */}
        {hasCases ? (
          <Btn href="#work" variant="ghost">
            View relevant work
          </Btn>
        ) : (
          <Btn href="/work/" variant="ghost">
            See the case studies
          </Btn>
        )}
      </PageHero>

      {/* ── 02 Problems, and what the technology does about each ──── */}
      <Compare
        kicker={tech.label}
        lines={[`Where ${tech.name}`, 'helps.']}
        before={tech.problems.map((p) => ({ title: p.symptom, body: p.body }))}
        after={tech.problems.map((p) => ({ body: p.opportunity }))}
        beforeTag="The problem"
        afterTag="What can be done"
      />

      {/* ── 02b Services ────────────────────────────────────────────
          The spokes, on the platforms that have them, and nothing at all on
          the ones that do not. This sits directly under the quick answer
          rather than at the foot of the page for two reasons: a visitor who
          has just read what the platform is wants to know what can be done
          about it, and these are the pages the hub exists to pass authority
          to, which it does badly from below fourteen other sections.

          Anchor text is each service's own `label` plus the sentence under it,
          never the exact-match keyword repeated seven times. */}
      {services.length ? (
        <Section id="services" labelledBy="services-title">
          <Shell>
            <Head
              label="Services"
              id="services-title"
              lines={[`Working with`, `${tech.name}.`]}
              lede={`${SERVICE_COUNT[services.length] ?? services.length} pieces of ${tech.name} work, each with its own page, because they are bought separately and by different people. The one you need is rarely the one the problem is labelled as.`}
            />
            <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-2 lg:grid-cols-3">
              {services.map((svc, i) => (
                <li key={svc.slug} className="bg-[var(--bg)]">
                  <Rise delay={Math.min(i, 3) * 0.06} className="flex h-full flex-col p-6 sm:p-8">
                    <h3 className="m-0 font-manrope text-h4 font-semibold leading-[1.25] tracking-[-0.02em]">
                      <InlineLink href={serviceHref(svc.platform, svc.slug)} lead>
                        {svc.label}
                      </InlineLink>
                    </h3>
                    <p className="m-0 mt-4 max-w-[40ch] font-manrope text-[15px] font-normal leading-[1.65] text-ink-secondary">
                      {svc.quickAnswer.bestFor[0]}, and the decisions underneath it.
                    </p>
                  </Rise>
                </li>
              ))}
            </ul>
          </Shell>
        </Section>
      ) : null}

      {/* ── 05 Capabilities ─────────────────────────────────────────
          Grouped by what they are for. Twenty flat service cards is the
          format this deliberately is not. */}
      <Section id="capabilities" labelledBy="capabilities-title">
        <Shell>
          <Head
            label="Capabilities"
            id="capabilities-title"
            lines={['What can be built', `with ${tech.name}?`]}
          />
          <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-2 lg:grid-cols-3">
            {tech.capabilities.map((group, i) => (
              <li key={group.group} className="bg-[var(--bg)]">
                <Rise delay={Math.min(i, 3) * 0.07} className="flex h-full flex-col p-6 sm:p-8">
                  <h3 className="m-0 font-manrope text-h4 font-semibold uppercase leading-[1.2] tracking-[-0.01em]">
                    {group.group}
                  </h3>
                  <ul className="m-0 mt-6 list-none p-0">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-4 border-t border-line py-3 font-manrope text-[15px] font-normal leading-[1.6] text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[10px] h-px w-3 shrink-0 bg-accent/60"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Rise>
              </li>
            ))}
          </ul>
        </Shell>
      </Section>

      {/* ── 08 Fit ──────────────────────────────────────────────────
          The two halves are deliberately the same size. Sizing the
          qualification smaller than the pitch is how a point of view quietly
          turns back into a sales page. */}
      <Section id="fit" labelledBy="fit-title">
        <Shell>
          <Head
            label="When to use it"
            id="fit-title"
            lines={[`Is ${tech.name} right`, 'for your business?']}
          />
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <Rise>
              <p className={LABEL}>Good fit</p>
              <ul className="m-0 mt-6 list-none border-t border-line p-0">
                {tech.fit.goodFit.map((g) => (
                  <li
                    key={g}
                    className="flex gap-4 border-b border-line py-5 font-manrope text-[16px] font-normal leading-[1.65] text-ink-secondary"
                  >
                    <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent/60" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </Rise>
            <Rise delay={0.12}>
              <p className={`${LABEL} text-accent-bright`}>Think twice</p>
              <ul className="m-0 mt-6 list-none border-t border-line p-0">
                {tech.fit.thinkTwice.map((t) => (
                  <li
                    key={t}
                    className="flex gap-4 border-b border-line py-5 font-manrope text-[16px] font-normal leading-[1.65] text-ink-secondary"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[11px] h-px w-3 shrink-0 bg-accent-bright/70"
                    />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </Rise>
          </div>
        </Shell>
      </Section>

      {/* ── 09 Comparison ───────────────────────────────────────────
          Stays on the paper band: it is the second half of the same decision.
          The table scrolls inside its own container rather than making the
          page scroll sideways on a phone. */}
      <Section id="comparison" labelledBy="comparison-title">
        <Shell>
          <Head
            label="Comparison"
            id="comparison-title"
            lines={['Which technology', 'makes sense?']}
            lede={tech.comparison.note}
          />
          <Rise className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">
                {tech.comparison.columns.join(', ')} compared across eight criteria
              </caption>
              <thead>
                <tr className="border-y border-line">
                  <th scope="col" className={`${LABEL} py-5 pr-6 align-bottom`}>
                    Criterion
                  </th>
                  {tech.comparison.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`py-5 pr-6 align-bottom font-manrope text-[17px] font-semibold tracking-[-0.02em] ${
                        i === 0 ? 'text-accent-bright' : 'text-ink-secondary'
                      }`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tech.comparison.rows.map((row) => (
                  <tr key={row.criterion} className="border-b border-line">
                    <th
                      scope="row"
                      className="py-5 pr-6 align-top font-manrope text-[15px] font-medium leading-[1.5] text-ink-secondary"
                    >
                      {row.criterion}
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={row.criterion + String(i)}
                        className={`py-5 pr-6 align-top font-manrope text-[15px] font-normal leading-[1.6] ${
                          i === 0 ? 'text-ink/80' : 'text-ink-muted'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Rise>
          <Rise delay={0.2} className="mt-tail grid gap-4 md:grid-cols-3">
            {tech.comparison.links.map((l) => (
              <p key={l.href} className="m-0">
                <InlineLink href={l.href} lead>
                  {l.label}
                </InlineLink>
              </p>
            ))}
          </Rise>
        </Shell>
      </Section>

      {/* ── 07 Architecture ─────────────────────────────────────────
          A stack read top to bottom, drawn with rules and type rather than as
          an image, so it is selectable, translatable, indexable and legible on
          a phone. An <ol> because the order is the whole content. */}
      <Section id="architecture" labelledBy="architecture-title">
        <Shell>
          <Head
            label="Architecture"
            id="architecture-title"
            lines={['Under the', 'technology.']}
            lede="How the pieces sit together, top to bottom. Only technologies actually used appear here."
          />
          <ol className="m-0 list-none border-t border-line p-0">
            {tech.architecture.map((layer, i) => (
              <li key={layer.name} className="border-b border-line">
                <Rise
                  delay={Math.min(i, 4) * 0.05}
                  className="grid items-baseline gap-x-8 gap-y-3 py-6 sm:gap-x-10 lg:grid-cols-[52px_minmax(0,0.7fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:py-8"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-eyebrow font-medium leading-none tracking-[0.2em] text-accent-bright"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="m-0 font-manrope text-h4 font-semibold uppercase leading-[1.2] tracking-[-0.02em]">
                    {layer.name}
                  </h3>
                  <p className={`m-0 max-w-[52ch] ${BODY}`}>{layer.detail}</p>
                  <p className="m-0 flex flex-wrap gap-2">
                    {layer.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </p>
                </Rise>
              </li>
            ))}
          </ol>
        </Shell>
      </Section>

      {/* ── 06 AI ───────────────────────────────────────────────────
          One row per application, opened on demand. Every entry still says
          where a person checks the output and what it will not do; one that
          cannot fill those two does not belong on the page. */}
      <AccordionBand
        id="ai"
        kicker="AI"
        lines={
          tech.slug.startsWith('ai-')
            ? ['Practical ways', 'to use it.']
            : ['Using AI with', `${tech.name}.`]
        }
        lede="Open one to see how it works, where a person checks it, and what it will not do."
        items={tech.ai.map((a) => ({
          title: a.title,
          body: (
            <dl className="m-0 grid gap-5 px-6 pb-6">
              {[
                ['What it does', a.what],
                ['How it works', a.how],
                ['Where the value is', a.value],
                ['Where a person checks it', a.human],
                ['What it will not do', a.limit],
              ].map(([term, def]) => (
                <div key={term}>
                  <dt className={LABEL}>{term}</dt>
                  <dd className="m-0 mt-2 max-w-[66ch] font-body text-[16px] leading-[1.65] text-ink-secondary">
                    {def}
                  </dd>
                </div>
              ))}
            </dl>
          ),
        }))}
      />

      {/* ── 08 Process, on the homepage's rail ────────────────────── */}
      <StepRail
        lines={['How I run', `${tech.name} work.`]}
        steps={tech.approach.map((s) => ({
          title: s.title.charAt(0) + s.title.slice(1).toLowerCase(),
          body: s.body,
        }))}
      />

      {/* ── 09 Related builds ─────────────────────────────────────── */}
      <WorkCards ids={tech.cases} note={tech.casesNote} />

      {/* ── 11 Business outcomes ────────────────────────────────────
          A figure only appears here when it is in the verified record, and it
          always carries the context that says where it came from. The closing
          note is not a disclaimer, it is the section doing its job. */}
      <Section id="outcomes" labelledBy="outcomes-title">
        <Shell>
          <Head
            label="Business outcomes"
            id="outcomes-title"
            lines={['What better technology', 'can change.']}
          />
          <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-2">
            {tech.outcomes.map((o, i) => (
              <li key={o.label} className="bg-[var(--bg)]">
                <Rise
                  delay={Math.min(i, 3) * 0.07}
                  className="flex h-full flex-col p-6 sm:p-8 lg:p-10"
                >
                  {o.metric ? (
                    <p className="m-0 font-manrope text-[clamp(26px,3vw,42px)] font-semibold leading-[1.05] tracking-[-0.03em] text-accent-bright">
                      {o.metric}
                    </p>
                  ) : null}
                  <h3
                    className={`m-0 font-manrope text-h4 font-semibold leading-[1.25] tracking-[-0.02em] ${
                      o.metric ? 'mt-5' : ''
                    }`}
                  >
                    {o.label}
                  </h3>
                  <p className={`m-0 mt-4 max-w-[52ch] ${BODY}`}>{o.body}</p>
                  {o.context ? (
                    <div className="mt-auto pt-6">
                      <p className={`${LABEL} mb-2 block`}>Where this came from</p>
                      <p className="m-0 font-manrope text-[14px] font-normal leading-[1.6] text-ink-secondary">
                        {o.context}
                      </p>
                    </div>
                  ) : null}
                </Rise>
              </li>
            ))}
          </ul>
          <Rise delay={0.28} className="mt-tail border-t border-line pt-8">
            <p className={`m-0 max-w-[86ch] ${BODY}`}>{tech.outcomesNote}</p>
          </Rise>
        </Shell>
      </Section>

      {/* ── 11 FAQ ────────────────────────────────────────────────── */}
      <FaqBand about={tech.name} faqs={tech.faqs} />

      {/* ── 12b Hire ────────────────────────────────────────────────
          "Hire a <platform> developer" is a real query and the site had no
          answer to it. The trap is that almost every page written for it is an
          agency page, and this is a personal brand that must not read as one,
          so the section answers the query by being specific about what is
          actually on offer: one person, working directly.

          It sits here rather than as nine separate /hire/<platform>/ pages
          because nine near-identical pages competing for one intent is the
          keyword-led page creation the build standard forbids. A section on a
          page that already ranks for the platform carries the phrasing without
          creating a competitor for it. */}
      {hire ? (
        <Section id="hire" labelledBy="hire-title">
          <Shell>
            <Head label="Working together" id="hire-title" lines={hire.headline} />
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <Rise>
                <p className="m-0 max-w-[62ch] font-manrope text-[clamp(18px,1.8vw,23px)] font-normal leading-[1.55] tracking-[-0.02em] text-ink/85">
                  {hire.body}
                </p>
                <p className={`m-0 mt-6 max-w-[62ch] ${BODY}`}>{hire.usuallyMeans}</p>
                <p className="m-0 mt-block flex flex-wrap gap-3 sm:gap-4">
                  <ContactButton>{tech.cta}</ContactButton>
                  <Btn href="/hire/" variant="ghost">
                    How engagements work
                  </Btn>
                </p>
              </Rise>
              <Rise delay={0.12}>
                <p className={LABEL}>Where this usually goes</p>
                <ul className="m-0 mt-6 list-none border-t border-line p-0">
                  {hire.routes.map((r) => (
                    <li key={r.href} className="border-b border-line py-5">
                      <InlineLink href={r.href} lead>
                        {r.label}
                      </InlineLink>
                    </li>
                  ))}
                </ul>
              </Rise>
            </div>
          </Shell>
        </Section>
      ) : null}

      {/* ── The ask, with the next places to read beside it ───────── */}
      <Section id="next" labelledBy="next-title">
        <Shell>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <Lines as="h2" id="next-title" lines={accentLastLine(tech.finalHeadline)} />
              <p className={`m-0 mt-6 max-w-[52ch] ${BODY}`}>
                Tell me what is happening and what you already run. We work out together whether
                this is the right piece of work, and if you do not need the project I will say so.
              </p>
              <p className={`m-0 mt-5 max-w-[52ch] ${BODY}`}>
                If you want the current state checked and written down first, start with an{' '}
                <InlineLink href="/ecommerce-audit/">eCommerce technical audit</InlineLink>. If you are
                an agency carrying this for a client,{' '}
                <InlineLink href="/agencies/">there is a partnership model</InlineLink>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <ContactButton>{tech.cta}</ContactButton>
                <Btn href="/work/" variant="ghost">
                  View relevant work
                </Btn>
              </div>
              <MarketsNote />
            </div>
            <ReadNext links={tech.related} />
          </div>
          {posts.length ? (
            <Rise delay={0.24} className="mt-tail border-t border-line pt-8">
              <p className={LABEL}>The reasoning, written out</p>
              <ul className="m-0 mt-2 list-none p-0">
                {posts.map((p) => (
                  <li key={p.slug} className="border-b border-line">
                    <Link
                      href={`/insights/${p.slug}/`}
                      className="group grid gap-x-10 gap-y-2 py-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto]"
                    >
                      <h4 className="m-0 max-w-[30ch] font-manrope text-h4 font-semibold leading-[1.2] tracking-[-0.025em] transition-colors duration-200 group-hover:text-accent-bright">
                        {p.title}
                      </h4>
                      <p className="m-0 max-w-[52ch] font-manrope text-[15px] font-normal leading-[1.65] text-ink-secondary">
                        {p.excerpt}
                      </p>
                      <p className={`${LABEL} self-center whitespace-nowrap`}>{p.readTime}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </Rise>
          ) : null}
        </Shell>
      </Section>
    </Page>
  );
}
