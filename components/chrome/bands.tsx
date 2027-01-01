import Link from 'next/link';
import type { ReactNode } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Bot,
  Boxes,
  Building2,
  ChartLine,
  Check,
  Code2,
  CreditCard,
  Gauge,
  LayoutTemplate,
  Lightbulb,
  Network,
  Plug,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  TriangleAlert,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import { articleSrcSet } from '../../lib/images';
import { POSTS } from '../../lib/posts';
import { PhotoTabs } from '../homepage-sections/photo-tabs';
import { ContactButton } from '../homepage/contact-button';
import type { HeroPhotoName } from './hero-photo';

/**
 * The visual sections of the platform, service and hub pages.
 *
 * Each one draws the page's own content from lib/: the diagrams show the
 * items the lists beside them name, and nothing here adds a figure. All of it
 * is server-rendered; the tabs are the only client code.
 */

const ICONS: readonly (readonly [RegExp, LucideIcon])[] = [
  [/migrat|replatform|move/i, ArrowLeftRight],
  [/upgrade|sync|workflow|automation|operations/i, RefreshCw],
  [/security|patch|compliance/i, ShieldCheck],
  [/perform|speed|vitals|cach/i, Gauge],
  [/\bseo\b|search|geo|aeo/i, Search],
  [/analytics|tracking|conversion|growth|measure|data|dashboard/i, ChartLine],
  [/\b(ai|agents?|rag|llms?|generative)\b/i, Bot],
  [/checkout|payment/i, CreditCard],
  [/integrat|api|erp|crm|plug/i, Plug],
  [/architect|headless|infrastructure|platform/i, Network],
  [/consult|strategy|decision|review|planning/i, Lightbulb],
  [/maintenance|support/i, Wrench],
  [/b2b|enterprise|adobe/i, Building2],
  [/theme|design|experience|storefront|next\.js|react/i, LayoutTemplate],
  [/module|plugin|app|catalog/i, Boxes],
  [/shop|commerce|store/i, ShoppingBag],
];

export function SubjectIcon({ of }: { of: string }) {
  const Icon = ICONS.find(([subject]) => subject.test(of))?.[1] ?? Code2;
  return (
    <span className="bd-ico" aria-hidden="true">
      <Icon size={20} strokeWidth={1.8} />
    </span>
  );
}

function BandPhoto({ name, sizes }: { name: HeroPhotoName; sizes: string }) {
  return (
    <img
      src={`/assets/hero/${name}-800.webp`}
      srcSet={`/assets/hero/${name}-800.webp 800w, /assets/hero/${name}-1600.webp 1600w`}
      sizes={sizes}
      alt=""
      width={800}
      height={450}
      loading="lazy"
      decoding="async"
    />
  );
}

/** A subject in the middle and what connects to it on either side. */
export function HubDiagram({ centre, items }: { centre: string; items: readonly string[] }) {
  const half = Math.ceil(items.length / 2);
  const sides = [items.slice(0, half), items.slice(half)];
  return (
    <div className="bd-hub" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {sides.map((side, s) =>
          side.map((item, i) => {
            const y = ((i + 0.5) / side.length) * 100;
            const x = s === 0 ? 30 : 70;
            return <path key={item} d={`M${x} ${y} C ${s === 0 ? 42 : 58} ${y}, ${s === 0 ? 40 : 60} 50, 50 50`} />;
          }),
        )}
      </svg>
      <ul>
        {sides[0].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <b>{centre}</b>
      <ul>
        {sides[1].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** Capability groups as tabs, each a list beside its own diagram. */
export function CapabilityTabs({
  name,
  groups,
}: {
  name: string;
  groups: readonly { group: string; items: readonly string[] }[];
}) {
  return (
    <PhotoTabs
      id="capability"
      label={`What can be built with ${name}`}
      look="pills"
      tabs={groups.map((g) => ({
        key: g.group.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        tab: g.group,
        panel: (
          <div className="bd-cap">
            <div>
              <SubjectIcon of={g.group} />
              <h3>{g.group}</h3>
              <ul className="bd-checks">
                {g.items.map((item) => (
                  <li key={item}>
                    <Check size={18} strokeWidth={2.4} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <HubDiagram centre={name} items={g.items} />
          </div>
        ),
      }))}
    />
  );
}

/** Problems, each on one card with the answer to it. */
export function Pairs({
  rows,
}: {
  rows: readonly { title: string; body: string; answer: string }[];
}) {
  return (
    <ul className="bd-grid" data-n={rows.length}>
      {rows.map((r) => (
        <li key={r.title} className="bd-pair">
          <div>
            <span className="bd-mark" data-tone="problem" aria-hidden="true">
              <X size={16} strokeWidth={2.6} />
            </span>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
          </div>
          <p className="bd-answer">
            <span className="bd-mark" aria-hidden="true">
              <Check size={16} strokeWidth={2.6} />
            </span>
            <span>{r.answer}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}

/** A photograph and a heading over a grid of linked services. */
export function ServicePanel({
  title,
  body,
  photo,
  items,
}: {
  title: string;
  body?: string;
  photo: HeroPhotoName;
  items: readonly { href: string; label: string; body: string }[];
}) {
  return (
    <div className="bd-panel">
      <div className="bd-panel-top">
        <div>
          <h3>{title}</h3>
          {body ? <p>{body}</p> : null}
        </div>
        <BandPhoto name={photo} sizes="(max-width: 900px) 92vw, 640px" />
      </div>
      <ul className="bd-items">
        {items.map((s) => (
          <li key={s.href}>
            <Link href={s.href}>
              <SubjectIcon of={s.label} />
              <span>
                <b>{s.label}</b>
                <span>{s.body}</span>
              </span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
        <li className="bd-ask">
          <p>Not sure which one you need?</p>
          <ContactButton variant="primary">Ask me</ContactButton>
        </li>
      </ul>
    </div>
  );
}

/** Where a technology fits, and where it does not, at the same size. */
export function FitCards({
  good,
  twice,
  titles = ['Good fit', 'Think twice'],
}: {
  good: readonly string[];
  twice: readonly string[];
  titles?: readonly [string, string];
}) {
  return (
    <div className="bd-fit">
      <div>
        <h3>{titles[0]}</h3>
        <ul className="bd-checks">
          {good.map((g) => (
            <li key={g}>
              <Check size={18} strokeWidth={2.4} aria-hidden="true" />
              {g}
            </li>
          ))}
        </ul>
      </div>
      <div className="bd-dark">
        <h3>{titles[1]}</h3>
        <ul className="bd-checks">
          {twice.map((t) => (
            <li key={t}>
              <TriangleAlert size={18} strokeWidth={2} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** A comparison table. `lead` marks the first column after the row titles. */
export function CompareTable({
  caption,
  first,
  columns,
  rows,
  lead = false,
}: {
  caption: string;
  first: string;
  columns: readonly string[];
  rows: readonly { head: string; cells: readonly string[] }[];
  lead?: boolean;
}) {
  return (
    <div className="bd-table" data-lead={lead} role="region" aria-label={`Table: ${caption}`} tabIndex={0}>
      <table role="table">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">{first}</th>
            {columns.map((c) => (
              <th key={c} scope="col" role="columnheader">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((r) => (
            <tr key={r.head} role="row">
              <th scope="row" role="rowheader">{r.head}</th>
              {r.cells.map((cell, i) => (
                <td key={`${r.head}-${columns[i]}`} role="cell" data-label={columns[i]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The architecture as a stack of plates, beside the layers it is made of. */
export function LayerStack({
  layers,
}: {
  layers: readonly { name: string; detail: string; tech: readonly string[] }[];
}) {
  return (
    <div className="bd-stack">
      <div className="bd-plates" data-n={layers.length} aria-hidden="true">
        {layers.map((l) => (
          <span key={l.name}>{l.name}</span>
        ))}
      </div>
      <ol>
        {layers.map((l) => (
          <li key={l.name}>
            <h3>{l.name}</h3>
            <p>{l.detail}</p>
            <ul>
              {l.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The process as rows beside a photograph. */
export function ProcessBand({
  heading,
  lede,
  photo,
  steps,
}: {
  heading: ReactNode;
  lede: ReactNode;
  photo: HeroPhotoName;
  steps: readonly { title: string; body: string; note?: string }[];
}) {
  return (
    <div className="bd-process">
      <BandPhoto name={photo} sizes="(max-width: 900px) 92vw, 520px" />
      <div>
        {heading}
        <p className="mh-lead">{lede}</p>
        <ol>
          {steps.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>
                {s.body}
                {s.note ? <b>{s.note}</b> : null}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Articles as cards under their own covers. */
export function PostCards({ slugs }: { slugs: readonly string[] }) {
  const posts = slugs.filter((s) => POSTS[s]).map((slug) => ({ slug, ...POSTS[slug] }));
  if (!posts.length) return null;
  return (
    <div className="bd-posts">
      <h3>Guides on this subject</h3>
      <ul className="bd-grid" data-n={posts.length}>
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/insights/${p.slug}/`} className="bd-post">
              <img
                src={p.img}
                srcSet={articleSrcSet(p.img)}
                sizes="(max-width: 767px) 92vw, 640px"
                alt=""
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
              />
              <span>
                <b>{p.title}</b>
                <span>{p.excerpt}</span>
                <i>{p.readTime}</i>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
