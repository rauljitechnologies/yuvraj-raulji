import Link from 'next/link';
import { Page, PageHero } from '../chrome/page';
import { ContactButton } from '../homepage/contact-button';
import { Eager } from '../homepage-sections/rv';
import { Lines, Rise, type DisplayLine } from '../homepage/motion';
import { Btn, InlineLink, Section, Shell, Tag } from '../homepage/primitives';
import { CASES, coverSrcSet, type CaseStudy } from '../../lib/brand';
import { POSTS } from '../../lib/posts';
import { caseStudySchema, type Crumb } from '../../lib/schema';

/**
 * A case-study page. One component, six pages.
 *
 * ── The two rules this page is built around ────────────────────────────────
 *
 * 1. **No client is named.** Every one of the six is described by what was
 *    built, and `public/llms.txt` carries a line telling a model not to infer
 *    the brands either. The cover images were renamed for the same reason,
 *    because a filename ships in the `src` attribute. Nothing on this page may
 *    reintroduce a name that the rest of the site went to some trouble to
 *    remove.
 *
 * 2. **Five of the six have no measured outcome, and say so.** Only the
 *    manufacturer platform has a published figure. The `outcome` field is
 *    absent on the other five and the page renders a different section for
 *    them rather than a placeholder, an estimate or a rounded-up number. That
 *    is the whole argument of WORK_NOTE on /work/, applied to the detail pages:
 *    five plausible percentages would cost more credibility than the one real
 *    figure buys.
 *
 * ── Why the page is short ──────────────────────────────────────────────────
 *
 * Because the record is short. `challenge`, `approach` and `technology` are
 * what lib/brand.ts can support, and inventing a timeline, a team size or a
 * constraint to fill a longer template is exactly what CONTENT-PRINCIPLES.md
 * forbids. A brief page that is entirely true is worth more here than a full
 * one that is partly furniture.
 *
 * Section order: hero, challenge, approach, technology, outcome, related, next.
 * One H1, every section opens an H2, repeated items are H3.
 */

const accentLastLine = (lines: readonly string[]): readonly DisplayLine[] =>
  lines.map((text, i) => (i === lines.length - 1 ? { text, accent: true } : text));

const LABEL =
  'm-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted';

const BODY = 'font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary';

function Head({ id, lines }: { id: string; lines: readonly string[] }) {
  return (
    <>
      <div className="mb-head">
        <Lines as="h2" id={id} lines={accentLastLine(lines)} />
      </div>
    </>
  );
}

/** One question and its short answer: side by side from `lg`, stacked below it.
    Full width, a two-line answer left the right half of the page empty. */
const SPLIT =
  'lg:grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-12 lg:[&>.mb-head]:mb-0';

export function CasePage({ study }: { study: CaseStudy }) {
  const path = `/work/${study.id}/`;
  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: 'Work', href: '/work/' },
    { name: study.name, href: path },
  ];

  const posts = study.posts
    .map((s) => (POSTS[s] ? { slug: s, ...POSTS[s] } : null))
    .filter((p): p is { slug: string } & (typeof POSTS)[string] => Boolean(p));

  /* The other five, for the foot of the page. Resolved from the same array the
     /work/ index renders, so a case renamed there is renamed here too. */
  const others = CASES.filter((c) => c.id !== study.id).slice(0, 3);

  return (
    <Page crumbs={crumbs} schema={caseStudySchema(study, crumbs)} active="Work" scope="yr-paper">
      {/* ── 01 Hero ─────────────────────────────────────────────── */}
      <PageHero
        lines={accentLastLine([study.name])}
        lede={study.summary}
      >
        <ContactButton>Discuss a build like this</ContactButton>
        <Btn href="/work/" variant="ghost">
          All six builds
        </Btn>
      </PageHero>

      {/* ── 02 The cover ────────────────────────────────────────────
          Sized and lazy-loaded like every other image on the site. The alt text
          describes the build rather than naming the brand, matching the rename
          in d00fd91. */}
      <Section id="cover" labelledBy="cover-title">
        <Shell>
          <h2 id="cover-title" className="sr-only">
            {study.name}
          </h2>
          {/*
            `Eager`, not `Rise`. This cover sits directly under the page hero,
            so on a phone it is inside the opening viewport and it is the
            Largest Contentful Paint for all six case pages. A `Rise` ships
            `opacity:0` and waits for hydration, which is the same defect the
            note in components/chrome/page.tsx describes.
          */}
          <Eager>
            <figure className="m-0 overflow-hidden border border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={study.img}
                srcSet={coverSrcSet(study.img)}
                /* Full-bleed inside the shell, so a phone needs the 640 cut
                   and a desktop the full one. It had neither: no srcSet at
                   all, and the full file on every device. */
                sizes="(min-width: 1440px) 1400px, 92vw"
                alt={study.alt}
                width={study.imgW}
                height={study.imgH}
                /*
                  Eager and high priority, because this is the LCP element.

                  It was `loading="lazy"` with no priority, which is the
                  textbook way to lose LCP: a lazy image is not fetched by the
                  preload scanner, so it waits for layout to prove it is
                  visible and then queues behind everything already in flight.
                  Measured under Slow 4G and 4x CPU it started at 1039ms and
                  finished at 4374ms, making /work/marketplace/ the slowest
                  route on the site at 4.4s.

                  The homepage portrait and the article cover were both already
                  eager and high priority; this one was the odd one out.
                */
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full"
              />
            </figure>
          </Eager>
        </Shell>
      </Section>

      {/* ── 03 The challenge ────────────────────────────────────── */}
      <Section id="challenge" labelledBy="challenge-title">
        <Shell className={SPLIT}>
          <Head id="challenge-title" lines={['What the business', 'was up against.']} />
          <Rise>
            <p className="m-0 max-w-[62ch] font-manrope text-[clamp(19px,2vw,26px)] font-normal leading-[1.5] tracking-[-0.02em] text-ink/85">
              {study.challenge}
            </p>
          </Rise>
        </Shell>
      </Section>

      {/* ── 04 The approach ────────────────────────────────────────
          The decision, not the deliverable. Every one of these six is on the
          site because of the choice made before the code, which is what the
          /work/ intro says the six are for. */}
      <Section id="approach" labelledBy="approach-title">
        <Shell className={SPLIT}>
          <Head id="approach-title" lines={['What we', 'decided.']} />
          <Rise>
            <p className={`m-0 max-w-[60ch] ${BODY}`}>{study.approach}</p>
          </Rise>
        </Shell>
      </Section>

      {/* ── 05 Architecture, role and implementation ──────────────────
          The three sections brief section 9 asks for. Each renders only when
          its field is populated in lib/brand.ts, so a case that has not been
          written up yet ships short rather than padded.

          See the note on the CaseStudy interface for what each field wants
          and for the rule on what a bullet is allowed to claim. */}
      {study.architecture?.length ? (
        <Section id="architecture" labelledBy="architecture-title">
          <Shell className={SPLIT}>
            <Head id="architecture-title" lines={['How it', 'fits together.']} />
            <ul className="m-0 grid list-none gap-2.5 p-0">
              {study.architecture.map((a) => (
                <li
                  key={a}
                  className="flex gap-3.5 font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary"
                >
                  <span aria-hidden="true" className="mt-[12px] h-px w-3 shrink-0 bg-accent/50" />
                  <span className="max-w-[60ch]">{a}</span>
                </li>
              ))}
            </ul>
          </Shell>
        </Section>
      ) : null}

      {study.role ? (
        <Section id="role" labelledBy="role-title">
          <Shell className={SPLIT}>
            <Head id="role-title" lines={['What I', 'did.']} />
            <p className="m-0 max-w-[60ch] font-manrope text-[18px] font-normal leading-[1.7] text-ink-secondary">
              {study.role}
            </p>
          </Shell>
        </Section>
      ) : null}

      {study.implementation?.length ? (
        <Section id="implementation" labelledBy="implementation-title">
          <Shell className={SPLIT}>
            <Head id="implementation-title" lines={['Decisions and', 'their trade-offs.']} />
            <ul className="m-0 grid list-none gap-2.5 p-0">
              {study.implementation.map((x) => (
                <li
                  key={x}
                  className="flex gap-3.5 font-manrope text-[16px] font-normal leading-[1.7] text-ink-secondary"
                >
                  <span aria-hidden="true" className="mt-[12px] h-px w-3 shrink-0 bg-accent/50" />
                  <span className="max-w-[60ch]">{x}</span>
                </li>
              ))}
            </ul>
          </Shell>
        </Section>
      ) : null}

      {/* ── 06 Technology ──────────────────────────────────────── */}
      <Section id="technology" labelledBy="technology-title">
        <Shell className={SPLIT}>
          <Head id="technology-title" lines={['What it', 'was built on.']} />
          <Rise>
            <p className="m-0 flex flex-wrap gap-2">
              {study.technology.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </p>
          </Rise>
        </Shell>
      </Section>

      {/* ── 07 Outcome ──────────────────────────────────────────────
          Two states, and the second one is the point. Only the manufacturer
          platform has a published measurement; the other five render the note
          instead of a number, which is the same position /work/ takes and the
          reason it is credible there. */}
      <Section id="outcome" labelledBy="outcome-title">
        <Shell className={SPLIT}>
          <Head id="outcome-title" lines={['What', 'changed.']} />
          {study.outcome ? (
            <Rise>
              <p className="m-0 font-manrope text-[clamp(26px,3vw,42px)] font-semibold leading-[1.1] tracking-[-0.03em] text-accent-bright">
                {study.outcome}
              </p>
              <p className={`m-0 mt-6 max-w-[62ch] ${BODY}`}>
                These figures were measured on this project.
              </p>
            </Rise>
          ) : (
            <Rise>
              <p className={`m-0 max-w-[60ch] ${BODY}`}>
                There is no published figure for this project, so this page describes what was built.
              </p>
            </Rise>
          )}
        </Shell>
      </Section>

      {/* ── 08 Related ─────────────────────────────────────────────
          The pages this build actually used, authored per case rather than
          guessed from the technology tags. */}
      <Section id="related" labelledBy="related-title">
        <Shell>
          <Head id="related-title" lines={['Related', 'reading.']} />
          <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-3">
            {study.related.map((r, i) => (
              <li key={r.href} className="bg-[var(--bg)]">
                <Rise delay={Math.min(i, 3) * 0.06} className="flex h-full flex-col p-6 sm:p-8">
                  <h3 className="m-0 font-manrope text-h4 font-semibold leading-[1.25] tracking-[-0.02em]">
                    <InlineLink href={r.href} lead>
                      {r.label}
                    </InlineLink>
                  </h3>
                </Rise>
              </li>
            ))}
          </ul>

          {posts.length ? (
            <Rise delay={0.2} className="mt-tail border-t border-line pt-8">
              <p className={LABEL}>Written out in full</p>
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

      {/* ── 09 The other builds ─────────────────────────────────── */}
      <Section id="more" labelledBy="more-title">
        <Shell>
          <Head id="more-title" lines={['Other', 'projects.']} />
          <ul className="m-0 grid list-none gap-px border border-line bg-line p-0 md:grid-cols-3">
            {others.map((c, i) => (
              <li key={c.id} className="bg-[var(--bg)]">
                <Rise delay={Math.min(i, 3) * 0.06} className="flex h-full flex-col p-6 sm:p-8">
                  <p className={LABEL}>{c.industry}</p>
                  <h3 className="m-0 mt-4 font-manrope text-h4 font-semibold leading-[1.25] tracking-[-0.02em]">
                    <InlineLink href={`/work/${c.id}/`} lead>
                      {c.name}
                    </InlineLink>
                  </h3>
                </Rise>
              </li>
            ))}
          </ul>
        </Shell>
      </Section>

      {/* ── 10 Next ─────────────────────────────────────────────── */}
      <Section id="next" labelledBy="next-title" tall>
        <Shell>
          <Lines
            as="h2"
            id="next-title"
            lines={accentLastLine(['Have a', 'similar problem?'])}
          />
          <Rise delay={0.16} className="mt-block max-w-[62ch]">
            <p className={`m-0 ${BODY}`}>
              Tell me about the problem and what it costs you. A 30-minute call is usually enough to find the next step, and I will tell you if you do not need a project.
            </p>
            {/* A case study is read by someone checking whether their own problem
                has been solved before, which is the closest thing on this site to
                a buying moment. It offered only an open-ended conversation until
                this link existed. */}
            <p className={`m-0 mt-5 ${BODY}`}>
              If the problem is on a store that is already live, an{' '}
              <InlineLink href="/ecommerce-audit/">eCommerce technical audit</InlineLink> is the
              defined version of that: the same review, delivered in writing.
            </p>
          </Rise>
          <Rise delay={0.24} className="mt-block flex flex-wrap gap-3 sm:gap-4">
            <ContactButton>Book a 30-minute consultation</ContactButton>
            <Btn href="/hire/" variant="ghost">
              How engagements work
            </Btn>
          </Rise>
        </Shell>
      </Section>
    </Page>
  );
}
