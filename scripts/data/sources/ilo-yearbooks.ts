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
	source?:
		| 'un-syb-1968'
		| 'un-syb-1974'
		| 'un-syb-53'
		| 'un-syb-2008'
		| 'un-syb-2011'
		| 'bm-cpi'
		| 'bm-reports'
		| 'sh-inflation';
	/** The ILO edition, as it reads after "Printed in the"; for another publication, its name. */
	edition: string;
	/** Table and printed page. */
	where: string;
	values: Record<number, number>;
}

/** Bermuda's all-items index by the month, April 2015 = 100, from the department's December reports. */
const BERMUDA_MONTHS: Record<number, number[]> = {
	2016: [100.3, 100.2, 100.1, 101.1, 100.9, 101.5, 102.2, 101.7, 102.7, 102.7, 102.2, 102.1],
	2017: [102.2, 102.1, 102.5, 102.8, 103.3, 103.3, 103.9, 104.0, 104.2, 104.1, 104.2, 104.0],
	2018: [103.8, 104.1, 104.3, 104.9, 105.1, 105.0, 105.4, 104.9, 105.3, 105.2, 105.0, 104.9],
	2019: [105.2, 105.2, 105.6, 106.0, 105.4, 105.7, 106.7, 106.5, 106.1, 105.9, 105.9, 105.4],
	2020: [106.3, 106.1, 105.9, 106.0, 105.8, 105.7, 105.2, 105.8, 105.4, 105.7, 105.8, 105.7],
	2021: [106.0, 106.3, 106.7, 107.0, 107.3, 107.0, 107.5, 107.5, 107.7, 108.3, 108.8, 108.6],
	2022: [108.6, 109.0, 109.4, 110.7, 111.3, 112.0, 112.6, 112.8, 113.4, 112.6, 113.1, 113.3],
	2023: [113.7, 113.8, 114.5, 115.1, 115.0, 115.2, 115.7, 115.5, 116.1, 117.0, 116.6, 116.0],
	2024: [116.5, 116.6, 116.7, 117.6, 117.7, 117.8, 117.9, 118.1, 118.2, 118.3, 117.9, 118.4],
	2025: [118.6, 118.8, 118.9, 119.7, 119.8, 119.8, 120.3, 120.4, 120.8, 121.2, 121.0, 121.2]
};
const BERMUDA_MONTHLY_MEANS: Record<number, number> = Object.fromEntries(
	Object.entries(BERMUDA_MONTHS).map(([y, m]) => [y, m.reduce((a, v) => a + v, 0) / m.length])
);

/**
 * Bermuda's index as first kept, January 1961 = 100, from the British government's reports on the colony:
 * January, April, July and October to 1969, every month from 1970. `null` is a date the reports lack (July
 * 1965, January and July 1966 were not collected; the last two months of 1970 and December 1971 fall after
 * the reports went to press). It is taken on a straight line between its neighbours, or for December 1971
 * as a rise like the three months' before (derived).
 */
const BERMUDA_FIRST: Record<number, (number | null)[]> = {
	1961: [100, 100, 100.9, 100.2],
	1962: [100, 100.3, 101.3, 101.8],
	1963: [101.8, 102.3, 102, 103.4],
	1964: [104.3, 102.9, 103.5, 103.4],
	1965: [103.4, 104.4, null, 105.7],
	1966: [null, 106.9, null, 108.5],
	1967: [109.2, 109.8, 110.5, 110.2],
	1968: [116.9, 120.4, 121.4, 123.1],
	1969: [125.9, 127.6, 129.7, 131.3],
	1970: [131.8, 132.9, 133.6, 134.0, 135.4, 135.9, 137.8, 138.7, 139.5, 140.4, null, null],
	1971: [142.2, 143.0, 143.9, 146.3, 147.1, 149.9, 151.1, 151.8, 152.6, 154.0, 156.2, null]
};
/** Years with a date filled in so. */
export const BERMUDA_FILLED = new Set(
	Object.keys(BERMUDA_FIRST)
		.map(Number)
		.filter((y) => BERMUDA_FIRST[y]!.includes(null))
);
const BERMUDA_FIRST_MEANS: Record<number, number> = (() => {
	const years = Object.keys(BERMUDA_FIRST).map(Number);
	const all = years.flatMap((y) => BERMUDA_FIRST[y]!);
	const filled = all.map((v, i) => {
		if (v !== null) return v;
		let a = i - 1;
		let b = i + 1;
		while (all[a] === null) a--;
		while (all[b] === null) b++;
		if (b >= all.length) return all[a]! + (all[a]! - all[a - 3]!) / 3;
		return all[a]! + ((all[b]! - all[a]!) * (i - a)) / (b - a);
	});
	let at = 0;
	return Object.fromEntries(
		years.map((y) => {
			const n = BERMUDA_FIRST[y]!.length;
			const mean = filled.slice(at, at + n).reduce((s, v) => s + v, 0) / n;
			at += n;
			return [y, mean];
		})
	);
})();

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

/**
 * Bermuda's Consumer Price Index, dropped at the end of the Second World War and taken up again in 1961
 * (Department of Statistics, *Understanding the Consumer Price Index*, 2016, p. 6). The UN's and the
 * ILO's yearbooks print it to 2005, and the department's own reports from 2006 (R-174). Each row was read
 * from the page image. The department's averages for 2006–15 are as printed (p. 15 of the same); later years
 * are the mean of the twelve months in its December reports (derived), within 0.12 points of its printed yearly changes.
 */
const BERMUDA_RUNS: Run[] = [
	{
		// The UN Statistical Yearbook 1968 has the same years in whole numbers (table 181, p. 541).
		source: 'bm-reports',
		edition: 'the British government’s reports on Bermuda',
		where: 'January 1961 = 100',
		values: BERMUDA_FIRST_MEANS
	},
	{
		source: 'un-syb-1974',
		edition: 'the UN Statistical Yearbook 1974',
		where: 'table 179, p. 592 (1970 = 100)',
		values: { 1967: 81, 1968: 89, 1969: 94, 1970: 100, 1971: 109, 1972: 120 }
	},
	{
		edition: '1982',
		where: 'table 22, p. 592',
		values: {
			1972: 116.4,
			1973: 131.4,
			1974: 153.0,
			1975: 162.9,
			1976: 165.5,
			1977: 171.2,
			1978: 181.4,
			1979: 200.2,
			1980: 230.2,
			1981: 257.5
		}
	},
	{
		edition: '1987',
		where: 'table 23, p. 869 (1980 = 100)',
		values: { 1981: 111.9, 1982: 120.6, 1983: 127.9, 1984: 134.4, 1985: 139.2, 1986: 144.9 }
	},
	{
		edition: '1992',
		where: 'table 23, p. 948 (1980 = 100)',
		values: { 1986: 144.9, 1987: 151.2, 1988: 158.9, 1989: 167.5, 1990: 177.5, 1991: 185.3 }
	},
	{
		edition: '1999',
		where: 'table 7A, p. 1041 (1990 = 100)',
		values: { 1990: 100.0, 1991: 104.3, 1992: 107.2, 1993: 109.9 }
	},
	{
		edition: '2003',
		where: 'table 7A, p. 1245 (1990 = 100)',
		values: {
			1993: 109.9,
			1994: 112.4,
			1995: 115.3,
			1996: 118.1,
			1997: 120.6,
			1998: 123.0,
			1999: 126.0,
			2000: 129.4,
			2001: 133.1,
			2002: 136.2
		}
	},
	{
		source: 'un-syb-53',
		edition: 'the UN Statistical Yearbook, 53rd issue',
		where: 'table 30 (2000 = 100)',
		values: { 2002: 105.3, 2003: 108.6, 2004: 112.5, 2005: 116.0, 2006: 119.5 }
	},
	{
		source: 'bm-cpi',
		edition: 'the department’s own reports',
		where: 'all items (April 2015 = 100)',
		values: {
			2006: 79.6,
			2007: 82.6,
			2008: 86.6,
			2009: 88.1,
			2010: 90.3,
			2011: 92.7,
			2012: 95.0,
			2013: 96.6,
			2014: 98.6,
			2015: 100.0,
			...BERMUDA_MONTHLY_MEANS
		}
	}
];
export const BERMUDA_CPI = chain(BERMUDA_RUNS);
