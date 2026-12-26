import Link from "next/link";
import { Clock, Cpu } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ValidationBadge } from "@/components/validation-badge";
import { getLabs } from "@/lib/content";
import { learningPaths } from "@/lib/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jetson hands-on labs and learning paths",
  description: "Step-by-step NVIDIA Jetson labs run on real hardware, with objectives, prerequisites, expected output, verification steps and cleanup. Starting with Jetson Thor fundamentals.",
  path: "/labs/",
});

export default function LabsPage() {
  const labs = getLabs();
  return (
    <>
      <PageHeader title="Hands-on Labs" description="Labs marked Real hardware show output captured on our physical Jetson AGX Thor. Any future simulated labs will be clearly labelled as simulations." crumbs={[{ label: "Labs", href: "/labs/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {learningPaths().map((p) => {
            const inPath = labs.filter((l) => l.data.path === p.title);
            return (
              <section key={p.title} className="rounded-lg border border-border bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <span className="text-xs text-fg-subtle">{p.level} · {inPath.length ? `${inPath.length} lab${inPath.length > 1 ? "s" : ""}` : "In preparation"}</span>
                </div>
                <p className="mt-1 text-sm text-fg-muted">{p.description}</p>
                {inPath.length > 0 && (
                  <ol className="mt-4 space-y-2">
                    {inPath.map((l) => (
                      <li key={l.slug}>
                        <Link href={`/labs/${l.slug}/`} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-bg px-4 py-3 hover:border-accent-ring">
                          <span className="font-medium">{l.data.order}. {l.data.title}</span>
                          <span className="flex items-center gap-3 text-xs text-fg-subtle">
                            <span className="inline-flex items-center gap-1"><Clock className="size-3.5" />{l.data.duration}</span>
                            <span className="inline-flex items-center gap-1"><Cpu className="size-3.5" />{l.data.execution === "real-hardware" ? "Real hardware" : "Simulated"}</span>
                            <ValidationBadge status={l.data.verification.status} />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
