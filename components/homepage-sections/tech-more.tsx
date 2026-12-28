'use client';

import { useState, type ReactNode } from 'react';

/** The technology list. On a phone each group shows three items until the
    reader asks for the rest. Wider screens always show everything. */
export function TechMore({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div id="tech-list" className="mh-tech-grid yr-rv-group" data-open={open}>
        {children}
      </div>
      <p className="mh-tech-more">
        <button
          type="button"
          className="mh-btn-2"
          aria-expanded={open}
          aria-controls="tech-list"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Show less' : 'Show all technologies'}
        </button>
      </p>
    </>
  );
}
