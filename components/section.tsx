import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Section({ id, eyebrow, title, description, href, linkLabel, children, muted = false }: {
  id?: string; eyebrow?: string; title: string; description?: string; href?: string; linkLabel?: string; children: React.ReactNode; muted?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={muted ? "border-y border-border bg-surface" : ""}>
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>}
            <h2 id={id ? `${id}-title` : undefined} className="text-2xl font-semibold tracking-tight">{title}</h2>
            {description && <p className="mt-2 text-[15px] text-fg-muted">{description}</p>}
          </div>
          {href && (
            <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-strong">
              {linkLabel ?? "View all"} <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
