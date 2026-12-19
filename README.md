# Portfolio

A bilingual static portfolio built with Astro.

## Getting started

Use Node 26.13.1 and npm 12.2.2.

```sh
npm ci
npm run dev
```

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start the development server at `localhost:4321` |
| `npm run check` | Check types and content |
| `npm test` | Run unit tests |
| `npm run build` | Build the static site to `dist/` |
| `npm run test:build-output` | Test the build output in `dist/` |
| `npm run test:browser` | Run isolated Experience tests after `npx playwright install --only-shell chromium` |
| `npm run preview` | Preview the build locally |

## Content

English and Japanese portfolio content lives in `src/content/portfolio/en.json` and `ja.json`. Both files are required and are validated against the collection schema during `check` and `build`.

Add employers to `src/content/portfolio/experience.json` using [the experience schema](src/lib/portfolio-content/schema.ts). Nest roles under employers and contributions under roles. Use `YYYY-MM` for dates and `null` for an ongoing role’s end. The employer name, role title, contribution heading and description refer to keys in each language file’s `experience` object. Keep dates, technologies and URLs in the shared array. An empty array omits both Experience pages and their home page links.

## Deployment

Cloudflare Workers Builds builds `main` with `npm run build` and serves `dist/` as an assets-only Worker configured in `wrangler.jsonc`. See [ADR 0001](docs/adr/0001-public-application-repository.md) for why content lives in this repository and [ADR 0002](docs/adr/0002-assets-only-cloudflare-worker.md) for why the site runs on Workers.

Learn more in the [Astro documentation](https://docs.astro.build/).
