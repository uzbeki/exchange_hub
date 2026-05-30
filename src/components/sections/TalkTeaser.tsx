"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations, useLocale } from "next-intl";
import { Mic, MessageCircleHeart } from "lucide-react";
import { useTalk } from "@/components/talk/TalkProvider";
import { talkNodes, WELCOME_ID, FALLBACK_ID } from "@/content/talk/conversation";
import { pick } from "@/lib/content";

export function TalkTeaser() {
  const t = useTranslations("home");
  const locale = useLocale();
  const talk = useTalk();
  const reduce = useReducedMotion();

  // A few sample questions to hint at the experience.
  const samples = talkNodes
    .filter((n) => n.id !== WELCOME_ID && n.id !== FALLBACK_ID)
    .slice(0, 5);

  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 text-sand-100 sm:px-12">
          <div className="pattern-stars absolute inset-0 opacity-30" />
          <motion.div
            aria-hidden
            animate={reduce ? {} : { scale: [1, 1.15, 1], opacity: [0.2, 0.35, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-teal/40 blur-3xl"
          />
          <div className="relative max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium">
              <Mic className="h-3.5 w-3.5" /> {t("talkSubtitle")}
            </span>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold sm:text-4xl">
              {t("talkTitle")}
            </h2>

            <div className="mt-6 flex flex-wrap gap-2">
              {samples.map((n) => (
                <button
                  key={n.id}
                  onClick={talk.open}
                  className="rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-sm text-sand-100 transition-colors hover:border-teal hover:bg-white/10"
                >
                  {pick(n.label, locale)}
                </button>
              ))}
            </div>

            <button
              onClick={talk.open}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-base font-medium text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-teal-dark"
            >
              <MessageCircleHeart className="h-5 w-5" />
              {t("talkCta")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
