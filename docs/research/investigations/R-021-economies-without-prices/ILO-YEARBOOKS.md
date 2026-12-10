# R-021 · The Falklands and Saint Helena in the ILO yearbooks

Claude Code, 2026-12-10, at the user's request ("try the printed yearbooks"). Integrated in the same commit
(`scripts/data/sources/ilo-yearbooks.ts`).

## Where

The International Labour Office's _Year Book of Labour Statistics_, consumer prices, general indices. The Internet
Archive holds scans from the Index to International Statistics microfiche, freely downloadable (not lending-only).
The PDFs are kept in the gitignored `.cache/research/R-021/ilo/`. Every figure below was read from a 300 dpi crop
of the page image, not from the OCR layer.

| Edition | Internet Archive item                                                                     | Table, printed page (PDF page)          | Base           | Island and years                   |
| ------- | ----------------------------------------------------------------------------------------- | --------------------------------------- | -------------- | ---------------------------------- |
| 1982    | [micro_IA41948402_0304](https://archive.org/details/micro_IA41948402_0304)                | 22, p. 592 (592)                        | 1973 = 100     | Falklands 1972–80                  |
| 1987    | [micro_IA41948414_0318](https://archive.org/details/micro_IA41948414_0318)                | 23, p. 870 (885)                        | 1980 = 100     | Falklands 1977–84 (check only)     |
| 1989–90 | [micro_IA41948420_0451](https://archive.org/details/micro_IA41948420_0451)                | 23, pp. 901–902 (919–920)               | 1980; 1981     | Falklands 1980–88; Saint Helena 1981–89 |
| 1992    | [micro_IA41948429_0033](https://archive.org/details/micro_IA41948429_0033)                | 23, p. 948 (966); 24, p. 956 (974)      | 1980 = 100     | Falklands 1982–91 (check only)     |
| 1994    | [micro_IA41948434_0436](https://archive.org/details/micro_IA41948434_0436)                | 23, pp. 861, 863 (927, 929)             | 1980; 1981; 1990 | Falklands 1984–93; Saint Helena 1984–93 |
| 1998    | [micro_IA41948447_0103](https://archive.org/details/micro_IA41948447_0103)                | 7A, p. 1019 (1036)                      | 1990 = 100     | Saint Helena 1988–97               |
| 1999    | [micro_IA41948450_0060](https://archive.org/details/micro_IA41948450_0060)                | 7A, pp. 1041–1042 (1058–1059)           | as printed     | Both, labelled one year early (not used) |
| 2003    | [micro_IA40706410_0058](https://archive.org/details/micro_IA40706410_0058)                | 7A, p. 1246 (1263)                      | 1990 = 100     | Falklands 1993–2002                |
| 2006    | [micro_IA40706419_0268](https://archive.org/details/micro_IA40706419_0268)                | 7A, p. 1082 (1099)                      | 2000 = 100     | Saint Helena 1996–2005             |
| 2009    | [micro_IA40706428_0037](https://archive.org/details/micro_IA40706428_0037) (vol. 1)       | 7A, p. 1074 (1090)                      | 2000 = 100     | Saint Helena 1999–2008             |

The Falklands are not in the 2006 or 2009 editions' general indices.

## Figures as printed

**Falklands (Stanley).** 1982 edition (footnote 13 "Index base: 1973 = 100", 14 "Excl. 'Rent'"; 1972 is 83.4 with
footnote 5, "June–Dec."): 1973 100.0, 1974 119.4, 1975 147.2, 1976 163.3, 1977 191.1, 1978 207.0, 1979 226.7,
1980 260.1. 1989–90 edition (footnote 11 "Excl. 'Rent'"): 1980 100.0, 1981 113.1, 1982 121.2, 1983 129.1,
1984 138.1, 1985 150.9, 1986 161.4, 1987 165.1, 1988 177.1, 1989 "...". 1994 edition (footnote 4 "Beginning 1990:
incl. 'Rent'; series (base 1990 = 100) replacing former series"): 1984–88 as the 1989–90 edition, 1989 blank,
1990 100.0, 1991 104.8, 1992 111.7, 1993 112.8. 2003 edition: 1993 112.8, 1994 113.5, 1995 117.4, 1996 123.3,
1997 124.8, 1998 128.0, 1999 133.4 (footnote 4, "Series linked to former series"), 2000 138.9, 2001 140.8,
2002 141.7.

**Saint Helena.** 1989–90 edition (footnote 2 "Index base: 1981 = 100"): 1981 100.0, 1982 116.1, 1983 125.9,
1984 136.1, 1985 146.3, 1986 140.1, 1987 145.4; then (footnote 3, "Series (base 1988 = 100) replacing former
series") 1988 100.0, 1989 105.0. 1994 edition: 1984–87 as above, 1988 149.5; 1989 104.5 (footnote 6, "Series
(base Jan. 1988 = 100) replacing former series"), 1990 107.9, 1991 111.8, 1992 118.2, 1993 127.8. 1998 edition:
1988 92.7, 1989 96.8, 1990 100.0, 1991 103.6, 1992 109.2 (footnote 4, "Series linked to former series"),
1993 118.1, 1994 122.8, 1995 128.2, 1996 134.0, 1997 137.4. 2006 edition: 1996 93.0, 1997 95.4, 1998 96.6,
1999 98.6, 2000 100.0, 2001 103.5, then (footnote 5, a new series on 2002 = 100) 2002 100.0, 2003 100.0,
2004 108.8, 2005 112.9. 2009 edition: 1999 98.6, 2000 100.0, 2001 103.5, 2002 104.2, 2003 108.1, 2004 112.5,
2005 115.8, 2006 120.8, 2007 126.4, 2008 136.5.

## Checks

- **Against the governments' own series** (cached for R-021, check-only): the Falklands' workbook (`hist`, dated
  quarters, annual means of column G) and Saint Helena's (`Quarterly`, row 11, `CPI.ALL`, annual means). Every
  year-on-year change agrees within 0.1 points: Saint Helena 1996–2008, the Falklands 1991–98 and 2001–02. The
  exception is the Falklands' 1999 rebase: the yearbook has +4.22% and +4.12% for 1999 and 2000, the government
  +3.20% and +5.19%; 1998–2000 together agree (+8.52% and +8.56%). Over 1990–2002 the two agree to 0.01%, and
  over Saint Helena's 1995–2008 to 0.01%.
- **Before 1990** there are no annual means to compare: the Falklands' workbook has year-end readings only. The
  yearbook's figures behave as calendar means of them (1987: +2.3%, between the year-ends' +5.2% and +0.2%).
- **Between editions:** the 1987 edition's Falklands 1977–80 changes match the 1982 edition's within 0.05%; the
  1992 and 1994 editions repeat the 1989–90 edition's 1982–88; the 2003 edition's 1993 equals the 1994 edition's;
  the 2006 and 2009 editions agree for 1999–2001; the 1998 and 2006 editions' 1996–97 changes agree within 0.05%.
- **The 1999 edition is shifted.** For both islands its figures are one year early: its Falklands "1989 = 100,
  1990 104.8" is the 1994 edition's 1990 and 1991, and its Saint Helena run is the 1998 edition's without 1988.
  It explains the apparent clash between the 1989–90 edition (Saint Helena 1988–89 +5.0%) and the 1999 edition
  (+3.3%, really 1989–90). Not used.
- **The 2006 edition's Saint Helena 2002–05** (new base) matches neither the 2009 edition nor the government's
  quarters. Not used.
- **Saint Helena 1988–89:** the 1998 edition gives +4.4%, the 1989–90 edition +5.0% (probably provisional). The
  1998 edition is used.

## Result

- **Falklands:** 1973–88 (without rent) and 1990–2002 (with rent), kept apart by a break at 1990 (`CPI_BREAKS`).
  Tier B.
- **Saint Helena:** 1981–2008, one chained run. Tier B. The index covers Saint Helena island; the Saint Helena
  pound is also Ascension's money (catalog `SHP`, issuers SH and AC).
- **Licence:** an ILO (UN specialised agency) publication, used as the project uses the printed UN and League of
  Nations yearbooks (`license: 'United Nations publication'`). The figures are the governments' official indices
  as reported to the ILO.

## Still open

- The Falklands' 1989, and both islands after the yearbooks (Falklands from 2003, Saint Helena from 2009): only
  the governments' own series, which need their permission.
- The UN _Statistical Yearbook_ and _Monthly Bulletin_ of the 1980s–1990s were not checked for either island.
