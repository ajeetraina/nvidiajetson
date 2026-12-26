# NVIDIA Jetson Developer Hub by Collabnix

An independent, hardware-backed knowledge portal for NVIDIA Jetson developers: commands, containers, AI models, benchmarks and troubleshooting, validated on real devices.

**Production site (planned):** https://nvidiajetson.collabnix.com

> This is a community project by [Collabnix](https://collabnix.com). It is **not** affiliated with, operated by, or endorsed by NVIDIA. "NVIDIA" and "Jetson" are trademarks of NVIDIA Corporation.

## What makes this different

- **Hardware verified:** content is marked *Hardware Verified* only when the experiment actually passed on a physical device. Evidence is captured for every run.
- **Version-explicit:** every page states the exact device, JetPack, Jetson Linux and CUDA versions it was tested on.
- **No fabricated output:** terminal output and benchmarks come from real runs, sanitized of sensitive data.

### Validation statuses

| Status | Meaning |
|---|---|
| Hardware Verified | Passed on the named physical device |
| Documentation Verified | Checked against official NVIDIA docs, not yet run on hardware |
| Experimental | Works, with caveats or unstable results |
| Not Yet Tested | Documented but unvalidated |
| Deprecated | No longer applies to current releases |

## Reference device

| | |
|---|---|
| Device | Jetson AGX Thor Developer Kit (128 GB) |
| Jetson Linux | R38.2.0 (JetPack 7.0 base) |
| OS / Kernel | Ubuntu 24.04.3 / 6.8.12-tegra |
| GPU driver / CUDA | 580.00 / CUDA 13.0 (containers) |
| Docker | 28.5.1, Compose v2.40.2, NVIDIA Container Toolkit 1.18.0-rc.4 |

Full details: [`inventory/jetson-agx-thor.md`](inventory/jetson-agx-thor.md) · Compatibility notes: [`docs/thor-compatibility-report.md`](docs/thor-compatibility-report.md)

## Run locally

```bash
npm install
npm run dev            # http://localhost:3000 (development)
npm run build          # static export to out/
npm start              # serve out/ exactly as production would
npm run check          # content validation, lint, type-check, tests
```

## Project status

| Phase | Status |
|---|---|
| 1. Device connection & hardware inventory | ✅ Done |
| 2. Hardware validation framework (`scripts/thor/run.mjs`) | ✅ 37 read-only experiments captured |
| 3. Command knowledge base | 🟡 23 commands (19 hardware verified); target 100 |
| 4. AI use-case experiments | 🟡 PyTorch verified; LLM runtimes pending approval |
| 5. Website (Next.js 16, Tailwind 4, MDX, static export) | 🟡 v1 running locally |
| 6. SEO & structured data | 🟡 Sitemap, canonical URLs, JSON-LD, RSS done; keyword research pending |
| 7. CI: validation, link checks, build | ✅ `.github/workflows/` |
| 8. Editorial workflow | ✅ [`docs/editorial-workflow.md`](docs/editorial-workflow.md) |

## Repository layout

```
app/                 Next.js routes (static export)
components/          UI components (shadcn-style primitives in components/ui)
content/<type>/      MDX content with validated frontmatter (commands, devices, models, ...)
evidence/<device>/   Sanitized experiment evidence (JSON), rendered directly into pages
experiments/         Experiment definitions for the hardware runner
lib/                 Schemas (zod), content loaders, SEO helpers
schemas/             JSON Schema exported from lib/schemas.ts
scripts/             Validation, reporting, schema export, hardware runner (scripts/thor)
tests/               Unit tests
docs/                Architecture, editorial workflow, deployment, compatibility report
inventory/           Hardware inventory
```

See [`docs/architecture.md`](docs/architecture.md) for the information architecture and design system.

## Contributing

Issues and pull requests are welcome. If you own Jetson hardware, test results from other devices (Orin Nano, Orin NX, AGX Orin, Thor) are especially valuable. Include the device model and JetPack version with any report.

Hardware experiments are never run from public CI; device access stays separate from pull-request workflows.

## Community

- [Collabnix](https://collabnix.com)
- [Collabnix on GitHub](https://github.com/collabnix)
