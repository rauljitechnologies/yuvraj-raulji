import type { Metadata } from 'next';
import { Page, PageHero } from '../../../components/chrome/page';
import {
  AnswerPanel,
  Compare,
  FaqBand,
  ReadNext,
  StepRail,
  WorkCards,
} from '../../../components/chrome/home-sections';
import { ContactButton } from '../../../components/homepage/contact-button';
import { Lines, Rise } from '../../../components/homepage/motion';
import { Btn, InlineLink, Marker, Section, Shell, Tag } from '../../../components/homepage/primitives';
import { servicePageSchema, type Crumb } from '../../../lib/schema';
import { SERVICE_HEADINGS } from '../../../lib/service-headings';
import { SERVICE_PAGES, SERVICE_PAGES_BY_SLUG, servicePageHref } from '../../../lib/service-pages';
import { SERVICES } from '../../../lib/services-hub';
import { OG_IMAGE, SITE_URL } from '../../../lib/site';
import '../../home.css';

/**
 * /services/{slug}/
 *
 * The service pages, one route. The reasoning for why these exist
 * alongside the eleven technology hubs and twenty-six platform service pages
 * is at the top of lib/service-pages.ts; in short, these own the build query
 * and those own the entity and advisory ones, and lib/content-map.ts enforces
 * the separation at build time.
 *
 * `dynamicParams = false` so a slug outside `generateStaticParams` is a build
 * error rather than an empty page. Under `output: 'export'` there is no
 * request-time fallback to catch it later.
 *
 * The homepage is the design source, so the sections are its sections and use
 * its `mh-` classes: the comparison panel, the step rail, the work cards and
 * the accordion. A change to one of those on the homepage changes it here.
 *
 *   01 Hero        H1, lede, and the short answer in the side panel
 *   02 Comparison  the problems, beside the work that answers them
 *   03 About       the explanation, the stack, and what this page excludes
 *   04 Guide       the table only this page carries, where it has one
 *   05 Process     the step rail
 *   06 Work        real builds only, or the section does not render
 *   07 FAQ         visible text, because the FAQPage markup must match it
 *   08 Ask         the call to action, with related pages beside it
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES_BY_SLUG[slug];
  if (!service) return {};
  const url = `${SITE_URL}${servicePageHref(slug)}`;
  return {
    title: service.title,
    description: service.description,
    keywords: [service.primaryKeyword, ...service.secondaryKeywords],
    alternates: { canonical: url },
    openGraph: {
      title: service.title,
      description: service.description,
      url,
      siteName: 'Yuvraj Raulji',
      type: 'website',
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description: service.description,
      images: [OG_IMAGE],
    },
  };
}

const LABEL =
  'm-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted';

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  /* Non-null: `dynamicParams = false` means only the slugs above ever render. */
  const service = SERVICE_PAGES_BY_SLUG[slug]!;

  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: SERVICES.path },
    { name: service.navLabel, href: servicePageHref(slug) },
  ];

  const headings = SERVICE_HEADINGS[slug];
  if (!headings) throw new Error(`lib/service-headings.ts has no entry for ${slug}`);

  return (
    <Page schema={servicePageSchema(service, crumbs)} active="Services">
      <PageHero
        eyebrow={service.eyebrow}
        lines={service.h1}
        lede={service.lede}
        crumbs={crumbs}
        aside={
          /* The question a searcher arrives with and its answer, in the first
             screen. It is also the first entry in the page's FAQPage node, so
             it has to stay visible text. */
          <AnswerPanel {...service.quickAnswer} />
        }
      >
        <ContactButton variant="primary">{service.cta}</ContactButton>
        <Btn href="/pricing/" variant="ghost">
          See pricing
        </Btn>
      </PageHero>

      {/* ── 02 The comparison ─────────────────────────────────────
          The homepage's panel, with this page's problems on the left and
          the work that answers them on the right. */}
      <Compare
        kicker={service.navLabel}
        lines={headings.problems}
        before={service.challenges.map((c) => ({ title: c.symptom, body: c.impact }))}
        after={service.solutions.map((x) => ({ title: x.name, body: x.body }))}
      />

      {/* ── 03 The explanation, the boundary and the stack ────────── */}
      <Section id="overview" labelledBy="overview-title">
        <Shell>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr]">
            <div>
              <Marker label="About this work" />
              <Lines as="h2" id="overview-title" lines={headings.about} />
              <dl className="m-0 mt-12">
                {service.technologies.map((g) => (
                  <div key={g.group} className="border-t border-line py-4">
                    <dt className={LABEL}>{g.group}</dt>
                    <dd className="m-0 mt-3 flex flex-wrap gap-2">
                      {g.items.map((it) => (
                        <Tag key={it}>{it}</Tag>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <Rise delay={0.12}>
              {service.overview.map((para) => (
                <p
                  key={para}
                  className="m-0 mb-item max-w-[62ch] font-body text-body text-ink-secondary"
                >
                  {para}
                </p>
              ))}
              {/* What stops this page and its neighbour merging: each says
                  what it does not cover and links to the one that does. */}
              <div className="mt-12 max-w-[62ch] border-l-2 border-accent/40 pl-6">
                <p className="m-0 font-body text-[16px] leading-[1.7] text-ink-secondary">
                  {service.boundary.body}
                </p>
                <p className="m-0 mt-4">
                  <InlineLink href={service.boundary.link.href}>
                    {service.boundary.link.label}
                  </InlineLink>
                </p>
              </div>
            </Rise>
          </div>
        </Shell>
      </Section>

      {/* ── 04 The table only this page carries ──────────────────────
          Scrolls inside its own box on a phone, focusable so the keyboard
          can reach the columns that are off screen. */}
      {service.feature ? (
        <Section id="guide" labelledBy="guide-title" className="yr-band">
          <Shell>
            <Marker label={service.feature.marker} />
            <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
              <Lines as="h2" id="guide-title" lines={service.feature.headline} />
              <Rise delay={0.12}>
                <p className="m-0 max-w-[52ch] font-body text-body text-ink-secondary">
                  {service.feature.intro}
                </p>
              </Rise>
            </div>
            <div
              role="region"
              aria-labelledby="guide-title"
              tabIndex={0}
              className="overflow-x-auto border-t border-line"
            >
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr>
                    {service.feature.columns.map((c) => (
                      <th key={c} scope="col" className={`${LABEL} border-b border-line py-4 pr-8`}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {service.feature.rows.map(([head, ...cells]) => (
                    <tr key={head} className="border-b border-line align-top">
                      <th scope="row" className="w-[28%] py-6 pr-8 font-heading text-h5 font-semibold text-ink">
                        {head}
                      </th>
                      {cells.map((c) => (
                        <td key={c} className="w-[36%] py-6 pr-8 font-body text-[16px] leading-[1.6] text-ink-secondary">
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Shell>
        </Section>
      ) : null}

      {/* ── 05 Process, on the homepage's rail ────────────────────── */}
      <StepRail lines={headings.process} steps={service.process} />

      {/* ── 06 Related builds, on the homepage's work cards ───────── */}
      <WorkCards ids={service.cases} />

      {/* ── 07 FAQ, the homepage's accordion ──────────────────────── */}
      <FaqBand about={service.navLabel} faqs={service.faqs} />

      {/* ── 08 The ask, with the next places to read beside it ────── */}
      <Section id="start" labelledBy="start-title">
        <Shell>
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
            <div>
              <Lines as="h2" id="start-title" lines={service.finalHeadline} />
              <p className="m-0 mt-6 max-w-[48ch] font-body text-body text-ink-secondary">
                Tell me what is happening. After a short call I send a written scope and a price,
                usually within a few days, and neither costs you anything.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <ContactButton variant="primary">{service.cta}</ContactButton>
                <Btn href={SERVICES.path} variant="ghost">
                  All services
                </Btn>
              </div>
            </div>
            <ReadNext links={service.related} />
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
