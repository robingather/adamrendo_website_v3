'use client';

import { useReveal } from '@/lib/hooks/useReveal';

/** Drop once per page; wires up scroll reveal for that route's [data-reveal] nodes. */
export default function RevealController() {
  useReveal();
  return null;
}
