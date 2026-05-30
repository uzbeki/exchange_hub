import { Reveal } from "./Reveal";

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-sand-200 pattern-stars">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sand-50 to-sand-100" />
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-32 sm:pt-36">
        <Reveal>
          <div className="flex items-center gap-2">
            <span className="h-px w-8 bg-teal" />
            <span className="h-1.5 w-1.5 rotate-45 bg-teal" />
          </div>
          <h1 className="mt-3 text-balance font-display text-4xl font-semibold sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-3 max-w-2xl text-pretty text-lg text-ink-soft">{subtitle}</p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
