# R-100 handoff: Currency events: pegs, devaluations, revaluations and floats

Research agent: Claude Code subagent, 2026-12-16 · Revision compared: `573be55` · Report: [REPORT.md](REPORT.md) ·
Records: [findings.json](findings.json) · Proposals: [data/proposed-events.tsv](data/proposed-events.tsv) ·
Sources: [SOURCES.md](SOURCES.md)

## Outcome

Partial. The IMF par values of 1946–1969 and 1971–72 and the interwar suspensions of gold are done to the day, with
quotes; the IMF's 1970 and 1971 reports, the interwar returns to gold and most post-1972 events are not. 266 records;
257 proposed for the app (219 new events, 21 existing events dated to the day, 5 confirmed, 9 to review), 17 not.

## Acceptance criteria

- S1–S5 (sourcing guide): every record names its source, page and a verbatim quote; tables read from page images,
  marked in `read_from`; derived figures marked with their formula. Licences in SOURCES.md.
- "Each event with its date to the day where a source gives it": yes; where a source gives only a month or a year
  the record keeps it and the proposal uses the year.
- "The rate as the instrument states it": `rate_as_stated` in each record; `rate` is units per `against`.
- "The events already here that it would change": REPORT.md, "Comparison with the app", and the `existing` field.

## Proposed changes

All in `scripts/data/currency-events.ts`, using its `event({...}, cite)` form. `data/proposed-events.tsv` has one row
per record with the action, `currency`, `date`, `kind`, `rate`, `against`, `tier`, a draft `text`, the record id,
source and printed page. The quote for `cite` is the record's `quote` in findings.json (table rows: quote the cells
the citation check can find, or the row as printed).

1. **Register the sources** (Claude Code, cite.ts `BOOKS`): `imf-ar-1947` … `imf-ar-1972` (one per report used:
   1947–1969 and 1972; `imf-ar-1965` exists), with `file: '.cache/research/R-100/imf-ar/arYYYY.pdf'` or moved to
   `.cache/books/`, `url` the imf.org archive URL, and the offset (printed page + offset = PDF page; the records give
   both, e.g. AR 1950: 13, AR 1968: 15, AR 1972: 13). `imf-pr-1949-09`: the FRASER PDF (pages unnumbered; cite by
   PDF page). `fed-bms-1941-1970` and `lon-yearbook-1934-35` exist; BMS needs the offset −5 (printed 1038 = PDF 1033)
   if it is cited by printed page.
2. **Add** the 219 rows marked `add`. Their `source` would become `event-<doc id>` as the file's `event()` helper
   does for documents.
3. **Date or confirm existing events** (rows marked `change existing`): replace the Wikipedia citation with the
   official one, set the day and the tier (A for IMF records, B for BMS and League). Exact values:
   - CAD 1949 → `1949-09-19`, rate 1.1, A (IMF press release No. 100); CAD 1950 → `1950-09-30`, A (AR 1951, p. 44);
     CAD 1962 → `1962-05-02`, rate 1.08108, A (AR 1962, p. 56); CAD 1970 → `1970-06-01`, B (BMS, p. 1037).
   - NOK 1949 → `1949-09-18`, rate 7.14286, A (No. 94). NLG 1949 → `1949-09-20`, A (No. 102). BEF 1949 →
     `1949-09-21`, A (No. 105). X-FRR 1949 → `1949-09-20`, B (AR 1950, p. 88).
   - X-FRR 1958 → `1958-12-29`, rate 493.706, B (BMS p. 1038; the IMF's agreement was December 27, AR 1959 p. 134).
   - ESP 1959 → `1959-07-17`, A (AR 1960, p. 124; BMS has July 20 as effective). ESP 1967 → `1967-11-20`, rate 70
     against USD, A (AR 1968, p. 96), or keep 168 against GBP with the new date.
   - FIM 1967 → `1967-10-12`, rate 4.19997, A. FRF 1969 → `1969-08-10`, rate 5.55, B (BMS). NLG 1961 →
     `1961-03-07`, B (BMS). JPY 1971 → `1971-12-20`, rate 308, A (AR 1972, p. 62, derived from 334.400 per SDR).
   - JPY 1931 → `1931-12-13`; NOK 1931 → `1931-09-29`; SVC 1931 → `1931-10-08`, kind `inconvertible`; BEF 1935 →
     `1935-03-30` (suspension) and the devaluation `1935-03-31`, all B (League 1934/35, pp. 219–220).
   - INR 1966-06-06, GBP 1967-11-18, PKR 1972-05-11, DEM 1961-03-06: cite the IMF, tier A, no other change.
   - TND 1964: date `1964-09-28`, rate 0.525 (was 0.526316), A (AR 1965, p. 107).
   - NZD 1967: date `1967-11-20` (was 11-21), A (AR 1968, p. 96).
4. **Add sterling's float**, `GBP 1972-06-23`, kind `float`, A (AR 1972, p. 39): "On June 23, 1972, the Fund was
   notified by the Government of the United Kingdom that for the time being the market rate for sterling would not
   necessarily be confined within announced limits".
5. **PHP:** add the float of January 1962 (year 1962, A) and the par value of 3.90 from `1965-11-08` (A); re-word
   the existing 1962 "devaluation 3.9" as the market rate after decontrol, or move it to 1965 (decision).
6. **Not to add** (17 rows marked `do not add`, with reasons): tier C rows, duplicates, corroborations, and JOD 1949
   (Jordan used the Palestine pound until July 1950; the catalog's lines don't cover it).

## Proposed golden tests

In the test that pins currency events (commit 9e2e0aa's): GBP has a `float` on 1972-06-23 (tier A); CAD's 1949
devaluation is dated 1949-09-19 with rate 1.1; the November 1967 devaluations (GBP 11-18, IEP 11-18, DKK 11-21,
NZD 11-20, ESP 11-20) are in date order; X-FRR's 1948-01-26 devaluation is 214.392 per USD; JPY's 1971 revaluation
is 1971-12-20 at 308.

## Quantitative impact

None on conversions: events are timeline markers. About 380 events instead of 147.

## Decisions needed

1. **Which date for an event:** announcement, agreement or effective date. The records keep what the source gives
   and say which (`date_basis`). Recommendation: the effective date where given (the file's existing practice, e.g.
   GBP 1949-09-19); otherwise the announcement.
2. **DEM 1969:** 1969-10-24 (decision, bpb) or 1969-10-26 (effective, BMS). Recommendation: 10-24, as now, with the
   BMS date in a comment. **DEM 1971:** keep 1971-12-17 (bpb) and add the rate 3.2225 (derived) per dollar.
3. **Smithsonian central rates are per SDR:** the dollar rates are derived (÷ 1.08571). Recommendation: record them
   against USD, with the derivation in the comment; tier A.
4. **Many par values of new currencies or new members did not change the rate** (Ghana 1958, Ireland 1958,
   Italy 1960, Portugal 1962, the 1963–1967 African and Caribbean par values). They are pegs in form. Recommendation:
   add them; they mark the start of the formal peg. If the timeline gets crowded, keep only those that changed a rate.

## Documents to update

- `docs/research/m0-data-sources.md`: a dated pass for the IMF annual reports as a source of events.
- BACKLOG.md R-100: status, and the follow-ups below.

## Not checked

- The citation checker was not run (the sources aren't registered yet). Quotes from the text layer were compared by
  eye with the page images for every figure used; long quotes of narrative text were not proofread word by word
  against the image, so the checker may find OCR slips (ligatures, broken words).
- The draft `text` fields are templates; they need editing for the timeline.

## Follow-up tasks

- R-100 part 2 continued: the interwar returns to gold (League year-books 1929 and 1930/31, cached) and the
  1931–1939 devaluations with rates (the League's later year-books).
- The IMF's 1970 and 1971 annual reports (manual download, SOURCES.md), for 1969–1971.
- The post-1972 Wikipedia events against official sources (central-bank notices, the IMF's _Annual Report on
  Exchange Arrangements and Exchange Restrictions_).

## Review (filled in by Claude Code)

Reviewed and integrated 2026-12-16.

- **Quotes:** every quote was checked against the PDFs' text with `cite.ts`, cell by cell for table rows. Some
  failed on the text layer as delivered. Seven table pages of the annual reports and all 17 pages of the press
  releases had to be read by OCR (`ocrPages`). The long press-release sentences don't survive OCR whole, so each
  release is quoted by its parity lines instead ("21.0000 U.S. cents per Indian rupee."). Quotes
  found on a page next to the one given were moved there. The Fed's volume is cited by PDF page, as
  `fed-bms-1941-1970` has no offset. 464 citations, all found.
- **Tiers:** findings.json has 206 A, 58 B and 2 C; the summary's 221 A and 43 B was wrong. The file's tiers are used.
- **Dates:** the user chose the date a change took effect. So the Deutsche Mark's 1969 revaluation is 26 October
  (Fed, B), its 1971 central rate 21 December (IMF, A), and its 1961 revaluation 6 March (IMF, A); the bpb's
  quotes stay as support. Where only an announcement date is given (September 1949), it is used.
- **First par values that changed nothing:** included as pegs, on the user's decision.
- **Review rows:** France 1946, Turkey 1947, France 1948 and 1957, New Zealand July 1967 and Nepal 1967 added
  alongside the existing events. New Zealand 1967-11-21 became 11-20, Ecuador 1932-02-08 became 02-09, and the
  Deutsche Mark's 1971-12-17 became 12-21 at 3.2225. The Philippine peso's 1962 "devaluation" became the IMF's
  float without its rate; the Wikipedia quote for it is dropped.
- **Not taken:** the 17 rows marked "do not add". Norway's first par value (1946-12-18) is added beside the
  existing sterling peg of 1946 rather than replacing it.
- **Open:** see BACKLOG R-100 (the 1970 and 1971 reports, the interwar returns to gold, post-1972 events from
  official sources and the effective dates of September 1949). The Moroccan dirham's link now starts on
  16 October 1959, the IMF's date, on the user's decision.
