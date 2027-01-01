import { Check } from 'lucide-react';
import { ANSWERS } from '../../lib/one-dashboard';
import { Lines } from '../homepage/motion';
import { Btn } from '../homepage/primitives';

const DASHBOARD = '/services/ecommerce-dashboard/';

/** What the AI offer says under each platform, and the sample answer beside it. */
const OFFERS = {
  magento: {
    lines: ['AI-powered tools', 'for your Magento store.'],
    body: 'Next to the usual Magento work, I build custom AI tools on it: one dashboard for all your stores, stock checks, quote approvals and product text. A person approves every change.',
    answer: 1,
    more: { href: '/magento/#ai', label: 'AI for Magento' },
  },
  shopify: {
    lines: ['AI-powered tools', 'for your Shopify store.'],
    body: 'When an app does not fit, I build custom AI tools for Shopify: one dashboard for several stores, sales questions in plain words, product text and support answers. A person approves every change.',
    answer: 2,
    more: { href: '/shopify/#ai', label: 'AI for Shopify' },
  },
  woocommerce: {
    lines: ['AI-powered tools', 'for your WooCommerce store.'],
    body: 'When another plugin is not the answer, I build custom AI tools for WooCommerce: one dashboard for orders and stock, a list of what needs you today, and product text. A person approves every change.',
    answer: 0,
    more: { href: '/woocommerce/#ai', label: 'AI for WooCommerce' },
  },
  home: {
    lines: ['AI-powered tools', 'made for your store.'],
    body: 'On Magento, Shopify, WooCommerce or your own system, I build custom AI tools for daily work: one dashboard, stock checks, approvals and product text. A person approves every change.',
    answer: 1,
    more: { href: '/ai/', label: 'All AI services' },
  },
} as const;

export type AiOffer = keyof typeof OFFERS;

/** The platform a page belongs to, when the AI offer covers it. */
export function aiOfferFor(slug: string): AiOffer | undefined {
  const platform = slug.replace('adobe-commerce', 'magento').split('-')[0];
  return platform in OFFERS && platform !== 'home' ? (platform as AiOffer) : undefined;
}

/** The custom AI offer, above the last ask of a store page. */
export function AiBand({ offer }: { offer: AiOffer }) {
  const { lines, body, answer, more } = OFFERS[offer];
  const sample = ANSWERS[answer];
  return (
    <section id="ai-tools" className="aib" aria-labelledby="ai-tools-title">
      <div className="aib-card theme-band">
        <div>
          <Lines as="h2" id="ai-tools-title" lines={lines} />
          <p>{body}</p>
          <p className="aib-links">
            <Btn href={DASHBOARD} variant="primary">
              Try the sample dashboard
            </Btn>
            <Btn href={more.href} variant="ghost">
              {more.label}
            </Btn>
          </p>
        </div>
        <figure>
          <p className="aib-q">{sample.q}</p>
          <div className="aib-a">
            <p>{sample.a}</p>
            <ul>
              {sample.from.map((f) => (
                <li key={f}>
                  <Check size={16} strokeWidth={2.6} aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <figcaption>An example with made-up orders.</figcaption>
        </figure>
      </div>
    </section>
  );
}
