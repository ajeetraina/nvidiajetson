import { BadgeCheck, XCircle, Clock } from "lucide-react";
import Link from "next/link";
import type { Evidence } from "@/lib/schemas";
import { CopyButton } from "./copy-button";
import { formatDate } from "@/lib/utils";
import { site } from "@/lib/site";

/** Renders real, sanitized output captured by scripts/thor/run.mjs. Never pass hand-written output here. */
export function EvidenceTerminal({ evidence, id, compact = false }: { evidence: Evidence; id: string; compact?: boolean }) {
  const out = [evidence.stdout.trimEnd(), evidence.stderr.trimEnd()].filter(Boolean).join("\n");
  const ok = evidence.status === "passed";
  const expectedFailure = ok && !evidence.expectExit.includes(0);
  return (
    <figure className="not-prose overflow-hidden rounded-lg border border-border bg-term-bg">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex gap-1" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <span className="truncate font-mono text-xs text-term-fg/60">{evidence.context.device}</span>
        </div>
        <CopyButton text={evidence.command} label="Copy command" />
      </div>
      <pre className="max-h-[28rem] overflow-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed text-term-fg">
        <code>
          <span className="select-none text-[#5bc286]">$ </span>
          <span className="text-white">{evidence.command}</span>
          {"\n"}
          {out}
        </code>
      </pre>
      {!compact && (
        <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/10 px-3 py-2 text-[11px] text-term-fg/60">
          <span className="inline-flex items-center gap-1">
            {ok ? <BadgeCheck className="size-3.5 text-[#5bc286]" /> : <XCircle className="size-3.5 text-[#ef7d74]" />}
            exit {evidence.exitCode}
            {expectedFailure && " (expected)"}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" /> {evidence.durationMs} ms
          </span>
          <span>
            JetPack {evidence.context.jetpackBase} · L4T {evidence.context.jetsonLinux.replace(/ \(release\), REVISION: /, ".")}
          </span>
          <span>Tested {formatDate(evidence.testedAt.slice(0, 10))}</span>
          <Link className="underline underline-offset-2 hover:text-term-fg" href={`${site.github}/blob/main/evidence/${id}.json`}>
            Raw evidence
          </Link>
        </figcaption>
      )}
    </figure>
  );
}
