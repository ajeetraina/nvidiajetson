import { getCommands, getSnippets, getTroubleshooting, getLabs, getContainers, getDevices } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const items = [
    ...getLabs().map((e) => ["labs", e] as const),
    ...getTroubleshooting().map((e) => ["troubleshooting", e] as const),
    ...getCommands().map((e) => ["commands", e] as const),
    ...getSnippets().map((e) => ["snippets", e] as const),
    ...getContainers().map((e) => ["containers", e] as const),
    ...getDevices().map((e) => ["devices", e] as const),
  ]
    .filter(([, e]) => e.data.verification.status !== "not-yet-tested")
    .sort((a, b) => b[1].data.updated.localeCompare(a[1].data.updated));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(site.brand)}</title>
<link>${site.url}</link>
<description>${esc(site.description)}</description>
<language>en</language>
<atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
${items
  .map(([c, e]) => `<item><title>${esc(e.data.title)}</title><link>${site.url}/${c}/${e.slug}/</link><guid>${site.url}/${c}/${e.slug}/</guid><pubDate>${new Date(e.data.updated + "T00:00:00Z").toUTCString()}</pubDate><description>${esc(e.data.description)}</description></item>`)
  .join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
