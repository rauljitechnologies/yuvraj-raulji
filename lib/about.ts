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
    'I’m Yuvraj Raulji, a Technology Partner and Technology Strategist and I still write code every day. I have spent nine years building and fixing online stores. This page covers how I got here, what I have learned and how I work.',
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
    'Web, then commerce, then Magento, then Shopify, then headless, then transformation, then AI. Each step came from a problem I could not solve well with what I knew at the time.',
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
      'A new system should help you decide better, serve customers better or work faster. If it does none of those, I would not spend money on it.',
  },
  {
    num: '02',
    claim: 'Business strategy comes before technology selection.',
    because:
      'Before comparing platforms, I want to know how you sell, who you sell to and what you plan to change. The right platform is usually clear after that.',
  },
  {
    num: '03',
    claim: 'Customer experience is a competitive advantage.',
    because:
      'Competitors can copy a feature quickly. A store that is fast, clear and easy to buy from takes many small decisions, and that is much harder to copy.',
  },
  {
    num: '04',
    claim: 'AI should solve real problems.',
    because:
      'If a process is broken, automating it only makes the mistakes happen faster. I look at the process first and add AI where it helps.',
  },
  {
    num: '05',
    claim: 'Continuous learning is not optional.',
    because:
      'The technology I work in has changed roughly every three years and I expect that to continue. I keep studying so I can tell you which changes matter to your business and which you can ignore.',
  },
];

/* ═══════════════════════════════════════════════════════════════
   CURRENT FOCUS
   ═══════════════════════════════════════════════════════════════ */

export const FOCUS_INTRO = {
  headline: ["What I'm", 'focused on.'] as const,
  body:
    'These are the areas I am working on and studying most at the moment.',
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
    body: 'Agents that handle product data, quotes and order problems within fixed limits, with a person approving the important steps.',
    href: '/ai-automation/',
  },
  {
    label: 'LLMs',
    body: 'Working out when a language model is the right tool and when a simple rule does the job for less.',
    href: '/services/generative-ai/',
  },
  {
    label: 'AI search',
    body: 'Helping AI assistants, and shoppers who search in full sentences, understand what a store sells.',
    href: '/ai-search/',
  },
  {
    label: 'AI commerce',
    body: 'Assistants that answer from your current catalogue and policies, so shoppers get correct information.',
    href: '/ai-commerce/',
  },
  {
    label: 'Headless commerce',
    body: 'Separating the storefront from the platform when the platform is what is holding back speed on mobile.',
    href: '/headless-commerce/',
  },
  {
    label: 'Business automation',
    body: 'Taking repetitive work off your team so they can spend time on customers.',
    href: '/services/workflow-automation/',
  },
  {
    label: 'Digital transformation',
    body: 'The people side of change: who decides, what gets measured and which steps no longer work.',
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
    'I follow these five steps in this order. Many failed projects I have seen chose the platform first and looked for the reason afterwards.',
} as const;

export const PROCESS: Step[] = [
  {
    num: '01',
    verb: 'Understand',
    object: 'the business',
    body:
      'Where you make money, where you lose it and what you want to change. The real problem is often different from the one in the brief.',
  },
  {
    num: '02',
    verb: 'Map',
    object: 'the system',
    body:
      'How the work gets done today, including the manual steps, the outdated data and the workarounds.',
  },
  {
    num: '03',
    verb: 'Choose',
    object: 'the technology',
    body:
      'I recommend the simplest platform that can do the job. For a small store, that is often the cheaper one.',
  },
  {
    num: '04',
    verb: 'Build',
    object: 'intelligently',
    body:
      'You keep selling while the work goes on. For a platform move, I take most care over the switch itself: URLs, redirects, order history and integrations.',
  },
  {
    num: '05',
    verb: 'Measure',
    object: 'the outcome',
    body:
      'We go back to the business number from step one. A good speed score means little if customers still leave at checkout.',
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
    'Based in Vadodara, Gujarat. A lot of what I know came from building something, getting it wrong and building it again.',
  facets: [
    {
      label: 'Reading',
      body: 'Mostly official documentation, release notes and the occasional research paper. I prefer to read the original source.',
    },
    {
      label: 'Building',
      body: 'Small test projects, to see whether an idea works before I suggest it to anyone.',
    },
    {
      label: 'Writing',
      body: 'Long articles on the subjects above. Writing something down shows me whether I understand it.',
    },
  ] as const,
} as const;
