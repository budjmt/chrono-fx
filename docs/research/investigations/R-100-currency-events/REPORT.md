# R-100: Currency events: pegs, devaluations, revaluations and floats (research report, 2026-12-16)

Research agent: Claude Code subagent (research mode). Repository revision `573be55` on `main`; the existing events
compared are the 147 in `scripts/data/currency-events.ts` at that revision. Scope: the brief's first part (the IMF's
par values, 1946–1972) as far as the IMF's annual reports reach, the start of its second part (the interwar exits
from gold), and its third (checking the existing events). Sources and their licences are in [SOURCES.md](SOURCES.md);
every record, with its quote and page, is in [findings.json](findings.json) (built from
[data/events.tsv](data/events.tsv)); the proposals are in [HANDOFF.md](HANDOFF.md) and
[data/proposed-events.tsv](data/proposed-events.tsv).

## Headline findings

1. **266 dated events in 123 catalog currencies, 1929–1972**, each with a verbatim quote and its page: 221 at tier A
   (the IMF's annual reports and its September 1949 press releases), 43 at B (the League of Nations' 1934/35
   year-book, the Fed's _Banking and Monetary Statistics 1941–1970_, and rates the IMF reports outside the par value
   system), 2 at C. By kind: 100 pegs (mostly initial par values), 96 devaluations, 24 revaluations, 15 floats and
   31 suspensions of the gold standard.
2. **The IMF's par values, 1946–1972:** the 32 initial par values of 1946-12-18 and the colonial parities; every
   change and new par value the reports describe for 1948–1969; the September 1949 devaluations from the press
   releases and the IMF's own summary table; the November 1967 devaluations from the IMF's Table 28; and the
   Smithsonian realignment of December 1971 from the IMF's Table I.1 (in SDR, converted to dollars, derived).
3. **The interwar exits from gold:** the League's table of "official suspension of gold standard" dates for 31
   catalog currencies (1929–1935).
4. **The existing events:** 5 confirmed as they stand, 21 dated to the day (they had only a year), and 3 that differ
   in their day (below). One event the brief expected is missing from the file altogether: **sterling's float of
   1972-06-23**, which the IMF records (AR 1972, p. 39). The file has no sterling float between 1931 and 1992.

## Sources found

See [SOURCES.md](SOURCES.md). In short: the IMF's annual reports for 1947–1969 and 1972 (imf.org; 1970 and 1971 not
read, over the fetch limit), IMF press releases Nos. 91–106 of September 1949 (FRASER), the Fed's _Banking and
Monetary Statistics 1941–1970_ (already cached and registered as `fed-bms-1941-1970`) and the League's
_Statistical Year-Book 1934/35_ (cached, registered as `lon-yearbook-1934-35`).

## Main tables

[findings.json](findings.json): one record per event with `currency`, `date`, `date_basis` (what the date is:
announcement, agreement, effective), `kind`, `rate`, `against`, `rate_as_stated`, `source`, `printed_page`,
`pdf_page`, `read_from` (page image or text layer), `tier`, `quote`, `existing` (the comparison) and `note`.
Table rows are quoted as `cell | cell | …`, read from the page image where the record says so.

Rates are units of the currency per US dollar (per `against`) as the instrument states them, to the digits printed.
Two kinds of arithmetic are marked **derived** in the record: a rate stated as dollars per unit and turned round
(1 / 2.80 = 0.357143), and the Smithsonian central rates, given per SDR and divided by the dollar's own 1.08571 per
SDR in the same table (Belgium: 48.6572 / 1.08571 = 44.8159).

## Comparison with the app

Matched by currency, a year either side, and a compatible kind ([data/build_findings.py](data/build_findings.py)).

**Confirmed as they stand** (cite the IMF and raise to A): INR 1966-06-06 (7.5), GBP 1967-11-18 (0.416667), PKR
1972-05-11 (11), DEM 1961-03-06 (4.00, AR 1961 p. 6), GBP 1931-09-21 (the League's table; kind `float` in the file).

**Dated to the day** (the existing event has the year only): NOK 1949-09-18 (7.14286), CAD 1949-09-19 (1.1),
NLG 1949-09-20 (3.8), BEF 1949-09-21 (50), X-FRR 1949-09-20 (350), CAD 1950-09-30 (float), X-FRR 1958-12-29
(493.706), ESP 1959-07-17 (60), CAD 1962-05-02 (1.08108), FIM 1967-10-12 (4.19997), ESP 1967-11-20
(70 per dollar; the file has 168 per pound, the same value), JPY 1971-12-20 (308), CAD 1970-06-01 (float),
FRF 1969-08-10 (5.55), NLG 1961-03-07 (3.62), JPY 1931-12-13, NOK 1931-09-29, SVC 1931-10-08, BEF 1935-03-31,
NOK 1946 (the IMF's 4.96278 per dollar is the file's 20 per pound at $4.03, derived).

**Differ** (each with both sources in the records):

| Event                    | In the file                       | Found                                                                                                                       | Recommendation                                                               |
| ------------------------ | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| NZD devaluation 1967     | 1967-11-21 (Wikipedia)            | Nov. 20, 1967 (IMF AR 1968, Table 28, p. 96, page image)                                                                    | 1967-11-20, tier A                                                           |
| DEM Smithsonian 1971     | 1971-12-17, no rate (bpb)         | central rate 3.49872 per SDR from 12/21/71 = 3.2225 per dollar, derived (IMF AR 1972, p. 62)                                | add the rate; keep the bpb date or use 12-21 (decision)                      |
| ECS gold 1932            | 1932-02-08 (Wikipedia)            | 9/II/32 (League 1934/35, p. 219, page image)                                                                                | keep, and note the League's date; a day apart                                |
| TND 1964                 | 0.526316 (= 1/1.9, Wikipedia)     | 0.52500 dinar per dollar, effective September 28, 1964 (IMF AR 1965, Table 46, p. 107)                                     | 0.525, tier A                                                                |
| DEM 1969                 | 1969-10-24 (bpb)                  | "Effective Oct. 26" (BMS 1941–1970, p. 1038)                                                                               | decision: decision date or effective date                                    |
| DEM 1961                 | 1961-03-06                        | IMF: "effective on March 6"; BMS: "Effective Mar. 5"                                                                        | keep 03-06 (IMF)                                                             |
| GBP 1949                 | 1949-09-19                        | IMF press release No. 91 dated September 18, 1949, 4:30 p.m.; AR 1950: "Sep 18 1949" (date of announcement)                | keep 09-19, the effective date                                               |
| PHP 1962, 3.9            | devaluation 1962, 3.9 (Wikipedia) | the par value stayed P 2.00 until November 8, 1965 (IMF AR 1966, p. 123); January 1962 decontrol made most rates float (AR 1962, p. 57) | add the 1962 float and the 1965 par value; re-word or re-date the 1962 event |
| HTG peg                  | 1912 (Wikipedia)                  | the IMF: 5 gourdes "maintained by Haiti since 1919 without the use of any exchange restrictions" (AR 1954, p. 81)          | no change needed; the IMF's wording is about restrictions                    |

**The rest are new** (219 proposed). Note that the comparison script's "differs" also catches some events that are
simply different events close in time (X-FRR's 1946 par value beside its 1945 peg, TRL's 1947 acceptance beside its
1946 peg, X-FRR 1948 and 1957, NZD's 1967 redenomination, NPR's 1967 par value): those are additions.

**Wikipedia's events with no official date found here** (still tier B): THB 1984, HKD 1983, every event after 1972,
the interwar pegs (NOK 1933, IRR 1932, X-LVT, X-ROE, BEF 1926, ITL 1927, X-FRR 1928, X-EER 1933), CHF 1936, and the
existing ITL 1949-09-21 (the IMF says only "shortly after the devaluations of September 1949"; AR 1956, p. 88).

## Quantitative impact

Events are markers on the lineage timeline; they change no conversion. With the proposals the file would hold about
380 events instead of 147, and about half would be tier A.

## Cross-checks done

- The September 1949 press releases against the IMF's own Appendix I table (AR 1950, pp. 88–89): every rate agrees.
- The BMS footnotes against the IMF: Mexico 1954 (12.50), India 1966 (7.5), Canada 1962 (92.5 cents), Spain 1959,
  France 1958 agree in rate; their days differ in three cases (above and below).
- Schedules of par values (AR 1961 pp. 184–186, AR 1962 pp. 227–229, page images) against the text: Pakistan's
  1955 rate (4.761 90), Iceland's 1961 rate (43), Costa Rica (6.625), Israel (3.00), Ecuador (18) all agree.
- The Smithsonian conversion: Japan 334.400 / 1.08571 = 308.00 and Pakistan 11.9428 / 1.08571 = 11.000, matching the
  existing events (derived).

## Problems found in sources

- **Dates of the same event differ between the IMF's own reports:** Brazil's initial par value, July 14 (AR 1949,
  p. 24) or July 18, 1948 (AR 1948, p. 35, both from page images); Finland's, June 28 (AR 1951), June 27 (AR 1952)
  or July 1, 1951 (AR 1958); Chile's 1953 change, agreed October 2 (AR 1954 text) but "as of October 5, 1953" (AR 1961
  schedule footnote); Burma's 1949 devaluation, Sep 18 (AR 1950 table) or September 22, 1949 (AR 1954). The records
  carry the first; the others are in their notes.
- Iceland's initial par value prints as 6.488 85 in the 1947 schedule and 6.48385 in press release No. 101
  (6.488 85 matches the 15.4111 cents in the same row).
- Greece: the 1949 release gives 15,000 drachmas from September 1949, AR 1952 a rise in the official rate from 5,000
  to 15,000 on June 1, 1951 (the certificate premium folded in). Both are right about different rates; only the 1949
  one is an event.
- The OCR layer of the IMF reports drops currency signs (£G, N₵, M$N) and misreads some digits; every rate in a table
  was read from the page image, and text-layer quotes were checked by eye where a figure mattered.

## Unverified leads

- The IMF's separate _Schedule of Par Values_ (issues 1–46+), which would give every par value with its date.
- Horsefield, _The International Monetary Fund 1945–1965_, and de Vries, _1966–1971_ (IMF eLibrary): par value
  chronologies.
- More IMF press releases in the Martin papers on FRASER (file names unknown).

## Gaps

- **1969–1971:** the IMF's 1970 and 1971 reports were not read. The BMS covers France 1969, the mark 1969 and Canada
  1970; the IMF's Table I.1 gives the par values of August 13, 1971, which show changes in those years without
  dates: Austria 26 to 24.75 (May 1971), Turkey 9 to 15 (August 1970), Yugoslavia 12.50 to 15, Ecuador 18 to 25,
  the mark and the guilder floating.
- **1955–1961 dates** for some par values that appear in the schedules without a dated sentence: Greece (30), Uruguay
  (7.40), Turkey (9.00), Pakistan's 1955 change is dated but its exact 4.76190 comes from the 1962 schedule.
- **Multiple-rate countries** (Argentina, Brazil, Chile, Colombia, Bolivia, Peru, Indonesia, Korea): only their par
  value changes and the start of free markets are recorded; their many rate steps are not.
- **The interwar returns to gold** (brief, part 2): not done. The League's 1929 and 1930/31 year-books (cached) and
  its _Memorandum on Currency and Central Banks_ would give them.
- The other existing Wikipedia events after 1972: not checked against official sources in this pass.

## Searched without result

See [SOURCES.md](SOURCES.md#searched-without-result-or-not-read).

## Method

1. Downloaded the reports (WebFetch, which saves the PDF) into `.cache/research/R-100/`; extracted the text layers
   with PyMuPDF to find the par value sections; rendered tables and doubtful sentences as page images
   (`fitz`, 70–150 dpi) and read them by eye.
2. Recorded each event in [data/events.tsv](data/events.tsv), then ran
   `python3 -I data/build_findings.py data/events.tsv existing.json findings.json`, where `existing.json` is the
   events of `scripts/data/currency-events.ts` exported by a regular expression over the file (147 events), and
   `python3 -I data/build_proposals.py` for the proposal table.
