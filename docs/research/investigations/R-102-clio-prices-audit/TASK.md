# R-102: Clio Infra's prices against independent series

The brief is the task's section in [BACKLOG.md](../../BACKLOG.md#r-102). Started 2026-12-17 by Claude Code at the
user's request (after "Is the clio series overall more trouble than it's worth?"), in research mode.

- Baseline: `main` at `d72d426`; `static/data/core/history.json` as committed.
- Sources: the Jordà–Schularick–Taylor Macrohistory database, release 6 (CC BY-NC-SA 4.0: used for checking only,
  not shipped, as m0-data-sources.md decides), and the Swiss Federal Statistical Office's table hs-d-05.02.01,
  "Grosshandels- und Konsumentenpreisindizes 1804–2003" (Historical Statistics of Switzerland, table T 5.1.1;
  terms of use OPEN-BY, "Open use - Must provide the source").
- Downloads (not committed): `.cache/R-102/`.
