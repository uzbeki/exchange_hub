import type { Locale } from "@/i18n/routing";
import type { Localized } from "@/content/types";

/** Resolve a `{ en, ja }` value for the active locale, falling back to English. */
export function pick<T>(value: Localized<T>, locale: string): T {
  return value[locale as Locale] ?? value.en;
}
