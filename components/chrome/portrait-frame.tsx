import { LOCATION, NAME, ROLE_TITLE } from '../../lib/identity';

/**
 * Yuvraj's studio portrait.
 *
 * The photograph is on a white backdrop. It is multiplied onto a light panel
 * rather than cut out, so the hair and collar keep their real edges.
 */
export function StudioPortrait({ pose = 'yr-studio', eager = false }: { pose?: 'yr-studio' | 'yr-studio-hands'; eager?: boolean }) {
  const src = (w: number) => `/assets/home/${pose}-${w}.webp`;
  return (
    <figure className="yr-studio">
      <img
        src={src(720)}
        srcSet={`${src(480)} 480w, ${src(720)} 720w, ${src(1080)} 1080w`}
        sizes="(max-width: 1023px) 92vw, 520px"
        alt={`${NAME}, ${ROLE_TITLE}, in a dark suit`}
        width={1080}
        height={1512}
        loading={eager ? undefined : 'lazy'}
        decoding="async"
      />
      <figcaption>
        <b>{NAME}</b>
        {LOCATION}
      </figcaption>
    </figure>
  );
}

/** The portrait in the /about/ hero. */
export function PortraitFrame() {
  return <StudioPortrait pose="yr-studio-hands" eager />;
}
