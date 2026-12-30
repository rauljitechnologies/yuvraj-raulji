import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Crumb } from '../../lib/schema';
import { JsonLd } from '../json-ld';
import { ContactModalLazy } from '../contact-modal-lazy';
import { NO_SCRIPT_REVEAL_CSS } from '../homepage-sections/rv';
import { Shell } from '../homepage/primitives';
import { SiteFooter } from './footer';
import { WhatsAppFloat } from './whatsapp-float';
import { SiteNav } from './nav';

/**
 * Interior page chrome.
 *
 * Every route other than the homepage renders through `Page`, so the nav, the
 * footer, the enquiry modal, the `.yr-page` token scope and the `#main` skip
 * target are defined once. Before this, /about/ and /insights/ each assembled their
 * own arrangement of a different header, a preloader and a effects layer, and
 * the three pages disagreed about all of it.
 *
 * `.yr-page` is what makes the editorial type scale, the shell width and the
 * rule colours resolve. A `yr-` class outside this wrapper has nothing to
 * resolve against and simply does not paint, which is the guard rail described
 * at the top of app/home.css.
 */
export function Page({
  children,
  schema,
  active,
  scope,
  crumbs,
  footerAsk = true,
}: {
  children: ReactNode;
  /** The page's JSON-LD graph. `object`, not `unknown`: JsonLd serialises it,
      and `unknown` does not satisfy that, so this file has not type-checked
      since the prop was written. */
  schema: object;
  /** Nav label to mark with aria-current. */
  active?: string;
  /** A token scope for the page body, currently only `yr-paper`. It lands on
      `<main>` rather than on `.yr-page` so the ground changes under the
      content while the nav and footer stay the one arrangement they are on
      every route. A page that wants a light band per section puts the class on
      those sections instead and leaves this alone. */
  scope?: string;
  /** The breadcrumb trail, drawn at the foot of the page. It is not above the
      h1: nothing sits above a headline on this site, at the owner's request. */
  crumbs?: Crumb[];
  /** False on a page that closes with `ClosingPerson`, which is the same ask. */
  footerAsk?: boolean;
}) {
  return (
    <>
      <JsonLd data={schema} />

      {/*
        The scroll reveals ship as `opacity:0` in the exported HTML and are
        cleared after hydration, so with scripting off they are never cleared.
        The homepage has rendered this failsafe since it was built; the other 86
        routes had not, and measured against the exported HTML with JavaScript
        disabled a service page had 56 invisible content elements and /about/
        had 45. Crawlers read the DOM and are unaffected, but a reader without
        scripting got a page of headings and nothing under them.

        Inert whenever scripting works, so it costs a scripted visitor nothing.
      */}
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NO_SCRIPT_REVEAL_CSS }} />
      </noscript>

      <div className="yr-page">
        <SiteNav active={active} />
        {/* Film grain. Fixed, non-interactive, purely atmospheric. */}
        <div className="noise" aria-hidden="true" />
        <main id="main" className={scope}>
          {children}
        </main>
        {crumbs ? (
          <Shell className="py-item">
            <Breadcrumbs crumbs={crumbs} />
          </Shell>
        ) : null}
        {/* The footer's closing ask, except on /contact/, where the next
            step is the form the reader is already looking at. */}
        <SiteFooter cta={footerAsk && active !== 'Contact'} />
        <WhatsAppFloat />
      </div>
      <ContactModalLazy />
    </>
  );
}

/**
 * Breadcrumb trail.
 *
 * Takes the same `Crumb[]` that `breadcrumbNode()` turns into BreadcrumbList
 * markup, so the structured data can never claim a path the page does not
 * display. That is the whole reason the array is passed in rather than derived
 * separately in two places.
 *
 * The current page is the last crumb and is not a link, carrying
 * `aria-current="page"` instead.
 */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.href} className="flex items-center gap-2">
              {i > 0 ? (
                <span aria-hidden="true" className="text-small text-ink-faint">
                  /
                </span>
              ) : null}
              {last ? (
                <span aria-current="page" className="yr-label inline-block py-2 text-ink-muted">
                  {c.name}
                </span>
              ) : (
                <Link
                  href={c.href}
                  className="yr-label inline-block py-2 transition-colors duration-200 hover:text-accent-bright"
                >
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
