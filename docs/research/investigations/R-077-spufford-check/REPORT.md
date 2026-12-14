# R-077: The app's medieval rates checked against Spufford's quotations

Claude Code, 2026-12-13. Check only: no value in the app comes from this data.

## Source and terms

Peter Spufford's _Handbook of Medieval Exchange_ (London, 1986), all 13,197 quotations, as published by the
Medieval and Early Modern Data Bank (MEMDB), Rutgers University Libraries:
<https://memdb.libraries.rutgers.edu/spufford-currency>. Fetched 2026-12-13 (27 pages of 500 rows, robots.txt
allows them) into the gitignored `.cache/research/memdb/spufford/`.

MEMDB's terms ("About MEMDB"): "This website and any of the contents herein may not be used as part of any other
website, online database, or commercial product. Individuals may freely use, replicate, and rearrange the data
itself for non-commercial scholarly research and teaching purposes." **The user decided (2026-12-13): check only.**
Nothing from it is shipped. No permission request has been sent; the user is undecided on asking.

## Method

For each pair below, the median of Spufford's quotations in a year (both directions, any type of exchange) is
compared with the app's rate for that year by "inflate, then convert" (the same year at both ends, so a plain
exchange rate). Difference = app ÷ Spufford − 1 (**derived**).

## Findings

| App pair | Spufford's currencies | Years compared | Median difference | Within 10% |
| --- | --- | --- | --- | --- |
| X-XFF → GBP | Florence, florin / England, shilling sterling | 69 | −15.2% | 20 |
| X-XFF → X-XLT | Florence, florin / France, tournois, sou | 108 | −0.8% | 45 |
| X-XVD → X-XVL | Venice, ducat / Venice, soldo piccolo | 126 | −2.3% | 63 |

1. **The florin in sterling is low by about 15% throughout, 20–30% in 1294–1323.** The app's rate is the metal: a
   florin of 3.5 g of gold at the app's gold:silver ratio (10.0–10.8 in 1300–1320) against the penny's silver,
   about 2s 4d in 1310. Spufford's quotations for 1310–1314 run from 2.67 to 4 shillings, mostly 3.1–3.4. Many are
   bills of exchange at the Curia, which carry interest, but the gap persists in commercial and accounting rates.
   Possible causes, unverified: worn and clipped English silver passing below the mint standard; a gold:silver
   ratio in England higher than the app's.
2. **The florin in livres tournois agrees in the median.** The misses (both ways, up to 85%) fall in 1297–1360,
   when the French coinage changed within years; yearly values can't follow those.
3. **The ducat in Venetian lire agrees in the median, with two runs of misses:** 1324–1338, 20–38% high, years the
   app only interpolates (E); and 1418–1442, 15–21% low (C), as if the lira lost silver faster than the app's
   standards show.
4. **The hyperpyron after 1352:** Spufford has the ducat at 2 hyperpyra (1366) rising to 3.4 (1400) at Pera and
   Venice, a hyperpyron of account; the app's gold hyperpyron ends in 1352, and its stavraton (1367–) is linked at
   half a hyperpyron. Not compared.

## Not checked

Pairs with few quotations; the types of exchange separately; Spufford's notes and sources for the outliers.

## Follow-up, 2026-12-14: the ducat in lire from Papadopoli

Papadopoli's _Le monete di Venezia_, vol. 1 (1893), appendix, gives the gold ducat's value in lire at each dated
change. The app matched it within 1.3% where it had values of its own (1284, 1350, 1399, 1408, 1472) and missed it
where Spufford's quotations did: 1328 and 1335 by +32% and +38% (interpolated), 1417 and 1429 by −14% and −13%,
1444 by −10% (Malanima's silver). By the user's choice, Papadopoli's points now carry 1284–1471, each held to the
next; afterwards the app gives his values exactly. Finding 3 is resolved; finding 1 (the florin in sterling) is
not.
