/** Copy for /about/. Dates and roles are in lib/career.ts, education in lib/site.ts. */

export const ABOUT_LEDE =
  'I live in Vadodara, India, and I build online stores. I have done it for nine years, on Magento, Shopify and headless Next.js, and I still write code every day. This is how I got here.';

/** From code to AI, in the order it happened. */
export const STEPS = [
  { title: 'Code', body: 'Magento modules and Shopify stores, written by hand.' },
  { title: 'Systems', body: 'Stores joined to an ERP and a CRM, with up to five levels of approval.' },
  { title: 'People', body: 'Leading a development team, and reviewing its code.' },
  { title: 'AI', body: 'Search, assistants and automation. Certified by IBM and AcceleratorX in November 2026.' },
] as const;

export const KNOWS = [
  { title: 'Magento 2', body: 'Custom modules, several stores in one system and very large catalogues.', href: '/magento/' },
  { title: 'Shopify', body: 'Stores built around your brand, with the apps you need and no more.', href: '/shopify/' },
  { title: 'Headless stores', body: 'A fast Next.js shop front, with Magento or Shopify behind it.', href: '/headless-commerce/' },
  { title: 'Speed and servers', body: 'AWS, Redis and Varnish: the part nobody sees until it is slow.', href: '/services/performance-optimization/' },
  { title: 'AI for stores', body: 'Assistants that answer from your own data, and routine work that runs by itself.', href: '/ai-commerce/' },
] as const;

export interface Belief {
  num: string;
  claim: string;
  because: string;
}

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

/** Five steps, in order. The order is the point: technology is third. */
export interface Step {
  num: string;
  verb: string;
  object: string;
  body: string;
}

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
