/**
 * /technology-partner/ : what the role is, and what it is not.
 *
 * Three pages sit close to this one, and each keeps its own job:
 *
 *   /hire/                 the engagement. "I want to work with you."
 *   /how-we-work/          the commercial shapes and what each costs to run.
 *   /agencies/             the same work, white-labelled for an agency.
 *
 * This one answers the question before those: does the business need a partner,
 * a developer, an agency or an employee? It says when the answer is not him,
 * which is the only version of this page worth publishing.
 *
 * Nothing here is a claim the record does not carry. No em-dashes.
 */
export const PARTNER = {
  path: '/technology-partner/',
  label: 'Technology Partner',
  title: 'Technology Partner for eCommerce | Yuvraj Raulji',
  description:
    'A technology partner for eCommerce businesses: strategy, architecture and hands-on delivery from one senior person, and when you need one.',
  primaryKeyword: 'technology partner for ecommerce',
  secondaryKeywords: ['ecommerce technology partner', 'technology strategist', 'technology partner vs agency', 'fractional technology lead'],
  searchIntent: 'Commercial investigation. Someone comparing a partner with an agency, a freelancer or a hire.',
  audience: 'Owners and heads of eCommerce without senior technical judgement in the room.',
  purpose: 'Define the role, compare the alternatives fairly, and route a ready reader to /hire/ or /contact/.',
  entities: ['Yuvraj Raulji', 'Technology Partner', 'Technology Strategist', 'eCommerce', 'Platform strategy'],
  h1: ['A senior technical', 'person on', { text: 'your side.', accent: true }],
  lede:
    'I work as a technology partner for eCommerce businesses that have agencies, platforms and plenty of advice, but no senior technical person of their own to check the decisions and see the work through.',
  definition: {
    question: 'What is a technology partner?',
    answer:
      'A technology partner is a senior technical person who takes responsibility for your technical decisions as well as the build. They help choose platforms, review what suppliers propose, plan the order of work and stay to build or oversee it. For an eCommerce business it fills the gap between a developer who waits for instructions and a full-time technology hire.',
  },
  duties: [
    { name: 'Before you commit', body: 'Reading the proposal, the contract and the architecture before you sign. It is much cheaper to change a platform decision now than six months into the build.' },
    { name: 'While it is built', body: 'Writing the difficult parts, reviewing the rest, and keeping the work in an order that lets you stop at any point with something usable.' },
    { name: 'When suppliers disagree', body: 'The agency says it is the host, the host says it is the ERP. Someone has to read the logs and say which, without a stake in the answer.' },
    { name: 'After launch', body: 'Deciding what to fix, what to leave alone and what to switch off. Sometimes the best result is running fewer tools than before.' },
  ],
  compare: {
    columns: ['', 'Technology partner', 'Agency', 'Freelance developer', 'Full-time hire'],
    rows: [
      ['Best at', 'Decisions, and seeing them through', 'Volume and range of skills', 'A defined task', 'Constant attention'],
      ['Who decides what to build', 'You, with advice', 'Often the agency', 'You', 'You and them'],
      ['Capacity', 'One senior person', 'A team', 'One person', 'One person'],
      ['Weak point', 'Cannot be five people at once', 'Handover between sales and delivery', 'Rarely questions the brief', 'Slow to find, and a fixed cost'],
      ['Choose it when', 'The direction is uncertain', 'The scope is large and clear', 'The scope is small and clear', 'The work never stops'],
    ],
  },
  month: [
    { num: '01', title: 'Listen and read', body: 'Conversations with the people who run the store, then the code, the contracts, the analytics and the supplier invoices.' },
    { num: '02', title: 'Write down where you are', body: 'A short plain document: what works, what is at risk, what you are paying for and not using.' },
    { num: '03', title: 'Agree the order', body: 'Three or four pieces of work, sequenced by what each makes possible, with the reasons and a rough size.' },
    { num: '04', title: 'Ship the first one', body: 'Something small and real, so that you can judge the working relationship on evidence.' },
  ],
  notFor: [
    'You need several developers from next week. An agency will serve you better.',
    'The decision is made and you want it approved. I may not agree, and then we have both wasted the time.',
    'You want someone on site full time. I work remotely from India.',
    'The store is new and simple. Use a standard Shopify theme, spend the money on product and marketing, and come back later.',
  ],
  faqs: [
    { q: 'Do you write code, or only advise?', a: 'Both. I build on Magento 2, Adobe Commerce, Shopify and Next.js, and the advice is better for it, because I have to live with what I recommend.' },
    { q: 'Can you work with our existing agency or team?', a: 'Yes, and it is common. I can review their proposals and code, take the parts they do not cover, or set the direction while they deliver. It works best when they are told why I am there.' },
    { q: 'How do we start?', a: 'With a 30-minute conversation about the decision in front of you. If I am not the right person I will say so, and usually suggest what would be.' },
  ],
  finalHeadline: ['Have a technical', 'decision to make?'],
} as const;
