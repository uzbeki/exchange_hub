import Fuse from "fuse.js";
import type { Locale } from "@/i18n/routing";
import { talkNodes, FALLBACK_ID, WELCOME_ID } from "@/content/talk/conversation";

interface SearchRecord {
  id: string;
  label: string;
  patterns: string[];
}

// Build one Fuse index per locale, lazily, so matching stays fast after the first call.
const indexCache = new Map<Locale, Fuse<SearchRecord>>();

function buildIndex(locale: Locale): Fuse<SearchRecord> {
  const records: SearchRecord[] = talkNodes
    .filter((n) => n.id !== WELCOME_ID && n.id !== FALLBACK_ID)
    .map((n) => ({
      id: n.id,
      label: n.label[locale] ?? n.label.en,
      patterns: n.patterns[locale] ?? n.patterns.en,
    }));

  return new Fuse(records, {
    includeScore: true,
    ignoreLocation: true,
    threshold: 0.45, // lower = stricter; 0.45 tolerates speech-to-text noise
    minMatchCharLength: 2,
    keys: [
      { name: "patterns", weight: 0.75 },
      { name: "label", weight: 0.25 },
    ],
  });
}

function getIndex(locale: Locale): Fuse<SearchRecord> {
  let index = indexCache.get(locale);
  if (!index) {
    index = buildIndex(locale);
    indexCache.set(locale, index);
  }
  return index;
}

export interface MatchResult {
  id: string;
  matched: boolean;
  score: number;
}

/**
 * Match a free-form (spoken or typed) question to the best answer node.
 * Returns `{ matched: false, id: FALLBACK_ID }` when nothing is close enough.
 */
export function matchQuestion(input: string, locale: Locale): MatchResult {
  const text = input.trim().toLowerCase();
  if (text.length < 2) return { id: FALLBACK_ID, matched: false, score: 1 };

  // 1) Fast path: a pattern keyword appears as a whole word in the question.
  for (const node of talkNodes) {
    if (node.id === WELCOME_ID || node.id === FALLBACK_ID) continue;
    const patterns = node.patterns[locale] ?? node.patterns.en;
    for (const p of patterns) {
      const needle = p.toLowerCase();
      // For space-delimited languages require a word boundary; CJK has no spaces.
      const isWordy = /\s|[a-z]/.test(needle) && /[a-z]/.test(text);
      const hit = isWordy
        ? new RegExp(`(?:^|\\W)${escapeRegExp(needle)}(?:$|\\W)`).test(text)
        : text.includes(needle);
      if (hit) return { id: node.id, matched: true, score: 0 };
    }
  }

  // 2) Fuzzy fallback via Fuse.
  const results = getIndex(locale).search(text, { limit: 1 });
  const best = results[0];
  if (best && best.score !== undefined && best.score <= 0.45) {
    return { id: best.item.id, matched: true, score: best.score };
  }

  return { id: FALLBACK_ID, matched: false, score: best?.score ?? 1 };
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
