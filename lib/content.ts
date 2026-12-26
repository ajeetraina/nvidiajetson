import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";
import {
  commandSchema,
  containerSchema,
  deviceSchema,
  evidenceSchema,
  labSchema,
  modelSchema,
  snippetSchemaRefined,
  troubleshootingSchema,
  type Evidence,
} from "./schemas";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");

export type Entry<T> = { slug: string; data: T; body: string; file: string };

function normalize(value: unknown): unknown {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (Array.isArray(value)) return value.map(normalize);
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, normalize(v)]));
  return value;
}

const cache = new Map<string, unknown>();

export function loadCollection<S extends z.ZodType>(dir: string, schema: S): Entry<z.infer<S>>[] {
  if (cache.has(dir)) return cache.get(dir) as Entry<z.infer<S>>[];
  const folder = path.join(CONTENT, dir);
  if (!fs.existsSync(folder)) return [];
  const entries = fs
    .readdirSync(folder)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(folder, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = schema.safeParse(normalize(data));
      if (!parsed.success) {
        throw new Error(`Invalid frontmatter in content/${dir}/${file}:\n${parsed.error.message}`);
      }
      return { slug: file.replace(/\.mdx$/, ""), data: parsed.data, body: content.trim(), file: `content/${dir}/${file}` };
    });
  cache.set(dir, entries);
  return entries;
}

export const getCommands = () =>
  loadCollection("commands", commandSchema).sort((a, b) => a.data.title.localeCompare(b.data.title));
export const getDevices = () => loadCollection("devices", deviceSchema).sort((a, b) => a.data.order - b.data.order);
export const getModels = () => loadCollection("models", modelSchema).sort((a, b) => a.data.title.localeCompare(b.data.title));
export const getContainers = () => loadCollection("containers", containerSchema);
export const getSnippets = () => loadCollection("snippets", snippetSchemaRefined);
export const getTroubleshooting = () => loadCollection("troubleshooting", troubleshootingSchema);
export const getLabs = () => loadCollection("labs", labSchema).sort((a, b) => a.data.order - b.data.order);

export function bySlug<T>(entries: Entry<T>[], slug: string) {
  return entries.find((e) => e.slug === slug);
}

export function getEvidence(id: string): Evidence | null {
  const file = path.join(ROOT, "evidence", `${id}.json`);
  if (!fs.existsSync(file)) return null;
  return evidenceSchema.parse(JSON.parse(fs.readFileSync(file, "utf8")));
}

export function requireEvidence(id: string): Evidence {
  const ev = getEvidence(id);
  if (!ev) throw new Error(`Missing evidence file evidence/${id}.json`);
  return ev;
}

export function readJson<T>(rel: string): T {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, rel), "utf8")) as T;
}

/** Commands by slug for related-link rendering. */
export function commandIndex() {
  return new Map(getCommands().map((c) => [c.slug, c]));
}

export function snippetCode(data: { code?: string; codeFile?: string }) {
  return data.code ?? fs.readFileSync(path.join(CONTENT, "snippets", data.codeFile!), "utf8");
}
