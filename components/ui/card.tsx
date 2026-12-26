import Link from "next/link";
import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-lg border border-border bg-surface", className)}>{children}</div>;
}

export function LinkCard({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-lg border border-border bg-surface transition-colors hover:border-accent-ring hover:bg-surface",
        className,
      )}
    >
      {children}
    </Link>
  );
}
