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

The production bundle is written to `dist/`. Serve that folder as a static site on the VPS with Caddy or nginx. Hash routing is used, so the server does not need SPA rewrite rules.

## Contrast

```bash
npm run contrast
```

The previous single-file site is archived at `archive/solsticesite.html`.
