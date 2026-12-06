'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import {
  faBookOpen,
  faCity,
  faCookieBite,
  faFilm,
  faGamepad,
  faKitchenSet,
  faMugHot,
  faMountainSun,
  faPalette,
  faPenNib,
  faPencil,
  faPersonRunning,
  faRecordVinyl,
  faSeedling,
} from '@fortawesome/free-solid-svg-icons';
import styles from './AboutSheet.module.css';

/* Icons: Font Awesome Free (https://fontawesome.com), CC BY 4.0. Drawn
   straight from the icon definition, so no Font Awesome CSS is needed. */
function FaIcon({ icon }: { icon: IconDefinition }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className={styles.faIcon}>
      {(Array.isArray(path) ? path : [path]).map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

/** the Now page's current main artist, film and book (currentMain) */
type Main = { artist?: string; movie?: string; book?: string };

type Spot = {
  id: string;
  label: string;
  icon: IconDefinition;
  text: string;
};

/* The facts, in the order the squares run (down the first column, then the
   second). Music, film and book come from the Now page, so they change with
   it; a fact whose Now value is missing is left out. */
function spots(main: Main): Spot[] {
  const list: (Spot | false)[] = [
    {
      id: 'pencil',
      label: 'Drawing',
      icon: faPencil,
      text: 'I exclusively use Faber-Castell for drawing, since I was 13.',
    },
    {
      id: 'writing',
      label: 'Writing',
      icon: faPenNib,
      text: "I've written short stories and a single 80K draft of a novel I want to finish someday.",
    },
    {
      id: 'painter',
      label: 'Painting',
      icon: faPalette,
      text: 'My favorite painter is John Singer Sargent.',
    },
    {
      id: 'cooking',
      label: 'Cooking',
      icon: faKitchenSet,
      text: 'During the week I meal prep, but on special occasions I like to make something fancy.',
    },
    {
      id: 'chocolate',
      label: 'Chocolate',
      icon: faCookieBite,
      text: 'My favorite chocolate is Lindt, especially Lindor.',
    },
    {
      id: 'coffee',
      label: 'Coffee',
      icon: faMugHot,
      text: 'I drink Moka coffee, black.',
    },
    !!main.artist && {
      id: 'vinyl',
      label: 'Music',
      icon: faRecordVinyl,
      text: `I own 10 records. Currently on repeat: ${main.artist}.`,
    },
    !!main.movie && {
      id: 'film',
      label: 'Film',
      icon: faFilm,
      text: `Currently watching: ${main.movie}.`,
    },
    !!main.book && {
      id: 'book',
      label: 'Books',
      icon: faBookOpen,
      text: `Currently reading: ${main.book}.`,
    },
    {
      id: 'games',
      label: 'Games',
      icon: faGamepad,
      text: 'My favorite game is Dark Souls III: tragic and hard, but beautiful.',
    },
    {
      id: 'city',
      label: 'Cities',
      icon: faCity,
      text: 'Down for city trips. Still trying to figure out the best city in Europe.',
    },
    {
      id: 'view',
      label: 'Views',
      icon: faMountainSun,
      text: 'I love a great view. I live on the 14th floor.',
    },
    {
      id: 'plants',
      label: 'Plants',
      icon: faSeedling,
      text: "I'm taking care of 12 plants: for the first time in my life, committed to keeping them alive.",
    },
    {
      id: 'running',
      label: 'Running',
      icon: faPersonRunning,
      text: 'I run 2 to 3 times a week and sometimes go to the gym. Training for the half marathon in Málaga.',
    },
  ];
  return list.filter((s): s is Spot => !!s);
}

/* Square buttons beside the portrait, each with an icon. Hovering a square
   (a tap or Enter, on touch and keyboard) slides a panel with one fact out of
   its right side, over whatever is next to it; one is open at a time. Moving
   the mouse away, Escape, a second tap or a tap elsewhere closes it. */
export default function PortraitHotspots({ main }: { main: Main }) {
  const [open, setOpen] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  /** what pressed last: a mouse click lands on a square hover already opened */
  const lastPointer = useRef<string>('');
  const base = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={styles.hotspots}>
      {spots(main).map((s) => {
        const isOpen = open === s.id;
        const textId = `${base}-${s.id}`;
        return (
          <div
            key={s.id}
            className={styles.spot}
            data-open={isOpen || undefined}
            /* a mouse opens a fact on hover and closes it on leaving;
               touch and keyboard use the click below */
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setOpen(s.id);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setOpen((o) => (o === s.id ? null : o));
            }}
          >
            <button
              type="button"
              className={styles.spotButton}
              aria-label={s.label}
              aria-expanded={isOpen}
              aria-controls={textId}
              onPointerDown={(e) => {
                lastPointer.current = e.pointerType;
              }}
              onClick={(e) => {
                // a mouse click: hover has opened it already, keep it open
                if (e.detail > 0 && lastPointer.current === 'mouse') return;
                setOpen(isOpen ? null : s.id);
              }}
            >
              <FaIcon icon={s.icon} />
            </button>
            <p id={textId} className={styles.spotPanel} aria-hidden={!isOpen}>
              {s.text}
            </p>
          </div>
        );
      })}
    </div>
  );
}
