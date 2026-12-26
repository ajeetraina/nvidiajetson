# Hardware experiment runner

Runs approved experiments on a physical Jetson over SSH and writes sanitized evidence to `evidence/<device>/<date>/`.

**Never run in CI.** The device must not be reachable from untrusted jobs.

## Setup

Create `thor.local.json` in the repo root. It's gitignored and must never be committed:

```json
{
  "host": "user@device-address-or-ssh-alias",
  "sshOptions": ["-o", "UseKeychain=yes"],
  "redact": ["names-of-private-containers-or-projects"],
  "minFreeGb": 20
}
```

Key-based SSH must already work non-interactively (`ssh -o BatchMode=yes <host> true`).

## Run

```bash
npm run thor:run -- experiments/thor-baseline.json
npm run thor:run -- experiments/thor-baseline.json --only tegrastats,nvidia-smi
```

Experiments without `"readOnly": true` are skipped unless they carry `"approved": true`, which a maintainer sets after explicit approval. `expectExit` lets an experiment document an expected failure, such as a missing binary.
