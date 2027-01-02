# Documentation scoring

Every currency's details page is graded on what a reader looks for there, so thin pages can be
found and improved. `scripts/data/doc-score.ts` computes the score from the committed data;
`pnpm data:grades` writes every currency's grade to
[research/doc-grades.md](research/doc-grades.md).

## Rubric (10 points)

| Points | For                                             | Why                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ------ | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2      | An article about this currency                  | A neighbour's article (the Spanish peseta's for the Andorran peseta) tells the reader about the wrong thing. Counted when the article's title or text names the currency.                                                                                                                                                                                                                                                                                                                                                             |
| 2      | Enough text: 600+ characters (1 point for 250+) | A two-sentence lead says what the currency is, not its story.                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1      | Its years in the text                           | So the text and the "In use" years can be checked against each other. Its first or last year, the year after its last (when it was replaced: "until 1932"), or a year before the common era written "211 BCE", "211 BC" or "B.C. 211" (an archon year "42/1 B.C." by its first year, a range "c. 2700 – c. 2200 BC" by both). A first or last year set from a century (1001, 1399) counts when the text names the century ("from the 11th century"). A page with no years (silver, wheat, a day's wage) has none to state and counts. |
| 1      | Its country in the text                         | Where it was used, in words: the country, or the currency's own place (`PLACES` in overrides.ts: Frankfurt, Yunnan, Antigua).                                                                                                                                                                                                                                                                                                                                                                                                         |
| 1      | A symbol                                        | How amounts were written (cited where not CLDR's).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 1      | A banknote or coin picture                      | A flag shows the country; a note or coin shows the money.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 1      | What it became, if it ended                     | Its successor and the changeover, or, where nothing replaced it, a cited reason (`scripts/data/sources/endings.ts`: the Confederate dollar).                                                                                                                                                                                                                                                                                                                                                                                          |
| 1      | Data to convert with                            | Whether it can be converted at all: by prices, a rate to the dollar, or a value in metal, wheat, barley or days of work.                                                                                                                                                                                                                                                                                                                                                                                                              |

Grades: **A** 9–10, **B** 7–8, **C** 5–6, **D** 0–4.

## Improving a thin page

For a page graded C or D, a B that it would make an A, or any page with less than 400 characters of text, `build-details` adds one further section of the same Wikipedia
article (credited like the lead: "lead and “X” sections"), chosen in this order:

1. a section whose heading names the currency's code ("Novo kwanza, AON, 1990–1995");
2. one whose heading's years fall within the currency's own;
3. one about its country ("Andorran peseta" in the Spanish peseta's article);
4. the article's history.

Where the article covers the currency in one section only, or the order above takes another
period's, `SECTION_FOR` in build-details.ts names the section ("Royal Kip (1953)" of "Lao kip" for
the royal kip; "Qing" of "History of Chinese currency" for the Qing tael).

A section about another period is never chosen: one whose years end as this currency begins,
or begin as it ends (the Yugoslav Kingdom's dinars for the 1990s dinar). References, notes,
"See also" and similar are skipped, as are sections too short to add anything.

Everything shown is from the cited sources: the added text is Wikipedia's own, not written for
the app.

Where no article covers the currency itself (the Merovingian solidus has only the tremissis's), or its
opening is short or about several currencies (R-118, R-128), its details quote its sources instead (`sources/histories.ts`): passages
in the source's own words and language, each with its source and page, checked against the
source by `pnpm data:citations`. No text is written for the app. Where the browser can't translate a
quotation not in English in the page, it opens it alone on a page in its language
(`static/quote.html`, given the quotation in its address), which it offers to translate. "[…]"
marks where a quotation leaves out the source's words. The passages count as an
article about the currency. Points that need other data (a symbol, a picture, a lineage link, price data) are
improved where the data is gathered; the report lists what each page still lacks.

The page should read as a story (sweep of 2026-12-28). An article that introduces this very currency
comes first and the passages follow; one about a wider subject, a neighbour, a successor or another
period comes after them (`ARTICLE_LAST`). The passages run from what the money was and how it began,
through its use and worth, to its end. Each must be understandable by itself, with its subject in
it, and say something of the currency or its culture that the page doesn't say already.

A currency's name is looked for without its years or the app's qualifier ("Uruguayan peso" for
"Uruguayan peso (to 1975)"). An article that has become a disambiguation page is left out, and
the currency counts as having none.
