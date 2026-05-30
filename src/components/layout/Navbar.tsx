"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X, MessageCircleHeart } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useTalk } from "@/components/talk/TalkProvider";

const navItems = [
  { href: "/about", key: "about" },
  { href: "/destinations", key: "destinations" },
  { href: "/tours", key: "tours" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const talk = useTalk();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-sand-200 bg-sand-50/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <Link href="/" className="group flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-teal text-white shadow-soft transition-transform group-hover:rotate-12">
            <span className="font-display text-lg leading-none">{site.brandName.charAt(0)}</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">{site.brandName}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-sand-200 hover:text-ink"
            >
              {t(item.key)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <button
            onClick={talk.open}
            className="hidden items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-sm font-medium text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-teal-dark hover:shadow-lift sm:inline-flex"
          >
            <MessageCircleHeart className="h-4 w-4" />
            {t("talk")}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("close") : t("menu")}
            className="grid h-10 w-10 place-items-center rounded-full border border-sand-300 bg-sand-50 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-sand-200 bg-sand-50 px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-ink-soft hover:bg-sand-200"
              >
                {t(item.key)}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between">
            <LanguageSwitcher />
            <button
              onClick={() => {
                setOpen(false);
                talk.open();
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-teal px-4 py-2 text-sm font-medium text-white"
            >
              <MessageCircleHeart className="h-4 w-4" />
              {t("talk")}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
