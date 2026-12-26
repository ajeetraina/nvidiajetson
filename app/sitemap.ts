import type { MetadataRoute } from "next";
import { getCommands, getDevices, getModels, getContainers, getSnippets, getTroubleshooting, getLabs } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, lastModified?: string) => ({ url: `${site.url}${p}`, lastModified });
  const sections = ["/", "/devices/", "/commands/", "/snippets/", "/models/", "/containers/", "/use-cases/", "/labs/", "/troubleshooting/", "/cheat-sheet/", "/projects/", "/about/", "/about/verification/"];
  return [
    ...sections.map((p) => u(p)),
    ...getCommands().map((e) => u(`/commands/${e.slug}/`, e.data.updated)),
    ...getDevices().map((e) => u(`/devices/${e.slug}/`, e.data.updated)),
    ...getModels().filter((m) => m.body.trim()).map((e) => u(`/models/${e.slug}/`, e.data.updated)),
    // noindex pages (not-yet-tested containers, /benchmarks/ until results exist) are excluded
    ...getContainers().filter((c) => c.data.verification.status !== "not-yet-tested").map((e) => u(`/containers/${e.slug}/`, e.data.updated)),
    ...getSnippets().map((e) => u(`/snippets/${e.slug}/`, e.data.updated)),
    ...getTroubleshooting().map((e) => u(`/troubleshooting/${e.slug}/`, e.data.updated)),
    ...getLabs().map((e) => u(`/labs/${e.slug}/`, e.data.updated)),
  ];
}
