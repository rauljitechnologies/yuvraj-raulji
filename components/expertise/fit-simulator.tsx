'use client';

import { useState } from 'react';
import { FIT_SCENARIOS } from '../../lib/expertise-guides';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE FIT SIMULATOR
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The hero's right column: pick the operational situation you are actually
 * in, read the stack that fits it and the stack that does not.
 *
 * ── Why the second panel is the point ───────────────────────────────────
 *
 * A page that recommends something for every situation is a menu, and a
 * reader cannot tell a recommendation from a default. The wrong-fit panel is
 * the same claim made in reverse, and it is the one that costs something to
 * publish — which is exactly why it is worth more than the first half.
 *
 * ── Why it is a client component and what it costs ──────────────────────
 *
 * One `useState` holding an index. Everything it renders is in the markup on
 * the server, so the no-JavaScript state is the first scenario fully written
 * out rather than an empty frame: the buttons stop changing the panels and
 * nothing else about the page is different.
 *
 * The buttons are a radio group, not a tablist. They are not tabs in the
 * ARIA sense — there is one panel and it is replaced, not switched between —
 * and a radio group is what "pick the one that describes you" means to a
 * screen reader. `aria-live="polite"` on the panel announces the change once
 * rather than reading both halves on every keystroke through the group.
 */
export function FitSimulator() {
  const [i, setI] = useState(0);
  const s = FIT_SCENARIOS[i];

  return (
    <div className="yr-fit">
      <div className="yr-fit-top">
        <span aria-hidden="true" className="yr-fit-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="yr-fit-name">Architecture fit, and wrong fit</span>
        <span className="yr-fit-live">Interactive</span>
      </div>

      <div className="yr-fit-body">
        <fieldset className="yr-fit-pick">
          <legend>Select your current operational reality</legend>
          <div className="yr-fit-opts">
            {FIT_SCENARIOS.map((sc, k) => (
              <label key={sc.label} className="yr-fit-opt" data-on={k === i}>
                <input
                  type="radio"
                  name="fit-scenario"
                  value={sc.label}
                  checked={k === i}
                  onChange={() => setI(k)}
                />
                <span>{sc.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="yr-fit-out" aria-live="polite">
          <div className="yr-fit-card yr-fit-card--yes">
            <div className="yr-fit-head">
              <span className="yr-fit-k">
                <b aria-hidden="true">✓</b> Recommended stack
              </span>
              <span className="yr-fit-tag">{s.tag}</span>
            </div>
            <p className="yr-fit-t">{s.recTitle}</p>
            <p className="yr-fit-w">{s.recWhy}</p>
          </div>

          <div className="yr-fit-card yr-fit-card--no">
            <div className="yr-fit-head">
              <span className="yr-fit-k">
                <b aria-hidden="true">✕</b> Think twice
              </span>
              <span className="yr-fit-tag">{s.avoidBadge}</span>
            </div>
            <p className="yr-fit-t">{s.avoidTitle}</p>
            <p className="yr-fit-w">{s.avoidWhy}</p>
          </div>
        </div>
      </div>

      <p className="yr-fit-foot">
        <span>Need a second opinion on your setup?</span>
        <a href="#next">Bring the problem →</a>
      </p>
    </div>
  );
}
