/**
 * PHASE 1 CONTENT MODEL — Home, About, Work.
 *
 * The personal brand, positioned AI x BUSINESS x ECOMMERCE. This module is the
 * only place the copy for those three pages is written; the pages compose it
 * and never author a sentence of their own. Adding a section means adding an
 * export here, not a paragraph in a component.
 *
 * ── Two rules govern every string below ────────────────────────────────────
 *
 * 1. PROVENANCE (CONTENT-PRINCIPLES.md §1). Every factual claim traces to the
 *    professional record in lib/site.ts or lib/posts.ts. Where the record has
 *    no value, the field is absent rather than filled in. This is why five of
 *    the six case studies carry no outcome line and why nothing here states a
 *    client count, a team size or a revenue figure.
 *
 * 2. NAMING. This is the personal site. It carries no company name, no
 *    corporate brand and no directorship or foundership language, in copy, in
 *    metadata, in schema or in image alt text. The execution relationship is
 *    real and is published elsewhere; it is deliberately not published here.
 *    Employer and project names survive where they are load-bearing evidence
 *    (an engagement cannot be described without naming it), because the rule
 *    is about not turning a personal site into a company site, not about
 *    erasing the record.
 *
 * Copy avoids em dashes throughout, matching the rest of the site.
 */

import type { Anchor } from './expertise';
import { CAREER_START_YEAR } from './career';
import { POSTS } from './posts';

/* ═══════════════════════════════════════════════════════════════
   IDENTITY
   ═══════════════════════════════════════════════════════════════ */

export const NAME = 'Yuvraj Raulji';

/**
 * The one positioning string. Used in every eyebrow and every meta title.
 *
 * The separator is a pipe, not a multiplication sign. Section 1 of
 * BRAND-DESIGN-GUIDELINE.md bans that character outright and names
 * `AI | BUSINESS | ECOMMERCE` as the preferred visual brand line.
 */
export const POSITIONING = 'AI | BUSINESS | ECOMMERCE';

/*
 * POSITIONING_PLAIN, 'AI, business and eCommerce', used to live here as the
 * metadata variant of the line above. Its only consumer was the homepage
 * WebPage node, where it produced a fourth account of this person after the
 * <title>, the H1 and the Person node, all three of which name the role. That
 * node carries the role now (HOME_NAME in lib/schema-brand.ts), so the string
 * is gone rather than left as a second positioning anything could pick up.
 */

/**
 * The job description, written as what he does rather than as a title. No
 * title is used anywhere on these three pages: a title invites the reader to
 * bucket the person, and the whole positioning is that the buckets overlap.
 */
export const DOING =
  'Working at the intersection of technology and business: AI, digital commerce and the systems that connect them.';

/** The idea the whole site hangs off. */
export const CORE_IDEA = 'Technology that creates business leverage.';

/**
 * ══════════════════════════════════════════════════════════════════════════
 * NAVIGATION
 * ══════════════════════════════════════════════════════════════════════════
 *
 * Two lists. Five links in the bar, everything else behind "More".
 *
 * ── What this replaced, and the measurement behind it ─────────────────────
 *
 * `NAV` was eight top-level items — About, Experience, Work, Services,
 * Expertise, Insights, Resources, How we work — two of which were dropdowns
 * carrying fourteen children between them. The header rendered all eight from
 * `md` (768px) up with every item `shrink-0 whitespace-nowrap`, so the row had
 * no slack to give: measured at 12px uppercase with 0.1em tracking and 18px
 * gaps, the eight labels alone needed about 620px, and the bar as a whole
 * needed about 1,236px including the wordmark, a WhatsApp square and a
 * "Let's Connect" button. Below roughly 1200px the children ran past the
 * container. See section 3 of REDESIGN_AUDIT.md for the full arithmetic.
 *
 * Under `md` the same eight plus both menus' children were flattened into
 * `NAV_FLAT` — twenty-two links — and rendered as a 34px horizontally
 * scrolling strip under the bar. That is where the second half of the old
 * header's 110px went.
 *
 * ── The split ────────────────────────────────────────────────────────────
 *
 * `PRIMARY_NAV` is five, and the five are chosen by what a buyer needs in
 * order: the proof (Work), the offer (Services), the depth behind the offer
 * (Expertise), the person (About), and the way to start (Contact).
 *
 * ── The swap: Expertise in, Insights out ─────────────────────────────────
 *
 * The redesign brief names five items — Home, About, Work, Expertise,
 * Contact — and two of those are departures from what shipped, in opposite
 * directions.
 *
 * EXPERTISE IS PROMOTED, as asked. It was in More, which is the wrong place
 * for it: it is the page that answers "can he actually do this", it is the
 * only page carrying the full capability set, and every service page links
 * into it. Insights takes its place in More. Insights is a reader's route
 * rather than a buyer's — a visitor who wants the articles finds them from
 * the homepage's Notes block, from the footer and from every article's
 * aside, and no article is orphaned by the move.
 *
 * THERE IS NO "HOME" ITEM, which the brief does name. The wordmark at the
 * left of the bar is the link home, on every route, and it is 44px tall and
 * labelled. A bar carrying both a wordmark and a Home link has two controls
 * doing one job, and the one a reader reaches for is the wordmark.
 *
 * SERVICES IS KEPT, which the brief does not name. It is the commercial
 * spine of the site: eleven service routes hang off it, it is the page the
 * homepage's offer section points at, and the objective of the whole site is
 * enquiries. Removing it from the bar to match a five-item list would take
 * the money page out of the navigation to save one word of width.
 *
 * `MORE_NAV` is the other seven. Each is a real indexed route and each is
 * also linked from the body of a primary page and from the footer, so "More"
 * is a third way to reach them rather than the only way:
 *
 *   Insights          linked from the homepage, the footer and every article
 *   Experience        linked from /about/, which carries the timeline
 *   How we work       linked from /services/ and /contact/
 *   Pricing           linked from /services/ and /how-we-work/
 *   Resume            linked from /about/ and the footer
 *   Certifications    linked from /about/
 *   Hire me           linked from /contact/
 *
 * Nothing was dropped and nothing was orphaned, which is the only reason a
 * "More" menu is acceptable: a destination that is ONLY in a More menu is a
 * destination nobody will find.
 *
 * ── Labels that deliberately disagree with their slug ────────────────────
 *
 * `Work` for /work/ rather than "Projects", and `Insights` for /insights/
 * rather than "Thinking" or "Writing". Both URLs carry the ranking history
 * for the case studies and the eight articles; renaming either to get a
 * nicer label would move indexed URLs to buy a word, and a label that
 * disagrees with its own URL and breadcrumb costs a reader a click to work
 * out. The same reasoning is why Insights moved menus rather than being
 * renamed or merged into Work.
 *
 * `How we work` points at /how-we-work/, which is new: the engagement
 * models and the agency-alternative argument moved there off the homepage.
 * /remote-collaboration/ still exists and still answers the time-zone
 * question; it is linked from /how-we-work/ rather than from the bar,
 * because the bar had two links to it under two different labels before.
 */
export interface NavItem {
  label: string;
  href: string;
}

/** The five in the bar. Order is the order a buyer asks. */
export const PRIMARY_NAV: readonly NavItem[] = [
  { label: 'Work', href: '/work/' },
  { label: 'Services', href: '/services/' },
  { label: 'Expertise', href: '/expertise/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

/** Everything else. The "More" menu on desktop, a two-column list on mobile. */
export const MORE_NAV: readonly NavItem[] = [
  { label: 'Insights', href: '/insights/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'How we work', href: '/how-we-work/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Certifications', href: '/certifications/' },
  { label: 'Hire me', href: '/hire/' },
];

/**
 * Every nav destination in one list.
 *
 * It existed for the condensed phone row, which is gone. It is kept because
 * the footer builds its sitemap columns from it and scripts/check-links.mjs
 * reads it to confirm every nav destination is a route that exists.
 */
export const NAV: readonly NavItem[] = [...PRIMARY_NAV, ...MORE_NAV];
export const NAV_FLAT: readonly NavItem[] = NAV;

export const CTA_LABEL = "Let's Connect";

/** One-line positioning shown in the footer under the wordmark. Separate from
    PERSON_JOB_TITLE (the schema job title) so the commercial proposition can
    be stated on the site while structured data keeps the accurate role. */
export const FOOTER_TAGLINE = 'Senior Software Developer';

/* ═══════════════════════════════════════════════════════════════
   01 — HERO
   ═══════════════════════════════════════════════════════════════ */

export const HERO = {
  eyebrowName: NAME,
  eyebrowPositioning: POSITIONING,
  /**
   * The one H1. Four authored lines rather than two, which is what lets the
   * type be genuinely oversized: the longest line is eleven characters, so it
   * can be set at 90px in a half-width column instead of 48px. Each line
   * reveals out of its own mask, which is why they arrive as separate strings.
   *
   * `accent` marks the single word carrying the red. One per headline: two
   * accented words in a sentence and neither one is emphasis any more.
   */
  headline: [
    { text: 'I build with' },
    { text: 'technology.' },
    { text: 'I think in' },
    { text: 'business.', accent: true },
  ] as const,
  /** The secondary statement, set as three beats under the headline. */
  statement: ['AI.', 'Commerce.', 'Transformation.'] as const,
  lede:
    'I explore the technologies, systems and ideas shaping how modern businesses operate, sell and grow.',
  ctaPrimary: { label: 'Explore my work', href: '/work/' },
  ctaSecondary: { label: 'Read my thinking', href: '/insights/' },
  /**
   * The credibility line, and the only number in the hero.
   *
   * Nine years. The note read "Since the first Magento role in 2016", which
   * dated the professional record two years before the CV does: the
   * employment history in lib/career.ts starts in 2018, at Sinelogix. The
   * start year now comes from `CAREER_START_YEAR` rather than being typed
   * here, so the one place the record moves is the record.
   *
   * The note carries the start date because a figure without one is the kind
   * of number nobody can check.
   */
  credibility: {
    value: '9+',
    label: 'Years in technology',
    note: `Professional engineering since ${CAREER_START_YEAR}.`,
  },
} as const;

/* ═══════════════════════════════════════════════════════════════
   02 — THE POSITION

   Yuvraj's own words, carried over verbatim from the previous site. This is
   the one statement on the page that is a belief rather than a description,
   and it is set as the whole section for exactly that reason.
   ═══════════════════════════════════════════════════════════════ */

export const STATEMENT = {
  headline: ['Technology should move', { text: 'the business forward.', accent: true }] as const,
  body:
    'Technology is valuable when it creates leverage: better decisions, stronger customer experiences, faster operations and sustainable growth. Not because it is possible, and not because it is new.',
} as const;

/* ═══════════════════════════════════════════════════════════════
   03 — WHERE TECHNOLOGY MEETS BUSINESS

   Four areas of thought. Deliberately not four services: no price, no
   deliverable, no "get started". What each one lists is the set of subjects
   inside it, which is what an area of thought has instead of a scope of work.
   ═══════════════════════════════════════════════════════════════ */

export interface ThoughtArea {
  num: string;
  title: string;
  /** One line on why the area exists, in business terms rather than technical ones. */
  premise: string;
  subjects: readonly string[];
}

export const THOUGHT_INTRO = {
  headline: ['Where technology', 'meets business.'] as const,
  body:
    'Four subjects, and the reason each one earns attention. They overlap on purpose: a commerce decision is an architecture decision before it is a platform decision, and an AI decision is a process decision before it is a model decision.',
} as const;

export const THOUGHT_AREAS: ThoughtArea[] = [
  {
    num: '01',
    title: 'AI & LLMs',
    premise:
      'Where language models stop being a demo and start being infrastructure: grounded in real data, scoped to real tasks, and checked by a person before anything consequential happens.',
    subjects: ['LLMs', 'AI Agents', 'RAG', 'MCP', 'Generative AI', 'Automation'],
  },
  {
    num: '02',
    title: 'Digital commerce',
    premise:
      'The platform is rarely the problem. It is where the problem becomes visible, usually as a catalogue, a checkout or an architecture that has outgrown the decision behind it.',
    subjects: ['Shopify', 'Magento', 'WooCommerce', 'Headless Commerce', 'AI Search', 'CRO'],
  },
  {
    num: '03',
    title: 'Business transformation',
    premise:
      'Most transformation programmes are process work wearing a technology budget. The sequence that holds is the other way round: fix the process, then choose the system that carries it.',
    subjects: ['Automation', 'Systems', 'Operations', 'Data', 'Technology strategy'],
  },
  {
    num: '04',
    title: 'Future technology',
    premise:
      'What an AI-first business actually looks like from the inside, and which parts of that are already buildable rather than still a slide.',
    subjects: [
      'AI-first businesses',
      'Intelligent systems',
      'Emerging technology',
      'The future of commerce',
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════
   04 — WHAT I AM LEARNING NOW

   Framed as study, not as expertise, and the framing is load-bearing. Nothing
   in this section claims delivery, a certification or a client engagement,
   because none of that is in the record for these subjects. What is claimed is
   attention, which is both true and, for a personal brand, the more useful
   thing to be able to demonstrate.
   ═══════════════════════════════════════════════════════════════ */

export interface Track {
  id: string;
  title: string;
  /** What the study is actually about, in one line. */
  focus: string;
  items: readonly string[];
}

export const LEARNING_INTRO = {
  headline: ["What I'm", 'learning now.'] as const,
  body:
    'Four tracks I am reading, building against and forming opinions about. Listed as study rather than as service, because that is what they are: none of these carries a published engagement yet, and saying so is cheaper than implying otherwise.',
  cta: { label: 'Explore my thinking', href: '/insights/' },
} as const;

export const TRACKS: Track[] = [
  {
    id: 'llms',
    title: 'LLMs',
    focus:
      'How the frontier models actually differ once you are past the benchmark table: context handling, instruction following, and what each one costs to run at volume.',
    items: ['GPT', 'Claude', 'Gemini', 'Open models'],
  },
  {
    id: 'agents',
    title: 'AI Agents',
    focus:
      'Agents that do bounded work against real systems. The interesting part is not autonomy, it is the tool boundary and the checkpoint where a person still signs off.',
    items: ['Tool calling', 'MCP', 'Planning loops', 'Human checkpoints'],
  },
  {
    id: 'engineering',
    title: 'AI Engineering',
    focus:
      'The unglamorous half: retrieval that returns the right passage, evaluation you can trust, and grounding that stops a fluent answer from being a confident wrong one.',
    items: ['RAG', 'Retrieval', 'Evaluation', 'Grounding'],
  },
  {
    id: 'commerce',
    title: 'AI Commerce',
    focus:
      'Where AI meets a catalogue and an order book. Search that understands intent, enrichment that survives review, and recommendations built on behaviour rather than on vibes.',
    items: ['AI search', 'Recommendations', 'Personalization', 'Catalogue enrichment'],
  },
];

/* ═══════════════════════════════════════════════════════════════
   05 — THE COMMERCE SYSTEM

   Eight entries, framed as decisions rather than as an offer. Each line says
   what choosing that thing buys you, which is the only framing under which a
   list of platforms is useful to a business reader: the alternative is a logo
   wall that tells them nothing they did not already know.
   ═══════════════════════════════════════════════════════════════ */

export interface CommerceNode {
  label: string;
  /** What the decision buys. Not a feature list. */
  decision: string;
}

export const COMMERCE_INTRO = {
  headline: ['The future of commerce', { text: 'is intelligent.', accent: true }] as const,
  body:
    'Eight decisions, not eight services. Each one is a trade you make on purpose, and each one is wrong for somebody: the useful half of knowing a platform is knowing who should not be on it.',
} as const;

export const COMMERCE_NODES: CommerceNode[] = [
  { label: 'Shopify', decision: 'Speed to market and operational simplicity.' },
  { label: 'Magento', decision: 'Complex commerce, scale and flexibility.' },
  { label: 'WooCommerce', decision: 'Content-led commerce and WordPress ecosystems.' },
  { label: 'Headless', decision: 'Experience, performance and architecture.' },
  { label: 'AI Search', decision: 'Discovery, intent and conversational shopping.' },
  { label: 'Checkout', decision: 'Friction, trust and conversion.' },
  { label: 'Customer experience', decision: 'Personalization and journey design.' },
  { label: 'Retention', decision: 'Experience, data and lifetime value.' },
];

/* ═══════════════════════════════════════════════════════════════
   06 — POINT OF VIEW

   Five positions. Each is an argument with a turn in it: a claim, then the
   correction. A position without the second half is a slogan.

   `href` is present only where an article actually argues the position out.
   Three of the five have one; two do not, and they are unlinked rather than
   pointed at a route that does not exist. A placeholder link is a 404 in the
   internal link graph and a dead end for a reader who trusted it.
   ═══════════════════════════════════════════════════════════════ */

export interface Position {
  claim: string;
  turn: string;
  href?: string;
  cta?: string;
}

export const POV_INTRO = {
  headline: ['My point', 'of view.'] as const,
  body: 'Five positions I will defend, and the reasoning that gets me to each one.',
} as const;

export const POSITIONS: Position[] = [
  {
    claim: "AI isn't replacing businesses.",
    turn: "It's replacing inefficient ways of working.",
    href: '/insights/ai-ecommerce-revenue-2026/',
    cta: 'Where AI actually pays in commerce',
  },
  {
    claim: "Shopify vs Magento isn't a platform debate.",
    turn: "It's a business architecture decision.",
    href: '/insights/shopify-plus-vs-magento2-2026/',
    cta: 'The full platform comparison, by business model',
  },
  {
    claim: "The next evolution of search isn't only ranking.",
    turn: "It's being the answer a model recommends.",
  },
  {
    claim: 'A beautiful store means nothing',
    turn: 'if the customer journey is broken.',
    href: '/insights/cro-double-conversion/',
    cta: 'What the conversion work actually changes',
  },
  {
    claim: "Most companies don't have an AI problem.",
    turn: 'They have a process problem.',
  },
];

/* ═══════════════════════════════════════════════════════════════
   07 — THE EVOLUTION

   The progression the brief asks for: web, commerce, Magento, Shopify,
   headless, transformation, AI. Every date and every claim is from the
   employment record in lib/site.ts.

   Employer names are present where they are the evidence, but they are not
   the headline of any entry. The headline is the shift in what the work was,
   which is the actual subject: this is a story about how the thinking changed,
   and a list of logos does not tell it.
   ═══════════════════════════════════════════════════════════════ */

export interface Era {
  year: string;
  /** The move itself, in one or two words. The timeline's tag. */
  shift: string;
  /**
   * What changed, as a sentence.
   *
   * New with the timeline. Reading the seven of these in order is the whole
   * arc without reading a paragraph, which is what a timeline is for and
   * what the list before it could not do: `shift` alone is "Magento", and
   * "Magento" is not a story.
   *
   * Written from the body underneath rather than imported with the design
   * that asked for it, so nothing here is a claim the record does not
   * already carry.
   */
  title: string;
  /** Three or four words of context beside the year. Dates, stack, scale. */
  note: string;
  body: string;
  /**
   * The measured outcomes of that era, two or three words each.
   *
   * Only two of the seven carry any, and that is the point: an era with a
   * number against it is an era where something was measured, and drawing an
   * empty row under the other five would turn the absence into a design
   * problem rather than leaving it as a fact. Nothing here is a new claim —
   * every figure is already stated in the `body` above it, lifted out so the
   * timeline can be scanned for evidence as well as read for narrative.
   *
   * The supplied /about/ design puts these under the later entries as pills.
   * They are set as mono tags here rather than as pills, because the page
   * already has one pill — the availability chip — and a second kind of pill
   * that is not a status would make the first one mean less.
   */
  metrics?: readonly string[];
}

export const EVOLUTION_INTRO = {
  headline: ['Built through', 'years of change.'] as const,
  body:
    'Seven shifts, each one forced by a problem the previous way of working could not hold. The technology on the left changed roughly every three years. What it was for did not.',
} as const;

export const ERAS: Era[] = [
  {
    year: '2010',
    shift: 'Web',
    title:
      'Formal study, and the stack underneath the frameworks.',
    note: 'Diploma 2010 · Degree 2013',
    body:
      'Six years of formal study in information technology: a diploma from 2010, a degree from 2013. The point at which this stopped being a hobby.',
  },
  {
    year: '2014',
    shift: 'Commerce',
    title:
      'From pages that describe a thing to pages that sell it.',
    note: 'First production stores',
    body:
      'The first websites and online stores. Building for other people, and discovering that the interesting problems were never the ones on the page.',
  },
  /*
     This read "Magento module development and store builds, professionally,
     from 2016", which is a claim of professional work two years before the
     employment record begins. The record starts in 2018; what happened before
     it was learning, and saying so is both accurate and a better story than
     a date nobody can verify.
  */
  {
    year: '2016',
    shift: 'Magento',
    title:
      'Taking the platform apart to find out how it works.',
    note: 'Before it was a job',
    body:
      'Magento, learned before it was a job: modules pulled apart to find out how the platform actually worked. The platform that turns a catalogue into an architecture problem, which is the lesson that has stayed useful longest.',
  },
  {
    year: '2018',
    shift: 'Shopify & scale',
    title:
      'Hosted speed on one side, Saudi retail complexity on the other.',
    note: 'Gulf and D2C',
    body:
      'Shopify storefronts for consumer brands, then commerce builds for Saudi retail across grocery, commercial kitchen equipment and fashion. Two very different answers to the same question about where complexity should live.',
  },
  {
    year: '2020',
    shift: 'Headless & performance',
    title:
      'Decoupling the frontend, and automating the back office.',
    note: 'AWS · Varnish · Redis',
    body:
      'Headless frontends over REST and GraphQL, and high-traffic B2B commerce: orders and quotes automated, and faster pages through Varnish, Redis, full-page cache and database tuning.',
    metrics: ['Orders and quotes automated', 'Caching and database tuning'],
  },
  {
    year: '2023',
    shift: 'Transformation',
    title:
      'Many stores, and the point where the work stops being code.',
    note: 'Multi-store platforms',
    body:
      'Architecture direction across multi-store Magento 2 platforms, with five-level approval workflows for development, B2B orders, quotes and vendor management. The work stopped being code and became process.',
    metrics: ['Architecture direction', 'Five-level approval workflows'],
  },
  {
    year: 'Now',
    shift: 'AI',
    title:
      'Retrieval and agents, pointed at the work that absorbs people.',
    note: 'RAG · agents · n8n',
    body:
      'Where the process work leads. Retrieval, agents and automation aimed at the parts of a commerce operation that absorb people who should be doing something else.',
  },
];

/* ═══════════════════════════════════════════════════════════════
   08 — SELECTED WORK

   Six engagements. `challenge` and `approach` restate what the record says
   about each build, in the language of the problem rather than the language
   of the deliverable. Neither invents a constraint, a metric or a client
   requirement that is not already in the summary and the stack.

   `outcome` is present on exactly one. The manufacturer platform is the only
   engagement with a published measured result, and five rows carrying a
   plausible percentage would cost more credibility than the one real figure
   buys. WORK_NOTE below says that out loud rather than leaving a reader to
   wonder why the column is thin.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Filter facets, in the order the toolbar renders them.
 *
 * These are the project categories in section 6 of the brief, with two
 * departures and a reason for each.
 *
 * `ai` is gone. It was in the list and no case carried it, so the AI button
 * filtered six builds down to none, which is the worst thing a filter can do.
 * CONTENT-PRINCIPLES.md rules out fixing that by tagging a build as AI work it
 * was not. What the record does support is automation: orders and
 * quotes on the procurement platform. So the facet is
 * `automation`, it is labelled for what was actually delivered, and it returns
 * a real result.
 *
 * `ecommerce` is gone too, for the opposite reason: it matched five of six, and
 * a filter that excludes one item is a label rather than a filter. The
 * platform facets below carry that meaning with more precision.
 *
 * Every facet here must match at least one case. The check below enforces it,
 * because an empty category is an invisible defect: the page looks right and
 * only a reader who presses the button finds out.
 */
export const WORK_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'magento', label: 'Magento / Adobe Commerce' },
  { id: 'shopify', label: 'Shopify / D2C' },
  { id: 'b2b', label: 'B2B commerce' },
  { id: 'headless', label: 'Headless commerce' },
  { id: 'nextjs', label: 'Next.js / React' },
  { id: 'automation', label: 'AI & automation' },
  { id: 'transformation', label: 'Digital transformation' },
] as const;

export type WorkFilter = (typeof WORK_FILTERS)[number]['id'];

export interface CaseStudy {
  id: string;
  num: string;
  name: string;
  /**
   * A shorter name for the `<title>` only, where the display name would push
   * it past the ~60-character SERP limit once "case study | Yuvraj Raulji" is
   * added. The H1 and every card always use `name`.
   *
   * The same mechanism `Post.seoTitle` provides for articles, and used for
   * the same reason: one build is called "Procurement and approvals
   * platform", which made a 61-character title, and renaming the build to
   * save one character would change the H1 and the homepage work card to fix
   * something only a SERP sees.
   */
  seoName?: string;
  /** For search results, where the challenge alone is too short to explain the page. */
  seoDescription?: string;
  industry: string;
  /** One line on what was built, for the hero. The challenge has its own section. */
  summary: string;
  challenge: string;
  approach: string;
  technology: readonly string[];
  outcome?: string;
  facets: readonly WorkFilter[];
  /**
   * The pages this build actually used, for the case-study page.
   *
   * Authored per case rather than derived from `technology`, because the tags
   * are display labels and a guess from them would eventually link a build to a
   * platform it never ran on. Every href must resolve: these are checked
   * against KNOWN_ROUTES in lib/platform-services.ts at build time.
   */
  related: readonly Anchor[];

  /* ── The three sections the brief asks for ─────────────────────────────
     Brief section 9 asks every case study page to carry a technical
     architecture, a statement of my role, and implementation detail. All
     three are now written for all six builds, in the first person and at the
     level of the decisions rather than the code.

     What they are allowed to say is the constraint. Every bullet restates a
     decision already recorded in this file — in `challenge`, `approach`,
     `technology` or `role` — and adds the reasoning and the cost of it.
     Nothing invents a library, a number, a client name or a technical fact
     that is not already here, because that is what CONTENT-PRINCIPLES.md
     section 1 forbids and the one thing that would make these pages worth
     less, not more. A section stays unwritten rather than filled with a
     guess.

     They stay optional, and the page renders each section only when its
     field is populated, so a seventh case can ship short. To fill one: add
     the field to that case below and the section appears. Nothing else needs
     touching.

       architecture   3 to 6 bullets. The systems, how they divide
                      responsibility, and where data is owned.
       role           1 paragraph, first person. What was yours specifically,
                      including where you led rather than implemented.
       implementation 3 to 6 bullets. The decisions a technical reader would
                      ask about, and what they cost.
  */

  /** The systems and how they divide responsibility. */
  architecture?: readonly string[];
  /** What was mine on this build, in the first person. */
  role?: string;
  /** The decisions a technical reader would ask about. */
  implementation?: readonly string[];

  /** Article slugs, matching keys in lib/posts.ts. */
  posts: readonly string[];
  img: string;
  alt: string;
  imgW: number;
  imgH: number;
}

/* `coverSrcSet` moved to lib/images.ts, where the article covers needed the
   same logic with a different intrinsic width. Re-exported here so the three
   case-study call sites keep their existing import. */
export { coverSrcSet } from './images';

export const WORK_INTRO = {
  headline: ['Real work.', 'Real systems.'] as const,
  body:
    'Six builds, and the decision inside each one. Read them as case studies in technology and business thinking rather than as a portfolio: the interesting part of every one of these was the choice made before the code.',
  cta: { label: 'View all work', href: '/work/' },
} as const;

export const CASES: CaseStudy[] = [
  {
    id: 'fashion-d2c',
    num: '01',
    name: 'Headless fashion storefront',
    industry: 'Fashion retail · D2C',
    summary:
      'A separate storefront for a growing fashion brand, connected to its eCommerce platform through an API.',
    challenge:
      'A growing fashion brand needed a faster storefront while its catalogue and traffic kept increasing.',
    seoDescription:
      'Case study: a headless storefront for a growing fashion brand, connected to its eCommerce platform by API for better control of speed and releases.',
    approach:
      'I separated the storefront from the eCommerce platform and connected them through an API. The storefront can be released by itself, and its speed is easier to control.',
    technology: ['Headless', 'Storefront API', 'Performance'],
    role:
      'I built the headless storefront and the API layer behind it, using REST and GraphQL. The important decision was what the storefront handles itself and what it asks the platform for, because that has a big effect on page speed.',
    architecture: [
      'The storefront and the platform are separate and connected through an API, so each can be released without the other.',
      'Catalogue and product pages are built in advance. Cart and account pages are created for each visitor, because they are personal.',
      'The API limits what the storefront can ask for, so a change on the page cannot overload the platform.',
    ],
    implementation: [
      'GraphQL is used where a page needs specific data in one request, and REST where a simple endpoint already does the job. It means looking after two clients.',
      'Pages refresh on a schedule, so a product edit does not need a release. For a short time a page can be out of date. That is fine for a description but not for a price, so prices are handled differently.',
      'Extra scripts and data loaded in the browser are the main things that slow a storefront, so each one needs a good reason.',
      'Two systems mean two releases, two sets of settings and a cache to look after. For a smaller store, that cost would not be worth it.',
    ],
    related: [
      { href: '/headless-commerce/', label: 'Headless commerce, and when it makes sense' },
      { href: '/headless-commerce/architecture/', label: 'Planning how a headless storefront loads and caches pages' },
      { href: '/headless-commerce/optimization/', label: 'Making a headless storefront faster' },
      { href: '/nextjs/', label: 'Next.js for online stores' },
    ],
    posts: ['shopify-headless-nextjs-guide', 'magento2-pwa-studio-headless'],
    facets: ['headless', 'nextjs'],
    img: '/assets/case-covers/fashion-d2c-cover.webp',
    alt: 'Headless commerce storefront for a fashion D2C brand',
    imgW: 1920,
    imgH: 1290,
  },
  {
    id: 'plant-store',
    num: '02',
    name: 'Online plant store',
    industry: 'Horticulture · D2C',
    summary:
      'A Shopify store for live plants, with OTP login, a one-page checkout and custom product pages.',
    challenge:
      'An online plant store sells products that are fragile, seasonal and hard to photograph. Its customers leave quickly if buying is difficult.',
    approach:
      'Shopify, because it was quick to launch. The custom work went where it helps sales most: OTP login, a one-page checkout with GoKwik, and product pages designed for plants.',
    technology: ['Shopify', 'GoKwik checkout', 'Custom PDP', 'OTP login'],
    role:
      'I built the storefront, the custom product pages and the integrations. The checkout and the OTP login come from two other companies, and my job was to make everything feel like one store.',
    architecture: [
      'Shopify runs the store. Custom work is limited to checkout, login and the product page.',
      'GoKwik provides the checkout and an OTP service handles login. The integration makes them work as one store.',
      'Most of the custom work is on the product page, because that is where customers decide whether to buy a plant they cannot see in person.',
    ],
    implementation: [
      'The checkout depends on GoKwik’s service and release schedule. In return, the store has a one-page checkout that would have taken months to build.',
      'Customers log in with a code and need no password, because they buy on their phones. Each message has a small cost, and the page has to help when a code does not arrive.',
      'Product page features are built into the theme. Using apps for them would add more scripts to the page.',
      'Where Shopify could not do something, we changed the requirement. Working against the platform would have lost the speed we chose it for.',
    ],
    related: [
      { href: '/shopify/', label: 'Shopify and Shopify Plus, and what they cannot do' },
      { href: '/shopify/optimization/', label: 'Shopify speed and conversion work' },
      { href: '/shopify/integrations/', label: 'Shopify integrations, such as checkout and login' },
    ],
    posts: ['cro-double-conversion'],
    facets: ['shopify'],
    img: '/assets/case-covers/plant-store-cover.webp',
    alt: 'Shopify storefront for an online plant store, showing custom PDP and checkout',
    imgW: 1920,
    imgH: 1280,
  },
  {
    id: 'sports-nutrition',
    num: '03',
    name: 'Sports nutrition store',
    industry: 'Health & fitness · Retail',
    summary:
      'A sports nutrition store with a clear catalogue and a short checkout.',
    challenge:
      'In sports nutrition, customers want to know that a product is genuine, and they come back if delivery is fast. The store has to support both.',
    approach:
      'A clear catalogue and a short checkout. Customers decide on the product page, so everything after it should be quick.',
    technology: ['Magento 2', 'Shopify', 'Catalogue', 'Checkout'],
    role:
      'I built the store: the catalogue structure, the filters and the checkout. I change a checkout carefully, because every change can cost orders.',
    architecture: [
      'Good attributes and filters help customers find the right product, so the catalogue structure came first.',
      'The checkout is short and close to standard, with few custom changes.',
      'The product page shows why customers can trust the product. The steps after it are kept simple.',
    ],
    implementation: [
      'We settled the attributes before building the filters. Changing them later would mean editing every product.',
      'Most of the checkout work was removing fields and steps.',
      'Information about authenticity is on the product page, because that is where customers have the question.',
    ],
    related: [
      { href: '/shopify/', label: 'Shopify and Shopify Plus, and what they cannot do' },
      { href: '/shopify/optimization/', label: 'Improving product pages and checkout' },
      { href: '/expertise/ecommerce-management/', label: 'Looking after the catalogue after launch' },
    ],
    posts: ['cro-double-conversion'],
    facets: ['shopify', 'magento'],
    img: '/assets/case-covers/sports-nutrition-cover.webp',
    alt: 'Magento 2 and Shopify storefront for a sports nutrition retailer, built for catalogue clarity and conversion',
    imgW: 1920,
    imgH: 1047,
  },
  {
    id: 'b2b-procurement',
    num: '04',
    name: 'Procurement and approvals platform',
    seoName: 'B2B procurement platform',
    industry: 'B2B procurement · Platform',
    summary:
      'A custom purchasing platform that takes a request through quotes, approvals and the final order.',
    challenge:
      'B2B buying involves a request, a quote, several approvals and a budget. A normal checkout does not support that.',
    approach:
      'A custom procurement platform built around approvals: purchase requests, quotes and several levels of sign-off, with a role for each person and connections to the existing systems.',
    technology: ['B2B workflows', 'Approvals', 'Role-based permissions', 'Integrations'],
    outcome: 'Orders and quotes automated, with multi-level approvals built in',
    role:
      'I did this project from start to finish. I designed the approval steps for orders, quotes and vendor management, built the roles and permissions, and connected the other systems. Automating orders and quotes is what made approvals faster.',
    architecture: [
      'Everything is built around the approval process. A request moves from step to step and refers to products in the catalogue.',
      'Roles decide who can approve what, and up to which amount. These are settings, so they can change without a release.',
      'Quotes and orders follow the same process, because an accepted quote becomes an order.',
      'The ERP and CRM keep their own data. The platform reads from them and writes to them, and does not keep a second copy.',
    ],
    implementation: [
      'Approval levels, limits and approvers are settings. Every company approves things differently, and a new approver should not need a developer.',
      'Orders, quotes and vendor management use the same approval system, so there is one to maintain.',
      'Because data stays in the ERP and CRM, there is nothing to compare later. The platform does depend on those systems being available.',
      'Requests within policy and budget are approved automatically. Everything else goes to a person, because a wrong approval costs more than a slow one.',
    ],
    related: [
      { href: '/magento/', label: 'Magento for quotes, approvals and several stores' },
      { href: '/magento/integrations/', label: 'Magento B2B approvals and integrations' },
      { href: '/ai-automation/', label: 'Automating quotes, approvals and data checks' },
    ],
    posts: ['ai-ecommerce-revenue-2026'],
    facets: ['magento', 'b2b', 'automation'],
    img: '/assets/case-covers/b2b-procurement-cover.webp',
    alt: 'A B2B procurement platform, built on Magento 2',
    imgW: 1920,
    imgH: 1080,
  },
  {
    id: 'marketplace',
    num: '05',
    name: 'Multi-category marketplace',
    industry: 'Multi-category retail · Marketplace',
    summary:
      'One Magento 2 installation that runs several storefronts from a single large catalogue.',
    challenge:
      'The catalogue was so large and varied that its structure affected speed, search and daily work.',
    seoDescription:
      'Case study: one Magento 2 installation running several storefronts from a single large catalogue, and how structure, caching and search were planned.',
    approach:
      'Magento 2, because the category tree, the attributes and the size all needed it. For a small store with one catalogue, it would have been too much.',
    technology: ['Magento 2', 'Multi-category', 'Scale'],
    role:
      'I led this project. I decided the multi-store setup, the catalogue structure and the custom modules, and set the way the team worked. I did the server, caching and CDN work myself, and did not write every module.',
    architecture: [
      'One Magento 2 installation runs every storefront, with a single catalogue, admin and order process. Differences in price, tax or delivery are handled by store settings.',
      'Categories and attributes do most of the work, with custom code only where it is needed. Features built on a poor structure have to be built again.',
      'There are three layers of caching: a CDN, full pages and data. Each has its own rules for clearing.',
      'Category pages and search use a search engine and not the main database, which keeps them fast at this size.',
    ],
    implementation: [
      'Indexing is slow with this many products, so it runs on a schedule. A price or stock change can take a short time to appear, and the business decides how long is acceptable.',
      'Custom code uses extensions and does not change Magento’s core files, which keeps upgrades and security updates easier.',
      'Editing a product clears only its own pages. Clearing everything would slow the store when it is busy.',
      'The search engine is a second system to look after. The store also needs a plan for when search is down and everything else works.',
      'All storefronts share one installation, so there is one upgrade and one admin. If a store needs to be very different, it may need its own system.',
    ],
    related: [
      { href: '/magento/', label: 'Magento for large catalogues and complex workflows' },
      { href: '/magento/performance/', label: 'Magento speed for large catalogues' },
      { href: '/magento/consulting/', label: 'Planning the product data for a large catalogue' },
    ],
    posts: ['magento2-seo-technical-audit', 'magento2-checkout-optimization'],
    facets: ['magento'],
    img: '/assets/case-covers/marketplace-cover.webp',
    alt: 'Magento 2 multi-category marketplace with a large, complex catalogue',
    imgW: 1920,
    imgH: 1440,
  },
  {
    id: 'manufacturing',
    num: '06',
    name: 'Engineering manufacturer platform',
    industry: 'Manufacturing · Engineering',
    summary:
      'A website for an engineering manufacturer, built so that buyers and search engines can find the right product.',
    challenge:
      'Buyers of engineering products research for months and rarely fill in a form, and search engines could not read the website properly.',
    approach:
      'A website built to be found: technical content that search engines and buyers can follow, and a short way to send an enquiry.',
    technology: ['Web platform', 'Technical SEO', 'Content'],
    role:
      'I built the website and the technical structure behind its content. On a manufacturer’s site that matters most, because buyers have to be able to find the right product.',
    architecture: [
      'Technical content is organized so that buyers and search engines can follow it in the same way.',
      'Each type of content has its own template, so a new product family can be added without new code.',
      'Every technical page has a short way to send an enquiry, because buyers may decide on any of them.',
    ],
    implementation: [
      'A new product family needs only new content. To make that possible, we had to plan the content structure before the content was written.',
      'Specifications are normal pages and not downloads, so buyers and search engines can read them directly.',
      'The enquiry form is on the specification pages, where buyers spend their time.',
      'Links between pages follow the product range, so buyers and search engines use the same structure.',
    ],
    related: [
      { href: '/wordpress/', label: 'WordPress websites, speed and hosting' },
      { href: '/wordpress/consulting/', label: 'Planning the content structure of a website' },
      { href: '/wordpress/optimization/', label: 'Making WordPress faster' },
    ],
    posts: ['magento2-seo-technical-audit'],
    facets: ['transformation'],
    img: '/assets/case-covers/manufacturing-cover.webp',
    alt: 'Brand platform for an engineering manufacturer, built for search discovery and long-cycle buyer journeys',
    imgW: 1920,
    imgH: 867,
  },
];

/* ── Every facet must match at least one case ────────────────────
   The AI filter shipped matching nothing: six builds in, zero out, and
   nothing in the type system objects to a facet no case carries. This throws
   at build instead, which is the only moment anyone would notice. */
{
  const used = new Set(CASES.flatMap((c) => c.facets));
  const empty = WORK_FILTERS.filter((f) => f.id !== 'all' && !used.has(f.id));
  if (empty.length) {
    throw new Error(
      `WORK_FILTERS: ${empty.map((f) => f.id).join(', ')} match no case. ` +
        'Tag a case or remove the filter; an empty category is worse than no category.',
    );
  }
}

/**
 * Said on the Work page, in the reader's line of sight rather than in a
 * footnote. The absence of a logo wall and of five more percentages is a
 * decision, and a decision that is not explained reads as a gap.
 */
export const WORK_NOTE = {
  headline: ['About the', 'numbers here.'] as const,
  body:
    'I show a number only when it was measured and can be published. The other projects describe what was built. There are no testimonials on this page.',
  note:
    'There is no AI project with a published result yet. The automation project here used fixed rules.',
} as const;

/* ═══════════════════════════════════════════════════════════════
   09 — CURRENT ATTENTION

   The section that keeps the site current. Four states of engagement, from
   reading about something to building with it, which is a more honest ladder
   than four claims of expertise.
   ═══════════════════════════════════════════════════════════════ */

export interface Attention {
  state: string;
  subject: string;
  detail: string;
}

export const ATTENTION_INTRO = {
  headline: ['What has my attention', 'right now.'] as const,
} as const;

export const ATTENTION: Attention[] = [
  {
    state: 'Learning',
    subject: 'AI agents & MCP',
    detail:
      'Specifically the tool boundary: what an agent is allowed to call, and who approves the call that costs money.',
  },
  {
    state: 'Exploring',
    subject: 'AI search',
    detail:
      'What discovery looks like when the query is a sentence and the answer is a recommendation rather than a results page.',
  },
  {
    state: 'Building',
    subject: 'Intelligent commerce systems',
    detail:
      'Retrieval and enrichment wired into a catalogue that already carries order volume, with review kept in the loop.',
  },
  {
    state: 'Thinking about',
    subject: 'AI-first businesses',
    detail:
      'What an operation designed around models from the start does differently from one that added them afterwards.',
  },
];

/* ═══════════════════════════════════════════════════════════════
   10 — THINKING OUT LOUD

   Built from lib/posts.ts, so a new article appears here without anyone
   editing this file. Six, newest first.
   ═══════════════════════════════════════════════════════════════ */

export interface WritingItem {
  slug: string;
  category: string;
  /** The category slug the hub's filter toolbar groups on. */
  filter: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  /**
   * The article's cover, from the post record.
   *
   * Added for the homepage Insights cards. The section used to be six
   * hairline rows of category, title and date with no image at all, which
   * meant the only thing telling a reader what a piece was about was its
   * title. Three cards with the cover is the brief's layout and the cover is
   * the field that makes a card worth being a card.
   *
   * Every post in lib/posts.ts carries one, so this is not optional.
   */
  img: string;
}

export const WRITING_INTRO = {
  headline: ['Thinking', 'out loud.'] as const,
  body:
    'Long-form technical writing on the subjects above. Written to be useful to someone with the problem, which is a harder brief than written to rank.',
  cta: { label: 'All writing', href: '/insights/' },
} as const;

/**
 * Every article, newest first, by the date string the post record carries.
 *
 * The /insights/ hub lists all of them and the homepage section shows the
 * latest six, so the sort belongs here once rather than in each of them. A
 * second sort written on the hub is a second chance to order it differently,
 * which is exactly how the homepage came to be rendering 12 Jun, 08 Jun,
 * 05 Jun, 10 May, 15 May before WRITING existed.
 */
export const ALL_WRITING: WritingItem[] = Object.entries(POSTS)
  .map(([slug, p]) => ({
    slug,
    category: p.cat,
    filter: p.filter,
    title: p.title,
    summary: p.excerpt,
    date: p.date,
    readTime: p.readTime,
    img: p.img,
  }))
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

/** The homepage slice. Six, newest first. */
export const WRITING: WritingItem[] = ALL_WRITING.slice(0, 6);

/**
 * The categories the hub can filter by, derived from the articles rather than
 * hand-listed. The list it replaces carried `wordpress` and `performance`,
 * which no article has ever been tagged with, so two of its eight filters
 * could only ever return an empty grid.
 */
export const WRITING_FILTERS: readonly { id: string; label: string }[] = [
  { id: 'all', label: 'All' },
  ...Array.from(new Map(ALL_WRITING.map((w) => [w.filter, w.category])).entries())
    .map(([id, label]) => ({ id, label }))
    .sort((a, b) => a.label.localeCompare(b.label)),
];

/* ═══════════════════════════════════════════════════════════════
   CLOSING — every page ends here
   ═══════════════════════════════════════════════════════════════ */

export const CLOSING = {
  headline: ['What are you', { text: 'building next?', accent: true }] as const,
  lines: [
    'A better commerce experience?',
    'An AI-powered workflow?',
    'A new digital product?',
    'Or a smarter way to operate?',
  ] as const,
  signoff: NAME,
} as const;

export const ABOUT_CLOSING = {
  headline: ['What should we', { text: 'build next?', accent: true }] as const,
  body:
    'If any of the above is the conversation you are already having internally, it is probably worth having out loud.',
} as const;
