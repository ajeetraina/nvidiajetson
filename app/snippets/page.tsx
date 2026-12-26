import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ValidationBadge } from "@/components/validation-badge";
import { getSnippets } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jetson code snippets: tested Bash, Python and Compose",
  description: "Copy-ready NVIDIA Jetson code snippets for health checks, GPU containers, PyTorch CUDA checks and Docker Compose, each executed on a Jetson AGX Thor with output shown.",
  path: "/snippets/",
});

export default function SnippetsPage() {
  const items = getSnippets();
  return (
    <>
      <PageHeader title="Code Snippet Library" description="Small, focused snippets with dependencies, run instructions and the real output from our lab. Download or copy any snippet; source files live in the GitHub repository." crumbs={[{ label: "Snippets", href: "/snippets/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((s) => (
            <li key={s.slug}>
              <Link href={`/snippets/${s.slug}/`} className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 hover:border-accent-ring">
                <div className="flex items-center justify-between gap-2"><code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-fg-muted">{s.data.filename}</code><ValidationBadge status={s.data.verification.status} /></div>
                <h2 className="mt-3 font-semibold">{s.data.title}</h2>
                <p className="mt-1.5 text-sm text-fg-muted">{s.data.description}</p>
                <p className="mt-3 text-xs text-fg-subtle">{s.data.language} · {s.data.devices.join(", ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
