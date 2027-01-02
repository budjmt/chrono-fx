# Lineage gaps: audit of 2027-01-01 (before R-199)

Asked by the user: find currencies with no predecessor or successor and no reason given, and existing links that a
newer catalogue entry now improves. **Nothing in the data or code has been changed.** No task ID is claimed yet.

## Counts (catalogue of 863, 809 links, at 3d6dd0b0; "alongside" links not counted)

- 132 ended with no successor. 12 of them have a cited reason (`scripts/data/sources/endings.ts`), so 120 are unexplained.
- 315 have no predecessor; 9 of those are undated measures (gold, wheat, a day's wage). The app has nowhere to give a
  reason for these: `Details.endings` has no counterpart for beginnings.

The scripts used for the audit are not kept: `pnpm data:validate` now lists any unexplained gap.

## Existing links to revisit (read from the links' own notes)

| Link | Why |
| --- | --- |
| `X-CNZ` → `X-CNW` (1368) | Its note says the Ming's notes are not in the catalogue. `X-CNP` is, and is linked too. |
| `X-XAK` → `X-ESM` (1269) | Its note says the Marinids' money is not in the catalogue. `X-XHF` (1229–1574) is. |
| `X-ITN` → `X-ITQ` (1812) | Ratio 1 is nominal. The decree in Cagiati (1911), quoted in `X-ITQ`'s history, has 100,000 ducats = 440,000 lire: 1/4.4. |
| `X-EGB`, `X-EGG` → `X-EGD` | Notes say "Egypt's next currency in the catalogue"; `X-XAL` (Egypt among its issuers) is now earlier. |
| `X-INA` → `X-INK` | `X-XIG`, `X-XIS` and `X-XWS` now come between. Rapson has the Satraps' coins called kārṣāpaṇas. |
| `X-AFS` → `X-IND` | `X-PKJ` (Lahore jital, 1031) now comes between. |
| `X-ING` → `X-INV` | `X-INZ` (550–711) now comes between. |

## Proposed successors (candidates: quotations read, ratios and dates not yet worked out or checked)

- **The quotation held states the change or a rate:** `X-XEE`→`X-XSC`; `X-XSC`→`X-XEP`; `X-XYU`→`X-INK`; `X-XMD`→`X-XKB`;
  `X-XKB`→`X-XTT`; `X-XTT`→`X-XSH`; `X-NVD`→`X-RUM` (100); `X-XRN`→`X-XRS` (7,200 official); `X-ISG`→`X-ISV` (1/120);
  `X-DEY`→`X-XFD` (1/12); `X-GBK`→`X-GBS` (5); `X-GBB`→`GBP` (4); `X-KGK`→`X-RUE` (1); `X-USS`→`X-SCC` (2);
  `X-USK`→`USD` (1); `X-USH`→`USD` (2); `X-CLT`→`X-CLS` (32); `X-ECQ`→`X-XSD` (8); `X-VER`→`X-XSD` (88);
  `X-USM`→`X-XSD` (20); `X-XYP`→`X-CNL` (50 official); `X-CNK`→`X-CNC` (1930); `X-RUN`→`GBP` (40); `X-ITQ`→`X-ITN` (4.4);
  `X-NGM`→`X-XWP`; `X-COQ`→`X-XSD`; `X-XOX`→`X-XAR` (0.2).
- **Goods counted in the local money, ratio from the app's rates:** `X-VAT`→`X-VAC`; `X-MDT`→`X-MDC`; `X-MAI`→`X-MAC`;
  `X-BBS`→`X-BBC`; `X-AGS`→`X-AGC`; `X-BRA`→`X-PTR`; `X-BRP` and `X-BRK`→`X-BRS`; `X-THC`→`X-THS`; `X-UGC`→`X-KER`;
  `X-SNG`→`X-FRR`; `X-NFC`→`X-NFD`; `X-MBV`→`CAD`; `X-MAF`→`X-MAR`; `X-CRM`, `X-BOC`, `X-COT`, `X-MXH`, `X-MXQ`, `X-PYH`→`X-XSD`.
- **Regional successors (D):** `X-AFB`→`X-XYU`; `X-XIG`→`X-XIS`→`X-INK`; `X-XAL`→`X-XSE` and `X-EGD`; `X-XNB`→`X-XRD`;
  `X-YES`→`X-YEH`; `X-XBR`→`X-ETA`; `X-XCO`→`X-XAM`; `X-INU`→`X-INY`; `X-HUA`→`X-HUD`; `X-XIK`→`X-XTT`; `X-XGH`→`X-UAC`;
  `X-XEK`→`X-XMD`; `X-RSM`→`X-OTA`; `X-MMA` and `X-XGZ`→`X-MMS`; `X-XSH`→`X-UZB`; `X-NOP`→`X-DKM`; `X-JPK`→`X-JPC`.
- **A cited ending instead:** `X-ITE` (Liganda: demonetised without compensation); the prison monies, whose last years
  are those of the accounts found.
- **Still to decide:** `X-CNS`, `X-INX`, `X-IRO`, `X-MMP`, `X-XOP`, `X-TRR`, `ECV`, `X-YUL` (BACKLOG has two conflicting
  rates), `X-SOL`, `X-XMA`, `X-LRL` (R-139's notes propose `GBP`, 1907), and the rest that `gaps.py` lists.

## Left to do

1. Settle the above; work out ratios; write links in `scripts/data/lineage.ts` with quotes, endings in `endings.ts`.
2. Go through the currencies with no predecessor. Many are answered by the links above. The user should decide whether
   the rest get a cited "beginnings" note, which needs a new field and a line on the details page.
3. Tests, `pnpm data:validate`, `pnpm data:citations`, then a landing request. Links also set currencies' colours
   (`src/lib/domain/lineage-colours.ts`), so check those.
