import { setRequestLocale, getTranslations } from "next-intl/server";
import { Mail, MessageCircle, Send } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { site } from "@/content/site";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl border border-sand-200 bg-sand-50 p-7 shadow-soft sm:p-9">
            <InquiryForm type="CONTACT" source="contact-page" />
          </div>

          <aside>
            <h2 className="font-display text-xl font-semibold">{t("orReach")}</h2>
            <ul className="mt-5 space-y-3">
              <ContactRow
                href={`mailto:${site.email}`}
                icon={<Mail className="h-5 w-5" />}
                label={site.email}
              />
              <ContactRow
                href={`https://wa.me/${site.whatsapp}`}
                icon={<MessageCircle className="h-5 w-5" />}
                label={`WhatsApp · ${site.phone}`}
              />
              <ContactRow
                href={`https://t.me/${site.telegram}`}
                icon={<Send className="h-5 w-5" />}
                label={`Telegram · @${site.telegram}`}
              />
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <li>
      <a
        href={href}
        className="flex items-center gap-3 rounded-2xl border border-sand-200 bg-sand-50 px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-teal hover:shadow-soft"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-teal/10 text-teal">
          {icon}
        </span>
        <span className="font-medium">{label}</span>
      </a>
    </li>
  );
}
