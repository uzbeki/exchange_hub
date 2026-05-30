"use client";

import { useMemo, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Captions, RotateCcw, Send } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import type { TalkTopic } from "@/content/types";
import {
  talkNodes,
  getTalkNode,
  WELCOME_ID,
  FALLBACK_ID,
} from "@/content/talk/conversation";
import { matchQuestion } from "@/lib/talk/match";
import { logUnmatchedQuestion } from "@/app/actions/talk";
import { pick } from "@/lib/content";
import { cn } from "@/lib/cn";
import { ProximityGroup } from "@/components/ui/Proximity";
import { VideoStage } from "./VideoStage";
import { MicButton } from "./MicButton";

const TOPICS: TalkTopic[] = ["about", "places", "tours", "practical", "booking"];

export function TalkConversation() {
  const t = useTranslations("talk");
  const tTopics = useTranslations("topics");
  const locale = useLocale() as Locale;

  const [currentId, setCurrentId] = useState<string>(WELCOME_ID);
  const [askedText, setAskedText] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [interim, setInterim] = useState("");
  const [listening, setListening] = useState(false);
  const [captions, setCaptions] = useState(true);
  const [activeTopic, setActiveTopic] = useState<TalkTopic | null>(null);
  const [, startTransition] = useTransition();

  const node = getTalkNode(currentId) ?? getTalkNode(WELCOME_ID)!;

  const nodesByTopic = useMemo(
    () => talkNodes.filter((n) => n.id !== WELCOME_ID && n.id !== FALLBACK_ID),
    [],
  );

  function goTo(id: string, asked?: string) {
    setCurrentId(id);
    setAskedText(asked ?? null);
    setInterim("");
    setActiveTopic(null);
  }

  function ask(text: string) {
    const clean = text.trim();
    if (!clean) return;
    const result = matchQuestion(clean, locale);
    goTo(result.id, clean);
    if (!result.matched) {
      // Log the gap so the guide knows which video to record next.
      startTransition(() => {
        logUnmatchedQuestion({ text: clean, locale }).catch(() => {});
      });
    }
  }

  function submitTyped(e: React.FormEvent) {
    e.preventDefault();
    if (!typed.trim()) return;
    ask(typed);
    setTyped("");
  }

  const suggestions = activeTopic
    ? nodesByTopic.filter((n) => n.topic === activeTopic).map((n) => n.id)
    : node.followUps;

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="shrink-0 px-5 pb-3 pt-5 sm:px-6">
        <h2 className="font-display text-xl font-semibold">{t("title")}</h2>
        <p className="text-sm text-muted">{t("subtitle")}</p>
      </div>

      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-5 pb-2 sm:px-6">
        {askedText && (
          <p className="mb-2 text-right text-xs text-muted">
            <span className="rounded-full bg-sand-200 px-2.5 py-1">
              {t("youAsked")}: “{askedText}”
            </span>
          </p>
        )}

        <VideoStage node={node} captions={captions} />

        {/* Controls */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            onClick={() => setCaptions((v) => !v)}
            aria-pressed={captions}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
              captions
                ? "border-teal bg-teal/10 text-teal-dark"
                : "border-sand-300 text-muted hover:text-ink",
            )}
          >
            <Captions className="h-3.5 w-3.5" />
            {captions ? t("captionsOn") : t("captionsOff")}
          </button>
          {currentId !== WELCOME_ID && (
            <button
              onClick={() => goTo(WELCOME_ID)}
              className="inline-flex items-center gap-1.5 rounded-full border border-sand-300 px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t("backToStart")}
            </button>
          )}
        </div>

        {/* Interim transcript while speaking */}
        {listening && (
          <p className="mt-3 rounded-xl bg-clay/10 px-3 py-2 text-sm italic text-clay">
            {interim || t("speakNow")}
          </p>
        )}

        {/* Suggestions */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            {currentId === FALLBACK_ID
              ? t("fallbackLead")
              : activeTopic
                ? tTopics(activeTopic)
                : t("nextQuestions")}
          </p>
          <ProximityGroup
            className="flex flex-wrap gap-2"
            radius={130}
            scale={0.16}
            lift={3}
            dim={0.08}
          >
            {suggestions.map((id) => {
              const n = getTalkNode(id);
              if (!n) return null;
              return (
                <span key={id} data-prox className="prox-item inline-flex">
                  <button
                    onClick={() => goTo(id, pick(n.label, locale))}
                    className="rounded-full border border-sand-300 bg-sand-50 px-3.5 py-2 text-sm text-ink-soft shadow-sm transition-colors hover:border-teal hover:text-teal-dark"
                  >
                    {pick(n.label, locale)}
                  </button>
                </span>
              );
            })}
          </ProximityGroup>
        </div>

        {/* Topic tabs */}
        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            {t("topics")}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {TOPICS.map((topic) => (
              <button
                key={topic}
                onClick={() =>
                  setActiveTopic((cur) => (cur === topic ? null : topic))
                }
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                  activeTopic === topic
                    ? "bg-ink text-sand-50"
                    : "bg-sand-200 text-ink-soft hover:bg-sand-300",
                )}
              >
                {tTopics(topic)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Footer input: mic + type */}
      <div className="shrink-0 border-t border-sand-200 bg-sand-100/80 px-5 py-3 backdrop-blur sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <MicButton
            locale={locale}
            onInterim={setInterim}
            onFinal={ask}
            onListeningChange={setListening}
          />
          <form onSubmit={submitTyped} className="flex flex-1 items-center gap-2">
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder={t("tapHint") + " " + t("orSpeak")}
              className="min-w-0 flex-1 rounded-full border border-sand-300 bg-sand-50 px-4 py-2.5 text-sm outline-none focus:border-teal"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={!typed.trim()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal text-white transition-colors hover:bg-teal-dark disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
