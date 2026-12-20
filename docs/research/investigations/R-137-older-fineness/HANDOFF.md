# R-137 handoff: older currencies that lack a published fineness

| Field    | Value                                              |
| -------- | -------------------------------------------------- |
| Task     | R-137                                              |
| From     | Claude Code (Claude Opus 5.5), 2026-12-20          |
| Baseline | `main` at `51314a8d`; nothing in the app changed   |
| Report   | [REPORT.md](REPORT.md)                             |

## Decision for the user

Which to add. Recommended: places 1 to 5. The Visigothic tremissis (6) is sourced but rough after 611, so it is a matter of taste.

## Proposed entries

As `Standard[]` in `scripts/data/sources/before-1800.ts`, with values from [data/values.csv](data/values.csv). All six codes are free. No symbol is proposed for any.

| Code    | Name; aliases                                                        | Years           | Hub | Units               | `reach` |
| ------- | -------------------------------------------------------------------- | --------------- | --- | ------------------- | ------- |
| `X-XCB` | Crusader bezant; Saracen bezant, Kingdom of Jerusalem, Acre, Tripoli | 1190–1270       | XAU | none                | 0       |
| `X-XAK` | Almohad dinar; masmudina, massamutino, dobla (two)                   | 1147–1269       | XAU | none                | 0       |
| `X-XGA` | Aegina stater; turtle, Aeginetan                                     | 580–431 BCE     | XAG | 2 drachms, 12 obols | 0       |
| `X-XGK` | Corinthian stater; pegasus, colt                                     | 570–243 BCE     | XAG | 3 drachms           | 0       |
| `X-XTY` | Tyrian shekel; Tyrian tetradrachm, Temple tax, thirty pieces of silver | 126 BCE – 66 CE | XAG | none              | 0       |
| `X-XVT` | Visigothic tremissis; triens, Toledo                                 | 584–711         | XAU | none                | 30      |

One link, for reading only: `X-XAM` → `X-XAK`, 1147, 0.618 (derived: 2.277 / 3.687, the Almoravid dinar's gold against the Almohad's; D).

The alias "thirty pieces of silver" is a common identification, not sourced here: leave it out unless a source is cited.

## Before integrating

- Look at each picture. Only Aegina's has been seen. Find ones for Tyre and the tremissis.
- Find each currency's history passage on Wikipedia, and a source for its units.
- Read Hill from archive.org's copy (`handbookofgreekr00hillrich`) so that the quotation can be checked by `pnpm data:citations`.
- Tyre: the Archaeology Data Service's files would replace the choice between 92% and 97%. A person can open them in a browser.

## Not checked

Locatelli, Tomasini, Kurt, Yoon and Ajdler were read as text, not page images; Hill as a page image; Head on a web transcription. No golden test was run.

## Review and integration (Claude Code, 2026-12-20)

The user chose all six on 2026-12-20. They are in `scripts/data/sources/before-1800.ts`, with a golden test.

- **Changed from the first proposal:** the tremissis follows Yoon (2026), reign by reign. The Corinthian stater starts about 570 BCE, not 500, by Kroll and Waggoner.
- **Left out:** "thirty pieces of silver" as an alias, as no source was found for it.
- **All six pictures were looked at.** Tyre's is the half-shekel and the Almohads' is the double dinar; their captions say so.
- **Tyre's silver settled later the same day:** the user downloaded the York archive's spreadsheets, and the value went from 13.39 to 13.60 g (REPORT.md §5).

