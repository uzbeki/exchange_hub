"use client";

import { useTransition } from "react";
import { updateInquiryStatus } from "@/app/actions/admin";
import { cn } from "@/lib/cn";

const STATUSES = ["NEW", "READ", "REPLIED", "ARCHIVED"] as const;

const tone: Record<string, string> = {
  NEW: "bg-teal/10 text-teal-dark border-teal/30",
  READ: "bg-sand-200 text-ink-soft border-sand-300",
  REPLIED: "bg-blue/10 text-blue border-blue/30",
  ARCHIVED: "bg-sand-200 text-muted border-sand-300",
};

export function StatusSelect({
  id,
  current,
  locale,
}: {
  id: string;
  current: string;
  locale: string;
}) {
  const [pending, startTransition] = useTransition();

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const status = e.target.value;
    const fd = new FormData();
    fd.set("id", id);
    fd.set("status", status);
    fd.set("locale", locale);
    startTransition(() => {
      updateInquiryStatus(fd);
    });
  }

  return (
    <select
      defaultValue={current}
      onChange={onChange}
      disabled={pending}
      className={cn(
        "rounded-full border px-2.5 py-1 text-xs font-medium outline-none",
        tone[current] ?? tone.READ,
      )}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
