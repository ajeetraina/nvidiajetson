"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FilterSelect, ClearFilters, readParams, writeParams } from "./filter-bar";

export type UseCase = { title: string; category: string; difficulty: string; devices: string[]; summary: string; blocks: [string, string][] };
const KEYS = ["category", "difficulty", "device"];

export function UseCaseExplorer({ items, limit }: { items: UseCase[]; limit?: number }) {
  const [f, setF] = useState<Record<string, string>>({ category: "", difficulty: "", device: "" });
  // Hydrate filters from the query string after mount: the server-rendered HTML must contain the
  // unfiltered list (crawlable), so this can't be lazy initial state.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (!limit) setF(readParams(KEYS)); }, [limit]);
  const update = (k: string, v: string) => setF((p) => { const n = { ...p, [k]: v }; if (!limit) writeParams(n); return n; });
  const u = (xs: string[]) => [...new Set(xs)].map((x) => ({ value: x, label: x }));
  const list = items.filter((i) => (!f.category || i.category === f.category) && (!f.difficulty || i.difficulty === f.difficulty) && (!f.device || i.devices.includes(f.device)));
  return (
    <div>
      <div className="mb-5 flex flex-wrap items-end gap-3">
        <FilterSelect label="Device" value={f.device} onChange={(v) => update("device", v)} options={u(items.flatMap((i) => i.devices)).map((o) => ({ ...o, label: `Jetson ${o.label}` }))} />
        <FilterSelect label="Difficulty" value={f.difficulty} onChange={(v) => update("difficulty", v)} options={u(["Beginner", "Intermediate", "Advanced"])} />
        <FilterSelect label="Category" value={f.category} onChange={(v) => update("category", v)} options={u(items.map((i) => i.category))} />
        <ClearFilters show={Object.values(f).some(Boolean)} onClear={() => { const e = { category: "", difficulty: "", device: "" }; setF(e); if (!limit) writeParams(e); }} />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {(limit ? list.slice(0, limit) : list).map((i) => (
          <li key={i.title} className="flex flex-col rounded-lg border border-border bg-surface p-4">
            <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-wider text-fg-subtle">
              <span>{i.category}</span>
              <span>{i.difficulty}</span>
            </div>
            <h3 className="mt-2 font-semibold">{i.title}</h3>
            <p className="mt-1 flex-1 text-sm text-fg-muted">{i.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-fg-subtle">Start with:</span>
              {i.blocks.map(([label, href]) => (
                <Link key={href} href={href} className="rounded border border-border px-1.5 py-0.5 text-fg-muted hover:border-accent-ring hover:text-fg">{label}</Link>
              ))}
            </div>
            <div className="mt-2 text-[11px] text-fg-subtle">Jetson {i.devices.join(" · ")}</div>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="py-10 text-center text-sm text-fg-muted">No use cases match.</p>}
    </div>
  );
}
