import type { ReactNode } from 'react';
import { HeroStrip } from '../chrome/hero-brief';
import { Portrait, type PortraitName } from '../chrome/portrait-frame';
import { Eager } from '../homepage-sections/rv';
import { Lines, type DisplayLine } from '../homepage/motion';
import { InlineLink, Section, Shell } from '../homepage/primitives';

/** The pieces the platform, service and hire pages share. */

/** The last line takes the page's colour. Lines that say so already are kept. */
export const accentLast = (lines: readonly DisplayLine[]): readonly DisplayLine[] =>
  lines.map((line, i) =>
    typeof line === 'string' && i === lines.length - 1 ? { text: line, accent: true } : line,
  );

/** A sentence as two lines of about the same length. */
export function halves(text: string): readonly string[] {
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

/** The first screen: words and two buttons beside one clear photograph. */
export function ToneHero({
  lines,
  lede,
  photo,
  children,
}: {
  lines: readonly DisplayLine[];
  lede: string;
  photo: PortraitName;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="yr-section pf-hero theme-band">
      <Shell>
        <div className="pf-open">
          <div>
            <Lines as="h1" id="page-title" size="1" lines={accentLast(lines)} instant delay={0.08} />
            <Eager delay={0.2}>
              <p className="pf-lede">{lede}</p>
            </Eager>
            <Eager delay={0.3} className="pf-acts">
              {children}
            </Eager>
          </div>
          <figure className="pf-me">
            <Portrait of={photo} sizes="(max-width: 899px) 92vw, 620px" eager />
          </figure>
        </div>
      </Shell>
      <HeroStrip />
    </section>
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
  answer: string;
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
            <p>{answer}</p>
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

/** Cards of plain words on the deep ground. */
export function WordCards({
  items,
}: {
  items: readonly { title: string; body: string; metric?: string; context?: string }[];
}) {
  return (
    <ul className="pf-out pf-words" data-n={items.length}>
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
