'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  GUIDES,
  GUIDE_GROUPS,
  GUIDE_QUESTIONS,
  type GuideCard,
  type GuideGroup,
} from '../../lib/expertise-guides';
import { techHref } from '../../lib/technology';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE GUIDE LEDGER
 * ══════════════════════════════════════════════════════════════════════════
 *
 * One row per technology, a filter over them, and the four questions each
 * guide answers opening inside the row.
 *
 * ── Why a ledger and not eleven cards ───────────────────────────────────
 *
 * The only reason anyone is in this section is to rule technologies OUT.
 * As a three-column card grid that is a scan across three columns and down
 * four rows, with the line that does the ruling out — the limit — landing
 * at a different height in every cell, because it sits under a summary
 * that is a different length in each one.
 *
 * As a ledger the two things a reader is comparing are two COLUMNS that
 * line up all the way down the page: what it is on the left, where it
 * stops on the right. Taking the right column top to bottom is the
 * fastest path to "not this one". The layout is the page's argument
 * rather than a container for it.
 *
 * ── What the filter does and does not do ────────────────────────────────
 *
 * It hides rows; it does not reorder or paginate them. Eleven is small
 * enough that the whole list is the default and the filter is a
 * convenience, which is why `all` is first and selected. Filtering is
 * state, not a route: a URL per filter would be four more pages in the
 * sitemap saying the same thing, and scripts/check-routes.mjs would be
 * right to complain. Without JavaScript every row renders, which is the
 * useful state anyway.
 *
 * ── The four questions ──────────────────────────────────────────────────
 *
 * `<details>`, so the answers are in the HTML for a reader and for a
 * crawler rather than behind a fetch, and so the ledger keeps its height
 * until someone asks. The summary is the row and it is a real control with
 * its own focus ring; the only other target in the row is the guide link
 * in the opened body, so there is no nested-interactive problem.
 */
/**
 * Where a guide's page is.
 *
 * Ten of the twelve are technology pages at the root and resolve from the
 * slug; Generative AI is covered by a service page, so it carries its own.
 * The row does not care which, and neither should a reader.
 */
const guideHref = (g: GuideCard) => g.href ?? techHref(g.slug);

export function GuideLedger() {
  const [group, setGroup] = useState<GuideGroup | 'all'>('all');
  const shown = GUIDES.filter((g) => group === 'all' || g.group === group);

  return (
    <>
      <div className="yr-gl-tabs" role="group" aria-label="Filter guides by category">
        {GUIDE_GROUPS.map((t) => {
          const count =
            t.id === 'all' ? GUIDES.length : GUIDES.filter((g) => g.group === t.id).length;
          return (
            <button
              key={t.id}
              type="button"
              className="yr-gl-tab"
              data-on={group === t.id}
              aria-pressed={group === t.id}
              onClick={() => setGroup(t.id)}
            >
              {t.label} <span aria-hidden="true">({count})</span>
            </button>
          );
        })}
      </div>

      <ul className="yr-gl">
        {shown.map((g) => (
          <li key={g.slug}>
            <details className="yr-gl-row">
              <summary className="yr-gl-sum">
                {/* The row's position in the WHOLE list, not in the
                    filtered one. Filtering to three rows numbered 06, 07
                    and 08 says which three of the twelve they are;
                    renumbering them 01, 02, 03 would say nothing. */}
                <span aria-hidden="true" className="yr-gl-n">
                  {String(GUIDES.indexOf(g) + 1).padStart(2, '0')}
                </span>

                <span className="yr-gl-id">
                  <h3>{g.name}</h3>
                  <p>{g.categoryLabel}</p>
                </span>

                {/* "In one line" and not "What it is", which is what this
                    key said and what the FIRST of the four questions below
                    is also called: the row then printed the same label
                    twice, once over a summary and once over the fuller
                    answer, and a reader opening the row found the heading
                    they had just read. */}
                <span className="yr-gl-col yr-gl-col--for">
                  <span className="yr-xk yr-xk--plain">In one line</span>
                  <p>{g.summary}</p>
                </span>

                <span className="yr-gl-col yr-gl-col--against">
                  <span className="yr-xk yr-xk--no">Think twice when</span>
                  <p>{g.thinkTwice}</p>
                </span>

                <span aria-hidden="true" className="yr-gl-sign">
                  +
                </span>
              </summary>

              <div className="yr-gl-body">
                <dl className="yr-gl-qs">
                  {g.questions.map((answer, k) => (
                    <div key={GUIDE_QUESTIONS[k]}>
                      <dt>{GUIDE_QUESTIONS[k]}</dt>
                      <dd>{answer}</dd>
                    </div>
                  ))}
                </dl>

                <p className="yr-gl-go">
                  <Link href={guideHref(g)}>Read the {g.name} guide →</Link>
                </p>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
