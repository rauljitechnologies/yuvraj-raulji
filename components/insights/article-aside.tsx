'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Check, Link2 } from 'lucide-react';
import type { Heading } from '../../lib/articles';
import { CONTACT } from '../../lib/contact';
import { ROLE } from '../../lib/identity';
import { SocialIcon } from '../ui/icons';

/** Scroll-spy over the server-generated heading ids. */
function useTocActive(toc: readonly Heading[]) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (toc.length < 2) return;
    const els = toc.map((h) => document.getElementById(h.id)).filter(Boolean) as HTMLElement[];
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-15% 0px -70% 0px' },
    );
    els.forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, [toc]);
  return active;
}

/* Plain anchors: the address keeps the section, so a reader can share it. */
function TocLinks({ toc, active }: { toc: readonly Heading[]; active?: string }) {
  return (
    <ol>
      {toc.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} aria-current={active === h.id ? 'location' : undefined}>
            {h.t}
          </a>
        </li>
      ))}
    </ol>
  );
}

/** On a phone the contents stay folded, so the article starts on the first screen. */
export function TocFold({ toc }: { toc: readonly Heading[] }) {
  if (toc.length < 2) return null;
  return (
    <details className="ar-fold">
      <summary>On this page</summary>
      <nav aria-label="On this page">
        <TocLinks toc={toc} />
      </nav>
    </details>
  );
}

export interface ArticleService {
  href: string;
  label: string;
}

export function ArticleAside({
  toc,
  title,
  services,
}: {
  toc: readonly Heading[];
  title: string;
  services: readonly ArticleService[];
}) {
  const active = useTocActive(toc);
  const [copied, setCopied] = useState(false);

  const share = (net: 'li' | 'x' | 'wa') => {
    const u = encodeURIComponent(location.href);
    const t = encodeURIComponent(title);
    const urls = {
      li: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
      x: `https://twitter.com/intent/tweet?url=${u}&text=${t}`,
      wa: `https://wa.me/?text=${t}%20${u}`,
    };
    window.open(urls[net], '_blank', 'noopener');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard unavailable: nothing to report. */
    }
  };

  return (
    <aside className="ar-side" aria-label="About this article">
      <div className="ar-card">
        <div className="ar-who">
          <img
            src="/assets/home/yr-mark-v3-168.webp"
            alt=""
            width={168}
            height={168}
            loading="lazy"
            decoding="async"
          />
          <p>
            <Link href="/about/">Yuvraj Raulji</Link>
            <span>{ROLE}</span>
          </p>
        </div>
        <p>I do this work for online stores. These pages explain what it covers:</p>
        <ul>
          {services.map((s) => (
            <li key={s.href}>
              <Link href={s.href}>
                {s.label}
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <a className="ar-ask" href={CONTACT.whatsapp} target="_blank" rel="noopener">
          Ask me on WhatsApp
        </a>
      </div>

      <div className="ar-share">
        <b>Share</b>
        <button type="button" onClick={() => share('li')}>
          <SocialIcon name="linkedin" />
          LinkedIn
        </button>
        <button type="button" onClick={() => share('wa')}>
          <SocialIcon name="whatsapp" />
          WhatsApp
        </button>
        <button type="button" onClick={() => share('x')}>
          <SocialIcon name="x" />
          X
        </button>
        <button type="button" onClick={copyLink}>
          {copied ? (
            <Check size={16} strokeWidth={2.4} aria-hidden="true" />
          ) : (
            <Link2 size={16} strokeWidth={2.2} aria-hidden="true" />
          )}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
        </button>
      </div>

      {/* Last, so it can stay in view while the article scrolls. */}
      {toc.length > 1 ? (
        <nav className="ar-toc" aria-label="On this page">
          <b>On this page</b>
          <TocLinks toc={toc} active={active} />
        </nav>
      ) : null}
    </aside>
  );
}

/** Reading-progress bar pinned under the header. */
export function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setPct(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="ar-progress" aria-hidden="true">
      <div style={{ width: `${pct}%` }} />
    </div>
  );
}
