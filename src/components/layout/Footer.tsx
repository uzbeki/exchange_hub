import { useTranslations } from "next-intl";
import { Mail, Send, MessageCircle, Instagram } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { PatternBand } from "@/components/illustrations/PatternBand";

const links = [
  { href: "/about", key: "about" },
  { href: "/destinations", key: "destinations" },
  { href: "/tours", key: "tours" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;

export function Footer() {
  const t = useTranslations();

  return (
    <footer className="relative mt-24 overflow-hidden bg-ink text-sand-100">
      <PatternBand className="text-teal/30" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-teal font-display text-lg text-white">
              {site.brandName.charAt(0)}
            </span>
            <span className="font-display text-xl">{site.brandName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sand-300">{t("footer.tagline")}</p>
          <p className="mt-2 text-sm text-sand-300/70">{t("footer.languages")}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-sand-300">
            {t("footer.explore")}
          </h4>
          <ul className="mt-4 space-y-2 text-sand-100/90">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline hover:text-white">
                  {t(`nav.${l.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-sand-300">
            {t("footer.contact")}
          </h4>
          <ul className="mt-4 space-y-3 text-sand-100/90">
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-teal" /> {site.email}
              </a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} className="inline-flex items-center gap-2 hover:text-white">
                <MessageCircle className="h-4 w-4 text-teal" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`https://t.me/${site.telegram}`} className="inline-flex items-center gap-2 hover:text-white">
                <Send className="h-4 w-4 text-teal" /> Telegram
              </a>
            </li>
            {site.instagram && (
              <li>
                <a
                  href={`https://instagram.com/${site.instagram}`}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-teal" /> Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-sand-300/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brandName}. {t("footer.rights")}
          </p>
          <p className="italic">{t("footer.placeholderNote")}</p>
        </div>
      </div>
    </footer>
  );
}
