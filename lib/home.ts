import "server-only";
import { getCommands, getModels, getSnippets, getTroubleshooting, getLabs, getContainers } from "./content";

/** Deterministic "command of the day": rotates daily through hardware-verified commands, fixed at build time. */
export function commandOfTheDay(date = new Date()) {
  const verified = getCommands().filter((c) => c.data.verification.status === "hardware-verified" && c.data.featured);
  const pool = verified.length ? verified : getCommands();
  const day = Math.floor(date.getTime() / 86_400_000);
  return pool[day % pool.length];
}

export function hasModelPage(slug: string) {
  const m = getModels().find((x) => x.slug === slug);
  return Boolean(m && m.body.trim());
}

/** Rewrites /models/<slug>/ links to the directory anchor when the model has no detail page yet. */
export function resolveHref(href: string) {
  const m = href.match(/^\/models\/([a-z0-9-]+)\/$/);
  if (m && !hasModelPage(m[1])) return `/models/#${m[1]}`;
  return href;
}

export function latestVerified(limit = 6) {
  const items = [
    ...getLabs().map((e) => ({ kind: "Lab", href: `/labs/${e.slug}/`, ...pick(e.data) })),
    ...getTroubleshooting().map((e) => ({ kind: "Troubleshooting", href: `/troubleshooting/${e.slug}/`, ...pick(e.data) })),
    ...getSnippets().map((e) => ({ kind: "Snippet", href: `/snippets/${e.slug}/`, ...pick(e.data) })),
    ...getContainers().map((e) => ({ kind: "Container", href: `/containers/${e.slug}/`, ...pick(e.data) })),
  ].filter((i) => i.status === "hardware-verified");
  return items.slice(0, limit);
}

function pick(d: { title: string; description: string; updated: string; verification: { status: string; device?: string } }) {
  return { title: d.title, description: d.description, updated: d.updated, status: d.verification.status as "hardware-verified", device: d.verification.device };
}
