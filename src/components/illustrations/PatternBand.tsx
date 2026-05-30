import { cn } from "@/lib/cn";

/** A thin horizontal band of repeating Silk-Road geometry. Inherits `currentColor`. */
export function PatternBand({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-3 w-full", className)}
      viewBox="0 0 96 12"
      preserveAspectRatio="xMidYMid"
      aria-hidden
    >
      <defs>
        <pattern id="band" width="24" height="12" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M12 1 L17 6 L12 11 L7 6 Z" />
            <path d="M0 6 L7 6 M17 6 L24 6" />
            <circle cx="0" cy="6" r="1.2" fill="currentColor" stroke="none" />
            <circle cx="24" cy="6" r="1.2" fill="currentColor" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="96" height="12" fill="url(#band)" />
    </svg>
  );
}
