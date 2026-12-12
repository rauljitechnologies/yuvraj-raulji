'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GUIDES, GUIDE_GROUPS, GUIDE_QUESTIONS, type GuideGroup } from '../../lib/expertise-guides';
import { techHref } from '../../lib/technology';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE GUIDE GRID
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Eleven cards, a filter row over them, and the four questions each guide
 * answers available on the card itself.
 *
 * ── What the filter does and does not do ────────────────────────────────
 *
 * It hides cards; it does not reorder or paginate them. Eleven is small
 * enough that the whole list is the default and the filter is a convenience,
 * which is why `all` is first and selected. Filtering is state, not a route:
 * a URL per filter would be four more pages in the sitemap saying the same
 * thing, and scripts/check-routes.mjs would be right to complain.
 *
 * Without JavaScript every card renders, which is the useful state anyway.
 *
 * ── The four questions ──────────────────────────────────────────────────
 *
 * `<details>`, so the answers are in the HTML for a reader and for a crawler
 * rather than behind a fetch, and so the card stays the same height until
 * someone asks. The summary is a real control with its own focus ring; the
 * card's title link is the only other target in the cell, so there is no
 * nested-interactive problem.
 */
export function GuideGrid() {
  const [group, setGroup] = useState<GuideGroup | 'all'>('all');
  const shown = GUIDES.filter((g) => group === 'all' || g.group === group);

  return (
    <>
      <div className="yr-gd-tabs" role="group" aria-label="Filter guides by category">
        {GUIDE_GROUPS.map((t) => {
          const count = t.id === 'all' ? GUIDES.length : GUIDES.filter((g) => g.group === t.id).length;
          return (
            <button
              key={t.id}
              type="button"
              className="yr-gd-tab"
              data-on={group === t.id}
              aria-pressed={group === t.id}
              onClick={() => setGroup(t.id)}
            >
              {t.label} <span aria-hidden="true">({count})</span>
            </button>
          );
        })}
      </div>

      <ul className="yr-gd-grid">
        {shown.map((g) => (
          <li key={g.slug}>
            <article className="yr-gd-card">
              <div className="yr-gd-top">
                <span className="yr-gd-k">
                  {g.num} · {g.categoryLabel}
                </span>
                <span className="yr-gd-q">4 questions</span>
              </div>

              <h3 className="yr-gd-name">
                <Link href={techHref(g.slug)}>{g.name}</Link>
              </h3>

              <p className="yr-gd-sum">{g.summary}</p>

              <div className="yr-gd-tt">
                <span className="yr-gd-tt-k">Think twice when</span>
                <p>{g.thinkTwice}</p>
              </div>

              <details className="yr-gd-more">
                <summary>
                  Inspect the four questions
                  <span aria-hidden="true" className="yr-gd-sign">
                    +
                  </span>
                </summary>
                <dl>
                  {g.questions.map((answer, k) => (
                    <div key={GUIDE_QUESTIONS[k]}>
                      <dt>{GUIDE_QUESTIONS[k]}</dt>
                      <dd>{answer}</dd>
                    </div>
                  ))}
                </dl>
              </details>

              <p className="yr-gd-go">
                <Link href={techHref(g.slug)}>Read the {g.name} guide →</Link>
              </p>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
