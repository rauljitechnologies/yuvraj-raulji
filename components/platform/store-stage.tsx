import { Check, Search, ShoppingBag } from 'lucide-react';
import type { ReactNode } from 'react';
import { PhotoTabs } from '../homepage-sections/photo-tabs';

/**
 * The screens under a platform page's headline: one example store, four pages
 * of it, on a desktop and a phone.
 *
 * The store is drawn for this page and is not a client's. The line under the
 * tabs says so, and the screens are hidden from assistive technology.
 */

const PRODUCTS = [
  { key: 'monstera', name: 'Monstera', note: 'Bright, indirect light', price: '$48' },
  { key: 'snake', name: 'Snake plant', note: 'Low light, little water', price: '$36' },
  { key: 'fern', name: 'Trailing pothos', note: 'For a high shelf', price: '$22' },
  { key: 'shelf', name: 'Jade in terracotta', note: 'For a sunny desk', price: '$18' },
] as const;

const photo = (key: string) => `/assets/platform/store-${key}-360.webp`;

function Pic({ name, eager }: { name: string; eager?: boolean }) {
  return (
    <img
      src={photo(name)}
      alt=""
      width={360}
      height={450}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
    />
  );
}

function Room({ eager }: { eager?: boolean }) {
  return (
    <img
      className="ss-room"
      src="/assets/platform/store-room-1280.webp"
      srcSet="/assets/platform/store-room-640.webp 640w, /assets/platform/store-room-1280.webp 1280w"
      sizes="(max-width: 767px) 92vw, 820px"
      alt=""
      width={1280}
      height={920}
      loading={eager ? undefined : 'lazy'}
      decoding="async"
    />
  );
}

function Bar({ small }: { small?: boolean }) {
  return (
    <div className="ss-bar">
      {small ? null : (
        <span>
          <i>Plants</i>
          <i>Pots</i>
          <i>Care</i>
        </span>
      )}
      <b>Your Store</b>
      <span>
        {small ? null : <Search size={15} />}
        <ShoppingBag size={15} />
      </span>
    </div>
  );
}

function Grid({ eager }: { eager?: boolean }) {
  return (
    <div className="ss-grid">
      {PRODUCTS.map((p) => (
        <div key={p.key}>
          <Pic name={p.key} eager={eager} />
          <p>
            <b>{p.name}</b>
            <span>{p.price}</span>
          </p>
        </div>
      ))}
    </div>
  );
}

function CheckoutRows() {
  return (
    <div className="ss-pay">
      {['Contact', 'Delivery', 'Payment'].map((row) => (
        <p key={row}>
          <Check size={14} strokeWidth={3} />
          {row}
        </p>
      ))}
      <em>Pay $84</em>
    </div>
  );
}

function Stage({ main, phone, eager }: { main: ReactNode; phone: ReactNode; eager?: boolean }) {
  return (
    <div className="ss-stage" aria-hidden="true">
      <div className="ss-side ss-side--l">
        <Bar />
        <p className="ss-h">All plants</p>
        <Grid eager={eager} />
      </div>
      <div className="ss-side ss-side--r">
        <Bar small />
        <p className="ss-h">Checkout</p>
        <CheckoutRows />
      </div>
      <div className="ss-main">{main}</div>
      <div className="ss-phone">{phone}</div>
    </div>
  );
}

const SCENES = [
  {
    key: 'home',
    tab: 'Home page',
    says: 'Sections your team can move and edit without a developer.',
    main: (
      <div className="ss-home">
        <Room eager />
        <Bar />
        <div>
          <p className="ss-big">Rooms that grow</p>
          <p>Plants chosen for the light you have.</p>
          <em>Shop plants</em>
        </div>
      </div>
    ),
    phone: (
      <>
        <Bar small />
        <Pic name="monstera" eager />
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
        <Bar />
        <div className="ss-top">
          <p className="ss-h">All plants</p>
          <p className="ss-chips">
            <i data-on="true">Low light</i>
            <i>Pet safe</i>
            <i>Easy care</i>
          </p>
        </div>
        <Grid />
      </div>
    ),
    phone: (
      <>
        <Bar small />
        <p className="ss-h">All plants</p>
        <Grid />
      </>
    ),
  },
  {
    key: 'product',
    tab: 'Product',
    says: 'The page where people decide, so most of the custom work goes here.',
    main: (
      <div className="ss-page">
        <Bar />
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
        <Bar small />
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
        <Bar />
        <div className="ss-checkout">
          <div>
            <p className="ss-h">Checkout</p>
            <CheckoutRows />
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
] as const;

export function StoreStage() {
  return (
    <div className="ss">
      <PhotoTabs
        id="store"
        label="Pages of an example store"
        look="line"
        tabs={SCENES.map((s, i) => ({
          key: s.key,
          tab: s.tab,
          panel: (
            <>
              <p className="ss-says">
                {s.says} <span>Example store.</span>
              </p>
              <Stage main={s.main} phone={s.phone} eager={i === 0} />
            </>
          ),
        }))}
      />
    </div>
  );
}
