import type { Metadata } from 'next';
import { SiteFooter } from '../components/chrome/footer';
import { WhatsAppFloat } from '../components/chrome/whatsapp-float';
import { SiteNav } from '../components/chrome/nav';
import { Hero } from '../components/homepage-sections/hero';
import {
  About,
  Clients,
  Faq,
  Notes,
  Problems,
  Process,
  Reviews,
  SelectedWork,
  Services,
} from '../components/homepage-sections/sections';
import { FinalCta } from '../components/homepage-sections/closing';
import { JsonLd } from '../components/json-ld';
import { brandHomeSchema, HOME_DESCRIPTION } from '../lib/schema-brand';
import { OG_IMAGE, SITE_URL } from '../lib/site';
import { ROLE_SEARCH } from '../lib/identity';

/**
 * The title names what is on offer, because that is the query.
 *
 * It has been three things: "AI, Business and eCommerce" (a description of
 * interests, matching no phrase a business searches), then "Senior Software
 * Engineer & eCommerce Architect" (a job title, from when the objective was
 * remote employment), and now this. The objective is freelance client work,
 * so the title leads with the word that qualifies the visitor.
 *
 * The H1, this title, the meta description and the Person node all resolve
 * against lib/identity.ts. Three different descriptions of one person across
 * title, heading and markup is the fastest way to stop a search engine
 * resolving an entity confidently, and that was the state of this file twice.
 *
 * ── Why it is `ROLE_SEARCH` here and `ROLE_LINE` everywhere else ─────
 *
 * It was the name joined to `ROLE_LINE`, which is 41 characters of a ~60
 * character budget and names no discipline: a homepage whose entire subject
 * is eCommerce, AI and Next.js had none of those three words in the one
 * element a search result renders largest. /about/, /contact/ and
 * /experience/ still take `ROLE_LINE`, because on those pages the occupation
 * IS the subject.
 *
 * The three terms in `ROLE_SEARCH` were picked against lib/content-map.ts so
 * none of them is another page's primary keyword; the note over the constant
 * has that reasoning. The name still leads, because `yuvraj raulji` is this
 * page's own primary keyword and a navigational query is most of its traffic.
 *
 * 49 characters.
 */
const title = `Yuvraj Raulji | ${ROLE_SEARCH}`;

export const metadata: Metadata = {
  title,
  description: HOME_DESCRIPTION,
  /**
   * Client-acquisition terms, per §13, plus the personal brand.
   *
   * Entities rather than a density list: every term is a subject the page
   * discusses in visible prose, and none is repeated to hit a count.
   *
   * They read as employment queries before this: "Senior Software Engineer",
   * "Remote Software Engineer", "eCommerce Technical Lead". Those are what a
   * candidate targets. These are what a business types when it wants someone
   * to build something.
   */
  keywords: [
    'Yuvraj Raulji',
    'Senior Software Developer',
    'Technology Partner',
    'Magento 2 Developer',
    'Shopify Developer',
    'eCommerce Development Services',
    'Remote Magento Developer',
    'Shopify Plus Development',
    'Next.js Developer',
    'Full Stack Developer',
    'Headless Commerce Development',
    'Remote eCommerce Developer',
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title,
    description: HOME_DESCRIPTION,
    url: `${SITE_URL}/`,
    siteName: 'Yuvraj Raulji',
    type: 'website',
    locale: 'en_US',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

/**
 * ══════════════════════════════════════════════════════════════════════════
 * HOME — eleven sections
 * ══════════════════════════════════════════════════════════════════════════
 *
 * A floating pill header over a full-height hero, a wall of forty-eight
 * client marks, a before/after card, services as six chapters threaded on a
 * scroll-filled rail, a work carousel, an about plate, a snap rail of
 * process cards, the reviews wall, a `<details>` FAQ, three article cards
 * and a closing band.
 *
 * Everything it paints with is in app/mh.css, and the note at the top of that
 * file says why the design is a stylesheet of named classes rather than
 * Tailwind utilities.
 *
 * ── THE ORDER, AND WHAT IT ANSWERS ───────────────────────────────────────
 *
 * A buyer arrives with four questions and about eight seconds: who is this,
 * what can I buy, has he built it before, and what do I do next. Eleven
 * sections, each answering one of those or removing one objection to it:
 *
 *    1  Hero          who, what the work produces, the four checkable
 *                     numbers behind it, and one next step
 *    2  Clients       forty-eight brands delivered for, and the stack
 *    3  Problems      the symptom the reader arrived with, and its answer
 *    4  Services      what can actually be bought, as six chapters
 *    5  Work          has he built it before
 *    6  About         who is behind it
 *    7  Process       how an engagement runs, so the risk is legible
 *    8  Reviews       social proof — and see the note in sections.tsx
 *    9  FAQ           the last objections
 *   10  Notes         evidence of thinking, for a reader not ready to buy
 *   11  Closing band  the ask
 *
 * It was twelve. The figures were a band of four tiles at position three and
 * they are in the hero's right column now, which puts the claim and its
 * proof in one viewport instead of a scroll apart.
 *
 * Services is fourth, not twelfth. That is the one ordering decision worth
 * calling out: on the page this replaced, a buyer passed the problems, the
 * figures, a four-area capability matrix, a 32-item technology grid, an AI
 * position, six case studies, a belief band and nine reasons before reaching
 * the first list of things that could be bought. Eleven sections ahead of the
 * offer is the most expensive thing on a page whose objective is enquiries.
 *
 * ── THE GROUND ───────────────────────────────────────────────────────────
 *
 * Charcoal throughout, with the rhythm carried by how far each surface sits
 * off it: the problem band and the closing card lift to --mh-card, the
 * client wall is forty-eight white tiles, and individual tiles invert inside
 * the process rail. The paper-with-two-ink-bands arrangement this replaced,
 * and the strict light/dark alternation before that, are written up on
 * `Section` in components/ui/index.tsx, which the other 85 routes still
 * use.
 *
 * `Section`, `Container` and the Motion reveal wrappers are deliberately NOT
 * used here. They own a ground, a 1200px shell and a 65ch measure, and this
 * design has a 1376px shell, a clamped gutter and full-bleed marquees; asking
 * them to express that meant overriding every prop they have.
 *
 * ── WHERE THE SECTIONS THAT WENT STILL LIVE ──────────────────────────────
 *
 * Nothing was deleted. The content is in lib/ and never moved; what moved is
 * which page reads it. Capabilities and the ecosystem are on /expertise/, the
 * AI tracks on /ai/, the nine reasons and the certification on /about/,
 * engagement models on /how-we-work/, the FAQs past HOME_FAQ_COUNT on /faq/,
 * and the contact form on /contact/. Each slice is taken against a named constant or the
 * array's own order — `HOME_FAQ_COUNT`, `WRITING`, `PROJECTS` — never a magic
 * number, so the two halves cannot overlap or leave a gap.
 *
 * ── RENDERING ────────────────────────────────────────────────────────────
 *
 * Every section is a server component reading module-scope data, so the page
 * prerenders to static HTML: next.config.mjs sets `output: 'export'`, which
 * is prerender-at-build rather than render-per-request, and there is no Node
 * server in front of it.
 *
 * The JavaScript it ships is the header (one scroll listener, the lens and
 * the sheet), the work carousel, the services rail and the floating WhatsApp
 * button. Nothing above the fold waits on any of it.
 */
export default function Home() {
  return (
    <>
      <JsonLd data={brandHomeSchema()} />

      {/*
        No reveal failsafe here any more.

        This page had a <noscript> block switching `.yr-rv` back on, because
        the Motion wrappers serialise `opacity: 0` into the exported HTML and
        clear it after hydration and an IntersectionObserver — so a reader
        with a failed chunk got a painted but empty page.

        Nothing on this page reveals from Motion now. Every section is
        painted on the first frame; the only two client components are the
        work carousel and the services rail, and both render readable
        content before their JavaScript arrives (the carousel shows slide
        one, the rail shows all six chapters at full opacity). There is
        nothing left to fail open.
      */}

      {/*
        `overflow-x: clip` and not `hidden`.

        Both suppress a horizontal scrollbar and neither prevents the
        overflow, which is the state the audit found this page in. It is the
        last line of defence rather than the first: the carousel that leaked
        1,250px of horizontal scroll is six slides stacked in one grid cell
        now (see the note in components/homepage-sections/interactive.tsx),
        the marquees are masked tracks inside `overflow: hidden` rows, and
        scripts/check-overflow.mjs measures the exported HTML with both
        classes stripped so a regression fails the build.
      */}
      <div className="mh-main [overflow-x:clip]">
        <SiteNav />

        <main id="main">
          <Hero />
          <Clients />
          <SelectedWork />
          <Problems />
          <Services />
          <About />
          <Process />
          {/* Renders nothing until a client approves a quote in writing. */}
          <Reviews />
          <Faq />
          <Notes />
          <FinalCta />
        </main>

        {/* No ask in the footer here: `FinalCta` above it is the ask, and
            two dark panels 500px apart both saying "start a project" is
            what the old footer band did wrong. */}
        <SiteFooter cta={false} />
        <WhatsAppFloat />
      </div>
    </>
  );
}
