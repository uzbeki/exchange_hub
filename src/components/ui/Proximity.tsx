"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor-proximity effect (à la the macOS dock): every descendant marked with
 * `data-prox` scales up — and far ones dim slightly — based on its distance to the
 * cursor, not just binary hover. Inspired by @gabriell_lab's design-engineering tip.
 *
 * Usage:
 *   <ProximityGroup className="grid ...">
 *     <div data-prox className="prox-item h-full"><Card/></div>
 *     …
 *   </ProximityGroup>
 *
 * Only runs on fine pointers (desktop) and respects prefers-reduced-motion. The
 * transform sits on a dedicated wrapper so it composes with cards' own hover/reveal.
 */
export function ProximityGroup({
  children,
  className,
  radius = 175,
  scale = 0.12,
  lift = 5,
  dim = 0.06,
}: {
  children: React.ReactNode;
  className?: string;
  /** Pixels: how close the cursor must be for max effect. */
  radius?: number;
  /** Max extra scale at the cursor (0.12 = +12%). */
  scale?: number;
  /** Max upward shift in px at the cursor. */
  lift?: number;
  /** How much far items dim (0.06 = down to 94% brightness). */
  dim?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let items: HTMLElement[] = [];
    const collect = () => {
      items = Array.from(root.querySelectorAll<HTMLElement>("[data-prox]"));
    };
    collect();

    let x = 0;
    let y = 0;
    let raf = 0;
    let queued = false;

    const apply = () => {
      queued = false;
      for (const el of items) {
        const r = el.getBoundingClientRect();
        const dx = x - (r.left + r.width / 2);
        const dy = y - (r.top + r.height / 2);
        const t = Math.max(0, 1 - Math.hypot(dx, dy) / radius);
        el.style.transform = `scale(${1 + t * scale}) translateY(${-t * lift}px)`;
        el.style.filter = `brightness(${1 - (1 - t) * dim})`;
        el.style.zIndex = t > 0.1 ? "2" : "";
      }
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!queued) {
        queued = true;
        raf = requestAnimationFrame(apply);
      }
    };
    const reset = () => {
      cancelAnimationFrame(raf);
      queued = false;
      for (const el of items) {
        el.style.transform = "";
        el.style.filter = "";
        el.style.zIndex = "";
      }
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", reset);
    const ro = new ResizeObserver(collect);
    ro.observe(root);

    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", reset);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [radius, scale, lift, dim]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
