/**
 * The pound sterling's silver, year by year (docs/research/deep-history-backlog.md §2.1): from
 * Allen and Unger's Global Commodity Prices database (DANS edition, CC0), whose London series is
 * Robert Allen's, carried back from 1259 to 1209 along Gregory Clark's. The research behind it is in
 * docs/research/m5/medieval.md.
 *
 * Grams of silver in a pound of 240 pence, so the pound converts by weight of silver (and through
 * silver to anything priced in it) before its yearly rate to the dollar starts (1789). Checked
 * against Wikipedia's figures for the sterling penny of 1158 and the pound of 1601.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, wiki } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';
import { cached } from './fetch.js';

/** The DANS edition's Currencies table (CC0): doi:10.17026/dans-zsu-xavf. */
export const ALLEN_UNGER_URL =
	'https://ssh.datastations.nl/api/access/datafile/183975?format=original';

/** The pound's own series stops where its yearly rate to the dollar starts. */
const UNTIL: Year = 1788;
/** Allen's own series starts in 1259; the years before are carried back along Clark's. */
const ALLEN_FROM: Year = 1259;

/** The sterling penny of 1158 and the pound of 1601, as Wikipedia gives them. */
export const POUND_SILVER_CITES = [
	wiki(
		'Pound sterling',
		'In 1158, a new coinage was introduced by King Henry II (known as the Tealby penny), with a Tower Pound (5,400 grains, 349.9 g) of 92.5% silver minted into 240 pennies, each penny containing 20.82 grains (1.349 g) of fine silver.'
	),
	wiki(
		'Gold standard',
		'Hence the pound sterling was originally 324 g fine silver, but fell to 111.36 g by 1601.'
	)
];

/**
 * Rows of a CSV file, by column name: quoted fields may hold commas, line breaks and doubled
 * quotes. The file is Latin-1 ("ç" in French names).
 */
function parseCsv(text: string): Record<string, string>[] {
	const rows: string[][] = [];
	let row: string[] = [];
	let cell = '';
	let quoted = false;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i]!;
		if (quoted) {
			if (ch === '"' && text[i + 1] === '"') {
				cell += '"';
				i++;
			} else if (ch === '"') quoted = false;
			else cell += ch;
		} else if (ch === '"') quoted = true;
		else if (ch === ',') {
			row.push(cell);
			cell = '';
		} else if (ch === '\n' || ch === '\r') {
			if (ch === '\r' && text[i + 1] === '\n') i++;
			row.push(cell);
			rows.push(row);
			row = [];
			cell = '';
		} else cell += ch;
	}
	if (cell || row.length) rows.push([...row, cell]);
	const [head, ...body] = rows;
	return body
		.filter((r) => r.length > 1)
		.map((r) => Object.fromEntries(head!.map((c, i) => [c, r[i] ?? ''])));
}

/**
 * The pound's grams of silver, 1209–1788, as anchors in ounces of silver: one per run of years at
 * the same standard (two where a run has an even number of years, so that none reaches into the
 * next). B from Allen's own series, C for 1209–1258, carried back.
 */
export async function poundSilver(): Promise<AncientSeries> {
	const text = (await cached('allen-unger-currencies.tab', ALLEN_UNGER_URL)).toString('latin1');
	const years = parseCsv(text)
		.filter((r) => r.Geography === 'London' && r.Name === 'British Pound')
		.map((r) => ({ year: Number(r.Year), grams: Number(r.Factor) }))
		.filter((r) => r.year <= UNTIL && r.grams > 0)
		.sort((a, b) => a.year - b.year);
	if (years[0]?.year !== 1209 || years.length !== UNTIL - 1209 + 1)
		throw new Error(`Allen–Unger: the pound's silver should run 1209–${UNTIL} without a gap`);

	// Runs of the same standard, and of the same tier.
	const tierOf = (y: Year): Tier => (y < ALLEN_FROM ? 'C' : 'B');
	const runs: { from: Year; to: Year; grams: number }[] = [];
	for (const { year, grams } of years) {
		const last = runs.at(-1);
		if (last && Math.abs(last.grams - grams) < 1e-9 && tierOf(last.to) === tierOf(year))
			last.to = year;
		else runs.push({ from: year, to: year, grams });
	}

	const anchors: AncientAnchor[] = [];
	for (const run of runs) {
		const tier = tierOf(run.from);
		const how =
			tier === 'C'
				? 'carried back from 1259 along Clark’s series'
				: 'Allen’s London series, from the mint’s standards';
		// Wikipedia's figure, where it confirms the run: 240 × 1.349 g, and 111.36 g.
		const confirms = POUND_SILVER_CITES.filter(
			(_, i) => Math.abs(run.grams - [240 * 1.349, 111.36][i]!) / run.grams < 0.005
		);
		const note = `The pound of 240 pence held ${run.grams.toFixed(2)} g of silver (${(run.grams / 240).toFixed(3)} g a penny), ${run.from === run.to ? run.from : `${run.from}–${run.to}`}: ${how} (Allen–Unger, Global Commodity Prices).${confirms.map((c) => ` ${citeText(c)}`).join('')}`;
		// [year − span, year + span] covers an odd number of years; an even run takes two.
		const pieces: [Year, Year][] =
			(run.to - run.from) % 2 === 0
				? [[run.from, run.to]]
				: [
						[run.from, run.from],
						[run.from + 1, run.to]
					];
		for (const [from, to] of pieces)
			anchors.push({
				year: (from + to) / 2,
				span: (to - from) / 2,
				value: TROY_OUNCE / run.grams,
				tier,
				source: 'allen-unger',
				note
			});
	}
	return { id: 'GBP', hub: 'XAG', reach: 0, anchors };
}

/** The DANS edition's Commodities table (CC0). */
const COMMODITIES_URL = 'https://ssh.datastations.nl/api/access/datafile/183974?format=original';

/**
 * Wheat in England, 1260–1914, as hectolitres a troy ounce of silver buys, in grams of silver a
 * litre as the database gives them: to 1702 Thorold Rogers's yearly prices for Southern England in
 * pence a quarter (at the year's penny and a Winchester quarter; his years are harvest years, from
 * Michaelmas), then B. R. Mitchell's English averages (from 1817 at the market price of silver, the
 * pound being on gold). B: a year's own price. The file's other English wheat isn't used: Clark's
 * "England" and Exeter's are 10–20 times below these, and its Winchester series is a steady
 * two-thirds of Mitchell's (another measure). Mitchell's matches England's average prices (about
 * 32s. a quarter in 1750: 63 g of silver a hectolitre; Mitchell's 66 g).
 */
export async function englishWheat(): Promise<AncientAnchor[]> {
	const text = (await cached('allen-unger-commodities.tab', COMMODITIES_URL)).toString('latin1');
	const byYear = new Map<Year, { pence?: number; gramsPerLitre: number; rogers: boolean }>();
	for (const r of parseCsv(text)) {
		if (r.Commodity !== 'Wheat' || r.Market !== 'Southern England') continue;
		if (r['Standard Currency'] !== 'Silver' || r['Standard Measure'] !== 'Litre') continue;
		const year = Number(r.Item_Years);
		const gramsPerLitre = Number(r.Item_Value_Standardized);
		const rogers = !!r.Source_Raw?.includes('Thorold Rogers');
		const mitchell = !!r.Source_Raw?.includes('Mitchell');
		if (!Number.isInteger(year) || !(gramsPerLitre > 0)) continue;
		if (rogers ? year > 1702 : !mitchell || year < 1703 || year > 1914) continue;
		byYear.set(year, {
			...(rogers ? { pence: Number(r.Item_Value_Original) } : {}),
			gramsPerLitre,
			rogers
		});
	}
	if (byYear.size < 600) throw new Error(`Allen–Unger: only ${byYear.size} years of English wheat`);
	return [...byYear]
		.sort(([a], [b]) => a - b)
		.map(([year, { pence, gramsPerLitre, rogers }]) => ({
			year,
			span: 0,
			value: TROY_OUNCE / (gramsPerLitre * 100),
			tier: 'B' as Tier,
			source: 'allen-unger-wheat',
			note: rogers
				? `Wheat in Southern England, ${year}: ${pence} pence a quarter (Thorold Rogers, A History of Agriculture and Prices in England), ${(gramsPerLitre * 100).toFixed(1)} g of silver a hectolitre at that year’s penny (Allen–Unger, Global Commodity Prices). England’s prices stand for Europe’s.`
				: `Wheat in England, ${year}: ${(gramsPerLitre * 100).toFixed(1)} g of silver a hectolitre, from B. R. Mitchell’s average prices (Abstract of British Historical Statistics), as Allen and Unger’s Global Commodity Prices give them${year > 1816 ? ', at the market price of silver' : ''}. England’s prices stand for Europe’s.`
		}));
}

/**
 * The goods of the English price index before 1499, by group, from the database's English series
 * (Gregory Clark's, from manor, college and hospital accounts). Meat, ale and rent, large parts of
 * a household's spending, have no series here before 1400.
 */
const BASKET: Record<string, [market: string, commodity: string, variety: string][]> = {
	grain: [
		['England', 'Wheat', ''],
		['England', 'Barley', ''],
		['England', 'Oats', ''],
		['England', 'Peas', '']
	],
	dairy: [
		['England', 'Butter', ''],
		['England', 'Cheese', ''],
		['England', 'Eggs', '']
	],
	fish: [['England', 'Herring', '']],
	drink: [
		['England', 'Wine', 'Port'],
		['England', 'Cider', '']
	],
	fuel: [
		['England', 'Firewood', ''],
		['England', 'Charcoal', ''],
		['England', 'Tallow', 'Candle'],
		['England', 'Oil', 'Lamp'],
		['England', 'Coal', '']
	],
	cloth: [
		['England', 'Cloth', 'Linen'],
		['England', 'Cloth', 'Wool']
	],
	other: [
		['England', 'Salt', ''],
		['England', 'Iron', 'Manufactured'],
		['England', 'Nails', '']
	]
};

/**
 * Each group's weight: ours, leaning on food as households' spending did, and checked against
 * Clark's own index (in the Bank of England's Millennium dataset, used only to check): within 7%
 * of it by decade from 1330, 11–20% below it before (his has meat, ale and rent).
 */
const WEIGHTS: Record<string, number> = {
	grain: 4,
	dairy: 1.5,
	fish: 1,
	drink: 1.5,
	fuel: 1,
	cloth: 1,
	other: 0.5
};

/** The first year the index is within 7% of Clark's by decade; C from here, D before. */
export const ENGLISH_PRICES_C_FROM: Year = 1330;

/**
 * English consumer prices 1209–1520, an index (1490–1509 = 1): log prices fitted as an item's
 * own level plus a year's, each item weighted by its group's weight shared among the group's items
 * (so years with fewer goods aren't skewed by which goods they have). Years with no price at all
 * (fourteen before 1245) are left out.
 */
export async function englishPrices(): Promise<Map<Year, number>> {
	const text = (await cached('allen-unger-commodities.tab', COMMODITIES_URL)).toString('latin1');
	const groupOf = new Map<string, string>();
	for (const [group, items] of Object.entries(BASKET))
		for (const i of items) groupOf.set(i.join('|'), group);
	const obs: { item: string; year: Year; log: number }[] = [];
	for (const r of parseCsv(text)) {
		const item = [r.Market, r.Commodity, r.Variety].join('|');
		const year = Number(r.Item_Years);
		const pence = Number(r.Item_Value_Original);
		if (!groupOf.has(item) || !r.Source_Raw?.includes('Gregory Clark')) continue;
		if (!Number.isInteger(year) || year < 1209 || year > 1520 || !(pence > 0)) continue;
		obs.push({ item, year, log: Math.log(pence) });
	}
	const items = [...new Set(obs.map((o) => o.item))];
	if (items.length !== groupOf.size)
		throw new Error(
			`Allen–Unger: English prices lack ${[...groupOf.keys()].filter((i) => !items.includes(i)).join(', ')}`
		);
	const inGroup = (g: string) => items.filter((i) => groupOf.get(i) === g).length;
	const weight = new Map(
		items.map((i) => [i, WEIGHTS[groupOf.get(i)!]! / inGroup(groupOf.get(i)!)])
	);

	// Alternate the two fits until they settle.
	let level = new Map(items.map((i) => [i, 0]));
	let year = new Map<Year, number>();
	for (let round = 0; round < 300; round++) {
		const num = new Map<Year, number>();
		const den = new Map<Year, number>();
		for (const o of obs) {
			const w = weight.get(o.item)!;
			num.set(o.year, (num.get(o.year) ?? 0) + w * (o.log - level.get(o.item)!));
			den.set(o.year, (den.get(o.year) ?? 0) + w);
		}
		year = new Map([...num].map(([y, n]) => [y, n / den.get(y)!]));
		const sum = new Map<string, number>();
		const count = new Map<string, number>();
		for (const o of obs) {
			sum.set(o.item, (sum.get(o.item) ?? 0) + o.log - year.get(o.year)!);
			count.set(o.item, (count.get(o.item) ?? 0) + 1);
		}
		level = new Map(items.map((i) => [i, sum.get(i)! / count.get(i)!]));
	}
	const base = [...year].filter(([y]) => y >= 1490 && y <= 1509).map(([, v]) => v);
	const mean = base.reduce((a, b) => a + b, 0) / base.length;
	return new Map([...year].sort(([a], [b]) => a - b).map(([y, v]) => [y, Math.exp(v - mean)]));
}
