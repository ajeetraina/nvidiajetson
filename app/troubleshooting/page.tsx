import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { ValidationBadge } from "@/components/validation-badge";
import { getTroubleshooting } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jetson troubleshooting: real errors and tested fixes",
  description: "Searchable NVIDIA Jetson error database: CUDA not available, nvcc not found, Docker CDI GPU errors and Orin images on Thor. Diagnostics and fixes tested on real hardware.",
  path: "/troubleshooting/",
});

export default function TroubleshootingPage() {
  const items = getTroubleshooting();
  return (
    <>
      <PageHeader title="Troubleshooting Center" description="Each guide starts from the exact error message, lists the affected versions, and separates fixes we've tested on hardware from fixes that are documentation-only. Press ⌘K and paste your error to search." crumbs={[{ label: "Troubleshooting", href: "/troubleshooting/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ul className="space-y-3">
          {items.map((t) => (
            <li key={t.slug}>
              <Link href={`/troubleshooting/${t.slug}/`} className="block rounded-lg border border-border bg-surface p-5 hover:border-accent-ring">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h2 className="font-semibold">{t.data.title}</h2>
                  <ValidationBadge status={t.data.verification.status} />
                </div>
                <code className="mt-2 block truncate font-mono text-xs text-danger">{t.data.error}</code>
                <p className="mt-2 text-sm text-fg-muted">{t.data.description}</p>
                <p className="mt-2 text-xs text-fg-subtle">Affects: {t.data.affected.join(", ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
