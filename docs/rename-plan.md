# Plan: rename to "chrono-fx"

The app is currently **Temporal Currency Converter** (page title, heading, README, package name
`temporal-currency-converter`, storage prefix `tcc:`); the folder is `currency-time-converter`,
which no code refers to.

## Name evaluation

**For "chrono-fx"**

- Short, easy to type, and works as a URL, package name and folder name.
- Reads as "time + exchange": FX is standard finance shorthand for foreign exchange.
- Removes a real ambiguity: the app uses the JavaScript Temporal API, so "Temporal" in the name
  suggests a technology rather than what the app does.

**Against**

- **FX covers only half the app.** Much of what it does is inflation ("£20 in 1950 in today's
  money") with no exchange at all.
- **FX also means effects.** "Chrono FX" can read as a video or audio plugin outside finance.
- **"Chrono" is crowded:** games, watch marketplaces and date libraries, so the name is hard to
  search for and to make distinctive.
- **The written form needs settling:** "Chrono FX", "ChronoFX" or "Chrono-FX".

**Verdict:** workable, best paired with a plain subtitle such as **Chrono FX: money across
currencies and time**, which covers inflation and readers who don't know "FX". Before
committing, search for existing products called Chrono FX and check the domains you'd want.

## Alternatives

| Name             | For                                                                                                          | Against                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- |
| Yearworth        | Says exactly what the app answers: what money was worth in a given year. Distinctive and easy to search for. | Doesn't mention currencies.                                   |
| Era FX           | Same idea as chrono-fx, shorter and less crowded.                                                            | The same FX drawbacks.                                        |
| Then & Now Money | Plain English anyone understands.                                                                            | Long; the "&" is awkward in a URL (`then-and-now`).           |
| WorthThen        | Short, phrased like the question people ask.                                                                 | Odd as one word.                                              |
| Valuta           | An old word for currency, and elegant.                                                                       | The everyday word for currency in several European languages. |
| Coin & Calendar  | Memorable, and fits the coin and banknote pictures.                                                          | Sounds a bit like a gift shop.                                |

Recommendation: **Yearworth** for something distinctive, or **chrono-fx with the subtitle** for
the finance feel.

## Steps

### 0. Before starting

- Commit the current work first, so the rename is a separate commit that's easy to review.
- Settle the forms: display name `Chrono FX`, slug `chrono-fx`, storage prefix `chrono-fx:`.

### 1. Names users see

- `src/routes/+page.svelte`: the `<title>` and the `<h1>` (add the subtitle here if used).
- `README.md`: the heading, and the intro sentence if it names the app.
- `e2e/converter.test.ts`: the test that checks the heading text.

### 2. Package and tools

- `package.json`: `name` → `chrono-fx`; run `pnpm install` so the lockfile follows.
- User-agent strings sent to outside servers by the data scripts, in four places: move them into
  one shared constant (e.g. `chrono-fx (data pipeline)`), with no personal contact details.
  - `scripts/data/sources/fetch.ts`
  - `scripts/data/sources/wikimedia.ts`
  - `scripts/data/cite.ts` (two requests)
  - `scripts/rates/fetch-rates.ts`
- `.claude/agents/i18n-finance-reviewer.md` and `.claude/agents/financial-history-auditor.md`
  name the app in their instructions.

### 3. Saved settings (the only step that isn't find-and-replace)

- Preferences are stored under `tcc:prefs:v1`, in `src/lib/stores/prefs.svelte.ts`
  (`STORAGE_KEY`) and in the theme script that runs before the page loads, `src/app.html`.
- Renaming the key alone would wipe every visitor's favorites, recent currencies, settings and
  last conversion. Instead:
  - change `STORAGE_KEY` to `chrono-fx:prefs:v1`;
  - on load, fall back to the old key when the new one is empty;
  - on the first save, write the new key and delete the old one.
- `app.html` needs the same fallback, or the theme flashes on the first visit after the rename.
- Add a unit test for the migration in `src/lib/stores/prefs.svelte.test.ts`.
- Optional: name the single-file build `chrono-fx.html` instead of `index.html` (set in
  `vite.config.ts`), since that file is passed around on its own.

### 4. Outside the code

- Rename the folder `~/dev/currency-time-converter` → `~/dev/chrono-fx`, then delete
  `.svelte-kit/`, `build/` and `build-file/` and rebuild.
- Claude Code keeps this project's memory under a path derived from the folder
  (`~/.claude/projects/-home-mcohen-dev-currency-time-converter/`); move it to
  `-home-mcohen-dev-chrono-fx/` so memory and session history carry over.
- Git: there's no remote yet, so create the repository under the new name when adding one.
- Optional: a new favicon to match.

### 5. Verify

- Search case-insensitively for `temporal-currency`, `Temporal Currency`, `currency-time` and
  `tcc:`, excluding `node_modules`, the builds and `static/data`. The only hit should be the old
  storage key, kept on purpose for the migration.
- `pnpm lint`, `pnpm check`, unit tests and end-to-end tests.
- Manually: with an old `tcc:prefs:v1` entry in storage, load the app and confirm the theme,
  favorites and last conversion survive.
- Rebuild the single-file version and open it from disk.

About a dozen lines across 10 files, plus the storage migration. The folder rename comes last,
outside a coding session.
