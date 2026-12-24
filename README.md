# SolsticeAI

Static site for [solsticeai.ml](https://solsticeai.ml).

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production bundle is written to `dist/`. Serve that folder as a static site.

Cloudflare Workers Builds deploys `dist/` through `wrangler.jsonc`. Wrangler runs `npm run build` before `wrangler deploy` or `wrangler versions upload`.

## Contrast

```bash
npm run contrast
```

The previous single-file site is archived at `archive/solsticesite.html`.
