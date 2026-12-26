"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { ValidationBadge } from "./validation-badge";
import { FilterSearch, FilterSelect, ClearFilters, readParams, writeParams } from "./filter-bar";
import { statusLabel, type ValidationStatus } from "@/lib/schemas";
import { cn } from "@/lib/utils";

export type ModelRow = {
  slug: string;
  title: string;
  kind: string;
  frameworks: string[];
  sizes: string[];
  quantizations: string[];
  license: string;
  hasPage: boolean;
  ref: string;
  results: { device: string; jetpack: string; configuration: string; status: ValidationStatus; outcome?: string }[];
};

const KEYS = ["q", "device", "jetpack", "framework", "kind", "quant", "status"];
const outcomeStyle: Record<string, string> = { works: "text-accent", partial: "text-warn", fails: "text-danger" };

export function ModelDirectory({ rows, compact = false }: { rows: ModelRow[]; compact?: boolean }) {
  const [f, setF] = useState<Record<string, string>>(Object.fromEntries(KEYS.map((k) => [k, ""])));
  // Hydrate filters from the query string after mount: the server-rendered HTML must contain the
  // unfiltered list (crawlable), so this can't be lazy initial state.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (!compact) setF(readParams(KEYS)); }, [compact]);
  const update = (k: string, v: string) => setF((p) => { const n = { ...p, [k]: v }; if (!compact) writeParams(n); return n; });

  const opts = useMemo(() => {
    const u = (xs: string[]) => [...new Set(xs)].sort().map((x) => ({ value: x, label: x }));
    return {
      device: u(rows.flatMap((r) => r.results.map((x) => x.device))),
      jetpack: u(rows.flatMap((r) => r.results.map((x) => x.jetpack))),
      framework: u(rows.flatMap((r) => r.frameworks)),
      kind: u(rows.map((r) => r.kind)),
      quant: u(rows.flatMap((r) => r.quantizations)),
    };
  }, [rows]);

  const filtered = rows.filter((r) => {
    const q = f.q.toLowerCase();
    const res = r.results.filter((x) => (!f.device || x.device === f.device) && (!f.jetpack || x.jetpack === f.jetpack) && (!f.status || x.status === f.status));
    return (
      (!q || `${r.title} ${r.frameworks.join(" ")} ${r.kind}`.toLowerCase().includes(q)) &&
      (!f.framework || r.frameworks.includes(f.framework)) &&
      (!f.kind || r.kind === f.kind) &&
      (!f.quant || r.quantizations.includes(f.quant)) &&
      res.length > 0
    );
  });

  return (
    <div>
      {!compact && (
        <div className="mb-5 flex flex-wrap items-end gap-3">
          <FilterSearch value={f.q} onChange={(v) => update("q", v)} placeholder="Model, runtime or framework…" />
          <FilterSelect label="Device" value={f.device} onChange={(v) => update("device", v)} options={opts.device} />
          <FilterSelect label="JetPack" value={f.jetpack} onChange={(v) => update("jetpack", v)} options={opts.jetpack} />
          <FilterSelect label="Framework" value={f.framework} onChange={(v) => update("framework", v)} options={opts.framework} />
          <FilterSelect label="Type" value={f.kind} onChange={(v) => update("kind", v)} options={opts.kind} />
          <FilterSelect label="Quantization" value={f.quant} onChange={(v) => update("quant", v)} options={opts.quant} />
          <FilterSelect label="Validation" value={f.status} onChange={(v) => update("status", v)} options={(Object.keys(statusLabel) as ValidationStatus[]).map((s) => ({ value: s, label: statusLabel[s] }))} />
          <ClearFilters show={Object.values(f).some(Boolean)} onClear={() => { const e = Object.fromEntries(KEYS.map((k) => [k, ""])); setF(e); writeParams(e); }} />
        </div>
      )}
      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-fg-subtle">
              <th className="px-4 py-3 font-medium">Model / software</th>
              <th className="px-4 py-3 font-medium">Type</th>
              {!compact && <th className="px-4 py-3 font-medium">Planned sizes · quantization</th>}
              <th className="px-4 py-3 font-medium">Jetson AGX Thor · JetPack 7.0</th>
              {!compact && <th className="px-4 py-3 font-medium">License</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.slug} id={r.slug} className="border-b border-border last:border-0 target:bg-accent-soft">
                <td className="px-4 py-3 align-top">
                  {r.hasPage ? (
                    <Link href={`/models/${r.slug}/`} className="font-medium text-fg hover:text-accent">{r.title}</Link>
                  ) : (
                    <a href={r.ref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-fg hover:text-accent">
                      {r.title} <ExternalLink className="size-3 opacity-50" />
                    </a>
                  )}
                  <div className="mt-0.5 text-xs text-fg-subtle">{r.frameworks.join(" · ")}</div>
                </td>
                <td className="px-4 py-3 align-top text-fg-muted">{r.kind}</td>
                {!compact && (
                  <td className="px-4 py-3 align-top text-xs text-fg-muted">
                    {[r.sizes.join(", "), r.quantizations.join(", ")].filter(Boolean).join(" · ") || "—"}
                  </td>
                )}
                <td className="px-4 py-3 align-top">
                  <ul className="space-y-1.5">
                    {r.results.map((x, i) => (
                      <li key={i} className="flex flex-wrap items-center gap-2">
                        <ValidationBadge status={x.status} />
                        {x.outcome && <span className={cn("text-xs font-medium", outcomeStyle[x.outcome])}>{x.outcome === "works" ? "GPU works" : x.outcome === "fails" ? "No GPU" : "Partial"}</span>}
                        {x.status !== "not-yet-tested" && <span className="text-xs text-fg-muted">{x.configuration}</span>}
                      </li>
                    ))}
                  </ul>
                </td>
                {!compact && <td className="px-4 py-3 align-top text-xs text-fg-muted">{r.license}</td>}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="px-4 py-10 text-center text-sm text-fg-muted">No entries match these filters.</p>}
      </div>
    </div>
  );
}
