# R-093 handoff: Continental currency, 1775–1790

Written and integrated in part on 2026-12-15 by Claude Code.

## Outcome

`X-USC`, "Continental currency", 1775–1781, valued in silver through the Spanish dollar by Pennsylvania's scale
of depreciation.

## Decisions (the user's, 2026-12-15)

- Series: Pennsylvania's scale (Phillips, p. 207), over Congress's scale (stops March 1780, understates) and
  Bullock's highest rate (quarterly).
- Code: `X-USC`, filed under the US.
- 1775–1776: at par with the Spanish dollar, D.
- End: 1781; the 1790 funding at one cent on the dollar in a note, no lineage link (the US dollar starts in 1792).

## Integrated

- `scripts/data/sources/phillips.ts`: the catalog entry and `CONTINENTAL_SERIES` (hub silver).
- `cite.ts` (`DOCS`: `phillips-1866`, `bullock-1895`), `sources/index.ts`, `source-context.ts`, `overrides.ts`
  (`FILED_UNDER`), `ancient.ts` (`ANCIENT`, `ANCIENT_FX`, `ANCIENT_CITES`), `build-details.ts` (`SECTION_FOR`:
  the article's "Continental currency" section; page graded B).
- Golden test: "values Continental currency by Pennsylvania's scale of depreciation (R-093)".
- Research notes: m0-data-sources.md, "Continental currency, 1775–1781 (2026-12-15, R-093)".

## Acceptance criteria

S1–S5 met for what is integrated. Lineage links to the state pounds are not proposed: they are valued in the same
silver, so they already convert through it, and their fixed ratings of the dollar (7s 6d in Pennsylvania) were
for coin, not the Continental bills.

## The link to the US dollar (2026-12-16)

At the user's request: `X-USC` → `USD` on 4 August 1790 at 100, B, `informational` (lineage.ts), pinned in the
golden test. A converting `X-XSD` → `USD` (1792, par) was tried, so that "convert then inflate" could reach US
prices before 1792, and backed out: it gave the Spanish dollar yearly rates of 1 to the dollar for 1792–1821 in
place of its silver, moved its weight before 1792 (5% in 1600), and changed the summaries of 221 currencies (rate
coverage before 1792 for every currency that reaches the dollar). Five tests caught it. The diff is not kept; it
was three lines (the link's `informational` dropped, `primary` on it, `primarySuccessor` on `X-XSD` → `MXP`).

## Still open

0. A route from Continental currency to dollars and US prices before 1792 that leaves the Spanish dollar's silver
   alone: for the user to decide whether it is wanted, then an engine change (resolve a currency not yet in use to
   a predecessor without generating yearly rates from the link).

1. The new-tenor notes of 1780, which circulated to 1790 (Bullock, pp. 137–138).
2. Monthly values for a high-inflation episode: the CSV holds Pennsylvania's months.
3. Pictures of the notes.
