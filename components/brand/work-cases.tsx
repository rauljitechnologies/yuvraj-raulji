'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CASES, WORK_FILTERS, coverSrcSet, type WorkFilter } from '../../lib/brand';

/**
 * The Work page case list, with its filters.
 *
 * ── Why this is a client component ─────────────────────────────────────────
 *
 * Filtering happens in the browser against an array that is already in the
 * bundle. Six items do not justify six routes, and a route per facet would
 * publish seven near-duplicate pages listing overlapping subsets of the same
 * content, which is a thin-content problem dressed up as information
 * architecture. Every case is in the initial HTML regardless of the selected
 * filter, so a crawler that runs no JavaScript still sees all six.
 *
 * ── Layout ─────────────────────────────────────────────────────────────────
 *
 * A photo mosaic: the cover is the card, with the problem, the technology and
 * a published outcome where there is one. The approach is on the case's own
 * page. Styles are in app/mosaic.css.
 *
 * ── Accessibility ──────────────────────────────────────────────────────────
 *
 * The filters are a real toolbar of real buttons carrying `aria-pressed`, so
 * the active state is announced rather than only painted red. The result count
 * is a live region, so a keyboard or screen-reader user is told what changed
 * instead of having to go and find out.
 */

export function WorkCases() {
  const [active, setActive] = useState<WorkFilter>('all');

  const shown = useMemo(
    () => (active === 'all' ? CASES : CASES.filter((c) => c.facets.includes(active))),
    [active],
  );

  const activeLabel = WORK_FILTERS.find((f) => f.id === active)?.label ?? 'All';

  return (
    <>
      <div className="mz-tools">
        <div role="toolbar" aria-label="Filter work by discipline">
          {WORK_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {shown.length === 0
            ? `No case studies under ${activeLabel}`
            : `${shown.length} of ${CASES.length} shown`}
        </p>
      </div>

      {/* ── Empty state ─────────────────────────────────────────────
          A filter that returns nothing says so, and says why. The AI facet
          is the one that lands here: there is no published AI engagement
          with a measured outcome yet, and reframing one of the other five
          to fill the gap is the single thing this site does not do. */}
      {shown.length === 0 ? (
        <div className="mt-block border border-ink/10 bg-surface p-8 sm:p-10">
          <p className="m-0 max-w-[34ch] font-manrope text-[clamp(20px,2.2vw,28px)] font-normal leading-[1.25] tracking-[-0.02em] text-ink/80">
            Nothing published here yet.{' '}
            <span className="text-ink-muted">
              When an engagement in this discipline has a measured outcome, it appears on this page
              and not before.
            </span>
          </p>
        </div>
      ) : null}

      <ul className="mz">
        {shown.map((c, i) => (
          <li key={c.id} id={c.id}>
            <img
              src={c.img}
              srcSet={coverSrcSet(c.img)}
              alt={c.alt}
              width={c.imgW}
              height={c.imgH}
              loading={i < 2 ? 'eager' : 'lazy'}
              decoding="async"
              sizes="(max-width: 767px) 92vw, 60vw"
            />
            <div>
              <h3>
                <Link href={`/work/${c.id}/`}>{c.name}</Link>
              </h3>
              <p>{c.challenge}</p>
              {c.outcome ? <p className="mz-out">{c.outcome}</p> : null}
              <p className="mz-meta">{c.technology.join(', ')}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
