import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { DestinationCard } from "@/components/ui/DestinationCard";
import { ProximityGroup } from "@/components/ui/Proximity";
import { UzbekistanMap } from "@/components/illustrations/UzbekistanMap";
import { destinations } from "@/content/destinations";

export default async function DestinationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("destinations");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 rounded-3xl border border-sand-200 bg-sand-50 p-4 shadow-soft">
          <div className="mx-auto max-w-2xl">
            <UzbekistanMap />
          </div>
        </div>

        <ProximityGroup>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {destinations.map((d) => (
              <StaggerItem key={d.slug}>
                <div data-prox className="prox-item h-full">
                  <DestinationCard destination={d} locale={locale} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </ProximityGroup>
      </section>
    </>
  );
}
