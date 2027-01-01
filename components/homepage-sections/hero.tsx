import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../../lib/homepage';
import { HEADLINE, NAME, ROLE_TITLE } from '../../lib/identity';

function CardIcon({ d }: { d: readonly string[] }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
      {d.map((p) => (
        <path key={p} d={p} strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

const METRIC_ICONS = [
  ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M12 7.5V12l3 2'],
  ['M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z', 'M4.5 20.5a7.5 7.5 0 0 1 15 0'],
  ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M3 12h18', 'M12 3c5 5.5 5 12.5 0 18-5-5.5-5-12.5 0-18Z'],
  ['M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z', 'm8.5 14-1 7.5L12 19l4.5 2.5-1-7.5'],
] as const;

const PHOTO_TALL =
  '/assets/home/me/night-tall-640.webp 640w, /assets/home/me/night-tall-828.webp 828w, /assets/home/me/night-tall-1154.webp 1154w';
const PHOTO_WIDE =
  '/assets/home/me/night-1440.webp 1440w, /assets/home/me/night-2304.webp 2304w';

/**
 * The homepage's first screen: one photograph, one headline, two links.
 *
 * Nothing sits on the photograph. The services and stores have their own
 * sections further down.
 */
export function Hero() {
  return (
    <section id="top" className="mh-night hx" aria-labelledby="hero-title">
      {/* React does not preload an image inside a <picture>, so these two do. */}
      <link
        rel="preload"
        as="image"
        href="/assets/home/me/night-tall-828.webp"
        imageSrcSet={PHOTO_TALL}
        imageSizes="100vw"
        media="(max-width: 1023px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/assets/home/me/night-2304.webp"
        imageSrcSet={PHOTO_WIDE}
        imageSizes="100vw"
        media="(min-width: 1024px)"
        fetchPriority="high"
      />
      <picture className="hx-photo">
        <source
          media="(max-width: 1023px)"
          srcSet={PHOTO_TALL}
          sizes="100vw"
        />
        <img
          src="/assets/home/me/night-2304.webp"
          srcSet={PHOTO_WIDE}
          sizes="100vw"
          alt={`${NAME}, ${ROLE_TITLE}`}
          width={2304}
          height={1545}
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hx-in">
        <div className="hx-say">
          <h1 id="hero-title" className="hx-title">
            {HEADLINE.map((line) =>
              typeof line === 'string' ? `${line} ` : <b key={line.text}>{line.text}</b>,
            )}
          </h1>
          <p className="hx-lead">
            I’m {NAME}, a {ROLE_TITLE}. I build online stores on Magento, Shopify and WooCommerce,
            fast storefronts in Next.js, and AI tools that work with your own data.
          </p>
          <div className="mh-ctas">
            <Link href="/contact/" data-event="contact_cta_click" className="mh-btn mh-btn--lg">
              Start a project
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/work/" data-event="cta_click" className="mh-btn-2 mh-btn--lg">
              See selected work
            </Link>
          </div>
        </div>
      </div>
      <div className="mh-hero-strip">
        <ul className="mh-hero-figs">
          {HERO_METRICS.map((m, i) => (
            <li key={m.label} className={m.accent ? 'is-accent' : undefined}>
              <span className="mh-ico" aria-hidden="true">
                <CardIcon d={METRIC_ICONS[i]} />
              </span>
              {/* The count-up script can rewrite this text before React
                  hydrates. Unsuppressed, that mismatch made React throw the
                  server HTML away and render the page again. */}
              <span
                suppressHydrationWarning
                className={m.count ? 'mh-hero-fig-v mh-count' : 'mh-hero-fig-v'}
              >
                {m.value}
              </span>
              <span className="mh-hero-fig-l">{m.label}</span>
              <span className="mh-hero-fig-n">{m.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
