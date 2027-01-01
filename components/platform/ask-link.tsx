'use client';

import type { ReactNode } from 'react';
import { track } from '../../lib/analytics';
import { ArrowIcon } from '../ui/icons';

/** What a button already knows about the enquiry when it is pressed. */
export type Ask = { service?: string; message?: string };

export const ASK_EVENT = 'yr:ask';

/**
 * A button that goes to the form at the foot of the page. A plain link to
 * `#start`, so it works before hydration; with JavaScript it also fills in the
 * choice it was pressed for.
 */
export function AskLink({
  children,
  from,
  ask,
  variant = 'primary',
}: {
  children: ReactNode;
  from: string;
  ask?: Ask;
  variant?: 'primary' | 'ghost';
}) {
  return (
    <a
      href="#start"
      className={`yr-btn yr-btn--${variant}`}
      onClick={() => {
        track('start_project_click', { cta_location: from });
        if (ask) window.dispatchEvent(new CustomEvent<Ask>(ASK_EVENT, { detail: ask }));
      }}
    >
      <span className="yr-btn__label">
        {children}
        <ArrowIcon className="yr-btn__arrow" size={15} />
      </span>
    </a>
  );
}
