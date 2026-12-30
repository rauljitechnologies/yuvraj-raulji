import { Check, Search, ShoppingBag } from 'lucide-react';
import type { ReactNode } from 'react';
import { PhotoTabs } from '../homepage-sections/photo-tabs';

/**
 * An example store on a platform page: four pages of it, on a desktop and a
 * phone. The other pages' are in trade-shop.tsx
 * and looks.ts.
 *
 * The stores are drawn for these pages and are not a client's. The line under the
 * tabs says so, and the screens are hidden from assistive technology.
 */

export type Product = { key: string; name: string; note?: string; price?: string };

export type Shop = {
  /** Defaults to "Your Store", an "Example store." */
  name?: string;
  note?: string;
  menu: readonly string[];
  /** The two screens that stand behind, on every tab. */
  left: { title: string; body: ReactNode };
  right: { title: string; body: ReactNode };
  scenes: readonly { key: string; tab: string; says: string; main: ReactNode; phone: ReactNode }[];
};

const PRODUCTS: readonly Product[] = [
  { key: 'monstera', name: 'Monstera', note: 'Bright, indirect light', price: '$48' },
  { key: 'snake', name: 'Snake plant', note: 'Low light, little water', price: '$36' },
  { key: 'fern', name: 'Trailing pothos', note: 'For a high shelf', price: '$22' },
  { key: 'shelf', name: 'Jade in terracotta', note: 'For a sunny desk', price: '$18' },
];

const photo = (key: string) => `/assets/platform/store-${key}-360.webp`;

export function Pic({ name }: { name: string }) {
  return (
    <img
      src={photo(name)}
      alt=""
      width={360}
      height={450}
      loading="lazy"
      decoding="async"
    />
  );
}

export function Room({ name }: { name: string }) {
  return (
    <img
      className="ss-room"
      src={`/assets/platform/store-${name}-1280.webp`}
      srcSet={`/assets/platform/store-${name}-640.webp 640w, /assets/platform/store-${name}-1280.webp 1280w`}
      sizes="(max-width: 767px) 92vw, 820px"
      alt=""
      width={1280}
      height={920}
      loading="lazy"
      decoding="async"
    />
  );
}

/** The top of a page. Without a menu it is the phone's. */
export function Bar({ menu, name = 'Your Store' }: { menu?: readonly string[]; name?: string }) {
  return (
    <div className="ss-bar">
      {menu ? (
        <span>
          {menu.map((m) => (
            <i key={m}>{m}</i>
          ))}
        </span>
      ) : null}
      <b>{name}</b>
      <span>
        {menu ? <Search size={15} /> : null}
        {name.startsWith('Your Store') ? <ShoppingBag size={15} /> : null}
      </span>
    </div>
  );
}

export function Grid({ products }: { products: readonly Product[] }) {
  return (
    <div className="ss-grid">
      {products.map((p) => (
        <div key={p.key}>
          <Pic name={p.key} />
          <p>
            <b>{p.name}</b>
            {p.price ? <span>{p.price}</span> : null}
          </p>
        </div>
      ))}
    </div>
  );
}

export function Rows({ rows, action }: { rows: readonly string[]; action: string }) {
  return (
    <div className="ss-pay">
      {rows.map((row) => (
        <p key={row}>
          <Check size={14} strokeWidth={3} />
          {row}
        </p>
      ))}
      <em>{action}</em>
    </div>
  );
}

const MENU = ['Plants', 'Pots', 'Care'];
const checkout = <Rows rows={['Contact', 'Delivery', 'Payment']} action="Pay $84" />;

function Stage({ shop, main, phone }: { shop: Shop; main: ReactNode; phone: ReactNode }) {
  return (
    <div className="ss-stage" aria-hidden="true">
      <div className="ss-side ss-side--l">
        <Bar menu={shop.menu} name={shop.name} />
        <p className="ss-h">{shop.left.title}</p>
        {shop.left.body}
      </div>
      <div className="ss-side ss-side--r">
        <Bar name={shop.name} />
        <p className="ss-h">{shop.right.title}</p>
        {shop.right.body}
      </div>
      <div className="ss-main">{main}</div>
      <div className="ss-phone">{phone}</div>
    </div>
  );
}

export const PLANT_SHOP: Shop = {
  menu: MENU,
  left: { title: 'All plants', body: <Grid products={PRODUCTS} /> },
  right: { title: 'Checkout', body: checkout },
  scenes: [
  {
    key: 'home',
    tab: 'Home page',
    says: 'Sections your team can move and edit without a developer.',
    main: (
      <div className="ss-home">
        <Room name="room" />
        <Bar menu={MENU} />
        <div>
          <p className="ss-big">Rooms that grow</p>
          <p>Plants chosen for the light you have.</p>
          <em>Shop plants</em>
        </div>
      </div>
    ),
    phone: (
      <>
        <Bar />
        <Pic name="monstera" />
        <p className="ss-h">Rooms that grow</p>
        <em>Shop plants</em>
      </>
    ),
  },
  {
    key: 'collection',
    tab: 'Collection',
    says: 'Filters and search built on clean product data.',
    main: (
      <div className="ss-page">
        <Bar menu={MENU} />
        <div className="ss-top">
          <p className="ss-h">All plants</p>
          <p className="ss-chips">
            <i data-on="true">Low light</i>
            <i>Pet safe</i>
            <i>Easy care</i>
          </p>
        </div>
        <Grid products={PRODUCTS} />
      </div>
    ),
    phone: (
      <>
        <Bar />
        <p className="ss-h">All plants</p>
        <Grid products={PRODUCTS} />
      </>
    ),
  },
  {
    key: 'product',
    tab: 'Product',
    says: 'The page where people decide, so most of the custom work goes here.',
    main: (
      <div className="ss-page">
        <Bar menu={MENU} />
        <div className="ss-product">
          <Pic name="snake" />
          <div>
            <p className="ss-h">Snake plant</p>
            <p>Low light, little water, and hard to kill.</p>
            <p className="ss-price">$36</p>
            <p className="ss-chips">
              <i>Small</i>
              <i data-on="true">Medium</i>
              <i>Large</i>
            </p>
            <em>Add to bag</em>
          </div>
        </div>
      </div>
    ),
    phone: (
      <>
        <Bar />
        <Pic name="snake" />
        <p className="ss-h">Snake plant</p>
        <p className="ss-price">$36</p>
        <em>Add to bag</em>
      </>
    ),
  },
  {
    key: 'checkout',
    tab: 'Checkout',
    says: 'Fewer fields, guest checkout and the right payment order.',
    main: (
      <div className="ss-page">
        <Bar menu={MENU} />
        <div className="ss-checkout">
          <div>
            <p className="ss-h">Checkout</p>
            {checkout}
          </div>
          <div className="ss-order">
            {PRODUCTS.slice(0, 2).map((p) => (
              <p key={p.key}>
                <Pic name={p.key} />
                <b>{p.name}</b>
                <span>{p.price}</span>
              </p>
            ))}
            <p>
              <b>Total</b>
              <span>$84</span>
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
        <p className="ss-h">Order placed</p>
        <p>We will send a message when it is on the way.</p>
      </div>
    ),
  },
  ],
};

export function StoreStage({ shop }: { shop: Shop }) {
  return (
    <div className="ss">
      <PhotoTabs
        id="store"
        label="Example screens"
        look="line"
        tabs={shop.scenes.map((s) => ({
          key: s.key,
          tab: s.tab,
          panel: (
            <>
              <p className="ss-says">
                {s.says} <span>{shop.note ?? 'Example store.'}</span>
              </p>
              <Stage shop={shop} main={s.main} phone={s.phone} />
            </>
          ),
        }))}
      />
    </div>
  );
}
