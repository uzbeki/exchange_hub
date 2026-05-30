import { useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { UzbekistanMap } from "@/components/illustrations/UzbekistanMap";
import { destinations } from "@/content/destinations";

export function RegionsSection({ locale }: { locale: string }) {
  const t = useTranslations("home");

  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title={t("regionsTitle")} subtitle={t("regionsSubtitle")} />

      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Stagger className="grid gap-5 sm:grid-cols-2">
          {destinations.map((d) => (
            <StaggerItem key={d.slug}>
              <DestinationCard destination={d} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="order-first lg:order-last">
          <div className="rounded-3xl border border-sand-200 bg-sand-50 p-4 shadow-soft">
            <UzbekistanMap />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
