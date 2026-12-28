import { book, read, type Citation } from '../cite.js';

/**
 * The official (state) prices of the USSR, Bulgaria, Romania and East Germany, from the UN's Statistical Yearbooks,
 * which take them from the International Labour Office (R-020, the user's decision of 2026-12-18).
 * Read from the page images. Each table prints whole numbers on its own base; they are joined here,
 * the newest first, at `join`: a year both tables have, or nothing where the base is the same.
 * East Germany's are used to 1980 only; a household index follows (R-021, the user's decision of 2026-12-18).
 */
interface Table {
	/** UN yearbook issue and PDF page. */
	at: string;
	from: number;
	/** The year this table is joined to the next one; undefined if the base is the same. */
	join?: number;
	values: number[];
}

const USSR: Table[] = [
	{
		at: 'issue 14, p. 485',
		from: 1953,
		join: 1960,
		values: [104, 98, 98, 98, 98, 100, 99, 99, 98]
	},
	{
		at: 'issue 22, p. 570',
		from: 1960,
		join: 1969,
		values: [98, 97, 99, 100, 100, 99, 98, 98, 98, 98]
	},
	{
		at: 'issue 31, p. 748',
		from: 1969,
		values: [100, 100, 100, 100, 100, 100, 100, 100, 100, 101]
	},
	{
		at: 'issue 33, p. 244',
		from: 1974,
		join: 1980,
		values: [100, 100, 100, 100, 101, 102, 103, 104, 108]
	},
	{ at: 'issue 37, p. 354', from: 1980, values: [100, 101, 105, 105, 104, 105, 107, 108, 110, 112] }
];

const BULGARIA: Table[] = [
	// 1953 is from issue 20, where it is 124 against 96 in 1958.
	{
		at: 'issue 14, p. 480',
		from: 1953,
		join: 1958,
		values: [(124 / 96) * 100, 115, 108, 100, 100, 100, 99, 99]
	},
	{
		at: 'issue 20, p. 542',
		from: 1958,
		join: 1963,
		values: [96, 94, 94, 95, 98, 100, 100, 100, 100, 100]
	},
	{
		at: 'issue 26, p. 612',
		from: 1963,
		values: [97, 97, 97, 96, 97, 100, 100, 100, 100, 100, 100]
	},
	{ at: 'issue 33, p. 237', from: 1974, values: [101, 101, 101, 102, 103, 108, 123] }
];

const ROMANIA: Table[] = [
	{
		at: 'issue 23, p. 574',
		from: 1961,
		join: 1963,
		values: [99, 98, 100, 101, 101, 101, 101, 102, 103, 103]
	},
	{ at: 'issue 26, p. 616', from: 1963, values: [97, 98, 98, 98, 98, 99, 100, 100] }
];

const EAST_GERMANY: Table[] = [
	// 1950–54 (R-021): the yearbook of 1957.
	{ at: '1957, p. 479', from: 1950, join: 1955, values: [146, 115, 105, 100, 93, 91] },
	{ at: 'issue 14, p. 482', from: 1955, join: 1958, values: [105, 103, 102, 100] },
	{ at: 'issue 20, p. 543', from: 1958, join: 1963, values: [102, 100, 99, 99, 100, 100] },
	{
		at: 'issue 26, p. 613',
		from: 1963,
		values: [101, 100, 100, 100, 100, 100, 100, 100, 100, 99, 99]
	},
	{
		at: 'issue 33, p. 239',
		from: 1974,
		join: 1980,
		values: [98, 98, 98, 98, 98, 98, 99, 99, 99]
	},
	{ at: 'issue 35, p. 142', from: 1977, values: [99, 99, 100, 100] }
];

/** One index from the tables, on the newest one's base; a newer table's own years stand. */
export function joinTables(tables: Table[]): Record<number, number> {
	const out: Record<number, number> = {};
	let scale = 1;
	let next: Table | undefined;
	for (const t of [...tables].reverse()) {
		if (next && t.join !== undefined) {
			const [a, b] = [next.values[t.join - next.from], t.values[t.join - t.from]];
			if (!a || !b) throw new Error(`${t.at}: no join at ${t.join}`);
			scale *= a / b;
		}
		t.values.forEach((v, i) => (out[t.from + i] ??= v * scale));
		next = t;
	}
	return out;
}

export const STATE_PRICES = {
	RU: joinTables(USSR),
	BG: joinTables(BULGARIA),
	RO: joinTables(ROMANIA)
};

/** Average net monthly pay in lei, as Romania's statistics office gives it (the pension bill of 2023, annex 7). */
const ROMANIA_PAY = { 1950: 337, 1951: 365, 1952: 370, 1955: 499, 1960: 802, 1962: 880 };
/** Real wages, 1962 = 100: Statistisches Bundesamt, Rumänien (1967), p. 21. */
const ROMANIA_REAL = { 1955: 63, 1960: 93, 1962: 100 };
/** Real wages in 1952, 1951 = 100 (Demetrescu, Revista de Statistică, February 1961, p. 52). */
const ROMANIA_REAL_1952 = 100.3;

/** Retail trade by value (Statistical Yearbook 1959, p. 371) and by volume (World Economic Survey 1957, p. 126), 1953 = 100. */
const ROMANIA_TRADE = {
	1951: [82, 79],
	1953: [100, 100],
	1954: [115, 114]
} as const;

/**
 * Romania 1950–61, on the scale of the UN's index (R-020, 2026-12-25). It published no price index for these years.
 * - 1955 and 1960: pay over real wages, joined at 1962. For 1963–65 this is within 1.1% of the UN's index.
 * - 1954 and 1956–58 from 1955: the UN's changes in average retail prices, +15% in 1955, −3%, +8.1%, +1.4%.
 * - 1959 from 1960: pay rose 9% and real wages 11%.
 * - 1950 from 1955: pay rose from 337 to 499 lei, and real wages by 28%.
 * - 1951–53 from 1954: retail trade in current prices over retail trade in constant prices, as the UN did for 1955.
 * - 1952 from 1951: pay rose from 365 to 370 lei and real wages by 0.3%, so prices by 1.1% (R-020, 2026-12-28). Trade isn't used:
 *   the yearbooks of 1957 and 1959 differ by a quarter on its value that year (80 and 64). 1952 comes out dearer than 1953, as the UN
 *   judged (World Economic Survey 1957, p. 119, note 9).
 *   Montias (1967, p. 40) has real wages at 103.1 in 1952 against 106.3 in 1951, which would give 84.2 rather than 81.4 (1962 = 100).
 * - 1948–49 stay empty: a claimed 59% rise in real wages, 1948–51 (Montias, p. 28), would mean prices fell 15%, while food on the free
 *   market more than tripled from 1947 to 1951 (p. 32).
 * The same pay and real wages would put 1953 and 1954 about 11% and 13% higher than trade does (m0-data-sources.md, 2026-12-28).
 * All in new lei: on 28 January 1952 pay and prices alike were divided by 20 (decision 147, article 15).
 */
export const ROMANIA_1950: Record<number, number> = (() => {
	const un = STATE_PRICES.RO!;
	const level = (y: 1955 | 1960) =>
		(un[1962]! * (ROMANIA_PAY[y] / ROMANIA_REAL[y])) / (ROMANIA_PAY[1962] / ROMANIA_REAL[1962]);
	const p55 = level(1955);
	const p60 = level(1960);
	const p54 = p55 / 1.15;
	const trade = (y: keyof typeof ROMANIA_TRADE) => ROMANIA_TRADE[y][0] / ROMANIA_TRADE[y][1];
	const p51 = (p54 * trade(1951)) / trade(1954);
	return {
		1950: (p55 * 1.28 * ROMANIA_PAY[1950]) / ROMANIA_PAY[1955],
		1951: p51,
		1952: (p51 * (ROMANIA_PAY[1952] / ROMANIA_PAY[1951])) / (ROMANIA_REAL_1952 / 100),
		1953: (p54 * trade(1953)) / trade(1954),
		1954: p54,
		1955: p55,
		1956: p55 * 0.97,
		1957: p55 * 0.97 * 1.081,
		1958: p55 * 0.97 * 1.081 * 1.014,
		1959: (p60 * 1.11) / 1.09,
		1960: p60,
		1961: un[1961]!
	};
})();

const ROMANIA_NOTES: Record<number, string> = {
	1950: 'This year is taken from 1955: by then average pay had risen 48% and real wages 28%. The UN judged that prices rose considerably from June 1950 to September 1953, without a figure; here the two years are level.',
	1951: 'This year is taken from 1954, by the value of retail trade divided by its volume.',
	1952: 'This year is taken from 1951: average pay rose 1.4% and real wages 0.3%. Another account has real wages falling 3%, which would put prices 3% higher. The next year is taken from trade, so part of the fall in prices after this one may come from the change of method.',
	1953: 'This year is taken from 1954, by the value of retail trade divided by its volume.',
	1954: 'This year is taken from 1955, when the average retail price rose about 15% as rationing ended.',
	1955: 'This year is average pay divided by the index of real wages, which gives official prices within about 1% for 1963–65.',
	1959: 'This year is taken from 1960, when pay rose 9% and real wages 11%.',
	1960: 'This year is average pay divided by the index of real wages, which gives official prices within about 1% for 1963–65.'
};

export const romaniaNote = (y: number): string =>
	[
		'Worked out, as Romania published no price index then.',
		ROMANIA_NOTES[y] ??
			'This year follows from 1955 by the UN’s yearly changes in average retail prices.',
		STATE_PRICES_NOTE
	].join(' ');

export const ROMANIA_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'CPI RO 1950, real wages',
		cite: book('un-wes-1955', 199, ['First and Second', '(1950=100)', 'Real wages', '128'])
	},
	{
		label: 'CPI RO 1951–54, trade by volume',
		// The scan's text has 1952's 79 as 7; read on the page image.
		cite: book('un-wes-1957', 126, ['Excluding private non-farm market', '79', '114', '125'])
	},
	{
		label: 'CPI RO 1951–54, trade by value',
		cite: book('un-syb-1959', 371, ['Roumanie', '21 82 64 100 115 145 160'])
	},
	{
		label: 'CPI RO 1952, real wages',
		// Read on the page image: the scan's text gives the years a column late.
		cite: read(
			'Demetrescu, M. (1961). Cu privire la elasticitatea cererii de mărfuri. Revista de Statistică, 10(2), 51–53, p. 52',
			'https://archive.org/details/revista-de-statistica-iulie-decembrie-1963-xii-7-12',
			'Creșterea relativă a salariului real 100 100,3 103,3 111,8 120,3'
		)
	},
	{
		label: 'CPI RO 1951–1952, another account of real wages, not used',
		cite: read(
			'Montias, J. M. (1967). Economic Development in Communist Rumania. Cambridge, Mass.: MIT Press, p. 40, note 108',
			'https://archive.org/details/economicdevelopm0000mont',
			'The index of real wages based on 1950 stood at 106.3 in 1951 and at 103.1 in 1952'
		)
	},
	{
		label: 'CPI RO 1952, the earlier value of trade, not used',
		cite: book('un-syb-1957', 390, [
			'Romania (General)',
			'1950, 71; 1951, 89; 1952, 80; 1953, 100; 1954,'
		])
	},
	{
		label: 'CPI RO 1952 reform',
		cite: read(
			'Romania, Council of Ministers and Party Central Committee (1952). Hotărârea nr. 147 of 26 January 1952, article 15, as transcribed by Amintiri din comunism',
			'https://amintiridincomunism.wordpress.com/2019/01/01/hotararea-nr-147-1952/',
			'toate prețurile și tarifele în vigoare până la data reformei bănești se recalculează prin împărțirea sumelor respective cu coeficientul 20'
		)
	},
	{
		label: 'CPI RO 1954–56',
		cite: book('un-wes-1957', 119, [
			'average price level of about 15 per cent, as indicated by the implied price index derived from data on retail trade',
			'In 1956, prices declined by 3 per'
		])
	},
	{
		label: 'CPI RO 1957–58',
		// Not checked by script: the PDF's page list is damaged.
		cite: read(
			'United Nations (1960). World Economic Survey 1959. New York, table 6-14, p. 237',
			'https://web.archive.org/web/20200715144717/https://www.un.org/en/development/desa/policy/wess/wess_archive/searchable_archive/1959_WESS_Full.PDF',
			['Wage Bill, Retail Trade and Prices', '108.1', '101.4']
		)
	},
	{
		label: 'CPI RO 1959–60',
		cite: book('un-wes-1960', 228, ['pensions were rai', '26 per cent in 1960'])
	},
	{
		label: 'CPI RO pay',
		cite: book('ces-ro-2023', 1, ['Salariul mediu anual', '337', '365', '370', '499', '802', '880'])
	},
	{
		label: 'CPI RO real wages',
		cite: read(
			'Statistisches Bundesamt (1967). Allgemeine Statistik des Auslandes, Länderberichte: Rumänien, p. 21',
			'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00036604/LB-Rum%C3%A4nien-1967-1.pdf',
			['Index der Reallöhne und', '63', '93', '105', '107', '113']
		)
	}
];

/** May to December 1990, 1989 = 100: Fachserie 17, Reihe 7, December 1991, p. 66. */
const EAST_GERMANY_1990 = [98.9, 90.2, 98.0, 97.8, 99.0, 100.6, 100.7, 101.9];
const DD_1989 = 112.3;

/**
 * East Germany, 1980 = 100: the list prices to 1980, then the Federal Statistical Office's index for
 * households (Statistisches Jahrbuch 1990, p. 667), which counts dearer new goods. It has no figures
 * for 1981–84. 1990 is the mean of the months printed; January to April were not found.
 */
export const EAST_GERMANY_CPI: Record<number, number> = {
	...Object.fromEntries(
		Object.entries(joinTables(EAST_GERMANY)).filter(([y]) => Number(y) <= 1980)
	),
	1985: 107.1,
	1986: 106.9,
	1987: 107.4,
	1988: 109.8,
	1989: DD_1989,
	1990: (DD_1989 * EAST_GERMANY_1990.reduce((a, b) => a + b)) / EAST_GERMANY_1990.length / 100
};

const DD_JOIN =
	'Germany’s statistics office says the country’s old price indices can’t be compared or joined. They are joined here at 1980 all the same, so treat comparisons across it as rough.';
/**
 * Heske's price index of what households bought: 107.0 in 1980, 1970 = 100 (p. 185).
 * Keren's best estimate, a year: 0% for 1970–73, 2.8% for 1973–77, 2.7% for 1977–83 (p. 263): 1.028^4 × 1.027^3 = 1.21 by 1980.
 */
const DD_HESKE =
	'Later studies have prices rising from 1970 to 1980, where these official ones hardly move: by 7% (Gerhard Heske) or about 21% (Michael Keren).';
export const eastGermanyNote = (y: number): string =>
	y <= 1980
		? [STATE_PRICES_NOTE, y > 1970 ? DD_HESKE : undefined, DD_JOIN].filter(Boolean).join(' ')
		: [
				'Prices paid by four-person households of workers and employees with middle incomes, with dearer new goods counted.',
				y === 1990
					? 'This year is the average of May to December, for all employee households; no figures were found for January to April.'
					: undefined,
				DD_JOIN
			]
				.filter(Boolean)
				.join(' ');

export const STATE_PRICES_NOTE =
	'Official prices set by the state. Shortages and private markets are not counted, so money lost more value than this shows.';
