"use client";

import { useActionState } from "react";
import { useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { login, type LoginState } from "@/app/actions/admin";

export function LoginForm({ locale }: { locale: string }) {
  const t = useTranslations("admin");
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    login,
    null,
  );

  return (
    <div className="mx-auto max-w-sm rounded-3xl border border-sand-200 bg-sand-50 p-8 shadow-soft">
      <div className="grid h-12 w-12 place-items-center rounded-full bg-teal/10 text-teal">
        <Lock className="h-6 w-6" />
      </div>
      <h1 className="mt-4 font-display text-2xl font-semibold">{t("loginTitle")}</h1>

      <form action={formAction} className="mt-6 space-y-4">
        <input type="hidden" name="locale" value={locale} />
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink-soft">
            {t("password")}
          </span>
          <input
            type="password"
            name="password"
            required
            autoFocus
            className="w-full rounded-xl border border-sand-300 bg-sand-50 px-4 py-2.5 text-sm outline-none focus:border-teal"
          />
        </label>

        {state?.error && (
          <p className="text-sm text-clay">{t("wrongPassword")}</p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-full bg-teal px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-dark disabled:opacity-60"
        >
          {t("signIn")}
        </button>
      </form>
    </div>
  );
}
