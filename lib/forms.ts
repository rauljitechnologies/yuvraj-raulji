/**
 * The one lead funnel, as a schema.
 *
 * ── Why validation is here and not on a server ─────────────────────────────
 *
 * next.config.mjs sets `output: 'export'`. The site is static files with no
 * Node process in front of them, so there is no route handler to validate in
 * and there cannot be one without changing how the site is hosted. Validation
 * therefore runs in the browser, and the Apps Script endpoint in
 * google-apps-script/Code.gs is the second line: it rejects a payload it
 * cannot use and `submitLead` reports that rejection honestly rather than
 * swallowing it. See the note at the top of lib/lead.ts for why that matters
 * so much on this particular site.
 *
 * Being explicit about the limit: client-side validation is a usability
 * feature, not a security boundary. It stops a person mistyping an email and
 * losing their message. It does not stop a determined bot, which is what the
 * honeypot and the endpoint's own checks are for.
 *
 * ── Why there is one schema and not two ───────────────────────────────────
 *
 * There were two: this and a recruiter funnel. The site is explicitly not a
 * recruiter portal now, so that one is deleted and this is the only shape an
 * enquiry can take, in all three places a form appears.
 *
 * It maps onto the wire format `submitLead` sends at the bottom of this file,
 * which is the only place that knows about both shapes.
 */

import { z } from 'zod';
import type { LeadFields } from './lead';

/* ═══════════════════════════════════════════════════════════════
   SHARED PIECES
   ═══════════════════════════════════════════════════════════════ */

/**
 * The email rule.
 *
 * Deliberately permissive. An address is rejected only when it cannot
 * possibly be one; anything that might be valid is accepted and the reply
 * either arrives or bounces. A regex that enforces a strict reading of the
 * spec rejects real addresses, and a rejected real address on an enquiry form
 * costs a project to save nothing.
 */
const email = z
  .string()
  .trim()
  .min(1, 'An email address is needed so I can reply.')
  /* `z.email()`, not the deprecated `z.string().email()`: this project is on
     Zod 4, where the string-method form still works but is on its way out. */
  .pipe(z.email('That does not look like an email address.'));

const name = z
  .string()
  .trim()
  .min(2, 'A name, so I know who I am replying to.')
  .max(120, 'That is longer than a name needs to be.');

const message = z
  .string()
  .trim()
  .min(20, 'A sentence or two about what you have in mind.')
  .max(5000, 'That is past the limit. Send the detail in the reply instead.');

/* `looseUrl` stood here, normalising a missing scheme so a reader could type
   "example.com". It served the recruiter form's job-description URL and the
   project form's website field; the first is deleted and the second is now a
   free-text "company or website", which must accept a company name and so
   cannot be validated as a URL. Removed rather than left unused. */

/* `optionalText` went with it: the only remaining optional text fields declare
   their own limits inline, because the limits differ. */

/**
 * The honeypot.
 *
 * A person never sees this field, so a value in it means a bot filled every
 * input it found.
 *
 * It accepts ANY string, including a filled one, and that is the whole point.
 * The first version of this was `z.string().max(0)`, which rejected a filled
 * honeypot at validation and showed the submitter a field error. That defeats
 * the mechanism: `submitLead` in lib/lead.ts is the thing that handles a bot,
 * and it handles it by reporting success, sending nothing and recording
 * nothing. Failing validation instead tells the bot its submission was
 * refused, which only teaches it to retry with the field left blank.
 *
 * So the schema lets it through and `submitLead` swallows it. Verified: a
 * payload with `hp` set parses successfully and never reaches the endpoint.
 */
const honeypot = z.string().optional().or(z.literal(''));

/* ═══════════════════════════════════════════════════════════════
   THE OPTION SETS ARE GONE TOO

   Four `<select>` lists lived here and in lib/site.ts, driving both
   the markup and the schema. The form has no selects left, so none
   of them has anything to drive. See the note in lib/site.ts.
   ═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   THE RECRUITER FUNNEL IS GONE

   A `recruiterSchema` stood here, with EMPLOYMENT_TYPES and
   WORK_ARRANGEMENTS above it and a RecruiterForm component rendering
   it on /remote-collaboration/ and /contact/. It collected a job title, an
   employment type, a work arrangement and a job description URL.

   The objective changed and is now explicit: freelance clients and
   remote project work, and not a recruiter portal. The brief prohibits
   each of those four fields by name. All of it is removed rather than
   hidden, including the `funnel: 'recruiter'` value it sent.

   One funnel remains, below, and it is deliberately short.
   ═══════════════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════════════════════════
   THE PROJECT FUNNEL
   ═══════════════════════════════════════════════════════════════ */

/**
 * The one enquiry form. Five fields, two of them optional.
 *
 * Clients and agencies with a project. Rendered on /contact/, at the foot of
 * the homepage and inside the enquiry modal that opens from a call to action
 * on every interior route.
 *
 * ── Why it got shorter ───────────────────────────────────────────────────
 *
 * It asked for nine: name, company, email, website, project type,
 * technology, budget, timeline and description. Every one of those is
 * useful to me and the brief is right that it is too many. "Do not overload
 * the website with forms" is the instruction, and a nine-field form on a
 * page whose whole job is to make contact easy is the overload.
 *
 * What is left is the brief's list exactly: name, email, company or website
 * (optional), project requirements, budget (optional). Three required
 * fields. Platform, timeline and project type are all things I can ask in
 * the reply, and asking them in the reply costs nothing; asking them on the
 * form costs submissions.
 *
 * `website` and `company` are collapsed into one field for the same reason.
 * A business has one or the other to hand and should not have to think about
 * which box it goes in.
 */
/**
 * The service list, and the budget bands.
 *
 * ── Why the bands start where they do ─────────────────────────────────────
 *
 * The brief listed them from "Under $500". That band prices a conversation
 * below a day of senior engineering time, and the markets this site is aimed
 * at are the USA, the UK, the UAE and Europe. Starting at $1,000 filters at
 * the form instead of in a reply, which is the whole point of asking.
 *
 * "Not sure yet" is last and is a real answer. A band list without it forces
 * a buyer who genuinely does not know to pick one at random, which prices the
 * work before anyone has described it.
 *
 * No en or em dashes in the labels: section 2 of BRAND-DESIGN-GUIDELINE.md
 * bans them and scripts/check-prohibited-titles.sh fails the build on one, so
 * the ranges read "to" rather than a dash.
 */
/**
 * ── The option lists, and why they are the owner's and not mine ─────────
 *
 * These were six services, four budget bands and five timelines, chosen when
 * the brief named the fields but not their values. The brief now names every
 * value, so the lists are his: fourteen services, five budget bands, five
 * timelines and six engagement types.
 *
 * The length is the point of the first one. Fourteen options in a native
 * select is a bad control; fourteen options as a grid of choices is a
 * two-second scan and one click, and it is the field that routes the whole
 * enquiry. See `ServiceGrid` in components/forms/project-form.tsx.
 */
export const SERVICE_OPTIONS = [
  'eCommerce Development',
  'Magento 2 / Adobe Commerce',
  'Shopify / Shopify Plus',
  'WooCommerce Development',
  'Headless Commerce / Next.js',
  'Website Development',
  'Platform Migration',
  'Performance Optimization',
  'Technical SEO and AI Search',
  'Generative AI and Automation',
  'API and Third-Party Integrations',
  'Technology Consulting',
  'Ongoing Development Partnership',
  'Other',
] as const;

/* The bands open lower and run higher than the four they replace. The
   bottom one exists so a small first piece of work has somewhere to go
   rather than being rounded up into a band the sender cannot afford, and
   "Not sure yet" stays because it is the honest answer often enough that
   removing it only produces a wrong one. */
export const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 to $5,000',
  '$5,000 to $10,000',
  '$10,000 to $25,000',
  '$25,000+',
  'Not sure yet',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediately',
  'Within 2 weeks',
  'Within 1 month',
  'Within 3 months',
  'Flexible',
] as const;

/**
 * How the sender wants to work, which is a different question from what
 * they want built and a different question again from what it costs.
 *
 * It is the field that separates a one-off build from the retainer and
 * partnership work the site is positioned for, and nothing else on the form
 * asks it.
 */
/* Step 2B. Four, the design's own, replacing six of mine: "hourly" and
   "monthly retainer" are how a fixed-scope build or a remote contract is
   billed rather than different engagements, and "open to discussion" is
   the state of anyone who has not picked one, which is what leaving the
   group empty already says. */
export const ENGAGEMENT_OPTIONS = [
  'Fixed-Scope Project Build',
  'Remote Senior Development',
  'Long-Term Consulting Contract',
  'Technical and SEO Audit First',
] as const;

/**
 * ── The four goals, as the design states them ───────────────────────────
 *
 * Step one of the owner's design is four cards, not a fourteen-item list:
 * a title, a line of what it covers, and a glyph. The fourteen services
 * are still what the site sells and still have their own pages; this is
 * the coarser question a sender can answer in one click, and the stack
 * they are on is asked separately on the next step. The two together say
 * more than the single fourteen-way choice did.
 *
 * `title` is what is written to the `service` column, so these strings are
 * part of the schema: see `projectSchema` below.
 */
export type Goal = {
  no: string;
  title: string;
  note: string;
  /** The glyph, as `<path d>` strings. */
  icon: readonly string[];
};

export const GOAL_OPTIONS: readonly Goal[] = [
  {
    no: '01',
    title: 'Platform Build and Replatforming',
    note: 'Magento 2, Adobe Commerce, Shopify Plus, WooCommerce, or headless Next.js.',
    icon: ['m12 2 9 5-9 5-9-5 9-5Z', 'm3 12 9 5 9-5', 'm3 17 9 5 9-5'],
  },
  {
    no: '02',
    title: 'Technical SEO, GEO and AEO Audit',
    note: 'Crawl budget, Core Web Vitals, AI search optimisation, and conversion lift.',
    icon: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z', 'm20 20-4.1-4.1', 'm8.4 11 1.9 1.9 3.4-3.6'],
  },
  {
    no: '03',
    title: 'ERP, CRM and Warehouse Sync',
    note: 'Connecting stock, pricing, orders, and returns cleanly across your systems.',
    icon: ['M6 3v12', 'M18 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z', 'M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z', 'M6 15a9 9 0 0 1 9-9h0'],
  },
  {
    no: '04',
    title: 'AI Agents, RAG and n8n Automation',
    note: 'Documented, reviewable AI automation and custom LLM integrations.',
    icon: ['M9 3h6v3H9z', 'M5 6h14v12H5z', 'M9 11h.01', 'M15 11h.01', 'M9.5 15h5'],
  },
];

/**
 * Step 2A, the design's own four. A closed list where `platform` used to be
 * free text: the design asks it as a radio, and four options that cover the
 * work are answerable in a glance where a text field is a thing to type.
 * The schema still accepts anything, so a value typed on another surface
 * does not become invalid.
 */
export const PLATFORM_OPTIONS = [
  'Magento 2 / Adobe Commerce',
  'Shopify / Shopify Plus',
  'Headless Next.js / WooCommerce / Custom',
  'AI Layer (RAG / AI Agents / n8n)',
] as const;

/** What they are on now. Free text: the list of platforms is not closed. */
export const PLATFORM_HINT = 'Magento 2, Shopify, WooCommerce, custom build, nothing yet';

/** Where the work is, which changes what a first reply can usefully say. */
export const STAGE_OPTIONS = [
  'Just an idea',
  'Planning and scoping',
  'Ready to start',
  'Already in progress',
  'Live and needs work',
] as const;

export const BUSINESS_TYPE_OPTIONS = [
  'B2C / Direct to consumer',
  'B2B / Wholesale',
  'Marketplace',
  'Agency or studio',
  'Startup',
  'Other',
] as const;

export const projectSchema = z.object({
  name,
  email,
  /**
   * Service, required, and the only required field added to this form.
   *
   * It is what routes the enquiry and the one answer that cannot be inferred
   * from the message often enough to be worth guessing. A required select
   * costs one click, which is the cheapest required field on the form.
   */
  service: z
    .string()
    .trim()
    .min(1, 'Choose what this is about.')
    /* Either list. The form shows the four goals; SERVICE_OPTIONS stays
       accepted so a value from the older fourteen-item version, or from
       another surface, does not fail validation. */
    .refine(
      (v) =>
        (SERVICE_OPTIONS as readonly string[]).includes(v) ||
        GOAL_OPTIONS.some((g) => g.title === v),
      'Choose one of the listed options.',
    ),
  /** Company name, separate from the website now that the brief asks for both. */
  company: z.string().trim().max(200).optional().or(z.literal('')),
  /**
   * The store URL.
   *
   * Still not validated as a URL. "yourstore.com" is the form a person types
   * and `new URL()` rejects it, so a strict check would reject the most
   * common correct answer. The normaliser tidies what looks like a domain.
   */
  website: z.string().trim().max(300).optional().or(z.literal('')),
  /** Country, for time-zone overlap and for knowing which market replied. */
  country: z.string().trim().max(80).optional().or(z.literal('')),
  message,
  /** Budget, now a band rather than free text. "Not sure yet" is in the list. */
  budget: z
    .string()
    .trim()
    .refine((v) => v === '' || (BUDGET_OPTIONS as readonly string[]).includes(v), 'Choose one of the listed ranges.')
    .optional()
    .or(z.literal('')),
  timeline: z
    .string()
    .trim()
    .refine((v) => v === '' || (TIMELINE_OPTIONS as readonly string[]).includes(v), 'Choose one of the listed timelines.')
    .optional()
    .or(z.literal('')),
  /* The four the brief adds. All optional, all validated against their list
     where they have one, so a hand-posted body cannot write junk into a
     column the sheet is going to read. */
  engagement: z
    .string()
    .trim()
    .refine(
      (v) => v === '' || (ENGAGEMENT_OPTIONS as readonly string[]).includes(v),
      'Choose one of the listed engagement types.',
    )
    .optional()
    .or(z.literal('')),
  /** Free text, because the set of platforms a business can be on is not closed. */
  platform: z.string().trim().max(120).optional().or(z.literal('')),
  stage: z
    .string()
    .trim()
    .refine((v) => v === '' || (STAGE_OPTIONS as readonly string[]).includes(v), 'Choose one of the listed stages.')
    .optional()
    .or(z.literal('')),
  businessType: z
    .string()
    .trim()
    .refine(
      (v) => v === '' || (BUSINESS_TYPE_OPTIONS as readonly string[]).includes(v),
      'Choose one of the listed business types.',
    )
    .optional()
    .or(z.literal('')),
  hp: honeypot,
});

export type ProjectInput = z.input<typeof projectSchema>;
export type ProjectData = z.output<typeof projectSchema>;

export const PROJECT_EMPTY: ProjectInput = {
  name: '',
  email: '',
  service: '',
  company: '',
  website: '',
  country: '',
  message: '',
  budget: '',
  timeline: '',
  engagement: '',
  platform: '',
  stage: '',
  businessType: '',
  hp: '',
};

/* ═══════════════════════════════════════════════════════════════
   THE WIRE FORMAT

   One form now, so one mapper. `recruiterToLead` stood beside this
   and is gone with the funnel it served.
   ═══════════════════════════════════════════════════════════════ */

/**
 * Budget goes in `budget`, not inside `service`.
 *
 * It was appended to the service string, which put it in the one column the
 * scoring does not read. `scoreLead_` in google-apps-script/Code.gs reads
 * `budget` directly, and with role, platform and timeline no longer collected
 * it is the only qualifying field left: in the service string it scored
 * nothing and every enquiry came out UNSCORED. The endpoint has read
 * `p.budget` and the sheet has had a column for it since before this form
 * existed.
 */
export function projectToLead(d: ProjectData): LeadFields {
  return {
    name: d.name,
    email: d.email,
    company: d.company,
    /* Its own column again. The five-field form sent a company name and a URL
       through one field, so the endpoint's `website` column, which the scoring
       weights highest, was always empty. */
    website: d.website,
    country: d.country,
    budget: d.budget,
    timeline: d.timeline,
    /* The selected service, not the constant 'Project enquiry' this sent when
       the form had nothing to put here. */
    service: d.service,
    /* The sheet has had a `platform` column and an unused `p.platform` read
       since before this form existed. The brief asks for current platform,
       so the column finally gets what it was built for. */
    platform: d.platform,
    message: withContext(d),
    funnel: 'project',
    hp: d.hp,
  };
}

/**
 * The three answers with nowhere to go, appended to the message.
 *
 * google-apps-script/Code.gs writes a FIXED eighteen-column row, and
 * business type, project stage and engagement type have no column in it.
 * Sending them as extra parameters would be worse than not collecting them:
 * the endpoint reads named fields, so they would be accepted by the request
 * and then silently dropped, which looks identical to working.
 *
 * So they go into `message`, which is a column, under a labelled rule. The
 * enquiry still reads as the sender wrote it, and the three answers are
 * there to be read and to be moved into columns later.
 *
 * The alternative is three new columns, which is a change to a deployed
 * Apps Script and a change to production. That is the owner's call and not
 * a side effect of a form redesign.
 */
function withContext(d: ProjectData): string {
  const extra = [
    d.businessType ? `Business type: ${d.businessType}` : '',
    d.stage ? `Project stage: ${d.stage}` : '',
    d.engagement ? `Engagement: ${d.engagement}` : '',
  ].filter(Boolean);

  return extra.length ? `${d.message}\n\n--\n${extra.join('\n')}` : d.message;
}

/**
 * Flattens a Zod error into one message per field, which is the shape a form
 * renders from. Only the first issue per field is kept: showing a reader two
 * complaints about one input at once is noise.
 */
export function fieldErrors(err: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? '');
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}
