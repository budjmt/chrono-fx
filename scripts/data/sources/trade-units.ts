/**
 * Units that were money without coins of their own (R-144, R-145, R-147): Iceland's ell of
 * homespun, the fur trade's Made Beaver, Robert Owen's labour notes and Comecon's transferable
 * rouble. Each point is a rate stated in a law, a contract, an account or a report, and says which.
 * The evidence, with what was left out, is in docs/research/investigations/R-145-clearing-units/
 * EXCHANGE-RATES.md.
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

export const TRADE_UNITS: Currency[] = [
	{
		id: 'X-ISV',
		name: 'Icelandic vaðmál (ell)',
		aliases: ['vaðmál', 'vadmal', 'wadmal', 'homespun', 'alin', 'ell', 'eyrir', 'Iceland'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Reckoned in from the settlement's laws, about 930; valued to 1785.
		validFrom: 930,
		validTo: 1785,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Wadmal'
	},
	{
		id: 'X-MBV',
		name: 'Made Beaver',
		aliases: [
			'MB',
			'castor',
			'beaver',
			'skin',
			'plus',
			"Hudson's Bay Company",
			'fur trade',
			'Canada'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// Valued from the company's London sales of 1713 to about 1893.
		validFrom: 1713,
		validTo: 1893,
		kind: 'national',
		wiki: 'Made beaver'
	},
	{
		id: 'X-LBN',
		name: 'Labour note (one hour)',
		aliases: [
			'labour note',
			'labor note',
			'hour',
			'Robert Owen',
			'National Equitable Labour Exchange',
			'London',
			'Birmingham'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 1832,
		validTo: 1834,
		kind: 'national',
		wiki: 'Labour voucher'
	},
	{
		id: 'X-TRR',
		name: 'Transferable rouble',
		aliases: ['transferable ruble', 'Comecon', 'CMEA', 'IBEC', 'clearing rouble', 'Eastern bloc'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 1964,
		validTo: 1990,
		kind: 'national'
	}
];

const CITES: { label: string; cite: Citation }[] = [];
interface Point {
	years: [Year, Year];
	/** Units of the currency per unit of the hub. */
	value: number;
	low?: number;
	high?: number;
	tier: Tier;
	source: string;
	how: string;
	cites: Citation[];
	hub?: string;
}
const points = (id: string, list: Point[]): AncientAnchor[] =>
	list.map(({ years: [from, to], how, cites, ...p }) => {
		for (const cite of cites) CITES.push({ label: `TRADE ${id} ${from}–${to}`, cite });
		return {
			...p,
			year: (from + to) / 2,
			span: (to - from) / 2,
			note: `${how} ${cites.map(citeText).join(' ')}`
		};
	});

// ── Vaðmál ────────────────────────────────────────────────────────────────────
/** The old Icelandic ounce (eyrir), an eighth of the mark. */
const EYRIR = 27;
const OLSEN = (quote: string | string[]) => doc('olsen-1910', quote);
const OLSEN_WEIGHT = OLSEN('hjer um bil 27 grömm');
/** Ells to a troy ounce of silver, from ells to so many grams. */
const ells = (count: number, grams: number) => (count * TROY_OUNCE) / grams;
const SPECIE = wiki(
	'Danish rigsdaler',
	'In 1770 the Hamburg Bank equated 91⁄4 reichsthalers specie to a Cologne Mark of fine silver, hence 25.28 g silver in a rigsdaler specie.'
);
const RIGSDALER = 25.28;
const VADMAL: Point[] = [
	{
		years: [930, 930],
		value: ells(6, EYRIR),
		tier: 'E',
		source: 'olsen-1910',
		how: 'About 930: six ells to an ounce (eyrir, about 27 g) of silver. It is Ólsen’s inference, from the old laws letting fines be paid in either and from six ells being called an ounce.',
		cites: [OLSEN('hafi eirir silfurs jafngilt sex álnum'), OLSEN_WEIGHT]
	},
	{
		years: [1000, 1050],
		value: ells(48, EYRIR),
		tier: 'C',
		source: 'olsen-1910',
		how: 'From about 1000 to the mid-11th century: 48 ells to an ounce (about 27 g) of pure silver, from the law book Grágás.',
		cites: [OLSEN('aurar eða 48 álnir vaðmála jafngilda 1 eiri af brendu silfri'), OLSEN_WEIGHT]
	},
	{
		years: [1080, 1220],
		value: ells(45, EYRIR),
		tier: 'C',
		source: 'olsen-1910',
		how: 'The late 11th century, the 12th and the early 13th: 45 ells to an ounce (about 27 g) of pure silver, from the law book Grágás.',
		cites: [OLSEN('eða 45 álnir vaðmála fengust firir 1 eiri af brendu silfri'), OLSEN_WEIGHT]
	},
	{
		years: [1280, 1300],
		value: ells(36, EYRIR),
		tier: 'C',
		source: 'olsen-1910',
		how: 'About 1280, in the law book Jónsbók: 36 ells to an ounce (about 27 g) of pure silver.',
		cites: [
			OLSEN('jafngilti 1 eirir af brendu'),
			OLSEN('silfri 6 lögaurum (36 álnum)'),
			OLSEN_WEIGHT
		]
	},
	{
		years: [1474, 1480],
		value: ells(48, EYRIR),
		low: ells(48, EYRIR),
		high: ells(60, EYRIR),
		tier: 'D',
		source: 'icelandic-charters',
		how: 'Three contracts and a judgment of 1474–80 count silver against a hundred of 120 ells: 2½ ounces of unworked silver in two of them, or 48 ells an ounce, and 2 ounces, or 60 ells, elsewhere (derived, at about 27 g). None gives the silver’s fineness.',
		cites: [
			doc('icelandic-charters-5', 'aura silfurs smidat fyrir hvndrad enn halfan þridia'),
			doc('icelandic-charters-6', 'silfurs fyrer hundrad smidat edur osmidat'),
			doc('icelandic-charters-8', 'eyrer silfurs firer hundrad'),
			OLSEN_WEIGHT
		]
	},
	{
		years: [1700, 1752],
		value: ells(24, RIGSDALER),
		tier: 'C',
		source: 'mal-og-vog',
		how: 'About 1700 a hundred of 120 ells was five specie dollars, and about 1752 five courant dollars and 60 skilling, which is the same: 24 ells to a specie dollar of 25.28 g of silver (derived).',
		cites: [
			book('mal-og-vog', 27, ['Um 1700 jafngilti hundrað 5 spesíudölum', '5 rd. og 60 sk.']),
			book(
				'mal-og-vog',
				37,
				'1 gömul spesía gildir 1 rd. kúrant og 12 skildinga eður 108 skildinga'
			),
			SPECIE
		]
	},
	{
		years: [1785, 1785],
		value: ells(30, RIGSDALER),
		low: ells(30, RIGSDALER),
		high: ells(36, RIGSDALER),
		tier: 'C',
		source: 'mal-og-vog',
		how: 'Ólafur Stefánsson’s arithmetic of 1785: 30 ells to a specie dollar of 25.28 g of silver, or 36 for fines.',
		cites: [
			book('mal-og-vog', 28, [
				'1 ríkisdalur spesíe og krónu er 30 álnir',
				'36 álnir eður 72 fiska eftir stóradómi'
			]),
			SPECIE
		]
	}
];

// ── Made Beaver ───────────────────────────────────────────────────────────────
const CARLOS_LEWIS = read(
	'Carlos, A. and Lewis, F. (2008). The Economic History of the Fur Trade: 1670 to 1870. EH.Net Encyclopedia, table 1',
	'https://eh.net/encyclopedia/the-economic-history-of-the-fur-trade-1670-to-1870/',
	'Price of Beaver Pelts in Britain: 1713-1763 (shillings per skin)'
);
/** Shillings a skin in London, weighted by the parchment and coat beaver traded at Fort Albany. */
const LONDON_BEAVER = [
	...[5.03, 5.66, 5.49, 5.16, 5.65, 5.22, 5.51, 5.38, 5.29, 4.55], // 1713–22
	...[7.84, 7.17, 5.88, 5.83, 7.22, 8.13, 9.56, 8.71, 6.27, 7.12], // 1723–32
	...[8.07, 7.39, 8.33, 8.38, 7.5, 8.32, 8.05, 7.88, 7.84, 7.36], // 1733–42
	...[8.27, 8.52, 8.76, 10.88, 9.5, 8.44, 9.77, 14, 12.9, 11.84], // 1743–52
	...[10.87, 12.08, 11.99, 12.84, 12.17, 12.49, 14.68, 13.22, 11.36, 13.83, 16.34] // 1753–63
];
/** Made Beaver to the pound, from shillings for one. */
const perPound = (shillings: number) => 20 / shillings;
const BEAVER: Point[] = [
	...LONDON_BEAVER.map((s, i): Point => ({
		years: [1713 + i, 1713 + i],
		value: perPound(s),
		tier: 'D',
		source: 'carlos-lewis-2008',
		how: `A beaver skin averaged ${s.toFixed(2)} shillings at the Hudson’s Bay Company’s sales in London in ${1713 + i}. One Made Beaver was one prime skin. This is what it fetched in London: at the bay it bought goods, not money.`,
		cites: i ? [] : [CARLOS_LEWIS]
	})),
	{
		years: [1806, 1806],
		value: perPound(9),
		tier: 'D',
		source: 'coues-1897',
		how: 'Alexander Henry the younger, on the upper Missouri in July 1806, puts two skins at a pound of Halifax currency: 10 shillings each, or 9 shillings sterling at the Halifax par of 10 to 9 (derived). It is a trader’s valuation.',
		cites: [doc('coues-1897-1', 'two skins, or 12 livres North West')]
	},
	{
		years: [1836, 1837],
		value: perPound(10),
		tier: 'D',
		source: 'slacum-1837',
		how: 'Slacum’s report on Oregon, 1836–37: ten shillings for a skin on the Columbia, payable in goods marked up by half.',
		cites: [
			read(
				'Slacum, W. A. (1837). Slacum’s Report on Oregon, 1836–7. Oregon Historical Quarterly 13 (1912), p. 191',
				'https://en.wikisource.org/wiki/Page:Oregon_Historical_Quarterly_volume_13.djvu/199',
				'is ten shillings, $2, payable in goods at 50 per cent'
			)
		]
	},
	{
		years: [1841, 1847],
		value: perPound(1.5),
		low: perPound(2),
		high: perPound(1),
		tier: 'D',
		source: 'ballantyne-1848',
		how: 'Ballantyne, a clerk of the Hudson’s Bay Company from 1841 to 1847: a castor was worth one to two shillings (1s 6d taken). By then it was a counter of the company’s accounts, no longer the price of a skin: the company valued a large beaver at 32 shillings in 1841.',
		cites: [doc('ballantyne-1848', 'one to two shillings')]
	},
	{
		years: [1889, 1893],
		value: 4.8667 * 2,
		tier: 'D',
		source: 'sessional-papers-1890',
		how: 'A report from Heart Lake in 1889 counts 4,000 Made Beaver as 2,000 dollars, about 50 cents each, and a journal of 1893 has the same. In sterling at 4.8667 dollars to the pound (derived).',
		cites: [
			read(
				'Canada, Sessional Papers, 1890, no. 12, report of the Saddle Lake agency, 30 June 1889',
				'https://publications.gc.ca/collections/collection_2021/parl/x12-3/X12-3-10-1890-eng.pdf#page=151',
				'representing about fifty cents'
			)
		]
	}
];

// ── Labour notes ──────────────────────────────────────────────────────────────
const LABOUR: Point[] = [
	{
		years: [1832, 1834],
		value: 40,
		low: 20 / (20.5 / 40),
		high: 40,
		tier: 'C',
		source: 'podmore-1907',
		how: 'An hour’s labour was priced at sixpence, so 40 notes of an hour to the pound. In its first days, in September 1832, Owen’s London exchange took 20s 6d in silver, or 20s 2d in gold, for 40 notes: the face value and a small commission. No price at which notes were sold for cash later has been found, though dealers are said to have bought them below face value.',
		cites: [
			doc('podmore-1907-2', [
				'received in exchange for forty labour notes of the nominal value of one pound sterling'
			])
		]
	}
];

// ── The transferable rouble ───────────────────────────────────────────────────
const KALINSKI = (page: number, quote: string | string[]) =>
	book('kalinski-dwilewicz', page, quote);
const MEMBERS =
	'Its members’ own rates put it lower against the dollar by the 1980s: about $0.57 in Poland in 1985 and $0.18 by the end of 1989 (derived from their rates for both).';
const TRANSFERABLE: Point[] = [
	{
		years: [1964, 1972],
		value: 1,
		tier: 'C',
		source: 'kalinski-dwilewicz',
		how: 'The official rate: by the agreement that made it, a transferable rouble was 0.987412 g of fine gold, the Soviet rouble’s own content, so one for one. It settled trade between governments and could not be changed for dollars.',
		cites: [
			KALINSKI(
				175,
				'The gold content of the transferable rouble shall be 0.987412 gramme of fine gold'
			),
			KALINSKI(177, 'was equal to 1.11 dollar per rouble')
		]
	},
	{
		years: [1973, 1974],
		value: 1,
		low: 1 / 1.2,
		high: 1,
		tier: 'D',
		source: 'kalinski-dwilewicz',
		how: 'The official rate, one Soviet foreign-trade rouble. For a short time in 1973–74 it was 1.2 instead, by an IMF study; the months are not known.',
		cites: [KALINSKI(177, 'further to 1.32 USD in February 1973')]
	},
	{
		years: [1975, 1989],
		value: 1,
		tier: 'C',
		source: 'kalinski-dwilewicz',
		how: `The official rate, one Soviet foreign-trade rouble, which the Comecon bank set each month from 1974 by a basket of currencies. ${MEMBERS}`,
		cites: [KALINSKI(177, 'Exchange rate was fixed on the beginning of each month')]
	},
	{
		years: [1990, 1990],
		value: 0.58,
		hub: 'USD',
		tier: 'D',
		source: 'belkindas-ivanova-1995',
		how: 'The official rouble of 1990, 0.58 to the dollar, before the commercial rate of November. Old balances were settled at $0.92 to $1 a rouble with Hungary, and members’ own rates were far lower.',
		cites: [
			read(
				'Belkindas, M. V. and Ivanova, O. V. (eds) (1995). Foreign Trade Statistics in the USSR and Successor States. Washington: World Bank, pp. 11–12',
				'https://digitallibrary.un.org/record/195218',
				'about the same'
			)
		]
	}
];

export const TRADE_UNIT_SERIES: AncientSeries[] = [
	// 174 years part Jónsbók from the charters of the 1470s, and 220 those from 1700: the first are joined.
	{ id: 'X-ISV', hub: 'XAG', reach: 175, anchors: points('X-ISV', VADMAL) },
	{ id: 'X-MBV', hub: 'GBP', reach: 50, anchors: points('X-MBV', BEAVER) },
	{ id: 'X-LBN', hub: 'GBP', reach: 0, anchors: points('X-LBN', LABOUR) },
	{ id: 'X-TRR', hub: 'SUR', reach: 0, anchors: points('X-TRR', TRANSFERABLE) }
];
export const TRADE_UNIT_CITES = CITES;
