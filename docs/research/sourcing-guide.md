# Research sourcing and citations

How to find, check, cite and record the data behind this converter: exchange rates, price indices,
currency changes (lineage), symbols, flags and pictures. It applies to anyone adding or correcting
data, people and AI agents alike. The rules it puts into practice are in the spec, §6.3 (data
governance and reliability); open work is in [data-backlog.md](data-backlog.md); what each source
is and what has been done with it is in [m0-data-sources.md](m0-data-sources.md). How AI agents divide and hand over research work is in
[PROTOCOL.md](PROTOCOL.md).

## The rules in brief

1. **Nothing rests on unstated knowledge.** Every value, ratio, date or symbol comes from a named
   source. Every hand-curated fact carries a verbatim quote that the citation check can find in the
   source.
2. **Wrong is worse than missing.** If a value is wrong and nothing sourced replaces it, remove it:
   the app then says no rate is available. Don't fill a gap with a guess.
3. **Rate what you know.** Every data point has a tier (A Official, B Secondary, C Uncertain, D
   Rough). Choose it by what the source supports, and say why in the note when it's not obvious.
4. **Leave a trail.** Every change gets a reason in the code, an entry in the research notes, and a
   test that pins the corrected figure.
5. **Respect access controls and licences.** Use honest clients, keep within rate limits, never get
   round a bot check, and use pictures only under a free licence.

## Choosing a source

### Preference order

| Data                | First choice                                       | Then                                                                                | Last resort                                                    |
| ------------------- | -------------------------------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Exchange rates      | World Bank (1960 on), BIS, IMF                     | Federal Reserve tables, IMF par values, Clio Infra (before 1957), printed yearbooks | Penn World Table "market+estimated" (rated C)                  |
| Price indices       | World Bank, BIS, Eurostat                          | Clio Infra rates to extend back, IMF World Economic Outlook for gaps                | Printed yearbooks (League of Nations, UN), IMF country reports |
| Currency changes    | The governing law, central-bank or ISO 4217 notice | Encyclopedia or numismatic reference (Wikipedia, checked)                           | None: leave the link out                                       |
| Symbols, flag dates | CLDR, Wikidata                                     | A quote in the Wikipedia article                                                    | None: leave it out                                             |
| Pictures            | Wikimedia Commons, free licence                    | CC0 museum collections (Smithsonian, Met, Rijksmuseum)                              | None: the glyph badge                                          |

A source lower in the table can still win for a particular year when the higher one is shown to be
wrong there. That decision is recorded, as described next.

A symbol that is only the ISO code is a last resort. Where the country's documents write the code
(SRD, MOP), use CLDR's symbol for the home locale (`$`, `MOP$`) or a form cited from another of
its documents (`FG`, `FC`, `R`). Keep the code only when no source gives anything else (the tolar's
SIT).

### When sources disagree

Don't pick the more "official" one by default. Work out which is internally consistent and agrees
with outside evidence:

- **Check the year-on-year changes, not the levels.** Two series on different bases can agree on
  every change. A series that jumps where the other doesn't has usually changed base or unit.
  Example: Lesotho's World Bank index resumes in 1999 37% lower, while the IMF's runs on smoothly.
- **Check against neighbours bound to the same anchor.** Lesotho's loti is pegged to the rand, so its
  prices rose with South Africa's (+22%) and Eswatini's (+23%) over 1996–99, not fell 37%.
- **Beware coincidences that look like continuity.** The World Bank's afghani series runs smoothly
  across the 2002 redenomination (47.5 then 47.26). It looks like a restated series, but the earlier
  years are the old afghani's official rate. They had been multiplied by 1,000 by mistake.
- **Check official against market.** Under exchange controls the official rate can be nominal.
  Liberia's 1995–97 figures are market rates, not the 1.00 parity, and must not be labelled
  "official".
- **Check units and denominations.** Sources restate the past in later units (Iraq's 1971–2002 rates
  in a unit 6,441 times the dinar; Rhodesia in the 2006 Zimbabwe dollar). A ratio between two
  sources equal to a lineage factor is a unit problem, not a disagreement.

- **Look for months that don't move.** A database can carry one month's rate back over the months before it.
  The BIS has 137 rupiah for every month from January to July 1967. The central bank had 94 in January, so
  the World Bank's yearly 149.58, the mean of those months, was wrong too.
- **Don't trust one matching average.** That 149.58 also equals the mean of the free market's rates, by chance.
  Compare the months before saying which rate a yearly figure is.

Write the reasoning into the entry's comment and the research notes, with the numbers.

### When a country had several exchange rates

Common from the 1940s to the 1970s. The example is Indonesia, 1962–67
([R-172](m0-data-sources.md#indonesias-rupiah-in-196366-2026-12-28-r-172)).

1. **List the rates by date and by what each applied to:** exports, imports by class, visitors, the
   government's own payments. The official rate can be one that almost nobody paid.
2. **Add up what an exporter received.** It can have four parts: the surrender rate, certificates that
   could be sold, dollars that could be kept, and taxes. Leaving one out can halve the answer: Indonesia's
   certificates alone gave about 1,600 for 1965, and with the kept dollars about 2,740.
3. **Don't let one dated rate stand for the year.** Certificate prices moved monthly. Taking April 1964's
   520 to hold to December gave 460 for the year, where the published average is 788.
4. **Look for a published "effective exchange rate"** before building your own. Economists worked them out by
   year for many countries. One series on one definition beats a figure pieced together for each year.
5. **Test that series by rebuilding a part of it** from dated rates, in a year that has them.
6. **Say where the measure changes.** If the series has to switch from one rate to another, put the switch
   where the system changed, and write it in the note and the research notes.

### When to leave a year empty

The user's rule (2026-12-28): a year stays empty only until there are better data. An estimate or an official rate is
used, at the tier it deserves (D or E), and the note says what it is and how far the market was from it. The exception is
a rate at which practically nobody could convert, such as the yen's to the dollar in 1942–45. An older note that says a
year was "left empty by decision" means it was waiting for better data, unless it gives this reason.

### Honest labelling

Describe a source as what it is. When the auditor pointed out that the Penn World Table's Iraq
figures are "market + estimated" with an undocumented method, the note was changed to say so,
instead of calling them market rates. Say "the index covers Cairo only", "expatriate households
only", "food, fuel and rent until 1941": the `scope` field of a yearbook entry exists for this.

## Kinds of source and how to use each

### Datasets fetched by the pipeline

Registered in `SOURCES` ([sources/index.ts](../../scripts/data/sources/index.ts)) with `name`, `url`,
`license` and a `ref` in the shape of `Reference` (type, author, date, title, detail, container,
url, retrieved). Each also needs an entry in `CONTEXT` ([source-context.ts](../../src/lib/data/source-context.ts))
saying what it's used for and its usual tier. Validation fails on a source no data uses and on a
context entry with no source. A dataset that only rates values, without supplying them (Reinhart
and Rogoff's premia), is registered in the build when used (`srcIdx`).

Fetched files are cached in `.cache/sources/`, which is gitignored. The cache's newest file dates the
history's references, so keep picture and catalog caches out of it (`.cache/catalog/`,
`.cache/pictures/`).

### Files the pipeline can't read directly

When a source comes as an old binary format, or needs reshaping, derive a small committed table from
it, with the script that made it:

- [derive/parallel-premia.py](../../scripts/data/derive/parallel-premia.py) turns Reinhart and Rogoff's
  `.xls` and Ilzetzki–Reinhart–Rogoff's `.xlsx` into
  [sources/parallel-premia.json](../../scripts/data/sources/parallel-premia.json).
- Record the source workbook's name and sheet in the JSON's `source` field, and the derivation in the
  research notes.

### Printed tables (yearbooks, central-bank bulletins, IMF reports)

Used for gaps no database fills: League of Nations and UN statistical yearbooks, the Fed's _Banking
and Monetary Statistics_, ESCWA abstracts, IMF country reports.

1. **Work from page images, not the OCR layer.** Scans' text layers misread digits. Render the page
   (`pdftoppm -r 200 -f N -l N`), zoom on the rows you need, and read them off the image.
2. **Record exactly where.** Table number, printed page, the index's base and unit, and every
   footnote that limits it (city only, excludes rent, provisional). The PDF page and the printed page
   usually differ by a fixed offset; note it in m0-data-sources.md.
3. **Cross-check another edition.** Later yearbooks revise earlier figures. Prefer the later
   (Southern Rhodesia 1938: 89.0 provisional, 89.8 revised). Treat a value that disagrees with its own
   monthly figures as a misprint (Egypt 1931: printed 121, months 134–142, next edition 138).
4. **Transcribe into code with the source on every entry.** Price indices go in `YEARBOOK_CPI`
   ([un-yearbooks.ts](../../scripts/data/sources/un-yearbooks.ts)) with `source`, `where`, `values`,
   `tier` and `scope`. Exchange rates go in a small source module (see [fed-bms.ts](../../scripts/data/sources/fed-bms.ts),
   [pwt.ts](../../scripts/data/sources/pwt.ts)).
5. **Choose how the run joins the series:**
   - Default: chained at both ends, only if the two agree within 10% across the gap.
   - `replaces: [from, to]`: drop the database's years first, for values that are wrong.
   - `chain: 'end'`: chain at the year after the run only, and move the earlier years to join it.
     Use it when the database's level across the run is wrong but its changes either side are right
     (Egypt 1921–38).
   - `seed: true`: the run becomes the base when no database covers the economy (Rhodesia).
   - `separate: [from, to]`: a run before the main series. It's chained at the latest common year, or
     kept apart if you add a break year to `CPI_BREAKS`. Across a hyperinflation, chain only on an
     official comparison of the two sides (Germany 1913 and 1924, Hungary 1938 and 1946).

### Where to look for exchange rates of about 1945–1975

Sources that gave dated rates no database has, or explained them:

| Source                                                                                                         | Good for                                                                                                                            | How to get it                                                                                                                  |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| World Bank country reports of the time (`documents1.worldbank.org`)                                            | Monthly rates from the central bank, and what exporters kept after tax. Look in the statistical appendix, often a volume of its own | Direct download. Try later reports too: their tables repeat and extend the earlier ones                                        |
| GATT balance-of-payments consultations, series `BOP/` (`wto.org/gatt_docs`)                                    | How a multiple-rate system worked, with the dates it changed                                                                        | Direct download. The text layer is rough: check quotes on the page image                                                       |
| NBER books on trade regimes and employment (`nber.org/chapters`)                                               | Yearly effective exchange rates for exports and imports, with the method                                                            | Free to read. The PDF refuses scripts and direct links (403): open it in a browser from the chapter's page                     |
| US Commerce Department, _International Commerce_, weekly (`archive.org`, items `sim_international-commerce_…`) | Certificate prices, visitors' rates and rule changes, within weeks of the event                                                     | Search each issue's `_djvu.txt`. `_djvu.xml` gives the scan's leaf; read the printed page number off the image, as they differ |
| US Treasury, _Treasury Reporting Rates of Exchange_, quarterly (`govinfo.gov`, `GOVPUB-T63_100-…`)             | One rate for every country each quarter, as a check                                                                                 | Direct download, one file a year. They are for the government's own accounts, and can lag for months                           |
| The country's own decrees                                                                                      | The rate, what it applied to, and the day it took effect                                                                            | Indonesia's are at `peraturan.bpk.go.id`, which refuses scripts: use a browser. "In force" can be later than "signed"          |
| Theses in university repositories                                                                              | Tables and references to the local sources                                                                                          | Read the data appendix first: it says which rate was used and why                                                              |

Two that need care: figures from the IMF's yearbooks can be in the old unit after a currency reform (Indonesia's
235 for 1965–67), and a newspaper article can repeat Wikipedia's figures without saying so.

### Collectors' sites

Use them to find what is missing (a currency, an issuer, a date), then cite something else.
[R-171](investigations/R-171-collector-sites/REPORT.md) compared the catalogue with several:

- **Compare both ways:** what they have that we lack, and what we have that they lack. Most apparent gaps
  are another name for something we have, or a choice already recorded, so check the backlog first.
- **ABanknote** and the **Atlas of Money** can be read by a script. uCoin, Colnect and onlinecoin.club refuse them.
- **Numista** has an API that needs a free key (2,000 requests a month). Look up named items only: its terms
  forbid extracting the catalogue, even in small steps, and its data is not kept in the repository.
- **Their pictures** are not free to reuse unless the site gives an open licence for that picture.

### Wikipedia and other quotable texts

Wikipedia is a secondary source (tier B), used for dates, ratios, symbols and flag adoption where
nothing official is at hand. It's used only through a verbatim quote:

```ts
cite: wiki('Kyrgyz som', 'replacing the Russian ruble … at a rate of 1 som = RUR 200');
```

- **Quote the sentence that states the fact.** "It was adopted on 11 November 1975" beats an
  infobox field. Infoboxes aren't in the text the check reads.
- **Quote enough to be unambiguous, no more.** Several quotes can be passed as an array. They are
  matched case-insensitively with whitespace normalised (non-breaking spaces count).
- **Don't quote a claim that something is obvious.** "Obviously", "of course", "as is well known" and the like tell the
  reader to take a statement on trust. Leave the words out, or quote the evidence instead, unless the passage itself
  gives the reason. A test in `histories.test.ts` looks for them in quoted histories.
- **Quoted histories tell a story; length alone doesn't show it.** The passage that proves a rate is seldom enough. The
  passages of a page should say why the thing was money, what it bought or who was paid in it (a named person, place or
  scene if a source has one), and when it stopped, in order of time. Count the characters in each piece as well as in
  all: seven clipped phrases can pass a length test. A currency without a Wikipedia article needs more, as the
  passages are all its text. `histories.test.ts` holds the goods in `goods-histories.ts` to 400 characters and an average
  piece of 90, which is a floor and not the aim.
- **One sentence alone is a weak passage, from a book or from Wikipedia.** (User's rule, 2026-12-31.) The exception is a
  sentence that carries a lot: several figures, or a scene or a reason told in full. Otherwise take in the sentences
  beside it, if they are about the currency, or find another passage. Start where the reader can tell who or what is
  meant, never at "They" or "At that time". The same goes for an article whose opening is one sentence: name the section
  to add in `SECTION_FOR` (`build-details.ts`). `thin-passages.test.ts` counts the sources that give a page only one
  thin sentence, and the count may only go down.
- **Check the quote says what you claim.** A sentence giving the wrong year (the Rhodesia and
  Nyasaland federation "in 1956") is not a source for the right one. Leave the entry out instead.
- **Public-domain books** go in `DOCS` in [cite.ts](../../scripts/data/cite.ts), such as the CIA World
  Factbook editions (`factbook(1995, 'Iraq', '…')`), and are checked the same way.
- **Books and papers we have as PDFs** go in `BOOKS` in cite.ts (new ones in `.cache/books/`), cited with the printed page:
  `book('hanke-kwok-2009', 353, '…')`. Keep the PDF under `.cache/` (git ignores it; most books
  are under copyright, so they are never committed), set `file` to its path and `offset` so that
  printed page `n` is PDF page `n + offset`, and point `url` at the publisher's page or DOI.
  `pnpm data:citations` reads each PDF once into `.cache/books/` (`pdf_text.py`, PyMuPDF; pages
  without a text layer, or with one that extracts as gibberish, are read with Tesseract), then checks the quote is on the cited page or runs
  on to the next. Tesseract reads only the quoted pages and the page after each, when every citation of the book
  gives its page, so a long scan without a text layer takes seconds; a quote on the wrong page of such a scan is then
  reported as not found. A long OCR run prints its progress every 25 pages and saves them as it goes
  (`.cache/books/<id>.json.partial`), so a run that is stopped resumes where it left off. Otherwise it says which page
  a quote is really on. Words broken over a line ("hyper-
  inflation") and ligatures are joined; a quote broken by a running head over a page turn is cited
  as two quotes. A book whose PDF isn't held where the check runs is reported, not skipped: hand
  its check to whoever has the PDF. Needs PyMuPDF (`PDF_PYTHON`, default
  `~/.local/share/pdf-tools/bin/python`) and, for scans, Tesseract (`TESSERACT`, or on `PATH`).
  Where a scan's own text layer garbles the quoted page, `ocrPages` has Tesseract read it instead,
  in English unless `ocrLang` names another of its languages: `ita_old` for 18th-century Italian,
  which keeps the long s as ſ where English OCR reads f (the check compares ſ as s). Its traineddata
  file goes in Tesseract's `tessdata` folder (from `tesseract-ocr/tessdata_best` on GitHub). OCR's
  remaining slips are corrected with `fixes`, from the page image.

Where curated facts live, each with a `cite` (all registered in [citations.ts](../../scripts/data/citations.ts)):

| List                                      | File         | For                                                                       |
| ----------------------------------------- | ------------ | ------------------------------------------------------------------------- |
| `FX_EXCLUDE`                              | curation.ts  | Values wrong in a source (with `keep` for a replacement source)           |
| `UNIT_RESTATEMENTS`                       | curation.ts  | A source reporting an area's years in another unit                        |
| `EXCHANGE_CONTROLS`                       | curation.ts  | Quoted periods when the official rate didn't reflect the market (rated C) |
| `EXPLAINED_MOVES`                         | curation.ts  | An event explaining an extreme one-year move (otherwise rated D)          |
| `FLAG_ERAS`                               | overrides.ts | A flag's years, where Wikidata doesn't date them                          |
| `CITED_SYMBOLS`                           | overrides.ts | An older code's own symbol (TL, not ₺, for the 1922–2005 lira)            |
| `ARTICLES`, `FORMER_NAMES`, `PRE_DECIMAL` | overrides.ts | Article choice, search aliases, pre-decimal subdivisions                  |

### Currency changes (lineage)

Each link in [lineage.ts](../../scripts/data/lineage.ts) is `link(from, to, date, ratio, tier, cite)`.
`ratio` is old units per new unit (1,000 old francs = 1 new: `ratio: 1000`).

- **Tier follows the citation:** A for the governing instrument (EU regulation, ISO amendment,
  central-bank notice) and, where it gives both the day and the ratio, for a central bank's own later account
  or an IMF report of the time; B for a reference work checked against its text, C when several ratios
  applied (name the one used in `note`), D when no source states it (avoid).
- **A better source for the day alone doesn't replace the source of the ratio.** List it beside it (`ALSO`).
- **Date only to the precision the source gives.** A year if it gives a year.
- **The reason is history, never the catalogue.** A link's note, and the reason shown where a currency has no predecessor
  or successor (`sources/beginnings.ts`, `sources/endings.ts`), says what people used before or after, with a source. "The
  app has no earlier money", "the next currency in the catalogue" and "no source found" are not reasons (the user,
  2027-01-02, R-203). If a money came between two that are linked, name it. If history doesn't settle it, say what is known
  and what isn't, with a source. `data:validate` rejects the commonest wordings.
- **Several successors:** a currency that split (RUR → RUB, KGS, KZT, AMD) needs one link marked
  `primary: true`, or amounts in it can't reach the present.
- **Validity years:** where CLDR has a currency's years wrong, fix them in `VALIDITY_FIXES`, citing the
  source in a comment.

## Rating and notes

Pick the tier from spec §6.3, then:

- **Downgrade on evidence, not on suspicion.** A quoted control period or a measured parallel premium
  rates an official rate C (over 10% where two studies agree on it, over 50% where only one has it). An unexplained extreme move is D until a cited event explains it.
- **The note says what the user should know:** what the value is (official, market, estimated), what
  it covers, what was done to it (chained, moved, restated), and the source. Keep the wording stable
  across years so consecutive years share a note, which keeps `history.json` small. The parallel
  premium is banded (10–25%, 25–50%…) for that reason.
- **Prefer "unavailable" to a bad number,** and a declared break to a chain across a hyperinflation
  (Iraq 1990, Djibouti 1989), unless an official comparison joins the two sides.

## Pictures and other media

- **Free licences only:** public domain, CC0, CC BY, CC BY-SA. The build checks each Commons file's
  licence (`isFreeLicense`) and drops one that fails.
- **The design matters too.** A museum's CC0 covers its photograph, not a banknote's design. Recent
  notes are often still copyrighted by the central bank. Commons applies country rules for this, so
  prefer Commons, and treat recent issues from other sources with care.
- **Credit by link.** The app credits a picture by its Commons file name and licence; artist fields
  aren't shown.
- **Search and review.** The picture pipeline is in [scripts/pictures/](../../scripts/pictures/README.md).
  Its picks are reviewed by eye on [docs/currency-pictures.html](../currency-pictures.html) before they
  go into the app.

## Getting the material

- **Honest client:** send `User-Agent: chrono-fx (research)`. For large crawls
  (hundreds of requests to one site), Wikimedia asks for a contact. Set `CRAWL_CONTACT` in the
  environment for that run. Never write a personal address into committed code or docs.
- **Rate limits:** space requests (2–3 s for Wikimedia APIs), honour `Retry-After` on 429, and back
  off on errors. Cache every response (the pipeline's fetchers do), so re-runs don't hit the server.
- **The Wayback Machine:** fetch its pages with `scripts/dev/wayback.sh <url> [timestamp]`, which every session shares:
  one queue, a cache in `.cache/wayback`, and a full stop when the Archive refuses (HTTP 429). The citation checker uses it too. It has no API key that
  raises its limits. They are 600 pages and 30 lists of captures (CDX) a minute, as its staff told the makers of the
  [`wayback`](https://wayback.readthedocs.io/) library, and it also
  [blocks what looks automated](https://blog.archive.org/2026/09/15/an-update-on-wayback-machine-access/), by address.
- **No getting round access controls.** Don't bypass bot checks (AWS WAF challenges, captchas), spoof
  browsers, or use mirrors to dodge rate limits. When a site needs a person (a registration form, a
  script-driven download), ask for the file instead.
- **A site that refuses a script may still open in a person's browser.** The NBER and Indonesia's law database
  do. Reading a few named pages that way is fine, unless the site's terms or `robots.txt` forbid it. It is not for
  collecting pages in bulk. If a human test appears, stop and record it.
- **Manual downloads go inline in the backlog.** Put a `**Download (manual step):**` line under the
  item that needs it, with the exact URL and the file name to save in `.cache/sources/`. Remove it
  once the file is in and the item is done.
- **Licences of data:** record each dataset's terms in `SOURCES.license` (CC BY 4.0, "public domain,
  citation requested", "published by the authors for research use, with citation"). The app is
  non-commercial, which some terms require.
  A law or other document cited for a currency change or event has its licence in
  [scripts/data/licences.ts](../../scripts/data/licences.ts), with where it was read. Every source needs one:
  a test fails without it. Never guess an open licence; say "no terms found" where none is stated.

## Recording the work

For each change:

1. **Code:** the entry, with a comment giving the reason and the numbers.
2. **Research notes:** a dated "pass" section in [m0-data-sources.md](m0-data-sources.md), covering
   what was wrong, what was used, the figures and the rule.
3. **Backlog:** close or update the item in [data-backlog.md](data-backlog.md), and log what remains
   open, with the source that would close it.
4. **Test:** a golden test in [golden.test.ts](../../src/lib/domain/golden.test.ts) pinning the
   corrected figure, its tier, and what must not happen (no premium note on a market rate).

## Checks before you finish

```sh
pnpm data:history   # and data:catalog, data:summary, data:details as relevant
pnpm data:validate  # coverage, ranges, lineage, plausibility, every source described
pnpm data:citations # fetches cited articles and checks new or changed quotes (--all: every quote)
pnpm data:macrohistory # prices against the Macrohistory database (18 economies), drift over 25% fails
pnpm vitest run <files>        # the tests of what you changed, src/lib/domain/golden.test.ts among them
```

The CI session runs the rest, for every session's changes together: all the tests, `pnpm check`, `pnpm lint` and the
browser tests. Ask it as [AGENTS.md](../../AGENTS.md#full-checks-and-landing) describes.

Read the build's own report too: its lists of rated-D years, unexplained moves, source disagreements
over 5%, and dropped Clio series often show the next problem. The debug page's sample values ($1 in
each currency and year) caught the afghani's ×1,000 error.
