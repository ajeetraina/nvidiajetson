import { getCommands, getDevices, getModels, getContainers, getSnippets, getTroubleshooting, getLabs } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const docs = [
    ...getCommands().map((c) => ({ t: c.data.title, d: c.data.description, u: `/commands/${c.slug}/`, s: c.data.verification.status, k: "Command", x: `${c.data.command} ${c.data.category} ${c.data.options.map((o) => o.flag).join(" ")} ${c.data.errors.map((e) => e.error).join(" ")}` })),
    ...getDevices().map((d) => ({ t: d.data.title, d: d.data.description, u: `/devices/${d.slug}/`, s: d.data.verification.status, k: "Device", x: d.data.specs.map((s) => s.value).join(" ") })),
    ...getModels().map((m) => ({ t: m.data.title, d: m.data.description, u: m.body.trim() ? `/models/${m.slug}/` : `/models/#${m.slug}`, s: m.data.verification.status, k: "AI model", x: m.data.frameworks.join(" ") })),
    ...getContainers().map((c) => ({ t: c.data.title, d: c.data.description, u: `/containers/${c.slug}/`, s: c.data.verification.status, k: "Container", x: `${c.data.image}:${c.data.tag} docker` })),
    ...getSnippets().map((s) => ({ t: s.data.title, d: s.data.description, u: `/snippets/${s.slug}/`, s: s.data.verification.status, k: "Snippet", x: s.data.language })),
    ...getTroubleshooting().map((t) => ({ t: t.data.title, d: t.data.description, u: `/troubleshooting/${t.slug}/`, s: t.data.verification.status, k: "Troubleshooting", x: `${t.data.error} ${t.data.causes.join(" ")}` })),
    ...getLabs().map((l) => ({ t: l.data.title, d: l.data.description, u: `/labs/${l.slug}/`, s: l.data.verification.status, k: "Lab", x: l.data.objectives.join(" ") })),
    { t: "Benchmark methodology", d: "How Jetson Thor benchmarks are run and reported.", u: "/benchmarks/", s: "documentation-verified", k: "Page", x: "tokens per second latency power" },
    { t: "Jetson cheat sheet", d: "Every command on one page.", u: "/cheat-sheet/", s: "documentation-verified", k: "Page", x: "commands reference" },
    { t: "Use cases", d: "What you can build with Jetson.", u: "/use-cases/", s: "documentation-verified", k: "Page", x: "robotics agents rag vision speech" },
  ];
  return Response.json(docs);
}
