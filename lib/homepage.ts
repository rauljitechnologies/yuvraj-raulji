/**
 * Homepage content, imported from the Claude Design canvas
 * "Yuvraj Raulji - Homepage.dc.html" (project 76be536d).
 *
 * The mockup carried its data in a `renderVals()` block on the canvas runtime.
 * That runtime does not exist here, so the same values live as typed constants
 * and the sections read them at module scope. Nothing here is fetched, so every
 * section stays a server component and the whole page prerenders to static HTML.
 *
 * Copy note: the mockup's prose used em-dashes throughout. They are replaced
 * here with commas, colons and full stops, per the standing rule that site copy
 * carries no em-dashes.
 */

import { CAREER_STATS } from './career';
import { AVAILABILITY, HEADLINE, INTRO_LONG, POSITIONING_LINE } from './identity';
import { CONTACT as SITE_CONTACT } from './site';

/** Portrait used by a section. Kept here so swapping a file is a one-line edit. */
export const PORTRAITS = {
  /**
   * Background-removed cutouts, not the raw studio files.
   *
   * The two source photographs are shot on pure white. Every slot that uses
   * them sits on either the near-black ground or the accent band, and the hero
   * plate additionally lays a dark gradient over the image, so a white backdrop
   * rendered as a lit rectangle punched into the page: exactly what the
   * `--veil-*` tokens exist to prevent.
   *
   * The canvas ships its own `yr-hero.png` and `yr-quote.png`, which are
   * already cut out, but both exceed the 256 KiB read cap on the design API and
   * come back truncated with no IEND chunk. These are the equivalent, derived
   * from the two JPEGs that are in the repo. The masters stay beside them.
   *
   * Opaque, not alpha. The hero plate stacks a red rectangle behind the photo
   * and offsets it down-right by 34px so it reads as a sliver down two edges;
   * a transparent backdrop lets that red flood the whole panel instead. So the
   * subject is cut out and then given a dark studio sweep of its own, which is
   * what the plate wants: a photo panel, on a page that is already near-black.
   */
  hero: '/assets/home/yr-hero.webp',
  /**
   * The same cutout at 700px and at 960px.
   *
   * ── Why there are three cuts and not two ─────────────────────────────────
   *
   * There were two, 700 and 1200, and the 700 was almost never served. The
   * reason is device pixel ratio: `sizes` declares the box in CSS pixels and
   * the browser multiplies by DPR before choosing, so a 286px-wide plate on a
   * DPR-2 phone needs 572 real pixels and one on a DPR-3 phone needs 858.
   * With only a 700 and a 1200 to choose from, every phone above DPR 1.75
   * took the 1200, which is 118 KB, on the element that decides mobile LCP.
   *
   * Measured on the exported site under Slow 4G and 4x CPU, that image was the
   * Largest Contentful Paint for the homepage at 3.35s against a 2.5s
   * threshold, and it was the only route still over.
   *
   * 960 is chosen against the real layout widths rather than picked round.
   * The plate measures 286px at a 360px viewport, 338px at 412px, and 464px on
   * a large desktop, so the common high-DPR phone needs 860 to 950 pixels and
   * a DPR-2 desktop needs 928. One cut at 960 covers all of them at 45 KB
   * instead of 118 KB, and the 700 now genuinely serves DPR-2 phones because
   * `sizes` no longer overstates the box. See the note in hero.tsx.
   */
  heroSmall: '/assets/home/yr-hero-700.webp',
  heroMid: '/assets/home/yr-hero-960.webp',
  /* `about` and `quote` stood here. Nothing read either: hero.tsx uses `hero`
     and `heroSmall` and no other component touches this object. `quote`
     pointed at yr-quote.webp, which was deleted with the other unserved
     assets; `about` pointed at the hero file, so it was a second name for an
     image already named above. */
} as const;

export const CONTACT = {
  /*
   * Derived from lib/site.ts rather than typed again. This module carried its
   * own literal, hello@yuvrajraulji.com, while every other part of the site
   * printed the address in lib/site.ts, so the homepage and the interior pages
   * named a different mailbox for the same person, and one of them was not a
   * mailbox at all. Deriving it is what stops the two drifting apart again. The
   * phone and timezone fields stay local because lib/site.ts holds those in a
   * different shape.
   */
  email: SITE_CONTACT.email,
  phone: '+91 9898 334 731',
  phoneHref: 'tel:+919898334731',
  whatsapp: 'https://wa.me/919898334731',
  linkedin: 'https://www.linkedin.com/in/yuvraj-raulji/',
  instagram: 'https://www.instagram.com/iamyuvrajraulji',
  facebook: 'https://www.facebook.com/iamyuvrajraulji',
  location: 'Vadodara, Gujarat, India',
  timezone: 'IST · GMT+5:30',
} as const;

export const HERO = {
  /**
   * Two lines, not one. The name and the disciplines were a single run of
   * middots, which at 11px and 0.3em tracking reads as one long string that a
   * visitor skips. Split, the first line is the brand and the second is the
   * remit, and the eye takes both.
   *
   * The separator is a middot. The brand line used a multiplication sign for a
   * long time; section 1 of BRAND-DESIGN-GUIDELINE.md bans it and the
   * guideline outranks any mockup.
   */
  eyebrow: 'Yuvraj Raulji',
  /**
   * The remit, repositioned twice. It read "eCommerce · AI · Technology",
   * which describes subject areas rather than a job, and it sat above an H1
   * that did the same thing. The role is stated once, here, and the H1 states
   * what the role produces.
   *
   * It is the owner's full headline now: the role and every specialism, which
   * is the line that cannot go in a <title> without being truncated. This is
   * where there is room for it.
   *
   * It was also dead until now. The string was authored, exported and never
   * rendered, so the hero carried the name and the H1 with no statement of
   * what the person does between them. The hero renders it.
   */
  eyebrowSub: POSITIONING_LINE,

  /**
   * The H1, and the one headline the whole site is built around.
   *
   * It is `HEADLINE` from lib/identity.ts, which is also what the <title>, the
   * Open Graph card and the Person node resolve against, so the page cannot
   * say one thing while the markup says another. That was the previous state:
   * the H1 read "eCommerce, AI & Technology Consultant", the Person node's
   * jobTitle read the same, and both described a consultant rather than an
   * engineer.
   *
   * Held as lines because the break is authored: the first half is the
   * established record and the second is the newer claim, and the accent falls
   * on the second for exactly that reason.
   */
  h1: HEADLINE,

  /**
   * The paragraph under the H1.
   *
   * `INTRO_LONG` from lib/identity.ts, verbatim from the brief. It names the
   * role, the years and the three things the work actually consists of, which
   * is what a recruiter and a client both need from the first screen.
   *
   * The previous version argued a position: "nothing here depends on selling
   * you the build". That is a good line for a consultant's homepage and the
   * wrong line for this one, because the site's primary objective is now a
   * remote engineering role and a hiring manager is not buying independence.
   * It survives on /hire/, where it is still exactly right.
   */
  subLead: INTRO_LONG,

  /**
   * The availability line, and the single most important sentence on the page
   * for the audience the site is now pointed at.
   *
   * Above the fold, next to the calls to action, rather than in a band
   * further down. The footer used to carry an availability pill reading
   * "Available for Q3 projects", which was removed because it dated itself
   * with nothing in the build to catch it. This one does not: it states the
   * kinds of work being sought, not a quarter, so it stays true until the
   * position itself changes.
   */
  availability: AVAILABILITY,
} as const;

export type Stat = { value: string; label: string; href?: string; note?: string };

/**
 * The five tiles under the hero.
 *
 * Derived from `CAREER_STATS` in lib/career.ts, which is the one place a
 * verified figure and the context that justifies it live together. These were
 * four tiles authored here with their own labels, and one of them claimed the
 * year count ran "from the first Magento role in June 2016". The CV puts the
 * career start in 2018, so that note was describing a different record from
 * the one /experience/ now prints.
 *
 * `href` is attached here rather than in lib/career.ts, because where a figure
 * links to is a property of this page's layout and not of the record.
 */
const STAT_LINKS: Record<string, string> = {
  'Years Experience': '/experience/',
  'Projects Delivered': '/work/',
  'Monthly Users': '/work/marketplace/',
  Products: '/work/marketplace/',
  'Brands Served': '/work/',
};

export const STATS: readonly Stat[] = CAREER_STATS.map((s) => ({
  value: s.value,
  label: s.label,
  note: s.context,
  href: STAT_LINKS[s.label],
}));

/**
 * Why work with me. The nine points from §10 of the brief.
 *
 * ── Why each one carries a body ───────────────────────────────────────────
 *
 * The brief supplies nine labels: "9+ years of practical development
 * experience", "Direct communication", "Remote collaboration" and so on. A
 * list of nine labels like that is the single most generic block on any
 * freelance site, because every one of them is a claim anybody can make and
 * none of them is falsifiable.
 *
 * So each carries a sentence that says the specific thing behind it, and
 * where the record supports a figure the figure is named. The brief also says
 * to avoid unsupported claims, and a label with nothing under it is exactly
 * that.
 *
 * Nine is a lot for one section, which is why they are a three-column grid of
 * short blocks rather than a numbered list: this is scanned, not read.
 */
export type Reason = { num: string; name: string; body: string };

export const WHY_WORK_WITH_ME: readonly Reason[] = [
  {
    num: '01',
    name: '9+ years of practical development experience',
    body: 'Professional work since 2018 for four employers, on live eCommerce platforms. The experience page lists them.',
  },
  {
    num: '02',
    name: 'Hands-on technical implementation',
    body: 'I write the code. There is no team behind me doing the work while I attend the calls, which is the usual arrangement and the usual reason a project drifts from what was agreed.',
  },
  {
    num: '03',
    name: 'eCommerce platform expertise',
    body: 'Magento 2 and Adobe Commerce, Shopify and Shopify Plus, WooCommerce, and headless storefronts over GraphQL. Nine years on these specifically, not as one item in a longer list.',
  },
  {
    num: '04',
    name: 'Scalable architecture',
    body: 'Multi-store platforms with large catalogues. Catalogue size is where commerce platforms stop behaving like products, and that is the part I have actually done.',
  },
  {
    num: '05',
    name: 'Direct communication',
    body: 'You talk to the person doing the work. No account manager translating your requirement into a ticket and a ticket back into a status update.',
  },
  {
    num: '06',
    name: 'Remote collaboration',
    body: 'In your tools, on your board, in your review cycle. IST overlaps the full European and Gulf working day and the US East Coast morning, so a daily sync is practical.',
  },
  {
    num: '07',
    name: 'Flexible project engagement',
    body: 'Fixed scope, hourly, retainer, contract or long-term. You choose what suits the work.',
  },
  {
    num: '08',
    name: 'Long-term technical support',
    body: 'Handover documentation written for your team, a defined period where fixes are mine, and the option of a maintenance arrangement. None of it compulsory.',
  },
  {
    num: '09',
    name: 'International project experience',
    body: 'Builds for retail groups in the Gulf market, D2C brands, B2B procurement platforms and multi-vendor marketplaces, delivered for stakeholders in different time zones.',
  },
];

export type Project = {
  no: string;
  /**
   * The id of the same case in CASES (lib/brand.ts), which is also the anchor
   * that case renders on /work/. It exists so each card here deep-links to the
   * case it is a summary of, rather than six cards linking at the top of one
   * page with the same anchor text.
   */
  id: string;
  short: string;
  name: string;
  industry: string;
  challenge: string;
  role: string;
  stack: string;
  /** A recorded outcome, from the same case in lib/brand.ts. Absent when none
      is on the record. */
  result?: string;
  /** Cover already in `public/assets/case-covers`, or null for the ghost tile. */
  cover: string | null;
};

export const PROJECTS: readonly Project[] = [
  {
    no: '01',
    id: 'fashion-d2c',
    short: 'FSH',
    name: 'Headless fashion storefront',
    industry: 'Fashion · D2C',
    challenge:
      'A fast-growing fashion brand whose storefront had to keep getting faster while the catalogue and traffic behind it kept moving.',
    role: 'Architecture + delivery',
    stack: 'Magento 2 · Next.js · Varnish',
    cover: '/assets/case-covers/fashion-d2c-cover.webp',
  },
  {
    no: '02',
    id: 'plant-store',
    short: 'PLT',
    name: 'Online plant store',
    industry: 'Horticulture · D2C',
    challenge:
      'An online plant store selling a product that is fragile, seasonal and hard to photograph, to customers who abandon at any friction in the buy.',
    role: 'Commerce build',
    stack: 'Shopify · CRO',
    cover: '/assets/case-covers/plant-store-cover.webp',
  },
  {
    no: '03',
    id: 'sports-nutrition',
    short: 'SPN',
    name: 'Sports nutrition store',
    industry: 'Health & fitness',
    challenge:
      'Sports nutrition is a category where authenticity is the purchase decision and delivery speed is the repeat one. The storefront has to carry both.',
    role: 'Platform + growth',
    stack: 'Magento 2 · Shopify · SEO',
    cover: '/assets/case-covers/sports-nutrition-cover.webp',
  },
  {
    no: '04',
    id: 'b2b-procurement',
    short: 'B2B',
    name: 'Procurement and approvals platform',
    industry: 'B2B procurement',
    challenge:
      'B2B buying is not a cart. It is a request, a quote, an approval chain and a budget holder, and a consumer checkout models none of that.',
    role: 'Systems architecture',
    stack: 'Magento 2 · Workflows · API',
    cover: '/assets/case-covers/b2b-procurement-cover.webp',
  },
  {
    no: '05',
    id: 'marketplace',
    short: 'MKT',
    name: 'Multi-category marketplace',
    industry: 'Marketplace',
    challenge:
      'A wide multi-category catalogue, which is the point at which catalogue size stops being a number and starts being an architecture problem.',
    role: 'Architecture direction',
    stack: 'Magento 2 multi-store · Redis',
    cover: '/assets/case-covers/marketplace-cover.webp',
  },
  {
    no: '06',
    id: 'manufacturing',
    short: 'MFG',
    name: 'Engineering manufacturer platform',
    industry: 'Manufacturing',
    challenge:
      'An engineering manufacturer whose buyers research for months and never fill in a form, on a site that search could not read.',
    role: 'Technical SEO + build',
    stack: 'WordPress · Schema · GA4',
    cover: '/assets/case-covers/manufacturing-cover.webp',
  },
];

export type AiTrack = { no: string; name: string; note: string; href: string };

export const AI_TRACKS: readonly AiTrack[] = [
  {
    no: '01',
    name: 'AI agents',
    note: 'Software that does a set task in your own systems, with limits on what it can touch.',
    href: '/services/ai-agents/',
  },
  {
    no: '02',
    name: 'LLM apps',
    note: 'Tools built on a language model, chosen for accuracy and running cost.',
    href: '/services/generative-ai/',
  },
  {
    no: '03',
    name: 'RAG',
    note: 'Answers taken from your own documents, with the source shown.',
    href: '/services/rag-llm-applications/',
  },
  {
    no: '04',
    name: 'Automation',
    note: 'Repeated manual work, handled by a workflow and checked by a person.',
    href: '/ai-automation/',
  },
  {
    no: '05',
    name: 'AI search',
    note: 'Product search that understands a full sentence and not only keywords.',
    href: '/ai-search/',
  },
  {
    no: '06',
    name: 'GEO',
    note: 'Pages that AI tools such as ChatGPT can read and quote correctly.',
    href: '/services/geo-aeo-optimization/',
  },
  {
    no: '07',
    name: 'Content systems',
    note: 'Product descriptions and attributes drafted by AI and approved by your team.',
    href: '/ai-commerce/',
  },
  {
    no: '08',
    name: 'Business intelligence',
    note: 'Sales and customer data your team can trust when it makes a decision.',
    href: '/services/analytics-tracking/',
  },
];

export type QaBlock = {
  no: string;
  q: string;
  a: string;
  /** One onward link, shown after the answer and left out of the markup. */
  link?: { href: string; text: string };
};

/**
 * 12 — Questions.
 *
 * The questions that come up before a first call. This array is the single
 * source for both the visible section and the FAQPage node in
 * lib/schema-brand.ts: FAQPage markup that does not match visible text on the
 * page is a structured-data violation, so the two can never be allowed to
 * drift apart.
 */
/**
 * How many of `FAQS` the homepage shows.
 *
 * ── Why this is a constant and not a literal 6 ────────────────────────────
 *
 * Three things have to agree about it and two of them are not in the same
 * file:
 *
 *   `FaqContact` in components/homepage-sections/sections.tsx renders
 *   `FAQS.slice(0, HOME_FAQ_COUNT)`.
 *
 *   `brandHomeSchema()` in lib/schema-brand.ts emits
 *   `faqNode('/', FAQS.slice(0, HOME_FAQ_COUNT))`.
 *
 *   `/faq/` renders and emits `FAQS.slice(HOME_FAQ_COUNT)`.
 *
 * FAQPage markup describing questions that are not visible on the page it is
 * attached to is a structured-data violation, and the two slices have to
 * partition the array exactly or a question is either claimed by two pages
 * or by none. One constant is what makes all three move together, whatever
 * the array's length is: it holds sixteen questions now and the slice did not
 * have to change when it did.
 */
export const HOME_FAQ_COUNT = 6;

/**
 * ── The order IS the slice, and the slice is the homepage's six ──────────
 *
 * The first six were: specialisms, AI work, platforms, how AI is changing
 * eCommerce, what AI search is, when to consider AI automation. FOUR of the
 * six homepage questions were definitions of AI concepts.
 *
 * Those are good answers and the wrong six for this position. The homepage
 * FAQ is the last block before the ask, and the objections a reader has at
 * that point are about the engagement rather than about a category: does he
 * work on my platform, does he do the frontend framework we standardised on,
 * will he work with us remotely, does the relationship continue after launch,
 * and how do I start. The AI definitions did not leave the site; they moved
 * down the array, which is to say onto /faq/, where somebody researching the
 * category is the reader.
 *
 * Two questions are new and three were already here in another position.
 * Nothing was duplicated to fill the slot: "How does a business start a
 * project" is the question that stood at 14 as "How can someone work with
 * Yuvraj Raulji", moved rather than copied, because the same answer under two
 * headings on two pages is the cannibalisation this file's slice exists to
 * prevent.
 *
 * `no` is a literal rather than an index so the two consumers can render it
 * without arithmetic, which means a reorder has to renumber. They run 01 to
 * 16 in array order and the slice is still the only thing that decides which
 * page gets which.
 */
export const FAQS: readonly QaBlock[] = [
  {
    no: '01',
    q: 'What does Yuvraj Raulji specialize in?',
    a: 'I build online stores on Magento 2, Adobe Commerce, Shopify and WooCommerce, storefronts in Next.js and React, integrations in Node.js, and AI tools such as search, assistants and agents.',
  },
  {
    no: '02',
    q: 'How much does a project cost?',
    a: 'For international clients, hourly work starts at US$15 for Magento and Shopify, US$20 for Next.js, React and Node.js, and US$30 for generative AI. In India, monthly work starts at ₹1.70 lakh a month, for at least six months. A basic online store starts at ₹1.70 lakh. You get a written quote before anything starts.',
    link: { href: '/pricing/', text: 'See all prices' },
  },
  {
    no: '03',
    q: 'Does Yuvraj Raulji build Next.js and React applications?',
    a: 'Yes. Next.js and React are the storefront layer on the headless builds here, sitting over Magento 2, Adobe Commerce or Shopify through their REST and GraphQL APIs, and they are also used for standalone web applications on a Node.js backend. The work covers rendering strategy, Core Web Vitals on real devices and the API layer underneath, not the component library alone.',
  },
  {
    no: '04',
    q: 'What generative AI applications does Yuvraj Raulji build?',
    a: 'LLM applications, agents with a deliberate tool boundary, retrieval augmented generation, MCP-based integrations, AI search, catalogue enrichment and process automation, with evaluation and human review around anything consequential.',
  },
  {
    no: '05',
    q: 'Does Yuvraj Raulji take on remote projects and long-term contracts?',
    a: 'Yes. The work is remote by default, from Vadodara in India, for clients in the US, the UK, the EU, the UAE and India. Engagements run from a single audit or a fixed-scope build through to ongoing development over months, and support after launch can continue on a retained basis.',
  },
  {
    no: '06',
    q: 'How does a business start a project with Yuvraj Raulji?',
    a: 'Send a short note through the form at the foot of this page, or by email to toyuvrajraulji@gmail.com, naming the platform you are on and the problem you are hitting. The platform read and the first estimate of what the work would take cost nothing.',
  },
  {
    no: '07',
    q: 'How is AI changing eCommerce?',
    a: 'Four areas change first. Search understands what a shopper means and not only the keywords. Recommendations use behaviour and product data. Product content is drafted by AI and checked by a person. Support can answer order and product questions from your own data.',
  },
  {
    no: '08',
    q: 'What is AI search?',
    a: 'AI search looks at what a person means, as well as the words they use. A full sentence, such as a gift request under a budget for a specific occasion, can return products, categories or guidance, because the search understands what the person is looking for.',
  },
  {
    no: '09',
    q: 'When should a business consider AI automation?',
    a: 'When the process is repetitive and already documented, the data behind it is reliable, the cost of a mistake is measurable, and a person can review the output. Automating an undefined process only makes the confusion faster.',
  },
  {
    no: '10',
    q: 'What is eCommerce consulting?',
    a: 'eCommerce consulting is independent advice on decisions that are hard to reverse: which platform to use, what your setup has to handle, and where speed and conversion are being lost. You also learn which problem to fix first. The advice is for your situation and not a fixed package.',
  },
  {
    no: '11',
    q: 'What is AI commerce?',
    a: 'AI commerce uses artificial intelligence across product discovery, search, recommendations, catalogue enrichment, customer support and purchasing workflows to create more relevant digital shopping experiences.',
  },
  {
    no: '12',
    q: 'What is headless commerce?',
    a: 'Headless commerce separates the customer-facing frontend from the commerce backend through APIs, so a business can build a custom experience while keeping the underlying commerce platform.',
  },
  {
    no: '13',
    q: 'Can an existing store be audited for technical SEO and conversion?',
    a: 'Yes, and it is the most common place to start. The audit covers crawling and indexing, Core Web Vitals on real devices, checkout, search, analytics and the platform itself. You get a list in priority order, starting with the problem that costs you most.',
  },
  {
    no: '14',
    q: 'What is the difference between Shopify and Magento?',
    a: 'Shopify is hosted, quick to launch and simple to run. It suits D2C brands with a focused catalogue. Magento 2 and Adobe Commerce handle complex catalogues, several stores, B2B pricing and approval rules, but they need more engineering work.',
  },
  {
    no: '15',
    q: 'How does Yuvraj Raulji approach digital transformation?',
    a: 'Understand the business, map the process, choose the technology, build it, then measure the result. The technology comes third, not first.',
  },
  {
    no: '16',
    q: 'What does a 30-minute consultation cover?',
    a: 'The problem you have, the platform or technical decision behind it, where AI could help and where it should not be used, and the next practical step.',
  },
  {
    no: '17',
    q: 'Which eCommerce platforms does Yuvraj Raulji work with?',
    a: 'Magento 2 and Adobe Commerce, Shopify and Shopify Plus, WooCommerce on WordPress, and headless storefronts built over REST and GraphQL APIs.',
  },
];

/* `ENQUIRY_TOPICS` stood here, feeding the homepage form's subject select.
   The homepage now renders the same five-field ProjectForm as /contact/ and
   the enquiry modal, and that form has no subject select: the subject is the
   first line of the project requirements. See the note in lib/site.ts. */

/* ═══════════════════════════════════════════════════════════════
   The consultant homepage
   ═══════════════════════════════════════════════════════════════

   The constants below were added when the homepage was restructured from a
   personal-interest narrative ("what I'm exploring") to a consulting page
   ("what I solve, and what it is worth to you"). The older constants above are
   still the source for the sections that survived that change, which is why
   both sets live in one file rather than in two that could drift.

   Nothing here carries a number. Every figure on the page comes from STATS,
   which is the one place a verified figure is written down. */

export type Problem = { no: string; name: string; note: string };

/**
 * 03 — What is actually holding the business back.
 *
 * Symptoms as the person with the problem would describe them, not as a
 * services list. The note says what it costs, because a symptom a reader does
 * not recognise as expensive is a symptom they will keep living with.
 */
export const PROBLEMS: readonly Problem[] = [
  {
    no: '01',
    name: 'Slow commerce experience',
    note: 'Pages that pass a lab score and still feel slow on a real phone, on a real network.',
  },
  {
    no: '02',
    name: 'Low conversion',
    note: 'Traffic arrives and does not buy, and the analytics say where but not why.',
  },
  {
    no: '03',
    name: 'Checkout friction',
    note: 'The last four steps lose the customers the first forty earned.',
  },
  {
    no: '04',
    name: 'Technical SEO issues',
    note: 'Crawl budget spent on pages that should never have been indexed.',
  },
  {
    no: '05',
    name: 'Poor search experience',
    note: 'On-site search that matches words instead of understanding what was asked.',
  },
  {
    no: '06',
    name: 'ERP and CRM integration',
    note: 'Stock, price and order sync built as scripts, so every schema change is an outage.',
  },
  {
    no: '07',
    name: 'Manual operations',
    note: 'People spend hours copying, checking and chasing, and a workflow could do it.',
  },
  {
    no: '08',
    name: 'Weak analytics',
    note: 'Nobody trusts the numbers, so decisions are based on opinion.',
  },
  {
    no: '09',
    name: 'Scattered technology systems',
    note: 'Tools were added one at a time, and now each one depends on the others.',
  },
];

export type Capability = {
  no: string;
  name: string;
  /** What this area is for, in the client's terms rather than the tooling's. */
  body: string;
  items: readonly string[];
};

/**
 * 04 — The four areas.
 *
 * Four, not nine. A consultant who lists nine specialisms is read as a
 * generalist, and the four below are the shape the actual engagements take.
 */
export const CAPABILITIES: readonly Capability[] = [
  {
    no: '01',
    name: 'eCommerce strategy',
    body: 'Advice before you build: which platform suits you, how to plan it and whether a migration is worth it.',
    items: [
      'Platform strategy',
      'Commerce architecture',
      'Technology planning',
      'Migration planning',
      'Performance strategy',
      'Digital commerce optimization',
    ],
  },
  {
    no: '02',
    name: 'Commerce technology',
    body: 'The platforms themselves, and the integrations that decide whether they hold. Most commerce problems turn out to be integration problems wearing a storefront.',
    items: [
      'Shopify and Shopify Plus',
      'Magento 2 and Adobe Commerce',
      'WooCommerce',
      'Headless commerce',
      'APIs and integrations',
      'ERP and CRM connectivity',
    ],
  },
  {
    no: '03',
    name: 'Growth and experience',
    body: 'Improving a store you already have: speed, search, checkout and tracking.',
    items: [
      'Conversion optimization',
      'Technical SEO',
      'Core Web Vitals',
      'Analytics',
      'Search experience',
      'Checkout optimization',
      'Performance optimization',
      'Customer experience',
    ],
  },
  {
    no: '04',
    name: 'AI and automation',
    body: 'Where AI can help your business and where it cannot. We start with the process and choose the tools afterwards.',
    items: [
      'AI search',
      'AI agents',
      'LLM applications',
      'RAG systems',
      'Business automation',
      'Product discovery',
      'Customer support automation',
      'Content and catalog intelligence',
    ],
  },
];

export type ApproachStep = { no: string; name: string; body: string };

/** 09 — How an engagement actually runs. */
export const APPROACH: readonly ApproachStep[] = [
  {
    no: '01',
    name: 'Audit',
    body: 'I look at your store, your systems and how customers use them.',
  },
  {
    no: '02',
    name: 'Diagnose',
    body: 'I find what is causing the problem and what it costs you.',
  },
  {
    no: '03',
    name: 'Prioritize',
    body: 'We agree what to fix first.',
  },
  {
    no: '04',
    name: 'Optimize',
    body: 'I build the changes and measure the result.',
  },
  {
    no: '05',
    name: 'Scale',
    body: 'I help you add what the business needs next.',
  },
];

/**
 * One entry in the stack list.
 *
 * `href` is set only where the site actually publishes a page about that
 * technology. Nine of them do, at the root: /shopify/, /magento/,
 * /woocommerce/, /wordpress/, /headless-commerce/, /ai-commerce/, /ai-search/,
 * /ai-automation/ and /digital-transformation/. Those pages were built to be
 * the landing page for a platform search, and until this section linked to
 * them the homepage named every one of their subjects in plain text and passed
 * nothing on. The rest carry no href because there is no page to send a reader
 * to, and a link to a page that does not exist is worse than no link.
 */
export type EcoItem = { name: string; href?: string };

export type EcosystemGroup = { name: string; items: readonly EcoItem[] };

/**
 * 08 — The ecosystem, grouped by what a thing is for.
 *
 * Set as type rather than as logos on purpose. A logo wall says "we have heard
 * of these"; a grouped list says which layer each one sits in, which is the
 * only part a client's technical reviewer will actually read.
 *
 * It is also the page's technology index: each name that has a page behind it
 * is the link to that page, with the technology's own name as the anchor text.
 */
export const ECOSYSTEM: readonly EcosystemGroup[] = [
  {
    name: 'Commerce',
    items: [
      { name: 'Shopify', href: '/shopify/' },
      { name: 'Shopify Plus', href: '/shopify/' },
      { name: 'Magento 2', href: '/magento/' },
      { name: 'Adobe Commerce', href: '/magento/' },
      { name: 'WooCommerce', href: '/woocommerce/' },
      { name: 'WordPress', href: '/wordpress/' },
    ],
  },
  {
    name: 'Frontend',
    items: [
      { name: 'Next.js' },
      { name: 'React' },
      { name: 'Headless commerce', href: '/headless-commerce/' },
    ],
  },
  {
    name: 'AI',
    items: [
      { name: 'AI search', href: '/ai-search/' },
      { name: 'AI commerce', href: '/ai-commerce/' },
      { name: 'LLMs' },
      { name: 'RAG' },
      { name: 'AI agents', href: '/ai-automation/' },
      { name: 'Automation', href: '/ai-automation/' },
    ],
  },
  {
    name: 'Data and infrastructure',
    items: [
      { name: 'GraphQL' },
      { name: 'Node.js' },
      { name: 'PHP' },
      { name: 'MySQL' },
      { name: 'Redis' },
      { name: 'Varnish' },
      { name: 'AWS' },
      { name: 'Cloudflare' },
    ],
  },
  {
    name: 'Analytics and growth',
    items: [
      { name: 'GA4' },
      { name: 'Technical SEO' },
      { name: 'CRO' },
      { name: 'Digital transformation', href: '/digital-transformation/' },
    ],
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   HERO — the redesign's opening block
   ══════════════════════════════════════════════════════════════════════════ */

/**
 * The hero eyebrow.
 *
 * ── NOT the string the redesign brief asked for, and this is why ──────────
 *
 * The brief asks for "Founder, Raulji Technologies · eCommerce Architect".
 * That string cannot ship. Two separate rules in the repo forbid it:
 *
 *   BRAND-DESIGN-GUIDELINE.md section 3 — "GLOBAL PROHIBITED WORD: Founder.
 *   MUST NOT APPEAR ANYWHERE", checked in visible content, metadata, schema
 *   and alt text alike.
 *
 *   Section 4 keeps the historical company names off the site, "Raulji
 *   Technologies" among them.
 *
 * Both are enforced by scripts/check-prohibited-titles.sh, which greps the
 * EXPORTED HTML and fails the build. Writing the brief's string in produced
 * exactly that: three failures on out/index.html.
 *
 * So this is the nearest compliant line. It keeps what the brief was reaching
 * for — an independent practice, then the discipline — without the two
 * forbidden strings:
 *
 *   "Independent" carries the same standing as "Founder" without the word,
 *   and it is the positioning the rest of the site already uses.
 *   "eCommerce Architect" is the brief's own second half, unchanged.
 *
 * This is a brand decision, not a code one, so it is flagged rather than
 * settled here. If the guideline is meant to change, section 3 and section 4
 * of BRAND-DESIGN-GUIDELINE.md and the two arrays in
 * scripts/check-prohibited-titles.sh all have to change with it, and
 * PROHIBITED_TITLES in lib/identity.ts is the fourth copy.
 */
export const HERO_EYEBROW = 'Independent eCommerce Architect · Magento & Shopify Plus';

export const HERO_H1 = [
  { text: 'I make eCommerce stores faster, and they ', accent: false },
  { text: 'sell more', accent: true },
  { text: '.', accent: false },
] as const;

/**
 * Client logos under the calls to action.
 *
 * PLACEHOLDER — no logo assets exist in public/, and a logo wall is a claim
 * about who the work was for. These render as wordmarks so the row has its
 * real height, rhythm and hover behaviour, and swapping each `src` in is a
 * one-line edit per row. They are deliberately NOT presented as verified
 * client relationships: see the `todo` flag, which the component renders as
 * a visible note until it is cleared.
 */
export type ClientLogo = { name: string; src?: string };
/*
   PLACEHOLDER ROW, and deliberately sectors rather than company names.

   The brief asks for a client logo row. There are no logo files in public/,
   and naming companies here would make two claims the site cannot support:
   that they were clients (most are past EMPLOYERS, which is a different
   relationship) and that their marks may be used. One of the names I first
   put here, Nxtby, is also on the section 4 prohibited list and failed the
   build.

   These five are the case-study sectors, which are factual, already on the
   site, and give the row its real height, rhythm and hover behaviour. The
   visible TODO under it says what to swap in. A placeholder that looks
   finished is how a mockup ships as a factual claim.
*/
export const CLIENT_LOGOS: readonly ClientLogo[] = [
  { name: 'Fashion D2C' },
  { name: 'Sports nutrition' },
  { name: 'Horticulture' },
  { name: 'B2B procurement' },
  { name: 'Marketplace' },
];

/** The tech-stack marquee, from the brief. Five items, in its order. */
export const TECH_STACK = [
  'Magento',
  'Adobe Commerce',
  'Shopify Plus',
  'Next.js',
  'GenAI',
] as const;

/**
 * The measurable result chip on each case-study card.
 *
 * PLACEHOLDERS, and flagged as such on the card itself. The brief asks for a
 * result chip with examples like "+38% CR" and "LCP 1.2s", marked TODO to be
 * filled in.
 *
 * They are kept OUT of lib/brand.ts, where the real case-study data lives,
 * for one reason: CONTENT-PRINCIPLES.md section 1 treats an unsupported
 * figure as an invented one, and a performance number on a case study is the
 * most quotable claim on the page. Sitting here, keyed by project id and
 * rendered with a visible TODO marker, they cannot be mistaken for the
 * verified record or leak into the case study's schema node.
 *
 * To make one real: move the value into the project's entry in lib/brand.ts
 * and delete its key here. The card drops the marker as soon as the key is
 * gone.
 */

/* ═══════════════════════════════════════════════════════════════
   THE HOME SYSTEM
   ═══════════════════════════════════════════════════════════════

   The constants below were added when the homepage was rebuilt to the
   reference design in app/mh.css. They are here, in lib/, for the same
   reason everything else on this page is: a sentence a visitor reads is
   content, and content that lives in a component cannot be checked
   against the record in lib/career.ts or reused by /services/.

   Nothing here carries a figure. Every number on the page still comes
   from `STATS`, which derives from `CAREER_STATS`. */

export type HeroMetric = {
  /** The figure, exactly as it is displayed. */
  value: string;
  /** What the figure counts. */
  label: string;
  /** The sentence that makes the figure checkable. */
  note: string;
  /**
   * Whether the count-up in app/layout.tsx should animate it. Its regex is
   * `^([0-9.]+)(.*)$`, so it can animate "9+ Yrs" and "500K+" and cannot
   * animate a value that does not open with a digit: flag one of those
   * false rather than letting it fail silently at runtime.
   */
  count: boolean;
  /** One card carries the accent, which is what the design does. */
  accent?: true;
};

/**
 * The strip directly under the hero.
 *
 * One figure, the years, and three facts about working together. Catalogue
 * size, traffic and project counts were removed because no project record or
 * report supports them yet. Do not add a number here without one.
 */
export const HERO_METRICS: readonly HeroMetric[] = [
  {
    value: '9+ years',
    label: 'Professional experience',
    note: 'Building online stores and web systems',
    count: true,
  },
  {
    value: 'Direct',
    label: 'You work with me',
    note: 'From the first call to launch',
    count: false,
  },
  {
    value: 'Remote',
    label: 'Clients in India and abroad',
    note: 'Project work and long-term contracts',
    count: false,
    accent: true,
  },
  {
    value: 'Certified',
    label: 'Generative AI',
    note: 'IBM & AcceleratorX, November 2026',
    count: false,
  },
];

export type BeforeAfter = {
  /** File stem in public/assets/home/photo. */
  photo: string;
  /** Stroke paths on a 24px grid. */
  icon: readonly string[];
  /** The symptom, as the person with the problem would say it. */
  now: { title: string; note: string };
  /** What replaces it, and the three things done to get there. */
  after: { title: string; points: readonly (readonly [string, string])[] };
  link: { href: string; label: string };
};

/**
 * Six rows, read across, cloned from the owner's design.
 *
 * The left column is the state the reader arrived in and the right column
 * is what the work puts there instead, and the two are paired on purpose:
 * a problems list with no answer beside it is a page telling a visitor
 * their site is bad.
 *
 * The right side carries three points: what gets checked, what gets fixed
 * and what the reader ends up with.
 */
export const BEFORE_AFTER: readonly BeforeAfter[] = [
  {
    photo: 'store',
    icon: ['M12 14l4-4', 'M3.3 19a10 10 0 1 1 17.4 0'],
    now: {
      title: 'Your store is slow',
      note: 'Heavy themes and slow queries lose mobile customers and waste ad spend.',
    },
    after: {
      title: 'A store that loads fast on real phones',
      points: [
        ['Measure first', 'I find whether the server, database, cache or scripts cause the delay.'],
        ['Fix the real cause', 'Caching, indexing, slow queries and heavy theme code.'],
        ['Measure again', 'You see the numbers before and after, on real devices.'],
      ],
    },
    link: { href: '/services/performance-optimization/', label: 'See performance work' },
  },
  {
    photo: 'systems',
    icon: ['M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7', 'M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'],
    now: {
      title: 'Your systems disagree',
      note: 'Someone fixes orders by hand between the store, the warehouse and accounting.',
    },
    after: {
      title: 'Orders, stock and prices that match everywhere',
      points: [
        ['One owner for each field', 'We decide which system holds the right stock, price and customer.'],
        ['No lost orders', 'Updates wait in a queue and try again when a system is down.'],
        ['Alerts you can act on', 'You hear about a mismatch before a customer does.'],
      ],
    },
    link: { href: '/services/erp-crm-integration/', label: 'See ERP and CRM integration' },
  },
  {
    photo: 'convert',
    icon: ['M3 4h2l2.4 11.5a1.5 1.5 0 0 0 1.5 1.2h8.2a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6', 'M9.5 20.5h.01', 'M17 20.5h.01'],
    now: {
      title: 'Shoppers leave before paying',
      note: 'Every extra field and slow step in the checkout loses people who were ready to buy.',
    },
    after: {
      title: 'A checkout that is easier to finish',
      points: [
        ['Find the exit', 'I check which step shoppers leave from, and on which device.'],
        ['Remove the friction', 'Fewer fields, guest checkout and clear delivery costs.'],
        ['Test the change', 'What works stays. What does not is taken out.'],
      ],
    },
    link: { href: '/services/conversion-rate-optimization/', label: 'See conversion work' },
  },
  {
    photo: 'search',
    icon: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z', 'm20.5 20.5-4.5-4.5'],
    now: {
      title: 'Customers cannot find you',
      note: 'Search engines and AI tools skip pages they cannot read or make sense of.',
    },
    after: {
      title: 'Pages that Google and AI tools can read',
      points: [
        ['Clean structure', 'Sitemaps, canonical tags and one page for each subject.'],
        ['Data they understand', 'Product and business details in structured markup.'],
        ['Answers worth quoting', 'Pages that say clearly what you sell and who it is for.'],
      ],
    },
    link: { href: '/services/technical-seo/', label: 'See technical SEO' },
  },
  {
    photo: 'software',
    icon: ['M12 3.5 13.9 9l5.6 2-5.6 2L12 18.5 10.1 13l-5.6-2 5.6-2Z', 'M19 16.5v4', 'M17 18.5h4'],
    now: {
      title: 'Your AI tool makes things up',
      note: 'A ready-made chatbot guesses because it has never read your catalogue or documents.',
    },
    after: {
      title: 'AI that knows your business',
      points: [
        ['Your own data', 'Answers come from your catalogue and documents.'],
        ['A person checks', 'Anything that matters waits for someone to approve it.'],
        ['Useful jobs first', 'Product search, support answers and repeated admin work.'],
      ],
    },
    link: { href: '/services/generative-ai/', label: 'See generative AI work' },
  },
  {
    photo: 'manual',
    icon: ['M9 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z', 'M2.5 20a6.5 6.5 0 0 1 13 0', 'M16 4.8a3.5 3.5 0 0 1 0 6.4', 'M18 14.5a6.5 6.5 0 0 1 3.5 5.5'],
    now: {
      title: 'Details get lost between people',
      note: 'One person plans the work, someone else builds it, and you explain everything twice.',
    },
    after: {
      title: 'One person throughout',
      points: [
        ['I plan it', 'You explain the business once, to the person doing the work.'],
        ['I build it', 'The plan does not get handed to someone who was not there.'],
        ['I check it', 'After launch, I measure whether it did what we agreed.'],
      ],
    },
    link: { href: '/how-we-work/', label: 'See how I work' },
  },
];

/**
 * The three pillars under the About portrait.
 *
 * From the owner's mockup, which states the offer as architecture,
 * delivery and measurement rather than as a list of technologies. That
 * is the right division for this page: the technologies are already
 * eight sections away in their own block, and what a buyer is deciding
 * here is whether one person can carry a project end to end.
 *
 * The third is set on the ink ground. Three identical cards is a list;
 * one of them inverted says the last is where the work is judged.
 */
export type Pillar = {
  no: string;
  kicker: string;
  title: string;
  body: string;
  /** The glyph at the card's top right, as `<path d>` strings. */
  icon: readonly string[];
};

export const ABOUT_PILLARS: readonly Pillar[] = [
  {
    no: '01',
    kicker: 'Architecture',
    title: 'Platform and system decisions',
    body: 'I help you choose between Magento 2, Shopify, WooCommerce and headless before any code is written.',
    // A compass: the decision made before the route is taken.
    icon: ['M12 2.8a9.2 9.2 0 1 0 0 18.4 9.2 9.2 0 0 0 0-18.4Z', 'm15.6 8.4-2 5.2-5.2 2 2-5.2 5.2-2Z'],
  },
  {
    no: '02',
    kicker: 'Delivery',
    title: 'No handover',
    body: 'I plan the integration, module or AI tool, and I build it too. You explain it once.',
    // Angle brackets: the work itself.
    icon: ['m8 17-5-5 5-5', 'm16 7 5 5-5 5'],
  },
  {
    no: '03',
    kicker: 'Measurement',
    title: 'Results you can check',
    body: 'Page speed, search visibility and sales tracking are checked after launch, so you can see what changed.',
    // A trace: what the thing does once it is live.
    icon: ['M2.8 12h4l2.4-7 4.4 14 2.4-7h4.2'],
  },
] as const;

/** The four things on offer, each with the pages that explain them. */
export type ServiceArea = {
  id: string;
  tab: string;
  title: string;
  items: readonly { name: string; note: string; href: string; icon: readonly string[] }[];
};

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    id: 'commerce',
    tab: 'Online stores',
    title: 'Sell from a store built on the right platform',
    items: [
      {
        name: 'Magento 2 development',
        note: 'Custom modules, multi-store setups, B2B pricing, upgrades and speed work.',
        href: '/services/magento-development/',
        icon: ['m12 3 8 4.5v9L12 21l-8-4.5v-9Z', 'm4 7.5 8 4.5 8-4.5', 'M12 12v9'],
      },
      {
        name: 'Shopify development',
        note: 'Custom themes, private apps and checkout work your team can live with.',
        href: '/services/shopify-development/',
        icon: ['M5 8h14l1 12.5H4Z', 'M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5'],
      },
      {
        name: 'WooCommerce',
        note: 'Stores on WordPress, with fewer plugins and faster pages.',
        href: '/woocommerce/',
        icon: ['M4 5h16v14H4Z', 'M4 9.5h16', 'M8 14h4'],
      },
      {
        name: 'Platform moves',
        note: 'Products, customers and orders moved, with redirects for your old pages.',
        href: '/magento-shopify-migration/',
        icon: ['M4 8h15', 'm15 4 4 4-4 4', 'M20 16H5', 'm9 12-4 4 4 4'],
      },
    ],
  },
  {
    id: 'web',
    tab: 'Web and integrations',
    title: 'Get a faster storefront, connected to your systems',
    items: [
      {
        name: 'Next.js and React development',
        note: 'Fast websites and storefronts that search engines can read.',
        href: '/services/nextjs-development/',
        icon: ['m8 7-5 5 5 5', 'm16 7 5 5-5 5', 'm13.5 5-3 14'],
      },
      {
        name: 'Headless commerce development',
        note: 'A separate storefront on top of the store you already run.',
        href: '/services/headless-commerce/',
        icon: ['m12 3 9 4.5-9 4.5-9-4.5Z', 'm3 12 9 4.5 9-4.5', 'm3 16.5 9 4.5 9-4.5'],
      },
      {
        name: 'API integration',
        note: 'Payment, shipping and warehouse tools that talk to your store.',
        href: '/services/api-integration/',
        icon: ['M9 3v5', 'M15 3v5', 'M6 8h12v3a6 6 0 0 1-12 0Z', 'M12 17v4'],
      },
      {
        name: 'ERP and CRM integration',
        note: 'Stock, prices, orders and customers kept in step.',
        href: '/services/erp-crm-integration/',
        icon: ['M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3Z', 'M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6', 'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'],
      },
    ],
  },
  {
    id: 'ai',
    tab: 'AI and automation',
    title: 'Let AI handle the work your team repeats',
    items: [
      {
        name: 'Generative AI development',
        note: 'Product search, assistants and content, built around your catalogue.',
        href: '/services/generative-ai/',
        icon: ['M12 3.5 13.9 9l5.6 2-5.6 2L12 18.5 10.1 13l-5.6-2 5.6-2Z', 'M19 16.5v4', 'M17 18.5h4'],
      },
      {
        name: 'RAG and LLM applications',
        note: 'Answers taken from your own documents and data.',
        href: '/services/rag-llm-applications/',
        icon: ['M6 3h8l4 4v14H6Z', 'M14 3v4h4', 'M9 12h6', 'M9 16h6'],
      },
      {
        name: 'AI agents',
        note: 'Tasks finished step by step, with a person checking what matters.',
        href: '/services/ai-agents/',
        icon: ['M5 8h14v11H5Z', 'M12 4v4', 'M9 13v1.5', 'M15 13v1.5', 'M2.5 12v3', 'M21.5 12v3'],
      },
      {
        name: 'Workflow automation',
        note: 'Repeated admin work moved to n8n and connected tools.',
        href: '/services/workflow-automation/',
        icon: ['M4 4h6v6H4Z', 'M14 14h6v6h-6Z', 'M7 10v7h7'],
      },
    ],
  },
  {
    id: 'growth',
    tab: 'SEO and conversion',
    title: 'Get found, then make it easy to buy',
    items: [
      {
        name: 'Technical SEO',
        note: 'Crawling, structure, speed and markup put right.',
        href: '/services/technical-seo/',
        icon: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z', 'm20.5 20.5-4.5-4.5'],
      },
      {
        name: 'GEO and AEO',
        note: 'Pages that AI search tools can read and quote.',
        href: '/services/geo-aeo-optimization/',
        icon: ['M4 5h16v11H9l-5 4Z', 'M8 9.5h8', 'M8 12.5h5'],
      },
      {
        name: 'Conversion rate optimization',
        note: 'A shorter path from product page to paid order.',
        href: '/services/conversion-rate-optimization/',
        icon: ['M4 19V5', 'M4 19h16', 'm7.5 14 4-4 3 3 5-6'],
      },
      {
        name: 'Analytics and tracking',
        note: 'GA4 and Tag Manager set up so sales are counted once.',
        href: '/services/analytics-tracking/',
        icon: ['M5 20v-6', 'M12 20V5', 'M19 20v-9'],
      },
    ],
  },
];

/**
 * What the reader is handed at the end of each step of `APPROACH`.
 *
 * Keyed by the step's `no` rather than its name, because the names are
 * copy and the numbers are the record. Kept separate from `APPROACH`
 * itself so /how-we-work/, which renders the same five steps as prose,
 * does not have to render a deliverable chip it has no room for.
 */
export const APPROACH_DELIVERABLE: Record<string, string> = {
  '01': 'a written picture of the system as it is',
  '02': 'the issues ranked by what they cost',
  '03': 'a sequence, and what each step unblocks',
  '04': 'changes shipped, and the measurement around them',
  '05': 'architecture that carries the next stage',
};

/**
 * The two marquee rows under the hero.
 *
 * ── Why these are words and not logos ────────────────────────────────────
 *
 * The reference design runs eighteen client logos here. Nine years of this
 * work was done as an employee of four companies, so the brands belong to
 * those employers and their clients: putting their marks on a personal site
 * under a heading like "our clients" states a commercial relationship that
 * does not exist. CONTENT-PRINCIPLES.md §1 rules it out and it would be
 * wrong without the rule.
 *
 * What is true is the sectors the platforms served and the stack they were
 * built on, both already on /work/ and /expertise/. So the row says that,
 * and the heading says what it is.
 */
export const MARQUEE_SECTORS = [
  'Fashion · D2C',
  'Sports nutrition',
  'Horticulture',
  'B2B procurement',
  'Multi-category marketplace',
  'Engineering manufacture',
  'Health & fitness',
  'Food & beverage',
  'Industrial supply',
] as const;

export const MARQUEE_STACK = [
  'Magento 2',
  'Adobe Commerce',
  'Shopify Plus',
  'WooCommerce',
  'Next.js',
  /* `React.js` and not `React`, and Node.js alongside it. Both are
     owner-specified, and both are what a client actually types: the
     query is "react js developer" far more often than "react
     developer", and the two runtimes are named as a pair everywhere
     else on this site (lib/identity.ts, lib/expertise.ts). */
  'React.js',
  'Node.js',
  'GraphQL',
  'Varnish',
  'Generative AI',
] as const;
