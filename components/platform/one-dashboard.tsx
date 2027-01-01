'use client';

import { useState } from 'react';
import { Check, Sparkles } from 'lucide-react';
import {
  ANSWERS,
  ORDERS,
  SALES,
  SOURCES,
  STOCK,
  VIEWS,
  sum,
  usd,
  type SampleOrder,
  type Source,
  type View,
} from '../../lib/one-dashboard';

const HEADS: Record<View, readonly string[]> = {
  Orders: ['Order', 'Items', 'Total', 'Status'],
  Delivery: ['Order', 'Items', 'Courier', 'Tracking'],
  'COD money': ['Order', 'Cash', 'Courier says', 'In the bank'],
};

/** The cells after the order number. `check` marks the one that needs a person. */
function cells(o: SampleOrder, view: View): readonly { text: string; check?: boolean }[] {
  if (view === 'Delivery') {
    return [{ text: o.item }, { text: o.courier ?? 'Not booked' }, { text: o.delivery, check: o.late }];
  }
  if (view === 'COD money') {
    return [
      { text: usd(o.total) },
      { text: o.delivery },
      { text: o.cash ?? '', check: o.cash === 'Missing' },
    ];
  }
  return [
    { text: o.item },
    { text: usd(o.total) },
    { text: o.state, check: o.state === 'Needs approval' },
  ];
}

/**
 * Stores, couriers and cash on delivery on one screen, working on sample rows. The answers are written
 * from those rows in lib/one-dashboard.ts; no AI model runs on the page, and
 * the line under the screen says so.
 */
export function OneDashboard() {
  const [source, setSource] = useState<Source | 'All'>('All');
  const [view, setView] = useState<View>('Orders');
  const [asked, setAsked] = useState(0);
  const [done, setDone] = useState<readonly number[]>([]);

  const orders = source === 'All' ? ORDERS : ORDERS.filter((o) => o.source === source);
  const rows = view === 'COD money' ? orders.filter((o) => o.cash) : orders;
  const answer = ANSWERS[asked];
  /* A question opens the table its answer was read from, with every source in it. */
  const ask = (i: number) => {
    setAsked(i);
    setSource('All');
    setView(ANSWERS[i].view);
  };
  const stockFixed = done.includes(1);
  const facts = [
    ['Paid', usd(sum(orders, 'Paid'))],
    ['COD still to come', usd(sum(orders, 'COD due'))],
    ['Waiting for approval', usd(sum(orders, 'Needs approval'))],
    ['Refunded', usd(sum(orders, 'Refunded'))],
  ] as const;

  return (
    <div className="od">
      <div className="od-bar">
        <p>
          <b>Plant shop</b>
          <span>Sample data</span>
        </p>
        <div role="group" aria-label="Show orders from">
          {(['All', ...SOURCES] as const).map((s) => (
            <button key={s} type="button" aria-pressed={source === s} onClick={() => setSource(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="od-brief">
        <p>
          <Sparkles size={20} strokeWidth={1.8} aria-hidden="true" />
          AI checked every system. Press a card to see what it found.
        </p>
        <div className="od-asks" role="group" aria-label="What AI found">
          {ANSWERS.map((a, i) => (
            <button key={a.q} type="button" aria-pressed={asked === i} onClick={() => ask(i)}>
              <span>{a.card[0]}</span>
              {done.includes(i) ? 'Done' : a.card[1]}
            </button>
          ))}
        </div>
      </div>

      <div className="od-body">
        <div className="od-data">
          <dl className="od-facts" aria-live="polite">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="od-views" role="group" aria-label="Show">
            {VIEWS.map((v) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
                {v}
              </button>
            ))}
          </div>

          <table className="od-orders">
            <caption className="sr-only">{view}</caption>
            <thead>
              <tr>
                {HEADS[view].map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id}>
                  <th scope="row">
                    {o.id}
                    <span>{o.source}</span>
                  </th>
                  {cells(o, view).map((c, n) => (
                    <td key={HEADS[view][n + 1]}>
                      <i data-check={c.check}>{c.text}</i>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length ? null : <p className="od-none">No cash on delivery orders here.</p>}
        </div>

        <div className="od-ai">
          <h3>{answer.q}</h3>
          <div className="od-answer" aria-live="polite">
            <p>{answer.a}</p>
            <p>
              <b>Read from</b>
            </p>
            <ul>
              {answer.from.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {done.includes(asked) ? (
              <p className="od-done">
                <Check size={18} strokeWidth={2.6} aria-hidden="true" />
                {answer.done}
              </p>
            ) : (
              <button type="button" className="od-go" onClick={() => setDone([...done, asked])}>
                {answer.action}
              </button>
            )}
          </div>

          <div className="od-sales">
            <p>Paid sales by source</p>
            <ul>
              {SALES.map((x) => (
                <li key={x.source}>
                  <span>{x.source}</span>
                  <i aria-hidden="true">
                    <i style={{ width: `${x.share}%` }} />
                  </i>
                  <b>{usd(x.total)}</b>
                </li>
              ))}
            </ul>
          </div>

          <div className="od-scroll" role="region" aria-label="Stock in each system" tabIndex={0}>
            <table className="od-stock">
              <caption>Stock in each system</caption>
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Counted</th>
                  <th scope="col">Magento</th>
                  <th scope="col">Shopify</th>
                  <th scope="col">Amazon</th>
                </tr>
              </thead>
              <tbody>
                {STOCK.map((s) => {
                  const magento = stockFixed ? s.warehouse : s.Magento;
                  const off = magento !== s.warehouse;
                  return (
                    <tr key={s.item}>
                      <th scope="row">{s.item}</th>
                      <td>{s.warehouse}</td>
                      <td data-off={off}>
                        {magento}
                        {off ? <span className="sr-only"> (does not match the warehouse)</span> : null}
                      </td>
                      <td>{s.Shopify}</td>
                      <td>{s.Amazon}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
