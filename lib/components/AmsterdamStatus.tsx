'use client';

import { useEffect, useState } from 'react';

/**
 * Live "what Adam is probably doing right now" line for the contact page,
 * driven off the real wall-clock time in Amsterdam. Client-only: renders
 * nothing on the server so the static export has no stale timestamp baked in.
 */

function describe(hour: number): string {
  if (hour < 6) return "so I'm sleeping (please keep it down)";
  if (hour < 8) return "so I'm waking up. Good morning!";
  if (hour < 22) return "so I'm awake, most likely at a keyboard.";
  return "so I'm going to bed. See you tomorrow!";
}

export default function AmsterdamStatus() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  const opts: Intl.DateTimeFormatOptions = {
    timeZone: 'Europe/Amsterdam',
    hourCycle: 'h23',
  };
  const time = new Intl.DateTimeFormat('en-GB', {
    ...opts,
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);
  const hour = Number(
    new Intl.DateTimeFormat('en-GB', { ...opts, hour: '2-digit' }).format(now)
  );

  return (
    <p>
      It&rsquo;s currently {time} where I live, {describe(hour)}
    </p>
  );
}
