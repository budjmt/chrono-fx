# R-030 handoff: metal parities, Argentina and Cuba

| Field    | Value                                                   |
| -------- | ------------------------------------------------------- |
| Task     | R-030                                                   |
| From     | Claude Code research subagent (Opus 5.5)                |
| Date     | 2026-12-13                                              |
| Baseline | `53eb213`, `history-c699bfe35e4c`                       |
| Report   | [REPORT.md](REPORT.md); data in `data/`                 |

## Outcome

Partly answered. Argentina's mismatch is explained and needs no change from 1885. The 1881–84 gap can be filled at
parity. Cuba's Clio series is shown to mix units; a gold parity is sourced, and adopting it is the user's decision.
The yen's leftover question was not addressed.

## Acceptance criteria

- Bounded spans and matched comparisons for each case: yes (CSV).
- Cuba's unit identified before proposing a rate: partly; the series is shown to be mixed; exact units need Denzel.
- S1–S5 and image-checked tables: yes for Agote p. 346 and Roldán p. 74.

## Proposed changes

1. **ARM 1883–84** in `scripts/data/sources/williams.ts`, beside `ARGENTINA_FX`: 1.0365 per US dollar (the gold
   peso's mint parity), tier B, source `williams-1920`. Note: "The paper peso was convertible into gold at par from
   mid-1883 to January 1885 (Williams 1920, pp. 35 and 49): the gold peso's mint parity, 1.0365 to the dollar." Cite
   Williams p. 49, "paper is convertible into gold at par".
2. **Optional: ARM 1881–82** at 1.0365, tier C. Note: "The peso was defined in gold in 1881, but the notes in use until
   mid-1883 were the old ones, 25 to a gold peso (Williams 1920, p. 34): the gold peso's mint parity."
3. **`curation.ts` comment, lines 98–100.** Argentina: "1846–63 unidentified (not pesos per pound); 1864–83 pesos oro
   per pound (matches Agote's 1883 London quotes within 0.5%); 1884 (4.511) anomalous; 1885–98 gold pesos." Cuba:
   "mixes units: 1849–72 12–25% stronger than the gold peso (5.35 per pound, Roldán de Montaud 2004 p. 24); 1869–74
   follows the bank notes' premium; 1875–83 neither."
4. **Cuba, if option A:** CUP 1859–71 at 5.347 per pound, tier C, through the pound. Note: "From the gold peso's
   content, 1.369 g (Roldán de Montaud 2004, p. 24); the notes held their value until 1872."

## Proposed golden tests

- `near(perDollar('ARM', 1883), 1.0365, 0.001)`, tier B.
- `near(perDollar('ARM', 1885), 1.42, 0.01)`: unchanged.
- If option A: `near(perDollar('CUP', 1860), 1.0987, 0.01)`, tier C.

## Decisions needed

1. ARM 1881–82: fill at parity (C) or leave unavailable. Recommended: fill.
2. CUP before 1915: A, gold parity for 1859–71, tier C (recommended); B, A extended to 1897 with a note on the
   depreciated notes of 1872–91; C, leave unavailable. Separately: whether the depreciated notes need a currency of
   their own, using Roldán's premium. Cuba used US currency in 1898–1914 (US Mint 1912 p. 130).
3. ARM 1883: parity (recommended, consistent with Williams's 1885 base) or Agote's market rate, 3.8% stronger.

## Documents to update

data-backlog.md §5 items 1 and 3; BACKLOG R-030; m0-data-sources.md (a dated pass); `cite.ts` BOOKS (roldan-2004,
agote).

## Not checked

Agote 1873–82 pages; Denzel; the cause of the 3.8% gap; the yen.

## Follow-up tasks

- Peso moneda corriente and peso fuerte as catalog currencies (1826–81), using Clio 1864–83 (pesos oro) × 25 and
  Agote 1873–83.
- Transcribe Agote 1873–82.
- Cuba 1898–1914 as US dollar.

## Review (filled in by Claude Code)
