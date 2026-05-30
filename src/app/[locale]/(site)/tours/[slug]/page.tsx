import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ArrowLeft, Check, Clock, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { tours, getTour } from "@/content/tours";
import { getDestination } from "@/content/destinations";
import { pick } from "@/lib/content";

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export default async function TourDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tour = getTour(slug);
  if (!tour) notFound();

  const t = await getTranslations("tours");
  const tBooking = await getTranslations("booking");

  const regionNames = tour.regions
    .map((s) => getDestination(s))
    .filter(Boolean)
    .map((d) => pick(d!.name, locale));

  return (
    <article className="pt-20">
      <section className="relative">
        <PlaceholderImage
          label={pick(tour.name, locale)}
          accent="#0f766e"
          className="h-72 w-full sm:h-96"
        />
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <div className="-mt-16 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* main */}
          <div className="rounded-3xl border border-sand-200 bg-sand-50 p-7 shadow-lift sm:p-9">
            <Link
              href="/tours"
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> {t("backToAll")}
            </Link>
            <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              {pick(tour.name, locale)}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-teal" /> {t("days", { count: tour.durationDays })}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-teal" /> {regionNames.join(" · ")}
              </span>
            </div>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">
              {pick(tour.summary, locale)}
            </p>

            {/* itinerary */}
            <h2 className="mt-9 font-display text-2xl font-semibold">{t("itinerary")}</h2>
            <ol className="mt-5 space-y-5 border-l-2 border-sand-300 pl-6">
              {tour.itinerary.map((day, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <li className="relative">
                    <span className="absolute -left-[1.92rem] grid h-7 w-7 place-items-center rounded-full bg-teal text-xs font-semibold text-white">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-lg font-semibold">{pick(day.title, locale)}</h3>
                    <p className="mt-1 text-ink-soft">{pick(day.description, locale)}</p>
                  </li>
                </Reveal>
              ))}
            </ol>

            {/* includes */}
            <h2 className="mt-9 font-display text-2xl font-semibold">{t("includes")}</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {pick(tour.includes, locale).map((inc, i) => (
                <li key={i} className="flex items-start gap-2 text-ink-soft">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-teal" /> {inc}
                </li>
              ))}
            </ul>
          </div>

          {/* booking sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-sand-200 bg-sand-50 p-6 shadow-soft">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-muted">{t("from")}</span>
                <span className="font-display text-3xl font-semibold text-teal-dark">
                  ${tour.priceFrom}
                </span>
              </div>
              <p className="text-right text-xs text-muted">{t("perPerson")}</p>
              <hr className="my-5 border-sand-200" />
              <h2 className="font-display text-xl font-semibold">{tBooking("title")}</h2>
              <p className="mt-1 text-sm text-muted">{tBooking("subtitle")}</p>
              <div className="mt-5">
                <InquiryForm type="BOOKING" tourSlug={tour.slug} source={`tour:${tour.slug}`} />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
