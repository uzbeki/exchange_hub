"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { MessageCircleHeart, X } from "lucide-react";
import { TalkConversation } from "./TalkConversation";

interface TalkContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const TalkContext = createContext<TalkContextValue | null>(null);

export function useTalk() {
  const ctx = useContext(TalkContext);
  if (!ctx) throw new Error("useTalk must be used within <TalkProvider>");
  return ctx;
}

export function TalkProvider({ children }: { children: React.ReactNode }) {
  const t = useTranslations("talk");
  const reduce = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <TalkContext.Provider value={{ isOpen, open, close }}>
      {children}

      {/* Floating launcher */}
      <button
        onClick={open}
        aria-label={t("title")}
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-teal px-5 py-3.5 text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-teal-dark"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-teal opacity-20 group-hover:opacity-0" />
        <MessageCircleHeart className="h-5 w-5" />
        <span className="hidden text-sm font-medium sm:inline">{t("launcher")}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              className="relative flex h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-sand-50 shadow-lift sm:h-[88vh] sm:rounded-3xl"
              initial={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: 40, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={close}
                aria-label={t("close")}
                className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-sand-200/80 text-ink-soft backdrop-blur transition-colors hover:bg-sand-300"
              >
                <X className="h-5 w-5" />
              </button>
              <TalkConversation />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TalkContext.Provider>
  );
}
