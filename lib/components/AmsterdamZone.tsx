'use client';

import { useEffect, useState } from 'react';

/**
 * The contact page's timezone line, for the season it is read in: winter
 * readers see CET (GMT+1) as the current zone, summer readers CEST (GMT+2),
 * each with the other season as an aside. The static export cannot know the
 * date, so the server renders the line without the zone and the client adds
 * it on mount.
 */

const ZONES = {
  winter: 'Central European Time (CET, GMT+1)',
  summer: 'Central European Summer Time (CEST, GMT+2)',
};

/** true while Amsterdam is on summer time: its offset is +2, not +1 */
function isSummer(now: Date): boolean {
  const offset = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Amsterdam',
    timeZoneName: 'shortOffset',
  })
    .formatToParts(now)
    .find((p) => p.type === 'timeZoneName')?.value;
  return offset === 'GMT+2';
}

export default function AmsterdamZone() {
  const [summer, setSummer] = useState<boolean | null>(null);

  useEffect(() => {
    setSummer(isSummer(new Date()));
  }, []);

  return (
    <p>
      I live and work in the Netherlands, on Amsterdam time.
      {summer !== null && (
        <>
          {' '}
          Right now that is {summer ? ZONES.summer : ZONES.winter}; in{' '}
          {summer ? 'winter' : 'summer'} it is{' '}
          {summer ? 'CET, GMT+1' : 'CEST, GMT+2'}.
        </>
      )}
    </p>
  );
}
