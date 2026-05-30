import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ArrowLeft, Calendar, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { TourCard } from "@/components/ui/TourCard";
import { Reveal } from "@/components/ui/Reveal";
import { destinations, getDestination } from "@/content/destinations";
import { tours } from "@/content/tours";
import { pick } from "@/lib/content";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export default async function DestinationDetail({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const destination = getDestination(slug);
  if (!destination) notFound();

  const t = await getTranslations("destinations");
  const relatedTours = tours.filter((tour) => tour.regions.includes(slug));

  return (
    <article className="pt-20">
      {/* hero */}
      <section className="relative">
        <PlaceholderImage
          label={pick(destination.name, locale)}
          accent={destination.accent}
          className="h-72 w-full sm:h-96"
        />
        <div className="mx-auto max-w-4xl px-5">
          <div className="-mt-16 rounded-3xl border border-sand-200 bg-sand-50 p-7 shadow-lift sm:p-9">
            <Link
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" /> {t("backToAll")}
            </Link>
            <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              {pick(destination.name, locale)}
            </h1>
            <p className="mt-2 text-lg text-ink-soft">{pick(destination.tagline, locale)}</p>

            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-ink-soft">
              {pick(destination.description, locale).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Sparkles className="h-5 w-5 text-teal" /> {t("highlights")}
                </h2>
                <ul className="mt-3 space-y-1.5 text-ink-soft">
                  {pick(destination.highlights, locale).map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rotate-45 bg-teal" /> {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Calendar className="h-5 w-5 text-teal" /> {t("bestTime")}
                </h2>
                <p className="mt-3 text-ink-soft">{pick(destination.bestTime, locale)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedTours.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold">{t("relatedTours")}</h2>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {relatedTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
