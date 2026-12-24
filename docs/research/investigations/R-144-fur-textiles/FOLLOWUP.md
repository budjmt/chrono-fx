# Trading posts and Icelandic cloth accounting

2026-12-22 · R-144 · Read with the [original evidence](REPORT.md).

## Made Beaver in Hudson Bay and James Bay

[Tulo, First Nations Trade, p. 122, Table 7.5](https://www.tulo.ca/files/first-nations-trade-specialization-and-marke.pdf#page=15)
labels these “Examples of Made Beaver Pricing at HBC Posts”. Page image checked.
The [extract](data/posts.csv) keeps the printed column order. The “Twenty fish hooks”
row reads 2 at York Factory in 1740 and 1 at Fort Albany in 1733.
The latter agrees with the Albany tariff already recorded. The sources may share
an underlying record. The file costs one at both posts, while the ice chisel and
kettle each show the same twofold difference as the hooks.

**Derived** York / Albany = 2 / 1 for the hook bundle and 1 / 1 for the file.
Use tier C for the listed prices and D for a cross-post comparison. Require a post,
year, article and quantity. A user entering one Made Beaver gets twenty hooks
at Albany. At York the listed bundle costs two. Do not assume fractional bundles.
The post and date both change, and the goods may differ in quality. No general
inflation factor, annual interpolation or raw-pelt conversion follows.

Tulo copyright applies. Clear reuse before shipping. The [further trade history, PDF p. 61](https://econ.queensu.ca/pub/faculty/lewis/econ331/Carlos%26Lewis-%20Commerce%20by%20a%20Frozen%20Sea-1.pdf#page=61)
failed certificate verification. Keep 1742–1743 separate pending inspection.

## Icelandic landaurar

[18th Century Mathematics Education, §3.2, PDF pp. 7–8 and note 1](https://opinvisindi.is/server/api/core/bitstreams/9c270d07-a785-4ade-b6a2-d420ef645372/content#page=7)
describes a farmers' pocket book published in 1782. The modern note cites
Hagskinna and gives “A hundred = 20 aurar (pennies) = 120 álnir” and
“240 (valid) fishes”. The year dates the book. The equivalences come from
the scholarly note. No sale in 1782 is established.

**Derived** one accounting eyrir = 120 / 20 = 6 ells = 240 / 20 = 12 valid fish.
Tier C for the accounting convention. Keep the hundred at 120 ells. Require the
landaurar context and preserve the fish qualification. The matching medieval
ell count does not establish a constant physical length, cloth grade or silver
value. Leave all three conversions disabled. Check the original pocket book's
tables and the paper's reuse terms before integration.

[Offline checks](../R-150-comparable-measures/data/priority.py) cover both examples.

## Heart Lake, Alberta, report dated 1889-06-30

[Canadian Sessional Papers, 1890, no. 12, PDF p. 151](https://publications.gc.ca/collections/collection_2021/parl/x12-3/X12-3-10-1890-eng.pdf#page=151),
Saddle Lake agency, Treaty 6, Heart Lake band no. 130. The report describes winter
trade with the Hudson's Bay Company reaching “four thousand ‘skins’ or ‘made beaver’”
at times, “representing about fifty cents” each, “equal to two thousand dollars”.
The report heading dates the account to “30th June, 1889”. The agency also records
declining game and fish supplies. The high figure cannot represent typical earnings.

**Derived** 2,000 / 4,000 ≈ 0.50 dollars per Made Beaver. Canadian dollars are
inferred from the reporting jurisdiction. Show the reported total with an
approximation sign and the report date. Neither the individual winters nor a
cash settlement are identified. Tier C for the valuation. Keep it outside the
annual series and the 1733 and 1740 tariffs.

[University of Dundee study, PDF p. 117, n. 90](https://www.wrrb.ca/sites/default/files/Andrews_2011_ThereWillBeManyStories_UD.pdf#page=117)
reports “In 1893, a ’made beaver’ was equivalent to about 50 cents” citing
NAA MSS 1274. This supports the scale only. The journal itself remains unchecked.
Both sources read as searchable text. The direct government download returned
HTML. Link only pending rights review and page image verification.

## English trade in Iceland, 1413–1426

[The Origin of Metallic Currency and Weight Standards, pp. 18–19, n. 25](https://www.gutenberg.org/files/66160/66160-h/66160-h.htm#Page_19)
places a proclamation “sometime between 1413 and 1426”. Its foreign goods table
lists “48 alen of good and full width trade cloth” against 120 stockfish.
**Derived** 120 / 48 = 2.5 stockfish units per alen. Show the whole lot as
a quoted schedule, tier D. This is a date range for one proclamation.
Do not generate fourteen annual prices or imply that a sale took place.

Keep foreign trade cloth separate from domestic legal cloth. The preceding
gloss reads “129 alens” for a hundred, in conflict with the 120 elsewhere.
Preserve that discrepancy. Withhold any conversion via the hundred pending
the earlier edition cited at note 25, volume II, p. 112. Historical public
domain text. Checked the HTML table directly. No image or edition reproduced.

[Machine-readable examples](data/valuations.csv) use separate date roles.
