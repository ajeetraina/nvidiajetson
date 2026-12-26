import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Verification } from "@/lib/schemas";
import { ValidationBadge, statusHint } from "./validation-badge";
import { formatDate } from "@/lib/utils";

export function VerificationPanel({ v, updated }: { v: Verification; updated: string }) {
  return (
    <aside className="rounded-lg border border-border bg-surface p-4 text-sm" aria-label="Validation details">
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fg-subtle">
        <ShieldCheck className="size-4" /> Validation
      </div>
      <div className="mt-3"><ValidationBadge status={v.status} size="md" /></div>
      <p className="mt-2 text-xs text-fg-muted">{statusHint(v.status)}</p>
      <dl className="mt-4 space-y-2 text-xs">
        {v.device && <Row k="Device" val={v.device} />}
        {v.jetpack && <Row k="JetPack" val={v.jetpack} />}
        {v.l4t && <Row k="Jetson Linux" val={v.l4t} />}
        {v.cuda && <Row k="CUDA" val={v.cuda} />}
        {v.tested && <Row k="Last tested" val={formatDate(v.tested)} />}
        <Row k="Last updated" val={formatDate(updated)} />
        <Row k="Evidence" val={v.evidence.length ? `${v.evidence.length} record${v.evidence.length > 1 ? "s" : ""}` : "None"} />
      </dl>
      {v.scope && <p className="mt-3 border-t border-border pt-3 text-xs text-fg-muted">{v.scope}</p>}
      <Link href="/about/verification/" className="mt-3 inline-block text-xs text-accent hover:underline">How we verify</Link>
    </aside>
  );
}

function Row({ k, val }: { k: string; val: string }) {
  return (
    <div className="flex justify-between gap-3">
      <dt className="text-fg-subtle">{k}</dt>
      <dd className="text-right text-fg">{val}</dd>
    </div>
  );
}
