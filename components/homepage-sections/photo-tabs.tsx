'use client';

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export type PhotoTab = { key: string; tab: ReactNode; panel: ReactNode };

/**
 * A tab list over panels that are rendered on the server.
 *
 * Every panel is in the exported HTML, so all of it can be read by a search
 * engine, and the <noscript> rule opens them all when no script runs.
 */
export function PhotoTabs({
  id,
  label,
  tabs,
  look = 'cards',
}: {
  id: string;
  label: string;
  tabs: readonly PhotoTab[];
  look?: 'cards' | 'pills' | 'line';
}) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  function onKeyDown(e: KeyboardEvent) {
    const n = tabs.length;
    const next = {
      ArrowRight: (active + 1) % n,
      ArrowLeft: (active + n - 1) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  }

  return (
    <div>
      <noscript>
        <style>{'.mh-tab-panel[hidden]{display:block!important;margin-bottom:16px}'}</style>
      </noscript>
      <div
        ref={list}
        role="tablist"
        aria-label={label}
        className="mh-tabs"
        data-look={look}
        onKeyDown={onKeyDown}
      >
        {tabs.map((t, i) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`${id}-tab-${t.key}`}
            aria-controls={`${id}-panel-${t.key}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            className="mh-tab"
            onClick={() => setActive(i)}
          >
            {t.tab}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.key}
          role="tabpanel"
          id={`${id}-panel-${t.key}`}
          aria-labelledby={`${id}-tab-${t.key}`}
          hidden={i !== active}
          className="mh-tab-panel"
        >
          {t.panel}
        </div>
      ))}
    </div>
  );
}
