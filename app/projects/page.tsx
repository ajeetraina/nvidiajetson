import { PageHeader } from "@/components/page-header";
import { Github } from "@/components/icons";
import { projects } from "@/lib/views";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Open-source NVIDIA Jetson projects showcase",
  description: "Curated open-source projects for NVIDIA Jetson: container build systems, inference libraries, monitoring tools and robotics frameworks, with install pointers and device notes.",
  path: "/projects/",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Project Showcase" description="Open-source projects the Jetson community relies on. We list descriptions and install pointers only; we don't show stars or contributor counts, which go stale quickly. Visit each repository for current activity." crumbs={[{ label: "Projects", href: "/projects/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-2">
          {projects().map((p) => (
            <li key={p.repo} className="rounded-lg border border-border bg-surface p-5">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-lg font-semibold hover:text-accent"><Github className="size-5" />{p.name}</a>
              <p className="mt-2 text-sm text-fg-muted">{p.description}</p>
              <dl className="mt-3 space-y-1 text-xs">
                <div><dt className="inline text-fg-subtle">Devices: </dt><dd className="inline text-fg-muted">{p.devices}</dd></div>
                <div><dt className="inline text-fg-subtle">Install: </dt><dd className="inline font-mono text-fg-muted">{p.install}</dd></div>
              </dl>
              <a href={`${p.repo}/issues`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs text-accent hover:underline">Contribution opportunities →</a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-fg-muted">Maintain a Jetson project? <a className="text-accent hover:underline" href={`${site.github}/issues/new?title=Project:%20`} target="_blank" rel="noopener noreferrer">Suggest it for the showcase.</a></p>
      </div>
    </>
  );
}
