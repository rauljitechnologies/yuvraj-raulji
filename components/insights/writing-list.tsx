'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { ALL_WRITING, WRITING_FILTERS } from '../../lib/brand';
import { POSTS } from '../../lib/posts';
import { articleSrcSet } from '../../lib/images';

/**
 * The /insights/ archive, with its filters.
 *
 * This replaces components/insights/blog-listing.tsx, which was a sticky
 * filter bar, a five-slide carousel of the newest posts and then a grid of
 * whatever was left over. Three presentations of one list of eight articles,
 * two of which the reader had to operate. The carousel in particular put the
 * newest writing behind a control: five of the eight were reachable only by
 * pressing an arrow or a dot, which is a poor trade on a page whose entire job
 * is to get somebody into an article.
 *
 * It is now one grid, in the same card language as the Work page's case list,
 * because these two pages do the same thing: an index of the long-form proof,
 * filterable, every item in the initial HTML.
 *
 * ── Why this is a client component ─────────────────────────────────────────
 *
 * The same reasoning as components/brand/work-cases.tsx. Filtering runs in the
 * browser against an array already in the bundle; eight articles do not
 * justify eight routes, and a route per category would publish near-duplicate
 * pages listing overlapping subsets of the same posts. Every article is in the
 * server-rendered HTML whatever filter is selected, so a crawler that runs no
 * JavaScript still sees all eight.
 *
 * ── Accessibility ──────────────────────────────────────────────────────────
 *
 * A real toolbar of real buttons carrying `aria-pressed`, so the active filter
 * is announced and not only painted red, and a live region reporting the count
 * so a change is spoken rather than only drawn.
 */

export function WritingList() {
  const [active, setActive] = useState('all');

  /* `?filter=` is read on mount rather than on the server: a static export has
     no request-time access to the query string, so this is the only place it
     can be honoured. An unknown value is ignored rather than showing an empty
     grid.

     `react-hooks/set-state-in-effect` is disabled here deliberately, and it is
     the only place on the site that disables it.

     The rule is right in general and wrong for this case. The two ways to
     satisfy it both make the component worse:

       - A lazy `useState` initialiser reading `location.search` would run
         during the server render, where `location` does not exist, and on the
         client it would produce a first render that disagrees with the
         server's HTML. That is a hydration mismatch, which React resolves by
         throwing away the server markup for this subtree.
       - `useSearchParams` opts the route out of static generation, and this
         site is `output: 'export'`.

     One extra render on mount, only for a visitor who arrived with a query
     string, is the cheapest correct option. */
  useEffect(() => {
    const f = new URLSearchParams(location.search).get('filter');
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (f && WRITING_FILTERS.some((x) => x.id === f)) setActive(f);
  }, []);

  const shown = useMemo(
    () => (active === 'all' ? ALL_WRITING : ALL_WRITING.filter((w) => w.filter === active)),
    [active],
  );

  const activeLabel = WRITING_FILTERS.find((f) => f.id === active)?.label ?? 'All';

  return (
    <>
      <div className="mz-tools">
        <div role="toolbar" aria-label="Filter writing by subject">
          {WRITING_FILTERS.map((f) => (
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
          {shown.length === ALL_WRITING.length
            ? `${ALL_WRITING.length} articles`
            : `${shown.length} of ${ALL_WRITING.length} under ${activeLabel}`}
        </p>
      </div>

      {/* The covers carry `alt=""` because the heading is the link and says the
          same thing. */}
      <ul className="mz" data-lead={active === 'all'}>
        {shown.map((w, i) => {
          const post = POSTS[w.slug];
          return (
            <li key={w.slug}>
              <img
                src={post.img}
                srcSet={articleSrcSet(post.img)}
                alt=""
                width={1600}
                height={900}
                loading={i < 3 ? 'eager' : 'lazy'}
                decoding="async"
                sizes={i === 0 ? '(max-width: 767px) 92vw, 66vw' : '(max-width: 767px) 92vw, 50vw'}
              />
              <div>
                <h3>
                  <Link href={`/insights/${w.slug}/`}>{w.title}</Link>
                </h3>
                <p>{w.summary}</p>
                <p className="mz-meta">
                  {w.category}, {w.date}, {w.readTime}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
