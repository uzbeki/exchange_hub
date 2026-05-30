"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { destinations } from "@/content/destinations";
import { pick } from "@/lib/content";
import { cn } from "@/lib/cn";

/**
 * Stylised, interactive map of Uzbekistan. Markers come from `destinations[].map`.
 * Hover/focus a marker to reveal its name; click to open the destination page.
 * The silhouette is decorative (not geographically exact).
 */
export function UzbekistanMap({ className }: { className?: string }) {
  const locale = useLocale();
  const [active, setActive] = useState<string | null>(null);

  return (
    <svg
      viewBox="0 0 100 64"
      className={cn("h-full w-full", className)}
      role="group"
      aria-label="Map of Uzbekistan destinations"
    >
      {/* country silhouette */}
      <path
        d="M8 30 C12 22 18 21 22 24 C26 19 33 18 38 22 C42 16 50 15 55 20
           C60 14 70 12 78 16 C86 20 92 18 94 24 C96 30 90 33 86 32
           C90 38 86 44 80 43 C78 50 70 52 64 49 C60 55 52 56 47 51
           C42 56 33 56 30 50 C24 53 16 51 15 44 C9 44 5 38 8 30 Z"
        className="fill-teal/10 stroke-teal/40"
        strokeWidth="0.6"
      />
      {/* faint geometry inside */}
      <path
        d="M30 30 L70 30 M50 18 L50 50 M35 22 L65 46 M65 22 L35 46"
        className="stroke-teal/15"
        strokeWidth="0.4"
      />

      {destinations.map((d) => {
        const isActive = active === d.slug;
        return (
          <Link
            key={d.slug}
            href={`/destinations/${d.slug}`}
            aria-label={pick(d.name, locale)}
          >
            <g
              onMouseEnter={() => setActive(d.slug)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(d.slug)}
              onBlur={() => setActive(null)}
              className="cursor-pointer"
            >
              {/* halo */}
              <circle
                cx={d.map.x}
                cy={d.map.y}
                r={isActive ? 4.2 : 2.6}
                fill={d.accent}
                opacity={isActive ? 0.25 : 0.15}
                className="transition-all duration-300"
              />
              <circle
                cx={d.map.x}
                cy={d.map.y}
                r={isActive ? 1.9 : 1.5}
                fill={d.accent}
                stroke="#faf9f6"
                strokeWidth="0.5"
                className="transition-all duration-300"
              />
              <text
                x={d.map.x}
                y={d.map.y - 4}
                textAnchor="middle"
                className={cn(
                  "pointer-events-none select-none fill-ink font-sans transition-opacity duration-200",
                  isActive ? "opacity-100" : "opacity-0",
                )}
                style={{ fontSize: "3px", fontWeight: 600 }}
              >
                {pick(d.name, locale)}
              </text>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}
