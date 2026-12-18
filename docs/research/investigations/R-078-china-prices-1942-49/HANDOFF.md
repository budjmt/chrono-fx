# R-078 handoff: China's prices 1942–49, joining 1941 to 1950

| Field | Value |
| --- | --- |
| Task | R-078 |
| From | Claude Code (Claude Opus 5.5), as a research agent |
| Date | 2026-12-17 |
| Checkout and baseline | `1aac62f5` and its `static/data/core/history.json`; sibling sessions' research files in the tree |
| Report | [REPORT.md](REPORT.md) |

## Outcome

Answered, with tier D across the gap. A national yearly index covers 1938–47. Months cover January 1947 to May 1949. Prices of
the same 22 goods in Shanghai join 1937 to 1950, to within about half either way. 1948 and 1949 should have no yearly
figure.

## Acceptance criteria

| Criterion | Met? | Evidence |
| --- | --- | --- |
| S1 quotes, locators, licences | partly | REPORT.md, "Sources found" and tables. SH's reuse licence is unknown, and some checks are cited by locator without a quote |
| S2 comparison, independent check, impact | yes | REPORT.md, the two joins, "Quantitative impact", "Cross-checks done" |
| S3 tiers with reasons | yes | REPORT.md, "Tier" |
| S4 failures logged | yes | REPORT.md, "Gaps", "Unverified leads" |
| S5 files delivered | yes | This folder |
| The index, and how each currency change is handled | yes | REPORT.md, "The yearly index", "The currency changes" |

## Proposed changes

1. **File:** new `scripts/data/sources/china-inflation.ts` · **Entry:** the national retail index, January–June 1937 = 100,
   fabi: `1937: 103, 1938: 130, 1939: 213, 1940: 503, 1941: 1294, 1942: 4027, 1943: 14041, 1944: 48781, 1945: 190723,
   1946: 425487, 1947: 3786835.42` (1947 is the mean of twelve printed months) · **Cite quote:** "Index Numbers of Retail
   Prices, 1937-47 (January-June 1937=100; Simple Geometric Average)", _China Handbook 1950_, table 2, p. 443.
2. **File:** `scripts/data/build-history.ts`, in `if (e === 'CN')` beside `CC_CPI`, before `joinRuns` · **Entry:** for
   1938–47, value = index × (Clio's 1937 ÷ 103) · **Tier:** C; 1940–47 become D under the doubling rule · **Replaces:**
   1938 8.93333, 1939 18.14, 1940 32.1333, 1941 100, and blanks for 1942–47. New values are in
   `data/proposed-series.csv`, option A · **Note:** "Retail prices in the cities the Nationalist government could
   survey, not the occupied ones, from its statistical office (China Handbook 1950, p. 443). Joined to Clio Infra at
   1937." Change the comment "1942–49 stays blank, so 1950 starts a run of its own".
3. **File:** `scripts/data/sources/un-yearbooks.ts`, `CPI_JOINS` · **Tier:** D · **Replaces:** the break at 1950 ·
   **Entry:**

   ```ts
   CN: {
   	at: 1950,
   	years: [1937, 1950],
   	ratio: 19_135.9 * 3_000_000 * 100_000,
   	note: 'No index spans the change from the gold yuan to the renminbi in 1949. Prices in 1950 are joined to those of 1937 by the wholesale prices of 22 goods in Shanghai: what cost one yuan in 1937 cost about 19,100 old renminbi in 1950. Other estimates run from 15,000 to 28,000, so a result across 1949 could be out by half.'
   }
   ```

   Keep 1948 and 1949 blank. Make sure nothing interpolates them, and that the gap doesn't put the break at 1950 back.
4. **File:** `scripts/data/sources/hyperinflations.ts`, `HYPERINFLATIONS` · **Entry:** economy `CN`, years
   `[1947, 1949]`, prices from `data/proposed-months-1947-49.csv` (continuous fabi) · **Tier:** D · **Note:** "To June 1948,
   retail prices in many cities. From July 1948, wholesale prices in Shanghai on three days a month." The months must
   not produce a yearly value for 1948 or 1949.
5. **Optional, same entry:** `rates` for `X-CNU` (January 1947 – August 1948) and `X-CNG` (September 1948 – May 1949): the
   dollar column of `data/shanghai-wholesale-monthly.csv`, from the Shanghai compilation, pp. 115–117, headed "上海美汇市价及其指数表" (market price of US
   exchange in Shanghai) · **Tier:** C before the doubling
   rule. August 1948 covers the 1st to the 18th only.
6. **Files:** `SOURCES` in `scripts/data/sources/index.ts`, `BOOKS` in `cite.ts`, `CONTEXT` in
   `src/lib/data/source-context.ts` · **Entries:** `china-handbook-1950` (public domain) and `shanghai-prices-1958`
   (licence text: "No licence stated; figures cited as facts"). References are in REPORT.md.

The occupied zones (`CN-NC`, `CN-CC`, `CN-MC`) don't change, and no CRB figure enters `CN`.

## Proposed golden tests

```ts
expect(run(100, 'X-CNU', 1937, 'X-CNR', 1950)).toMatchObject({ ok: true, tier: 'D' });
near(amount(run(100, 'X-CNU', 1937, 'X-CNR', 1950)), 1_913_590, 0.001);
near(amount(run(100, 'X-CNU', 1937, 'X-CNU', 1947)), (100 * 3_786_835) / 103, 0.001);
near(amount(run(100, 'X-CNU', 1937, 'X-CNU', 1941)), (100 * 1294) / 103, 0.001);
```

## Quantitative impact

Conversions from before 1942 to 1950 or later work by Chinese prices, at D. They are refused today. The largest change to an existing result is
1937 → 1938, up 46% (0.865 to 1.262); 1937 → 1941 rises 30%. Details are in REPORT.md. The trial
changed an in-memory copy, not the build, so the builders' own rules are untested on it.

## Decisions needed

None left: the user settled all three on 2026-12-17.

1. **Where to join Clio Infra: decided by the user, 2026-12-17.** At 1937, replacing Clio's 1938–41 with the national retail index
   (option A in `data/proposed-series.csv`), because four series contradict Clio's fall in 1938. Changes 1–3 above are written for
   this. Option B, joining at 1941, is not to be used.
2. **Whether to bridge 1949: decided by the user, 2026-12-17.** Yes, at D with the note, as change 3 is written.
3. **The 1958 compilation: decided by the user, 2026-12-17.** It has no stated licence. Cite its figures as facts, as for the NBS
   compendium, and don't commit the scan. Change 6 has the licence text.

## Documents to update

- `docs/research/m0-data-sources.md`: a dated section for the two sources. In "China's consumer prices, 1950–77", the sentence that
  1942–49 stays blank.
- `docs/research/data-backlog.md`, "China 1950–62": Chou (1963) is no longer the only lead for 1942–49.

## Not checked

- Chou (1963), Chang (1958) and Young (1965): a library loan would show whether they have a national index past June 1948.
- The 1950 prices of the matched goods were read from reduced page images. Each passed a check against the
  printed price relative; the 1937 and 1941 prices have no such check.

## Follow-up tasks

- The silver yuan of July 1949 isn't in the catalogue: 500,000,000 gold yuan to 1, US$1 = 1.55 (_China Handbook 1950_, p. 472).
- Clio Infra's China before 1937 against the Shanghai indices from 1921 (compilation, p. 126), since 1938 failed the
  same comparison.

## Review (filled in by Claude Code)

2026-12-17, coordinating session: figures checked, not integrated. The 1947 mean here and in REPORT.md was wrong (3,236,835
retail, 2,948,013 wholesale). The twelve printed months, read again from the image of _China Handbook 1950_ p. 443, average
3,786,835 retail, as `data/annual-indices.csv` already had; the wholesale months on file average 3,606,274. Both are corrected, with the
golden test. The yearly retail figures for 1937–46 match the page, and the 22 goods' geometric mean is 19,135.9 as stated.

Integrated the same day. Clio Infra’s run now ends in 1936 and is chained to the retail index’s 1937; change 5 is left out. `BACKLOG.md` has the status.
