/**
 * Cattle as a measure of worth in four more places (R-181; agreed by the user on 2026-12-31): Rome, Wales,
 * Scotland and Iceland, beside the ox of early Greece (`X-XOX`) and the milch cow of Ireland (`X-IEB`).
 *
 * Each is a currency of its own, as its law set its own value: a cow was an ounce of silver in Ireland,
 * three in Wales, three ores in Scotland and 120 ells of cloth in Iceland. One for all would have no value.
 * What they share is the animal, so each is tied, one to one, to the good "cattle" (`X-XCT`), for the method
 * "in cattle" (SAME_ANIMAL, read by livestock.ts). That works in years with no value in metal too.
 *
 * The evidence, and what was left out, are in docs/research/m0-data-sources.md, "Cattle as money".
 */
import type { Currency, CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, doc, read, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

const cow = {
	// No sign of its own: a cow (Noto Emoji; drawn by the app's font).
	symbol: '🐄',
	symbolSource: 'emoji',
	minorUnits: 0,
	issuers: [],
	region: 'europe',
	kind: 'national',
	metal: 'XAG'
} as const satisfies Partial<Currency>;

export const CATTLE_MONEY: Currency[] = [
	{
		...cow,
		id: 'X-XRB', // bos
		name: 'Ox (early Rome)',
		symbol: '🐂',
		issuers: [],
		aliases: ['ox', 'oxen', 'bos', 'boves', 'cattle', 'pecus', 'pecunia', 'Roman Republic'],
		// From the Aternian law, which priced the cattle of fines, to the Julian-Papirian, which had them paid in bronze
		validFrom: -453,
		validTo: -429
	},
	{
		...cow,
		id: 'X-GBB', // buwch
		name: 'Cow (Wales)',
		issuers: [],
		aliases: ['cow', 'kine', 'buwch', 'cattle', 'galanas', 'Wales', 'Hywel Dda', 'Welsh law'],
		// From Hywel Dda's laws, by tradition of about 945, to the Statute of Rhuddlan
		validFrom: 945,
		validTo: 1284
	},
	{
		...cow,
		id: 'X-GBK', // ky, kine
		name: 'Cow (Scotland)',
		issuers: [],
		aliases: ['cow', 'ky', 'kine', 'cattle', 'cro', 'Scotland', 'Brets and Scots'],
		// The laws of the Brets and Scots, usually put under David I (from 1124), and banned by Edward I in 1305
		validFrom: 1124,
		validTo: 1304
	},
	{
		...cow,
		id: 'X-ISG', // kúgildi
		name: 'Cow-value (Iceland)',
		issuers: [],
		aliases: ['kúgildi', 'kugildi', 'kvígildi', 'cow', 'cow value', 'cattle', 'Iceland'],
		// From a church charter of 1186 to the 15th century; leases counted in it later still
		validFrom: 1186,
		validTo: 1500
	}
];

const THAYER = 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts';
const GELLIUS = read(
	'Aulus Gellius, Attic Nights 11.1.2 (Loeb Classical Library, vol. II, 1927; LacusCurtius)',
	`${THAYER}/Gellius/11*.html`,
	[
		'consisting of two sheep and thirty oxen each day',
		'oxen and sheep were brought, now of small, again of greater value',
		'Therefore later, by the Aternian law, the value of a sheep was fixed at ten pieces of brass, of the cattle at a hundred apiece.'
	]
);
const FRANK = read(
	'Frank, T. (1923). A History of Rome. New York: Henry Holt, ch. V (LacusCurtius)',
	`${THAYER}/secondary/FRAAHR/5*.html`,
	[
		'An average ox was considered worth 100 bronze asses, and a head of sheep 10 asses.',
		'A pound of silver was considered worth about 120 pounds of bronze'
	]
);
const SEEBOHM = (quote: string) =>
	read(
		'Seebohm, F. (1902). Tribal Custom in Anglo-Saxon Law. London: Longmans, Green',
		'https://www.gutenberg.org/ebooks/56145',
		quote
	);
const WELSH_LAW = (quote: string) =>
	read(
		'The Laws of Howel the Good, from Harleian MS 4353, about 1285, in Welsh Medieval Law, translated by A. W. Wade-Evans (1909)',
		'https://www.maryjones.us/ctexts/laws_hywel_dda.html',
		quote
	);
const GALANAS = WELSH_LAW(
	'The galanas of each of them is paid with six kine and six score kine with three augmentations.'
);
const WELSH_COW = WELSH_LAW(
	'two pence for the season and four legal pence for the second calf bearing, and so it is three score pence in value'
);
const WELSH_POUNDS = SEEBOHM(
	'The galanas of the uchelwr or breyr being 120 cows, and the cow being reckoned at three scores or ounces of silver, the galanas would equal 360 scores or ounces, or thirty pounds of silver.'
);
const CRO = read(
	'Leges inter Brettos et Scottos, in Seebohm, F. (1902). Tribal Custom in Anglo-Saxon Law. London: Longmans, Green',
	'https://www.gutenberg.org/ebooks/56145',
	'Cro le rei descoce est · mile vaches · u · treis mil ores · e fet a sauer treis ores · a la vache.'
);
const INNES = read(
	'Scotland in the Middle Ages, ch. VI, “Vestiges of Ancient Law” (Electric Scotland)',
	'https://electricscotland.com/history/middleages/chapter6.htm',
	"The estimation, or appraising as we should say in vulgar parlance, of the king of Scots, was a thousand cows, or three thousand of the coin called ores, each of which was equal to sixteen pennies. The king's son, or an earl, was estimated at seven score cows and ten. An earl's son, or a thane, at a hundred cows."
);
const KUGILDI = read(
	'Love, J. and others (2020). A Lexicon of Medieval Nordic Law. Cambridge: Open Book Publishers, appendix D1 (CC BY 4.0)',
	'https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml',
	'120 alnar, which was the value of one cow (1 kúgildi), the equivalent of 1 hundrað'
);
const SIGURDSON = read(
	'Sigurdson, E. (2011). The Church in Fourteenth-Century Iceland (thesis, University of Leeds), table 1 and the text beside it',
	'https://etheses.whiterose.ac.uk/id/eprint/2610/1/Erika_Sigurdson_Thesis_2011.pdf',
	[
		'The two most commonly used units of currency were the hundred (hundráð) which represented 120 ells of vaðmál, or homespun woollen cloth, and the kúgildi, the value of a cow.',
		'in the fourteenth century these two units were equal'
	]
);

/** All that a page's note rests on, and what the page quotes: the passages that say most. */
export const CATTLE_MONEY_QUOTES: Record<CurrencyId, Citation[]> = {
	'X-XRB': [GELLIUS, FRANK],
	'X-GBB': [GALANAS, WELSH_COW, WELSH_POUNDS],
	'X-GBK': [CRO, INNES],
	'X-ISG': [SIGURDSON, KUGILDI]
};
export const CATTLE_MONEY_PASSAGES: Record<CurrencyId, Citation[]> = {
	'X-XRB': [GELLIUS, FRANK],
	'X-GBB': [
		read(GALANAS.citation, GALANAS.url!, [GALANAS.quote as string, WELSH_COW.quote as string]),
		WELSH_POUNDS
	],
	'X-GBK': [INNES],
	'X-ISG': [SIGURDSON]
};

interface Value {
	years: [Year, Year];
	/** What one animal was worth, in `hub`. */
	each: number;
	low?: number;
	high?: number;
	hub?: CurrencyId;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
}

/** Grams in a Roman pound, and the bronze that a pound of silver bought. */
const ROMAN_POUND = 322.8;
const BRONZE_TO_SILVER = 120;
const OX_OF_ROME = (100 * ROMAN_POUND) / BRONZE_TO_SILVER;

const WALES =
	'A cow in Welsh law: three score pence, a quarter of a pound of silver. The law sets it, in a manuscript of about 1285, and tradition gives the laws to Hywel Dda, who died about 950.';
const SCOTLAND =
	'A cow in the laws of the Brets and Scots: 3 ores, of 16 pennies each, so 48 pence or a fifth of a pound (derived). The laws are usually put under David I, from 1124, and Edward I banned them in 1305. A sum set by law, not a price.';
const VALUES: Record<CurrencyId, Value[]> = {
	'X-XRB': [
		{
			years: [-453, -429],
			each: OX_OF_ROME / TROY_OUNCE,
			hub: 'XAG',
			tier: 'E',
			source: 'gellius-frank',
			how: `An ox for a fine at Rome, 454–430 BCE: 100 pounds of bronze, ${OX_OF_ROME.toFixed(0)} g of silver at 120 to 1 (derived). Gellius wrote six centuries later. The pound of 322.8 g and the rate for bronze are those of later centuries.`,
			cites: [GELLIUS, FRANK]
		}
	],
	'X-GBB': [
		{
			years: [945, 1208],
			each: 60,
			hub: 'X-XEP',
			tier: 'D',
			source: 'welsh-law',
			how: `${WALES} In English pennies of the time.`,
			cites: [WELSH_COW, WELSH_POUNDS]
		},
		{
			years: [1209, 1284],
			each: 0.25,
			hub: 'GBP',
			tier: 'D',
			source: 'welsh-law',
			how: `${WALES} In sterling.`,
			cites: [WELSH_COW, WELSH_POUNDS]
		}
	],
	'X-GBK': [
		{
			years: [1124, 1208],
			each: 48,
			hub: 'X-XEP',
			tier: 'D',
			source: 'brets-and-scots',
			how: `${SCOTLAND} In English pennies, which Scotland’s equalled.`,
			cites: [CRO, INNES]
		},
		{
			years: [1209, 1304],
			each: 48 / 240,
			hub: 'GBP',
			tier: 'D',
			source: 'brets-and-scots',
			how: `${SCOTLAND} In sterling, which Scotland’s money equalled.`,
			cites: [CRO, INNES]
		}
	],
	'X-ISG': [
		{
			years: [1201, 1400],
			each: 120,
			low: 90,
			high: 120,
			hub: 'X-ISV',
			tier: 'D',
			source: 'kugildi',
			how: 'The cow-value, kúgildi, in Iceland: 120 ells of cloth in the 13th and 14th centuries. About 1200 it was as low as 90 ells, or less.',
			cites: [KUGILDI, SIGURDSON]
		}
	]
};

const CITES: { label: string; cite: Citation }[] = Object.entries(CATTLE_MONEY_QUOTES).flatMap(
	([id, list]) => list.map((cite) => ({ label: `CATTLE_MONEY ${id}`, cite }))
);
export const CATTLE_MONEY_CITES = CITES;

const points = (list: Value[]): AncientAnchor[] =>
	list.map(({ years: [from, to], each, low, high, hub, tier, source, how, cites }) => ({
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: 1 / each,
		...(low && high ? { low: 1 / high, high: 1 / low } : {}),
		...(hub ? { hub } : {}),
		tier,
		source,
		alone: true,
		note: `${how} ${cites.map(citeText).join(' ')}`
	}));

/** Each point says what it is quoted in. */
export const CATTLE_MONEY_SERIES: AncientSeries[] = Object.entries(VALUES).map(([id, list]) => ({
	id,
	hub: 'XAG',
	reach: 0,
	anchors: points(list)
}));

/** Each money that is an animal, and the years it was one: one of it is a head of the good, whatever its price. */
export interface SameAnimal {
	id: CurrencyId;
	years: [Year, Year];
	source: string;
	how: string;
	cites: Citation[];
}
export const SAME_CATTLE: SameAnimal[] = [
	{
		id: 'X-XOX',
		years: [-749, -593],
		source: 'ridgeway-1892',
		how: 'An ox of early Greece, from Homer to Solon, taken as a head of cattle.',
		cites: [
			doc('ridgeway-1892', 'in Homer, all values are expressed in so many oxen'),
			doc(
				'ridgeway-1892',
				'in the laws of Draco there is the expression, to pay back the price of twenty kine'
			)
		]
	},
	{
		id: 'X-XRB',
		years: [-453, -429],
		source: 'gellius-frank',
		how: 'An ox of early Rome’s fines, taken as a head of cattle.',
		cites: [GELLIUS]
	},
	{
		id: 'X-IEB',
		years: [600, 1500],
		source: 'kelly-1997',
		how: 'A milch cow of early Irish law, taken as a head of cattle.',
		cites: [
			read(
				'Kelly, F. (1997). Early Irish Farming. Dublin Institute for Advanced Studies, p. 587',
				'https://archive.org/details/earlyirishfarmin0000kell',
				'1 ungae or ounce (of silver) = 24 scruples = 2 séts = ⅓ cumal'
			)
		]
	},
	{
		id: 'X-GBB',
		years: [945, 1284],
		source: 'welsh-law',
		how: 'A cow of Welsh law, taken as a head of cattle.',
		cites: [GALANAS]
	},
	{
		id: 'X-GBK',
		years: [1124, 1304],
		source: 'brets-and-scots',
		how: 'A cow of the laws of the Brets and Scots, taken as a head of cattle.',
		cites: [CRO]
	},
	{
		id: 'X-ISG',
		years: [1186, 1500],
		source: 'kugildi',
		how: 'Iceland’s cow-value, taken as a head of cattle.',
		cites: [SIGURDSON]
	}
];
