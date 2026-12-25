# R-171: the twelve strongest currencies the catalogue lacks

The first part, the comparison with the collectors' sites, is in [REPORT.md](REPORT.md). On 2026-12-25 the user asked for the twelve currencies of its table 1 to be researched.
Carried out by Claude Code in research mode, with research subagents working by group.

- **Baseline:** `main` at `2cc030e1`; the committed `static/data/`.
- **Authorized writes:** this folder, the task's entry in BACKLOG.md and its row in INDEX.md. Adding any currency to the catalogue is the user's decision.
- **Question:** for each, what was it worth (at a rate to a currency the catalogue has, or in grams of fine silver or gold), in which years, from a source that can be cited; when did it begin and end, and into what; and is that enough to add it?
- **Acceptance:** S1–S5 of [BACKLOG.md](../../BACKLOG.md) for each currency, with an entry ready to add, or what was searched.

| Group | Currencies | Notes |
| ----- | ---------- | ----- |
| East Asia | China's customs gold unit, 1930–48; the Northeastern Provinces yuan, 1945–48; Okinawa's B yen, 1946–58 | `notes/east-asia.md` |
| Arabia and North Africa | the North Yemeni rial to 1990; Algeria's budju to 1848; the Mahdist dollar, 1885–98 | `notes/arabia-north-africa.md` |
| South-east Asia | the West Irian rupiah, 1963–73; the Riau rupiah, 1963–64; the first North Vietnamese đồng, 1946–51 | `notes/south-east-asia.md` |
| Indian Ocean, Caucasus, Tuva | the livre of the Isles of France and Bourbon, 1721–1810; the Azerbaijani and Armenian roubles, 1918–23; the Tuvan akşa, 1933–44 | `notes/ocean-caucasus-tuva.md` |

**Downloads (not committed):** `.cache/research/R-171/<group>/`.

## What each notes file gives, per currency

1. **Verdict:** ready to add, add later (and what it needs), or no.
2. **Entry as proposed:** a code in the app's form, checked as unused in `static/data/core/catalog.json`; name; aliases; issuer (ISO country); first and last year; sub-units; economy (its own, or whose prices it shares, and why); the contemporary symbol, if one was met in the country's own writing of the time.
3. **Values:** a table by year: value, unit and direction, tier and why, source, printed page, verbatim quote. The market rate wins over the official one, which goes in the note. The same rows go in `data/<group>-<currency>.csv` with the header `year,value,unit,tier,source,page,quote,derived_formula,url`.
4. **Links:** what it replaced and what replaced it: date, ratio in old units per new unit, tier, quote. Say so when no source gives a ratio.
5. **Prices**, if a price index of its own turned up on the way. Not searched for at length.
6. **Sources:** licence or terms, URL, how read (page image or text layer).
7. **Disagreements, unread leads, and searches without result.**
