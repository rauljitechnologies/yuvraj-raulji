import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Clock } from './clock';

/** Where each clock sits on the map, as a share of its width and height. */
const PLACES = [
  { name: 'USA', zone: 'America/New_York', x: 29.4, y: 26.4 },
  { name: 'UK', zone: 'Europe/London', x: 49.9, y: 18.1 },
  { name: 'Europe', zone: 'Europe/Berlin', x: 53.7, y: 17.2 },
  { name: 'UAE', zone: 'Asia/Dubai', x: 65.4, y: 38.3 },
] as const;

/** The markets in lib/identity.ts on a map, with the time in each. */
export function World() {
  return (
    <section className="mh-night theme-band hx-world" aria-labelledby="world-title">
      <div className="mh-in">
        <div className="hx-world-say">
          <h2 id="world-title">
            Wherever <b>you are</b>
          </h2>
          <p>
            I work remotely from Vadodara with businesses in the USA, the UK, the UAE, Europe and
            India.
          </p>
          <Link href="/remote-collaboration/" className="mh-btn-2 mh-btn--lg">
            How remote work runs
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="hx-world-map">
          <img
            src="/assets/home/world-dots.svg"
            alt=""
            width={1328}
            height={599}
            loading="lazy"
            decoding="async"
          />
          <ul>
            {PLACES.map((p) => (
              <li key={p.name} style={{ left: `${p.x}%`, top: `${p.y}%` }} data-place={p.name}>
                <span>
                  {p.name} <Clock zone={p.zone} />
                </span>
              </li>
            ))}
            <li style={{ left: '70.3%', top: '41%' }} data-place="home">
              <span>
                Vadodara, India <Clock zone="Asia/Kolkata" />
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
