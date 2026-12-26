# Editorial workflow

1. **Question:** pick a real developer question (NVIDIA forums, GitHub issues, search suggestions).
2. **Docs check:** read the official documentation for the exact JetPack and L4T version on the device.
3. **Design the experiment:** add it to `experiments/*.json` with `readOnly: true`, or with `approved: true` only after the maintainer explicitly approves anything that installs, changes configuration, uses sudo or downloads large files.
4. **Run:** `npm run thor:run -- experiments/<suite>.json --only <id>` from the maintainer's workstation. The runner enforces timeouts and a disk-space floor, and sanitizes output.
5. **Review evidence:** inspect `evidence/<device>/<date>/<id>.json`. `npm run validate` re-scans it for sensitive data.
6. **Write:** create or update an MDX file. Reference evidence ids, and never paste output by hand.
7. **Validate:** `npm run check && npm run build`.
8. **Pull request:** CI validates and builds. A human reviews the content and evidence.
9. **Publish:** merge to `main`. Deployment to Cloudflare Pages happens only after approval.

Nothing is ever published automatically from generated content.
