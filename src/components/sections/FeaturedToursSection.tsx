import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { TourCard } from "@/components/ui/TourCard";
import { ProximityGroup } from "@/components/ui/Proximity";
import { ButtonLink } from "@/components/ui/Button";
import { tours } from "@/content/tours";

export function FeaturedToursSection({ locale }: { locale: string }) {
  const t = useTranslations("home");

  // Show the three signature journeys (featured first, then fill).
  const shown = [...tours].sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 3);

  return (
    <section className="bg-sand-200/50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title={t("toursTitle")} subtitle={t("toursSubtitle")} />
          <ButtonLink href="/tours" variant="ghost">
            {t("toursAll")} →
          </ButtonLink>
        </div>

        <ProximityGroup>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
            {shown.map((tour) => (
              <StaggerItem key={tour.slug}>
                <div data-prox className="prox-item h-full">
                  <TourCard tour={tour} locale={locale} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </ProximityGroup>
      </div>
    </section>
  );
}
