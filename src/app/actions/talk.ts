"use server";

import { prisma } from "@/lib/db";
import { unmatchedQuestionSchema } from "@/lib/validation";

/**
 * Record a Talk question that had no matching answer video. De-duplicates lightly by
 * incrementing a counter for the same text, so the admin sees the most-asked gaps first.
 * Best-effort — failures are swallowed so the visitor experience is never affected.
 */
export async function logUnmatchedQuestion(raw: unknown): Promise<void> {
  const parsed = unmatchedQuestionSchema.safeParse(raw);
  if (!parsed.success) return;

  const text = parsed.data.text.slice(0, 500);
  const locale = parsed.data.locale;

  try {
    const existing = await prisma.unmatchedQuestion.findFirst({
      where: { text, locale },
    });
    if (existing) {
      await prisma.unmatchedQuestion.update({
        where: { id: existing.id },
        data: { count: { increment: 1 } },
      });
    } else {
      await prisma.unmatchedQuestion.create({ data: { text, locale } });
    }
  } catch (err) {
    console.error("[talk] failed to log unmatched question:", err);
  }
}
