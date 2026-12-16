/**
 * Soviet Russia's paper money, 1918–1924 (R-096): yearly rates per US dollar for the paper rouble
 * that carried on the imperial one (`X-RUE`), the roubles of 1922 (`X-SUA`, 10,000 old) and 1923
 * (`X-SUC`, 1,000,000 old), and the State Bank's chervonets (`X-SUD`, 10 gold roubles).
 *
 * The paper rouble is valued by its price in gold, times the dollar's par of 1.9434 gold roubles
 * (Arnold 1937, Table 23): for 1918–1921 Moscow's black-market price of the gold rouble by
 * half-year (Arnold, Table 14, from Our Monetary Circulation, 1926); for 1922 points from the
 * Labour index and the gold coin's purchasing power (Yurovsky 1925) and from Gosplan's paper and
 * chervonets indices (League of Nations 1926); from December 1922 the official rates of Table 26.
 * Between points, log-linear by day. The transcription and arithmetic are in
 * docs/research/investigations/R-096-russia-1917-1924/.
 */
import type { CurrencyId, Tier } from '../../../src/lib/domain/types.js';
import { book, citeText, doc } from '../cite.js';

/** Gold roubles to the dollar, the pre-war par. */
const GOLD_PAR = 1.9434;

/** Paper roubles for a gold rouble in Moscow, by half-year (Arnold, Table 14). */
const HALVES: Record<number, [number, number]> = {
	1918: [7.8, 20.2],
	1919: [105, 523],
	1920: [1633, 4083]
};

export const PAR_CITE = book('arnold-1937', 163, 'The then Par=1.943 Rubles per Dollar');
const TABLE_14 = book(
	'arnold-1937',
	86,
	'in Moscow the price of the gold ruble in terms of paper money was as shown in Table 14'
);
const GOLD_NOT_GOODS = book(
	'arnold-1937',
	87,
	'in terms of gold was much smaller than in terms of all other commodities'
);
const TABLE_26 = book('arnold-1937', 180, 'On January 1, 1923, as shown by Table 26');
const GOSPLAN = book('lon-memorandum-1926', 210, 'Base figures in chervonetz roubles');
const CHERVONETS = book(
	'lon-memorandum-1926',
	142,
	'(the name of the pre-war 10-rouble piece), equalling 10 gold roubles'
);
export const PATTERN_1922 = doc('yurovsky-1925', [
	'of new notes of the so-called 1922 pattern',
	'which was made equal to 10,000 roubles of all previous issues'
]);
export const PATTERN_1923 = doc(
	'yurovsky-1925',
	'to a hundred roubles of the 1922 pattern, or to one million roubles of all previous issues'
);

const BLACK =
	'A black-market rate, under severe penalties: the paper rouble lost much less against gold than against goods, so at this rate it buys several times what prices say (Arnold).';

interface Point {
	id: CurrencyId;
	year: number;
	value: number;
	tier: Tier;
	note: string;
}

const halves: Point[] = Object.entries(HALVES).map(([y, [a, b]]) => ({
	id: 'X-RUE',
	year: Number(y),
	value: ((a + b) / 2) * GOLD_PAR,
	tier: 'C',
	note: `The Soviet paper rouble, ${y}: ${a.toLocaleString('en')} and ${b.toLocaleString('en')} paper roubles for a gold rouble in Moscow in the two halves of the year (Arnold, Table 14), times the pre-war par of 1.9434 gold roubles to the dollar. ${BLACK} ${citeText(TABLE_14)} ${citeText(GOLD_NOT_GOODS)} ${citeText(PAR_CITE)}`
}));

/** Paper roubles of the old denomination per dollar, 1921–1923 (derived; see the report). */
const RUE_1921 = 71_800;
const RUE_1922 = 6_710_000;
const RUE_1923 = 793_520_000;

const late: Point[] = [
	{
		id: 'X-RUE',
		year: 1921,
		value: RUE_1921,
		tier: 'D',
		note: `The Soviet paper rouble, 1921: 11,300 paper roubles for a gold rouble in the first half (Arnold, Table 14); the second half log-linear by day to 127,000 on 1 January 1922 (the Labour index times the gold coin’s purchasing power, Yurovsky); times 1.9434 gold roubles to the dollar. ${BLACK} ${citeText(TABLE_14)} ${citeText(PAR_CITE)}`
	},
	{
		id: 'X-RUE',
		year: 1922,
		value: RUE_1922,
		tier: 'D',
		note: `The Soviet paper rouble, 1922, in roubles of before the 1922 issue: log-linear by day between 127,000 paper roubles for a gold rouble on 1 January, Gosplan’s paper over its chervonets index on 1 August, September and October (2.37, 3.23 and 5.02 million), and the official rate from 1 December (Arnold, Table 26); February to July have no figure of their own. Times 1.9434 gold roubles to the dollar. ${citeText(GOSPLAN)} ${citeText(TABLE_26)} ${citeText(PAR_CITE)}`
	},
	{
		id: 'X-RUE',
		year: 1923,
		value: RUE_1923,
		tier: 'C',
		note: `The Soviet paper rouble, 1923, in roubles of before the 1922 issue: the official price of a dollar on the Moscow exchange on the first of each month (Arnold, Table 26, in millions of paper roubles), log-linear by day and averaged over the year. ${citeText(TABLE_26)}`
	}
];

/** The same rates in the roubles of 1922 and 1923, which were these divided by 10⁴ and 10⁶. */
const scaled: Point[] = [
	{ ...late[1]!, id: 'X-SUA', value: RUE_1922 / 1e4 },
	{ ...late[2]!, id: 'X-SUA', value: RUE_1923 / 1e4 },
	{ ...late[2]!, id: 'X-SUC', value: RUE_1923 / 1e6 }
].map((p) => ({
	...p,
	note: `${p.note} ${p.id === 'X-SUA' ? 'Divided by 10,000, the 1922 rouble’s worth in roubles of earlier issues' : 'Divided by 1,000,000, the 1923 rouble’s worth in roubles of earlier issues'} (Yurovsky). ${citeText(p.id === 'X-SUA' ? PATTERN_1922 : PATTERN_1923)}`
}));

const chervonets: Point[] = [
	{
		id: 'X-SUD',
		year: 1922,
		value: 23 / 117,
		tier: 'D',
		note: `The chervonets, 1922: one official quote, 1 December (the dollar at 23 million paper roubles, the chervonets at 117 million; Arnold, Table 26). The State Bank issued it from late November. ${citeText(TABLE_26)} ${citeText(CHERVONETS)}`
	},
	{
		id: 'X-SUD',
		year: 1923,
		value: 0.21003,
		tier: 'B',
		note: `The chervonets, 1923: the official prices of the dollar and of the chervonets in paper roubles on the first of each month (Arnold, Table 26), log-linear by day; their ratio averaged over the year, $4.76 against a gold par of $5.15. ${citeText(TABLE_26)} ${citeText(CHERVONETS)}`
	}
];

export const SOVIET_FX: Point[] = [...halves, ...late, ...scaled, ...chervonets];

export const SOVIET_CITES = [
	PAR_CITE,
	TABLE_14,
	GOLD_NOT_GOODS,
	TABLE_26,
	GOSPLAN,
	CHERVONETS,
	PATTERN_1922,
	PATTERN_1923
];
