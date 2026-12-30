import type { PortraitName } from '../chrome/portrait-frame';
import type { Drawing } from './platform-bands';
import { screens } from './panels';
import { PLANT_SHOP, type Shop } from './store-stage';
import { TRADE_SHOP } from './trade-shop';

/**
 * What differs between platform pages besides the words in lib/technology.ts.
 * `tone` is the `pf--` colour block in app/platform.css. There is one drawing
 * per outcome, in the same order. None of the screens carries a result.
 */
export type Look = {
  tone: string;
  photo: PortraitName;
  hire: PortraitName;
  work: readonly [string, string];
  /** Finishes "Pick the one that sounds like your ...". */
  yours: 'store' | 'site' | 'business';
  shop: Shop;
  drawings: readonly Drawing[];
};

const PROJECTS = ['Projects I have', 'worked on.'] as const;

export const LOOKS: Record<string, Look> = {
  shopify: {
    tone: 'green',
    photo: 'olive',
    hire: 'suit',
    work: ['Stores I have', 'built on Shopify.'],
    yours: 'store',
    shop: PLANT_SHOP,
    drawings: [
      { rows: [['Guest checkout'], ['Address found'], ['Payment chosen']], action: 'Place order' },
      {
        rows: [['Image banner', 'move'], ['Featured collection', 'move-on'], ['Customer questions', 'move']],
        action: 'Save',
      },
      { rows: [['Theme'], ['Reviews app'], ['Old popup app', 'off'], ['Unused tracking', 'off']] },
      {
        search: 'plant for a dark corner',
        rows: [['Snake plant', 'pic', 'snake'], ['Trailing pothos', 'pic', 'fern']],
      },
    ],
  },

  magento: {
    tone: 'orange',
    photo: 'dusk',
    hire: 'suit',
    work: PROJECTS,
    yours: 'store',
    shop: TRADE_SHOP,
    drawings: [
      { rows: [['Full-page cache on'], ['Images from the CDN'], ['Slow queries fixed']] },
      { rows: [['Request sent'], ['Manager approved'], ['Finance to approve', 'wait']], action: 'Approve' },
      { search: 'torx bit, 25 mm', rows: [['Bit sets', 'pic', 'bits'], ['Racking', 'pic', 'racks']] },
      { rows: [['Company accounts'], ['Several stores'], ['Unused extensions', 'off'], ['Oversized server', 'off']] },
    ],
  },

  woocommerce: {
    tone: 'purple',
    photo: 'laptop',
    hire: 'glass',
    work: PROJECTS,
    yours: 'store',
    shop: screens({
      name: 'Your Store',
      note: 'Example store.',
      menu: ['Guides', 'Shop', 'About'],
      left: { title: 'Guides', rows: ['First brushes', 'Mixing colour', 'Cleaning up'], action: 'Read' },
      right: { title: 'Checkout', rows: ['Contact', 'Delivery', 'Payment'], action: 'Pay' },
      scenes: [
        {
          tab: 'Guide',
          says: 'An article answers a question, then shows the product for it.',
          main: {
            kind: 'cover',
            room: 'studio',
            title: 'Pick your first brush',
            text: 'A short guide, with the brushes in it.',
            action: 'Read the guide',
          },
          phone: { pic: 'brush', title: 'Pick your first brush', action: 'Read the guide' },
        },
        {
          tab: 'Product',
          says: 'The product page is part of the same site as the articles.',
          main: {
            kind: 'item',
            pic: 'brush',
            title: 'Flat brush set',
            text: 'The three brushes from the guide.',
            chips: ['Small', 'Medium', 'Large'],
            action: 'Add to basket',
          },
          phone: { pic: 'brush', title: 'Flat brush set', action: 'Add to basket' },
        },
        {
          tab: 'Checkout',
          says: 'You control every field, so it can ask for less.',
          main: {
            kind: 'list',
            title: 'Checkout',
            rows: ['Guest checkout', 'Delivery address', 'Card or wallet'],
            action: 'Place order',
            facts: [['Flat brush set', '1'], ['Paint set', '1'], ['Delivery', 'Included']],
          },
          phone: { done: 'Order placed', text: 'We will send a message when it is on the way.' },
        },
        {
          tab: 'Plugins',
          says: 'A short plugin list is faster and safer to update.',
          main: {
            kind: 'list',
            title: 'Plugins kept',
            rows: ['WooCommerce', 'Payments', 'Backups'],
            action: 'Update all',
            facts: [['Old slider', 'Removed'], ['Second cache', 'Removed'], ['Unused forms', 'Removed']],
          },
          phone: { title: 'Plugins kept', rows: ['WooCommerce', 'Payments', 'Backups'], action: 'Update' },
        },
      ],
    }),
    drawings: [
      { rows: [['Payments'], ['Backups'], ['Old slider', 'off'], ['Second cache plugin', 'off']] },
      { rows: [['Guest checkout'], ['Fewer fields'], ['Payment chosen']], action: 'Place order' },
      { rows: [['Reads the guide'], ['Opens the product'], ['Adds to basket', 'wait']] },
      { rows: [['Updates tested'], ['Updates installed'], ['Backup taken']] },
    ],
  },

  wordpress: {
    tone: 'blue',
    photo: 'polo',
    hire: 'suit',
    work: PROJECTS,
    yours: 'site',
    shop: screens({
      name: 'Your Site',
      note: 'Example site.',
      menu: ['Routes', 'Guides', 'Contact'],
      left: { title: 'Blocks', rows: ['Heading', 'Photo', 'Route card'], action: 'Add block' },
      right: { title: 'Site health', rows: ['Updated', 'Backed up', 'Cached'], action: 'View' },
      scenes: [
        {
          tab: 'Page',
          says: 'A fast page built from blocks your editors already know.',
          main: {
            kind: 'cover',
            room: 'peaks',
            title: 'Walk the high route',
            text: 'Maps, seasons and what to pack.',
            action: 'Plan a trip',
          },
          phone: { pic: 'peak', title: 'Walk the high route', action: 'Plan a trip' },
        },
        {
          tab: 'Editor',
          says: 'Your team can publish a page without a developer.',
          main: {
            kind: 'list',
            title: 'New page',
            rows: ['Heading', 'Photo and caption', 'Route card'],
            action: 'Publish',
            facts: [['Template', 'Route guide'], ['Author', 'Your editor'], ['Status', 'Ready']],
          },
          phone: { done: 'Published', text: 'The page is live, and nobody opened a ticket.' },
        },
        {
          tab: 'Structure',
          says: 'Content has proper fields, so one entry can fill many pages.',
          main: {
            kind: 'item',
            pic: 'peak',
            title: 'High route',
            text: 'Written once, shown on the map, the list and the page.',
            chips: ['Summer', 'Hard', 'Two days'],
            action: 'Edit fields',
          },
          phone: { title: 'High route', rows: ['Season', 'Level', 'Length'], action: 'Save' },
        },
        {
          tab: 'Upkeep',
          says: 'Updates, backups and caching are looked after on the server.',
          main: {
            kind: 'list',
            title: 'Site health',
            rows: ['Core up to date', 'Backup taken', 'Pages cached'],
            action: 'Run checks',
            facts: [['Unused theme', 'Removed'], ['Old plugin', 'Replaced'], ['Admin login', 'Protected']],
          },
          phone: { title: 'Site health', rows: ['Updated', 'Backed up', 'Cached'], action: 'Run checks' },
        },
      ],
    }),
    drawings: [
      { rows: [['Heading', 'move'], ['Photo', 'move-on'], ['Route card', 'move']], action: 'Publish' },
      { rows: [['Page cache on'], ['Database tuned'], ['Hosting sized right']] },
      { rows: [['Forms'], ['Backups'], ['Old page builder', 'off'], ['Unused slider', 'off']] },
      { search: 'who runs walks near me?', rows: [['Reads your pages'], ['Names your business']] },
    ],
  },

  'headless-commerce': {
    tone: 'teal',
    photo: 'glass',
    hire: 'suit',
    work: PROJECTS,
    yours: 'store',
    shop: screens({
      name: 'Your Store',
      note: 'Example store.',
      menu: ['Plants', 'Pots', 'Care'],
      left: { title: 'Commerce', rows: ['Products', 'Prices', 'Orders'], action: 'API' },
      right: { title: 'Content', rows: ['Pages', 'Guides', 'Banners'], action: 'API' },
      scenes: [
        {
          tab: 'Website',
          says: 'The storefront is its own app and reads the shop through an API.',
          main: {
            kind: 'cover',
            room: 'room',
            title: 'Rooms that grow',
            text: 'Plants chosen for the light you have.',
            action: 'Shop plants',
          },
          phone: { pic: 'monstera', title: 'Rooms that grow', action: 'Shop plants' },
        },
        {
          tab: 'Product',
          says: 'Price and stock come from one system, words from another.',
          main: {
            kind: 'item',
            pic: 'snake',
            title: 'Snake plant',
            text: 'Low light, little water, and hard to kill.',
            chips: ['Medium', 'Small', 'Large'],
            action: 'Add to bag',
          },
          phone: { pic: 'snake', title: 'Snake plant', action: 'Add to bag' },
        },
        {
          tab: 'Channels',
          says: 'The same products can feed an app or a screen in the shop.',
          main: {
            kind: 'list',
            title: 'Where it shows',
            rows: ['Website', 'Mobile app', 'Screen in the shop'],
            action: 'Add a channel',
            facts: [['Products', 'One source'], ['Prices', 'One source'], ['Design', 'One for each']],
          },
          phone: { title: 'In the app', rows: ['Products', 'Prices', 'Basket'], action: 'Open' },
        },
        {
          tab: 'Release',
          says: 'You can publish the storefront without touching the platform.',
          main: {
            kind: 'list',
            title: 'Storefront release',
            rows: ['Preview checked', 'Old addresses kept', 'Checkout tested'],
            action: 'Publish',
            facts: [['Storefront', 'Changing'], ['Commerce platform', 'No change'], ['Orders', 'Still open']],
          },
          phone: { done: 'Published', text: 'The shop kept taking orders the whole time.' },
        },
      ],
    }),
    drawings: [
      { rows: [['Storefront changed'], ['Preview checked'], ['Platform untouched']], action: 'Publish' },
      { rows: [['Pages built early'], ['Images sized'], ['Cache planned']] },
      { rows: [['Old addresses kept'], ['Canonicals carried'], ['Structured data carried']] },
      { rows: [['Storefront hosting', 'wait'], ['Its own releases', 'wait'], ['Its own cache', 'wait']] },
    ],
  },

  nextjs: {
    tone: 'graphite',
    photo: 'mono',
    hire: 'glass',
    work: PROJECTS,
    yours: 'site',
    shop: screens({
      name: 'Your Storefront',
      note: 'Example project.',
      menu: ['Pages', 'Cache', 'Data'],
      left: { title: 'Pages', rows: ['Home', 'Category', 'Product'], action: 'Build' },
      right: { title: 'Refresh', rows: ['Price change', 'Stock change', 'New post'], action: 'Rebuild' },
      scenes: [
        {
          tab: 'Rendering',
          says: 'Each page gets the way of rendering that suits it.',
          main: {
            kind: 'list',
            title: 'Page plan',
            rows: ['Home', 'Product', 'Basket'],
            action: 'Save plan',
            facts: [['Home', 'Built early'], ['Product', 'Built, then refreshed'], ['Basket', 'On request']],
          },
          phone: { pic: 'monstera', title: 'Home, built early', action: 'Shop plants' },
        },
        {
          tab: 'Cache',
          says: 'It is written down what is cached and what clears it.',
          main: {
            kind: 'list',
            title: 'What clears a page',
            rows: ['Price changes', 'Stock changes', 'Editor publishes'],
            action: 'Test it',
            facts: [['Product page', 'Only that page'], ['Category', 'Only that list'], ['Basket', 'Never cached']],
          },
          phone: { done: 'Price updated', text: 'One page was rebuilt. The rest stayed as they were.' },
        },
        {
          tab: 'Data',
          says: 'A page asks only for what it shows.',
          main: {
            kind: 'item',
            pic: 'snake',
            title: 'Snake plant',
            text: 'This card needs a name, a photo and a price. It asks for nothing else.',
            chips: ['Name', 'Photo', 'Price'],
            action: 'Add to bag',
          },
          phone: { pic: 'snake', title: 'Snake plant', action: 'Add to bag' },
        },
        {
          tab: 'Launch',
          says: 'Search visits are protected when the old site is replaced.',
          main: {
            kind: 'list',
            title: 'Before launch',
            rows: ['Addresses mapped', 'Titles compared', 'Structured data tested'],
            action: 'Launch',
            facts: [['Old addresses', 'Redirected'], ['Sitemap', 'New'], ['Old site', 'Kept ready']],
          },
          phone: { title: 'Launch checks', rows: ['Addresses', 'Titles', 'Sitemap'], action: 'Launch' },
        },
      ],
    }),
    drawings: [
      { rows: [['Pages built early'], ['Images sized'], ['Extra requests', 'off']] },
      { rows: [['What is cached'], ['For how long'], ['What refreshes it']] },
      { rows: [['Static pages'], ['Its own fonts'], ['Sized images']] },
    ],
  },

  mixpanel: {
    tone: 'indigo',
    photo: 'suit',
    hire: 'glass',
    work: PROJECTS,
    yours: 'business',
    shop: screens({
      name: 'Your Product',
      note: 'Example setup.',
      menu: ['Events', 'Reports', 'People'],
      left: { title: 'Events', rows: ['Signed up', 'Added item', 'Paid'], action: 'Add event' },
      right: { title: 'Rules', rows: ['One name each', 'One owner', 'Written down'], action: 'Review' },
      scenes: [
        {
          tab: 'Question',
          says: 'It starts with the decision, and the tracking follows from it.',
          main: {
            kind: 'list',
            title: 'Where do people stop?',
            rows: ['Opened checkout', 'Chose delivery', 'Paid'],
            action: 'Make the report',
            facts: [['Who asks', 'Product team'], ['Decides', 'What to fix first'], ['Needs', 'Three events']],
          },
          phone: { title: 'Checkout', rows: ['Opened', 'Delivery', 'Paid'], action: 'See report' },
        },
        {
          tab: 'Plan',
          says: 'Every event has one name, one meaning and an owner.',
          main: {
            kind: 'list',
            title: 'Tracking plan',
            rows: ['Checkout opened', 'Delivery chosen', 'Order paid'],
            action: 'Approve plan',
            facts: [['Format', 'Object, then action'], ['Owner', 'Named'], ['Sent from', 'Server or page']],
          },
          phone: { title: 'Order paid', text: 'Sent once, by the server, when payment clears.', action: 'Edit' },
        },
        {
          tab: 'People',
          says: 'One person on a phone and a laptop is counted once.',
          main: {
            kind: 'list',
            title: 'One person',
            rows: ['Visited on a phone', 'Signed in on a laptop', 'Bought in the app'],
            action: 'Join them',
            facts: [['Before sign-in', 'Anonymous'], ['After sign-in', 'Known'], ['Counted as', 'One']],
          },
          phone: { done: 'Matched', text: 'Both visits now belong to the same person.' },
        },
        {
          tab: 'Check',
          says: 'The numbers are compared with your orders before anyone uses them.',
          main: {
            kind: 'list',
            title: 'Before you trust it',
            rows: ['Test orders match', 'No event sent twice', 'Names follow the plan'],
            action: 'Sign off',
            facts: [['Compared with', 'Real orders'], ['Old events', 'Hidden'], ['Plan', 'Shared with the team']],
          },
          phone: { title: 'Checks', rows: ['Orders match', 'No doubles', 'Names agree'], action: 'Sign off' },
        },
      ],
    }),
    drawings: [
      { rows: [['One report'], ['One meaning'], ['Second tool that disagrees', 'off']] },
      { rows: [['Order paid'], ['Delivery chosen'], ['checkout_v2_FINAL', 'off']], action: 'Save plan' },
    ],
  },

  'ai-commerce': {
    tone: 'royal',
    photo: 'dusk',
    hire: 'suit',
    work: PROJECTS,
    yours: 'business',
    shop: screens({
      name: 'Your Store',
      note: 'Example store.',
      menu: ['Search', 'Catalogue', 'Orders'],
      left: { title: 'Catalogue', rows: ['Light needed', 'Pet safe', 'Pot size'], action: 'Review' },
      right: { title: 'Approval', rows: ['Drafted', 'Checked', 'Published'], action: 'Approve' },
      scenes: [
        {
          tab: 'Search',
          says: 'It understands what the shopper means, beyond the exact words.',
          main: {
            kind: 'item',
            pic: 'snake',
            title: '“Something for a dark corner”',
            text: 'Snake plant. Low light, little water.',
            chips: ['Low light', 'Easy care', 'In stock'],
            action: 'See the plant',
          },
          phone: { pic: 'snake', title: 'For a dark corner', action: 'See the plant' },
        },
        {
          tab: 'Product data',
          says: 'AI drafts the missing details, and your team approves them.',
          main: {
            kind: 'list',
            title: 'Drafted details',
            rows: ['Light: low', 'Water: little', 'Height: medium'],
            action: 'Approve',
            facts: [['Product', 'Snake plant'], ['Source', 'Supplier sheet'], ['Checked by', 'Your team']],
          },
          phone: { done: 'Approved', text: 'The details are on the product page.' },
        },
        {
          tab: 'Ranking',
          says: 'Products are ordered by what shoppers do, within your rules.',
          main: {
            kind: 'list',
            title: 'Rules you set',
            rows: ['In stock first', 'New arrivals seen', 'Nothing hidden by mistake'],
            action: 'Save rules',
            facts: [['Learns from', 'Views and orders'], ['Your rules', 'Always win'], ['Switch off', 'Any time']],
          },
          phone: { pic: 'monstera', title: 'Monstera', text: 'In stock, bright light.', action: 'Add to bag' },
        },
        {
          tab: 'Team work',
          says: 'Repetitive jobs are prepared for a person to confirm.',
          main: {
            kind: 'list',
            title: 'Ready for you',
            rows: ['Return request sorted', 'Reply drafted', 'Order found'],
            action: 'Send reply',
            facts: [['Prepared by', 'AI'], ['Sent by', 'A person'], ['Refunds', 'A person decides']],
          },
          phone: { title: 'Ready for you', rows: ['Sorted', 'Drafted', 'Order found'], action: 'Send' },
        },
      ],
    }),
    drawings: [
      { rows: [['Quote requested'], ['Quote approved'], ['Order to approve', 'wait']], action: 'Approve' },
      { rows: [['Light: low'], ['Water: little'], ['Height: missing', 'wait']], action: 'Fill in' },
      {
        search: 'plant for a dark corner',
        rows: [['Snake plant', 'pic', 'snake'], ['Trailing pothos', 'pic', 'fern']],
      },
      { rows: [['Sorting requests'], ['Drafting replies'], ['Copying by hand', 'off']] },
    ],
  },

  'ai-search': {
    tone: 'bronze',
    photo: 'olive',
    hire: 'laptop',
    work: PROJECTS,
    yours: 'business',
    shop: screens({
      name: 'Your Site',
      note: 'Example site.',
      menu: ['Ask', 'Products', 'Guides'],
      left: { title: 'Facts', rows: ['What you sell', 'Who it is for', 'Where you ship'], action: 'Check' },
      right: { title: 'Sources', rows: ['Product page', 'Care guide', 'Delivery page'], action: 'Open' },
      scenes: [
        {
          tab: 'Question',
          says: 'Shoppers can ask in their own words.',
          main: {
            kind: 'item',
            pic: 'fern',
            title: '“What survives in a bathroom?”',
            text: 'Trailing pothos. It likes damp air and needs little light.',
            chips: ['Damp air', 'Low light', 'High shelf'],
            action: 'See the plant',
          },
          phone: { pic: 'fern', title: 'For a bathroom', action: 'See the plant' },
        },
        {
          tab: 'Answer',
          says: 'Each answer comes from your own pages and shows which one.',
          main: {
            kind: 'list',
            title: 'Where it came from',
            rows: ['Product page', 'Care guide', 'Stock today'],
            action: 'Open source',
            facts: [['Not in your pages', 'It says so'], ['Price', 'Read live'], ['Advice', 'From your guide']],
          },
          phone: { title: 'Sources', rows: ['Product page', 'Care guide', 'Stock'], action: 'Open' },
        },
        {
          tab: 'Assistants',
          says: 'Clear pages help outside AI assistants describe you correctly.',
          main: {
            kind: 'list',
            title: 'What they can read',
            rows: ['What you sell', 'Who it is for', 'How to contact you'],
            action: 'Check by hand',
            facts: [['Structured data', 'Complete'], ['Old facts', 'Corrected'], ['Key pages', 'Easy to reach']],
          },
          phone: { title: 'Ask about you', text: 'You can test this yourself in any assistant.', action: 'Ask' },
        },
        {
          tab: 'Gaps',
          says: 'Searches with no result show what to write or stock next.',
          main: {
            kind: 'list',
            title: 'Nothing found for',
            rows: ['Pet safe plants', 'Gift under a budget', 'Repotting help'],
            action: 'Plan a page',
            facts: [['Pet safe plants', 'Add a filter'], ['Gifts', 'Add a page'], ['Repotting', 'Write a guide']],
          },
          phone: { done: 'Gap closed', text: 'The question now has an answer on your site.' },
        },
      ],
    }),
    drawings: [
      { rows: [['Clear page structure'], ['Pages that load'], ['Useful content']] },
      { search: 'pet safe plants', rows: [['Nothing found', 'off'], ['Page planned', 'wait']] },
      { rows: [['Used the search'], ['Only browsed'], ['Measured apart']] },
      { search: 'who sells plants near me?', rows: [['Names your business'], ['Says what you sell']] },
    ],
  },

  'ai-automation': {
    tone: 'steel',
    photo: 'laptop',
    hire: 'glass',
    work: PROJECTS,
    yours: 'business',
    shop: screens({
      name: 'Your Workflow',
      note: 'Example workflow.',
      menu: ['Inbox', 'Rules', 'History'],
      left: { title: 'Inbox', rows: ['Quote request', 'Return', 'Address change'], action: 'Open' },
      right: { title: 'History', rows: ['Read', 'Checked', 'Sent'], action: 'Export' },
      scenes: [
        {
          tab: 'Request',
          says: 'A request arrives and its details are read for you.',
          main: {
            kind: 'list',
            title: 'Quote request',
            rows: ['Customer found', 'Items matched', 'Address read'],
            action: 'Continue',
            facts: [['Arrived by', 'Email'], ['Copied by hand', 'Nothing'], ['Unclear item', 'Marked for you']],
          },
          phone: { title: 'New request', rows: ['Customer', 'Items', 'Address'], action: 'Open' },
        },
        {
          tab: 'Rules',
          says: 'Fixed rules handle the clear cases, with no AI needed.',
          main: {
            kind: 'list',
            title: 'Rules',
            rows: ['Known customer', 'Within the limit', 'Items in stock'],
            action: 'Save rules',
            facts: [['All three met', 'Goes ahead'], ['One missing', 'Goes to a person'], ['Changed by', 'Your team']],
          },
          phone: { title: 'Rules', rows: ['Known', 'In limit', 'In stock'], action: 'Edit' },
        },
        {
          tab: 'Person',
          says: 'A person decides whenever a mistake would cost you.',
          main: {
            kind: 'list',
            title: 'Waiting for you',
            rows: ['Above the limit', 'Draft quote ready', 'Reason shown'],
            action: 'Approve',
            facts: [['Suggested', 'Approve'], ['Decides', 'Your manager'], ['If nobody answers', 'Reminder']],
          },
          phone: { title: 'Approve quote?', text: 'It is above the limit you set.', action: 'Approve' },
        },
        {
          tab: 'Record',
          says: 'Every step is kept, so you can see who did what.',
          main: {
            kind: 'list',
            title: 'What happened',
            rows: ['Request read', 'Quote approved', 'ERP updated'],
            action: 'Open record',
            facts: [['Read by', 'The workflow'], ['Approved by', 'A person'], ['Can be undone', 'Yes']],
          },
          phone: { done: 'Quote sent', text: 'The customer and your ERP both have it.' },
        },
      ],
    }),
    drawings: [
      { rows: [['Quote approved'], ['Order approved'], ['Vendor to approve', 'wait']], action: 'Approve' },
      { rows: [['Sent to the right person'], ['Reminder sent'], ['Lost in email', 'off']] },
      { rows: [['Change requested'], ['Change reviewed'], ['Change released']] },
      { rows: [['Clear case passed'], ['Unusual case held', 'wait'], ['Wrong total', 'off']], action: 'Review' },
    ],
  },

  'digital-transformation': {
    tone: 'cocoa',
    photo: 'glass',
    hire: 'suit',
    work: PROJECTS,
    yours: 'business',
    shop: screens({
      name: 'Your Systems',
      note: 'Example plan.',
      menu: ['Map', 'Plan', 'Switch'],
      left: { title: 'Today', rows: ['Old store', 'Spreadsheets', 'ERP'], action: 'Map' },
      right: { title: 'Later', rows: ['New store', 'One workflow', 'ERP'], action: 'Compare' },
      scenes: [
        {
          tab: 'Map',
          says: 'First we write down what you run and what depends on it.',
          main: {
            kind: 'list',
            title: 'What you run',
            rows: ['Online store', 'ERP', 'Order spreadsheets'],
            action: 'Add a system',
            facts: [['Online store', 'Costly to change'], ['ERP', 'Works well'], ['Spreadsheets', 'Manual work']],
          },
          phone: { title: 'Systems', rows: ['Store', 'ERP', 'Spreadsheets'], action: 'Add' },
        },
        {
          tab: 'Order',
          says: 'The most costly problem goes first, and what works stays.',
          main: {
            kind: 'list',
            title: 'The order of work',
            rows: ['Order workflow', 'Online store', 'Reports'],
            action: 'Agree the plan',
            facts: [['First', 'Order workflow'], ['Next', 'Online store'], ['Stays', 'ERP']],
          },
          phone: { title: 'First step', text: 'Replace the order spreadsheets.', action: 'Start' },
        },
        {
          tab: 'Switch',
          says: 'Old and new run together until the new one is proven.',
          main: {
            kind: 'list',
            title: 'Before the switch',
            rows: ['Data copied', 'Numbers compared', 'Way back tested'],
            action: 'Switch over',
            facts: [['Old system', 'Still running'], ['New system', 'Tested'], ['Customers', 'Still ordering']],
          },
          phone: { title: 'Checks', rows: ['Copied', 'Compared', 'Way back'], action: 'Switch' },
        },
        {
          tab: 'After',
          says: 'The old system is closed only when nobody needs it.',
          main: {
            kind: 'list',
            title: 'Closing the old system',
            rows: ['Order history kept', 'Team trained', 'Access removed'],
            action: 'Close it',
            facts: [['Order history', 'In the new system'], ['Old addresses', 'Redirected'], ['Next step', 'Online store']],
          },
          phone: { done: 'Step finished', text: 'The next system can wait until you are ready.' },
        },
      ],
    }),
    drawings: [
      { rows: [['Change requested'], ['Change reviewed'], ['Change released']] },
      { rows: [['Request sent'], ['Manager approved'], ['Finance to approve', 'wait']], action: 'Approve' },
      { rows: [['ERP kept'], ['Second store system', 'off'], ['Manual exports', 'off']] },
      { rows: [['Orders still open'], ['History copied'], ['Old addresses kept']] },
    ],
  },
};
