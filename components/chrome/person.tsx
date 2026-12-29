import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { LOCATION, NAME, ROLE_TITLE } from '../../lib/identity';
import { SubjectIcon } from './bands';
import type { HeroPhotoName } from './hero-photo';

/**
 * The photo-led pieces of the pages about Yuvraj: /about/, /hire/, /contact/,
 * /pricing/, /experience/ and the closing panel of the footer.
 */

type HomePhoto =
  | 'ai' | 'commerce' | 'convert' | 'growth' | 'manual'
  | 'search' | 'software' | 'store' | 'systems' | 'web';
export type PhotoName = HeroPhotoName | `home:${HomePhoto}`;

/** One of the site's photographs, always decorative beside its own text. */
export function Photo({ name, sizes }: { name: PhotoName; sizes: string }) {
  const [base, small, large] = name.startsWith('home:')
    ? [`/assets/home/photo/${name.slice(5)}`, 640, 1120]
    : [`/assets/hero/${name}`, 800, 1600];
  return (
    <img
      className="ps-photo"
      src={`${base}-${small}.webp`}
      srcSet={`${base}-${small}.webp ${small}w, ${base}-${large}.webp ${large}w`}
      sizes={sizes}
      alt=""
      width={800}
      height={500}
      loading="lazy"
      decoding="async"
    />
  );
}

/** Cards with the photograph above the text, or behind it with `over`. */
export function PhotoCards({
  items,
  over = false,
}: {
  items: readonly {
    title: string;
    body?: string;
    photo: PhotoName;
    link?: { href: string; label: string };
    /** Anything under the body, such as a list. */
    more?: ReactNode;
  }[];
  over?: boolean;
}) {
  return (
    <ul className="ps-cards" data-n={items.length} data-over={over}>
      {items.map((it) => (
        <li key={it.title}>
          <Photo name={it.photo} sizes="(max-width: 767px) 92vw, 640px" />
          <div>
            <h3>{it.title}</h3>
            {it.body ? <p>{it.body}</p> : null}
            {it.more}
            {it.link ? (
              <Link href={it.link.href}>
                {it.link.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A heading that stays beside a long list of years. */
export function YearList({
  items,
}: {
  items: readonly {
    year: string;
    title: string;
    body: string;
    photo: PhotoName;
    note?: string;
    tags?: readonly string[];
  }[];
}) {
  return (
    <ol className="ps-years">
      {items.map((it) => (
        <li key={it.title}>
          <p className="ps-year">
            {/^\d{4}$/.test(it.year) ? <time dateTime={it.year}>{it.year}</time> : it.year}
            {it.note ? <span>{it.note}</span> : null}
          </p>
          <div>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
            {it.tags?.length ? (
              <ul className="ps-tags">
                {it.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : null}
          </div>
          <Photo name={it.photo} sizes="(max-width: 767px) 92vw, 220px" />
        </li>
      ))}
    </ol>
  );
}

/** Short points under an icon each, on hairlines rather than in boxes. */
export function Points({
  items,
  columns = 2,
}: {
  items: readonly { title: string; body: string }[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <ul className="ps-points" data-columns={columns}>
      {items.map((it) => (
        <li key={it.title}>
          <Check size={20} strokeWidth={2.4} aria-hidden="true" />
          <div>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Linked subjects on a dark ground. */
export function SubjectTiles({
  items,
  children,
}: {
  items: readonly { href: string; title: string; body: string }[];
  children?: ReactNode;
}) {
  return (
    <ul className="ps-tiles">
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href}>
            <SubjectIcon of={it.title} />
            <b>{it.title}</b>
            <span>{it.body}</span>
          </Link>
        </li>
      ))}
      {children ? <li className="ps-tiles-ask">{children}</li> : null}
    </ul>
  );
}

/** Yuvraj in the studio, for a panel that is too small for a caption. */
export function PersonPhoto({ sizes }: { sizes: string }) {
  return (
    <span className="ps-person">
      <img
        src="/assets/home/yr-studio-480.webp"
        srcSet="/assets/home/yr-studio-480.webp 480w, /assets/home/yr-studio-720.webp 720w"
        sizes={sizes}
        alt={`${NAME}, ${ROLE_TITLE}, ${LOCATION}`}
        width={480}
        height={672}
        loading="lazy"
        decoding="async"
      />
    </span>
  );
}
