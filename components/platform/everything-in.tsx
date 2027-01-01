import { Banknote, Building2, Check, Store, Truck, type LucideIcon } from 'lucide-react';

const INTO: readonly { title: string; icon: LucideIcon; items: readonly string[] }[] = [
  { title: 'Where you sell', icon: Store, items: ['Magento', 'Shopify', 'WooCommerce', 'Amazon', 'Flipkart', 'Dealer portal'] },
  { title: 'How it ships', icon: Truck, items: ['Couriers', 'Shipping tools', 'Warehouse', 'Returns'] },
  { title: 'Where money moves', icon: Banknote, items: ['Payment gateways', 'COD payouts', 'Refunds', 'Accounting'] },
  { title: 'What runs the office', icon: Building2, items: ['ERP', 'CRM', 'Spreadsheets', 'Custom tools'] },
];

const OUT = [
  ['One set of numbers', 'Every order, parcel and payment in the same place.'],
  ['AI finds the problem', 'Wrong stock, late parcels and missing money come to you.'],
  ['You approve the fix', 'AI prepares the next step. A person says yes.'],
] as const;

/** Every kind of system going into the one dashboard. */
export function EverythingIn() {
  return (
    <div className="ei">
      <ul className="ei-in">
        {INTO.map(({ title, icon: Icon, items }) => (
          <li key={title}>
            <h3>
              <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              {title}
            </h3>
            <p>{items.join(', ')}</p>
          </li>
        ))}
      </ul>
      <div className="ei-one">
        <p className="ei-name">Your AI-powered dashboard</p>
        <ul>
          {OUT.map(([title, body]) => (
            <li key={title}>
              <Check size={20} strokeWidth={2.6} aria-hidden="true" />
              <span>
                <b>{title}</b>
                {body}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
