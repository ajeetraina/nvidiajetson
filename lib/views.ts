import "server-only";
import { getCommands, getModels, readJson } from "./content";
import { commandCategories } from "./schemas";
import type { CommandItem } from "@/components/command-explorer";
import type { ModelRow } from "@/components/model-directory";
import type { UseCase } from "@/components/use-case-explorer";
import { resolveHref } from "./home";

export function commandItems(): CommandItem[] {
  return getCommands().map((c) => ({
    slug: c.slug,
    title: c.data.title,
    description: c.data.description,
    command: c.data.command,
    category: c.data.category,
    status: c.data.verification.status,
    devices: c.data.devices,
    jetpack: c.data.jetpack,
    sudo: c.data.requiresSudo,
  }));
}

export function commandFacets(items = commandItems()) {
  const cats = commandCategories.filter((c) => items.some((i) => i.category === c));
  const devices = [...new Set(items.flatMap((i) => i.devices))].sort();
  const jetpacks = [...new Set(items.flatMap((i) => i.jetpack))].sort();
  return { categories: [...cats], devices, jetpacks };
}

export function modelRows(): ModelRow[] {
  const statusOrder = { "hardware-verified": 0, "documentation-verified": 1, experimental: 2, "not-yet-tested": 3, deprecated: 4 };
  return getModels()
    .map((m) => ({
      slug: m.slug,
      title: m.data.title,
      kind: m.data.kind,
      frameworks: m.data.frameworks,
      sizes: m.data.sizes,
      quantizations: m.data.quantizations,
      license: m.data.license,
      hasPage: Boolean(m.body.trim()),
      ref: m.data.references[0].url,
      results: m.data.results.map(({ device, jetpack, configuration, status, outcome }) => ({ device, jetpack, configuration, status, outcome })),
    }))
    .sort((a, b) => statusOrder[a.results[0]?.status ?? "not-yet-tested"] - statusOrder[b.results[0]?.status ?? "not-yet-tested"] || a.title.localeCompare(b.title));
}

export function useCases(): UseCase[] {
  return readJson<UseCase[]>("use-cases/use-cases.json").map((u) => ({ ...u, blocks: u.blocks.map(([l, h]) => [l, resolveHref(h)] as [string, string]) }));
}

export type Project = { name: string; repo: string; description: string; devices: string; install: string };
export const projects = () => readJson<Project[]>("projects.json");
export type LearningPath = { title: string; description: string; level: string };
export const learningPaths = () => readJson<LearningPath[]>("labs/paths.json");
