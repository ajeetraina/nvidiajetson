import { PageHeader } from "@/components/page-header";
import { UseCaseExplorer } from "@/components/use-case-explorer";
import { useCases } from "@/lib/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "What can you build with NVIDIA Jetson? Edge AI use cases",
  description: "Edge AI use cases for NVIDIA Jetson, from local AI assistants and agents to humanoid robots, AMRs, surveillance, agriculture and edge RAG, filterable by device and difficulty.",
  path: "/use-cases/",
});

export default function UseCasesPage() {
  return (
    <>
      <PageHeader title="Use Case Explorer" description="Practical applications mapped to the commands, models and containers you'll need. Building blocks link to pages with validation status, so you can see what's proven on hardware and what isn't yet." crumbs={[{ label: "Use Cases", href: "/use-cases/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <UseCaseExplorer items={useCases()} />
      </div>
    </>
  );
}
