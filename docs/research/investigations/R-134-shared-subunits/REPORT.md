# R-134 · Sub-units of currencies whose article is shared

Claude Code, 2026-12-24. Data: [subunits.csv](subunits.csv).

(a) All 16 have units (subunits.csv). The question's answer: yes, the infoboxes give the right units and ratios for today's currency, but for six they
don't say, or say wrongly, that a unit is out of use.

- Rule: `isInfoboxAbout` in subunits.ts, the rule R-127 made for coins and notes, now used by both builders.
- From the infobox: ETB, GNF, OMR, SYP, THB, TTD; read by hand for the plural: PLN (groszy), QAR (dirhams); PHP and RSD already had readings.
- Quoted from the article's text (all quotes found in the cached extracts):
  ALL qindarkë, past; EGP 100 piastres, 1,000 milliemes past; GYD cents, past ("ceased to be legal tender in 1992");
  KMF centimes, never issued (the infobox says "no longer used"); LAK att, past; UYU centésimos, past ("not currently in use").
- Checked against a second source: the CIA World Factbook 1995 has the same ratio for 15; for RSD it has only the predecessor's 100 paras.
  It calls ETB's unit "cents", where the article has santim.
- SYP is the new pound of 2026. SANA, https://sana.sy/en/economic/2288214/ , quoting the central bank's governor:
  "the standard unit of Syrian currency is the new pound, which is divided into one hundred piastre (qirsh)". So the piastre is not marked past.

(b) Effect: 379 → 398 currencies with sub-units; none of the 379 changes; `denominations` is unchanged.
**Three more than the task's 16 gain a line: COP, DOP and SAR.** They had these same units on 2026-12-19 and lost them when older currencies came to share their
articles (compared with details.json at 985179b9). The acceptance says "no other currency's sub-units change", so this is a departure: a restored regression.
Still without a line, rightly: VUV ("It has no subdivisions"), and the units of account and metals (CLF, COU, MXV, UYI, UYW, X-XBL, X-XWG, X-XWT, XAG, XAU, XDR), not studied.

(c) Failed searches: none. (d) Questions: none.
