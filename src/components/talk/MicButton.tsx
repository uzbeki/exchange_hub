"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Mic, Square } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  isSpeechSupported,
  startListening,
  type SpeechController,
} from "@/lib/talk/speech";

export function MicButton({
  locale,
  onInterim,
  onFinal,
  onListeningChange,
}: {
  locale: string;
  onInterim?: (text: string) => void;
  onFinal: (text: string) => void;
  onListeningChange?: (listening: boolean) => void;
}) {
  const t = useTranslations("talk");
  const [supported, setSupported] = useState(true);
  const [listening, setListening] = useState(false);
  const controllerRef = useRef<SpeechController | null>(null);

  useEffect(() => {
    setSupported(isSpeechSupported());
    return () => controllerRef.current?.stop();
  }, []);

  useEffect(() => {
    onListeningChange?.(listening);
  }, [listening, onListeningChange]);

  function stop() {
    controllerRef.current?.stop();
    controllerRef.current = null;
    setListening(false);
  }

  function start() {
    const controller = startListening(locale, {
      onInterim,
      onFinal: (text) => {
        stop();
        onFinal(text);
      },
      onError: () => stop(),
      onEnd: () => setListening(false),
    });
    if (controller) {
      controllerRef.current = controller;
      setListening(true);
    } else {
      setSupported(false);
    }
  }

  if (!supported) {
    return (
      <p className="text-center text-xs text-muted">{t("micUnsupported")}</p>
    );
  }

  return (
    <button
      onClick={listening ? stop : start}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all",
        listening
          ? "bg-clay text-white"
          : "bg-ink text-sand-50 hover:-translate-y-0.5 hover:bg-ink-soft",
      )}
    >
      {listening && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-clay opacity-30" />
      )}
      {listening ? <Square className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
      {listening ? t("listening") : t("micStart")}
    </button>
  );
}
