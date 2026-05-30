import { setRequestLocale, getTranslations } from "next-intl/server";
import { Languages, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { guide } from "@/content/guide";
import { destinations } from "@/content/destinations";
import { pick } from "@/lib/content";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <>
      <PageHeader title={t("title")} subtitle={pick(guide.intro, locale)} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <PlaceholderImage
              accent="#0d9488"
              className="aspect-[4/5] w-full rounded-3xl shadow-lift"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-4 text-pretty text-lg leading-relaxed text-ink-soft">
              {pick(guide.story, locale).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Languages className="h-5 w-5 text-teal" /> {t("languagesTitle")}
                </h3>
                <ul className="mt-3 space-y-1.5 text-ink-soft">
                  {pick(guide.languages, locale).map((lang, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rotate-45 bg-teal" /> {lang}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                  <MapPin className="h-5 w-5 text-teal" /> {t("regionsTitle")}
                </h3>
                <ul className="mt-3 space-y-1.5 text-ink-soft">
                  {destinations.map((d) => (
                    <li key={d.slug} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rotate-45 bg-teal" /> {pick(d.name, locale)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-sand-200 bg-sand-50 p-6">
              <h3 className="font-display text-xl font-semibold">{t("ctaTitle")}</h3>
              <div className="mt-4">
                <ButtonLink href="/contact">{t("ctaButton")}</ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
