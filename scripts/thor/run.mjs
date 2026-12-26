#!/usr/bin/env node
// Hardware experiment runner: executes approved, read-only experiments on a
// physical Jetson over SSH and stores sanitized evidence.
//
// Usage: node scripts/thor/run.mjs experiments/<file>.json [--only id1,id2]
//
// Connection details live in thor.local.json (gitignored):
//   { "host": "user@address-or-ssh-alias", "sshOptions": [...], "redact": ["private-name", ...] }
// This script is never run in CI. It must only be run from a trusted workstation.
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { makeSanitizer } from "./sanitize.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const cfgPath = join(ROOT, "thor.local.json");
if (!existsSync(cfgPath)) {
  console.error("Missing thor.local.json (see scripts/thor/README.md)");
  process.exit(2);
}
const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
const SSH_OPTS = ["-o", "BatchMode=yes", "-o", "ConnectTimeout=8", ...(cfg.sshOptions ?? [])];
const MIN_FREE_GB = cfg.minFreeGb ?? 20;

function ssh(command, timeoutSec = 30) {
  return new Promise((resolve) => {
    const started = process.hrtime.bigint();
    const p = spawn("ssh", [...SSH_OPTS, cfg.host, `timeout --kill-after=5 ${timeoutSec} bash -s`]);
    let stdout = "", stderr = "";
    p.stdout.on("data", (d) => (stdout += d));
    p.stderr.on("data", (d) => (stderr += d));
    const guard = setTimeout(() => p.kill("SIGKILL"), (timeoutSec + 15) * 1000);
    p.on("close", (code) => {
      clearTimeout(guard);
      const ms = Number((process.hrtime.bigint() - started) / 1000000n);
      resolve({ exitCode: code ?? -1, stdout, stderr, durationMs: ms });
    });
    p.stdin.end(command + "\n");
  });
}

// ---------- sanitization ----------
const userPart = cfg.host.includes("@") ? cfg.host.split("@")[0] : null;
const hostPart = cfg.host.includes("@") ? cfg.host.split("@")[1] : cfg.host;
let sanitize = makeSanitizer([userPart, hostPart, ...(cfg.redact ?? [])]);

async function deviceContext() {
  const q = async (c) => (await ssh(c, 15)).stdout.trim();
  const hostname = await q("hostname");
  sanitize = makeSanitizer([hostname, userPart, hostPart, ...(cfg.redact ?? [])]);
  return {
    device: sanitize(await q("tr -d '\\0' </proc/device-tree/model")),
    jetsonLinux: sanitize(await q("head -1 /etc/nv_tegra_release | sed -E 's/^# //; s/, GCID.*//'")),
    jetpackBase: "7.0", // derived from Jetson Linux R38.2 per NVIDIA JetPack archive; update when the device changes
    kernel: await q("uname -r"),
    os: await q(". /etc/os-release && echo $PRETTY_NAME"),
    gpuDriver: await q("nvidia-smi --query-gpu=driver_version --format=csv,noheader 2>/dev/null"),
    cudaDriverApi: await q("nvidia-smi 2>/dev/null | grep -oE 'CUDA Version: [0-9.]+' | cut -d' ' -f3"),
    docker: await q("docker version --format '{{.Server.Version}}' 2>/dev/null"),
    containerToolkit: await q("nvidia-ctk --version 2>/dev/null | head -1 | awk '{print $NF}'"),
    powerMode: await q("nvpmodel -q 2>/dev/null | head -1 | sed 's/NV Power Mode: //'"),
  };
}

async function freeGb() {
  const r = await ssh("df --output=avail -BG / | tail -1 | tr -dc 0-9", 10);
  return Number(r.stdout.trim());
}

// ---------- main ----------
const file = process.argv[2];
if (!file) { console.error("usage: run.mjs experiments/<file>.json [--only a,b]"); process.exit(2); }
const onlyIdx = process.argv.indexOf("--only");
const only = onlyIdx > 0 ? new Set(process.argv[onlyIdx + 1].split(",")) : null;
const suite = JSON.parse(readFileSync(join(ROOT, file), "utf8"));

const ctx = await deviceContext();
const date = new Date().toISOString().slice(0, 10);
const outDir = join(ROOT, "evidence", suite.device, date);
mkdirSync(outDir, { recursive: true });
console.log(`Device: ${ctx.device} | ${ctx.jetsonLinux} | power ${ctx.powerMode}`);

let pass = 0, fail = 0;
for (const exp of suite.experiments) {
  if (only && !only.has(exp.id)) continue;
  if (!exp.readOnly && !exp.approved) { console.log(`SKIP ${exp.id} (not read-only and not approved)`); continue; }
  if (exp.needsDiskGb) {
    const gb = await freeGb();
    if (gb < Math.max(MIN_FREE_GB, exp.needsDiskGb)) { console.log(`SKIP ${exp.id} (only ${gb}G free)`); continue; }
  }
  const r = await ssh(exp.command, exp.timeoutSec ?? 30);
  const expected = exp.expectExit ?? [0];
  const status = expected.includes(r.exitCode) ? "passed" : "failed";
  if (status === "passed") pass++;
  else fail++;
  const record = {
    schema: "evidence/v1",
    id: exp.id,
    title: exp.title,
    command: exp.command,
    expectExit: expected,
    exitCode: r.exitCode,
    status,
    durationMs: r.durationMs,
    testedAt: new Date().toISOString(),
    context: ctx,
    stdout: sanitize(r.stdout).slice(0, 20000),
    stderr: sanitize(r.stderr).slice(0, 5000),
    notes: exp.notes ?? null,
  };
  writeFileSync(join(outDir, `${exp.id}.json`), JSON.stringify(record, null, 2) + "\n");
  console.log(`${status === "passed" ? "PASS" : "FAIL"} ${exp.id} exit=${r.exitCode} ${r.durationMs}ms`);
}
console.log(`\n${pass} passed, ${fail} failed -> ${outDir}`);
