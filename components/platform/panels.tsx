import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { Bar, Pic, Room, Rows, type Shop } from './store-stage';

/**
 * Example screens described as data, for the platform pages that are not a
 * plain store. A panel says what is on a screen; `screens` draws it.
 */
export type Panel =
  | { kind: 'cover'; room: string; title: string; text: string; action: string }
  | { kind: 'item'; pic: string; title: string; text: string; chips: readonly string[]; action: string }
  /** Checked rows on the left, facts on the right. The last fact is ruled off. */
  | {
      kind: 'list';
      title: string;
      rows: readonly string[];
      action: string;
      facts: readonly (readonly [string, string])[];
    };

export type Small =
  | { pic?: string; title: string; text?: string; action: string }
  | { title: string; rows: readonly string[]; action: string }
  | { done: string; text: string };

export type ScreenSet = {
  /** The name in the bar of every screen. */
  name: string;
  /** Ends the line under the tabs, so nobody takes the screens for a client's. */
  note: string;
  menu: readonly string[];
  left: { title: string; rows: readonly string[]; action: string };
  right: { title: string; rows: readonly string[]; action: string };
  scenes: readonly { tab: string; says: string; main: Panel; phone: Small }[];
};

function Chips({ items }: { items: readonly string[] }) {
  return (
    <p className="ss-chips">
      {items.map((c, i) => (
        <i key={c} data-on={i === 0}>
          {c}
        </i>
      ))}
    </p>
  );
}

function Main({ panel, bar }: { panel: Panel; bar: ReactNode }) {
  if (panel.kind === 'cover') {
    return (
      <div className="ss-home">
        <Room name={panel.room} />
        {bar}
        <div>
          <p className="ss-big">{panel.title}</p>
          <p>{panel.text}</p>
          <em>{panel.action}</em>
        </div>
      </div>
    );
  }
  if (panel.kind === 'item') {
    return (
      <div className="ss-page">
        {bar}
        <div className="ss-product">
          <Pic name={panel.pic} />
          <div>
            <p className="ss-h">{panel.title}</p>
            <p>{panel.text}</p>
            <Chips items={panel.chips} />
            <em>{panel.action}</em>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="ss-page">
      {bar}
      <div className="ss-checkout">
        <div>
          <p className="ss-h">{panel.title}</p>
          <Rows rows={panel.rows} action={panel.action} />
        </div>
        <div className="ss-order">
          {panel.facts.map(([term, value]) => (
            <p key={term}>
              <b>{term}</b>
              <span>{value}</span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Phone({ small, bar }: { small: Small; bar: ReactNode }) {
  if ('done' in small) {
    return (
      <div className="ss-done">
        <span>
          <Check size={26} strokeWidth={3} />
        </span>
        <p className="ss-h">{small.done}</p>
        <p>{small.text}</p>
      </div>
    );
  }
  return (
    <>
      {bar}
      {'pic' in small && small.pic ? <Pic name={small.pic} /> : null}
      <p className="ss-h">{small.title}</p>
      {'rows' in small ? (
        <Rows rows={small.rows} action={small.action} />
      ) : (
        <>
          {small.text ? <p>{small.text}</p> : null}
          <em>{small.action}</em>
        </>
      )}
    </>
  );
}

export function screens(set: ScreenSet): Shop {
  const wide = <Bar menu={set.menu} name={set.name} />;
  const narrow = <Bar name={set.name} />;
  return {
    name: set.name,
    note: set.note,
    menu: set.menu,
    left: { title: set.left.title, body: <Rows rows={set.left.rows} action={set.left.action} /> },
    right: { title: set.right.title, body: <Rows rows={set.right.rows} action={set.right.action} /> },
    scenes: set.scenes.map((s) => ({
      key: s.tab.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      tab: s.tab,
      says: s.says,
      main: <Main panel={s.main} bar={wide} />,
      phone: <Phone small={s.phone} bar={narrow} />,
    })),
  };
}
