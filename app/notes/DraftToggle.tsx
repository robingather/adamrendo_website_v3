'use client';

import { useEffect, useState } from 'react';
import styles from './Notes.module.css';

const KEY = 'notes-hide-drafts';

/**
 * Dev only (page.tsx renders it under `npm run dev`): a small button, bottom
 * right, that shows or hides the draft post-its on /notes. It sets
 * `data-hide-drafts` on <html>, which hides every `[data-draft]`, and
 * remembers the choice in localStorage. Production builds have no drafts,
 * so they never render it.
 */
export default function DraftToggle() {
  const [hide, setHide] = useState(false);

  // read the saved choice once, after hydration
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one read of localStorage on mount
    setHide(localStorage.getItem(KEY) === '1');
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (hide) root.dataset.hideDrafts = '';
    else delete root.dataset.hideDrafts;
    localStorage.setItem(KEY, hide ? '1' : '0');
    return () => {
      delete root.dataset.hideDrafts;
    };
  }, [hide]);

  return (
    <button type="button" className={styles.draftToggle} onClick={() => setHide((h) => !h)}>
      {hide ? 'Drafts hidden' : 'Drafts shown'}
    </button>
  );
}
