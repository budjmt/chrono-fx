# R-199: lineage gaps, and why a currency has no predecessor

2027-01-02, Claude Code, at the user's request: find currencies with no predecessor or successor and no reason given, and
links that a newer entry now improves; then, for a currency with no predecessor, show a cited reason. The counts and
candidates it started from are in the [audit](AUDIT.md).

> **Superseded in part by [R-203](../R-203-lineage-reasons/REPORT.md) (2027-01-02):** reasons and notes that rested on what the app holds were
> rewritten from history, and several links below were replaced. What is said here of Liberia and of the 1941 lira is corrected there.

## Result

Every dated currency now has a predecessor or a cited reason for having none (`scripts/data/sources/beginnings.ts`), and
every ended one a successor or a cited reason (`endings.ts`). `pnpm data:validate` fails if one has neither, or has a
reason and a link. The undated measures (gold, wheat, a day's wage) need neither.

The links are in `scripts/data/sources/lineage-gaps.ts`. All are shown only: each currency converts by its own value, so
no conversion changes.

## How a link was chosen

- **A source states the change or the rate** (`stated`): the source's rate.
- **One gave way to the other, or ended beside it, and both have a value in that year** (`valued`): the ratio is the two
  values in the app's data, derived.
- **The next money of the same place, with no changeover** (`regional`): the same, or the nearest two years where they
  share none, which the note names. Tier D or E.
- No link joins two different regions. Where no money of the place comes before or after, it has a reason instead.

## Existing links changed

| Link | Change |
| --- | --- |
| `X-ITN` → `X-ITQ` | Ratio 1 (nominal) → 1/4.4, B: a decree puts 100,000 ducats at 440,000 lire (Cagiati) |
| `X-INA` → `X-INK` | Removed: the Satraps', Satavahana and Indo-Greek coins now come between |
| `X-AFS` → `X-IND` | Removed: the Lahore jital (`X-PKJ`) now comes between |
| `X-CNZ` → `X-CNW` | Note: the Ming's notes are now in the catalogue |
| `X-XAK` → `X-ESM` | Note: the Hafsid and Marinid dinar is now in the catalogue, and linked |
| `X-EGB`, `X-EGG` → `X-EGD` | Note: Egypt’s next money of its own; `X-XAL`, earlier, was Alexander’s |
| `X-ING` → `X-INV` | Kept: `X-INZ` is of western India |

## Decisions the user may want to change

- The pounds of seven American colonies and of Jamaica are not shown as replacing sterling, which went on there. Each has a
  reason that says so.
- Liberia's dollar goes to sterling in 1907, though the country took the British West African pound: the app has that pound
  only from 1912.
- Lira to East African shilling in 1941 uses the occupiers' 24 to 1, not the pre-war value, about six times as high.
- Prison moneys that may still be in use (`X-USP`, `X-USR`, `X-GBV`) have an ending that says their last year is that of the last account found.
- The Haikwan tael goes to the customs gold unit at 1.50 (1930). R-171 proposed no link, since the rate turned tariffs over and was not an exchange; the note says so.
- The ratio of `X-IDS` → `X-IDM` is nominal (1, tier E): the app has no year with a value for both.

## Limits

- "The app has no earlier money of …" is a statement about the catalogue, not about history. An earlier money may exist.
- Many changeover dates are the first or last year the app has for a currency, as the notes say.
- Dates of conquest were not checked beyond the articles quoted. Where no source was read, the note does not give one.
