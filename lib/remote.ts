/**
 * /remote-collaboration/ : working with clients worldwide.
 *
 * ── What this page was, and why the URL stayed ────────────────────────────
 *
 * It was the recruiter funnel: target job titles, employment types, work
 * arrangements and an eight-field form asking for a job description URL. The
 * objective has changed and is now explicit that this is not a recruiter
 * portal and not a job application website, so all of that is gone.
 *
 * The URL did not go with it. It is indexed, it is linked from the header and
 * the footer, and "remote work" is still exactly what a prospective client is
 * searching when they want someone who works this way. What changed is the
 * direction the page faces: it used to ask a recruiter for a role, and now it
 * tells a business how to engage.
 *
 * The primary keyword moved with the intent, from "remote magento developer"
 * (an employment query) to "remote ecommerce development" (a service query).
 * The content-map gate confirms no other page claims it.
 *
 * ── The rule this file is written under ───────────────────────────────────
 *
 * CONTENT-PRINCIPLES.md section 1. Nothing here states a rate, a client name
 * or a project outcome. The engagement models describe structure, which is
 * answerable without a number, and /pricing/ carries the rest.
 *
 * Copy in this file avoids em-dashes on purpose.
 */

import { CAREER, RECORD_INDUSTRIES } from './career';
import {
  AVAILABILITY,
  CLIENT_TYPES,
  ENGAGEMENT_MODELS,
  LOCATION,
  MARKETS,
  TIMEZONE,
} from './identity';
import { CONTACT } from './site';

export interface RemoteFact {
  label: string;
  value: string;
  note?: string;
}

export interface EngagementModel {
  num: string;
  name: string;
  /** The commercial shape, in one line. */
  shape: string;
  /** Who it suits. */
  bestFor: string;
}

export const REMOTE = {
  path: '/remote-collaboration/',
  label: 'Remote work',
  eyebrow: 'Remote collaboration',
  h1: ['Working with clients', { text: 'worldwide.', accent: true }],
  lede:
    'I work remotely with businesses, agencies, startups and eCommerce brands in different time zones. I have done this for nine years, often with people I have never met in person.',
  cta: 'Discuss Your Project',

  title: 'Remote eCommerce Development | Yuvraj Raulji',
  description:
    'Remote eCommerce and full-stack development for businesses worldwide. Freelance projects, fixed-scope work, retainers and long-term collaboration.',

  primaryKeyword: 'remote ecommerce development',
  secondaryKeywords: [
    'remote magento developer for hire',
    'hire remote shopify developer',
    'freelance ecommerce developer india',
    'remote full stack developer for hire',
    'long term remote development partner',
    /* The two geo-qualified queries the brief names. They belong here rather
       than on the platform hubs because the hubs answer "what is this
       platform and who does it", and these ask where the developer is, which
       is this page's whole subject. */
    'magento developer india',
    'shopify developer india',
  ],
  searchIntent:
    'Commercial. A business or agency looking for a developer who works remotely, and checking whether the arrangement would actually work.',
  audience:
    'Businesses, agencies and startups in India, the USA, the UK, Europe and the UAE who need development capacity they do not have in-house.',
  purpose:
    'Answer the practical questions about remote collaboration before they cost an email exchange, and route to a project conversation.',
  entities: [
    'Yuvraj Raulji',
    'Remote Development',
    'Freelance eCommerce Developer',
    'Magento 2',
    'Shopify',
    'Next.js',
  ],

  /**
   * The extractable answer.
   *
   * Written as a definition a language model can lift whole, because the query
   * is increasingly answered rather than listed. It names the arrangement, the
   * overlap and the engagement shapes in one passage.
   */
  quickAnswer: {
    question: 'How does working remotely with Yuvraj Raulji actually work?',
    answer: `You work directly with me. I work from ${LOCATION} on ${TIMEZONE}, which overlaps the full European and Gulf working day, the UK afternoon and the US East Coast morning. Engagements run as freelance projects, fixed-scope development, hourly work, a monthly retainer, contract development, a long-term collaboration or ongoing maintenance and support. ${AVAILABILITY}`,
  },

  engagementModels: [
    {
      num: '01',
      name: 'Freelance Projects',
      shape: 'One piece of work, from start to finish.',
      bestFor: 'A build, a feature or a fix that you can describe.',
    },
    {
      num: '02',
      name: 'Fixed-Scope Development',
      shape: 'A written scope, a fixed price and an end date.',
      bestFor: 'Work with a clear scope and a set budget.',
    },
    {
      num: '03',
      name: 'Hourly Development',
      shape: 'You pay for the time you use.',
      bestFor: 'Small changes, or a problem nobody has found the cause of yet.',
    },
    {
      num: '04',
      name: 'Monthly Retainer',
      shape: 'Time reserved for you each month, with priority replies.',
      bestFor: 'A live platform that needs regular care.',
    },
    {
      num: '05',
      name: 'Contract Development',
      shape: 'I join your team for a fixed term.',
      bestFor: 'A team that needs eCommerce or full-stack skills for a release or a gap.',
    },
    {
      num: '06',
      name: 'Long-Term Remote Collaboration',
      shape: 'We keep working together as your plans develop.',
      bestFor: 'A business that depends on its platform and has a long list of plans for it.',
    },
    {
      num: '07',
      name: 'Ongoing Maintenance & Support',
      shape: 'Updates, upgrades, monitoring and fixes.',
      bestFor: 'A platform that works well and needs to stay that way, without hiring a developer.',
    },
  ] as readonly EngagementModel[],

  /** The engagement shapes as plain strings, for a tag row. */
  models: ENGAGEMENT_MODELS,
  clients: CLIENT_TYPES,
  industries: RECORD_INDUSTRIES,

  /**
   * The logistics, which is the half of a remote arrangement that usually
   * takes an email exchange to establish. Answering it here removes a round
   * trip before the first reply.
   */
  facts: [
    { label: 'Based in', value: LOCATION },
    {
      label: 'Time zone',
      value: TIMEZONE,
      note: 'Full overlap with Europe and the Gulf. Four hours with UK afternoons, and the US East Coast morning.',
    },
    {
      label: 'Communication',
      value: 'Email, WhatsApp, Slack, Teams, or whatever your team already uses',
      note: 'I use the tools you already have.',
    },
    { label: 'Working with clients in', value: MARKETS.join(', ') },
    {
      label: 'Reply time',
      value: 'Within 24 hours on IST business days',
      note: 'Usually faster.',
    },
    { label: 'Languages', value: 'English (professional), Hindi, Gujarati' },
  ] as readonly RemoteFact[],

  /**
   * How a project starts. Four steps, with honest timings: nothing here
   * promises something outside my control.
   */
  process: [
    {
      num: '01',
      title: 'Tell me what you need',
      body: 'A few lines are enough: your platform, the problem and what you have already tried.',
    },
    {
      num: '02',
      title: 'A short call or a written reply',
      body: 'Whichever answers your question faster. I usually reply within 24 hours, and a call takes about 30 minutes.',
    },
    {
      num: '03',
      title: 'A written scope and price',
      body: 'What the work includes, what it does not and what it costs. It usually takes a few days and it is free.',
    },
    {
      num: '04',
      title: 'We start, using your tools',
      body: 'Your repository, your task board and your review process. You see working parts as we go.',
    },
  ],

  /**
   * Where I am not the right answer.
   *
   * The most useful block on the page for both sides, and the one that makes
   * the rest credible. A reader who needs an agency finds out here instead of
   * after two calls.
   */
  notAFit: [
    'You need a team of five on Monday. I am one person and I do not subcontract.',
    'You need a brand identity. I build from a design and do not create brands.',
    'The budget is fixed before anyone knows the scope. I would like to agree the scope first.',
    'You need someone on site. I work remotely and travel only occasionally.',
  ],

  /** Open text on the page, which is the only condition the FAQPage markup is legitimate under. */
  faqs: [
    {
      q: 'Do you work with clients outside India?',
      a: `Yes, and most of the work is. ${MARKETS.join(', ')} are the markets I work with most. My hours overlap the full European and Gulf working day and the US East Coast morning, so a daily sync is practical with all of them.`,
    },
    {
      q: 'Do you work with Indian businesses as well as international ones?',
      a: `Both, and on the same terms. I am a Magento and Shopify developer based in ${LOCATION}, so an Indian client gets the whole working day overlapped and a conversation in Hindi or Gujarati if that is easier, and a client in the USA, the UK, Europe or the UAE gets the overlap above. Nothing else about the engagement changes.`,
    },
    {
      q: 'How do we communicate during a project?',
      a: 'With whatever your team uses: email, WhatsApp, Slack or Teams. The work goes through your repository and task board, so you can see progress at any time.',
    },
    {
      q: 'What is the smallest project you take on?',
      a: 'There is no minimum. A speed check, one integration or an upgrade is fine. If your job is very small, I may be able to tell you how to do it yourself.',
    },
    {
      q: 'Can you work inside our existing team and codebase?',
      a: 'Yes. I work in your repository, with your tasks and your review process, for an agreed term. Most of my recent work has been like this.',
    },
    {
      q: 'What happens after a project finishes?',
      a: 'You get documentation for your team and an agreed period when I fix anything that comes from my work. You can also choose monthly maintenance, but you do not have to.',
    },
    {
      q: 'How do I start?',
      a: `Describe the work on the contact page, email ${CONTACT.email}, or message me on WhatsApp. You get a written scope and a figure, usually within a few days of a short call, and there is no charge for either.`,
    },
  ],

  finalHeadline: ['Have a project', { text: 'in mind?', accent: true }],
} as const;

/** The number of roles on the record, printed next to the stats. */
export const ROLE_COUNT = CAREER.length;
