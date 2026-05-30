"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { MessageCircleHeart, MapPin, Languages, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DomeSkyline } from "@/components/illustrations/DomeSkyline";
import { useTalk } from "@/components/talk/TalkProvider";

export function Hero() {
  const t = useTranslations("home");
  const reduce = useReducedMotion();
  const talk = useTalk();

  const float = reduce
    ? {}
    : { y: [0, -10, 0], transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } };

  return (
    <section className="relative overflow-hidden pattern-stars">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sand-50 via-sand-100 to-sand-200" />
      {/* soft colour orbs */}
      <motion.div
        aria-hidden
        animate={float}
        className="absolute -left-24 top-24 -z-10 h-72 w-72 rounded-full bg-teal/15 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={reduce ? {} : { y: [0, 12, 0], transition: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute -right-20 top-40 -z-10 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 pb-40 pt-36 sm:pt-44">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-sand-50/70 px-3.5 py-1.5 text-xs font-medium text-ink-soft backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            {t("heroKicker")}
          </span>

          <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] sm:text-6xl">
            {t("heroTitle")}
          </h1>

          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft">
            {t("heroSubtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={talk.open}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-teal px-7 py-3.5 text-base font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-lift active:scale-[0.98]"
            >
              <MessageCircleHeart className="h-5 w-5" />
              {t("heroPrimary")}
            </button>
            <ButtonLink href="/tours" variant="secondary" size="lg">
              {t("heroSecondary")}
            </ButtonLink>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <Languages className="h-4 w-4 text-teal" /> {t("trustLanguages")}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-teal" /> {t("trustRegions")}
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-teal" /> {t("trustPrivate")}
            </span>
          </div>
        </motion.div>
      </div>

      {/* skyline silhouette */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 text-teal-dark/90"
      >
        <DomeSkyline className="h-32 w-full sm:h-44" />
      </motion.div>
    </section>
  );
}
