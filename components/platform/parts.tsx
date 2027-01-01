import { Check, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { HeroStrip } from '../chrome/hero-brief';
import { AccordionBand } from '../chrome/home-sections';
import { Portrait, type PortraitName } from '../chrome/portrait-frame';
import { Eager } from '../homepage-sections/rv';
import { Lines, type DisplayLine } from '../homepage/motion';
import { InlineLink, Section, Shell } from '../homepage/primitives';
import { AskForm } from './platform-bands';

/** The pieces the inner pages share. */

/** The last line takes the page's colour. Lines that say so already are kept. */
export const accentLast = (lines: readonly DisplayLine[]): readonly DisplayLine[] =>
  lines.map((line, i) =>
    typeof line === 'string' && i === lines.length - 1 ? { text: line, accent: true } : line,
  );

/** A sentence as two lines of about the same length. */
export function halves(text: string): readonly string[] {
  const colon = text.indexOf(': ');
  if (colon > 0) return [text.slice(0, colon + 1), text.slice(colon + 2)];
  const words = text.split(' ');
  let best = 1;
  for (let i = 1; i < words.length; i++) {
    const gap = (n: number) =>
      Math.abs(words.slice(0, n).join(' ').length - words.slice(n).join(' ').length);
    if (gap(i) < gap(best)) best = i;
  }
  return words.length < 2 ? [text] : [words.slice(0, best).join(' '), words.slice(best).join(' ')];
}

export function Head({
  id,
  lines,
  lede,
  centre = false,
  children,
}: {
  id: string;
  lines: readonly DisplayLine[];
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

/** The first screen: words and two buttons beside one clear picture. */
export function ToneHero({
  lines,
  lede,
  photo = 'suit',
  media,
  long = false,
  note,
  foot = <HeroStrip />,
  children,
}: {
  lines: readonly DisplayLine[];
  lede: string;
  photo?: PortraitName;
  /** Stands in for the portrait: a project's or an article's own picture. */
  media?: ReactNode;
  /** A headline as long as a sentence, set smaller. */
  long?: boolean;
  /** One line under the buttons, such as the price. */
  note?: string;
  /** The bar under the hero. Null on a page that sells nothing. */
  foot?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby="page-title"
      className="yr-section pf-hero theme-band"
      data-long={long}
    >
      <Shell>
        <div className="pf-open">
          <div>
            <Lines as="h1" id="page-title" size="1" lines={accentLast(lines)} instant delay={0.08} />
            <Eager delay={0.2}>
              <p className="pf-lede">{lede}</p>
            </Eager>
            {children ? (
              <Eager delay={0.3} className="pf-acts">
                {children}
              </Eager>
            ) : null}
            {note ? (
              <Eager delay={0.35}>
                <p className="pf-hero-note">{note}</p>
              </Eager>
            ) : null}
          </div>
          <figure className="pf-me">
            {media ?? <Portrait of={photo} sizes="(max-width: 899px) 92vw, 620px" eager />}
          </figure>
        </div>
      </Shell>
      {foot}
    </section>
  );
}

/** A page's own facts in one row under the hero. */
export function FactRow({ rows }: { rows: readonly (readonly [string, ReactNode])[] }) {
  return (
    <div className="pf-facts theme-band">
      <Shell>
      <dl>
        {rows.map(([term, value]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      </Shell>
    </div>
  );
}

/** The short answer on the deep ground, with a ruled list beside it. */
export function AnswerBand({
  lines,
  answer,
  title,
  children,
}: {
  lines: readonly DisplayLine[];
  answer: ReactNode;
  title: string;
  /** The `li` elements. */
  children: ReactNode;
}) {
  return (
    <Section id="what" labelledBy="what-title" className="theme-band pf-deep">
      <Shell>
        <div className="pf-what">
          <div>
            <Lines as="h2" id="what-title" lines={accentLast(lines)} />
            {typeof answer === 'string' ? <p>{answer}</p> : answer}
          </div>
          <div>
            <h3>{title}</h3>
            <ul>{children}</ul>
          </div>
        </div>
      </Shell>
    </Section>
  );
}

/** What this page does not cover, with the page that does. */
export function Boundary({ body, href, label }: { body: string; href: string; label: string }) {
  return (
    <div className="pf-boundary">
      <p>{body}</p>
      <InlineLink href={href} lead>
        {label}
      </InlineLink>
    </div>
  );
}

/** Cards of plain words, for the deep ground or, with `light`, for paper. */
export function WordCards({
  items,
  light = false,
}: {
  light?: boolean;
  items: readonly { title: string; body: string; metric?: string; context?: string }[];
}) {
  return (
    <ul className="pf-out pf-words" data-n={items.length} data-light={light}>
      {items.map((it) => (
        <li key={it.title}>
          {it.metric ? <b>{it.metric}</b> : null}
          <h3>{it.title}</h3>
          <p>{it.body}</p>
          {it.context ? <p>{it.context}</p> : null}
        </li>
      ))}
    </ul>
  );
}

/** Statements that need no title, each on its own card. */
export function LineCards({ items, icon: Icon = Check }: { items: readonly string[]; icon?: LucideIcon }) {
  return (
    <ul className="pf-lines">
      {items.map((x) => (
        <li key={x}>
          <Icon size={20} strokeWidth={2.4} aria-hidden="true" />
          {x}
        </li>
      ))}
    </ul>
  );
}

/** The page's questions, folded, with Yuvraj beside them. */
export function Questions({
  id = 'questions',
  lines,
  faqs,
}: {
  id?: string;
  lines: readonly string[];
  faqs: readonly { q: string; a: string }[];
}) {
  return (
    <AccordionBand
      id={id}
      lines={lines}
      lede="If yours is not here, send it to me. The first conversation is free."
      ask="Not on the list? Ask me."
      items={faqs.map((f) => ({ title: f.q, body: f.a }))}
    />
  );
}

/** The close of a page: the ask on the page's colour, beside the form. */
export function AskBand({
  id = 'next',
  lines,
  children,
  pose,
}: {
  id?: string;
  lines: readonly DisplayLine[];
  children: ReactNode;
  pose?: PortraitName;
}) {
  return (
    <Section id={id} labelledBy={`${id}-title`}>
      <Shell>
        <AskForm pose={pose} heading={<Lines as="h2" id={`${id}-title`} lines={accentLast(lines)} />}>
          {children}
        </AskForm>
      </Shell>
    </Section>
  );
}
