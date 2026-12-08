'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * The footer's `<footer>` element, and the two behaviours that need a client.
 *
 * ── Why the element is here and not in footer.tsx ────────────────────────
 *
 * Both behaviours are attributes on the footer itself — `data-in`, which
 * every reveal in app/mh.css keys off, and the two custom properties the
 * glow layer reads. A wrapper that rendered a `div` around a server-rendered
 * `<footer>` would need a second element to hold them, and the container
 * query that drives the whole layout is declared on `.mh-ft`, so an extra
 * box between the card and its columns changes what `cqw` measures.
 *
 * So this owns the element and the children stay server components. Nothing
 * in footer.tsx becomes client code by being passed through here: children
 * are rendered on the server and arrive as already-built nodes.
 *
 * ── 1. The reveal, and why the attribute is absent on the server ────────
 *
 * The obvious build renders `data-in="false"` and has an
 * IntersectionObserver flip it to `true`. That was the first version and it
 * has one failure mode, and it is the same one the homepage's old Motion
 * wrappers had and were removed for: if the bundle never arrives — a failed
 * chunk, a blocked script, a tab the browser threw away the observer in —
 * `data-in` stays `false` and the entire footer is permanently invisible.
 * Every link on the site, gone, on a page that otherwise rendered.
 *
 * So the attribute is ABSENT in the exported HTML, and app/mh.css only
 * hides anything under `[data-in='false']`. No script, no attribute,
 * finished footer. The hidden state is something the client opts INTO:
 *
 *   mount, footer already on screen   leave it alone, nothing to animate,
 *                                     and nothing can flash because it is
 *                                     already in its final state
 *   mount, footer below the fold      set `data-in="false"`, observe, flip
 *                                     to `true` when it arrives
 *
 * The one frame between those two renders is the reason the check is "is it
 * below the fold": in the only case where the attribute is added, the
 * element the browser repaints is off screen, so the arming is invisible.
 *
 * `prefers-reduced-motion` is handled in CSS rather than here for the same
 * reason — that block resets the revealed values under `[data-in='false']`
 * directly, so a reduced-motion reader sees the finished footer whichever
 * branch runs.
 *
 * ── 2. The glow ─────────────────────────────────────────────────────────
 *
 * `--mh-ft-px` / `--mh-ft-py` place a soft radial under the pointer and
 * `--mh-ft-g` fades it in on enter and out on leave. Two style writes per
 * move on an element that is already its own stacking context, so the work
 * is a composite of one 26cqw gradient and no layout at all.
 *
 * `pointermove` and not `mousemove`: on a touch screen `mousemove` fires
 * once, synthesised, after a tap, which would light the glow under the
 * reader's finger and leave it there. `pointerType === 'mouse'` is the
 * guard, so a touch does nothing and the glow stays at zero.
 *
 * The listener is attached to the element through React rather than to the
 * window, so it only runs while the pointer is actually over the footer.
 */
/**
 * `open`  no attribute, finished footer. The server state, and the state a
 *         reader without the bundle keeps.
 * `armed` `data-in="false"`, everything hidden, waiting for the observer.
 * `in`    `data-in="true"`, the cascade runs.
 */
type Mode = 'open' | 'armed' | 'in';

export function FooterLit({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  const [mode, setMode] = useState<Mode>('open');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Already on screen: there is nothing to reveal, and arming it now
       would hide a footer the reader is looking at and then fade it back
       in. Leave it finished. */
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    setMode('armed');

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMode('in');
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function move(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mh-ft-px', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--mh-ft-py', `${((e.clientY - r.top) / r.height) * 100}%`);
    el.style.setProperty('--mh-ft-g', '1');
  }

  return (
    <footer
      ref={ref}
      className="mh-ft"
      data-in={mode === 'open' ? undefined : mode === 'in'}
      onPointerMove={move}
      onPointerLeave={(e) => e.currentTarget.style.setProperty('--mh-ft-g', '0')}
    >
      {children}
    </footer>
  );
}
