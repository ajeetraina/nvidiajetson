# Deployment (GitHub Pages)

The site is published to **https://jetson.collabnix.com** by `.github/workflows/deploy-pages.yml` on every push to `main`. That job validates content, runs `npm run build` and uploads `out/` as the Pages artifact.

- Repository setting: Settings → Pages → Source = **GitHub Actions**
- Custom domain: `jetson.collabnix.com` (DNS CNAME to `ajeetraina.github.io`; also in `public/CNAME`)
- Node version: 22+
- Nothing merges to `main` without review, so nothing deploys without review.

GitHub Pages does not read `public/_headers`. Those headers (CSP and caching) apply only if the site is later moved to Cloudflare Pages or put behind Cloudflare.

## Alternative: Cloudflare Pages

```bash
npm run build
npx wrangler pages deploy out --project-name nvidiajetson-hub
```
