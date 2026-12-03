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
	source:
		| 'escwa-sa-1989'
		| 'lon-syb-1931-32'
		| 'lon-syb-1938-39'
		| 'lon-syb-1942-44'
		| 'un-syb-1961'
		| 'un-syb-1981'
		| 'un-syb-1985'
		| 'imf-cr-96-44'
		| 'imf-weo';
	/** Years whose database values are dropped in favour of the yearbook's, and why. */
	replaces?: [number, number];
	replaced?: string;
	/**
	 * 'end': the replaced run is chained at the year after it only, and the years before it are
	 * moved to join the yearbook at the year before it. For a database run whose changes are
	 * right on either side but whose level across the run is wrong.
	 */
	chain?: 'end';
	/** The economy's base series when no database covers it (extended with Clio Infra's rates). */
	seed?: true;
	/**
	 * A run before a break (listed in CPI_BREAKS), kept apart from the main series and extended
	 * with Clio Infra's rates within these years.
	 */
	separate?: [number, number];
	/** Where in the source, for the note. */
	where: string;
	/** Index values by year, as printed (for 'imf-weo', filled from the dataset at build time). */
	values: Record<number, number>;
	tier: (year: number) => Tier;
	/** What the index covers, where it differs from a national all-items CPI. */
	scope?: (year: number) => string | undefined;
}

/** Clio Infra's Egypt series leaves the Cairo index between 1920 and 1939. */
const EGYPT_REPLACED =
	'Replaces Clio Infra’s figures, which follow this index to 1920 and from 1939 but fall far below it in between (86 against 148 in 1930, on 1914 = 100).';

export const YEARBOOK_CPI: YearbookCpi[] = [
	{
		// The World Bank's 2001 value falls 9.6% and then rises 33.8%; its 2000→2002 change
		// matches the WEO's within 0.2%, so 2001 alone is off. Chained at 2000 and 2002.
		// Must come before the 1997–98 entry, which moves the years before it.
		area: 'LS',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [2001, 2001],
		replaced:
			'Replaces the World Bank’s figure, which falls 9.6% and then rises 33.8% where the IMF’s series rises 8.0% and 12.2%.',
		tier: () => 'B'
	},
	{
		// The World Bank series has no 1997–98 and resumes in 1999 37% below 1996: a change of base,
		// since the WEO (one series from 1980, matching the World Bank's yearly changes within 2.4
		// points over 1991–96 and 0.4 over 1999–2004) rises 26% over 1996–99. Bridged with the WEO, chained at 1999; the
		// World Bank years before are moved to join it at 1996.
		area: 'LS',
		source: 'imf-weo',
		where: 'consumer prices (PCPI)',
		values: {},
		replaces: [1997, 1998],
		chain: 'end',
		replaced:
			'The World Bank series has no data for these years and resumes in 1999 on a different base.',
		tier: () => 'B'
	},
	{
		// Budapest, base 1913, shifted to 1929 = 100; food, fuel and light, clothing and rent (A–D).
		// No 1944 figure. Clio Infra follows this index (within about a point a year, 1925–43), so
		// it extends the run to 1924 and 1944; 1945's hyperinflation (Clio: +21,616%) is left out.
		// The forint (1946) starts a new series: CPI_BREAKS.
		area: 'HU',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 198 (cost of living, Budapest, 1929 = 100)',
		values: {
			1929: 100,
			1930: 90.5,
			1931: 85.7,
			1932: 83.3,
			1933: 77.3,
			1934: 75.8,
			1935: 77.7,
			1936: 82.0,
			1937: 87.3,
			1938: 87.8,
			1939: 86.5,
			1940: 93.8,
			1941: 110.7,
			1942: 128.9,
			1943: 151.8
		},
		separate: [1924, 1944],
		tier: () => 'B',
		scope: () => 'The index covers Budapest only, and excludes miscellaneous items.'
	},
	{
		// The same Budapest index on 1914 = 100 (1924 carries a footnote, so the run starts in
		// 1925); chained to the 1942/44 figures at 1929 (Clio Infra leaves 1929 blank).
		area: 'HU',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 317 (cost of living, Budapest)',
		values: { 1925: 109, 1926: 102, 1927: 111, 1928: 117, 1929: 117 },
		separate: [1924, 1929],
		tier: () => 'B',
		scope: () => 'The index covers Budapest only, and excludes miscellaneous items.'
	},
	{
		// Southern Rhodesia, 6 towns, shifted to 1929 = 100 (original base Aug. 1939; the 1938/39
		// yearbook's provisional 1938 is 89.0). Footnote 2: food, fuel and light, and rent until
		// June 1941, all items from July 1941. No database has Rhodesian prices before 1980 except
		// Clio Infra, whose 1930s changes differ from this index (1938: −2.9% against +2.6%), so
		// this run seeds the series and Clio extends it (1945–1979, and back to 1926).
		area: 'ZW',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 196 (cost of living, Southern Rhodesia, 6 towns, 1929 = 100)',
		values: {
			1929: 100,
			1930: 99.7,
			1931: 96.3,
			1932: 91.7,
			1933: 87.4,
			1934: 86.2,
			1935: 85.4,
			1936: 84.7,
			1937: 87.5,
			1938: 89.8,
			1939: 90.4,
			1940: 91.5,
			1941: 95,
			1942: 101,
			1943: 107,
			1944: 111
		},
		seed: true,
		tier: () => 'B',
		scope: (y) =>
			y < 1941
				? 'The index covers six towns, and only food, fuel and light, and rent.'
				: y === 1941
					? 'The index covers six towns; from July 1941 it covers all items (before, only food, fuel and light, and rent).'
					: 'The index covers six towns.'
	},
	{
		// Cairo, base Jan. 1913–July 1914, shifted to 1929 = 100 (one decimal); the 1942/44
		// yearbook (table 95, p. 196) rounds to whole numbers and gives 87 for both 1938 and 1939,
		// so 1939 is taken as no change. Clio Infra follows this index to 1920 and from 1939 but
		// not between (86 against 148 in 1930 on 1914 = 100). Must come before the 1931/32 entry,
		// which chains to its 1929.
		area: 'EG',
		source: 'lon-syb-1938-39',
		where:
			'table 122, p. 234 (cost of living, Cairo, 1929 = 100), joined to 1939 through the 1942/44 yearbook (table 95, p. 196: 87 for both 1938 and 1939)',
		values: {
			1929: 100,
			1930: 98.0,
			1931: 91.4,
			1932: 87.4,
			1933: 82.8,
			1934: 84.1,
			1935: 86.1,
			1936: 86.1,
			1937: 85.4,
			1938: 86.7,
			1939: 86.7
		},
		replaces: [1929, 1938],
		chain: 'end',
		replaced: EGYPT_REPLACED,
		tier: () => 'B',
		scope: () => 'The index covers Cairo only.'
	},
	{
		// Cairo, 1914 = 100 (base Jan. 1913–July 1914). Its 1931 average (121) is a misprint: the
		// months run 134–142, and the 1932/33 yearbook (table 125, p. 270) prints 138.
		area: 'EG',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 316 (cost of living, Cairo, 1914 = 100)',
		values: {
			1920: 237,
			1921: 196,
			1922: 176,
			1923: 162,
			1924: 161,
			1925: 165,
			1926: 160,
			1927: 153,
			1928: 152,
			1929: 151
		},
		replaces: [1921, 1928],
		chain: 'end',
		replaced: EGYPT_REPLACED,
		tier: () => 'B',
		scope: () => 'The index covers Cairo only.'
	},
	{
		// 16 towns, 1923 = 100 (italic: a base later than 1914). Clio Infra rises 3% over 1923–31
		// where this index falls 24%. Discontinued after 1931 (absent from the 1932/33 yearbook);
		// the Bogotá index (1942/44 entry below) starts in 1937, so nothing covers 1932–36 and
		// the run is chained at 1923 only.
		area: 'CO',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 316 (cost of living, 16 towns, 1923 = 100)',
		values: {
			1923: 100,
			1924: 100,
			1925: 102,
			1926: 125,
			1927: 112,
			1928: 117,
			1929: 112,
			1930: 87,
			1931: 76
		},
		replaces: [1924, 1931],
		replaced:
			'Replaces Clio Infra’s figures, which rise 3% over 1923–1931 where this index falls 24%.',
		tier: () => 'B'
	},
	{
		// Milan, July 1914 = 100, in lire (the next column, a gold index from 1928, moves the same:
		// 145, 149, 145). Replaces Clio Infra's 1929, which rises 33% and then falls 25%;
		// chained at 1928 and 1930.
		area: 'IT',
		source: 'lon-syb-1931-32',
		where: 'table 135 a), p. 317 (cost of living, Milan, 1914 = 100)',
		values: { 1928: 530, 1929: 545, 1930: 530 },
		replaces: [1929, 1929],
		replaced:
			'Replaces Clio Infra’s figure for 1929, which shows prices rising 33% and then falling 25%.',
		tier: () => 'B',
		scope: () => 'The index covers Milan only.'
	},
	{
		// Bogotá, February 1937 = 100 (italic series, footnote 1). Clio Infra's index follows the
		// same series but leaves 1941 blank (taken as 0%); the yearbook shows a 1.3% fall.
		// 1944/1937 agrees with Clio within 0.4%, so 1938–43 are replaced, chained at 1937 and 1944.
		area: 'CO',
		source: 'lon-syb-1942-44',
		where: 'table 95, p. 196 (cost of living, Bogotá, yearly averages)',
		values: {
			1937: 100.6,
			1938: 113.3,
			1939: 118.3,
			1940: 114.6,
			1941: 113.1,
			1942: 122.8,
			1943: 142.3,
			1944: 171.2
		},
		replaces: [1938, 1943],
		replaced:
			'Replaces Clio Infra’s figures, which leave 1941 blank (taken as no change); the yearbook shows prices falling 1.3% that year.',
		tier: () => 'B',
		scope: () => 'The index covers Bogotá only.'
	},
	{
		// Athens only before 1960 (footnote 15). Replaces Clio Infra's 1955–57, which fall 25% and
		// then rise 41%; chained at 1954 and 1958.
		area: 'GR',
		source: 'un-syb-1961',
		where: 'table 162, p. 482 (consumer prices, all items, 1953 = 100)',
		values: { 1953: 100, 1954: 115, 1955: 122, 1956: 126, 1957: 129, 1958: 131, 1959: 134 },
		replaces: [1955, 1957],
		replaced:
			'Replaces Clio Infra’s figures for 1955–1957, which show prices falling 25% and then rising 41%.',
		tier: () => 'B',
		scope: () => 'The index covers Athens only.'
	},
	{
		// Seoul; footnote 2: excluding rent before 1955. Replaces 1952–59, which Clio Infra's
		// −20% for 1960 had put out of line with the World Bank index; chained at 1960.
		area: 'KR',
		source: 'un-syb-1961',
		where: 'table 162, p. 483 (consumer prices, Seoul, all items, 1953 = 100)',
		values: {
			1952: 66,
			1953: 100,
			1954: 137,
			1955: 231,
			1956: 284,
			1957: 350,
			1958: 339,
			1959: 353,
			1960: 382
		},
		replaces: [1951, 1959],
		replaced:
			'Replaces Clio Infra’s figures, which a 20% fall in 1960 (not in the yearbook) had put out of line with the World Bank index.',
		tier: () => 'B',
		scope: (y) => `The index covers Seoul${y < 1955 ? ' and excludes rent before 1955' : ''}.`
	},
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
 *   - Hungary: the pengő-era index (League of Nations, 1924–1944) can't cross the 1945–46
 *     hyperinflation; the forint series starts in 1946.
 */
export const CPI_BREAKS: Record<string, number[]> = { IQ: [1990], DJ: [1989], HU: [1946] };
