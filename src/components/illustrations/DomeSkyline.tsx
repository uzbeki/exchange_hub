/**
 * A stylised Silk-Road skyline — domes, madrasah arches and minarets. Pure SVG so it
 * scales crisply and tints via the passed classes. Decorative.
 */
export function DomeSkyline({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 140"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden
    >
      {/* left minaret */}
      <rect x="36" y="38" width="12" height="92" rx="2" fill="currentColor" opacity="0.9" />
      <path d="M36 38 q6 -16 12 0 Z" fill="currentColor" />
      <circle cx="42" cy="30" r="5" fill="currentColor" />
      <rect x="38" y="58" width="8" height="2" fill="#faf9f6" opacity="0.6" />
      <rect x="38" y="74" width="8" height="2" fill="#faf9f6" opacity="0.6" />

      {/* big central dome (Registan-like) */}
      <path d="M150 130 V70 a50 50 0 0 1 100 0 V130 Z" fill="currentColor" opacity="0.92" />
      <path d="M178 70 a22 30 0 0 1 44 0 q0 -34 -22 -50 q-22 16 -22 50 Z" fill="currentColor" />
      <path d="M200 6 l3 8 h-6 Z" fill="currentColor" />
      <path d="M168 130 V96 a32 34 0 0 1 64 0 V130" stroke="#faf9f6" strokeOpacity="0.5" strokeWidth="2" />
      <path d="M186 130 v-22 a14 22 0 0 1 28 0 v22" fill="#faf9f6" fillOpacity="0.16" />

      {/* small side dome */}
      <path d="M286 130 V92 a30 30 0 0 1 60 0 V130 Z" fill="currentColor" opacity="0.85" />
      <path d="M300 92 a16 22 0 0 1 32 0 q0 -22 -16 -34 q-16 12 -16 34 Z" fill="currentColor" />
      <path d="M316 50 l2 6 h-4 Z" fill="currentColor" />

      {/* right minaret */}
      <rect x="360" y="50" width="10" height="80" rx="2" fill="currentColor" opacity="0.9" />
      <path d="M360 50 q5 -13 10 0 Z" fill="currentColor" />
      <circle cx="365" cy="44" r="4" fill="currentColor" />
    </svg>
  );
}
