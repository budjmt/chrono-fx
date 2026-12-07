/**
 * Money older than any price index (docs/research/deep-history-backlog.md §2.6, §5.2): coins
 * valued by the metal in them. Each is a series of points (AnnualSeries.anchors) quoted in
 * ounces of its metal (`hub`), so it converts through that metal's price in a later year (the
 * "by weight of metal" method, convert.ts) and never through a dollar that didn't exist.
 *
 * A point holds for the years its source says the coin stayed at that standard (`span`); years
 * between two points no more than `REACH` apart are joined, rated E. Where the source gives a
 * range ("greater than 90% silver"), the point carries it.
 */
import { englishWheat } from './allen-unger.js';
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, wiki, type Citation } from '../cite.js';
import { pinkSheetYearly, TROY_OUNCE, type BullionRatio } from './bullion.js';
import { cached } from './fetch.js';
import { readSheets } from './xlsx.js';

/** Years apart two points may be and still be joined (E): the denarius's debasement of 100–300 CE. */
export const REACH = 100;

export const ANCIENT: Currency[] = [
	{
		id: 'X-DENARIUS',
		name: 'Roman denarius',
		aliases: ['denarius', 'denarii', 'Rome', 'Roman Republic', 'Roman Empire', 'Roman silver'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: -210,
		// From 301 a unit of account, counted in Egypt's papyri to 388.
		validTo: 388,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Denarius'
	},
	{
		id: 'X-SOLIDUS',
		name: 'Roman and Byzantine solidus',
		aliases: [
			'solidus',
			'solidi',
			'nomisma',
			'bezant',
			'Byzantine Empire',
			'Later Roman Empire',
			'Constantine',
			'Roman gold'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 312,
		validTo: 1092,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Solidus (coin)'
	},
	// The good method 'wheat' keeps (convert.ts WHEAT): what money would buy, measured in bread.
	{
		id: 'X-WHEAT',
		name: 'Wheat (hectolitre)',
		aliases: ['wheat', 'grain', 'bread', 'hectolitre', 'artaba', 'modius', 'bushel'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		kind: 'other',
		wiki: 'Wheat'
	},
	// The good method 'labour' keeps: what money was worth in days of unskilled work.
	{
		id: 'X-WAGE',
		name: 'Day’s wage (unskilled)',
		aliases: ['wage', 'day’s wage', 'labour', 'labor', 'work', 'minimum wage'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		kind: 'other',
		wiki: 'Wage'
	}
];

/**
 * Kilograms in a hectolitre of wheat: a US bushel (2150.42 cubic inches, 35.239 l) of wheat
 * weighs 60 lb (27.2155 kg), so 77.23 kg. The World Bank prices wheat by the tonne.
 */
export const BUSHEL_CITE = wiki('Bushel', [
	'Wheat at 13.5% moisture by weight: 60 lb (27.2155 kg)',
	'The modern American or US bushel is rounded to exactly 2150.42 cubic inches'
]);
const BUSHEL_LITRES = (2150.42 * 2.54 ** 3) / 1000;
export const KG_PER_HECTOLITRE = (27.2155 / BUSHEL_LITRES) * 100;

/**
 * Wheat in dollars, from 1960: the World Bank's US hard red winter wheat, a year's average, as
 * hectolitres per dollar.
 */
export async function wheatRatios(): Promise<BullionRatio[]> {
	const out: BullionRatio[] = [];
	for (const [year, perTonne] of await pinkSheetYearly('Wheat, US HRW'))
		out.push({
			id: 'X-WHEAT',
			to: 'USD',
			year,
			ratio: 1 / ((perTonne * KG_PER_HECTOLITRE) / 1000),
			source: 'wb-cmo',
			tier: 'A',
			note: `US hard red winter wheat, the average of the year’s monthly prices by the tonne (World Bank), at ${KG_PER_HECTOLITRE.toFixed(2)} kg a hectolitre. ${citeText(BUSHEL_CITE)}`
		});
	return [...out, ...(await usFarmWheat())];
}

/** USDA's wheat yearbook tables (ERS "Wheat Data", all years), a US government work. */
export const ERS_WHEAT_URL = 'https://www.ers.usda.gov/media/5706/wheat-data-all-years.xlsx';
/** The years US farm prices fill, between England's wheat (to 1914) and the World Bank's (1960). */
const US_FARM_YEARS: [Year, Year] = [1915, 1959];
/**
 * How much dearer wheat was where the series on either side were priced than at the US farm gate:
 * the geometric mean, over 1900–1914 and 1960–1974, of the hectolitres a dollar bought at the
 * farm against in Southern England (1.134) and at the Gulf ports (1.102). The golden tests
 * measure it again from the built data.
 */
export const US_FARM_DISCOUNT = 1.118;

/**
 * Wheat 1915–1959: the US season-average price received by farmers, dollars a bushel (ERS Wheat
 * Data, Table 1, from NASS), for the marketing year starting in June of each year. Raised by the
 * farm gate's discount, so it joins the market prices either side; rated C for that.
 */
async function usFarmWheat(): Promise<BullionRatio[]> {
	const sheets = readSheets(await cached('ers-wheat-data-all-years.xlsx', ERS_WHEAT_URL), 60);
	const table = sheets.find((s) => String(s[0]?.A ?? '').startsWith('Table 1-Wheat'));
	if (!table) throw new Error('ERS wheat data: no Table 1');
	const head = table[1] ?? {};
	if (
		!String(head.G ?? '').includes('farm price') ||
		!String(head.G).includes('dollars per bushel')
	)
		throw new Error(`ERS wheat data: Table 1's price column has moved (${String(head.G)})`);
	const hlPerBushel = BUSHEL_LITRES / 100;
	const out: BullionRatio[] = [];
	for (const r of table) {
		if (r.A !== 'All wheat') continue;
		const year = Number(String(r.B).slice(0, 4));
		const perBushel = Number(r.G);
		if (year < US_FARM_YEARS[0] || year > US_FARM_YEARS[1] || !(perBushel > 0)) continue;
		out.push({
			id: 'X-WHEAT',
			to: 'USD',
			year,
			ratio: hlPerBushel / perBushel / US_FARM_DISCOUNT,
			source: 'ers-wheat',
			tier: 'C',
			note: `US farm price of wheat, $${perBushel} a bushel in the marketing year ${r.B} (USDA), raised ${Math.round((US_FARM_DISCOUNT - 1) * 100)}% to market prices, at ${BUSHEL_LITRES.toFixed(3)} litres a bushel. ${citeText(BUSHEL_CITE)}`
		});
	}
	const years = out.length;
	if (years !== US_FARM_YEARS[1] - US_FARM_YEARS[0] + 1)
		throw new Error(`ERS wheat data: ${years} years of farm prices for 1915–1959`);
	return out;
}

/** Harper's database (DARMC Scholarly Data Series 2016-5), as a Google Sheet export. */
export const HARPER_URL =
	'https://docs.google.com/spreadsheets/d/1Sx3rYezqpCjjRCXd_fl8pdPgd1B4hhoIRthC6Lb_wBo/export?format=xlsx';
/** Years a group of Harper's prices covers, and the fewest prices for a group to be rated C. */
const WHEAT_BIN = 25;
const WHEAT_FEW = 3;

/**
 * Wheat in Roman Egypt, 1–700 CE, in grams of silver a hectolitre (Harper's sheet of them, from
 * Rathbone and von Reden's tables), grouped by quarter-century: each group's median, with its
 * lowest and highest price as the range. Egypt's prices stand for the empire's. As hectolitres
 * per ounce of silver, the denarius's own hub, so a denarius buys wheat through silver.
 */
export async function harperWheat(): Promise<AncientAnchor[]> {
	const sheets = readSheets(await cached('harper-2016-egypt-prices.xlsx', HARPER_URL), 40);
	const sheet = sheets.find((s) => s[0]?.B === 'Silver_grams_per_hectoliter');
	if (!sheet) throw new Error('Harper: no sheet of silver grams per hectolitre');
	return quarterCenturies(
		sheet.slice(1).map((r) => [Number(r.A), Number(r.B)]),
		(g) =>
			`Wheat in Roman Egypt, ${g.from}–${g.to} CE: the median of ${g.n === 1 ? 'one price' : `${g.n} prices`}, ${g.median.toFixed(1)} g of silver a hectolitre${g.n > 1 ? ` (from ${g.lo.toFixed(1)} to ${g.hi.toFixed(1)} g)` : ''}, from Harper’s database. Egypt’s prices stand for the empire’s.`
	);
}

/** A quarter-century of Harper's observations, for its note. */
interface Group {
	from: number;
	to: number;
	n: number;
	median: number;
	lo: number;
	hi: number;
}

/**
 * Observations (year, grams of silver) grouped by quarter-century: each group's median, with its
 * lowest and highest as the range; C with three or more, D with fewer. As units per ounce.
 */
function quarterCenturies(obs: [number, number][], note: (g: Group) => string): AncientAnchor[] {
	const groups = new Map<number, number[]>();
	for (const [year, grams] of obs) {
		if (!Number.isFinite(year) || !(grams > 0)) continue;
		const g = Math.floor(year / WHEAT_BIN) * WHEAT_BIN;
		groups.set(g, [...(groups.get(g) ?? []), grams]);
	}
	return [...groups]
		.sort(([a], [b]) => a - b)
		.map(([from, values]) => {
			values.sort((a, b) => a - b);
			const g: Group = {
				from,
				to: from + WHEAT_BIN - 1,
				n: values.length,
				median: values[Math.floor(values.length / 2)]!,
				lo: values[0]!,
				hi: values.at(-1)!
			};
			return {
				year: from + Math.floor(WHEAT_BIN / 2),
				span: Math.floor(WHEAT_BIN / 2),
				value: TROY_OUNCE / g.median,
				...(g.n > 1 ? { low: TROY_OUNCE / g.hi, high: TROY_OUNCE / g.lo } : {}),
				tier: g.n >= WHEAT_FEW ? 'C' : 'D',
				source: 'harper-2016',
				note: note(g)
			};
		});
}

/**
 * An Egyptian obol in grams of silver, by Harper's Table 2: a denarius of ~3.36 g is a
 * tetradrachm, of 4 drachmai of 7 obols each, so 3.36 / 28 = 0.12 g. (His sheet's
 * `grams_silver_per_day` column counts 0.48 g an obol, a seventh of a tetradrachm: four times
 * too much against his own wheat prices, 8 drachmai an artaba being 17.3 g a hectolitre.)
 */
const OBOL_GRAMS = 3.36 / 4 / 7;
export const OBOL_CITE = book('harper-2016', 814, [
	'The Roman denarius was nominally worth ~3.36 g of silver',
	'7 obols = 1 drachma',
	'4 drachmai = 1 tetradrachm',
	'1 tetradrachm = 1 denarius'
]);

/**
 * Daily wages for unskilled work in Roman Egypt, 75–174 CE (Harper's sheet of them, in obols a
 * day), as grams of silver at 0.12 g an obol, grouped as wheat is. His later wages are in wheat,
 * not silver; they are left out rather than turned back into silver through the wheat prices.
 */
export async function harperWages(): Promise<AncientAnchor[]> {
	const sheets = readSheets(await cached('harper-2016-egypt-prices.xlsx', HARPER_URL), 40);
	const sheet = sheets.find((s) => s[0]?.C === 'grams_silver_per_day');
	if (!sheet || sheet[0]?.B !== 'Amount_Value')
		throw new Error('Harper: no sheet of wages in obols a day');
	return quarterCenturies(
		// Only the rows he put into silver (to 174 CE) are in obols; later amounts are in other units.
		sheet
			.slice(1)
			.filter((r) => Number(r.C) > 0)
			.map((r) => [Number(r.A), Number(r.B) * OBOL_GRAMS]),
		(g) =>
			`A day’s wage for unskilled work in Roman Egypt, ${g.from}–${g.to} CE: the median of ${g.n === 1 ? 'one wage' : `${g.n} wages`}, ${(g.median / OBOL_GRAMS).toFixed(1)} obols, ${g.median.toFixed(2)} g of silver${g.n > 1 ? ` (from ${g.lo.toFixed(2)} to ${g.hi.toFixed(2)} g)` : ''}, from Harper’s database, at 0.12 g an obol. ${citeText(OBOL_CITE)} Egypt’s wages stand for the empire’s.`
	);
}

/**
 * A farm labourer's day in 301, from the Edict on Maximum Prices: 25 denarii with his keep, at
 * the Edict's 6,000 denarii a pound of silver. A ceiling, in cash beside meals, so rated D.
 */
const EDICT_WAGE_CITE = book('kropff-2016', 17, 'Farm labourer, with maintenance For a day 25');
const EDICT_SILVER_CITE = book('kropff-2016', 58, 'Refined silver of the first quality 1 lb 6.000');
function edictWage(): AncientAnchor {
	const grams = (25 * 328.9) / 6000;
	return {
		year: 301,
		span: 0,
		value: TROY_OUNCE / grams,
		tier: 'D',
		source: 'kropff-2016',
		note: `A farm labourer’s day in Diocletian’s Edict on Maximum Prices (301): 25 denarii with his keep, the most he could be paid. At 6,000 denarii a pound (328.9 g) of silver, ${grams.toFixed(2)} g of silver, besides his meals. ${citeText(EDICT_WAGE_CITE)} ${citeText(EDICT_SILVER_CITE)}`
	};
}

/** Today's day of unskilled work: eight hours at the US federal minimum wage. */
export const MIN_WAGE_CITE = wiki(
	'Minimum wage in the United States',
	'The federal minimum wage in the United States has been $7.25 per hour since July 2009'
);
const MIN_WAGE = 7.25;
const HOURS_A_DAY = 8;

/** A day's wage in dollars for each full year at $7.25 (2010 on), as days per dollar. */
export function wageRatios(through: number): BullionRatio[] {
	const day = MIN_WAGE * HOURS_A_DAY;
	return Array.from({ length: through - 2010 + 1 }, (_, i) => ({
		id: 'X-WAGE',
		to: 'USD',
		year: 2010 + i,
		ratio: 1 / day,
		source: 'wiki-us-min-wage',
		tier: 'B',
		note: `Eight hours at the US federal minimum wage, $${MIN_WAGE.toFixed(2)} an hour: $${day.toFixed(2)} a day. ${citeText(MIN_WAGE_CITE)}`
	}));
}

const DENARIUS = 'Denarius';
/** Estiot and Mairat's "Monetary system" in RIC V online: the coinage of 238–301. */
const ESTIOT = 'estiot-mairat-2012';

/** The denarius's start: its introduction shortly before 211 BCE. */
export const DENARIUS_CITE = wiki(DENARIUS, [
	'Rome overhauled its coinage shortly before 211 BC, and introduced the denarius',
	'From a purity of greater than 90% silver in the 1st century AD, the denarius fell to under 60% purity by 200 AD, and plummeted to 5% purity by 300 AD.'
]);

interface Standard {
	/** First and last year it held (astronomical: 211 BCE is −210). */
	years: [Year, Year];
	/** Grams of silver, with the range where the source gives one. */
	grams: number;
	low?: number;
	high?: number;
	tier: Tier;
	how: string;
	cites: Citation[];
	/** The source its silver content rests on (sources/index.ts). */
	source: string;
}

/** Wikipedia's weight for the denarius after Nero's reform of 64 CE: 3.24 to 3.4 g. */
const NERO_WEIGHT = wiki(DENARIUS, [
	'when it was reduced to 1⁄96 of a pound, or 3.4 grams',
	'Under the Roman Empire (after Nero) the denarius contained approximately 50 grains, 3.24 grams'
]);
const WEIGHT = [3.24, 3.4] as const;

/**
 * A standard after Nero's reform: the weight above, at a fineness Butcher and Ponting measured
 * (assays of the Rome mint's denarii, by reign). The silver is the range both allow.
 */
function assayed(
	years: [Year, Year],
	fineness: [number, number],
	tier: Tier,
	reign: string,
	quotes: { page: number; quote: string | string[] }[]
): Standard {
	const low = WEIGHT[0] * fineness[0];
	const high = WEIGHT[1] * fineness[1];
	const pct = (f: number) => `${Math.round(f * 100)}%`;
	const fine =
		fineness[0] === fineness[1] ? pct(fineness[0]) : `${pct(fineness[0])} to ${pct(fineness[1])}`;
	const grams = Math.sqrt(low * high);
	return {
		years,
		grams,
		low,
		high,
		tier,
		how: `${reign}: a coin of 3.24 to 3.4 g at ${fine} silver (assayed): ${low.toFixed(2)} to ${high.toFixed(2)} g of silver, taken as ${grams.toFixed(2)} g.`,
		cites: [NERO_WEIGHT, ...quotes.map((q) => book('butcher-ponting-2011', q.page, q.quote))],
		source: 'butcher-ponting-2011'
	};
}

const STANDARDS: Standard[] = [
	{
		years: [-210, -200],
		grams: 4.5,
		tier: 'B',
		how: 'The silver in a denarius as first struck, 4.5 g.',
		cites: [wiki(DENARIUS, 'The denarius contained an average of 4.5 grams of silver')],
		source: 'wiki-denarius'
	},
	{
		// 3.9 g at "greater than 90%" silver: between 3.5 and 3.9 g of it.
		years: [-199, 63],
		grams: 3.7,
		low: 3.5,
		high: 3.9,
		tier: 'C',
		how: 'A 3.9 g coin of more than 90% silver: between 3.5 and 3.9 g of silver, taken as 3.7 g.',
		cites: [
			wiki(DENARIUS, [
				'From about 200 BC its weight was 3.9 grams',
				'It remained at nearly this weight until the time of Nero',
				'From a purity of greater than 90% silver in the 1st century AD'
			])
		],
		source: 'wiki-denarius'
	},
	// Nero's reform to Trajan's, from assays: the fineness rose and fell with each reign.
	assayed([64, 68], [0.8, 0.9], 'C', 'Nero after his reform of 64', [
		{ page: 561, quote: 'lowering the fineness to about 80%' },
		{ page: 562, quote: 'was struck at a higher fineness of about 90%' }
	]),
	assayed([69, 81], [0.8, 0.8], 'B', 'Otho’s last issue to Domitian’s first year', [
		{
			page: 563,
			quote:
				'The denarius of Rome continued on this 80% standard under Vitellius and through the reign of Vespasian.'
		},
		{
			page: 566,
			quote:
				'The Rome denarii of Titus continue on a broadly 80% standard, and so do those of Domitian’s first year, until AD 82'
		}
	]),
	assayed([82, 84], [0.95, 1], 'C', 'Domitian, 82 to 84', [
		{ page: 566, quote: 'Then the fineness rises to that of pure silver bullion once again.' }
	]),
	assayed([85, 99], [0.9, 0.9], 'B', 'Domitian from 85, Nerva, and Trajan’s first years', [
		{
			page: 566,
			quote: [
				'During the period AD 85 - 86 the fineness was lowered to about 90%',
				'His successor Nerva also struck denarii at about 90% fine.',
				'Trajan issued denarii on the same standard for the first two years of his reign'
			]
		}
	]),
	assayed([100, 100], [0.8, 0.8], 'B', 'Trajan’s reform of 100', [
		{ page: 566, quote: 'but in AD 100 lowered the content back to 80% once again.' }
	]),
	{
		// "Under 60%" of 3.24 g: an upper bound only.
		years: [200, 200],
		grams: 1.9,
		tier: 'D',
		how: 'A 3.24 g coin of under 60% silver: at most 1.9 g of silver.',
		cites: [
			wiki(DENARIUS, [
				'Under the Roman Empire (after Nero) the denarius contained approximately 50 grains, 3.24 grams',
				'the denarius fell to under 60% purity by 200 AD'
			])
		],
		source: 'wiki-denarius'
	},
	// From Caracalla the denarius was counted in antoniniani of two denarii, then, as they lost
	// their silver, it became a unit of account; its worth in silver is then the Edict's.
	{
		years: [215, 215],
		grams: (5.11 * 0.5) / 2,
		tier: 'C',
		how: 'Caracalla’s antoninianus, tariffed at 2 denarii: 5.11 g of about 50% silver, so about 1.28 g of silver a denarius.',
		cites: [
			book('marussi-2022', 2, [
				'This coin has been valued at 2 denarii',
				'it was equal to 1 1 2 denarii in weight (5.11 g)',
				'the silver content dropped from about 50% to 42%'
			])
		],
		source: 'marussi-2022'
	},
	// The collapse and the reforms, from Estiot and Mairat's summary of the coinage: the
	// antoninianus at its tariff of 2 denarii, then Aurelian's coin, at 2 denarii and at market.
	{
		years: [238, 238],
		grams: 2.2 / 2,
		tier: 'C',
		how: 'The antoninianus, struck again from 238 and still worth 2 denarii, held about 2.2 g of silver: about 1.1 g a denarius.',
		cites: [
			doc(ESTIOT, [
				'which was temporarily abandoned before being reintroduced in 238',
				'but was worth 2 denarii',
				'In thirty years, the weight of silver in the antoninianus dropped from roughly 2.2 g to less than 0.1 g.'
			])
		],
		source: 'estiot-mairat-2012'
	},
	{
		// "Less than 0.1 g" a coin: an upper bound only.
		years: [268, 268],
		grams: 0.1 / 2,
		tier: 'D',
		how: 'By 268 the antoninianus held less than 0.1 g of silver: at most 0.05 g a denarius, at its tariff of 2.',
		cites: [
			doc(ESTIOT, [
				'Between 238 and 268, the antoninianus underwent a sharp depreciation',
				'In thirty years, the weight of silver in the antoninianus dropped from roughly 2.2 g to less than 0.1 g.'
			])
		],
		source: 'estiot-mairat-2012'
	},
	{
		years: [274, 274],
		grams: (4.03 * 0.05) / 2,
		tier: 'C',
		how: 'Aurelian’s reform (274): the aurelianus of 4.03 g at a guaranteed 5% silver, valued at 2 denarii: about 0.1 g of silver a denarius.',
		cites: [
			doc(ESTIOT, [
				'a theoretical weight of 4.03 g',
				'Its silver content was guaranteed at 5%',
				'which was valued at two denarii as under Caracalla'
			])
		],
		source: 'estiot-mairat-2012'
	},
	{
		years: [294, 294],
		grams: (4.03 * 0.05) / 4,
		tier: 'C',
		how: 'By 294 the aurelianus traded at 4 denarii, above its face value: about 0.05 g of silver a denarius.',
		cites: [
			doc(ESTIOT, [
				'the aurelianus was certainly traded by the public above its face value, to rapidly reach 4 denarii, its value in 294'
			])
		],
		source: 'estiot-mairat-2012'
	},
	{
		// The Edict on Maximum Prices, late 301: a Roman pound of 328.9 g for 6,000 denarii.
		years: [301, 301],
		grams: 328.9 / 6000,
		tier: 'B',
		how: 'The Edict on Maximum Prices (301) sets a pound of refined silver at 6,000 denarii; at 328.9 g a pound, 0.055 g of silver a denarius. The coins of the day were tariffed above their silver.',
		cites: [
			book('kropff-2016', 58, 'Refined silver of the first quality 1 lb 6.000'),
			wiki(
				'Ancient Roman units of measurement',
				'Modern estimates of the libra range from 322 to 329 g (11.4 to 11.6 oz) with 5076 grains or 328.9 g (11.60 oz) an accepted figure.'
			)
		],
		source: 'kropff-2016'
	}
];

/** A point of a series: denarii per troy ounce of silver, for build-history.ts to index. */
export interface AncientAnchor {
	year: Year;
	span: number;
	value: number;
	low?: number;
	high?: number;
	tier: Tier;
	source: string;
	note: string;
}

export interface AncientSeries {
	id: string;
	hub: 'XAG' | 'XAU';
	reach: number;
	anchors: AncientAnchor[];
}

const perOunce = (grams: number) => TROY_OUNCE / grams;

/** The denarius's, wheat's and wages' ancient points (the last two from Harper's sheets). */
export async function ancientSeries(): Promise<AncientSeries[]> {
	const late = await harperGoldDenarius();
	return [
		...ANCIENT_FX.map((s) =>
			s.id === 'X-DENARIUS' ? { ...s, anchors: anchorsOf([...STANDARDS, ...late]) } : s
		),
		{
			id: 'X-WHEAT',
			hub: 'XAG',
			reach: REACH,
			anchors: [...(await harperWheat()), ...(await englishWheat())]
		},
		{ id: 'X-WAGE', hub: 'XAG', reach: REACH, anchors: [...(await harperWages()), edictWage()] }
	];
}

/**
 * Egypt's accounts after 301 count in talents of 6,000 drachmas, and a denarius was a
 * tetradrachm, four drachmas: a talent is 1,500 denarii.
 */
const TALENT_CITES = [
	wiki('Talent (measurement)', 'An Attic talent was the equivalent of 60 minae or 6,000 drachmae.'),
	wiki('Tetradrachm', 'It was nominally equivalent to four drachmae.'),
	doc(ESTIOT, '(1 tetradrachm = 1 denarius)')
];
const DRACHMAS_PER_DENARIUS = 4;
/** The Roman pound, as the Edict's silver is weighed (328.9 g). */
const ROMAN_POUND = 328.9;
/** Papyri Harper's sheet holds that the earlier points already cover, or that it misreads. */
const GOLD_SKIP = new Set(['Price Edict', 'P. Panop. Beatty 2.216', 'P. Oxy. 48.3429']);

/** Gold's worth in silver in `year`: 12 in 301, 14.4 from 350, and between them geometrically. */
const goldInSilver = (year: Year) => {
	const [a, b] = GOLD_IN_SILVER;
	if (year >= b!.years[0]) return b!.ratio;
	const t = (year - a!.years[0]) / (b!.years[0] - a!.years[0]);
	return a!.ratio * (b!.ratio / a!.ratio) ** Math.max(0, t);
};

/**
 * The denarius after 301, a unit of account, from the price of gold in Egypt's papyri (Bagnall's,
 * in Harper's database: sheet "Silver prices 4C", drachmas a pound of gold, Harper's talents
 * times 6,000). Each year's papyri are one point, at their geometric mean, with their range. As
 * a denarius's worth in silver: a pound of gold, at gold's worth in silver that year, for so many
 * denarii. Rated D: prices from a few papyri, and gold in silver estimated between 301 and 350.
 */
async function harperGoldDenarius(): Promise<Standard[]> {
	const sheets = readSheets(await cached('harper-2016-egypt-prices.xlsx', HARPER_URL), 40);
	const sheet = sheets.find((s) => s[0]?.C === 'Denarii_per_pound_gold');
	if (!sheet) throw new Error("Harper's database: no sheet of gold prices in talents");
	const byYear = new Map<Year, { papyrus: string; text: string; drachmas: number }[]>();
	for (const r of sheet.slice(1)) {
		const year = Math.floor(Number(r.A));
		const drachmas = Number(r.D);
		if (!r.B || !(year > 301) || !(drachmas > 0) || GOLD_SKIP.has(String(r.B).trim())) continue;
		const list = byYear.get(year) ?? [];
		list.push({ papyrus: String(r.B).trim(), text: String(r.C).trim(), drachmas });
		byYear.set(year, list);
	}
	if (byYear.size < 15)
		throw new Error(`Harper's gold prices: only ${byYear.size} years after 301`);
	const silver = (year: Year, drachmas: number) =>
		(ROMAN_POUND * goldInSilver(year)) / (drachmas / DRACHMAS_PER_DENARIUS);
	return [...byYear].map(([year, ps]) => {
		const each = ps.map((p) => silver(year, p.drachmas));
		const grams = Math.exp(each.reduce((a, g) => a + Math.log(g), 0) / each.length);
		const ratio = goldInSilver(year);
		const denarii = (ROMAN_POUND / grams) * ratio;
		return {
			years: [year, year],
			grams,
			...(ps.length > 1 ? { low: Math.min(...each), high: Math.max(...each) } : {}),
			tier: 'D',
			how: `In ${year}, a pound of gold cost ${ps.map((p) => `${p.text} (${p.papyrus})`).join('; ')} in Egypt: about ${Math.round(denarii).toLocaleString('en-US')} denarii at 1,500 to the talent. At gold ${ratio.toFixed(1)} times silver, ${grams < 0.001 ? grams.toExponential(2) : grams.toPrecision(2)} g of silver a denarius (Harper’s database, from Bagnall).`,
			cites: TALENT_CITES,
			source: 'harper-2016'
		} satisfies Standard;
	});
}

/** A coin's standards as points: coins per troy ounce of its metal. */
const anchorsOf = (standards: Standard[]): AncientAnchor[] =>
	standards.map((s) => {
		const [from, to] = s.years;
		return {
			// The middle of its years, holding for half of them either side.
			year: Math.floor((from + to) / 2),
			span: Math.ceil((to - from) / 2),
			value: perOunce(s.grams),
			// More metal in a coin is fewer coins to the ounce.
			...(s.low !== undefined && s.high !== undefined
				? { low: perOunce(s.high), high: perOunce(s.low) }
				: {}),
			tier: s.tier,
			source: s.source,
			note: `${s.how} ${s.cites.map(citeText).join(' ')}`
		};
	});

const SOLIDUS = 'Solidus (coin)';

/** The solidus's span: Constantine's of c. 312 to Alexios I's reform of 1092. */
export const SOLIDUS_CITE = wiki(SOLIDUS, [
	'reintroduced for mass circulation by Constantine the Great in c. AD 312',
	'The nomisma was finally abolished by Alexios I Komnenos in 1092'
]);

/** The solidus's weight, and a fineness in carats (of 24) from the 11th century's debasement. */
const SOLIDUS_GRAMS = 4.5;
function debased(years: [Year, Year], carats: number, reign: string, quote: string): Standard {
	const grams = (SOLIDUS_GRAMS * carats) / 24;
	return {
		years,
		grams,
		tier: 'C',
		how: `${reign}: a coin of 4.5 g at about ${carats} carats (${Math.round((carats / 24) * 100)}% gold): ${grams.toFixed(2)} g of gold.`,
		cites: [
			wiki(SOLIDUS, [
				'the histamenon nomisma maintained the traditional weight of 4.5 grams',
				quote
			])
		],
		source: 'wiki-solidus'
	};
}

/**
 * The solidus by its gold: 72 to the Roman pound, about 4.5 g (Wikipedia; Harper's 4.51 g),
 * until Michael IV began debasing it in 1034; then each reign's carats. None for 1081–1092,
 * where the source gives only "0 to 8 carats".
 */
const SOLIDUS_STANDARDS: Standard[] = [
	{
		years: [312, 1033],
		grams: 4.48,
		low: 4.45,
		high: 4.51,
		tier: 'B',
		how: 'Struck at 72 to the Roman pound of gold: about 4.45 to 4.51 g of gold, taken as 4.48 g.',
		cites: [
			wiki(SOLIDUS, [
				'its weight of about 4.45 grams remained relatively constant for seven centuries',
				"Constantine's solidus was struck at a rate of 72 to a Roman pound (of about 326.6 g) of gold",
				'he began the slow process of debasing both the tetarteron nomisma and the histamenon nomisma'
			]),
			book(
				'harper-2016',
				814,
				'From Constantine onward, the solidus weighed 1/72 of a Roman pound = 24 carats = 1 solidus ~4.51g of gold'
			)
		],
		source: 'wiki-solidus'
	},
	debased(
		[1042, 1055],
		21,
		'Constantine IX',
		'about 21 carats (87.5% pure) during the reign of Constantine IX Monomachos (1042–1055)'
	),
	debased(
		[1059, 1067],
		18,
		'Constantine X',
		'18 carats (75%) under Constantine X Doukas (1059–1067)'
	),
	debased(
		[1068, 1071],
		16,
		'Romanos IV',
		'16 carats (66.7%) under Romanos IV Diogenes (1068–1071)'
	),
	debased(
		[1072, 1078],
		14,
		'Michael VII',
		"The coin's purity reached 14 carats (58%) under Michael VII Doukas (1071–1078)"
	),
	debased(
		[1079, 1081],
		8,
		'Nikephoros III',
		'8 carats (33%) under Nikephoros III Botaneiates (1078–1081)'
	)
];

/**
 * Gold in silver in antiquity, so gold coins (the solidus) meet wheat and wages, which are in
 * silver: 1:12 in Diocletian's Edict of 301, and 1:14.4 from about 350, the ratio Harper's wheat
 * prices in gold were turned into silver with. As ounces of gold per ounce of silver.
 */
const GOLD_IN_SILVER: { years: [Year, Year]; ratio: number; source: string; cite: Citation }[] = [
	{
		years: [301, 301],
		ratio: 12,
		source: 'wiki-siliqua',
		cite: wiki(
			'Siliqua',
			"gold was worth about 12 times as much as silver in ancient Rome (in Diocletian's Edict on Maximum Prices of 301)"
		)
	},
	{
		years: [350, 650],
		ratio: 14.4,
		source: 'harper-2016',
		cite: book(
			'harper-2016',
			819,
			'The gold:silver value ratio in late antiquity, from ~AD 350 on, is accepted to be 1:14.4'
		)
	}
];

export const ANCIENT_FX: AncientSeries[] = [
	{ id: 'X-DENARIUS', hub: 'XAG', reach: REACH, anchors: anchorsOf(STANDARDS) },
	{ id: 'X-SOLIDUS', hub: 'XAU', reach: REACH, anchors: anchorsOf(SOLIDUS_STANDARDS) },
	{
		id: 'XAU',
		hub: 'XAG',
		reach: REACH,
		anchors: GOLD_IN_SILVER.map((g) => ({
			year: Math.floor((g.years[0] + g.years[1]) / 2),
			span: Math.ceil((g.years[1] - g.years[0]) / 2),
			value: 1 / g.ratio,
			tier: 'C',
			source: g.source,
			note: `Gold at ${g.ratio} times its weight in silver, ${g.years[0] === g.years[1] ? g.years[0] : `${g.years[0]}–${g.years[1]}`} CE. ${citeText(g.cite)}`
		}))
	}
];

export const ANCIENT_CITES = [
	{ label: 'ANCIENT X-DENARIUS', cite: DENARIUS_CITE },
	{ label: 'ANCIENT X-SOLIDUS', cite: SOLIDUS_CITE },
	{ label: 'ANCIENT X-WHEAT (kg a hectolitre)', cite: BUSHEL_CITE },
	{ label: 'ANCIENT X-WAGE (US minimum wage)', cite: MIN_WAGE_CITE },
	{ label: 'ANCIENT X-WAGE (an obol in silver)', cite: OBOL_CITE },
	...STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-DENARIUS ${s.years.join('–')}`, cite }))
	),
	...SOLIDUS_STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-SOLIDUS ${s.years.join('–')}`, cite }))
	),
	...GOLD_IN_SILVER.map((g) => ({
		label: `ANCIENT XAU in XAG ${g.years.join('–')}`,
		cite: g.cite
	})),
	...TALENT_CITES.map((cite) => ({ label: 'ANCIENT X-DENARIUS after 301 (a talent)', cite })),
	{ label: 'ANCIENT X-WAGE 301 (the Edict)', cite: EDICT_WAGE_CITE }
];
