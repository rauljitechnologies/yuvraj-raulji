'use client';

import { useEffect, useState } from 'react';

/** The time now in one time zone. Empty until the page has loaded. */
export function Clock({ zone }: { zone: string }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: zone,
    });
    const tick = () => setTime(format.format(new Date()));
    const first = window.setTimeout(tick, 0);
    const every = window.setInterval(tick, 15_000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(every);
    };
  }, [zone]);

  return <time>{time}</time>;
}
