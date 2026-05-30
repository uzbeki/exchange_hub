import { setRequestLocale, getTranslations } from "next-intl/server";
import { Inbox, HelpCircle, LogOut } from "lucide-react";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/session";
import { logout } from "@/app/actions/admin";
import { LoginForm } from "@/components/admin/LoginForm";
import { StatusSelect } from "@/components/admin/StatusSelect";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("admin");

  if (!(await isAdmin())) {
    return <LoginForm locale={locale} />;
  }

  const [inquiries, unmatched] = await Promise.all([
    prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 200 }),
    prisma.unmatchedQuestion.findMany({
      orderBy: [{ count: "desc" }, { createdAt: "desc" }],
      take: 100,
    }),
  ]);

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="inline-flex items-center gap-2 font-display text-2xl font-semibold">
          <Inbox className="h-6 w-6 text-teal" /> {t("inboxTitle")}
          <span className="rounded-full bg-sand-200 px-2.5 py-0.5 text-sm text-ink-soft">
            {inquiries.length}
          </span>
        </h1>
        <form action={logout}>
          <input type="hidden" name="locale" value={locale} />
          <button className="inline-flex items-center gap-1.5 rounded-full border border-sand-300 px-4 py-2 text-sm text-ink-soft hover:text-ink">
            <LogOut className="h-4 w-4" /> {t("signOut")}
          </button>
        </form>
      </div>

      {/* Inquiries */}
      <div className="overflow-hidden rounded-2xl border border-sand-200 bg-sand-50 shadow-soft">
        {inquiries.length === 0 ? (
          <p className="p-8 text-center text-muted">{t("empty")}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-sand-200 bg-sand-100 text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">{t("type")}</th>
                  <th className="px-4 py-3">{t("name")}</th>
                  <th className="px-4 py-3">{t("message")}</th>
                  <th className="px-4 py-3">{t("status")}</th>
                  <th className="px-4 py-3">{t("received")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand-200">
                {inquiries.map((q) => (
                  <tr key={q.id} className="align-top hover:bg-sand-100/60">
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="rounded-full bg-sand-200 px-2 py-0.5 text-xs font-medium">
                        {q.type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{q.name}</div>
                      <a href={`mailto:${q.email}`} className="text-xs text-teal-dark hover:underline">
                        {q.email}
                      </a>
                      {q.tourSlug && (
                        <div className="text-xs text-muted">tour: {q.tourSlug}</div>
                      )}
                    </td>
                    <td className="max-w-xs px-4 py-3 text-ink-soft">
                      <p className="line-clamp-3">{q.message}</p>
                    </td>
                    <td className="px-4 py-3">
                      <StatusSelect id={q.id} current={q.status} locale={locale} />
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-muted">
                      {q.createdAt.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Unmatched questions */}
      <div>
        <h2 className="inline-flex items-center gap-2 font-display text-xl font-semibold">
          <HelpCircle className="h-5 w-5 text-gold" /> {t("unmatchedTitle")}
        </h2>
        <p className="mt-1 text-sm text-muted">{t("unmatchedHint")}</p>

        <div className="mt-4 rounded-2xl border border-sand-200 bg-sand-50 p-2 shadow-soft">
          {unmatched.length === 0 ? (
            <p className="p-6 text-center text-muted">{t("empty")}</p>
          ) : (
            <ul className="divide-y divide-sand-200">
              {unmatched.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="text-ink-soft">“{u.text}”</span>
                  <span className="shrink-0 rounded-full bg-gold/10 px-2.5 py-0.5 text-xs font-medium text-gold">
                    ×{u.count} · {u.locale}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
