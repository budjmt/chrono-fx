# R-203: lineage reasons from history, not from the catalogue

2027-01-02, Claude Code, at the user's request, after [R-199](../R-199-lineage-gaps/REPORT.md). The user's rule: a reason is never
that the app lacks or hasn't found something. It is a fact of history, and where history doesn't settle it, the text says
what is known and what isn't. The user also asked for better evidence for the regional successors, and for an answer on
Liberia and Italian Somaliland.

## Result

- No reason for a beginning or an ending, and no lineage note, mentions the app or the catalogue. At the start 157
  beginnings, 6 endings and about 190 notes did. `pnpm data:validate` now fails on one.
- 135 links in `scripts/data/sources/lineage-evidence.ts` say what came between the two moneys, with a source. 70 of them are
  still regional successors: no source gives a rate between the two, and the ratio compares two values (derived).
- All 135 are shown only. The one conversion that changes is the lira of Italian Somaliland in 1941.

## Liberia

Liberia went from its own dollar to sterling itself. In 1919 the money in use was "almost entirely British Gold and Silver
Coin" (Gardner 2014, accepted version, p. 19). Coins of the West African Currency Board date from after 1912, and Liberians
objected to them, so Wikipedia's "British West African pound" in 1907 can't be right. In 1942–43 the British coins were
bought in at $4.00 to the pound, and were taken for taxes until 30 June 1943. The link `GBP` → `LRD` is new.

## Italian Somaliland

The British set 480 lire to the pound, 24 to the East African shilling, in March 1941 for all Italy's African territories
(Rennell 1948). The official 71.25 was called fictitious, and bazaars gave over 300. The app had used Italy's rate for
1941. That year is now 480 to the pound, B, about a sixth of its former value.

## Links replaced

| Was | Now | Why |
| --- | --- | --- |
| `X-XAD` → `X-EGM` | `X-EGF`, 969 | The Fatimid dinar came first in Egypt |
| `X-XAH` → `X-EGM` | `X-XIK`, 1297 | In Iraq and Iran the Il-khans' dirhams followed |
| `X-AMT` → `X-OTA` | `X-EGM`, 1375 | The Mamluks took the kingdom; the Ottomans came in 1517 |
| `X-YER` → `X-YEM`; `X-NGK` → `X-XWP`; `X-TDT` → `X-FRR` | `X-ATT` | The Maria Theresa thaler stood between |
| `X-RUS` → `X-SUA` | `X-RUE`, 1920 | Soviet paper of the older rouble's line replaced the notes |
| `X-OTK` → `X-ROW` | `X-NLL`, 1774 | The leu is named after the Dutch lion dollar |
| `X-UZB`, `X-UZV` → `X-SUB` | `X-SUC`, 1923 | A conference of March 1923 |
| `X-PTR` → `MOP`; `X-XSD` → `X-SSD` | from `MXP` | The Mexican dollar was the coin in use |
| `X-XRP` → `X-AHG` | `X-FRR`, 1808 | French money came first, the Austrian only from 1814 |
| `X-XMA` → `X-IDG` | `X-CNW`, 1350 | Java paid in Chinese cash for two and a half centuries |
| `X-TTB` → `X-TTC` | `GBP`, 1825 | Tobago went to sterling, not to Trinidad's pound |
| `X-USW` → `X-NJC`, 1710 | `X-NYC` | Wampum lasted longest in New York; the rate of 1681 stays |
| `X-JPS` → `X-JPR` | `JPY`, 1875 | The ryō ran beside the rice; stipends turned to money in 1875 |

Links that became a reason, since neither money replaced the other: `X-AFB` → `X-XIG`, `X-XSH` → `X-UZV`, `X-XBD` → `X-CNL`,
`X-XGK` → `X-XAR`, `X-YEH` → `X-ETA`, `X-EGG` → `X-EGD`, `X-INZ` → `X-INV`, `X-XKH` → `X-LKR`, `X-MMP` → `X-XGZ`, `X-DOR` → `X-DOT`,
`X-MXQ`, `X-BOC` → `X-XSD`. Dropped, as another predecessor is better: `X-XSD` → `ARM` and `X-ESE`.

## Decisions the user may want to change

- **Stated rates took the place of derived ones** where a source gives one, even if the two moneys' values differ from it:
  `X-XWS` → `X-ING` is 16 (a grant of 447–448, for Gupta silver), against 54 by metal; `X-VNQ` → `X-ICP` is 6.5 (1934), against
  4.5; `X-XKS` → `X-RUE` is 1.754 sheep to the rouble (a tax valuation).
- **Tobacco to the Virginia pound** is dated 1758, by the Two Penny Act, at 120 lb; the market price was about twice as high.
- **The Ragusan perpera goes to the French franc.** The Austrian gulden, from 1814, is named in the note only.
- **Java's silver goes to Chinese cash**, a foreign coin, because that is what people there then used.
- **The Nepalese mohar to the Tibetan tangka** was proposed and not made: they are of two countries. It is a reason.

## Limits

- Six research agents read the sources, one for each region. Every quotation was matched by script against a saved text.
  Those from books and documents listed in `cite.ts`, and from English Wikipedia, are also checked by `pnpm data:citations`. The
  others (`read`) are not checked again, and many rest on OCR that was not compared with the page image.
- The eight weakest reasons (`X-PHK`, `X-IDC`, `X-INB`, `X-DMC`, `X-GDC`, `X-VCC`, `X-NOP` and `X-ITP`) were rewritten from better sources in [R-208](../../BACKLOG.md#r-208).
- Undated changeovers: `X-XGZ` → `X-MMS`, `X-IDC` → `X-IDG`, `X-DEO` → `X-DEF`. Their dates are where the known values end.
- The terms of 23 newly cited works were not read (`licences.ts`).
- Not opened: Woytek and Butcher (2015) on Trajan's drachms in Arabia (HTTP 429). Several Italian university repositories refused (403).
- Some first and last years in the catalogue don't agree with what was read: [R-207](../../BACKLOG.md#r-207).
