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
export const eastGermanyNote = (y: number): string =>
	y <= 1980
		? `${STATE_PRICES_NOTE} ${DD_JOIN}`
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
