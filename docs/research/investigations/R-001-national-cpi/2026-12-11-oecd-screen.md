# R-001 · Screen of the other 13 economies against the OECD (2026-12-11, Claude Code)

The task asks for each national office's own series. As a first pass, the World Bank's CPI (WDI `FP.CPI.TOTL`,
last updated 2026-11-11) was compared with the OECD's all-items CPI for the 13 remaining economies. The OECD
republishes the national offices' indexes, so where the two agree the World Bank follows the national figure;
where they don't, the national office has to be read.

- **OECD:** `OECD.SDD.TPS,DSD_PRICES@DF_PRICES_ALL,1.0`, key `<country>.A.N.CPI.IX._T.N._Z`, annual index 2015 = 100,
  fetched 2026-12-11 from `https://sdmx.oecd.org/public/rest/data/` as SDMX CSV.
- **Method:** year-on-year growth of each annual index, 1961–2025, the World Bank's minus the OECD's, in percentage
  points. **Derived:** `100 × (I[y] / I[y−1] − 1)`. Script: [data/screen-oecd-cpi.py](data/screen-oecd-cpi.py);
  output: [data/oecd-screen-2026-12-11.csv](data/oecd-screen-2026-12-11.csv).

| Economy      | Years compared | Years over 0.5 pp | Largest gap (pp) |
| ------------ | -------------- | ----------------- | ---------------- |
| Australia    | 1961–2025      | 0                 | 0.00             |
| Brazil       | 1981–2025      | 0                 | 0.02             |
| France       | 1961–2025      | 0                 | 0.01             |
| Germany      | 1961–2025      | 0                 | 0.00             |
| India        | 1961–2025      | 8                 | 3.93 (2019)      |
| Italy        | 1961–2025      | 0                 | 0.00             |
| Japan        | 1961–2020      | 0                 | 0.16             |
| Mexico       | 1970–2023      | 0                 | 0.00             |
| Netherlands  | 1962–2025      | 0                 | 0.06             |
| South Africa | 1961–2024      | 0                 | 0.00             |
| Spain        | 1961–2025      | 0                 | 0.00             |
| Sweden       | 1961–2025      | 0                 | 0.01             |
| Switzerland  | 1961–2025      | 0                 | 0.00             |

The years compared are those both sources cover (the OECD's Japanese series ends in 2020, its Brazilian series
starts in 1980 and its Mexican series runs 1969–2023 in this download).

**India** is the one departure: over 0.5 points in 2013, 2015, 2017–2020 (a run of four), 2022 and 2024. In 2019
the World Bank's index rises 3.7% and the OECD's 7.7%. **Inference, unverified:** the OECD's series may be the
Labour Bureau's CPI for industrial workers and the World Bank's the National Statistics Office's all-India CPI
(combined), the headline index since 2011. Neither source's documentation has been read for this.

**Not done:** the national offices' own series for these 13 (the task's S1); India's documentation. Where the OECD
and the World Bank agree to 0.16 points or less, a national-office check is unlikely to find a departure, but it
hasn't been made.
