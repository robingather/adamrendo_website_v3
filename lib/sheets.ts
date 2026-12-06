/**
 * The site as a drawing set: every route is a numbered sheet. The nav, the
 * footer title block and the page eyebrows all read from here, so a sheet
 * number is set in one place.
 */
export interface Sheet {
  /** sheet number, e.g. "P-03" */
  no: string;
  /** sheet title, e.g. "Drawings" */
  title: string;
}

const SHEETS: Record<string, Sheet> = {
  '/': { no: 'P-00', title: 'Studio' },
  '/now': { no: 'P-01', title: 'Now' },
  /* the Now archive shares the Now sheet, so the nav runs without a gap */
  '/then': { no: 'P-01', title: 'Then' },
  '/notes': { no: 'P-02', title: 'Notes' },
  '/drawings': { no: 'P-03', title: 'Drawings' },
  '/about': { no: 'P-04', title: 'About' },
  '/contact': { no: 'P-05', title: 'Contact' },
  '/imprint': { no: 'L-01', title: 'Imprint' },
  '/privacy': { no: 'L-02', title: 'Privacy' },
  '/cookies': { no: 'L-03', title: 'Cookies' },
};

const MISSING: Sheet = { no: 'X-00', title: 'Not found' };

/** Sheet for a pathname. Sub-routes (/then/202607/) map to their section. */
export function sheetFor(pathname: string): Sheet {
  const top = '/' + (pathname.split('/').filter(Boolean)[0] ?? '');
  return SHEETS[top] ?? MISSING;
}
