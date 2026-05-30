import { Reveal } from "./Reveal";
import { cn } from "@/lib/cn";

export function SectionHeading({
  title,
  subtitle,
  align = "left",
  className,
}: {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <div className="flex items-center gap-2" style={{ justifyContent: align === "center" ? "center" : "flex-start" }}>
        <span className="h-px w-8 bg-teal" />
        <span className="h-1.5 w-1.5 rotate-45 bg-teal" />
        <span className="h-px w-8 bg-teal" />
      </div>
      <h2 className="mt-3 text-balance font-display text-3xl font-semibold sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-pretty text-ink-soft">{subtitle}</p>}
    </Reveal>
  );
}
