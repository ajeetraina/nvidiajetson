import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { EvidenceTerminal } from "@/components/terminal";
import { requireEvidence } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// No inference results are published yet. The page carries methodology, so it is useful, but stays noindex until real results exist.
export const metadata = pageMetadata({
  title: "Jetson Thor Benchmark Lab: methodology",
  description: "How we benchmark local LLMs and vision models on Jetson AGX Thor: fixed versions, quantization, context, concurrency, warm-up, power mode and evidence. Results pending.",
  path: "/benchmarks/",
  noindex: true,
});

const metrics = ["Tokens per second (generation)", "Time to first token", "End-to-end inference latency (p50/p95)", "GPU utilization (nvidia-smi)", "Memory consumption (unified RAM)", "CPU utilization", "Power: VIN, VDD_GPU, VDD_CPU_SOC_MSS (tegrastats average)", "Thermals: tj, gpu, cpu (peak and steady state)"];
const controls = [
  ["Model", "Exact repository and revision or digest"],
  ["Quantization", "Format and scheme, for example GGUF Q4_K_M or FP8"],
  ["Input", "Fixed prompt set or image set, stored in the repo"],
  ["Context length", "Prompt tokens and max new tokens, both stated"],
  ["Concurrency", "Number of parallel requests"],
  ["Warm-up", "Runs discarded before measurement"],
  ["Repetitions", "At least 5 measured runs; report median and spread"],
  ["Device state", "nvpmodel mode, jetson_clocks on or off, ambient conditions noted"],
  ["Software", "JetPack, L4T, CUDA, container image digest and runtime version"],
];

export default function BenchmarksPage() {
  return (
    <>
      <PageHeader title="Jetson Thor Benchmark Lab" description="We publish benchmarks only when they come from real runs with full methodology. None have been published yet, so there are no charts on this page. Below is exactly how results will be produced and what they'll contain." crumbs={[{ label: "Benchmarks", href: "/benchmarks/" }]} />
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
        <section className="rounded-lg border border-dashed border-border-strong bg-surface p-6">
          <h2 className="text-lg font-semibold">Status: no published results</h2>
          <p className="mt-2 text-sm text-fg-muted">The first runs planned are lightweight local LLMs (small Qwen and Llama models via llama.cpp and Ollama) and YOLO inference in the NGC PyTorch container, all on Jetson AGX Thor at JetPack 7.0. Follow the <Link className="text-accent hover:underline" href="/models/">compatibility directory</Link> for progress.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">What we'll measure</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">{metrics.map((m) => <li key={m} className="rounded-md border border-border bg-surface px-3 py-2 text-sm">{m}</li>)}</ul>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Controls recorded with every result</h2>
          <table className="mt-4 w-full text-sm"><tbody>{controls.map(([k, v]) => <tr key={k} className="border-b border-border"><td className="w-40 py-2 pr-4 font-medium">{k}</td><td className="py-2 text-fg-muted">{v}</td></tr>)}</tbody></table>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Idle reference sample</h2>
          <p className="mt-2 text-sm text-fg-muted">To show what raw telemetry looks like, here is a real idle sample. It isn't a benchmark.</p>
          <div className="mt-4"><EvidenceTerminal id="jetson-agx-thor/2026-12-26/tegrastats" evidence={requireEvidence("jetson-agx-thor/2026-12-26/tegrastats")} /></div>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Submit your own results</h2>
          <p className="mt-2 text-sm text-fg-muted">Community results are welcome if they include every control above. Open an issue on GitHub with your raw logs. Results from other devices are shown separately and labelled with their source.</p>
        </section>
      </div>
    </>
  );
}
