import { useTranslations } from "next-intl";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PatternBand } from "@/components/illustrations/PatternBand";

export function CtaSection() {
  const t = useTranslations("home");

  return (
    <section className="mx-auto max-w-6xl px-5 pb-4">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal to-teal-dark px-6 py-16 text-center text-white shadow-lift sm:px-12">
          <PatternBand className="absolute inset-x-0 top-6 text-white/20" />
          <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold sm:text-4xl">
            {t("ctaTitle")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-white/90">{t("ctaSubtitle")}</p>
          <div className="mt-8">
            <ButtonLink href="/contact" variant="secondary" size="lg">
              {t("ctaButton")}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
