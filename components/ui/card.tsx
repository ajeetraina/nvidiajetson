import Link from "next/link";
import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-xl border border-border bg-surface", className)}>{children}</div>;
}

export function LinkCard({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-xl border border-border bg-surface transition-all hover:-translate-y-0.5 hover:border-accent-ring hover:shadow-[0_6px_20px_-8px_rgb(0_0_0/0.12)]",
        className,
      )}
    >
      {children}
    </Link>
  );
}
