# R-091 handoff: Years older currencies came into use, not their data's first year

| Field                 | Value                                                                                                                                                                                     |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Task                  | R-091                                                                                                                                                                                     |
| From                  | Claude Code research subagent (Claude Opus 5.5)                                                                                                                                           |
| Date                  | 2026-12-15                                                                                                                                                                                |
| Checkout and baseline | `main` at `eb00241` plus the uncommitted working tree (data-starts.ts, the timeline's lead-in); `history-ded75224c920`; colonial codes as renamed in 58b1662 (X-NYC …). Nothing committed. |
| Report                | [REPORT.md](REPORT.md); per-currency rows with quotations in [data/findings.csv](data/findings.csv) and `.json`; sources in [SOURCES.md](SOURCES.md)                                      |

## Outcome

Partly answered. Of the 24 currencies in `DATA_STARTS`, 14 have a sourced earlier year (below), and for one (the
Flemish pound) the series start of 1300 is shown to be the real start. Nine stay open: X-ITM, X-ITP, X-XFL,
X-ESB, X-BEB, X-ROW, X-DEF, X-PAC and X-SCC. For these I recommend keeping the dotted lead-in. Other series
starts elsewhere in the catalog are listed in REPORT.md §4.

## Acceptance criteria

| Criterion | Met? | Evidence |
| --- | --- | --- |
| S1: sources named, quoted, with page or section | yes | REPORT.md §1–3; findings.csv |
| S4: licence and reliability of each source | yes | SOURCES.md |
| A proposed `VALIDITY_FIXES` entry for each currency, or a reason to keep the series start | partly: 14 entries, 1 keep-as-real, 9 open with reasons | below; REPORT.md §3 |
| Which money the year belongs to, and whether the series values the same money | yes | REPORT.md §1, the last column |
| Other catalog currencies whose `validFrom` is only a series start | yes | REPORT.md §4 |

## Proposed changes

1. **File:** `scripts/data/lineage.ts`, `VALIDITY_FIXES`. Add these entries, in the file's comment style
   (`validFrom` is used only for years before the series, so no rate changes):

```ts
	// R-091. The years these moneys came into use; their data start later (data-starts.ts had them).
	// “La monetazione genovese denota le monete coniate dalla zecca di Genova in vari tagli dal 1139”
	// (it.wikipedia, “Monetazione genovese”); Malanima's series from 1252. B.
	'X-ITG': { validFrom: 1139 },
	// “quanto a lire veneziane nessun documento ne fa parola prima del trattato di Berengario” (953):
	// Papadopoli, Le monete di Venezia, vol. 1 (1893), “Origini della zecca”. B.
	'X-XVL': { validFrom: 953 },
	// “Soon after Philip II of France seized the counties of Anjou and Touraine in 1203 and standardized
	// the use of the livre tournois there” (Wikipedia, “Livre tournois”); the unit is older. C.
	'X-XLT': { validFrom: 1203 },
	// The Court of Assizes, October 1672: “a good piece of Eight Spanish Coine … shall be valued and go
	// for six shillings in any payment” (Crosby, The Early Coins of America, 1875, p. 289). C.
	'X-NYC': { validFrom: 1672 },
	// “The legislature of Virginia [in 1645] … established the Spanish piece of eight at six shillings, as
	// the standard of currency for that colony” (Crosby 1875, p. 22). C.
	'X-VAC': { validFrom: 1645 },
	// Lord Baltimore's coins, “he despatched on the 12th of October, 1659” (Crosby 1875, p. 124), lighter
	// than sterling: “equivalent to a 6 s. rating of the Piece of Eight” (Chalmers 1893, p. 6). C.
	'X-MDC': { validFrom: 1659 },
	// “colonial currency denominated in pounds, shillings and pence in 1712” (Wikipedia, “North Carolina
	// pound”): its first paper money, as for the New England pounds. C.
	'X-NCC': { validFrom: 1712 },
	// “Finalment, el 1247, el rei va crear el ral de València” (ca.wikipedia, “Sistema monetari
	// mallorquí”). B.
	'X-ESV': { validFrom: 1247 },
	// “l'any 1300 en que el rei Jaume II de Mallorca creà el sistema monetari mallorquí … basat en la
	// lliura mallorquina com a unitat de compte” (ca.wikipedia, “Seca de Mallorca”). B.
	'X-ESY': { validFrom: 1300 },
	// The Vienna mint: “Die Geschichte der Münze Österreich geht bis in das Jahr 1194 zurück”
	// (de.wikipedia, “Münze Österreich”). C.
	'X-ATP': { validFrom: 1194 },
	// Navarre's own coinage began after its union with Aragon “(1076-1134)” (es.wikipedia, “Sanchete
	// (moneda)”), with “las primeras … emisiones de García Ramírez el Restaurador” (“Moneda en Navarra”). C.
	'X-ESN': { validFrom: 1134 },
	// The albus “is first documented in the coinage treaty between Cologne and Trier in 1372” (Wikipedia,
	// “Albus (coin)”). C.
	'X-DEA': { validFrom: 1372 },
	// “In 1252 he coined his maravedis blancos, or Burgaleses, to replace the sueldos pepiones” (Shaw,
	// The History of Currency, 1895, p. 322): the maravedí of account his table values. C.
	'X-ESM': { validFrom: 1252 },
```

   The full quotations, unabridged, are in findings.csv. Elided quotations (…) should be cited in parts if
   `pnpm data:citations` needs contiguous text. The Wikipedia quotations were read at the revisions in
   SOURCES.md.

2. **X-NJC (New Jersey), after the follow-up check (REPORT.md §6):**

```ts
	// West Jersey, November 1681: “an old England shilling, at eighteen pence, this Province pay”;
	// East Jersey, 1686: “an English crown, which is sterling money, shall pass at seven shillings and one
	// penny” (Leaming and Spicer, Grants, Concessions, and Original Constitutions, 1758; 1881 edn, pp. 434, 286). C.
	'X-NJC': { validFrom: 1681 },
```

   Register Leaming and Spicer (Internet Archive `grantsconcession00newj`, public domain; pp. 286 and 434
   image-checked) with the Crosby entry in item 5.

3. **File:** `scripts/data/data-starts.ts`. Remove X-ITG, X-XVL, X-XLT, X-NYC, X-VAC, X-MDC, X-NCC, X-ESV,
   X-ESY, X-ATP, X-ESN, X-DEA, X-ESM, X-NJC and X-BEG. Keep X-ITM, X-ITP, X-XFL, X-ESB,
   X-BEB, X-ROW, X-DEF, X-PAC and X-SCC.
4. **File:** `scripts/data/sources/ancient.ts`. The entries' comments that say "Malanima's series from 1252",
   "Feliu's series", "From the first year in McCusker's table" and so on would then contradict the catalog. Reword
   each to name the series and point to `VALIDITY_FIXES`. Put the Spufford quotation in X-BEG's
   comment (REPORT.md §2); the user allowed this short quotation on 2026-12-15.
5. **Citations:** register Crosby (1875) in `DOCS` or `BOOKS` (Internet Archive `earlycoinsofamer00cros`;
   public domain; pages image-checked). Chalmers, Shaw and Papadopoli are already registered. The Wikipedia
   quotations need `wiki(...)` cites if `VALIDITY_FIXES` comments are checked. At present they are comments only.

## Proposed golden tests

Catalog `validFrom` for each fixed code equals the proposed year (for example, X-XVL 953, X-ITG 1139, X-ESM
1252). For a code that stays (X-ITM), `DATA_STARTS` still contains it, so the timeline draws its lead-in.

## Quantitative impact

None on rates. Fourteen catalog start years move earlier, by 3 to 247 years (**derived**: X-NCC 1715→1712 is 3,
X-XVL 1200→953 is 247). Check that the converter's year picker doesn't offer years before a series with
nothing to show.

## Decisions needed

Settled by the user on 2026-12-15: Spufford's introduction may be cited, as a short quotation, for X-BEG; the
livre tournois takes 1203 (C).

1. **X-NJC:** 1681 (C, West Jersey's act) or 1686 (B, East Jersey's act, which names sterling as a separate
   money). Both are image-checked in Leaming and Spicer. Recommend 1681.
2. **X-DEF, the Frankfurt unit** (REPORT.md §6). Before 1551 Frankfurt's gulden of account was 216 heller
   (Schneider 2010, p. 106 n. 26), not the app's 240 pfennigs. The 60-kreuzer gulden of 240 pfennigs comes from
   the imperial ordinance of 1551. Options:
   - (a) Make X-DEF the Frankfurt pfennig, the coin Metz measures (factor 1), with `validFrom` about 1160 (C),
     when Frankfurt became a royal mint (Schneider, p. 103). Recommended: it is one real unit, and it has a
     sourced start.
   - (b) Keep the gulden of account. Start its 240-pfennig form in 1551, and find the right factor for 1349–1550
     (216 if Metz's unit is the heller, 108 if it is the 2-heller pfennig) from Metz's Table A10. It keeps its
     lead-in until then.
   Fuchs (1971) couldn't be read (the PDF link is dead and there is no archived copy). It isn't needed for
   either option.

## Documents to update

- BACKLOG.md R-091 (status), INDEX.md (row): done by this handoff.
- `scripts/data/data-starts.ts` and `sources/ancient.ts` comments (Proposed changes 3–4).
- X-RUM: the comment says 1535 but `validFrom` is 1400. Reconcile them (REPORT.md §4).
- The working tree's `data-starts.ts` uses the C colonial codes; `AGENTS.md` still describes the colonial pounds
  as "the state's two-letter code and `D` (`X-NYD`, New York; renamed 2026-12-15)". AGENTS.md needs updating to
  match 58b1662.

## Not checked

- Chalmers's page images (his text layer was used, and reads "6*." for 6s. on p. 6). Papadopoli has no page
  numbers in the Gutenberg text.
- Locatelli (2025) for Florence: the OAPEN server returned a bot check. **Download (manual step):**
  <https://library.oapen.org/bitstream/20.500.12657/101219/1/9781526158147.pdf>, saved as
  `.cache/research/R-091/locatelli-2025.pdf`.
- The West Indian pounds X-GDC, X-DMC and X-MSC (REPORT.md §4).
- Metz (1990), Table A10: whether his "Frankfurt pfennig" is the heller or the 2-heller pfennig (X-DEF's factor
  for 1349–1550). Leaming and Spicer p. 517 (West Jersey, 1693) was read from the text layer only.

## Follow-up tasks

- The West Indian pounds' start years (X-JMC 1671 per Chalmers p. 9; X-AGC; X-KNN; X-KNC), the same question as
  this task's colonial pounds.
- The Portuguese colonial reals' start years (X-CVR, X-GWR, X-MZR, X-STR).
- X-DEF's factor for 1349–1550 (216 or 108, not 240) if the user keeps the gulden of account: a data
  correction, not only a start year (REPORT.md §6).
- The nine open currencies here, chiefly Florence (Locatelli), Milan and Pisa (MEC 14, CNI) and Brabant
  (de Witte).

## Review (filled in by Claude Code)

## Integration

Integrated 2026-12-16 by Claude Code (commit `R-091: …`), with the user's decisions: New Jersey 1681 (C), the livre
tournois 1203 (C), Spufford's introduction quoted for X-BEG, and option (a) for Frankfurt: X-DEF is the pfennig
(factor 1, from about 1160, C), linked at 240 to the South German gulden of 1690. All fourteen proposed
`VALIDITY_FIXES` entries were taken as given, X-NJC with the 1681 act. `VALIDITY_FIXES` now applies to every catalog
currency (build-catalog.ts), not only ISO codes. The `ancient.ts` comments that name a series start were left as
they are, except X-DEF's; X-RUM, the other series starts of REPORT.md §4 and Metz's Table A10 are not done.
Checked: the Wikipedia quotations for the livre tournois, the albus and the North Carolina pound at their
revisions, and the 1681 and 1686 acts in the Internet Archive's text of Leaming and Spicer.
