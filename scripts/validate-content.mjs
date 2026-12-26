#!/usr/bin/env node
// Content validation: frontmatter parses, required fields exist, evidence references resolve,
// Hardware Verified claims are backed by passed evidence, internal links point at real pages,
// and descriptions are unique. Runs in CI without device access.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const errors = [];
const warn = [];
const err = (f, m) => errors.push(`${f}: ${m}`);

const collections = ["commands", "devices", "models", "containers", "snippets", "troubleshooting", "labs"];
const pages = new Set(["/", "/commands/", "/devices/", "/models/", "/containers/", "/snippets/", "/troubleshooting/", "/labs/", "/use-cases/", "/benchmarks/", "/cheat-sheet/", "/projects/", "/about/", "/about/verification/"]);
const docs = [];
for (const c of collections) {
  const dir = path.join(ROOT, "content", c);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".mdx"))) {
    const file = `content/${c}/${f}`;
    let parsed;
    try {
      parsed = matter(fs.readFileSync(path.join(ROOT, file), "utf8"));
    } catch (e) {
      err(file, `YAML error: ${e.reason ?? e.message}`);
      continue;
    }
    const slug = f.replace(/\.mdx$/, "");
    const hasPage = c !== "models" || parsed.content.trim().length > 0;
    if (hasPage) pages.add(`/${c}/${slug}/`);
    docs.push({ c, file, slug, data: parsed.data, body: parsed.content });
  }
}

const evidenceCache = new Map();
function evidence(id) {
  if (!evidenceCache.has(id)) {
    const p = path.join(ROOT, "evidence", `${id}.json`);
    evidenceCache.set(id, fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null);
  }
  return evidenceCache.get(id);
}

const descs = new Map();
const LEAK = [/\b192\.168\.\d+\.\d+\b/, /\b10\.\d+\.\d+\.\d+\b/, /\b172\.(1[6-9]|2\d|3[01])\.\d+\.\d+\b/, /BEGIN (RSA|OPENSSH) PRIVATE KEY/];
// Local-only extra patterns (device user, host, private names) from the gitignored runner config.
const localCfg = path.join(ROOT, "thor.local.json");
if (fs.existsSync(localCfg)) {
  const cfg = JSON.parse(fs.readFileSync(localCfg, "utf8"));
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  for (const term of [...String(cfg.host ?? "").split("@"), ...(cfg.redact ?? [])].filter((x) => x && x.length > 2))
    LEAK.push(new RegExp(esc(term), "i"));
}

for (const d of docs) {
  const { file, data } = d;
  for (const k of ["title", "description", "published", "updated", "verification"]) if (!data[k]) err(file, `missing ${k}`);
  if (data.description) {
    const len = String(data.description).length;
    if (len < 50 || len > 170) err(file, `description length ${len} (want 50–170)`);
    if (descs.has(data.description)) err(file, `duplicate description with ${descs.get(data.description)}`);
    descs.set(data.description, file);
  }
  const v = data.verification ?? {};
  const ids = new Set([...(v.evidence ?? [])]);
  const raw = JSON.stringify(data) + d.body;
  for (const m of raw.matchAll(/(?:evidence["']?\s*[:=]\s*["']?|<Evidence id=")([a-z0-9-]+\/\d{4}-\d{2}-\d{2}\/[a-z0-9-]+)/g)) ids.add(m[1]);
  for (const id of ids) {
    const ev = evidence(id);
    if (!ev) err(file, `evidence not found: evidence/${id}.json`);
    else if (ev.status !== "passed") err(file, `evidence ${id} did not pass`);
  }
  if (v.status === "hardware-verified") {
    if (!(v.evidence ?? []).length) err(file, "hardware-verified without evidence");
    if (!v.device || !v.tested) err(file, "hardware-verified requires device and tested date");
  }
  for (const re of LEAK) if (re.test(raw)) err(file, `possible sensitive data matched ${re}`);
  if (v.tested && new Date(v.tested) < new Date(Date.now() - 180 * 86400000)) warn.push(`${file}: last tested ${v.tested} (>180 days)`);
}

// Internal links in bodies and JSON data
const linkTargets = [];
for (const d of docs) for (const m of d.body.matchAll(/\]\((\/[^)\s#?]*)/g)) linkTargets.push([d.file, m[1]]);
for (const j of ["use-cases/use-cases.json"]) {
  for (const u of JSON.parse(fs.readFileSync(path.join(ROOT, "content", j), "utf8")))
    for (const [, href] of u.blocks) linkTargets.push([`content/${j}`, href]);
}
const modelsWithoutPage = new Set(docs.filter((d) => d.c === "models" && !d.body.trim()).map((d) => `/models/${d.slug}/`));
for (const [file, href] of linkTargets) {
  const h = href.endsWith("/") ? href : href + "/";
  if (!pages.has(h) && !modelsWithoutPage.has(h)) err(file, `broken internal link ${href}`);
}
for (const d of docs.filter((x) => x.c === "commands"))
  for (const r of d.data.related ?? []) if (!pages.has(`/commands/${r}/`)) err(d.file, `related command not found: ${r}`);

// Evidence files must be sanitized
for (const dev of fs.readdirSync(path.join(ROOT, "evidence")).filter((x) => !x.startsWith(".") && x !== "raw")) {
  const base = path.join(ROOT, "evidence", dev);
  if (!fs.statSync(base).isDirectory()) continue;
  for (const day of fs.readdirSync(base))
    for (const f of fs.readdirSync(path.join(base, day))) {
      const s = fs.readFileSync(path.join(base, day, f), "utf8");
      for (const re of LEAK) if (re.test(s)) err(`evidence/${dev}/${day}/${f}`, `possible sensitive data matched ${re}`);
    }
}

for (const w of warn) console.warn(`warn  ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`error ${e}`);
  console.error(`\n${errors.length} content error(s)`);
  process.exit(1);
}
console.log(`Content OK: ${docs.length} documents, ${evidenceCache.size} evidence records, ${pages.size} pages`);
