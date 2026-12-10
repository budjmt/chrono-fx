# R-059 · Earlier account notation verification

2026-12-09. Baseline commit `844ba8c`, history `history-eadc6b0213b9`. Checked the [filed report](sources/deep-research-2026-12-09.md) against available images, scholarly text and the app's amount formatter. The [attestation register](data/early-notation-attestations.csv) records eight observations across four targets, including observations sharing a witness.

## What the sources show

- **English penny.** The Cambridgeshire facsimile p. XXI right column shows abbreviated `den` beside `xl` in Badburgham and beside `xii` immediately below in Papesuuorde. Both show an abbreviation stroke. These support two amounts on one page of a 1086 survey. A contemporaneous isolated `d.` remains unverified. Schiebe's separate 1848 printed list explicitly includes penny and pence under `d.`, centuries after this currency entry ends. [Domesday p. XXI](https://commons.wikimedia.org/wiki/File:Domesday_Book,_Cambridgeshire,_page_21.png) · [Schiebe p. 39](https://www.digitale-sammlungen.de/en/view/bsb10291717?page=69)
- **Frankish denier.** Garipzanov transcribes `d(ena)r(ios) XX` at Laon MS 424 f. 109v and `d(ena)r(ii) XII` at f. 149v. The same early tenth-century hand supplies both. This is outside the app's Frankish denier range ending in 877. The publisher article text loaded. The figure link resolved to the article and the direct figure request yielded no image. Exact manuscript shapes remain unverified. [Garipzanov, §§3 and 6](https://doi.org/10.1111/emed.12727)
- **Ducat.** I retrieved both Bavarian State Library images through the public IIIF API. In von Clausberg's 1795 abbreviation list the mark has two upright and two horizontal strokes and is glossed *Ducaten*. Schiebe's 1848 p. 39 gives a similar shape beside *Ducat*. These are two attestations in German printed keys. Neither row identifies Venice as the issuer. Schiebe's publication is also later than the app's Venetian ducat. No manuscript was verified for `Dꝭ` or the looped capital D. Do not equate the glyph with an exact Unicode codepoint from resemblance. [Von Clausberg image 38](https://api.digitale-sammlungen.de/iiif/image/v2/bsb10081605_00038/full/full/0/default.jpg) · [Schiebe image 69](https://api.digitale-sammlungen.de/iiif/image/v2/bsb10291717_00069/full/full/0/default.jpg)
- **Spanish dollar.** I visually checked the Pollock photograph. A flourish in the form commonly normalised to `$` directly precedes 8613, followed by a separately punctuated 4. Another flourish precedes 5997. Derived cross-check, 5997 + 2553 + 63 = 8613. The small components have an unresolved subdivision. Cajori's reproduction and its archive-blog reuse represent the same underlying witness. This supports a 1778 English-language New Orleans example. The Draper manuscript shelfmark and any broader adoption interval are unverified. [Cajori p. 528, fig. 4](https://en.wikisource.org/wiki/Page:Popular_Science_Monthly_Volume_81.djvu/534) · [Photograph and attribution](https://commons.wikimedia.org/wiki/File:Dollar_sign_in_letter_from_1778_by_Oliver_Pollock_to_George_Roger_Clark.jpg) · [US National Archives discussion](https://text-message.blogs.archives.gov/2016/10/11/oliver-pollock-supporter-of-the-revolution-creator-of/)

The two UK National Archives image URLs returned HTML to a direct request. Cleveland's pipe-roll PDF download returned HTTP 403. The 1910 palaeography scan downloaded, but this pass did not establish a diagnostic dated isolated `d.` from it. The 1795 and 1848 original works are old enough to use for short factual transcriptions. Image redistribution terms are separate and were not established. No image is included in the handoff.

## Quantitative impact

Catalog lookups at the baseline found no `symbol`, `symbolCite`, `symbolsBefore` or `notation` for the four entries. The amount formatter outputs below use the English locale and currency-specific mode. The full UI may display the currency code or name separately.

| Currency and year | Validity | Existing amount formatter result | Proposed amount formatter result |
| --- | --- | --- | --- |
| `X-XEP`, 1086 | 765–1208 | `40.00` | `40.00` |
| `X-XFD`, 817 | 675–877 | `20.00` | `20.00` |
| `X-XVD`, 1795 | 1284–1797 | `1.00` | `1.00` |
| `X-XSD`, 1778 | 1497–1821 | `8,613.00` | `8,613.00` |

Controls rendered `£2 7s 6d` for GBP 1900 and `$100.00` for USD 2025. Only a dated documentation example is proposed. This affects 1778 New Orleans under `X-XSD`, with zero newly covered quantitative observations and an expected 0% change in reproducible conversions. Adopting a shared dollar sign in parsing or global display could obscure currency identity. Actual proposal testing can compare code/name labels and existing link syntax when integrating the note. This pass did not exercise browser displays, search behaviour or hypothetical app changes.
