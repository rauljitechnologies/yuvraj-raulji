import {
  ABOUT_ENTITY,
  ABOUT_HERO,
  BELIEFS,
  BELIEFS_INTRO,
  FOCUS,
  FOCUS_INTRO,
  JOURNEY,
  PERSONAL,
  PROCESS,
  PROCESS_INTRO,
} from '../../lib/about';
import { CERTS } from '../../lib/certifications';
import { WHY_WORK_WITH_ME } from '../../lib/homepage';
import { ProcessBand } from '../chrome/bands';
import {
  Photo,
  PhotoCards,
  Points,
  SubjectTiles,
  YearList,
  type PhotoName,
} from '../chrome/person';
import { StudioPortrait } from '../chrome/portrait-frame';
import { ContactButton } from '../homepage/contact-button';
import { Lines, Rise } from '../homepage/motion';
import { Btn, InlineLink, Section, Shell } from '../homepage/primitives';

/**
 * The sections of /about/, in the order the page renders them.
 *
 * The copy is lib/about.ts, lib/brand.ts and lib/homepage.ts unchanged. Each
 * photograph is matched by position to the entry it sits beside.
 */

const FACT_PHOTOS: readonly PhotoName[] = ['plan', 'shop', 'home:web', 'compass'];
const ERA_PHOTOS: readonly PhotoName[] = [
  'desk', 'home:store', 'toolkit', 'home:commerce', 'cables', 'towers', 'home:ai',
];
const BELIEF_PHOTOS: readonly PhotoName[] = [
  'home:growth', 'meeting', 'home:convert', 'home:systems', 'mountains',
];
const PERSONAL_PHOTOS: readonly PhotoName[] = ['desk', 'bricks', 'home:manual'];

const LEDE = 'm-0 mt-6 max-w-[52ch] font-body text-body text-ink-secondary';

export function Opening() {
  return (
    <Section id="opening" labelledBy="opening-title">
      <Shell>
        <div className="mb-grid grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
          <div>
            <Lines as="h2" id="opening-title" lines={ABOUT_ENTITY.headline} />
            <p className={LEDE}>{ABOUT_HERO.record}</p>
          </div>
          <Rise delay={0.1}>
            <p className="m-0 max-w-[46ch] font-heading text-h4 font-medium leading-[1.5] text-ink">
              {ABOUT_ENTITY.definition}
            </p>
          </Rise>
        </div>
        <PhotoCards
          items={ABOUT_ENTITY.facts.map((f, i) => ({
            title: f.label,
            body: f.value,
            photo: FACT_PHOTOS[i],
            link: { href: f.href, label: f.link },
          }))}
        />
      </Shell>
    </Section>
  );
}

export function Journey() {
  return (
    <Section id="journey" labelledBy="journey-title">
      <Shell>
        <div className="ps-split">
          <div className="ps-stay">
            <Lines as="h2" id="journey-title" lines={JOURNEY.headline} />
            <p className={LEDE}>{JOURNEY.body}</p>
            <p className="m-0 mt-8">
              <InlineLink href="/experience/" lead>
                The full employment record, role by role
              </InlineLink>
            </p>
          </div>
          <YearList
            items={JOURNEY.eras.map((era, i) => ({
              year: era.year,
              title: era.title,
              body: era.body,
              note: era.shift,
              tags: [...era.note.split(' · '), ...(era.metrics ?? [])],
              photo: ERA_PHOTOS[i % ERA_PHOTOS.length],
            }))}
          />
        </div>
      </Shell>
    </Section>
  );
}

export function Beliefs() {
  return (
    <Section id="beliefs" labelledBy="beliefs-title">
      <Shell>
        <div className="mb-grid">
          <Lines as="h2" id="beliefs-title" lines={BELIEFS_INTRO.headline} />
        </div>
        <PhotoCards
          over
          items={BELIEFS.map((b, i) => ({
            title: b.claim,
            body: b.because,
            photo: BELIEF_PHOTOS[i % BELIEF_PHOTOS.length],
          }))}
        />
      </Shell>
    </Section>
  );
}

export function Process() {
  return (
    <Section id="process" labelledBy="process-title">
      <Shell>
        <ProcessBand
          heading={<Lines as="h2" id="process-title" lines={PROCESS_INTRO.headline} />}
          lede={PROCESS_INTRO.body}
          photo="plan"
          steps={PROCESS.map((s) => ({ title: `${s.verb} ${s.object}`, body: s.body }))}
        />
      </Shell>
    </Section>
  );
}

export function Focus() {
  return (
    <Section id="focus" labelledBy="focus-title" className="theme-band yr-night">
      <Shell>
        <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
          <Lines as="h2" id="focus-title" lines={FOCUS_INTRO.headline} />
          <p className="m-0 max-w-[44ch] font-body text-body text-ink-secondary">
            {FOCUS_INTRO.body}
          </p>
        </div>
        <SubjectTiles
          items={FOCUS.map((f) => ({ href: f.href, title: f.label, body: f.body }))}
        >
          <p>Working on one of these?</p>
          <ContactButton variant="primary">Tell me about it</ContactButton>
        </SubjectTiles>
      </Shell>
    </Section>
  );
}

export function Why() {
  return (
    <Section id="why-me" labelledBy="why-me-title">
      <Shell>
        <div className="ps-split">
          <div className="ps-stay">
            <StudioPortrait />
          </div>
          <div>
            <Lines as="h2" id="why-me-title" lines={['The reasons', 'behind the position.']} />
            <p className={LEDE}>Nine reasons, with the facts behind each one.</p>
            <Points items={WHY_WORK_WITH_ME.map((r) => ({ title: r.name, body: r.body }))} />
          </div>
        </div>
      </Shell>
    </Section>
  );
}

export function Position() {
  return (
    <Section id="position" labelledBy="position-title" className="theme-band ps-statement">
      <Photo name="mountains" sizes="100vw" />
      <Shell>
        <Lines
          as="h2"
          id="position-title"
          lines={['Technology decisions should', 'make business sense.']}
        />
        <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2">
          <p className="m-0 max-w-[34ch] font-heading text-h3 font-medium text-ink">
            Technology is not valuable simply because it is new.
          </p>
          <div>
            <p className="m-0 max-w-[58ch] font-body text-body text-ink-secondary">
              The right technology should improve performance, reduce friction, simplify
              operations, improve customer experience and create measurable business value. Every
              recommendation is judged against that, which is also why some of the advice is to
              leave a system alone.
            </p>
            <div className="mt-8">
              <Btn href="/hire/">Work with me on one decision</Btn>
            </div>
          </div>
        </div>
      </Shell>
    </Section>
  );
}

export function Certification() {
  const f = CERTS.feature;
  return (
    <Section id="certification" labelledBy="certification-title">
      <Shell>
        <div className="ps-split">
          <div className="ps-stay ps-framed">
            <Photo name="home:software" sizes="(max-width: 1023px) 92vw, 520px" />
            <p>{f.completed}</p>
          </div>
          <div>
            <Lines as="h2" id="certification-title" lines={['Generative AI', 'Certification.']} />
            <p className={LEDE}>{f.body}</p>
            <Points items={f.topics.map((t) => ({ title: t.name, body: t.body }))} />
            <p className="m-0 mt-8">
              <InlineLink href="/certifications/" lead>
                The full credential record
              </InlineLink>
            </p>
          </div>
        </div>
      </Shell>
    </Section>
  );
}

export function Personal() {
  return (
    <Section id="personal" labelledBy="personal-title">
      <Shell>
        <div className="mb-grid flex flex-wrap items-end justify-between gap-8">
          <Lines as="h2" id="personal-title" lines={PERSONAL.headline} />
          <p className="m-0 max-w-[48ch] font-body text-body text-ink-secondary">{PERSONAL.body}</p>
        </div>
        <PhotoCards
          items={PERSONAL.facets.map((f, i) => ({
            title: f.label,
            body: f.body,
            photo: PERSONAL_PHOTOS[i],
          }))}
        />
      </Shell>
    </Section>
  );
}
