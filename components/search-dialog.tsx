"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type SearchDoc = { t: string; d: string; u: string; s: string; k: string; x?: string };

let indexPromise: Promise<SearchDoc[]> | null = null;
const loadIndex = () => (indexPromise ??= fetch("/search-index.json").then((r) => r.json()));

function score(doc: SearchDoc, terms: string[]) {
  const t = doc.t.toLowerCase(), d = doc.d.toLowerCase(), x = (doc.x ?? "").toLowerCase(), k = doc.k.toLowerCase();
  let s = 0;
  for (const term of terms) {
    if (t === term) s += 20;
    else if (t.startsWith(term)) s += 12;
    else if (t.includes(term)) s += 8;
    else if (k.includes(term)) s += 4;
    else if (d.includes(term)) s += 3;
    else if (x.includes(term)) s += 1;
    else return 0;
  }
  return s;
}

export function openSearch(q = "") {
  window.dispatchEvent(new CustomEvent("hub:search", { detail: q }));
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const show = useCallback((initial = "") => {
    setQ(initial);
    setActive(0);
    setOpen(true);
    loadIndex().then(setDocs).catch(() => setDocs([]));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show();
      } else if (e.key === "/" && !(e.target as HTMLElement)?.closest("input,textarea,[contenteditable]")) {
        e.preventDefault();
        show();
      }
    };
    const onOpen = (e: Event) => show((e as CustomEvent<string>).detail ?? "");
    window.addEventListener("keydown", onKey);
    window.addEventListener("hub:search", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("hub:search", onOpen);
    };
  }, [show]);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 10);
  }, [open]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return docs.filter((d) => d.k === "Command").slice(0, 8);
    return docs
      .map((d) => [d, score(d, terms)] as const)
      .filter(([, s]) => s > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 20)
      .map(([d]) => d);
  }, [q, docs]);

  const go = (doc?: SearchDoc) => {
    if (!doc) return;
    setOpen(false);
    router.push(doc.u);
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-[2px]" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the Jetson Developer Hub"
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-border bg-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 text-fg-subtle" aria-hidden />
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === "Enter") go(results[active]);
            }}
            placeholder="Search Jetson commands, AI models, tutorials or errors..."
            className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-fg-subtle"
            aria-label="Search query"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
          />
          <button onClick={() => setOpen(false)} className="rounded p-1 text-fg-subtle hover:text-fg" aria-label="Close search">
            <X className="size-4" />
          </button>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-8 text-center text-sm text-fg-muted">
              {docs.length ? <>No results for “{q}”. Try a command name like <code className="font-mono">tegrastats</code>.</> : "Loading index…"}
            </li>
          )}
          {!q && results.length > 0 && <li className="px-3 pb-1 pt-2 text-xs font-medium text-fg-subtle">Popular commands</li>}
          {results.map((r, i) => (
            <li key={r.u} role="option" aria-selected={i === active}>
              <button
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r)}
                className={cn("flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left", i === active && "bg-muted")}
              >
                <span className="mt-0.5 w-24 shrink-0 text-[11px] font-medium uppercase tracking-wide text-fg-subtle">{r.k}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{r.t}</span>
                  <span className="block truncate text-xs text-fg-muted">{r.d}</span>
                </span>
                {r.s === "hardware-verified" && <span className="mt-0.5 shrink-0 rounded bg-accent-soft px-1.5 text-[10px] font-medium text-accent">HW verified</span>}
                {i === active && <CornerDownLeft className="mt-1 size-3.5 shrink-0 text-fg-subtle" />}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[11px] text-fg-subtle">
          <span>↑↓ to navigate · Enter to open · Esc to close</span>
          <span>{docs.length} pages indexed</span>
        </div>
      </div>
    </div>
  );
}

export function SearchTrigger({ className, large = false }: { className?: string; large?: boolean }) {
  return (
    <button
      type="button"
      onClick={() => openSearch()}
      className={cn(
        "flex items-center gap-2 rounded-md border border-border bg-surface text-left text-fg-subtle transition-colors hover:border-border-strong",
        large ? "h-14 w-full px-4 text-[15px] shadow-sm" : "h-9 w-full px-3 text-sm",
        className,
      )}
      aria-label="Open search"
    >
      <Search className={large ? "size-5" : "size-4"} aria-hidden />
      <span className="flex-1 truncate">{large ? "Search Jetson commands, AI models, tutorials or errors..." : "Search…"}</span>
      <kbd className="hidden rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-fg-muted sm:inline">⌘K</kbd>
    </button>
  );
}

export function SearchChip({ q }: { q: string }) {
  return (
    <button
      type="button"
      onClick={() => openSearch(q)}
      className="rounded-full border border-border bg-surface px-3 py-1 text-[13px] text-fg-muted transition-colors hover:border-accent-ring hover:text-fg"
    >
      {q}
    </button>
  );
}
