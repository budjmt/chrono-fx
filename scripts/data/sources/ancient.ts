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
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, wiki, type Citation } from '../cite.js';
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
		validTo: 300,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Denarius'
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
	const groups = new Map<number, number[]>();
	for (const row of sheet.slice(1)) {
		const [year, grams] = [Number(row.A), Number(row.B)];
		if (!Number.isFinite(year) || !(grams > 0)) continue;
		const g = Math.floor(year / WHEAT_BIN) * WHEAT_BIN;
		groups.set(g, [...(groups.get(g) ?? []), grams]);
	}
	return [...groups]
		.sort(([a], [b]) => a - b)
		.map(([from, prices]) => {
			prices.sort((a, b) => a - b);
			const median = prices[Math.floor(prices.length / 2)]!;
			const [lo, hi] = [prices[0]!, prices.at(-1)!];
			const to = from + WHEAT_BIN - 1;
			const n = prices.length;
			return {
				year: from + Math.floor(WHEAT_BIN / 2),
				span: Math.floor(WHEAT_BIN / 2),
				value: TROY_OUNCE / median,
				...(n > 1 ? { low: TROY_OUNCE / hi, high: TROY_OUNCE / lo } : {}),
				tier: n >= WHEAT_FEW ? 'C' : 'D',
				source: 'harper-2016',
				note: `Wheat in Roman Egypt, ${from}–${to} CE: the median of ${n === 1 ? 'one price' : `${n} prices`}, ${median.toFixed(1)} g of silver a hectolitre${n > 1 ? ` (from ${lo.toFixed(1)} to ${hi.toFixed(1)} g)` : ''}, from Harper’s database. Egypt’s prices stand for the empire’s.`
			};
		});
}

const DENARIUS = 'Denarius';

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
	{
		years: [300, 300],
		grams: 0.15,
		tier: 'C',
		how: 'A 3 g coin of 5% silver: 0.15 g of silver.',
		cites: [
			wiki(DENARIUS, [
				'Later Roman emperors also reduced its weight to 3 grams in the late 3rd century.',
				'plummeted to 5% purity by 300 AD'
			])
		],
		source: 'wiki-denarius'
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

/** The denarius and wheat's ancient points (wheat's from Harper's sheet, read when the data is built). */
export async function ancientSeries(): Promise<AncientSeries[]> {
	return [...ANCIENT_FX, { id: 'X-WHEAT', hub: 'XAG', reach: REACH, anchors: await harperWheat() }];
}

export const ANCIENT_FX: AncientSeries[] = [
	{
		id: 'X-DENARIUS',
		hub: 'XAG',
		reach: REACH,
		anchors: STANDARDS.map((s) => {
			const [from, to] = s.years;
			return {
				// The middle of its years, holding for half of them either side.
				year: Math.floor((from + to) / 2),
				span: Math.ceil((to - from) / 2),
				value: perOunce(s.grams),
				// More silver in a coin is fewer coins to the ounce.
				...(s.low !== undefined && s.high !== undefined
					? { low: perOunce(s.high), high: perOunce(s.low) }
					: {}),
				tier: s.tier,
				source: s.source,
				note: `${s.how} ${s.cites.map(citeText).join(' ')}`
			};
		})
	}
];

export const ANCIENT_CITES = [
	{ label: 'ANCIENT X-DENARIUS', cite: DENARIUS_CITE },
	{ label: 'ANCIENT X-WHEAT (kg a hectolitre)', cite: BUSHEL_CITE },
	...STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-DENARIUS ${s.years.join('–')}`, cite }))
	)
];
