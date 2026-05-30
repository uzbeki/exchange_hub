import { setRequestLocale } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TalkProvider } from "@/components/talk/TalkProvider";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <TalkProvider>
      <Navbar />
      <main className="min-h-dvh">{children}</main>
      <Footer />
    </TalkProvider>
  );
}
