import { Portrait } from '../components/chrome/portrait-frame';
import type { Metadata } from 'next';
import { Page } from '../components/chrome/page';
import { Btn, Section, Shell } from '../components/homepage/primitives';
import './home.css';
import { ReadNext } from '../components/chrome/home-sections';
import { Head, ToneHero } from '../components/platform/parts';
import './platform.css';

/**
 * The page a reader lands on when a URL does not exist.
 *
 * ── What was here before ────────────────────────────────────────────────────
 *
 * The framework default: the title "404: This page could not be found.", a
 * number and a sentence in inline styles, on a white page with no header, no
 * footer, no branding and no links. A reader arriving from a stale bookmark, a
 * broken citation or a mistyped path hit a dead end with no way back into the
 * site, which is the most expensive place to lose someone because they were
 * already interested enough to follow a link.
 *
 * ── Why it is built out of `Page` ───────────────────────────────────────────
 *
 * So it cannot drift. The header, the footer and the ground are the ones every
 * other route renders, from the same components, which means this page gets the
 * navigation, the platform list and the contact details for free and keeps them
 * without anyone remembering to.
 *
 * ── The four exits ──────────────────────────────────────────────────────────
 *
 * Not a search box, and not a link to the homepage alone. A reader who followed
 * a dead link wanted something specific, and the four destinations below are the
 * four things this site is: what I work on, what I have built, what I have
 * written, and how to start a conversation. The footer under them carries the
 * full platform list for anyone who wanted a particular technology.
 *
 * ── Status code ─────────────────────────────────────────────────────────────
 *
 * Under `output: 'export'` this renders to `404.html`, which the host serves
 * with a real 404. That matters: a styled page served as 200 is a soft 404 and
 * is worse for search than the default page was. robots.txt already disallows
 * /404/ and /_not-found/ so the route itself is never indexed.
 */

export const metadata: Metadata = {
  title: 'Page not found | Yuvraj Raulji',
  description:
    'That page does not exist. The commerce, AI and technology pages, the work and the writing are all one click from here.',
  /* This override is load-bearing, not belt and braces. The root layout sets a
     site-wide default of `index, follow`, and the framework emits its own
     `noindex` for this route, so leaving this out ships a page carrying two
     robots tags that contradict each other. Stating it here makes both tags
     agree. No canonical: a page that must never be indexed should not nominate
     a preferred version of itself, and robots.txt disallows /404/ as well. */
  robots: { index: false, follow: true },
};

const EXITS = [
  { href: '/expertise/', label: 'Expertise', note: 'Commerce platforms, AI and the limits of each' },
  { href: '/work/', label: 'Work', note: 'Six builds, and the decision inside each one' },
  { href: '/insights/', label: 'Insights', note: 'Writing on commerce technology and architecture' },
  { href: '/hire/', label: 'Hire', note: 'Three engagement shapes, and what this is not' },
] as const;

export default function NotFound() {
  return (
    <Page schema={{}} scope="yr-paper pf pf--graphite">
      <ToneHero
        lines={['That page does not exist.', 'These do.']}
        lede="The address may have changed, or it may never have been one. Nothing is lost: the four places below cover everything on this site, and the footer carries every platform page."
        /* Lazy on purpose. Next.js puts this page in the payload of every other
           page, so an eager photo here was downloaded first on all of them. */
        media={<Portrait of="polo" sizes="(max-width: 899px) 92vw, 620px" />}
      >
        <Btn href="/">Go to the homepage</Btn>
        <Btn href="/contact/" variant="ghost">
          Ask me
        </Btn>
      </ToneHero>
      <Section id="exits" labelledBy="exits-title">
        <Shell>
          <Head id="exits-title" lines={['Start from', 'one of these.']} />
          <ReadNext under="exits-title" links={EXITS} />
        </Shell>
      </Section>
    </Page>
  );
}
