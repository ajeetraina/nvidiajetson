#!/usr/bin/env node
// Editorial dashboard as a report (no admin UI, no auth surface): validation status by collection,
// freshness, SEO metadata checks. CI publishes it as a job summary.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const cols = ["commands", "devices", "models", "containers", "snippets", "troubleshooting", "labs"];
const statuses = ["hardware-verified", "documentation-verified", "experimental", "not-yet-tested", "deprecated"];
const rows = [];
const stale = [];
const seo = [];
const now = Date.now();
for (const c of cols) {
  const dir = path.join("content", c);
  if (!fs.existsSync(dir)) continue;
  const counts = Object.fromEntries(statuses.map((s) => [s, 0]));
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".mdx"))) {
    const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
    counts[data.verification?.status] = (counts[data.verification?.status] ?? 0) + 1;
    const ref = data.verification?.tested ?? data.updated;
    const age = Math.floor((now - new Date(String(ref)).getTime()) / 86400000);
    if (age > 90) stale.push(`| ${c}/${f} | ${ref} | ${age} days |`);
    const t = String(data.title ?? "");
    if (t.length > 70) seo.push(`| ${c}/${f} | title ${t.length} chars (long) |`);
  }
  rows.push(`| ${c} | ${statuses.map((s) => counts[s]).join(" | ")} |`);
}
const out = [
  "## Content report",
  "",
  `| Collection | ${statuses.join(" | ")} |`,
  `|---|${statuses.map(() => "---").join("|")}|`,
  ...rows,
  "",
  "### Freshness (last tested or updated > 90 days)",
  stale.length ? ["| File | Date | Age |", "|---|---|---|", ...stale].join("\n") : "All content is fresh.",
  "",
  "### SEO metadata warnings",
  seo.length ? ["| File | Issue |", "|---|---|", ...seo].join("\n") : "No warnings.",
].join("\n");
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + "\n");
