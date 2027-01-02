/** The words the app's results, notes and sources use: the glossary, and finding them in a text. */
import { NUMBER_NAMES, powerOfTen } from './number-names.js';

export interface Term {
	id: string;
	term: string;
	meaning: string;
	/** How it is written in running text, for linking it; without these it isn't. */
	words?: RegExp;
}

/** In alphabetical order. */
export const TERMS: readonly Term[] = [
	{
		id: 'chained',
		term: 'Chained',
		words: /chained/,
		meaning:
			'Two price indices joined into one by scaling one of them to match the other in a year both cover.'
	},
	{
		id: 'changeover',
		term: 'Changeover',
		words: /changeovers?/,
		meaning:
			'When one currency replaced another at a fixed ratio, as the euro replaced the Deutsche Mark at 1.95583 marks to the euro.'
	},
	{
		id: 'convert-then-inflate',
		term: 'Convert, then inflate',
		words: /convert, then inflate/,
		meaning:
			'Exchange the amount at the source year’s rate, then follow prices in the target currency’s economy.'
	},
	{
		id: 'cross-rate',
		term: 'Cross rate',
		words: /cross rates?/,
		meaning:
			'A rate between two currencies worked out from what each was worth in a third, here the US dollar.'
	},
	{
		id: 'fixed-rate',
		term: 'Fixed rate (peg)',
		words: /fixed rates?|pegs?|pegged/,
		meaning:
			'An exchange rate a government or central bank holds at a set value against another currency or gold. It can be reset.'
	},
	{
		id: 'high-inflation',
		term: 'High inflation',
		words: /high inflation|hyperinflations?/,
		meaning:
			'Prices rising so fast that a yearly average says little about any one day. Where there is data, you can choose a month, and sometimes a day.'
	},
	{
		id: 'inflate',
		term: 'Inflate, deflate',
		words: /inflated?|deflated?/,
		meaning:
			'Restate an amount at another year’s prices, so that it buys about the same: inflate where prices are higher, deflate where they are lower.'
	},
	{
		id: 'inflate-then-convert',
		term: 'Inflate, then convert',
		words: /inflate, then convert/,
		meaning:
			'Follow prices in the source currency’s economy to the target year, then exchange at that year’s rate.'
	},
	{
		id: 'interpolated',
		term: 'Interpolated',
		words: /interpolated/,
		meaning: 'Filled in between the known values on either side of a gap.'
	},
	{
		id: 'number-names',
		term: 'Number names',
		meaning: `A way to write very large and small amounts, chosen in the settings: ${NUMBER_NAMES.map((n) => `${n.abbr} is a ${n.name} (${powerOfTen(n.power)})`).join(', ')}. Together they multiply, so QaQa is a quadrillion quadrillion (${powerOfTen(30)}). With “th” they divide: 0.5 Bth is half a billionth.`
	},
	{
		id: 'official-rate',
		term: 'Official rate',
		words: /official (?:exchange )?rates?/,
		meaning:
			'The exchange rate set or published by the authorities. Under exchange controls, few people may have been able to buy at it.'
	},
	{
		id: 'par-value',
		term: 'Par value',
		words: /par values?/,
		meaning:
			'A currency’s declared value in gold or US dollars, as members agreed with the IMF from 1946 until the 1970s.'
	},
	{
		id: 'parallel-market',
		term: 'Parallel-market rate',
		words: /parallel[- ]markets?(?: rates?)?|black[- ]markets?(?: rates?)?/,
		meaning:
			'What people paid for foreign money outside official channels, also called the black-market rate. It can be many times the official one.'
	},
	{
		id: 'pinned-year',
		term: 'Pinned year',
		words: /pinned years?/,
		meaning: 'The year you set for one side of a conversion. A side without one means today.'
	},
	{
		id: 'price-index',
		term: 'Price index',
		words: /(?:consumer )?price (?:index|indices|indexes)/,
		meaning:
			'A measure of how the general level of prices changes over time. Most here are consumer price indices (CPI), which follow what households buy.'
	},
	{
		id: 'redenomination',
		term: 'Redenomination',
		words: /redenominations?|redenominated?/,
		meaning:
			'A changeover to a new unit of the same country’s money, usually to drop zeros: 1,000,000 old Turkish lira became 1 new lira in 2005.'
	},
	{
		id: 'sub-unit',
		term: 'Sub-unit',
		words: /sub-units?/,
		meaning:
			'A smaller unit a currency divides into, such as cents. Not always a hundredth: until 1971 a pound was 20 shillings of 12 pence.'
	},
	{
		id: 'through-british-prices',
		term: 'Through British prices',
		words: /through British prices/,
		meaning:
			'Exchange the amount into pounds, follow English and then British prices to the target year, then exchange the pounds at that year’s rate. Used only for money before 1915, when nothing nearer can be followed. Before England’s index begins in 1209, wheat carries the amount to about 1270, or barley where no wheat price survives.'
	},
	{
		id: 'through-us-prices',
		term: 'Through US prices',
		words: /through US prices/,
		meaning:
			'Exchange the amount into US dollars at the source year’s rate, follow US prices to the target year, then exchange the dollars at that year’s rate. Used only when neither currency’s own prices can be followed.'
	},
	{
		id: 'unit-of-account',
		term: 'Unit of account',
		words: /units? of account/,
		meaning:
			'Money used for reckoning prices and debts, with few or no coins or notes of its own, such as the ECU before the euro.'
	}
];

export const anchorOf = (id: string) => `glossary-${id}`;

const LINKED = TERMS.filter((t) => t.words);
const ANY = new RegExp(
	`(?<![\\p{L}\\p{N}-])(?:${LINKED.map((t) => `(${t.words!.source})`).join('|')})(?![\\p{L}\\p{N}-])`,
	'giu'
);

/** `text` in parts, each term's first mention apart; `seen` carries over to the text's next piece. */
export function splitTerms(
	text: string,
	seen = new Set<string>()
): { text: string; term?: Term }[] {
	const out: { text: string; term?: Term }[] = [];
	let done = 0;
	for (const m of text.matchAll(ANY)) {
		const term = LINKED[m.slice(1).findIndex((x) => x !== undefined)]!;
		if (seen.has(term.id)) continue;
		seen.add(term.id);
		if (m.index > done) out.push({ text: text.slice(done, m.index) });
		out.push({ text: m[0], term });
		done = m.index + m[0].length;
	}
	if (done < text.length) out.push({ text: text.slice(done) });
	return out;
}
