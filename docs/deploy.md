# Deployment (Cloudflare Pages)

Not deployed yet. Production deploys need maintainer approval.

- Build command: `npm run build`
- Output directory: `out`
- Node version: 22+
- Custom domain: `nvidiajetson.collabnix.com` (CNAME to the Pages project)

`public/_headers` sets security headers and long-lived caching for `/_next/static/*`. Manual deploy:

```bash
npm run build
npx wrangler pages deploy out --project-name nvidiajetson-hub
```
