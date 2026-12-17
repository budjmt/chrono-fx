# R-095: report

## What the app has (the brief's "check first")

From `static/data/core/history.json`, yearly rates per dollar:

| Currency                 | 1941 | 1942–44 | 1945 | Comment                                                                         |
| ------------------------ | ---- | ------- | ---- | ------------------------------------------------------------------------------- |
| Malayan dollar (`X-MYD`) | 2.13 | none    | 2.10 | Gap where the Japanese dollar circulated                                        |
| Philippine peso (`PHP`)  | 2.00 | none    | 2.00 | Gap where the Japanese peso circulated                                          |
| Burmese rupee (`X-MMR`)  | 3.32 | 3.32    | 3.32 | The pre-war peg carried through the occupation, when Japanese rupees circulated |
| Japanese yen (`JPY`)     | 4.27 | none    | none |                                                                                 |
| Reichsmark (`X-DER`)     | 2.50 | 2.50    | none | Official                                                                        |

The Czechoslovak koruna (`X-CSO`) ends in 1939 and its successor (`X-CSR`) starts in 1945; the Yugoslav dinar
(`X-YUA`) ends in 1941. The occupation złoty (`X-PLG`) is the one occupation currency in the catalog: an entry,
a peg of 2 to the Reichsmark in `FX_PEGS` (C), and links at par.

## Sources

- **League of Nations, _Money and Banking 1942/44_ (Geneva, 1945)**; archive.org `dli.ernet.29662`. On the
  National Bank of Bohemia and Moravia's gold, "since October 1st, 1940, at the rate of 1 crown = RM 0.10" (the
  note to Table I for Czechoslovakia). For Slovakia, Croatia and Serbia it has the central banks' returns, not
  their rates: "The 'Serbian National Bank' did not publish any statements".
- **Wikipedia**, wikitext read 2026-12-16:
  - _Bohemian and Moravian koruna_: "It was pegged to the Reichsmark at a rate of 1 Reichsmark = 10 koruna"; it
    "replaced the Czechoslovak koruna at par and was replaced by the reconstituted Czechoslovak koruna, again at
    par".
  - _Slovak koruna (1939–1945)_: "Initially, the Slovak koruna was at par with the Bohemian and Moravian koruna,
    with 10 korunas = 1 Reichsmark. It was devalued, on 1 October 1940, to a rate of 11.62 Slovak korunas to one
    Reichsmark"; at par with the Czechoslovak koruna at both ends.
  - _Independent State of Croatia kuna_: "replaced by the 1944 issue of the Yugoslav dinar at a rate of 40 kuna = 1
    dinar". No rate to the Reichsmark.
  - _Japanese government–issued currency in the Dutch East Indies_ (citing Cribb 1981): first at par with the
    guilder; "in Java, the exchange rate was 10:1 to 12:1"; replaced on 6 March 1946 by "an official exchange rate
    of 3 NICA guilder to 100 Japanese roepiah" and on 30 October 1946 by "50 Japanese roepiah for 1 ORI".
  - _Manchukuo yuan_: pegged to the yen from 1935, "and later reached approximate exchange parity".
  - No article found under "Serbian dinar (1941–1944)", "Japanese government-issued Malayan dollar" or
    "Japanese government-issued rupee".

## Ranked by the evidence

1. **The koruna of Bohemia and Moravia, 1939–1945.** Fixed at 10 to the Reichsmark, confirmed by the League for
   October 1940 on; at par with the Czechoslovak koruna at both ends. It fills `X-CSO`'s and `X-CSR`'s gap.
2. **The Slovak koruna, 1939–1945.** 10 to the Reichsmark, then 11.62 from 1 October 1940 (Wikipedia only); at
   par at both ends.
3. **The Croatian kuna, 1941–1945.** The 1945 conversion (40 to the new dinar) is known; its rate during the war
   is not, in what was read.
4. **The Japanese issues in the Netherlands Indies, the Philippines, Malaya and Burma.** Their face values were
   at par with the money they replaced, but they lost most of their value by 1945. They need price series
   (Kratoska; Hartendorp; Cribb 1981; Shibata 1996): none read.
5. **The Serbian dinar of 1941–44, the Manchukuo yuan and the Chinese puppet banks' notes.** Nothing beyond
   pegs and names.

The Reichskreditkassen notes and Allied Military Currency circulated at par with existing money: notes on those
currencies, as the brief expected.

## Not done

Young (1965), Kratoska, Hartendorp, Cribb (1981) and Shibata (1996) were not looked for. The League's
_Statistical Year-Book_ for 1941/42–1942/44, which may give the occupied countries' official rates, is not on
archive.org.

## The Bank of Japan's prices for South-East Asia, 1941–1945 (2026-12-17, Claude Code)

The Bank of Japan's _Senjichū kin'yū tōkei yōran_ (1947), the source of Wong's Beijing and Shanghai figures, is
public domain and online at the National Diet Library (<https://dl.ndl.go.jp/pid/1454605>; found for the user
through their browser, since the library rate-limits scripts). Its Table 57, p. 161 (frame 85), gives currency
issued and a price index, December 1941 = 100, quarterly to June 1945 and for August 1945, for Singapore, Kuching,
Batavia, Medan, Rangoon and Manila. Huff (2020) takes Rangoon's and Jakarta's prices from the same Bank's later
_Nihon kin'yū-shi shiryō_, p. 385. Transcription of three columns:
[data/boj-1947-table57.csv](data/boj-1947-table57.csv).

- **Rangoon:** clear, from March 1943 (705) to August 1945 (185,648); none for 1942. Its quarter-to-quarter changes
  agree with Huff's Figure 3.3 (monthly rate of change from the same source): 11% a month in March–June 1944, 13% in
  December 1944 – March 1945, about 120–146% in June–August 1945. Enough for Burma's occupation rupee.
- **Batavia and Medan:** the old type's 3 and 8 can't be told apart in several figures (Batavia's August 1945 is
  3,197 or 8,197). Not usable without a second copy or source.
- **Huff's Table 3.4 (p. 99), a check:** the ratio of prices at the end of the occupation to its beginning is
  1,856.5 for Burma, which is Rangoon's August 1945 over December 1941 (185,648 / 100), and confirms the base; and
  32.0 for Indonesia (Jakarta, from the same Bank's later volume), which settles Batavia's August 1945 as 3,197, not
  8,197. The other doubtful digits stay doubtful: Huff gives monthly rates of rise (7.9% on average, 7.6% in the last
  year, 37.2% in the last two months) that no reading of the quarterly figures reproduces exactly, since his
  figures are monthly.
- **Not transcribed:** Singapore (the wholesale index Huff says runs well above the British cost of living), Kuching
  and Manila, which the app already covers from other sources.

## The Bank of Japan's prices for East Asia, 1937–1945 (2026-12-17, Claude Code)

The same volume's Table 56, pp. 159–160 (frame 84), gives monthly price indices for Keijō (Seoul) and Taipei (June
1937 = 100), Hsinking (Manchukuo, June 1937 = 100), Beijing and Shanghai (1936 = 100). Transcription of Hsinking
and Beijing: [data/boj-1947-table56.csv](data/boj-1947-table56.csv).

- **Gold, not prices, in 1945:** note 1, Beijing from February 1945 "天津金相場ニヨル" (Tianjin's gold quotations);
  note 2, Shanghai from 1945 "金塊相場ニヨル" (gold bullion). Wong (2025) prints both without saying so. North
  China's 1945 was removed from the app.
- **Beijing, August 1939 – November 1944:** agrees with Wong from August 1941 (November 1943 aside: 1,239 or 1,289
  in the scan). Integrated: `CN-NC` from 1939.
- **Hsinking, July 1937 – November 1944:** clear; January 1945's 254 (or 354) breaks the run. `X-CNM`, the
  Manchukuo yuan, is in China's economy (`CN`), so it inflates with Nationalist China's prices. Its own economy
  with these prices would fit Manchukuo better, but would leave 1932–1936 without prices. Integrated on the user's
  decision: `CN-MC`, 1937–1944.
- **Shanghai:** differs from Wong in a few months of 1941–1942 (August–September 1941 and November 1942 not printed
  here; December 1942 3,399 here against Wong's 3,899). Wong's are kept: his inflation column confirms them.
