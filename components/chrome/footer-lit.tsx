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
 * ── 1. The reveal ───────────────────────────────────────────────────────
 *
 * `data-in="false"` on the server, so the exported HTML has the labels'
 * rules at `scaleX(0)`, the rows at `opacity: 0` and the wordmark's letters
 * pushed 85% below their line. One IntersectionObserver at a 15% threshold
 * flips it to `true` the first time the card comes into view, and then
 * disconnects: this is a one-shot entrance, not a state that tracks scroll.
 *
 * The failure mode worth naming is the one the homepage's old Motion
 * wrappers had — if the bundle never arrives, `data-in` stays `false` and
 * the footer is permanently invisible. Two things prevent it. The observer
 * fires on mount with the element already on screen, so a footer in view
 * when the script loads reveals immediately. And `prefers-reduced-motion`
 * is handled in CSS, not here: that block sets the revealed values under
 * `[data-in='false']` directly, so a reduced-motion reader sees the finished
 * footer whether or not anything runs.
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
export function FooterLit({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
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
      data-in={shown}
      onPointerMove={move}
      onPointerLeave={(e) => e.currentTarget.style.setProperty('--mh-ft-g', '0')}
    >
      {children}
    </footer>
  );
}
