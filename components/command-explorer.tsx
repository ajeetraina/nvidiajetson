"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Terminal } from "lucide-react";
import { ValidationBadge } from "./validation-badge";
import { FilterSearch, FilterSelect, ClearFilters, readParams, writeParams } from "./filter-bar";
import { statusLabel, type ValidationStatus } from "@/lib/schemas";

export type CommandItem = {
  slug: string;
  title: string;
  description: string;
  command: string;
  category: string;
  status: ValidationStatus;
  devices: string[];
  jetpack: string[];
  sudo: boolean;
};

const KEYS = ["q", "category", "device", "jetpack", "status"];

export function CommandExplorer({ items, categories, devices, jetpacks }: { items: CommandItem[]; categories: string[]; devices: string[]; jetpacks: string[] }) {
  const [f, setF] = useState<Record<string, string>>({ q: "", category: "", device: "", jetpack: "", status: "" });
  // Hydrate filters from the query string after mount: the server-rendered HTML must contain the
  // unfiltered list (crawlable), so this can't be lazy initial state.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setF(readParams(KEYS)), []);
  const update = (k: string, v: string) =>
    setF((prev) => {
      const next = { ...prev, [k]: v };
      writeParams(next);
      return next;
    });

  const filtered = useMemo(() => {
    const q = f.q.toLowerCase().trim();
    return items.filter(
      (c) =>
        (!q || `${c.title} ${c.command} ${c.description} ${c.category}`.toLowerCase().includes(q)) &&
        (!f.category || c.category === f.category) &&
        (!f.device || c.devices.includes(f.device)) &&
        (!f.jetpack || c.jetpack.includes(f.jetpack)) &&
        (!f.status || c.status === f.status),
    );
  }, [items, f]);

  const grouped = useMemo(() => {
    const m = new Map<string, CommandItem[]>();
    for (const c of filtered) m.set(c.category, [...(m.get(c.category) ?? []), c]);
    return [...m.entries()].sort((a, b) => categories.indexOf(a[0]) - categories.indexOf(b[0]));
  }, [filtered, categories]);

  const active = Object.values(f).some(Boolean);
  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 border-b border-border bg-bg/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex flex-wrap items-end gap-3">
          <FilterSearch value={f.q} onChange={(v) => update("q", v)} placeholder="Filter by name, flag or purpose…" />
          <FilterSelect label="Category" value={f.category} onChange={(v) => update("category", v)} options={categories.map((c) => ({ value: c, label: c }))} />
          <FilterSelect label="Device" value={f.device} onChange={(v) => update("device", v)} options={devices.map((d) => ({ value: d, label: d }))} />
          <FilterSelect label="JetPack" value={f.jetpack} onChange={(v) => update("jetpack", v)} options={jetpacks.map((j) => ({ value: j, label: `JetPack ${j}` }))} />
          <FilterSelect
            label="Validation"
            value={f.status}
            onChange={(v) => update("status", v)}
            options={(Object.keys(statusLabel) as ValidationStatus[]).map((s) => ({ value: s, label: statusLabel[s] }))}
          />
          <ClearFilters show={active} onClear={() => { const e = Object.fromEntries(KEYS.map((k) => [k, ""])); setF(e); writeParams(e); }} />
        </div>
        <p className="mt-3 text-xs text-fg-subtle" aria-live="polite">
          {filtered.length} of {items.length} commands · {items.filter((i) => i.status === "hardware-verified").length} hardware verified on Jetson AGX Thor
        </p>
      </div>

      {grouped.length === 0 && <p className="py-16 text-center text-fg-muted">No commands match these filters.</p>}
      <div className="mt-8 space-y-10">
        {grouped.map(([cat, list]) => (
          <section key={cat} aria-labelledby={`cat-${cat}`}>
            <h2 id={`cat-${cat}`} className="mb-3 text-sm font-semibold uppercase tracking-wider text-fg-subtle">{cat}</h2>
            <ul className="grid gap-3 md:grid-cols-2">
              {list.map((c) => (
                <li key={c.slug}>
                  <Link href={`/commands/${c.slug}/`} className="group flex h-full flex-col rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent-ring">
                    <div className="flex items-start justify-between gap-3">
                      <code className="flex items-center gap-2 font-mono text-[14px] font-semibold text-fg">
                        <Terminal className="size-4 shrink-0 text-accent" aria-hidden />
                        {c.title}
                      </code>
                      <ValidationBadge status={c.status} />
                    </div>
                    <p className="mt-2 line-clamp-2 text-sm text-fg-muted">{c.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] text-fg-subtle">
                      <span>JetPack {c.jetpack.join(", ")}</span>
                      {c.sudo && <span className="rounded bg-warn-soft px-1.5 text-warn">sudo</span>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
