import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Section({ id, eyebrow, title, description, href, linkLabel, children, muted = false }: {
  id?: string; eyebrow?: string; title: string; description?: string; href?: string; linkLabel?: string; children: React.ReactNode; muted?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={muted ? "bg-muted" : "bg-bg"}>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent">{eyebrow}</p>}
            <h2 id={id ? `${id}-title` : undefined} className="text-3xl font-bold tracking-tight sm:text-[2.125rem]">{title}</h2>
            {description && <p className="mt-3 text-[17px] text-fg-muted">{description}</p>}
          </div>
          {href && (
            <Link href={href} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-accent hover:text-accent-strong">
              {linkLabel ?? "View all"} <ArrowRight className="size-4" />
            </Link>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
