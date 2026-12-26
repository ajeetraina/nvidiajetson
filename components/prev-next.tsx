import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type L = { href: string; title: string } | undefined;
export function PrevNext({ prev, next }: { prev: L; next: L }) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="Article navigation" className="mt-10 grid gap-3 sm:grid-cols-2">
      {prev ? (
        <Link href={prev.href} className="rounded-lg border border-border bg-surface p-4 hover:border-accent-ring">
          <span className="flex items-center gap-1 text-xs text-fg-subtle"><ArrowLeft className="size-3.5" /> Previous</span>
          <span className="mt-1 block font-medium">{prev.title}</span>
        </Link>
      ) : <span />}
      {next && (
        <Link href={next.href} className="rounded-lg border border-border bg-surface p-4 text-right hover:border-accent-ring">
          <span className="flex items-center justify-end gap-1 text-xs text-fg-subtle">Next <ArrowRight className="size-3.5" /></span>
          <span className="mt-1 block font-medium">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}
