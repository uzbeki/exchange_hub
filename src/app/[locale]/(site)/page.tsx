import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { RegionsSection } from "@/components/sections/RegionsSection";
import { FeaturedToursSection } from "@/components/sections/FeaturedToursSection";
import { WhyMeSection } from "@/components/sections/WhyMeSection";
import { TalkTeaser } from "@/components/sections/TalkTeaser";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <RegionsSection locale={locale} />
      <FeaturedToursSection locale={locale} />
      <WhyMeSection locale={locale} />
      <TalkTeaser />
      <TestimonialsSection locale={locale} />
      <CtaSection />
    </>
  );
}
