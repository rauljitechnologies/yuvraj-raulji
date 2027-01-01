/**
 * The example behind the dashboard on /services/ecommerce-dashboard/.
 *
 * A made-up plant shop, and the page says so. Every total on the screen is
 * added up from these rows, so the cards, the tables and the answers agree.
 */
export type Source = 'Magento' | 'Shopify' | 'WooCommerce' | 'Amazon' | 'Dealer portal';
export type OrderState = 'Paid' | 'COD due' | 'Needs approval' | 'Refunded';
export type View = 'Orders' | 'Delivery' | 'COD money';

export interface SampleOrder {
  id: string;
  source: Source;
  item: string;
  total: number;
  state: OrderState;
  /** Empty until the order is packed. */
  courier?: string;
  delivery: string;
  /** Set on a cash on delivery order: whether the courier has paid it over. */
  cash?: 'Received' | 'Missing' | 'Not due yet';
  /** The row that needs a person, in the delivery view. */
  late?: boolean;
}

export const SOURCES: readonly Source[] = ['Magento', 'Shopify', 'WooCommerce', 'Amazon', 'Dealer portal'];
export const VIEWS: readonly View[] = ['Orders', 'Delivery', 'COD money'];

export const ORDERS: readonly SampleOrder[] = [
  { id: 'M-1041', source: 'Magento', item: 'Snake plant, 2', total: 48, state: 'Paid', courier: 'Courier A', delivery: 'Delivered' },
  { id: 'S-2207', source: 'Shopify', item: 'Snake plant, 1', total: 24, state: 'COD due', courier: 'Courier B', delivery: 'Delivered', cash: 'Missing' },
  { id: 'A-501', source: 'Amazon', item: 'Snake plant, 1', total: 26, state: 'Paid', courier: 'Courier A', delivery: 'Delivered' },
  { id: 'D-310', source: 'Dealer portal', item: 'Clay pot, 20', total: 240, state: 'Paid', courier: 'Courier A', delivery: 'On the way' },
  { id: 'M-1042', source: 'Magento', item: 'Clay pot, 10', total: 120, state: 'Needs approval', delivery: 'Not packed' },
  { id: 'S-2209', source: 'Shopify', item: 'Fern, 3', total: 96, state: 'Paid', courier: 'Courier B', delivery: '2 days late', late: true },
  { id: 'A-502', source: 'Amazon', item: 'Fern, 2', total: 64, state: 'Paid', courier: 'Courier A', delivery: 'On the way' },
  { id: 'S-2208', source: 'Shopify', item: 'Plant food, 1', total: 18, state: 'Refunded', courier: 'Courier A', delivery: 'Returned' },
  { id: 'D-311', source: 'Dealer portal', item: 'Snake plant, 6', total: 144, state: 'Needs approval', delivery: 'Not packed' },
  { id: 'M-1043', source: 'Magento', item: 'Fern, 1', total: 32, state: 'COD due', courier: 'Courier B', delivery: 'On the way', cash: 'Not due yet' },
  { id: 'W-88', source: 'WooCommerce', item: 'Fern, 2', total: 64, state: 'Paid', courier: 'Courier B', delivery: 'Delivered' },
  { id: 'S-2210', source: 'Shopify', item: 'Clay pot, 4', total: 48, state: 'Paid', courier: 'Courier A', delivery: 'Delivered', cash: 'Received' },
];

/** What the warehouse counted, and what each store says it can sell. */
export const STOCK = [
  { item: 'Snake plant', warehouse: 14, Magento: 14, Shopify: 14, Amazon: 14 },
  { item: 'Clay pot', warehouse: 30, Magento: 42, Shopify: 30, Amazon: 30 },
  { item: 'Fern', warehouse: 9, Magento: 9, Shopify: 9, Amazon: 9 },
] as const;

export const sum = (orders: readonly SampleOrder[], state: OrderState) =>
  orders.filter((o) => o.state === state).reduce((n, o) => n + o.total, 0);

export const usd = (n: number) => `US$${n}`;

const waiting = ORDERS.filter((o) => o.state === 'Needs approval');
const paid = sum(ORDERS, 'Paid');
const dealer = ORDERS.filter((o) => o.source === 'Dealer portal');
const wrong = STOCK.find((s) => s.Magento !== s.warehouse)!;
const late = ORDERS.find((o) => o.late)!;
const missing = ORDERS.find((o) => o.cash === 'Missing')!;

export interface SampleAnswer {
  /** The card at the top of the screen: a subject and what was found. */
  card: readonly [subject: string, found: string];
  q: string;
  a: string;
  from: readonly string[];
  action: string;
  done: string;
  /** The table that shows the rows behind the answer. */
  view: View;
}

/** What each source brought in, for the bars. */
export const SALES = SOURCES.map((source) => {
  const total = sum(ORDERS.filter((o) => o.source === source), 'Paid');
  return { source, total, share: Math.round((total / paid) * 100) };
});

/** The questions a visitor can press, answered from the rows above. */
export const ANSWERS: readonly SampleAnswer[] = [
  {
    card: ['Approvals', `${waiting.length} orders waiting`],
    q: 'What needs me today?',
    a: `${waiting.length} orders are waiting for approval, worth ${usd(sum(ORDERS, 'Needs approval'))} together.`,
    from: waiting.map((o) => `Order ${o.id}, ${usd(o.total)}`),
    action: 'Send both for approval',
    done: 'Sent. The orders move only after a manager approves them.',
    view: 'Orders',
  },
  {
    card: ['Stock', `${wrong.Magento - wrong.warehouse} too many on sale`],
    q: 'Which stock number is wrong?',
    a: `${wrong.item}. Magento offers ${wrong.Magento}, but the warehouse has ${wrong.warehouse}. You could sell ${wrong.Magento - wrong.warehouse} that do not exist.`,
    from: [`Warehouse count, ${wrong.warehouse}`, `Magento stock, ${wrong.Magento}`, `Shopify stock, ${wrong.Shopify}`],
    action: `Set Magento to ${wrong.warehouse}`,
    done: `Approved. Magento is set to ${wrong.warehouse}, and the log shows who approved it.`,
    view: 'Orders',
  },
  {
    card: ['Sales', `${usd(paid)} paid`],
    q: 'Where did the sales come from?',
    a: `The dealer portal leads with ${usd(sum(dealer, 'Paid'))} of ${usd(paid)} paid. Refunds and money still to come are left out.`,
    from: SOURCES.map((s) => `${s}, ${usd(sum(ORDERS.filter((o) => o.source === s), 'Paid'))}`),
    action: 'Save as a Monday report',
    done: 'Saved. The report is ready for you to read before it goes to anyone.',
    view: 'Orders',
  },
  {
    card: ['COD money', `${usd(missing.total)} missing`],
    q: 'Which COD money is missing?',
    a: `Order ${missing.id}. ${missing.courier} says it was delivered, but ${usd(missing.total)} is not in the courier’s last payout.`,
    from: [`${missing.courier} tracking, ${missing.delivery.toLowerCase()}`, 'Courier payout file, order not listed', `Shopify order, ${usd(missing.total)}`],
    action: 'Draft a claim to the courier',
    done: 'The draft is ready with the order and tracking details. You send it.',
    view: 'COD money',
  },
  {
    card: ['Delivery', `${late.delivery}`],
    q: 'Which delivery is late?',
    a: `Order ${late.id}, worth ${usd(late.total)}. It is ${late.delivery.replace(' late', '')} past the date ${late.courier} gave.`,
    from: [`${late.courier} tracking, on the way`, `${late.source} order, ${usd(late.total)}`],
    action: 'Draft a message to the customer',
    done: 'The draft is ready. Nothing is sent until you approve it.',
    view: 'Delivery',
  },
];
