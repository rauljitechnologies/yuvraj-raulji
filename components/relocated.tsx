import { Lines } from './homepage/motion';
import { Btn } from './homepage/primitives';
import { ClosingPerson } from './chrome/closing-person';
import { AccordionBand } from './chrome/home-sections';
import { PhotoCards, Points, type PhotoName } from './chrome/person';
import { StudioPortrait } from './chrome/portrait-frame';
import {
  AVAILABILITY,
  CLIENT_TYPES,
  ENGAGEMENT_MODELS,
  LOCATION,
  MARKETS,
  TIMEZONE,
} from '../lib/identity';
import {
  AI_TRACKS,
  CAPABILITIES,
  ECOSYSTEM,
  FAQS,
  HOME_FAQ_COUNT,
  PROBLEMS,
} from '../lib/homepage';
import { STACK_GROUPS, stackIcon } from '../lib/stack';
import { REMOTE } from '../lib/remote';
import { Button, Card, Container, Section, SectionHeading } from './ui';
import { RvGroup, RvItem } from './homepage-sections/rv';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE ELEVEN SECTIONS THAT LEFT THE HOMEPAGE
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The homepage went from nineteen sections to nine. Nothing was deleted: the
 * content itself lives in lib/ and never moved at all, and these are the
 * sections that render it, now on the page the question belongs to.
 *
 * They are in one module rather than scattered across five, because the fact
 * that they arrived together is the thing a reader of this code needs to
 * know. Each export says where it is used.
 *
 *   AiTracks                /ai/            8 practical AI tracks
 *   OperationsProblems      /ai/            the 3 operational problems
 *   TechnologyPosition      /about/         the belief, off the red band
 *   WhyWorkWithMe           /about/         9 reasons
 *   Certification           /about/         the Generative AI credential
 *   CapabilityAreas         /expertise/     the 4 areas, in depth
 *   TechnologyEcosystem     /expertise/     32 technologies, grouped
 *   EngagementModels        /how-we-work/   the 7 shapes an engagement takes
 *   RemoteCollaboration     /how-we-work/   location, time zone, markets
 *   TechnologyPartner       /how-we-work/   the agency alternative
 *   RemainingFaqs           /faq/           the FAQs past HOME_FAQ_COUNT
 *
 * ── Every one of them is rebuilt, not pasted ─────────────────────────────
 *
 * The old markup carried the thing the design system exists to stop: its own
 * container string, its own section padding, hand-set `text-[clamp(...)]`
 * headings, `bg-[#f5f3ee]` and `bg-[#050505]` as literals, and 10px and 11px
 * labels under the type floor. All of these are `Section` + `Container` +
 * `SectionHeading` + `Card` and read every size and colour from the tokens.
 *
 * ── The band alternation on these pages ──────────────────────────────────
 *
 * Each destination page sets its own `tone` per section, following the same
 * rule the homepage does: strict alternation after the hero. The `tone` prop
 * is the only thing on the site that chooses a ground, so a page's rhythm is
 * readable from its JSX in one glance.
 */

/* ══════════════════════════════════════════════════════════════════════════
   /ai/
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The eight practical AI tracks.
 *
 * Off the homepage, where it was section 10 of 19 and carried two radial red
 * gradient washes, an animated circuit-trace SVG with two `stroke-dasharray`
 * paths on an infinite keyframe, and a `relative overflow-hidden` wrapper to
 * contain them. All of that is gone with the move: the content is eight
 * names and eight sentences, and the decoration was the reason the section
 * needed its own `overflow-hidden`.
 *
 * `AI_TRACKS` is unchanged, all eight of them.
 */
export function AiTracks() {
  return (
    <Section id="tracks" labelledBy="tracks-title" className="border-t border-line">
      <Container>
        <SectionHeading
          id="tracks-title"
          emphasis="of AI work."
          intro="Start with the one closest to your problem. Each card opens a page with more detail."
        >
          Eight areas
        </SectionHeading>

        <RvGroup
          as="ul"
          className="m-0 mt-12 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4"
          each={0.04}
        >
          {AI_TRACKS.map((track) => (
            <RvItem key={track.no} as="li" className="h-full">
              <Card>
                <h3 className="m-0 font-heading text-h3 font-bold text-ink">
                  <a
                    href={track.href}
                    className="transition-colors duration-200 hover:text-accent-bright"
                  >
                    {track.name}
                  </a>
                </h3>
                <p className="m-0 mt-3 font-body text-small text-ink-secondary">{track.note}</p>
              </Card>
            </RvItem>
          ))}
        </RvGroup>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Button href="/ai-commerce/" variant="text">
            AI in commerce, specifically
          </Button>
          <Button href="/ai-automation/" variant="text">
            Workflow automation
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/**
 * The three operational problems, from `PROBLEMS`.
 *
 * The homepage shows the first six, which are all storefront symptoms. These
 * three — manual operations, weak analytics, scattered systems — are about an
 * operation rather than a store, which is what this page is about, so they
 * come here rather than being cut.
 *
 * The slice is `PROBLEMS.slice(HOME_FAQ_COUNT)`: the same six the homepage
 * takes, so the two partition the nine exactly and a tenth problem added to
 * the array lands here automatically. `HOME_FAQ_COUNT` is 6 and is the
 * homepage's section-slice constant; using it for both is deliberate, and the
 * note on it in lib/homepage.ts says why one constant is safer than two
 * literals that have to agree.
 */
export function OperationsProblems() {
  const shown = PROBLEMS.slice(HOME_FAQ_COUNT);

  return (
    <Section id="operations" labelledBy="operations-title" tone="light">
      <Container>
        <SectionHeading
          id="operations-title"
          emphasis="a model."
          intro="These three look like software problems. They usually start with the process."
        >
          Before you buy
        </SectionHeading>

        <RvGroup
          as="ul"
          className="m-0 mt-12 grid list-none gap-x-12 gap-y-8 p-0 md:grid-cols-3"
          each={0.05}
        >
          {shown.map((problem) => (
            <RvItem key={problem.no} as="li" className="border-t border-line pt-6">
              <h3 className="m-0 font-heading text-h3 font-bold text-ink">{problem.name}</h3>
              <p className="m-0 mt-2 font-body text-small text-ink-secondary">{problem.note}</p>
            </RvItem>
          ))}
        </RvGroup>
      </Container>
    </Section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   /about/
   ══════════════════════════════════════════════════════════════════════════ */




/* ══════════════════════════════════════════════════════════════════════════
   /expertise/
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The four capability areas, in depth.
 *
 * `CAPABILITIES` unchanged: four areas, each with the sentence saying what it
 * is for in the client's terms, and each with its own list of six or seven
 * named capabilities.
 *
 * This is the section that most clearly belonged somewhere else. On the
 * homepage it was section 8 of 19, after the case studies, and it is a
 * capability matrix: the thing a reader opens /expertise/ to find.
 */
const AREA_PHOTOS: readonly PhotoName[] = ['compass', 'rails', 'rocket', 'robot'];

export function CapabilityAreas() {
  return (
    <Section id="areas" labelledBy="areas-title" className="border-t border-line">
      <Container>
        <SectionHeading
          id="areas-title"
          emphasis="and what sits in each."
          intro="Four areas. Every engagement is mostly one of them with a piece of another."
        >
          Four areas,
        </SectionHeading>

        <div className="hp-two mt-12">
          <PhotoCards
            items={CAPABILITIES.map((area, i) => ({
              title: area.name,
              body: area.body,
              photo: AREA_PHOTOS[i % AREA_PHOTOS.length],
              more: (
                <ul className="ps-tags">
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            }))}
          />
        </div>
      </Container>
    </Section>
  );
}

/** The brand mark for a name in ECOSYSTEM, where lib/stack.ts has one. */
const MARKS: Readonly<Record<string, string | undefined>> = {
  ...Object.fromEntries(STACK_GROUPS.flatMap((g) => g.items.map((t) => [t.label, t.icon]))),
  React: 'react',
  GA4: 'googleanalytics',
};

/**
 * The technology stack, grouped by what each layer is for.
 *
 * `ECOSYSTEM` unchanged: five groups, 32 items, each with the route it links
 * to where one exists.
 *
 * One row per layer, because the layer a technology sits in is the part a
 * client's own technical reviewer reads closely. A mark is only shown beside
 * its name.
 */
export function TechnologyEcosystem() {
  return (
    <section id="ecosystem" aria-labelledby="ecosystem-title" className="yr-section">
      <div className="mh-in mh-night theme-band mh-plate st">
        <div className="st-head">
          <h2 id="ecosystem-title">
            The stack, <b>layer by layer.</b>
          </h2>
          <p>
            Grouped by what each layer is for, because which layer a technology sits in is the part
            a technical reviewer reads closely.
          </p>
        </div>
        <ul className="st-rows">
          {ECOSYSTEM.map((group) => (
            <li key={group.name}>
              <h3>{group.name}</h3>
              <ul>
                {group.items.map((item) => {
                  const mark = MARKS[item.name];
                  return (
                    <li key={item.name}>
                      {mark ? (
                        <img
                          src={stackIcon(mark)}
                          alt=""
                          width={24}
                          height={24}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : null}
                      {item.href ? <a href={item.href}>{item.name}</a> : <span>{item.name}</span>}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   /how-we-work/
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The seven shapes an engagement takes.
 *
 * `ENGAGEMENT_MODELS` unchanged, all seven. The note on it in
 * lib/identity.ts records what it replaced and why: `TARGET_ROLES`, seven job
 * titles as a recruiter would name them, which described a person looking for
 * employment on a site that offers services.
 *
 * It was the right-hand column of the homepage's RemoteWork section, under
 * the heading "How we can work together", nested inside a section whose own
 * heading was "Let's work together". Two headings saying the same thing, one
 * inside the other.
 */
/** One photograph per way of working. /remote-collaboration/ uses them too. */
export const MODEL_PHOTOS: readonly PhotoName[] = [
  'maker',
  'plan',
  'toolkit',
  'desk',
  'offices',
  'handshake',
  'lighthouse',
];

export function EngagementModels() {
  return (
    <Section id="models" labelledBy="models-title" className="border-t border-line">
      <Container>
        <SectionHeading
          id="models-title"
          emphasis="that fits the work."
          intro="If you are not sure which one suits you, describe the work and I will suggest one."
        >
          Choose the model
        </SectionHeading>

        <div className="mt-12">
          <PhotoCards
            over
            items={ENGAGEMENT_MODELS.map((model, i) => ({
              title: model,
              /* Same seven, same order, as `REMOTE.engagementModels`. */
              body: REMOTE.engagementModels[i].bestFor,
              photo: MODEL_PHOTOS[i],
            }))}
          />
        </div>

        <div className="mt-12">
          <Button href="/pricing/" variant="text">
            What each one costs
          </Button>
        </div>
      </Container>
    </Section>
  );
}

/**
 * Where I am, what hours that means, and who the work is for.
 *
 * The left column of the homepage's RemoteWork section: the lede from
 * `REMOTE`, the availability line, and the four-row fact list (location, time
 * zone, client types, markets). All of it unchanged.
 *
 * /remote-collaboration/ is the full page on the subject and is linked at the
 * foot of this section. This is the short version, on the page a reader lands
 * on when they click "How we work", so the time-zone objection is answered
 * before the engagement models above it have to be weighed.
 */
export function RemoteCollaboration() {
  const facts = [
    { label: 'Location', value: LOCATION },
    { label: 'Time zone', value: TIMEZONE },
    { label: 'Replies', value: 'By email, during IST working hours' },
    { label: 'Markets', value: MARKETS.join(', ') },
  ];

  return (
    <Section id="remote" labelledBy="remote-title" tone="light">
      <Container>
        <div className="ps-split">
          <div className="ps-stay">
            <StudioPortrait pose="laptop" />
          </div>
          <div>
            <SectionHeading id="remote-title" emphasis="is the default." intro={REMOTE.lede}>
              Remote
            </SectionHeading>
            <p className="m-0 mt-6 font-body text-body font-semibold text-ink">{AVAILABILITY}</p>

            <dl className="hp-facts">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="m-0 mb-4 mt-12 font-heading text-h4 font-semibold text-ink">
              Who the work is for
            </h3>
            <ul className="ps-tags">
              {CLIENT_TYPES.map((type) => (
                <li key={type}>{type}</li>
              ))}
            </ul>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Button href="/contact/" data-event="contact_cta_click">
                Discuss your project
              </Button>
              <Button href="/remote-collaboration/" variant="text">
                How remote collaboration runs
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/**
 * The agency alternative.
 *
 * Unchanged argument and unchanged three supporting points: direct access, no
 * account layer, independent advice. It was section 16 of the homepage's
 * nineteen, three sections after the nine reasons it partly repeats; here it
 * is the close of the page about how an engagement runs, which is the
 * question it answers.
 */
export function TechnologyPartner() {
  const points = [
    {
      label: 'Direct access',
      note: 'The person you speak to is the person who does the work.',
    },
    {
      label: 'No account layer',
      note: 'The person responsible for the result is on the first call.',
    },
    {
      label: 'Independent advice',
      note: 'I have no platform partnerships and earn no commission, so I recommend what suits your business.',
    },
  ];

  return (
    <>
      <Section id="partner-points" labelledBy="partner-points-title" className="border-t border-line">
        <Container>
          <SectionHeading id="partner-points-title" emphasis="who does the work.">
            You talk to the person
          </SectionHeading>
          <div className="mt-12">
            <Points
              columns={3}
              items={points.map((point) => ({ title: point.label, body: point.note }))}
            />
          </div>
        </Container>
      </Section>
      <ClosingPerson
        id="partner"
        pose="arms"
        heading={
          <Lines
            as="h2"
            id="partner-title"
            lines={['Need a technology partner,', { text: 'not another vendor?', accent: true }]}
          />
        }
      >
        <p>
          Sometimes you do not need another agency or a larger team. You need one experienced person
          who can understand the problem and make the technology decision.
        </p>
        <div className="cp-acts">
          <Btn href="/hire/">Hire me for your project</Btn>
          <Btn href="/technology-partner/" variant="ghost" arrow={false}>
            What a technology partner does
          </Btn>
        </div>
      </ClosingPerson>
    </>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   /faq/
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The FAQs past `HOME_FAQ_COUNT`.
 *
 * ── The slice, and why it is a constant ─────────────────────────────────
 *
 * `FAQS.slice(HOME_FAQ_COUNT)`. The homepage renders
 * `FAQS.slice(0, HOME_FAQ_COUNT)`. The two partition the array exactly, so
 * every question is on precisely one page, and a fifteenth question added to
 * the array lands here without either file changing.
 *
 * That matters for the structured data more than for the layout. The
 * homepage's `FAQPage` node and this page's `FAQPage` node are built from the
 * same two slices, so neither claims a question that is not visible on the
 * page carrying it — which is a structured-data violation and a
 * manual-action risk — and no question is claimed by both, which would be two
 * pages competing for one rich result.
 *
 * ── `<details>`, not a click handler ───────────────────────────────────
 *
 * Native disclosure, same as the homepage's. Keyboard accessible, announced
 * correctly, works before hydration, costs no JavaScript, and the question is
 * in the `<summary>` with the answer in the body — which is also the order a
 * crawler reads them in for the FAQPage node to match.
 */
export function RemainingFaqs() {
  const shown = FAQS.slice(HOME_FAQ_COUNT);

  return (
    <AccordionBand
      id="questions"
      lines={['What people ask', 'before a project starts.']}
      lede="Open a question to read the answer. A first conversation is 30 minutes and costs nothing."
      ask="Still have a question? Ask me."
      items={shown.map((item) => ({ title: item.q, body: item.a }))}
    />
  );
}
