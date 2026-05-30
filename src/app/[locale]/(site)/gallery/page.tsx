import { setRequestLocale, getTranslations } from "next-intl/server";
import { Info } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { destinations } from "@/content/destinations";
import { pick } from "@/lib/content";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  // Build a varied masonry from the destinations (repeated with different heights)
  // — pure placeholders until the guide's real photos arrive.
  const heights = ["h-64", "h-80", "h-56", "h-72", "h-60", "h-96", "h-64", "h-72", "h-56", "h-80"];
  const tiles = [...destinations, ...destinations].map((d, i) => ({
    ...d,
    height: heights[i % heights.length],
    key: `${d.slug}-${i}`,
  }));

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-sand-200 px-4 py-2 text-sm text-ink-soft">
          <Info className="h-4 w-4 text-teal" /> {t("placeholderNote")}
        </p>

        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          {tiles.map((tile, i) => (
            <Reveal key={tile.key} delay={(i % 3) * 0.05}>
              <PlaceholderImage
                label={pick(tile.name, locale)}
                accent={tile.accent}
                showNote={false}
                className={`${tile.height} w-full break-inside-avoid rounded-2xl shadow-soft`}
              />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
