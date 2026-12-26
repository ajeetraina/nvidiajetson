import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Entry } from "@/lib/content";
import type { DeviceFrontmatter } from "@/lib/schemas";
import { DeviceArt } from "./device-art";
import { cn } from "@/lib/utils";

export function DeviceCard({ device, verifiedCount }: { device: Entry<DeviceFrontmatter>; verifiedCount: number }) {
  const d = device.data;
  const legacy = d.lifecycle !== "current";
  const keySpecs = d.specs.filter((s) => /AI performance|GPU|Memory/.test(s.label)).slice(0, 3);
  return (
    <Link href={`/devices/${device.slug}/`} className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all hover:-translate-y-0.5 hover:border-accent-ring hover:shadow-[0_6px_20px_-8px_rgb(0_0_0/0.12)]">
      <div className={cn("relative border-b border-border", "bg-muted")}>
        <DeviceArt family={d.family} legacy={legacy} className="mx-auto w-4/5 px-2 pb-3 pt-8" />
        <span className={cn("absolute left-3 top-3 rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider", legacy ? "bg-border text-fg-muted" : "bg-accent-soft text-accent")}>
          {d.lifecycle === "current" ? "Current" : d.lifecycle === "legacy" ? "Legacy" : "End of life"}
        </span>
        {d.onHand && <span className="absolute right-3 top-3 rounded-md bg-fg px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-bg">In our lab</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] font-bold">{d.title}</h3>
        <dl className="mt-2 space-y-1 text-xs">
          {keySpecs.map((s) => (
            <div key={s.label} className="flex gap-2">
              <dt className="w-20 shrink-0 text-fg-subtle">{s.label.replace("AI performance", "AI perf")}</dt>
              <dd className="text-fg-muted">{s.value}</dd>
            </div>
          ))}
          <div className="flex gap-2">
            <dt className="w-20 shrink-0 text-fg-subtle">JetPack</dt>
            <dd className="text-fg-muted">{d.jetpack.join(", ")}</dd>
          </div>
        </dl>
        <p className="mt-3 line-clamp-1 text-xs text-fg-subtle">{d.useCases.join(" · ")}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-sm">
          <span className="text-xs text-fg-muted">{verifiedCount > 0 ? `${verifiedCount} hardware-verified guides` : "Documentation only"}</span>
          <span className="inline-flex items-center gap-1 font-medium text-accent">
            View <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function verifiedCountFor(deviceTitle: string, all: { verification: { status: string; device?: string } }[]) {
  return all.filter((x) => x.verification.status === "hardware-verified" && x.verification.device?.startsWith(deviceTitle)).length;
}
