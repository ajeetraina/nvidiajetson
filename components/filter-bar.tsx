"use client";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function FilterSelect({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] font-medium uppercase tracking-wider text-fg-subtle">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn("h-9 rounded-md border border-border bg-surface px-2.5 text-sm text-fg outline-none focus:border-accent-ring", value && "border-accent-ring")}
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </label>
  );
}

export function FilterSearch({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative flex flex-1 flex-col gap-1">
      <span className="text-[11px] font-medium uppercase tracking-wider text-fg-subtle">Search</span>
      <Search className="pointer-events-none absolute bottom-2.5 left-2.5 size-4 text-fg-subtle" aria-hidden />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full rounded-md border border-border bg-surface pl-8 pr-3 text-sm outline-none placeholder:text-fg-subtle focus:border-accent-ring"
      />
    </label>
  );
}

export function ClearFilters({ show, onClear }: { show: boolean; onClear: () => void }) {
  if (!show) return null;
  return (
    <button onClick={onClear} className="inline-flex h-9 items-center gap-1 self-end rounded-md px-2 text-sm text-fg-muted hover:bg-muted hover:text-fg">
      <X className="size-4" /> Clear
    </button>
  );
}

/** Reads/writes filter state in the query string without creating indexable URLs (pages set canonical to the bare path). */
export function readParams(keys: string[]): Record<string, string> {
  if (typeof window === "undefined") return Object.fromEntries(keys.map((k) => [k, ""]));
  const p = new URLSearchParams(window.location.search);
  return Object.fromEntries(keys.map((k) => [k, p.get(k) ?? ""]));
}
export function writeParams(state: Record<string, string>) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(state)) if (v) p.set(k, v);
  const qs = p.toString();
  window.history.replaceState(null, "", qs ? `?${qs}${window.location.hash}` : window.location.pathname + window.location.hash);
}
