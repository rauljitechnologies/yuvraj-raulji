import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check, Clock, GripVertical, Search, X } from 'lucide-react';
import { CASES, coverSrcSet } from '../../lib/brand';
import { CONTACT } from '../../lib/contact';
import { NAME, ROLE_TITLE } from '../../lib/identity';
import type { Technology } from '../../lib/technology';
import type { HeroPhotoName } from '../chrome/hero-photo';
import { ProjectForm } from '../forms/project-form';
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

/** Pick the problem you have, read what can be done about it. */
export function ProblemPicker({ problems }: { problems: Technology['problems'] }) {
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
              <div>
                <span aria-hidden="true">
                  <Check size={20} strokeWidth={3} />
                </span>
                <p>{p.opportunity}</p>
              </div>
            </div>
          ),
        }))}
      />
    </div>
  );
}

/* Four drawings for each platform, in the order of the outcomes in lib/technology.ts. */
const SHOPIFY: readonly ReactNode[] = [
  <div key="checkout" className="pf-ui">
    {['Guest checkout', 'Address found', 'Payment chosen'].map((t) => (
      <p key={t}>
        <Check size={16} strokeWidth={3} />
        {t}
      </p>
    ))}
    <em>Place order</em>
  </div>,
  <div key="sections" className="pf-ui">
    {['Image banner', 'Featured collection', 'Customer questions'].map((t, i) => (
      <p key={t} data-on={i === 1}>
        <GripVertical size={16} />
        {t}
      </p>
    ))}
    <em>Save</em>
  </div>,
  <div key="scripts" className="pf-ui">
    {[
      ['Theme', true],
      ['Reviews app', true],
      ['Old popup app', false],
      ['Unused tracking', false],
    ].map(([t, keep]) => (
      <p key={String(t)} data-off={!keep}>
        {keep ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}
        {t}
      </p>
    ))}
  </div>,
  <div key="search" className="pf-ui">
    <p data-field="true">
      <Search size={16} />
      plant for a dark corner
    </p>
    {['snake', 'fern'].map((k) => (
      <p key={k}>
        <img
          src={`/assets/platform/store-${k}-360.webp`}
          alt=""
          width={360}
          height={450}
          loading="lazy"
          decoding="async"
        />
        {k === 'snake' ? 'Snake plant' : 'Trailing pothos'}
      </p>
    ))}
  </div>,
];

const MAGENTO: readonly ReactNode[] = [
  <div key="speed" className="pf-ui">
    {['Full-page cache on', 'Images from the CDN', 'Slow queries fixed'].map((t) => (
      <p key={t}>
        <Check size={16} strokeWidth={3} />
        {t}
      </p>
    ))}
  </div>,
  <div key="approval" className="pf-ui">
    {['Request sent', 'Manager approved', 'Finance to approve'].map((t, i) => (
      <p key={t} data-on={i === 2}>
        {i < 2 ? <Check size={16} strokeWidth={3} /> : <Clock size={16} />}
        {t}
      </p>
    ))}
    <em>Approve</em>
  </div>,
  <div key="catalogue" className="pf-ui">
    <p data-field="true">
      <Search size={16} />
      torx bit, 25 mm
    </p>
    {[
      ['bits', 'Bit sets'],
      ['racks', 'Racking'],
    ].map(([k, name]) => (
      <p key={k}>
        <img
          src={`/assets/platform/store-${k}-360.webp`}
          alt=""
          width={360}
          height={450}
          loading="lazy"
          decoding="async"
        />
        {name}
      </p>
    ))}
  </div>,
  <div key="cost" className="pf-ui">
    {[
      ['Company accounts', true],
      ['Several stores', true],
      ['Unused extensions', false],
      ['Oversized server', false],
    ].map(([t, keep]) => (
      <p key={String(t)} data-off={!keep}>
        {keep ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}
        {t}
      </p>
    ))}
  </div>,
];

const DRAWINGS = { green: SHOPIFY, orange: MAGENTO } as const;

/** What changes, each beside a drawing of the screen it changes on. */
export function OutcomeCards({
  outcomes,
  tone,
}: {
  outcomes: Technology['outcomes'];
  tone: keyof typeof DRAWINGS;
}) {
  return (
    <ul className="pf-out">
      {outcomes.map((o, i) => (
        <li key={o.label}>
          <div aria-hidden="true">{DRAWINGS[tone][i]}</div>
          <h3>{o.label}</h3>
          <p>{o.body}</p>
          {o.context ? <p>{o.context}</p> : null}
        </li>
      ))}
    </ul>
  );
}

const STEP_PHOTOS: readonly HeroPhotoName[] = ['meeting', 'plan', 'code', 'desk', 'warehouse'];

const sentence = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

/** The process on tabs: the step, a photograph, and the whole plan on a card. */
export function ProcessTabs({ steps }: { steps: Technology['approach'] }) {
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
                  <ul>
                    {s.covers.map((c) => (
                      <li key={c}>
                        <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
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
