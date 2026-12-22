import Link from 'next/link';
import { Page, PageHero } from '../chrome/page';
import {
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
import { Btn, InlineLink, Marker, Section, Shell } from '../homepage/primitives';
import { POSTS } from '../../lib/posts';
import { serviceHref, type PlatformService } from '../../lib/platform-services';
import { platformServiceSchema, type Crumb } from '../../lib/schema';
import { TECHNOLOGIES_BY_SLUG, techHref } from '../../lib/technology';

/**
 * A platform service page. One component, seven Magento pages today and the
 * Shopify, WooCommerce, WordPress and headless clusters on the same file later.
 *
 * ── Why the section order is what it is ─────────────────────────────────────
 *
 * The comparison, process, work cards and FAQ are the homepage's sections,
 * from components/chrome/home-sections.tsx. In order:
 *
 *   Hero, with the extractable definition beside it
 *   Problems against the scope that answers them
 *   Who it suits, and what this page is not
 *   Process, work (real builds only), outcomes, FAQ
 *   The ask, with related pages and articles
 *
 * The boundary has no equivalent on the technology pages and it matters most
 * here. Migration and upgrade are the same word to most buyers. A page that
 * does not say what it is not merges with its neighbour in a search engine's
 * eyes, so the boundary is visible copy carrying a real link.
 *
 * ── Ground and headings ─────────────────────────────────────────────────────
 *
 * Paper end to end, via `scope="yr-paper"` on `Page`, matching the technology
 * hub above it so moving from /magento/ to /magento/consulting/ does not change
 * ground mid-journey. Nothing here styles for a ground: colours come from
 * tokens, which is what lets the whole page invert from one prop.
 *
 * One H1, in the hero. Every section opens an H2, repeated items inside a
 * section are H3, and a named sub-part of one of those is an H4. No level is
 * skipped on any of the seven pages.
 */

/* Headlines land in the red on the last line, the same treatment the technology
   pages use, applied here so the authored strings stay plain. */
const accentLastLine = (lines: readonly string[]): readonly DisplayLine[] =>
  lines.map((text, i) => (i === lines.length - 1 ? { text, accent: true } : text));

const LABEL =
  'm-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted';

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

export function ServicePage({ service }: { service: PlatformService }) {
  const platform = TECHNOLOGIES_BY_SLUG[service.platform];
  const path = serviceHref(service.platform, service.slug);
  /* The label mid-sentence: a product name keeps its capital, "headless" does not. */
  const name = service.label.replace(/^Headless/, 'headless');

  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: platform.label, href: techHref(service.platform) },
    { name: service.label, href: path },
  ];

  const posts = service.posts
    .map((s) => (POSTS[s] ? { slug: s, ...POSTS[s] } : null))
    .filter((p): p is { slug: string } & (typeof POSTS)[string] => Boolean(p));

  return (
    <Page schema={platformServiceSchema(service, crumbs)} active="Expertise" scope="yr-paper">
      {/* ── 01 Hero ─────────────────────────────────────────────── */}
      <PageHero
        eyebrow={service.eyebrow}
        lines={accentLastLine(service.h1)}
        lede={service.lede}
        crumbs={crumbs}
        aside={<AnswerPanel {...service.quickAnswer} />}
      >
        <ContactButton>{service.cta}</ContactButton>
        <Btn href="#approach" variant="ghost">
          How the work runs
        </Btn>
      </PageHero>

      {/* ── Problems against the scope that answers them ──────────── */}
      <Compare
        kicker={service.label}
        lines={['When you need', `${name}.`]}
        before={service.problems.map((p) => ({ title: p.symptom, body: p.impact }))}
        after={service.capabilities.map((c) => ({ title: c.group, body: c.items.join(' · ') }))}
        afterTag="What the work covers"
      />

      {/* ── Who it suits, and what this page is not ─────────────────
          The boundary is rendered because two adjacent service pages that never
          say where one ends get treated as one page by a search engine. */}
      <Section id="fit" labelledBy="fit-title">
        <Shell>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
            <Lines as="h2" id="fit-title" lines={['Who this', { text: 'suits.', accent: true }]} />
            <div>
              <ul className="m-0 list-none border-t border-line p-0">
                {service.quickAnswer.bestFor.map((b) => (
                  <li key={b} className={`border-b border-line py-4 ${BODY}`}>
                    {b}
                  </li>
                ))}
              </ul>
              {service.boundary ? (
                <div className="mt-10 max-w-[62ch] border-l-2 border-accent/40 pl-6">
                  <p className="m-0 font-body text-[16px] leading-[1.7] text-ink-secondary">
                    {service.boundary.body}
                  </p>
                  <p className="m-0 mt-4">
                    <InlineLink href={service.boundary.href}>{service.boundary.label}</InlineLink>
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </Shell>
      </Section>

      {/* ── Process, on the homepage's rail ───────────────────────── */}
      <StepRail lines={['How I handle', `${name}.`]} steps={service.approach} />

      {/* ── Related builds ────────────────────────────────────────── */}
      <WorkCards ids={service.cases} note={service.casesNote} />

      {/* ── 08 Outcomes ─────────────────────────────────────────────
          A figure appears only when it is in the verified record, and it always
          carries the context saying where it came from. The closing note is not
          a disclaimer; it is the section refusing to over-claim. */}
      <Section id="outcomes" labelledBy="outcomes-title">
        <Shell>
          <Head label="Outcome" id="outcomes-title" lines={['What changes,', 'and what does not.']} />
          <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-2">
            {service.outcomes.map((o, i) => (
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
            <p className={`m-0 max-w-[86ch] ${BODY}`}>{service.outcomesNote}</p>
          </Rise>
        </Shell>
      </Section>

      {/* ── FAQ ───────────────────────────────────────────────────── */}
      <FaqBand about={name} faqs={service.faqs} />

      {/* ── The ask, with the next places to read beside it ───────── */}
      <Section id="next" labelledBy="next-title">
        <Shell>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <Lines as="h2" id="next-title" lines={accentLastLine(service.finalHeadline)} />
              <p className={`m-0 mt-6 max-w-[52ch] ${BODY}`}>
                Tell me what is happening and what you already run. We work out together whether
                this is the right piece of work, and if you do not need the project I will say so.
              </p>
              <p className={`m-0 mt-5 max-w-[52ch] ${BODY}`}>
                If you want the current state checked and written down first, start with an{' '}
                <InlineLink href="/ecommerce-audit/">eCommerce technical audit</InlineLink>.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <ContactButton>{service.cta}</ContactButton>
                <Btn href={techHref(service.platform)} variant="ghost">
                  {platform.label} overview
                </Btn>
              </div>
              <MarketsNote />
            </div>
            <ReadNext links={service.related} />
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
