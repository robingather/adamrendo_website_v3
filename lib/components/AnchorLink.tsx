'use client';

import Link from 'next/link';
import { useLayoutEffect, type ComponentProps } from 'react';
import { restoreAnchor, saveAnchor } from '@/lib/navAnchor';

/** A month-paging link that keeps the reader's place (lib/navAnchor). */
export function AnchorLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      scroll={false}
      onClick={(e) => {
        saveAnchor(e.currentTarget);
        props.onClick?.(e);
      }}
    />
  );
}

/** Put on a paged page: on arrival, scroll back to the saved place. */
export function RestoreAnchor() {
  useLayoutEffect(() => restoreAnchor(), []);
  return null;
}
