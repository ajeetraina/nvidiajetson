import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ValidationBadge } from "@/components/validation-badge";
import { getContainers } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jetson Container Hub: GPU containers that work on Jetson Thor",
  description: "GPU-accelerated Docker containers for NVIDIA Jetson with tested pull, run and Compose commands: CUDA 13, NGC PyTorch and local LLM runtimes, each with a validation status.",
  path: "/containers/",
});

export default function ContainersPage() {
  const items = getContainers().sort((a, b) => (a.data.verification.status === "hardware-verified" ? -1 : 1) - (b.data.verification.status === "hardware-verified" ? -1 : 1));
  return (
    <>
      <PageHeader title="Jetson Container Hub" description="Containers with exact image tags, GPU flags, storage needs and Compose examples. Verified entries were pulled and run on our Jetson AGX Thor; others are clearly marked." crumbs={[{ label: "Containers", href: "/containers/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <li key={c.slug}>
              <Link href={`/containers/${c.slug}/`} className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 hover:border-accent-ring">
                <div className="flex items-center justify-between gap-2"><span className="text-[11px] font-semibold uppercase tracking-wider text-fg-subtle">{c.data.category}</span><ValidationBadge status={c.data.verification.status} /></div>
                <h2 className="mt-3 font-semibold">{c.data.title}</h2>
                <code className="mt-2 block truncate font-mono text-xs text-fg-muted">{c.data.image}:{c.data.tag}</code>
                <p className="mt-2 flex-1 text-sm text-fg-muted">{c.data.description}</p>
                <p className="mt-3 text-xs text-fg-subtle">{c.data.architectures.join(" · ")}{c.data.size ? ` · ${c.data.size}` : ""}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-fg-muted">Learn the Docker fundamentals behind these images on <a className="text-accent hover:underline" href="https://collabnix.com/" target="_blank" rel="noopener">Collabnix</a>, and see <Link className="text-accent hover:underline" href="/commands/docker-run-gpus/">GPU access in Docker on Jetson</Link>.</p>
      </div>
    </>
  );
}
