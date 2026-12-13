# R-050 handoff (second packet): the solidus's debasement, the hyperpyron, the stavraton, a later wage, Merovingian gold

| Field | Value |
| --- | --- |
| Task | R-050 |
| From | Claude Code subagent in the research role (Claude Opus 5.5) |
| Date | 2026-12-13 |
| Checkout and baseline | `main` at `53eb213`, history `history-c699bfe35e4c`; uncommitted catalog and overrides changes in the tree, unrelated to these series. No production files written; no builders run |
| Report | [2026-12-13-gold-report.md](2026-12-13-gold-report.md); data in [data/2026-12-13-gold-standards.csv](data/2026-12-13-gold-standards.csv) and [data/2026-12-13-doc3-table3.csv](data/2026-12-13-doc3-table3.csv) |

## Outcome

Partly answered. The stavraton's fineness and weight are found (DOC 5), so it can be added. Measured finenesses
close the solidus's two gaps (1034–1041, 1056–1058) and correct 680–1033, where the app treats the coin as pure.
DOC 5's weights and Morrisson and Cheynet's Table 2 correct the hyperpyron after 1092, most of all 1304–1352
(−24%). A Byzantine gold wage is already in the app; the same source supports carrying it into the hyperpyron.
Merovingian gold is not answered from open sources: I recommend leaving it out until the 2010 assay paper is read.

## Acceptance criteria

| Criterion (TASK.md) | Met? | Evidence |
| --- | --- | --- |
| 1. Decision for each target; measured fineness kept apart from tariff | yes for the solidus, hyperpyron, stavraton and wage; partly for Merovingian gold | Report §§A–F; nominal weights (Table 4, `SOLIDUS_GRAMS`) labelled as such |
| 2. S1–S5 and the sourcing guide: source, locator, quote, units, licence; tables visually inspected; derived values labelled | yes | Report "Sources found"; DOC 3 Table 3, EHB Table 2, DOC 5 pp. 46 and 230, Prou pp. XXIV and LXV image-checked. EHB Table 5 (p. 931) and Table 18 read from the text layer |
| 3. Existing result, proposed value, differences, units, dates, coverage, representative conversions, risk | yes | Report "Comparison with the app" and "Quantitative impact" |
| 4. Dispositions, inaccessible evidence, failed searches | yes | Report "Unverified leads", "Gaps", "Searched without result" |

## Proposed changes

All in `scripts/data/sources/ancient.ts` unless stated. Grams are of fine metal; coins per ounce follow from
`perOunce`. Quotes are as printed (check them with `pnpm data:citations` once the books are registered).

0. **File:** `scripts/data/cite.ts`, `BOOKS`. Add three books (PDFs into `.cache/books/`, not committed):
   - `'grierson-doc3-1973'`: Grierson, P. (1973). _Catalogue of the Byzantine coins in the Dumbarton Oaks Collection
     and in the Whittemore Collection_, vol. 3, part 1. Dumbarton Oaks. `url: 'https://archive.org/details/docoins-3'`,
     file `DOCoins_3-1_WEB_text.pdf`, `offset: 12`.
   - `'grierson-doc5-1999'`: same series, vol. 5, part 1 (1999). `url: 'https://archive.org/details/docoins-5'`,
     file `DOCoins_5-1_WEB_text.pdf`, `offset: 16`.
   - `'prou-1892'`: Prou, M. (1892). _Introduction au catalogue des monnaies mérovingiennes de la Bibliothèque
     nationale_. Paris: Rollin et Feuardent. Only if decision 2 goes ahead. Pages are roman; PDF page = roman + 4.
   Licence for the DOC volumes: CC BY-NC-ND 4.0 (archive.org metadata), as for the EHB already registered.

1. **Entry:** `SOLIDUS_STANDARDS[0]` (312–1033) split into four. **Replaces:** one B point of 4.48 g.
   - 312–490: unchanged (4.48 g, low 4.45, high 4.51, B). Add the cite
     `book('morrisson-2002', 919, 'restored by the reforms of Valentinian (367/8) to a level higher than 99%')`.
   - 491–679: grams 4.48, **low 4.32**, high 4.51, B. `how`: "From Anastasios, about 98% gold: 4.32 g fine by
     Morrisson's averages, up to 4.51 g; taken as 4.48 g, as Harper's prices in gold are." Cite
     `book('morrisson-2002', 928, 'instead of 98% and 4.41 g for the period 491–668')` and
     `book('morrisson-2002', 928, '(4.20 g instead of 4.32 g)')`.
   - 680–912: grams **4.20**, B. `how`: "From the 680s, 96% gold in a coin of 4.36 g on average: 4.20 g of gold."
     Cite `book('morrisson-2002', 928, 'Starting in the 680s, however, both the gold content and the weight were reduced (to 96% and 4.36 g on average')`
     and `book('morrisson-2002', 931, 'Justinian II–Leo VI 695–912 97.3')`. Was 4.48 (−6.25%).
   - 913–1033: grams **4.5 × 0.944 = 4.248**, low 4.185 (93%), high 4.275 (95%), C. `how`: "From Constantine VII,
     a coin of 4.5 g at about 94% gold by assay (93% to 95%): 4.25 g of gold." Cite
     `book('morrisson-2002', 931, 'Constantine VII 914–959 94.4')`,
     `book('grierson-doc3-1973', 39, 'Gravimetric analyses show them fluctuating between 920/1000 and 975/1000 fine')`.
     Was 4.48 (−5.18%). C, not B, because the 4.5 g weight is nominal.

2. **Entry:** new standard 1034–1041 (fills a gap; now E). Write it with the existing helper changed to take a
   percentage, or as a literal: grams **4.5 × 0.900 = 4.05**, C, `how`: "Michael IV: a coin of 4.5 g at 90.0% gold
   by assay: 4.05 g of gold." Cite `book('morrisson-2002', 931, 'Michael IV 1034–41 90.0')`,
   `book('morrisson-2002', 931, '*Average rates for the histamenon nomisma.')`.

3. **Entries:** the five `debased(...)` reigns move from Wikipedia carats to Morrisson's assay averages, keeping
   4.5 g and the same years. Cite form `book('morrisson-2002', 931, '<row>')`; `source: 'morrisson-2002'`; tier C.
   | Years | Row to quote | Fineness | Grams | Was | Change |
   | --- | --- | --- | --- | --- | --- |
   | 1042–1055 | `Constantine IX Monomachos 1041–55 87.0` | 87.0% | 3.915 | 3.9375 | −0.57% |
   | 1068–1071 | `Romanos IV Diogenes 1068–71 70.0` | 70.0% | 3.150 | 3.000 | +5.00% |
   | 1072–1078 | `Michael VII Doukas 1071–78 58.1` | 58.1% | 2.6145 | 2.625 | −0.40% |
   | 1079–1081 | `Nikephoros III Botaneiates 1078–81 35.8` | 35.8% | 1.611 | 1.500 | +7.40% |
   1059–1067 keeps Wikipedia's 18 carats (Morrisson has no row); add the cite
   `book('grierson-doc3-1973', 41, 'in the 1050\'s it dropped to about 18 carats')`. The Wikipedia quotes may stay
   as second cites.

4. **Entry:** new standard 1056–1058 (fills a gap; now E). Grams **4.5 × 0.74 = 3.33**, low 3.24 (72%), high
   3.42 (76%), C. `how`: "Theodora to Isaac I: a coin of 4.5 g at about 74% gold (72% to 76%), the mean of five
   histamena assayed by specific gravity: 3.33 g of gold." Cite
   `book('grierson-doc3-1973', 41, 'in the 1050\'s it dropped to about 18 carats')` and a quote from Table 3, p. 40,
   e.g. `'76, 73 (2), 72'` (check how the citation checker reads the table; if it fails, cite the p. 41 sentence
   only). **Derived:** (76 + 73 + 73 + 72 + 76) ÷ 5 = 74.0.

5. **Entry:** `HYPERPYRON_STANDARDS` re-based on Morrisson and Cheynet's Table 2 (p. 816) and DOC 5's weights.
   `source: 'morrisson-cheynet-2002'`. **Replaces:** Wikipedia's 4.45 g at 20.5, 19.25, 15 and 12 carats.
   | Years | Weight (DOC 5) | Gold (Table 2) | Grams | Tier | Was | Change |
   | --- | --- | --- | --- | --- | --- | --- |
   | 1092–1203 | 4.35 g | 82% (79–86%) | 3.567 (3.437–3.741) | C | 3.801 C | −6.16% |
   | 1204–1258 | 4.35 g | 73% (70–73%) | 3.176 (3.045–3.176) | C | 3.569 D | −11.03% |
   | 1259–1281 | 4.10 g | 65% | 2.665 | C | 2.781 C | −4.18% |
   | 1282–1294 | 3.6 g | 59% | 2.124 | C | 2.225 D | −4.54% |
   | 1295–1303 | 3.6 g | 56% | 2.016 | C | 2.225 D | −9.39% |
   | 1304–1352 | 3.6 g | 47% | 1.692 | D | 2.225 D | −23.96% |
   Cites: `book('morrisson-cheynet-2002', 816, '12th century 82 20 86')` and the row for each period
   (`'mid-13th century 73'`, `'1261–82 65'`, `'1282–94 59'`, `'1294–1303 56'`, `'1303–53 47'`);
   `book('morrisson-2002', 933, 'the hyperpyron did not fall below 19 carats')` and
   `book('morrisson-2002', 933, 'the initial rate of 86% (20½ carats)')` for 1092–1203's range;
   `book('morrisson-2002', 933, 'from around 17 carats (70%) during the period 1230–60')` for 1204–1258's low;
   `book('grierson-doc5-1999', 42, 'The average weight of twelfth-century Byzantine hyperpyra is about 4.35 g')`;
   `book('grierson-doc5-1999', 43, 'under Michael VIII the average falls to about 4.10 g')`;
   `book('grierson-doc5-1999', 43, 'under Andronicus II the average is down to 3.6 g')`.
   Note text for 1304–1352: "Weight after Andronikos II (1328) not known; his 3.6 g is kept." Keep the Wikipedia
   cite for the last coins struck under John VI.

6. **New currency** (decision 1): `X-XBT`, "Byzantine stavraton", aliases `['stavraton', 'stavrata', 'silver
   hyperpyron', 'perpero d’argento']`, `issuers: ['X-BYZ']`, `region: 'europe'`, `validFrom: 1367`, `validTo: 1453`,
   `metal: 'XAG'`, `kind: 'national'`, `wiki: 'Stavraton'` (check the article exists). Series
   `{ id: 'X-XBT', hub: 'XAG', reach: REACH, anchors: anchorsOf(STAVRATON_STANDARDS) }`, `source: 'grierson-doc5-1999'`:
   | Years | Weight | Silver | Grams of silver | Tier | Quotes |
   | --- | --- | --- | --- | --- | --- |
   | 1367–1394 | 8.5 g | 91–95.5% | 7.93 (7.735–8.118) | C | p. 42 `'the stavraton of ca. 8.5 g, falling in due course to ca. 7.4 g, created probably in 1367'`; p. 46 `'The majority of them fall between 910/1,000 and 955/1,000'` |
   | 1395–1424 | 7.2 g | 92.8% | 6.68 | C | p. 214 `'The weight of the stavraton was reduced to ca. 7.2 g'`; p. 230 `'as against 92.8% (6 specimens)'` |
   | 1425–1448 | 7.09 g | 90.4% | 6.41 | C | p. 230 `'indicating a mode of 7.09 g'`; p. 230 `'90.4% Ag (8 specimens)'` |
   No point for 1449–1453 (fineness 91.3% only; no weight). Validity runs to 1453; the app will say no rate for
   1449–53 unless `reach` carries the last point.

7. **Lineage** (`ANCIENT_LINK_QUOTES` or lineage.ts, informational): `X-XBH` → `X-XBT`, 1367, ratio 0.5 (hyperpyra
   per stavraton: a stavraton was half a hyperpyron), C. Cite
   `book('grierson-doc5-1999', 42, 'with a value of half the debased hyperpyron of the mid-century')` and
   `book('morrisson-cheynet-2002', 817, '2 stavrata of ca. 8.5 g silver represented the value of a gold hyperpyron of 1353')`.
   Shown, not converted through: the gold hyperpyron had ended in 1353.

8. **Entry:** a second wage anchor beside `byzantineWage()`, in the hyperpyron (decision 3). Years 1092–1300,
   value 25 (days per hyperpyron, 250 ÷ 10), tier D, hub `'X-XBH'`. `how`: "A modest Byzantine wage, 1092–1300:
   about 10 gold coins a year, now the hyperpyron, over 250 working days: 25 days of work to the coin. A cook and a
   servant in late 13th-century Constantinople had 10 hyperpyra a year, probably with board." Cites:
   `BYZANTINE_WAGE_CITES` and `book('morrisson-cheynet-2002', 866, 'Delehaye, Typika, 134')` (or a fuller quote the
   checker can find on the table page). Needs a variant of `byzantine()` that takes the hub.

## Proposed golden tests

In `src/lib/domain/golden.test.ts`, the "Roman and Byzantine solidus" block (`OZ = 31.1034768`):

```ts
// Morrisson p. 928: 4.20 g of gold from the 680s (was 4.48).
near(amount(run(1, 'X-XRS', 800, 'XAU', 800, 'cti')) * OZ, 4.2, 1e-4);
// Michael IV, 90.0% by assay (p. 931): a point, not an interpolation.
const m4 = run(1, 'X-XRS', 1037, 'XAU', 1037, 'cti');
near(amount(m4) * OZ, 4.05, 1e-4);
expect(m4.ok && m4.tier).toBe('C');
// Theodora to Isaac I, about 74% (DOC 3 Table 3).
near(amount(run(1, 'X-XRS', 1057, 'XAU', 1057, 'cti')) * OZ, 3.33, 1e-4);
// Nikephoros III: 35.8% (was 8 carats, 1.5 g).
near(amount(run(1, 'X-XRS', 1080, 'XAU', 1080, 'cti')) * OZ, 4.5 * 0.358, 1e-4);
// 500 unchanged: 4.48 g, so Harper's wheat in gold still agrees.
near(amount(run(1, 'X-XRS', 500, 'XAU', 500, 'cti')) * OZ, 4.48, 1e-4);
// The hyperpyron under Andronikos II's successors: 3.6 g at 47%.
near(amount(run(1, 'X-XBH', 1320, 'XAU', 1320, 'cti')) * OZ, 3.6 * 0.47, 1e-4);
// The stavraton after Manuel II's reform: 7.2 g at 92.8% silver.
const st = run(1, 'X-XBT', 1400, 'XAG', 1400, 'cti');
near(amount(st) * OZ, 7.2 * 0.928, 1e-4);
expect(st.ok && st.tier).toBe('C');
// The wage in the hyperpyron, D.
const w = run(1, 'X-XBH', 1200, 'X-XWG', 1200, 'cti');
near(amount(w), 25, 1e-6);
expect(w.ok && w.tier).toBe('D');
```

The existing assertion `near(… 'X-XRS', 1080 …, 1.5, 1e-4)` changes to `4.5 * 0.358`.

## Quantitative impact

See the report's "Quantitative impact". Largest changes: the hyperpyron 1304–1352 (−24%) and 1204–1258 (−11%);
the solidus 680–912 (−6.25%) and 913–1033 (−5.2%). Coverage: 11 solidus years move from E to C; 82 new years of
a Byzantine silver currency. Unchanged: conversions to wheat and wages in the coin's own hub, the 500 CE results.
Risk: any golden test or snapshot that pins `X-XBH` or `X-XRS` in gold after 680; the informational solidus →
hyperpyron ratio (about 8 becomes about 7.5).

## Decisions needed

1. **Add the stavraton as a new currency (`X-XBT`), or extend `X-XBH` as a silver unit of account to 1453?**
   Recommend a new currency: it was a coin of a different metal, and the hyperpyron after 1353 was only a unit of
   account (2 stavrata). Extending `X-XBH` would mix gold and silver hubs in one series and leave 1353–1366 empty
   inside it.
2. **Merovingian gold: add a D–E tremissis now, or wait?** Open evidence gives the legal weight (1.331 g, Prou),
   typical 7th-century weights (1.15–1.20 g) and one summary of assays (92–94% falling to 31–61% c. 640,
   Loveluck). A model would be about 1.24 g of gold c. 575–628 (D) and 0.36–0.73 g c. 640 (E), with nothing firm
   for 641–675. Recommend waiting, and asking for the manual download below. Coins of 31–61% gold were mostly
   silver, so a gold-only valuation would understate them.
3. **Carry the 10-a-year wage into the hyperpyron (1092–1300, D)?** Recommend yes: the authors' "from the sixth to
   the thirteenth century" covers it, and Table 18's late-13th-century cook and servant at 10 hyperpyra fit. The
   caveat: those are servants of foundations, probably fed.

## Documents to update

- `docs/research/deep-history-backlog.md` §2.5: the solidus line ("4.45–4.51 g of gold to 1033 … each reign's
  carats from Wikipedia, 1042–1081, C") would become the assay-based standards. "Not added: the stavraton … since
  Wikipedia gives its weight but not its fineness" (around line 453) is answered by DOC 5 p. 46.
- `docs/research/BACKLOG.md` R-050: "a Byzantine wage in gold" is already in the app (550–1092, D); what remains is
  only the hyperpyron-era extension.
- `docs/research/m5/byzantine-gold.md` §C: its 1092–1204 hyperpyron row has "(OCR garbled; check image)"; Table 2
  is now image-checked (report §C).
- `docs/research/m0-data-sources.md`: a dated pass if these are integrated.

## Not checked

- **Download (manual step):** Blet-Lemarquand, Bompaire and Morrisson, "Platine et plomb dans les monnaies d'or
  mérovingiennes", _Revue numismatique_ 166 (2010), 175–198, PDF from
  https://www.persee.fr/doc/numi_0484-8942_2010_num_6_166_2934 (Persée disallows automated clients). Save as
  `.cache/research/R-050/rn-2010-blet-lemarquand.pdf`. Settles decision 2.
- EHB Table 5 (p. 931) and Table 18 (pp. 864–866) were read from the text layer only; their rows quoted here are
  simple and agree with DOC 3 and m5's earlier reading, but render PDF pages 1059 and 978–980 to confirm.
- DOC 4 (1081–1261) for hyperpyron weights under Nicaea; DOC 5 Appendix 2 for row-level stavraton assays.
- `pnpm data:citations` was not run on the proposed quotes (no BOOKS entries exist yet for DOC 3 and DOC 5).

## Follow-up tasks

- Merovingian gold by mint and reign from the RN 2010 assays, once the PDF is supplied (continues R-050).
- Hyperpyron weights 1204–1261 and 1328–1353 from DOC 4 and DOC 5's catalogue entries.
- The stavraton's last years (1449–1453) and Venetian-zone hyperpyra of account (Crete, Ragusa) in Table 18.

## Review (filled in by Claude Code)
