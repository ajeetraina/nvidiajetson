import { PageHeader } from "@/components/page-header";
import { ModelDirectory } from "@/components/model-directory";
import { modelRows } from "@/lib/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Does it run on Jetson? AI model compatibility directory",
  description: "Evidence-backed compatibility of AI models and frameworks on NVIDIA Jetson Thor: PyTorch, Ollama, llama.cpp, vLLM, Qwen, Llama, Whisper, YOLO, TensorRT, ROS 2 and more.",
  path: "/models/",
});

export default function ModelsPage() {
  const rows = modelRows();
  const tested = rows.filter((r) => r.results.some((x) => x.status !== "not-yet-tested")).length;
  return (
    <>
      <PageHeader title="Does it run on Jetson?" description={`A compatibility directory where every result links to evidence captured on hardware. ${tested} of ${rows.length} entries have results so far; the rest are honestly marked Not Yet Tested, with planned sizes and quantizations shown so you know what's coming.`} crumbs={[{ label: "AI Models", href: "/models/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ModelDirectory rows={rows} />
        <div className="mt-8 grid gap-4 text-sm text-fg-muted md:grid-cols-3">
          <p><strong className="text-fg">GPU works</strong> means the framework reported the Jetson GPU as available in our run. It isn't a performance claim; see Benchmarks for numbers.</p>
          <p><strong className="text-fg">No GPU</strong> means the configuration ran but without GPU acceleration (for example, a CPU-only wheel).</p>
          <p><strong className="text-fg">Licenses</strong> are summarised for orientation only. Always read the model card or license file before you deploy.</p>
        </div>
      </div>
    </>
  );
}
