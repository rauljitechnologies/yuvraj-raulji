'use client';

import Link from 'next/link';
import { ArrowRight, Plus } from 'lucide-react';
import { useState } from 'react';
import {
  GUIDES,
  GUIDE_GROUPS,
  GUIDE_QUESTIONS,
  type GuideCard,
  type GuideGroup,
} from '../../lib/expertise-guides';
import { techHref } from '../../lib/technology';

/** One photograph per guide, by slug. Paths are complete up to the width. */
const PHOTOS: Readonly<Record<string, readonly [string, number, number]>> = {
  shopify: ['/assets/hero/bags', 800, 1600],
  magento: ['/assets/hero/warehouse', 800, 1600],
  woocommerce: ['/assets/hero/shop', 800, 1600],
  wordpress: ['/assets/home/photo/web', 640, 1120],
  'headless-commerce': ['/assets/hero/cables', 800, 1600],
  'ai-commerce': ['/assets/home/photo/commerce', 640, 1120],
  'ai-search': ['/assets/home/photo/search', 640, 1120],
  'ai-automation': ['/assets/home/photo/systems', 640, 1120],
  'generative-ai': ['/assets/home/photo/ai', 640, 1120],
  'digital-transformation': ['/assets/hero/train', 800, 1600],
  nextjs: ['/assets/hero/code', 800, 1600],
  mixpanel: ['/assets/home/photo/growth', 640, 1120],
};
const OTHER = ['/assets/hero/desk', 800, 1600] as const;

/** Generative AI is covered by a service page, so it carries its own link. */
const guideHref = (g: GuideCard) => g.href ?? techHref(g.slug);

/**
 * One photo card per technology, with a filter over them.
 *
 * Each card names the case against its own subject, so a reader can rule a
 * technology out without opening the guide. The four questions sit in a
 * `<details>`: they are in the HTML with or without JavaScript. The filter is
 * state and not a route, because a page per filter would repeat this one.
 */
export function GuideLedger() {
  const [group, setGroup] = useState<GuideGroup | 'all'>('all');
  const shown = GUIDES.filter((g) => group === 'all' || g.group === group);

  return (
    <>
      <div className="mz-tools">
        <div role="toolbar" aria-label="Filter guides by category">
          {GUIDE_GROUPS.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={group === t.id}
              onClick={() => setGroup(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <p aria-live="polite">
          {shown.length} of {GUIDES.length} shown
        </p>
      </div>

      <ul className="gd">
        {shown.map((g) => {
          const [base, small, large] = PHOTOS[g.slug] ?? OTHER;
          return (
            <li key={g.slug}>
              <div className="gd-top">
                <img
                  src={`${base}-${small}.webp`}
                  srcSet={`${base}-${small}.webp ${small}w, ${base}-${large}.webp ${large}w`}
                  sizes="(max-width: 767px) 92vw, 440px"
                  alt=""
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                />
                <h3>
                  <Link href={guideHref(g)}>{g.name}</Link>
                </h3>
              </div>
              <div className="gd-say">
                <p>{g.summary}</p>
                <p className="gd-no">
                  <b>Think twice when</b> {g.thinkTwice}
                </p>
                <details>
                  <summary>
                    Four quick answers
                    <Plus size={18} aria-hidden="true" />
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
                <Link href={guideHref(g)} className="gd-go">
                  Read the {g.name} guide
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
