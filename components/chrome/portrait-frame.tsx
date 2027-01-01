import { LOCATION, NAME, ROLE_TITLE } from '../../lib/identity';

/** Yuvraj's portraits in public/assets/home/me/, each 1200, 828 and 640 wide. */
export const PORTRAITS = {
  suit: { height: 1220, alt: 'in a navy suit and tie' },
  olive: { height: 1296, alt: 'in an olive jacket, in an office with plants' },
  glass: { height: 1281, alt: 'in a grey suit, in a bright office' },
  laptop: { height: 1251, alt: 'at a desk with a laptop' },
  polo: { height: 1220, alt: 'in a black polo shirt' },
  /* The same photo with the name added to the shirt, at the owner's request. */
  'polo-name': { height: 1220, alt: 'in a black polo shirt with the name on it' },
  dusk: { height: 1242, alt: 'in a navy jacket, by an office window at dusk' },
  mono: { height: 1242, alt: 'seated, in black and white' },
} as const;

export type PortraitName = keyof typeof PORTRAITS;

/** The portrait beside the form: the first of these the page does not show already. */
export function askPose(...shown: readonly string[]): PortraitName {
  return (['laptop', 'olive', 'glass'] as const).find((p) => !shown.includes(p)) ?? 'laptop';
}

/** One portrait as an image. The frame around it belongs to the caller. */
export function Portrait({
  of,
  sizes,
  eager = false,
}: {
  of: PortraitName;
  sizes: string;
  eager?: boolean;
}) {
  const src = (w: number) => `/assets/home/me/${of}-${w}.webp`;
  const { height, alt } = PORTRAITS[of];
  return (
    <img
      src={src(1200)}
      srcSet={`${src(640)} 640w, ${src(828)} 828w, ${src(1200)} 1200w`}
      sizes={sizes}
      alt={`${NAME}, ${ROLE_TITLE}, ${alt}`}
      width={1200}
      height={height}
      loading={eager ? undefined : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  );
}

/** A framed portrait with his name on it. */
export function StudioPortrait({ pose = 'glass' }: { pose?: PortraitName }) {
  return (
    <figure className="yr-studio">
      <Portrait of={pose} sizes="(max-width: 1023px) 92vw, 640px" />
      <figcaption>
        <b>{NAME}</b>
        {LOCATION}
      </figcaption>
    </figure>
  );
}
