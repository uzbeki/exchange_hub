import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * A tasteful stand-in for real photography: a soft gradient washed in the destination's
 * accent colour, overlaid with the star pattern and a label. Swap these out for the
 * guide's real photos later (the content `image` field already holds the intended path).
 */
export function PlaceholderImage({
  label,
  accent = "#0d9488",
  className,
  showNote = true,
}: {
  label?: string;
  accent?: string;
  className?: string;
  showNote?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${accent} 0%, ${accent}cc 45%, #1c1917 140%)`,
      }}
    >
      <div className="pattern-stars absolute inset-0 opacity-50 mix-blend-soft-light" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      {label && (
        <span className="relative z-10 px-4 text-center font-display text-2xl font-semibold text-white/95 drop-shadow">
          {label}
        </span>
      )}
      {showNote && (
        <span className="absolute bottom-2 right-2 z-10 inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-[10px] font-medium text-white/80 backdrop-blur">
          <ImageIcon className="h-3 w-3" /> photo placeholder
        </span>
      )}
    </div>
  );
}
