import { BadgeCheck, BookOpenCheck, FlaskConical, CircleDashed, Archive } from "lucide-react";
import { statusLabel, type ValidationStatus } from "@/lib/schemas";
import { cn } from "@/lib/utils";

const styles: Record<ValidationStatus, { cls: string; Icon: typeof BadgeCheck; hint: string }> = {
  "hardware-verified": {
    cls: "border-accent-ring bg-accent-soft text-accent-strong dark:text-accent",
    Icon: BadgeCheck,
    hint: "Passed on the named physical device. Evidence is linked on the page.",
  },
  "documentation-verified": {
    cls: "border-info/30 bg-info-soft text-info",
    Icon: BookOpenCheck,
    hint: "Checked against official documentation. Not yet run on our hardware.",
  },
  experimental: { cls: "border-warn/30 bg-warn-soft text-warn", Icon: FlaskConical, hint: "Works with caveats or unstable results." },
  "not-yet-tested": {
    cls: "border-border-strong bg-muted text-fg-muted",
    Icon: CircleDashed,
    hint: "Documented but not validated. Treat as unverified.",
  },
  deprecated: { cls: "border-danger/30 bg-danger-soft text-danger", Icon: Archive, hint: "No longer applies to current releases." },
};

export function ValidationBadge({ status, size = "sm", className }: { status: ValidationStatus; size?: "sm" | "md"; className?: string }) {
  const { cls, Icon, hint } = styles[status];
  return (
    <span
      title={hint}
      className={cn(
        "inline-flex items-center gap-1 rounded-md border font-medium whitespace-nowrap",
        size === "sm" ? "px-1.5 py-0.5 text-[11px]" : "px-2 py-1 text-xs",
        cls,
        className,
      )}
    >
      <Icon className={size === "sm" ? "size-3" : "size-3.5"} aria-hidden />
      {statusLabel[status]}
    </span>
  );
}

export const statusHint = (s: ValidationStatus) => styles[s].hint;
