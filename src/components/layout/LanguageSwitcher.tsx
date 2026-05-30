"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const labels: Record<string, string> = { en: "EN", ja: "日本語" };

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: string) {
    if (next === locale) return;
    // `pathname` from next-intl is locale-agnostic, so this preserves the current page.
    router.replace(pathname, { locale: next });
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-sand-300 bg-sand-50/80 p-0.5 text-xs font-medium backdrop-blur",
        className,
      )}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          onClick={() => switchTo(l)}
          aria-current={l === locale}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            l === locale ? "bg-teal text-white" : "text-muted hover:text-ink",
          )}
        >
          {labels[l] ?? l}
        </button>
      ))}
    </div>
  );
}
