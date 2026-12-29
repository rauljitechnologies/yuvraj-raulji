import type { ReactNode } from 'react';
import { NAME, ROLE_TITLE } from '../../lib/identity';

const POSES = {
  front: {
    src: '/assets/home/yr-cut-front-900.webp',
    srcSet: '/assets/home/yr-cut-front-480.webp 480w, /assets/home/yr-cut-front-900.webp 900w',
    w: 900,
    h: 1198,
  },
  arms: {
    src: '/assets/home/me/arms-900.webp',
    srcSet: '/assets/home/me/arms-480.webp 480w, /assets/home/me/arms-900.webp 900w',
    w: 900,
    h: 1289,
  },
  stand: { src: '/assets/home/me/stand-523.webp', srcSet: undefined, w: 523, h: 1213 },
} as const;

/**
 * The last band of a page: the ask, with Yuvraj beside it.
 *
 * A page that ends with this passes `footerAsk={false}` to `Page`, because the
 * footer has an ask and a portrait of its own.
 */
export function ClosingPerson({
  id,
  heading,
  children,
  pose = 'front',
}: {
  id: string;
  /** An h2 with the id `${id}-title`. */
  heading: ReactNode;
  children: ReactNode;
  pose?: keyof typeof POSES;
}) {
  const p = POSES[pose];
  return (
    <section id={id} className="cp" aria-labelledby={`${id}-title`}>
      <div className="cp-card theme-band">
        <div className="cp-say">
          {heading}
          {children}
        </div>
        <img
          data-pose={pose}
          src={p.src}
          srcSet={p.srcSet}
          sizes="(max-width: 899px) 70vw, 460px"
          alt={`${NAME}, ${ROLE_TITLE}`}
          width={p.w}
          height={p.h}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
