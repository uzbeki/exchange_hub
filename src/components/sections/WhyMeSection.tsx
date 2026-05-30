import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ButtonLink } from "@/components/ui/Button";
import { guide } from "@/content/guide";
import { pick } from "@/lib/content";

export function WhyMeSection({ locale }: { locale: string }) {
  const t = useTranslations("home");
  const tAbout = useTranslations("about");

  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="relative">
            <PlaceholderImage
              label={guide.facts[0] ? pick(guide.facts[0].value, locale) : undefined}
              accent="#0d9488"
              className="aspect-[4/5] w-full rounded-3xl shadow-lift"
            />
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-sand-200 bg-sand-50 px-5 py-3 shadow-soft sm:-right-5">
              <p className="font-display text-2xl font-semibold text-teal-dark">EN · 日本語</p>
              <p className="text-xs text-muted">{t("trustLanguages")}</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="text-balance font-display text-3xl font-semibold sm:text-4xl">
            {t("whyTitle")}
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-ink-soft">
            {pick(guide.intro, locale)}
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-4">
            {guide.facts.map((fact, i) => (
              <div key={i} className="rounded-xl border border-sand-200 bg-sand-50 px-4 py-3">
                <dt className="text-xs uppercase tracking-wider text-muted">
                  {pick(fact.label, locale)}
                </dt>
                <dd className="mt-1 font-medium">{pick(fact.value, locale)}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-7">
            <ButtonLink href="/about" variant="secondary">
              {tAbout("ctaButton")}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
