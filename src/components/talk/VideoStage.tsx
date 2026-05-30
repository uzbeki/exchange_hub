"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Play, Video } from "lucide-react";
import type { TalkNode } from "@/content/types";
import { pick } from "@/lib/content";
import { site } from "@/content/site";

/**
 * Plays the guide's answer clip for a node. Until a real video exists at `node.video.src`,
 * the <video> errors and we fall back to an elegant "coming soon" frame — the answer
 * transcript (captions) is always shown so the conversation works regardless.
 */
export function VideoStage({
  node,
  captions,
}: {
  node: TalkNode;
  captions: boolean;
}) {
  const t = useTranslations("talk");
  const locale = useLocale();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Reset state whenever the answer changes.
  useEffect(() => {
    setFailed(false);
    setPlaying(false);
  }, [node.id]);

  const answer = pick(node.answer, locale);
  const hasSrc = Boolean(node.video?.src);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink">
      {/* gradient stage backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 0%, #14b8a6 0%, #0d9488 35%, #0f3d3a 100%)",
        }}
      />
      <div className="pattern-stars absolute inset-0 opacity-40 mix-blend-soft-light" />

      {hasSrc && !failed && (
        <video
          ref={videoRef}
          key={node.id}
          src={node.video!.src}
          poster={node.video!.poster}
          playsInline
          controls={playing}
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailed(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}

      {/* Placeholder face / coming-soon frame when there's no playable video yet */}
      {(!hasSrc || failed) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-white/15 backdrop-blur">
            <span className="font-display text-3xl text-white">
              {site.guideName.charAt(0)}
            </span>
          </div>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1 text-xs font-medium text-white/85">
            <Video className="h-3.5 w-3.5" /> {t("placeholderVideo")}
          </span>
        </div>
      )}

      {/* Play affordance (only meaningful once a real video is present) */}
      {hasSrc && !failed && !playing && (
        <button
          onClick={() => videoRef.current?.play()}
          aria-label={t("replay")}
          className="absolute inset-0 z-10 grid place-items-center"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-teal shadow-lift transition-transform hover:scale-105">
            <Play className="h-7 w-7 translate-x-0.5" />
          </span>
        </button>
      )}

      {/* Captions / transcript */}
      {captions && (
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10">
          <p className="mx-auto max-w-prose text-balance text-center text-sm font-medium leading-relaxed text-white sm:text-base">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
