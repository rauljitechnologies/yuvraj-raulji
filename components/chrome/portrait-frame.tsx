import { STATS } from '../../lib/homepage';
import { LOCATION, NAME, ROLE_PARTNER } from '../../lib/identity';

/**
 * The homepage's portrait panel, for the /about/ hero.
 *
 * Same frame, same ribbon, same floating card, same photograph and the same
 * `mh-` classes, so a change to the homepage panel changes this one. Only the
 * words differ: the homepage's dock lists the stack, and here the reader has
 * already asked who this is, so it says what he is to a client and where.
 *
 * One card rather than two. The second one on the homepage carries the SKU
 * figure and the certification, and both are printed in the section directly
 * under this hero.
 */
export function PortraitFrame() {
  return (
    <div className="mh-hero-shot">
      <span aria-hidden="true" className="mh-hero-ribbon" />
      <div className="mh-hero-frame">
        <img
          src="/assets/home/yr-portrait-720.webp"
          srcSet="/assets/home/yr-portrait-480.webp 480w, /assets/home/yr-portrait-720.webp 720w, /assets/home/yr-portrait-1040.webp 1040w"
          sizes="(max-width: 1023px) 340px, (max-width: 1440px) 32vw, 420px"
          alt={`${NAME}, ${ROLE_PARTNER}, in a dark suit against a black background`}
          width={1040}
          height={1020}
          fetchPriority="high"
          decoding="async"
        />
        <p className="mh-hero-dock">
          <span>
            <i aria-hidden="true" />
            {LOCATION}
          </span>
          <b>{ROLE_PARTNER}</b>
        </p>
      </div>

      <p className="mh-hero-card mh-hero-card--a">
        <span className="mh-hero-card-t">
          <b>{STATS[0].value} Years Exp.</b>
          <span>Commerce engineering</span>
        </span>
      </p>
    </div>
  );
}
