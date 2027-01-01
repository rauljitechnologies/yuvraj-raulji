import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import { CompareTable } from '../../../components/chrome/bands';
import { askPose } from '../../../components/chrome/portrait-frame';
import { heroPhotoFor } from '../../../components/chrome/hero-photo';
import { FaqBand, ReadNext } from '../../../components/chrome/home-sections';
import { Page } from '../../../components/chrome/page';
import { ContactButton } from '../../../components/homepage/contact-button';
import { Lines } from '../../../components/homepage/motion';
import { Btn, Section, Shell } from '../../../components/homepage/primitives';
import {
  AnswerBand,
  Boundary,
  Head,
  ToneHero,
  WordCards,
  accentLast,
  halves,
} from '../../../components/platform/parts';
import {
  AskForm,
  ProblemPicker,
  ProcessTabs,
  ProjectShowcase,
} from '../../../components/platform/platform-bands';
import { AiBand, aiOfferFor } from '../../../components/platform/ai-band';
import { EverythingIn } from '../../../components/platform/everything-in';
import { OneDashboard } from '../../../components/platform/one-dashboard';
import { SERVICE_LOOKS } from '../../../components/platform/service-looks';
import { servicePageSchema, type Crumb } from '../../../lib/schema';
import { SERVICE_HEADINGS } from '../../../lib/service-headings';
import { SERVICE_PAGES, SERVICE_PAGES_BY_SLUG, servicePageHref } from '../../../lib/service-pages';
import { SERVICES } from '../../../lib/services-hub';
import { OG_SERVICES, SITE_URL } from '../../../lib/site';
import '../../platform.css';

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
 * The design is the platform pages', from components/platform/. The colour and
 * portrait of each page are in service-looks.ts.
 *
 *   Hero       H1, lede, portrait
 *   Answer     the short answer, visible because the FAQPage markup carries it
 *   Problems, the work that answers them, the explanation and its boundary
 *   Guide      the table only this page carries, where it has one
 *   Process, real builds only, FAQ, the form, related pages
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
      images: [OG_SERVICES],
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description: service.description,
      images: [OG_SERVICES],
    },
  };
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  /* Non-null: `dynamicParams = false` means only the slugs above ever render. */
  const service = SERVICE_PAGES_BY_SLUG[slug]!;

  const aiOffer = aiOfferFor(slug);

  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: SERVICES.path },
    { name: service.navLabel, href: servicePageHref(slug) },
  ];

  const headings = SERVICE_HEADINGS[slug];
  if (!headings) throw new Error(`lib/service-headings.ts has no entry for ${slug}`);
  const look = SERVICE_LOOKS[slug];
  if (!look) throw new Error(`service-looks.ts has no entry for ${slug}`);

  return (
    <Page
      crumbs={crumbs}
      schema={servicePageSchema(service, crumbs)}
      active="Services"
      scope={`yr-paper pf pf--${look.tone}`}
      footerAsk={false}
    >
      <ToneHero lines={service.h1} lede={service.lede} photo={look.photo}>
        <ContactButton variant="primary">{service.cta}</ContactButton>
        <Btn href="/pricing/" variant="ghost">
          See pricing
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={halves(service.quickAnswer.question)}
        answer={service.quickAnswer.answer}
        title="What I use"
      >
        {service.technologies.map((g) => (
          <li key={g.group}>
            <span>
              <b>{g.group}</b>
              {g.items.join(', ')}
            </span>
          </li>
        ))}
      </AnswerBand>

      {service.demo ? (
        <Section id="everything" labelledBy="everything-title">
          <Shell>
            <Head
              id="everything-title"
              centre
              lines={['Everything you run,', 'in one place.']}
              lede="Keep the tools you have. The dashboard reads them all, so nobody has to open ten tabs."
            />
            <EverythingIn />
          </Shell>
        </Section>
      ) : null}

      {service.demo ? (
        <Section id="demo" labelledBy="demo-title">
          <Shell>
            <Head
              id="demo-title"
              lines={['Try the', 'AI-powered dashboard.']}
              lede="Press a card to see what AI found, where it looked and what it suggests."
            />
            <OneDashboard />
            <p className="od-note">
              This is an example with made-up orders, not a client’s store. The answers are written
              from the rows you see, and no AI model runs on this page. On your project they come
              from your own data.
            </p>
          </Shell>
        </Section>
      ) : null}

      <Section id="problems" labelledBy="problems-title">
        <Shell>
          <Head
            id="problems-title"
            centre
            lines={headings.problems}
            lede="Pick the one that sounds like yours."
          />
          <ProblemPicker
            problems={service.challenges.map((c) => ({ symptom: c.symptom, body: c.impact }))}
            photo={heroPhotoFor(slug)}
          />
        </Shell>
      </Section>

      <Section id="solutions" labelledBy="solutions-title" className="theme-band pf-deep">
        <Shell>
          <Head id="solutions-title" lines={['What the work', 'covers.']}>
            <ContactButton variant="primary">{service.cta}</ContactButton>
          </Head>
          <WordCards items={service.solutions.map((x) => ({ title: x.name, body: x.body }))} />
        </Shell>
      </Section>

      <Section id="overview" labelledBy="overview-title">
        <Shell>
          <div className="pf-about">
            <Lines as="h2" id="overview-title" lines={accentLast(headings.about)} />
            <div>
              {service.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
          <Boundary body={service.boundary.body} {...service.boundary.link} />
        </Shell>
      </Section>

      {service.project ? (
        <Section id="project" labelledBy="project-title">
          <Shell>
            <div className="pf-project">
              <img
                src={`${service.project.image.src}-1200.webp`}
                srcSet={`${service.project.image.src}-640.webp 640w, ${service.project.image.src}-1200.webp 1200w`}
                sizes="(max-width: 899px) 92vw, 640px"
                alt={service.project.image.alt}
                width={1200}
                height={615}
                loading="lazy"
                decoding="async"
              />
              <div>
                <Lines
                  as="h2"
                  id="project-title"
                  lines={accentLast(['My part in', `the ${service.project.name} project.`])}
                />
                <p>{service.project.body}</p>
                <ul>
                  {service.project.did.map((d) => (
                    <li key={d}>
                      <Check size={20} strokeWidth={2.4} aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Shell>
        </Section>
      ) : null}

      {service.feature ? (
        <Section id="guide" labelledBy="guide-title">
          <Shell>
            <Head
              id="guide-title"
              centre
              lines={service.feature.headline}
              lede={service.feature.intro}
            />
            <CompareTable
              caption={service.feature.headline.join(' ')}
              first={service.feature.columns[0]}
              columns={service.feature.columns.slice(1)}
              rows={service.feature.rows.map(([head, ...cells]) => ({ head, cells }))}
            />
          </Shell>
        </Section>
      ) : null}

      {service.methods ? (
        <Section id="methods" labelledBy="methods-title">
          <Shell>
            <Head
              id="methods-title"
              centre
              lines={service.methods.headline}
              lede={service.methods.intro}
            />
            <CompareTable
              caption={service.methods.headline.join(' ')}
              first={service.methods.columns[0]}
              columns={service.methods.columns.slice(1)}
              rows={service.methods.rows.map(([head, ...cells]) => ({ head, cells }))}
            />
          </Shell>
        </Section>
      ) : null}

      <Section id="approach" labelledBy="approach-title">
        <Shell>
          <Head
            id="approach-title"
            centre
            lines={headings.process}
            lede="You deal with me at every step. If a step shows the work is not worth doing, I tell you then."
          />
          <ProcessTabs steps={service.process} />
        </Shell>
      </Section>

      {service.cases.length ? (
        <Section id="work" labelledBy="work-title">
          <Shell>
            <Head id="work-title" lines={['Related', 'work.']}>
              <Btn href="/work/" variant="ghost">
                All case studies
              </Btn>
            </Head>
            <ProjectShowcase ids={service.cases} />
          </Shell>
        </Section>
      ) : null}

      <FaqBand about={service.navLabel} faqs={service.faqs} />

      {aiOffer ? <AiBand offer={aiOffer} /> : null}

      <Section id="start" labelledBy="start-title">
        <Shell>
          <AskForm
            pose={askPose(look.photo)}
            heading={<Lines as="h2" id="start-title" lines={accentLast(service.finalHeadline)} />}
          >
            <p>
              Tell me what is happening. After a short call I send a written scope and a price,
              usually within a few days, and neither costs you anything.
            </p>
          </AskForm>
        </Shell>
      </Section>

      <Section id="next" labelledBy="next-title">
        <Shell>
          <Head id="next-title" lines={['More on', 'this subject.']}>
            <Btn href={SERVICES.path} variant="ghost">
              All services
            </Btn>
          </Head>
          <ReadNext under="next-title" links={service.related} />
        </Shell>
      </Section>
    </Page>
  );
}
