/**
 * ABOUT PAGE CONTENT MODEL.
 *
 * The About page is a story, not a CV. The CV already exists at /experience/
 * and is the right shape for that job; repeating it here in nicer type would
 * give the reader two documents and no narrative.
 *
 * Same two rules as lib/brand.ts govern every string: every fact traces to the
 * professional record in lib/site.ts, and no company name, corporate brand or
 * foundership language appears anywhere, including in image alt text.
 */

import { CAREER_START_YEAR } from './career';
import { ERAS } from './brand';

export const ABOUT_HERO = {
  eyebrow: 'AI | BUSINESS | ECOMMERCE',
  /**
   * The H1. Two lines, and the second is the argument: everybody has the same
   * technology available, so the technology is not the differentiator.
   */
  /* The turn takes the accent, so the hero reads the way the homepage's
     does: the claim in ink, the line it turns on in the crimson-into-orange
     ramp. "matters more." is the argument the page is making. */
  headline: [
    'Technology changes.',
    'How we think about it',
    { text: 'matters more.', accent: true },
  ] as const,
  /**
   * The hero lede.
   *
   * It says who he is and what he does. The definition a reader or an answer
   * engine can quote is `ABOUT_ENTITY`, in the section immediately below, and
   * the two are worded differently so no sentence is printed twice.
   *
   * Every claim here is in the record: the start year and the nine years from
   * lib/career.ts, the markets from the remote-collaboration page, and
   * hands-on delivery from the nine reasons on the homepage.
   */
  lede:
    'I’m Yuvraj Raulji, a Technology Partner and Technology Strategist who still writes the code. This is the long version: how nine years of commerce work got here, what I have come to believe about it, and how I go about it now.',
  /**
   * The second paragraph, which is where the record goes. Every figure is from
   * the employment history in lib/career.ts: the start year, the platforms
   * actually worked on, and the scale actually carried.
   *
   * It said "starting with the first Magento role in 2016", which is two years
   * before the record begins. The year is interpolated now rather than typed,
   * so this sentence cannot disagree with /experience/ again.
   */
  record: `Nine years of that, starting with the first Magento role in ${CAREER_START_YEAR}. Since then: Magento and Adobe Commerce, Shopify, WooCommerce and headless architecture, across B2B, B2C, D2C and marketplace models, on catalogues running to 500K+ SKUs and platforms serving 1M+ monthly users.`,
} as const;

/**
 * The entity, stated plainly.
 *
 * This is the page that answers "who is Yuvraj Raulji", and until now it never
 * did: the hero makes an argument, the opening makes another, and the plain
 * facts were spread across nine sections. `definition` is written to stand
 * alone when it is quoted, and `facts` restates only what the record already
 * carries. The start year, the scale and the location are read from their own
 * modules at the call site for the same reason `record` interpolates its year.
 */
export const ABOUT_ENTITY = {
  headline: ['Yuvraj Raulji,', 'in short.'] as const,
  definition:
    'Yuvraj Raulji is a Technology Partner and Technology Strategist based in Vadodara, India. He is a senior software developer who plans, builds and runs eCommerce platforms on Magento 2, Adobe Commerce, Shopify and headless Next.js, and applies generative AI to the operations behind them.',
  facts: [
    {
      label: 'What I do',
      value: 'Platform strategy, architecture and hands-on delivery, from one person',
      href: '/technology-partner/',
      link: 'What a technology partner does',
    },
    {
      label: 'Platforms',
      value: 'Magento 2, Adobe Commerce, Shopify, Shopify Plus, WooCommerce, WordPress',
      href: '/expertise/',
      link: 'Where each one fits',
    },
    {
      label: 'Engineering',
      value: 'Next.js, React, Node.js, PHP, GraphQL, AWS, Redis, Varnish',
      href: '/services/',
      link: 'Every service',
    },
    {
      label: 'Credential',
      value: 'Generative AI certification, IBM and AcceleratorX, November 2026',
      href: '/certifications/',
      link: 'What it covers',
    },
  ],
} as const;

/**
 * The journey. Reuses the same seven eras the homepage renders, because the
 * story is one story and two versions of it would drift apart within a month.
 * The About page renders them at length; the homepage renders them tight.
 */
export const JOURNEY = {
  headline: ['The', 'journey.'] as const,
  body:
    'Web, then commerce, then Magento, then Shopify, then headless, then transformation, then AI. Read down the left-hand column and it looks like a technology list. It is not: each move was forced by a problem the previous way of working could not hold.',
  eras: ERAS,
} as const;

/* ═══════════════════════════════════════════════════════════════
   WHAT I BELIEVE

   Five beliefs. Each carries a `because`, which is the part that makes it a
   position rather than a poster: a belief with no reasoning under it is
   indistinguishable from the same belief held by someone who has never tested
   it.
   ═══════════════════════════════════════════════════════════════ */

export interface Belief {
  num: string;
  claim: string;
  because: string;
}

export const BELIEFS_INTRO = {
  headline: ['What', 'I believe.'] as const,
} as const;

export const BELIEFS: Belief[] = [
  {
    num: '01',
    claim: 'Technology should create leverage.',
    because:
      'If a system does not make a decision better, an experience stronger or an operation faster, it is an expense with a roadmap attached. Novelty is not a business case.',
  },
  {
    num: '02',
    claim: 'Business strategy comes before technology selection.',
    because:
      'Platform debates are almost always architecture debates in disguise, and architecture debates are almost always business-model debates in disguise. Start at the end you can actually answer.',
  },
  {
    num: '03',
    claim: 'Customer experience is a competitive advantage.',
    because:
      'Features get copied within a quarter. The accumulated quality of a journey (how fast, how clear, how little it asks) does not, because it is a hundred small decisions rather than one big one.',
  },
  {
    num: '04',
    claim: 'AI should solve real problems.',
    because:
      'Automating a process nobody has fixed gets you the same bad outcome faster, and at higher cost. Most AI briefs I see are process briefs that have not been recognised yet.',
  },
  {
    num: '05',
    claim: 'Continuous learning is not optional.',
    because:
      'The technology I work in has changed roughly every three years and there is no reason to expect the next three to be gentler. The only durable skill is being able to tell a shift from a fashion.',
  },
];

/* ═══════════════════════════════════════════════════════════════
   CURRENT FOCUS
   ═══════════════════════════════════════════════════════════════ */

export const FOCUS_INTRO = {
  headline: ["What I'm", 'focused on.'] as const,
  body:
    'Seven subjects, and they are one subject: what happens to a commerce operation when intelligent systems stop being a feature and start being infrastructure.',
} as const;

/**
 * A focus area: the subject, what the hands-on work in it actually is, and
 * the page that carries it at length.
 *
 * ── Why these are no longer seven bare words ──────────────────────────────
 *
 * They were: `readonly string[]`, rendered as seven bordered tags. Seven
 * two-word labels under a heading saying what the work is pointed at tell a
 * reader nothing they could not have guessed from the rest of the page, and
 * "AI agents" on its own is a category, not a position. The supplied /about/
 * design noticed the same gap and answered it with a tab strip: click a
 * subject, read a sentence about it in a panel below.
 *
 * A panel is the wrong answer here for the reason the era filter was: it
 * hides six of seven short lines behind a control, and it needs JavaScript to
 * show a reader something the page could simply have printed. So all seven
 * sentences are printed, and the subject links to the page that goes deeper.
 * That also gives this section the thing it was missing as a row of tags —
 * seven internal links out of the page whose job is to introduce the person
 * to the subjects he works in.
 *
 * `body` restates what each of those pages already argues; nothing here is a
 * claim the site does not carry elsewhere. `href` is a real indexed route,
 * and `npm run check:links` fails the build if one of them stops being one.
 */
export interface FocusArea {
  label: string;
  body: string;
  href: string;
}

export const FOCUS: readonly FocusArea[] = [
  {
    label: 'AI agents',
    body: 'Tool-calling agents with a schema they cannot leave and a person on the approval step. Catalogue enrichment, quote parsing, exception triage.',
    href: '/ai-automation/',
  },
  {
    label: 'LLMs',
    body: 'Where a model is genuinely the right component and where it is an expensive way to write a rule. The second case is the more common one.',
    href: '/services/generative-ai/',
  },
  {
    label: 'AI search',
    body: 'Making a catalogue legible to the engines that now answer on its behalf, and to the shopper who no longer types keywords.',
    href: '/ai-search/',
  },
  {
    label: 'AI commerce',
    body: 'Retrieval grounded in live catalogue and policy data, so the answer a shopper is given is one the business would stand behind.',
    href: '/ai-commerce/',
  },
  {
    label: 'Headless commerce',
    body: 'Decoupling the storefront when the monolith is the thing capping mobile performance, and not before: it is an architecture, not an upgrade.',
    href: '/headless-commerce/',
  },
  {
    label: 'Business automation',
    body: 'The operational work that absorbs people who should be doing something else. Usually a process problem first and an AI problem second.',
    href: '/services/workflow-automation/',
  },
  {
    label: 'Digital transformation',
    body: 'The part that is not software: who decides, what gets measured, and which step everyone has quietly been working around.',
    href: '/digital-transformation/',
  },
];

/* ═══════════════════════════════════════════════════════════════
   HOW I THINK

   Five steps, in order, and the order is the whole content. Almost every
   failed technology project I have seen ran them backwards: it picked the
   technology first and then went looking for the business case.
   ═══════════════════════════════════════════════════════════════ */

export interface Step {
  num: string;
  verb: string;
  object: string;
  body: string;
}

export const PROCESS_INTRO = {
  headline: ['How', 'I think.'] as const,
  body:
    'Five steps, and the order is the entire content. Almost every technology project that fails ran them backwards: it chose the platform first, then went looking for the business case that justified it.',
} as const;

export const PROCESS: Step[] = [
  {
    num: '01',
    verb: 'Understand',
    object: 'the business',
    body:
      'What makes money, what costs money, and which of the two the current system is actually optimised for. This is usually where the real brief turns out to be different from the stated one.',
  },
  {
    num: '02',
    verb: 'Map',
    object: 'the system',
    body:
      'The process as it runs, not as it is documented. Where the manual work sits, where the data goes stale, and which step everyone quietly works around.',
  },
  {
    num: '03',
    verb: 'Choose',
    object: 'the technology',
    body:
      'Now, and not before. The right platform is the one whose complexity matches the problem: for a small single-store catalogue, that answer is frequently the cheaper one.',
  },
  {
    num: '04',
    verb: 'Build',
    object: 'intelligently',
    body:
      'Sequenced so trading continues throughout. In a replatforming the risk is never the build, it is the cutover: URLs, redirects, order history, integrations and the week either side.',
  },
  {
    num: '05',
    verb: 'Measure',
    object: 'the outcome',
    body:
      'Against the business number from step one, not against a lab score. A green Lighthouse result on a page that still loses the customer at checkout has measured the wrong thing.',
  },
];

/* ═══════════════════════════════════════════════════════════════
   BEYOND THE WORK

   The human section. Deliberately short, because the site is not a diary, and
   deliberately specific, because "passionate about technology" is not a fact
   about a person.

   No photograph is invented for this section. The photographic layout switches
   on when real photography arrives; until then it renders
   as type, which is finished in its own right. See that directory's README.
   ═══════════════════════════════════════════════════════════════ */

export const PERSONAL = {
  headline: ['Beyond', 'the work.'] as const,
  body:
    'Based in Vadodara, Gujarat. Most of what I know came from building something badly first, which is a slower curriculum than a course and a considerably more durable one.',
  facets: [
    {
      label: 'Reading',
      body: 'Primary documentation over summaries. Model cards, platform release notes and the occasional paper, because a second-hand account of a technical change is usually a confident version of a wrong one.',
    },
    {
      label: 'Building',
      body: 'Small things, to find out whether an idea survives contact with an API. Most do not, and that is the useful result.',
    },
    {
      label: 'Writing',
      body: 'Long-form, on the subjects above. Writing is how I find out whether I actually understand a position or merely agree with it.',
    },
  ] as const,
} as const;
