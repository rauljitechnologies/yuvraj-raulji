import { technologySchema, type Crumb } from '../../lib/schema';
import { serviceHref, servicesFor } from '../../lib/platform-services';
import { hireFor } from '../../lib/hire';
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
import { AiBand, aiOfferFor } from './ai-band';
import { AccordionBand, FaqBand, ReadNext } from '../chrome/home-sections';
import { MarketsNote } from '../chrome/markets-note';
import { Page } from '../chrome/page';
import { askPose, StudioPortrait } from '../chrome/portrait-frame';
import { ContactButton } from '../homepage/contact-button';
import { Lines } from '../homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../homepage/primitives';
import { AskLink } from './ask-link';
import { LOOKS } from './looks';
import { Head, ToneHero, accentLast } from './parts';
import { AiJobs, AskForm, OutcomeCards, ProblemPicker, ProcessTabs, ProjectShowcase, ProofCards } from './platform-bands';
import { StoreStage } from './store-stage';

/**
 * A platform landing page in its platform's own colour.
 *
 * The words come from lib/technology.ts. The colour, portraits, example screens
 * and drawings come from looks.ts. Buttons, header and footer stay in the
 * site's crimson on every colour.
 */

export function PlatformPage({ tech }: { tech: Technology }) {
  const look = LOOKS[tech.slug];
  const aiOffer = aiOfferFor(tech.slug);
  const hasCases = tech.cases.length > 0;
  /* Buttons that go to the form on this page, filled in. */
  const asks = Boolean(tech.aiWork);
  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: tech.label, href: techHref(tech.slug) },
  ];
  const services = servicesFor(tech.slug);
  const hire = hireFor(tech.slug);

  const work = hasCases ? (
    <Section id="work" labelledBy="work-title">
      <Shell>
        <Head id="work-title" lines={look.work} lede={tech.casesNote}>
          <Btn href="/work/" variant="ghost">
            All case studies
          </Btn>
        </Head>
        {tech.proof ? <ProofCards proof={tech.proof} /> : <ProjectShowcase ids={tech.cases} />}
      </Shell>
    </Section>
  ) : null;

  return (
    <Page
      crumbs={crumbs}
      schema={technologySchema(tech, crumbs)}
      active="Expertise"
      scope={`yr-paper pf pf--${look.tone}`}
      footerAsk={false}
    >
      <ToneHero lines={tech.h1} lede={tech.lede} photo={look.photo} note={tech.heroNote}>
        {asks ? <AskLink from="hero">{tech.cta}</AskLink> : <ContactButton>{tech.cta}</ContactButton>}
        <Btn href={hasCases ? '#work' : '/work/'} variant="ghost">
          {hasCases ? 'View relevant work' : 'See the case studies'}
        </Btn>
      </ToneHero>

      {tech.proof ? work : null}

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
          <StoreStage shop={look.shop} />
        </Shell>
      </Section>

      {tech.proof ? null : work}

      <Section id="problems" labelledBy="problems-title">
        <Shell>
          <Head
            id="problems-title"
            centre
            lines={['What is going', 'wrong?']}
            lede={`Pick the one that sounds like your ${look.yours}.`}
          />
          <ProblemPicker problems={tech.problems} />
        </Shell>
      </Section>

      <Section id="outcomes" labelledBy="outcomes-title" className="theme-band pf-deep">
        <Shell>
          <Head id="outcomes-title" lines={['What better technology', 'can change.']}>
            {asks ? (
              <AskLink from="outcomes">{tech.cta}</AskLink>
            ) : (
              <ContactButton>{tech.cta}</ContactButton>
            )}
          </Head>
          <OutcomeCards outcomes={tech.outcomes} drawings={look.drawings} />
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

      {tech.aiWork ? (
        <Section id="ai" labelledBy="ai-title">
          <Shell>
            <Head id="ai-title" lines={tech.aiWork.lines} lede={tech.aiWork.lede} />
            <AiJobs work={tech.aiWork} />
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
          {asks ? (
            <div className="pf-decide">
              <p>A good fit? Tell me about your {look.yours}. Not sure yet? Start with a written audit.</p>
              <div>
                <AskLink from="fit">{tech.cta}</AskLink>
                <Btn href="/ecommerce-audit/" variant="ghost">
                  Get a technical audit
                </Btn>
              </div>
            </div>
          ) : null}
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

      {tech.aiWork ? null : (
        <AccordionBand
          id="ai"
          lines={
            tech.slug.startsWith('ai-')
              ? ['Practical ways', 'to use it.']
              : ['Using AI with', `${tech.name}.`]
          }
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
      )}

      {hire ? (
        <Section id="hire" labelledBy="hire-title">
          <Shell>
            <div className="pf-hire">
              <StudioPortrait pose={look.hire} />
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

      {aiOffer ? <AiBand offer={aiOffer} /> : null}

      <Section id="start" labelledBy="start-title">
        <Shell>
          <AskForm
            pose={askPose(look.photo, look.hire)}
            heading={<Lines as="h2" id="start-title" lines={accentLast(tech.finalHeadline)} />}
          >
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
            <ReadNext under="next-title" links={tech.related} />
          </div>
          <PostCards slugs={tech.posts} />
        </Shell>
      </Section>
    </Page>
  );
}
