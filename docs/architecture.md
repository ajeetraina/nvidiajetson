# Architecture and design proposal

## Information architecture

```
/                          Homepage (10 sections; see below)
/devices/                  Current vs legacy modules, comparison table
/devices/<slug>/           Specs (NVIDIA-sourced), JetPack support, lifecycle, verified commands
/commands/                 Command Explorer: search + filters (category, device, JetPack, status)
/commands/<slug>/          One page per command: syntax, options, examples with evidence, errors, safety
/snippets/[<slug>/]        Snippet library: code, download, run, real output
/models/                   "Does it run on Jetson?" directory (filters: device, JetPack, framework, type, quantization, status)
/models/<slug>/            Only for entries with real results (no thin pages)
/containers/[<slug>/]      Container Hub: image, tag, pull/run/compose, GPU flags, storage
/use-cases/                Filterable use-case explorer linking to building blocks
/benchmarks/               Methodology (noindex until real results exist)
/labs/[<slug>/]            Learning paths; labs labelled real-hardware or simulated
/troubleshooting/[<slug>/] Error → causes → diagnostics → tested vs documented fixes
/cheat-sheet/              Every command on one printable page
/projects/                 Open-source showcase (no fabricated stats)
/about/, /about/verification/
/sitemap.xml /robots.txt /feed.xml /search-index.json
```

Topic clusters are formed by the device page (hub) → commands, troubleshooting, labs and containers verified on it (spokes), with related-command links between spokes.

## Content model

All content lives in `content/<collection>/*.mdx`: YAML frontmatter validated by zod (`lib/schemas.ts`, exported to `schemas/*.schema.json`), plus an MDX body for original explanation. Adding content never needs code changes.

Every document carries a `verification` block (status, device, JetPack, L4T, CUDA, tested date, evidence ids, author, reviewer, scope). Pages render terminal output **only** from `evidence/<device>/<date>/<id>.json`, files produced by the experiment runner, so output is never hand-typed.

Hard rules enforced at build and in CI (`scripts/validate-content.mjs`):

- `hardware-verified` requires a device, a tested date and at least one evidence record that passed
- every referenced evidence file exists and passed
- internal links resolve, related commands exist, descriptions are unique and 50–170 characters
- no IPs, usernames or keys in content or evidence

## Visual design

- **Palette:** off-white `#fafaf8` background, white cards with 1px `#e3e5e0` borders, charcoal `#1b1f1d` text, a single green accent `#2b7a4b` (deliberately not NVIDIA brand green). Dark mode mirrors these tokens.
- **Type:** Geist Sans for UI, Geist Mono for commands and terminals. Restrained sizes (h1 36–48px).
- **Components:** shadcn-style primitives (cva + tailwind-merge), Lucide icons, terminal blocks with copy buttons, validation badges with tooltips, sticky filter bars, sticky table of contents and verification panel.
- **Imagery:** original schematic SVG device illustrations (not photos, not NVIDIA artwork). Real product photography can replace them once licensed images are available.
- No gradients beyond a faint grid on the hero, minimal shadows, no decorative animation.

## Rendering and hosting

Next.js 16 App Router with `output: "export"` produces plain static HTML for Cloudflare Pages. Cache Components are disabled because they aren't supported with static export. Search is a static JSON index loaded on first ⌘K. Filters are client-side; their query-string URLs canonicalize to the bare path and robots.txt disallows `/*?*`, so filter combinations aren't indexed.

## Admin and editorial

There's no client-side admin UI: a static site can't protect one securely. The editorial dashboard is GitHub itself. CI runs the validator and publishes `scripts/content-report.mjs` (status counts, freshness, SEO warnings) as a job summary, and publishing happens by merging reviewed pull requests. Analytics (GA4, Search Console, Cloudflare Web Analytics) can be added as a consent-gated snippet later; none is loaded today.
