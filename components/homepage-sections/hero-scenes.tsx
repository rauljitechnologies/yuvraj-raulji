'use client';

import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export type HeroScene = {
  key: string;
  tab: string;
  icon: ReactNode;
  image: { src: string; srcSet: string };
  panel: ReactNode;
};

const SECONDS_PER_SCENE = 8;

/**
 * The homepage's first screen: one photograph per tab, full width.
 *
 * The scenes change by themselves until the reader picks one, points at the
 * screen or presses pause, and never for someone who asked for less motion.
 * Every panel is in the exported HTML.
 */
export function HeroScenes({ scenes }: { scenes: readonly HeroScene[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = window.setTimeout(() => setPlaying(true), 0);
    return () => window.clearTimeout(start);
  }, []);

  useEffect(() => {
    if (!playing || held) return;
    const next = window.setTimeout(
      () => setActive((n) => (n + 1) % scenes.length),
      SECONDS_PER_SCENE * 1000,
    );
    return () => window.clearTimeout(next);
  }, [playing, held, active, scenes.length]);

  function choose(n: number) {
    setPlaying(false);
    setActive(n);
  }

  function onKeyDown(e: KeyboardEvent) {
    const n = scenes.length;
    const next = {
      ArrowRight: (active + 1) % n,
      ArrowLeft: (active + n - 1) % n,
      Home: 0,
      End: n - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    choose(next);
    (list.current?.children[next] as HTMLElement | undefined)?.focus();
  }

  return (
    <div
      className="hx-stage"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="hx-media" aria-hidden="true">
        {scenes.map((s, i) => (
          <img
            key={s.key}
            data-scene={s.key}
            data-on={i === active}
            src={s.image.src}
            srcSet={s.image.srcSet}
            sizes="(max-width: 1023px) 900px, 100vw"
            alt=""
            width={1920}
            height={1080}
            loading={i === 0 ? undefined : 'lazy'}
            fetchPriority={i === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ))}
      </div>
      <div className="hx-in">
        <div className="hx-bar">
          <div
            ref={list}
            role="tablist"
            aria-label="What I do"
            className="hx-tabs"
            onKeyDown={onKeyDown}
          >
            {scenes.map((s, i) => (
              <button
                key={s.key}
                type="button"
                role="tab"
                id={`hero-tab-${s.key}`}
                aria-controls={`hero-panel-${s.key}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => choose(i)}
              >
                <span aria-hidden="true">{s.icon}</span>
                {s.tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="hx-pause"
            aria-label={playing ? 'Pause the changing scenes' : 'Play the scenes'}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
        <div className="hx-panels">
          {scenes.map((s, i) => (
            <div
              key={s.key}
              role="tabpanel"
              id={`hero-panel-${s.key}`}
              aria-labelledby={`hero-tab-${s.key}`}
              className="hx-panel"
              data-on={i === active}
            >
              {s.panel}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
