/**
 * Consumer price indices from printed UN statistical yearbooks, for gaps no database covers.
 * Transcribed by hand from the page images (the scans' OCR layer misreads digits) and checked
 * against them; see docs/research/m0-data-sources.md.
 *
 * Each run is chained into the main series where the two overlap (scripts/data/build-history.ts,
 * fillGaps), so only year-on-year movements matter, not the base.
 */
import type { Tier } from '../../../src/lib/domain/types.js';

export interface YearbookCpi {
	area: string;
	source: 'escwa-sa-1989' | 'un-syb-1981' | 'un-syb-1985' | 'imf-cr-96-44';
	/** Where in the source, for the note. */
	where: string;
	/** Index values by year, as printed. */
	values: Record<number, number>;
	tier: (year: number) => Tier;
	/** What the index covers, where it differs from a national all-items CPI. */
	scope?: (year: number) => string | undefined;
}

export const YEARBOOK_CPI: YearbookCpi[] = [
	{
		// Iraq's Central Statistical Organization index, as compiled by ESCWA from the CSO's
		// Annual Abstract of Statistics and IMF IFS. The 13th issue (1992) prints no values for
		// 1987–1990, so 1987 is the last published year.
		area: 'IQ',
		source: 'escwa-sa-1989',
		where: 'table VIII-5, p. 145 (consumer prices, general index, 1980 = 100)',
		values: {
			1978: 77.8,
			1979: 85.5,
			1980: 100,
			1981: 111.4,
			1982: 136.0,
			1983: 152.4,
			1984: 164.3,
			1985: 171.3,
			1986: 173.5,
			1987: 197.8
		},
		tier: () => 'A'
	},
	{
		// Bandar Seri Begawan; footnote 2: excluding rent. The 1980 column is blank.
		area: 'BN',
		source: 'un-syb-1981',
		where: 'table 37, p. 169 (Brunei, Bandar Seri Begawan, all items, 1970 = 100)',
		values: { 1977: 162, 1978: 165, 1979: 169 },
		tier: () => 'B',
		scope: () => 'The index covers Bandar Seri Begawan only and excludes rent.'
	},
	{
		// Aruba was part of the Netherlands Antilles until 1986. Footnote 20: "Curaçao, Aruba
		// and Bonaire; beginning 1983, Curaçao and Bonaire" (footnote 13: linked to the former
		// series). 1980–84 matches Aruba's own index (+25.0% vs +24.6%).
		area: 'AW',
		source: 'un-syb-1985',
		where: 'table 26, p. 117 (Netherlands Antilles, all items, 1980 = 100)',
		values: { 1980: 100, 1981: 112, 1982: 119, 1983: 122, 1984: 125 },
		tier: (y) => (y >= 1983 ? 'C' : 'B'),
		scope: (y) =>
			y >= 1983
				? 'Aruba was part of the Netherlands Antilles; from 1983 that index covers Curaçao and Bonaire only, so this year uses neighbouring islands’ prices.'
				: 'Aruba was part of the Netherlands Antilles; this is the index for Curaçao, Aruba and Bonaire together.'
	},
	{
		// IMF Country Report 96/44, table 15: the expatriate index ("for expatriates only",
		// table 1, footnote 1), 1989 = 100. 1990 is derived from the 1991 change (+6.8%).
		// Its yearly changes are the IMF's consumer prices for Djibouti, so the WEO 1990s
		// values are this index too.
		area: 'DJ',
		source: 'imf-cr-96-44',
		where: 'table 15, p. 15 (expatriate consumer price index, general index, 1989 = 100)',
		values: { 1989: 100, 1990: 113.7 / 1.068, 1991: 113.7, 1992: 117.6, 1993: 122.8, 1994: 130.8 },
		tier: () => 'C',
		scope: (y) =>
			`${EXPAT}${y === 1990 ? ' The 1990 value is derived from the 1991 change (+6.8%).' : ''}`
	}
];

/** Djibouti's consumer prices in the 1990s cover expatriate households only. */
export const EXPAT =
	'The index covers expatriate households only (the IMF’s consumer prices for Djibouti then), standing in for national prices.';

/**
 * Years from which an economy's main series is not chained to the years before: the World Bank
 * series has an older run left on its own base, with missing years between, so the two runs
 * can't be compared. The build fails on any gap that implies prices fell more than 10% unless
 * it is listed here.
 *   - Iraq: 1960–1978 on its own base (1975 ≈ 100), 1990 on at 2010 = 100. ESCWA fills to 1987.
 *   - Djibouti: 1979–1987 (1987 = 123) doesn't fit the expatriate index from 1989 (IMF CR 96/44)
 *     and the WEO, chained at 2000; nothing covers 1988.
 */
export const CPI_BREAKS: Record<string, number[]> = { IQ: [1990], DJ: [1989] };
