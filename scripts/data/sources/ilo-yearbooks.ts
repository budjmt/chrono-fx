/**
 * Consumer prices for the Falkland Islands and Saint Helena from the ILO's printed Year Book of
 * Labour Statistics (R-021, transcribed 2026-12-10 from the Internet Archive's scans of the 1982–2009
 * editions, each row read from the page image), with the last years from the UN's Statistical
 * Yearbook (the Falklands' 2003, Saint Helena's 2009–11). No database carries either index, and the two
 * governments' own series were only checked against, until the user accepted Saint Helena's for 2012–23 on
 * 2026-12-25. Over every year the two
 * overlap (1990–2008), the yearbooks' changes match the governments' annual means within 0.1%, except
 * the Falklands' 1999 rebase (below).
 *
 * Each edition's printed figures are kept as printed, and chained at the latest year the runs share.
 * The 1999 edition is not used: both islands' figures in it are one year early (its "1990" is the
 * 1994 and 1998 editions' 1991, and the governments' own 1991).
 */

/** One edition's run: the figures as printed, on the edition's base. */
interface Run {
	/** The publication, when not the ILO yearbook. */
	source?: 'un-syb-2008' | 'un-syb-2011' | 'sh-inflation';
	/** The ILO edition, as it reads after "Printed in the"; for another publication, its name. */
	edition: string;
	/** Table and printed page. */
	where: string;
	values: Record<number, number>;
}

/** Runs chained at the latest year each shares with what comes before. */
function chain(runs: Run[]): {
	values: Record<number, number>;
	edition: Record<number, string>;
	source: Record<number, Run['source']>;
} {
	const values: Record<number, number> = {};
	const edition: Record<number, string> = {};
	const source: Record<number, Run['source']> = {};
	for (const run of runs) {
		const years = Object.keys(run.values).map(Number);
		const shared = years.filter((y) => y in values);
		const at = shared.length ? Math.max(...shared) : undefined;
		const scale = at === undefined ? 1 : values[at]! / run.values[at]!;
		for (const y of years)
			if (at === undefined || y > at) {
				values[y] = run.values[y]! * scale;
				// The note names another publication already: its table and page are enough.
				edition[y] = run.source ? run.where : `the ${run.edition} edition, ${run.where}`;
				source[y] = run.source;
			}
	}
	return { values, edition, source };
}

/**
 * Stanley's Index of Retail Prices. To 1988 the index left out rent (1982 edition, footnote 14; 1990
 * edition, footnote 11); from 1990 a new index includes it (1994 edition, footnote 4: "Beginning 1990:
 * incl. 'Rent'; series (base 1990 = 100) replacing former series"). No edition prints 1989 (1990,
 * 1992 and 1994 editions; the 1992 edition's index without shelter stops at 1988 too), so the two
 * are kept apart (CPI_BREAKS). 1972 is left out: it averages June–December only (footnote 5).
 */
const FALKLANDS_RUNS: Run[] = [
	{
		edition: '1982',
		where: 'table 22, p. 592 (1 January 1973 = 100)',
		values: {
			1973: 100.0,
			1974: 119.4,
			1975: 147.2,
			1976: 163.3,
			1977: 191.1,
			1978: 207.0,
			1979: 226.7,
			1980: 260.1
		}
	},
	{
		edition: '1989–90',
		where: 'table 23, p. 902 (1980 = 100)',
		values: {
			1980: 100.0,
			1981: 113.1,
			1982: 121.2,
			1983: 129.1,
			1984: 138.1,
			1985: 150.9,
			1986: 161.4,
			1987: 165.1,
			1988: 177.1
		}
	},
	{
		edition: '1994',
		where: 'table 23, p. 863 (1990 = 100)',
		values: { 1990: 100.0, 1991: 104.8, 1992: 111.7, 1993: 112.8 }
	},
	{
		edition: '2003',
		where: 'table 7A, p. 1246 (1990 = 100)',
		values: {
			1993: 112.8,
			1994: 113.5,
			1995: 117.4,
			1996: 123.3,
			1997: 124.8,
			1998: 128.0,
			1999: 133.4,
			2000: 138.9,
			2001: 140.8,
			2002: 141.7
		}
	},
	// The UN's yearbook prints one more year; its 2000–02 changes match the ILO's to rounding. Neither
	// prints a later year (the 2009 issue, table 27, p. 282, stops at 2003 too).
	{
		source: 'un-syb-2008',
		edition: 'the UN Statistical Yearbook, 52nd issue',
		where: 'table 33, p. 389 (2000 = 100)',
		values: { 1999: 96.0, 2000: 100.0, 2001: 101.3, 2002: 102.0, 2003: 103.2 }
	}
];

/**
 * Saint Helena's Retail Price Index (the island; Ascension and Tristan da Cunha have their own
 * prices). The index was rebased to January 1988 (1994 edition, footnote 6); the 1998 edition prints
 * 1988 on the new index, which links it to the old one. The 2006 edition's figures for 2002–05, on a
 * new base, match neither the 2009 edition nor the government's, so 1999–2008 come from the 2009
 * edition.
 */
const SAINT_HELENA_RUNS: Run[] = [
	{
		edition: '1989–90',
		where: 'table 23, p. 901 (1981 = 100)',
		values: {
			1981: 100.0,
			1982: 116.1,
			1983: 125.9,
			1984: 136.1,
			1985: 146.3,
			1986: 140.1,
			1987: 145.4
		}
	},
	{
		edition: '1994',
		where: 'table 23, p. 861 (1981 = 100)',
		values: { 1984: 136.1, 1985: 146.3, 1986: 140.1, 1987: 145.4, 1988: 149.5 }
	},
	{
		edition: '1998',
		where: 'table 7A, p. 1019 (1990 = 100)',
		values: {
			1988: 92.7,
			1989: 96.8,
			1990: 100.0,
			1991: 103.6,
			1992: 109.2,
			1993: 118.1,
			1994: 122.8,
			1995: 128.2,
			1996: 134.0,
			1997: 137.4
		}
	},
	{
		edition: '2006',
		where: 'table 7A, p. 1082 (2000 = 100)',
		values: { 1996: 93.0, 1997: 95.4, 1998: 96.6, 1999: 98.6, 2000: 100.0, 2001: 103.5 }
	},
	{
		edition: '2009',
		where: 'table 7A, p. 1074 (2000 = 100)',
		values: {
			1999: 98.6,
			2000: 100.0,
			2001: 103.5,
			2002: 104.2,
			2003: 108.1,
			2004: 112.5,
			2005: 115.8,
			2006: 120.8,
			2007: 126.4,
			2008: 136.5
		}
	},
	// The UN's yearbook prints 2006–08 as the ILO does, and three more years, which match the
	// government's annual means within 0.1%. Later issues and the Monthly Bulletin stop carrying it.
	{
		source: 'un-syb-2011',
		edition: 'the UN Statistical Yearbook, 56th issue',
		where: 'table 28, p. 283 (2000 = 100)',
		values: { 2006: 120.8, 2007: 126.4, 2008: 136.5, 2009: 147.3, 2010: 154.6, 2011: 164.1 }
	},
	// The user accepted the government's figures on 2026-12-25: its site has no terms for or against reuse.
	// Derived: the mean of each year's four quarters. The index became a consumer price index in Q3 2024, so it
	// stops at 2023.
	{
		source: 'sh-inflation',
		edition: 'the government’s inflation workbook',
		where: 'all items, the mean of the four quarters (Q3 2024 = 100; derived)',
		values: {
			2011: 67.8131,
			2012: 71.4315,
			2013: 72.6138,
			2014: 74.1453,
			2015: 75.5322,
			2016: 77.4962,
			2017: 81.4526,
			2018: 84.5167,
			2019: 87.2762,
			2020: 88.2138,
			2021: 89.3799,
			2022: 93.505,
			2023: 95.9175
		}
	}
];

export const FALKLANDS_CPI = chain(FALKLANDS_RUNS);
export const SAINT_HELENA_CPI = chain(SAINT_HELENA_RUNS);
