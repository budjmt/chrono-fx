/**
 * Rice and silk, which were money where there were no coins, or too few (R-166; the user, 2026-12-26).
 * Rice has the world price from 1960; silk, the bolt that Tang China counted beside its coins. The
 * evidence is in docs/research/m0-data-sources.md, "Rice and silk".
 */
import type { Currency, Year } from '../../../src/lib/domain/types.js';
import { citeText, read, wiki } from '../cite.js';
import { pinkSheetYearly, type BullionRatio } from './bullion.js';
import type { Point } from './trade-units.js';

export const RICE_AND_SILK: Currency[] = [
	{
		id: 'X-XRI',
		name: 'Rice (hectolitre)',
		aliases: ['rice', 'hectolitre', 'koku', '石', '米', 'rice money'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a bowl of it (the user, 2026-12-27), as the sheaf is wheat's and barley's.
		symbol: '🍚',
		symbolSource: 'emoji',
		kind: 'other'
		// No article: Wikipedia's is about the crop, not its use as money.
	},
	{
		id: 'X-XSK',
		name: 'Silk (bolt)',
		aliases: ['silk', 'bolt of silk', 'pi', '匹', '疋', '絹', 'juan', 'hiki', 'silk money', 'Tang'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From Wei's edict of 221, by which grain and silk took the place of coins, to the middle of the
		// twelfth century in Japan, when land was last priced in it.
		validFrom: 221,
		validTo: 1149,
		kind: 'other'
	}
];

/** A koku, 180.39 litres, of brown rice weighs about 150 kg: 83.15 kg a hectolitre. */
export const KOKU_CITE = wiki('Koku', ['180.39 litres', 'weighs about 150 kilograms (330 lb)']);
export const RICE_KG_PER_HECTOLITRE = (150 / 180.39) * 100;

/** Rice in dollars from 1960: the World Bank's Thai rice, 5% broken, a year's average. B: the weight is brown rice's. */
export async function riceRatios(): Promise<BullionRatio[]> {
	const out: BullionRatio[] = [];
	for (const [year, perTonne] of await pinkSheetYearly('Rice, Thai 5% '))
		out.push({
			id: 'X-XRI',
			to: 'USD',
			year,
			ratio: 1 / ((perTonne * RICE_KG_PER_HECTOLITRE) / 1000),
			source: 'wb-cmo',
			tier: 'B',
			note: `Rice, the average of the year’s monthly prices by the tonne (World Bank: Thai white rice, 5% broken, at Bangkok), at about ${RICE_KG_PER_HECTOLITRE.toFixed(0)} kg a hectolitre. ${citeText(KOKU_CITE)}`
		});
	return out;
}

export const TAN = (page: string, quote: string | string[]) =>
	read(
		`Tan Mei Ah (2017). Monetary Policy as Key to State Authority and Income in Tang China. Journal of Chinese Studies 64, ${page}`,
		'https://www.cuhk.edu.hk/ics/journal/articles/v64p035.pdf',
		quote
	);
/** On silk paid for the Uighurs' horses, with its poems and letters in translation. */
export const TAN_HORSES = (page: number | string, quote: string | string[]) =>
	read(
		`Tan Mei Ah (2013). Exonerating the Horse Trade for the Shortage of Silk: Yuan Zhen’s “Yin Mountain Route”. Journal of Chinese Studies 57, p. ${page}`,
		'https://www.cuhk.edu.hk/ics/journal/articles/v57p049.pdf',
		quote
	);
/** `page` is a range, '155–160', for passages shown as one quotation: only the first's citation shows. */
export const HANSEN_WANG = (page: number | string, quote: string | string[]) =>
	read(
		`Hansen, V. and Wang, H. (2013). Introduction. Journal of the Royal Asiatic Society 23 (2), ${typeof page === 'string' ? 'pp.' : 'p.'} ${page}`,
		'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf',
		quote
	);
/** Bolts to the coin, from the coins for one; a range of prices gives the bounds the other way round. */
const coins = (perBolt: number, range?: [number, number]) => ({
	value: 1 / perBolt,
	...(range ? { low: 1 / range[1], high: 1 / range[0] } : {})
});
const tan = (
	year: Year,
	perBolt: number,
	how: string,
	quote: string,
	range?: [number, number]
): Point => ({
	years: [year, year],
	...coins(perBolt, range),
	tier: 'D',
	source: 'tan-2017',
	how: `${perBolt.toLocaleString('en-GB')} coins a bolt of plain silk. ${how}`,
	cites: [TAN('note 167, pp. 94–95', quote)]
});
/** Years without a price have no value: it rose twentyfold and fell again within a century. */
export const SILK: Point[] = [
	tan(725, 210, 'An official price, by Du You.', '210 in the year 725'),
	tan(728, 550, 'By the Tang huiyao, which has it differ by region.', 'conversion rate to 550'),
	{
		years: [731, 732],
		...coins(300),
		tier: 'D',
		source: 'hansen-wang-2013',
		how: '300 coins a bolt of degummed silk, in the ledgers of 731–732 from a tomb at Turfan.',
		cites: [HANSEN_WANG(160, 'the exchange rate was 300 coins per bolt')]
	},
	tan(744, 200, 'By the New History of the Tang.', '200 in the year 744'),
	tan(
		745,
		460,
		'What an army official’s salary was reckoned at in the west, in a manuscript from Dunhuang.',
		'460 in the year 745'
	),
	tan(773, 4000, 'By the New History of the Tang.', '4,000 in the year 773'),
	tan(
		780,
		3300,
		'When the Two-Tax reform began: 3,200 to 3,300 by Lu Zhi, 3,000 by Han Yu, and up to 4,000.',
		'3,300 in the year 780',
		[3000, 4000]
	),
	tan(
		794,
		1600,
		'1,500 to 1,600, as Lu Zhi wrote that year.',
		'1,500 to 1,600 copper cash',
		[1500, 1600]
	),
	tan(
		820,
		800,
		'The market’s price, by Li Ao; the official one was 1,250.',
		'800 market rate in the year 820',
		[800, 1250]
	),
	tan(822, 800, 'By Han Yu.', 'to 800 in the year 822'),
	tan(838, 667, 'By the Japanese monk Ennin, in his diary.', '667 in the year 838')
];
