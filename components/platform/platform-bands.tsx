import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check, Clock, GripVertical, Search, X } from 'lucide-react';
import { CASES, coverSrcSet } from '../../lib/brand';
import { CONTACT } from '../../lib/contact';
import { NAME, ROLE_TITLE } from '../../lib/identity';
import type { Technology } from '../../lib/technology';
import type { HeroPhotoName } from '../chrome/hero-photo';
import { ProjectForm } from '../forms/project-form';
import { AskLink } from './ask-link';
import { PhotoTabs } from '../homepage-sections/photo-tabs';

/**
 * The sections of the platform pages. Styles in app/platform.css.
 *
 * Every word comes from lib/technology.ts and lib/brand.ts. The interface
 * drawings show the thing the text beside them describes and carry no figures.
 */

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

/** Real projects, one tab each: the store, then what was needed and chosen. */
export function ProjectShowcase({ ids }: { ids: readonly string[] }) {
  const cases = ids
    .map((id) => CASES.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  if (!cases.length) return null;
  return (
    <div className="pf-show">
      <PhotoTabs
        id="project"
        label="Projects"
        look="pills"
        tabs={cases.map((c) => ({
          key: c.id,
          tab: c.name,
          panel: (
            <article className="pf-case">
              <div className="pf-case-top">
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.summary}</p>
                  <ul className="pf-chips">
                    {c.technology.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <Link href={`/work/${c.id}/`} className="pf-go">
                    Read the case study
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
                <img
                  src={c.img}
                  srcSet={coverSrcSet(c.img)}
                  sizes="(max-width: 899px) 92vw, 720px"
                  alt={c.alt}
                  width={c.imgW}
                  height={c.imgH}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <dl>
                <div>
                  <dt>What they needed</dt>
                  <dd>{c.challenge}</dd>
                </div>
                <div>
                  <dt>What we chose</dt>
                  <dd>{c.approach}</dd>
                </div>
                <div>
                  <dt>What I did</dt>
                  <dd>{c.role}</dd>
                </div>
              </dl>
            </article>
          ),
        }))}
      />
    </div>
  );
}

/** Finished builds side by side: the picture, what I did, where to read more. */
export function ProofCards({ proof }: { proof: NonNullable<Technology['proof']> }) {
  return (
    <>
      <ul className="pf-proof">
        {proof.items.map((p) => {
          const c = CASES.find((x) => x.id === p.caseId);
          const link = p.link ?? { href: `/work/${p.caseId}/`, label: 'Read the case study' };
          return (
            <li key={p.title}>
              <img
                src={c ? c.img : '/assets/hero/warehouse-800.webp'}
                srcSet={c ? coverSrcSet(c.img) : undefined}
                sizes="(max-width: 899px) 92vw, 420px"
                alt={c ? c.alt : ''}
                width={c ? c.imgW : 800}
                height={c ? c.imgH : 450}
                loading="lazy"
                decoding="async"
              />
              <div>
                <h3>{p.title}</h3>
                <b>{p.platform}</b>
                <p>{p.body}</p>
                <Link href={link.href} className="pf-go">
                  {link.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="pf-proof-note">{proof.note}</p>
    </>
  );
}

const AI_SERVICE = 'AI and automation';

/** Jobs for AI, one card each, with the first call as the last card. */
export function AiJobs({ work }: { work: NonNullable<Technology['aiWork']> }) {
  const { offer, example } = work;
  return (
    <>
      <ul className="pf-jobs">
        {work.items.map((j) => (
          <li key={j.title}>
            <h3>{j.title}</h3>
            <p>{j.problem}</p>
            <p>{j.solution}</p>
            <dl>
              <div>
                <dt>Tools</dt>
                <dd>{j.stack.join(', ')}</dd>
              </div>
              <div>
                <dt>What we measure</dt>
                <dd>{j.kpi}</dd>
              </div>
            </dl>
            <AskLink from="ai-card" variant="ghost" ask={{ service: AI_SERVICE, message: j.ask.message }}>
              {j.ask.label}
            </AskLink>
            <Link href={j.more.href} className="pf-go">
              {j.more.label}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
        <li data-offer="true">
          <h3>{offer.title}</h3>
          <p>{offer.body}</p>
          <p>{offer.price}</p>
          <AskLink from="ai-offer" ask={{ service: AI_SERVICE, message: offer.ask.message }}>
            {offer.ask.label}
          </AskLink>
        </li>
      </ul>

      <div className="pf-draft">
        <div>
          <h3>{example.title}</h3>
          <p>{example.note}</p>
        </div>
        <ul>
          <li>
            <h4>{example.from ?? 'Product facts'}</h4>
            <p>{example.facts.join(', ')}.</p>
          </li>
          <li>
            <h4>AI draft</h4>
            <p>
              {example.draft} <del>{example.wrong}</del>
            </p>
          </li>
          <li>
            <h4>Approved by a person</h4>
            <p>{example.final}</p>
          </li>
        </ul>
        <p>{example.why}</p>
      </div>
      <p className="pf-proof-note">{work.note}</p>
    </>
  );
}

/** Pick the problem you have, read what can be done about it. */
export function ProblemPicker({
  problems,
  photo,
}: {
  problems: readonly {
    symptom: string;
    body: string;
    opportunity?: string;
    ask?: { label: string; service: string; message: string };
  }[];
  /** Stands beside a problem that has no answer of its own. */
  photo?: HeroPhotoName;
}) {
  return (
    <div className="pf-pick">
      <PhotoTabs
        id="problem"
        label="Problems"
        tabs={problems.map((p) => ({
          key: slug(p.symptom),
          tab: p.symptom,
          panel: (
            <div className="pf-answer">
              <div>
                <h3>{p.symptom}</h3>
                <p>{p.body}</p>
              </div>
              {p.opportunity ? (
                <div>
                  <span aria-hidden="true">
                    <Check size={20} strokeWidth={3} />
                  </span>
                  <p>{p.opportunity}</p>
                  {p.ask ? (
                    <AskLink from="problem" ask={{ service: p.ask.service, message: p.ask.message }}>
                      {p.ask.label}
                    </AskLink>
                  ) : null}
                </div>
              ) : photo ? (
                <img
                  src={`/assets/hero/${photo}-800.webp`}
                  srcSet={`/assets/hero/${photo}-800.webp 800w, /assets/hero/${photo}-1600.webp 1600w`}
                  sizes="(max-width: 899px) 92vw, 700px"
                  alt=""
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
              ) : null}
            </div>
          ),
        }))}
      />
    </div>
  );
}

type RowState = 'done' | 'off' | 'wait' | 'move' | 'move-on' | 'pic';

/** A small interface: rows, with an optional search field and button. */
export type Drawing = {
  search?: string;
  /** Text, state (done when left out) and, for `pic`, the photograph's key. */
  rows: readonly (readonly [string, RowState?, string?])[];
  action?: string;
};

function RowIcon({ state, pic }: { state: RowState; pic?: string }) {
  if (state === 'pic') {
    return (
      <img
        src={`/assets/platform/store-${pic}-360.webp`}
        alt=""
        width={360}
        height={450}
        loading="lazy"
        decoding="async"
      />
    );
  }
  if (state === 'off') return <X size={16} strokeWidth={3} />;
  if (state === 'wait') return <Clock size={16} />;
  if (state === 'done') return <Check size={16} strokeWidth={3} />;
  return <GripVertical size={16} />;
}

/** What changes, each beside a drawing of the screen it changes on. */
export function OutcomeCards({
  outcomes,
  drawings,
}: {
  outcomes: Technology['outcomes'];
  drawings: readonly Drawing[];
}) {
  return (
    <ul className="pf-out" data-n={outcomes.length}>
      {outcomes.map((o, i) => (
        <li key={o.label}>
          <div aria-hidden="true">
            <div className="pf-ui">
              {drawings[i].search ? (
                <p data-field="true">
                  <Search size={16} />
                  {drawings[i].search}
                </p>
              ) : null}
              {drawings[i].rows.map(([text, state = 'done', pic]) => (
                <p key={text} data-on={state === 'move-on' || state === 'wait'} data-off={state === 'off'}>
                  <RowIcon state={state} pic={pic} />
                  {text}
                </p>
              ))}
              {drawings[i].action ? <em>{drawings[i].action}</em> : null}
            </div>
          </div>
          <h3>{o.label}</h3>
          <p>{o.body}</p>
          {o.context ? <p>{o.context}</p> : null}
        </li>
      ))}
    </ul>
  );
}

const STEP_PHOTOS: readonly HeroPhotoName[] = ['meeting', 'plan', 'code', 'desk', 'warehouse'];

const NAMES = new Set(['I', 'Magento', 'Shopify', 'Mixpanel', 'Google', 'Adobe', 'Varnish', 'Redis']);

/** Title Case to sentence case. Names and abbreviations keep their capitals. */
const sentence = (s: string) =>
  s.replace(/ [A-Z][a-z]*(?=[ ,-]|$)/g, (w) => (NAMES.has(w.slice(1)) ? w : w.toLowerCase()));

/** The process on tabs: the step, a photograph, and the whole plan on a card. */
export function ProcessTabs({
  steps,
}: {
  steps: readonly { title: string; body: string; covers?: readonly string[] }[];
}) {
  return (
    <div className="pf-steps">
      <PhotoTabs
        id="step"
        label="Steps of a project"
        tabs={steps.map((s, i) => {
          const photo = STEP_PHOTOS[i % STEP_PHOTOS.length];
          return {
            key: slug(s.title),
            tab: sentence(s.title),
            panel: (
              <div className="pf-step">
                <div>
                  <h3>{sentence(s.title)}</h3>
                  <p>{s.body}</p>
                  {s.covers ? (
                    <ul>
                      {s.covers.map((c) => (
                        <li key={c}>
                          <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <div className="pf-step-photo" aria-hidden="true">
                  <img
                    src={`/assets/hero/${photo}-800.webp`}
                    srcSet={`/assets/hero/${photo}-800.webp 800w, /assets/hero/${photo}-1600.webp 1600w`}
                    sizes="(max-width: 899px) 92vw, 820px"
                    alt=""
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <b>Your project</b>
                    {steps.map((x, n) => (
                      <p key={x.title} data-state={n < i ? 'done' : n === i ? 'now' : 'next'}>
                        {sentence(x.title)}
                        <span>{n < i ? 'Done' : n === i ? 'Now' : 'Next'}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ),
          };
        })}
      />
    </div>
  );
}

/** The ask: Yuvraj on the page's colour, and the site's one form beside them. */
export function AskForm({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <div className="pf-ask">
      <div className="pf-ask-say theme-band">
        {heading}
        {children}
        <p className="pf-ask-links">
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener">
            WhatsApp me
          </a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
        <img
          src="/assets/home/me/arms-900.webp"
          srcSet="/assets/home/me/arms-480.webp 480w, /assets/home/me/arms-900.webp 900w"
          sizes="(max-width: 899px) 60vw, 380px"
          alt={`${NAME}, ${ROLE_TITLE}`}
          width={900}
          height={1289}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="pf-ask-form">
        <ProjectForm tone="dark" id="platform-project-form" source="platform-page" />
      </div>
    </div>
  );
}
