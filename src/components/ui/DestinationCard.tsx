import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Destination } from "@/content/types";
import { pick } from "@/lib/content";
import { PlaceholderImage } from "./PlaceholderImage";

export function DestinationCard({
  destination,
  locale,
}: {
  destination: Destination;
  locale: string;
}) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-sand-200 bg-sand-50 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <PlaceholderImage
        accent={destination.accent}
        className="h-52 w-full transition-transform duration-500 group-hover:scale-[1.04]"
        showNote={false}
      />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold">
              {pick(destination.name, locale)}
            </h3>
            <p className="mt-1 text-sm text-muted">{pick(destination.tagline, locale)}</p>
          </div>
          <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand-200 text-ink-soft transition-all group-hover:bg-teal group-hover:text-white">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
