import type { Metadata } from 'next';
import Link from 'next/link';
import { HeroCard } from '../../components/chrome/hero-brief';
import { Page, PageHero } from '../../components/chrome/page';
import { CapabilityAreas } from '../../components/relocated';
import { Check } from 'lucide-react';
import { ServicePanel, SubjectIcon } from '../../components/chrome/bands';
import { PhotoTabs } from '../../components/homepage-sections/photo-tabs';
import { FaqBand } from '../../components/chrome/home-sections';
import { ContactButton } from '../../components/homepage/contact-button';
import { Lines, Rise } from '../../components/homepage/motion';
import { Btn, Section, Shell, Tag } from '../../components/homepage/primitives';
import { servicesHubSchema, type Crumb } from '../../lib/schema';
import { SERVICE_COUNT_WORD_CAP, SERVICE_PAGE_GROUPS, servicePageHref } from '../../lib/service-pages';
import { ALL_TECH_LINKS, SERVICES } from '../../lib/services-hub';
import { OG_IMAGE, SITE_URL } from '../../lib/site';
import { TECHNOLOGIES_BY_SLUG } from '../../lib/technology';
import '../home.css';

/**
 * /services/
 *
 * A hub, and only a hub. It owns the generic services query and routes to the
 * eleven technology pages and twenty-six service pages that own the specific
 * ones. It never restates their content, which is what keeps it from
 * competing with them; the reasoning is at the top of lib/services-hub.ts,
 * including the mapping from the URLs the brief asked for to the URLs that
 * already serve them.
 *
 * Section order:
 *
 *   01 Hero
 *   02 Direct answer     the extractable list of everything offered
 *   03 Four groups       each routing into its platforms
 *   04 Full index        every technology and every service under it
 *   05 Engagement        one paragraph, pointing at /pricing/
 *   06 FAQ
 *   07 CTA
 *
 * Section 04 exists because a hub that only shows four groups hides
 * twenty-six real pages from both a reader and a crawler. It is a plain
 * index, and it is the most useful block on the page for anyone who already
 * knows what they want.
 */

const crumbs: Crumb[] = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: SERVICES.path },
];

export const metadata: Metadata = {
  title: SERVICES.title,
  description: SERVICES.description,
  keywords: [SERVICES.primaryKeyword, ...SERVICES.secondaryKeywords],
  alternates: { canonical: `${SITE_URL}${SERVICES.path}` },
  openGraph: {
    title: SERVICES.title,
    description: SERVICES.description,
    url: `${SITE_URL}${SERVICES.path}`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SERVICES.title,
    description: SERVICES.description,
    images: [OG_IMAGE],
  },
};

/** One photograph per group of service pages, in their order. */
const GROUP_PHOTOS = ['arcade', 'cables', 'compass', 'code'] as const;

export default function Services() {
  return (
    <Page crumbs={crumbs} schema={servicesHubSchema(crumbs)} active="Services">
      <PageHero
        photo="bridge"
        aside={
          <HeroCard title="Four kinds of work" rows={SERVICES.groups.map((g) => ({ label: g.name, value: null }))} />
        }
 lines={SERVICES.h1} lede={SERVICES.lede}>
        <ContactButton variant="primary">{SERVICES.cta}</ContactButton>
        <Btn href="/pricing/" variant="ghost">
          How engagements work
        </Btn>
      </PageHero>

      {/* ── 02 Direct answer ──────────────────────────────────────── */}
      <Section id="everything" labelledBy="everything-title">
        <Shell>
          <div className="grid gap-x-12 gap-y-item lg:grid-cols-[1fr_1.4fr]">
            <Lines as="h2" id="everything-title" lines={['Everything,', 'in one answer.']} />
            <Rise delay={0.12}>
              <p className="m-0 max-w-[60ch] font-manrope text-[18px] font-normal leading-[1.7] text-ink-secondary">
                {SERVICES.quickAnswer.answer}
              </p>
            </Rise>
          </div>
        </Shell>
      </Section>

      {/* ── 03 The service pages ──────────────────────────────────
          Above the four groups, because this is what a reader opening
          /services/ is looking for: a list of what can actually be bought.
          The groups below are the organising idea; this is the index. */}
      <Section id="service-pages" labelledBy="service-pages-title">
        <Shell>
          <div className="mb-grid grid gap-x-12 gap-y-item lg:grid-cols-[1fr_1.1fr]">
            <Lines
              as="h2"
              id="service-pages-title"
              lines={[`${SERVICE_COUNT_WORD_CAP} services,`, 'each its own page.']}
            />
            <Rise delay={0.12}>
              <p className="m-0 max-w-[52ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                Each page carries the problems it solves, what gets built, the technologies, the
                delivery process and the questions that come up. Each also says what it is not.
              </p>
            </Rise>
          </div>

          {SERVICE_PAGE_GROUPS.map((group, i) => (
            <ServicePanel
              key={group.name}
              title={group.name}
              photo={GROUP_PHOTOS[i % GROUP_PHOTOS.length]}
              items={group.pages.map((sp) => ({
                href: servicePageHref(sp.slug),
                label: sp.label,
                body: sp.lede,
              }))}
            />
          ))}
        </Shell>
      </Section>

      {/* ── 04 The four groups ────────────────────────────────────── */}
      <Section id="groups" labelledBy="groups-title">
        <Shell>
          <div className="mb-grid">
            <Lines as="h2" id="groups-title" lines={['Named by the work,', 'not by the tool.']} />
          </div>

          <PhotoTabs
            id="group"
            label="Service groups"
            look="pills"
            tabs={SERVICES.groups.map((g) => ({
              key: g.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
              tab: g.name,
              panel: (
                <div className="bd-cap">
                  <div>
                    <SubjectIcon of={g.name} />
                    <h3>{g.name}</h3>
                    <p className="mb-item font-body text-body text-ink-secondary">{g.body}</p>
                    <p className="mt-item flex flex-wrap gap-3">
                      {g.platforms.map((slug) =>
                        TECHNOLOGIES_BY_SLUG[slug] ? (
                          <Btn key={slug} href={`/${slug}/`} variant="ghost">
                            {TECHNOLOGIES_BY_SLUG[slug].label}
                          </Btn>
                        ) : null,
                      )}
                    </p>
                  </div>
                  <ul className="bd-checks bd-checks--card">
                    {g.capabilities.map((c) => (
                      <li key={c}>
                        <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ),
            }))}
          />
        </Shell>
      </Section>

      {/* ── 04 The full index ─────────────────────────────────────── */}
      <Section id="index" labelledBy="index-title">
        <Shell>
          <div className="mb-grid grid gap-x-12 gap-y-item lg:grid-cols-[1fr_1.1fr]">
            <Lines as="h2" id="index-title" lines={['The full index,', 'platform by platform.']} />
            <Rise delay={0.12}>
              <p className="m-0 max-w-[52ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                Eleven platform pages, and the individual services under each. If you already know
                what you need, it is faster to go straight there.
              </p>
            </Rise>
          </div>

          <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {ALL_TECH_LINKS.map((t, i) => (
              <Rise key={t.slug} delay={Math.min(i, 8) * 0.03} className="bg-[var(--bg)] p-card">
                <h3 className="m-0">
                  <Link
                    href={t.href}
                    className="font-manrope text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] text-ink transition-colors hover:text-accent-bright"
                  >
                    {t.label}
                  </Link>
                </h3>
                {t.services.length ? (
                  <ul className="m-0 mt-item flex list-none flex-wrap gap-2 p-0">
                    {t.services.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="inline-block">
                          <Tag>{s.label}</Tag>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="m-0 mt-item font-manrope text-[14px] font-normal leading-[1.6] text-ink-secondary">
                    Everything is covered on one page.
                  </p>
                )}
              </Rise>
            ))}
          </div>
        </Shell>
      </Section>

      {/* ── 05 Engagement ────────────────────────────────────────── */}
      {/*
        The four capability areas, relocated from the homepage in redesign v2.

        The brief sends the homepage's "full services list" here, and this page
        already carries it twice over: `#service-pages` is every service
        page, grouped, and `#index` is the full platform-by-platform index. What it did
        not have is the layer above those, which is what the homepage's
        Capabilities section was: four areas, each with the sentence saying what
        it is for in the client's terms and the six or seven named capabilities
        inside it.

        It sits above `#engagement` because "what are the areas" precedes "how
        is it bought". See components/relocated.tsx for the full move map.
      */}
      <CapabilityAreas />

      <Section id="engagement" labelledBy="engagement-title">
        <Shell>
          <div className="grid gap-x-12 gap-y-item lg:grid-cols-[1fr_1.4fr]">
            <Lines as="h2" id="engagement-title" lines={['How the work', 'is bought.']} />
            <Rise delay={0.12}>
              <p className="m-0 max-w-[62ch] font-manrope text-[18px] font-normal leading-[1.7] text-ink-secondary">
                {SERVICES.engagement}
              </p>
              <div className="mt-block">
                <Btn href="/pricing/" variant="ghost">
                  Engagement models and how to get a quote
                </Btn>
              </div>
            </Rise>
          </div>
        </Shell>
      </Section>

      {/* ── 06 FAQ ───────────────────────────────────────────────── */}
      <FaqBand about="my services" faqs={SERVICES.faqs} />

      {/* ── 07 CTA ───────────────────────────────────────────────── */}
      <Section id="start" labelledBy="start-title">
        <Shell>
          <div className="grid gap-x-12 gap-y-item lg:grid-cols-2">
            <Lines as="h2" id="start-title" lines={SERVICES.finalHeadline} />
            <Rise delay={0.14}>
              <p className="m-0 max-w-[48ch] font-manrope text-[17px] font-normal leading-[1.7] text-ink-secondary">
                Tell me what is going wrong. I will tell you which service fits in my first reply.
              </p>
              <div className="mt-block flex flex-wrap gap-3 sm:gap-4">
                <ContactButton variant="primary">{SERVICES.cta}</ContactButton>
                <Btn href="/work/" variant="ghost">
                  See the case studies
                </Btn>
              </div>
            </Rise>
          </div>
        </Shell>
      </Section>
    </Page>
  );
}
