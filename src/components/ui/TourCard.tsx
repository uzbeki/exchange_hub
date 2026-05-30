import { Clock, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Tour } from "@/content/types";
import { pick } from "@/lib/content";
import { getDestination } from "@/content/destinations";
import { PlaceholderImage } from "./PlaceholderImage";

export function TourCard({ tour, locale }: { tour: Tour; locale: string }) {
  const t = useTranslations("tours");

  const regionNames = tour.regions
    .map((slug) => getDestination(slug))
    .filter(Boolean)
    .map((d) => pick(d!.name, locale));

  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-sand-50 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <PlaceholderImage
        label={pick(tour.name, locale)}
        accent="#0f766e"
        className="h-44 w-full transition-transform duration-500 group-hover:scale-[1.04]"
        showNote={false}
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-xs font-medium text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {t("days", { count: tour.durationDays })}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> {regionNames.length}
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold">{pick(tour.name, locale)}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">
          {pick(tour.summary, locale)}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-sand-200 pt-3">
          <span className="text-sm text-muted">
            {t("from")}{" "}
            <span className="font-display text-lg font-semibold text-ink">
              ${tour.priceFrom}
            </span>
          </span>
          <span className="text-sm font-medium text-teal-dark group-hover:underline">
            {t("bookThis")} →
          </span>
        </div>
      </div>
    </Link>
  );
}
