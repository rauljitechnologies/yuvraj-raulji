import { AskMe } from '../homepage-sections/personal';
import { HeroCard } from './hero-brief';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { PROJECTS } from '../../lib/homepage';
import { ProcessBand } from './bands';

/**
 * The homepage's sections, for inner pages.
 *
 * Every class here is an `mh-` class from app/mh.css, so the comparison panel,
 * the rail, the work cards and the accordion are the homepage's own and change
 * with it. Only the content and the headings differ from page to page. The
 * service, platform and technology templates all render from this file.
 */

/** The homepage's h2: the last line takes the italic serif accent. */
export function HomeHeading({ id, lines }: { id: string; lines: readonly string[] }) {
  return (
    <h2 id={id} className="mh-h2">
      {lines.slice(0, -1).join(' ')} <span className="mh-em">{lines[lines.length - 1]}</span>
    </h2>
  );
}

/** The definition an answer engine lifts, beside the hero. */
export function AnswerPanel({
  question,
  answer,
  tags,
}: {
  question: string;
  answer: string;
  /** What the page covers, named by its own sections. */
  tags?: readonly string[];
}) {
  return <HeroCard heading title={question} body={<p>{answer}</p>} tags={tags} />;
}

function PanelIcon({ d }: { d: string }) {
  return (
    <span aria-hidden="true" className="mh-pb-i">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
      </svg>
    </span>
  );
}

export interface CompareRow {
  title?: string;
  body: string;
}

function CompareColumn({
  tone,
  tag,
  rows,
}: {
  tone: 'now' | 'after';
  tag: string;
  rows: readonly CompareRow[];
}) {
  return (
    <div className={`mh-pb-col mh-pb-${tone}`}>
      <div className="mh-pb-top">
        <span className="mh-pb-tag">{tag}</span>
      </div>
      <ul>
        {rows.map((r) => (
          <li key={r.title ?? r.body}>
            <PanelIcon d={tone === 'now' ? 'm7 7 10 10M17 7 7 17' : 'm6.4 12.4 3.8 3.8L17.6 8'} />
            <div>
              {r.title ? <h3>{r.title}</h3> : null}
              <p>{r.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Problems on the left, what gets done about them on the right. */
export function Compare({
  lines,
  before,
  after,
  beforeTag = 'What you may be seeing',
  afterTag = 'What I do about it',
}: {
  lines: readonly string[];
  before: readonly CompareRow[];
  after: readonly CompareRow[];
  beforeTag?: string;
  afterTag?: string;
}) {
  return (
    <section id="problems" className="mh-sec mh-pb yr-rv" aria-labelledby="problems-title">
      <div className="mh-in">
        <div className="mh-pb-head">
          <HomeHeading id="problems-title" lines={lines} />
        </div>
        <div className="mh-pb-card">
          <CompareColumn tone="now" tag={beforeTag} rows={before} />
          <span className="mh-pb-turn" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h13" />
              <path d="m12.5 6.2 6 5.8-6 5.8" />
            </svg>
          </span>
          <CompareColumn tone="after" tag={afterTag} rows={after} />
        </div>
      </div>
    </section>
  );
}

/** The process, beside a photograph. */
export function StepRail({
  lines,
  steps,
  lede = 'You deal with me at every step. If a step shows the work is not worth doing, I tell you then.',
}: {
  lines: readonly string[];
  steps: readonly { title: string; body: string }[];
  lede?: string;
}) {
  return (
    <section id="approach" className="mh-sec yr-rv" aria-labelledby="approach-title">
      <div className="mh-in">
        <ProcessBand
          heading={<HomeHeading id="approach-title" lines={lines} />}
          lede={lede}
          photo="plan"
          steps={steps}
        />
      </div>
    </section>
  );
}

/**
 * Work cards for the given case ids. An id with no published build is dropped,
 * and a page with none renders no section rather than borrowing another's.
 */
export function WorkCards({ ids, note }: { ids: readonly string[]; note?: string }) {
  const cases = ids
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  if (!cases.length) return null;
  return (
    <section id="work" className="mh-sec mh-sec--tight yr-rv" aria-labelledby="work-title">
      <div className="mh-in">
        <div className="mh-head mh-wk-head">
          <div className="mh-head-stack">
            <HomeHeading id="work-title" lines={['Related', 'work.']} />
          </div>
          {note ? <p className="mh-lead">{note}</p> : null}
        </div>
        <div className="bd-builds">
          <ul className="bd-grid" data-n={cases.length}>
            {cases.map((p) => (
              <li key={p.id}>
                <Link href={`/work/${p.id}/`} className="bd-build">
                  {p.cover ? (
                    <Image
                      src={p.cover}
                      alt=""
                      width={1280}
                      height={800}
                      sizes="(max-width: 767px) 92vw, 640px"
                      loading="lazy"
                    />
                  ) : null}
                  <span>
                    <i>{p.industry}</i>
                    <b>{p.name}</b>
                    <span>{p.stack}</span>
                    <i>My part: {p.role}</i>
                    <em>Read the case study</em>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The two-column accordion band the homepage's FAQ uses. */
export function AccordionBand({
  id,
  lines,
  lede,
  items,
  ask,
}: {
  id: string;
  lines: readonly string[];
  lede: string;
  items: readonly { title: string; body: ReactNode }[];
  /** On a list of questions: Yuvraj, and a way to ask one that is missing. */
  ask?: string;
}) {
  return (
    <section id={id} className="mh-sec mh-fq yr-rv" aria-labelledby={`${id}-title`}>
      <div className="mh-fq-in">
        <div className="mh-fq-l">
          <HomeHeading id={`${id}-title`} lines={lines} />
          <p className="mh-lead">{lede}</p>
          {ask ? <AskMe line={ask} /> : null}
        </div>
        <div className="mh-fq-r">
          {items.map((f) => (
            <details key={f.title}>
              <summary>
                <span className="mh-fq-q">{f.title}</span>
                <span aria-hidden="true" className="mh-fq-sign">
                  +
                </span>
              </summary>
              {typeof f.body === 'string' ? <p>{f.body}</p> : f.body}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqBand({
  about,
  faqs,
}: {
  about: string;
  faqs: readonly { q: string; a: string }[];
}) {
  return (
    <AccordionBand
      id="questions"
      lines={['Questions about', `${about}.`]}
      lede="If yours is not here, send it to me. The first conversation is free."
      ask="Not on the list? Ask me."
      items={faqs.map((f) => ({ title: f.q, body: f.a }))}
    />
  );
}

/** Related pages, as a list beside the closing call to action. */
export function ReadNext({
  links,
}: {
  links: readonly { href: string; label: string; note?: string }[];
}) {
  return (
    <nav aria-labelledby="related-title">
      <h3
        id="related-title"
        className="m-0 font-mono text-eyebrow font-medium uppercase leading-none tracking-[0.2em] text-ink-muted"
      >
        Read next
      </h3>
      <ul className="bd-next">
        {links.map((r) => (
          <li key={r.href}>
            <Link href={r.href}>
              {r.label}
              {r.note ? <span>{r.note}</span> : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
