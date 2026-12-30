import { AskMe } from '../homepage-sections/personal';
import { HeroCard } from './hero-brief';
import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * The homepage's sections, for inner pages.
 *
 * Every class here is an `mh-` class from app/mh.css, so the accordion
 * is the homepage's own and changes with it. Only the content and the headings differ from page to page. The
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
