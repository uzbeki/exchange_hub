import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { TourCard } from "@/components/ui/TourCard";
import { tours } from "@/content/tours";

export default async function ToursPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("tours");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <StaggerItem key={tour.slug}>
              <TourCard tour={tour} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
