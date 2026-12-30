import { Check } from 'lucide-react';
import { Bar, Grid, Pic, Room, Rows, type Product, type Shop } from './store-stage';

/** The example store on /magento/: a trade supplier with agreed prices and approvals. */

const MENU = ['Tools', 'Storage', 'Quotes'];

const RANGES: readonly Product[] = [
  { key: 'bits', name: 'Bit sets' },
  { key: 'racks', name: 'Racking' },
  { key: 'parcels', name: 'Packing' },
  { key: 'bench', name: 'Workshop' },
];

const approvals = <Rows rows={['Site team', 'Manager', 'Finance']} action="Place order" />;

export const TRADE_SHOP: Shop = {
  menu: MENU,
  left: { title: 'All ranges', body: <Grid products={RANGES} /> },
  right: { title: 'Approval', body: approvals },
  scenes: [
    {
      key: 'stores',
      tab: 'Storefront',
      says: 'Several stores can share one catalogue and one admin.',
      main: (
        <div className="ss-home">
          <Room name="depot" />
          <Bar menu={MENU} />
          <div>
            <p className="ss-big">Kit for every site</p>
            <p>Trade prices when you sign in.</p>
            <em>Shop the range</em>
          </div>
        </div>
      ),
      phone: (
        <>
          <Bar />
          <Pic name="parcels" />
          <p className="ss-h">Kit for every site</p>
          <em>Shop the range</em>
        </>
      ),
    },
    {
      key: 'catalogue',
      tab: 'Catalogue',
      says: 'Clean attributes keep a large catalogue easy to search.',
      main: (
        <div className="ss-page">
          <Bar menu={MENU} />
          <div className="ss-top">
            <p className="ss-h">All ranges</p>
            <p className="ss-chips">
              <i data-on="true">In stock</i>
              <i>Trade only</i>
              <i>New</i>
            </p>
          </div>
          <Grid products={RANGES} />
        </div>
      ),
      phone: (
        <>
          <Bar />
          <p className="ss-h">All ranges</p>
          <Grid products={RANGES} />
        </>
      ),
    },
    {
      key: 'quote',
      tab: 'Quote',
      says: 'Each company sees its own prices and can ask for a quote.',
      main: (
        <div className="ss-page">
          <Bar menu={MENU} />
          <div className="ss-product">
            <Pic name="bits" />
            <div>
              <p className="ss-h">Bit set</p>
              <p>Your company’s agreed price.</p>
              <p className="ss-price">$36</p>
              <p className="ss-chips">
                <i>1</i>
                <i data-on="true">Box of 10</i>
                <i>Pallet</i>
              </p>
              <em>Ask for a quote</em>
            </div>
          </div>
        </div>
      ),
      phone: (
        <>
          <Bar />
          <Pic name="bits" />
          <p className="ss-h">Bit set</p>
          <p className="ss-price">$36</p>
          <em>Ask for a quote</em>
        </>
      ),
    },
    {
      key: 'approval',
      tab: 'Approval',
      says: 'An order waits for the right people before it is placed.',
      main: (
        <div className="ss-page">
          <Bar menu={MENU} />
          <div className="ss-checkout">
            <div>
              <p className="ss-h">Approval</p>
              {approvals}
            </div>
            <div className="ss-order">
              {[
                ['bits', 'Bit set, box of 10', '$360'],
                ['racks', 'Racking, one bay', '$240'],
              ].map(([key, name, price]) => (
                <p key={key}>
                  <Pic name={key} />
                  <b>{name}</b>
                  <span>{price}</span>
                </p>
              ))}
              <p>
                <b>Total</b>
                <span>$600</span>
              </p>
            </div>
          </div>
        </div>
      ),
      phone: (
        <div className="ss-done">
          <span>
            <Check size={26} strokeWidth={3} />
          </span>
          <p className="ss-h">Approved</p>
          <p>Everyone has signed off. The order is placed.</p>
        </div>
      ),
    },
  ],
};
