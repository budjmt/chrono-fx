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

## Curated pictures

`CURRENCY_IMAGES` and `GALLERY_IMAGES` in `scripts/data/overrides.ts` hold pictures chosen by hand,
mostly for retired currencies that the harvest found nothing for. Besides the file's own licence
tag, which the build checks, a curated picture must pass the currency section of the country's page
in [Commons:Copyright rules by territory](https://commons.wikimedia.org/wiki/Commons:Copyright_rules_by_territory):
a photographer's own licence covers the photo, not a note or coin design that is still in
copyright. So a file is used when its tag rests on the design (a currency or government template,
or age), or the country's rule allows its currency; and not when it is someone's own photo of a
recent design from a country whose rule doesn't, or that has no rule. Photos copied from dealers'
and catalogue sites are not used either.

Searched for on 2026-12-11 and 2026-12-12, by text in several languages, by category, and through
every language's article on the currency, without a usable result:

- No picture of the currency on Commons at all: the Western Samoan pound, Tongan pound, Angolan
  angolar, Guinean franc of 1960–1971, Qatar and Dubai riyal, Bahamian pound, British West Indies
  dollar, Algerian new franc of 1960–1964, Malawian and Zambian pounds, Portuguese Guinean and
  Mozambican escudos, Maldivian rupee, Argentine peso of 1983–1985, Croatian dinar, both Bosnian
  dinars, Macedonian denar of 1992, Latvian ruble of 1992 (the files are of the 1919 ruble), new
  zaïre, Cuban convertible peso, Angolan kwanzas of 1977–1999, Vietnamese đồng of 1978–1985 and
  Uruguayan peso of 1975–1993.
- Pictures exist, but not under that test: the Maltese pound (the Bank of Malta forbids
  derivatives), the Bulgarian levs of 1952 and 1962 (the National Bank requires permission for
  every issue), Chilean escudo (the museum's photos are of designs the Central Bank holds),
  Mozambican metical of 1980–2006 (70 years), Gambian pound (the only coin photo comes from a
  dealer's site), the São Tomé dobra, Nicaraguan córdoba of 1988–1991 and Equatorial Guinean ekwele
  (own photos, with no rule that allows the design), and the Egyptian piastre's catalogue scans
  (copied from a coin catalogue site; a museum photo is used instead).
