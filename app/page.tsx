import Link from "next/link";
import { Terminal, Code2, Container, Cpu, Gauge, BookOpen, LifeBuoy, FlaskConical, Bot, Cog, FileText, FolderGit2, ArrowRight, Users, Rss, Bug, BarChart3, Send } from "lucide-react";
import { Github } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { SearchTrigger, SearchChip } from "@/components/search-dialog";
import { DeviceArt } from "@/components/device-art";
import { EvidenceTerminal } from "@/components/terminal";
import { ValidationBadge } from "@/components/validation-badge";
import { DeviceCard, verifiedCountFor } from "@/components/device-card";
import { Section } from "@/components/section";
import { UseCaseExplorer } from "@/components/use-case-explorer";
import { ModelDirectory } from "@/components/model-directory";
import { getCommands, getDevices, getSnippets, getTroubleshooting, getLabs, getContainers, requireEvidence } from "@/lib/content";
import { commandOfTheDay, latestVerified } from "@/lib/home";
import { modelRows, useCases, projects } from "@/lib/views";
import { site } from "@/lib/site";
import { formatDate } from "@/lib/utils";

const toolkit = [
  { title: "Command Explorer", desc: "Searchable reference with real output", href: "/commands/", Icon: Terminal },
  { title: "Code Snippet Library", desc: "Copy-ready, tested scripts", href: "/snippets/", Icon: Code2 },
  { title: "Docker Container Hub", desc: "GPU containers that work on Jetson", href: "/containers/", Icon: Container },
  { title: "AI Model Compatibility", desc: "Does it run on Jetson?", href: "/models/", Icon: Cpu },
  { title: "Benchmark Explorer", desc: "Reproducible methodology first", href: "/benchmarks/", Icon: Gauge },
  { title: "JetPack Guides", desc: "Versions, layers and upgrades", href: "/commands/?category=JetPack", Icon: BookOpen },
  { title: "Troubleshooting Center", desc: "Real errors, tested fixes", href: "/troubleshooting/", Icon: LifeBuoy },
  { title: "Hands-on Labs", desc: "Step-by-step on real hardware", href: "/labs/", Icon: FlaskConical },
  { title: "AI Agent Hub", desc: "Local agents and MCP", href: "/models/?kind=Agents", Icon: Bot },
  { title: "Robotics Hub", desc: "ROS 2, Isaac ROS, AMRs", href: "/use-cases/?category=Robotics", Icon: Cog },
  { title: "Jetson Cheat Sheet", desc: "Every verified command, one page", href: "/cheat-sheet/", Icon: FileText },
  { title: "Project Showcase", desc: "Open-source Jetson projects", href: "/projects/", Icon: FolderGit2 },
];

export default function Home() {
  const devices = getDevices();
  const commands = getCommands();
  const cotd = commandOfTheDay();
  const cotdEvidenceId = cotd.data.examples.find((e) => e.evidence)?.evidence;
  const heroEvidence = requireEvidence("jetson-agx-thor/2026-12-26/nvidia-smi-list");
  const tegra = requireEvidence("jetson-agx-thor/2026-12-26/tegrastats");
  const all = [...commands, ...getSnippets(), ...getTroubleshooting(), ...getLabs(), ...getContainers()].map((e) => e.data);
  const hvCount = all.filter((x) => x.verification.status === "hardware-verified").length;
  const latest = latestVerified(6);

  // Parse the real idle sample for the benchmark-lab baseline card (first tegrastats line).
  const line = tegra.stdout.split("\n")[0];
  const grab = (re: RegExp) => line.match(re)?.[1];
  const baseline = [
    { label: "Module input (VIN)", value: `${(Number(grab(/VIN (\d+)mW/)) / 1000).toFixed(1)} W` },
    { label: "GPU rail", value: `${(Number(grab(/VDD_GPU (\d+)mW/)) / 1000).toFixed(1)} W` },
    { label: "CPU/SoC rail", value: `${(Number(grab(/VDD_CPU_SOC_MSS (\d+)mW/)) / 1000).toFixed(1)} W` },
    { label: "Junction temp", value: `${Number(grab(/tj@([\d.]+)C/)).toFixed(1)} °C` },
    { label: "RAM in use", value: `${(Number(grab(/RAM (\d+)\//)) / 1024).toFixed(1)} GB` },
  ];

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] opacity-40 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-bg px-3 py-1 text-xs text-fg-muted">
              <span className="size-1.5 rounded-full bg-accent" /> {hvCount} pages hardware-verified on a physical Jetson AGX Thor
            </p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">Build. Deploy. Accelerate.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
              Your independent developer hub for NVIDIA Jetson, Edge AI, robotics and accelerated computing.
            </p>
            <p className="mt-2 max-w-xl text-[15px] text-fg-muted">
              Explore hardware-verified tutorials, commands, containers, AI models and real-world projects.
            </p>
            <div className="mt-7 max-w-xl">
              <SearchTrigger large />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-fg-subtle">Try:</span>
                {["Jetson Thor", "Ollama", "CUDA", "Docker", "TensorRT", "ROS 2"].map((q) => <SearchChip key={q} q={q} />)}
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/devices/" size="lg">Explore Jetson <ArrowRight /></ButtonLink>
              <ButtonLink href="/commands/" size="lg" variant="secondary"><Terminal /> Browse Commands</ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-xl border border-border bg-bg p-3">
              <DeviceArt family="Thor" />
            </div>
            <div className="-mt-10 ml-6 mr-0 sm:ml-12">
              <EvidenceTerminal id="jetson-agx-thor/2026-12-26/nvidia-smi-list" evidence={heroEvidence} compact />
              <p className="mt-2 text-right text-[11px] text-fg-subtle">Real output from our lab device. Illustration is schematic.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Devices */}
      <Section id="devices" eyebrow="Explore by device" title="Pick your Jetson" description="Specifications checked against NVIDIA's published sources. Current and legacy modules are clearly separated." href="/devices/" linkLabel="All devices">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {devices.map((d) => (
            <DeviceCard key={d.slug} device={d} verifiedCount={verifiedCountFor(d.data.title, all)} />
          ))}
        </div>
      </Section>

      {/* 3. Toolkit */}
      <Section id="toolkit" eyebrow="Developer toolkit" title="Everything in one place" muted>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.map(({ title, desc, href, Icon }) => (
            <Link key={title} href={href} className="group flex items-start gap-3 rounded-lg border border-border bg-bg p-4 transition-colors hover:border-accent-ring">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"><Icon className="size-[18px]" /></span>
              <span>
                <span className="block text-sm font-semibold">{title}</span>
                <span className="block text-xs text-fg-muted">{desc}</span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 4 + 5. Use cases and command of the day */}
      <Section id="build" eyebrow="What can you build?" title="Real-world Edge AI applications" description="Filter by device, difficulty and category. Each use case links to the commands, models and containers you'll need." href="/use-cases/" linkLabel="All use cases">
        <UseCaseExplorer items={useCases()} limit={6} />
      </Section>

      <Section id="command-of-the-day" eyebrow="Command of the day" title={cotd.data.title} muted href={`/commands/${cotd.slug}/`} linkLabel="Full documentation">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-[15px] leading-relaxed text-fg-muted">{cotd.data.description}</p>
            <dl className="mt-5 space-y-3 text-sm">
              <div><dt className="text-xs font-medium uppercase tracking-wider text-fg-subtle">Validation</dt><dd className="mt-1"><ValidationBadge status={cotd.data.verification.status} size="md" /></dd></div>
              <div><dt className="text-xs font-medium uppercase tracking-wider text-fg-subtle">Works on</dt><dd className="mt-1 text-fg-muted">{cotd.data.devices.join(", ")}</dd></div>
              <div><dt className="text-xs font-medium uppercase tracking-wider text-fg-subtle">Safety</dt><dd className="mt-1 text-fg-muted">{cotd.data.safety}</dd></div>
            </dl>
          </div>
          {cotdEvidenceId && <EvidenceTerminal id={cotdEvidenceId} evidence={requireEvidence(cotdEvidenceId)} />}
        </div>
      </Section>

      {/* 6. Model compatibility */}
      <Section id="compatibility" eyebrow="Does it run on Jetson?" title="AI model & software compatibility" description="Results appear only when backed by evidence. Everything else is marked Not Yet Tested." href="/models/" linkLabel="Full directory and filters">
        <ModelDirectory rows={modelRows().slice(0, 7)} compact />
      </Section>

      {/* 7. Benchmark lab */}
      <Section id="benchmarks" eyebrow="Jetson Thor Benchmark Lab" title="Measured, not marketed" muted href="/benchmarks/" linkLabel="Methodology">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-lg border border-border bg-bg p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Idle baseline: Jetson AGX Thor, 120W mode</h3>
              <ValidationBadge status="hardware-verified" />
            </div>
            <p className="mt-1 text-xs text-fg-subtle">Single tegrastats sample, {formatDate(tegra.testedAt.slice(0, 10))}, JetPack {tegra.context.jetpackBase}. Not a performance benchmark.</p>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {baseline.map((b) => (
                <div key={b.label} className="rounded-md border border-border bg-surface p-3">
                  <dt className="text-[11px] text-fg-subtle">{b.label}</dt>
                  <dd className="mt-1 font-mono text-lg font-semibold">{b.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-lg border border-dashed border-border-strong p-5">
            <BarChart3 className="size-5 text-fg-subtle" />
            <h3 className="mt-3 font-semibold">No inference benchmarks published yet</h3>
            <p className="mt-2 text-sm text-fg-muted">
              Tokens per second, time to first token, latency, power and thermals will appear here once runs complete with a fixed model version, quantization, context length, concurrency, warm-up and power mode. We don't publish estimates.
            </p>
            <Link href="/benchmarks/" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-accent">Read the methodology <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </Section>

      {/* 8. Latest verified */}
      <Section id="latest" eyebrow="Latest hardware-verified" title="Tutorials, fixes and snippets tested on real hardware" href="/labs/" linkLabel="All labs">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent-ring">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-fg-subtle">{i.kind}</span>
                  <ValidationBadge status={i.status} />
                </div>
                <h3 className="mt-3 font-semibold leading-snug">{i.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-fg-muted">{i.description}</p>
                <p className="mt-4 text-xs text-fg-subtle">{i.device} · Updated {formatDate(i.updated)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 9. Projects */}
      <Section id="projects" eyebrow="Community projects" title="Open-source Jetson projects worth knowing" muted href="/projects/" linkLabel="Project showcase">
        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {projects().slice(0, 3).map((p) => (
            <li key={p.repo} className="rounded-lg border border-border bg-bg p-4">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:text-accent">
                <Github className="size-4" /> {p.name}
              </a>
              <p className="mt-1.5 text-sm text-fg-muted">{p.description}</p>
              <p className="mt-2 text-xs text-fg-subtle">{p.devices}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* 10. Community */}
      <Section id="community" eyebrow="Community" title="Build this hub with us">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Join Collabnix", desc: "Meet developers working on Docker, Kubernetes and Edge AI.", href: site.community, Icon: Users },
            { title: "Contribute a tutorial", desc: "Open a pull request with your guide and evidence.", href: `${site.github}/blob/main/CONTRIBUTING.md`, Icon: Send },
            { title: "Submit a Jetson project", desc: "Suggest an open-source project for the showcase.", href: `${site.github}/issues/new?title=Project:%20`, Icon: FolderGit2 },
            { title: "Report an incorrect command", desc: "Every page has a source file. Tell us what's wrong.", href: `${site.github}/issues/new?title=Correction:%20`, Icon: Bug },
            { title: "Share benchmark results", desc: "Include device, JetPack, model, quantization and method.", href: `${site.github}/issues/new?title=Benchmark:%20`, Icon: Gauge },
            { title: "Subscribe to updates", desc: "RSS feed of new and updated pages. No email required.", href: "/feed.xml", Icon: Rss },
          ].map(({ title, desc, href, Icon }) => (
            <Link key={title} href={href} className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent-ring" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
              <Icon className="mt-0.5 size-5 shrink-0 text-accent" />
              <span><span className="block text-sm font-semibold">{title}</span><span className="block text-xs text-fg-muted">{desc}</span></span>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
