import { PageHeader } from "@/components/page-header";
import { DeviceCard, verifiedCountFor } from "@/components/device-card";
import { getDevices, getCommands, getSnippets, getTroubleshooting, getLabs, getContainers } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "NVIDIA Jetson devices compared: Thor, Orin, Xavier, Nano",
  description: "Compare every NVIDIA Jetson module, from Jetson AGX Thor and Orin to legacy Xavier, Nano and TX2: verified specifications, JetPack support and lifecycle status.",
  path: "/devices/",
});

export default function DevicesPage() {
  const devices = getDevices();
  const all = [...getCommands(), ...getSnippets(), ...getTroubleshooting(), ...getLabs(), ...getContainers()].map((e) => e.data);
  const current = devices.filter((d) => d.data.lifecycle === "current");
  const legacy = devices.filter((d) => d.data.lifecycle !== "current");
  return (
    <>
      <PageHeader title="Jetson devices" description="Specifications are taken from NVIDIA's product pages, the JetPack archive and the Jetson lifecycle page. Only our Jetson AGX Thor is in our lab; other devices are documentation-only until we test them." crumbs={[{ label: "Devices", href: "/devices/" }]} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h2 className="mb-4 text-lg font-semibold">Current</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {current.map((d) => <DeviceCard key={d.slug} device={d} verifiedCount={verifiedCountFor(d.data.title, all)} />)}
        </div>
        <h2 className="mb-4 mt-12 text-lg font-semibold">Legacy and end-of-life</h2>
        <p className="mb-4 max-w-3xl text-sm text-fg-muted">These modules don't get JetPack 6 or 7. Some are still shipping for existing designs until the lifecycle dates on each page.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {legacy.map((d) => <DeviceCard key={d.slug} device={d} verifiedCount={0} />)}
        </div>

        <h2 className="mb-4 mt-14 text-lg font-semibold">Side by side</h2>
        <div className="overflow-x-auto rounded-lg border border-border bg-surface">
          <table className="w-full min-w-[900px] text-sm">
            <thead><tr className="border-b border-border text-left text-[11px] uppercase tracking-wider text-fg-subtle">
              <th className="px-4 py-3 font-medium">Device</th><th className="px-4 py-3 font-medium">AI performance</th><th className="px-4 py-3 font-medium">GPU</th><th className="px-4 py-3 font-medium">Memory</th><th className="px-4 py-3 font-medium">JetPack</th><th className="px-4 py-3 font-medium">Status</th>
            </tr></thead>
            <tbody>
              {devices.map((d) => {
                const s = (l: string) => d.data.specs.find((x) => x.label === l)?.value ?? "—";
                return (
                  <tr key={d.slug} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-medium"><a href={`/devices/${d.slug}/`} className="hover:text-accent">{d.data.title}</a></td>
                    <td className="px-4 py-3 text-fg-muted">{s("AI performance")}</td>
                    <td className="px-4 py-3 text-fg-muted">{s("GPU")}</td>
                    <td className="px-4 py-3 text-fg-muted">{s("Memory")}</td>
                    <td className="px-4 py-3 text-fg-muted">{d.data.jetpack.join(", ")}</td>
                    <td className="px-4 py-3 text-fg-muted capitalize">{d.data.lifecycle.replace(/-/g, " ")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-fg-subtle">"—" means NVIDIA's page we checked didn't state the figure; we don't fill gaps with estimates.</p>
      </div>
    </>
  );
}
