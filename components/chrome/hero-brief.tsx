import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HERO_METRICS } from '../../lib/homepage';
import { NAME, ROLE_TITLE } from '../../lib/identity';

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
            src="/assets/home/yr-mark-v3-168.webp"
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
