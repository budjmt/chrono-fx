# R-146 · Salt and metal money

Codex, 2026-12-22. [Brief](TASK.md) · [Cases](data/cases.csv) · [Handoff](HANDOFF.md)

## The frontier purchase

[The Highlands of Ethiopia](https://www.gutenberg.org/ebooks/35369), vol. I ch. XLII,
“The Weekly Market”, paragraph beginning “With the proceeds”, identifies the “Wollo and
Argobba frontiers” and “blocks of black salt” bought “on the frontier at the rate of
twenty-five for a German crown”. The following sentence fragment “are retailed in Alio
Amba at a profitable exchange” supplies no resale number. Chapter VIII identifies
“German crowns of Maria Theresa, 1780”. Read in the public domain text cached for
[R-139 §6](../R-139-missing-currencies/notes/africa.md), lines 2475 and 9546–9557.
The merchant route is explicitly part of the trade in enslaved people. Retain that context.

D for one reported purchase on this frontier route during the 1841–1842 visit
(dating from R-139). No particular day, single town, bar weight, quality allowance or
damage discount is given. Derived cost per reported bar 1/25 = 0.04 X-ATT, using
the coin identification within the same volume. The bargain does not imply the
merchant could sell a single bar for that price. Show the reported lot only.
[R-139's series](../R-139-missing-currencies/data/africa-amole.csv) uses 1841 as
a placeholder. Do not use it as a national series. Comparing with Adwa or Lake Tana
also changes date. No independent price for the same purchase found.

## Eastern Provinces, Nigeria

[Debates in the Eastern House, 1948-07-31, p. 137, Announcements §§1–2](https://ir.nilds.gov.ng/bitstream/handle/123456789/710/Binder1.pdf?isAllowed=y&sequence=1#page=121)
locates the withdrawal at government offices or accredited agents and mentions
“accepted in payment of official taxes and dues”. The indexed text gives a window
from October 1948 through “31st of March, 1949”. **Unverified table lead**.
The archive returned HTTP 504, and the PDF reader could not render the page.
Do not transcribe the indexed rate column. Check the three type names, minimum
multiples, closing day and subsequent amendments against the image and final notice.
The [1949-04-27 Commons answer](https://api.parliament.uk/historic-hansard/written-answers/1949/apr/27/nigeria-manilla-withdrawal),
vol. 464 cc. 13–14W, confirms withdrawal for “inconvenience and fluctuation in value”.
It supplies no rate. Parliamentary material under the [Open Parliament Licence](https://www.parliament.uk/site-information/copyright-parliament/open-parliament-licence/).
No open terms verified for the debate scan.

[R-139 §4](../R-139-missing-currencies/notes/africa.md) records three secondary
leads. Treat all as unpriced until the original schedule is checked. In particular
1949-04-01 is unsafe as a redemption example. At the proposed date use X-XWP
if the local currency is confirmed. scripts/data/lineage.ts gives the successor
X-NGP only from 1959-07-01. Never equate a manilla to its metal content.

## Kissi penny

[Sierra Leone Heritage, British Museum Af.1905.1209.55](https://www.sierraleoneheritage.org/item/BM%3AAf.1905.1209.55)
describes a “rough strip or rod of iron” with distinct ends. [Spencer Museum, object 43830](https://spencerart.ku.edu/art/collections-online/object/43830),
gallery text, confirms they “were also exchanged for coins and paper notes”.
The collection date is no price observation. B for identification only. Searches
for actual local rates found no transaction identifying market, date, accepted
condition, number per bundle and countervalue together. Smithsonian access returned
403 and a separate museum certificate failed validation. Do not import a standard
bundle or penny exchange rate from the name. Museum text and image permissions
unverified. Link only.

None of these operations exists at baseline. Relative change undefined.

## Secondary reconstruction for testing only

[AfricaBusiness, 2026-12-03](https://africabusiness.com/2026/12/03/nigeria-manilla-exchange-rates-1948/),
opening example and prose immediately after the exchange table, reports “multiples of four,
Okombo in multiples of twelve and Abi in multiples of twenty-four”. It gives the period
“1 October 1948 to 31 March 1949” and prices 24 pieces of each kind at six, two and one
shillings respectively. Derived pieces per shilling = 24 / (6, 2, 1) = (4, 12, 24) for
Okpoho, Okombo and Abi. This agrees with the pence equivalents noted by R-139. The article
itself cites the debate, so this is a consistency check, not independent primary verification.
No open licence verified. The second attempt to fetch the original timed out.

[Batch and date tests](data/redemption.py) model that secondary prose, C, holding to whole
batches at approved counters in the affected districts. No mixed lots, partial credit, private
market uses or inverse operation. Results in local shillings only. Keep these tests as a
proposal with the public feature disabled until the schedule image and final instructions
are confirmed. No rate has been transcribed from the unread printed table.
