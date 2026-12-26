import { PageHeader } from "@/components/page-header";
import { CommandExplorer } from "@/components/command-explorer";
import { commandItems, commandFacets } from "@/lib/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jetson Command Explorer: tested commands with real output",
  description: "Searchable NVIDIA Jetson command reference: tegrastats, nvidia-smi, nvpmodel, Docker GPU flags and more, with real Jetson AGX Thor output and validation status.",
  path: "/commands/",
});

export default function CommandsPage() {
  const items = commandItems();
  const facets = commandFacets(items);
  return (
    <>
      <PageHeader
        title="Jetson Command Explorer"
        description="Every command has its own page with syntax, options, examples, common errors and safety notes. Commands marked Hardware Verified show output captured on our physical Jetson AGX Thor; the rest are clearly labelled."
        crumbs={[{ label: "Commands", href: "/commands/" }]}
      />
      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <CommandExplorer items={items} {...facets} />
      </div>
    </>
  );
}
