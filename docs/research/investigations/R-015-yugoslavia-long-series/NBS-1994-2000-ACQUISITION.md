# R-015 · National Bank of Serbia, 1994–2000 rates

The National Bank of Serbia's page “Званични и тржишни курсеви у периоду 1990-2001.”
links an official dated-rate workbook and three market-rate PDFs covering 1994–2000.
All four original files downloaded on 2026-12-08. The browser web tool opened the PDFs
and could not retrieve the XLSX. Direct HTTPS succeeded. Store the files in the ignored
`.cache/research/R-015/` and use the following hashes to pin the retrieval.
[Publisher catalogue](https://nbs.rs/sr_RS/drugi-nivo-navigacije/statistika/kurs-99-01/)

| Local file | Read check | SHA-256 |
| --- | --- | --- |
| `nbs-official-1990-2001.xlsx` | XLSX read without execution. `званични курсеви!B3:D3` gives effective date, DEM/RSD and USD/RSD. Row 1047, 1994-01-24, gives 1.0 and 1.7391, respectively. Row 2788, 2000-12-29, gives 30 and 63.105. [Source file](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/1990_2001_zvanicni_kursevi.xlsx) | `7042579853ac999fb05a2ca3061cfa5491a3be9a629b67a756bd2d3ac04714b2` |
| `nbs-market-94_95.pdf` | Two pages. Visual check, printed p. 6 / PDF p. 1, first year, January row. The 23rd reads 18,000,000 and the 24th 1.00. The image also gives 1.175 in the November 31 slot. Preserve it as an anomalous printed cell and exclude that slot from calendar aggregates. [Source file](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/trzis_kurs_94_95.pdf#page=1) | `f9326b09ee3e7cc9ab1610ebfbe6fc43f2b2729856da51ff8a44ab85c5cfda02` |
| `nbs-market-96_98.pdf` | Three pages. Opened and text checked for the table heading. Rows and notes still need image verification. [Source file](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/trzis_kurs_96_98.pdf) | `809249a2517c1bd78b8b891d2a1ec300f439604bdb5c7e335844d1b0f754372d` |
| `nbs-market-99.pdf` | Two pages. Visual check, printed p. 12 / PDF p. 2, 2000 table, December 29 cell `30.50`. [Source file](https://www.nbs.rs/export/sites/NBS_site/documents/statistika/kursevi/trzis_kurs_99.pdf#page=2) | `593e0e87c32167cbe24be11b76aabfebef6b68365cbfa1afb06202cd8d3daf04` |

## Next local extraction

The market PDFs use a “Tržišni kurs” heading and day-of-month grid. The two pages
visually checked give no explicit hub currency, quote side or market collection method.
Their scale and the January 1994 seam suggest dinars per Deutsche Mark. Confirm this
through the publisher documentation before treating their figures as a DEM series.
The XLSX retroactively labels the dinar RSD. Use date and documented reforms to
map rows to historical currency IDs. Separate 1994-01-01–23 from the observations
starting 1994-01-24, and share the earlier cells with R-027. Check calendar validity,
non-trading carry-forwards, official effective-date periods and the 2000 change before
computing comparable annual measures. No redistribution grant was verified.

`history-eadc6b0213b9` gives 1.62279, 1.75823, 4.96574, 5.7224, 9.3735, 11.0105 and
16.3157 YUM/USD for 1994–2000. The endpoints are D and other years C. This pass acquired
sources for all seven years. It proposes zero new annual values. Use an exact archival
commission only if the source metadata remain insufficient after local extraction.
