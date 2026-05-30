"use server";

import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { inquirySchema } from "@/lib/validation";
import { sendMail } from "@/lib/mailer";
import { sendTelegram } from "@/lib/telegram";
import { env } from "@/lib/env";
import {
  confirmationEmail,
  guideNotificationEmail,
  telegramMessage,
} from "@/emails/templates";

export type InquiryResult =
  | { ok: true }
  | { ok: false; error: "validation" | "rate_limit" | "server" };

export async function submitInquiry(raw: unknown): Promise<InquiryResult> {
  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "validation" };

  const input = parsed.data;

  // Honeypot: a filled `website` field means a bot. Pretend success, store nothing.
  if (input.website) return { ok: true };

  const hdrs = await headers();
  const ip =
    hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    hdrs.get("x-real-ip") ||
    "unknown";
  if (!rateLimit(`inquiry:${ip}`, 5, 60_000)) {
    return { ok: false, error: "rate_limit" };
  }

  try {
    await prisma.inquiry.create({
      data: {
        type: input.type,
        name: input.name,
        email: input.email,
        phone: input.phone || null,
        locale: input.locale,
        tourSlug: input.tourSlug || null,
        startDate: input.startDate || null,
        groupSize: input.groupSize ?? null,
        language: input.language ?? null,
        message: input.message,
        source: input.source || null,
      },
    });
  } catch (err) {
    console.error("[inquiry] failed to persist:", err);
    return { ok: false, error: "server" };
  }

  // Notifications are best-effort — never fail the request if email/Telegram hiccups,
  // the inquiry is already safely stored.
  const confirmation = confirmationEmail(input);
  const notification = guideNotificationEmail(input);

  await Promise.allSettled([
    sendMail({
      to: input.email,
      subject: confirmation.subject,
      html: confirmation.html,
      text: confirmation.text,
    }),
    env.guideNotifyEmail
      ? sendMail({
          to: env.guideNotifyEmail,
          subject: notification.subject,
          html: notification.html,
          text: notification.text,
          replyTo: input.email,
        })
      : Promise.resolve(),
    sendTelegram(telegramMessage(input)),
  ]);

  return { ok: true };
}
