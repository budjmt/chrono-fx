# R-113 · Lineage citations: laws and central banks (2026-12-24)

Every link that converts, dates from 1900 on and was still below tier A (190) was looked at against the law, the central bank's
own account or the IMF's report of the time. [verdicts.csv](data/verdicts.csv) has a row for each: the day and ratio the document
states, the tier it supports, its quote and page, and what is still missing.

- **To A: 34.** The document states both the day and the ratio. Where the ratio is worked out from two stated values (two pars, or shillings
  and pence to the pound), the link's note says "derived". Quotes from scans were read on the page images.
- **Held though a source gives both: 14**, because one source is not official enough or the two halves come from different places. The World Bank does
  not count as the IMF does, so `X-BCF→ZRZ` stays at B. The reason is in `held_because`.
- **The rest** stay where they were.

What contradicted the app, and was changed: `X-GUR→X-OMS` (13⅓ rupees to the rial, not 21), `ITL→X-LYP` (the law's 480 lire are the British Military
Authority's; now shown only), and the days of `X-PTI→PTE`, `GBP→X-XWD`, `ZWL→ZWG`, `X-ROE→X-ROU`, `X-SUC→X-SUB`, `X-INE→INR`, `X-PMF→FRF`,
`SDP→SDD` and `X-MGC→KMF`.

`integrated_2026_12_24` says what was applied. Quotes in the table may be shorter or longer than those the app checks (`pnpm data:citations`).

**Third search, 2026-12-24:** `RUR→LTT`, `X-LTA→X-LTS` and `X-NHF→VUV` also rise to A, so 37 in all, and `RUR→KGS` is better cited at B. The documents still missing are listed in
[BACKLOG.md](../../BACKLOG.md#r-113).
