import type { ReactNode } from 'react';
import { NAME, ROLE_TITLE } from '../../lib/identity';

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
}: {
  id: string;
  /** An h2 with the id `${id}-title`. */
  heading: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="cp" aria-labelledby={`${id}-title`}>
      <div className="cp-card theme-band">
        <div className="cp-say">
          {heading}
          {children}
        </div>
        <img
          src="/assets/home/yr-cut-front-900.webp"
          srcSet="/assets/home/yr-cut-front-480.webp 480w, /assets/home/yr-cut-front-900.webp 900w"
          sizes="(max-width: 899px) 70vw, 460px"
          alt={`${NAME}, ${ROLE_TITLE}`}
          width={900}
          height={1198}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
