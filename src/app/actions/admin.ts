"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/session";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";

function localeFrom(formData: FormData): string {
  const l = String(formData.get("locale") ?? "en");
  return l === "ja" ? "ja" : "en";
}

export type LoginState = { error?: "wrong_password" | "rate_limit" } | null;

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const locale = localeFrom(formData);

  const hdrs = await headers();
  const ip = hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`admin-login:${ip}`, 8, 60_000)) return { error: "rate_limit" };

  const password = String(formData.get("password") ?? "");
  if (!env.adminPassword || password !== env.adminPassword) {
    return { error: "wrong_password" };
  }

  const session = await getAdminSession();
  session.isAdmin = true;
  await session.save();
  redirect(`/${locale}/admin`);
}

export async function logout(formData: FormData) {
  const locale = localeFrom(formData);
  const session = await getAdminSession();
  session.destroy();
  redirect(`/${locale}/admin`);
}

export async function updateInquiryStatus(formData: FormData) {
  const session = await getAdminSession();
  if (!session.isAdmin) return;

  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  const locale = localeFrom(formData);
  const allowed = ["NEW", "READ", "REPLIED", "ARCHIVED"] as const;
  if (!id || !allowed.includes(status as (typeof allowed)[number])) return;

  await prisma.inquiry.update({
    where: { id },
    data: { status: status as (typeof allowed)[number] },
  });
  revalidatePath(`/${locale}/admin`);
}
