"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Drawing } from "@/lib/types";
import styles from "./Home.module.css";

/* where the flower's ink lies in its square (fractions): the portal opens
   only over the drawing, not over the bare paper around it */
const INK = { x0: 0.26, x1: 0.74, y0: 0.09, y1: 0.89 };
/* how quickly the portal catches up with the cursor, per frame */
const FOLLOW = 0.22;

/**
 * The hero drawing, with a portal to its work-in-progress shot: on hover a
 * circle follows the cursor and shows, inside it, the same spot of the
 * drawing before it was finished, so a visitor can see it was drawn by hand.
 * The WIP image only loads on the first hover. Mouse only (no hover on touch).
 */
export default function HeroDrawing({
  drawing,
  sizes,
}: {
  drawing: Drawing;
  sizes: string;
}) {
  // a drawing-set sheet number from the file name: flower -> FLO-01
  const slug = drawing.src.split("/").pop()?.split(/[-.]/)[0] ?? "drw";
  const tag = `${slug.slice(0, 3).toUpperCase()}-01`;
  const ref = useRef<HTMLDivElement>(null);
  const [wanted, setWanted] = useState(false);
  const wip = drawing.wip;

  useEffect(() => {
    const el = ref.current;
    if (!el || !wip || !window.matchMedia("(hover: hover)").matches) return;
    let raf = 0;
    const at = { x: 0, y: 0 };
    const to = { x: 0, y: 0 };

    const follow = () => {
      at.x += (to.x - at.x) * FOLLOW;
      at.y += (to.y - at.y) * FOLLOW;
      el.style.setProperty("--px", `${at.x}px`);
      el.style.setProperty("--py", `${at.y}px`);
      raf =
        Math.abs(to.x - at.x) + Math.abs(to.y - at.y) > 0.3
          ? requestAnimationFrame(follow)
          : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width;
      const fy = (e.clientY - r.top) / r.height;
      const over = fx > INK.x0 && fx < INK.x1 && fy > INK.y0 && fy < INK.y1;
      to.x = e.clientX - r.left;
      to.y = e.clientY - r.top;
      if (over && !el.hasAttribute("data-portal")) {
        // opening: jump to the cursor rather than glide in from afar
        at.x = to.x;
        at.y = to.y;
        setWanted(true);
      }
      el.toggleAttribute("data-portal", over);
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const leave = () => el.removeAttribute("data-portal");

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [wip]);

  return (
    <div
      ref={ref}
      className={`${styles.heroDrawing} ${wip ? styles.hasPortal : ""}`}
    >
      {/* the art blends with the page (and inverts in the dark theme); the
          ring and its label sit outside it, in the page's own colours */}
      <div className={styles.heroArt} data-reveal data-reveal-delay="120">
        <Image
          src={drawing.src}
          alt={drawing.alt}
          width={drawing.width}
          height={drawing.height}
          sizes={sizes}
          priority
          className={styles.heroFinal}
        />
        {wip && wanted && (
          <Image
            src={wip.src}
            alt=""
            aria-hidden="true"
            width={wip.width}
            height={wip.height}
            sizes={sizes}
            className={styles.heroWip}
          />
        )}
      </div>
      {wip && (
        <span className={styles.portalRing} aria-hidden="true">
          <span className={styles.portalLabel}>
            <span className={styles.portalTag}>{tag}</span>
            Work in progress
          </span>
        </span>
      )}
    </div>
  );
}
