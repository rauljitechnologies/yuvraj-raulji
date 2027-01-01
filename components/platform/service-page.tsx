import { platformServiceSchema, type Crumb } from '../../lib/schema';
import { serviceHref, servicesFor, type PlatformService } from '../../lib/platform-services';
import { TECHNOLOGIES_BY_SLUG, techHref } from '../../lib/technology';
import { askPose } from '../chrome/portrait-frame';
import { TECH_PHOTOS, heroPhotoFor } from '../chrome/hero-photo';
import { CapabilityTabs, PostCards } from '../chrome/bands';
import { AiBand, aiOfferFor } from './ai-band';
import { FaqBand, ReadNext } from '../chrome/home-sections';
import { MarketsNote } from '../chrome/markets-note';
import { Page } from '../chrome/page';
import { ContactButton } from '../homepage/contact-button';
import { Lines } from '../homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../homepage/primitives';
import { AnswerBand, Boundary, Head, ToneHero, WordCards, accentLast, halves } from './parts';
import { AskForm, ProblemPicker, ProcessTabs, ProjectShowcase } from './platform-bands';
import { platformServiceLook } from './service-looks';

/**
 * A service under a platform, such as /magento/consulting/, in the platform's
 * colour. The words come from lib/services/.
 *
 * The boundary is visible copy with a real link on purpose. Migration and
 * upgrade are the same word to most buyers, and two pages that never say where
 * one ends get treated as one page by a search engine.
 */
export function ServicePage({ service }: { service: PlatformService }) {
  const platform = TECHNOLOGIES_BY_SLUG[service.platform];
  const aiOffer = aiOfferFor(service.platform);
  const path = serviceHref(service.platform, service.slug);
  const look = platformServiceLook(
    service.platform,
    servicesFor(service.platform).findIndex((s) => s.slug === service.slug),
  );
  /* The label mid-sentence: a product name keeps its capital, "headless" does not. */
  const name = service.label.replace(/^Headless/, 'headless');

  const crumbs: Crumb[] = [
    { name: 'Home', href: '/' },
    { name: platform.label, href: techHref(service.platform) },
    { name: service.label, href: path },
  ];

  return (
    <Page
      crumbs={crumbs}
      schema={platformServiceSchema(service, crumbs)}
      active="Expertise"
      scope={`yr-paper pf pf--${look.tone}`}
      footerAsk={false}
    >
      <ToneHero lines={service.h1} lede={service.lede} photo={look.photo}>
        <ContactButton>{service.cta}</ContactButton>
        <Btn href="#approach" variant="ghost">
          How the work runs
        </Btn>
      </ToneHero>

      <AnswerBand
        lines={halves(service.quickAnswer.question)}
        answer={service.quickAnswer.answer}
        title="It suits"
      >
        {service.quickAnswer.bestFor.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </AnswerBand>

      <Section id="problems" labelledBy="problems-title">
        <Shell>
          <Head
            id="problems-title"
            centre
            lines={['When you need', `${name}.`]}
            lede="Pick the one that sounds like yours."
          />
          <ProblemPicker
            problems={service.problems.map((p) => ({ symptom: p.symptom, body: p.impact }))}
            photo={heroPhotoFor(service.slug, TECH_PHOTOS[service.platform])}
          />
        </Shell>
      </Section>

      <Section id="scope" labelledBy="scope-title">
        <Shell>
          <Head id="scope-title" centre lines={['What the work', 'covers.']} />
          <CapabilityTabs name={service.label} groups={service.capabilities} />
          {service.boundary ? <Boundary {...service.boundary} /> : null}
        </Shell>
      </Section>

      <Section id="approach" labelledBy="approach-title">
        <Shell>
          <Head
            id="approach-title"
            centre
            lines={['How I handle', `${name}.`]}
            lede="You deal with me at every step. If a step shows the work is not worth doing, I tell you then."
          />
          <ProcessTabs steps={service.approach} />
        </Shell>
      </Section>

      <Section id="outcomes" labelledBy="outcomes-title" className="theme-band pf-deep">
        <Shell>
          <Head id="outcomes-title" lines={['What changes,', 'and what does not.']}>
            <ContactButton>{service.cta}</ContactButton>
          </Head>
          <WordCards
            items={service.outcomes.map((o) => ({
              title: o.label,
              body: o.body,
              metric: o.metric,
              context: o.context,
            }))}
          />
          <p className="pf-note">{service.outcomesNote}</p>
        </Shell>
      </Section>

      {service.cases.length ? (
        <Section id="work" labelledBy="work-title">
          <Shell>
            <Head id="work-title" lines={['Related', 'work.']} lede={service.casesNote}>
              <Btn href="/work/" variant="ghost">
                All case studies
              </Btn>
            </Head>
            <ProjectShowcase ids={service.cases} />
          </Shell>
        </Section>
      ) : null}

      <FaqBand about={name} faqs={service.faqs} />

      {aiOffer ? <AiBand offer={aiOffer} /> : null}

      <Section id="start" labelledBy="start-title">
        <Shell>
          <AskForm
            pose={askPose(look.photo)}
            heading={<Lines as="h2" id="start-title" lines={accentLast(service.finalHeadline)} />}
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
          <Head id="next-title" lines={['More on', 'this subject.']}>
            <Btn href={techHref(service.platform)} variant="ghost">
              {platform.label} overview
            </Btn>
          </Head>
          <div className="pf-next">
            <div>
              <p>
                If you want the current state checked and written down first, start with an{' '}
                <InlineLink href="/ecommerce-audit/">eCommerce technical audit</InlineLink>.
              </p>
              <MarketsNote />
            </div>
            <ReadNext under="next-title" links={service.related} />
          </div>
          <PostCards slugs={service.posts} />
        </Shell>
      </Section>
    </Page>
  );
}
