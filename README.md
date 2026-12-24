# ChronoFX

**Live app: [budjmt.github.io/chrono-fx](https://budjmt.github.io/chrono-fx/)**

Convert money between currencies **and across time**. Beyond "100 USD in EUR today", ChronoFX answers questions like "What were 50 Deutsche Marks in 1975 worth in today's US dollars?" or "What would £20 today have been worth in 1950?", and shows exactly how it got there.

## Features

- **Current and historical conversion.** Live rates today, and annual exchange rates and price indices from about 1900. Either side can be pinned to a year, or to a month or day during hyperinflation.
- **Hundreds of currencies, including extinct ones** (Deutsche Mark, French franc, Soviet ruble, pre-decimal pound…), linked by cited redenominations and euro fixed rates.
- **Transparent results.** Every step of the calculation is shown with its source and a reliability tier (A official → D rough), plus the range between the two calculation methods.
- **Native sub-units**, e.g. `£2 7s 6d`, in the years that used them.
- **Browse and identify.** Quick search by code, name, country or symbol; an advanced browser with filters; flags, banknotes and coins for each currency; Wikipedia summaries.
- **Shareable links**, favourites and recents, light/dark themes, mobile and desktop layouts, and WCAG 2.2 AA accessibility.
- **No backend.** A static site. Rates are fetched in the browser from Frankfurter, falling back to fawazahmed0 and then a snapshot bundled at build time. A few currencies with only an official rate there use a monthly market rate from the bundle.

## Getting started

Requires Node 26+ (see `.nvmrc`; it has the Temporal API built in) and pnpm 10.

```sh
pnpm install
pnpm dev
```

### Scripts

| Command | Does |
|---------|------|
| `pnpm dev` | Dev server |
| `pnpm test` | Unit and component tests (Vitest) |
| `pnpm test:e2e` | End-to-end tests (Playwright). First run: `pnpm exec playwright install --with-deps chromium firefox`. Set `E2E_PORT` if 4173 is taken. |
| `pnpm lint && pnpm check` | Prettier, ESLint and svelte-check |
| `pnpm build` | Static site in `build/` (serve over HTTP, e.g. `pnpm preview`) |
| `pnpm build:file` | One self-contained `build-file/index.html` that opens from disk |
| `pnpm preview:with <cmd>` | Run `<cmd>` against a temporary preview server (`PREVIEW_URL` is set) |
| `pnpm preview:stop` | Stop any preview servers started from this project |

### Data pipeline

The data in `static/data/` is committed. Regenerate it by hand and review the diff in a PR. Downloads are cached in `.cache/`; pass `--refresh` to re-download.

| Command | Rebuilds |
|---------|----------|
| `pnpm data:catalog` | `core/catalog.json` from Unicode CLDR and Wikidata |
| `pnpm data:history` | `core/history.json` and `core/monthly.json` (World Bank, BIS, Clio Infra, Eurostat) |
| `pnpm data:rates` | `rates/latest.json`, the fallback rate snapshot |
| `pnpm data:assets` | `packs/digital-assets.json`, daily closes of eight digital assets (Coin Metrics, CC BY-NC 4.0). An asset whose answer has a fault keeps its earlier prices; prices corrected at the source are taken with `--accept-corrections` |
| `pnpm data:summary` | `core/summary.json`, per-currency coverage and lineage |
| `pnpm data:details` | `core/details.json`, Wikipedia summaries and sub-units |
| `pnpm data:citations` | Checks curated quotes against their cited sources: those new or changed since they last passed (`--all`: every one) |
| `pnpm data:macrohistory` | Checks prices against the Macrohistory database (downloaded to `.cache/`, never shipped): a drift over 25% in a span fails |
| `pnpm data` | All of the above except citations, plus `data:grades`, then `data:validate`. Steps run side by side where they can, and one whose code, sources and output haven't changed since it last ran is skipped (`--force`: none is) |

## Project structure

```
src/lib/domain/      Pure TypeScript conversion engine (lineage, inflation, FX, reliability)
src/lib/data/        Data loading, live rates, catalog search
src/lib/format/      Locale-aware numbers, money, sub-units and citations
src/lib/stores/      App state (converter, session, preferences)
src/lib/components/  Svelte UI
scripts/data/        Build-time data pipeline and hand-curated corrections
scripts/pictures/    Currency picture selection
static/data/         Generated datasets
```

## Data and reliability

Every value carries a source and a reliability tier, and each result shows the weakest tier it used:

| Tier | Meaning |
|------|---------|
| A | Official: a central bank, statistics office or legal instrument |
| B | Secondary: a reputable compilation, checked where possible |
| C | Uncertain: estimated, proxied or ambiguous |
| D | Rough: order of magnitude only |

Historical figures are estimates, not financial-grade data. Sources include the World Bank, BIS, Clio Infra, Eurostat, Unicode CLDR, Wikidata and Wikimedia Commons; each is credited in the app with its license.

## Deployment

Each push to `main` runs CI (lint, type-check, unit, build, e2e) and then deploys to GitHub Pages (`.github/workflows/ci.yml`), built with `BASE_PATH=/chrono-fx`.

## Documentation

- [docs/spec.md](docs/spec.md): requirements, calculation model, data model, reliability rules and decisions
- [TODO.md](TODO.md): remaining work
- [docs/m6-spec.md](docs/m6-spec.md): sub-units and high-inflation detail
- [docs/research/](docs/research/): data source research, sourcing guide and backlogs
- [AGENTS.md](AGENTS.md) and [docs/research/PROTOCOL.md](docs/research/PROTOCOL.md): how AI agents share research work; tasks in [docs/research/BACKLOG.md](docs/research/BACKLOG.md)
