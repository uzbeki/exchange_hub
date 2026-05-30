import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/ui/PageHeader";
import { TalkConversation } from "@/components/talk/TalkConversation";

export default async function TalkPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("talk");

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <section className="mx-auto max-w-3xl px-5 py-12">
        <div className="h-[80vh] overflow-hidden rounded-3xl border border-sand-200 bg-sand-50 shadow-lift">
          <TalkConversation />
        </div>
      </section>
    </>
  );
}
