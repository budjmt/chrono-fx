/**
 * Units that were money without coins of their own (R-144 to R-147): Iceland's ell of homespun,
 * the fur trade's Made Beaver, Robert Owen's labour notes, Comecon's transferable rouble,
 * Ethiopia's salt bars and Nigeria's manillas, and the crops of crop-units.ts. Each point is a rate stated in a law, a contract, an account or a report, and says which.
 * The evidence, with what was left out, is in docs/research/investigations/R-145-clearing-units/
 * EXCHANGE-RATES.md.
 */
import type { Currency, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, doc, read, wiki, type Citation } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';
import {
	ACEH_MAS,
	MAKASSAR_MAS,
	MALACCA_CASH,
	MALAY_COINS,
	PASAI_GOLD,
	SULU_CLOTH
} from './malay-coins.js';
import { CAMBODIAN_MAS, KHMER_COINS, PRAK_BAT } from './khmer-coins.js';
import { COD_UNIT, NEWFOUNDLAND_COD } from './newfoundland-cod.js';
import { AFRICA_UNITS, GUINEE, UGANDA_COWRIES } from './africa-money.js';
import {
	AMERICAN_GOODS,
	AXES,
	BARBADOS_SUGAR,
	BOARDS,
	CARATOS,
	FATHOMS,
	CLAM_BEADS,
	CLOAKS,
	CLOTHS,
	COCA,
	LEEWARD_SUGAR,
	PESO_HUECO
} from './american-goods.js';
import {
	BRAZIL_SUGAR,
	BUCKS,
	CHALKS,
	CORN,
	DEERSKINS,
	DENTALIUM,
	FRANKLIN,
	MARANHAO_CLOTH,
	MORE_AMERICAN_GOODS,
	PARA_CACAO,
	PEARLS,
	CHUMASH_BEADS,
	TRADE_SKINS
} from './american-goods-more.js';
import {
	CAPSULES,
	CARANDIRU_PACKS,
	CIGARETTES,
	MACKEREL,
	PORTUGUESE_TOBACCO,
	PRISON_MONEY,
	PRISON_STAMPS
} from './prison-money.js';
import { TICKET_PRICES, TRUCK_TICKETS } from './truck-tickets.js';
import { COAL_SCRIP, SCRIP_PRICES } from './coal-scrip.js';
import { LODZ_MARK, LODZ_RATES } from './ghetto-money.js';
import { RICE_AND_SILK, SILK } from './rice-silk.js';
import { CROP_UNITS, MARYLAND_TOBACCO, STIPEND_RICE, VIRGINIA_TOBACCO } from './crop-units.js';

export const TRADE_UNITS: Currency[] = [
	...CROP_UNITS,
	COD_UNIT,
	...MALAY_COINS,
	...KHMER_COINS,
	...AFRICA_UNITS,
	...AMERICAN_GOODS,
	...MORE_AMERICAN_GOODS,
	...RICE_AND_SILK,
	...PRISON_MONEY,
	COAL_SCRIP,
	TRUCK_TICKETS,
	LODZ_MARK,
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
		// Valued from the company's London sales of 1713 to about 1908: to 1836 as a skin, which it was by
		// definition, and from 1837 as the company's own unit, worth a fraction of one.
		validFrom: 1713,
		validTo: 1908,
		// The company's unit of account, in which it also paid, later in tokens (R-191).
		kind: 'private',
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
		kind: 'private',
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
		// Held only on accounts at Comecon's bank: "created as a unit of account and bank money" (Kaliński and Dwilewicz, p. 176).
		kind: 'account'
	},
	{
		id: 'X-ETS',
		name: 'Ethiopian salt bar (amole)',
		aliases: ['amole', 'amolé', 'amoleh', 'salt money', 'sel', 'Gondar', 'Abyssinia', 'Ethiopia'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Money by 1520, as Álvares saw, and in parts of the south into the 1970s; valued at Gondar, from
		// Bruce's stay to Norden's.
		validFrom: 1520,
		validTo: 1929,
		kind: 'national'
	},
	{
		id: 'X-NGM',
		name: 'Manilla (south-eastern Nigeria)',
		aliases: ['manilla', 'manillas', 'okpoho', 'okpogho', 'bracelet money', 'Bonny', 'Opobo'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Money at New Calabar by the late 17th century; valued from the first yearly rate to the redemption.
		validFrom: 1900,
		validTo: 1949,
		kind: 'national',
		wiki: 'Manillas'
	}
];

const ia = (item: string, leaf?: string) =>
	`https://archive.org/details/${item}${leaf ? `/page/${leaf}` : ''}`;

const CITES: { label: string; cite: Citation }[] = [];
export interface Point {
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
	/** Joined only to points of the same one (SeriesAnchor.region). */
	region?: string;
	/** Never joined to its neighbours (SeriesAnchor.alone). */
	alone?: true;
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
/** The daler before 1671, on the Reichsthaler standard. */
const OLD_DALER = 25.98;
const REICHSTHALER = wiki(
	'Maria Theresa thaler',
	'In 1741, the first MTT was struck according to the Reichsthaler standard with 1⁄9 of a Cologne mark of fine silver, or 25.98 grams.'
);
const LENID = (page: number, quote: string | string[]) => book('lenid-island-2020', page, quote);
const CHARTERS = (volume: string, page: number, item: string, leaf: string, quote: string) =>
	read(`Diplomatarium Islandicum, vol. ${volume}, p. ${page}`, ia(item, leaf), quote);
const LOVSAMLING = (volume: string, page: number, item: string, leaf: string, quote: string) =>
	read(`Lovsamling for Island, vol. ${volume}, p. ${page}`, ia(item, leaf), quote);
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
		years: [1280, 1320],
		value: ells(36, EYRIR),
		tier: 'C',
		source: 'olsen-1910',
		how: 'From about 1280, in the law book Jónsbók: 36 ells to an ounce (about 27 g) of pure silver. The copy of its price list cited here was made about 1320.',
		cites: [
			OLSEN('jafngilti 1 eirir af brendu'),
			OLSEN('silfri 6 lögaurum (36 álnum)'),
			doc('icelandic-charters-2', 'Eyrir brennz silfrs firir .vj.'),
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
		years: [1496, 1545],
		value: ells(40, EYRIR),
		low: ells(37.5, EYRIR),
		high: ells(60, EYRIR),
		tier: 'D',
		source: 'icelandic-charters-1496',
		how: 'Records of 1496, 1497 and 1542 count three ounces of unworked silver against a hundred of 120 ells: 40 ells an ounce (derived, at about 27 g). One of 1545 comes to 37½, taking two lod as an ounce. Worked silver was dearer, at 60 ells in 1496. None gives the silver’s fineness.',
		cites: [
			CHARTERS(
				'VII',
				304,
				'diplomatariumisl07kaupuoft',
				'n341',
				'ij avrar sylfvrs med smidat sylfr fyrir c. en iij eyrer med osmidat'
			),
			CHARTERS('VII', 362, 'diplomatariumisl07kaupuoft', 'n399', 'iij aurar silfurs'),
			CHARTERS(
				'X',
				713,
				'Islenzktfornbref000197700v10JonReyk',
				'n744',
				'þria aura i huert hundrat'
			),
			CHARTERS('XI', 366, 'diplomatariumisl11kaup', 'n397', 'xxxij lod silfurs fyrir vc.'),
			OLSEN_WEIGHT
		]
	},
	{
		years: [1556, 1571],
		value: ells(40, OLD_DALER),
		low: ells(32, OLD_DALER),
		high: ells(40, OLD_DALER),
		tier: 'C',
		source: 'icelandic-charters-1496',
		how: 'From 1556 to 1571, 40 ells to a daler: three daler for a hundred of 120 in the governor’s lease of 1556, a settlement of 1564 and a description thought to be of 1569, and “40 ells for each” one unpaid in a priest’s notes of about 1560. The daler is taken at 25.98 g of silver, which none of them states. For the wage on a smaller boat the description has 80 ells at 2½ daler, which is 32 (derived).',
		cites: [
			CHARTERS(
				'XIII',
				148,
				'Islenzktfornbref000197700v13JonReyk',
				'n179',
				'iij daller for hundertt'
			),
			CHARTERS(
				'XIII',
				560,
				'Islenzktfornbref000197700v13JonReyk',
				'n591',
				'elligar xl alner fyrir huern sem hann þa gelldur ecki'
			),
			CHARTERS('XIV', 282, 'Islenzktfornbref000197700v14JonReyk', 'n313', '.iij. dali j hundrad'),
			LENID(108, '3 dali sem jafngilti stóru hundraði álna vef'),
			REICHSTHALER
		]
	},
	{
		years: [1627, 1627],
		value: ells(40, OLD_DALER),
		tier: 'C',
		source: 'lenid-island-2020',
		how: 'The royal accounts of 1627: 40 ells to a daler of about 25.98 g of silver, so three rigsdaler for a hundred of 120.',
		cites: [LENID(310, '40 Allner ehr 1 Daller'), REICHSTHALER]
	},
	{
		years: [1640, 1646],
		value: ells(30, OLD_DALER),
		low: ells(22.5, OLD_DALER),
		high: ells(36, OLD_DALER),
		tier: 'C',
		source: 'lenid-island-2020',
		how: 'The royal accounts of about 1640–46: 30 ells to a rigsdaler of about 25.98 g of silver in the country’s own reckoning. Fines were taken at 36, and the king’s price list had 22½.',
		cites: [
			LENID(311, [
				'1 Rd 30 Alner',
				'1 Riksdaler udi K.M. Sagefald ganger for 36 Alner',
				'1 Riksdaler effter K.M. taxt ehr 22'
			]),
			REICHSTHALER
		]
	},
	{
		years: [1700, 1752],
		value: ells(24, RIGSDALER),
		low: ells(24, RIGSDALER),
		high: ells(30, RIGSDALER),
		tier: 'C',
		source: 'mal-og-vog',
		how: 'About 1700 a hundred of 120 ells was five specie dollars, and about 1752 five courant dollars and 60 skilling, which is the same: 24 ells to a specie dollar of 25.28 g of silver (derived). That was the reckoning through fish. In the country’s own, a dollar was 30 ells, as a will confirmed in 1748 has it, so the fall to 24 and the rise after are partly a change of reckoning.',
		cites: [
			LOVSAMLING(
				'II',
				718,
				'LovsamlingforIsl000195669v2IslaReyk',
				'n723',
				'nemlig 1 Rd. eller 30 Alen om Ugen'
			),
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
		years: [1782, 1782],
		value: ells(30, RIGSDALER),
		tier: 'C',
		source: 'lovsamling-island',
		how: 'A regulation of 17 July 1782 takes a specie dollar for every 30 ells of inland rent: 25.28 g of silver (derived).',
		cites: [
			LOVSAMLING(
				'IV',
				668,
				'LovsamlingforIsl000195669v4IslaReyk',
				'n673',
				'i Oplandet betales hver 30 Alen med 1 Rd. til Specie beregnet'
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
const HOPE = (page: number, quote: string | string[]) =>
	read(
		`Hope, D. (2016). Britain and the Fur Trade: Commerce and Consumers in the North-Atlantic World, 1783–1821. Doctoral thesis, Northumbria University, p. ${page}`,
		'https://web.archive.org/web/20230404220930/http://nrl.northumbria.ac.uk/id/eprint/31598/1/hope.david_phd.pdf',
		quote
	);
/**
 * Shillings for good parchment beaver at the company's sales. `true` marks the years whose figure the
 * thesis prints; the rest are measured off its figure 4.4, which gives back the printed ones to the penny.
 */
const HOPE_BEAVER: [Year, number, boolean][] = [
	[1783, 18.5, false],
	[1784, 19, true],
	[1785, 16 + 10 / 12, false],
	[1786, 13 + 1 / 12, false],
	[1787, 12 + 2 / 12, false],
	[1788, 9 + 5 / 12, true],
	[1789, 11.25, false],
	[1796, 11 + 11 / 12, false],
	[1797, 11 + 4 / 12, false],
	[1798, 15.25, false],
	[1799, 12 + 4 / 12, false],
	[1800, 13.25, true],
	[1801, 10 + 4 / 12, false],
	[1808, 22 + 1 / 12, true]
];
/**
 * Shillings for "fine" beaver, a higher grade, from the company's auction catalogues. Good parchment beaver is
 * taken to have kept the proportion to it that it had in 1808: 22s 1d to 27s 1d.
 */
const FINE_BEAVER: [Year, number][] = [
	[1804, 21 + 7 / 12],
	[1805, 23.75],
	[1806, 28 + 7 / 12],
	[1807, 27 + 11 / 12]
];
const PARCHMENT_TO_FINE = (22 + 1 / 12) / (27 + 1 / 12);
/** A skin's weight in pounds, and the most given for it: what a price by the pound is multiplied by. */
const SKIN_POUNDS = 1.25;
const HEAVY_SKIN_POUNDS = 1.5;
const shillings = (s: number) => {
	const pence = Math.round(s * 12);
	return `${Math.floor(pence / 12)}s${pence % 12 ? ` ${pence % 12}d` : ''}`;
};
/** The North West Company's beaver, invoiced in London under one contract: skins and pounds sterling. */
const NWC_INVOICES: [Year, number, number][] = [
	[1792, 38930, 35628 + 11 / 20],
	[1793, 39158, 35867 + 12.5 / 20],
	[1794, 42500, 38809 + 8 / 20],
	[1795, 37530, 35408 + 4 / 20]
];
/**
 * The Made Beaver between its dated values (R-174, 2027-01-02). From 1837 it is a fixed unit of the
 * company's accounts, which every witness from 1841 to 1895 puts at about 2 shillings or 50 cents.
 */
const beaverBetween = (years: [Year, Year], source: string, cites: Citation[]): Point => ({
	years,
	value: 20 / 2,
	region: 'unit',
	tier: 'D',
	source,
	how: 'The Made Beaver was by now a fixed unit of the Hudson’s Bay Company’s accounts. Witnesses of 1841–47, 1851, 1862–68, 1878 and 1888–95 put it at or near 2 shillings, or 50 cents, so that is carried over the years between them.',
	cites
});
const PETITOT_UNIT = read(
	'Petitot, É. (1889). Quinze ans sous le cercle polaire. Paris: Dentu, p. 10',
	ia('cihm_15868', 'n33'),
	'Sa valeur est de 2 schellings, soit 2 fr. 50.'
);
const INNIS_UNIT = doc('innis-1930', '1 Made Beaver in furs, 2/, and in provisions, 1/');
const BEAVER: Point[] = [
	...LONDON_BEAVER.map((s, i): Point => ({
		years: [1713 + i, 1713 + i],
		value: perPound(s),
		tier: 'D',
		source: 'carlos-lewis-2008',
		how: `A beaver skin averaged ${s.toFixed(2)} shillings at the Hudson’s Bay Company’s sales in London in ${1713 + i}. One Made Beaver was one prime skin. This is what it fetched in London: at the bay it bought goods, not money.`,
		cites: i ? [] : [CARLOS_LEWIS]
	})),
	...HOPE_BEAVER.map(([year, s, printed]): Point => ({
		years: [year, year],
		value: perPound(s * SKIN_POUNDS),
		low: perPound(s * HEAVY_SKIN_POUNDS),
		high: perPound(s),
		tier: 'D',
		source: 'hope-2016',
		how: `Good parchment beaver made ${shillings(s)} at the Hudson’s Bay Company’s sales in London in the season ending in ${year}, ${printed ? 'by a study of its sale books' : 'measured off the graph in a study of its sale books'}. The study says that is for one skin, but the company counted beaver in skins and priced it by the pound, so it is taken as a pound’s (inference): ${shillings(s * SKIN_POUNDS)} for a skin of 1¼ lb (derived). The range runs from the printed figure, if it is a skin’s, to a skin of 1½ lb.`,
		cites: [
			HOPE(174, 'the average price that the Company received for one parchment beaver skin'),
			read(
				'Innis, H. A. (1930). The Fur Trade in Canada. New Haven: Yale University Press, p. 131',
				ia('FURTRADEINCANADA'),
				'sixteen lots beaver, each two hundred skins, at 11/ per pound to advance 2d. each bidding'
			),
			read(
				'Umfreville, E. (1790). The Present State of Hudson’s Bay. London: Stalker, pp. 88–89',
				ia('presentstateofhu00umfr'),
				'weighing about 10lb. which, at the medium of 12s. per lb.'
			)
		]
	})),
	...FINE_BEAVER.map(([year, fine]): Point => {
		const s = fine * PARCHMENT_TO_FINE;
		return {
			years: [year, year],
			value: perPound(s * SKIN_POUNDS),
			low: perPound(s * HEAVY_SKIN_POUNDS),
			high: perPound(s),
			tier: 'D',
			source: 'carlos-1981',
			how: `“Fine” beaver, a higher grade, made ${shillings(fine)} at the Hudson’s Bay Company’s sales in London in ${year}. In 1808 it made 27s 1d and good parchment beaver 22s 1d. At that proportion the good grade made ${shillings(s)} in ${year}, taken as a pound’s price (inference): ${shillings(s * SKIN_POUNDS)} for a skin of 1¼ lb (derived).${year === 1804 || year === 1805 ? ' At Quebec, before the sale in London, a skin was put at 16s 10d on average in 1803–05.' : ''}`,
			cites: [
				read(
					'Carlos, A. (1981). The Causes and Origins of the North American Fur Trade Rivalry: 1804–1810. Journal of Economic History, 41(4), n. 28',
					'https://www.cambridge.org/core/journals/journal-of-economic-history/article/causes-and-origins-of-the-north-american-fur-trade-rivalry-18041810/F2B6B70FE77B8080CB03065CCCE5724A',
					'Fine beaver prices were: 1804, 21/7; 1805, 23/9; 1806, 28/7; 1807, 27/11; 1808, 27/1.'
				),
				HOPE(174, 'the average price that the Company received for one parchment beaver skin')
			]
		};
	}),
	...NWC_INVOICES.map(([year, skins, pounds]): Point => ({
		years: [year, year],
		value: skins / pounds,
		tier: 'D',
		source: 'simpson-dispatch-1829',
		how: `The North West Company’s ${skins.toLocaleString('en-GB')} beaver skins of ${year} were invoiced in London at £${Math.round(pounds).toLocaleString('en-GB')}, ${shillings((20 * pounds) / skins)} each (derived). It was a contract’s fixed price, for export to Canton, and above the market’s: the Hudson’s Bay Company’s sales made less in 1796.`,
		cites: [
			read(
				'Rich, E. E. (ed.) (1947). Part of Dispatch from George Simpson, 1829. Champlain Society for the Hudson’s Bay Record Society, pp. 123–126',
				ia('31221012781923', 'n178'),
				['Invoiced & paid for to the N.W. Co.', 'Fine Parchment Beaver @ 15/6 p. lb.']
			)
		]
	})),
	{
		years: [1802, 1802],
		value: perPound((15.5 * 4) / 3),
		tier: 'D',
		source: 'davidson-1918',
		how: 'The beaver shipped from Quebec in 1801 sold in London at 15s 6d a pound: 20s 8d a skin, at the 1⅓ lb each of Gray’s table for 1803–05 (derived). The sale is put early in 1802, as the skins shipped in 1788 were sold in January to March 1789.',
		cites: [
			doc('davidson-1918', 'prices at which they sold in London amounting to £371,139-11-4'),
			doc('davidson-1918', '@ 15/6 per lb.'),
			doc('davidson-1918', 'Beaver Skins sold for £62,922 average 10/2')
		]
	},
	{
		years: [1803, 1803],
		value: perPound((14 * 4 * 0.9) / 3),
		// Quebec's value: the London prices either side join without it.
		alone: true,
		tier: 'D',
		source: 'gray-1809',
		how: 'Hugh Gray’s table of exports from Canada to Britain, an average of 1803–05: 99,076 beaver skins of 1⅓ lb each, at 14 shillings a pound in Halifax currency. That is 16s 10d a skin in sterling, at nine-tenths (derived). It is the value at Quebec, before the sale in London.',
		cites: [doc('gray-1809', 'each, at 14s per lb')]
	},
	{
		years: [1818, 1818],
		value: perPound(30),
		tier: 'D',
		source: 'ross-fur-hunters',
		how: 'Alexander Ross, a trader on the Columbia, counts 4,000 beaver lost in 1818 as £6,000: 30 shillings a skin (derived), its price in England.',
		cites: [doc('ross-fur-hunters', 'annual returns 4,000 beaver, equal to 6,000 pounds sterling')]
	},
	{
		years: [1819, 1820],
		value: perPound(25),
		tier: 'D',
		source: 'ross-fur-hunters',
		how: 'Alexander Ross, about 1819–20: a beaver skin was worth 25 shillings in the English market. The line from here to 1827 rises, but in May 1822 the Hudson’s Bay Company wrote that buyers talked of a third less.',
		cites: [
			doc('ross-fur-hunters', 'worth twenty-five shillings in the Eng'),
			read(
				'Fleming, R. H. (ed.) (1940). Minutes of Council, Northern Department of Rupert Land, 1821–31. Champlain Society for the Hudson’s Bay Record Society, p. 331',
				ia('31221013145177'),
				'talk of a reduction of ⅓ on the prices obtained for beaver for some years past'
			)
		]
	},
	{
		years: [1827, 1836],
		value: perPound(37 + 10 / 12),
		low: perPound(48 + 11 / 12),
		high: perPound(32 + 10 / 12),
		tier: 'D',
		source: 'mcloughlin-1941',
		how: 'A seasoned beaver skin averaged 37s 10d at the Hudson’s Bay Company’s sales in London in 1827–36, by the company’s letter book, and ranged from 32s 10d to 48s 11d.',
		cites: [
			doc('mcloughlin-1941', '1827-36, a seasoned beaver skin brought on the average'),
			doc('mcloughlin-1941', 'within that period the price ranged from 32s. 10d. to 48s. 11d.')
		]
	},
	{
		years: [1837, 1847],
		value: perPound(2),
		low: perPound(3),
		high: perPound(1),
		region: 'unit',
		tier: 'D',
		source: 'hbc-select-committee-1857',
		how: 'By now the Made Beaver was a unit of the Hudson’s Bay Company’s accounts, apart from the price of a skin, which the company put at 32 shillings in 1841. John Rae, at Moose Factory for ten years from about 1834, remembered it at 2s 6d to 3s, and Ballantyne, a clerk of 1841–47, at one to two shillings: 2 shillings is taken.',
		cites: [
			doc('hbc-select-committee-1857', 'Do you know what the tariff was there to the Indian'),
			doc('ballantyne-1848', 'one to two shillings')
		]
	},
	beaverBetween([1848, 1850], 'innis-1930', [INNIS_UNIT]),
	{
		years: [1851, 1851],
		value: perPound(2),
		low: perPound(2),
		high: perPound(1),
		region: 'unit',
		tier: 'D',
		source: 'innis-1930',
		how: 'In 1851, in the company’s northern districts, a Made Beaver was 2 shillings when paid in furs, and 1 shilling in provisions.',
		cites: [doc('innis-1930', '1 Made Beaver in furs, 2/, and in provisions, 1/')]
	},
	beaverBetween([1852, 1861], 'innis-1930', [INNIS_UNIT, PETITOT_UNIT]),
	{
		years: [1862, 1868],
		value: perPound(2),
		region: 'unit',
		tier: 'C',
		source: 'dall-1870',
		how: 'Four travellers put a Made Beaver at 2 shillings, at posts far apart: Messiter at Fort Carlton in 1862, Petitot on the Mackenzie in 1864, and Dall and Whymper at Fort Yukon in 1867. None speaks of 1865 or 1866.',
		cites: [
			read(
				'Dall, W. H. (1870). Alaska and Its Resources. Boston: Lee and Shepard, p. 104',
				ia('cihm_14841', 'n140'),
				'is worth two shillings, or two marten skins'
			),
			read(
				'Messiter, C. A. (1890). Sport and Adventures among the North-American Indians. London: Porter, p. 28',
				ia('sportadventuresa00messuoft', 'n51'),
				'which is here valued at two shillings'
			),
			read(
				'Petitot, É. (1889). Quinze ans sous le cercle polaire. Paris: Dentu, p. 10',
				ia('cihm_15868', 'n33'),
				'Sa valeur est de 2 schellings, soit 2 fr. 50.'
			),
			read(
				'Whymper, F. (1868). Travel and Adventure in the Territory of Alaska. London: Murray, p. 226',
				ia('india.history.resource.73865', 'n279'),
				'is supposed to be worth two shillings'
			)
		]
	},
	beaverBetween([1869, 1877], 'petitot-1889', [PETITOT_UNIT]),
	{
		years: [1878, 1878],
		value: perPound(2),
		region: 'unit',
		tier: 'D',
		source: 'petitot-1889',
		how: 'A boatman’s pay from Fort Simpson in 1878 was 150 Made Beaver, or 375 francs: 2 fr 50 each (derived), which Petitot equates to 2 shillings. He may have used one rate for every year.',
		cites: [
			read(
				'Petitot, É. (1889). Quinze ans sous le cercle polaire. Paris: Dentu, p. 10',
				ia('cihm_15868', 'n33'),
				'En 1878, elle fut portée à 150 pelus ou 375 francs.'
			)
		]
	},
	beaverBetween([1879, 1887], 'petitot-1889', [PETITOT_UNIT]),
	{
		years: [1888, 1888],
		value: 4.8667 * 2,
		region: 'unit',
		tier: 'D',
		source: 'mcconnell-1891',
		how: 'The Geological Survey of Canada’s report on the Peel River in 1888 has a carrier’s load paid with “fifteen skins, or seven dollars and a-half”, in goods: 50 cents each. In sterling at 4.8667 dollars to the pound (derived).',
		cites: [
			read(
				'McConnell, R. G. (1891). Report on an Exploration in the Yukon and Mackenzie Basins, N.W.T. Geological Survey of Canada, Annual Report 1888–89, part D, p. 116 D',
				ia('cihm_09385', 'n118'),
				'fifteen skins, or seven dollars and a-half, paid in goods'
			)
		]
	},
	{
		years: [1889, 1894],
		value: 4.8667 * 2,
		region: 'unit',
		tier: 'D',
		source: 'sessional-papers-1890',
		how: 'A report from Heart Lake in 1889 counts 4,000 Made Beaver as 2,000 dollars, about 50 cents each. Frank Russell, who travelled there in 1892–94, has the same. In sterling at 4.8667 dollars to the pound (derived).',
		cites: [
			read(
				'Canada, Sessional Papers, 1890, no. 12, report of the Saddle Lake agency, 30 June 1889',
				'https://publications.gc.ca/collections/collection_2021/parl/x12-3/X12-3-10-1890-eng.pdf#page=151',
				'representing about fifty cents'
			),
			doc('russell-1898', 'fixed value equivalent to about fifty cents in Canadian money')
		]
	},
	{
		years: [1895, 1895],
		value: 4.8667 * 2,
		region: 'unit',
		tier: 'D',
		source: 'whitney-1896',
		how: 'Caspar Whitney, on the Mackenzie in 1895: a Made Beaver was “about fifty cents, though it fluctuates throughout the country”. A beaver skin itself was then six to twelve of them. In sterling at 4.8667 dollars to the pound (derived).',
		cites: [
			read(
				'Whitney, C. (1896). On Snow-Shoes to the Barren Grounds. London: Osgood, McIlvaine, p. 162',
				ia('onsnowshoestobar00whituoft', 'n177'),
				'is equal to about fifty cents, though it fluctuates throughout the country'
			)
		]
	},
	{
		years: [1896, 1907],
		value: 4.8667 * 2,
		low: 4.8667 * 2,
		high: 4.8667 * 4,
		region: 'unit',
		tier: 'D',
		source: 'hbc-token-letter',
		how: 'About 50 cents, as in 1888–95. A letter the Hudson’s Bay Company sent out in the mid-20th century says its tokens were still used in some districts as late as 1910, “valued at about fifty cents”. On the Athabasca about 1908 they went for 25 to 50 cents. In sterling at 4.8667 dollars to the pound (derived).',
		cites: [
			read(
				'Hudson’s Bay Company, letter on its Made Beaver tokens, undated (1940s or 1950s by its editor); transcribed in The E-Sylum, 22(1), 6 January 2019',
				'https://www.coinbooks.org/v22/esylum_v22n01a26.html',
				'when they were valued at about fifty cents'
			),
			doc('russell-1898', 'fixed value equivalent to about fifty cents in Canadian money')
		]
	},
	{
		years: [1908, 1908],
		value: 4.8667 * 3,
		low: 4.8667 * 2,
		high: 4.8667 * 4,
		region: 'unit',
		tier: 'D',
		source: 'cameron-1909',
		how: 'About 1908, on the Athabasca: “from four skins to two skins for a dollar”, or 25 to 50 cents each. Three is taken. The book came out in 1909 and doesn’t date the remark. In sterling at 4.8667 dollars to the pound (derived).',
		cites: [
			read(
				'Cameron, A. D. (1909). The New North. New York: Appleton, p. 70',
				ia('newnorthbeingsom00cameuoft', 'n99'),
				'The rate of exchange to-day is from four skins to two skins for a dollar.'
			)
		]
	}
];

// ── Labour notes ──────────────────────────────────────────────────────────────
/** The Crisis, vols I and II, read on the page images at Google Books: `RA1` marks vol. II. */
const CRISIS = (issue: string, page: string, quote: string) =>
	read(`The Crisis, ${issue}`, `https://books.google.com/books?id=WJQqAAAAMAAJ&pg=${page}`, quote);
const LABOUR: Point[] = [
	{
		years: [1832, 1832],
		value: 40,
		low: 20 / (20.5 / 40),
		high: 40,
		tier: 'C',
		source: 'podmore-1907',
		how: 'An hour’s labour was priced at sixpence, so 40 notes of an hour to the pound. In its first days, in September 1832, Owen’s London exchange took 20s 6d in silver, or 20s 2d in gold, for 40 notes: the face value and a small commission. In October a speaker said about 250 London shops took them at par.',
		cites: [
			doc(
				'podmore-1907-2',
				'received in exchange for forty labour notes of the nominal value of one pound sterling'
			),
			CRISIS(
				'vol. I, 27 October 1832, p. 134',
				'PA134',
				'There were already about 250 shops in London where these notes were taken very currently at par.'
			)
		]
	},
	{
		years: [1833, 1833],
		value: 240 / 4.5,
		low: 40,
		high: 240 / 4.5,
		tier: 'D',
		source: 'crisis-1833',
		how: 'In December 1833 G. Simkins, writing in the exchange’s own paper, put the note of an hour at “no more than fourpence-halfpenny” against its face of sixpence: 53⅓ to the pound (derived). It is one member’s estimate for the end of the year, not a sale, and by his words the note may have been worth less. In January Robert Dale Owen spoke of “the occasional sacrifice of labour notes below their par value”, and in August depositors were urged not to sell them for less, but no price is given. The exchange itself still counted one as sixpence in October. The range runs from the face value.',
		cites: [
			read(
				'Simkins, G., “On Valuation”, The Crisis, vol. III, no. 17, 21 December 1833, p. 131',
				ia('letterpresscris00unkngoog', 'n319'),
				'I take the hour-note to be actually worth (at present) no more than fourpence-halfpenny, while the nominal value is sixpence.'
			),
			CRISIS(
				'vol. II, no. 1, 12 January 1833, p. 5',
				'RA1-PA5',
				'several associations of the working classes had united to prevent even the occasional sacrifice of labour notes below their par value'
			),
			CRISIS(
				'vol. II, August 1833, p. 252',
				'RA1-PA252',
				'let them sell or offer to sell them for less than their expressed value'
			),
			doc('hennell-1844', 'soon put the labour notes to a discount')
		]
	},
	{
		years: [1834, 1834],
		value: 40,
		low: 40,
		high: 240 / 4.5,
		tier: 'D',
		source: 'crisis-1833',
		how: 'The exchange’s own rate, not what others gave: in June 1834, while calling its notes in, it sold a ticket of 1s 6d for a shilling and a note of an hour, so sixpence a note (derived). It had done the same in October 1833, so the difference from 1833 is one of basis, not a recovery. The range runs to the 4½d of December 1833.',
		cites: [
			read(
				'The Crisis, vol. IV, 28 June 1834, p. 96',
				ia('letterpresscris00unkngoog', 'n550'),
				'Tickets 1s. 6d., or 1s. and a one-hour note each'
			),
			read(
				'The Crisis, vol. III, no. 8, p. 64',
				ia('letterpresscris00unkngoog', 'n252'),
				'and one Hour Note each'
			),
			doc('eb1911-labour-exchange', 'began to depreciate')
		]
	}
];

// ── The transferable rouble ───────────────────────────────────────────────────
const KALINSKI = (page: number, quote: string | string[]) =>
	book('kalinski-dwilewicz', page, quote);
const MEMBERS =
	'Its members’ own rates put it lower against the dollar by the 1980s: about $0.57 in Poland in 1985 and $0.18 by the end of 1989 (derived from their rates for both).';
const VAN_BRABANT = (page: number, quote: string | string[]) =>
	read(
		`Van Brabant, J. M. (1985). Exchange Rates in Eastern Europe. World Bank Staff Working Paper 778, p. ${page}`,
		'https://documents.worldbank.org/curated/en/246281468750306968/pdf/multi0page.pdf',
		quote
	);
const SOVIET_STUDY = (page: number, quote: string | string[]) =>
	read(
		`IMF, World Bank, OECD and EBRD (1991). A Study of the Soviet Economy, vol. 1, p. ${page}`,
		'https://documents1.worldbank.org/curated/en/308201468147582494/pdf/777730PUB0v10Box377312B00OUO060.pdf',
		quote
	);
/** The Comecon bank's own rate: transferable roubles to 100 dollars at each month's end (table III.4.5). */
export const IBEC_RATES: Record<number, number[]> = {
	1985: [82.66, 85.19, 84.81, 81.28, 82.57, 82.28, 80.91, 79.52, 80.45, 77.7, 77.64, 76.09],
	1986: [74.55, 73.2, 71.81, 71.6, 71.44, 71.19, 70.29, 68.8, 68.33, 67.71, 68.52, 68.07],
	1987: [64.9, 64.53, 64.9, 64.49, 64.17, 64.42, 65.05, 64.93, 64.77, 64.88, 62.11, 61.22],
	1988: [61.76, 62.31, 62.1, 61.48, 61.5, 63.43, 64.78, 65.6, 65.47, 64.27, 63.05, 63.04],
	1989: [64.27, 64.72, 65.16, 65.57, 67.55, 67.84, 66.48, 66.75, 67.12, 66.27, 65.57, 64.31],
	1990: [63.68, 63.09, 63.67, 63.75, 62.68, 62.86, 62.2, 61.68]
};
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
		how: 'The official rate, one Soviet foreign-trade rouble. An IMF study has it at 1.2 for a short time in 1973–74. That was probably not a rate for settling trade: from January 1974 the Soviet rouble’s special rate for joint investment was 1.20, and it was never applied. The link is our inference, so the 1.2 is kept as the range.',
		cites: [
			KALINSKI(177, 'further to 1.32 USD in February 1973'),
			read(
				'IMF, World Bank, OECD and EBRD (1991). A Study of the Soviet Economy, vol. 1, ch. III.4',
				'https://www.elibrary.imf.org/display/book/9789264134683/ch008.xml',
				'brief period in 1973-74 when it was set at rub 1.2 = TR 1'
			),
			VAN_BRABANT(
				41,
				'these rates were never applied for joint investment or production decisions.'
			)
		]
	},
	{
		years: [1975, 1978],
		value: 1,
		tier: 'C',
		source: 'kalinski-dwilewicz',
		how: 'The official rate, one Soviet foreign-trade rouble. The Comecon bank set its own each month, but did little more than copy the Soviet quotations.',
		cites: [
			KALINSKI(177, 'Exchange rate was fixed on the beginning of each month'),
			VAN_BRABANT(48, 'little more than imitating Soviet monthly quotations')
		]
	},
	{
		years: [1979, 1984],
		value: 1,
		low: 0.95,
		high: 1.05,
		tier: 'C',
		source: 'van-brabant-1985',
		how: 'Taken as one Soviet foreign-trade rouble. From January 1979 the Comecon bank used a basket of currencies of its own, and no series of its rates for these years was found. The two were typically 3 to 5% apart in late 1982 and early 1983, and 0.61% in September 1983. The range of 5% either way is our judgement.',
		cites: [
			VAN_BRABANT(48, "effectively introduced in IBEC's transactions only as of January 1, 1979"),
			VAN_BRABANT(
				49,
				'This 3 to 5 percent deviation was typical for the latter half of 1982 and the first half of 1983.'
			),
			book('marer-1985', 124, 'slightly different from that of the Soviet domestic ruble')
		]
	},
	...Object.entries(IBEC_RATES).map(([y, months]): Point => {
		const year = Number(y);
		const whole = months.length === 12;
		const mean = months.reduce((a, b) => a + b, 0) / months.length / 100;
		return {
			years: [year, year],
			value: mean,
			low: Math.min(...months) / 100,
			high: Math.max(...months) / 100,
			hub: 'USD',
			tier: whole ? 'B' : 'C',
			source: 'soviet-economy-1991',
			how: `The Comecon bank’s own rate: ${mean.toFixed(4)} to the dollar, the mean of its month-end rates${whole ? '' : ' for January to August, the last found'} (derived). It settled trade between governments and could not be changed for dollars. ${year < 1990 ? MEMBERS : 'Old balances were settled at $0.92 a rouble with Hungary and $1 with Czechoslovakia, and members’ own rates were far lower.'}`,
			cites: [
				SOVIET_STUDY(
					450,
					'USSR: Exchange Rate of the Transferable Ruble Against the U.S. Dollar, 1985-90'
				),
				...(year < 1990
					? []
					: [
							SOVIET_STUDY(
								175,
								'the USSR had reached agreement only with Hungary (US$0.92 per transferable ruble)'
							)
						])
			]
		};
	})
];

// ── Ethiopian salt bars ───────────────────────────────────────────────────────
/**
 * Bars to the Maria Theresa thaler at Gondar, the market with the most reports. The bars had no
 * fixed weight and reports years apart disagree, so points are joined only within a `region`:
 * 1830–43, four reports close together, and 1873–79, two that agree.
 */
const SALT: Point[] = [
	{
		years: [1769, 1770],
		value: 8,
		low: 7.2,
		high: 8,
		alone: true,
		tier: 'C',
		source: 'bruce-1804',
		how: 'James Bruce, at Gondar from 1770: salt “at a medium 8 per pataka”, the thaler. His gold prices there agree: 80 bars to a wakea of gold in 1769, and 72 to 76 in ordinary times, at 10 pataka a wakea (derived). In the civil war, in June 1771, a wakea fetched only 34.',
		cites: [
			read(
				'Bruce, J. (1804–05). Travels to Discover the Source of the Nile, 2nd ed., vol. 7. Edinburgh, p. 64',
				ia('b22012254_0007', 'n77'),
				['or 10 derims, salt, at a medium 8 per pataka', 'In 1769, the wakea was 80 salts']
			)
		]
	},
	{
		years: [1814, 1814],
		value: 15,
		low: 10,
		high: 20,
		alone: true,
		tier: 'D',
		source: 'pearce-1820',
		how: 'Nathaniel Pearce, who lived in Tigre, wrote about 1814 that at Gondar a bar passed at ten to twenty the dollar. The middle is taken.',
		cites: [
			read(
				'Pearce, N. (1820). A Small but True Account of the Ways and Manners of the Abyssinians. Transactions of the Literary Society of Bombay, vol. 2, p. 57 of the reprint',
				ia('s6id13658330', 'n70'),
				'in Gondar it passes from ten to twenty pieces the dollar'
			)
		]
	},
	{
		years: [1818, 1818],
		value: 8,
		low: 6,
		high: 10,
		alone: true,
		tier: 'D',
		source: 'pearce-1831',
		how: 'Pearce again, writing at Adwa in March 1818: at Gondar sometimes only ten to the dollar, and at times six. He was not there. The middle is taken.',
		cites: [
			read(
				'Pearce, N. (1831). The Life and Adventures of Nathaniel Pearce, vol. 2. London: Colburn and Bentley, p. 200',
				ia('lifeandadventur00coffgoog'),
				'In Gondar, the salt is more valuable, being sometimes ten pieces only per dollar, and at times as low as six.'
			)
		]
	},
	{
		years: [1830, 1830],
		value: 18.5,
		low: 15,
		high: 22,
		region: '1830s',
		tier: 'C',
		source: 'gobat-1834',
		how: 'Samuel Gobat in March 1830: 22 to the dollar at Gondar, but often not more than 15. The middle is taken.',
		cites: [
			read(
				'Gobat, S. (1834). Journal of a Three Years’ Residence in Abyssinia. London: Hatchard, p. 76',
				ia('journalathreeye00leegoog'),
				'At Gondar it is worth twenty-two, but often not more than fifteen.'
			)
		]
	},
	{
		years: [1833, 1833],
		value: 25,
		low: 22,
		high: 28,
		region: '1830s',
		tier: 'C',
		source: 'ruppell-1840',
		how: 'Eduard Rüppell in the spring of 1833: the thaler fell from 28 bars to 22 in Gondar’s market when the salt road was cut. The middle is taken.',
		cites: [
			read(
				'Rüppell, E. (1840). Reise in Abyssinien, vol. 2. Frankfurt, p. 231',
				ia('reiseinabyssinie02rupp'),
				'das Verhältniss des Thalers zum Salz von acht und zwanzig auf zwei und zwanzig Stück'
			)
		]
	},
	{
		years: [1836, 1836],
		value: 20,
		low: 20,
		high: 20,
		region: '1830s',
		tier: 'C',
		source: 'combes-tamisier-1838',
		how: 'Combes and Tamisier’s list of prices at Gondar, where they were early in 1836: 20 to the thaler.',
		cites: [
			read(
				'Combes, E. and Tamisier, M. (1838). Voyage en Abyssinie, vol. 4. Paris: Desessart, p. 111',
				ia('voyageenabyssin03goog'),
				'Sel à Gondar, pour un talari, 20'
			)
		]
	},
	{
		years: [1839, 1843],
		value: 32.5,
		low: 28,
		high: 40,
		region: '1830s',
		tier: 'C',
		source: 'ferret-galinier-1847',
		how: 'Two French missions at Gondar: 28 to 32 to the thaler in Lefebvre’s table, from 1839–43, and 30 to 40 in Ferret and Galinier’s, from 1840–43. The mean of their middles is taken (derived).',
		cites: [
			read(
				'Ferret, P. V. A. and Galinier, J. G. (1847). Voyage en Abyssinie, vol. 1. Paris: Paulin, p. 453',
				ia('voyageenabyssin00galigoog'),
				'Quantité de sels pour un thalaris'
			),
			read(
				'Lefebvre, T. Voyage en Abyssinie, vol. 2, Notice sur le commerce, p. 82',
				'https://www.e-rara.ch/download/pdf/7911808.pdf',
				'Le change d’un thaler en sels varie suivant les provinces.'
			)
		]
	},
	{
		years: [1862, 1862],
		value: 30,
		alone: true,
		tier: 'C',
		source: 'heuglin-1868',
		how: 'Theodor von Heuglin, at Gondar in January and February 1862: 30 to the thaler was the usual price.',
		cites: [
			read(
				'Heuglin, T. von (1868). Reise nach Abessinien. Jena: Costenoble, p. 252',
				ia('reisenachabessin00heug'),
				'in Gondar 30 Stücke für einen Thaler'
			)
		]
	},
	{
		years: [1873, 1874],
		value: 9.5,
		low: 9,
		high: 10,
		region: '1870s',
		tier: 'D',
		source: 'raffray-1876',
		how: 'Achille Raffray, in Ethiopia in 1873–74, was told on the road that a thaler bought nine or ten at Gondar, and thirty at Antalo, nearer the salt plain.',
		cites: [
			read(
				'Raffray, A. (1876). Abyssinie. Paris: Plon, p. 188',
				ia('abyssinie00raff', 'n217'),
				'à Gondar, neuf à dix'
			)
		]
	},
	{
		years: [1879, 1879],
		value: 10,
		region: '1870s',
		tier: 'C',
		source: 'matteucci-1880',
		how: 'Pellegrino Matteucci at Gondar’s market, about May 1879: ten bars, of about 400 g each, for a thaler.',
		cites: [
			read(
				'Matteucci, P. (1880). In Abissinia. Milan: Treves, p. 168',
				ia('inabissiniaviag01mattgoog', 'n193'),
				['di circa quattrocento grammi', 'e ne vendono dieci pezzi per un tallero']
			)
		]
	},
	{
		years: [1881, 1881],
		value: 20,
		alone: true,
		tier: 'C',
		source: 'rohlfs-1883',
		how: 'Gerhard Rohlfs at Gondar’s market in February 1881: twenty for a thaler. That is twice Matteucci’s count of 1879, and of heavier bars, so the two are not joined.',
		cites: [
			read(
				'Rohlfs, G. (1883). Meine Mission nach Abessinien. Leipzig: Brockhaus, p. 267',
				ia('meinemissionnac00rohlgoog'),
				'Der Thaler hatte hier einen Werth von zwanzig Amolen.'
			)
		]
	},
	{
		years: [1901, 1928],
		value: Math.sqrt(5.5 * 6),
		low: 5,
		high: 6,
		tier: 'D',
		source: 'powell-cotton-1902',
		how: 'An estimate, 5.7 bars to the thaler: the middle (geometric mean) of 5½ in 1900 and 6 in 1929. No rate was found between them, and prices differed from town to town.',
		cites: [
			read(
				'Powell-Cotton, P. H. G. (1902). A Sporting Trip through Abyssinia. London: Rowland Ward, p. 301',
				ia('sportingtripthro00powe'),
				'so low has the state of trade fallen that only five to six salts go to a dollar'
			)
		]
	},
	{
		years: [1900, 1900],
		value: 5.5,
		low: 5,
		high: 6,
		alone: true,
		tier: 'C',
		source: 'powell-cotton-1902',
		how: 'Percy Powell-Cotton in 1900: five or six to the dollar at Gondar, after raids had ruined its trade.',
		cites: [
			read(
				'Powell-Cotton, P. H. G. (1902). A Sporting Trip through Abyssinia. London: Rowland Ward, p. 301',
				ia('sportingtripthro00powe'),
				'so low has the state of trade fallen that only five to six salts go to a dollar'
			)
		]
	},
	{
		years: [1929, 1929],
		value: 6,
		low: 5,
		high: 7,
		alone: true,
		tier: 'C',
		source: 'norden-1930',
		how: 'Hermann Norden, on Gondar’s market: five to seven to a thaler, by the distance from the salt plain. The letters he prints put his visit early in 1929 (inference).',
		cites: [
			read(
				'Norden, H. (c. 1930). Durch Abessinien und Erythräa. Berlin: Scherl, p. 144',
				'https://digi.econbiz.de/viewer/fullscreen/1835107648/168',
				'Fünf bis sieben von ihnen haben den Wert eines Talers.'
			)
		]
	}
];

// ── Manillas ──────────────────────────────────────────────────────────────────
const NAANEN_1993 = (page: number, quote: string) =>
	read(
		`Naanen, B. (1993). Economy within an Economy: The Manilla Currency, Exchange Rate Instability and Social Conditions in South-Eastern Nigeria, 1900–48. Journal of African History 34 (3), p. ${page}`,
		`https://www.jstor.org/stable/183101?seq=${page - 424}`,
		quote
	);
const PRATTEN = (page: number, quote: string) =>
	read(
		`Pratten, D. (2007). The Man-Leopard Murders. Edinburgh University Press, p. ${page}`,
		`https://ora.ox.ac.uk/objects/uuid%3A40f3d06b-1626-4793-b1c4-62265f7c4611/files/m0cfd973d012521057c47ac06c7477e66#page=${page + 13}`,
		quote
	);
const TOBY = (page: number, quote: string) =>
	read(
		`Toby, E. (2023). Impact of British Currency in Colonial Annang Society. Uniuyo Journal of Humanities 27 (2), p. ${page}`,
		`https://www.uujh.org/pdf/664d18c8590e1.pdf#page=${page - 88}`,
		quote
	);
const UKANA = TOBY(94, 'Table 3: The Value of the Manillas and Tax Rate');
const MANILLA_KIND =
	'He averaged each year’s highest and lowest rates across the region, and doesn’t say which kinds of manilla they were for.';
/** From manillas to the shilling. */
const manillas = (
	[from, to]: [Year, Year],
	perShilling: number,
	p: Omit<Point, 'years' | 'value' | 'low' | 'high'> & { range?: [number, number] }
): Point => {
	const { range, ...rest } = p;
	return {
		years: [from, to],
		value: perShilling * 20,
		...(range ? { low: range[0] * 20, high: range[1] * 20 } : {}),
		...rest
	};
};
const FLAT = 'One figure serves 1915 to 1924, so it is no record of the market.';
/** Naanen (1993), table 1, p. 431, read on the page image: 1900 and 1901 are from his own sources. */
const NAANEN: [Year, Year, number, Tier, [number, number]?, string?, Citation?][] = [
	[
		1902,
		1902,
		16,
		'C',
		undefined,
		'It isn’t the rate of the okpoho, the largest kind, which the government fixed at four that year.',
		NAANEN_1993(
			434,
			'had to fix the rate of exchange at four perekule (okpoho) manillas to the shilling in 1902'
		)
	],
	[1903, 1903, 11.6, 'C'],
	[1904, 1905, 16, 'C'],
	[
		1906,
		1906,
		12,
		'C',
		[9, 12],
		'In Ikot Ekpene the official rate was 12 and traders gave nine.',
		NAANEN_1993(
			434,
			'traders in the district sold goods at the rate of nine manillas to the shilling'
		)
	],
	[1907, 1907, 12, 'C'],
	[1908, 1909, 10.5, 'C'],
	[1910, 1912, 12, 'C'],
	[1913, 1914, 10, 'C'],
	[1915, 1919, 6.5, 'D', undefined, FLAT],
	[
		1920,
		1920,
		6.5,
		'D',
		[3.5, 6.5],
		'One figure serves 1915 to 1924. In Ikot Ekpene in 1920 a silver shilling was 5, and a brass one or a note 3½.',
		TOBY(93, '5 Manilla One silver shilling')
	],
	[1921, 1924, 6.5, 'D', undefined, FLAT],
	[1925, 1925, 5.5, 'C'],
	[1926, 1927, 6.5, 'C'],
	[1928, 1929, 12.5, 'C', [7, 12.5], 'In Ukana it was 7.', UKANA],
	[1930, 1930, 12.5, 'C', [8, 12.5], 'In Ukana it was 8.', UKANA],
	[1931, 1931, 17, 'C', [12, 17], 'In Ukana it was 12.', UKANA],
	[1932, 1932, 13.5, 'C'],
	[1933, 1933, 15, 'C'],
	[1934, 1934, 20, 'C'],
	[1935, 1935, 11.5, 'C'],
	[
		1936,
		1936,
		6.5,
		'C',
		[5, 6.5],
		'Another history of the region says 5.',
		PRATTEN(179, '1 shilling was exchanged for 5 manillas')
	],
	[1937, 1937, 6.5, 'C'],
	[1938, 1940, 13.5, 'C'],
	[1941, 1941, 12, 'C'],
	[
		1942,
		1942,
		8,
		'C',
		[6, 13],
		'Within the year it went from 12 or 13 to between 6 and 8.',
		PRATTEN(180, 'from 12–13 manillas for a shilling to 6–8 for a shilling')
	],
	[1943, 1943, 8, 'C'],
	[1944, 1944, 7.5, 'C'],
	[
		1945,
		1945,
		6.5,
		'C',
		[5, 6.5],
		'It was 5 by the end of the war.',
		PRATTEN(179, 'by the end of the war one shilling was exchanged for just 5 manillas')
	],
	[1946, 1946, 5, 'C'],
	[1947, 1947, 5, 'C', [4, 5], 'At its dearest it was 4.', PRATTEN(258, 'to a high of 4 in 1947')],
	[
		1948,
		1948,
		4.75,
		'C',
		[4, 4.75],
		'From 1 October the government paid 3d each, 4 to the shilling.'
	]
];
const BELL = read(
	'Bell, A. S., “The Manilla Token”, The Numismatist, August 1950, p. 521',
	ia('Numismatist1950August', 'n55'),
	'The face values given were used in redeeming the manillas, pegged for the final period of six months.'
);
const MANILLA: Point[] = [
	manillas([1900, 1900], 12 / 1.25, {
		tier: 'C',
		source: 'southern-nigeria-1900',
		how: 'The government’s report for 1900 put a manilla at 1¼d on average: 9.6 to the shilling (derived). It adds that the value varied by district and season. The kind isn’t named.',
		cites: [
			read(
				'Colonial Office. Southern Nigeria: Report for 1900, p. 8',
				'https://www.wasc.org.uk/Colonial%20reports/Southern%20Nigeria%20colonial%20report%201900.pdf#page=8',
				'The estimated average value of brass rods is 2½d., of manillas, 1¼d.'
			)
		]
	}),
	manillas([1901, 1901], 16, {
		tier: 'C',
		source: 'southern-nigeria-1901',
		how: 'The government’s report for 1901 valued manillas at about ¾d: 16 to the shilling (derived). That was later the legal rate of one small kind, the atorni, so the fall from 1900 may be partly a change of kind (inference).',
		cites: [
			read(
				'Colonial Office. Southern Nigeria: Report for 1901, p. 6',
				'https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20reports%20SN/SN%20report%201901.pdf#page=7',
				'valued respectively at, approximately, 3d., ¾d.'
			)
		]
	}),
	...NAANEN.map(([from, to, rate, tier, range, more, cite]) =>
		manillas([from, to], rate, {
			tier,
			source: 'naanen-1993',
			...(range ? { range } : {}),
			how: `${rate} manillas to the shilling, by Naanen’s table (1993) from official reports. ${more ? `${more} ` : ''}${MANILLA_KIND}`,
			cites: [
				NAANEN_1993(
					431,
					'the rates in the table were arrived at by calculating the averages of the highest rates and the lowest rates each year'
				),
				...(cite ? [cite] : []),
				...(from === 1948 ? [BELL] : [])
			]
		})
	),
	manillas([1949, 1949], 4, {
		tier: 'B',
		source: 'bell-1950',
		how: 'The government’s redemption, from 1 October 1948 to 31 March 1949: 3d for an Okpoho, by far the most common kind, or 4 to the shilling (derived). It paid 1d for an Okombo and a halfpenny for an Abi. From 1 April manillas were no longer money.',
		cites: [BELL]
	})
];

export const TRADE_UNIT_SERIES: AncientSeries[] = [
	// 154 years part the copy of Jónsbók's price list from the contracts of the 1470s.
	{ id: 'X-ISV', hub: 'XAG', reach: 160, anchors: points('X-ISV', VADMAL) },
	{ id: 'X-MBV', hub: 'GBP', reach: 60, anchors: points('X-MBV', BEAVER) },
	{ id: 'X-LBN', hub: 'GBP', reach: 0, anchors: points('X-LBN', LABOUR) },
	// Six years part the prices of 2018 and 2024 (R-191).
	{ id: 'X-GBV', hub: 'GBP', reach: 6, anchors: points('X-GBV', CAPSULES) },
	// 17 years part the accounts of 2005 and 2022, and 8 those of 2012 and 2020 (R-191).
	{ id: 'X-USR', hub: 'USD', reach: 17, anchors: points('X-USR', MACKEREL) },
	{ id: 'X-USP', hub: 'USD', reach: 8, anchors: points('X-USP', PRISON_STAMPS) },
	// 1969–75 is left blank: the two prices are of two prisons (R-191).
	{ id: 'X-USG', hub: 'USD', reach: 0, anchors: points('X-USG', CIGARETTES) },
	{ id: 'X-BRC', hub: 'BRL', reach: 0, anchors: points('X-BRC', CARANDIRU_PACKS) },
	{ id: 'X-PTT', hub: 'EUR', reach: 0, anchors: points('X-PTT', PORTUGUESE_TOBACCO) },
	// 1830–68 is left blank: 40 years and two countries part the prices (R-191).
	{ id: 'X-GBT', hub: 'GBP', reach: 0, anchors: points('X-GBT', TICKET_PRICES) },
	// 18 years part the prices of 1890 and 1908 (R-191).
	{ id: 'X-UST', hub: 'USD', reach: 18, anchors: points('X-UST', SCRIP_PRICES) },
	// 1941 is left blank: a forced rate and a secret market's aren't joined (R-191).
	{ id: 'X-PLE', hub: 'X-DER', reach: 0, anchors: points('X-PLE', LODZ_RATES) },
	{ id: 'X-TRR', hub: 'SUR', reach: 0, anchors: points('X-TRR', TRANSFERABLE) },
	{ id: 'X-ETS', hub: 'X-ATT', reach: 10, anchors: points('X-ETS', SALT) },
	{ id: 'X-NGM', hub: 'GBP', reach: 0, anchors: points('X-NGM', MANILLA) },
	// 11 years part the prices of 1720 and 1731.
	{ id: 'X-VAT', hub: 'GBP', reach: 11, anchors: points('X-VAT', VIRGINIA_TOBACCO) },
	{ id: 'X-MDT', hub: 'GBP', reach: 0, anchors: points('X-MDT', MARYLAND_TOBACCO) },
	// 63 years part the prices of 1702 and 1765.
	{ id: 'X-NFC', hub: 'GBP', reach: 17, anchors: points('X-NFC', NEWFOUNDLAND_COD) },
	{ id: 'X-MYC', hub: 'X-PTR', reach: 0, anchors: points('X-MYC', MALACCA_CASH) },
	{ id: 'X-IDS', hub: 'X-PTR', reach: 0, anchors: points('X-IDS', PASAI_GOLD) },
	// The rates of 1599–1617 are 3 to 11 years apart, and the next comes 71 years later.
	{ id: 'X-IDM', hub: 'X-XSD', reach: 11, anchors: points('X-IDM', ACEH_MAS) },
	{ id: 'X-IDC', hub: 'NLG', reach: 0, anchors: points('X-IDC', MAKASSAR_MAS) },
	{ id: 'X-PHK', hub: 'X-XSD', reach: 0, anchors: points('X-PHK', SULU_CLOTH) },
	// 1636 and 1648 are 12 years apart; the other rates are 41 and 72 years off.
	{ id: 'X-KHM', hub: 'X-XSD', reach: 12, anchors: points('X-KHM', CAMBODIAN_MAS) },
	{ id: 'X-KHT', hub: 'X-THS', reach: 22, anchors: points('X-KHT', PRAK_BAT) },
	{ id: 'X-JPS', hub: 'X-JPR', reach: 5, anchors: points('X-JPS', STIPEND_RICE) },
	{ id: 'X-UGC', hub: 'INR', reach: 4, anchors: points('X-UGC', UGANDA_COWRIES) },
	{ id: 'X-SNG', hub: 'X-FRR', reach: 17, anchors: points('X-SNG', GUINEE) },
	{ id: 'X-XSK', hub: 'X-CNW', reach: 0, anchors: points('X-XSK', SILK) },
	// R-136
	{ id: 'X-MXQ', hub: 'X-MXC', reach: 0, anchors: points('X-MXQ', CLOAKS) },
	{ id: 'X-MXH', hub: 'X-XSD', reach: 0, anchors: points('X-MXH', AXES) },
	// 15 years part the sales of 1589 and 1604.
	{ id: 'X-BOC', hub: 'X-XSD', reach: 15, anchors: points('X-BOC', COCA) },
	// 18 years part the rates of 1621 and 1639, both three to the silver peso.
	{ id: 'X-PYH', hub: 'X-XSD', reach: 18, anchors: points('X-PYH', PESO_HUECO) },
	{ id: 'X-CLT', hub: 'X-XSD', reach: 20, anchors: points('X-CLT', BOARDS) },
	{ id: 'X-COT', hub: 'XAU', reach: 21, anchors: points('X-COT', CLOTHS) },
	{ id: 'X-BBS', hub: 'X-BBC', reach: 12, anchors: points('X-BBS', BARBADOS_SUGAR) },
	{ id: 'X-AGS', hub: 'X-XSD', reach: 0, anchors: points('X-AGS', LEEWARD_SUGAR) },
	// 80 to the dollar in 1877 and 120 in 1897, both among the Pomo and their neighbours
	{ id: 'X-USB', hub: 'USD', reach: 20, anchors: points('X-USB', CLAM_BEADS) },
	{ id: 'X-ECQ', hub: 'X-XSD', reach: 0, anchors: points('X-ECQ', CARATOS) },
	{ id: 'X-COQ', hub: 'XAU', reach: 0, anchors: points('X-COQ', FATHOMS) },
	// The longest gap between the taxes found is of three years.
	{ id: 'X-MAI', hub: 'X-MAC', reach: 3, anchors: points('X-MAI', CORN) },
	// 18 years part the rates of 1788 and 1806, all of about a dollar, though 1788’s may be two.
	{ id: 'X-USK', hub: 'X-XSD', reach: 18, anchors: points('X-USK', BUCKS) },
	// The longest gap joined is from 20 shillings a pound in 1718 to 14¾ in 1732.
	{ id: 'X-USS', hub: 'X-SCC', reach: 14, anchors: points('X-USS', TRADE_SKINS) },
	{ id: 'X-USM', hub: 'X-XSD', reach: 0, anchors: points('X-USM', CHUMASH_BEADS) },
	{ id: 'X-USL', hub: 'X-XSD', reach: 6, anchors: points('X-USL', DEERSKINS) },
	{ id: 'X-USY', hub: 'USD', reach: 0, anchors: points('X-USY', DENTALIUM) },
	{ id: 'X-VER', hub: 'X-XSD', reach: 0, anchors: points('X-VER', PEARLS) },
	{ id: 'X-BRA', hub: 'X-XSD', reach: 1, anchors: points('X-BRA', BRAZIL_SUGAR) },
	{ id: 'X-BRP', hub: 'X-PTR', reach: 11, anchors: points('X-BRP', MARANHAO_CLOTH) },
	{ id: 'X-USH', hub: 'X-XSD', reach: 5, anchors: points('X-USH', CHALKS) },
	{ id: 'X-USF', hub: 'X-XSD', reach: 0, anchors: points('X-USF', FRANKLIN) },
	{ id: 'X-BRK', hub: 'X-PTR', reach: 11, anchors: points('X-BRK', PARA_CACAO) }
];
export const TRADE_UNIT_CITES = CITES;
