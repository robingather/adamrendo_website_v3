'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import styles from './ImageZoom.module.css';

/* zoom range and step: the wheel and the buttons multiply by STEP */
const MIN = 1;
const MAX = 5;
const STEP = 1.25;
const DOUBLE_CLICK_SCALE = 2.5;

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}

interface View {
  scale: number;
  x: number;
  y: number;
}

const START: View = { scale: 1, x: 0, y: 0 };

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

/** Zoom to `next`, keeping the point (px, py), measured from the stage
    centre, under the cursor. Back at scale 1 the image re-centres. */
function zoomAt(view: View, next: number, px: number, py: number): View {
  const scale = clamp(next, MIN, MAX);
  if (scale === MIN) return START;
  const k = scale / view.scale;
  return { scale, x: px - (px - view.x) * k, y: py - (py - view.y) * k };
}

/**
 * A note image that opens full screen on click. In the viewer: wheel, the
 * +/- buttons or a double click zoom; drag pans; Esc, Close or a click on
 * the empty paper closes. The viewer shows the original file, not a resized
 * variant, so a screenshot stays sharp when zoomed.
 */
export default function ImageZoom({ src, alt, width, height, sizes, priority }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const [view, setView] = useState<View>(START);
  const [dragging, setDragging] = useState(false);

  // the wheel needs a non-passive listener to stop the page from scrolling
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left - r.width / 2;
      const py = e.clientY - r.top - r.height / 2;
      setView((v) => zoomAt(v, e.deltaY < 0 ? v.scale * STEP : v.scale / STEP, px, py));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  const open = () => {
    setView(START);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const zoomBy = (factor: number) => setView((v) => zoomAt(v, v.scale * factor, 0, 0));

  const onPointerDown = (e: ReactPointerEvent<HTMLImageElement>) => {
    drag.current = { x: e.clientX - view.x, y: e.clientY - view.y, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLImageElement>) => {
    const d = drag.current;
    if (!d || view.scale === MIN) return;
    d.moved = true;
    setDragging(true);
    setView((v) => ({ ...v, x: e.clientX - d.x, y: e.clientY - d.y }));
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  const onDoubleClick = (e: ReactMouseEvent<HTMLImageElement>) => {
    const r = stage.current!.getBoundingClientRect();
    const px = e.clientX - r.left - r.width / 2;
    const py = e.clientY - r.top - r.height / 2;
    setView((v) => (v.scale > MIN ? START : zoomAt(v, DOUBLE_CLICK_SCALE, px, py)));
  };

  // a click on the stage itself (the paper around the image) closes; a
  // mouse shortcut only, keyboard users have Esc and the Close button
  const onStageClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-label={`Enlarge image: ${alt}`}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          data-snap
        />
      </button>

      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={alt}
        onClose={() => setView(START)}
      >
        {/* ux-lint-disable-next-line div-onclick-no-role */}
        <div ref={stage} className={styles.stage} onClick={onStageClick}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the
              original file, loaded only when the viewer opens */}
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            draggable={false}
            className={styles.full}
            data-zoomed={view.scale > MIN ? '' : undefined}
            data-dragging={dragging ? '' : undefined}
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onDoubleClick={onDoubleClick}
          />
        </div>

        <div className={styles.tools}>
          <button
            type="button"
            onClick={() => zoomBy(1 / STEP)}
            disabled={view.scale <= MIN}
            aria-label="Zoom out"
          >
            −
          </button>
          <button
            type="button"
            className={styles.level}
            onClick={() => setView(START)}
            aria-label="Reset zoom"
          >
            {Math.round(view.scale * 100)}%
          </button>
          <button
            type="button"
            onClick={() => zoomBy(STEP)}
            disabled={view.scale >= MAX}
            aria-label="Zoom in"
          >
            +
          </button>
          <button type="button" className={styles.close} onClick={close}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
