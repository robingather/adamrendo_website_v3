'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Warm the router cache for routes the current page is likely to navigate to,
 * without waiting for a <Link> to scroll into view. Handy when the outgoing
 * link sits below the fold or the target ships its own client bundle
 * (e.g. /now -> /then/[period], which mounts ThenReader).
 */
export default function PrefetchRoutes({ hrefs }: { hrefs: string[] }) {
  const router = useRouter();
  const key = hrefs.join('|');

  useEffect(() => {
    for (const href of key.split('|')) {
      if (href) router.prefetch(href);
    }
  }, [router, key]);

  return null;
}
