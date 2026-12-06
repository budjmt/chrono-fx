# Currency pictures pipeline

Finds freely licensed Wikimedia Commons pictures (one banknote and one coin per denomination) for
currencies missing them, and builds the review page `docs/currency-pictures.html`. Data and the API
response cache live in `.cache/pictures/` (gitignored).

1. **Harvest** (hours; polite: one request every 2 s, retries through outages, resumes where it
   stopped): `node scripts/pictures/harvest.mjs static/data/core/catalog.json 2> .cache/pictures/harvest.log`.
   For large crawls, Wikimedia asks for a contact in the User-Agent: set `CRAWL_CONTACT` in the
   environment for that run (never commit it).
2. **Select** one file per denomination: `node scripts/pictures/select.mjs static/data/core/catalog.json`
   (writes `.cache/pictures/picks.json`).
3. **Review page**:
   `pnpm tsx scripts/pictures/eras.mts .cache/pictures/eras.json`,
   `pnpm tsx scripts/pictures/samples.mts .cache/pictures/picks.json .cache/pictures/eras.json .cache/pictures/samples.json`,
   `node scripts/pictures/review.mjs static/data/core/catalog.json .cache/pictures/picks.json .cache/pictures/eras.json docs/currency-pictures.html .cache/pictures/samples.json`.

4. **Approve**: reviews go in `docs/currency-verdicts.json` (the first run) and
   `docs/currency-verdicts-new.json` (the replacements), each picture judged `ok` or `wrong` with a
   note. `select.mjs` never picks a `wrong` one again, so running it after a review finds the next
   best. Years, values and labels that a file name has wrong, read off the picture, go in
   `fixes.json`. Then `node scripts/pictures/approve.mjs [earlier-picks.json …]` writes the `ok` ones
   to `scripts/data/currency-pictures.json`, which `pnpm data:catalog` reads (see
   `scripts/data/icons.ts`). Commemorative coins and the like are used only where a currency has
   nothing better.
