# Contributing

Thanks for helping make this the most accurate Jetson resource on the web.

- **Corrections:** open an issue or PR against the page's source file (every page links to it).
- **New content:** add an MDX file under `content/<collection>/` following `schemas/*.schema.json`. Run `npm run check && npm run build` before opening a PR.
- **Hardware results:** only maintainers can mark content `hardware-verified` with evidence from the lab runner. Community results are welcome as issues with raw logs, device model, JetPack/L4T version and exact commands. They'll be shown labelled with their source.
- **Never** include IP addresses, hostnames, usernames, serials or keys in content or logs. CI rejects them.

This is an independent community project, not affiliated with NVIDIA. Content is CC BY 4.0; code is MIT.
