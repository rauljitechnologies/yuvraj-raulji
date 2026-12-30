import type { ReactNode } from 'react';
import { technologySchema, type Crumb } from '../../lib/schema';
import { serviceHref, servicesFor } from '../../lib/platform-services';
import { hireFor } from '../../lib/hire';
import { NAME, ROLE_TITLE } from '../../lib/identity';
import { techHref, type Technology } from '../../lib/technology';
import { TECH_PHOTOS } from '../chrome/hero-photo';
import {
  CapabilityTabs,
  CompareTable,
  FitCards,
  LayerStack,
  PostCards,
  ServicePanel,
} from '../chrome/bands';
import { HeroStrip } from '../chrome/hero-brief';
import { AccordionBand, FaqBand, ReadNext } from '../chrome/home-sections';
import { MarketsNote } from '../chrome/markets-note';
import { Page } from '../chrome/page';
import { StudioPortrait } from '../chrome/portrait-frame';
import { Eager } from '../homepage-sections/rv';
import { ContactButton } from '../homepage/contact-button';
import { Lines } from '../homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../homepage/primitives';
import { AskForm, OutcomeCards, ProblemPicker, ProcessTabs, ProjectShowcase } from './platform-bands';
import { PLANT_SHOP, StoreStage } from './store-stage';
import { TRADE_SHOP } from './trade-shop';

/**
 * A platform landing page in its platform's own colour.
 *
 * It shows the same record from lib/technology.ts as `TechnologyPage`, which
 * the other platforms still use. `tone` picks a palette in app/platform.css;
 * buttons, header and footer stay in the site's crimson on every tone.
 */

const accentLast = (lines: readonly string[]) =>
  lines.map((text, i) => (i === lines.length - 1 ? { text, accent: true } : text));

function Head({
  id,
  lines,
  lede,
  centre = false,
  children,
}: {
  id: string;
  lines: readonly string[];
  lede?: string;
  centre?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="pf-head" data-centre={centre}>
      <div>
        <Lines as="h2" id={id} lines={accentLast(lines)} />
        {lede ? <p>{lede}</p> : null}
      </div>
      {children}
    </div>
  );
}

/** What differs between platforms besides the words in lib/technology.ts. */
const LOOKS = {
  green: {
    photo: { name: 'office', large: 928, height: 1000 },
    work: ['Stores I have', 'built on Shopify.'],
    shop: PLANT_SHOP,
  },
  orange: {
    photo: { name: 'evening', large: 864, height: 1070 },
    work: ['Projects I have', 'worked on.'],
    shop: TRADE_SHOP,
  },
} as const;

export function PlatformPage({ tech, tone }: { tech: Technology; tone: keyof typeof LOOKS }) {
  const { photo, work, shop } = LOOKS[tone];
  const src = (w: number) => `/assets/home/me/${photo.name}-${w}.webp`;
  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: tech.label, href: techHref(tech.slug) },
  ];
  const services = servicesFor(tech.slug);
  const hire = hireFor(tech.slug);

  return (
    <Page
      crumbs={crumbs}
      schema={technologySchema(tech, crumbs)}
      active="Expertise"
      scope={`yr-paper pf pf--${tone}`}
      footerAsk={false}
    >
      <section aria-labelledby="page-title" className="yr-section pf-hero theme-band">
        <Shell>
          <div className="pf-open">
            <div>
              <Lines as="h1" id="page-title" size="1" lines={accentLast(tech.h1)} instant delay={0.08} />
              <Eager delay={0.2}>
                <p className="pf-lede">{tech.lede}</p>
              </Eager>
              <Eager delay={0.3} className="pf-acts">
                <ContactButton>{tech.cta}</ContactButton>
                <Btn href="#work" variant="ghost">
                  View relevant work
                </Btn>
              </Eager>
            </div>
            <figure className="pf-me">
              <img
                src={src(photo.large)}
                srcSet={`${src(560)} 560w, ${src(photo.large)} ${photo.large}w`}
                sizes="(max-width: 899px) 92vw, 560px"
                alt={`${NAME}, ${ROLE_TITLE}`}
                width={photo.large}
                height={photo.height}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          </div>
        </Shell>
        <HeroStrip />
      </section>

      <Section id="what" labelledBy="what-title" className="theme-band pf-deep">
        <Shell>
          <div className="pf-what">
            <div>
              <Lines as="h2" id="what-title" lines={accentLast(['What is', `${tech.name}?`])} />
              <p>{tech.quickAnswer.answer}</p>
            </div>
            <div>
              <h3>It suits</h3>
              <ul>
                {tech.quickAnswer.bestFor.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
          <StoreStage shop={shop} />
        </Shell>
      </Section>

      <Section id="work" labelledBy="work-title">
        <Shell>
          <Head id="work-title" lines={work} lede={tech.casesNote}>
            <Btn href="/work/" variant="ghost">
              All case studies
            </Btn>
          </Head>
          <ProjectShowcase ids={tech.cases} />
        </Shell>
      </Section>

      <Section id="problems" labelledBy="problems-title">
        <Shell>
          <Head
            id="problems-title"
            centre
            lines={['What is going', 'wrong?']}
            lede="Pick the one that sounds like your store."
          />
          <ProblemPicker problems={tech.problems} />
        </Shell>
      </Section>

      <Section id="outcomes" labelledBy="outcomes-title" className="theme-band pf-deep">
        <Shell>
          <Head id="outcomes-title" lines={['What better technology', 'can change.']}>
            <ContactButton>{tech.cta}</ContactButton>
          </Head>
          <OutcomeCards outcomes={tech.outcomes} tone={tone} />
          <p className="pf-note">{tech.outcomesNote}</p>
        </Shell>
      </Section>

      {services.length ? (
        <Section id="services" labelledBy="services-title">
          <Shell>
            <Head
              id="services-title"
              lines={['Working with', `${tech.name}.`]}
              lede="Each piece of work has its own page. The line on each card is the situation it suits."
            />
            <ServicePanel
              title={`Everything I do on ${tech.name}`}
              photo={TECH_PHOTOS[tech.slug] ?? 'code'}
              items={services.map((s) => ({
                href: serviceHref(s.platform, s.slug),
                label: s.label,
                body: `${s.quickAnswer.bestFor[0]}.`,
              }))}
            />
          </Shell>
        </Section>
      ) : null}

      <Section id="capabilities" labelledBy="capabilities-title">
        <Shell>
          <Head id="capabilities-title" centre lines={['What can be built', `with ${tech.name}?`]} />
          <CapabilityTabs name={tech.name} groups={tech.capabilities} />
        </Shell>
      </Section>

      <Section id="approach" labelledBy="approach-title">
        <Shell>
          <Head
            id="approach-title"
            centre
            lines={['How I run', `${tech.name} work.`]}
            lede="You deal with me at every step. If a step shows the work is not worth doing, I tell you then."
          />
          <ProcessTabs steps={tech.approach} />
        </Shell>
      </Section>

      <Section id="fit" labelledBy="fit-title">
        <Shell>
          <Head id="fit-title" lines={[`Is ${tech.name} right`, 'for your business?']} />
          <FitCards good={tech.fit.goodFit} twice={tech.fit.thinkTwice} />
        </Shell>
      </Section>

      <Section id="comparison" labelledBy="comparison-title">
        <Shell>
          <Head
            id="comparison-title"
            centre
            lines={['Which technology', 'makes sense?']}
            lede={tech.comparison.note}
          />
          <CompareTable
            caption={`${tech.comparison.columns.join(', ')} compared across eight criteria`}
            first="Criterion"
            columns={tech.comparison.columns}
            rows={tech.comparison.rows.map((r) => ({ head: r.criterion, cells: r.cells }))}
            lead
          />
          <ul className="pf-links">
            {tech.comparison.links.map((l) => (
              <li key={l.href}>
                <InlineLink href={l.href} lead>
                  {l.label}
                </InlineLink>
              </li>
            ))}
          </ul>
        </Shell>
      </Section>

      <Section id="architecture" labelledBy="architecture-title" className="theme-band pf-deep">
        <Shell>
          <Head
            id="architecture-title"
            lines={['Under the', 'technology.']}
            lede="How the pieces sit together, top to bottom. Only technologies actually used appear here."
          />
          <LayerStack layers={tech.architecture} />
        </Shell>
      </Section>

      <AccordionBand
        id="ai"
        lines={['Using AI with', `${tech.name}.`]}
        lede="Open one to see how it works, where a person checks it, and what it will not do."
        items={tech.ai.map((a) => ({
          title: a.title,
          body: (
            <dl className="pf-ai">
              {[
                ['What it does', a.what],
                ['How it works', a.how],
                ['Where the value is', a.value],
                ['Where a person checks it', a.human],
                ['What it will not do', a.limit],
              ].map(([term, def]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>{def}</dd>
                </div>
              ))}
            </dl>
          ),
        }))}
      />

      {hire ? (
        <Section id="hire" labelledBy="hire-title">
          <Shell>
            <div className="pf-hire">
              <StudioPortrait pose="yr-studio-hands" />
              <div>
                <Lines as="h2" id="hire-title" lines={accentLast(hire.headline)} />
                <p>{hire.body}</p>
                <p>{hire.usuallyMeans}</p>
                <ul className="pf-links">
                  {hire.routes.map((r) => (
                    <li key={r.href}>
                      <InlineLink href={r.href} lead>
                        {r.label}
                      </InlineLink>
                    </li>
                  ))}
                </ul>
                <Btn href="/hire/" variant="ghost">
                  How engagements work
                </Btn>
              </div>
            </div>
          </Shell>
        </Section>
      ) : null}

      <FaqBand about={tech.name} faqs={tech.faqs} />

      <Section id="start" labelledBy="start-title">
        <Shell>
          <AskForm heading={<Lines as="h2" id="start-title" lines={accentLast(tech.finalHeadline)} />}>
            <p>
              Tell me what is happening and what you already run. We work out together whether this
              is the right piece of work, and if you do not need the project I will say so.
            </p>
          </AskForm>
        </Shell>
      </Section>

      <Section id="next" labelledBy="next-title">
        <Shell>
          <Head id="next-title" lines={['More on', 'this subject.']} />
          <div className="pf-next">
            <div>
              <p>
                If you want the current state checked and written down first, start with an{' '}
                <InlineLink href="/ecommerce-audit/">eCommerce technical audit</InlineLink>. If you
                are an agency carrying this for a client,{' '}
                <InlineLink href="/agencies/">there is a partnership model</InlineLink>.
              </p>
              <MarketsNote />
            </div>
            <ReadNext links={tech.related} />
          </div>
          <PostCards slugs={tech.posts} />
        </Shell>
      </Section>
    </Page>
  );
}
