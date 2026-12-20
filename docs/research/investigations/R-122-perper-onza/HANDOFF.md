# R-122 handoff: the Montenegrin perper and the Sicilian onza

| Field                 | Value                                                                   |
| --------------------- | ----------------------------------------------------------------------- |
| Task                  | R-122                                                                   |
| From                  | Claude Code (Claude Opus 5.5)                                           |
| Date                  | 2026-12-19                                                              |
| Checkout and baseline | `main` at `a2b9f663`; committed data; no changes to the app or its data |
| Report                | [REPORT.md](REPORT.md)                                                  |

## Outcome

Both questions are answered, and both currencies can be added. The onza held about 57.8 g of fine silver; the 62 g is an error in Liganda. Paper perpera went at two to the krone from June
1916, by decree. 1915 stays without a value. **Nothing is to be added until the user decides.**

## Acceptance criteria

| Criterion                               | Met?   | Evidence                                                                                                |
| --------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------- |
| The perper's worth, 1915–1918           | partly | 1916–1918: REPORT.md §1. 1915: two late prices only, so left out                                        |
| Which silver is right for the onza      | yes    | REPORT.md §2                                                                                            |
| A picture of the onza that may be used  | yes    | REPORT.md §2, "Picture"                                                                                 |
| S1–S5                                   | partly | Carboneri was read as a web transcription, unpaginated. The decree of 1916 is read through notes citing it |

## Proposed changes

Entries are suggestions, to be checked against the code when integrating. R-120's draft histories still hold, with the change under 5.

1. **Perper: currency.** `scripts/data/older-currencies.ts`: `X-MEP`, "Montenegrin perper"; aliases перпер, perpera, Montenegro; issuer ME; 1906–1918; 100 para; no symbol.
   Cite: wiki "Montenegrin perper", "was the currency of Montenegro between 1906 and 1918" and "divided into 100 para" (R-120).
2. **Perper: rates.** `scripts/data/curation.ts`, `FX_PEGS`. Nothing for 1915 or 1918.

   ```ts
   {
   	id: 'X-MEP', to: 'X-AHK', ratio: 1, years: [1906, 1914], tier: 'C',
   	note: 'Taken at par with the Austro-Hungarian krone, to which it was equal by law.',
   	cite: book('fabris-2015', 9, 'being 100 Para = 100 Hellers, i.e. 1 Krone')
   },
   {
   	id: 'X-MEP', to: 'X-AHK', ratio: 2, years: [1916, 1917], tier: 'C',
   	note: 'Paper money. Austria-Hungary, occupying Montenegro, set two paper perpera to the krone on 16 June 1916; coins stayed at one krone. An official rate: the paper went on losing value.',
   	cite: doc('novakovic-perper', 'predviđen je kurs u odnosu 1 kruna = 1 kovani perper (srebrni, nikleni, bakarni novac) ili dva papirna perpera')
   }
   ```

   `cite.ts` needs `fabris-2015` (PDF page = printed page − 4; save as `.cache/books/fabris-2015.pdf`) and `novakovic-perper` (the montenegrina.net page). Check that a peg to `X-AHK` is followed on to the
   dollar, and that the app shows 1915 as unavailable and doesn't join 1914 to 1916.

3. **Onza: currency.** `scripts/data/sources/ancient.ts`: `X-ITO`, "Sicilian onza"; aliases oncia, onza siciliana, tarì, Sicily, Palermo; issuer IT; 1785–1820; `metal: 'XAG'`; 30 tarì, 600 grani; no
   symbol. Cite for the units: `book('kelly-cambist-1821', 313, 'Accounts are kept in Onzie, of 30 Tari')`.
4. **Onza: silver.** The same file, a `Standard[]` with hub XAG:

   ```ts
   {
   	years: [1785, 1820],
   	grams: 57.789,
   	low: 56.41,
   	high: 58.36,
   	tier: 'B',
   	how: 'The silver onza of 1785 weighed 2 ounces, 17 trappesi and 8 cocci of Sicily, 68.32 g, at 10 ounces 3 sterlini fine: 57.79 g of silver (derived). Kelly’s assay of scudi in use makes 56.41 g (1821, vol. 2, p. 167; derived).',
   	cites: [doc('carboneri-sicilia', 'del peso di oncie 2, trappesi 17 e coccia 8'), doc('liganda-itsz', '317.368 grams')],
   	source: 'carboneri-1915'
   }
   ```

   Tier B: a reference work's account of the mint's standard, with an assay within 2.4%. C would also be defensible, since the sterlino's size is inferred.

5. **Links,** all `informational: true` in `scripts/data/lineage.ts`:
   - `X-ITO` → `X-ITN`, 1820-12-31, ratio 1/3, B (as R-120).
   - `X-MEP` → `X-YUA`, 1921-09-08, ratio 1, C. This replaces R-120's date and note. Note: "Paper was first taken at 5 perpera to the dinar, and refused from mid-1919. In September 1921 registered holders got one
     dinar a perper up to 5,000 perpera, and one for two above that."
6. **Pictures.** `scripts/data/overrides.ts`:
   - `X-ITO`: icon `INC-435-r Тридцать тари Сицилия Фердинанд III 1793 г. (реверс).png`, `shape: 'coin'`, alt "Silver onza of 30 tarì of Ferdinand III, Palermo, 1793: a phoenix on its pyre". Gallery: `INC-435-a Тридцать тари
     Сицилия Фердинанд III 1793 г. (аверс).png`, alt "The same coin's other side: Ferdinand III, and T. 30 for its value".
   - `X-MEP`: `1 Perper (1912). Kingdom of Montenegro.jpg` and `20Perper(Montenegro).jpg` (R-120). Look at each first.

## Proposed golden tests

- 1 `X-ITO` in 1800 → 57.789 g of silver, ±0.1%, tier B. It must not be near 61.9 g.
- 1 `X-ITO` in 1819 → 3.02 `X-ITN`, ±0.5%: near the legal 3.
- 100 `X-MEP` in 1913 → 100 `X-AHK`, tier C.
- 100 `X-MEP` in 1917 → 50 `X-AHK`, tier C; 17.27 `X-MEP` to the dollar, ±0.1%.
- `X-MEP` in 1915 → no rate.

## Quantitative impact

New currencies only. No builder was run, so nothing was measured. After adding the links, check that `X-ITN`, `X-AHK` and `X-YUA` keep their present routes.

## Decisions needed

1. **Add the onza?** Recommended: yes. Its silver, dates and picture are settled.
2. **Add the perper?** Recommended: yes, with no value for 1915. Montenegro has no money in the app for these years. The alternative is to leave it until a source for 1915 is found.

## Documents to update

On integration: `m0-data-sources.md` (a dated pass), `deep-history-backlog.md`, `data-backlog.md`, `TODO.md`, the Neapolitan ducat's alias "Sicily", and `scripts/pictures/README.md` (the International
Numismatic Club as a source of CC BY-SA 4.0 coin photographs).

## Not checked

- **The decree of 16 June 1916 itself.** Two sources state its rate: the notes of 1917 and Novaković.
- **Carboneri's printed page.** **Download (manual step):** `https://www.eleaml.org/rtfne/2018_stampa/carboneri-1915-estratto-circolazione-monetaria-vol-01-2018.pdf`, to
  `.cache/books/carboneri-1915-extract.pdf`. It is the same extract, and may carry page numbers. Optional.
- **Market prices under the occupation.** **Download (manual step):** the _Cetinjer Zeitung_ issues of September 1917, from `https://anno.onb.ac.at/cgi-content/anno?aid=cet&datum=1917`, to
  `.cache/research/R-122/anno/`. Optional; ANNO checks that a person is asking.
- `pnpm data:citations` was not run: no citation was added.

## Follow-up tasks

- **The Neapolitan ducat's silver, 1784–1817.** The app has 18.5 g; Liganda and Carboneri have about 18.95 g from 1784, and Liganda 19.12 g from 1794. A change of 2.4% to 3.3% (REPORT.md, "Problems found").

## Review (filled in by Claude Code)

**Integrated 2026-12-19,** both, as the user decided ("Add both"). Departures from the proposal:

- **The perper has no `economy`:** no index of Montenegro's prices is known for these years.
- **The onza is in `data-starts.ts`:** onze were counted in Sicily long before 1785, the first year with a silver standard.
- **Two dated events for the perper:** par with the krone on 28 August 1906 (Fabris, p. 9), and two paper perpera to the krone on 16 June 1916 (a voucher of 1917, which cites the order).
- **The alias "Sicily" stays on the Neapolitan ducat too,** which was Sicily's money from 1821.
- **The perper has Montenegro's flag of 1905–1918,** not today's.
- **The onza's silver is computed** from 1,240 cocci, not typed as 57.789.

**Strengthened later on 2026-12-19,** as the user asked; evidence in the report's [addendum](REPORT.md#addendum-bianchini-and-the-signs-2026-12-19). The onza now runs 1735–1839, its
range is 56.41–57.79 g, and its source is Bianchini (1841). Signs: `onʒ` and `perp.`.
