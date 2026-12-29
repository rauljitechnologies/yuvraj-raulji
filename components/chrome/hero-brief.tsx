import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../../lib/homepage';
import { NAME, ROLE_TITLE } from '../../lib/identity';

export interface HeroRow {
  label: string;
  value?: ReactNode;
  /** Sets the value as a red chip. One or two per card. */
  accent?: boolean;
  href?: string;
}

/**
 * The white card in an inner page's hero: a dark title bar, an optional
 * sentence, then the page's own facts as rows. Styles in app/page-hero.css.
 *
 * It takes content and nothing else. A page that needs a different shape
 * passes its own element to `PageHero` instead of a variant of this one.
 */
export function HeroCard({
  title,
  note,
  body,
  rows,
  tags,
  heading = false,
}: {
  title: string;
  /** A short remark opposite the title. */
  note?: string;
  body?: ReactNode;
  rows?: readonly HeroRow[];
  tags?: readonly string[];
  /** The title is a question the body answers, so it is an h2. */
  heading?: boolean;
}) {
  const Title = heading ? 'h2' : 'p';
  return (
    <div className="ph-card">
      <div className="ph-card-top">
        <Title>{title}</Title>
        {note ? <span>{note}</span> : null}
      </div>
      {body ? <div className="ph-card-body">{body}</div> : null}
      {rows?.length ? (
        <dl>
          {rows.map((r) => (
            <div key={r.label}>
              <dt>{r.href ? <Link href={r.href}>{r.label}</Link> : r.label}</dt>
              <dd data-accent={r.accent}>
                {r.href ? <ArrowRight size={16} aria-hidden="true" /> : <span>{r.value}</span>}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      {tags?.length ? (
        <ul>
          {tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** The foot of every inner hero: who does the work, and one way onward. */
export function HeroStrip({
  next = { href: '/work/', label: 'See selected work' },
}: {
  next?: { href: string; label: string };
}) {
  return (
    <div className="ph-strip">
      <div>
        <p className="ph-me">
          <img
            src="/assets/home/yr-mark-v2-144.webp"
            alt=""
            width={48}
            height={48}
            decoding="async"
          />
          <span>
            <b>{NAME}</b>
            {ROLE_TITLE}
          </span>
        </p>
        <ul>
          {/* `Direct` is already said by the portrait beside it. */}
          {HERO_METRICS.filter((m) => m.value !== 'Direct').map((m) => (
            <li key={m.value}>
              <b>{m.value}</b>
              {m.label}
            </li>
          ))}
        </ul>
        <Link href={next.href}>
          {next.label}
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
