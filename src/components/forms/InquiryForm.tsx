"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { inquirySchema, type InquiryInput } from "@/lib/validation";
import { submitInquiry } from "@/app/actions/inquiry";
import { tours } from "@/content/tours";
import { pick } from "@/lib/content";
import { cn } from "@/lib/cn";

type State = "idle" | "submitting" | "success" | "error";

export function InquiryForm({
  type = "CONTACT",
  tourSlug,
  source,
}: {
  type?: "CONTACT" | "BOOKING";
  tourSlug?: string;
  source?: string;
}) {
  const t = useTranslations("contact.form");
  const locale = useLocale();
  const [state, setState] = useState<State>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      type,
      locale,
      tourSlug: tourSlug ?? "",
      source: source ?? (typeof window !== "undefined" ? window.location.pathname : ""),
      language: locale === "ja" ? "ja" : "en",
    },
  });

  async function onSubmit(values: InquiryInput) {
    setState("submitting");
    const result = await submitInquiry({ ...values, locale });
    setState(result.ok ? "success" : "error");
    if (result.ok) reset();
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-teal/30 bg-teal/5 p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-teal" />
        <h3 className="mt-4 font-display text-2xl font-semibold">{t("successTitle")}</h3>
        <p className="mx-auto mt-2 max-w-md text-ink-soft">{t("successBody")}</p>
        <button
          onClick={() => setState("idle")}
          className="mt-6 rounded-full border border-sand-300 px-5 py-2.5 text-sm font-medium hover:border-teal hover:text-teal-dark"
        >
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  const isBooking = type === "BOOKING";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* honeypot — visually hidden, off-screen */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        {...register("website")}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("name")} error={errors.name && t("name")}>
          <input {...register("name")} className={inputCls(!!errors.name)} />
        </Field>
        <Field label={t("email")} error={errors.email && t("email")}>
          <input type="email" {...register("email")} className={inputCls(!!errors.email)} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("phone")}>
          <input {...register("phone")} className={inputCls(false)} />
        </Field>
        <Field label={t("language")}>
          <select {...register("language")} className={inputCls(false)}>
            <option value="en">{t("languageEn")}</option>
            <option value="ja">{t("languageJa")}</option>
          </select>
        </Field>
      </div>

      {isBooking && (
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label={t("tour")}>
            <select {...register("tourSlug")} className={inputCls(false)} defaultValue={tourSlug}>
              <option value="">—</option>
              {tours.map((tour) => (
                <option key={tour.slug} value={tour.slug}>
                  {pick(tour.name, locale)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t("startDate")}>
            <input {...register("startDate")} placeholder="2026-09" className={inputCls(false)} />
          </Field>
          <Field label={t("groupSize")}>
            <input type="number" min={1} {...register("groupSize")} className={inputCls(false)} />
          </Field>
        </div>
      )}

      <Field label={t("message")} error={errors.message && t("message")}>
        <textarea rows={5} {...register("message")} className={inputCls(!!errors.message)} />
      </Field>

      {state === "error" && (
        <p className="flex items-center gap-2 rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay">
          <AlertCircle className="h-4 w-4" /> {t("errorBody")}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal px-7 py-3.5 text-base font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-teal-dark disabled:opacity-60 sm:w-auto"
      >
        {state === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
        {state === "submitting" ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | false;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-soft">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-clay">{error}</span>}
    </label>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-sand-50 px-4 py-2.5 text-sm outline-none transition-colors focus:border-teal",
    hasError ? "border-clay" : "border-sand-300",
  );
}
