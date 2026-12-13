'use client';

import { useState } from 'react';
import { FIT_SCENARIOS } from '../../lib/expertise-guides';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * THE FIT SIMULATOR
 * ══════════════════════════════════════════════════════════════════════════
 *
 * The hero's right column, and the page's claim demonstrated rather than
 * asserted: pick the operational situation you are actually in, read the
 * stack that fits it and the stack that does not.
 *
 * ── Why the second output is the point ──────────────────────────────────
 *
 * A page that recommends something for every situation is a menu, and a
 * reader cannot tell a recommendation from a default. The wrong-fit output
 * is the same claim made in reverse, and it is the one that costs
 * something to publish, which is exactly why it is worth more than the
 * first half. The two share an edge rather than sitting apart, because
 * they are read against each other.
 *
 * ── Why it is a client component and what it costs ──────────────────────
 *
 * One `useState` holding an index. Everything it renders is in the markup
 * on the server, so the no-JavaScript state is the first scenario fully
 * written out rather than an empty frame: the rows stop changing the
 * outputs and nothing else about the page is different.
 *
 * The rows are a radio group, not a tablist. They are not tabs in the ARIA
 * sense — there is one output and it is replaced, not switched between —
 * and a radio group is what "pick the one that describes you" means to a
 * screen reader. `aria-live="polite"` announces the change once rather
 * than reading both halves on every keystroke through the group.
 *
 * ── The window chrome is gone ───────────────────────────────────────────
 *
 * The design drew this as a browser window with three traffic-light dots
 * and a centred title. Nothing else on this site has one, a fake title bar
 * is a picture of an application, and the three dots were the only thing
 * in the hero that a reader could mistake for something clickable.
 */
export function FitSimulator() {
  const [i, setI] = useState(0);
  const s = FIT_SCENARIOS[i];

  return (
    <div className="yr-sim">
      <div className="yr-sim-hd">
        <b>Architecture fit</b>
        {/* The count, not "One input, two answers", which was the panel
            describing its own interaction model to someone looking
            straight at it. */}
        <span>{FIT_SCENARIOS.length} situations</span>
      </div>

      <div className="yr-sim-body">
        <fieldset className="yr-sim-pick">
          <legend>Select your current operational reality</legend>
          <div className="yr-sim-opts">
            {FIT_SCENARIOS.map((sc, k) => (
              <label key={sc.label} className="yr-sim-opt" data-on={k === i}>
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

        <div className="yr-sim-out" aria-live="polite">
          <div className="yr-sim-card yr-sim-card--yes">
            <div className="yr-sim-top">
              <span className="yr-xk yr-xk--yes">Reach for</span>
              <span className="yr-sim-tag">{s.tag}</span>
            </div>
            <p className="yr-sim-t">{s.recTitle}</p>
            <p className="yr-sim-w">{s.recWhy}</p>
          </div>

          <div className="yr-sim-card yr-sim-card--no">
            <div className="yr-sim-top">
              <span className="yr-xk yr-xk--no">Do not reach for</span>
              <span className="yr-sim-tag">{s.avoidBadge}</span>
            </div>
            <p className="yr-sim-t">{s.avoidTitle}</p>
            <p className="yr-sim-w">{s.avoidWhy}</p>
          </div>
        </div>
      </div>

      <p className="yr-sim-foot">
        <span>Your situation not on the list?</span>
        <a href="#next">Bring the problem →</a>
      </p>
    </div>
  );
}
