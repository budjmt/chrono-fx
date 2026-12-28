# R-171: South-east Asia

Three currencies: the West Irian rupiah, the Riau rupiah and North Vietnam's first đồng. Researched to 2026-12-25; second round to 2026-12-28, marked "Round 2".
Rates found on the way for Indonesia in 1962–69 (task R-172) are at the end.
Downloads are in `.cache/research/R-171/south-east-asia/` (gitignored); file names below are in that folder unless a path is given.
"Old" rupiah is the money before 1965-12-13 (`X-IDP`), "new" rupiah the money after it (`IDR`); 1,000 old = 1 new.
"Derived" marks our own arithmetic. The codes proposed were checked and are unused in `static/data/core/catalog.json`.

## West Irian rupiah

### 1. Verdict

**Ready to add.** Dates, parity and the closing ratio have decrees or the central bank behind them. The official rate to the US dollar is known for every year. What trade paid is firm for 1969 and rough for 1966 to 1968.

**Round 2 corrects 1966 and 1967.** The official rate was 3.62 until 1967-04-03, not 10 from December 1965. The market values fall from 35 to 12.7 and 15.0.

### 2. Entry as proposed

- Code `X-IDB` (Irian Barat). Name: West Irian rupiah (1963–1973). Aliases: rupiah Irian Barat, Irian Barat rupiah, IBRp, West New Guinea, Papua.
- Issuer: `ID`. The notes were issued by Bank Indonesia and the government of Indonesia. This says who issued the money, not who had title to the territory.
- Years 1963–1973. Issued from 1963-05-01; withdrawn in stages from 1971; ceased to be legal tender on 1973-03-31.
- Sub-unit: 100 sen (coins of 1, 5, 10, 25 and 50 sen; notes of 1, 2½, 5, 10 and 100 rupiah; BI Papua, p. 272–273).
- Economy: none (`null`). It was kept apart from Indonesia's money and prices on purpose, so Indonesia's price index does not fit.
- Symbol of the time: `IB Rp.` in the decree of 1970 and `IBRp` in that of 1971.
- Sensitive subject. `docs/sensitivities.md` has no row for it yet and its rules ask for one in the same commit. Suggested wording: "issued by Indonesia for the territory it administered from 1 May 1963". Avoid "liberation", "return" and "integration".

### 3. Values

IBRp per US dollar. Rows, quotations and links are in [`data/south-east-asia-west-irian-rupiah.csv`](../data/south-east-asia-west-irian-rupiah.csv), with the rates to the Indonesian rupiah.

| Year | Value | Tier | Basis                                                                              |
| ---- | ----- | ---- | ---------------------------------------------------------------------------------- |
| 1963 | 3.62  | B    | Official, from 1 May; US Commerce Department, 1963-09-23, p. 27                    |
| 1964 | 3.62  | B    | Official; Garnaut & Manning, Table 9, p. 33                                        |
| 1965 | 3.62  | C    | Official, to 12 December; same table. Black markets were already forming            |
| 1966 | 12.7  | D    | **Round 2.** Black market, derived: 3.5 × 3.62. Official 3.62                      |
| 1967 | 15.0  | D    | **Round 2.** Through Jakarta, derived: the app's `IDR` for 1967, 149.583, / 10. Official 3.62, then 10 from 3 April |
| 1968 | 29.6  | D    | Through Jakarta, derived: the app's `IDR` for 1968, 296.292, / 10. Official 10       |
| 1969 | 32.6  | C    | Paid by importers and by dollar holders through Jakarta; official 10. BI Papua, p. 297, 302 |
| 1970 | 23.66 | C    | Derived average: (106 × 32.6 + 259 × 20) / 365. Official average 17.10             |
| 1971 | 20.70 | B    | Derived average: (234 × 20 + 131 × 21.96) / 365                                    |
| 1972 | 21.96 | B    | Official; Schuler                                                                  |
| 1973 | 21.96 | B    | To 31 March; Schuler                                                               |

- **1963:** "fixed at Irian Barat (West Irian) rupiah 3.62, the same rate as previously existed for the Netherlands New Guinea guilder" (_International Commerce_, 1963-09-23, p. 27, page image).
- **1966 and 1967, black market:** "The black market for foreign exchange rose to 350 per cent of the official rate in 1966-7" (Garnaut & Manning, p. 33, page image). We read this as 3.5 times the official rate, a peak rather than an average.
  - **Which official rate (Round 2, inference):** 3.62, which gives 12.7. From April 1967 an IBRp could be changed for Rp 10, and the US Treasury reckoned the dollar at Rp 122.0 on 1967-06-30. That makes 12.2 IBRp per dollar through Jakarta. A black market at 35 would have paid almost three times as much for the same dollar, so 35 does not fit.
  - The authors themselves thought the official rate was 10. If their source meant 3.5 times 10, the answer is 35. The sentence carries no source of its own. Footnote 1, to the UN report of 1968, p. 28, belongs to a sentence on exports.
- **1967, official:** "terhitung sejak 3 April 1967, nilai tukar IBRp. ditetapkan sebesar US$ 1 = IBRp10 dan IBRp1 = Rp 10" (from 3 April 1967 the rate was set at US$1 = IBRp 10 and IBRp 1 = Rp 10; BI Papua, p. 297, citing Keputusan Presiden 44/1967).
- **1969:** "pembukaan impor di Papua harus dibayar dengan IBRp32,60 per US$ 1" (imports into Papua had to be paid for at IBRp 32.60 per US$1; p. 297). Foreign officials changed dollars in Jakarta at "IBRp32,60 per US$, sekalipun masih harus dikurangi biaya transaksi" (before costs; p. 302). This is Jakarta's export-bonus rate divided by 10: "The BE rate had been stabilized at Rp. 326 per U.S. dollar since October 1968" (_International Commerce_, 1970-05-04, p. 41, page image). So 32.6 holds from October 1968 to 1970-04-16.
- **1970:** "US. $. 1,- (satu dollar Amerika Serikat ) sama dengan IB Rp. 20 -" (Keputusan Presiden 31/1970, p. 1).
- **1971–1973:** "21.96 Irian Barat rupiah = US$1" from 1971-08-23 (Schuler). Check, derived: 415 / 18.9 = 21.96.

Rates to the Indonesian rupiah, per IBRp:

| From                     | Rate           | Rupiah | Source                                                         |
| ------------------------ | -------------- | ------ | -------------------------------------------------------------- |
| 1963-05-01               | 62.25          | old    | BI Papua, p. 267 (set 1963-04-24). Schuler has 12.43           |
| late June 1963           | 87.01          | old    | _International Commerce_, 1963-09-23, p. 27                    |
| 1964                     | 142.0          | old    | Garnaut & Manning, Table 9. Schuler has 140.12, from 1963-10-01       |
| August or September 1965 | 500            | old    | BI Papua, p. 292 (order of 6 August) and Table 9 (28 Sept.)    |
| 1965-12-13               | 1 (1,000 old)  | new    | _International Commerce_, 1966-01-03, p. 31; Table 9            |
| 1966-10-30               | 2.76           | new    | Garnaut & Manning, Table 9                                     |
| 1967-04-03               | 10             | new    | BI Papua, p. 297                                               |
| 1970-04-17               | 18.90          | new    | Keputusan Presiden 31/1970                                     |

### 4. Links

- **Before:** the Netherlands New Guinea gulden, 1 to 1, 1963-05-01, tier B: "nilai tukar yang ditetapkan adalah IBRp1 (satu) setara dengan Ngf. 1 (satu)" (the rate set was IBRp 1 equal to NNG gulden 1; BI Papua, p. 267). Gulden notes could be exchanged from 1 June to 30 November 1963 (p. 271). That gulden is not in the catalogue. It stood at par with the Dutch guilder (Schuler), so `NLG` could stand in.
- **After:** the Indonesian rupiah, `IDR`, 1971-02-18. IBRp 1 = Rp 18.90 new, tier **A**: "ditetapkan IBRp. 1.- (satu rupiah Irian Barat) sama dengan Rp.18,90.-" (Keputusan Presiden 8/1971, art. 2). In old units per new unit this is 1 / 18.9 = 0.05291 (derived).
- The lead said "1971 at 18.9". The ratio is right. It dates from 1970-04-17; 1971-02-18 is when the national rupiah became legal tender beside it.

### 5. Prices

No index found. The Bank's branch gave examples after the change: toothpaste IBRp 20, then Rp 400; market traders used 1 to 20 for simplicity (BI Papua, p. 325–326).

### 6. Sources

| Source                                                                                           | File                                                       | Read as                                     | Terms                                 |
| ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------- |
| Keputusan Presiden 31/1970 and 8/1971 ([1970](https://archive.org/details/peraturan-indonesia-keputusan-presiden-keppres-1970), [1971](https://archive.org/details/peraturan-indonesia-keputusan-presiden-keppres-1971)) | `keppres31-1970.pdf`, `keppres8-1971.pdf` | Text layer of a retyped official copy | Indonesian legislation                |
| Garnaut & Manning, [_Irian Jaya: The Transformation of a Melanesian Economy_](https://openresearch-repository.anu.edu.au/handle/1885/115044) (ANU Press, 1974); Table 9 credits Bank Indonesia, Jayapura | `irian-jaya-1974.pdf` (PDF page = printed + 13) | Page image, p. 33 | © the authors 1974; free to read; short quotations |
| Bank Indonesia Institute, _Membangun Pilar Kedaulatan Ekonomi di Indonesia Timur_ (2025), "BI Papua" ([PDF](https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku-Papua.pdf)) | `bi-buku-papua.pdf` (PDF page = printed + 45) | p. 297 on the page image, the rest in the text layer | © Bank Indonesia; short quotations |
| Bank Indonesia Institute, _Rupiah untuk Kedaulatan Negara_ ([PDF](https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku-Rupiah-untuk-Kedaulatan-Negara.pdf)) | `bi-buku-rupiah-kedaulatan.pdf` (printed + 22) | Text layer | © Bank Indonesia |
| US Department of Commerce, _International Commerce_, [1963-09-23](https://archive.org/details/sim_international-commerce_1963-09-23_69_38), [1966-01-03](https://archive.org/details/sim_international-commerce_1966-01-03_72_1), [1970-05-04](https://archive.org/details/sim_international-commerce_1970-05-04_76_18) | `sim_international-commerce_*.jpg`, `ia-sim_international-commerce_*.txt` | Page images | US government work |
| Schuler, _Tables of Modern Monetary History: Asia_ (2005)                                        | `.cache/sources/texts/schuler-asia-2005.txt`               | Extracted text, no page numbers             | Already in `cite.ts`                  |

### 7. Disagreements, leads and failed searches

- **Official dollar rate, December 1965 to April 1967: 3.62 (Round 2).** The IMF's _Annual Report on Exchange Restrictions_ says: "April 3. The exchange rate of the West Irian rupiah was changed from IBRp 1 = US$0.2762 to IBRp 1 = US$0.10. The relationship between the West Irian rupiah and the Indonesian rupiah was set at IBRp 1 = Rp 10; previously, it was IBRp 1 = Rp 1." This was read only in archive.org search extracts, joined from two of them (page 203 in the extract); the scan is for loan. Schuler, liganda and BI Papua's text (p. 297) also date the change to 1967-04-03. Only Garnaut & Manning's Table 9, which BI Papua's Table 5.3 copies, has 10 from 1965-12-13. That is probably the cross rate through the new rupiah, Rp 10 per US$ (inference).
- **Rupiah rate at the start.** 62.25 (Bank Indonesia) or 12.43 (Schuler). Derived: 45 / 3.62 = 12.43, the bare official rate, so 62.25 probably includes a subsidy (inference).
- **Start of withdrawal.** 31 May 1971 (BI Papua, p. 317, 323) or 1 May (Bank Indonesia museum text, `.cache/sources/texts/bi-museum.txt`). End: "terhitung sejak 31 Maret 1973 ... tidak lagi berlaku" (no longer valid from 31 March 1973; p. 327).
- **If the user prefers official rates**, use 3.62 for 1966, 8.39 for 1967 (derived: (92 × 3.62 + 273 × 10) / 365), 10 for 1968 and 1969, and 17.10 for 1970 (Round 2).
- **Not read:** Garnaut & Manning's article in _BIES_ 8:3 (1972; paywall), the UN's _A Design for Development in West Irian_ (1968; no open copy found; the UN Digital Library gave an empty 202 answer to an automated search: `https://digitallibrary.un.org/search?p=%22Design+for+development+in+West+Irian%22`), and Penetapan Presiden 2/1963 and Keputusan Presiden 44/1967 in full (not in the archive.org set).

## Riau rupiah

### 1. Verdict

**Ready to add.** The decree itself was found, printed in full in a government book of 1964. It gives the dollar rate and the rupiah rate. Only the ratio at withdrawal is weak.

### 2. Entry as proposed

- Code `X-IDK` (Kepulauan Riau). Name: Riau rupiah (1963–1964). Aliases: rupiah Kepulauan Riau, KRRp, Riau Islands, Tanjung Pinang.
- Issuer `ID`. Years 1963–1964: 1963-10-15 to 1964-06-30.
- Sub-unit: 100 sen (liganda; the decree provides for coins but does not name the unit).
- Economy: none (`null`). The islands had traded in Malayan dollars and prices were neither Indonesia's nor clearly Malaya's.
- Symbol of the time: `KR Rp.`, also `KR. Rp.` and `K.R. Rp.`, all in the decree: "disingkat KR Rp." (abbreviated KR Rp.).

### 3. Values

Rows are in [`data/south-east-asia-riau-rupiah.csv`](../data/south-east-asia-riau-rupiah.csv).

| Year | KRRp per US$ | Tier | Basis                                                       |
| ---- | ------------ | ---- | ----------------------------------------------------------- |
| 1963 | 3.06         | A    | Penetapan Presiden 9/1963, art. 1, p. 227, page image       |
| 1964 | 3.06         | B    | Same decree, still in force to 30 June; no 1964 text seen   |

Quote: "dengan nilai perbandingan U.S. $. 1,— adalah sama dengan KR. Rp. 3,06" (at the ratio US$1 equals KR Rp 3.06).

Rates to the Indonesian rupiah, **all in old rupiah** (`X-IDP`), per KRRp:

| From       | Rate   | Tier | Basis                                                                                                                  |
| ---------- | ------ | ---- | ---------------------------------------------------------------------------------------------------------------------- |
| 1963-10-15 | 14.70  | A    | Basic rate. "K.R. Rp. 1,— sama dengan Rp. 14,70" (decree, art. 4(2)a, p. 228, page image). Derived check: 45 / 3.06 = 14.71 |
| 1963-10-15 | 102.90 | C    | With the transfer subsidy of 88.20 (liganda). Derived check: 315 / 3.06 = 102.94                                       |
| 1964-04-17 | 164.17 | C    | With the subsidy raised to 149.47 (liganda); Schuler also gives 164.17 as the effective rate                           |

The decree foresaw the subsidy: beside this "kurs dasar" (basic rate), transfers to the rest of Indonesia "dapat diberikan bantuan" (may be given support; art. 4(2)b).

### 4. Links

- **Before:** the Malaya and British Borneo dollar, `X-XMB`, 1 to 1, tier **A**. "dapat ditukarkan seharga nominalnja" (may be exchanged at their face value), until 30 November 1963 (joint decision BPNI/18-28-5 of 1963-10-25, third article, p. 233, page image). Use 1963-10-15 for the link; the dollar was withdrawn from 1 November.
- **After:** the old Indonesian rupiah, `X-IDP`, 1964-07-01. No decree was seen for the ratio. Schuler: "introduced at 1 Kepulauan Riau rupiah = 14.70 Indonesian rupiah". liganda: 164.17, naming Penetapan Presiden 3/1964. **164.17, tier C, is the better value**, because 14.70 rested on the Rp 45 dollar, which no longer applied. In old units per new unit: 1 / 164.17 = 0.006091 (derived).
- The lead "withdrawn at 14.7" is therefore the basic rate, not clearly what holders were paid.

### 5. Prices

None found.

### 6. Sources

| Source                                                                                                             | File                                          | Read as              | Terms                         |
| ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- | -------------------- | ----------------------------- |
| Departemen Penerangan, [_Gelora konfrontasi mengganjang "Malaysia"_](https://archive.org/details/GelorakonfrontasimengganjangMalaysia) (Jakarta, 1964), p. 226–234 | `gelora.pdf` (PDF page = printed + 4) | Page image, p. 227, 228, 233 | Decree text; government book |
| [Peraturan Presiden 21/1963](https://archive.org/details/peraturan-indonesia-perpres-1963)                          | `perpres21-1963.pdf`                          | Text layer           | Indonesian legislation        |
| Peraturan Presiden 24/1964 (peraturan.bpk.go.id)                                                                   | `perpres24-1964.pdf`                          | Text layer           | Indonesian legislation        |
| [liganda.ch, Riau](https://www.liganda.ch/ligmohi/IDRU_ccyunit.html)                                               | `liganda-idru.html`                           | Web page; tertiary   | Facts cited                   |
| Schuler, _Asia_ (2005)                                                                                             | `.cache/sources/texts/schuler-asia-2005.txt`  | Extracted text       | Already in `cite.ts`          |

### 7. Disagreements, leads and failed searches

- _Rupiah untuk Kedaulatan Negara_, p. 239, says "satu straitsdollar sama dengan KR. Rp. 3,06". The decree shows that 3.06 is the rate for the **US** dollar. The book is wrong.
- Peraturan Presiden 21/1963 pays salaries of Rp 100 as KR Rp 50, 40 or 20. That is a pay scale, not an exchange rate.
- Peraturan Presiden 24/1964 says that the national rupiah was declared valid from 1 June 1964; its own start, Bank Indonesia, Schuler and liganda have 1 July. Use 1 July.
- **Closing ratio, new support (Round 2):** the US Treasury reckoned the dollar at Rp 516.9 on 1964-06-30, the day before the exchange. At KR Rp 3.06 to the dollar that is Rp 168.9 per KRRp (derived), or 163.1 at liganda's 3.17. Both are close to 164.17 and far from 14.70. So 164.17 is the ratio that was in line with trade. It stays tier C until the decree is read. liganda dates Penetapan Presiden 3/1964 to 1964-06-27, and the end of the exchange to 1964-09-30.
- `X-IDP` in the app stands at 45 for 1963 and 198.75 for 1964, but the working rate was 315 from 1963-05-27. The link at 164.17 will look inconsistent beside those values. This is worth a check of `X-IDP`.
- **Not read:** Penetapan Presiden 3/1964 (LN 1964 no. 63), which would settle the closing ratio. peraturan.go.id did not answer; the search at peraturan.bpk.go.id has a bot check, so we stopped. Sutjiatiningsih & Winoto, _Kepulauan Riau pada masa dollar_ (1999): core.ac.uk refused (403).
- **Round 2 searches:** archive.org's "Peraturan Indonesia" sets for 1964 cover other kinds of rule but have no volume of Penetapan Presiden. NewspaperSG gave an empty 202 answer to an automated search: `https://eresources.nlb.gov.sg/newspapers/search?query=Riau%20rupiah&df=01%2F10%2F1963&dt=31%2F12%2F1964`. Expected there: _Straits Times_ reports of October 1963 and June–July 1964.

## North Vietnam's first đồng

### 1. Verdict

**Ready to add, with a value for every year from 1946 to 1951** (Round 2; the entry was thin before). Par in 1946 and 1947, about 1.75 to the piastre in 1948, 6 by the turn of 1949/50, 30 in December 1950 and 250 to 300 in December 1951. The new figures come from US intelligence reports of the time. They are marked "unevaluated information", so none goes above tier C. They agree with each other, with gold prices and with Vietnamese rice prices (section 5).

**Correction for the app:** the 100 to 1 quoted at `X-VNO` in `scripts/data/older-currencies.ts` is wrong for 1951. The decree says 10 to 1.

### 2. Entry as proposed

- Code `X-VNT` (tài chính, "finance"). Name: North Vietnamese đồng (1946–1951). Aliases: giấy bạc tài chính, tiền tài chính, Ho Chi Minh notes, Viet Minh piastre, Democratic Republic of Vietnam.
- Issuer `VN`. Years 1946–1951. Issued in southern Trung Bộ under decree 18B of 1946-01-31, north of the 16th parallel from August 1946, and nationally from November 1946.
- Sub-units: 10 hào, 100 xu (coins of 20 xu and 5 hào; Nguyễn Anh Huy, p. 18).
- Economy: none (`null`), as for `X-VNO`.
- Symbol of the time: `đ`, as in "Hai trăm đồng (200đ)" in decree 37/SL of 1950-03-15 (quoted by Nguyễn Anh Huy, p. 21).
- Regional notes: those of Nam Bộ and Inter-Zone V lost value at their own rates and lasted until 1954–55. The entry should cover the central notes. Mention the others in its text.

### 3. Values

First đồng per Indochinese piastre (`X-ICP` as the hub). Rows are in [`data/south-east-asia-first-vietnamese-dong.csv`](../data/south-east-asia-first-vietnamese-dong.csv).

| Year | Value | Tier | Basis                                                                                   |
| ---- | ----- | ---- | --------------------------------------------------------------------------------------- |
| 1946 | 1     | B    | Legal par; Nguyễn Anh Huy, p. 16                                                        |
| 1947 | 1     | C    | **Round 2.** Tonkin, April–May 1947; CIG report of July 1947, p. 3, para. 8 |
| 1948 | 1.75  | D    | Tonkin delta, derived midpoint of 1.5 to 2; Tertrais, ch. I, para. 57. The date is ours  |
| 1949 | 6     | D    | **Round 2.** Around Huế; CIA report distributed 1950-01-30, p. 1. The date of the information is blacked out, so 1949 is ours |
| 1950 | 30    | C    | **Round 2.** Thái Nguyên, December 1950; CIA report of 1950-12-22, p. 1, para. 3 |
| 1951 | 92.2  | D    | **Round 2.** August 1951, derived through the renminbi: 22,890 / 12 / 20.6982. For December use 275 (C), the midpoint of 250 and 300 |

- **1946:** "lưu hành song song với tiền giấy NHĐD cũ với tỷ giá 1:1" (circulating beside the old notes of the Banque de l'Indochine at 1:1). In practice, "nhân dân ... đã đổi với giá 1 đồng Việt Nam ngang với 1,2-1,3 đồng Đông Dương" (people gave 1.2 to 1.3 piastres for 1 đồng; Hoàng Thị Hồng Nga & Hoàng Thị Hà Phương, p. 61, page image). That would be 0.8 đồng per piastre (derived, 1 / 1.25). Vietnamese official histories repeat it as proof of patriotism, so par is safer.
- **1947 (Round 2):** "Both the piastre of the Banque de l'Indochine and the Dong-Bac, which is pure fiat money, circulate freely. They are interchangeable at par". The same report says that in February 1947 the đồng passed on the border black market "at 1 for 1.20 piastres", and later at ".90 Dong-Bac for 1 piastre" (p. 6, para. 22). So the premium reported by Vietnamese histories was real for a time, at the border. It also gives the piastre itself: "the official exchange rate is 7 piastres to US$1; the black market rate is 40 piastres to US$1" (p. 3, para. 9).
- **1949 (Round 2):** "The Ho Chi Minh Government piastre interchanges readily with the piastre of the Bank of Indochina at the rate of six Ho piastres for one of the Bank of Indochina" (p. 1, para. 2). The rate was always worse at Huế than in Tonkin (4 against 1.75 about 1948), so 6 may be high for the north.
- **1950 (Round 2):** "Currently in Thai Nguyen, the Indochinese piaster equals 30 Ho Chi Minh piasters" (p. 1, para. 3). This is a year-end figure. Most of the fall came within 1950.
- **1951 (Round 2):** "The current rate of exchange is 1 Ho Chi Minh piaster to 12 jen min p'iao" (CIA, 1951-08-01, p. 1). The report does not say old or new note. The old one fits: the new one would give 922 old đồng per piastre, more than three times the December rate. By December, "one Indochinese piaster is worth 300 HCM piasters of the old type and 25 HCM piasters of the new National Bank type" in Việt Bắc, and "250 ... of the old type and 20 of the new type" in Interzone III (CIA, 1951-12-21, p. 2). The Finance Ministry notes were still in use then, seven months after the reform.
- **Date of Tertrais's regional rates (Round 2):** still not stated. His chapters V to VIII and chronology don't repeat or date them. The new readings support 1948: par in spring 1947 in the north, and 6 at Huế by January 1950 against his 4.
- **About 1948, by region:** "échangé à 120 contre 100 piastres BIC à Vinh, entre 150 et 200 dans plusieurs régions du delta tonkinois, il descend à 400 dông pour 100 piastres à Hué, et se négocie entre 300 et 350 en Cochinchine" (exchanged at 120 for 100 piastres at Vinh, 150 to 200 in parts of the Tonkin delta, falling to 400 at Huế and trading at 300 to 350 in Cochinchina). Tertrais gives no date. The chapter covers 1945–1948, the passage speaks of 1947 and 1948, and the notes around it cite a French army study of 1948.
- In US dollars this is about 31.8 đồng (derived: 1.75 × the app's 18.1554 for `X-ICP` in 1948).
- **Official gold value:** "la piastre vietnamienne, titrée à 0,375 gramme d'or" (Tertrais, ch. I, para. 47, quoting a decree through the French army study). Nobody could redeem at it. Don't use it as a rate.

**For `X-VNO` (Round 2).** The app has no rate for the National Bank's đồng before 1958. These are per Indochinese piastre, in the new unit:

| When | Rate | Tier | Source |
| ---- | ---- | ---- | ------ |
| December 1951 | 20 to 25 | C | CIA, 1951-12-21, p. 2 (page image) |
| February and March 1952 | 58.8 and 75 | C | "A 100 piaster Bank of Indochina noted was worth 58,800 Ho Chi Minh piasters in February 1952, and worth 75,000 ... in March 1952" (Bắc Giang; CIA, 1952-04-26, p. 2, page image). Divided by 10: the amounts are in the old unit, an inference |
| October 1952 | 80 | C | "In some areas the rate of exchange is 800 DRV piasters to one Bank of Indochina piaster" (CIA, 1952-10-16, p. 3, text layer). Divided by 10, an inference |
| 1954-10-14 | 30, official | B | Tertrais, ch. VI, para. 131 |

Regional rates after 1951, for the text only:

| Notes         | When           | Đồng per piastre   | Source                                                                                 |
| ------------- | -------------- | ------------------ | -------------------------------------------------------------------------------------- |
| "Ho Chi Minh" | about 1952     | 20 to 50           | Tertrais, ch. III, para. 12: "de 20 à 50 contre 1"                                     |
| Nam Bộ        | mid-1953       | 50 to 100 paid; official 50, then 36 | Tertrais, ch. III, para. 84                                          |
| Nam Bộ        | from 1954-08-15 | 35 to 40; 50 in the east | _Thời báo Ngân hàng_, Kỳ VIII                                                    |
| Inter-Zone V  | to July 1953   | 100, then 250, then 100 | Mai Ngọc Phát, _Vietnam Numismatics_ 2 (2018), from memoirs                       |

### 4. Links

- **Before:** the Indochinese piastre, `X-ICP`, 1 to 1, 1946-01-31, tier B. It did not replace the piastre, which stayed in use in French-held areas.
- **After:** the National Bank's đồng, `X-VNO`, **10 to 1**, 1951-05-12, tier **A**. Decree 20/SL: "nay ấn định một đồng Việt Nam do Ngân hàng Quốc gia Việt Nam phát hành có giá trị bằng mười đồng do Bộ Tài chính phát hành" (one Vietnamese đồng issued by the National Bank of Vietnam is hereby set equal to ten đồng issued by the Ministry of Finance; quoted by Nguyễn Anh Huy, p. 39, page image). Exchange began on 1951-06-01.
- **Independent support:** Tertrais, ch. II, para. 95: "le dong nouveau valant dix dôngs anciens" (the new dong being worth ten old dongs). VnExpress and BIDV also give 10 to 1.
- **Where 100 to 1 may come from:** Vietnamese Wikipedia gives 10 to 1 in 1951, then says 100 to 1 was set in January 1953. English Wikipedia gives 100 to 1 for 1951 without a citation. The 1953 step was not found in a better source.
- **Proposed change:** at `X-VNO`, replace the Wikipedia sentence with the decree's words above.

### 5. Prices

**Round 2.** No full index, but gold and rice show the same fall as the rates.

- **Gold, Bắc Giang:** "4,000 Ho Chi Minh piasters per tael (37 grams) in 1947; 30,000 in mid-1950; 1,500,000 toward the end of 1951; and at present 2,000,000" (CIA, 1952-04-26, p. 2, comment 2, page image).
  - Check, derived: 37 g at $35 an ounce is $41.64. So 30,000 đồng in mid-1950 is 720 đồng per US$, or 35 per piastre at the app's 20.6816. The report of December says 30.
- **Rice, Thái Nguyên, đồng per kilogram:**
  - April 1947: about 1.3 ("130 piastres or Dong-Bac per 100 kilos"; the middle digit is faint on the page).
  - 1949: "đầu năm giá một ki-lô-gam gạo là 4,3 đồng, giữa năm tăng lên 14,2 đồng, cuối năm tăng lên 22 đồng" (4.3 early in the year, 14.2 in the middle, 22 at the end; Võ Nguyên Giáp's memoir, quoted in _Báo Lào Cai_).
  - December 1950: "200-300 piasters a kilo" (CIA, 1950-12-22, p. 1).
- **Rice, by region:** from January 1949 to June 1951 the price rose to 86 times its level in Việt Bắc, 54 times in Interzone III, 62 times in Interzone IV and 68 times over the three. From June 1951 to December 1952 it rose to more than 7 times (_Lịch sử Việt Nam_, vol. 11, table 4.8, p. 315, page image; from the Prime Minister's Office file, National Archives Centre III). Tier B. It could carry a purchasing-power bridge.
- A student summary on Studocu, shown in a search result only, gives national averages of 3 đồng in 1947, 4 in 1948 and 13.5 in 1949. Unverified.

### 6. Sources

| Source                                                                                                              | File                                                  | Read as                                  | Terms                          |
| ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------- | ------------------------------ |
| Nguyễn Anh Huy, "Về mặt trận tiền tệ ở Việt Nam ...", [_Tạp chí Nghiên cứu và Phát triển_ 1 (164), 2021](https://vjol.info.vn/index.php/ncpt-hue/article/download/55332/45876/) | `ncpt-hue.pdf` (PDF page + 13 = printed) | p. 39 on the page image, the rest in the text layer | Open access; licence not checked |
| Tertrais, _La piastre et le fusil_ (2002), [ch. I](https://books.openedition.org/igpde/3322), [II](https://books.openedition.org/igpde/3323), [III](https://books.openedition.org/igpde/3324) | `tertrais-3322.html`, `tertrais-ii.html`, `tertrais-3324.html` | Web text; paragraph numbers, no printed pages | All rights reserved; free to read |
| Hoàng Thị Hồng Nga & Hoàng Thị Hà Phương, _Tạp chí Khoa học & Đào tạo Ngân hàng_ 152+153 (2015)                       | `vjol-73157.pdf`                                      | Page image, p. 61                        | Open access; licence not checked |
| _Thời báo Ngân hàng_, [Giấy bạc Tài chính Nam Bộ, Kỳ I–VIII](https://thoibaonganhang.vn/giay-bac-tai-chinh-nam-bo-1947-1954-ky-viii-178003.html) | `tbnh-1.html` to `tbnh-8.html` | Web page | Newspaper |
| Mai Ngọc Phát, "Credit notes of Trung Bộ", _Vietnam Numismatics_ 2 (2018)                                           | `art-hanoi.html`                                      | Web page                                 | Facts cited                    |

**Added in Round 2.** The CIA reports are declassified US government works, in the public domain. The copies are on archive.org under `cia-readingroom-document-<number>`; the PDFs are in `cia/pdf/` and the text layers in `cia/`.

| Source | File | Read as |
| ------ | ---- | ------- |
| Central Intelligence Group, "Viet Minh-Controlled Areas; Economic Information", July 1947, CIA-RDP82-00457R000700690011-1 | `cia/pdf/cia-rdp82-00457r000700690011-1.pdf` (page + 1 = PDF) | Page images, pp. 3, 6 |
| CIA, "Conditions in Ho Chi Minh-Controlled Area of Central Annam", 1950-01-30, -00457R004200320004-0 | `cia/pdf/cia-rdp82-00457r004200320004-0.pdf` | Page image |
| CIA, "Economic Conditions in Viet Minh-Controlled Areas of Tonkin", 1950-12-22, -00457R006500420010-0 | `cia/pdf/cia-rdp82-00457r006500420010-0.pdf` | Page image |
| CIA, "Economic Conditions in the China-Tonkin Border Area", 1951-08-01, -00457R008200640004-1 | `cia/pdf/cia-rdp82-00457r008200640004-1.pdf` | Page image |
| CIA, "Currency Situation in Democratic Republic of Vietnam Controlled Zone", 1951-12-21, -00457R009800080010-9 | `cia/pdf/cia-rdp82-00457r009800080010-9.pdf` | Page image, p. 2 |
| CIA, "Monetary Situation in Democratic Republic of Vietnam", 1952-04-26, -00457R011500370006-2 | `cia/pdf/cia-rdp82-00457r011500370006-2.pdf` | Page image, p. 2 |
| CIA, "Financial Conditions in the Democratic Republic of Vietnam", 1952-10-16, -00457R014400020006-8 | `cia/cia-rdp82-00457r014400020006-8.txt` | Text layer |
| Viện Sử học, _Lịch sử Việt Nam_, vol. 11 (2017) | `r2-lsvn11.pdf` | Page image, p. 315. All rights reserved; figures only |
| _Báo Lào Cai_, on the Border campaign of 1950 | `r2-baolaocai.html` (gzip) | Web page |

### 7. Leads and failed searches

- **Not found or not open:** Đặng Phong vol. 1, Fforde, the State Bank's history (_Lịch sử Ngân hàng Việt Nam 1951–2016_).
- **Refused (403):** `https://www.studocu.vn/vn/document/dai-hoc-kinh-te-quoc-dan/lich-su-kinh-te/chuong-12-kinh-te-viet-nam-thoi-ky-1945-1954/60358909`. Expected there: average rice prices for 1947–49.
- **French military archive** (SHAT 10 H 3990–3992): Tertrais's source for the regional rates. It would date them.
- The decree's text at thuvienphapluat.vn is refused to automated readers (403), so it is cited through the article.
- The library's `R-013/dl/bn-vietnam.pdf` and `R-124/ec/Piastre_indochinoise.pdf` have no rate for this money.
- _The Statesman's Year-Book_, 1956 to 1960 (search extracts only), gives an official 32 đồng per piastre in April 1955. Nguyễn Anh Huy, p. 41, gives 30 at the exchange that ended in May 1955. Both are useful for `X-VNO`, which now has no rate before 1958.

## Found on the way: the Indonesian rupiah, 1962–69 (Round 2, for R-172)

These are the US Treasury's own quarterly reporting rates. We did not find a statement of how each was chosen. Rows are in [`data/south-east-asia-indonesian-rupiah-1962-69.csv`](../data/south-east-asia-indonesian-rupiah-1962-69.csv).

| 30 June | Rupiah per US$ | Unit |
| ------- | -------------- | ---- |
| 1962    | 45.00          | old  |
| 1963    | 315.0          | old  |
| 1964    | 516.9          | old  |
| 1965    | 516.9          | old  |
| 1966    | 95.00          | new  |
| 1967    | 122.0          | new  |
| 1968    | 341.0          | new  |
| 1969    | 385.0          | new  |

- Source: Treasury Department, _Treasury Reporting Rates of Exchange as of June 30th_, table for 1957–1969, page 3 ([govinfo](https://www.govinfo.gov/content/pkg/GOVPUB-T63_100-037ecb92058805a0e9d132ac54191604/pdf/GOVPUB-T63_100-037ecb92058805a0e9d132ac54191604.pdf), PDF page 12; file `r2-t63-037ecb92058805a0e9d132ac54191604.pdf`). Read on the page image. US government work. Tier B: an official rate of the US government, on one day a year.
- The reports for 1967 give 122.0 for 31 March and 30 June and 179.0 for 31 December (`r2-t63-0f6bf56c53116165b41c6ac230f1d518.pdf`, PDF pages 5, 23 and 63, page images).
- **Proposal for 1963:** 207, as R-172 derives. The Treasury's 315.0 confirms the second half.
- **Proposal for 1964:** 458, derived: (107 × 315 + 259 × 516.9) / 366. It takes the change from 1964-04-17, a date known only from liganda. The app has 198.75.
