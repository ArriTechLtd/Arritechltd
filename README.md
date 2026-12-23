# arritechltd.com

Astro 7 (server output, Node adapter) with Tailwind CSS 4. No database is needed.

```
npm ci
npm run dev      # http://localhost:4321
npm run check
npm run build && npm start
```

- Company details, brands, services and the sitemap list: `src/data/site.ts`
- Brand colours: `src/styles/global.css`
- Legal text: `src/content/legal/`

## SEO rules

- The live address is `https://www.arritechltd.com`.
- Every address from the previous site must keep answering 200.
- New pages use `<Base noindex>` and stay out of `sitemapPaths` until launch.

## Deploy

There are no GitHub Actions. Push to `main`, then run `deploy/deploy.sh` on the server over SSH.
It builds, tests the build on a spare port, switches PM2 over, and goes back if the check fails.
