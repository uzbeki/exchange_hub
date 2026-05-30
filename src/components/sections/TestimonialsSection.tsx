import { useTranslations } from "next-intl";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { testimonials } from "@/content/guide";
import { pick } from "@/lib/content";

export function TestimonialsSection({ locale }: { locale: string }) {
  const t = useTranslations("home");

  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title={t("testimonialsTitle")} align="center" />

      <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((item, i) => (
          <StaggerItem key={i}>
            <figure className="flex h-full flex-col rounded-2xl border border-sand-200 bg-sand-50 p-6 shadow-soft">
              <Quote className="h-7 w-7 text-teal/40" />
              <blockquote className="mt-3 flex-1 text-pretty leading-relaxed text-ink-soft">
                “{pick(item.quote, locale)}”
              </blockquote>
              <figcaption className="mt-5 border-t border-sand-200 pt-4">
                <span className="font-medium">{item.name}</span>
                <span className="ml-2 text-sm text-muted">{pick(item.country, locale)}</span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
