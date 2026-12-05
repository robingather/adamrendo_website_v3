'use client';

import { usePathname } from 'next/navigation';
import { sheetFor } from '@/lib/sheets';

/** The current route's sheet number and title, for the footer title block. */
export default function SheetName() {
  const sheet = sheetFor(usePathname() ?? '/');
  return (
    <>
      <strong>{sheet.no}</strong> {sheet.title}
    </>
  );
}
