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
import { CATTLE_MONEY, CATTLE_MONEY_CITES, CATTLE_MONEY_SERIES } from './cattle-money.js';
import {
	clarkWheat,
	englishWheat,
	florenceGoldRatios,
	CLARK_WHEAT_CITE,
	florentineLiraSilver,
	colonialPounds,
	europeanUnits,
	viennaPaperGulden
} from './allen-unger.js';
import type { Currency, CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { worstTier } from '../../../src/lib/domain/reliability.js';
import {
	book,
	bookText,
	citeText,
	doc,
	read,
	wiki,
	type Citation,
	type DocId,
	regneMilitaire1870,
	mccullough1983,
	shortt1925,
	wolbers1861,
	colombiaLaws1826,
	dargent2021,
	dunlop1847,
	heritage2014Honduras,
	lazo1888,
	scherzer1857,
	squier1855,
	squier1858,
	vera1899,
	wells1857,
	dalton1855,
	demerary1813,
	martin1834,
	martinGuiana1839,
	eckfeldt1842,
	eckfeldt1852,
	flatt1988,
	newGranadaLaws1845,
	simons1868
} from '../cite.js';
import {
	WEST_INDIES,
	WEST_INDIES_CITES,
	QUOTED_CITES,
	WEST_INDIES_PAR_CITES,
	paperDiscounts,
	westIndiesSeries
} from './mccusker.js';
import { GEORGIA_COLLAPSE, PRIMORYE, SOUTH_RUSSIA, UKRAINE_1919 } from './civil-war-roubles.js';
import { BIAFRA } from './biafra.js';
import { FAR_EAST_SERIES } from './far-east-roubles.js';
import { GUADELOUPE_CARRIED } from './guadeloupe-carried.js';
import {
	DELHI_STANDARDS,
	DEYELL_CURRENCIES,
	GUJARAT_STANDARDS,
	PRATIHARA_STANDARDS,
	SHAHI_STANDARDS
} from './deyell.js';
import {
	AEGINA_STANDARDS,
	ALMOHAD_STANDARDS,
	ALMORAVID_STANDARDS,
	BEFORE_1800,
	CORINTH_STANDARDS,
	CRUSADER_BEZANT_STANDARDS,
	EGYPT_TETRADRACHM_CITES,
	BENGAL_TANKA_STANDARDS,
	TREBIZOND_ASPER_STANDARDS,
	TRAM_STANDARDS,
	PORTUGUESE_LIBRA_STANDARDS,
	SWEDISH_MARK_STANDARDS,
	KYAT_STANDARDS,
	GENEVAN_FLORIN_STANDARDS,
	BREMEN_THALER_STANDARDS,
	BAOCHAO_STANDARDS,
	HUIZI_END_CITES,
	HUIZI_STRING,
	HUIZI_POINTS,
	KRAKOW_GROSZ_STANDARDS,
	PIEDMONTESE_LIRA_STANDARDS,
	VELLON_STANDARDS,
	LION_DOLLAR_STANDARDS,
	LUBECK_MARK_STANDARDS,
	PRAGUE_GROSCHEN_STANDARDS,
	PRUSSIAN_MARK_STANDARDS,
	REICHSTHALER_STANDARDS,
	TREMISSIS_STANDARDS,
	TYRE_STANDARDS,
	VIJAYANAGARA_STANDARDS,
	YUAN_PAPER_STANDARDS
} from './before-1800.js';
import { CONFEDERATE, CONFEDERATE_CITES } from './schwab.js';
import {
	CONTINENTAL,
	CONTINENTAL_CITES,
	CONTINENTAL_SERIES,
	NEW_EMISSION_SERIES
} from './phillips.js';
import { ASSIGNAT_SERIES, MANDAT_SERIES, PAPER_LIVRES, SEINE_CITES } from './seine.js';
import { pinkSheetYearly, SOETBEER_CITE, TROY_OUNCE, type BullionRatio } from './bullion.js';
import {
	BELKNAP,
	BRONSON,
	CONNECTICUT_PAPER,
	MASSACHUSETTS_PAPER,
	NEW_HAMPSHIRE_PAPER,
	RHODE_ISLAND_1786,
	RHODE_ISLAND_PAPER,
	RHODE_ISLAND_TABLE
} from './new-england.js';
import { BELKNAP_SCALE, wartimeAnchors } from './state-scales.js';
import { LIRA_GRAMS, VENICE_LIRA } from './venice-prices.js';
import { clioPoundFx } from './index.js';
import { LAST, livreAnchors, WAILLY_CITES } from './wailly.js';
import { COLLECTOR_CITES, COLLECTOR_CURRENCIES, COLLECTOR_SERIES } from './collector-currencies.js';
import {
	DANISH_MARK_BEFORE_1541,
	KABUL_RUPEE,
	MISSING_CITES,
	MISSING_CURRENCIES,
	MISSING_SERIES
} from './missing-currencies.js';
import { LIVESTOCK, LIVESTOCK_CITES, LIVESTOCK_SERIES } from './livestock.js';
import { GAPS_BEFORE_1800_CITES, withGaps } from './gaps-before-1800.js';
import { OLDER_CITES, OLDER_MONEY, OLDER_SERIES } from './older-money.js';
import { TRANSNISTRIAN_CURRENCIES } from './transnistria.js';
import { SOMALILAND_CURRENCY } from './somaliland.js';
import { DANISH_COURANT_NOTES, SWEDISH_RIKSGALDS } from './gap-years-r024.js';
import { AMERICAN_WAGES, AMERICAN_WAGE_CITES, BORAH_CACAO } from './american-goods.js';
import { TRADE_UNITS, TRADE_UNIT_CITES, TRADE_UNIT_SERIES } from './trade-units.js';
import { cachedSheets } from './xlsx.js';

/** Years apart two points may be and still be joined (E): the denarius's debasement of 100–300 CE. */
export const REACH = 100;

export const ANCIENT: Currency[] = [
	...DEYELL_CURRENCIES,
	...BEFORE_1800,
	...WEST_INDIES,
	...CONFEDERATE,
	...CONTINENTAL,
	...PAPER_LIVRES,
	...TRADE_UNITS,
	...MISSING_CURRENCIES,
	...COLLECTOR_CURRENCIES,
	...OLDER_MONEY,
	...LIVESTOCK,
	...CATTLE_MONEY,
	...TRANSNISTRIAN_CURRENCIES,
	SOMALILAND_CURRENCY,
	{
		id: 'X-XRD',
		name: 'Roman denarius',
		aliases: ['denarius', 'denarii', 'Rome', 'Roman Republic', 'Roman Empire', 'Roman silver'],
		minorUnits: 2,
		issuers: ['X-ROM'],
		region: 'europe',
		validFrom: -210,
		// From 301 a unit of account, counted in Egypt's papyri to 388.
		validTo: 388,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Denarius'
	},
	{
		id: 'X-XRS',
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
		issuers: ['X-ROM', 'X-BYZ'],
		region: 'europe',
		validFrom: 312,
		validTo: 1092,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Solidus (coin)'
	},
	{
		id: 'X-XMS',
		name: 'Merovingian solidus',
		aliases: [
			'Merovingian gold',
			'Frankish solidus',
			'sou',
			'Merovingian tremissis',
			'triens',
			'Francia',
			'Merovingian'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Gold struck in Francia from the coins in the emperors' names to the end of gold striking,
		// about 675 (Blet-Lemarquand, Bompaire and Morrisson 2010, p. 179); the tremissis, a third.
		validFrom: 575,
		validTo: 675,
		kind: 'national',
		metal: 'XAU',
		// No article on the Merovingian gold: the tremissis's covers the Franks' coin, most of what they struck.
		wiki: 'Tremissis'
	},
	{
		id: 'X-XUD',
		name: 'Umayyad dinar',
		aliases: [
			'gold dinar',
			'dinar',
			'mithqal',
			'Umayyad',
			'Abd al-Malik',
			'caliphate',
			'Islamic dinar'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Abd al-Malik's reformed dinar, AH 77 (696–697), to the end of the Umayyad caliphate (750).
		validFrom: 697,
		validTo: 750,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Gold dinar'
	},
	{
		id: 'X-XAD',
		name: 'Abbasid dinar',
		aliases: [
			'gold dinar',
			'dinar',
			'mithqal',
			'Abbasid',
			'Abbasids',
			'Baghdad',
			'Madinat al-Salam',
			'caliphate',
			'Islamic dinar'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The Abbasid caliphate, 750, to the fall of Baghdad, 1258; valued throughout, 1102–1200 by joining (Ehrenkreutz).
		validFrom: 750,
		validTo: 1258,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-XAH',
		name: 'Abbasid dirham',
		aliases: [
			'dirham',
			'dirhem',
			'silver dirham',
			'Abbasid',
			'Abbasids',
			'Baghdad',
			'caliphate',
			'Islamic dirham'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The Abbasid caliphate, 750, to the fall of Baghdad, 1258; valued to 999 (debased after).
		validFrom: 750,
		validTo: 1258,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XDH',
		name: 'Umayyad dirham',
		aliases: [
			'dirham',
			'dirhem',
			'silver dirham',
			'Umayyad',
			'Abd al-Malik',
			'Wasit',
			'Islamic dirham'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Abd al-Malik's reformed silver coin, AH 79 (698), to the end of the Umayyad caliphate (750).
		validFrom: 698,
		validTo: 750,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Dirham'
	},
	{
		id: 'X-XFD',
		name: 'Frankish denier',
		aliases: [
			'denier',
			'deniers',
			'denarius novus',
			'Merovingian denier',
			'Carolingian denier',
			'Francia',
			'Frankish Empire',
			'Carolingian Empire',
			'Charlemagne',
			'Frankish silver'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The silver denier from the 670s to the death of Charles the Bald (877), whose last reform
		// (Pîtres, 864) is where the sources' series of finenesses ends.
		validFrom: 675,
		validTo: 877,
		kind: 'national',
		metal: 'XAG',
		// "Denier" is a disambiguation page (2026-12-14); this one's lead is the Frankish coin's.
		wiki: 'French denier'
	},
	{
		id: 'X-XEP',
		name: 'English penny (before 1209)',
		aliases: [
			'penny',
			'pence',
			'Anglo-Saxon penny',
			'Norman penny',
			'Offa',
			'Alfred the Great',
			'Anglo-Saxon England',
			'Kingdom of England',
			'Mercia',
			'Wessex',
			'Tealby penny',
			'Short Cross'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Offa's pennies of the 760s to the eve of the pound sterling's data (GBP from 1209).
		validFrom: 765,
		validTo: 1208,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Penny (English coin)'
	},
	{
		id: 'X-XLT',
		name: 'French livre tournois',
		aliases: [
			'livre',
			'livre tournois',
			'livres',
			'denier tournois',
			'sou',
			'sol',
			'Kingdom of France',
			'France',
			'Saint Louis',
			'Philip IV'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Wailly's tables from Saint Louis's coinage to February 1793; then the franc of 1795.
		validFrom: 1258,
		validTo: LAST,
		kind: 'national',
		// Prices in livres: France's index before Clio Infra's is Paris's (R-046).
		economy: 'FR',
		metal: 'XAG',
		wiki: 'Livre tournois'
	},
	{
		id: 'X-XAR',
		name: 'Athenian drachma',
		aliases: [
			'drachma',
			'drachmae',
			'drachmai',
			'drachm',
			'Attic drachma',
			'tetradrachm',
			'owl',
			'obol',
			'mina',
			'talent',
			'Athens',
			'Classical Greece',
			'ancient Greece',
			'Hellenistic'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-079 (2026-12-16), by the user's decision: from the first coins of Athens, the
		// Wappenmünzen, on the Attic standard from Peisistratos' return in 546 (Kroll 1993, p. 5;
		// SILVER), to the end of the New Style silver in 42/1 BCE, when Athens took the denarius
		// (Kroll 1993, p. 15).
		validFrom: -545,
		validTo: -41,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Ancient drachma'
	},
	{
		id: 'X-NYC',
		name: 'New York pound',
		aliases: [
			'New York currency',
			'York money',
			'pound',
			'colonial pound',
			'Province of New York',
			'New York'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// The colony's pound of account, as McCusker's rates on London give it (Allen–Unger).
		validFrom: 1683,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'New York pound'
	},
	{
		id: 'X-PAC',
		name: 'Pennsylvania pound',
		aliases: [
			'Pennsylvania currency',
			'pound',
			'colonial pound',
			'Province of Pennsylvania',
			'Philadelphia',
			'Pennsylvania'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		validFrom: 1683,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Pennsylvania pound'
	},
	{
		id: 'X-VAC',
		name: 'Virginia pound',
		aliases: [
			'Virginia currency',
			'pound',
			'colonial pound',
			'Colony of Virginia',
			'Chesapeake',
			'Virginia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		validFrom: 1691,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Virginia pound'
	},
	{
		id: 'X-MAC',
		name: 'Massachusetts pound',
		aliases: [
			'Massachusetts currency',
			'old tenor',
			'lawful money',
			'pine tree shilling',
			'colonial pound',
			'Massachusetts Bay',
			'Boston',
			'New England',
			'Massachusetts'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the pine-tree shillings of 1652 until the US dollar.
		validFrom: 1652,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Massachusetts pound'
	},
	{
		id: 'X-CTC',
		name: 'Connecticut pound',
		aliases: [
			'Connecticut currency',
			'old tenor',
			'lawful money',
			'colonial pound',
			'New England',
			'Connecticut'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From its first paper money of 1709 (Wikipedia).
		validFrom: 1709,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Connecticut pound'
	},
	{
		id: 'X-RIC',
		name: 'Rhode Island pound',
		aliases: [
			'Rhode Island currency',
			'old tenor',
			'lawful money',
			'colonial pound',
			'New England',
			'Newport',
			'Rhode Island'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From its first paper money of 1710 (Wikipedia).
		validFrom: 1710,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Rhode Island pound'
	},
	{
		id: 'X-NHC',
		name: 'New Hampshire pound',
		aliases: [
			'New Hampshire currency',
			'old tenor',
			'lawful money',
			'colonial pound',
			'New England',
			'Portsmouth',
			'New Hampshire'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From its first paper money of 1709 (Wikipedia).
		validFrom: 1709,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'New Hampshire pound'
	},
	{
		id: 'X-NJC',
		name: 'New Jersey pound',
		aliases: ['New Jersey currency', 'colonial pound', 'Province of New Jersey', 'New Jersey'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the first year in McCusker’s table (Allen–Unger).
		validFrom: 1703,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'New Jersey pound'
	},
	{
		id: 'X-DEC',
		name: 'Delaware pound',
		aliases: ['Delaware currency', 'Three Lower Counties', 'colonial pound', 'Delaware'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From its first paper money of 1723 (Wikipedia).
		validFrom: 1723,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Delaware pound'
	},
	{
		id: 'X-MDC',
		name: 'Maryland pound',
		aliases: ['Maryland currency', 'colonial pound', 'Province of Maryland', 'Maryland'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the first year in McCusker’s table (Allen–Unger).
		validFrom: 1702,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Maryland pound'
	},
	{
		id: 'X-NCC',
		name: 'North Carolina pound',
		aliases: [
			'North Carolina currency',
			'proclamation money',
			'colonial pound',
			'Province of North Carolina',
			'North Carolina'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the first year in McCusker’s table (Allen–Unger).
		validFrom: 1715,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'North Carolina pound'
	},
	{
		id: 'X-SCC',
		name: 'South Carolina pound',
		aliases: [
			'South Carolina currency',
			'colonial pound',
			'Province of South Carolina',
			'Charleston',
			'Charles Town',
			'South Carolina'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the first year in McCusker’s table (Allen–Unger).
		validFrom: 1699,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'South Carolina pound'
	},
	{
		id: 'X-GAC',
		name: 'Georgia pound',
		aliases: ['Georgia currency', 'colonial pound', 'Province of Georgia', 'Savannah', 'Georgia'],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From its first paper money of 1735 (Wikipedia); McCusker’s rates only from 1765.
		validFrom: 1735,
		validTo: 1793,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Georgia pound'
	},
	{
		id: 'X-ESB',
		name: 'Catalan lliura',
		aliases: [
			'lliura barcelonina',
			'libra catalana',
			'Barcelona pound',
			'sou',
			'diner',
			'Catalonia',
			'Barcelona',
			'Crown of Aragon'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Feliu’s series, 1491–1808; a money of account until the peseta.
		validFrom: 1491,
		validTo: 1808,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-ESV',
		name: 'Valencian lliura',
		aliases: [
			'lliura valenciana',
			'libra valenciana',
			'sou',
			'diner',
			'Valencia',
			'Kingdom of Valencia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Hamilton’s diner, 1351–1500, then Feliu’s series, 1501–1800.
		validFrom: 1351,
		validTo: 1800,
		kind: 'national',
		// Valencia's own prices, 1413–1785 (sources/valencia-prices.ts, R-157).
		economy: 'ES-VC',
		metal: 'XAG'
	},
	{
		id: 'X-ESY',
		name: 'Majorcan lliura',
		aliases: [
			'lliura mallorquina',
			'libra mallorquina',
			'sou',
			'diner',
			'Majorca',
			'Mallorca',
			'Balearic Islands'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Feliu’s series, 1500–1800.
		validFrom: 1500,
		validTo: 1800,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-SED',
		name: 'Swedish daler of account',
		aliases: [
			'daler',
			'daler kopparmynt',
			'daler silvermynt',
			'mark',
			'öre',
			'Swedish mark',
			'Sweden',
			'Sweden-Finland',
			'Finland'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The daler of 4 marks from 1534; the daler kopparmynt from 1624; the riksdaler from 1777.
		validFrom: 1534,
		validTo: 1776,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-DES',
		name: 'South German gulden',
		aliases: [
			'Süddeutscher Gulden',
			'gulden',
			'florin',
			'kreuzer',
			'Kreuzer',
			'Frankfurt',
			'Bavaria',
			'Baden',
			'Württemberg',
			'Hohenzollern',
			'Germany'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// From the Leipzig standard of 1690; withdrawn from 1 January 1876 for the mark.
		validFrom: 1690,
		validTo: 1875,
		economy: 'DE',
		kind: 'national',
		metal: 'XAG',
		wiki: 'South German gulden'
	},
	{
		id: 'X-ITN',
		name: 'Neapolitan ducat (Two Sicilies ducat)',
		aliases: [
			'ducato',
			'ducato napoletano',
			'Neapolitan ducat',
			'grana',
			'grano',
			'carlino',
			'tornese',
			'piastra',
			'Naples',
			'Kingdom of the Two Sicilies',
			'Sicily'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The ducat of account of 10 carlini, 100 grana: from Alfonso I's carlino of 1442, the first standard Galiani
		// gives (R-139; data-starts.ts); the Kingdom of the Two Sicilies from 1816, the silver standard of 1818.
		validFrom: 1442,
		validTo: 1861,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Two Sicilies ducat'
	},
	{
		id: 'X-ITO',
		name: 'Sicilian onza',
		aliases: [
			'onza siciliana',
			'oncia',
			'oncia siciliana',
			'onze',
			'onzie',
			'tarì',
			'scudo siciliano',
			'Kingdom of Sicily',
			'Sicily',
			'Palermo'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-122, R-139. From the pragmatic of 1531 (data-starts.ts), with no value for 1607–1696, to 1839: Sicily was
		// to count in ducats from 1821, but still counted in onze until a second order took effect on 1 January 1840.
		validFrom: 1531,
		validTo: 1839,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-ITR',
		name: 'Roman scudo',
		aliases: [
			'scudo romano',
			'scudo pontificio',
			'Papal scudo',
			'baiocco',
			'baiocchi',
			'paolo',
			'Papal States',
			'Rome'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-120. From the silver of 1753 (Liganda): scudi were struck long before (data-starts.ts).
		validFrom: 1753,
		validTo: 1866,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Roman scudo'
	},
	{
		id: 'X-ITH',
		name: 'Papal lira',
		aliases: ['lira pontificia', 'lire', 'Papal States', 'Rome'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-120.
		validFrom: 1866,
		validTo: 1870,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Papal lira'
	},
	{
		id: 'X-ITS',
		name: 'Sardinian lira',
		aliases: ['lira sarda', 'lira nuova', 'lire', 'Kingdom of Sardinia', 'Piedmont', 'Savoy'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-120. The new lira of 1816, not the old Piedmontese one or the island's.
		validFrom: 1816,
		validTo: 1861,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Sardinian lira'
	},
	{
		id: 'X-ITK',
		name: 'Italian lira (1806–1823)',
		aliases: [
			'Napoleonic lira',
			'lira italiana',
			'lire',
			'Kingdom of Italy',
			'Lombardy',
			'Venetia',
			'Milan',
			'Venice'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The Napoleonic Kingdom of Italy's lira, by the decree of 21 March 1806, kept in
		// Lombardy–Venetia until the Austrian lira of 1 November 1823 (Liganda).
		validFrom: 1806,
		validTo: 1823,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Italian lira'
	},
	{
		id: 'X-ITE',
		name: 'Italian lira (1848–1849)',
		aliases: [
			'lira italiana',
			'lire',
			'Republic of San Marco',
			'Venetian Republic',
			'Venice',
			'Venetia',
			'Lombardy',
			'Milan'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The lira the provisional governments of Venice and Lombardy coined in the revolution of
		// 1848–49, demonetised when Austria returned (Liganda).
		validFrom: 1848,
		validTo: 1849,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Republic of San Marco'
	},
	{
		id: 'X-ITT',
		// Not "Italian lira (1859–1861)": that would join the Italian lira's entry as an earlier code.
		name: 'Tuscan provisional lira (1859–1860)',
		aliases: ['Italian lira', 'lira italiana', 'lire', 'Tuscany', 'Florence'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Tuscany's provisional lira, equal to the Sardinian, from the fiorino of 1859 to Tuscany's
		// annexation by Sardinia in March 1860.
		validFrom: 1859,
		validTo: 1860,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Italian lira'
	},
	{
		id: 'X-ITV',
		name: 'Lombardo-Venetian lira',
		aliases: [
			'lira austriaca',
			'Austrian lira',
			'svanzica',
			'lire',
			'Lombardy',
			'Venetia',
			'Milan',
			'Venice'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-120. By the decree of 1 November 1823, to its demonetisation on 31 October 1858.
		validFrom: 1823,
		validTo: 1858,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Lombardo-Venetian lira'
	},
	{
		id: 'X-MTS',
		name: 'Maltese scudo',
		aliases: ['scudo maltese', 'skud Malti', 'scudi', 'tarì', 'Knights of Malta', 'Malta'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// R-120. From the silver of about 1755 (data-starts.ts) to sterling's introduction on 25 December 1825.
		validFrom: 1755,
		validTo: 1825,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Maltese scudo'
	},
	{
		id: 'X-ETM',
		name: 'Ethiopian birr (1894–1936)',
		aliases: ['talari', 'thaler', 'Menelik dollar', 'Menelik talari', 'Abyssinia', 'Ethiopia'],
		minorUnits: 2,
		issuers: ['ET'],
		region: 'africa',
		// R-119. From Menelik's first coins to Italy's lira.
		validFrom: 1894,
		validTo: 1936,
		kind: 'national',
		economy: 'ET',
		metal: 'XAG',
		wiki: 'Ethiopian birr'
	},
	{
		id: 'X-UZB',
		name: 'Bukharan tenga',
		aliases: ['tanga', 'таньга', 'теньга', 'tenge', 'Bukhara', 'Bokhara', 'Emirate of Bukhara'],
		minorUnits: 2,
		// R-124. From the emirate of 1785 to its end in September 1920.
		issuers: ['UZ'],
		region: 'asia',
		validFrom: 1785,
		validTo: 1920,
		kind: 'national',
		// Prices at Katta-Kurgan, 1862–71 (YEARBOOK_CPI).
		economy: 'UZ',
		wiki: 'Bukharan tenga'
	},
	{
		id: 'X-UZV',
		name: 'Khivan tenga',
		aliases: [
			'Khwarazmi tenga',
			'Khorezm tenga',
			'tanga',
			'теньга',
			'Khiva',
			'Khwarazm',
			'Khanate of Khiva'
		],
		minorUnits: 2,
		// R-124. 1819 is the first year with a value (data-starts.ts). Wikipedia ends the old coin in 1873, but it was still in use in 1913.
		issuers: ['UZ'],
		region: 'asia',
		validFrom: 1819,
		validTo: 1920,
		kind: 'national',
		wiki: 'Khwarazmi tenga'
	},
	{
		id: 'X-UZQ',
		name: 'Kokandi tenga',
		aliases: ['kokan', 'кокан', 'tanga', 'Kokand', 'Khokand', 'Khoqand', 'Khanate of Kokand'],
		minorUnits: 2,
		// R-124. 1813 is the first year of figures, not of the coin (data-starts.ts); Russia annexed the khanate in 1876.
		issuers: ['UZ'],
		region: 'asia',
		validFrom: 1813,
		validTo: 1876,
		kind: 'national',
		wiki: 'Kokand tenga'
	},
	{
		id: 'X-XTB',
		name: 'Tibetan tangka',
		aliases: ['trangka', 'tam', 'Gaden tangka', 'Lhasa', 'Tibet'],
		minorUnits: 2,
		// R-119. Its issuer is Tibet, by the user's decision (2026-12-19).
		issuers: ['X-TIB'],
		region: 'asia',
		// “In 1763/4 and 1785 the first tangkas were minted in Tibet”; Nepal had struck them for it from about 1640.
		validFrom: 1763,
		validTo: 1941,
		kind: 'national',
		wiki: 'Tibetan tangka'
	},
	{
		id: 'X-BEB',
		name: 'Brabant groot',
		aliases: [
			'groot Brabants',
			'Brabant groat',
			'gros de Brabant',
			'groten',
			'Brabant',
			'Antwerp',
			'Brussels',
			'Leuven',
			'Burgundian Netherlands'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Van der Wee's series, 1363–1601; 3 to the stuiver from 1434.
		validFrom: 1363,
		validTo: 1601,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-BEG',
		name: 'Flemish pound',
		aliases: [
			'pond groot',
			'pond Vlaams',
			'pound groat',
			'livre de gros',
			'groot',
			'groat',
			'Flanders',
			'Bruges',
			'Ghent',
			'Burgundian Netherlands'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Munro's ordinances, 1300–1482 (in force to 1484); a money of account into the 18th century.
		validFrom: 1300,
		validTo: 1484,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-ROW',
		name: 'Wallachian leu',
		aliases: ['leu', 'lei', 'para', 'parale', 'Wallachia', 'Țara Românească', 'Romania', 'piastre'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Popa's series, 1774–1831; then the Organic Regulation's rating to the leu of 1867.
		validFrom: 1774,
		validTo: 1866,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-ATP',
		name: 'Viennese pfund',
		aliases: [
			'Pfund Pfennig',
			'pound of pfennigs',
			'Wiener Pfennig',
			'pfennig',
			'Austria',
			'Vienna',
			'Habsburg'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Pribram’s series from 1354; the convention gulden (X-AHG) from 1754.
		validFrom: 1354,
		validTo: 1753,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Pfennig'
	},
	{
		id: 'X-ESN',
		name: 'Navarrese penny',
		aliases: ['dinero', 'Navarrese dinero', 'Navarre', 'Kingdom of Navarre', 'Pamplona'],
		minorUnits: 0,
		issuers: [],
		region: 'europe',
		// Hamilton's series as Allen–Unger gives it.
		validFrom: 1351,
		validTo: 1451,
		kind: 'national',
		metal: 'XAG'
		// No article: Wikipedia's "Kingdom of Navarre" is about the state, not its money.
	},
	{
		id: 'X-ITP',
		name: 'Pisan lira',
		aliases: ['lira pisana', 'Pisa', 'Republic of Pisa', 'denaro pisano', 'Tuscany'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Malanima's series to 1406, when Florence took Pisa; the Florentine lira (X-XFL) after.
		validFrom: 1252,
		validTo: 1406,
		kind: 'national',
		metal: 'XAG'
		// No article: Wikipedia's "Republic of Pisa" is about the state, not its money.
	},
	{
		id: 'X-RUA',
		name: 'Russian assignat ruble',
		aliases: [
			'assignat',
			'assignation ruble',
			'ассигнация',
			'ассигнационный рубль',
			'paper ruble',
			'Russia',
			'Russian Empire'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Paper, valued yearly against the silver ruble (Russian Wikipedia's table), to the
		// reform of 1839–1843, which fixed it at 3.5 to the silver ruble.
		validFrom: 1769,
		validTo: 1843,
		kind: 'national',
		wiki: 'Assignation ruble'
	},
	{
		id: 'X-DEF',
		name: 'Frankfurt pfennig',
		aliases: ['pfennig', 'Frankfurt penny', 'heller', 'Frankfurt', 'Frankfurt am Main'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// From the royal mint's first pfennigs: “Frankfurt war ab etwa 1160 königliche Münzstätte, die
		// gleichermaßen Wetterauer Brakteaten sowie Pfennige und halbe Pfennige (Hälblinge) … herstellte”
		// (Schneider 2010, p. 103; R-091), C. Valued from 1349 by Metz's series (Allen–Unger), until the
		// South German gulden of 240 pfennigs on the Leipzig standard of 1690 (X-DES).
		validFrom: 1160,
		validTo: 1689,
		economy: 'DE',
		kind: 'national',
		metal: 'XAG',
		wiki: 'South German gulden'
	},
	{
		id: 'X-DEA',
		name: 'Cologne albus',
		aliases: [
			'albus',
			'Weißpfennig',
			'Weisspfennig',
			'Rechenalbus',
			'Cologne',
			'Köln',
			'Electorate of Cologne',
			'Rhineland'
		],
		minorUnits: 0,
		issuers: [],
		region: 'europe',
		// The albus of account, from Allen–Unger's series after Ebeling and Irsigler (the Raderalbus from
		// 1512), then Metz's from 1704 (metz.ts) to 1815.
		validFrom: 1386,
		validTo: 1815,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Albus'
	},
	{
		id: 'X-DKM',
		name: 'Danish mark',
		aliases: ['mark', 'skilling', 'Danish skilling', 'Denmark', 'Copenhagen', 'Denmark–Norway'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// 240 pennies, then 16 skilling from 1397; the rigsdaler courant of 6 marks (X-DKC) from 1713.
		// Valued from King Valdemar's survey of 1231 (R-140); Allen and Unger's series begins in 1541.
		validFrom: 1231,
		validTo: 1712,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Danish rigsdaler'
	},
	{
		id: 'X-ITG',
		name: 'Genoese lira',
		aliases: [
			'lira genovese',
			'lira fuori banco',
			'lira moneta buona',
			'Genoa',
			'Republic of Genoa',
			'Liguria'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Malanima’s series from 1252; the Republic ended in 1797.
		validFrom: 1252,
		validTo: 1797,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Genoese lira'
	},
	{
		id: 'X-ITM',
		name: 'Milanese lira',
		aliases: ['lira milanese', 'Milan', 'Duchy of Milan', 'Lombardy', 'scudo'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Malanima’s series from 1252; replaced by the Napoleonic Italian lira in 1806.
		validFrom: 1252,
		validTo: 1806,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Milanese lira'
	},
	{
		id: 'X-USW',
		name: 'Wampum (white bead)',
		// No sign of its own: strung beads (Unicode has no wampum) (Noto Emoji; drawn by the app's font).
		symbol: '📿',
		symbolSource: 'emoji',
		aliases: [
			'wampum',
			'peag',
			'peak',
			'sewant',
			'seawant',
			'shell beads',
			'New Netherland',
			'New Amsterdam',
			'New England'
		],
		minorUnits: 0,
		issuers: [],
		region: 'americas',
		// Legal tender in New England from 1637; briefly in North Carolina in 1710.
		validFrom: 1637,
		validTo: 1710,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Wampum'
	},
	{
		id: 'X-MXC',
		name: 'Mesoamerican cacao bean',
		// No sign in Unicode: 🫘, which the app's font draws as the Codex Mendoza's load of cacao
		// (NOTATIONS, derived-glyphs.ts).
		symbol: '🫘',
		symbolSource: 'emoji',
		aliases: [
			'cacao',
			'cocoa bean',
			'cacao bean',
			'Aztec',
			'Aztec Empire',
			'Mexica',
			'Maya',
			'Mesoamerica',
			'New Spain',
			'Mexico'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// Money "by at least 400 BC"; still in use at the end of the colonial period.
		validFrom: -399,
		validTo: 1821,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Cocoa bean'
	},
	{
		id: 'X-EGB',
		name: 'Egyptian deben (of copper)',
		aliases: [
			'deben',
			'dbn',
			'kite',
			'qedet',
			'pharaoh',
			'New Kingdom',
			'Ramesside',
			'Deir el-Medina',
			'ancient Egypt',
			'Egypt'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// A weight of copper used to value goods, not a coin: the Old and Middle Kingdoms' deben of
		// about 28 g from about 2700 BCE, the New Kingdom's of about 91 g, 1550–1070 BCE.
		validFrom: -2699,
		validTo: -1069,
		kind: 'other',
		metal: 'XAG',
		wiki: 'Deben (unit)'
	},
	{
		id: 'X-EGG',
		name: 'Egyptian deben (of gold)',
		aliases: [
			'gold deben',
			'deben',
			'dbn',
			'Old Kingdom',
			'Middle Kingdom',
			'pharaoh',
			'ancient Egypt',
			'Egypt'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// A weight of gold of about 13.6 g used to value goods, Old Kingdom to Second Intermediate
		// Period (about 2700–1550 BCE), valued here in silver.
		validFrom: -2699,
		validTo: -1550,
		kind: 'other',
		metal: 'XAG',
		wiki: 'Deben (unit)'
	},
	{
		id: 'X-TNC',
		name: 'Carthaginian shekel',
		aliases: ['Carthage', 'Carthaginian', 'Punic', 'shekel', 'electrum shekel', 'Tunisia'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// From the first silver (Series I, 410–390 BCE) to the city's fall in 146 BCE.
		validFrom: -409,
		validTo: -146,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Carthaginian currency'
	},
	{
		id: 'X-EGA',
		name: 'Mamluk ashrafi',
		aliases: [
			'ashrafi',
			'ašrafī',
			'ashrafi dinar',
			'Mamluk',
			'Mamluks',
			'Barsbay',
			'Cairo',
			'Egypt',
			'Syria',
			'gold coin'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// From Barsbay's first issue in 1425 (Bacharach; Fragner has 810/1407–08) until the Ottoman
		// conquest of 1517.
		validFrom: 1425,
		validTo: 1517,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Ashrafi'
	},
	{
		id: 'X-IRT',
		name: 'Iranian tūmān',
		aliases: [
			'toman',
			'tuman',
			'tūmān',
			'dinar',
			'ashrafi',
			'ašrafī',
			'Safavid',
			'Afsharid',
			'Zand',
			'Qajar',
			'Persia',
			'Iran'
		],
		minorUnits: 0,
		issuers: [],
		region: 'asia',
		// The money of account of 10,000 silver dinars, from Shah Esmāʿīl I (1501) until the qiran of
		// 1,000 dinars (1825).
		validFrom: 1501,
		validTo: 1824,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Iranian toman'
	},
	{
		id: 'X-HUD',
		name: 'Hungarian gold florin (ducat)',
		aliases: [
			'forint',
			'florin',
			'florentinus',
			'ducat',
			'Hungarian ducat',
			'gold forint',
			'Charles Robert',
			'Kingdom of Hungary',
			'Hungary'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// From Charles Robert's florentinus of 1325 until the Austrian gulden (1754); ducats were struck
		// as trade coins until 1915.
		validFrom: 1325,
		validTo: 1753,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Ducat'
	},
	{
		id: 'X-IEB',
		name: 'Milch cow (Ireland)',
		// No sign of its own: a cow (Noto Emoji; drawn by the app's font).
		symbol: '🐄',
		symbolSource: 'emoji',
		aliases: [
			'cow',
			'bó',
			'bo',
			'milch cow',
			'cattle',
			'sét',
			'set',
			'cumal',
			'scruple',
			'screpall',
			'Ireland',
			'early Irish law',
			'Brehon law'
		],
		minorUnits: 0,
		issuers: [],
		region: 'europe',
		// The law texts of the 7th–8th centuries (Kelly); still a currency "long after the Norman
		// invasion" (Kelly, p. 587). Valued by the laws and annals to 1161, then by prices from 1210 on: the
		// king's accounts, the courts, leases and wills (R-187).
		validFrom: 600,
		validTo: 1500,
		kind: 'national',
		// No article: Wikipedia's "Early Irish law" says nothing of the cow as money.
		metal: 'XAG'
	},
	{
		id: 'X-XOX',
		name: 'Ox (early Greece)',
		// No sign of its own: an ox (Noto Emoji; drawn by the app's font).
		symbol: '🐂',
		symbolSource: 'emoji',
		aliases: ['ox', 'oxen', 'bous', 'βοῦς', 'cattle', 'beeves', 'Homer', 'Solon', 'ancient Greece'],
		minorUnits: 0,
		issuers: [],
		region: 'europe',
		// Homer counts worth in oxen, his poems usually put in the 8th century BCE; Draco's laws did too, about
		// 621. Only the year of Solon's (594 BCE) has a value in metal (R-089). Later prices are cattle's
		// (athens-cattle.ts): by then coins were the money, and an ox was a thing bought with them.
		validFrom: -749,
		validTo: -593,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-INW',
		name: 'Cowrie (Bengal)',
		aliases: [
			'cowrie',
			'cowries',
			'cowry',
			'kauri',
			'kaudi',
			'cowree',
			'shell money',
			'Bengal',
			'Orissa',
			'Odisha',
			'Balasore',
			'Calcutta',
			'pun',
			'kahan'
		],
		minorUnits: 0,
		issuers: [],
		region: 'asia',
		// Valued by Wang Dayuan in 1349, Pires in 1512–1515, then from Bowrey's 1670s to Elliot's c. 1845; Wikipedia's "Shell money" says cowries were
		// used in India "up to around 1830", Elliot that they were "nearly superseded" by copper.
		// Money in Bengal from its inscriptions of the Palas; no value is known before Wang's.
		validFrom: 850,
		validTo: 1860,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Shell money'
	},
	{
		id: 'X-CNB',
		name: 'Cowrie (Yunnan)',
		aliases: ['cowrie', 'cowries', 'cowry', 'shell money', 'bazi', 'haiba', 'Yunnan', 'Dali'],
		minorUnits: 0,
		issuers: [],
		region: 'asia',
		// Valued from the start of Yuan to the end of Ming (Peng, p. 556); given up after Sun Kewang
		// entered Yunnan, Peng says probably, who “prohibited use of the bazi cowry” (p. 556) and minted
		// his own coins there in 1649 (Peng's chronology, p. 849): so to 1648 (R-079, 2026-12-16; it was
		// 1647, the year he entered, which Peng doesn't give). C.
		validFrom: 1271,
		validTo: 1648,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Shell money'
	},
	{
		id: 'X-NGC',
		name: 'Cowrie (Guinea coast)',
		// No sign of its own: a shell (Unicode has no cowrie) (Noto Emoji; drawn by the app's font).
		symbol: '🐚',
		symbolSource: 'emoji',
		aliases: [
			'cowrie',
			'cowries',
			'cowry',
			'shell money',
			'Gold Coast',
			'Slave Coast',
			'Bight of Benin',
			'Accra',
			'Whydah',
			'Ouidah',
			'Lagos',
			'Dahomey',
			'Yoruba'
		],
		minorUnits: 0,
		issuers: [],
		region: 'africa',
		// Cowries were money on the coast from the early 16th century (Hogendorn and Johnson, Table 9.5);
		// valued from 1700 to 1895 (Tables 9.2 and 9.4).
		validFrom: 1500,
		validTo: 1900,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Shell money'
	},
	{
		id: 'X-MLC',
		name: 'Cowrie (Niger Bend)',
		// No sign of its own: a shell (Unicode has no cowrie) (Noto Emoji; drawn by the app's font).
		symbol: '🐚',
		symbolSource: 'emoji',
		aliases: [
			'cowrie',
			'cowries',
			'cowry',
			'shell money',
			'Mali',
			'Mali empire',
			'Songhay',
			'Gao',
			'Timbuktu',
			'Jenne',
			'Niger Bend',
			'Ibn Battuta'
		],
		minorUnits: 0,
		issuers: [],
		region: 'africa',
		// The emir who was with Mansa Musa at Cairo in 1324 told al-Umari that Mali's business was done in them;
		// Ibn Battuta saw them at Mali and Gao in 1352–1353; still taken at Timbuktu and
		// Jenne in the 19th century (Hogendorn and Johnson, Table 9.3, to 1902). Valued to 1850.
		validFrom: 1324,
		validTo: 1900,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Shell money'
	},
	{
		id: 'X-EGM',
		name: 'Ayyubid and Mamluk dinar (mithqal)',
		aliases: [
			'dinar',
			'gold dinar',
			'mithqal',
			'harja',
			'Ayyubid',
			'Ayyubids',
			'Saladin',
			'Mamluk',
			'Mamluks',
			'Cairo',
			'Damascus',
			'Egypt',
			'Syria'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// Saladin's rule in Egypt (1171) to Barsbay's ashrafi (1425).
		validFrom: 1171,
		validTo: 1424,
		kind: 'national',
		metal: 'XAU'
	},
	{
		id: 'X-EGF',
		name: 'Fatimid dinar',
		aliases: [
			'Fatimid',
			'Fatimids',
			'dinar',
			'gold dinar',
			'red dinar',
			"al-Mu'izz",
			'Ifriqiya',
			'Kairouan',
			'Cairo',
			'Egypt',
			'mithqal'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// From al-Mahdi's first dinars at Kairouan (910 or 911) to the end of the dynasty (1171).
		validFrom: 910,
		validTo: 1171,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Fatimid coinage'
	},
	{
		id: 'X-ETA',
		name: 'Aksumite gold coin',
		aliases: ['Aksum', 'Axum', 'Aksumite', 'Endybis', 'Ezana', 'Ethiopia', 'Eritrea', 'AU unit'],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// From Endybis's first coins (270–300) to the issue of Israel (570–600).
		validFrom: 270,
		validTo: 600,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Aksumite currency'
	},
	{
		id: 'X-INK',
		name: 'Kushan dinara',
		aliases: [
			'dinara',
			'Kushan',
			'Kushan Empire',
			'Kanishka',
			'Vima Kadphises',
			'Bactria',
			'Gandhara'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Gold from Vima Kadphises (c. 95) to the end of the empire (c. 375).
		validFrom: 95,
		validTo: 375,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Kushan coinage'
	},
	{
		id: 'X-EGD',
		name: 'Ptolemaic drachm',
		aliases: [
			'drachm',
			'drachma',
			'tetradrachm',
			'Ptolemaic',
			'Ptolemaic Kingdom',
			'Ptolemies',
			'ancient Egypt',
			'Egypt'
		],
		minorUnits: 2,
		issuers: [],
		region: 'africa',
		// The Ptolemaic dynasty, 323–30 BCE.
		validFrom: -322,
		validTo: -29,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Ptolemaic coinage'
	},
	{
		id: 'X-ING',
		name: 'Gupta dinar',
		aliases: ['dinara', 'dīnāra', 'suvarna', 'suvarṇa', 'Gupta', 'Gupta Empire', 'India'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The Guptas' coinage, 320–550.
		validFrom: 320,
		validTo: 550,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Coinage of India'
	},
	{
		id: 'X-INT',
		name: 'Delhi Sultanate tanka',
		aliases: ['tanka', 'taka', 'tangka', 'Delhi Sultanate', 'Sultanate of Delhi', 'jital', 'India'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From Iltutmish (r. 1210–1235) to Sher Shah's rupee (1540).
		validFrom: 1210,
		validTo: 1539,
		kind: 'national',
		metal: 'XAG',
		wiki: 'History of the taka'
	},
	{
		id: 'X-ESM',
		name: 'Castilian maravedí',
		aliases: [
			'maravedi',
			'maravedís',
			'maravedis',
			'Castile',
			'Kingdom of Castile',
			'blanca',
			'Spain'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Shaw's table starts in 1312; the ordinance of Medina del Campo (1497) set the real at 34.
		validFrom: 1312,
		validTo: 1496,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Maravedí'
	},
	{
		id: 'X-XLP',
		name: 'Livre parisis',
		aliases: [
			'Paris pound',
			'Parisian livre',
			'sol parisis',
			'denier parisis',
			'Paris',
			'Capetian',
			'France'
		],
		minorUnits: 2,
		issuers: ['FR'],
		region: 'europe',
		// The Capetians' money, overtaken by the livre tournois after 1203 and kept for accounts around
		// Paris until Louis XIV abolished it in 1667. From 1203, the first year a source here rates it.
		validFrom: 1203,
		validTo: 1667,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Livre parisis'
	},
	{
		id: 'X-RUK',
		name: 'Grivna of kuna',
		aliases: [
			'grivna kun',
			'grivna',
			'kuna',
			'kuny',
			'nogata',
			'rezana',
			'veksha',
			'marten',
			'Kievan Rus',
			'Kyivan Rus',
			'Novgorod',
			'Rus'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The reckoning in kuny beside the grivna of silver: 25 kuny of 2 g in the tenth and eleventh
		// centuries, 50 of half the weight in the twelfth, as long as dirhams and denarii came.
		validFrom: 1001,
		validTo: 1199,
		kind: 'national',
		metal: 'XAG',
		wiki: "Money of Kievan Rus'"
	},
	{
		id: 'X-RUG',
		name: 'Grivna of silver',
		aliases: ['grivna', 'hryvnia', 'Kievan Rus', 'Kyivan Rus', 'Novgorod', 'Rus', 'silver ingot'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// A silver ingot used as money from the 11th century until coins were struck in the 14th.
		validFrom: 1001,
		validTo: 1399,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Grivna'
	},
	{
		id: 'X-RUM',
		name: 'Muscovite ruble',
		aliases: [
			'rouble',
			'Muscovy',
			'Tsardom of Russia',
			'Russian ruble',
			'kopek',
			'kopeck',
			'denga',
			'Russia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// From Elena Glinskaya's reform (1535) to Peter's coinage of 1704.
		validFrom: 1400,
		validTo: 1703,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Russian ruble'
	},
	{
		id: 'X-XPD',
		name: 'Persian daric',
		aliases: [
			'daric',
			'darics',
			'Achaemenid',
			'Achaemenid Empire',
			'Persian Empire',
			'Darius',
			'ancient Persia'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Darius I's gold coin, in use by 500–499 BCE: a tablet of that year bears its type. None lay in the
		// deposit of 519–510 BCE at Persepolis, so about 515 is the earliest it can be (R-207). Until
		// Alexander's conquest (330 BCE).
		validFrom: -499,
		validTo: -329,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Daric'
	},
	{
		id: 'X-XLY',
		name: 'Lydian stater',
		aliases: ['stater', 'electrum', 'Croeseid', 'Croesus', 'Lydia', 'Lydian', 'Sardis', 'Alyattes'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The first coins, of electrum, about 650 BCE; Croesus's gold from about 550 BCE; struck under
		// the Persians until about 520 BCE, and replaced by the daric between about 515 and 500 BCE (R-207).
		validFrom: -649,
		validTo: -500,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Croeseid'
	},
	{
		id: 'X-XLS',
		name: 'Lydian silver stater',
		aliases: [
			'stater',
			'siglos',
			'sigloi',
			'half-stater',
			'Croeseid',
			'silver Croeseid',
			'Croesus',
			'Lydia',
			'Lydian',
			'Sardis'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Croesus's silver, beside his gold (X-XLY), from about 550 BCE; replaced by the Persian siglos.
		validFrom: -549,
		validTo: -500,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XCI',
		name: 'Tarsus stater',
		aliases: [
			'stater',
			'double siglos',
			'double sigloi',
			'satrapal coinage',
			'Cilician stater',
			'Cilicia',
			'Tarsos',
			'Achaemenid',
			'Tiribazus',
			'Pharnabazus',
			'Datames',
			'Mazaeus'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The coins of the Persian governors at Tarsus (R-182), from Tiribazus's command in Cilicia, 386 BCE,
		// until Alexander took the city in 333.
		validFrom: -385,
		validTo: -333,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XLC',
		name: 'Lycian stater',
		aliases: [
			'stater',
			'Lycia',
			'Lykia',
			'Xanthus',
			'Kuprlli',
			'Kherei',
			'Kheriga',
			'Erbbina',
			'Mithrapata',
			'Pericles of Limyra',
			'Perikle',
			'triskeles',
			'Achaemenid'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The silver of Lycia's dynasts (R-182), from about 520 BCE until Mausolus of Caria took the country, 362.
		validFrom: -519,
		validTo: -361,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XKN',
		name: 'Caunus stater',
		aliases: ['stater', 'Kaunos', 'Kbid', 'Caria', 'Karia', 'Iris'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The city's own silver (R-182), in five periods from about 490 to 390 BCE.
		validFrom: -489,
		validTo: -389,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XHE',
		name: 'Carian tetradrachm',
		aliases: [
			'tetradrachm',
			'Hecatomnid',
			'Hekatomnid',
			'Hecatomnus',
			'Mausolus',
			'Maussollos',
			'Idrieus',
			'Pixodarus',
			'Orontopates',
			'Halicarnassus',
			'Mylasa',
			'Karia',
			'Achaemenid'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The coin of Hecatomnus and his heirs, governors of Caria for Persia (R-182), until Alexander took
		// Halicarnassus in 334 BCE.
		validFrom: -391,
		validTo: -333,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XTP',
		name: 'Early Tyrian shekel',
		aliases: [
			'shekel',
			'sheqel',
			'Tyre',
			'Phoenicia',
			'Phoenician shekel',
			'Melqart',
			'Achaemenid'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// Tyre's own coins under Persia (R-184), until Alexander took the city in 332 BCE. Apart from the
		// shekel of 126 BCE on (X-XTY), which took its weight from the Ptolemies'.
		validFrom: -449,
		validTo: -332,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XSI',
		name: 'Sidonian double shekel',
		aliases: [
			'double shekel',
			'dishekel',
			'shekel',
			'sheqel',
			'Sidon',
			'Phoenicia',
			'Baalshillem',
			'Abdashtart',
			'Straton',
			'Achaemenid'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From its first double shekels (R-184) until the mint struck Alexander's coins, 333/332 BCE.
		validFrom: -434,
		validTo: -332,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XBY',
		name: 'Byblos shekel',
		aliases: [
			'shekel',
			'sheqel',
			'double siglos',
			'Byblus',
			'Gebal',
			'Gubal',
			'Phoenicia',
			'Elpaal',
			'Ozbaal',
			'Azbaal',
			'Achaemenid'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The city's own silver under Persia (R-184), from a little before 450 BCE until Alexander came, 333/332.
		validFrom: -449,
		validTo: -332,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XAW',
		name: 'Arwad shekel',
		aliases: [
			'shekel',
			'sheqel',
			'stater',
			'Arados',
			'Aradus',
			'Phoenicia',
			'Gerashtart',
			'Gerostratus',
			'Achaemenid'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The island city's silver under Persia (R-184), from about 440 BCE until Alexander came, 333/332.
		validFrom: -439,
		validTo: -332,
		kind: 'national',
		metal: 'XAG'
	},
	{
		id: 'X-XPS',
		name: 'Persian siglos',
		aliases: [
			'siglos',
			'sigloi',
			'shekel',
			'Achaemenid',
			'Achaemenid silver',
			'Persian Empire',
			'Darius'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The daric's silver companion, 20 to the daric, from about 500 BCE to Alexander's conquest.
		validFrom: -499,
		validTo: -329,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Achaemenid coinage'
	},
	{
		id: 'X-XSE',
		name: 'Seleucid drachm',
		aliases: [
			'drachm',
			'drachma',
			'tetradrachm',
			'Seleucid',
			'Seleucid Empire',
			'Seleucus',
			'Antiochus',
			'Hellenistic'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From Seleucus I (312 BCE) to the end of the empire (63 BCE).
		validFrom: -311,
		validTo: -62,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Seleucid coinage'
	},
	{
		id: 'X-XPA',
		name: 'Parthian drachm',
		aliases: [
			'drachm',
			'drachma',
			'Parthian',
			'Parthia',
			'Arsacid',
			'Parthian Empire',
			'Mithridates'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// The Parthian empire, 247 BCE to 224 CE.
		validFrom: -246,
		validTo: 224,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Parthian coinage'
	},
	{
		id: 'X-INA',
		name: 'Kārṣāpaṇa (punch-marked silver)',
		aliases: [
			'karshapana',
			'kārṣāpaṇa',
			'karsapana',
			'pana',
			'punch-marked coin',
			'Maurya',
			'Mauryan',
			'Magadha',
			'Nanda',
			'ancient India'
		],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From about 600 BCE in the Ganges valley; in the north until about the start of the common era.
		validFrom: -599,
		validTo: 0,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Karshapana'
	},
	{
		id: 'X-XSN',
		name: 'Sasanian drachm',
		aliases: ['drachm', 'Sasanian', 'Sassanid', 'Sasanian Empire', 'Persian drachm', 'dirham'],
		minorUnits: 2,
		issuers: [],
		region: 'asia',
		// From Ardashir I (224) to the fall of the empire (651).
		validFrom: 224,
		validTo: 651,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Sasanian coinage'
	},
	{
		id: 'X-XBS',
		name: 'Babylonian shekel (of silver)',
		aliases: [
			'shekel',
			'shekels',
			'šiqlu',
			'mina',
			'Babylon',
			'Babylonia',
			'Mesopotamia',
			'Hammurabi',
			'Ur III',
			'Assyria',
			'Sumer'
		],
		minorUnits: 2,
		issuers: ['X-BAB'],
		region: 'asia',
		// A weight of silver, not a coin: from the Fara sales priced in silver (c. 2600 BCE) to the
		// last Babylonian prices in silver (61 BCE).
		validFrom: -2599,
		validTo: -60,
		kind: 'other',
		metal: 'XAG',
		wiki: 'Shekel'
	},
	{
		id: 'X-XBH',
		name: 'Byzantine hyperpyron',
		aliases: [
			'hyperpyron',
			'hyperpyra',
			'bezant',
			'perpero',
			'Byzantine Empire',
			'Byzantium',
			'Nicaea'
		],
		minorUnits: 2,
		issuers: ['X-BYZ'],
		region: 'europe',
		// Alexios I's gold coin of 1092, to the last struck under John VI (1347–1352).
		validFrom: 1092,
		validTo: 1352,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Hyperpyron'
	},
	{
		id: 'X-XBT',
		name: 'Byzantine stavraton',
		aliases: ['stavraton', 'stavrata', 'silver hyperpyron', 'Byzantine Empire', 'Byzantium'],
		minorUnits: 2,
		issuers: ['X-BYZ'],
		region: 'europe',
		// The silver coin of about 1367 (DOC 5, p. 42), to the fall of Constantinople.
		validFrom: 1367,
		validTo: 1453,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Stavraton'
	},
	{
		id: 'X-XVL',
		name: 'Venetian lira',
		aliases: ['lira veneta', 'lira piccola', 'lire', 'Venice', 'Republic of Venice', 'Venetian'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Venice's money of account, from its first figure here (1200) to the Italian lira (1848).
		validFrom: 1200,
		validTo: 1848,
		kind: 'national',
		// Venice's own prices, 1391–1789 (sources/venice-prices.ts, R-153).
		economy: 'IT-VE',
		metal: 'XAG',
		wiki: 'Venetian lira'
	},
	{
		id: 'X-XFF',
		name: 'Florentine florin',
		aliases: [
			'florin',
			'fiorino d’oro',
			'fiorino',
			'Florence',
			'Republic of Florence',
			'gold florin'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 1252,
		validTo: 1533,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Florin'
	},
	{
		id: 'X-XRG',
		name: 'Rhenish gulden',
		aliases: [
			'Rheinischer Gulden',
			'gulden',
			'goldgulden',
			'Rhine',
			'Holy Roman Empire',
			'Reichsgulden',
			'Germany'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The Rhine mints' gold gulden, from their convention of 1354 to its last figure here (1626).
		validFrom: 1354,
		validTo: 1626,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Florin'
	},
	{
		id: 'X-XFL',
		name: 'Florentine lira',
		aliases: [
			'Tuscan lira',
			'lira fiorentina',
			'lira toscana',
			'lire',
			'Florence',
			'Tuscany',
			'Grand Duchy of Tuscany'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// Florence's money of account, then the Grand Duchy's, to the Tuscan fiorino (1826).
		validFrom: 1252,
		validTo: 1826,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Tuscan lira'
	},
	{
		id: 'X-XTF',
		name: 'Tuscan fiorino',
		aliases: ['fiorino', 'fiorini', 'Tuscan florin', 'Tuscany', 'Grand Duchy of Tuscany'],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		validFrom: 1826,
		validTo: 1859,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Tuscan fiorino'
	},
	{
		id: 'X-XVD',
		name: 'Venetian ducat',
		aliases: [
			'ducat',
			'ducats',
			'zecchino',
			'sequin',
			'Venice',
			'Republic of Venice',
			'Venetian gold'
		],
		minorUnits: 2,
		issuers: [],
		region: 'europe',
		// The gold ducat, on its 1284 standard until Napoleon ended the Republic (1797).
		validFrom: 1284,
		validTo: 1797,
		kind: 'national',
		// The same prices in gold ducats, where its value in lire is known (R-153).
		economy: 'IT-VED',
		metal: 'XAU',
		wiki: 'Ducat'
	},
	{
		id: 'X-JPR',
		name: 'Japanese ryō',
		aliases: [
			'ryō',
			'ryo',
			'ryou',
			'両',
			'koban',
			'小判',
			'Tokugawa',
			'Edo',
			'Edo period',
			'Japan'
		],
		minorUnits: 2,
		issuers: ['JP'],
		region: 'asia',
		// The Tokugawa gold ryō, from the Keichō koban of 1601 until the yen replaced it in 1871 (R-038).
		validFrom: 1601,
		validTo: 1871,
		kind: 'national',
		metal: 'XAU',
		wiki: 'Ryō (Japanese coin)'
	},
	{
		id: 'X-JPM',
		name: 'Japanese silver monme',
		aliases: [
			'monme',
			'momme',
			'匁',
			'chōgin',
			'chogin',
			'丁銀',
			'mameitagin',
			'silver monme',
			'Osaka'
		],
		minorUnits: 2,
		issuers: ['JP'],
		region: 'asia',
		// Silver money by weight, from the Keichō chōgin of 1601 until the government stopped it in
		// May 1868 (R-038).
		validFrom: 1601,
		validTo: 1868,
		kind: 'national',
		// Prices in silver monme: Japan's index before the yen is the Mitsui house's (R-067).
		economy: 'JP',
		metal: 'XAG',
		wiki: 'Momme (unit)'
	},
	{
		id: 'X-ATT',
		name: 'Maria Theresa thaler',
		aliases: [
			'MTT',
			'thaler',
			'taler',
			'talari',
			'Maria Theresia Taler',
			'Conventionsthaler',
			'Konventionstaler',
			'Levant dollar',
			'Ethiopia',
			'Yemen',
			'Oman',
			'Austria'
		],
		minorUnits: 2,
		issuers: ['AT'],
		region: 'europe',
		// First struck in 1741; the app's years end where Ethiopia, its last main user, reintroduced
		// the birr on 23 July 1945. It is still struck, dated 1780, as a trade and bullion coin.
		validFrom: 1741,
		validTo: 1945,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Maria Theresa thaler'
	},
	{
		id: 'X-DEH',
		name: 'Hamburg mark banco',
		aliases: [
			'mark banco',
			'Mark Banco',
			'Hamburg mark',
			'Reichsthaler banco',
			'Hamburger Bank',
			'Hamburg',
			'Germany'
		],
		minorUnits: 2,
		issuers: ['DE'],
		region: 'europe',
		// The Hamburger Bank's money of account, from its founding in 1619 to its closing in 1875, by
		// the silver the bank gave and took for it (BANCO_STANDARDS, R-024).
		validFrom: 1619,
		validTo: 1875,
		economy: 'DE',
		kind: 'national',
		metal: 'XAG',
		wiki: 'Hamburg mark'
	},
	{
		id: 'X-THS',
		name: 'Siamese tical (silver baht)',
		aliases: ['baht', 'tical', 'ticals', 'บาท', 'Siam', 'Siamese tical', 'fueang', 'Thailand'],
		minorUnits: 2,
		issuers: ['TH'],
		region: 'asia',
		// "Officially adopted during the Sukhothai period (1238–1438 CE)"; valued by its silver in
		// 1638 (TICAL_1638) and 1688–1690 (AYUTTHAYA_TICAL, R-196), from 1782 (THAI_EARLY) and from 1856, the article's first
		// dated standard, until it left pure silver on 27 November 1902 (THAI_STANDARDS, R-024).
		validFrom: 1238,
		validTo: 1902,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Thai baht'
	},
	{
		id: 'X-INM',
		name: 'Mughal rupee',
		aliases: [
			'rupee',
			'rupiya',
			'rupaya',
			'Mughal Empire',
			'Sur Empire',
			'Sher Shah',
			'Akbar',
			'India'
		],
		minorUnits: 2,
		issuers: ['IN'],
		region: 'asia',
		// From Sher Shah's rupiya of 1540 until 1835, when the East India Company stopped striking
		// rupees in the Mughal emperor's name (MUGHAL_RUPEE, R-042).
		validFrom: 1540,
		validTo: 1835,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Mughal currency'
	},
	{
		id: 'X-PLO',
		name: 'Polish złoty (to 1842)',
		aliases: ['złoty', 'zloty', 'złoty polski', 'Duchy of Warsaw', 'Congress Poland', 'Poland'],
		minorUnits: 2,
		issuers: ['PL'],
		region: 'europe',
		// From the Sejm's approval of 1496 (as a unit of account of 30 grosz; Sigismund I's ordinance
		// made it legal tender in 1528) to 1842, when the rouble became Congress Poland's only legal
		// tender. Jacks's grosz for 1497–1600 and 1701–1771 (allen-unger.ts), then ZLOTY_STANDARDS.
		validFrom: 1497,
		validTo: 1841,
		kind: 'national',
		metal: 'XAG',
		economy: 'PL',
		wiki: 'Polish złoty'
	},
	{
		id: 'X-GBS',
		name: 'Pound Scots',
		aliases: [
			'pound Scots',
			'Scots pound',
			'Scottish pound',
			'pund',
			'Kingdom of Scotland',
			'Scotland'
		],
		symbol: '£',
		minorUnits: 2,
		issuers: ['GB'],
		region: 'europe',
		// From David I (king 1124–1153), who introduced it, to its replacement by sterling coin at
		// the Union of 1707 (SCOTS_POUND, R-040). It stayed a unit of account for decades after.
		validFrom: 1124,
		validTo: 1707,
		kind: 'national',
		// Scotland's own prices: Fife's bear fiars, with Britain's index where they're blank (R-040).
		economy: 'GB-SCT',
		wiki: 'Pound Scots'
	},
	{
		id: 'X-IEO',
		name: 'Irish pound (1460–1826)',
		aliases: ['Irish pound', 'pound Irish', 'Kingdom of Ireland', 'Ireland'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['IE'],
		region: 'europe',
		// From the proclamation of 1701 that set the English shilling at 13 Irish pence, until the
		// Irish pound was merged with sterling in 1826 (IRISH_POUND, R-072).
		validFrom: 1460,
		validTo: 1825,
		kind: 'national',
		// No Irish price index this early: Britain's stands in.
		economy: 'GB',
		economyProxy: true,
		wiki: 'Irish pound'
	},
	{
		id: 'X-OTA',
		name: 'Ottoman akçe',
		aliases: [
			'akçe',
			'akce',
			'akche',
			'akça',
			'aqcha',
			'asper',
			'aspers',
			'Ottoman Empire',
			'Turkey'
		],
		minorUnits: 2,
		issuers: ['TR'],
		region: 'asia',
		// From Orhan's akçe struck at Bursa in 1327 until 1687, when coins were struck in kuruş and
		// the akçe became a unit of account only (AKCE_LIFE, R-041).
		validFrom: 1327,
		validTo: 1687,
		kind: 'national',
		// Istanbul's prices from 1469 (R-041).
		economy: 'TR',
		metal: 'XAG',
		wiki: 'Akçe'
	},
	{
		id: 'X-JPC',
		name: 'Japanese mon',
		aliases: ['mon', '文', 'kan', '貫', 'Kan’ei Tsūhō', 'Kan-ei Tsuho', 'zeni', 'Japanese cash'],
		minorUnits: 0,
		issuers: ['JP'],
		region: 'asia',
		// Copper and iron coins, "from the Muromachi period in 1336 until the early Meiji period in
		// 1870", circulating with the sen until 1891 (Wikipedia). Its rate against gold and silver
		// floated: Edo's market rate to the ryō, 1733–1867 (EDO_MON), Tokyo's to 1870 (MEIJI_MON), then 10,000 to the yen from
		// 1871. The unit of account, not the coins, whose values parted from it (multiples.ts).
		validFrom: 1336,
		validTo: 1891,
		kind: 'national',
		wiki: 'Japanese mon (currency)'
	},
	{
		id: 'X-CNW',
		name: 'Chinese cash (wén)',
		aliases: [
			'cash',
			'wen',
			'wén',
			'文',
			'qian',
			'錢',
			'tongbao',
			'通寶',
			'string of cash',
			'Chinese cash',
			'wu zhu',
			'wuzhu',
			'五銖',
			'kaiyuan tongbao',
			'開元通寶',
			'Han',
			'Tang',
			'Song',
			'Ming',
			'Qing',
			'China'
		],
		minorUnits: 0,
		issuers: ['CN'],
		region: 'asia',
		// Bronze coins from the Han's wu zhu (118 BCE) to the fall of the Qing (1912): valued by the
		// gold they fetched under the Western Han and the high Tang (CASH_GOLD), and by the silver
		// from the Song on (CASH_STANDARDS; none for the Yuan, which used paper). The coins themselves
		// weren't gold or silver, so no `metal` (R-043).
		validFrom: -117,
		validTo: 1912,
		kind: 'national',
		wiki: 'Cash (Chinese coin)'
	},
	{
		id: 'X-XSD',
		name: 'Spanish dollar (piece of eight)',
		aliases: [
			'Spanish dollar',
			'piece of eight',
			'pieces of eight',
			'peso de ocho',
			'real de a ocho',
			'eight reales',
			'peso',
			'Spain',
			'Spanish Empire',
			'New Spain',
			'Potosí'
		],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// From the reform of 1497 to Mexico's independence (1821), whose peso carried it on; Potosí
		// struck it to 1825, and Bolivia and Central America used it until their own coins (R-136).
		validFrom: 1497,
		validTo: 1826,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Spanish dollar'
	},
	// The good method 'wheat' keeps (convert.ts WHEAT): what money would buy, measured in bread.
	{
		id: 'X-XWT',
		name: 'Wheat (hectolitre)',
		aliases: ['wheat', 'grain', 'bread', 'hectolitre', 'artaba', 'modius', 'bushel'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a sheaf of grain (Noto Emoji; drawn by the app's font).
		symbol: '🌾',
		symbolSource: 'emoji',
		kind: 'other'
		// No article: Wikipedia's is about the crop, not its use as money.
	},
	// The good method 'barley' keeps: Babylon's staple, where its prices are barley's.
	{
		id: 'X-XBL',
		name: 'Barley (hectolitre)',
		aliases: ['barley', 'hectolitre', 'gur', 'kor', 'sila'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a sheaf of grain, as for wheat (Unicode has no barley emoji).
		symbol: '🌾',
		symbolSource: 'emoji',
		kind: 'other'
		// No article: Wikipedia's is about the crop, not its use as money.
	},
	// The good method 'labour' keeps: what money was worth in days of unskilled work.
	{
		id: 'X-XWG',
		name: 'Day’s wage (unskilled)',
		aliases: ['wage', 'day’s wage', 'labour', 'labor', 'work', 'minimum wage'],
		minorUnits: 2,
		issuers: [],
		region: 'international',
		// No sign of its own: a hammer and pick, for labour.
		symbol: '⚒',
		symbolSource: 'emoji',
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

/** A US bushel of barley weighs 48 lb (21.7724 kg), so 61.78 kg a hectolitre. */
export const BARLEY_CITE = wiki('Bushel', 'Barley: 48 lb (21.7724 kg)');
export const BARLEY_KG_PER_HECTOLITRE = (21.7724 / BUSHEL_LITRES) * 100;

/**
 * Barley in dollars, 1960–2019: the World Bank's barley price (it stops in August 2020), a year's
 * average, as hectolitres per dollar.
 */
export async function barleyRatios(): Promise<BullionRatio[]> {
	const out: BullionRatio[] = [];
	for (const [year, perTonne] of await pinkSheetYearly('Barley'))
		out.push({
			id: 'X-XBL',
			to: 'USD',
			year,
			ratio: 1 / ((perTonne * BARLEY_KG_PER_HECTOLITRE) / 1000),
			source: 'wb-cmo',
			tier: 'A',
			note: `Barley, the average of the year’s monthly prices by the tonne (World Bank), at ${BARLEY_KG_PER_HECTOLITRE.toFixed(2)} kg a hectolitre. ${citeText(BARLEY_CITE)}`
		});
	return out;
}

/**
 * Barley in Babylon, 582–61 BCE: van der Spek, van Leeuwen and van Zanden's monthly prices
 * (CC0), already in grams of silver a hectolitre, mostly from the astronomical diaries. Their
 * years are BCE written with a minus sign ("-582BC to -61BC"), so 582 BCE is −581 here. Each
 * year's median is a point: B from 385 BCE, where the diaries run, C before (a few scattered
 * prices). Babylon's barley stands for the Near East's.
 */
export const BABYLON_URL = 'https://dataverse.nl/api/access/datafile/573029';
const DIARIES_FROM: Year = -384;
/**
 * Barley in silver before Babylon's prices (582 BCE): the Ur III norm, a shekel of about 8.33 g of
 * silver for 300 litres (Englund 2012), D for Ur III; carried from the Fara sales (2600 BCE) to
 * 583 BCE, E, as the shekel-or-gur norm of the law codes keeps it (Farber, p. 202).
 */
const BARLEY_NORM_CITES = [
	book('englund-2012', 427, 'A shekel of silver (ca. 8.33 g) fetched 300 liters of barley'),
	book(
		'gelb-1991',
		100,
		'the standard ratio of barley to silver in this period is 1 bushel of barley = 1 shekel of silver'
	),
	book(
		'farber-2021',
		202,
		'one shekel silver or 1 gur barley per month (based on the Hammu-rabi and Ešnunna law codes)'
	)
];
const UR3_BARLEY_CITES = [
	doc('cripps-2017', [
		'= 1 gur (300 sila3) of barley',
		'Its barley:silver ratio was therefore 102 sila3 per shekel',
		'from 420 sila3 per shekel to 600 sila3 per shekel'
	])
];
/** Grams of silver a hectolitre at 300 litres the shekel of 8.33 g. */
const NORM_GRAMS = (8.33 * 100) / 300;
export function barleyNorm(): AncientAnchor[] {
	const at = (from: Year, to: Year, tier: Tier, when: string): AncientAnchor => ({
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: TROY_OUNCE / NORM_GRAMS,
		tier,
		source: 'englund-2012',
		note: `Barley ${when}: the Ur III norm, a shekel of silver (about 8.33 g) for 300 litres, so ${NORM_GRAMS.toFixed(2)} g a hectolitre (derived). ${BARLEY_NORM_CITES.map(citeText).join(' ')}`
	});
	const ur3 = at(-2099, -2003, 'D', 'under Ur III, 2100–2004 BCE');
	return [
		at(-2599, -2100, 'E', '2600–2101 BCE, before Ur III, at its norm'),
		// Range: 240 to 360 litres a shekel, 108 of the 157 ratios in Cripps's appendix (derived, R-143).
		{
			...ur3,
			low: (TROY_OUNCE / 8.33) * 2.4,
			high: (TROY_OUNCE / 8.33) * 3.6,
			note: `${ur3.note} Texts of the time run from 102 to 600 litres; two in three lie from 240 to 360, the range. ${UR3_BARLEY_CITES.map(citeText).join(' ')}`
		},
		at(
			-2002,
			-1595,
			'E',
			'2003–1596 BCE, at Ur III’s norm, as the law codes’ shekel-or-gur keeps it'
		)
	];
}
/**
 * Barley under Samsu-iluna (Farber 2021), in shekels a gur of 300 litres, on the middle chronology:
 * the median of the six prices of his years 1–11 (Table 3.1-4, read on the page image), and one
 * account from Nippur (TMH 10, 105) for years 21–23. D: few documents. The same account's 5, 3 and 2
 * shekels for years 15–20 (1735–1730 BCE) are left out, as wheat's famine prices are: dear years,
 * soon after the revolts of years 12–14 (Farber, p. 255), from one tablet.
 */
const SAMSUILUNA_BARLEY_CITES = [
	book(
		'farber-2021',
		102,
		'The six actual barley price equivalencies for Samsu-iluna years 1-11 show that barley sold for approximately 0.40 shekels per gur for months 1-5, rising to roughly 0.66 shekels in months 6-12'
	),
	book('farber-2021', 106, ['Samsu-iluna years 21-23: 0.42 shekels/gur', '(1729-1727)'])
];
const gurGrams = (shekels: number) => (shekels * 8.33) / 3;
const samsuilunaBarley = (): AncientAnchor[] => [
	{
		year: -1743,
		span: 5,
		value: perOunce(gurGrams(0.465)),
		low: perOunce(gurGrams(0.83)),
		high: perOunce(gurGrams(0.4)),
		tier: 'D',
		source: 'farber-2021',
		note: `Barley in Babylonia, 1749–1739 BCE (Samsu-iluna’s years 1–11): six prices, 0.40 to 0.83 shekels of silver a gur of 300 litres, with a median of 0.465, ${gurGrams(0.465).toFixed(2)} g a hectolitre (derived, at 8.33 g a shekel). A cheap time, under half the norm. Dates on the middle chronology. ${citeText(SAMSUILUNA_BARLEY_CITES[0]!)}`
	},
	{
		year: -1727,
		span: 1,
		value: perOunce(gurGrams(0.42)),
		tier: 'D',
		source: 'farber-2021',
		note: `Barley at Nippur, 1729–1727 BCE (Samsu-iluna’s years 21–23): 0.42 shekels of silver a gur of 300 litres, ${gurGrams(0.42).toFixed(2)} g a hectolitre (derived, at 8.33 g a shekel). One household’s account. Dates on the middle chronology. ${citeText(SAMSUILUNA_BARLEY_CITES[1]!)}`
	}
];
/** Grams of silver a hectolitre at `shekels` a kurru (180 litres) of 8.33 g, as the dataset's. */
const kurruGrams = (shekels: number) => (shekels * 8.33) / 1.8;
/**
 * Barley in Babylonia, 617–487 BCE: Jursa's table of dated prices (2010, pp. 443–447), in shekels a
 * kurru. Each year's median is a point, C, as the dataset's own years before 385 BCE are; where the
 * dataset has the year (582 and 566 BCE) its value stands. A year is the BCE year in which the
 * regnal year began: Nabopolassar's 1st in 625, Nebuchadnezzar II's in 604, Amēl-Marduk's in 561,
 * Neriglissar's in 559, Nabonidus's in 555, Cyrus's (in Babylon) in 538, Cambyses's in 529 and
 * Darius I's in 521. Rows without a year are left out, as is BIN 1, 174, which Jursa leaves out.
 * Page 446's columns are out of line in the print: its prices are worked from amount and price.
 */
const JURSA_BARLEY: [bce: number, shekelsPerKurru: number[]][] = [
	[617, [2.5]],
	[606, [1.86]],
	[605, [1]],
	[604, [2.58, 2.5]],
	[601, [2.7]],
	[593, [3.3]],
	[585, [2, 1.9, 1.2]],
	[584, [1.25]],
	[583, [1.5, 1, 3.7]],
	[582, [3]],
	[577, [0.6, 1.1, 0.875]],
	[574, [2.3]],
	[573, [1.3]],
	[571, [0.4]],
	[570, [0.4]],
	[568, [0.5, 0.9, 1]],
	[567, [0.8]],
	[566, [1]],
	[562, [0.5, 0.4]],
	[561, [1.2, 1]],
	[560, [2]],
	[559, [1.5]],
	[558, [1]],
	[556, [1.1]],
	[554, [0.75]],
	[553, [1]],
	[552, [0.8, 0.8]],
	[551, [0.8, 0.9]],
	[550, [1.4]],
	[549, [0.9, 1.1, 1]],
	[548, [0.83, 0.7]],
	[546, [1, 2]],
	[544, [1.25]],
	[543, [1.45]],
	[541, [1]],
	[539, [1.3]],
	[537, [2.5]],
	[529, [3, 3.6]],
	[527, [2.5, 1.5, 2.5, 2.5]],
	[526, [1.1]],
	[524, [0.83]],
	[521, [2]],
	[518, [10, 4.3, 4]],
	[517, [10]],
	[515, [6]],
	[508, [5.5]],
	[503, [7.5]],
	[502, [9.67, 10, 10.3, 10]],
	[501, [7.5]],
	[499, [6.4]],
	[497, [2.5, 2.5, 1.1, 3, 4.3]],
	[492, [4]],
	[487, [3]]
];
const JURSA_BARLEY_CITES = [
	book('jursa-2010', 443, '4.8.2.1. Barley prices'),
	book('jursa-2010', 443, 'from 9 Npl to 35 Dar are included')
];
function jursaBarley(datasetYears: Set<Year>): AncientAnchor[] {
	return JURSA_BARLEY.filter(([bce]) => !datasetYears.has(1 - bce)).map(([bce, prices]) => {
		const sorted = [...prices].sort((a, b) => a - b);
		const mid = sorted.length / 2;
		const median =
			sorted.length % 2 ? sorted[Math.floor(mid)]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
		const range =
			sorted.length > 1 ? ` (${sorted[0]}–${sorted.at(-1)} shekels, ${sorted.length} prices)` : '';
		return {
			year: 1 - bce,
			span: 0,
			value: perOunce(kurruGrams(median)),
			low: perOunce(kurruGrams(sorted.at(-1)!)),
			high: perOunce(kurruGrams(sorted[0]!)),
			tier: 'C',
			source: 'jursa-2010',
			note: `Barley in Babylonia, ${bce} BCE: ${Number(median.toFixed(3))} shekels of silver a kurru${range}, ${kurruGrams(median).toFixed(1)} g a hectolitre (derived, at 180 litres a kurru and 8.33 g a shekel), from Jursa’s table of dated prices. ${JURSA_BARLEY_CITES.map(citeText).join(' ')}`
		};
	});
}
/**
 * About 964 BCE (Nabû-mukīn-apli's 16th year, ±5): the boundary stone that values wheat (see
 * `weszeliWheat`) values barley at 2.23 shekels a kurru (I 26) and 2 (V 7). D: valuations in a land
 * sale. It stands within the Ur III convention, which it replaces for those years.
 */
const WESZELI_BARLEY_CITES = [
	read(
		'Weszeli, M. (2010). A new boundary stone of the reign of Nabû-mukīn-apli (978–943 BC). Revue d’Assyriologie, 104, 99–130 (lines I 26 and V 7, and the commentary on the fields), read on Cairn',
		'https://shs.cairn.info/revue-d-assyriologie-2010-1-page-99',
		[
			'44 (kurru) of barley, per sūtu 6 qa, for 98 (shekels) of silver,',
			'23 (kurru) of barley, per sūtu 6 qa, for 46 (shekels) of silver,',
			'barley: 180 l (1 kurru) for 2.23 shekels (I 26) vs. 180 l (1 kurru) for 2 shekels (V 7)'
		]
	)
];
const weszeliBarley = (): AncientAnchor => ({
	year: -963,
	span: 5,
	value: perOunce(kurruGrams(2.115)),
	low: perOunce(kurruGrams(2.23)),
	high: perOunce(kurruGrams(2)),
	tier: 'D',
	source: 'weszeli-2010',
	note: `Barley in Babylonia, about 964 BCE (Nabû-mukīn-apli’s 16th year, uncertain by about 5 years): valued at 2.23 and 2 shekels of silver a kurru among the goods paid for two fields, ${kurruGrams(2.115).toFixed(1)} g a hectolitre between them (derived, at 180 litres a kurru and 8.33 g a shekel). Valuations in a land sale, not market prices. ${WESZELI_BARLEY_CITES.map(citeText).join(' ')}`
});
/**
 * Barley in Mesopotamia, 1069–618 BCE. Weszeli (2010, n. 33): "The rate of 90 l for 1 shekel of
 * silver is well attested in these periods", the Kassite and post-Kassite (to 722 BCE in Brinkman's
 * dating), so 2 shekels a kurru, E, for 1069–723 BCE, with the dated valuations she compares as
 * points (D): RA 77 in Nabû-šuma-libūr's 1st year (about 1034 BCE) and BBSt 9 in Nabû-mukīn-apli's
 * 25th (about 954 BCE), both 2 shekels; their dates are uncertain by about 5 years. Then a letter of
 * the late 8th century from Assyria (ND 2355, as Jursa 2010 gives it): in a good year a mina of
 * copper, or a shekel of silver, bought 100 litres at Nineveh, 1.8 shekels a kurru, E. From there
 * to Jursa's 617 BCE the years are interpolated (E): the 7th century's grain prices "concern
 * particularly difficult years" (Jursa).
 */
const WESZELI_NORM_CITES = [
	read(
		'Weszeli, M. (2010). A new boundary stone of the reign of Nabû-mukīn-apli (978–943 BC). Revue d’Assyriologie, 104, 99–130 (n. 33; the grain table; "Texts cited in chronological order"), read on Cairn',
		'https://shs.cairn.info/revue-d-assyriologie-2010-1-page-99',
		[
			'be they of the Kassite or post-Kassite period',
			'The rate of 90 l for 1 shekel of silver is well attested in these periods',
			'RA 77, 143ff. (BM 139424, 1982-10-2), 18-29, Nabû-šuma-libūr 1 (1034* BC)',
			'BBS 9 II 35. III 11-12. 16-22, Nabû-mukīn-apli 25! (954* BC)',
			'BBS 7 I 15-26, Marduk-nadin-aḫḫē — (1100*-1083* BC)',
			'34;1.2.0 (...), the sūtu of 12 l, for 137 sh (BBS 7 I 21)',
			'47 (kurru) (...), the sūtu of 6 l, for 94 sh (BBS 9 II 35)'
		]
	)
];
const NINEVEH_BARLEY_CITES = [
	book('jursa-2010', 815, [
		'in a good year, one mina of copper',
		'buys 200 litres of barley in the steppe, 150 litres in Halahhu and 100 litres in Nineveh',
		'very little weight should be put on'
	]),
	book('jursa-2010', 814, 'concern particularly difficult years')
];
/** Barley in 733 BCE: a temple archive's price (BRM 1, 20), 108 litres a shekel, as Kleber gives it. D: one text. */
const BARLEY_733_CITE = book(
	'kleber-2016',
	58,
	'108 l barley / shekel of silver (BRM 1, 20 – 733 BC)'
);
function earlyBarley(): AncientAnchor[] {
	const g = (shekels: number) => kurruGrams(shekels).toFixed(1);
	const valued = (bce: number, king: string, doc: string): AncientAnchor => ({
		year: 1 - bce,
		span: 5,
		value: perOunce(kurruGrams(2)),
		tier: 'D',
		source: 'weszeli-2010',
		note: `Barley in Babylonia, about ${bce} BCE (${king}, uncertain by about 5 years): valued at 2 shekels of silver a kurru in ${doc}, ${g(2)} g a hectolitre (derived, at 180 litres a kurru and 8.33 g a shekel), as Weszeli lists it. A valuation in a land sale, not a market price. ${WESZELI_NORM_CITES.map(citeText).join(' ')}`
	});
	return [
		{
			year: (-1594 + -722) / 2,
			span: (-722 - -1594) / 2,
			value: perOunce(kurruGrams(2)),
			low: perOunce(kurruGrams(2.23)),
			high: perOunce(kurruGrams(2)),
			tier: 'E',
			source: 'weszeli-2010',
			note: `Barley in Babylonia, 1595–723 BCE (the Kassite and post-Kassite periods, from the fall of Babylon): 90 litres a shekel, “well attested in these periods” (Weszeli), so 2 shekels of silver a kurru, ${g(2)} g a hectolitre (up to 2.23 shekels on her stone; derived, at 180 litres a kurru and 8.33 g a shekel). A norm, not a year’s price. ${WESZELI_NORM_CITES.map(citeText).join(' ')}`
		},
		{
			year: (-1099 + -1082) / 2,
			span: (-1082 - -1099) / 2,
			value: perOunce(kurruGrams(1.99)),
			tier: 'D',
			source: 'weszeli-2010',
			note: `Barley in Babylonia, about 1100–1083 BCE (Marduk-nādin-aḫḫē’s reign, uncertain by about 5 years): 137 shekels of silver for some 34 kurru, 1.99 shekels a kurru of 180 litres, ${g(1.99)} g a hectolitre (derived, at 8.33 g a shekel), on a boundary stone (BBSt 7, I 21), as Weszeli lists it. A valuation in a land sale, not a market price. ${WESZELI_NORM_CITES.map(citeText).join(' ')}`
		},
		valued(1034, 'Nabû-šuma-libūr’s 1st year', 'a sale of fields from Nippur (RA 77, 143ff.)'),
		valued(954, 'Nabû-mukīn-apli’s 25th year', 'a boundary stone (BBSt 9, II 35)'),
		{
			year: -732,
			span: 0,
			value: perOunce(833 / 108),
			tier: 'D',
			source: 'kleber-2016',
			note: `Barley in Babylonia, 733 BCE: 108 litres a shekel of silver in a temple archive, ${(833 / 108).toFixed(1)} g a hectolitre (derived, at 8.33 g a shekel). One text. ${citeText(BARLEY_733_CITE)}`
		},
		{
			year: -719,
			span: 20,
			value: perOunce(kurruGrams(1.8)),
			tier: 'E',
			source: 'jursa-2010',
			note: `Barley in Assyria, late 8th century BCE: in a good year a shekel of silver (or a mina of copper) bought 100 litres at Nineveh, 150 at Halahhu and 200 in the steppe (a letter, ND 2355, as Jursa gives it); Nineveh’s, 1.8 shekels a kurru, ${g(1.8)} g a hectolitre (derived). One letter, a good year, and a mina of copper taken as a shekel of silver: Jursa puts “very little weight” on it. ${NINEVEH_BARLEY_CITES.map(citeText).join(' ')}`
		}
	];
}
/** Babylon's barley with a price of its own: the dataset's years, then Jursa's where it has none. */
export async function babylonBarleyAll(): Promise<AncientAnchor[]> {
	const data = await babylonBarley();
	return [...jursaBarley(new Set(data.map((a) => a.year))), ...data];
}
export async function babylonBarley(): Promise<AncientAnchor[]> {
	const rows = (await cachedSheets('babylon-prices.xlsx', BABYLON_URL, 1))[0]!;
	const byYear = new Map<Year, number[]>();
	for (const r of rows) {
		const year = Number(r.A);
		const grams = Number(r.C);
		if (!Number.isInteger(year) || year >= 0 || !(grams > 0)) continue;
		const astronomical = year + 1;
		byYear.set(astronomical, [...(byYear.get(astronomical) ?? []), grams]);
	}
	return [...byYear]
		.sort(([a], [b]) => a - b)
		.map(([year, prices]) => {
			const sorted = [...prices].sort((a, b) => a - b);
			const mid = sorted.length / 2;
			const median =
				sorted.length % 2 ? sorted[Math.floor(mid)]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
			const tier: Tier = year >= DIARIES_FROM ? 'B' : 'C';
			return {
				year,
				span: 0,
				value: perOunce(median),
				low: perOunce(sorted.at(-1)!),
				high: perOunce(sorted[0]!),
				tier,
				source: 'babylon-prices',
				note: `Barley in Babylon, ${1 - year} BCE: ${median.toFixed(1)} g of silver a hectolitre, the median of ${prices.length} monthly price${prices.length === 1 ? '' : 's'} (${sorted[0]!.toFixed(1)}–${sorted.at(-1)!.toFixed(1)} g)${tier === 'B' ? ', from the astronomical diaries' : ''}.`
			};
		});
}

/**
 * Wheat in dollars, from 1960: the World Bank's US hard red winter wheat, a year's average, as
 * hectolitres per dollar.
 */
export async function wheatRatios(): Promise<BullionRatio[]> {
	const out: BullionRatio[] = [];
	for (const [year, perTonne] of await pinkSheetYearly('Wheat, US HRW'))
		out.push({
			id: 'X-XWT',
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
	const sheets = await cachedSheets('ers-wheat-data-all-years.xlsx', ERS_WHEAT_URL, 60);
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
			id: 'X-XWT',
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
const WHEAT_ELSEWHERE =
	' Wheat cost more elsewhere: about 58–78 g of silver a hectolitre at Rome, 40–50 g in Italy and the provinces and 33–39 g in Greek cities, against 13–26 g in Middle Egypt (Rathbone and von Reden 2015, Table 8.2).';
export async function harperWheat(): Promise<AncientAnchor[]> {
	const sheets = await cachedSheets('harper-2016-egypt-prices.xlsx', HARPER_URL, 40);
	const sheet = sheets.find((s) => s[0]?.B === 'Silver_grams_per_hectoliter');
	if (!sheet) throw new Error('Harper: no sheet of silver grams per hectolitre');
	// His solidus-era sheet states its conversion in its header: undone, its groups are in gold.
	const solidus = sheets.find((s) => s[0]?.F === HARPER_SOLIDUS_HEADER);
	if (!solidus) throw new Error('Harper: the solidus sheet no longer states its conversion');
	const before = quarterCenturies(
		sheet
			.slice(1)
			.map((r): [number, number] => [Number(r.A), Number(r.B)])
			.filter(([year]) => year < HARPER_SOLIDUS_FROM),
		(g) =>
			`Wheat in Roman Egypt, ${g.from}–${g.to} CE: the median of ${g.n === 1 ? 'one price' : `${g.n} prices`}, ${g.median.toFixed(1)} g of silver a hectolitre${g.n > 1 ? ` (from ${g.lo.toFixed(1)} to ${g.hi.toFixed(1)} g)` : ''}, from Harper’s database. Egypt’s prices stand for the empire’s.${g.to < 200 ? WHEAT_ELSEWHERE : ''}`
	);
	return [...before, ...harperSolidusWheat(solidus)];
}

/**
 * His prices from 375, by the years he gives for each papyrus and not by the one year he puts it at: "7C" stands at
 * 650 in his series but says as much of 600–624 (R-186). A quarter-century takes every price whose years
 * reach into it. Only quarters in which he puts a price are filled; R-090 has the rest. C needs three prices
 * dated within 50 years, as a price known only to its century says little of one quarter of it.
 */
function harperSolidusWheat(rows: Record<string, unknown>[]): AncientAnchor[] {
	const head = rows[0]!;
	if (head.B !== 'Date_earliest' || head.C !== 'Date_latest' || head.I !== 'Source')
		throw new Error('Harper: the solidus sheet’s columns have moved');
	const prices = rows
		.slice(1)
		// Column L holds the artabas of the prices he uses; those he marks "DNU" have none.
		.filter((r) => Number(r.L) > 0 && Number(r.O) > 0)
		.map((r) => {
			const at = Number(r.K);
			const from = Number(r.B) || at;
			return {
				at,
				from,
				to: Math.max(from, Number(r.C) || at),
				grams: Number(r.O),
				papyrus: String(r.I)
			};
		});
	if (!prices.some((p) => p.papyrus === HARPER_NOT_A_PRICE))
		throw new Error(`Harper: no ${HARPER_NOT_A_PRICE}`);
	const quarters = [...new Set(prices.map((p) => Math.floor(p.at / WHEAT_BIN) * WHEAT_BIN))]
		.filter((q) => q >= HARPER_SOLIDUS_FROM)
		.sort((x, y) => x - y);
	return quarters.map((q) => {
		const end = q + WHEAT_BIN - 1;
		const group = prices.filter(
			(p) =>
				p.papyrus !== HARPER_NOT_A_PRICE &&
				p.from <= end &&
				// "575–600" is the sixth century's last quarter, not the seventh's first.
				(p.from === p.to ? p.to >= q : p.to > q)
		);
		const grams = group.map((p) => p.grams).sort((x, y) => x - y);
		const n = grams.length;
		const median = grams[Math.floor(n / 2)]!;
		const close = group.filter((p) => p.to - p.from <= 50).length;
		const perOunce = (g: number) => (TROY_OUNCE / g) * HARPER_GOLD_SILVER;
		return {
			year: q + Math.floor(WHEAT_BIN / 2),
			span: Math.floor(WHEAT_BIN / 2),
			value: perOunce(median),
			...(n > 1 ? { low: perOunce(grams.at(-1)!), high: perOunce(grams[0]!) } : {}),
			tier: close >= WHEAT_FEW ? 'C' : 'D',
			source: 'harper-2016',
			hub: 'XAU',
			note: `Wheat in Roman Egypt, ${q}–${end} CE: the median of ${n === 1 ? 'one price' : `${n} prices`} whose dates reach into these years${n > close ? ` (${n - close} known only to the century)` : ''}, ${median.toFixed(1)} g of silver a hectolitre${n > 1 ? ` (from ${grams[0]!.toFixed(1)} to ${grams.at(-1)!.toFixed(1)} g)` : ''}, from Harper’s database. Egypt’s prices stand for the empire’s. His prices of these years are in gold, artabas a solidus, which he states in silver at a solidus of 4.51 g and gold at 14.4 times silver; undone, here in gold (derived), so they join the caliphs’ dinar prices.${q === 600 ? ` ${HARPER_NOT_A_PRICE} of 609, 5.8 g, is left out: it gives servants wheat in place of a clothing allowance at a set rate, which is not a market price. ${citeText(CPR_10_1)}` : ''}`
		};
	});
}
/**
 * CPR X 1 (22 July 609): an order to a collector to give six servants 12 artabas of wheat each "for 10 carats"
 * of clothing still owed to them. A rate for pay in kind, 28.8 artabas a solidus, where the cheapest other is 21.3.
 */
const HARPER_NOT_A_PRICE = 'CPR 10.1';
const CPR_10_1 = doc('cpr-10-1', 'ὑπὲρ λοιπῶν βεστίων τῆς παρελθούσης');
/**
 * Harper's prices from 370 are in gold (his sheet "4", artabas a solidus), converted to silver at
 * the ratio its header gives; groups from 375 hold only those, and are stated in gold again
 * (R-088, 2026-12-15), so that 650–674 joins Ashtor's dinar prices from 699 in one region, Egypt,
 * and the groups stay joined to each other (625–649 has no price). Silver has a price in gold in
 * the app to 650, so silver money buys wheat as before to then; after 650, gold money (the solidus)
 * does and silver (the hexagram, the Arab-Sasanian dirham) no longer does.
 */
const HARPER_SOLIDUS_HEADER =
	'Silver_grams_per_hectoliter_(all_use_4.51_gram_solidus_and_14.4:1_exchange_rate)';
const HARPER_SOLIDUS_FROM = 375;
const HARPER_GOLD_SILVER = 14.4;

/**
 * Wheat in Roman Egypt, 1–24 CE, before Harper's sheet has a price: his average for the stable
 * years from the early first century to about 165, 8.1 drachmai an artaba (all prices 5 to 12),
 * in silver by his own equivalences (4 drachmai a tetradrachm, a tetradrachm a denarius of
 * 3.36 g, an artaba of 38.8 litres), which hold "from AD 1". Duncan-Jones's one price in these
 * years, 9 drachmai at Tebtunis in 16 CE (his no. 3, read from the page image), is within the
 * band. D: a period's average carried to years it has no price for.
 */
const HARPER_EARLY_CITES = [
	book(
		'harper-2016',
		815,
		'An artaba of wheat cost, on average, 8.1 drachmai in this period, and all prices fall in a band from 5 to 12 drachmai/artaba'
	),
	book(
		'harper-2016',
		815,
		'Nominal prices in the decades prior to the Antonine Plague all fall within a narrow range'
	),
	book(
		'harper-2016',
		814,
		'The first period extends from AD 1—296 and corresponds to the era of the Alexandrian tetradrachm'
	),
	book('harper-2016', 814, 'Dry volume measure equal to 38.8 liters'),
	book('duncan-jones-1976', 252, '26 May/24 June A.D. 16')
];
const ARTABA_HL = 0.388;
function harperEarlyWheat(): AncientAnchor {
	// Drachmai an artaba to hectolitres an ounce: a drachma is a quarter of a 3.36 g denarius.
	const hlPerOunce = (drachmai: number) => TROY_OUNCE / (((drachmai / 4) * 3.36) / ARTABA_HL);
	return {
		year: (1 + 24) / 2,
		span: (24 - 1) / 2,
		value: hlPerOunce(8.1),
		low: hlPerOunce(12),
		high: hlPerOunce(5),
		tier: 'D',
		source: 'harper-2016',
		note: `Wheat in Roman Egypt, 1–24 CE: about 8.1 drachmai an artaba (from 5 to 12), Harper’s average for the years from the early first century to about 165, ${(((8.1 / 4) * 3.36) / ARTABA_HL).toFixed(1)} g of silver a hectolitre at his 3.36 g a denarius and 38.8 litres an artaba (derived). Duncan-Jones lists 9 drachmai at Tebtunis in 16 CE. ${[...HARPER_EARLY_CITES, OBOL_CITE].map(citeText).join(' ')} Egypt’s prices stand for the empire’s.`
	};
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
	const sheets = await cachedSheets('harper-2016-egypt-prices.xlsx', HARPER_URL, 40);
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
		// In denarii, as the Edict has it, so that it joins West's denarius wages of 215–259.
		value: 1 / 25,
		tier: 'D',
		source: 'kropff-2016',
		hub: 'X-XRD',
		note: `A farm labourer’s day in Diocletian’s Edict on Maximum Prices (301): 25 denarii with his keep, the most he could be paid. At 6,000 denarii a pound (328.9 g) of silver, ${grams.toFixed(2)} g of silver, besides his meals. ${citeText(EDICT_WAGE_CITE)} ${citeText(EDICT_SILVER_CITE)}`
	};
}

/**
 * Today's day of unskilled work: eight hours at the UK's national minimum wage for adults (its top
 * age band: 22+ to 2010, 21+ to 2015, 25+ to 2020, 23+ to 2023, 21+ since), the rate in force on 1
 * July, as for the farm minimum before it (decided by the user 2026-12-14, in place of the US
 * federal minimum). Rates changed each October to 2015 and each April since. B.
 */
const NMW: [number, number, DocId, string][] = [
	[2010, 5.8, 'gov-nmw-2014', '2009 £5.80'],
	[2011, 5.93, 'gov-nmw-2014', '2010 £5.93'],
	[2012, 6.08, 'gov-nmw-2014', '2011 £6.08'],
	[2013, 6.19, 'gov-nmw-2014', '2012 £6.19'],
	[2014, 6.31, 'gov-nmw-2014', '2013 £6.31'],
	[2015, 6.5, 'gov-nmw-2014', '2014 (current rate) £6.50'],
	[2016, 7.2, 'gov-nmw-2019', 'April 2016 to September 2016 £7.20'],
	[2017, 7.5, 'gov-nmw-2019', 'April 2017 to March 2018 £7.50'],
	[2018, 7.83, 'gov-nmw-2019', 'April 2018 (current rate) £7.83'],
	[2019, 8.21, 'gov-nmw', 'April 2019 to March 2020 £8.21'],
	[2020, 8.72, 'gov-nmw', 'April 2020 to March 2021 £8.72'],
	[2021, 8.91, 'gov-nmw', 'April 2021 to March 2022 £8.91'],
	[2022, 9.5, 'gov-nmw', 'April 2022 to March 2023 £9.50'],
	[2023, 10.42, 'gov-nmw', 'April 2023 to March 2024 £10.42'],
	[2024, 11.44, 'gov-nmw', 'April 2024 to March 2025 £11.44'],
	[2025, 12.21, 'gov-nmw', 'April 2025 to March 2026 £12.21'],
	[2026, 12.71, 'gov-nmw', 'April 2026 £12.71']
];
export const NMW_CITES = NMW.map(([, , d, q]) => doc(d, q));
const HOURS_A_DAY = 8;

/** A day's wage in pounds for each year from 2010 to `through`, as days per pound. */
export function wageRatios(through: number): BullionRatio[] {
	return NMW.filter(([y]) => y <= through).map(([year, rate], i) => {
		const day = rate * HOURS_A_DAY;
		return {
			id: 'X-XWG',
			to: 'GBP',
			year,
			ratio: 1 / day,
			source: 'gov-nmw',
			tier: 'B',
			note: `Eight hours at the UK’s national minimum wage for adults in force on 1 July ${year}, £${rate.toFixed(2)} an hour: £${day.toFixed(2)} a day. ${citeText(NMW_CITES[i]!)}`
		};
	});
}

const DENARIUS = 'Denarius';
/** Estiot and Mairat's "Monetary system" in RIC V online: the coinage of 238–301. */
const ESTIOT = 'estiot-mairat-2012';

/** The denarius's start: its introduction shortly before 211 BCE. */
export const DENARIUS_CITE = wiki(DENARIUS, [
	'Rome overhauled its coinage shortly before 211 BC, and introduced the denarius',
	'From a purity of greater than 90% silver in the 1st century AD, the denarius fell to under 60% purity by 200 AD, and plummeted to 5% purity by 300 AD.'
]);

export interface Standard {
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

/** Butcher and Ponting's assays of the second-century denarius (2012). Its fineness counts traces as silver. */
const BP2012 = (page: number, quote: string | string[]) =>
	book('butcher-ponting-2012', page, quote);
/**
 * Their book's appendix (2015, p. 701): weight, fineness and silver by issue, 2 BCE to 99 CE, read by
 * eye on the publisher's preview image, so not checked when the data is built.
 */
const BP2015 = (row: string) =>
	read(
		'Butcher, K., & Ponting, M. (2015). The Metallurgy of Roman Silver Coinage. Cambridge University Press, Appendix 1, p. 701',
		'https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Abook%3A9781139225274/resource/name/firstPage-9781139225274apx1_p701-703_CBO.jpg',
		['All figures are approximate', row]
	);
const BULLION =
	'The assays count the traces of gold, bismuth and lead as silver, so the coin held slightly less.';
const BULLION_CITE = BP2012(70, 'Weight % silver bullion (Ag+Au+Bi+Pb)');
/** The weight the assayers give: 3.40 g on average under Trajan, and the same to Marcus Aurelius. */
const TRAJAN_WEIGHT = BP2012(67, 'under whom the average weight is 3.40g');
const TO_180_WEIGHT = book('howgego-2010', 8, 'Weight To 180 3.4g 180– 3.2g 187– 2.8g');

/**
 * A standard from a weight and a fineness the assayers give, with the range of both. The low end keeps
 * Wikipedia's lighter coin, 3.24 g, unless a lighter one is given.
 */
function weighed(
	years: [Year, Year],
	weight: number,
	fineness: number,
	range: [low: number, high: number],
	tier: Tier,
	issue: string,
	cites: Citation[],
	source: string,
	{
		light = WEIGHT[0],
		heavy = Math.max(weight, WEIGHT[1]),
		more = ''
	}: { light?: number; heavy?: number; more?: string } = {}
): Standard {
	const pct = +(fineness * 100).toFixed(1);
	const grams = weight * fineness;
	return {
		years,
		grams,
		...(light * range[0] < heavy * range[1]
			? { low: light * range[0], high: heavy * range[1] }
			: {}),
		tier,
		how: `${issue}: a coin of ${weight} g at ${pct}% silver: about ${grams.toFixed(2)} g of silver (derived).${more ? ` ${more}` : ''} ${BULLION}`,
		cites: [...cites, ...(cites.includes(BULLION_CITE) ? [] : [BULLION_CITE])],
		source
	};
}

/** The denarius from Augustus to Nero's reform, by issue, of pure silver (R-047, 2026-12-24). */
const PURE_DENARII: Standard[] = [
	weighed(
		[-1, 4],
		3.8,
		1,
		[1, 1],
		'C',
		'Augustus, 2 BCE to 4 CE',
		[BP2015('Augustus, Lugdunum, Gaius and Lucius, 2 BC–AD 4 3.8 100% 3.8')],
		'butcher-ponting-2015',
		{ light: 3.8 }
	),
	weighed(
		[14, 50],
		3.75,
		1,
		[1, 1],
		'C',
		'Tiberius to Claudius, 14 to 50',
		[
			BP2015('Tiberius, PONTIF MAXIM, AD 14–37 3.75 100% 3.75'),
			BP2012(69, 'From Tiberius to Nero the denarius was made of pure silver bullion')
		],
		'butcher-ponting-2015',
		{ light: 3.75 }
	),
	weighed(
		[51, 63],
		3.65,
		1,
		[1, 1],
		'C',
		'Claudius from 51, and Nero to his reform',
		[
			BP2015('Claudius, AD 51–2 3.65 100% 3.65'),
			BP2015('Nero, AD 54–64 3.65 100% 3.65'),
			BP2012(69, 'From Tiberius to Nero the denarius was made of pure silver bullion')
		],
		'butcher-ponting-2015',
		{ light: 3.65, more: 'No issue is listed for 53.' }
	)
];

/** The first century by issue (R-047, 2026-12-24): the appendix's weights, with the 2011 assays. */
const FIRST_CENTURY: Standard[] = [
	weighed(
		[64, 67],
		3.45,
		0.8,
		[0.8, 0.9],
		'C',
		'Nero after his reform of 64',
		[
			BP2015('Nero, First Standard, AD 64–68 3.45 80% 2.76'),
			book('butcher-ponting-2011', 561, 'lowering the fineness to about 80%')
		],
		'butcher-ponting-2015'
	),
	weighed(
		[68, 68],
		3.45,
		0.9,
		[0.8, 0.9],
		'C',
		'Nero’s last issue and Galba, 68',
		[
			BP2015('Nero, Revised Standard, AD 68 3.45 90% 3.11'),
			book('butcher-ponting-2011', 562, 'was struck at a higher fineness of about 90%')
		],
		'butcher-ponting-2015'
	),
	weighed(
		[69, 81],
		3.4,
		0.8,
		[0.8, 0.8],
		'B',
		'Otho’s last issue to Domitian’s first year',
		[
			BP2015('Vespasian, AD 69–79 3.4 80% 2.72'),
			book(
				'butcher-ponting-2011',
				563,
				'The denarius of Rome continued on this 80% standard under Vitellius and through the reign of Vespasian.'
			),
			book(
				'butcher-ponting-2011',
				566,
				'The Rome denarii of Titus continue on a broadly 80% standard, and so do those of Domitian’s first year, until AD 82'
			)
		],
		'butcher-ponting-2015'
	),
	weighed(
		[82, 84],
		3.55,
		1,
		[0.95, 1],
		'C',
		'Domitian, 82 to 84',
		[
			BP2015('Domitian, post-reform period I, AD 82–85 3.55 100% 3.55'),
			book(
				'butcher-ponting-2011',
				566,
				'Then the fineness rises to that of pure silver bullion once again.'
			)
		],
		'butcher-ponting-2015'
	),
	weighed(
		[85, 96],
		3.45,
		0.9,
		[0.9, 0.9],
		'B',
		'Domitian from 85, and Nerva’s first year',
		[
			BP2015('Domitian, post-reform period II, AD 85–96 3.45 90% 3.11'),
			book(
				'butcher-ponting-2011',
				566,
				'During the period AD 85 - 86 the fineness was lowered to about 90%'
			)
		],
		'butcher-ponting-2015'
	),
	weighed(
		[97, 97],
		3.3,
		0.9,
		[0.9, 0.9],
		'B',
		'Nerva, 97',
		[
			BP2015('Nerva, AD 97–98 3.3 90% 2.97'),
			book(
				'butcher-ponting-2011',
				566,
				'His successor Nerva also struck denarii at about 90% fine.'
			)
		],
		'butcher-ponting-2015'
	),
	weighed(
		[98, 99],
		3.4,
		0.9,
		[0.9, 0.9],
		'B',
		'Trajan’s first years',
		[
			BP2015('Trajan, pre-reform, AD 98–99 3.4 90% 3.06'),
			book(
				'butcher-ponting-2011',
				566,
				'Trajan issued denarii on the same standard for the first two years of his reign'
			)
		],
		'butcher-ponting-2015'
	)
];

/**
 * Trajan's reform to Caracalla (R-047, 2026-12-24), from Butcher and Ponting's assays of 2012, which
 * replace an unsigned University of Oregon table (its weights are still used from 193). The fineness of
 * each period is the mean of the issues in their tables 2 to 5, weighted by coins (derived).
 */
const assayed2012 = (
	years: [Year, Year],
	weight: number,
	fineness: number,
	range: [low: number, high: number],
	tier: Tier,
	issue: string,
	cites: Citation[],
	options?: Parameters<typeof weighed>[8]
) => weighed(years, weight, fineness, range, tier, issue, cites, 'butcher-ponting-2012', options);
const BY_COINS = (n: number) => `The fineness is the mean of ${n} coins assayed (derived).`;
const SEVERUS_CUT = [
	BP2012(77, 'Afterwards the denarius was reduced in fineness to about 46%'),
	BP2012(77, 'The debasement of AD 194 marks the end of this survey of fineness')
];
const OREGON = (row: string) => doc('uoregon-denarius', row);
const OREGON_WEIGHT = 'The weight is from an unsigned course table.';
const SECOND_CENTURY: Standard[] = [
	assayed2012([100, 117], 3.4, 0.8, [0.8, 0.8], 'B', 'Trajan from his reform of 100', [
		TRAJAN_WEIGHT,
		BP2012(69, [
			'Trajan lowered the fineness back to the first Neronian standard of 80%',
			'It remained at this fineness for the rest of Trajan’s reign'
		]),
		// The reform's year, 100 here though the article of 2012 has 99 (R-047).
		book('butcher-ponting-2011', 566, 'but in AD 100 lowered the content back to 80% once again.'),
		book('rodrigues-2011', 986, 'the Roman mint changes in AD 100 to a standard of 80%')
	]),
	assayed2012(
		[118, 127],
		3.4,
		0.737,
		[0.714, 0.754],
		'C',
		'Hadrian, 118 to 127',
		[
			BP2012(70, ['AD 118 71.4 1.8 9', 'Class A 75.4 1.9 16', 'Class B 73.3 2.2 18']),
			TO_180_WEIGHT
		],
		{ more: BY_COINS(43) }
	),
	assayed2012(
		[128, 137],
		3.4,
		0.789,
		[0.76, 0.8],
		'C',
		'Hadrian from 128',
		[
			BP2012(72, 'the fineness was raised, and returned to the level it had held under Trajan'),
			BP2012(70, 'Class D 78.9 1.6 29'),
			TO_180_WEIGHT
		],
		{ more: 'The fineness is the mean of the 29 coins of his main later class.' }
	),
	assayed2012(
		[138, 154],
		3.4,
		0.777,
		[0.745, 0.81],
		'C',
		'Antoninus Pius to 154',
		[
			BP2012(73, ['138 78.2 1.0 4', '139 81.0 5.3 7', '153-154 74.5 6.8 10', '154-155 77.8 4.0 9']),
			TO_180_WEIGHT
		],
		{ more: BY_COINS(83) }
	),
	assayed2012([155, 155], 3.4, 0.74, [0.739, 0.749], 'C', 'Antoninus Pius, 155', [
		BP2012(74, 'In AD 155-156 the fineness decreased to about 74%'),
		TO_180_WEIGHT
	]),
	assayed2012(
		[156, 160],
		3.4,
		0.71,
		[0.7, 0.727],
		'C',
		'Antoninus Pius from 156',
		[
			BP2012(74, 'to 70%, where it stayed for the rest of the reign'),
			BP2012(73, ['156-157 70.9 1.8 18', '157-158 71.2 2.6 16']),
			TO_180_WEIGHT
		],
		{ more: BY_COINS(50) }
	),
	assayed2012(
		[161, 163],
		3.4,
		0.697,
		[0.684, 0.711],
		'C',
		'Marcus Aurelius, 161 to 163',
		[BP2012(75, ['161 68.4 1.1 3', '163-164 71.1 1.9 7']), TO_180_WEIGHT],
		{ more: BY_COINS(18) }
	),
	assayed2012(
		[164, 166],
		3.4,
		0.772,
		[0.747, 0.821],
		'C',
		'Marcus Aurelius, 164 to 166',
		[BP2012(75, ['165 82.1 6.8 3', '166-167 74.7 4.3 4']), TO_180_WEIGHT],
		{ more: BY_COINS(14) }
	),
	assayed2012(
		[167, 179],
		3.4,
		0.726,
		[0.666, 0.802],
		'C',
		'Marcus Aurelius from 167',
		[BP2012(75, ['168 74.1 .8 3', '178-179 66.6 .8 4']), TO_180_WEIGHT],
		{ more: BY_COINS(35) }
	),
	assayed2012(
		[180, 186],
		3.2,
		0.691,
		[0.657, 0.72],
		'D',
		'Commodus to 186',
		[BP2012(76, ['181-182 69.7 1.5 6', '186 72.0 7.4 8']), TO_180_WEIGHT],
		{ light: 3.07, heavy: 3.2, more: BY_COINS(31) }
	),
	assayed2012(
		[187, 192],
		3.07,
		0.672,
		[0.652, 0.703],
		'C',
		'Commodus from 187',
		[
			BP2012(68, '3.07g 3.06g 3.06g 0.33'),
			BP2012(76, ['187-188 65.6 10.3 7', '192 65.2 5.6 10']),
			TO_180_WEIGHT
		],
		{ light: 2.8, heavy: 3.07, more: BY_COINS(51) }
	),
	assayed2012(
		[193, 193],
		3.14,
		0.69,
		[0.68, 0.695],
		'D',
		'Pertinax to Septimius Severus, 193',
		[
			BP2012(77, 'fineness remained the same as it had been under the previous rulers'),
			BP2012(77, 'nos 1 (69.5%) and 7 (68.4%)'),
			OREGON('Septimius Severus, 193-194 3.14 grs. 78.5% 2.46 grs.')
		],
		{ light: 3.14, more: OREGON_WEIGHT }
	),
	assayed2012(
		[194, 211],
		3.22,
		0.46,
		[0.46, 0.46],
		'D',
		'Septimius Severus from 194',
		[...SEVERUS_CUT, OREGON('Septimius Severus, 196-211 3.22 grs. 56.5% 1.81 grs.')],
		{ light: 3.07, more: OREGON_WEIGHT }
	),
	assayed2012(
		[212, 214],
		3.23,
		0.46,
		[0.46, 0.46],
		'D',
		'Caracalla, to his antoninianus of 215',
		[
			SEVERUS_CUT[0]!,
			bookText('pannekeet-antoninianus', '211-217 Caracalla Denarius 3.23 0.460 1.486'),
			OREGON('Caracalla, 212-217 3.23 grs. 51.5% 1.66 grs.')
		],
		{ light: 3.07, more: `Severus’s fineness carried on. ${OREGON_WEIGHT}` }
	)
];

/**
 * The antoninianus from Philip to Gallienus (R-049, 2026-12-24): its silver from Pannekeet's tables,
 * which average Le Gentilhomme's assays (1962), halved at the tariff of 2 denarii. D: a self-published
 * paper, small groups of coins, and a tariff its author thinks the coin had fallen below.
 */
const PANNEKEET = (quote: string | string[]) => bookText('pannekeet-antoninianus', quote);
const CALEY = (page: number, quote: string | string[]) => book('caley-mcbride-1956', page, quote);
const antoninianus = (
	years: [Year, Year],
	silver: number,
	range: [low: number, high: number] | undefined,
	reign: string,
	sestertii: string,
	cites: Citation[]
): Standard => ({
	years,
	grams: silver / 2,
	...(range ? { low: range[0], high: range[1] } : {}),
	tier: 'D',
	how: `${reign}: about ${silver} g of silver in an antoninianus, so ${+(silver / 2).toFixed(3)} g a denarius (derived). Its tariff of 2 denarii is this app’s assumption: the author thinks the coin had fallen to ${sestertii} sestertii, not 8. The figures are averages of a few coins, from a self-published paper.`,
	cites,
	source: 'pannekeet-antoninianus'
});
const ANTONINIANI: Standard[] = [
	antoninianus([244, 248], 1.675, [0.785, 0.915], 'Philip the Arab, 244 to 248', '5', [
		PANNEKEET(['4.202 .427 1.79', '4.032 .389 1.57', '4.291 .406 1.74', '4.063 .394 1.60']),
		CALEY(287, 'the date of the beginning of this decline was 250 A.D.')
	]),
	antoninianus([249, 250], 1.43, [0.62, 0.875], 'Trajan Decius, 249 and 250', '4', [
		CALEY(289, 'Weight and Silver Content of Coins Analyzed'),
		PANNEKEET('Traian Decius 1.43')
	]),
	antoninianus([251, 252], 1.17, [0.515, 0.605], 'Trebonianus Gallus, 251 and 252', '4', [
		CALEY(289, 'Weight and Silver Content of Coins Analyzed'),
		PANNEKEET('Trebonianus Gallus 1.17')
	]),
	antoninianus([253, 255], 1.28, [0.54, 0.7], 'Valerian and Gallienus, 253 to 255', '4', [
		PANNEKEET('Valerian & Gallienus 253-256 1.28')
	]),
	antoninianus([256, 257], 0.95, [0.475, 0.5], 'Valerian and Gallienus, 256 and 257', '3', [
		PANNEKEET('Valerian & Gallienus 256-258 0.95')
	]),
	antoninianus([258, 258], 0.6, [0.27, 0.3], 'Valerian and Gallienus, 258', '2', [
		PANNEKEET('Valerian & Gallienus 258-259 0.60')
	]),
	antoninianus([259, 263], 0.46, [0.225, 0.23], 'Gallienus, 259 to 263', '1½', [
		PANNEKEET('Gallienus sole reign 259-264 0.46')
	]),
	antoninianus([264, 264], 0.32, undefined, 'Gallienus, 264', '1', [
		PANNEKEET('Gallienus sole reign 264-265 0.32')
	]),
	antoninianus([265, 267], 0.17, [0.085, 0.09], 'Gallienus, 265 to 267', '½', [
		PANNEKEET('Gallienus sole reign 265-267 0.17')
	])
];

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
		years: [-199, -2],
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
	PURE_DENARII[0]!,
	{
		// The appendix lists no issue of 5–13, so the older figure stays.
		years: [5, 13],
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
	...PURE_DENARII.slice(1),
	// Nero's reform to Caracalla, by the assayers' weights and fineness (R-047).
	...FIRST_CENTURY,
	...SECOND_CENTURY,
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
	...ANTONINIANI,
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
	/** Quoted in this, not the series' hub (SeriesAnchor.hub): Byzantine prices, in the coin. */
	hub?: string;
	/** Never joined to its neighbours (SeriesAnchor.alone). */
	alone?: true;
	/** Joined only to neighbours of the same region (SeriesAnchor.region). */
	region?: string;
	/** Read only against its own hub (SeriesAnchor.ownHub). */
	ownHub?: true;
	/** The currencies it serves instead (SeriesAnchor.ownFor). */
	ownFor?: string[];
}

export interface AncientSeries {
	id: string;
	/** What its points are quoted in: Roman Egypt's drachma is in denarii (R-138), the huizi in cash (R-139). */
	hub:
		| 'XAG'
		| 'XAU'
		| 'USD'
		| 'GBP'
		| 'EUR'
		| 'BRL'
		| 'SUR'
		| 'X-XRD'
		| 'X-XRS'
		| 'X-CNW'
		| 'X-ATT'
		| 'X-THS'
		| 'X-JPR'
		| 'X-OTA'
		| 'X-PTR'
		| 'X-FRR'
		| 'INR'
		| 'ITL'
		| 'X-YUA'
		| 'X-XSD'
		| 'X-SUB'
		| 'X-ICP'
		| 'X-MXC'
		| 'X-BBC'
		| 'X-MAC'
		| 'X-DER'
		| 'X-SCC'
		| 'NLG'
		| 'X-PTR';
	reach: number;
	anchors: AncientAnchor[];
}

const perOunce = (grams: number) => TROY_OUNCE / grams;

/**
 * The Maria Theresa thaler by its silver: 1/9 of a Cologne mark (25.98 g) in 1741, then from 1750
 * the Conventionsthaler's 23.39 g, which every restrike, dated 1780, has kept (R-043).
 */
/**
 * The old Polish złoty by its silver where Wikipedia dates it: the Duchy of Warsaw's thaler of 6
 * złoty at the Prussian thaler's 16.704 g (1807–1815), then Congress Poland's złoty of 15 kopecks,
 * "almost 2.7 g", from the law of 1 December 1815 to 1841. Stanisław August's 2.9232 g isn't used:
 * the article doesn't give the reform's year (R-024).
 */
const ZLOTY = (quote: string | string[]) => wiki('Polish złoty', quote);
/** Grams: 14 Prussian thalers of 16.704 g of silver. */
const COLOGNE_MARK_1808 = 233.856;
const ZLOTY_STANDARDS: Standard[] = [
	{
		// Warsaw was Prussian from 1796 to 1806 (R-174, 2027-01-02).
		years: [1800, 1806],
		grams: COLOGNE_MARK_1808 / 84,
		tier: 'C',
		how: `Warsaw under Prussia: 84 złoty, or 14 thalers, to the Cologne mark of fine silver, ${(COLOGNE_MARK_1808 / 84).toFixed(3)} g each (derived, the mark at ${COLOGNE_MARK_1808} g). The thaler passed for 6 złoty, as it did in the Duchy of Warsaw that followed.`,
		cites: [
			read(
				'Kruse, J. E. (1808). Allgemeiner und besonders Hamburgischer Contorist. Hamburg, p. 552, “Warschau” (read on the page image)',
				'https://archive.org/details/10227426bsb/page/n581',
				[
					'Den Zahlwerth bestimmt die Kölnische mg fein Silber zu 84 Gulden Polnisch, oder 14 Rthlr. nach dem Preußischen Courant-Fuß.',
					'ganzen, halben, drittel, viertel, sechstel und zwölftel Thaler Courant, die hier 6, 3, 2, 1½ und ½ Gulden gelten'
				]
			)
		],
		source: 'kruse-1808'
	},
	{
		years: [1807, 1815],
		grams: 16.704 / 6,
		tier: 'C',
		how: 'The Duchy of Warsaw’s thaler of 6 złoty at the Prussian thaler’s 16.704 g of silver: 2.784 g in a złoty. The Duchy’s years, 1807–1815, aren’t in the passage.',
		cites: [
			ZLOTY(
				'with the talar (thaler) of 6 złoty slightly reduced in value to the Prussian thaler of 16.704 g fine silver (hence 2.784 g silver in a złoty)'
			)
		],
		source: 'enwiki-zloty'
	},
	{
		years: [1816, 1841],
		grams: 2.7,
		tier: 'C',
		how: 'Congress Poland’s złoty of 15 kopecks, “almost 2.7 g” of silver, from the law of 1 December 1815 until the rouble became the only legal tender in 1842.',
		cites: [
			ZLOTY([
				'which pegged the złoty at 15 kopecks (0.15 Imperial roubles, or almost 2.7 g fine silver)',
				'the rubel became the sole legal tender of Congress Poland from 1842'
			])
		],
		source: 'enwiki-zloty'
	}
];

/**
 * The Prussian thaler by Graumann's standard of 1750, 14 to the Cologne mark, before its yearly
 * rates (1821). The Seven Years' War's debased coins, Prussia's own from 1757 and not announced,
 * leave 1757–1763 out; Prussian courant stayed their measure, in tables, until 1820 (R-024).
 */
const PRUSSIAN_THALER_CITES = [
	wiki(
		'Prussian thaler',
		'In 1750, Johann Philipp Graumann implemented the Graumannscher Fuß with 14 thalers issued to a Cologne Mark of fine silver, or 16.704 g per thaler.'
	),
	doc('dewiki-ephraimiten', [
		'von Preußen selbst ab 1757 im Feingehalt wesentlich vermindert und dies nicht offiziell bekanntgegeben',
		'Interessanterweise waren Ephraimiten bis 1820 in Preußen gesetzlich umlauffähig.'
	])
];
const PRUSSIAN_THALER_STANDARDS: Standard[] = [
	{
		years: [1750, 1756],
		grams: 16.704,
		tier: 'B',
		how: 'Graumann’s standard of 1750: 14 thalers to the Cologne mark of fine silver, 16.704 g a thaler.',
		cites: [PRUSSIAN_THALER_CITES[0]!],
		source: 'enwiki-prussian-thaler'
	},
	{
		years: [1764, 1820],
		grams: 16.704,
		tier: 'B',
		how: 'Graumann’s standard again after the Seven Years’ War, whose debased coins (Prussia’s own from 1757, not announced) are left out for 1757–1763. Prussian courant stayed their measure, in the valuation tables, until they were called in in 1820.',
		cites: PRUSSIAN_THALER_CITES,
		source: 'enwiki-prussian-thaler'
	}
];

/**
 * The Imperial ruble's silver before its yearly rates (1839), R-024: about 25–26 g from 1704
 * (Spasskii), the standard of 1718 (70 zolotnik fine, 14 rubles 40 kopecks to the pound: 20.74 g,
 * derived), and 18 g from 1764. The years between are bridged at E: Spasskii says the silver
 * fell gradually through the century.
 */
const SPASSKII = (page: number, quote: string) =>
	read(
		`Спасский И. Г., Русская монетная система (Л., 1962), p. ${page} (Internet Archive copy of arcamax.ru, 2010)`,
		`https://web.archive.org/web/20101120162353/http://arcamax.ru/books/spassky01/spassky${page}.htm`,
		quote
	);
const RUBLEVIK = (quote: string) => doc('ruwiki-rublevik', quote);
const POUND_RU = 409.51241;
const RUBLE_STANDARDS: Standard[] = [
	{
		years: [1704, 1710],
		grams: 25.5,
		low: 25,
		high: 26,
		tier: 'C',
		how: 'Peter’s ruble of 1704, about 28 g with 25–26 g of silver, the thaler’s weight. Its fineness was not fixed until 1711 (“неустановочная проба”).',
		cites: [
			RUBLEVIK(
				'общий вес — около 28 граммов при содержании чистого серебра в пределах 25—26 граммов'
			),
			SPASSKII(
				45,
				'сто новых копеек 1698 г. по весу уже соответствовали талеру и будущему рублю (около 28 г; приблизительно 25-26 г чистого серебра)'
			)
		],
		source: 'ruwiki-rublevik'
	},
	{
		years: [1718, 1718],
		grams: (POUND_RU / 14.4) * (70 / 96),
		tier: 'C',
		how: 'The decree of 1718: silver coins up to the ruble 70 zolotnik fine (70⁄96) at 14 rubles 40 kopecks to the Russian pound of 409.51 g: 28.44 g a ruble with 20.74 g of silver (derived). English Wikipedia’s 28.1 g at 72% (20.22 g) is the same standard.',
		cites: [
			doc(
				'ruwiki-poltinnik',
				'В 1718 году именным указом для серебряных монет от гривенника до рубля была установлена проба в 70 золотников при весовой норме 14 рублей 40 копеек из 1 фунта серебра.'
			),
			doc('ruwiki-mery', '1 фунт равен 0,40951241 килограмма'),
			wiki(
				'Russian ruble',
				'minting a silver ruble coin of weight 28.1 g (0.90 ozt) and 72% fineness; hence 20.22 g fine silver'
			)
		],
		source: 'ruwiki-rublevik'
	},
	{
		years: [1764, 1838],
		grams: 18,
		tier: 'B',
		how: 'From 1764 the silver ruble held 18 g of silver until 1915 (save Paul I’s brief reform), before its yearly rates from 1839. Spasskii: the silver fell gradually through the 18th century and stopped at 18 g in the 1760s.',
		cites: [
			RUBLEVIK(
				'с 1764 года и до реформ Советской власти содержание серебра всегда (кроме короткого периода денежной реформы Павла I) оставалось на уровне 18 граммов'
			),
			SPASSKII(
				57,
				'В течение XVIII в. содержание серебра в рубле постепенно уменьшалось, но в 60-х гг. остановилось на 18 г.'
			)
		],
		source: 'ruwiki-rublevik'
	}
];

/**
 * The assignat ruble (X-RUA, by the user's decision a currency of its own): the silver ruble's
 * 18 g divided by its yearly average price in assignat kopecks (Russian Wikipedia's table,
 * after Obruchev and Raeff), 1769–1843: par to 1785, 4.21 in 1815, 3.5 from 1839.
 */
const ASSIGNAT_ROWS: (number | string)[][] = [
	[1769, 100, 1784, 100, 1799, 151, 1814, 396, 1829, 369],
	[1770, 100, 1785, 100, 1800, 153, 1815, 421, 1830, 369],
	[1771, 100, 1786, 102, 1801, 139.5, 1816, 404, 1831, 372],
	[1772, 100, 1787, 103, 1802, 140, 1817, 384, 1832, 366],
	[1773, 100, 1788, 108, 1803, 125, 1818, 379, 1833, 361],
	[1774, 100, 1789, 109, 1804, 126, 1819, 372, 1834, 359],
	[1775, 100, 1790, 115, 1805, 130, 1820, 374, 1835, 358],
	[1776, 100, 1791, 123, 1806, 137, 1821, 378, 1836, 357],
	[1777, 100, 1792, 126, 1807, 148, 1822, 375, 1837, 355],
	[1778, 100, 1793, 135, 1808, 186, 1823, 373, 1838, 354],
	[1779, 100, 1794, 138, 1809, 224, 1824, 374, 1839, 350],
	[1780, 100, 1795, 140, 1810, 300, 1825, 372, 1840, 350],
	[1781, 100, 1796, 142, 1811, 394, 1826, 372, 1841, 350],
	[1782, 100, 1797, 148, 1812, 388, 1827, 373, 1842, 350],
	[1783, 100, 1798, 153, 1813, 397, 1828, 371, 1843, 350]
];
const ASSIGNAT_CAPTION = 'Среднегодовой курс серебряного рубля в копейках ассигнациями';
const ASSIGNAT_STANDARDS: Standard[] = ASSIGNAT_ROWS.flatMap((row) => {
	// Footnotes follow 1800's and 1801's figures, so those rows are quoted in two parts.
	const parts = row[0] === 1770 || row[0] === 1771 ? [row.slice(0, 6), row.slice(6)] : [row];
	const cite = doc('ruwiki-assignat', [ASSIGNAT_CAPTION, ...parts.map((p) => p.join(' '))]);
	return [0, 2, 4, 6, 8].map((i) => {
		const year = Number(row[i]);
		const kopecks = Number(row[i + 1]);
		return {
			years: [year, year] as [Year, Year],
			grams: (18 * 100) / kopecks,
			tier: 'C' as const,
			how: `${year}: a silver ruble of 18 g cost ${kopecks} assignat kopecks on average, so an assignat ruble was worth ${((18 * 100) / kopecks).toFixed(2)} g of silver (derived).`,
			cites: [cite],
			source: 'ruwiki-assignat'
		};
	});
});

const MTT = (quote: string | string[]) => wiki('Maria Theresa thaler', quote);
const MTT_END = wiki(
	'Ethiopian birr',
	'The birr was reintroduced on 23 July 1945 at a rate of 1 birr per 2 shillings.'
);
const MTT_STANDARDS: Standard[] = [
	{
		years: [1741, 1749],
		grams: 25.98,
		tier: 'B',
		how: 'The first thaler of 1741, on the Reichsthaler standard: a ninth of a Cologne mark of fine silver, 25.98 g.',
		cites: [
			MTT([
				'In 1741, the first MTT was struck according to the Reichsthaler standard with 1⁄9 of a Cologne mark of fine silver, or 25.98 grams.'
			])
		],
		source: 'enwiki-mtt'
	},
	{
		years: [1750, 1945],
		grams: 23.39,
		tier: 'B',
		how: 'The thaler of 1750 on, a tenth of a Cologne mark of fine silver, 23.39 g, unchanged in every restrike dated 1780.',
		cites: [
			MTT([
				'In 1750 a new thaler was struck with a gross weight of 1⁄10 of 1 Vienna mark of silver, 5⁄6 fine (with a fine silver content of 23.39 grams, or 1⁄10 of a Cologne mark).',
				'This new, post-1751 thaler has continued as a trade coin ever since.',
				'Since the death of Maria Theresa in 1780, every newly minted MTT has been dated 1780.'
			]),
			MTT_END
		],
		source: 'enwiki-mtt'
	}
];

/**
 * Chinese cash by the silver it fetched: cash to the ounce (liang, tael) of silver, the tael at
 * 37.301 g, the Qing definition the Republic's law of 1915 kept (Wikipedia), taken as pure; Peng's
 * table of weights gives 37.3 g for the Tang, Song and Yuan too. Rates from Peng Xinwei's
 * _A Monetary History of China_ (Kaplan's translation, 1994): his summary of Song silver prices by
 * half-century (pp. 427–428), his table of Ming standard coins' prices in silver (p. 581) and 1638
 * (p. 594), and his three tables of Qing standard coins' market prices (pp. 736, 740, 748). The
 * Yuan, which used paper money, has none, and its 119 years are too long to join (R-043).
 */
const QING_TAEL_GRAMS = 37.301;
const QING_TAEL = wiki('Tael', [
	'On 7 January 1915, the Beiyang government promulgated a measurement law to use not only metric system as the standard but also a set of Chinese-style measures based directly on the Qing dynasty definitions (营造尺库平制).',
	'where liang is the base unit, equal to 37.301 grams.'
]);
const peng = (page: number, quote: string | string[]) => book('peng-1994', page, quote);
const PENG_SONG = [
	peng(427, [
		'By and large, during the latter half of the tenth century, an ounce was equal to 700-800 cash.',
		'During the first half of the eleventh century, the price of silver began to rise.',
		'During the last half of the century, the figures',
		'from Sichuan are also only around 1,000 cash per'
	]),
	peng(428, [
		'During the first half of the twelfth century, an ounce ranged from 1,200-1,300 to 2,500, and during the latter half from 3,000 to 3,300.',
		'An ounce was also around 3,300 during the first half of the thirteenth century.',
		'All of these were calculated in Reduced-hundreds, probably with 77 cash to the 100, but this could have varied by locality.'
	])
];
const PENG_MING = peng(581, [
	'Therefore a string of standard coins could exchange for ever larger amounts of silver.',
	'The above exchange prices are all based on Investigation of Literary Remains Continued'
]);
const PENG_1638 = peng(
	594,
	'For example, during chongzhen 11 [1638], an ounce of silver was still 800 cash in Beijing, but in Henan and Shandong there were places where it reached 1,500 to 1,600 cash, probably including some private coins.'
);
const PENG_QING_1 = peng(736, [
	'Of these, all except the shunzhi 1 figure are market prices.',
	'Later, the authorities generally desired to maintain the exchange price of 1,000 cash to the ounce of silver.'
]);
const PENG_QING_2 = peng(740, [
	'Except where indication is given that capital coins are involved, all figures in column two of the following table are in',
	'ordinary standard coins would be used at the rate of 1 standard coin for each 2 capital coins.'
]);
const PENG_QING_3 = peng(
	748,
	'As a consequence, during the 30 years from tongzhi through the first half of guangxu, prices calculated in terms of copper cash had a tendency to fall.'
);

/** Silver in a cash at `cash` to the tael; low and high are cash, so the silver runs the other way. */
function cashStandard(
	years: [Year, Year],
	cash: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	range?: [number, number],
	source = 'peng-1994'
): Standard {
	const spread = range && range[0] !== range[1];
	return {
		years,
		grams: QING_TAEL_GRAMS / cash,
		...(spread ? { low: QING_TAEL_GRAMS / range[1], high: QING_TAEL_GRAMS / range[0] } : {}),
		tier,
		how: `${how} At ${QING_TAEL_GRAMS} g of silver to the tael, ${((QING_TAEL_GRAMS / cash) * 1000).toFixed(1)} mg of silver a cash (derived).`,
		cites: [...cites, QING_TAEL],
		source
	};
}
const cashFmt = (n: number) => Math.round(n).toLocaleString('en-GB');
const cashMedian = (xs: number[]) => {
	const s = [...xs].sort((a, b) => a - b);
	const at = (i: number) => s[i] ?? 0;
	return s.length % 2 ? at((s.length - 1) / 2) : (at(s.length / 2 - 1) + at(s.length / 2)) / 2;
};

/** Song: Peng's summary by half-century, in cash as prices were written (Reduced-hundreds). */
const SONG_HALVES: { years: [Year, Year]; range: [number, number]; what: string }[] = [
	{ years: [960, 999], range: [700, 800], what: 'the latter half of the tenth century, 700–800' },
	{
		years: [1000, 1049],
		range: [750, 1000],
		what: 'the first half of the eleventh, rising from 700 or 800 to over 1,000'
	},
	{ years: [1050, 1099], range: [1000, 1000], what: 'the latter half, around 1,000' },
	{
		years: [1100, 1149],
		range: [1250, 2500],
		what: 'the first half of the twelfth, from 1,200–1,300 to 2,500'
	},
	{ years: [1150, 1199], range: [3000, 3300], what: 'the latter half, 3,000 to 3,300' },
	{
		years: [1200, 1249],
		range: [3300, 3300],
		what: 'the first half of the thirteenth, around 3,300'
	}
];
const SONG_CASH: Standard[] = SONG_HALVES.map(({ years, range, what }) =>
	cashStandard(
		years,
		(range[0] + range[1]) / 2,
		'D',
		`Song cash to the ounce of silver, by Peng’s summary of the prices recorded: ${what}${range[0] === range[1] ? '' : `; ${cashFmt((range[0] + range[1]) / 2)}, the middle (derived)`}. In cash as Song prices were written, in strings of “reduced hundreds”, probably 77 coins to the 100.`,
		PENG_SONG,
		range
	)
);

/** Ming: Peng's table of the silver a string of standard coins fetched, and 1638 in Beijing. */
const MING_STRINGS: { year: Year; ounces: number | [number, number]; note?: string }[] = [
	{ year: 1368, ounces: 1 },
	{ year: 1466, ounces: 1.25 },
	{ year: 1488, ounces: 1.42857 },
	{ year: 1570, ounces: 1.25 },
	{ year: 1576, ounces: 1.25 },
	{ year: 1585, ounces: [1.25, 2] },
	{ year: 1589, ounces: 2 },
	{ year: 1611, ounces: 1.515 }
];
/**
 * Ming: von Glahn's standard coins per silver tael, 1480–1608, where his Table 4 gives one figure
 * (or one range) for standard coin (R-024). It replaces Peng's 1529, the market price of 3.33 ounces
 * a string (300 cash): von Glahn gives 700 for standard coin that year and 300 for "good" coins.
 */
const VON_GLAHN_TABLE_4 = read(
	'von Glahn, R. (1996). Fountain of fortune: Money and monetary policy in China, 1000–1700. University of California Press, table 4, “Silver/Coin Exchange Ratios, 1478–1649 (coins per silver tael)”, pp. 106–107, read from the page images',
	'https://archive.org/details/fountainoffortun0000vong',
	'Table 4. Silver/Coin Exchange Ratios, 1478–1649 (coins per silver tael)'
);
const VON_GLAHN_POINTS: { year: Year; cash: number | [number, number]; what: string }[] = [
	{ year: 1480, cash: 750, what: '750 (current), 800 (former)' },
	{ year: 1506, cash: 700, what: '700' },
	{ year: 1512, cash: 700, what: '700' },
	{ year: 1525, cash: 700, what: '700' },
	{ year: 1527, cash: 700, what: '700, and private coins 1,400' },
	{
		year: 1529,
		cash: 700,
		what: '700, and 300 for “good” coins (Peng gives a market price of 3.33 ounces a string, 300 cash)'
	},
	{ year: 1539, cash: 700, what: '700, and private coins 1,400' },
	{ year: 1541, cash: [550, 600], what: '550–600, and private coins 1,000' },
	{ year: 1553, cash: 700, what: '700, 1,400 for “old” coins, and private coins 1,400–2,100' },
	{ year: 1567, cash: [800, 900], what: '800 in one source and 900+ in another' },
	{ year: 1588, cash: 500, what: '500' },
	{ year: 1598, cash: 500, what: '500 (Nanjing: 850 official, 800–810 market)' },
	{ year: 1608, cash: 680, what: '680 at market rates (500–600 before)' }
];
const VON_GLAHN_CASH: Standard[] = VON_GLAHN_POINTS.map(({ year, cash, what }) => {
	const range: [number, number] = typeof cash === 'number' ? [cash, cash] : cash;
	const mid = (range[0] + range[1]) / 2;
	return cashStandard(
		[year, year],
		mid,
		'D',
		`Standard coins to the silver tael in ${year}, von Glahn’s table: ${what}${range[0] === range[1] ? '' : `; ${cashFmt(mid)}, the middle (derived)`}.`,
		[VON_GLAHN_TABLE_4],
		range,
		'von-glahn-1996'
	);
});
const MING_CASH: Standard[] = [
	...VON_GLAHN_CASH,
	...MING_STRINGS.map(({ year, ounces, note }) => {
		const [lo, hi] = typeof ounces === 'number' ? [ounces, ounces] : ounces;
		// More silver to the string is fewer cash to the ounce.
		const range: [number, number] = [1000 / hi, 1000 / lo];
		const cash = 1000 / ((lo + hi) / 2);
		const each = lo === hi ? `${lo}` : `${lo}–${hi}`;
		return cashStandard(
			[year, year],
			cash,
			'D',
			`A string of 1,000 Ming standard coins fetched ${each} ounces of silver in ${year}${note ? `, ${note}` : ''}: ${cashFmt(cash)} cash to the ounce (derived). Standard coins were the dynasty’s own; old and private coins passed for less.`,
			[PENG_MING],
			range
		);
	}),
	cashStandard(
		[1638, 1638],
		800,
		'D',
		'In 1638, 800 cash to the ounce of silver in Beijing, and 1,500 to 1,600 in parts of Henan and Shandong, where private coins were probably counted in.',
		[PENG_1638],
		[800, 1600]
	)
];

/**
 * Qing: Peng's market prices of standard coins, by year and place. Each year is the middle of the
 * places given (a range at its middle), and its range their extremes. Capital coins are counted
 * at two to a standard coin, as Peng says. Yunnan's, where the copper was mined, are left out of
 * the middle (inference: they run far above the rest), so 1766 and 1770, Yunnan's alone, have no
 * value; they still count in the range.
 */
type Quote = number | [number, number];
interface QingYear {
	year: Year;
	at: [Quote, string?][];
}
const QING_1: QingYear[] = [
	{ year: 1644, at: [[700, 'the official price']] },
	{ year: 1670, at: [[1250, 'Beijing']] },
	{ year: 1684, at: [[[800, 900], 'Beijing']] },
	{ year: 1722, at: [[780, 'Beijing']] },
	{ year: 1726, at: [[845]] },
	{ year: 1737, at: [[900], [800, 'the capital region']] },
	{ year: 1739, at: [[830, 'Beijing']] },
	{
		year: 1740,
		at: [
			[800, 'various provinces'],
			[700, 'Jiangsu']
		]
	},
	{
		year: 1741,
		at: [
			[800, 'bad coins'],
			[800, 'Jiangsu green coin']
		]
	},
	{ year: 1743, at: [[[700, 815], 'Guangdong']] },
	{ year: 1745, at: [[[720, 740], 'Shaanxi']] },
	{ year: 1748, at: [[750, 'Shandong']] },
	{ year: 1749, at: [[800, 'Zhili']] },
	{
		year: 1751,
		at: [
			[781, 'Shanxi'],
			[820, 'the capital region']
		]
	},
	{ year: 1753, at: [[[830, 870]]] },
	{ year: 1759, at: [[885, 'Gansu']] },
	{ year: 1760, at: [[880]] },
	{ year: 1766, at: [[1100, 'Yunnan']] },
	{ year: 1770, at: [[1150, 'Yunnan']] },
	{ year: 1775, at: [[955, 'the capital region']] },
	{
		year: 1776,
		at: [
			[955, 'the capital region, large coins'],
			[885, 'the same, a month later']
		]
	},
	{
		year: 1778,
		at: [
			[890, 'Shaanxi'],
			[1200, 'Yunnan']
		]
	},
	{ year: 1779, at: [[880, 'the capital region']] },
	{ year: 1780, at: [[910, 'Zhili and nearby provinces']] },
	{ year: 1791, at: [[1550, 'Sichuan']] },
	{
		year: 1794,
		at: [
			[2450, 'Yunnan'],
			[1400, 'Min and Zhe']
		]
	},
	{ year: 1795, at: [[1000, 'Shanxi']] }
];
/** Capital-coin figures are halved here; the place says so. */
const QING_2: QingYear[] = [
	{ year: 1799, at: [[1450, 'Jiangsu']] },
	{ year: 1802, at: [[[1450, 1650], 'Shandong']] },
	{ year: 1818, at: [[1300, 'Min and Zhe, “1,300 plus”']] },
	{
		year: 1822,
		at: [
			[1000, 'Zhili, “2,000 plus” capital coins'],
			[1500, 'Zhili, “3,000 plus” capital coins']
		]
	},
	{
		year: 1828,
		at: [
			[1300, 'Shandong, 2,600 capital coins'],
			[1300, 'Soo and Song'],
			[1275, '2,550 capital coins']
		]
	},
	{ year: 1829, at: [[1400, 'Henan']] },
	{ year: 1830, at: [[1350, 'Shandong, 2,700 capital coins']] },
	{ year: 1832, at: [[1250, 'Huzhou']] },
	{ year: 1838, at: [[1650]] },
	{ year: 1842, at: [[1650, 'Zhejiang']] },
	{
		year: 1846,
		at: [
			[1500, 'Jiangnan'],
			[1500, 'Hedong']
		]
	},
	{ year: 1847, at: [[2000, 'Hu-Guang']] },
	{ year: 1851, at: [[2000]] },
	{ year: 1852, at: [[1500, 'the capital region']] },
	{ year: 1853, at: [[1600], [1850]] },
	{ year: 1854, at: [[2000]] },
	{ year: 1855, at: [[1600]] },
	{ year: 1857, at: [[1190, 'Shanghai, where Englishmen were buying coins']] },
	{ year: 1861, at: [[1650]] },
	{ year: 1862, at: [[[1550, 1650]]] },
	{ year: 1867, at: [[[1500, 1600], 'various provinces']] }
];
/** Peng's table (3): a figure a year, 1870 (tongzhi 9) to 1907 (guangxu 33). */
const QING_3_FROM = 1870;
const QING_3: Quote[] = [
	1856,
	1856,
	1856,
	1782,
	1787,
	1760,
	1705,
	1660,
	1582,
	1604,
	1636,
	1673,
	1668,
	1668,
	1664,
	1633,
	1631,
	1530,
	1564,
	1569,
	1473,
	1481,
	1536,
	1536,
	1493,
	1648,
	1364,
	1364,
	1292,
	1312,
	1315,
	1336,
	1331,
	1265,
	1213,
	1089,
	1386,
	[1485, 1683]
];
/**
 * 1807–1852: cash to the tael by the account books of a fuel store in a village near Peking, which
 * Allen et al. worked out from Gamble's indices. They stop here at 1852: in 1853 Peking began to
 * issue big coins and notes, and the store's later figures count that money (4,970 in 1856).
 */
const GAMBLE_STORE: [Year, number][] = [
	[1807, 979],
	[1808, 1020],
	[1812, 1078],
	[1813, 1067],
	[1816, 1129],
	[1817, 1123],
	[1818, 1106],
	[1819, 1183],
	[1820, 1159],
	[1822, 1203],
	[1824, 1208],
	[1825, 1192],
	[1827, 1265],
	[1829, 1294],
	[1830, 1329],
	[1831, 1346],
	[1832, 1347],
	[1835, 1251],
	[1836, 1378],
	[1837, 1488],
	[1838, 1553],
	[1841, 1382],
	[1842, 1439],
	[1845, 1823],
	[1846, 2010],
	[1847, 2013],
	[1848, 2049],
	[1849, 2046],
	[1850, 1997],
	[1852, 2018]
];
const ALLEN_STORE = read(
	'Allen, R. C., Bassino, J.-P., Ma, D., Moll-Murata, C. and van Zanden, J. L. (2007). Wages, prices, and living standards in China, 1738–1925. University of Oxford, Department of Economics Discussion Paper 316, pp. 33–34, Appendix Table I',
	'https://ora.ox.ac.uk/objects/uuid:2649015b-12b5-4e65-a83e-538b3a3aaed0',
	[
		'The Gamble rural Beijing wage series in copper cash and silver tael, 1807-1902',
		'We also compared the copper-silver exchange series of the Yan series and our implicit Gamble series and found that their trends are nearly identical.'
	]
);
const STORE_YEARS = new Set(GAMBLE_STORE.map(([year]) => year));
const cashMid = (q: Quote) => (typeof q === 'number' ? q : (q[0] + q[1]) / 2);
const cashEnds = (q: Quote): [number, number] => (typeof q === 'number' ? [q, q] : q);
const cashSaid = (q: Quote) =>
	typeof q === 'number' ? cashFmt(q) : `${cashFmt(q[0])}–${cashFmt(q[1])}`;
function qingYear({ year, at }: QingYear, table: 1 | 2): Standard | undefined {
	const kept = at.filter(([, where]) => where !== 'Yunnan');
	if (!kept.length) return undefined;
	const cash = cashMedian(kept.map(([q]) => cashMid(q)));
	const all: number[] = at.flatMap(([q]) => cashEnds(q));
	const listed = at
		.map(([q, where]) => (where ? `${cashSaid(q)} (${where})` : cashSaid(q)))
		.join(', ');
	const several = at.length > 1 || typeof at[0]?.[0] !== 'number';
	return cashStandard(
		[year, year],
		cash,
		'D',
		`Standard coins to the ounce of silver in ${year}, Peng’s table (${table}): ${listed}${several ? `; ${cashFmt(cash)}, the middle${at.some(([, w]) => w === 'Yunnan') ? ' of those outside Yunnan' : ''} (derived)` : ''}.`,
		[table === 1 ? PENG_QING_1 : PENG_QING_2],
		[Math.min(...all), Math.max(...all)]
	);
}
const STORE_CASH: Standard[] = GAMBLE_STORE.map(([year, cash]) => {
	const other = QING_2.find((y) => y.year === year);
	const ends = [cash, ...(other?.at.flatMap(([q]) => cashEnds(q)) ?? [])];
	return cashStandard(
		[year, year],
		cash,
		'C',
		`${cashFmt(cash)} cash to the tael of silver in ${year}, worked out from the account books of a store in a village near Peking. A merchant’s books from Ningjin, 300 km away, show nearly the same trend.${other ? ` Another list has ${other.at.map(([q, where]) => `${cashSaid(q)}${where ? ` (${where})` : ''}`).join(', ')}.` : ''}`,
		other ? [ALLEN_STORE, PENG_QING_2] : [ALLEN_STORE],
		[Math.min(...ends), Math.max(...ends)],
		'allen-2007'
	);
});
/**
 * Cash to the tael by Lin Man-houng's yearly series (R-174, 2027-01-02), read off the chart in Chen,
 * Li, Pang and Zi (2026), Figure 3, to the nearest ten. The reading gives a mean of 1,240.5 and a standard
 * deviation of 201 for 1801–40, where the paper prints 1,241.4 and 203.4. To 1844 it is one shop's
 * ledger, and only fills the years that the store near Peking lacks.
 */
const LIN_CHART = (quote: string | string[]) =>
	read(
		'Chen, T., Li, J., Pang, C. and Zi, Y. (2026). A Thirst for Silver (Graduate Institute, Geneva, HEIDWP24-2026), Figure 3 and appendix A.2, after Lin',
		'https://repository.graduateinstitute.ch/record/322177/files/HEIDWP24-2026.pdf',
		quote
	);
const LIN_PLOT =
	'This figure plots the annual silver price in China from 1700 to 1911, measured as the number of copper cash (wen) per tael of silver.';
const LIN_LEDGER: [Year, number][] = [
	[1800, 1060],
	[1801, 1040],
	[1802, 1000],
	[1803, 970],
	[1804, 930],
	[1805, 940],
	[1806, 960],
	[1809, 1070],
	[1810, 1120],
	[1811, 1090],
	[1814, 1100],
	[1821, 1260],
	[1823, 1250],
	[1826, 1280],
	[1833, 1360],
	[1834, 1360],
	[1839, 1670],
	[1840, 1640],
	[1843, 1650],
	[1844, 1760]
];
const LIN_WAR: [Year, number][] = [
	[1853, 2230],
	[1854, 2250],
	[1855, 2090],
	[1856, 1850],
	[1857, 1690],
	[1858, 1480],
	[1859, 1580],
	[1860, 1530],
	[1861, 1410],
	[1862, 1240],
	[1863, 1140],
	[1864, 1190],
	[1865, 1260],
	[1866, 1430],
	[1867, 1640],
	[1868, 1700],
	[1869, 1740]
];
/** North China's rate (Rawski and Rawski): rice priced in copper over rice priced in silver. */
const RAWSKI_RICE: Record<Year, [silver: number, copper: number]> = {
	1865: [153.7, 186.9],
	1866: [162.3, 199.2],
	1867: [122.3, 166.9],
	1868: [97.9, 127.5],
	1869: [106.1, 167.3]
};
const RAWSKI = (where: string, quote: string) =>
	read(
		`Rawski, E. S. and Rawski, T. G. Taiping-era War Finance in Qing China: New Perspectives and Long-term Consequences, ${where}`,
		'https://sites.northwestern.edu/cfeh/files/2023/03/Session1_WarFinance.pdf',
		quote
	);
const LIN_YEARS = new Set([...LIN_LEDGER, ...LIN_WAR].map(([year]) => year));
const LIN_CASH: Standard[] = [...LIN_LEDGER, ...LIN_WAR].map(([year, cash]) => {
	const other = QING_2.find((y) => y.year === year);
	const ends = [cash, ...(other?.at.flatMap(([q]) => cashEnds(q)) ?? [])];
	const rice = RAWSKI_RICE[year];
	const north = rice && (1000 * rice[1]) / rice[0];
	if (north) ends.push(north);
	// North China's 4,051, 4,394 and 5,547 over 1.44, 1.41 and 1.73: the lower Yangzi's.
	const clash = year >= 1856 && year <= 1858;
	if (clash) ends.push(3200);
	return cashStandard(
		[year, year],
		cash,
		clash ? 'E' : 'D',
		`About ${cashFmt(cash)} cash to the tael of silver in ${year}, read off a chart of Lin’s yearly series${year <= 1844 ? ', here from the ledger of a shop in Zhili province' : ', which puts together local prices'}.${year <= 1844 ? ' A store near Peking has figures 1 to 12 per cent lower in the years that both cover.' : ''}${other ? ` Another list has ${other.at.map(([q, where]) => `${cashSaid(q)}${where ? ` (${where})` : ''}`).join(', ')}.` : ''}${north ? ` Another study’s rice prices give ${cashFmt(north)} for North China (derived).` : ''}${clash ? ' The sources disagree widely in 1856–58, when Peking’s debased coins were counted too: another study comes to about 2,800 to 3,200 in the lower Yangzi (derived).' : ''}`,
		[
			LIN_CHART(
				year <= 1840 ? [LIN_PLOT, 'the ledger of a large chain store in Zhili province'] : LIN_PLOT
			),
			...(other ? [PENG_QING_2] : []),
			...(north ? [RAWSKI('Table 3, p. 46', 'Denominated in Silver and Copper Currencies')] : []),
			...(clash
				? [
						RAWSKI(
							'p. 12, n. 7, with Table 3, p. 46',
							'In the Taiping years 1856-58, the North China rate is 44, 41 and 73 percent above the Jiangnan rate.'
						)
					]
				: [])
		],
		[Math.min(...ends), Math.max(...ends)],
		'chen-silver-2026'
	);
});
const QING_CASH: Standard[] = [
	...STORE_CASH,
	...LIN_CASH,
	...[
		...QING_1.map((y) => qingYear(y, 1)),
		...QING_2.filter((y) => !STORE_YEARS.has(y.year) && !LIN_YEARS.has(y.year)).map((y) =>
			qingYear(y, 2)
		)
	].filter((s): s is Standard => s !== undefined),
	...QING_3.map((q, i) =>
		cashStandard(
			[QING_3_FROM + i, QING_3_FROM + i],
			cashMid(q),
			'C',
			`Standard coins to the ounce of silver in ${QING_3_FROM + i}, Peng’s yearly table (3): ${cashSaid(q)}${typeof q === 'number' ? '' : `; ${cashFmt(cashMid(q))}, the middle (derived)`}.`,
			[PENG_QING_3],
			cashEnds(q)
		)
	)
];
/**
 * After Peng's table: what the Shanghai trams lost a year in turning their copper fares into silver
 * dollars, of the face value at 1,000 cash (100 ten-cash coins) to the dollar.
 */
const KANN = (page: string, quote: string | string[]) =>
	read(
		`Kann, E. (1927). The Currencies of China, 2nd ed. Shanghai: Kelly & Walsh, ${page}`,
		'https://archive.org/details/currenciesofchin00kann',
		quote
	);
/** The Mexican dollar, 416 grains at .900. */
const MEXICAN_GRAMS = 416 * 0.06479891 * 0.9;
const TRAM_LOSS: [Year, number, string][] = [
	[
		1908,
		14.75,
		'This concern started operations in 1908, when the ratio of depreciation to gross receipts was 14¾%'
	],
	[1909, 24.01, '1909 116,089 24.01%'],
	[1910, 24.91, '1910 155,184 24.91%'],
	[1911, 22.93, '1911 168,848 22.93%'],
	[1912, 24.55, '1912 239,375 24.55%']
];
const TRAM_CASH: Standard[] = TRAM_LOSS.map(([year, loss, quote]) => {
	const cash = 1000 / (1 - loss / 100);
	return {
		years: [year, year],
		grams: MEXICAN_GRAMS / cash,
		tier: 'D',
		how: `About ${cashFmt(cash)} cash to the silver dollar (derived): the Shanghai tramways lost ${loss}% of their fares in ${year} when they changed the copper coins, taken at 1,000 cash to the dollar, into dollars. This counts the ten-cash coin as ten cash, and is one city’s rate. At ${MEXICAN_GRAMS.toFixed(2)} g of silver to the dollar, ${((MEXICAN_GRAMS / cash) * 1000).toFixed(1)} mg of silver a cash (derived).`,
		cites: [
			KANN('pp. 425–426', [
				'One of the large enterprises whose income is composed of copper coins is the Shanghai Tramways Co.',
				quote
			]),
			KANN('p. 420', 'not only at the face-value of 100 to the dollar'),
			KANN('p. 244', 'the Mexican dollar (0.900 fine, 416 grains')
		],
		source: 'kann-1927'
	};
});
const CASH_STANDARDS: Standard[] = [...SONG_CASH, ...MING_CASH, ...QING_CASH, ...TRAM_CASH];

/** Peng's pages before the illustrated plates: printed page p is PDF page p + 51. */
const pengEarly = (page: number, quote: string | string[]) => book('peng-1994-early', page, quote);
const WU_ZHU = wiki('Cash (Chinese coin)', [
	'which in the year 118 BC were replaced by the Wu Zhu cash coins',
	'The production of Wu Zhu cash coins was briefly suspended by Wang Mang during the Xin dynasty'
]);
/** Peng's table of weights, p. xl (front matter, so read by hand; its text layer garbles it). */
const PENG_WEIGHTS = read(
	'Peng Xinwei (1994). A Monetary History of China (E. H. Kaplan, Trans.), Historical Table of Weights and Measures, p. xl',
	'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
	[
		'1 jin = 16 liang = 245 grams (Han Dynasty)',
		'1 liang (ounce) = 37.3 grams (Tang, Song, Yuan Dynasties)'
	]
);
const HAN_CATTY = 245;
const TANG_CATTY = 16 * 37.3;

/**
 * Cash by the gold a catty of it fetched, before silver was money (R-043): Peng's Western Han price
 * of 10,000 cash a catty (245 g), which he dates from 80 BCE to Wang Mang's reforms, and the high
 * Tang's 100,000 a catty (16 ounces of 37.3 g) in kaiyuan and tianbao (713–755). Points in gold,
 * never joined to the silver ones (SeriesAnchor.hub).
 */
const cashGold = (
	years: [Year, Year],
	cash: number,
	grams: number,
	tier: Tier,
	how: string,
	cites: Citation[]
): AncientAnchor => ({
	year: (years[0] + years[1]) / 2,
	span: (years[1] - years[0]) / 2,
	value: (cash * TROY_OUNCE) / grams,
	tier,
	source: 'peng-1994',
	note: `${how} ${cites.map(citeText).join(' ')}`,
	hub: 'XAU'
});
const CASH_GOLD_CITES: Citation[] = [];
const cited = (cites: Citation[]) => (CASH_GOLD_CITES.push(...cites), cites);
const CASH_GOLD: AncientAnchor[] = [
	cashGold(
		[-79, 8],
		10_000,
		HAN_CATTY,
		'D',
		'Western Han wu zhu cash: 10,000 to the catty of gold (245 g), the price Peng dates from 80 BCE to Wang Mang, who suspended the wu zhu in 9 CE; scholars have long taken it for the whole Han, and Peng doubts that it held so long.',
		cited([
			pengEarly(143, [
				'Its market price could have jumped to 10,000 cash per catty,',
				'but this might not have been recognized in official circles until 80 B.C.',
				'That the price of gold in Wang Mang’s time was 10,000 cash per catty is very clearly recorded in the history books'
			]),
			PENG_WEIGHTS,
			WU_ZHU
		])
	),
	cashGold(
		[713, 755],
		100_000,
		TANG_CATTY,
		'D',
		'High Tang kaiyuan tongbao cash, kaiyuan and tianbao (713–755): 100,000 to the catty of gold, 16 ounces of 37.3 g (derived: 596.8 g).',
		cited([
			peng(285, [
				'The price of gold then was 100,000 cash per catty',
				'During Tang, 1 picul was equal to 0.5944 hectoliters; and 1 ounce was equal to 37.30 grams.'
			]),
			PENG_WEIGHTS
		])
	),
	cashGold(
		[836, 859],
		8_000,
		TANG_CATTY / 16,
		'D',
		'Late Tang cash, the kaicheng and dazhong eras (836–859): gold “expensive, an ounce fetching 8,000” (Zhao Lin, quoted by Peng), a Tang ounce of 37.3 g. Peng’s estimate of silver for the century, around 1,000 cash an ounce, agrees at 8 to 1.',
		cited([
			peng(282, [
				'Brought gold to sell in Yangzhou. At the time gold was expensive, an ounce fetching 8,000.',
				'Over the course of the ninth century, the price of silver was around 1,000 cash per ounce.'
			]),
			PENG_WEIGHTS
		])
	)
];

/** The Qing silver tael by its weight, 37.301 g; sycee's fineness varied, so C (R-024). */
const TAEL_STANDARDS: Standard[] = [
	{
		years: [1644, 1856],
		grams: QING_TAEL_GRAMS,
		tier: 'C',
		how: `The Qing treasury tael of ${QING_TAEL_GRAMS} g, taken as pure silver; the ingots (sycee) it was paid in varied in fineness.`,
		cites: [QING_TAEL],
		source: 'enwiki-tael'
	}
];

/**
 * The Mughal rupee by its silver: 178 grains, and the British Museum's assays of ten rupees of
 * 1569–1661, 97.9–99.2% silver (Haider 2024, CC BY 4.0). Sher Shah's rupiya of 1540 had the same
 * weight and Akbar kept his standards, but it has no assay here (D). From 1662 to 1754, Prinsep's
 * assays of the emperors' rupees (1834); 1755–1799, when each mint kept its own standard, are
 * interpolated to Bombay's rupee of 1800 (E; the user's choice, 2026-12-14, R-042).
 */
export const MUGHAL_RUPEE = wiki('Rupee', [
	'issued a coin of silver, weighing 178 grains, which was also termed the Rupiya.'
]);
const MUGHAL_ENDS = wiki('Mughal currency', [
	'He adopted the standardizations that had been introduced, and they became a part of Mughal coinage henceforth.',
	'The company would continue to issue coins in the name of the Mughal emperors until 1835.'
]);
const HAIDER_WEIGHT = book(
	'haider-2024',
	56,
	'rupees, the Mughal silver coin of 178 grains (11.54 grams)'
);
const HAIDER_ASSAYS = book('haider-2024', 50, [
	'The laboratory results show that all rupee coins have very similar silver content',
	'(fineness) in the range of 97.9–99.2 percent with an average of 98.8 percent.',
	'When the fineness of the rupee declined in the eighteenth century, its circulation was localized'
]);
/** Act XVII of 1835 as Thurston quotes it: the Company's rupee, for the link to INR (lineage.ts). */
const ACT_XVII_1835 = book('thurston-1890', 66, [
	'from the 1st day of September 1835',
	'shall be 180 grains troy',
	'or 165 grains of pure silver'
]);
/**
 * The Hamburg mark banco by its silver (R-024): a third of a Reichsthaler banco, held to the Bank
 * of Amsterdam's rijksdaalder of 25.4 g until 1770, and from 1770 by the Hamburger Bank's own
 * prices for the Cologne mark of fine silver (233.856 g): bought at 27⅝ marks banco, sold at 27¾.
 */
const HAMBURG = 'Hamburg mark';
const BANCO_1619 = wiki(HAMBURG, [
	'The Hamburg Mark Banco was a form of bank money created by the Hamburger Bank in 1619',
	'which was equal to 3 Hamburg Marks Banco',
	"the Bank of Amsterdam's lower standard  for the Dutch rijksdaalder of 25.4 g prevailed for the next two centuries"
]);
const BANCO_1770 = wiki(HAMBURG, [
	'From 1770 the Hamburger Bank accepted bullion and coin, buying one Cologne mark of fine silver for 275⁄8 marks banco',
	'and selling it for 273⁄4 marks',
	'1⁄9th a Cologne mark, or 233.856 g'
]);
const COLOGNE_MARK = 233.856;
const BANCO_STANDARDS: Standard[] = [
	{
		years: [1619, 1769],
		grams: 25.4 / 3,
		tier: 'C',
		how: `A third of the Reichsthaler banco, held to the Bank of Amsterdam’s rijksdaalder of 25.4 g: ${(25.4 / 3).toFixed(2)} g of silver (derived).`,
		cites: [BANCO_1619],
		source: 'enwiki-hamburg-mark'
	},
	{
		years: [1770, 1875],
		grams: (COLOGNE_MARK / 27.625 + COLOGNE_MARK / 27.75) / 2,
		low: COLOGNE_MARK / 27.75,
		high: COLOGNE_MARK / 27.625,
		tier: 'B',
		how: `The Hamburger Bank bought a Cologne mark of fine silver (233.856 g) for 27⅝ marks banco and sold it for 27¾: ${(COLOGNE_MARK / 27.75).toFixed(3)}–${(COLOGNE_MARK / 27.625).toFixed(3)} g of silver to the mark (derived).`,
		cites: [BANCO_1770],
		source: 'enwiki-hamburg-mark'
	}
];

/** The Thai baht by its silver, 1856–1902 (R-024): 15.16 g, or gold at 16:1, to 1874; then 15 g. */
const THAI_1856 = wiki('Thai baht', [
	'The baht was defined as 15.16 grams (0.4874 troy oz) of silver or gold, which was exchanged at 16:1 ratio.',
	'This was the case until the decree of June 29, 1874 which switched the Thai baht to the silver standard',
	'The baht was pegged to the Spanish dollar from 1856 at a ฿5 to $3 ratio.'
]);
const THAI_1902 = wiki(
	'Thai baht',
	'Until 27 November 1902, the baht was fixed on a purely silver basis, with 15 grams of silver to the baht.'
);
/**
 * Crawfurd's assay of the tical at the Calcutta mint (embassy of 1821–22): 236 grains, worth
 * 1 rupee 3 annas 3 pies to 1 rupee 3 annas 7 pies. In Calcutta sicca rupees of 175.923 grains
 * of pure silver (Prinsep; the rupee is the editor's inference) that is 13.72–13.95 g (derived).
 * By the user's decision it stands for 1782–1855 (D). Of the Ayutthaya years only 1688–1690 have a
 * value (AYUTTHAYA_TICAL, below).
 */
const CRAWFURD_TICAL = read(
	'Crawfurd, J., Journal of an Embassy from the Governor-General of India to the Courts of Siam and Cochin China (London: Colburn, 1828), p. 331',
	'https://archive.org/details/in.ernet.dli.2015.34962',
	'The bat, or tical, was assayed at the mint of Calcutta; it was found to weigh two hundred and thirty-six grains; its standard, however, was uncertain, and the value of different specimens varied from one rupee, three anas, and three pies, to one rupee, three anas, and seven pies.'
);
const SICCA_PURE = book('prinsep-1834', 42, ['175.923', 'By Reg. XIV. 1818']);
const TICAL_LOW = (1 + 3 / 16 + 3 / 192) * 175.923 * 0.06479891;
const TICAL_HIGH = (1 + 3 / 16 + 7 / 192) * 175.923 * 0.06479891;
const tical = (years: [Year, Year], tier: Tier): Standard => ({
	years,
	grams: (TICAL_LOW + TICAL_HIGH) / 2,
	low: TICAL_LOW,
	high: TICAL_HIGH,
	tier,
	how: `Crawfurd’s tical, assayed at the Calcutta mint in 1822: 236 grains (15.29 g), its standard “uncertain”, worth 1 rupee 3 annas 3–7 pies, which in sicca rupees of 175.923 grains of pure silver is ${TICAL_LOW.toFixed(2)}–${TICAL_HIGH.toFixed(2)} g (derived; the sicca rupee is inferred). ${tier === 'C' ? 'The year of the assay.' : 'Held from the founding of Bangkok (1782) to 1855: no other assay is known.'} It is close to the 14.0 g of 1688–1690, but nothing was found for the years between, so they have no value.`,
	cites: [CRAWFURD_TICAL, SICCA_PURE],
	source: 'crawfurd-1828'
});
/**
 * The tical of Ayutthaya, 1688–1690 (R-196), for the cowries Kaempfer priced in it in 1690. La Loubère, in
 * Siam in 1687–88, has its weight: half a French ounce, 15.30 g, the weight Crawfurd's still had in 1822.
 * Tavernier (in the English of 1684) has the silver: as good as France's, whose louis d'argent was 11 deniers
 * of 12 fine. He weighed one coin at 277 grains, 14.71 g, yet values it at 32 sous
 * 4 deniers, which at his price is 266. La Loubère also says it "weighs only half a Crown", 13.72 g, which
 * doesn't agree with his half ounce and is the low figure. Never joined to 1782, 92 years on.
 */
const PARIS_MARK = 244.752;
const TAVERNIER_TICAL = read(
	'Tavernier, J.-B. (1684). Collections of Travels through Turky into Persia, and the East-Indies, part II, An Account of the Money of Asia, p. 7',
	'https://archive.org/details/collectionsoftra15tave/page/n310',
	'It weighs three Drams and a half, and 25 Grains, and is as good as our Silver at three Livres and 10 Sous the Ounce. It amounts to 32 Sous and 4 Deneers of our Money.'
);
const LOUBERE_TICAL = read(
	'La Loubère, S. de (1693). A New Historical Relation of the Kingdom of Siam. London, tome II, p. 164',
	'https://archive.org/details/bub_gb_RvpBAQAAMAAJ/page/n187',
	[
		'The Tical is a Silver Coin, and is worth four Mayons, and it is the weight of half an Ounce, by reason of which the Cati weighs two pounds and a half.',
		'a Baat or Tical, although it weighs only half a Crown, yet it is worth Thirty seven Sols and a half of our Money'
	]
);
const KAEMPFER_TICAL = read(
	'Kaempfer, E. (1906). The History of Japan, together with a Description of the Kingdom of Siam, 1690–92, vol. I, pp. 72–73',
	'https://archive.org/details/historyofjapanto01kaem/page/n176',
	[
		'A Tikal by the Siamites call’d Baat is worth four Maas, or thirty Dutch Stievers.',
		'All the Silver money of Siam is coin’d of Dutch Crowns, which are for this purpose coin’d in Holland'
	]
);
const TICAL_1690 = ((PARIS_MARK / 16) * 11) / 12;
const HALF_CROWN = (PARIS_MARK / (8 + 11 / 12) / 2) * (11 / 12);
const AYUTTHAYA_TICAL: Standard[] = [
	{
		years: [1688, 1690],
		grams: TICAL_1690,
		low: HALF_CROWN,
		high: TICAL_1690,
		tier: 'D',
		how: `Half a French ounce (15.30 g), by La Loubère, who was in Siam in 1687–88, of silver as good as the French crown’s, by Tavernier: 11 parts in 12 fine, so ${TICAL_1690.toFixed(2)} g of silver (derived). That is a merchant’s comparison, printed by 1684, and not an assay. His own coin, at 277 French grains, would hold ${(((277 * PARIS_MARK) / 4608) * (11 / 12)).toFixed(2)} g, and at La Loubère’s “half a Crown” it would be ${HALF_CROWN.toFixed(2)} g. It passed for more than its silver: 37½ sols, when half a crown was 30. Kaempfer has the coins struck from Dutch silver in 1690.`,
		cites: [
			LOUBERE_TICAL,
			TAVERNIER_TICAL,
			book('shaw-1895', 422, "1641, November 18 26 10 0 Louis d'argent 11 0 8 11/12 60 0"),
			KAEMPFER_TICAL
		],
		source: 'loubere-siam'
	}
];
/** The tical in Spanish reals of eight in 1638, as the chief of the Dutch factory at Ayutthaya reckoned it (R-196). */
const VLIET_TICAL = read(
	'Van Vliet, J. (1910). Description of the Kingdom of Siam [1638], translated by L. F. van Ravenswaay. Journal of the Siam Society, 7(1), pp. 95–96',
	'https://thesiamsociety.org/wp-content/uploads/2020/02/JSS_007_1b_Ravenswaay_VanVlietsDescriptionOfTheKingdomOfSiam-2.pdf',
	[
		'The Siamese money is made of very fine silver, has the proper weight',
		'ticals, maas, and foeanghs, which in Netherlands money are worth 30, 7½, and 3¾ stuiver. Usually the Siamese make their accounts in catties of silver, each of which is worth 20 tayls of 6 guilders, or 48 reals of 50 stuiver each. Each tayl is worth 4 ticals'
	]
);
const TICAL_1638: AncientAnchor = {
	alone: true,
	hub: 'X-XSD',
	value: 80 / 48,
	tier: 'C',
	source: 'van-vliet-1638',
	year: 1638,
	span: 0,
	note: `A catty of 80 ticals was 48 Spanish reals of eight in 1638, so a tical was 0.6 of one, or 30 Dutch stuivers (derived). That is what it passed for, by the chief of the Dutch company’s factory at Ayutthaya. It comes to about a gram more silver than the coin is thought to have held. ${citeText(VLIET_TICAL)}`
};
const THAI_EARLY: Standard[] = [
	tical([1782, 1821], 'D'),
	tical([1822, 1822], 'C'),
	tical([1823, 1855], 'D')
];

/**
 * The Tunisian rial from 1855 (R-024, 2026-12-15): Wikipedia's bimetallic standard, held until 1886. From
 * 1887 a peg to the French franc (curation.ts) takes over.
 */
const TUNIS_STANDARDS: Standard[] = [
	{
		years: [1847, 1854],
		grams: 2.7873,
		tier: 'D',
		how: 'An estimate: the legal standard of 1855, 2.7873 g of pure silver, carried back to the new coinage of 1847. The weight of those coins was not checked.',
		cites: [wiki('Tunisian rial', 'A new coinage was introduced in 1847')],
		source: 'enwiki-tunisian-rial'
	},
	{
		years: [1855, 1886],
		grams: 2.7873,
		tier: 'B',
		how: 'The rial’s legal standard from 1855: 2.7873 g of pure silver, or 0.17716 g of pure gold.',
		cites: [
			wiki(
				'Tunisian rial',
				'From 1855, the rial was on a bimetallic standard of 1 rial = 0.17716 grams pure gold or 2.7873 grams pure silver.'
			)
		],
		source: 'enwiki-tunisian-rial'
	}
];

const THAI_STANDARDS: Standard[] = [
	{
		years: [1856, 1873],
		grams: 15.16,
		tier: 'C',
		how: 'The baht of 15.16 g of silver, or of gold at 16 to 1; from 1856, the first year the article dates.',
		cites: [THAI_1856],
		source: 'enwiki-thai-baht'
	},
	{
		years: [1874, 1902],
		grams: 15,
		low: 15,
		high: 15.16,
		tier: 'C',
		how: 'On silver alone from the decree of 29 June 1874 until 27 November 1902: 15 g of silver to the baht (15.16 g in the article’s older definition).',
		cites: [THAI_1856, THAI_1902],
		source: 'enwiki-thai-baht'
	}
];

const MUGHAL_GRAMS = 11.54;
/** Prinsep's assays of pure silver in the emperors' rupees, and his note on their uniformity. */
const PRINSEP_UNIFORM = book(
	'prinsep-1834-mughal',
	18,
	'the same prevails with little variation up to the time of'
);
const PRINSEP_ASSAYS = book('prinsep-1834-mughal', 18, [
	'reckoning pure contents only',
	'Aulumgeer,........ 175.5 do.',
	'Mahomed Shahy, .. .... 170.0 do.',
	'Ahmed Shah, .......... 172.8 do.'
]);
const PRINSEP_DEBASED = book(
	'prinsep-1834-mughal',
	18,
	'was gradually debased as the confusion and exigencies of the time'
);
/** The Company's rupees struck in the emperor's name before 1835, by Thurston (R-042). */
const GRAIN_G = 0.06479891;
const BOMBAY_1800 = book('thurston-1890', 43, [
	'Surat rupee of the Moghul Emperor was adopted as the currency of the Bombay Presidency',
	'it became fixed at 179 grains’ weight'
]);
const MADRAS_1812 = book(
	'thurston-1890',
	45,
	'The rupee shall weigh 180 grains English troy weight'
);
const BOMBAY_G = 164.74 * GRAIN_G;
const MADRAS_G = 166.5 * GRAIN_G;
const MUGHAL_STANDARDS: Standard[] = [
	{
		years: [1540, 1568],
		grams: MUGHAL_GRAMS * 0.988,
		low: MUGHAL_GRAMS * 0.979,
		high: MUGHAL_GRAMS * 0.992,
		tier: 'D',
		how: `Sher Shah’s rupiya of 178 grains (11.54 g), kept by Akbar; no assay of these years, so taken at the later rupees’ 97.9–99.2% (98.8% on average): ${(MUGHAL_GRAMS * 0.988).toFixed(2)} g of silver (derived).`,
		cites: [MUGHAL_RUPEE, MUGHAL_ENDS, HAIDER_WEIGHT, HAIDER_ASSAYS],
		source: 'haider-2024'
	},
	{
		years: [1569, 1661],
		grams: MUGHAL_GRAMS * 0.988,
		low: MUGHAL_GRAMS * 0.979,
		high: MUGHAL_GRAMS * 0.992,
		tier: 'C',
		how: `A rupee of 178 grains (11.54 g) at 98.8% silver, the average of ten assayed rupees of 1569–1661 (97.9–99.2%): ${(MUGHAL_GRAMS * 0.988).toFixed(2)} g of silver (derived), between ${(MUGHAL_GRAMS * 0.979).toFixed(2)} and ${(MUGHAL_GRAMS * 0.992).toFixed(2)} g.`,
		cites: [HAIDER_WEIGHT, HAIDER_ASSAYS],
		source: 'haider-2024'
	},
	{
		years: [1662, 1718],
		grams: 175.5 * GRAIN_G,
		tier: 'C',
		how: `Aurangzeb’s (‘Aulumgeer’) rupee, assayed at the Calcutta mint at 175.5 grains of pure silver, ${(175.5 * GRAIN_G).toFixed(2)} g (derived); Prinsep says the standard held ‘with little variation’ until Muhammad Shah (from 1719).`,
		cites: [PRINSEP_UNIFORM, PRINSEP_ASSAYS],
		source: 'prinsep-1834'
	},
	{
		years: [1719, 1748],
		grams: 170 * GRAIN_G,
		tier: 'C',
		how: `Muhammad Shah’s (‘Mahomed Shahy’) rupee, assayed at 170.0 grains of pure silver: ${(170 * GRAIN_G).toFixed(2)} g (derived).`,
		cites: [PRINSEP_ASSAYS],
		source: 'prinsep-1834'
	},
	{
		years: [1749, 1754],
		grams: 172.8 * GRAIN_G,
		tier: 'D',
		how: `Ahmad Shah’s rupee, assayed at 172.8 grains of pure silver: ${(172.8 * GRAIN_G).toFixed(2)} g (derived). One coin, as the empire broke up: after him each mint kept its own standard and the coin ‘was gradually debased’, so 1755–1799 are interpolated to Bombay’s rupee of 1800 (E). A Bengal rupee of Shah Alam (1772) assays at 175.8 grains, Murshidabad’s at 175.9.`,
		cites: [PRINSEP_ASSAYS, PRINSEP_DEBASED],
		source: 'prinsep-1834'
	},
	{
		years: [1800, 1811],
		grams: BOMBAY_G,
		tier: 'C',
		how: `The Surat rupee, struck at Bombay from 1800 at 179 grains, 164.74 of them pure (read from the page image; the text layer drops the point): ${BOMBAY_G.toFixed(2)} g of silver (derived). Bengal’s sicca and the other presidencies’ rupees differed by a few per cent.`,
		cites: [BOMBAY_1800],
		source: 'thurston-1890'
	},
	{
		years: [1812, 1835],
		grams: (BOMBAY_G + MADRAS_G) / 2,
		low: BOMBAY_G,
		high: MADRAS_G,
		tier: 'C',
		how: `Between Bombay’s rupee of 164.74 grains of pure silver (from 1800) and Madras’s of 166½ (from 1812; both read from the page images): ${BOMBAY_G.toFixed(2)}–${MADRAS_G.toFixed(2)} g of silver (derived). The Company’s rupee of 1835 has 165.`,
		cites: [BOMBAY_1800, MADRAS_1812, ACT_XVII_1835],
		source: 'thurston-1890'
	}
];

/**
 * The pound Scots in pounds sterling, by the dated ratios its sources give: 4 under James III
 * (1460–1488), 5 by 1560, and 12 from the Union of the Crowns in 1603 to the Union of 1707, a
 * convention for accounts (Murray 2002, BNJ 72 p. 116), not a coin's weight (R-040). The years
 * between are interpolated (E). Before James III, Cochran-Patrick's acts and proclamations of 1357–1456;
 * before 1357 there is no value.
 */
export const SCOTS_POUND = wiki('Pound Scots', [
	'It was introduced by David I, in the 12th century, on the Carolingian monetary system of a pound divided into 20 shillings, each of 12 pence.',
	'By the time of James III, one pound Scots was valued at five shillings sterling.',
	'By 1560, £5 Scots was equivalent to £1 sterling, while after the Union of the Crowns in 1603 the relationship was fixed at £12 Scots to £1 sterling.',
	'With the Acts of Union 1707, the pound Scots was replaced by sterling coin at the rate of 12:1 (£1 Scots = twenty pence sterling), although the pound Scots continued to be used in Scotland as a unit of account for most of the 18th century.'
]);
const JAMES_III = wiki(
	'James III of Scotland',
	'was King of Scots from 1460 until his death at the Battle of Sauchieburn in 1488.'
);
/** The same two ratios from National Records of Scotland, whose terms allow private study only: a check. */
const SCOTS_NRS = doc('nrs-money', [
	'In 1560, 5 pounds Scots equalled 1 pound sterling.',
	'When James VI succeeded to the throne of England (in 1603) the exchange rate for Scots pounds to sterling was fixed at 12 to 1.'
]);
const scots = (
	years: [Year, Year],
	value: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	source = 'enwiki-pound-scots'
): AncientAnchor => ({
	year: (years[0] + years[1]) / 2,
	span: (years[1] - years[0]) / 2,
	value,
	tier,
	source,
	note: `${how} ${cites.map(citeText).join(' ')}`
});
const ANGEL = wiki('Angel (coin)', [
	'In 1550 during the reign of Edward VI it increased to ten shillings',
	'In 1612 during the reign of James I it increased to eleven shillings'
]);
const ANGEL_TUDOR = wiki('Angel (coin)', [
	'The angel varied in value from 6 shillings 8 pence to 11 shillings',
	'In 1526 during the reign of Henry VIII, it increased to seven shillings and six pence'
]);
const COCHRAN_1475 = book('cochran-patrick-1876-1', 38, [
	'It Is statut and ordanit that the gold sal haue cours in tyme tocum in this wise',
	'the angel to xxiij'
]);
const COCHRAN_1521 = book('cochran-patrick-1876-1', 67, 'At 28');
const COCHRAN_1524 = book('cochran-patrick-1876-1', 54, 'the Angell noble for xxx');
const COCHRAN_1539 = book('cochran-patrick-1876-1', 95, 'The angell nobill');
const COCHRAN_1555 = book('cochran-patrick-1876-1', 98, [
	'At the quhilk tyme the cowrse of money was as eftir followis',
	'The angell nobill',
	'The vnce of vtter fyne siluer xxxij'
]);
const COCHRAN_1561 = book('cochran-patrick-1876-1', 101, [
	'vij of Junij 1561',
	'The angell nobill'
]);
const COCHRAN_1582 = book('cochran-patrick-1876-1', 105, 'The punde sterling gaif bot of auld');
const COCHRAN_1591 = book('cochran-patrick-1876-1', 119, 'The angell nobill of wecht four pund');
const COCHRAN_1598_OCT = book(
	'cochran-patrick-1876-1',
	134,
	'The angell noble weyand four denneiris'
);
const COCHRAN_1598_DEC = book(
	'cochran-patrick-1876-1',
	194,
	'twa graines, fiue pund fiue shillings'
);
// Before James III, from the acts and English proclamations Cochran-Patrick prints (R-040, 2026-12-14).
const COCHRAN_1357 = book('cochran-patrick-1876-1', 1, [
	'recipiatur per regnum Scocie ad verum valorem',
	'equipolleat monete currenti in'
]);
const COCHRAN_1373 = book(
	'cochran-patrick-1876-1',
	10,
	'Le Eoi voet qe la moneye de quatre deniers Descoce soit mys et courge en value de trois deniers'
);
const COCHRAN_1387 = book('cochran-patrick-1876-1', 11, 'sterlingum pro obolo et quadrante');
const COCHRAN_1398 = book(
	'cochran-patrick-1876-1',
	15,
	'quod grossus de moneta Scocie in valorem duorum denariorum de moneta Anglicana'
);
const COCHRAN_1451 = book('cochran-patrick-1876-1', 19, [
	'Item at the Inglis grote of the quhilk viij grottis haldis ane vnce haf course richt',
	'swa for viij d the pece'
]);
const COCHRAN_1456 = book(
	'cochran-patrick-1876-1',
	21,
	'the Henry Inglis noble of pais to be criyt to xxij'
);
/**
 * Before 1357 (R-040, 2026-12-15): Cochran-Patrick's introduction says "the early sterlings of
 * Scotland were equal in weight and fineness to those of England" (p. xc) and that the mint's
 * standard "was originally the same as that of England" (p. lv), until 1355, when money "baser in
 * alloy than the old sterlings of Scotland" was recorded. So at par with sterling from David I's
 * first coins (c. 1136) to 1354, C.
 */
const COCHRAN_INTRO = book('cochran-patrick-1876-1-intro', 112, [
	'It is true that the early sterlings of Scotland were equal in weight and fineness'
]);
const COCHRAN_1355 = book('cochran-patrick-1876-1-intro', 77, [
	'In the Scottish Mint the standard of fineness was originally the same as that of England',
	'In 1355 it is recorded',
	'that money had lately been minted, which was baser in alloy than the old sterlings of Scotland'
]);
/** James III's 4 to 1, for the years of his reign without a dated rate of their own. */
const jamesFour = (years: [Year, Year]) =>
	scots(
		years,
		4,
		'D',
		'4 pounds Scots to the pound sterling (5 shillings sterling each) at some time in James III’s reign, 1460–1488; when in it, the source doesn’t say.',
		[SCOTS_POUND, JAMES_III]
	);
const SCOTS_POUNDS: AncientAnchor[] = [
	// Before 1209 the app holds England's money as the penny (X-XEP), 240 to the pound (R-174).
	{
		...scots(
			[1136, 1208],
			1 / 240,
			'D',
			'At par with England’s penny, 240 to the pound: the early Scottish sterlings were equal to it in weight and fineness.',
			[COCHRAN_INTRO],
			'cochran-patrick-1876'
		),
		hub: 'X-XEP'
	},
	scots(
		[1209, 1354],
		1,
		'C',
		'At par with sterling: the early Scottish sterlings were equal in weight and fineness to England’s, until baser money was recorded in 1355.',
		[COCHRAN_INTRO, COCHRAN_1355],
		'cochran-patrick-1876'
	),
	scots(
		[1357, 1366],
		1,
		'C',
		'At par with sterling: in 1357 English money was to be taken in Scotland at its true value, and in 1366 the new coin was to equal England’s in weight and metal.',
		[COCHRAN_1357],
		'cochran-patrick-1876'
	),
	scots(
		[1373, 1392],
		4 / 3,
		'C',
		'4 pounds Scots to 3 sterling (derived): England took the Scottish groat of 4d at 3d in 1373, and its penny at three farthings in 1387.',
		[COCHRAN_1373, COCHRAN_1387],
		'cochran-patrick-1876'
	),
	scots(
		[1398, 1423],
		2,
		'C',
		'2 pounds Scots to the pound sterling (derived): England took Scottish money at half its face from 1398 (Cochran-Patrick’s date; the ordinance is of Richard II’s fourteenth year), until it was banned in 1423.',
		[COCHRAN_1398],
		'cochran-patrick-1876'
	),
	scots(
		[1451, 1451],
		2,
		'C',
		'2 pounds Scots to the pound sterling (derived): Scotland’s parliament had the English groat of 4d pass for 8d in 1451.',
		[COCHRAN_1451],
		'cochran-patrick-1876'
	),
	scots(
		[1456, 1456],
		3.3,
		'D',
		'About 3.3 pounds Scots to the pound sterling (derived): in 1456 the English noble, 6s 8d sterling, was cried at 22s Scots. A gold coin’s rating, so rougher than the silver ones.',
		[COCHRAN_1456],
		'cochran-patrick-1876'
	),
	jamesFour([1460, 1474]),
	// R-040 (2026-12-24): the English angel in Scots money, 1475–1555, at its sterling value (6s 8d to
	// 1526, then 7s 6d, 10s from 1550). All derived; read from the page images.
	scots(
		[1475, 1475],
		23 / (20 / 3),
		'D',
		'The English angel (6s 8d sterling) cried at 23 shillings Scots by the Act of 20 November 1475: 3.45 pounds Scots to the pound sterling (derived). A gold coin’s rating; the source for James III’s reign gives 4.',
		[COCHRAN_1475, ANGEL_TUDOR],
		'cochran-patrick-1876'
	),
	jamesFour([1476, 1488]),
	scots(
		[1521, 1521],
		28 / (20 / 3),
		'C',
		'The English angel (6s 8d sterling) taken at 28 shillings Scots in a deed of 12 December 1521: 4.2 pounds Scots to the pound sterling (derived).',
		[COCHRAN_1521, ANGEL_TUDOR],
		'cochran-patrick-1876'
	),
	scots(
		[1524, 1524],
		30 / (20 / 3),
		'C',
		'The English angel (6s 8d sterling) cried at 30 shillings Scots by the Act of 20 August 1524: 4.5 pounds Scots to the pound sterling (derived).',
		[COCHRAN_1524, ANGEL_TUDOR],
		'cochran-patrick-1876'
	),
	scots(
		[1539, 1539],
		28 / 7.5,
		'D',
		'The English angel (7s 6d sterling) at 28 shillings Scots in a mint chronicle, about 1539: 3.73 pounds Scots to the pound sterling (derived). The chronicle gives no year; it is dated here by the coins it describes.',
		[COCHRAN_1539, ANGEL_TUDOR],
		'cochran-patrick-1876'
	),
	scots(
		[1555, 1555],
		3.6,
		'C',
		'The English angel (10 shillings sterling) at 36 shillings Scots in a mint chronicle for 1555: 3.6 pounds Scots to the pound sterling (derived). The same page’s price for fine silver, 32 shillings Scots an ounce, implies a rate nearer 6; it is not used, as the chronicle gives only 24 shillings for 1561, so the 32 may be an error.',
		[COCHRAN_1555, ANGEL],
		'cochran-patrick-1876'
	),
	// R-040 (the user's choice, 2026-12-14): the English angel, 10s sterling from 1550 to 1612
	// (ANGEL), as Scottish proclamations cried it, and a mint chronicle's pound sterling (Cochran-
	// Patrick vol. 1, read from the page images). June 1561's 4 replaces Wikipedia's 5 for 1560.
	scots(
		[1560, 1561],
		4,
		'C',
		'The English angel (10 shillings sterling) at 40 shillings Scots in the prices after June 1561 (the rose noble at £3): 4 pounds Scots to the pound sterling (derived). Wikipedia gives 5 by 1560.',
		[COCHRAN_1561, ANGEL, SCOTS_POUND],
		'cochran-patrick-1876'
	),
	scots(
		[1582, 1582],
		22 / 3,
		'C',
		'The pound sterling at £7 6s 8d Scots in a mint chronicle of about 1582, “of auld” £4.',
		[COCHRAN_1582],
		'cochran-patrick-1876'
	),
	scots(
		[1591, 1591],
		8.8,
		'C',
		'The English angel cried at £4 8s Scots by the Act of 6 August 1591: 8.8 to the pound sterling (derived).',
		[COCHRAN_1591, ANGEL],
		'cochran-patrick-1876'
	),
	scots(
		[1598, 1598],
		(31 / 3 + 10.5) / 2,
		'C',
		'The English angel at £5 3s 4d Scots by the Act of 30 October 1598 and £5 5s by the Privy Council’s of 18 December: 10.33 and 10.5 to the pound sterling, 10.42 on average (derived).',
		[COCHRAN_1598_OCT, COCHRAN_1598_DEC, ANGEL],
		'cochran-patrick-1876'
	),
	scots(
		[1603, 1707],
		12,
		'B',
		'12 pounds Scots to the pound sterling from 1603, a reckoning for accounts kept until the Union replaced Scots coin with sterling at the same rate; Scots coins could pass at other rates.',
		[SCOTS_POUND, SCOTS_NRS]
	)
];

/**
 * Pounds Scots to the pound sterling in a year, from the anchors above: flat before the first and
 * after the last, geometric between their edges, as the app reads them (R-040).
 */
export function scotsPerSterling(year: Year): number {
	const edges = SCOTS_POUNDS.filter((a) => !a.hub).flatMap((a) => [
		[a.year - a.span, a.value],
		[a.year + a.span, a.value]
	]);
	if (year <= edges[0]![0]!) return edges[0]![1]!;
	for (let i = 1; i < edges.length; i++) {
		const [y1, v1] = edges[i]!;
		const [y0, v0] = edges[i - 1]!;
		if (year <= y1!) return y1 === y0 ? v1! : v0! * (v1! / v0!) ** ((year - y0!) / (y1! - y0!));
	}
	return edges.at(-1)![1]!;
}

/**
 * The Irish pound of 1460–1826: from 1701 its legal par was 13 to 12 pounds sterling (the proclamation of 1701
 * set the English shilling at 13 Irish pence, and the guinea's 22s 9d Irish from 1737 kept gold at
 * the same ratio). The rate used is the exchange between Dublin and London, year by year, from
 * Clio Infra's rates to the pound (`irishExchange`); it rose to 1.15 while neither bank's notes were
 * convertible, from 1797 (R-072).
 */
export const IRISH_POUND = wiki('Irish pound', [
	'In 1701, a proclamation stated one English shilling was equal to 1s. 1d. in Irish',
	'This effectively pegged the Irish pound to the English at a ratio of 13:12 in both gold and silver, i.e. an Irish pound was worth 12⁄13 of an English pound.',
	'in 1826 the Irish pound was merged with the pound sterling.'
]);
const IRISH_PAR = 13 / 12;
/**
 * Clio Infra's units per pound sterling for an area, each year it has from `from` to `to`, as
 * anchors against the pound (whose dollar rate starts in 1789). Years it lacks are interpolated (E).
 */
async function poundExchange(
	area: string,
	[from, to]: [number, number],
	note: (value: number, year: number) => string
): Promise<AncientAnchor[]> {
	const rates = (await clioPoundFx()).get(area);
	const anchors: AncientAnchor[] = [];
	for (let year = from; year <= to; year++) {
		const value = rates?.get(year);
		if (!value) continue;
		anchors.push({ year, span: 0, value, tier: 'C', source: 'clio-gbp', note: note(value, year) });
	}
	if (anchors[0]?.year !== from || anchors.at(-1)?.year !== to)
		throw new Error(`Clio Infra: ${area} doesn't cover ${from}–${to}`);
	return anchors;
}
const simon = (page: string, quote: string | string[]): Citation => ({
	...doc('simon-1810', quote),
	citation: `${doc('simon-1810', quote).citation}, p. ${page}`
});
/**
 * Irish pounds to the pound sterling before the market rates begin, from what English coins were
 * ordered to pass for in Ireland. Each stands alone where the money between was debased and has no
 * known rate: the light coins of 1467–70, Henry VIII's to Mary's, and Elizabeth's of 1601–03.
 */
const IRISH_TARIFFS: {
	years: [number, number];
	value: number;
	tier: Tier;
	joined?: true;
	text: string;
	cite: Citation;
}[] = [
	{
		years: [1460, 1460],
		value: 1.25,
		tier: 'C',
		text: 'The act of 1460 made the English penny pass for a penny farthing in Ireland, and the groat for five pence',
		cite: simon('22', 'that pass in England, shall pass here for a penny farthing')
	},
	{
		years: [1461, 1466],
		value: 1.25,
		tier: 'D',
		text: 'The rate of the act of 1460, carried to the lighter coins of 1467, which have no known rate',
		cite: simon('22', 'that pass in England, shall pass here for a penny farthing')
	},
	{
		years: [1471, 1474],
		value: 1.25,
		tier: 'E',
		text: 'The rate of 1460, which an act gave again in 1475. The coins of these years were often lighter',
		cite: simon('22', 'that pass in England, shall pass here for a penny farthing')
	},
	{
		years: [1475, 1475],
		value: 1.25,
		tier: 'C',
		text: 'An act of 1475 made Edward IV’s English groat pass for five pence and his penny for a penny farthing. The Irish coins themselves held less silver than that',
		cite: simon(
			'28',
			'his half-groat at two pence half-penny, and the denier at one penny farthing'
		)
	},
	{
		years: [1476, 1486],
		value: 1.5,
		tier: 'D',
		text: 'By 1475 a pound of silver made nearly half as many groats again in Ireland as in England, and in 1487 Irish money was worth a third less',
		cite: simon('28', 'fifty per cent, in a pound of bullion')
	},
	{
		years: [1487, 1487],
		value: 1.5,
		tier: 'C',
		text: 'The archbishop of Armagh wrote to the king in 1487 that Irish money was worth a third less than sterling',
		cite: simon('31', 'less by the third part than the coin sterling')
	},
	{
		years: [1488, 1509],
		value: 1.5,
		tier: 'D',
		text: 'Henry VII’s Irish groats held about a third less silver than the English groat',
		cite: simon('32', 'about one third part less than the English Groat of that time')
	},
	{
		years: [1510, 1543],
		value: 4 / 3,
		tier: 'E',
		text: 'Sir John Davies wrote that money coined for Ireland was generally worth a fourth less than the English. No rate of Henry VIII’s own years was found, and the base coins of 1544–51 are left out',
		cite: simon('24', 'generally one fourth part, so that')
	},
	{
		years: [1561, 1561],
		value: 4 / 3,
		tier: 'C',
		text: 'Elizabeth’s Irish shilling of 1561 was worth nine pence English and passed in Ireland for twelve',
		cite: simon('37', 'Shillings of the value of nine pence English')
	},
	{
		years: [1562, 1600],
		value: 4 / 3,
		tier: 'D',
		text: 'Taken as unchanged after 1561: Simon turns the whole reign’s coinage into Irish money at 16 pence Irish to the English shilling. The base coins of 1601–03 are left out',
		cite: simon('42', 'the rate of sixteen pence Irish')
	},
	{
		years: [1607, 1636],
		value: 4 / 3,
		tier: 'C',
		text: 'A proclamation of 19 May 1607 made the English shilling pass for 16 pence, and the exchange on London was 20 shillings Irish for 15 English, plus six or eight pence in the pound. Accounts were still kept so until 1637',
		cite: simon('44', ['the English Shilling for sixteen pence', 'was at twenty shillings Irish'])
	},
	{
		years: [1637, 1641],
		value: 1,
		tier: 'C',
		joined: true,
		text: 'A proclamation of 6 April 1637 ended the separate Irish reckoning: accounts were to be kept in English money, no longer at 16 pence Irish to 12 sterling. Held to the rising of 1641; it is the legal rate, not a market one',
		cite: simon('114', 'twelve pence sterling for sixteen pence Irish')
	},
	{
		years: [1689, 1689],
		value: 13 / 12,
		tier: 'C',
		joined: true,
		text: 'James II’s proclamation of 25 March 1689 raised the English shilling to 13 pence in Ireland. His base “gun money” of 1689–90 is not counted',
		cite: simon('57', 'the shilling is hereby raised to one shilling and one penny')
	},
	{
		years: [1695, 1695],
		value: 14 / 12,
		tier: 'D',
		joined: true,
		text: 'The English shilling passed for 14 pence, by Simon’s presumption from the proclamation of 29 May 1695, which doesn’t name English coins',
		cite: simon('66', 'the Shilling to one shilling and two pence')
	}
];
const IRISH_BEFORE_1701: AncientAnchor[] = IRISH_TARIFFS.map((t) => ({
	year: (t.years[0] + t.years[1]) / 2,
	span: (t.years[1] - t.years[0]) / 2,
	value: t.value,
	tier: t.tier,
	source: 'simon-1810',
	...(t.joined ? {} : { alone: true as const }),
	note: `${t.value.toFixed(3)} Irish pounds to the pound sterling (derived). ${t.text}. ${citeText(t.cite)}`
}));

/** The Irish pound's exchange on London: some years from 1662, every year from 1698 (R-072). */
const irishExchange = async (): Promise<AncientAnchor[]> =>
	[...IRISH_BEFORE_1701, ...(await irishMarket())].sort((a, b) => a.year - b.year);
const irishMarket = () =>
	poundExchange('IE', [1662, 1825], (value, year) => {
		if (year < 1701)
			return `The exchange between Dublin and London: ${value.toFixed(3)} Irish pounds to the pound sterling (Clio Infra’s rates to the pound, which has only some years before 1701).`;
		// The Irish pound's own value against its par: fewer Irish pounds to sterling is stronger.
		const off = (IRISH_PAR / value - 1) * 100;
		return `The exchange between Dublin and London: ${value.toFixed(3)} Irish pounds to the pound sterling, so the Irish pound stood ${Math.abs(off).toFixed(1)}% ${off < 0 ? 'below' : 'above'} its legal par of 13 to 12, 1.083 (Clio Infra’s rates to the pound). ${citeText(IRISH_POUND)}`;
	});

export const DANISH_COURANT = wiki('Danish rigsdaler', [
	'the lower-valued Rigsdaler courant worth 4⁄5th of specie or 96 skillings',
	'In 1770 the Hamburg Bank equated 91⁄4 reichsthalers specie to a Cologne Mark of fine silver, hence 25.28 g silver in a rigsdaler specie.'
]);
/**
 * The Danish rigsdaler courant against sterling, 1714–1807: 4.75–6.76, near its silver par of about
 * 5.5 (4/5 of the specie's 25.28 g, derived), not the specie's 4.4 (R-024).
 */
const danishExchange = () =>
	poundExchange(
		'DK',
		[1714, 1807],
		(value) =>
			`${value.toFixed(3)} rigsdaler courant to the pound sterling (Clio Infra’s rates to the pound). A rigsdaler courant was 4/5 of the specie’s 25.28 g of silver, about 5.5 to the pound sterling by silver (derived). ${citeText(DANISH_COURANT)}`
	);

/**
 * The Danish West Indian rigsdaler (R-097, 2026-12-17), at 4/5 of the rigsdaler used in Denmark
 * at the time: the courant's yearly rates to the pound from 1766, times 1.25 (derived). D: the
 * English article gives the 4/5 without saying which rigsdaler, and the courant was itself 4/5 of
 * the specie.
 */
const WEST_INDIAN_RIGSDALER = doc(
	'dawiki-vestindisk-rigsdaler',
	'En vestindisk rigsdaler svarede i værdi til 4⁄5 af dansk rigsdaler brugt i kongeriget Danmark på samme tidspunkt.'
);
const westIndianRigsdaler = (danish: AncientAnchor[]): AncientAnchor[] =>
	danish
		.filter((a) => a.year >= 1766)
		.map((a) => ({
			...a,
			value: a.value * 1.25,
			tier: 'D',
			note: `${(a.value * 1.25).toFixed(3)} West Indian rigsdaler to the pound sterling (derived): the rigsdaler courant’s ${a.value.toFixed(3)}, the West Indian rigsdaler being “4⁄5 of the Danish rigsdaler used in Denmark at the time”. Which Danish rigsdaler is meant is not certain: the courant was itself 4/5 of the specie. ${citeText(WEST_INDIAN_RIGSDALER)}`
		}));

const SWEDISH_RIKSDALER = wiki(
	'Swedish riksdaler',
	'Between 1777 and 1873, it was the currency of Sweden.'
);
/**
 * The Swedish riksdaler against sterling, 1777–1788: 3.7–4.5 riksdaler specie, before the Debt
 * Office's riksgälds notes of 1789 made two riksdaler; Clio Infra's yearly rates from 1804 are in
 * riksdaler banco (CLIO_POUND). 1789–1802 are in riksgälds, by Edvinsson (gap-years-r024.ts).
 */
const swedishExchange = () =>
	poundExchange(
		'SE',
		[1777, 1788],
		(value) =>
			`${value.toFixed(3)} riksdaler to the pound sterling (Clio Infra’s rates to the pound), before the riksgälds notes of 1789. ${citeText(SWEDISH_RIKSDALER)}`
	);

export const CANADIAN_POUND = wiki('Canadian pound', [
	'which set the value of one Spanish dollar equal to five shillings "Halifax currency"',
	'The Halifax rating set an effective exchange rate between the British pound sterling and Canadian pound currency at 9:10 (£100 GBP = £111.11 Canadian)',
	'The only gold coins specifically given a rating were British sovereigns (1/4/4)'
]);
/**
 * The Canadian pound (Halifax currency) against sterling, 1762–1857: about 1.111 at the Halifax
 * rating, about 1.22 once the sovereign was rated at £1 4s 4d currency in 1842 (R-024).
 */
const canadianExchange = () =>
	poundExchange(
		'CA',
		[1762, 1857],
		(value) =>
			`${value.toFixed(3)} Canadian pounds (currency) to the pound sterling (Clio Infra’s rates to the pound). The Halifax rating, 5 shillings currency to the Spanish dollar, made it 1.111; the rating of 1842, the sovereign at £1 4s 4d currency, 1.217. ${citeText(CANADIAN_POUND)}`
	);

/**
 * 1760 and 1761, before Clio Infra's rates: the Halifax rating's par, which the exchange kept close to
 * until 1809 (R-024, 2026-12-25).
 */
const CANADIAN_FIRST_YEARS_CITES = [
	mccullough1983(
		83,
		'From 1760 until 1809 there was little difference between the nominal par and the commercial rate: the average commercial exchange rate in Quebec was £110.40 currency per £100 sterling.'
	),
	mccullough1983(
		85,
		'Following the capture of Quebec City in 1759 James Murray forbade the circulation of the paper money issued by the French colonial government and introduced the Halifax currency system in Quebec City and the surrounding area.'
	)
];
const CANADIAN_FIRST_YEARS: AncientAnchor[] = [1760, 1761].map((year) => ({
	year,
	span: 0,
	value: 10 / 9,
	tier: 'C',
	source: 'mccullough-1983',
	note: `1.111 Canadian pounds (Halifax currency) to the pound sterling, derived from a fixed rate: the Spanish dollar at 5 shillings currency and 4s 6d sterling. It is the par, not a quotation of the year. ${CANADIAN_FIRST_YEARS_CITES.map(citeText).join(' ')} Montreal and Trois-Rivières counted in York currency, at 8 shillings to the dollar, from 1760 (p. 86).`
}));

/** The denarius's, wheat's and wages' ancient points (the last two from Harper's sheets). */
export async function ancientSeries(): Promise<AncientSeries[]> {
	return withGaps(await knownSeries());
}

async function knownSeries(): Promise<AncientSeries[]> {
	const late = await harperGoldDenarius();
	const florence = await florenceGoldRatios();
	const irish = await irishExchange();
	const canadian = await canadianExchange();
	const danish = await danishExchange();
	const swedish = await swedishExchange();
	const viennaPaper = await viennaPaperGulden();
	const byYear = (a: AncientAnchor, b: AncientAnchor) => a.year - b.year;
	return [
		...ANCIENT_FX.map((s) =>
			s.id === 'X-XRD'
				? { ...s, anchors: anchorsOf([...STANDARDS, ...late]) }
				: s.id === 'XAU'
					? { ...s, anchors: [...s.anchors, ...florence].sort(byYear) }
					: s.id === 'X-IEO'
						? { ...s, anchors: irish }
						: s.id === 'X-CAP'
							? { ...s, anchors: [...CANADIAN_FIRST_YEARS, ...canadian] }
							: s.id === 'X-DKC'
								? { ...s, anchors: [...danish, ...DANISH_COURANT_NOTES] }
								: s.id === 'X-VIR'
									? { ...s, anchors: westIndianRigsdaler(danish) }
									: s.id === 'X-SER'
										? { ...s, anchors: [...swedish, ...SWEDISH_RIKSGALDS] }
										: s.id === 'X-AHG'
											? { ...s, anchors: [...s.anchors, ...viennaPaper].sort(byYear) }
											: s
		),
		...(await florentineLiraSilver().then((s) => {
			const anchors = [...s.anchors, ...FLORENTINE_LIRA_ZANETTI].sort(byYear);
			return [
				{ ...s, anchors },
				{
					id: 'X-ITB',
					hub: 'XAG' as const,
					reach: 0,
					anchors: peggedAnchors(anchors, LUCCA_REPUBLIC_LIRA, 'kelly-cambist-1821')
				}
			];
		})),
		...(await colonialPounds()),
		...westIndiesSeries(REACH, paperDiscounts(canadian)),
		...(await europeanUnits()).map((s) =>
			s.id === 'X-ROW'
				? { ...s, anchors: [...s.anchors, ...anchorsOf(ORGANIC_LEU_STANDARDS)].sort(byYear) }
				: s.id === 'X-PLO'
					? {
							...s,
							reach: REACH,
							anchors: [...s.anchors, ...anchorsOf(ZLOTY_STANDARDS)].sort(byYear)
						}
					: s.id === 'X-ESR'
						? { ...s, anchors: [...s.anchors, ...anchorsOf(VELLON_STANDARDS)].sort(byYear) }
						: s.id === 'X-DKM'
							? { ...s, anchors: [...DANISH_MARK_BEFORE_1541, ...s.anchors] }
							: s
		),
		{
			id: 'X-XWT',
			hub: 'XAG',
			reach: REACH,
			anchors: [
				egyptWheat(),
				ur3Wheat(),
				weszeliWheat(),
				solonGrain(),
				nbkEmmer(),
				persepolisTarmu(),
				...(await babylonWheatFromBarley(
					[ur3Wheat(), weszeliWheat(), solonGrain(), nbkEmmer(), persepolisTarmu()],
					[egyptWheat()]
				)),
				athensWheat(),
				demosthenesWheat(),
				...ptolemaicWheat(),
				harperEarlyWheat(),
				...(await harperWheat()),
				...egyptNormalWheat(),
				egypt699Wheat(),
				...ashtorEgyptWheat(),
				frankfurtWheat(),
				byzantineWheat(),
				byzantineWheat1071(),
				...byzantineDatedWheat(),
				miletosWheat(),
				wheat1074(),
				...earlyPipeRollWheat(),
				...pipeRollWheat(),
				...(await clarkWheat()),
				...(await englishWheat())
			]
		},
		{
			id: 'X-XWG',
			hub: 'XAG',
			reach: REACH,
			anchors: [
				archaicRation(),
				earlyDynasticWage(),
				ur3Wage(),
				eshnunnaWage(),
				hammurabiWage(),
				egyptNewKingdomWage(),
				...AMERICAN_WAGES,
				assurWage(),
				...jursaWages(),
				conventionWage(),
				casual314Wage(),
				kerationWage(),
				...farberWages(),
				daricWage(),
				athensWage(),
				romeWage(),
				athensStateWage(),
				polybiusWage(),
				delosWage(),
				athens330Wage(),
				egypt237Wage(),
				egypt179Wage(),
				...(await harperWages()),
				edictWage(),
				byzantineWage(),
				hyperpyronWage(),
				serjeantWage(),
				statuteWage(),
				...curtlerWages(),
				...rogersWages(),
				...bowleyWages(),
				...clarkWages(),
				...boardOfTradeWeeks(),
				...boardOfTradeWages(),
				...bowleyWarWages(),
				...hansardAverages(),
				...hansardWages(),
				...awbWages()
			]
		},
		{
			id: 'X-XBL',
			hub: 'XAG',
			reach: REACH,
			anchors: [
				...barleyNorm(),
				...samsuilunaBarley(),
				...earlyBarley(),
				weszeliBarley(),
				...(await babylonBarleyAll())
			]
		}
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
/**
 * When the fourth century's inflation ran in Egypt (R-049): after the prices of 304–311, to the 360s or
 * 370s. A note, not an episode (History.episodes), which needs an economy with a price index.
 */
const FOURTH_CENTURY_INFLATION = bookText('rathbone-vonreden-2015', [
	'were exactly the prescribed maximum',
	'and then inflation struck and continued through to the AD 360s or 370s when the gold solidus finally established itself'
]);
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
	const sheets = await cachedSheets('harper-2016-egypt-prices.xlsx', HARPER_URL, 40);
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
			how: `In ${year}, a pound of gold cost ${ps.map((p) => `${p.text} (${p.papyrus})`).join('; ')} in Egypt: about ${Math.round(denarii).toLocaleString('en-US')} denarii at 1,500 to the talent. At gold ${ratio.toFixed(1)} times silver, ${grams < 0.001 ? grams.toExponential(2) : grams.toPrecision(2)} g of silver a denarius (Harper’s database, from Bagnall). Egypt’s wheat stayed at the Edict’s price to about 311; then prices rose until the 360s or 370s, when gold became the standard.`,
			cites: [...TALENT_CITES, FOURTH_CENTURY_INFLATION],
			source: 'harper-2016'
		} satisfies Standard;
	});
}

/** A coin's standards as points: coins per troy ounce of its metal. */
/**
 * Citations given to the anchor builders below (anchorsOf and the sterling-rate helpers), gathered for
 * `pnpm data:citations` as they are made, so that no list of standards goes unchecked for want of being
 * named in ANCIENT_CITES.
 */
const ANCHOR_CITES: { label: string; cite: Citation }[] = [];
const checked = (label: string, cites: Citation[]) => {
	for (const cite of cites) ANCHOR_CITES.push({ label, cite });
};
const checkedOne = (label: string, cite: Citation): Citation => {
	checked(label, [cite]);
	return cite;
};
const anchorsOf = (standards: Standard[]): AncientAnchor[] =>
	standards.map((s) => {
		const [from, to] = s.years;
		checked(`ANCIENT ${s.source} ${from}–${to}`, s.cites);
		return {
			// The middle of its years, holding for half of them either side: 864–877 is 870.5 ± 6.5, so
			// the point covers exactly its years (R-064), as the other builders' points do.
			year: (from + to) / 2,
			span: (to - from) / 2,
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
function debased(
	years: [Year, Year],
	carats: number,
	reign: string,
	quote: string,
	more: Citation[] = []
): Standard {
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
			]),
			...more
		],
		source: 'wiki-solidus'
	};
}

/** A reign's average fineness by assay (Morrisson's Table 5, p. 931), in a coin of 4.5 g. */
function histamenon(years: [Year, Year], percent: number, reign: string, row: string): Standard {
	const grams = (SOLIDUS_GRAMS * percent) / 100;
	return {
		years,
		grams,
		tier: 'C',
		how: `${reign}: a coin of 4.5 g at ${percent}% gold by assay: ${grams.toFixed(2)} g of gold.`,
		cites: [
			book('morrisson-2002', 931, row),
			book('morrisson-2002', 931, '*Average rates for the histamenon nomisma.'),
			wiki(SOLIDUS, 'the histamenon nomisma maintained the traditional weight of 4.5 grams')
		],
		source: 'morrisson-2002'
	};
}

/**
 * The solidus by its gold: 72 to the Roman pound, about 4.5 g (Wikipedia; Harper's 4.51 g),
 * until Michael IV began debasing it in 1034; then each reign's carats. None for 1081–1092,
 * where the source gives only "0 to 8 carats".
 */
const SOLIDUS_STANDARDS: Standard[] = [
	{
		years: [312, 490],
		grams: 4.48,
		low: 4.45,
		high: 4.51,
		tier: 'B',
		how: 'Struck at 72 to the Roman pound of gold: about 4.45 to 4.51 g of gold, taken as 4.48 g.',
		cites: [
			wiki(SOLIDUS, [
				'its weight of about 4.45 grams remained relatively constant for seven centuries',
				"Constantine's solidus was struck at a rate of 72 to a Roman pound (of about 326.6 g) of gold"
			]),
			book(
				'harper-2016',
				814,
				'From Constantine onward, the solidus weighed 1/72 of a Roman pound = 24 carats = 1 solidus ~4.51g of gold'
			),
			book(
				'morrisson-2002',
				919,
				'restored by the reforms of Valentinian (367/8) to a level higher than 99%'
			)
		],
		source: 'wiki-solidus'
	},
	// R-050 (2026-12-13): Morrisson's assays from Anastasios on, so the coin is no longer taken as
	// pure gold to 1033; 500 stays 4.48 g, which Harper's prices in gold are reckoned at.
	{
		years: [491, 679],
		grams: 4.48,
		low: 4.32,
		high: 4.51,
		tier: 'B',
		how: 'From Anastasios, about 98% gold: 4.32 g fine by Morrisson’s averages, up to 4.51 g; taken as 4.48 g, as Harper’s prices in gold are.',
		cites: [
			book('morrisson-2002', 928, 'instead of 98% and 4.41 g for the period 491–668'),
			book('morrisson-2002', 928, '(4.20 g instead of 4.32 g)')
		],
		source: 'morrisson-2002'
	},
	{
		years: [680, 912],
		grams: 4.2,
		tier: 'B',
		how: 'From the 680s, 96% gold in a coin of 4.36 g on average: 4.20 g of gold.',
		cites: [
			book(
				'morrisson-2002',
				928,
				'Starting in the 680s, however, both the gold content and the weight were reduced (to 96% and 4.36 g on average'
			),
			book('morrisson-2002', 931, 'Justinian II–Leo VI 695–912 97.3')
		],
		source: 'morrisson-2002'
	},
	{
		years: [913, 1033],
		grams: SOLIDUS_GRAMS * 0.944,
		low: SOLIDUS_GRAMS * 0.93,
		high: SOLIDUS_GRAMS * 0.95,
		tier: 'C',
		how: 'From Constantine VII, a coin of 4.5 g at about 94% gold by assay (93% to 95%): 4.25 g of gold.',
		cites: [
			book('morrisson-2002', 931, 'Constantine VII 914–959 94.4'),
			book(
				'grierson-doc3-1973',
				39,
				'Gravimetric analyses show them fluctuating between 920/1000 and 975/1000 fine'
			),
			wiki(SOLIDUS, 'the histamenon nomisma maintained the traditional weight of 4.5 grams')
		],
		source: 'morrisson-2002'
	},
	histamenon([1034, 1041], 90, 'Michael IV', 'Michael IV 1034–41 90.0'),
	histamenon([1042, 1055], 87, 'Constantine IX', 'Constantine IX Monomachos 1041–55 87.0'),
	{
		years: [1056, 1058],
		grams: SOLIDUS_GRAMS * 0.74,
		low: SOLIDUS_GRAMS * 0.72,
		high: SOLIDUS_GRAMS * 0.76,
		tier: 'C',
		how: 'Theodora to Isaac I: a coin of 4.5 g at about 74% gold (72% to 76%), the mean of five histamena assayed by specific gravity: 3.33 g of gold.',
		cites: [book('grierson-doc3-1973', 41, "in the 1050's it dropped to about 18 carats")],
		source: 'grierson-doc3-1973'
	},
	debased(
		[1059, 1067],
		18,
		'Constantine X',
		'18 carats (75%) under Constantine X Doukas (1059–1067)',
		[book('grierson-doc3-1973', 41, "in the 1050's it dropped to about 18 carats")]
	),
	histamenon([1068, 1071], 70, 'Romanos IV', 'Romanos IV Diogenes 1068–71 70.0'),
	histamenon([1072, 1078], 58.1, 'Michael VII', 'Michael VII Doukas 1071–78 58.1'),
	histamenon([1079, 1081], 35.8, 'Nikephoros III', 'Nikephoros III Botaneiates 1078–81 35.8'),
	{
		years: [1082, 1092],
		grams: SOLIDUS_GRAMS * 0.106,
		tier: 'C',
		how: `Alexios I, before his reform of 1092: a coin of 4.5 g at 10.6% gold by assay: ${(SOLIDUS_GRAMS * 0.106).toFixed(2)} g of gold.`,
		cites: [book('morrisson-2002', 931, 'Alexios I Komnenos (prereform) 1081–92 10.6')],
		source: 'morrisson-2002'
	}
];

/**
 * The Frankish denier by its silver (Devroey 2015): each period's weight times its fineness,
 * the finenesses from the assays of the Cabinet des Médailles' deniers (his Table 2, p. 188).
 */
const DEVROEY = 'devroey-2015';
const DEVROEY_SPAN = book(
	DEVROEY,
	181,
	'Il était devenu la monnaie prédominante en Neustrie, en Aquitaine et en Provence depuis les années 670'
);
const HEAVY = book(DEVROEY, 197, 'La masse du denier est relevée de 30% de 1,3 g à 1,7 g');
function denier(
	years: [Year, Year],
	weight: number,
	fine: number,
	tier: Tier,
	who: string,
	cites: Citation[]
): Standard {
	const grams = (weight * fine) / 100;
	return {
		years,
		grams,
		tier,
		how: `${who}: a denier of ${weight} g at ${fine}% silver: ${grams.toFixed(2)} g of silver.`,
		cites,
		source: DEVROEY
	};
}
const DENIER_STANDARDS: Standard[] = [
	{
		years: [675, 750],
		grams: 1.35 * 0.7,
		low: 1.35 * 0.4,
		high: 1.35,
		tier: 'D',
		how: 'Merovingian deniers: 1.35 g in theory, at 40% to 100% silver: 0.54 to 1.35 g of silver, taken as 0.95 g.',
		cites: [
			book(DEVROEY, 181, [
				'Les premiers deniers mérovingiens ont une masse théorique de 1,35 g',
				'les titres d’argent varient de 40 à 100%'
			])
		],
		source: DEVROEY
	},
	denier([751, 768], 1.24, 92.0, 'C', 'Pepin III', [
		book(DEVROEY, 182, '1 denier = c. 1,24 g'),
		book(DEVROEY, 188, 'Pépin III 751-768 92,0')
	]),
	denier([769, 793], 1.3, 88.1, 'C', 'Charlemagne before his reform', [
		HEAVY,
		book(DEVROEY, 188, 'cl. 2 770-793/4 88,1')
	]),
	denier([794, 813], 1.7, 92.8, 'B', 'Charlemagne’s heavy denier (793/4)', [
		HEAVY,
		book(DEVROEY, 188, 'cl. 3 793/4-812/4 92,8')
	]),
	denier([814, 817], 1.7, 92.3, 'C', 'Louis the Pious', [
		book(DEVROEY, 198, 'conservèrent le poids et l’aloi des pièces de Charlemagne'),
		book(DEVROEY, 188, 'Louis le Pieux cl. 1 814-818 92,3')
	]),
	// R-045: the reform of 818–822. Devroey's 1.8 g is a nominal weight he hedges ("peut-être"), so C;
	// 822 stays with class III, which his Table 2 starts in 822.
	denier([818, 821], 1.8, 93.3, 'C', 'Louis the Pious’s reformed denier (818), perhaps heavier', [
		book(DEVROEY, 183, '818-822 réforme : denier lourd 1,8 g'),
		book(DEVROEY, 198, 'la masse du denier a peut-être été portée à 1,8 g'),
		book(DEVROEY, 188, 'cl. 2 818-822 93,3')
	]),
	denier([822, 839], 1.7, 83.8, 'C', 'Louis the Pious after 822', [
		book(DEVROEY, 188, 'cl. 3 822-840 83,8')
	]),
	denier([840, 863], 1.7, 66.6, 'D', 'Charles the Bald before Pîtres (weights irregular)', [
		book(DEVROEY, 188, 'Charles le Chauve pér. 1 840-864 66,6')
	]),
	denier([864, 877], 1.7, 94.2, 'B', 'Charles the Bald after the Edict of Pîtres (864)', [
		book(DEVROEY, 203, 'Les nouveaux deniers reprennent la masse (1,7 g)'),
		book(DEVROEY, 188, 'pér. 2 864-877 94,2')
	])
];

/**
 * The English penny by its silver, c. 765–1208: each period's weight from hoard studies, times
 * its fineness where measured (Burgred's and Alfred's debasement; Metcalf and Northover's assays,
 * 973–1065; one assayed penny of William I; sterling from 1158). Elsewhere the fineness is unmeasured: William I's 91.4%, between the
 * pre-debasement norm of 60% and fine silver, rated D.
 */
const GRAIN = 0.0648;
const STERLING = wiki('Pound sterling', [
	'The early pennies were struck from fine silver (as pure as was available)',
	'of 92.5% silver minted into 240 pennies, each penny containing 20.82 grains (1.349 g) of fine silver'
]);
const WILLIAM_ASSAY = doc('brooke-1916', [
	'a double assay of a penny of William I',
	'has produced the results (1) 10 oz. 19 dwt. 18grs., and (2) 10 oz. 18 dwt. 22 grs.'
]);
// 10 oz 19 dwt 18 gr and 10 oz 18 dwt 22 gr of the troy pound's 5,760 grains.
const WILLIAM_FINE = [5254 / 5760, 5274 / 5760] as const;
const NORM_LOW = 0.6;
const BURGRED_SILVER = book('mackay-2015', 130, 'were typically in the range 60–70% silver');
const LUNETTES_WEIGHT = book(
	'mackay-2015',
	132,
	'c.1.22 g for Æthelred I and c.1.00–1.15 g for Alfred'
);
type Span = number | readonly [number, number];
const lo = (x: Span) => (typeof x === 'number' ? x : x[0]);
const hi = (x: Span) => (typeof x === 'number' ? x : x[1]);
const mid = (x: Span) => (lo(x) + hi(x)) / 2;

function penny(
	years: [Year, Year],
	weight: Span,
	fine: Span | undefined,
	tier: Tier,
	who: string,
	cites: Citation[],
	source: string
): Standard {
	const f: Span = fine ?? [NORM_LOW, 1];
	const at = fine ?? (WILLIAM_FINE[0] + WILLIAM_FINE[1]) / 2;
	const grams = mid(weight) * mid(at as Span);
	const pct = (x: number) => `${Math.round(x * 100)}%`;
	const w = typeof weight === 'number' ? `${weight} g` : `${weight[0]}–${weight[1]} g`;
	const s =
		fine === undefined
			? `fineness unmeasured, taken as William I’s ${pct(mid(at as Span))} (from ${pct(NORM_LOW)} to fine silver)`
			: typeof fine === 'number'
				? `${pct(fine)} silver`
				: `${pct(fine[0])}–${pct(fine[1])} silver`;
	return {
		years,
		grams,
		...(lo(weight) * lo(f) !== hi(weight) * hi(f)
			? { low: lo(weight) * lo(f), high: hi(weight) * hi(f) }
			: {}),
		tier,
		how: `${who}: a penny of ${w}, ${s}: ${grams.toFixed(2)} g of silver.`,
		cites: fine === undefined ? [...cites, WILLIAM_ASSAY, STERLING, BURGRED_SILVER] : cites,
		source
	};
}

/**
 * Metcalf and Northover's assays of a type (BNJ 56, table pp. 52–63): the median of the coins'
 * elemental silver, with the lowest and highest coin, in percent (derived, R-044). They found no
 * drift within a type, but differences between mints (p. 41).
 */
interface Assayed {
	silver: number;
	low: number;
	high: number;
	coins: number;
	cite: Citation;
}
const assays = (
	silver: number,
	low: number,
	high: number,
	coins: number,
	page: number,
	quote: string
): Assayed => ({
	silver,
	low,
	high,
	coins,
	cite: book('metcalf-northover-1986', page, quote)
});
const NO_DRIFT = book(
	'metcalf-northover-1986',
	41,
	'variations in the alloy can consistently be explained in terms of differences between mint-towns'
);
const SMALL_CROSS_ASSAYS = assays(93.9, 92.2, 95.9, 6, 52, 'BMC type i (Bust/Small Cross)');
const FIRST_HAND_ASSAYS = assays(94.6, 90.1, 96.4, 17, 52, 'BMC type iia (First Hand)');
const SECOND_HAND_ASSAYS = assays(91.2, 89.0, 95.0, 10, 54, 'Second Hand');
const LONG_CROSS_ASSAYS = assays(93.6, 86.1, 97.4, 61, 54, 'BMC type iva (Long Cross)');
const HELMET_ASSAYS = assays(93.8, 85.8, 96.9, 16, 56, 'BMC type viii (Helmet)');
const QUATREFOIL_ASSAYS = assays(93.8, 80.9, 96.6, 64, 56, 'and varieties (Quatrefoil)');
const HEAVY_CROSS_ASSAYS = assays(94.0, 90.4, 96.3, 16, 60, 'BMC type v (Expanding Cross). Heavy');
const POINTED_HELMET_ASSAYS = assays(91.9, 87.2, 96.1, 21, 60, 'BMC type vii (Pointed Helmet)');
const WINCHESTER =
	'The weight is Winchester’s and the assays are of other coins, mostly from other mints; Winchester struck heavier than most in some issues, so this may be high';
/** A type's weight, from one source, joined to the assays of other coins of it: always D. */
function joined(
	years: [Year, Year],
	weight: Span,
	assay: Assayed,
	who: string,
	cites: Citation[],
	source: string,
	caveat: string,
	borrowed?: string
): Standard {
	const grams = (mid(weight) * assay.silver) / 100;
	const w = typeof weight === 'number' ? `${weight} g` : `${weight[0]}–${weight[1]} g`;
	return {
		years,
		grams,
		low: (lo(weight) * assay.low) / 100,
		high: (hi(weight) * assay.high) / 100,
		tier: 'D',
		how: `${who}: a penny of ${w}, ${assay.silver}% silver (the median of ${assay.coins} assayed coins${borrowed ? `, ${borrowed}` : ''}, ${assay.low}–${assay.high}%): ${grams.toFixed(2)} g of silver. ${caveat}.`,
		cites: [...cites, assay.cite, NO_DRIFT],
		source
	};
}
/** After 1087, Winchester's median weights (Lyon 2012) at the one assayed penny of William I. */
function winchesterNorman(
	years: [Year, Year],
	weight: Span,
	who: string,
	cites: Citation[]
): Standard {
	const s = penny(years, weight, WILLIAM_FINE, 'D', who, [...cites, WILLIAM_ASSAY], 'lyon-2012');
	return {
		...s,
		// The range of fineness is the unmeasured one: from the old norm to fine silver.
		low: lo(weight) * NORM_LOW,
		high: hi(weight),
		how: `${s.how} The weight is Winchester’s, which struck heavier than most mints in some issues; the fineness is that of one assayed penny of William I, carried on.`
	};
}
const lyon2012 = (page: number, quote: string | string[]) => book('lyon-2012', page, quote);
/** The weight standard and the silver of the Rome (Forum) hoard's pennies, 899–945 (R-044). */
const FORUM_HOARD: Citation[] = [
	book(
		'metcalf-1992',
		90,
		'clear that a weight standard of c. 1.55 g was used in most regions, and that it persisted into Eadmund'
	),
	book('metcalf-1992', 64, [
		'the averages being around 90 per cent., but declining to around 85 per cent',
		'there may have been a tendency for the quality of the silver to decline a little further'
	])
];

/**
 * Weights from the British Museum's catalogue of 1893: the median of a king's whole pennies, in grains, with
 * the lower and upper quartile (derived, R-044), at a fineness from other coins: always D.
 */
function bmcMedian(
	years: [Year, Year],
	grains: number,
	quartiles: [number, number],
	fine: [number, number],
	coins: number,
	king: string,
	page: number,
	fineness: Citation[]
): Standard {
	const s = penny(
		years,
		+(grains * GRAIN).toFixed(3),
		fine,
		'D',
		`${king}, by the median of the ${coins} whole pennies weighed in the British Museum’s catalogue (${grains} grains)`,
		[
			book('grueber-keary-1893', page, 'Description of Coins'),
			...fineness,
			book('kruse-tate-1992', 318, [
				'The coinage varies widely in fineness',
				'34% and 92% silver respectively'
			])
		],
		'grueber-keary-1893'
	);
	return {
		...s,
		low: quartiles[0] * GRAIN * fine[0],
		high: quartiles[1] * GRAIN * fine[1],
		how: `${s.how} The silver is of other coins, and single ones of these years were far baser.`
	};
}

const PENNY_STANDARDS: Standard[] = [
	penny(
		[765, 792],
		1.18,
		undefined,
		'D',
		'Offa’s Light coinage',
		[
			book('naismith-2010', 82, 'extremely similar overall average weights of approximately 1.18 g')
		],
		'naismith-2010'
	),
	penny(
		[793, 796],
		1.3,
		undefined,
		'D',
		'Offa’s Heavy coinage (792/3)',
		[
			book('naismith-2010', 77, 'a new weight standard of c.1.45 g'),
			book('naismith-2010', 82, '1.31 g mean and 1.30 g median')
		],
		'naismith-2010'
	),
	// R-044: weight and fineness from different studies, so D. The fineness is Wessex's "before 840";
	// The debasement began with Æthelwulf (839): 840–845 below.
	penny(
		[797, 839],
		1.36,
		0.9,
		'D',
		'The Kentish mints of the early ninth century',
		[
			book('lyon-1969', 213, [
				'The coins of the Kentish mints from the early ninth century',
				'have a median weight of about 21 grains (1-36 g.)'
			]),
			book('mackay-2015', 131, ['a typical silver content of', 'c.90% has been noted before 840'])
		],
		'lyon-1969'
	),
	// Naismith gives Canterbury's silver, and Lyon the weight of the mid-century's pennies: different coins, so D.
	{
		...penny(
			[840, 845],
			1.3,
			[0.8, 0.9],
			'D',
			'Æthelwulf of Wessex, as the silver began to fall',
			[
				book('lyon-1969', 213, [
					'The mid ninth-century coins of the kings of Wessex and Mercia',
					'have median weights in the region of 20 grains (1-30 g.)'
				]),
				book('naismith-2017', 153, [
					'from the beginning of Æthelwulf’s reign: initially to 80–90 per cent pure',
					'descending to 50–60 per cent pure between the mid-840s and 850s'
				])
			],
			'naismith-2017'
		),
		// Up to the older standard of 1.40–1.45 g, which Naismith (p. 149) finds broadly kept.
		high: 1.45 * 0.9
	},
	// Two tested coins of Berhtwulf, and a penny of Æthelwulf's from Rochester "similar" to them; D.
	penny(
		[846, 851],
		1.3,
		[0.75, 0.761],
		'D',
		'Berhtwulf of Mercia, from two tested coins',
		[
			book('lyon-1969', 213, [
				'The mid ninth-century coins of the kings of Wessex and Mercia',
				'have median weights in the region of 20 grains (1-30 g.)'
			]),
			book(
				'mackay-2015',
				118,
				'the 75% silver noted by Metcalf and Northover for a coin of Berhtwulf'
			),
			book('mackay-2015', 130, [
				'a single coin of Berhtwulf, which tested at 76.1% silver',
				'c.846–51'
			])
		],
		'mackay-2015'
	),
	penny(
		[852, 865],
		[1.3, 1.45],
		[0.6, 0.7],
		'C',
		'Burgred of Mercia',
		[
			book('mackay-2015', 132, [
				'have a median weight of c.1.40–1.45 g',
				'establishing the weight for the Mercian penny at c.1.30–1.35 g'
			]),
			BURGRED_SILVER
		],
		'mackay-2015'
	),
	penny(
		[866, 870],
		1.22,
		[0.3, 0.35],
		'C',
		'Æthelred I’s Lunettes pennies',
		[book('mackay-2015', 131, 'Wessex Lunettes typically 30–35% silver'), LUNETTES_WEIGHT],
		'mackay-2015'
	),
	penny(
		[871, 876],
		[1.0, 1.15],
		0.2,
		'C',
		'Alfred’s Lunettes pennies',
		[book('mackay-2015', 131, 'coins of Alfred in 871–76 at c.20%'), LUNETTES_WEIGHT],
		'mackay-2015'
	),
	penny(
		[880, 898],
		1.6,
		undefined,
		'D',
		'Alfred’s heavier penny (c. 880)',
		[book('mackay-2019', 21, 'the heavier weight penny at c.1.60 g, beginning c.880')],
		'mackay-2019'
	),
	// R-044 (2026-12-25): Metcalf weighed the Rome (Forum) hoard, buried c. 945, and tested a selection of it.
	// The standard is the commonest weight, not the average (Eadmund's 197 coins: 1.44 g), which light and
	// broken coins pull down: "modal values give a more consistent overall view" (p. 90).
	// Edward and Æthelstan had Blunt's weights (1974), 26 and 25 grains, at an assumed 91.4%: the user chose the
	// hoard's on 2026-12-25. Blunt's are the upper bounds; the lower are 1.35 g, East Anglia's portrait coins of
	// Edward (Metcalf, p. 90), and 1.39 g, Kent's lightest type of Æthelstan (his table 5), at 85%.
	{
		...penny(
			[899, 924],
			1.55,
			0.9,
			'D',
			'Edward the Elder, by the weight standard found from a hoard buried in Rome c. 945',
			[...FORUM_HOARD, book('blunt-1974', 58, 'a standard weight as high as 26 gr')],
			'metcalf-1992'
		),
		low: 1.35 * 0.85,
		high: 26 * GRAIN * 0.914
	},
	{
		...penny(
			[925, 939],
			1.55,
			[0.85, 0.9],
			'D',
			'Æthelstan, by the weight standard found from a hoard buried in Rome c. 945',
			[
				...FORUM_HOARD,
				book('blunt-1974', 59, 'the evidence suggests a standard of at any rate 25 gr')
			],
			'metcalf-1992'
		),
		low: 1.39 * 0.85,
		high: 25 * GRAIN * 0.914
	},
	{
		...penny(
			[940, 945],
			1.55,
			0.85,
			'D',
			'Eadmund, by the weight standard found from a hoard buried in Rome c. 945',
			FORUM_HOARD,
			'metcalf-1992'
		),
		// "A decline towards roughly 1.25 g among some coins" (p. 89), and East Anglia's average, the heaviest.
		low: 1.25 * 0.85,
		high: 1.58 * 0.85
	},
	// Eadred and Eadwig: our medians of the British Museum's coins, whose catalogue prints no weight for a
	// chipped, broken or pierced one (the weights are in R-044's data/bmc-1893-eadred-eadwig-weights.csv).
	// Eadgar before the reform is left to interpolation: see the note on his Circular type below. Naismith (2017,
	// p. 195) gives weights (medians of 1.42–1.49 g at major mints) but calls the fineness "poorly known".
	bmcMedian([946, 955], 21.5, [20.3, 23.0], [0.85, 0.9], 107, 'Eadred', 144, [
		wiki('Eadred', [
			'by Eadred’s time the reduction was about 3 grains',
			'the high silver content of 85 to 90% in previous reigns was maintained under Eadred'
		])
	]),
	bmcMedian([956, 959], 20.3, [18.0, 22.2], [0.85, 0.95], 32, 'Eadwig', 158, [
		wiki(
			'Eadwig',
			'The high silver content in the period of 85–95% was generally maintained, but as under Eadred there were a few less fine coins produced'
		)
	]),
	// R-044: the first issue of Edgar's reform, weighed at Winchester and assayed at Oxford,
	// Shrewsbury and Wallingford (nos. 418–423: 95.09, 96.06, 95.71, 95.07, 96.09% silver). Not a
	// paired sample. The pre-reform Circular type (53–67% at Oxford and Wallingford, 85.5% at
	// Chester) is left out: one region each.
	penny(
		[973, 975],
		1.55,
		[0.9507, 0.9609],
		'D',
		'Edgar’s reformed Small Cross (c. 973)',
		[
			book(
				'lyon-2012',
				17,
				'Edgar’s surviving coins of the Small Cross issue instituted by the reform have a median of 1.55g'
			),
			book('metcalf-northover-1986', 52, 'BMC type vi (Reformed)')
		],
		'metcalf-northover-1986'
	),
	// R-044 (2026-12-24): each type's weight joined to its assays. The 990–1019 entry this replaces
	// took the heaviest issues throughout, though Second Hand, Helmet and Last Small Cross were lighter.
	joined(
		[976, 978],
		1.47,
		SMALL_CROSS_ASSAYS,
		'Edward the Martyr’s Small Cross (c. 976–978)',
		[
			lyon2012(17, [
				'for those in the name of Edward the Martyr and Æthelred',
				'the corresponding statistics are 1.47g and 1.51–1.40g'
			])
		],
		'lyon-2012',
		WINCHESTER
	),
	joined(
		[979, 984],
		[1.48, 1.63],
		FIRST_HAND_ASSAYS,
		'Æthelred II’s First Hand (c. 979–985)',
		[
			lyon2012(17, [
				'Variety (a) has a median of 1.63g',
				'for variety (b) the ﬁgures are 1.48g and 1.54–1.43g'
			])
		],
		'lyon-2012',
		WINCHESTER
	),
	joined(
		[985, 990],
		1.4,
		SECOND_HAND_ASSAYS,
		'Æthelred II’s Second Hand (c. 985–991)',
		[lyon2012(18, 'the median is only 1.40g')],
		'lyon-2012',
		WINCHESTER
	),
	joined(
		[991, 1002],
		[1.65, 1.74],
		LONG_CROSS_ASSAYS,
		'Æthelred II’s Crux and Long Cross (c. 991–1003)',
		[
			book('lyon-2006', 236, '1.65-1.69 g (Crux) and 1.70-1.74 g'),
			lyon2012(18, [
				'The median of surviving Crux coins is 1.66g',
				'other major mints reduced the standard'
			])
		],
		'lyon-2006',
		'The weights are the types’ standards, which Winchester kept to and most other mints fell below, and the assays are from several mints, so this may be high',
		'all Long Cross, as Crux was not assayed'
	),
	joined(
		[1003, 1008],
		1.44,
		HELMET_ASSAYS,
		'Æthelred II’s Helmet (c. 1003–1009)',
		[
			lyon2012(39, 'Median 1.54 1.56 1.42 1.55 1.47 1.63 1.48 1.40 1.67 1.66 1.72 1.44 1.34'),
			lyon2012(
				18,
				'Winchester’s persistence with heavy weight standards was broken in the next issue'
			)
		],
		'lyon-2012',
		WINCHESTER
	),
	joined(
		[1009, 1016],
		1.34,
		HELMET_ASSAYS,
		'Æthelred II’s Last Small Cross (c. 1009–1017)',
		[
			lyon2012(39, 'Median 1.54 1.56 1.42 1.55 1.47 1.63 1.48 1.40 1.67 1.66 1.72 1.44 1.34'),
			lyon2012(19, 'the dramatic decline in the weight standard')
		],
		'lyon-2012',
		WINCHESTER,
		'of the Helmet type before it, as this one was not assayed'
	),
	joined(
		[1017, 1051],
		[1.15, 1.19],
		QUATREFOIL_ASSAYS,
		'Cnut to Edward the Confessor (at most)',
		[book('lyon-2006', 236, 'never minted to a standard greater than 1.15-1.19 g')],
		'lyon-2006',
		'The weight is the highest standard, not Winchester’s own, and most of the assayed coins are Chester’s',
		'of Cnut’s Quatrefoil'
	),
	joined(
		[1052, 1052],
		[1.65, 1.69],
		HEAVY_CROSS_ASSAYS,
		'Edward the Confessor’s heavy Expanding Cross',
		[
			book(
				'lyon-2006',
				236,
				'heavy Expanding Cross issue of c.1052, with a peak in the range 1.65-1.69 g for all mints combined'
			)
		],
		'lyon-2006',
		'The weight is of all mints together (Winchester’s median is 1.64 g), and the assays are of other coins'
	),
	joined(
		[1053, 1065],
		1.33,
		POINTED_HELMET_ASSAYS,
		'Edward the Confessor after 1053',
		[book('nightingale-2008', 179, 'a modal weight of c.1.33 g')],
		'nightingale-2008',
		'The weight is a general one (Winchester’s medians run from 1.06 to 1.30 g), and the assays are of other coins',
		'of the Pointed Helmet type, c. 1053–1056'
	),
	penny(
		[1083, 1087],
		1.371,
		WILLIAM_FINE,
		'C',
		'William I’s and II’s Paxs type',
		[book('lyon-2006', 232, 'giving a mean weight of 21.15 grains (1.371 g)'), WILLIAM_ASSAY],
		'lyon-2006'
	),
	winchesterNorman([1088, 1100], 1.38, 'William II', [
		lyon2012(21, 'The median weight of the 39 coins is 1.38g')
	]),
	winchesterNorman([1101, 1124], [1.29, 1.36], 'Henry I before the reform of 1124–5', [
		lyon2012(22, [
			'The 26 weighed coins of BMC Types i–ix and xi have a median of 1.35g',
			'the median of the 27 coins is only 1.29g',
			'Type xiv (24 coins) has a median of 1.36g'
		])
	]),
	(() => {
		const s = penny(
			[1125, 1135],
			+(21.6 * GRAIN).toFixed(3),
			undefined,
			'D',
			'Henry I’s last type (21.6 grains)',
			[
				book('lyon-2006', 232, 'a median of 21.6 grains, or 250 to the pound'),
				lyon2012(22, [
					'issued during the last ten years of his reign',
					'The median of the 58 weighed coins is 1.39g'
				])
			],
			'lyon-2006'
		);
		return { ...s, how: `${s.how} Winchester’s own median is 1.39 g.` };
	})(),
	winchesterNorman([1136, 1152], 1.38, 'Stephen’s Watford type', [
		lyon2012(22, '91 coins have a median of 1.38g')
	]),
	penny(
		[1153, 1157],
		1.33,
		undefined,
		'D',
		'Stephen and Henry II before 1158',
		[book('nightingale-2008', 183, 'between 1153/4 and 1158 that Allen finds was 1.33 g')],
		'nightingale-2008'
	),
	{
		years: [1158, 1179],
		grams: 1.349,
		tier: 'C',
		how: 'Henry II’s Tealby penny: 240 to the Tower pound of sterling silver (92.5%): 1.349 g of silver.',
		cites: [
			STERLING,
			book(
				'allen-2005',
				232,
				'It is certainly possible that the standard of 1158–80 was 240d. per tower pound'
			)
		],
		source: 'allen-2005'
	},
	penny(
		[1180, 1208],
		1.42,
		0.925,
		'C',
		'The Short Cross coinage (246 to the Tower pound)',
		[
			book('allen-2005', 231, 'with a penny of about 22.0 gr. or 1.42 g'),
			book('allen-2005', 227, 'the standard may have been 246d. per tower pound in this period'),
			STERLING
		],
		'allen-2005'
	)
];

/** A serjeant's pay in the 1160s: a penny a day (Round, from the Pipe Rolls). In the penny, D. */
const SERJEANT_CITES = [
	doc('round-1895', [
		'works out at a penny a day for a year of 364 days',
		'This works out at exactly 8d. a day for the miles'
	])
];
const serjeantWage = (): AncientAnchor => ({
	year: 1164,
	span: 3,
	value: 1,
	tier: 'D',
	source: 'round-1895',
	note: `A serjeant’s pay in England, 1161–1167: a penny a day (a knight’s, 8 pence), from the Pipe Rolls. A soldier’s wage stands for unskilled work. ${SERJEANT_CITES.map(citeText).join(' ')}`,
	hub: 'X-XEP'
});

/**
 * A labourer's day in England before the Black Death: the Statute of Labourers (1351) held masons'
 * servants to 1½ pence a day in summer "without meat and drink", the wages of 1346 "or four years
 * before" (Wikipedia's translation). A legal ceiling for the summer, so D.
 */
const STATUTE_CITES = [
	wiki('Statute of Labourers 1351', [
		'shall take the liveries and wages accustomed in the twentieth year or four years before',
		'a master mason 4 d and other masons 3 d and their servants 1½ d',
		'without meat and drink that is from Easter to Michaelmas'
	]),
	// R-034: labourers on the king's works at Westminster, accounts 35 (1342–43) and 38 (1347–48).
	book('ayers-2020', 78, [
		'Table 5b. Wages, 1331–48',
		'Seasonal wage ranges are divided by an oblique.'
	])
];
const statuteWage = (): AncientAnchor => ({
	year: 1346,
	span: 4,
	// Days per pound: 240 pence at 1½ a day.
	value: 240 / 1.5,
	tier: 'D',
	source: 'wiki-statute-labourers',
	note: `A labourer’s day in England, 1342–1350: 1½ pence in summer without food, a mason’s servant’s wage as the Statute of Labourers (1351) held it to 1346’s. A legal ceiling, for the summer: labourers on the king’s works at Westminster were paid 3 or 2½ pence a day by season in 1342–43 and 1347–48 (80 to 96 days for a pound). ${STATUTE_CITES.map(citeText).join(' ')}`,
	hub: 'GBP'
});

/**
 * A labourer's day in England, 1401–1702 (R-034): Thorold Rogers' ten-year averages of cash day
 * wages from many accounts, leaving out men who were boarded (vol. IV p. 501). Vol. IV's Table II
 * (p. 524) gives the mason's labourer, 1401–1582; vol. V (p. 673) the labourer to an artisan,
 * 1583–1702, by the week of six days, divided here by six (its yearly table, pp. 665–671, gives
 * 8d a day for 1583–1615, which is 4s 0d ÷ 6). Read from the page images: the text layer garbles
 * the fractions. Pence a day; the last decade is D, its later years "London in average".
 * Each point sits at its decade's fifth year with a span of 5: on a boundary year the earlier
 * decade, which holds it, wins the tie (history.ts coveringAnchor).
 */
const ROGERS_IV_CITES = [
	book('rogers-1882', 524, 'DECENNIAL AVERAGE PRICES OF LABOUR'),
	book(
		'rogers-1882',
		501,
		'I have therefore been constrained to omit all the Hickling entries from my averages'
	)
];
const ROGERS_V_CITES = [
	book('rogers-1887', 672, 'WEEKLY AVERAGES, EXCEPT'),
	book('rogers-1887', 673, "WEEK'S WORK")
];
const BOWLEY_CITES = [
	book('bowley-1900', 25, 'summarize the information as to the ordinary weekly wages'),
	book('bowley-1900', 30, 'tend to be eliminated in the general average')
];
/**
 * [year, span, shillings, pence, years as printed]: the "General Average" row of Bowley's table
 * of agricultural labourers' nominal weekly wages in England (1900, at the end of the book; read
 * from the page image). Weekly wages, not earnings: the 1867–70 and 1892 columns of earnings
 * (14s 6d, 15s 9d) are left out. 1832–33 is the two inquiries of 1832 and 1833 together (the
 * 1834 commissioners' 10s 8d is a third, not used). 1767–70's 7s 3d (Young) agrees with Rogers
 * vol. VII's 14d a day and is not added.
 *
 * R-174 (2027-01-02): from 1800 the yearly series below take over, and Bowley's later averages are
 * the check on them: 9s 6d (1824), 10s 3d (1832–33, 1837), 9s 7d (1851), 11s 7d (1860–61), 12s 5d
 * (1867–71), 13s 9d (1879–81), 13s 4d (1892–93).
 */
const BOWLEY_AGRICULTURE: [number, number, number, number, string][] = [[1795, 0, 9, 0, '1795']];
const bowleyWages = (): AncientAnchor[] =>
	BOWLEY_AGRICULTURE.map(([year, span, s, d, when]): AncientAnchor => {
		const week = s * 12 + d;
		return {
			year,
			span,
			// Days per pound: 240 pence over a sixth of the week.
			value: 1440 / week,
			tier: 'C',
			source: 'bowley-agricultural-wages',
			note: `A labourer’s day in England, ${when}: ${s}s ${d}d a week, Bowley’s general average of farm labourers’ weekly wages across the counties; a sixth of it, ${(week / 6).toFixed(2)} pence, is a day (${(1440 / week).toFixed(1)} days for a pound). ${BOWLEY_CITES.map(citeText).join(' ')}`,
			hub: 'GBP'
		};
	});
const CLARK_2007_CITE = read(
	'Clark, G. (2007). The long march of history: Farm wages, population, and economic growth, England 1209–1869. Economic History Review, 60(1), 97–135, pp. 102 and 133–134',
	'https://ideas.repec.org/a/bla/ehsrev/v60y2007i1p97-135.html',
	'Appendix table A2 records the resulting estimated national day wage outside hay and harvest by year'
);
/**
 * Clark's estimate of the day wage of men on English farms outside hay and harvest, pence (2007,
 * Table A2, pp. 133–134): a regression on recorded wages (240 quotations in 1800–09, 236 to 345 a
 * decade after), its level set to the national surveys of 1767–70, 1832, 1849–50 and 1859–60. It is
 * 3% above Bowley's average in 1824, 1% above in 1832–33, 2% below in 1837. In 1795 it has 14.2d
 * where Bowley has 18d, so the years before a second source agrees with it (1824) are D.
 */
const CLARK_FARM_DAY: [number, number][] = [
	[1800, 17.62],
	[1801, 17.66],
	[1802, 17.55],
	[1803, 18.06],
	[1804, 18.98],
	[1805, 19.68],
	[1806, 19.77],
	[1807, 19.39],
	[1808, 20.58],
	[1809, 21.83],
	[1810, 21.77],
	[1811, 22.57],
	[1812, 24.48],
	[1813, 25.44],
	[1814, 24.09],
	[1815, 22.56],
	[1816, 21.19],
	[1817, 22.52],
	[1818, 21.8],
	[1819, 22.1],
	[1820, 22.69],
	[1821, 20.87],
	[1822, 18],
	[1823, 18.69],
	[1824, 19.62],
	[1825, 21.19],
	[1826, 21],
	[1827, 20.5],
	[1828, 20.31],
	[1829, 20.59],
	[1830, 20.02],
	[1831, 21.3],
	[1832, 20.87],
	[1833, 20.43],
	[1834, 19.69],
	[1835, 19.08],
	[1836, 19.3],
	[1837, 20.19],
	[1838, 20.39],
	[1839, 21.2],
	[1840, 21.51],
	[1841, 21.65],
	[1842, 21.48],
	[1843, 20.55],
	[1844, 20.76],
	[1845, 20.83],
	[1846, 21.07],
	[1847, 21.89],
	[1848, 21.43],
	[1849, 20.5]
];
const clarkWages = (): AncientAnchor[] =>
	CLARK_FARM_DAY.map(([year, day]): AncientAnchor => ({
		year,
		span: 0,
		value: 240 / day,
		tier: year < 1824 ? 'D' : 'C',
		source: 'clark-farm-wages',
		note: `A labourer’s day in England, ${year}: ${day.toFixed(2)} pence (${(240 / day).toFixed(1)} days for a pound), Clark’s estimate of farm workers’ day wage across the country outside hay and harvest, from recorded wages.${year < 1824 ? ' For 1795 he has 14 pence where Bowley has 18.' : ' Within about 3% of Bowley’s averages for 1824–1837.'} ${citeText(CLARK_2007_CITE)}`,
		hub: 'GBP'
	}));
const BOT_1908_CITE = read(
	'Board of Trade (1908). Twelfth Abstract of Labour Statistics of the United Kingdom, 1906–1907. London: HMSO, p. 69',
	'https://archive.org/details/abstractlabours00tradgoog/page/n94',
	[
		'Average Cash Wages per Week of Ordinary Labourers employed on certain farms in England and Wales',
		'The Cash Wages are exclusive of extra payments for piece-work, hay and corn harvests, overtime'
	]
);
/**
 * Ordinary farm labourers' average weekly cash wage on the same 69 farms in England and Wales,
 * pence (Board of Trade, 12th Abstract, p. 69, "1850–1907. (69 farms.)"), read from the page image;
 * every figure agrees with the index printed beside it (1900 = 100, 14s 5½d). 4–5% below Bowley's
 * averages in 1851–81 and equal to his 13s 4d in 1892–93, where the 1894–1913 index is chained on.
 * The column for 128 farms (1874 on) is 3% higher and isn't used: it would make a step.
 */
const BOT_FARM_WEEK: [number, number][] = [
	[1850, 111.5],
	[1851, 110.5],
	[1852, 111],
	[1853, 119],
	[1854, 128],
	[1855, 131.5],
	[1856, 132.5],
	[1857, 131.5],
	[1858, 129.5],
	[1859, 128.5],
	[1860, 131],
	[1861, 133],
	[1862, 133],
	[1863, 132],
	[1864, 132.5],
	[1865, 135],
	[1866, 138],
	[1867, 143],
	[1868, 144],
	[1869, 140.5],
	[1870, 142.5],
	[1871, 145],
	[1872, 152.5],
	[1873, 160],
	[1874, 163],
	[1875, 163],
	[1876, 164],
	[1877, 164],
	[1878, 164],
	[1879, 159.5],
	[1880, 158.5],
	[1881, 158],
	[1882, 158.5],
	[1883, 159],
	[1884, 158.5],
	[1885, 157],
	[1886, 155],
	[1887, 153.5],
	[1888, 153.5],
	[1889, 154.5],
	[1890, 156.5],
	[1891, 160],
	[1892, 161],
	[1893, 159.5]
];
const boardOfTradeWeeks = (): AncientAnchor[] =>
	BOT_FARM_WEEK.map(([year, week]): AncientAnchor => ({
		year,
		span: 0,
		value: 1440 / week,
		tier: 'C',
		source: 'bot-farm-wages-1850',
		note: `A labourer’s day in England, ${year}: ${(week / 6).toFixed(1)} pence (${(1440 / week).toFixed(1)} days for a pound), a sixth of ordinary farm labourers’ average weekly cash wage of ${money(week)} on 69 farms in England and Wales, without harvest money or allowances in kind. Bowley’s averages for the inquiry years are the same or about 5% higher. ${citeText(BOT_1908_CITE)}`,
		hub: 'GBP'
	}));
const BOWLEY_1921_CITES = [
	book(
		'bowley-1921',
		172,
		'The average weekly wages (including allowances) in England and Wales of ordinary agricultural wages may be estimated as follows'
	)
];
/**
 * Bowley's estimates of ordinary farm labourers' average weekly wage in England and Wales,
 * allowances included, during the war (1921, Table LXV, p. 172, read from the page image):
 * [year, pence a week, when]. July 1914's 16s 10d is left out: it counts allowances, the Board of
 * Trade's 1913 point does not, and the two would make a step that isn't a rise. A day is a sixth.
 */
const BOWLEY_WAR_WAGES: [number, number, string][] = [
	[1915, 226, 'April 1915'],
	[1917, 282, 'January 1917'],
	[1918, 381, 'August 1918'],
	[1919, 456, 'May 1919'],
	[1920, 513, 'May 1920']
];
const bowleyWarWages = (): AncientAnchor[] =>
	BOWLEY_WAR_WAGES.map(([year, week, when]): AncientAnchor => ({
		year,
		span: 0,
		value: 1440 / week,
		tier: 'C',
		source: 'bowley-war-wages',
		note: `A labourer’s day in England, ${year}: about ${money(week / 6)} (${(1440 / week).toFixed(2)} days for a pound), a sixth of Bowley’s estimate of an ordinary farm labourer’s average weekly wage in England and Wales, allowances included, ${money(week)} in ${when}. ${BOWLEY_1921_CITES.map(citeText).join(' ')}`,
		hub: 'GBP'
	}));
const BOT_1916_CITES = [
	book('bot-abstract-1916', 67, 'INDEX NUMBERS OF WAGES AND EARNINGS'),
	book(
		'bot-abstract-1916',
		67,
		'the percentages are based on the rates of cash wages for an ordinary full week'
	)
];
/**
 * The Board of Trade's index of ordinary farm labourers' weekly cash wages in England and Wales
 * (1900 = 100, end of year, 156 farms; 1913 135 farms), 1894–1913, read from the page image
 * (17th Abstract, p. 67). Chained to Bowley's 13s 4d of 1892–93 at the index's mean for those
 * years, 93.45: derived. From 1880 to 1892–93 the index rises 1% where Bowley's averages fall 3%,
 * so the level is good to a few per cent.
 */
const BOT_FARM_INDEX: [number, number][] = [
	[1894, 92.6],
	[1895, 92.8],
	[1896, 93.1],
	[1897, 93.9],
	[1898, 95.7],
	[1899, 97.1],
	[1900, 100],
	[1901, 100.7],
	[1902, 101.1],
	[1903, 101.2],
	[1904, 101.4],
	[1905, 101.7],
	[1906, 102],
	[1907, 102],
	[1908, 102.4],
	[1909, 102.6],
	[1910, 103.1],
	[1911, 103.2],
	[1912, 104.9],
	[1913, 109]
];
const BOT_BASE_WEEK = 160; // Bowley's 1892–93, 13s 4d
const BOT_BASE_INDEX = (93.8 + 93.1) / 2;
const boardOfTradeWages = (): AncientAnchor[] =>
	BOT_FARM_INDEX.map(([year, index]): AncientAnchor => {
		const week = (BOT_BASE_WEEK * index) / BOT_BASE_INDEX;
		return {
			year,
			span: 0,
			value: 1440 / week,
			tier: 'C',
			source: 'bot-agricultural-wages',
			note: `A labourer’s day in England, ${year}: about ${(week / 6).toFixed(1)} pence (${(1440 / week).toFixed(1)} days for a pound), a sixth of a farm labourer’s week of about ${Math.floor(Math.round(week) / 12)}s ${Math.round(week) % 12}d: Bowley’s 13s 4d of 1892–93 carried forward by the Board of Trade’s index of ordinary labourers’ weekly cash wages in England and Wales (${index} in ${year}, 1900 = 100). ${BOT_1916_CITES.map(citeText).join(' ')}`,
			hub: 'GBP'
		};
	});
const HANSARD_CITES = {
	1921: doc(
		'hansard-1921-06-14',
		'it is calculated that the average weekly minimum wage throughout the country is about 46s. 7d.'
	),
	// The newer Hansard site refuses scripts; read in a browser.
	1923: read(
		'Hansard, HC Deb 31 March 1924, Wages (answer by T. Shaw)',
		'https://hansard.parliament.uk/Commons/1924-03-31/debates/d0810dd1-a96d-4793-8df3-a9d2c4a34dbe/Wages',
		'it is estimated by the Ministry of Agriculture that the average weekly wages of ordinary adult male workers in England and Wales as a whole were approximately 43s. in 1920, 44s. in 1921, 31s. in 1922, and 28s. in 1923'
	),
	1924: doc(
		'hansard-1924-06-02',
		'A wage of 28s. is an increase of about 55 per cent, on the pre-War figure'
	),
	1926: doc(
		'hansard-1935-07-31',
		'The average wage of farm workers between 1925 and 1931 was 31s. 8d.'
	),
	1928: doc(
		'hansard-1928-03-08',
		'for ordinary adult male workers in the, various areas is 31s. 8d.'
	),
	1940: doc(
		'hansard-1940-07-24',
		'the weekly minimum wage of 48s. is payable for ordinary adult male workers'
	),
	1941: doc('hansard-1941-10-14', 'the minimum agricultural wage, which is 48s.'),
	1942: doc(
		'hansard-1941-11-20',
		'increased the national minimum wage for regular adult male workers from 48s. to 60s. per week'
	),
	1944: doc(
		'hansard-1944-02-10',
		'The outcome was the decision by the Board to fix the national minimum at 65s.'
	),
	1927: doc(
		'hansard-1927-12-08',
		'The average of the ordinary minimum rates throughout England and Wales is in the case of male workers, 31s. 8d. per week'
	),
	1930: doc(
		'hansard-1930-11-17',
		'The average of the minimum weekly wages fixed for ordinary adult male workers by the Agricultural Wages Committee is about 31s. 8d. per week'
	),
	1935: doc(
		'hansard-1950-11-16',
		'The average weekly minimum rates of wages for adult male regular workers in agriculture in England and Wales over the years in question were as follows'
	),
	1950: doc(
		'hansard-1952-12-12',
		'Average minimum wage rate per week for ordinary adult male agricultural workers'
	),
	1965: doc(
		'hansard-1966-02-08',
		'The statutory minimum wage for this class of worker was £9 10s. for a standard week of 45 hours until 3rd January, 1965, and £10 2s. from 4th January, 1965'
	),
	1969: doc(
		'hansard-1969-01-22',
		'The current national statutory minimum wage for adult male agricultural workers in England and Wales is £11 11s. for a standard week of 44 hours'
	),
	1974: doc(
		'hansard-1974-01-29',
		'The statutory minimum rate for an ordinary adult male agricultural worker in England and Wales is £21.80 for a 40-hour week'
	),
	1981: doc(
		'hansard-1981-12-07',
		'Current agricultural wages board minimum rates for adult agricultural workers in England and Wales are £64.00 (ordinary rate)'
	),
	1982: doc('hansard-1985-03-04', [
		'Statutory minimum wage at June 58.00 64.00 70.40',
		'This series relates to the Statutory Minimum for "ordinary" hired regular whole-time men',
		'Standard weekly hours'
	]),
	// House of Commons Library research papers: their site refuses scripts, so read in a browser.
	1995: read(
		'House of Commons Library (1995). A Minimum Wage. Research Paper 95/7, 17 January 1995',
		'https://researchbriefings.files.parliament.uk/documents/RP95-7/RP95-7.pdf',
		'This sets a minimum wage (currently £145.09 for a 39 hour week) for farmworkers'
	),
	1997: read(
		'House of Commons Library (1997). National Minimum Wage Bill. Research Paper 97/133, 4 December 1997, p. 23',
		'https://researchbriefings.files.parliament.uk/documents/RP97-133/RP97-133.pdf',
		'the basic hourly rate it now sets for full time standard workers aged 19 or over is £4.12 an hour'
	),
	// The Board's report for 1998, a lending copy in the Internet Archive, read in the borrower's
	// browser (R-084). Its hours aren't given: 39, as in 1995 (RP 95/7); £160.85 for 39 hours is the
	// £4.12 an hour a member gave on 9 March 1998 (HC Deb c149).
	1998: read(
		'Ministry of Agriculture, Fisheries and Food and Welsh Office (1999). Report on Wages in Agriculture, 1 January to 31 December 1998. London: The Stationery Office, Appendix II, p. 25',
		'https://archive.org/details/reportonwagesina0000fish',
		[
			'MINIMUM RATES OF PAY IN FORCE IN 1998 FOR FULL TIME AND PART TIME STANDARD WORKERS',
			'7 June 1998 to 31 December 1998',
			'Basic Pay'
		]
	),
	2007: doc('twfy-2008-09-29', [
		'during the last full AWO year (October 2006-September 2006)',
		'Grade 2 5.74'
	])
};
/**
 * Ordinary adult male farm workers' minimum weekly wage in England and Wales, as ministers gave it
 * in the Commons: [year, pence a week, hours in the week or 0, what the year is, which answer].
 * County committees' rates averaged to 1939, one national rate from 1940 (1945 on here). With no
 * hours given, a day is a sixth of the week, as before 1914; with them, eight hours at the week's
 * hourly rate, as for today's minimum wage: derived. 1982–84 from a minister's table (June each
 * year, 40 hours). 1995 and 1997 from House of Commons Library research papers, 1998 from the
 * Board's report (R-084). An hourly rate is given as 8 hours' pay for 8 hours: 1997 and a minister's table of the Agricultural Wages Order's grade 2, the standard worker
 * (2007).
 */
const HANSARD_FARM_MINIMUM: [number, number, number, string, keyof typeof HANSARD_CITES][] = [
	[1921, 559, 0, 'June 1921', 1921],
	[1927, 380, 0, 'December 1927', 1927],
	[1928, 380, 0, 'March 1928', 1928],
	[1930, 380, 0, 'November 1930', 1930],
	[1935, 380, 0, '1935, the year’s average of county rates', 1935],
	[1936, 385.5, 0, '1936, the year’s average of county rates', 1935],
	[1937, 397, 0, '1937, the year’s average of county rates', 1935],
	[1938, 413.5, 0, '1938, the year’s average of county rates', 1935],
	[1939, 416.5, 0, '1939, the year’s average of county rates', 1935],
	// The national minimum in force in July; some counties set more (54s in Norfolk and Essex, 1941).
	[1940, 576, 0, 'the national minimum in July 1940', 1940],
	[1941, 576, 0, 'the national minimum until November 1941', 1941],
	[1942, 720, 0, 'the national minimum from the end of 1941', 1942],
	[1943, 720, 0, 'the national minimum until the 65s decided that year', 1942],
	[1944, 780, 0, 'the national minimum set in 1943', 1944],
	[1945, 825, 0, '1945', 1935],
	[1946, 890, 0, '1946', 1935],
	[1947, 992, 0, '1947', 1935],
	[1948, 1080, 0, '1948', 1935],
	[1949, 1116, 0, '1949 (94s from 13 March)', 1935],
	[1950, 1167, 0, 'June 1950 to May 1951', 1950],
	[1951, 1260, 0, 'June 1951 to May 1952, provisional', 1950],
	[1964, 190 * 12, 45, 'until 3 January 1965', 1965],
	[1965, 202 * 12, 45, 'from 4 January 1965', 1965],
	[1969, 2772, 44, 'January 1969', 1969],
	[1974, 5232, 40, 'from 22 January 1974', 1974],
	[1981, 15360, 40, 'December 1981', 1981],
	// Hourly: pence an hour × 8, for 8 hours.
	[1982, 70.4 * 240, 40, 'June 1982', 1982],
	[1983, 75.4 * 240, 40, 'June 1983; £79.20 from 1 September', 1982],
	[1984, 82.8 * 240, 40, 'from 3 June 1984', 1982],
	[1995, 145.09 * 240, 39, 'in force in January 1995', 1995],
	[1997, 4.12 * 240 * 8, 8, 'full-time standard workers aged 19 or over, from 1 June 1997', 1997],
	[
		1998,
		166.08 * 240,
		39,
		'basic pay of standard workers aged 19 and over from 7 June 1998; a 39-hour week, as in 1995',
		1998
	],
	[2007, 5.74 * 240 * 8, 8, 'grade 2, the Order’s year from October 2006', 2007]
];
const money = (pence: number): string => {
	const p = Math.round(pence * 2) / 2;
	const s = Math.floor(p / 12);
	const d = `${Math.floor(p - s * 12) || ''}${p % 1 ? '½' : ''}`;
	return s >= 100
		? `£${Math.floor(s / 20)} ${s % 20}s${d ? ` ${d}d` : ''}`
		: `${s}s${d ? ` ${d}d` : ''}`;
};
/**
 * Average wages paid, not minimum rates, where no minimum is at hand: [year, pence a week,
 * tier, what was said, which answer]. 1922–23 the Ministry's estimates; 1924 the figure its
 * minister used in June; 1925–26, 1929 and 1931 a member's average for 1925–31, the same 31s 8d
 * that ministers gave as the average minimum in 1927, 1928 and 1930 (D).
 */
const HANSARD_FARM_AVERAGE: [number, number, Tier, string, keyof typeof HANSARD_CITES][] = [
	[1922, 372, 'C', 'the Ministry of Agriculture’s estimate for the year', 1923],
	[1923, 336, 'C', 'the Ministry of Agriculture’s estimate for the year', 1923],
	[1924, 336, 'D', 'the Minister’s figure in June 1924', 1924],
	...[1925, 1926, 1929, 1931].map((year): [number, number, Tier, string, 1926] => [
		year,
		380,
		'D',
		'a member’s average for 1925–1931',
		1926
	])
];
const hansardAverages = (): AncientAnchor[] =>
	HANSARD_FARM_AVERAGE.map(([year, week, tier, when, cite]): AncientAnchor => ({
		year,
		span: 0,
		value: 1440 / week,
		tier,
		source: 'hansard-agricultural-wages',
		note: `A labourer’s day in England, ${year}: about ${money(week / 6)} (${(1440 / week).toFixed(2)} days for a pound), a sixth of farm workers’ average weekly wage, ${money(week)} (${when}). ${citeText(HANSARD_CITES[cite])}`,
		hub: 'GBP'
	}));
const hansardWages = (): AncientAnchor[] =>
	HANSARD_FARM_MINIMUM.map(([year, week, hours, when, cite]): AncientAnchor => {
		const day = hours ? (week * 8) / hours : week / 6;
		const decimal = year >= 1971;
		const weekText = decimal ? `£${(week / 240).toFixed(2)}` : money(week);
		const dayText = decimal ? `£${(day / 240).toFixed(2)}` : money(day);
		const rule =
			hours === 8
				? `eight hours at the farm worker’s minimum of £${(week / 8 / 240).toFixed(2)} an hour`
				: hours
					? `eight hours at the farm worker’s minimum of ${weekText} for ${hours} hours`
					: `a sixth of the ${year >= 1940 && year <= 1944 ? 'national' : 'average'} minimum weekly wage of ordinary adult male farm workers in England and Wales, ${weekText}`;
		return {
			year,
			span: 0,
			value: 240 / day,
			tier: 'C',
			source: 'hansard-agricultural-wages',
			note: `A labourer’s day in England, ${year}: about ${dayText} (${(240 / day).toFixed(2)} days for a pound), ${rule} (${when}). A minimum, below what many earned. ${citeText(HANSARD_CITES[cite])}`,
			hub: 'GBP'
		};
	});
const AWB_CITES = {
	1962: book('maff-1962', 37, [
		'Minimum Weekly Agricultural Wage* Adult Male Workers',
		'13 March, 1949 to 21st February, 1960'
	]),
	// The Board's own tables of minimum rates, released under the Freedom of Information Act on
	// WhatDoTheyKnow (R-084). The site refuses scripts; read from the user's download.
	1960: read(
		'Agricultural Wages Board for England and Wales. 1960 1979 Minimum Rates (spreadsheet), released in reply to the Freedom of Information request “History of Agricultural Wages”, WhatDoTheyKnow',
		'https://www.whatdotheyknow.com/request/history_of_agricultural_wages/response/120511/attach/2/1960%201979%20Minimum%20Rates.xls',
		['Ordinary', 'Male', 'Overtime']
	),
	1980: read(
		'Agricultural Wages Board for England and Wales. Spreadsheet of rates (1980–2010), released in reply to the Freedom of Information request “History of Agricultural Wages”, WhatDoTheyKnow',
		'https://www.whatdotheyknow.com/request/history_of_agricultural_wages/response/120486/attach/2/Spreadsheet%20of%20rates%201.xls',
		['ORDER EFFECTIVE', 'ORDINARY', 'STANDARD RATE', 'GRADE 2 - STD WRK', '1991 - 39 Hour Week']
	),
	2009: book(
		'defra-2011',
		18,
		'taking the rate for a Grade 2 Standard Worker from £6.26 to £6.40 per hour'
	)
};
/**
 * The national minimum for an adult male farm worker in England and Wales in force on 1 July of
 * each year 1953–1961, shillings a week and the week's hours (MAFF 1962, Appendix VI, read from
 * the page image), and the grade 2 standard worker's hourly rate for January–September 2009
 * (Defra). A day is eight hours at the hourly rate: derived.
 *
 * R-084: the Board's own tables (FOI) give the ordinary, later standard, adult worker's minimum for
 * every award 1961–2009. The rate in force on 1 July; where only the award's year is given (the
 * 1960s and 1970s), that year. 1962's 183s isn't used: the 1962 report shows 169s still in force
 * in September 1962; 1963 is left out, its award's date unknown. Hours: 39 from 1991 (the table's
 * footnote), 40 in 1974–1990 (Hansard 1974 and 1981); otherwise derived from the overtime rate at
 * time and a half (week ÷ (overtime ÷ 1.5)), which gives every week otherwise known (46 in 1962, 45
 * in 1963–65, 44 in 1968, 40 in 1985, 39 in 1991).
 */
const AWB_RATES: [number, number, number, string, keyof typeof AWB_CITES][] = [
	[1952, 108 * 12, 47, '108s for 47 hours, 22 October 1951 to 17 August 1952', 1962],
	[1953, 113 * 12, 47, '113s for 47 hours, 18 August 1952 to 16 August 1953', 1962],
	[1954, 120 * 12, 47, '120s for 47 hours, 17 August 1953 to 23 January 1955', 1962],
	[1955, 127 * 12, 47, '127s for 47 hours, 24 January 1955 to 22 January 1956', 1962],
	[1956, 135 * 12, 47, '135s for 47 hours, 23 January to 23 September 1956', 1962],
	[1957, 141 * 12, 47, '141s for 47 hours, 24 September 1956 to 27 October 1957', 1962],
	[1958, 150 * 12, 47, '150s for 47 hours, 28 October 1957 to 26 October 1958', 1962],
	[1959, 156 * 12, 47, '156s for 47 hours, 27 October 1958 to 21 February 1960', 1962],
	[1960, 160 * 12, 46, '160s for 46 hours, 22 February 1960 to 1 January 1961', 1962],
	[1961, 169 * 12, 46, '169s for 46 hours, from 2 January 1961', 1962],
	[1962, 169 * 12, 46, '169s for 46 hours, still in force at the end of September 1962', 1962],
	[1966, 210 * 12, 44, '210s for 44 hours, the award of 1966', 1960],
	[1967, 216 * 12, 44, '216s for 44 hours, from 6 February 1967', 1960],
	[1968, 231 * 12, 44, '231s for 44 hours, from February 1968', 1960],
	[1970, 263 * 12, 43, '263s for 43 hours, the award of 1970', 1960],
	[1971, 14.8 * 240, 42, '£14.80 for 42 hours, the award of 1971', 1960],
	[1972, 16.2 * 240, 42, '£16.20 for 42 hours, the award of 1972', 1960],
	[1973, 19.5 * 240, 42, '£19.50 for 42 hours, the award of 1973', 1960],
	[1975, 28.5 * 240, 40, '£28.50 for 40 hours, the award of 1975', 1960],
	[1976, 36.5 * 240, 40, '£36.50 for 40 hours, the award of 1976', 1960],
	[1977, 39 * 240, 40, '£39.00 for 40 hours, the award of 1977', 1960],
	[1978, 43 * 240, 40, '£43.00 for 40 hours, the award of 1978', 1960],
	[1979, 48.5 * 240, 40, '£48.50 for 40 hours, the award of 1979', 1960],
	[1980, 58 * 240, 40, '£58.00 for 40 hours, from 21 January 1980', 1980],
	[1985, 89.7 * 240, 40, '£89.70 for 40 hours, from 2 June 1985', 1980],
	[1986, 94.45 * 240, 40, '£94.45 for 40 hours, from 1 June 1986', 1980],
	[1987, 99.2 * 240, 40, '£99.20 for 40 hours, from 7 June 1987', 1980],
	[1988, 104.2 * 240, 40, '£104.20 for 40 hours, from 5 June 1988', 1980],
	[1989, 112.02 * 240, 40, '£112.02 for 40 hours, from 4 June 1989', 1980],
	[1990, 122.1 * 240, 40, '£122.10 for 40 hours, from 3 June 1990', 1980],
	[1991, 129.43 * 240, 39, '£129.43 for 39 hours, the ordinary worker, from 2 June 1991', 1980],
	[1992, 134.61 * 240, 39, '£134.61 for 39 hours, the ordinary worker, from 7 June 1992', 1980],
	[1993, 138.31 * 240, 39, '£138.31 for 39 hours, the ordinary worker, from 6 June 1993', 1980],
	[1994, 145.09 * 240, 39, '£145.09 for 39 hours, the ordinary worker, from 5 June 1994', 1980],
	[1996, 155.04 * 240, 39, '£155.04 for 39 hours, the ordinary worker, from 2 June 1996', 1980],
	[1999, 170.23 * 240, 39, '£170.23 for 39 hours, the ordinary worker, from 6 June 1999', 1980],
	[2000, 178.41 * 240, 39, '£178.41 for 39 hours, the standard rate, from 1 June 2000', 1980],
	[
		2001,
		178.41 * 240,
		39,
		'£178.41 for 39 hours, the standard rate, 1 June 2000 to 30 September 2001',
		1980
	],
	[2002, 186.03 * 240, 39, '£186.03 for 39 hours, the standard rate, 1 October 2001', 1980],
	[2003, 191.49 * 240, 39, '£191.49 for 39 hours, the standard rate, 1 October 2002', 1980],
	[2004, 200.85 * 240, 39, '£200.85 for 39 hours, the standard rate, 1 October 2003', 1980],
	[2005, 210.6 * 240, 39, '£210.60 for 39 hours, the standard rate, 1 October 2004', 1980],
	[
		2006,
		217.62 * 240,
		39,
		'£217.62 for 39 hours, grade 2, the standard worker, 1 October 2005',
		1980
	],
	[2008, 234 * 240, 39, '£234.00 for 39 hours, grade 2, the standard worker, 1 October 2007', 1980],
	[
		2009,
		6.26 * 240 * 8,
		8,
		'£6.26 an hour for a grade 2 standard worker, January to September 2009',
		2009
	]
];
const awbWages = (): AncientAnchor[] =>
	AWB_RATES.map(([year, week, hours, rate, cite]): AncientAnchor => {
		const day = (week * 8) / hours;
		const dayText = year >= 1971 ? `£${(day / 240).toFixed(2)}` : money(day);
		return {
			year,
			span: 0,
			value: 240 / day,
			tier: 'C',
			source: cite === 1960 || cite === 1980 ? 'awb-foi-rates' : 'awb-reports',
			note: `A labourer’s day in England, ${year}: about ${dayText} (${(240 / day).toFixed(2)} days for a pound), eight hours at the farm worker’s minimum in England and Wales (${rate}). A minimum, below what many earned. ${citeText(AWB_CITES[cite])}`,
			hub: 'GBP'
		};
	});
const ROGERS_VII_CITES = [
	book('rogers-1902', 493, 'PRICES OF LABOUR'),
	book('rogers-1902', 493, 'chiefly from the North and East Ridings of Yorkshire')
];
/**
 * [first year, last year, pence a day, entries, places], 1703–1793: the median of the unskilled
 * men's day rates in Rogers vol. VII's tables (pp. 493–528), outside London and Yorkshire, read
 * from the page images (R-083, evidence in the R-034 register). Vol. VII has no averages; these
 * are derived. 1723–1732 has two entries and no point. The last decade has only Yorkshire's
 * (Brandsby), which agrees with the south's 16d of the 1770s.
 */
const VOL_VII_LABOURER: [number, number, number, number, string][] = [
	[1703, 1712, 13, 12, 'Cambridge, Oxford, Harting'],
	[1713, 1722, 12, 23, 'Netherton and places the tables leave unnamed'],
	[1733, 1742, 14, 5, 'Claremont'],
	[1743, 1752, 14, 4, 'Cambridge'],
	[1753, 1762, 14, 6, 'Cambridge, Guiting'],
	[1763, 1772, 14, 9, 'Cambridge, Oxford'],
	[1773, 1782, 16, 2, 'Cambridge'],
	[1783, 1793, 16, 124, 'Brandsby, Yorkshire']
];
/** [first year, last year, pence a day], from Rogers vol. IV Table II, "Mason's labourer". */
const MASONS_LABOURER: [number, number, number][] = [
	[1401, 1410, 3.75],
	[1411, 1420, 4],
	[1421, 1430, 4.25],
	[1431, 1440, 3.75],
	[1441, 1450, 4.25],
	[1451, 1460, 4.25],
	[1461, 1470, 4],
	[1471, 1480, 4.25],
	[1481, 1490, 4.25],
	[1491, 1500, 3.75],
	[1501, 1510, 4],
	[1511, 1520, 4],
	[1521, 1530, 4.25],
	[1531, 1540, 4.25],
	[1541, 1550, 4.75],
	[1551, 1560, 6.75],
	[1561, 1570, 7.5],
	[1571, 1582, 8]
];
/** [first year, last year, pence a week of six days], from Rogers vol. V, "Labourer to artisan". */
const LABOURER_TO_ARTISAN: [number, number, number][] = [
	[1583, 1592, 48],
	[1593, 1602, 48],
	[1603, 1612, 48],
	[1613, 1622, 48.25],
	[1623, 1632, 52.25],
	[1633, 1642, 60],
	[1643, 1652, 70.5],
	[1653, 1662, 72],
	[1663, 1672, 73.25],
	[1673, 1682, 75],
	[1683, 1692, 73.25],
	[1693, 1702, 110.25]
];
const pence = (d: number) => {
	const whole = Math.floor(d);
	const frac = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[d - whole] ?? '';
	return `${whole}${frac}`;
};
const shillingsPence = (d: number) => `${Math.floor(d / 12)}s ${pence(d % 12)}d`;
/**
 * A labourer's day in England, 1351–1400 (R-034): Rogers' vols. I–II price no unskilled man by the
 * day, only the thatcher, his help (generally a woman, vol. I p. 273) and artisans. The thatcher
 * "should have been practically an agricultural labourer" (vol. II p. 273), so his ten-year
 * averages (vol. I Table IV, p. 321, read from the page image) stand in for a labourer's day: D,
 * as a thatcher was paid somewhat above a labourer (2⅞d in 1341–50 against the statute's 1½d for
 * a mason's servant; 4⅛d in 1391–1400 against the mason's labourer's 3¾d in 1401–10).
 * Placed like vol. IV's decades: the fifth year, span 5, the earlier decade winning a tie.
 */
const ROGERS_I_CITES = [
	book('rogers-1866', 321, 'DECENNIAL AVERAGES. REAPING'),
	book('rogers-1866-2', 273, 'the thatcher should have been practically an agricultural labourer')
];
/** [first year, last year, pence a day]: vol. I Table IV, column "Thatcher". */
const ROGERS_I_THATCHER: [number, number, number][] = [
	[1351, 1360, 3.5],
	[1361, 1370, 3.5],
	[1371, 1380, 4.125],
	[1381, 1390, 3.875],
	[1391, 1400, 4.125]
];
const eighths = (d: number) =>
	`${Math.floor(d)}${['', '⅛', '¼', '⅜', '½', '⅝', '¾', '⅞'][Math.round((d % 1) * 8)]}`;
const CURTLER_CITES = [book('curtler-1909', 348, 'without food')];
/**
 * A labourer's day in England, 1351–1400 (R-085, decided 2026-12-14): Curtler's "Labourer per day
 * without food", 3d for the whole period (1909, Appendix I, p. 348, read from the page image), a
 * summary of earlier compilations, D. Westminster's labourers had 3d in 1351–52 (R-034). One
 * point, 1375 ± 25: on 1350 the statute's point is nearer, on 1400 Rogers' 1401–10.
 */
const curtlerWages = (): AncientAnchor[] => [
	// 1261–1350, 2d (the same table): 1301 ± 40, so 1261–1341; 1342 on stays with the statute's
	// point, and from 1249 it is nearer than the Byzantine wage of 1092–1300.
	{
		year: 1301,
		span: 40,
		value: 240 / 2,
		tier: 'D',
		source: 'curtler-wages',
		note: `A labourer’s day in England, 1261–1350: 2 pence (120 days for a pound), Curtler’s figure for a labourer’s day without food over the whole period. ${CURTLER_CITES.map(citeText).join(' ')}`,
		hub: 'GBP'
	},
	{
		year: 1375,
		span: 25,
		value: 240 / 3,
		tier: 'D',
		source: 'curtler-wages',
		note: `A labourer’s day in England, 1351–1400: 3 pence (80 days for a pound), Curtler’s figure for a labourer’s day without food over the whole period. Rogers gives no unskilled man’s day wage before 1401; his thatcher, whom he counts practically an agricultural labourer, had ${ROGERS_I_THATCHER.map(([f, , d]) => `${eighths(d)}d in the ${f - 1}s`).join(', ')}, a little above a labourer. ${[...CURTLER_CITES, ...ROGERS_I_CITES].map(citeText).join(' ')}`,
		hub: 'GBP'
	}
];
const rogersWages = (): AncientAnchor[] => [
	...MASONS_LABOURER.map(([from, to, d]): AncientAnchor => ({
		// 1571–1582 is twelve years: 1577 ± 6 holds 1571 (the 1560s' point is nearer 1570), and
		// on 1582 it ties with the 1580s' and, being earlier, wins.
		...(to - from === 11 ? { year: from + 6, span: 6 } : { year: from + 4, span: 5 }),
		// Days per pound: 240 pence.
		value: 240 / d,
		tier: 'C',
		source: 'rogers-wages',
		note: `A labourer’s day in England, ${from}–${to}: ${pence(d)} pence, the average cash wage of a mason’s labourer in Rogers’ accounts (${(240 / d).toFixed(1)} days for a pound). Men who were fed are left out. ${ROGERS_IV_CITES.map(citeText).join(' ')}`,
		hub: 'GBP'
	})),
	...LABOURER_TO_ARTISAN.map(([from, to, w]): AncientAnchor => {
		const london = from === 1693;
		return {
			year: from + 4,
			span: 5,
			// Days per pound: 240 pence over a sixth of the week.
			value: 240 / (w / 6),
			tier: london ? 'D' : 'C',
			source: 'rogers-wages',
			note: `A labourer’s day in England, ${from}–${to}: ${shillingsPence(w)} a week, the average cash wage of a labourer to an artisan in Rogers’ accounts; a sixth of it, ${(w / 6).toFixed(2)} pence, is a day (${(1440 / w).toFixed(1)} days for a pound).${london ? ' London’s higher wages enter the average from 1697, so rated D.' : ''} ${ROGERS_V_CITES.map(citeText).join(' ')}`,
			hub: 'GBP'
		};
	}),
	...VOL_VII_LABOURER.map(([from, to, d, n, places]): AncientAnchor => ({
		// 1783–1793 is eleven years: 1788 ± 5 holds them all.
		...(to - from === 10 ? { year: from + 5, span: 5 } : { year: from + 4, span: 5 }),
		value: 240 / d,
		tier: 'D',
		source: 'rogers-wages',
		note: `A labourer’s day in England, ${from}–${to}: ${d} pence (${(240 / d).toFixed(1)} days for a pound), the median of ${n} day rates for labourers in Rogers’ tables (${places}); derived, as vol. VII gives no averages. London’s, at 20 pence to 1713, are left out, and Yorkshire’s except in the last decade. ${ROGERS_VII_CITES.map(citeText).join(' ')}`,
		hub: 'GBP'
	}))
];

/**
 * The Athenian drachma: 4.31 g of silver on the Attic standard (its tetradrachm 17.2–17.28 g,
 * the late "New Style" one about 16.7 g), C. Wheat about 400 BCE, 5 to 6 drachmas a
 * medimnos of 51.84 litres (R-052); a labourer's day before the Peloponnesian War, a third of a drachma.
 * Single prices from a survey article, so D, in the drachma itself.
 */
const ATTIC = wiki('Attic weight', [
	'The Attic weight was based on a drachma of 4.31 grams',
	'At the time of Alexander the Great, the Attic tetradrachm weighed 17.28 g of silver.'
]);
const NEW_STYLE = wiki(
	'Tetradrachm',
	'"New Style" or stephanephoric tetradrachm, struck on a broad, thin flan, slightly lighter at about 16.7 g'
);
const OWLS_FROM = wiki(
	'Tetradrachm',
	'This windfall allowed Athens to introduce c. 515 BC the tetradrachm minted at the 17.2 g weight standard'
);
const WAPPENMUNZEN = [
	doc('silver-kbr-wappenmunzen', ['Median weight in grams 8.45', 'Standard: Attic']),
	book(
		'kroll-1993-agora26',
		5,
		'placing it between Peisistratos’ return to power in 546 and the adoption of the static Athena head/Owl types'
	)
];
const NEW_STYLE_END = book(
	'kroll-1993-agora26',
	15,
	'enables us to place the formal end of the New Style silver in that year'
);
const DRACHMA_STANDARDS: Standard[] = [
	{
		years: [-545, -515],
		grams: 8.45 / 2,
		tier: 'C',
		how: 'The Athenian drachma of the Wappenmünzen, the city’s first coins: half a didrachm of 8.45 g (the median weight), on the Attic standard (derived).',
		cites: WAPPENMUNZEN,
		source: 'silver-kbr'
	},
	{
		years: [-514, -41],
		grams: 4.31,
		low: 16.7 / 4,
		high: 17.28 / 4,
		tier: 'C',
		how: 'The Athenian drachma on the Attic standard: 4.31 g of silver (a tetradrachm of 16.7 to 17.28 g).',
		cites: [ATTIC, NEW_STYLE, OWLS_FROM, NEW_STYLE_END],
		source: 'wiki-attic'
	}
];
const MEDIMNOS_LITRES = 51.84;
const ATHENS_WHEAT_CITES = [
	bookText(
		'rathbone-vonreden-2015',
		'Table A8.2 suggests a normal price range of wheat price between 5 and 6 dr./med. in Athens between the end of the fifth and the fourth century BC.'
	),
	wiki('Medimnos', 'In Attica, it was approximately equal to 51.84 litres')
];
/**
 * Athens's wheat, priced in drachmas, is stated in silver at the drachma's 4.31 g (the app's own
 * standard), as Rathbone and von Reden state all their prices, so that it joins Egypt's (E).
 */
const ATTIC_DRACHMA_G = 4.31;
const inSilver = (perCoin: number, grams: number) => (perCoin * TROY_OUNCE) / grams;
/**
 * The middle of their normal range, 5 to 6 drachmas (R-052, 2026-12-24). Their Table A8.2 has 6 to 6½
 * in the public sale of 415 BCE and 6 in an early 4th-century temple law; its one price of 3 drachmas,
 * from a comedy of 392 BCE, is marked "Comic figure?" and is left out.
 */
const ATHENS_WHEAT_DRACHMAS = 5.5;
const athensWheat = (): AncientAnchor => ({
	year: -404,
	span: 10,
	value: inSilver(MEDIMNOS_LITRES / ATHENS_WHEAT_DRACHMAS / 100, ATTIC_DRACHMA_G),
	low: inSilver(MEDIMNOS_LITRES / 6 / 100, ATTIC_DRACHMA_G),
	high: inSilver(MEDIMNOS_LITRES / 5 / 100, ATTIC_DRACHMA_G),
	tier: 'D',
	source: 'rathbone-vonreden-2015',
	note: `Wheat in Athens about 400 BCE: 5 to 6 drachmas a medimnos of 51.84 litres was normal; taken as 5½, ${(MEDIMNOS_LITRES / ATHENS_WHEAT_DRACHMAS).toFixed(1)} litres a drachma (derived), stated in silver at the drachma’s 4.31 g. A comedy’s 3 drachmas is left out. ${ATHENS_WHEAT_CITES.map(citeText).join(' ')}`
});
/**
 * Grain in Athens under Solon (archon 594/3 BCE): in the valuation of sacrificial offerings "a sheep
 * and a bushel of grain are reckoned at a drachma" (Plutarch, Solon 23.3; the Greek has "a drachma
 * in place of a medimnos"). E: a sacrificial valuation, not a price, set down by Plutarch six
 * centuries later; the grain is not named (wheat or barley); the drachma was then silver by weight,
 * before Athens struck coins; taken at the classical medimnos of 51.84 litres and 4.31 g.
 */
const SOLON_GRAIN_CITES = [
	doc(
		'perrin-solon',
		'In the valuations of sacrificial offerings, at any rate, a sheep and a bushel of grain are reckoned at a drachma'
	),
	doc('plutarch-solon-grc', 'λογίζεται πρόβατον καὶ δραχμὴν ἀντὶ μεδίμνου'),
	ATHENS_WHEAT_CITES[1]!
];
const solonGrain = (): AncientAnchor => ({
	year: -593,
	span: 20,
	value: inSilver(MEDIMNOS_LITRES / 1 / 100, ATTIC_DRACHMA_G),
	tier: 'E',
	source: 'perrin-solon',
	note: `Grain in Athens in Solon’s time, early 6th century BCE: a medimnos valued at a drachma for sacrifices, as Plutarch reports six centuries later; ${MEDIMNOS_LITRES} litres a drachma at the classical medimnos (derived), stated in silver at the drachma’s 4.31 g. A valuation, not a price; the grain is not named; the drachma was then a weight of silver, before Athens struck coins. ${SOLON_GRAIN_CITES.map(citeText).join(' ')}`
});
/**
 * The ox at Athens in 594 BCE (R-089): Solon's laws' five drachmas, "the price of an ox", at the 4.31 g
 * that Solon's grain takes. E: Plutarch wrote some 700 years later and had it from Demetrius of
 * Phalerum, and the drachma's weight before Athens had coins is assumed. One year, carried back 50 (R-187).
 */
const ATHENS_OX: Standard[] = [
	{
		years: [-593, -593],
		grams: 5 * ATTIC_DRACHMA_G,
		tier: 'E',
		how: `The price of an ox in Solon’s laws, 594 BCE: 5 drachmas, ${(5 * ATTIC_DRACHMA_G).toFixed(2)} g of silver at the later Attic drachma’s 4.31 g (derived). Plutarch wrote some 700 years later and took it from Demetrius of Phalerum. Athens had no coins yet, so the drachma was a weight of silver, and its weight then is assumed. Homer counts worth in oxen, but gives them no value in metal.`,
		cites: [
			doc(
				'perrin-solon',
				'the man who brought in a wolf, was given five drachmas, and for a wolf’s whelp, one; the former sum, according to Demetrius the Phalerian, was the price of an ox, the latter that of a sheep'
			),
			ATTIC
		],
		source: 'perrin-solon'
	},
	{
		// A first or last value is carried up to 50 years, at E, as the user agreed in principle (R-187).
		years: [-643, -594],
		grams: 5 * ATTIC_DRACHMA_G,
		tier: 'E',
		how: `No price of an ox is known for these years. This is the one of 594 BCE, carried back up to 50 years: 5 drachmas, ${(5 * ATTIC_DRACHMA_G).toFixed(2)} g of silver (derived). Plutarch reports that price some 700 years later.`,
		cites: [
			doc(
				'perrin-solon',
				'the former sum, according to Demetrius the Phalerian, was the price of an ox'
			)
		],
		source: 'perrin-solon'
	}
];
/**
 * Wheat and emmer in Babylonia and Persia between Solon and the Attic Stelai: standalone points,
 * each covering only its own years (the user's decision of 2026-12-15; no joins across regions).
 * The kurru is taken at 180 litres and the qa at a litre (Jursa 2015); the shekel at 8.4 g.
 */
const KURRU_HL = 1.8;
const BABYLON_SHEKEL_G = 8.4;
const KURRU_CITE = book(
	'jursa-2015',
	361,
	'the Sipparean (and partly Urukean) standard salary in kind of one kurru (180 liters) of dates or barley'
);
const shekelsPerHl = (shekels: number, hl: number) =>
	TROY_OUNCE / ((shekels * BABYLON_SHEKEL_G) / hl);
/**
 * About 964 BCE (Nabû-mukīn-apli's 16th year, ±5): a boundary stone lists the goods paid for two
 * fields, each valued in silver: wheat at 4 shekels a kurru (I 27) and 3 (V 9). D: valuations in a
 * land sale, not market prices; the kurru of the 10th century is taken at the later 180 litres.
 */
const WESZELI_WHEAT_CITES = [
	read(
		'Weszeli, M. (2010). A new boundary stone of the reign of Nabû-mukīn-apli (978–943 BC). Revue d’Assyriologie, 104, 99–130 (lines I 27 and V 9; III 9 for the date), read on Cairn',
		'https://shs.cairn.info/revue-d-assyriologie-2010-1-page-99',
		[
			'5 kurru of wheat for 20 (shekels) of silver,',
			'1 (kurru) of wheat for 3 (shekels) of silver,',
			'16th regnal year of Nabû-mukīn-apli'
		]
	),
	KURRU_CITE
];
const weszeliWheat = (): AncientAnchor => ({
	year: -963,
	span: 5,
	value: shekelsPerHl(3.5, KURRU_HL),
	low: shekelsPerHl(4, KURRU_HL),
	high: shekelsPerHl(3, KURRU_HL),
	tier: 'D',
	alone: true,
	source: 'weszeli-2010',
	note: `Wheat in Babylonia, about 964 BCE (Nabû-mukīn-apli’s 16th year, uncertain by about 5 years): valued at 4 and 3 shekels of silver a kurru among the goods paid for two fields, ${((3.5 * BABYLON_SHEKEL_G) / KURRU_HL).toFixed(1)} g a hectolitre between them (derived, at 180 litres a kurru and 8.4 g a shekel). Valuations in a land sale, not market prices; barley in the same lists is 2 and 2.23 shekels. ${WESZELI_WHEAT_CITES.map(citeText).join(' ')}`
});
/**
 * Wheat in 2032 BCE (Šu-Suen's 6th year; the reign's first is 2037 BCE on the middle chronology):
 * one merchant's account, SS6Lkl, in Snell (1982), wheat p. 138 and barley p. 140, read on the page
 * images. E: one account, whose price in copper Snell turned into silver, in a derived year. Its
 * wheat is 0.71 of a grain (še) of silver a litre and its barley 0.43: 1.65 to 1, the ratio
 * `WHEAT_PER_BARLEY` takes from the boundary stone of about 964 BCE.
 */
const SNELL_WHEAT_CITE = read(
	'Snell, D. C. (1982). Ledgers and Prices: Early Mesopotamian Merchant Accounts (Yale Near Eastern Researches 8). New Haven: Yale University Press, p. 138, read on the page image',
	'https://babylonian-collection.yale.edu/sites/default/files/files/YNER%208%20Snell%2C%20Ledgers%20and%20Prices%20-%20Early%20Mesopotamian%20Merchant%20Accounts%2C%201982.PDF',
	[
		'One shekel silver fetches 253.52 quarts',
		'converted here to še of silver per sìla by comparison'
	]
);
const ur3Wheat = (): AncientAnchor => ({
	year: -2031,
	span: 0,
	value: perOunce(833 / 253.52),
	tier: 'E',
	alone: true,
	region: 'Mesopotamia',
	source: 'snell-1982',
	note: `Wheat in Sumer, 2032 BCE: 253.52 litres a shekel of silver, ${(833 / 253.52).toFixed(2)} g a hectolitre (derived, at a litre a sila and 8.33 g a shekel). It rests on one merchant’s account. The account gives the price in copper, and its editor converted it into silver. The year is derived too: the 6th of Šu-Suen, counted from 2037 BCE on the middle chronology. ${citeText(SNELL_WHEAT_CITE)}`
});
/**
 * Wheat in Mesopotamia, 2100–1596 BCE (2026-12-24), from Ur III's barley norm and Samsu-iluna's
 * prices, and 1595–416 BCE, from barley (the user's decisions of 2026-12-15): no wheat or
 * emmer price survives for most of these years in any source that could be read (Jursa leaves emmer
 * out; Vargyas 2001, which has it, could not be had), and Mesopotamia's prices are barley's. Each
 * barley point with a price of its own (the Kassite and post-Kassite norm and the valuations Weszeli
 * lists, the Nineveh letter, Jursa's years, then the CC0 dataset's) gives wheat at 1.5 to 1.8 times
 * it, with its span: the ratio of the two on the boundary stone of about 964 BCE, wheat 4 shekels a
 * kurru beside barley 2.23 (I 26–27), and 3 beside 2 (V 7–9). E: a conversion, not a price. The
 * points are region 'Mesopotamia', so they join one another but not Solon's Athens or the Attic
 * prices. Years another price covers keep it: New Kingdom Egypt's grain (1550–1070 BCE, cut out of
 * the norm's span), and by their centre year the stone of about 964 BCE (969–959), Solon's
 * 614–574, 571, and 509–494 BCE at Persepolis.
 */
const WHEAT_PER_BARLEY = { low: 1.5, mid: 1.65, high: 1.8 };
/**
 * Under Ur III, 2100–2004 BCE, its own evidence (2027-01-01): the accounts count wheat as twice its
 * volume of barley (Englund 2012; TCL 5, 5670's barley total adds up only so). The range is from the
 * account of 2032 BCE, 1.65, to an undated list from Nippur, NATN 563, at 120 litres a shekel,
 * which is 2.5 times the norm's barley (derived).
 */
const UR3_WHEAT_PER_BARLEY = { low: 1.65, mid: 2, high: 2.5 };
const UR3_LAST: Year = -2003;
const UR3_WHEAT_CITES = [
	book('englund-2012', 446, 'wheat is converted to unprocessed barley at a rate of 1:2'),
	read(
		'NATN 563 (Nippur, Ur III, undated), transliteration in the Cuneiform Digital Library Initiative, P121261 (public domain); published by Owen (1982)',
		'https://cdli.earth/artifacts/121261',
		'3(ban2) gig ku3-bi igi-4(disz)-gal2'
	)
];
const BARLEY_WHEAT_FROM: Year = -2099;
const BARLEY_WHEAT_TO: Year = -415;
/**
 * The parts of a barley point's span that no point of `keepOut` covers, each as a point: New Kingdom
 * Egypt's grain keeps 1550–1070 BCE, so the norm of 1595–723 BCE gives wheat for 1595–1551 and
 * 1069–723 BCE only.
 */
function outside(b: AncientAnchor, keepOut: AncientAnchor[]): AncientAnchor[] {
	let parts: [Year, Year][] = [[b.year - b.span, b.year + b.span]];
	for (const k of keepOut) {
		const [klo, khi] = [k.year - k.span, k.year + k.span];
		parts = parts.flatMap(([lo, hi]): [Year, Year][] =>
			hi < klo || lo > khi
				? [[lo, hi]]
				: [
						...(lo < klo ? [[lo, klo - 1] as [Year, Year]] : []),
						...(hi > khi ? [[khi + 1, hi] as [Year, Year]] : [])
					]
		);
	}
	return parts.map(([lo, hi]) => ({ ...b, year: (lo + hi) / 2, span: (hi - lo) / 2 }));
}
async function babylonWheatFromBarley(
	direct: AncientAnchor[],
	keepOut: AncientAnchor[]
): Promise<AncientAnchor[]> {
	const covered = (year: Year) => direct.some((d) => Math.abs(year - d.year) <= d.span);
	return [...barleyNorm(), ...samsuilunaBarley(), ...earlyBarley(), ...(await babylonBarleyAll())]
		.flatMap((b) => outside(b, keepOut))
		.filter((b) => b.year >= BARLEY_WHEAT_FROM && b.year <= BARLEY_WHEAT_TO && !covered(b.year))
		.map((b) => {
			const grams = TROY_OUNCE / b.value;
			const cheap = TROY_OUNCE / (b.high ?? b.value);
			const dear = TROY_OUNCE / (b.low ?? b.value);
			const ur3 = b.year + b.span <= UR3_LAST;
			const ratio = ur3 ? UR3_WHEAT_PER_BARLEY : WHEAT_PER_BARLEY;
			const wheat = grams * ratio.mid;
			const years = b.span
				? `${Math.round(1 - b.year + b.span)}–${Math.round(1 - b.year - b.span)}`
				: `${1 - b.year}`;
			const why = ur3
				? `times 2, as the accounts of the time count wheat (derived). The range runs from 1.65 times, in an account of 2032 BCE (Snell 1982, pp. 138 and 140), to 2.5 times: an undated list from Nippur has 30 litres of wheat for a quarter of a shekel. ${UR3_WHEAT_CITES.map(citeText).join(' ')}`
				: `times 1.65 (1.5–1.8, the two grains’ ratio on a boundary stone of about 964 BCE; derived). ${b.year < -1594 ? 'An account of 2032 BCE has the same ratio, 0.71 to 0.43 še of silver a litre (Snell 1982, pp. 138 and 140). No other wheat price was found for these years.' : 'No wheat price survives for these years.'} ${citeText(WESZELI_WHEAT_CITES[0]!)} ${citeText(WESZELI_BARLEY_CITES[0]!)}`;
			return {
				year: b.year,
				span: b.span,
				value: perOunce(wheat),
				low: perOunce(dear * ratio.high),
				high: perOunce(cheap * ratio.low),
				tier: 'E',
				region: 'Mesopotamia',
				source: b.source,
				note: `Wheat in Mesopotamia, ${years} BCE, from barley: ${wheat.toFixed(1)} g of silver a hectolitre, barley’s ${grams.toFixed(1)} g that year ${why} Barley: ${b.note}`
			};
		});
}
/**
 * Emmer in Babylonia, autumn 571 BCE (Nebuchadnezzar II's 34th year, month 7): "138 qa spelt grain
 * for 2 shekels", Strassmaier, Nbk. 270, as Dubberstein lists it. E: one sale, and emmer (a hulled
 * grain, "spelt" in his translation) rather than wheat.
 */
const NBK_EMMER_CITES = [
	doc('dubberstein-1938', 'spelt grain for 2 shekels'),
	read(
		'Strassmaier, J. N. (1889). Inschriften von Nabuchodonosor, König von Babylon, no. 270 (dated Nbk. 34/VII), archive.org',
		'https://archive.org/details/inschriften-von-nabuchodonosor-konig-von-babylon-von-den-thontafeln-des-britischen-museums',
		'270. Nbk. 34.7.0.'
	),
	KURRU_CITE
];
const nbkEmmer = (): AncientAnchor => ({
	year: -570,
	span: 0,
	value: shekelsPerHl(2, 1.38),
	tier: 'E',
	alone: true,
	source: 'dubberstein-1938',
	note: `Emmer in Babylonia, 571 BCE (Nebuchadnezzar II’s 34th year): 138 qa for 2 shekels, ${((2 * BABYLON_SHEKEL_G) / 1.38).toFixed(1)} g of silver a hectolitre (derived, at a litre a qa and 8.4 g a shekel). One sale, and emmer, a hulled grain, rather than wheat. ${NBK_EMMER_CITES.map(citeText).join(' ')}`
});
/**
 * Tarmu grain ("wheat?") at Persepolis, 509–494 BCE: exchanged 1:1 with barley and 7½ BAR to a sheep
 * (Fortification texts); at the Treasury's 3 shekels a sheep, 0.4 shekel a BAR of 10 qa, and Hallock's
 * normal barley value of 0.3 shekel gives the range's other end. E: values derived through sheep at
 * a later rate, and the grain is only perhaps wheat.
 */
const PERSEPOLIS_TARMU_CITES = [
	book(
		'hallock-1969',
		17,
		'barley with tarmu grain at 1:1 (PF 276); tarmu with sheep at 7½: 1 (PF 376)'
	),
	book(
		'hallock-1969',
		17,
		'In the period of the treasury texts one sheep was valued at three shekels of silver'
	),
	book('hallock-1969', 17, 'we may arrive at .3 shekel as the normal value of one BAR of barley'),
	book('hallock-1969', 5, 'when tarmu (wheat?) or various fruits replace barley as rations'),
	book('hallock-1969', 1, 'in the years 509-494 B'),
	KURRU_CITE
];
const persepolisTarmu = (): AncientAnchor => ({
	year: -500.5,
	span: 7.5,
	value: shekelsPerHl(0.4, 0.1),
	low: shekelsPerHl(0.4, 0.1),
	high: shekelsPerHl(0.3, 0.1),
	tier: 'E',
	alone: true,
	source: 'hallock-1969',
	note: `Tarmu grain (perhaps wheat) at Persepolis, 509–494 BCE: 7½ BAR to a sheep and equal to barley; at the Treasury’s 3 shekels a sheep, 0.4 shekel a BAR (10 qa, about 10 litres), ${((0.4 * BABYLON_SHEKEL_G) / 0.1).toFixed(1)} g of silver a hectolitre (derived, at 8.4 g a shekel), down to ${((0.3 * BABYLON_SHEKEL_G) / 0.1).toFixed(1)} g at Hallock’s normal barley value. Derived through sheep at the Treasury’s later rate. ${PERSEPOLIS_TARMU_CITES.map(citeText).join(' ')}`
});
/**
 * Wheat in Athens, about 340–330 BCE: in a dearth, when wheat "reached sixteen drachmae", importers
 * sold it "at the normal price of five drachmae a medimnus" (Demosthenes 34.39, before Alexander's
 * sack of Thebes in 335 BCE, as the speaker orders them). The normal price, at Athens's 51.84 litres
 * a medimnos. D: a speech, and the date is approximate.
 */
const DEMOSTHENES_WHEAT_CITES = [
	doc(
		'murray-dem34',
		'when grain earlier advanced in price and reached sixteen drachmae, we imported more than ten thousand medimni of wheat, and measured it out to you at the normal price of five drachmae a medimnus'
	),
	doc('murray-dem34', 'when Alexander entered Thebes'),
	ATHENS_WHEAT_CITES[1]!
];
const demosthenesWheat = (): AncientAnchor => ({
	year: -334,
	span: 5,
	value: inSilver(MEDIMNOS_LITRES / 5 / 100, ATTIC_DRACHMA_G),
	tier: 'D',
	source: 'murray-dem34',
	note: `Wheat in Athens, about 340–330 BCE: the normal price of 5 drachmas a medimnos, in a speech of Demosthenes, which sets a dearth at 16 drachmas before Alexander took Thebes (335 BCE); ${(MEDIMNOS_LITRES / 5).toFixed(1)} litres a drachma at 51.84 litres a medimnos (derived), stated in silver at the drachma’s 4.31 g. ${DEMOSTHENES_WHEAT_CITES.map(citeText).join(' ')}`
});
/**
 * Wheat in Ptolemaic Egypt, 271–61 BCE: Egypt is wheat's one region from the 3rd century BCE to the
 * 3rd CE, the best-documented market of antiquity (Rathbone and von Reden 2015, Table A8.6). Each
 * price is read in its papyrus in the Duke Databank (CC BY 3.0), and those of one period grouped as
 * one point at their median. Under the silver standard (to about 220 BCE) a drachma is a silver
 * drachma; later prices are in bronze drachmas, turned into silver by von Reden's model of the
 * tariff (her Table 8.1: 60 to 1 in 200–183 BCE; 300, 400 or 600 to 1 after 130 BCE, at 600 as she
 * has these, with 300 as the low end). 3.56 g a drachma and 40 litres an artaba (derived).
 * Left out: her rows whose papyrus does not name wheat (P.Hib. I 100, whose other side is barley;
 * BGU VII 1536), or whose sum is ambiguous (P.Lond. VII 2002, P.Cair.Zen. IV 59699), or that are
 * dated only to a century (P.Petr. III 47), or were not found (SB V 7617, whose
 * Databank text, P.Mil. II 27, has no such line; Botti, demotic). D: single payments, some not market sales, and the bronze tariff is a model.
 * E (R-090, 2026-12-24): prices sued for, valued in a petition, paid ahead of delivery or on credit;
 * and 97–61 BCE, one span since two of its papyri have two possible dates 33 years apart, in
 * silver at the rates the papyri themselves give.
 */
const PTOLEMAIC_DRACHMA_G = 3.56;
const PTOLEMAIC_ARTABA_HL = 0.4;
const PTOLEMAIC_WHEAT_CITES = [
	bookText(
		'rathbone-vonreden-2015',
		'To translate the Egyptian price levels from different periods into grams of silver, we have used the model set out in Table 8.1.'
	),
	bookText('rathbone-vonreden-2015', '1 silver drachma = 60 dr. bronze'),
	bookText('rathbone-vonreden-2015', '1 silver drachma = 2 dr. bronze'),
	bookText('rathbone-vonreden-2015', '1 silver drachma = 120 dr. bronze'),
	bookText('rathbone-vonreden-2015', '1 silver drachma = 240 dr. bronze'),
	bookText(
		'rathbone-vonreden-2015',
		'large pieces equivalent to 20 and 60 silver drachmas in gold'
	),
	bookText(
		'rathbone-vonreden-2015',
		'Thus we have evidence for silver drachmas being reckoned at 300, 400 and 600 dr. bronze.'
	),
	bookText(
		'rathbone-vonreden-2015',
		'In 310 BC the Ptolemaic silver drachma was reduced from its former Attic weight of 4.32 g to 3.9 g, and then to 3.56 g in 306/5 BC.'
	),
	bookText('rathbone-vonreden-2015', 'we round up the Roman-period value to an approximate 40 l.'),
	bookText(
		'rathbone-vonreden-2015',
		'The entries of Table A8.6 come closest to market prices, but not all figures represent prices paid for grain in a market.'
	)
];
/** One payment: silver drachmas an artaba, what the papyrus says, and the citation. */
type Payment = [drachmas: number, what: string, cite: Citation];
/** What sets an estimate apart: its ends in silver drachmas an artaba, and why it is E. */
interface Estimate {
	cheap?: number;
	dear?: number;
	why: string;
	/** How the money was turned into silver, where not by the tariff. */
	money?: string;
}
/** [year BCE (the point's centre), half-width, bronze to a silver drachma (1 if silver), payments, estimate]. */
const PTOLEMAIC_WHEAT: [number, number, number, Payment[], Estimate?][] = [
	[
		270,
		0,
		1,
		[
			[
				4 + 5 / 6,
				'P.Hib. I 110: 294 artabas of wheat “sold at 4 drachmas 5 obols”',
				doc('ddbdp-p-hib-1-110', ['πυρῶν ἀρτάβας ϙ', 'ἐπράθησαν ἀνὰ δραχμὰς δ πεντώβολον'])
			]
		]
	],
	[
		256,
		0,
		1,
		[
			[
				20 / 7,
				'P.Mich. I 28 (Aphroditopolis, 256 BCE): 241 artabas of wheat sold at “7 to the gold piece”, taken as the piece of 20 silver drachmas',
				doc('ddbdp-p-mich-1-28', [
					'ἀπεδόμεθα πάντα τὸν ὑπάρχοντα πυρὸν',
					'εἰς ζ τοῦ χρυσοῦ ἀρτάβας σμα'
				])
			]
		]
	],
	[
		251.5,
		2.5,
		1,
		[
			[
				1 + 1 / 6,
				'P.Lond. VII 1974 (254 BCE): 5 artabas of wheat at 1 drachma 1 obol',
				doc('ddbdp-p-lond-7-1974', ['καὶ πυρῶν ἀρτάβας ε', 'ἀνὰ δραχμὴν α ὀβολὸν'])
			],
			[
				3,
				'P.Lond. VII 1996 (about 250 BCE): 135¼ artabas of wheat at 3 drachmas',
				doc('ddbdp-p-lond-7-1996', ['λοιπαὶ ἀρτάβαι ρλε δ', 'ἀνὰ δραχμὰς γ δραχμὰς υε'])
			],
			[
				5 + 1 / 3,
				'P.Cair.Zen. III 59320 (Alexandria, 249 BCE): a shortfall of grain shipped from the Arsinoite charged at 5 drachmas 2 obols an artaba',
				doc('ddbdp-p-cair-zen-3-59320', [
					'τοῦ καταχθέντος σίτου',
					'ἐγδείας ἀρτάβης α δραχμαὶ ε διώβολον'
				])
			],
			[
				3,
				'P.Sorb. I 33 (mid-3rd century BCE): a letter that grain is “found at three drachmas”',
				doc('ddbdp-p-sorb-1-33', ['εὑρίσκοντα τὸν σῖτον δρα', 'χμὰς τρεῖς'])
			]
		]
	],
	[
		209,
		0,
		2,
		[
			[
				3000 / 500 / 2,
				'P.Heid. VI 383 (209 BCE): 3,000 bronze drachmas received as the price of 500 artabas of wheat, to be delivered within a month',
				doc('ddbdp-p-heid-6-383', [
					'τιμὴν πυρῶν ἀρταβῶν πεντακοσίων χαλκοῦ δραχμὰς τρισχιλίας',
					'ἕως Φαῶφι δεκάτης'
				])
			]
		],
		{ why: 'the price was paid ahead of the delivery, and the tariff of 2 is a model' }
	],
	[
		191,
		4,
		60,
		[
			[
				180 / 60,
				'P.Köln V 217 (Memphis, 195 BCE): white wheat sold at 170 bronze drachmas, “the same selling in the market at 180”',
				doc('ddbdp-p-koeln-5-217', [
					'πυροῦ λευκοῦ ἀρτάβαι',
					'ἀνὰ ρο πωλουμένου τοῦ ὁμοίου τῆι ἀγορᾶι δραχμῶν ρπ'
				])
			],
			[
				155 / 60,
				'BGU VII 1532 (Philadelphia, 193–187 BCE): 308 artabas of wheat at 155 bronze drachmas',
				doc('ddbdp-bgu-7-1532', 'πυροῦ ἀρτάβαι τη αἱ ἀνὰ δραχμὰς ρνε')
			],
			[
				180 / 60,
				'BGU VII 1532: 250 artabas more at 180',
				doc('ddbdp-bgu-7-1532', 'ἄλλαι πυροῦ ἀρτάβαι σν ἀνὰ δραχμὰς ρπ')
			]
		]
	],
	[
		183.5,
		0.5,
		120,
		[
			[
				350 / 120,
				'P.Trier I 5 (184–183 BCE): 350 bronze drachmas sued for by the artaba, “as wheat sells in the market at Herakleopolis”',
				doc('ddbdp-p-trier-1-5', 'πυρὸς ἐν τῆι ἐν Ἡρακλέους πόλει ἀγορᾶι')
			],
			[
				375 / 120,
				'P.Trier I 6: 375 an artaba, in a like suit',
				doc('ddbdp-p-trier-1-6', 'ἑκάστης τῶν πυρῶν δραχμὰς τοε')
			]
		],
		{
			dear: 375 / 60,
			why: 'the prices were set in loan contracts, and the tariff doubled about then (the range’s dear end is at 60)'
		}
	],
	[
		145,
		0,
		240,
		[
			[
				700 / 240,
				'P.Tebt. III 743 (145 BCE): a petition values two lots of wheat at 700 bronze drachmas an artaba',
				doc('ddbdp-p-tebt-3-743', ['ὧν τιμὴ ἀνὰ ψ τάλαντα', 'ἄλλας πυροῦ ἀρτάβας χ'])
			]
		],
		{ why: 'it is a petitioner’s valuation, not a sale' }
	],
	[
		131,
		0,
		240,
		[
			[
				(6 * 6000 + 4000) / 100 / 240,
				'SB VI 9420 (131 BCE): 6 talents 4,000 drachmas of bronze, by a loan contract, as the price of 100 artabas of wheat',
				doc('ddbdp-sb-6-9420', 'δανείου χαλκοῦ τάλαντα ϛ δραχμὰς Δ τιμὴν πυροῦ ρ')
			]
		],
		{
			cheap: 400 / 300,
			why: 'it was a sale on credit, and the tariff rose about then (the range’s cheap end is at 300)'
		}
	],
	[
		118,
		0,
		600,
		[
			[
				(30 * 6000) / 150 / 600,
				'P.Grenf. I 22 (the Thebaid, 118 BCE): 30 talents of bronze from the price of 150 artabas of grain (sitos), 1,200 bronze drachmas an artaba, which von Reden counts as wheat',
				doc('ddbdp-p-grenf-1-22', ['ἑκατὸν πεντήκον', 'ἐκ δραχμῶν τάλαντα λ'])
			]
		]
	],
	[
		112,
		0,
		600,
		[
			[
				1200 / 600,
				'P.Tebt. V 1151, formerly P.Tebt. I 112 (Kerkeosiris, 112 BCE): a local office’s “price of 10 artabas of wheat at 1,200” bronze drachmas',
				doc('ddbdp-p-tebt-5-1151', 'τιμῆς πυροῦ ἀρταβῶν ι ἀνὰ Ασ')
			]
		]
	],
	[
		100,
		0,
		600,
		[
			[
				1080 / 600,
				'SB XVI 12675 (Tebtynis, 100 BCE?): wheat at 1,080 bronze drachmas an artaba',
				doc('ddbdp-sb-16-12675', 'ἀνὰ Απ πυροῦ ἀρταβῶν')
			]
		]
	],
	[
		99,
		0,
		600,
		[
			[
				1680 / 600,
				'P.Tebt. I 117 (Kerkeosiris?, 99 BCE): “the price of wheat, 1 artaba, 1,680” bronze drachmas, and 2 artabas at the same',
				doc('ddbdp-p-tebt-1-117', ['τιμῆς πυροῦ ἀρτάβης α Αχπ', 'ἀνὰ Αχπ γίνονται Γτξ'])
			]
		]
	],
	[
		79,
		18,
		1,
		[
			[
				8 / 2,
				'P.Tebt. I 120 (97 or 64 BCE): 2 artabas of wheat for 8 silver drachmas',
				doc('ddbdp-p-tebt-1-120', 'τιμῆς πυροῦ ἀρταβῶν β δραχμαὶ η')
			],
			[
				(4 * 1800) / 1950,
				'the same account: 2½ artabas at 1,800 bronze drachmas, where 4 silver drachmas are 1,950',
				doc('ddbdp-p-tebt-1-120', ['πυροῦ ἀρταβῶν β 𐅵 ἀνὰ Αω Δφ', 'δραχμαὶ δ Αϡν'])
			],
			[
				(4 * 1500) / 1600,
				'P.Tebt. I 121 (94 or 61 BCE): a sixth of an artaba of wheat for 250 bronze drachmas and a third for 500, 1,500 an artaba, where 4 silver drachmas are 1,600',
				doc('ddbdp-p-tebt-1-121', ['ἀργυρίου δραχμαὶ δ Αχ', 'τιμὴν πυροῦ ϛ σν, ὁμοίως τιμῆς γ φ'])
			],
			[
				(4 * 2000) / 1950,
				'P.Tebt. I 109 (93 BCE): 3 artabas sold ahead at 2,000 bronze drachmas each, at P.Tebt. I 120’s rate',
				doc('ddbdp-p-tebt-1-109', 'ἑκάστην χαλκοῦ δραχμῶν δισχιλίων')
			]
		],
		{
			cheap: 1500 / 600,
			why: 'two of the three papyri have two possible dates (the range’s cheap end is 1,500 bronze drachmas at 600)',
			money:
				'silver drachmas at the papyri’s own rates of 1,600 to 1,950 bronze drachmas to 4 of silver'
		}
	]
];
const ptolemaicGrams = (drachmas: number) => (drachmas * PTOLEMAIC_DRACHMA_G) / PTOLEMAIC_ARTABA_HL;
const ptolemaicWheat = (): AncientAnchor[] =>
	PTOLEMAIC_WHEAT.map(([bce, span, tariff, payments, estimate]) => {
		const grams = payments.map(([dr]) => ptolemaicGrams(dr)).sort((a, b) => a - b);
		const median = grams[Math.floor((grams.length - 1) / 2)]!;
		// The range: the payments' spread, and for a single bronze price, the tariff at 300 to 1.
		const top = estimate?.dear
			? ptolemaicGrams(estimate.dear)
			: grams.length > 1
				? grams.at(-1)!
				: tariff >= 300
					? median * (tariff / 300)
					: median;
		const bottom = estimate?.cheap ? ptolemaicGrams(estimate.cheap) : grams[0]!;
		const how =
			tariff === 1
				? (estimate?.money ?? 'silver drachmas')
				: `bronze drachmas at ${tariff} to the silver drachma${tariff >= 300 ? ' (twice the silver at 300)' : ''}`;
		return {
			year: 1 - bce,
			span,
			value: perOunce(median),
			...(top !== bottom ? { low: perOunce(top), high: perOunce(bottom) } : {}),
			tier: estimate ? ('E' as const) : ('D' as const),
			source: 'rathbone-vonreden-2015',
			note: `Wheat in Egypt, ${span ? `${Math.ceil(bce + span)}–${Math.floor(bce - span)}` : bce} BCE: ${median.toFixed(1)} g of silver a hectolitre${grams.length > 1 ? `, the median of ${grams.length} prices (${grams[0]!.toFixed(1)}–${grams.at(-1)!.toFixed(1)} g)` : ''}, in ${how}, at 3.56 g a drachma and 40 litres an artaba (derived). ${payments.map(([, what]) => what).join('; ')}. ${estimate ? `An estimate: ${estimate.why}. ` : ''}${[...payments.map(([, , cite]) => cite), ...PTOLEMAIC_WHEAT_CITES].map(citeText).join(' ')}`
		};
	});
const ATHENS_WAGE_CITES = [
	wiki(
		'Ancient drachma',
		'Before the Peloponnesian War (beginning in 431), which caused significant inflation, a laborer might earn one-third of a drachma per day.'
	)
];
/**
 * A labourer's day in Rome, late Republic to early Empire: a denarius (Wikipedia, "c. 27 BC"; the
 * gospels' day wage, Matthew 20:2, c. 30 CE). D. Placed at 27 BCE (astronomical −26), ± 100 years:
 * from 126 BCE to 74 CE, where Harper's papyri begin.
 */
const ROME_WAGE_CITES = [
	wiki('Denarius', 'a common soldier or unskilled laborer would be paid 1 denarius/day'),
	wiki('Denarius', "the gospels refer to the denarius as a day's wage for a common laborer")
];
/**
 * Athens after 429 BCE: workers on state projects had a drachma a day, whatever their craft
 * (Wikipedia, "Economy of ancient Greece"; Thucydides' trireme crews had the same at the end of
 * the 5th century, "Tetradrachm"). D. 400 BCE ± 30: 430 to 370 BCE, meeting the earlier point.
 */
const ATHENS_STATE_WAGE_CITES = [
	wiki(
		'Economy of ancient Greece',
		'In Athens, those who worked on state projects were paid one drachma per day, no matter what craft they practised.'
	),
	wiki('Tetradrachm', 'Thucydides records pay of one drachm per man per day for a trireme crew')
];
const athensStateWage = (): AncientAnchor => ({
	year: -399,
	span: 30,
	value: 1,
	tier: 'D',
	source: 'wiki-attic',
	note: `A day’s work in Athens after 429 BCE: a drachma, paid to those on state projects whatever their craft, and to a trireme’s crew at the end of the 5th century. ${ATHENS_STATE_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XAR'
});
/**
 * Rome in Polybius' time (about 150 BCE): a foot soldier's pay, two obols, a third of a denarius a
 * day, food and clothing deducted (Wikipedia, "Roman army of the mid-Republic"). A soldier's pay
 * stands for unskilled work, as the serjeant's does in 1164. D. 150 BCE ± 25.
 */
const POLYBIUS_WAGE_CITES = [
	wiki(
		'Roman army of the mid-Republic',
		'At the time of Polybius, pay was set at two obols, or a third of a drachma (denarius after 211 BC) per day'
	)
];
/**
 * The Hellenistic Aegean, 3rd century BCE: craftsmen on Delos had 1.5–2 Attic drachmas a day, and
 * Pakkanen (2023, p. 7) takes a drachma for a manual labourer at Didyma on that ground. An
 * estimate, not a recorded wage: D. 250 BCE ± 75 (324 to 174 BCE).
 */
const DELOS_WAGE_CITES = [
	book('pakkanen-2023', 7, 'before stabilising to 1.5–2 Attic drachmas on Delos'),
	book(
		'pakkanen-2023',
		7,
		'I will in the following use 2 Attic drachmas as day wage for a skilled worker and 1 drachma for a manual labourer'
	)
];
/**
 * Athens about 330 BCE, the years of the dermatikon accounts: unskilled labourers had about 1½
 * drachmas a day (Rasmussen 2024, p. 34, CC BY 3.0). D (a round figure from a survey). 333 BCE ±
 * 37: 370 to 296 BCE, between the drachma of the late 5th century and the Delos estimate.
 */
const ATHENS_330_WAGE_CITES = [
	book('rasmussen-2024', 34, 'unskilled labourers were around 1½ drachmas per day')
];
/**
 * Roman Egypt, 215–259 CE: a bricklayer's assistant had 2 drachmas a day in 215, and labourers
 * the same in 258/59 (West 1916, p. 297). At Harper's 4 drachmas a tetradrachm and a tetradrachm a
 * denarius, half a denarius: 2 days a denarius. D (two papyri). 237 CE ± 25.
 */
const EGYPT_237_WAGE_CITES = [
	book(
		'west-1916',
		297,
		"In 215 A.D. we find a bricklayer's assistant earning 2 drachmae per day; an amount that is paid to an ordinary laborer in 258/59 A.D."
	)
];
/**
 * Roman Egypt, 178/79 CE: labourers at 8 obols a day (West 1916, p. 304, from B.G.U. 359), after
 * Harper's wages end in 174. In denarii at 28 obols a denarius (Harper's Table 2): 3.5 days a
 * denarius, converted at the coin's own silver of the day, not Harper's nominal 3.36 g. D. 179 CE
 * ± 12.
 */
const EGYPT_179_WAGE_CITES = [book('west-1916', 304, '178/9 A.D. laborers per day 8 ob.')];
/**
 * Egypt, 314 CE: casual labour at 400 to 650 drachmas a day (Banaji 2001, p. 66, from CPR VIII
 * 22), 100 to 162.5 denarii at four drachmas to the denarius. D. 314 ± 4.
 */
const CASUAL_314_CITES = [
	book(
		'banaji-2001',
		66,
		'In CPR VIII 22, dated 314, the daily wages of casual labour vary from 400 to 650 drachmas.'
	)
];
const casual314Wage = (): AncientAnchor => ({
	year: 314,
	span: 4,
	value: 4 / Math.sqrt(400 * 650),
	low: 4 / 650,
	high: 4 / 400,
	tier: 'D',
	source: 'banaji-2001',
	note: `Casual labour in Egypt in 314 CE: 400 to 650 drachmas a day, 100 to 162.5 denarii at four drachmas to the denarius. ${[...CASUAL_314_CITES, OBOL_CITE].map(citeText).join(' ')}`,
	hub: 'X-XRD'
});
/**
 * The solidus, 315–549 CE: casual urban workers "in the Byzantine period" usually had a keration
 * (a 24th of a solidus) a day (Banaji 2001, p. 66): 24 days a solidus, near Morrisson and Cheynet's
 * 25 from 550. His sources are of the 6th and 7th centuries, so for the 4th and 5th: D.
 */
const KERATION_CITES = [
	book(
		'banaji-2001',
		66,
		'There is abundant evidence to show that the usual earnings of casual workers in urban employment (in the Byzantine period) was 1 keration per day even for strenuous jobs like construction and stone-cutting.'
	)
];
const kerationWage = (): AncientAnchor => ({
	year: 432,
	span: 117,
	value: 24,
	tier: 'D',
	source: 'banaji-2001',
	note: `A casual labourer’s day in the late Roman empire: a keration, a 24th of a solidus, so 24 days a solidus. ${KERATION_CITES.map(citeText).join(' ')} Its evidence is of the 6th and 7th centuries.`,
	hub: 'X-XRS'
});
const egypt179Wage = (): AncientAnchor => ({
	year: 179,
	span: 12,
	value: 28 / 8,
	tier: 'D',
	source: 'west-1916',
	note: `A labourer’s day in Roman Egypt, 178/79 CE: 8 obols, at 28 obols to the denarius. ${[...EGYPT_179_WAGE_CITES, OBOL_CITE].map(citeText).join(' ')} Egypt’s wages stand for the empire’s.`,
	hub: 'X-XRD'
});
const egypt237Wage = (): AncientAnchor => ({
	year: 237,
	span: 25,
	value: 2,
	tier: 'D',
	source: 'west-1916',
	note: `A labourer’s day in Roman Egypt, 215–259 CE: 2 drachmas, half a denarius at four Egyptian drachmas to the denarius. ${[...EGYPT_237_WAGE_CITES, OBOL_CITE].map(citeText).join(' ')} Egypt’s wages stand for the empire’s.`,
	hub: 'X-XRD'
});
const athens330Wage = (): AncientAnchor => ({
	year: -332,
	span: 37,
	value: 1 / 1.5,
	tier: 'D',
	source: 'rasmussen-2024',
	note: `A labourer’s day in Athens about 330 BCE: about one and a half drachmas. ${ATHENS_330_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XAR'
});
const delosWage = (): AncientAnchor => ({
	year: -249,
	span: 75,
	value: 1,
	tier: 'D',
	source: 'pakkanen-2023',
	note: `A labourer’s day in the Hellenistic Aegean, 3rd century BCE: about a drachma, a scholar’s estimate from the building accounts of Delos, where craftsmen had one and a half to two Attic drachmas. ${DELOS_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XAR'
});
const polybiusWage = (): AncientAnchor => ({
	year: -149,
	span: 25,
	value: 3,
	tier: 'D',
	source: 'wiki-denarius',
	note: `A foot soldier’s day in Rome about 150 BCE: two obols, a third of a denarius, while under arms, with food and clothing deducted. A soldier’s pay stands for unskilled work. ${POLYBIUS_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XRD'
});
const romeWage = (): AncientAnchor => ({
	year: -26,
	span: 100,
	value: 1,
	tier: 'D',
	source: 'wiki-denarius',
	note: `A labourer’s day in Rome, late Republic and early Empire (about 27 BCE): a denarius. The gospels take a denarius as a common labourer’s day wage (Matthew 20:2). A legionary’s pay was 225 denarii a year before 84 CE, about 0.6 a day (derived), and 300 from 84 (Duncan-Jones 1994, Table 3.2, in sesterces); later rises are disputed. ${ROME_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XRD'
});
const athensWage = (): AncientAnchor => ({
	year: -440,
	span: 10,
	value: 3,
	tier: 'D',
	source: 'wiki-attic',
	note: `A labourer’s day in Athens before the Peloponnesian War (431 BCE): a third of a drachma. ${ATHENS_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XAR'
});

/**
 * The Babylonian shekel, a weight of silver: about 8.4 g (C; local standards ran from 7 to 17 g).
 * Hammurabi's laws set unskilled work at about ten shekels a year: over 250 to 360 working
 * days, 25 to 36 days a shekel, D. That matches law 273's 6 and 5 grains (of 180) a day.
 */
/**
 * The Venetian ducat: 3.545 g of 99.47% gold, unchanged from 1284 to 1797, B. The Spanish
 * dollar: 25.561 g of silver from 1497, 24.809 g from 1728, 24.443 g from 1772 (its true
 * fineness then perhaps 0.89, not 0.9028: 24.08 g), B.
 */
/** The florin: 3.499 g of fine gold, unchanged 1252–1533, B. */
const FLORIN_STANDARDS: Standard[] = [
	{
		years: [1252, 1533],
		grams: 3.499,
		tier: 'B',
		how: 'The Florentine florin: 54 grains (3.499 g) of fine gold, unchanged from 1252 to 1533.',
		cites: [
			wiki(
				'Florin',
				'struck from 1252 to 1533 with no significant change in its design or metal content standard during that time'
			),
			wiki(
				'Florin',
				"It had 54 grains (3.499 grams, 0.1125 troy ounces) of nominally pure or 'fine' gold"
			)
		],
		source: 'wiki-florin'
	}
];
/** English Wikipedia ("Florin") on the Rhenish gulden: 3.54 g at 98% in 1354, 3.51 g at 79% by 1419, 3.240 g at 77% by 1626. */
const RHENISH = (quote: string) => wiki('Florin', quote);
/**
 * The Rhenish gulden's standards from German Wikipedia ("Rheinischer Gulden"), its ideal
 * weights worked out from "Der Schlüßel zu des Teutschen Reichs Münz-Archiv": coins often fell
 * short of them (a valuation day of 1551 found German gulden at 15 carats).
 */
const DE_GULDEN = (quote: string) => doc('dewiki-rheinischer-gulden', quote);
const DE_IDEAL = DE_GULDEN(
	'Alle diese und die nachfolgenden Gewichtsangaben sind Idealwerte, die sich rein rechnerisch aus den Angaben in Der Schlüßel zu des Teutschen Reichs Münz-Archiv ergeben.'
);
const DE_STEPS = DE_GULDEN(
	'der Goldanteil wurde jedoch über 22½ Karat 1399 (= 3,322 g), 22 Karat 1409 (= 3,248 g) bis auf 20 Karat (= 2,952 g) abgesenkt'
);
const RHGULDEN_STANDARDS: Standard[] = [
	{
		years: [1354, 1385],
		grams: 3.469,
		tier: 'B',
		how: 'The electors’ first gulden: a true florin, 66 to the Cologne mark of 233.856 g, 23½ carats: 3.469 g of fine gold (the same as the florin’s 3.54 g at 98%).',
		cites: [
			DE_GULDEN(
				'66 von ihnen gingen auf die Kölner Mark von 233,856 g, das Raugewicht betrug also 3,543 g, der Feingehalt von 23½ Karat bedeutete ein Feingewicht von 3,469 g.'
			),
			RHENISH(
				'under a series of monetary conventions starting in 1354, initially at a standard practically identical to the Florentine florin (98% gold, 3.54 g)'
			)
		],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1386, 1398],
		grams: 3.396,
		tier: 'C',
		how: 'From the Rhine Mint Union of 1386, 23 carats: 3.396 g.',
		cites: [
			DE_GULDEN('gründete mit den drei Erzbischöfen 1386 den Rheinischen Münzverein'),
			DE_GULDEN(
				'Aber schon mit Gründung des Münzvereines wurde der Feingehalt auf 23 Karat reduziert (= 3,396 g Gold)'
			),
			DE_IDEAL
		],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1399, 1408],
		grams: 3.322,
		tier: 'C',
		how: 'From 1399, 22½ carats: 3.322 g.',
		cites: [DE_STEPS, DE_IDEAL],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1409, 1416],
		grams: 3.248,
		tier: 'C',
		how: 'From 1409, 22 carats: 3.248 g.',
		cites: [DE_STEPS, DE_IDEAL],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1417, 1419],
		grams: 2.952,
		tier: 'C',
		how: 'By 1417, 20 carats: 2.952 g (the electors told the emperor 22, having secretly agreed on 20).',
		cites: [
			DE_STEPS,
			DE_GULDEN(
				'Als sie dem Kaiser 1417 mitteilten, ihren Gulden zu 22 Karat ausbringen zu wollen, hatten sie sich untereinander in einer geheimen Zusatzvereinbarung schon längst auf 20 Karat geeinigt.'
			),
			DE_IDEAL
		],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1420, 1489],
		grams: (2.805 + 2.723) / 2,
		low: 2.723,
		high: 2.805,
		tier: 'C',
		how: '1420–1490, 19 carats, the coin lightened from 66 to 68 to the mark: from 2.80 g to 2.723 g of fine gold (English Wikipedia’s 1419 figure, 2.76 g, falls between).',
		cites: [
			DE_GULDEN(
				'Von 1420 bis 1490 sollte der Feingehalt 19 Karat betragen, allerdings wurde das Raugewicht nach und nach verringert, von 66 Stück pro Gewichtsmark auf 68, was am Ende dieses Zeitraums ein Gesamtgewicht von 3,439 g und ein Feingewicht von 2,723 g bedeutete.'
			),
			RHENISH(
				'By 1419, the weight had been slightly reduced (to 3.51 grams) and the alloy was substantially reduced (to 79% gold).'
			),
			DE_IDEAL
		],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1490, 1558],
		grams: 2.527,
		tier: 'C',
		how: 'From 1490 (adopted by the Diet of Worms, 1495), 71⅓ to the mark at 18½ carats: 2.527 g.',
		cites: [
			DE_GULDEN(
				'Auf dem Reichstags zu Worms 1495 wurden die von den rheinischen Kurfürsten 1490 festgelegten Werte übernommen: Aufzahl 71⅓ auf die raue Mark (= 3,278 g) und Feingehalt 18½ Karat (= 2,527 g).'
			),
			DE_IDEAL
		],
		source: 'dewiki-rhgulden'
	},
	{
		years: [1559, 1626],
		grams: 2.5,
		tier: 'B',
		how: 'From 1559, 1/72 of a Cologne mark at 18½ carats: 2.50 g of fine gold; in 1626, 3.240 g at 77% (2.49 g).',
		cites: [
			wiki(
				'Rhenish gulden',
				'In 1559 the latter was prescribed as 1⁄72nd a Cologne Mark of gold, 181⁄2 karats - hence, 2.50 g fine gold.'
			),
			wiki(
				'Rhenish gulden',
				'This standard Rhenish gulden was minted until the 18th century, and was minted concurrently with the gold ducat.'
			),
			RHENISH(
				'By 1626, the alloy had been slightly reduced again (to 77% gold), while the weight was more substantially reduced (to 3.240 g).'
			)
		],
		source: 'wiki-florin'
	}
];
/**
 * The Tuscan fiorino: 1⅔ Tuscan lire of 3.78 g (6.30 g of silver), and 1.4 Italian lire of 4.5 g
 * at its end (6.30 g): the two rates agree.
 */
const TUSCAN_LIRA_SILVER = 3.78;
const TUSFIORINO_STANDARDS: Standard[] = [
	{
		years: [1826, 1859],
		grams: (5 / 3) * TUSCAN_LIRA_SILVER,
		tier: 'C',
		how: 'The fiorino of 1⅔ Tuscan lire, at the lira’s 3.78 g of silver; at its end it was 1.4 Italian lire of 4.5 g, the same 6.3 g.',
		cites: [
			wiki(
				'Tuscan fiorino',
				'The fiorino replaced the Tuscan lira at a rate of 1+2⁄3 lire = 1 fiorino.'
			),
			wiki(
				'Tuscan lira',
				'In 1803 the Tuscan lira was equivalent to 0.84 French francs, 0.84 Italian lira, or 3.78 grams of fine silver.'
			),
			wiki('Tuscan fiorino', 'with 1 fiorino = 1.4 Italian lire')
		],
		source: 'wiki-tuscany'
	}
];
const DUCAT_STANDARDS: Standard[] = [
	{
		years: [1284, 1797],
		grams: 3.545 * 0.9947,
		tier: 'B',
		how: 'The Venetian ducat: 3.545 g of 99.47% gold, on its standard of 1284 until 1797.',
		cites: [
			wiki(
				'Ducat',
				'The Venetian ducat contained 3.545 grams of 99.47% fine gold, the highest purity medieval metallurgy could produce.'
			),
			wiki(
				'Ducat',
				'All of these coins continued to use the designs and weight standards of the original 1284 ducat.'
			)
		],
		source: 'wiki-ducat'
	}
];
/**
 * The ryō by the koban, its one-ryō gold coin (R-038). Each recoinage's legal weight and gold
 * content, from Japanese Wikipedia's list (after the Ōkurashō's 1875 tables and contemporary
 * records); Ueda (1993, Table A-1) gives the same to rounding. A monme is taken as 3.75 g, its
 * Meiji value. Each issue holds from its year until the next, though older koban circulated beside
 * newer ones at their own prices, so C. Silver, 13–43% of the alloy, is left out.
 */
const MONME = 3.75;
const JA_KOBAN = (quote: string) => doc('jawiki-koban', quote);
const MONME_CITE = wiki(
	'Momme (unit)',
	'Since the Meiji era 1 momme has been reformed to equal exactly 3.75 grams in SI units.'
);
function koban(
	years: [Year, Year],
	name: string,
	monme: number,
	gold: number | [number, number],
	quote: string
): Standard {
	const [lo, hi] = typeof gold === 'number' ? [gold, gold] : gold;
	const g = (pct: number) => (monme * MONME * pct) / 100;
	const range = lo === hi ? `${lo}%` : `${lo}–${hi}%`;
	return {
		years,
		grams: (g(lo) + g(hi)) / 2,
		...(lo === hi ? {} : { low: g(lo), high: g(hi) }),
		tier: 'C',
		how: `The ${name} koban, one ryō: ${monme} monme (${(monme * MONME).toFixed(2)} g) at ${range} gold, ${lo === hi ? `${g(lo).toFixed(2)} g` : `${g(lo).toFixed(2)}–${g(hi).toFixed(2)} g`} of gold. Older koban still passed at their own prices.`,
		cites: [JA_KOBAN(quote), MONME_CITE],
		source: 'jawiki-koban'
	};
}
const RYO_STANDARDS: Standard[] = [
	koban(
		[1601, 1694],
		'Keichō',
		4.76,
		[84.3, 86.8],
		'（慶長6年（1601年）頃、14,727,055両（推定値）、4.76匁、84.3%→86.8%）'
	),
	koban(
		[1695, 1709],
		'Genroku',
		4.76,
		57.4,
		'（元禄8年（1695年）9月、13,936,220両1分、4.76匁、57.4%）'
	),
	koban([1710, 1713], 'Hōei', 2.5, 84.3, '（宝永7年（1710年）4月、11,515,500両、2.5匁、84.3%）'),
	koban([1714, 1735], 'Kyōhō', 4.76, 86.8, '（正徳4年（1714年）8月、8,280,000両、4.76匁、86.8%）'),
	koban(
		[1736, 1818],
		'Genbun',
		3.5,
		65.7,
		'（元文元年（1736年）5月、17,435,711両1分、3.5匁、65.7%）'
	),
	koban([1819, 1836], 'Bunsei', 3.5, 56.4, '（文政2年（1819年）6月、11,043,360両、3.5匁、56.4%）'),
	koban([1837, 1858], 'Tenpō', 3, 56.8, '（天保8年（1837年）7月、8,120,450両、3匁、56.8%）'),
	koban([1859, 1859], 'Ansei', 2.4, 56.8, '（安政6年（1859年）5月、351,000両、2.4匁、56.8%）'),
	koban([1860, 1871], 'Man’en', 0.88, 56.8, '（万延元年（1860年）2月、666,700両、0.88匁、56.8%）')
];
/**
 * The silver monme: chōgin and mameita silver paid by weight, so a monme of it held 3.75 g times
 * its issue's fineness (Japanese Wikipedia's list of chōgin issues, after the Ōkurashō's records).
 * Each issue holds from its year until the next. C: older silver passed beside newer at a premium,
 * and the monme of the Edo period was about 3.73 g, not quite the Meiji 3.75 g.
 */
const JA_CHOGIN = (quote: string) => doc('jawiki-chogin', quote);
function chogin(
	years: [Year, Year],
	name: string,
	fine: number | [number, number],
	quote: string
): Standard {
	const [lo, hi] = typeof fine === 'number' ? [fine, fine] : fine;
	const g = (pct: number) => (MONME * pct) / 100;
	return {
		years,
		grams: (g(lo) + g(hi)) / 2,
		...(lo === hi ? {} : { low: g(lo), high: g(hi) }),
		tier: 'C',
		how: `The ${name} chōgin at ${lo === hi ? lo : `${lo}–${hi}`}% silver: a monme of it (3.75 g) held ${lo === hi ? g(lo).toFixed(2) : `${g(lo).toFixed(2)}–${g(hi).toFixed(2)}`} g of silver.`,
		cites: [JA_CHOGIN(quote), MONME_CITE],
		source: 'jawiki-chogin'
	};
}
const MONME_STANDARDS: Standard[] = [
	chogin([1601, 1694], 'Keichō', 80, '（慶長6年7月（1601年）、1,200,000貫（推定値）、80%）'),
	chogin([1695, 1705], 'Genroku', 64, '（元禄8年9月（1695年）、405,850貫余、64%）'),
	chogin([1706, 1709], 'Hōei futatsu-hō', 50, '（宝永3年7月（1706年）、278,130貫余、50%）'),
	chogin([1710, 1710], 'Hōei mitsu-hō', 32, '（宝永7年4月（1710年）、370,487貫余、32%）'),
	chogin([1711, 1713], 'Hōei yotsu-hō', 20, '（正徳元年8月（1711年）、401,240貫余、20%）'),
	chogin([1714, 1735], 'Kyōhō', 80, '（正徳4年8月（1714年）、331,420貫余、80%）'),
	chogin([1736, 1819], 'Genbun', 46, '（元文元年6月（1736年）、525,465貫900匁、46%）'),
	chogin([1820, 1836], 'Bunsei', 36, '（文政3年5月（1820年）、224,981貫900匁、36%）'),
	chogin([1837, 1858], 'Tenpō', 26, '（天保8年11月（1837年）、182,108貫、26%）'),
	chogin([1859, 1868], 'Ansei', [13, 14], '（安政6年12月（1859年）、102,907貫、13%')
];
/**
 * The copper mon at Edo's market rate to the gold ryō, 1733 and 1736–1867: Shimbo (1976), Table 1,
 * column E, pp. 4–5, in kanmon (1,000 mon) to the ryō: the middle of each year's highest and lowest
 * rates. Checked against the page images. Valued through the ryō's gold (RYO_STANDARDS), so C.
 *
 * - Four years have no Edo rate: Osaka's, which Shimbo turned from silver into ryō (column C), D.
 * - 1734 and 1735 are in neither: they come from the table that gives the years before 1733 (EARLY_EDO_MON).
 * - 1759: the printed ratio of the two cities is 1.062, which fits. (R-150 read 1.052.)
 * - 1761: Table 2's index has 64.9 where 4,143 makes 60.9; the ratio of the cities confirms 4,143.
 * - 1843–1850: Edo is 6,500 throughout, probably an official rate rather than the market's (inference).
 * - 1805: the cities' ratio doesn't fit, but Table 2 confirms Edo's 6,710; Osaka's column is at fault.
 */
/** From 1736; 0 where Edo has none. */
const EDO_MON: number[] = [
	2840, 3010, 2860, 2820, 3040, 3590, 3928, 4113, 4180, 4180, 4565, 4925, 4578, 4398, 4355, 4395,
	4425, 4378, 4278, 4125, 4110, 4248, 4315, 4400, 4278, 4143, 4078, 4088, 4045, 4037, 4035, 4103,
	4280, 4712, 5290, 5373, 5470, 5310, 5460, 5306, 5345, 5701, 5880, 6110, 6115, 6400, 6023, 5605,
	5845, 6328, 5850, 5375, 5800, 5682, 5930, 5517, 5445, 5458, 5727, 6330, 5890, 6242, 6371, 6422,
	6430, 6450, 6607, 6710, 6718, 6710, 6478, 6610, 6658, 6753, 6855, 6860, 6927, 6610, 6738, 6585,
	6810, 6825, 6825, 6828, 6760, 6688, 6665, 6588, 6620, 6593, 6585, 6568, 6568, 6500, 6550, 6568,
	6578, 6520, 6578, 6625, 6293, 6293, 6693, 6818, 6915, 6990, 6830, 6500, 6500, 6500, 6500, 6500,
	6500, 6500, 6500, 0, 6264, 6274, 6248, 6564, 0, 6664, 6706, 6756, 6548, 6600, 6737, 6706, 6716, 0,
	0, 8298
];
const OSAKA_MON: Record<Year, number> = { 1851: 6577, 1856: 6715, 1865: 6502, 1866: 8167 };
const SHIMBO = (page: number, quote: string | string[]) =>
	read(
		`Shimbo, H. (1976). Zeni sōba no hendō, 1736–88 nen. Kokumin keizai zasshi, 133 (6), p. ${page}`,
		'https://doi.org/10.24546/00172002',
		quote
	);
const EDO_MON_CITES = [
	SHIMBO(
		3,
		'江戸銭相場のばあいは定位金貨と銭貨の交換比率で，金１両につき銭何貫文として表示されている'
	),
	SHIMBO(
		2,
		'各年における最高の最低の中心相場をもとめ，この中心相場の132年にわたる動きをしめしたのが第１表である'
	)
];
const OSAKA_MON_CITE = SHIMBO(
	3,
	'大阪銭相場を両建相場に換算し，金１両につき銭何貫文というかたちでしめした'
);
/**
 * The mon between Shimbo's table and the yen: the highest and lowest of the dated Tokyo quotations in
 * the handbook's Table 373 (after Dai Nihon kaheishi), read on the page image (R-038). Their middle is
 * taken, as Shimbo takes Edo's; D, as only two to six days a year are given. They are for 100-mon coins,
 * then worth 96 to 100 of the unit; the dearer Bunkyū coins' column is left out. Years are lunar, as
 * Shimbo's are. From 1871 it is 10,000 to the yen (FX_PEGS, curation.ts).
 */
const MEIJI_MON: { year: Year; low: number; high: number; days: string }[] = [
	{ year: 1868, low: 8000, high: 12_400, days: 'six days' },
	{ year: 1869, low: 9000, high: 12_732, days: 'five days before the official rate of 10,000' },
	{ year: 1870, low: 10_460, high: 10_528, days: 'two days' }
];
const MEIJI_MON_CITE = read(
	'Tōyō Keizai Shinpōsha (Ed.). (1927). Meiji Taishō kokusei sōran, Table 373, p. 352',
	'https://dl.ndl.go.jp/pid/1269537/1/217',
	['上表は大日本貨幣史に據る。', '東京錢價は金1兩に對する相場']
);
/**
 * Edo's rate before Shimbo's table, and in the two years it leaves out: Coin Walk's year table, which
 * lists Nihonshi shiryō sōran (1986) among its sources (the book not seen). Lowest and highest, and
 * their middle is taken: for 1733, 1736 and 1737 that is Shimbo's figure exactly, so C from 1719. D before:
 * Osaka's prices differ from it by 1–27%. Years it leaves empty stay empty.
 *
 * In 1710–18 the ryō is the light kenji gold of 1710 (HOEI_RYO), not the full-weight coin of 1714:
 * two of it made one new ryō, and only so do the rates agree with Osaka's (R-038's note on the mon
 * before 1733).
 */
const EARLY_EDO_MON: [year: Year, low: number, high?: number][] = [
	[1694, 4800],
	[1695, 4500],
	[1696, 4400],
	[1697, 4040],
	[1698, 3780],
	[1699, 3860],
	[1700, 3710],
	[1701, 3900],
	[1702, 4060],
	[1705, 4880],
	[1708, 4680],
	[1709, 4600],
	[1710, 2000],
	[1714, 3050, 3070],
	[1715, 3000, 3135],
	[1717, 2817],
	[1718, 2583, 2734],
	[1719, 4999],
	[1720, 4630],
	[1721, 4510, 4655],
	[1722, 4500, 4600],
	[1723, 4415, 4650],
	[1724, 4220, 4568],
	[1725, 3860, 4556],
	[1726, 4110, 4375],
	[1727, 4435, 4710],
	[1728, 4580, 5030],
	[1729, 5020, 5296],
	[1730, 5020, 5255],
	[1731, 5050, 5385],
	[1732, 5080, 5365],
	[1734, 4955, 5165],
	[1735, 4250, 5125]
];
const HOEI_RYO: [Year, Year] = [1710, 1718];
const EARLY_EDO_CITE = doc('coin-walk-nenpyo', [
	'村山直・高橋正彦監修、「日本史資料総覧」、東京書籍、１９８６',
	'江戸の相場'
]);
/**
 * The price of 1,000 mon in silver monme, 1625–93, in Osaka:
 * Dokushi biyō's table (1938), pp. 755–759, after
 * Kusama's Sanka zui, read twice on the page images; 21 of the years agree with Takekoshi (1920). Two
 * figures are a range or two quotations, and their middle is taken. The new Kan'ei coins where the table tells
 * coins apart, the good ones (精錢) in 1626 and 1628. 1630 and 1631 are printed for 100 mon and 1656 for
 * 2,000 (with a question mark): 1,000 is meant (inference). D: the ryō's price in silver is recorded for
 * a few years only (RYO_SILVER), and is taken as 60 monme in the rest.
 */
const OSAKA_CASH_SILVER: [year: Year, low: number, high?: number][] = [
	[1625, 17.5],
	[1626, 16, 17.5],
	[1627, 16],
	[1629, 17],
	[1630, 17.6],
	[1631, 18.6],
	[1632, 18.1],
	[1633, 20],
	[1634, 21],
	[1635, 25],
	[1636, 25],
	[1637, 24],
	[1638, 19.5],
	[1640, 16.1],
	[1641, 12],
	[1642, 12, 14],
	[1643, 13, 14],
	[1644, 12],
	[1645, 12],
	[1646, 12],
	[1647, 12.5],
	[1648, 13.75],
	[1649, 14, 16],
	[1650, 16],
	[1651, 16],
	[1652, 16],
	[1653, 16],
	[1654, 16],
	[1655, 17],
	[1656, 18],
	[1657, 18],
	[1658, 20],
	[1659, 18],
	[1660, 16.7],
	[1661, 16.5],
	[1662, 16],
	[1663, 15],
	[1667, 15],
	[1668, 14],
	[1669, 14],
	[1670, 14],
	[1671, 13.5],
	[1672, 13.5],
	[1673, 13.5],
	[1674, 12],
	[1675, 12.5],
	[1676, 12.5],
	[1677, 12.5],
	[1678, 12.5],
	[1679, 12.6],
	[1680, 12],
	[1681, 12],
	[1684, 13, 15],
	[1693, 12, 13]
];
/**
 * Kyoto's price of silver, in mon to 1 monme: Iwahashi (1998), Table 1, p. 62, after the Kyoto University
 * price-history group (1962), all in worn coins (bita); its lowest and highest of the year. It fills the
 * years Osaka's list lacks. Where both have a year (1625–43) they agree within about 10%, but for
 * 1638 (18%), the low mon of the mid-1630s included. 1597–1603 are left out: no price of the koban is known for them, and gold
 * rose by about half in silver from 1598 to 1604.
 */
const KYOTO_SILVER_MON: [year: Year, low: number, high?: number][] = [
	[1605, 76.9, 83.3],
	[1606, 76.9],
	[1608, 68.4, 82],
	[1609, 54, 59],
	[1610, 49, 58.9],
	[1611, 51.3],
	[1612, 50],
	[1613, 47.6, 50],
	[1614, 47.6, 50],
	[1615, 49.3, 53.9],
	[1616, 62.5, 75],
	[1617, 60, 66.7],
	[1618, 62.5],
	[1620, 57.8, 64.5],
	[1621, 58.8, 62.7],
	[1623, 54.4, 58.8],
	[1624, 54.6, 55.6],
	[1639, 62.5]
];
/**
 * The ryō in silver monme, where a price of the year is recorded. Coin Walk: 1606 and 1621 (57.5–63).
 * The shogun's household's bills for cloth, in Suzuki (2023): 1610 and 1611. Dokushi biyō: 1612, 1645,
 * 1650, 1684, 1693. Cocks's diary: 1616 ("6 tais 4 mas"; another bar that August is printed 5 tais 4 mas,
 * which no other price supports), 1617 and 1618. Takekoshi: 1663, 1669.
 */
const RYO_SILVER: Record<Year, number> = {
	1606: 73.8,
	1610: 68.4,
	1611: 68,
	1612: 68,
	1616: 64,
	1617: 65,
	1618: 64.2,
	1621: 60.25,
	1645: 62.45,
	1650: 63.1,
	1663: 56,
	1669: 60,
	1684: 60,
	1693: 60
};
/**
 * From 1622 the prices recorded run from 56 to 63.1, and 60 was the shogunate's rate. The 68 of the Dutch
 * at Nagasaki from 1664 was a price for export, 8 above it (Suzuki 2023, PDF p. 8), so isn't in the range.
 */
const USUAL_RYO = { mid: 60, low: 56, high: 63.1 };
/** Years before 1622 without a price: the nearest one's, or the middle of the two around it. */
const NEAR_RYO: Record<Year, { mid: number; low: number; high: number; from: string }> = {
	1605: { mid: 73.8, low: 68.4, high: 75, from: 'the price of 1606' },
	1608: { mid: 71, low: 68.4, high: 73.8, from: 'between the prices of 1606 and 1610' },
	1609: { mid: 68.4, low: 68, high: 73.8, from: 'the price of 1610' },
	1613: { mid: 66, low: 64, high: 68, from: 'between the prices of 1612 and 1616' },
	1614: { mid: 66, low: 64, high: 68, from: 'between the prices of 1612 and 1616' },
	1615: { mid: 66, low: 64, high: 68, from: 'between the prices of 1612 and 1616' },
	1620: { mid: 62, low: 60, high: 64.2, from: 'between the prices of 1619 (63.5) and 1621' }
};
/**
 * Koban changed into cash for a courtier's journeys from Kyoto to Nikkō (孝亮宿禰日次記, in Dokushi biyō):
 * 22,648 mon for 6¼ ryō in 1622 and 25,800 for 6¾ in 1628. Each is set against the prices in silver
 * (1622: 62.5–75 mon to the monme in Kyoto and 60 monme the ryō, 4,125; 1628: 56 monme the ryō and 17.1
 * the 1,000 mon in Osaka, 3,275), and the middle of the two is taken.
 */
const DIRECT_MON: { year: Year; low: number; high: number; how: string }[] = [
	{
		year: 1622,
		low: 3624,
		high: 4125,
		how: 'the middle of 3,624 (22,648 mon for 6¼ ryō) and 4,125 (from Kyoto’s prices in silver)'
	},
	{
		year: 1628,
		low: 3275,
		high: 3822,
		how: 'the middle of 3,822 (25,800 mon for 6¾ ryō) and 3,275 (from Osaka’s prices in silver)'
	}
];
/**
 * Osaka's rate in years Edo's table leaves empty: the Genroku ryō over 1,000 mon, both in the silver of
 * the year (Dokushi biyō, pp. 760–761, agreeing with Takekoshi). In 1712–13 the Genroku ryō passed at
 * par with the light coin of 1710, by whose gold it is valued like its neighbours. 1704's price of gold
 * is the same as that of rice beside it, so may be a slip in the original.
 */
const OSAKA_LATE: { year: Year; gold: [number, number]; cash: [number, number] }[] = [
	{ year: 1704, gold: [45, 50], cash: [12, 12] },
	{ year: 1706, gold: [59, 60], cash: [12.4, 12.5] },
	{ year: 1707, gold: [80, 80], cash: [20, 25] },
	{ year: 1712, gold: [76, 80], cash: [17, 23] },
	{ year: 1713, gold: [82, 82], cash: [21, 25] }
];
/**
 * The mon before the koban: mon to a ryō of gold by weight, in Kamiki (1985), Table 4, p. 126, after
 * Kobata (1943), nearly all Kyoto and Osaka; lowest and highest of the year, their middle taken. D to 1543. E after,
 * when the price halved and good and worn coins passed at different values: in 1590–93 a gold piece of
 * ten ryō cost 20,000 good Eiraku coins or 33,000–36,000 worn ones (Dokushi biyō, p. 753). 1556 and
 * 1572 are Dokushi biyō's, and so are 1593, in worn coins, and 1598, from gold at 385 monme for 11 ryō
 * and Kyoto's 285.7 mon to the monme (Iwahashi 1998), when cash was at its cheapest.
 */
const GOLD_RYO_MON: [from: Year, to: Year, low: number, high?: number][] = [
	[1432, 1432, 2500, 3000],
	[1449, 1454, 3000],
	[1474, 1474, 2000],
	[1476, 1476, 2000, 3000],
	[1478, 1478, 3000],
	[1480, 1480, 2000],
	[1490, 1490, 3000],
	[1493, 1493, 2600],
	[1510, 1510, 2700],
	[1521, 1521, 2800],
	[1524, 1524, 2900, 3100],
	[1526, 1526, 3150],
	[1527, 1527, 3000, 3100],
	[1528, 1528, 3000, 3150],
	[1529, 1529, 3100, 3200],
	[1530, 1530, 3080, 3100],
	[1531, 1531, 2700, 2960],
	[1533, 1533, 3000],
	[1536, 1536, 2900, 3000],
	[1537, 1537, 3000, 3260],
	[1541, 1541, 2850, 3000],
	[1542, 1542, 2600, 2800],
	[1543, 1543, 2580],
	[1549, 1549, 1300],
	[1551, 1551, 1500],
	[1553, 1553, 1386],
	[1556, 1556, 2300],
	[1567, 1567, 1100, 1500],
	[1568, 1568, 1200, 1600],
	[1569, 1569, 1200, 1600],
	[1572, 1572, 2000],
	[1588, 1588, 1430],
	[1590, 1590, 1335],
	[1593, 1593, 3300, 3600],
	[1598, 1598, 10000]
];
/** Years between, from the mon's first year in the app: the level Kamiki states, "about 3,000". E. */
const MON_LEVEL = { from: 1336, to: 1540, mon: 3000 };
/**
 * The gold in that ryō: 4.5 monme, the Kyoto weight (4.4 in the later 16th century). No price says how
 * fine its gold was. To 1572 it is taken as gold not yet parted from its silver, a craft known in Japan
 * only from the 1590s (Izawa and Nakanishi 2014). Two measures of that gold agree on 88%: fourteen of the
 * gold pieces of Fukuji in Kai, buried between about 1425 and 1600, average 88.4% by density (86.1–94.0%),
 * though made from mined ore; and river gold of eleven places in Mutsu averages 88.2% (83.2–90.5%). Both
 * averages are derived. The lower limit is the Takeda's stamped coins, 81–83%. From 1588 rulers' stamped
 * gold was less fine: a ten-ryō piece is 73.9% by assay, about 80% by X-ray and 72.1% by tradition. Which
 * gold the prices of those years mean isn't known, so 82% is a middle, and the limits take in both.
 */
const UNPARTED_GOLD = { fine: 0.88, low: 0.81, high: 0.94 };
const TOYOTOMI_GOLD = { fine: 0.82, low: 0.721, high: 0.94 };
const KAMIKI = (page: number, quote: string | string[]) =>
	read(
		`Kamiki, T. (1985). Chūsei ni okeru kahei shiyō. Kokumin keizai zasshi, 152 (5), p. ${page}`,
		'https://doi.org/10.24546/00173513',
		quote
	);
const KAMIKI_TABLE = KAMIKI(126, '第４表　日本における金価格（銭表示）');
const KAMIKI_LEVEL = KAMIKI(128, [
	'15世紀30年代から16世紀30年代に至る約100年間',
	'金１両＝銭3,000文という水準を維持し',
	'14世紀においても金１両は，ほぼ銭3,000文であった'
]);
const KYOME_CITE = read(
	'Heibonsha. Sekai daihyakka jiten (old ed.), “Kin” (金), on Kotobank',
	'https://kotobank.jp/word/%E4%BA%AC%E7%9B%AE-1301769',
	['金の量目は鎌倉時代から1両＝4匁5分が行われ', '16世紀後期に畿内中心に1両＝4匁4分に改まった']
);
const FUKUJI_CITE = read(
	'Kutsuna, T. (2014). In Fukuji iseki (Yamanashi Prefectural Museum report 8), Table 3, p. 58, and pp. 56 and 60',
	'https://dl.ndl.go.jp/pid/10266664',
	[
		'蛭藻金は共に金90wt%以上の高品位の金であり、碁石金も86.1〜89.5wt%',
		'15世紀第２四半期から江戸時代以前の16世紀代に限定される'
	]
);
const RIVER_GOLD_CITE = read(
	'Metoki, K., et al. (2013). Bulletin of the Iwate Prefectural Museum, 30, Table 1, p. 17, from Taguchi and Ozaki (1995)',
	'https://www2.pref.iwate.jp/~hp0910/kenkyu/data/kenkyu30/no30p13.pdf',
	'岩手・宮城両県から採集された砂金の調査結果'
);
const KOBATA_OBAN_CITE = read(
	'Kobata, A. (1970). Chūsei kara kinsei e no kahei. Chūsei bungaku, 15, p. 6',
	'https://doi.org/10.24604/chusei.15_1',
	'鑑定品位は千分中に金七三九・四といわれ、天正十九、六月日の墨書があり'
);
const PARTING_CITE = read(
	'Izawa, E., & Nakanishi, T. (2014). Gold refining by cementation with salt at Sado. ISIJ International, 54 (5), p. 1105',
	'https://www.jstage.jst.go.jp/article/isijinternational/54/5/54_1098/_article',
	'In 1590’s a group of craftsmen engaged in gold metal work in Sakai'
);
const KOSHU_GOLD_CITE = read(
	'Bank of Japan Currency Museum. (2007). Kōshūkin exhibition leaflet, p. 1',
	'https://www.imes.boj.or.jp/cm/exhibition/2007/mod/07kosyu.pdf',
	'金の品位が高い甲州金（81～83％）'
);
const OBAN_1588_CITE = read(
	'Kurokawa Institute of Ancient Cultures. Tenshō ōban (hishi ōban)',
	'https://www.kurokawa-institute.or.jp/pages/69/',
	[
		'金の品位は六十一匁（72.1％）といわれますが',
		'蛍光エックス線分析では金と銀の割合がおおよそ8：2',
		'「拾両」は四十四匁（165.0g）をあらわす量目の単位'
	]
);
const KYOTO_SILVER_CITE = read(
	'Iwahashi, M. (1998). Edoki kahei seido no dainamizumu. Kin’yū kenkyū, 17 (3), Table 1, p. 62',
	'https://www.imes.boj.or.jp/research/papers/japanese/kk17-3-1.pdf',
	['京都銀銭相場', 'これらはすべて鐚銭の相場であり']
);
const HOUSEHOLD_BILLS_CITE = read(
	'Suzuki, A. (2023). Edo koban rokujūme (Osaka University Discussion Paper 22-04-Rev.2), PDF pp. 96 and 162',
	'https://www2.econ.osaka-u.ac.jp/econ_society/dp/2204R2.pdf',
	['慶長十五年は一両六十八匁四分、慶長十六年は一両六十八匁', '壱両ニ付六十三匁五ふんかへノつもり']
);
const COCKS = (vol: number, page: number, quote: string) =>
	read(
		`Cocks, R. (1883). Diary of Richard Cocks (E. M. Thompson, Ed.), vol. ${vol}, p. ${page}`,
		`https://archive.org/details/diaryofrichardco0${vol}cock`,
		quote
	);
const COCKS_1616 = COCKS(1, 173, 'a bar of Coban gould of Mr. Eaton, containing 6 tais 4 mas');
const COCKS_1617 = COCKS(
	1,
	234,
	'Per 15 bars Coban gould, paid per Mr. Eaton at Edo at 65 mas Coban'
);
const COCKS_1618 = COCKS(2, 101, 'a bar Coban, 6:4:2');
/** Where the koban's price comes from, for the years whose cash price has another source. */
const RYO_SILVER_CITES: Record<Year, Citation> = {
	1605: EARLY_EDO_CITE,
	1606: EARLY_EDO_CITE,
	1608: HOUSEHOLD_BILLS_CITE,
	1609: HOUSEHOLD_BILLS_CITE,
	1610: HOUSEHOLD_BILLS_CITE,
	1611: HOUSEHOLD_BILLS_CITE,
	1613: COCKS_1616,
	1614: COCKS_1616,
	1615: COCKS_1616,
	1616: COCKS_1616,
	1617: COCKS_1617,
	1618: COCKS_1618,
	1620: HOUSEHOLD_BILLS_CITE,
	1621: EARLY_EDO_CITE
};
const riverMonAnchors = (): AncientAnchor[] => {
	const point = (from: Year, to: Year, low: number, high: number, tier: Tier): AncientAnchor => {
		const mon = (low + high) / 2;
		const monme = from >= 1550 ? 4.4 : 4.5;
		const gold = (fine: number) => perOunce(monme * MONME * fine);
		const level = tier === 'E' && from < 1544;
		const dokushi = [1556, 1572, 1593, 1598].includes(from);
		const fine = from < 1588 ? UNPARTED_GOLD : TOYOTOMI_GOLD;
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value: gold(fine.fine) * mon,
			low: gold(fine.high) * low,
			high: gold(fine.low) * high,
			tier,
			source: dokushi ? 'dokushi-biyo-1938' : 'kamiki-1985',
			note: `${level ? 'About ' : ''}${mon.toLocaleString('en')} mon to a ryō of gold, ${
				level
					? 'the level stated for the period; no price of these years was found.'
					: high > low
						? `the middle of the prices recorded, ${low.toLocaleString('en')} to ${high.toLocaleString('en')}.`
						: from === 1598
							? 'derived from two prices of the year.'
							: 'the price recorded.'
			}${
				from === 1593
					? ' These were worn coins (bita).'
					: from === 1598
						? ` 11 ryō of gold cost 385 monme of silver, and a monme 285.7 mon in Kyoto, when cash was at its cheapest. ${citeText(KYOTO_SILVER_CITE)}`
						: tier === 'E' && !level
							? ' Good and worn coins passed at different values, and the source doesn’t say which these were.'
							: ''
			} The ryō was then a weight, ${monme} monme (${(monme * MONME).toFixed(1)} g). Its fineness isn’t recorded: ${
				from < 1588
					? '88% is taken, the average of fourteen gold pieces buried between about 1425 and 1600 (86–94%), and of river gold from eleven places in the north-east (83–91%).'
					: '82% is assumed, between that of a ten-ryō piece of these years (74%) and of earlier gold (about 88%).'
			} ${citeText(level ? KAMIKI_LEVEL : dokushi ? DOKUSHI_CITE : KAMIKI_TABLE)} ${citeText(KYOME_CITE)} ${
				from < 1588
					? `${citeText(FUKUJI_CITE)} ${citeText(RIVER_GOLD_CITE)}`
					: `${citeText(KOBATA_OBAN_CITE)} ${citeText(FUKUJI_CITE)}`
			}`
		};
	};
	checked('ANCIENT X-JPC before 1601', [
		KAMIKI_TABLE,
		KAMIKI_LEVEL,
		KYOME_CITE,
		FUKUJI_CITE,
		RIVER_GOLD_CITE,
		KOBATA_OBAN_CITE,
		PARTING_CITE,
		KOSHU_GOLD_CITE,
		OBAN_1588_CITE
	]);
	const out: AncientAnchor[] = [];
	let next: Year = MON_LEVEL.from;
	for (const [from, to, low, high] of GOLD_RYO_MON) {
		if (next < from && next <= MON_LEVEL.to)
			out.push(point(next, Math.min(from - 1, MON_LEVEL.to), MON_LEVEL.mon, MON_LEVEL.mon, 'E'));
		out.push(point(from, to, low, high ?? low, from < 1544 ? 'D' : 'E'));
		next = to + 1;
	}
	return out;
};
/** Years whose cash or gold price is in Takekoshi's list only. */
const TAKEKOSHI_YEARS = [1663, 1669];
const DOKUSHI_CITE = read(
	'Tōkyō Teikoku Daigaku Shiryō Hensanjo (Ed.). (1938). Dokushi biyō, table of the prices of gold, silver, rice and cash, pp. 751–761',
	'https://dl.ndl.go.jp/pid/1915733/1/398',
	['金銀米錢相場一覽', '三貨圖彙']
);
const TAKEKOSHI_CITE = read(
	'Takekoshi, Y. (Ed.). (1920). Nihon keizaishi, vol. 8, price history, p. 23',
	'https://dl.ndl.go.jp/pid/930917/1/111',
	['小判金一兩、代銀五十六匁', '錢一貫文、代銀十五匁', '小判一兩、代銀六十匁']
);
const KENJI_CITE = read(
	'Takekoshi, Y. (Ed.). (1920). Nihon keizaishi, vol. 8, price history, p. 33',
	'https://dl.ndl.go.jp/pid/930917/1/116',
	'但新金一兩に付元祿金乾金各二兩也'
);
const monAnchors = (): AncientAnchor[] => {
	const ryo = anchorsOf(RYO_STANDARDS);
	const years: [Year, number][] = [
		[1733, 5020],
		...EDO_MON.map((v, i): [Year, number] => [1736 + i, v])
	];
	checked('ANCIENT X-JPC', [
		...EDO_MON_CITES,
		OSAKA_MON_CITE,
		MEIJI_MON_CITE,
		EARLY_EDO_CITE,
		DOKUSHI_CITE,
		TAKEKOSHI_CITE,
		KENJI_CITE,
		KYOTO_SILVER_CITE,
		HOUSEHOLD_BILLS_CITE,
		COCKS_1616,
		COCKS_1617,
		COCKS_1618
	]);
	const middle = (low: number, high = low) => (low + high) / 2;
	const at = (year: Year) => ryo.find((a) => Math.abs(year - a.year) <= a.span)!;
	/** The ryō's price in silver for a year, with its range where it isn't recorded, and how the note says it. */
	const ryoSilver = (year: Year) => {
		const recorded = RYO_SILVER[year];
		if (recorded) return { gold: recorded, range: undefined, text: `${recorded}.` };
		const near = NEAR_RYO[year];
		const range = near ?? USUAL_RYO;
		return {
			gold: range.mid,
			range,
			text: near
				? `is taken at ${near.mid}, ${near.from}.`
				: 'is taken at 60, the usual rate, as its price isn’t recorded for this year (56 to 63 in the years when it is).'
		};
	};
	const bySilver = (
		year: Year,
		mon: number,
		cash: string,
		source: string,
		cites: Citation[]
	): AncientAnchor => {
		const { gold, range, text } = ryoSilver(year);
		const value = at(year).value * mon;
		return {
			year,
			span: 0,
			value,
			...(range ? { low: (value * range.low) / gold, high: (value * range.high) / gold } : {}),
			tier: 'D',
			source,
			note: `About ${mon.toLocaleString('en')} mon to the gold ryō, from prices in silver: ${cash}, and the ryō ${text} The ryō is valued by the gold in its koban. ${cites.map((c) => citeText(c)).join(' ')}`
		};
	};
	const silver = OSAKA_CASH_SILVER.map(([year, low, high]) => {
		const takekoshi = TAKEKOSHI_YEARS.includes(year);
		return bySilver(
			year,
			Math.round((ryoSilver(year).gold / middle(low, high)) * 1000),
			`1,000 mon cost ${high ? `${low}–${high}` : low} monme`,
			takekoshi ? 'takekoshi-1920' : 'dokushi-biyo-1938',
			[takekoshi ? TAKEKOSHI_CITE : DOKUSHI_CITE]
		);
	});
	const kyoto = KYOTO_SILVER_MON.map(([year, low, high]) =>
		bySilver(
			year,
			Math.round(ryoSilver(year).gold * middle(low, high)),
			`1 monme bought ${high ? `${low}–${high}` : low} mon in Kyoto`,
			'iwahashi-1998',
			[
				KYOTO_SILVER_CITE,
				...(year === 1612 ? [DOKUSHI_CITE] : []),
				...(RYO_SILVER_CITES[year] ? [RYO_SILVER_CITES[year]] : [])
			]
		)
	);
	const direct = DIRECT_MON.map(({ year, low, high, how }) => {
		const mon = middle(low, high);
		const ryo = at(year).value;
		return {
			year,
			span: 0,
			value: ryo * mon,
			...(high > low ? { low: ryo * low, high: ryo * high } : {}),
			tier: 'D' as const,
			source: 'dokushi-biyo-1938',
			note: `About ${Math.round(mon).toLocaleString('en')} mon to the gold ryō: ${how}. The ryō is valued by the gold in its koban. ${citeText(DOKUSHI_CITE)}`
		};
	});
	const late = OSAKA_LATE.map(({ year, gold, cash }) => {
		const mon = Math.round((middle(...gold) / middle(...cash)) * 1000);
		const text = ([a, b]: [number, number]) => (a === b ? `${a}` : `${a}–${b}`);
		return {
			year,
			span: 0,
			value: at(year).value * mon,
			tier: 'D' as const,
			source: 'dokushi-biyo-1938',
			note: `About ${mon.toLocaleString('en')} mon to the gold ryō, from Osaka’s prices in silver: 1,000 mon cost ${text(cash)} monme, and the ryō ${text(gold)}. Edo’s rate wasn’t found for this year. The ryō is valued by the gold in its koban. ${citeText(DOKUSHI_CITE)}`
		};
	});
	const early = EARLY_EDO_MON.map(([year, low, high]) => {
		const mon = middle(low, high);
		const kenji = year >= HOEI_RYO[0] && year <= HOEI_RYO[1];
		const r = at(kenji ? HOEI_RYO[0] : year);
		return {
			year,
			span: 0,
			value: r.value * mon,
			tier: worstTier([r.tier, year < 1719 ? 'D' : 'C']),
			source: 'coin-walk-nenpyo',
			note: `${mon.toLocaleString('en')} mon to the gold ryō, Edo’s market rate${
				high ? ': the middle of the year’s lowest and highest' : ''
			}. ${
				kenji
					? `The ryō is the light coin of 1710, by its gold; from 1714 two of them made one new ryō. ${citeText(KENJI_CITE)}`
					: 'The ryō is valued by the gold in its koban.'
			} ${citeText(EARLY_EDO_CITE)}`
		};
	});
	const meiji = MEIJI_MON.map(({ year, low, high, days }) => {
		const mon = (low + high) / 2;
		return {
			year,
			span: 0,
			value: at(year).value * mon,
			tier: 'D' as const,
			source: 'kokusei-soran-1927',
			note: `${mon.toLocaleString('en')} mon to the gold ryō, Tokyo’s market rate: the middle of the highest and lowest quoted on ${days} of the year, ${low.toLocaleString('en')} and ${high.toLocaleString('en')}. The ryō is valued by the gold in its koban. ${citeText(MEIJI_MON_CITE)}`
		};
	});
	const edoYears = years.map(([year, edo]) => {
		const mon = edo || OSAKA_MON[year]!;
		const r = at(year);
		return {
			year,
			span: 0,
			value: r.value * mon,
			tier: worstTier([r.tier, edo ? 'C' : 'D']),
			source: 'shimbo-1976',
			note: `${mon.toLocaleString('en')} mon to the gold ryō, ${
				edo
					? 'Edo’s market rate: the middle of the year’s highest and lowest.'
					: 'Osaka’s market rate, turned from silver into ryō: Edo’s isn’t recorded for this year.'
			} The ryō is valued by the gold in its koban. ${citeText(edo ? EDO_MON_CITES[0]! : OSAKA_MON_CITE)}`
		};
	});
	return [
		...riverMonAnchors(),
		...silver,
		...kyoto,
		...direct,
		...early,
		...late,
		...edoYears,
		...meiji
	].sort((a, b) => a.year - b.year);
};
/** The akçe's first and last years (Turkish Wikipedia). */
export const AKCE_LIFE = doc('trwiki-akce', [
	"Bu akçe 1327 (H. 727) tarihinde Bursa'da bastırılmıştır.",
	"1687'de Osmanlı para sistemindeki akçe birimi kaldırılıp paralar, kuruş usulüne göre basıldı.",
	'Bu tarihten sonra akçe adıyla para basılmayıp, sadece hesaplarda kullanılan bir birim haline geldi.',
	'kuruş 80, altın 160 akçeye indi.',
	'Sadrâzam Merzifonlu Kara Mustafa Paşa, kuruşu 120 akçe, esedîyi 110, parayı 3 akçe değerlerinde sabit tutup'
]);
/**
 * The Ottoman akçe by its silver, 1327–1687, from Pamuk's tables 3.1, 4.1 and 8.2 (2000): grams of
 * pure silver at each of his dates, held until his next (R-041). Before 1586 his figures come mostly
 * from coins' weights (C); the standards of 1600, 1618, 1624 and 1640 come from the mint records of
 * correction-of-coinage operations (B). 1622–23 have no figure and are interpolated (E).
 */
const PAMUK = (page: number, quote: string | string[]) => book('pamuk-2000', page, quote);
const PAMUK_WEIGHTS = PAMUK(
	46,
	'The information presented here is based mostly on the weight of coins in numismatic collections.'
);
const PAMUK_ARCHIVE = PAMUK(
	136,
	'are available from archival evidence for the years 1600, 1618, 1624 and 1640 since these were years of correction-of-coinage operations'
);
const pamukAkce = (
	years: [Year, Year],
	grams: number,
	page: number,
	row: string,
	tier: Tier = 'C',
	more: Citation[] = []
): Standard => ({
	years,
	grams,
	tier,
	how: `The akçe held ${grams} g of silver in ${years[0] === years[1] ? years[0] : `${years[0]}–${years[1]}`} (Pamuk’s figure for ${row.split(' ')[0]}, held until his next).`,
	cites: [PAMUK(page, row), ...more],
	source: 'pamuk-2000'
});
const AKCE_STANDARDS: Standard[] = [
	pamukAkce([1327, 1359], 1.15, 46, '1326 265 1.15', 'C', [AKCE_LIFE, PAMUK_WEIGHTS]),
	pamukAkce([1360, 1399], 1.18, 46, '1360 260 1.18', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1400, 1409], 1.2, 46, '1400 255 1.20 32 9.7', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1410, 1419], 1.15, 46, '1410 265 1.15 35 10.2', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1420, 1443], 1.18, 46, '1420 255 1.18 35 10.5', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1444, 1450], 1.06, 46, '1444 290 1.06', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1451, 1459], 1.01, 46, '1451 305 1.01', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1460, 1469], 0.96, 46, '1460 320 0.96', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1470, 1474], 0.93, 46, '1470 330 0.93 44 10.4', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1475, 1480], 0.77, 46, '1475 400 0.77 45 8.8', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1481, 1490], 0.75, 46, '1481 410 0.75 46 9.0', 'C', [PAMUK_WEIGHTS]),
	pamukAkce([1491, 1565], 0.73, 63, '1491 420 0.73 3.572 52 9.6'),
	pamukAkce([1566, 1585], 0.68, 63, '1566 450 0.68 3.517 60'),
	pamukAkce([1586, 1599], 0.38, 136, '1586 800 0.38 3.517 120 11.7', 'C', [
		PAMUK(136, 'coins with different silver content often circulated simultaneously')
	]),
	pamukAkce([1600, 1617], 0.32, 136, '1600 950 0.32 3.517 125 10.3', 'B', [PAMUK_ARCHIVE]),
	pamukAkce([1618, 1621], 0.31, 136, '1618 1000 0.31 3.517 150 11.8', 'B', [PAMUK_ARCHIVE]),
	{
		years: [1624, 1624],
		grams: 0.13,
		tier: 'D',
		how: 'The akçe held about 0.13 g of silver in 1624, Pamuk’s figure for the year’s low point.',
		cites: [PAMUK(136, 'fell to about 0.13 grams in 1624'), PAMUK_ARCHIVE],
		source: 'pamuk-2000'
	},
	pamukAkce([1625, 1639], 0.31, 136, '1625 1000 0.31 3.517 140 11.1'),
	pamukAkce([1640, 1658], 0.31, 136, '1641 1000 0.31 3.517 140 14.7', 'B', [PAMUK_ARCHIVE]),
	pamukAkce([1659, 1668], 0.26, 136, '1659 1250 0.26 3.490 210 14.1'),
	pamukAkce([1669, 1687], 0.23, 136, '1669 1400 0.23 3.490 270 16.0')
];

/**
 * The kuruş (X-OTK) by its silver, 1690–1843, from Pamuk's tables 10.1 and 12.1: pure silver in grams
 * at each of his dates, held until his next. Table 10.1 takes in Panzac's assays of the coins.
 */
const PAMUK_KURUS = PAMUK(163, 'should be accepted as good approximations');
const KURUS_STANDARDS: Standard[] = (
	[
		[1690, 1695, 15.6, 163, '1690 26.0 60 15.6'],
		[1696, 1707, 15.8, 163, '1696 26.4 60 15.8'],
		[1708, 1715, 15.4, 163, '1708 26.2 60 15.4'],
		[1716, 1719, 15.9, 163, '1716 26.5 60 15.9'],
		[1720, 1729, 15.8, 163, '1720 26.4 60 15.8'],
		[1730, 1739, 14.9, 163, '1730 24.8 60 14.9'],
		[1740, 1753, 14.5, 163, '1740 24.1 60 14.5'],
		[1754, 1756, 14.2, 163, '1754 23.7 60 14.2'],
		[1757, 1765, 11.4, 163, '1757 19.0 60 11.4'],
		[1766, 1773, 11.5, 163, '1766 19.2 60 11.5'],
		[1774, 1779, 10.9, 163, '1774 18.2 60 10.9'],
		[1780, 1787, 10.0, 163, '1780 18.5 54 10.0'],
		[1788, 1788, 9.4, 163, '1788 17.4 54 9.4'],
		[1789, 1793, 6.9, 163, '1789 12.8 54 6.9'],
		[1794, 1808, 5.9, 163, '1794 12.6 54 5.9'],
		[1809, 1809, 4.42, 191, '1809 9.6 46.5 4.42'],
		[1810, 1817, 3.74, 191, '1810 5.13 73 3.74'],
		[1818, 1819, 4.42, 191, '1818 9.6 46.5 4.42'],
		[1820, 1821, 2.95, 191, '1820 6.41 46 2.95'],
		[1822, 1827, 2.32, 191, '1822 4.28 54 2.32'],
		[1828, 1828, 1.47, 191, '1828 3.20 46 1.47'],
		[1829, 1830, 0.72, 191, '1829 3.10 22 0.72'],
		[1831, 1831, 0.53, 191, '1831 3.00 17.5 0.53'],
		[1832, 1843, 0.94, 191, '1832 2.14 44 0.94']
	] as const
).map(([from, to, grams, page, row]) => ({
	years: [from, to],
	grams,
	tier: 'B',
	how: `The kuruş held ${grams} g of silver in ${from === to ? from : `${from}–${to}`} (Pamuk’s figure for ${from}, held until his next).`,
	cites: [PAMUK(page, row), PAMUK_KURUS],
	source: 'pamuk-2000'
}));
const SPANISH = (quote: string) => wiki('Spanish dollar', quote);
const SPDOLLAR_STANDARDS: Standard[] = [
	{
		years: [1497, 1727],
		grams: 25.561,
		tier: 'B',
		how: 'The Spanish dollar of 1497: 8⅜ to a Castilian mark of silver, 0.9306 fine, 25.561 g of silver.',
		cites: [
			SPANISH(
				'In 1497: 8+3⁄8 dollars to a Castilian mark of silver (230.0465 grams), 134⁄144 or 0.9306 fine (25.561 g fine silver'
			)
		],
		source: 'wiki-spdollar'
	},
	{
		years: [1728, 1771],
		grams: 24.809,
		tier: 'B',
		how: 'The Spanish dollar of 1728: 8½ to a mark, 11/12 fine, 24.809 g of silver.',
		cites: [SPANISH('In 1728: $8.50 to a mark, 11⁄12 or 0.9167 fine (24.809 g fine silver')],
		source: 'wiki-spdollar'
	},
	{
		years: [1772, 1821],
		grams: 24.443,
		low: (24.443 * 0.89) / 0.9028,
		high: 24.443,
		tier: 'B',
		how: 'The Spanish dollar of 1772: 8½ to a mark, 0.9028 fine, 24.443 g of silver (perhaps 0.89 fine in fact).',
		cites: [
			SPANISH(
				'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
			)
		],
		source: 'wiki-spdollar'
	},
	{
		years: [1822, 1826],
		grams: 24.443,
		low: (24.443 * 0.89) / 0.9028,
		high: 24.443,
		tier: 'C',
		how: 'The dollar of 1772 carried on in Bolivia and Central America until their own coins (R-136): 24.443 g of silver.',
		cites: [
			SPANISH(
				'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
			)
		],
		source: 'wiki-spdollar'
	}
];

/**
 * The hyperpyron by its gold (R-050, 2026-12-13): DOC 5's average weights (4.35 g in the twelfth
 * century, 4.10 g under Michael VIII, 3.6 g under Andronikos II) times Morrisson and Cheynet's
 * finenesses (their Table 2, p. 816), to the last struck under John VI in 1352.
 */
const HYPERPYRON = (quote: string) => wiki('Hyperpyron', quote);
const MC_TABLE2 = (row: string) => book('morrisson-cheynet-2002', 816, row);
const DOC5 = (page: number, quote: string | string[]) => book('grierson-doc5-1999', page, quote);
const HYPERPYRON_STANDARDS: Standard[] = [
	{
		years: [1092, 1203],
		grams: 4.35 * 0.82,
		low: 4.35 * 0.79,
		high: 4.35 * 0.86,
		tier: 'C',
		how: 'Alexios I’s hyperpyron: about 4.35 g at 82% gold (79% to 86%).',
		cites: [
			MC_TABLE2('12th century 82 20 86'),
			book('morrisson-2002', 933, 'the initial rate of 86% (20½ carats)'),
			book('morrisson-2002', 933, 'the hyperpyron did not fall below 19 carats'),
			DOC5(42, 'The average weight of twelfth-century Byzantine hyperpyra is about 4.35 g')
		],
		source: 'morrisson-cheynet-2002'
	},
	{
		years: [1204, 1258],
		grams: 4.35 * 0.73,
		low: (4.35 * 16) / 24,
		high: 4.35 * 0.73,
		tier: 'C',
		how: 'Under the Empire of Nicaea, about 4.35 g at 73% gold, down to 70% in 1230–60; Hendy (DOC 4) puts the hyperpyra of John III and after a little above 16 carats (67%), the low end of the range.',
		cites: [
			MC_TABLE2('mid-13th century 73'),
			book('morrisson-2002', 933, 'from around 17 carats (70%) during the period 1230–60'),
			book('hendy-doc4-1999', 51, 'Its gold content thus stood at 16 carats fine'),
			book(
				'hendy-doc4-1999',
				52,
				'a gold content of somewhat in excess of 16 carats seems to be the correct one'
			),
			DOC5(42, 'The average weight of twelfth-century Byzantine hyperpyra is about 4.35 g')
		],
		source: 'morrisson-cheynet-2002'
	},
	{
		years: [1259, 1281],
		grams: 4.1 * 0.65,
		tier: 'C',
		how: 'Under Michael VIII Palaiologos, about 4.10 g at 65% gold.',
		cites: [
			MC_TABLE2('1261–82 65'),
			DOC5(43, 'under Michael VIII the average falls to about 4.10 g')
		],
		source: 'morrisson-cheynet-2002'
	},
	{
		years: [1282, 1294],
		grams: 3.6 * 0.59,
		tier: 'C',
		how: 'Under Andronikos II, about 3.6 g at 59% gold.',
		cites: [MC_TABLE2('1282–94 59'), DOC5(43, 'under Andronicus II the average is down to 3.6 g')],
		source: 'morrisson-cheynet-2002'
	},
	{
		years: [1295, 1303],
		grams: 3.6 * 0.56,
		tier: 'C',
		how: 'Under Andronikos II, about 3.6 g at 56% gold.',
		cites: [
			MC_TABLE2('1294–1303 56'),
			DOC5(43, 'under Andronicus II the average is down to 3.6 g')
		],
		source: 'morrisson-cheynet-2002'
	},
	{
		years: [1304, 1352],
		grams: 3.6 * 0.47,
		tier: 'D',
		how: 'From 1304, 47% gold; the weight after Andronikos II (1328) is not known, and his 3.6 g is kept, to the last struck under John VI.',
		cites: [
			MC_TABLE2('1303–53 47'),
			DOC5(43, 'under Andronicus II the average is down to 3.6 g'),
			HYPERPYRON('in the 14th century, their weight was far from uniform'),
			HYPERPYRON(
				'The last hyperpyra, and thus the last Byzantine gold coins, were struck by Emperor John VI Kantakouzenos (r. 1347–1352).'
			)
		],
		source: 'morrisson-cheynet-2002'
	}
];

/**
 * Merovingian gold (R-050, the user's choice of 2026-12-13): the solidus at the mean weight of the
 * royal solidi in Blet-Lemarquand, Bompaire and Morrisson's Table 1 (3.67 g, 3.14 to 3.96 g,
 * derived), times the gold of each reign's coins from Provence (Kent's figures, which their own
 * assays confirm), cross-checked against the hoards' medians.
 */
const MERO = (page: number, quote: string | string[]) => book('blet-lemarquand-2010', page, quote);
const MERO_GRAMS = 3.67;
const MERO_TABLE = MERO(182, 'Tableau 1 - Résultats d’analyse par activation protonique (AP)');
const merovingian = (
	years: [Year, Year],
	gold: number,
	range: [number, number],
	tier: Tier,
	how: string,
	cites: Citation[]
): Standard => ({
	years,
	grams: MERO_GRAMS * gold,
	low: 3.14 * range[0],
	high: 3.96 * range[1],
	tier,
	how: `${how} In a solidus of about 3.67 g (3.14 to 3.96 g, the mean of the royal solidi assayed, derived): ${(MERO_GRAMS * gold).toFixed(2)} g of gold.`,
	cites: [...cites, MERO_TABLE],
	source: 'blet-lemarquand-2010'
});
/**
 * The Umayyad dinar (R-024, 2026-12-14): Abd al-Malik's reformed coin of AH 77 (696–697), struck
 * to 4.25 g "without appreciable change for the whole of the Umayyad period" (Wikipedia), at the
 * 98% gold of the caliphate's post-reform dinars (Jonson 2014). Not linked to the dirham (below):
 * their value against each other was a market's, not the 7:10 of weight.
 */
const DINAR_WEIGHT = wiki('Gold dinar', [
	'first issued in AH 77 (696–697 CE) by Caliph Abd al-Malik ibn Marwan',
	'This type was used without appreciable change for the whole of the Umayyad period, the coins being struck to a new and carefully controlled standard of 4.25 grams.'
]);
const DINAR_GOLD = book(
	'jonson-2014-2',
	440,
	'The gold content of the Post-Reform dinars also came into alignment with the high gold content (98% Au) in the rest of the Umayyad Caliphate'
);
const UMAYYAD_STANDARDS: Standard[] = [
	{
		years: [697, 750],
		grams: 4.25 * 0.98,
		tier: 'C',
		how: `Abd al-Malik’s dinar of 4.25 g at about 98% gold: ${(4.25 * 0.98).toFixed(2)} g of gold (derived).`,
		cites: [DINAR_WEIGHT, DINAR_GOLD],
		source: 'jonson-2014'
	}
];
/**
 * The Umayyad dirham (R-024, 2026-12-14): the reformed silver coin of AH 79 (698), struck to a
 * nominal 2.97 g, though sixty undamaged coins of 698–704 average 2.71 g (Wikipedia). At Wasit,
 * the chief mint, about 6% copper until 717–721, then fine, unalloyed silver (Merkel et al. 2023).
 */
const DIRHAM_WEIGHT = wiki('Gold dinar', [
	'in AH 79 (698 CE) a completely new type of silver coin was struck at 14 mints to a new nominal weight of 2.97 grams.',
	'The average weight of sixty undamaged specimens of AH 79–84 (698–704 CE) is only 2.71 grams'
]);
const DIRHAM_SILVER = book(
	'merkel-2023',
	1570,
	'between AD 717 and 721 there was an abrupt decrease in the copper content (and thus increase in silver fineness) of Umayyad dirhams at the chief mint of Wasit, from approximately six per cent copper to fine, unalloyed silver'
);
const DIRHAM_STANDARDS: Standard[] = [
	{
		years: [698, 718],
		grams: 2.97 * 0.94,
		low: 2.71 * 0.94,
		high: 2.97 * 0.94,
		tier: 'D',
		how: `The nominal 2.97 g (2.71 g on average in the coins of 698–704) with about 6% copper: ${(2.97 * 0.94).toFixed(2)} g of silver (derived), down to ${(2.71 * 0.94).toFixed(2)} g by the coins’ weight. The copper is Wasit’s, the chief mint’s.`,
		cites: [DIRHAM_WEIGHT, DIRHAM_SILVER],
		source: 'merkel-2023'
	},
	{
		years: [719, 750],
		grams: 2.97,
		low: 2.71,
		high: 2.97,
		tier: 'D',
		how: 'Fine, unalloyed silver at Wasit after 717–721 (taken as pure, derived), at the nominal 2.97 g; down to 2.71 g by the weight of the early coins.',
		cites: [DIRHAM_WEIGHT, DIRHAM_SILVER],
		source: 'merkel-2023'
	}
];
/**
 * The Abbasid dinar and dirham (R-024, 2026-12-15). Weights from Encyclopædia Iranica: the dinar of
 * 4.25 g, the dirham 7/10 of that mithqal (2.975 g), fixed from al-Muʿtasim (833) "until the 11th
 * century", when Persian dirhams "became increasingly debased". The dinar's gold from Ehrenkreutz:
 * his 1959 article (JESHO 2) for the dinars without a mint name to 833 and Baghdad's own after, and
 * his 1963 article (JESHO 6), read from the transcription in "Measuring the Medieval Islamic
 * Economy" (the user's decision to cite it, 2026-12-15), for the Buyid years. No values 1056–1213,
 * when he has only two Seljuk-era coins.
 */
const EHRENKREUTZ = (page: string, quote: string) =>
	read(
		`Ehrenkreutz, A. S. (1963). Studies in the monetary history of the Near East in the Middle Ages, II: the standard of fineness of western and eastern dinars before the Crusades. JESHO 6, 243–277, ${page}, as transcribed in Measuring the Medieval Islamic Economy (Western University), “Gold-Fineness-Ehrenkreutz”`,
		'https://medievalislamiceconomy.uwo.ca/money_coinage/metal_fineness/Gold-Fineness-Ehrenkreutz.xlsx',
		quote
	);
const ABBASID_DINAR_WEIGHT = book('iranica-dinar', 1, [
	'a new weight of 4.25 grams',
	'In 132/750, when the Omayyad caliphate was overthrown by the ʿAbbasids, the caliphal mint for gold was removed to Iraq'
]);
const abbasidDinar = (
	years: [Year, Year],
	fine: number,
	[lo, hi]: [number, number],
	tier: Tier,
	how: string,
	cites: Citation[],
	source: string
): Standard => ({
	years,
	grams: 4.25 * fine,
	low: 4.25 * lo,
	high: 4.25 * hi,
	tier,
	how: `The dinar of 4.25 g at ${Math.round(fine * 1000) / 10}% gold: ${(4.25 * fine).toFixed(2)} g (derived). ${how}`,
	cites: [ABBASID_DINAR_WEIGHT, ...cites],
	source
});
const E59 = (page: number, quote: string | string[]) => book('ehrenkreutz-1959', page, quote);
const ABBASID_DINAR_STANDARDS: Standard[] = [
	abbasidDinar(
		[750, 812],
		0.96,
		[0.89, 1],
		'C',
		'Most of the 121 dinars of 750–833 without a mint name are 96% fine, as the Umayyad dinars were (Ehrenkreutz 1959, Table III).',
		[E59(139, 'Of the 121 dinars examined 36 or 29.7% fall in that significant category.')],
		'ehrenkreutz-1959'
	),
	abbasidDinar(
		[813, 832],
		0.94,
		[0.85, 1],
		'D',
		'Debased during and after the civil war between al-Amin and al-Ma’mun: the median of al-Ma’mun’s 17 dinars in Table IV (derived), from below 89% to 100%.',
		[
			E59(
				154,
				'A temporary debasement in the standard of fineness of the mintless dinars took place in the beginning of the 9th century'
			)
		],
		'ehrenkreutz-1959'
	),
	abbasidDinar(
		[833, 945],
		0.96,
		[0.85, 0.98],
		'C',
		'Baghdad’s and Samarra’s dinars from al-Mu’tasim on: 96% and above to 942, with some inferior coins towards the end (90% and 85%).',
		[
			E59(
				154,
				'Between A.D. 836-942 the issues of the mint of Baghdad possessed a high degree of fineness of 96% and above, although towards the end of that period inferior dinars were issued for circulation.'
			)
		],
		'ehrenkreutz-1959'
	),
	abbasidDinar(
		[946, 999],
		0.93,
		[0.89, 0.97],
		'C',
		'Five Buyid dinars in the caliph’s name, Baghdad and Iran, 953–977 (Ehrenkreutz 1963). The weight was no longer kept to a standard after 974.',
		[
			EHRENKREUTZ('p. 268', '977 Madinat al-Salam Adud al-Dawlah 0.93'),
			E59(
				154,
				'A critical deterioration in the standard of Baghdad dinars took place during the period of the Buwayhids'
			)
		],
		'ehrenkreutz-1963'
	),
	abbasidDinar(
		[1000, 1055],
		0.64,
		[0.56, 0.66],
		'D',
		'Baghdad dinars of 1013–1019: 56% and 62% (1959), 66% and 62% (1963). The weight had no standard. To the Seljuks’ taking of Baghdad (1055).',
		[
			EHRENKREUTZ('p. 269', '1019 Madinat al-Salam Sultān al-Dawlah 0.62'),
			E59(147, 'it is not possible to establish any distinct weight standard')
		],
		'ehrenkreutz-1963'
	),
	// Under the Seljuks (2027-01-01, R-194). No dinar of 1102–1213 was measured: 1201 on is carried back
	// from 1214 (below), and 1102–1200 are joined, just the 100 years REACH allows.
	abbasidDinar(
		[1056, 1071],
		0.96,
		[0.89, 0.98],
		'D',
		'The Seljuks struck good gold again: the median of 11 dinars of Tughril Beg and Alp Arslan, from Rayy, Nishapur and Isfahan (derived), 89–98%. None of Baghdad’s own was measured for these years, and the weight had no standard.',
		[
			EHRENKREUTZ('p. 274', '1060 Al-Rayy Tughril Beg (d. 455/1063) 0.96'),
			E59(147, 'it is not possible to establish any distinct weight standard')
		],
		'ehrenkreutz-1963'
	),
	abbasidDinar(
		[1072, 1092],
		0.92,
		[0.89, 0.97],
		'D',
		'The median of 12 dinars of Malik Shah, from Rayy, Nishapur, Isfahan and Farah (derived), 89–97%. None of Baghdad’s own was measured for these years, and the weight had no standard.',
		[
			EHRENKREUTZ('p. 275', '1082 Naysabur Malik Shah (465-485/1072-1092) 0.92'),
			E59(147, 'it is not possible to establish any distinct weight standard')
		],
		'ehrenkreutz-1963'
	),
	abbasidDinar(
		[1099, 1101],
		0.93,
		[0.9, 0.96],
		'D',
		'Two Baghdad dinars of the Seljuk sultan Barkiyaruq, of AH 492 and 494 (1098–1099 and 1100–1101): 96% and 90%, so 93% between them (derived). The weight had no standard.',
		[
			E59(160, ['Barkiyaruq', '492 96', '494 90']),
			E59(147, 'it is not possible to establish any distinct weight standard')
		],
		'ehrenkreutz-1959'
	),
	abbasidDinar(
		[1201, 1213],
		0.925,
		[0.9, 0.96],
		'E',
		'An estimate: the standard measured from 1214, carried back to 1201. Baghdad’s dinars of the whole 13th century are called ‘quite pure’, and those measured from 1214 to 1225 are of the same caliph, al-Nasir (1180–1225). None of these years was itself measured.',
		[
			doc('bates-metcalf-1989-p424', [
				'for the thirteenth century (until the Mongol conquest) the coins of these mints are common, large, well engraved, and quite pure',
				'completely irregular in weight'
			]),
			E59(154, 'the standard of fineness fluctuated between 91%-94%')
		],
		'ehrenkreutz-1959'
	),
	abbasidDinar(
		[1214, 1258],
		0.925,
		[0.9, 0.96],
		'D',
		'Thirteen Baghdad dinars of al-Nasir, al-Mustansir and al-Musta’sim, 1214–1258, 90–96% (Table VI); the middle of 91–94% (derived). Rated D because the weight had no standard.',
		[
			E59(154, 'the standard of fineness fluctuated between 91%-94%'),
			E59(147, 'it is not possible to establish any distinct weight standard')
		],
		'ehrenkreutz-1959'
	)
];
const ABBASID_DIRHAM_STANDARDS: Standard[] = [
	{
		years: [750, 999],
		grams: 2.975,
		low: 2.8,
		high: 2.975,
		tier: 'D',
		how: 'The dirham of 7/10 of the 4.25 g mithqal, 2.975 g (derived), taken as fine silver; Persian dirhams were usually 2.80–2.85 g. Until the 11th century, when they were debased.',
		cites: [
			book('iranica-dirham', 1, [
				'The weight standard of the dirham continued to be defined as 7/10 of this meṯqāl of 4.25 grams',
				'Around the beginning of the 11th century, dirhams in Persia became increasingly debased in alloy and scarce, finally disappearing completely.'
			])
		],
		source: 'iranica-dirham'
	}
];

const MEROVINGIAN_STANDARDS: Standard[] = [
	merovingian(
		[575, 612],
		0.95,
		[0.9, 0.99],
		'C',
		'Struck in the emperors’ names: about 95% gold. The legal weight was probably 21 siliquae, 3.99 g (Prou, p. XXIV), but no solidus of Maurice in his catalogue reaches it.',
		[
			bookText('prou-1892', 'aucun des sous d’or de Maurice Tibère n’atteint ce poids'),
			MERO(
				179,
				'La fabrication au nom des empereurs byzantins se maintient à un titre élevé, autour de 95 %'
			)
		]
	),
	merovingian(
		[613, 628],
		0.91,
		[0.9, 0.95],
		'C',
		'Clotaire II, in his own name: about 4 points less, 91% gold.',
		[
			MERO(179, 'Après 613, au moment où le roi Clotaire II réunifie'),
			MERO(179, 'On observe un léger décrochage pour Clotaire II (615-629) d’environ 4 %')
		]
	),
	merovingian(
		[629, 639],
		0.87,
		[0.86, 0.9],
		'C',
		'Dagobert: 4 points less again, 87% gold (85% in the Sutton Hoo hoard, about 625; 80% at Nietap, about 630–635).',
		[
			MERO(
				179,
				'à nouveau une légère baisse (encore 4 %) pour les émissions de Dagobert (629-639)'
			),
			MERO(177, 'Elles sont autour de 85 % à Sutton Hoo'),
			MERO(179, 'de 80 % à Nietap, vers 630-635')
		]
	),
	merovingian(
		[640, 656],
		0.47,
		[0.32, 0.62],
		'D',
		'After about 640 the gold fell fast and varied from coin to coin: Sigebert III’s eight solidi assayed average 47% (32% to 57%, derived); the Crondall hoard, about 650, 62%.',
		[
			MERO(181, 'Autour de 640, le monnayage ferait le grand écart'),
			MERO(179, 'de 62 % à Crondall, daté vers 650')
		]
	),
	merovingian(
		[657, 675],
		0.385,
		[0.31, 0.63],
		'D',
		'To the end of gold striking, about 675: 38% to 39% in the Séviac hoard of shortly before 670 (13% to 80%); the royal solidi assayed, 31% to 63%.',
		[
			MERO(179, 'moyenne et médiane se situent autour de 38-39%'),
			MERO(179, 'jusqu’à l’arrêt des frappes d’or vers 675')
		]
	)
];

/**
 * The stavraton (R-050, 2026-12-13): Byzantium's silver coin from about 1367, worth half the
 * debased hyperpyron, by DOC 5's weights and assays, to Constantine XI's of the siege.
 */
const STAVRATON_STANDARDS: Standard[] = [
	{
		years: [1367, 1394],
		grams: 8.5 * 0.933,
		low: 8.5 * 0.91,
		high: 8.5 * 0.955,
		tier: 'C',
		how: 'A coin of about 8.5 g, most of them 91% to 95.5% silver: 7.93 g of silver.',
		cites: [
			DOC5(
				42,
				'the stavraton of ca. 8.5 g, falling in due course to ca. 7.4 g, created probably in 1367'
			),
			DOC5(46, 'The majority of them fall between 910/1,000 and 955/1,000')
		],
		source: 'grierson-doc5-1999'
	},
	{
		years: [1395, 1424],
		grams: 7.2 * 0.928,
		tier: 'C',
		how: 'Manuel II’s stavraton of about 7.2 g at 92.8% silver: 6.68 g of silver.',
		cites: [
			DOC5(214, 'The weight of the stavraton was reduced to ca. 7.2 g'),
			DOC5(230, 'as against 92.8% (6 specimens)')
		],
		source: 'grierson-doc5-1999'
	},
	{
		years: [1425, 1448],
		grams: 7.09 * 0.904,
		tier: 'C',
		how: 'John VIII’s stavraton of about 7.09 g at 90.4% silver: 6.41 g of silver.',
		cites: [DOC5(230, 'indicating a mode of 7.09 g'), DOC5(230, '90.4% Ag (8 specimens)')],
		source: 'grierson-doc5-1999'
	},
	{
		// The range is the earlier coins' fineness, 90.4% to 95% (R-050, 2026-12-24).
		years: [1449, 1453],
		grams: 6.5 * 0.93,
		low: 6.5 * 0.904,
		high: 6.5 * 0.95,
		tier: 'C',
		how: 'Constantine XI’s stavraton: 35 in one hoard average 6.50 g, at 93% silver (three analysed): 6.05 g of silver (derived). Many were made from church plate.',
		cites: [
			DOC5(238, [
				'The 35 stavrata in the hoard average 6.50 g',
				'averaging 93% Ag',
				'many were made from church ornaments and plate'
			])
		],
		source: 'grierson-doc5-1999'
	}
];

/**
 * The Venetian lira (lira piccola) in silver: a scudo of 30.1 g for 7 lire in 1578 and 12.4 by
 * 1739, then 2.4 g from 1750 (checked: the 1797 tollero of 23.4 g for 10 lire is 2.34 g).
 */
const VENICE = (quote: string) => wiki('Venetian lira', quote);
/** The grosso of 2.1 g of silver, at 26 piccoli in 1200, 32 in 1284 and 48 by 1350 (240 to the lira). */
const GROSSO = 2.1;
const GROSSO_CITE = VENICE(
	'It contained 2.1 g fine silver and was valued in 1200 CE at 26 denari piccoli, increasing to 48 piccoli by 1350.'
);
const EARLY_VENLIRA: Standard[] = [
	{
		years: [1200, 1200],
		grams: (240 * GROSSO) / 26,
		low: 240 * 0.08,
		high: (240 * GROSSO) / 26,
		tier: 'C',
		how: 'The grosso of 2.1 g at 26 piccoli, 240 piccoli to the lira (the piccolo itself held only 0.08 g).',
		cites: [GROSSO_CITE, VENICE('it contained only 0.08 g fine silver by 1200 CE')],
		source: 'wiki-venlira'
	},
	{
		years: [1284, 1284],
		grams: (240 * GROSSO) / 32,
		tier: 'C',
		how: 'The grosso at 32 piccoli, when the gold ducat was issued at 18 grossi (2.4 lire).',
		cites: [
			VENICE(
				'it was initially valued at 2.4 lire piccole or 18 silver grossi (each grosso then worth 32 piccoli)'
			)
		],
		source: 'wiki-venlira'
	},
	{
		years: [1350, 1350],
		grams: (240 * GROSSO) / 48,
		tier: 'C',
		how: 'The grosso at 48 piccoli.',
		cites: [GROSSO_CITE],
		source: 'wiki-venlira'
	}
];
/** 1472: the gold ducat at 6.2 lire, a point quoted in ducats (its own hub). */
const VENLIRA_1472_CITE = VENICE('By 1472 its value has increased to 6.2 lire piccole.');
const VENLIRA_1472: AncientAnchor = {
	year: 1472,
	span: 0,
	value: 6.2,
	tier: 'C',
	source: 'wiki-venlira',
	hub: 'X-XVD',
	note: `The gold ducat at 6.2 lire piccole in 1472. ${citeText(VENLIRA_1472_CITE)}`
};
/**
 * 1328–1471: the gold ducat's value in lire at each dated change, from Papadopoli's appendix (R-077, the
 * user's choice 2026-12-14), each held until the next. B for decrees, C for reported prices. Venetian-style
 * dates moved to ours (January 1443 is 1444).
 */
const PAPADOPOLI = (quote: string) => doc('papadopoli-1893', quote);
const PAPADOPOLI_DUCAT: [Year, Year, number, Tier, string, string][] = [
	// 1284 as well as the grosso's silver point (which answers for 1284 itself), so that 1285–1327
	// interpolate between two points in ducats.
	[
		1284,
		1284,
		2.4,
		'B',
		'2 lire 8 soldi: issued on 31 October 1284 at 18 grossi of 32 piccoli.',
		'Il ducato è valutato 18 grossi di 32 piccoli e cioè 48 soldi.'
	],
	[
		1328,
		1349,
		3.2,
		'B',
		'3 lire 4 soldi: on 12 September 1328 the Quarantìa ordered the ducat to pass for 24 grossi, 64 soldi.',
		'La Quarantìa ordina che il ducato debba correre per 24 grossi, ossia 64 soldi.'
	],
	[
		1351,
		1378,
		3.2,
		'B',
		'3 lire 4 soldi, the rating of 1328 (1350 is the grosso’s own point).',
		'La Quarantìa ordina che il ducato debba correre per 24 grossi, ossia 64 soldi.'
	],
	[
		1379,
		1379,
		3.85,
		'C',
		'77 soldi: in July 1379 ducats were borrowed at a premium of 13 soldi.',
		"con l'aggio di 13 soldi per ducato, e cioè 77 soldi."
	],
	[
		1380,
		1380,
		4.275,
		'C',
		'4 lire 5 soldi early in the War of Chioggia and 4 lire 6 soldi in October 1380 (the mean).',
		'Durante la guerra di Chioggia il ducato valeva Lire 4 soldi 5.'
	],
	[
		1381,
		1381,
		4.125,
		'C',
		'4 lire 2 soldi 6 piccoli in July 1381.',
		'valeva Lire 4 soldi 2 piccoli 6.'
	],
	[
		1382,
		1398,
		3.975,
		'C',
		'3 lire 19 soldi 6 piccoli from July 1382.',
		'Il ducato valeva Lire 3 soldi 19 piccoli 6.'
	],
	[1399, 1407, 4.65, 'C', '93 soldi from October 1399.', 'Il ducato valeva 93 soldi.'],
	[
		1408,
		1416,
		4.8,
		'B',
		'96 soldi from 1408: the lira di grossi a oro of 10 ducats was 48 lire.',
		'ed a oro Lire 48, cioè il ducato 96 soldi.'
	],
	[1417, 1428, 5, 'C', '100 soldi from November 1417.', "Il ducato d'oro valeva soldi 100."],
	[
		1429,
		1443,
		5.2,
		'B',
		'104 soldi, rated so in July 1429.',
		"Il ducato d'oro è ragguagliato a 104 soldi."
	],
	[
		1444,
		1471,
		5.7,
		'C',
		'114 soldi from January 1444 (1443 Venetian style).',
		"Il ducato d'oro era salito a 114 soldi."
	]
];
const PAPADOPOLI_ANCHORS: AncientAnchor[] = PAPADOPOLI_DUCAT.map(
	([from, to, value, tier, how, quote]) => ({
		year: (from + to) / 2,
		span: (to - from) / 2,
		value,
		tier,
		source: 'papadopoli-1893',
		hub: 'X-XVD',
		note: `The gold ducat at ${how} ${citeText(PAPADOPOLI(quote))}`
	})
);
/**
 * The lira's silver between the dated points, 1473–1577, 1579–1738 and 1740–1749 (R-153): Buscemi and Ridolfi's
 * table, after Lane and Mueller, Mueller, and Federico, Schulze and Volckart. C.
 *
 * It replaces Malanima's series (Allen–Unger), which moves by decades and is too low for 1641–1699: 2.27 g in 1688 would
 * put gold at 10.9 times silver, with the zecchino at 17 lire (Lazari). At 3.13 g it is 15.1. In 1706 the silver ducat (110 carats, 952 fine
 * parts in 1,152) passed for 7 lire 4 soldi: 2.61 g a lira (derived), against 2.72 here and Malanima's 2.94. In
 * 1623–24 the ducatone (134½ carats, 1,092 fine) at 7 lire 5 soldi gives 3.64 g, against 3.59 here and 3.6.
 */
const VENLIRA_YEARLY: AncientAnchor[] = LIRA_GRAMS.flatMap(([from, grams], i) => {
	const next = LIRA_GRAMS[i + 1]?.[0] ?? 1750;
	const pieces: [Year, Year][] = [];
	// The points of 1578 and 1739 (VENLIRA_STANDARDS) answer for their own years.
	for (const [a, b] of [
		[1473, 1577],
		[1579, 1738],
		[1740, 1749]
	] as [Year, Year][]) {
		const [lo, hi] = [Math.max(from, a), Math.min(next - 1, b)];
		if (lo > hi) continue;
		// An anchor reaches as far either side, so an even number of years takes two.
		if ((hi - lo) % 2) pieces.push([lo, lo], [lo + 1, hi]);
		else pieces.push([lo, hi]);
	}
	return pieces.map(([lo, hi]) => ({
		year: (lo + hi) / 2,
		span: (hi - lo) / 2,
		value: TROY_OUNCE / grams,
		tier: 'C' as const,
		source: 'buscemi-ridolfi-2026',
		note: `The Venetian lira held ${grams} g of silver from ${from}: the table in Buscemi and Ridolfi’s supplement. ${citeText(VENICE_LIRA)}`
	}));
});
const VENLIRA_STANDARDS: Standard[] = [
	{
		years: [1578, 1578],
		grams: 30.1 / 7,
		tier: 'C',
		how: 'The scudo d’argento of 30.1 g of silver, issued for 7 lire.',
		cites: [
			VENICE(
				"The scudo d'argento of 30.1 g fine silver was introduced in 1578 for 7 lire, rising to 12.4 lire by 1739."
			)
		],
		source: 'wiki-venlira'
	},
	{
		years: [1739, 1739],
		grams: 30.1 / 12.4,
		tier: 'C',
		how: 'The same scudo, at 12.4 lire.',
		cites: [
			VENICE(
				"The scudo d'argento of 30.1 g fine silver was introduced in 1578 for 7 lire, rising to 12.4 lire by 1739."
			)
		],
		source: 'wiki-venlira'
	},
	{
		years: [1750, 1848],
		grams: 2.4,
		tier: 'B',
		how: 'From 1750, 2.4 g of silver a lira.',
		cites: [
			VENICE(
				'their post-1750 currency system when the lira piccola contained 2.4 grams fine silver'
			),
			VENICE('The tollero of 23.4 g fine silver was issued in 1797 for 10 lire.')
		],
		source: 'wiki-venlira'
	}
];

/**
 * Silver as money from about 2600 BCE: Englund (2011) dates value equivalence in accounts to the
 * Fara sales of about 2600 BCE, and those sales were priced in shekels of silver (Gelb et al.
 * 1991). He finds no such use of silver in the archaic texts of about 3300–3000 BCE.
 */
const SHEKEL_FROM_CITES = [
	book('englund-2011', 44, [
		'concept of value equivalency was a secure element in Babylonian accounting by at least the time of the sales contracts of the Early Dynastic IIIa (Fara) period',
		'2600 bc'
	]),
	book('gelb-1991', 48, 'Date: Fara or the earlier phase of the Pre-Sargonic period.'),
	book('gelb-1991', 49, '10 shekels of silver (as its price) (to) 2(?) PNs were weighed out.'),
	book(
		'englund-2011',
		33,
		'we have no clear evidence in the archaic texts of the use of weights, nor any evidence that silver was in any way used in early households'
	),
	book(
		'gelb-1991',
		31,
		'with one or possibly two exceptions, these texts do not record any numerals and signs for commodities (such as silver, barley, oil, wool, etc.'
	),
	book(
		'ross-2023',
		406,
		'favoured its role as a dominant measure of value (together with grain) from about 2600 BCE until coinage'
	)
];
const SHEKEL_STANDARDS: Standard[] = [
	{
		years: [-2599, -60],
		grams: 8.4,
		tier: 'C',
		how: 'The Babylonian shekel: about 8.4 g of silver (a weight; local standards varied). Land was priced in shekels of silver by the Fara period, about 2600 BCE; the archaic texts before it show no such use of silver.',
		cites: [
			...SHEKEL_FROM_CITES,
			wiki(
				'Talent (measurement)',
				'The Babylonian weights are approximately: shekel (8.4 g, 0.30 oz), mina (504 g, 1 lb 1.8 oz) and talent (30.2 kg, 66 lb 9 oz).'
			)
		],
		source: 'wiki-shekel'
	}
];
/**
 * The New Kingdom's copper deben, about 91 g (90–95 g), valued in silver: about 100 units of copper
 * to one of silver for most of the period (Rademakers et al. 2024, Haring 2009), 60 towards the end
 * of the 20th Dynasty (Haring). Taken here from 1100 BCE, as neither gives a year.
 */
const DEBEN_WEIGHT = [
	wiki('Deben (unit)', 'From the New Kingdom one deben was equal to about 90 g'),
	wiki('Ancient Egypt', 'the deben, a weight of roughly 91 g')
];
const RADEMAKERS = (quote: string) =>
	read(
		'Rademakers, F., Odler, M. & Auenmüller, J. (2024). Copper-based metallurgy (up to 332 BCE). UCLA Encyclopedia of Egyptology, §5.2, p. 29 (CC BY)',
		'https://escholarship.org/uc/item/6rn017r8',
		quote
	);
const HARING = (quote: string) =>
	read(
		'Haring, B. (2009). Economy. UCLA Encyclopedia of Egyptology, p. 8',
		'https://escholarship.org/uc/item/2t01s4qj',
		quote
	);
const DEBEN_COPPER = 91;
const OLD_KINGDOM = wiki('Old Kingdom of Egypt', 'the Old Kingdom is the period spanning c. 2700');
/**
 * The gold deben of about 13.6 g, Old Kingdom to Second Intermediate Period, in silver: Egypt's
 * gold was cheap before 1100 BCE, at most 3.33 of silver (Ross & Bettenay 2023), 2 in the New
 * Kingdom (Haring). E: the ratios are few, and Haring reads the earliest lists as putting silver first.
 */
const GOLD_DEBEN = 13.6;
const GOLD_DEBEN_STANDARDS: Standard[] = [
	{
		years: [-2699, -1550],
		grams: GOLD_DEBEN * Math.sqrt(2 * 3.33),
		low: GOLD_DEBEN * 2,
		high: GOLD_DEBEN * 3.33,
		tier: 'E',
		how: `A deben of about ${GOLD_DEBEN} g of gold, at 2 to 3.33 of silver to 1 of gold (Egypt’s ratios before 1100 BCE; their geometric mean, 2.58): about ${(GOLD_DEBEN * Math.sqrt(2 * 3.33)).toFixed(0)} g of silver (derived). Haring notes that the earliest texts list silver before gold, which may mean silver was then dearer.`,
		cites: [
			wiki(
				'Deben (unit)',
				'Stone weights from the Old Kingdom have been found, weighing about 13.6 g'
			),
			OLD_KINGDOM,
			book(
				'ross-2023',
				411,
				'Most striking are exceptionally low values for Egypt across almost 2000 years (maximum 3.3)'
			),
			book('ross-2023', 414, [
				'Prior to 1100 BCE, we propose that gold sourced from Egypt (Nubia) was the dominant',
				'with a local peak GSR value of 3.33'
			]),
			HARING('One unit of gold equaled two of silver.'),
			HARING(
				'It is assumed that before the late Middle Kingdom silver was more valuable than gold, because whenever earlier texts mention both metals, silver is mentioned first'
			)
		],
		source: 'ross-2023'
	}
];
const DEBEN_STANDARDS: Standard[] = [
	{
		years: [-2699, -1550],
		grams: 28 / 100,
		low: 27 / 100,
		high: 29 / 100,
		tier: 'E',
		how: 'The copper deben before the New Kingdom, about 28 g (27–29 g; a weight from Buto of the Second Dynasty, before 2700 BCE, gives 29 g), at the New Kingdom’s 100 of copper to 1 of silver: 0.28 g of silver (derived). No earlier ratio survives, so the later one is carried back.',
		cites: [
			wiki('Deben (unit)', 'The inscribed value is of 3 deben, representing a unit of 29 grams'),
			OLD_KINGDOM,
			RADEMAKERS(
				'The existence of copper deben, with a value of c. 28 grams, has been identified for the Middle Kingdom (Vercoutter 1977).'
			),
			wiki(
				'Deben (unit)',
				'From the Middle Kingdom date deben weight units used for particular metals, referred to as copper deben and gold deben, the former being about twice as heavy'
			),
			RADEMAKERS(
				'Based on values mentioned in texts, a ratio of 1:100 can be averaged for the New Kingdom value of a silver unit to a copper unit (Černý 1954; see also Johnsen 2018). There is no earlier evidence that would enable us to compare the relative value of copper to either silver or gold.'
			)
		],
		source: 'rademakers-2024'
	},
	{
		years: [-1549, -1101],
		grams: DEBEN_COPPER / 100,
		low: 90 / 100,
		high: 95 / 100,
		tier: 'D',
		how: `A deben of about ${DEBEN_COPPER} g of copper (90–95 g), at about 100 of copper to 1 of silver: ${(DEBEN_COPPER / 100).toFixed(2)} g of silver (derived). The ratio is an average of the values in texts.`,
		cites: [
			...DEBEN_WEIGHT,
			RADEMAKERS(
				'In the New Kingdom, the fundamental unit of copper deben was tripled and weighed 90–95 grams'
			),
			RADEMAKERS(
				'Based on values mentioned in texts, a ratio of 1:100 can be averaged for the New Kingdom value of a silver unit to a copper unit'
			),
			HARING(
				'The ratio of silver to copper was stable during much of the New Kingdom (1 unit of silver against 100 units of copper), but changed towards the end of the 20th Dynasty (1 unit of silver against 60 of copper).'
			)
		],
		source: 'rademakers-2024'
	},
	{
		years: [-1100, -1069],
		grams: DEBEN_COPPER / 60,
		low: 90 / 60,
		high: 95 / 60,
		tier: 'D',
		how: `Towards the end of the 20th Dynasty silver fell to about 60 of copper: ${(DEBEN_COPPER / 60).toFixed(2)} g of silver a deben (derived). Taken here from 1100 BCE; the source gives no year.`,
		cites: [
			...DEBEN_WEIGHT,
			HARING(
				'The ratio of silver to copper was stable during much of the New Kingdom (1 unit of silver against 100 units of copper), but changed towards the end of the 20th Dynasty (1 unit of silver against 60 of copper).'
			)
		],
		source: 'rademakers-2024'
	}
];
/**
 * Grain in the New Kingdom, in the deben itself (hub `X-EGB`): at Deir el-Medina "2 deben of copper
 * per khar of either grain" (emmer or barley) was the notional standard (Eyre 1999, p. 54 n. 114,
 * from Janssen 1975), a khar being 76.88 litres (Morfini 2019, ch. 6, p. 1). Over the deben's years,
 * 1550–1070 BCE, as Eyre has "in the New Kingdom at least" a notional value of grain. E: one
 * notional valuation, of emmer, a hulled wheat, standing for bread wheat.
 */
const KHAR_LITRES = 76.88;
const EMMER_CITES = [
	book(
		'eyre-1999',
		54,
		'in the New Kingdom at least a notional fixed value of grain against the gold/silver/copper standards is clear'
	),
	book(
		'eyre-1999',
		54,
		'at Deir el-Medina a valuation of 2 deben of copper per khar of either grain was the notional standard'
	),
	book('morfini-2019', 1, 'a measure of the volume of grain, either emmer or barley'),
	book('morfini-2019', 1, 'corresponds to 76.88 litres and consists of 4 oipe or 16 hekat')
];
const egyptWheat = (): AncientAnchor => ({
	year: (-1549 + -1069) / 2,
	span: (-1069 - -1549) / 2,
	value: KHAR_LITRES / 2 / 100,
	tier: 'E',
	source: 'eyre-1999',
	note: `Grain in New Kingdom Egypt, 1550–1070 BCE: 2 deben of copper a khar of emmer or barley, the notional standard at Deir el-Medina, a khar being ${KHAR_LITRES} litres: ${(KHAR_LITRES / 2).toFixed(2)} litres a deben (derived). Emmer, a hulled wheat, stands for bread wheat, and a notional value for a price. ${EMMER_CITES.map(citeText).join(' ')}`,
	hub: 'X-EGB'
});
/**
 * A month's pay at Deir el-Medina, the tomb-builders' village (R-087, 2026-12-24): 4 sacks (khar) of
 * emmer and 1½ of barley, at the notional 2 deben a khar: 11 deben of copper, 30 days (derived). E: a
 * notional price, and skilled men whose grain kept a household. The shekel keeps Mesopotamia's norm for
 * these years, so this point is read only for the deben (SeriesAnchor.ownHub).
 */
const EGYPT_MONTH_KHAR = 4 + 1.5;
const EGYPT_NK_WAGE_CITES = [
	book('vymazalova-2016', 7, [
		'the basic ration for a worker included 4 sacks of emmer and 1 ½ sacks of barley',
		'Monthly payments in the form of grain came from the royal granary.'
	]),
	EMMER_CITES[1]!,
	EMMER_CITES[2]!
];
const egyptNewKingdomWage = (): AncientAnchor => ({
	year: (-1549 + -1069) / 2,
	span: (-1069 - -1549) / 2,
	value: 30 / (EGYPT_MONTH_KHAR * 2),
	tier: 'E',
	source: 'vymazalova-2016',
	note: `The tomb-builders of Deir el-Medina, New Kingdom Egypt: 4 sacks of emmer and 1½ of barley a month, 11 deben of copper at the notional 2 deben a sack, so about ${(30 / (EGYPT_MONTH_KHAR * 2)).toFixed(1)} days a deben over 30 days (derived). They were skilled, and the grain kept a household. ${EGYPT_NK_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-EGB',
	ownHub: true
});
const HAMMURABI_CITES = [
	wiki(
		'Shekel',
		'The Code of Hammurabi (circa 1800 BC) sets the value of unskilled labour at approximately ten shekels per year of work'
	)
];
/**
 * Assur, 631–612 BCE: hired men's wages in silver (Radner 2007). The one contract naming its work,
 * bringing in a harvest, pays a shekel for a month, "the bottom scale" of the Assur wages; caravan
 * staff had 2 to 3½ shekels, "at least twice" the going rate for harvesting work. About 30 days a
 * shekel, as in Hammurabi's law 273. D (one city's archives, late in the empire). The Assyrian
 * shekel, a weight of silver, is taken as the Babylonian.
 */
const ASSUR_WAGE_CITES = [
	book(
		'radner-2007',
		194,
		'the wage of one shekel of silver for a month’s work is at the bottom scale of the wages attested in the Assur material'
	),
	book('radner-2007', 195, 'at least twice as high as the going rate for harvesting work')
];
/**
 * The Persian empire about 500 BCE: Darius's gold daric "represented initially about 1 month of a
 * soldier's wage" (Wikipedia, "Achaemenid coinage"): about 30 days a daric, as Athens' drachma a
 * day gives (a daric was 25 Attic drachmas). A soldier's pay for a labourer's, as for Rome in
 * Polybius' day: D. 475 BCE ± 25, from the daric's first year.
 */
const DARIC_WAGE_CITES = [
	wiki('Achaemenid coinage', "It represented initially about 1 month of a soldier's wage."),
	wiki('Achaemenid coinage', 'Darius introduced the reformed currency system from about 510–500')
];
const daricWage = (): AncientAnchor => ({
	year: -474,
	span: 25,
	value: 30,
	tier: 'D',
	source: 'wiki-achaemenid',
	note: `A soldier’s month in the Persian empire about 500 BCE: a gold daric, so about 30 days a daric. ${DARIC_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XPD'
});
/**
 * Babylon's 1st dynasty after Hammurabi, 1749–1626 BCE: independent workers hired by the month and
 * paid in silver, the mean wage by reign in shekels a year (Farber 2021, Table 4.2-7, pp. 155–156,
 * a month's shekel counting as 12). Days a shekel at 30-day months: 360 / wage (derived). D (one to
 * five texts a reign).
 */
const FARBER_HEADER = book(
	'farber-2021',
	155,
	'Silver Barley Mixed and other Ruler Date range Wage in shekels Range Count'
);
const FARBER_TWELVE = book(
	'farber-2021',
	151,
	'a monthly wage of 1 shekel silver or 1 gur barley is shown on the tables as'
);
const FARBER_REIGNS: {
	from: Year;
	to: Year;
	wage: number;
	low: number;
	high: number;
	row: string;
	page: number;
	ruler: string;
}[] = [
	{
		from: -1748,
		to: -1711,
		wage: 5.18,
		low: 4,
		high: 6,
		row: 'Si 1749- 1712 5.18 4.00- 6.00 4',
		page: 155,
		ruler: 'Samsu-iluna'
	},
	{
		from: -1710,
		to: -1683,
		wage: 16,
		low: 16,
		high: 16,
		row: 'Ae 1711- 1684 16.00 16.00- 16.00 1',
		page: 155,
		ruler: 'Abi-ešuh'
	},
	{
		from: -1682,
		to: -1646,
		wage: 10.67,
		low: 8,
		high: 12,
		row: 'Ad 1683- 1647 10.67 8.00- 12.00 3',
		page: 156,
		ruler: 'Ammi-ditana'
	},
	{
		from: -1645,
		to: -1625,
		wage: 9.2,
		low: 6,
		high: 12,
		row: 'Aṣ 1646- 1626 9.20 6.00- 12.00 5',
		page: 156,
		ruler: 'Ammi-ṣaduqa'
	}
];
const FARBER_CITES = FARBER_REIGNS.map((r) => book('farber-2021', r.page, r.row));
const farberWages = (): AncientAnchor[] =>
	FARBER_REIGNS.map((r, i) => ({
		year: (r.from + r.to) / 2,
		span: (r.to - r.from) / 2,
		value: 360 / r.wage,
		low: 360 / r.high,
		high: 360 / r.low,
		tier: 'D',
		source: 'farber-2021',
		note: `Hired work in Babylon under ${r.ruler}, ${1 - r.from}–${1 - r.to} BCE: independent workers hired by the month and paid in silver had ${r.wage} shekels a year on average (from ${r.low} to ${r.high}), so about ${Math.round(360 / r.wage)} days a shekel at 30-day months (derived). ${[FARBER_HEADER, FARBER_TWELVE, FARBER_CITES[i]!].map(citeText).join(' ')}`,
		hub: 'X-XBS'
	}));
/**
 * Babylonia, 610–539 BCE (Jursa 2015, pp. 359–360): a shekel a month is paid for light or
 * intermittent work, guards and shepherds, never for heavy or continuous work; Uruk's silver
 * "rations" for its unskilled temple labourers were 1.5 shekels a month in Nebuchadnezzar's 12th
 * to 24th years (593–581 BCE), then 0.75 to 1 to the end of Nabonidus' reign. 30 days a shekel (20
 * to 40), as at Assur and in Hammurabi's law. D.
 * (538–501 BCE: Persepolis, below; Jursa has only heavy work for those years.)
 */
const JURSA_LIGHT = [
	book(
		'jursa-2015',
		360,
		'Even the wage of one shekel per month is never paid for a full-time occupation involving heavy, or even just continuous labor (in contrast to guard or shepherding duties, for example).'
	),
	book('jursa-2015', 359, 'Between 12 and 24 Nbk, the standard was 1.5 shekels'),
	book(
		'jursa-2015',
		359,
		'thereafter, monthly payments fell to between 0.75 and 1 shekel and remained roughly on this level until the end of the reign of Nabonidus'
	)
];
/**
 * 538–501 BCE: Persepolis' Treasury workmen under Xerxes (482–466 BCE) at the low end of the scale
 * had ½ shekel a month in silver (Cameron 1948, p. 36), "only one-third" of their pay, the rest in
 * sheep or wine, or elsewhere "one-half": about 1 to 1.5 shekels in all, 20 to 30 days a shekel
 * (derived). Later than the years it stands for, and the whole reconstructed from the cash part:
 * E (decided by the user 2026-12-14, in place of Jursa's heavy work under Darius).
 */
const PERSEPOLIS_CITES = [
	read(
		'Cameron, G. G. (1948). Persepolis Treasury Tablets (OIP 65), p. 36 (the scan’s OCR garbles the fractions)',
		'https://isac.uchicago.edu/node/3228',
		'By the twelfth year the number of workmen has increased but the increase is in the lower income bracket: 1 man @ 1½ shekels, 5 men @ ¾ shekel, 14 men @ ½ shekel'
	),
	book(
		'cameron-1948',
		36,
		'the wage scale indicated doubtless represents only one-third of the total payment with the balance having already been paid in sheep or wine'
	),
	book('cameron-1948', 36, 'both of these sums represent but one-half of the total wages paid')
];
/**
 * 1625–632 BCE, between Babylon's 1st dynasty and Assur's contracts: wages then are mostly in
 * barley, and money often gold, tin or lead. The traditional Mesopotamian norm, a kurru (gur) of
 * barley or a shekel of silver a month (Jursa 2015, p. 365; Farber 2021, p. 202, from the laws of
 * Hammurabi and Eshnunna), bridges it: 30 days a shekel, E (a convention, not a wage paid then).
 */
const CONVENTION_CITES = [
	book(
		'jursa-2015',
		365,
		'one kurru = one shekel of silver being the most commonly cited ‘ideal’ monthly wage'
	),
	book(
		'farber-2021',
		202,
		'one shekel silver or 1 gur barley per month (based on the Hammu-rabi and Ešnunna law codes)'
	)
];
const conventionWage = (): AncientAnchor => ({
	year: (-1624 + -631) / 2,
	span: (-631 - -1624) / 2,
	value: 30,
	tier: 'E',
	source: 'jursa-2015',
	note: `Mesopotamia, 1625–632 BCE, where wages were mostly paid in barley: the traditional norm of a kurru of barley or a shekel of silver a month, so about 30 days a shekel. A convention standing in for wages, not a wage paid then. ${CONVENTION_CITES.map(citeText).join(' ')}`,
	hub: 'X-XBS'
});
const jursaWages = (): AncientAnchor[] => [
	{
		year: (-609 + -538) / 2,
		span: (-538 - -609) / 2,
		value: 30,
		low: 20,
		high: 40,
		tier: 'D',
		source: 'jursa-2015',
		note: `Light or intermittent paid work in Babylonia, 610–539 BCE: a shekel a month, for guards and shepherds; Uruk’s unskilled temple labourers had 1.5 shekels a month in silver in 593–581 BCE, then 0.75 to 1. About 30 days a shekel (20 to 40) at 30-day months (derived). ${JURSA_LIGHT.map(citeText).join(' ')}`,
		hub: 'X-XBS'
	},
	{
		year: (-537 + -500) / 2,
		span: (-500 - -537) / 2,
		value: 24,
		low: 20,
		high: 30,
		tier: 'E',
		source: 'cameron-1948',
		note: `538–501 BCE, from Persepolis’ Treasury workmen of 482–466 BCE: the lowest paid had ½ shekel a month in silver, a third to a half of their pay, so about 1 to 1.5 shekels in all, about 24 days a shekel (20 to 30) at 30-day months (derived). Later than the years it stands for. ${PERSEPOLIS_CITES.map(citeText).join(' ')}`,
		hub: 'X-XBS'
	}
];
const assurWage = (): AncientAnchor => ({
	year: -620,
	span: 10,
	value: 30,
	tier: 'D',
	source: 'radner-2007',
	note: `Hired work in Assur, about 631–612 BCE: a shekel of silver for a month’s harvesting, the lowest wage in the city’s contracts (caravan staff had two to three and a half shekels), so about 30 days a shekel. ${ASSUR_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XBS'
});
/**
 * Ur III, 2100–2004 BCE: "One third of a shekel would hire one guruš for 20-30 workdays" (Cripps
 * 2017, §8.3.6, citing Englund), 60 to 90 days a shekel. D (a secondary statement). From the
 * shekel's first year in the catalog, 2100 BCE.
 */
const UR3_WAGE_CITES = [
	doc('cripps-2017', [
		'One third of a shekel would hire one',
		'for 20-30 workdays (Englund 2012b: 129).'
	])
];
/**
 * 2600–2101 BCE: no silver wage survives from before Ur III, so Ur III's stands in, E. Englund
 * dates silver as a measure of value to the Fara sales of about 2600 BCE.
 */
/**
 * 3300–2601 BCE, before silver money: a day's ration of barley, the bevelled-rim bowl's measure.
 * Englund (2011) reads the bowl's sign as the standard daily ration and N1 as a labourer's month
 * ration; most bowls hold 0.78–1.21 litres (Wikipedia). E: a ration, below a hired wage.
 */
const RATION_CITES = [
	book('englund-2011', 45, [
		'pictographic representation of the bevelled',
		'rim bowl, a clay bowl with a capacity equal to a standardized daily ration in Mesopotamia'
	]),
	book(
		'englund-2011',
		45,
		'It therefore seems reasonable to assume that the numerical sign N 1 represents one month-ration for one labourer in the archaic period.'
	),
	wiki('Bevelled rim bowl', 'Most BRBs hold 0.78–1.21 litres.')
];
const archaicRation = (): AncientAnchor => ({
	year: (-3299 + -2600) / 2,
	span: (-2600 - -3299) / 2,
	value: 100 / Math.sqrt(0.78 * 1.21),
	low: 100 / 1.21,
	high: 100 / 0.78,
	tier: 'E',
	source: 'englund-2011',
	note: `3300–2601 BCE, before silver was money: a labourer’s daily ration of barley, the measure of a bevelled-rim bowl (0.78–1.21 litres), so about 100 days a hectolitre. A ration, not a wage: Ur III’s hired men had 3 to 5 times as much. ${RATION_CITES.map(citeText).join(' ')}`,
	hub: 'X-XBL'
});
const earlyDynasticWage = (): AncientAnchor => ({
	year: (-2599 + -2100) / 2,
	span: (-2100 - -2599) / 2,
	value: Math.sqrt(60 * 90),
	low: 60,
	high: 90,
	tier: 'E',
	source: 'cripps-2017',
	note: `2600–2101 BCE, before the first silver wages: Ur III’s hired labourer, a third of a shekel for 20 to 30 workdays (60 to 90 days a shekel), carried back to the Fara sales of about 2600 BCE, the first priced in silver. ${[...UR3_WAGE_CITES, SHEKEL_FROM_CITES[0]!].map(citeText).join(' ')}`,
	hub: 'X-XBS'
});
const ur3Wage = (): AncientAnchor => ({
	year: (-2099 + -2003) / 2,
	span: (-2003 - -2099) / 2,
	value: Math.sqrt(60 * 90),
	low: 60,
	high: 90,
	tier: 'D',
	source: 'cripps-2017',
	note: `A hired labourer (guruš) under the Third Dynasty of Ur, 2100–2004 BCE: a third of a shekel for 20 to 30 workdays, so 60 to 90 days a shekel. ${UR3_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XBS'
});
/**
 * 2003–1850 BCE: the Laws of Eshnunna (about 1792 BCE) set a hired man's wage at a shekel a month
 * (Farber 2021, p. 18): 30 days a shekel, as in Hammurabi's. Later than the years it stands for, so
 * E.
 */
const ESHNUNNA_WAGE_CITES = [
	book(
		'farber-2021',
		18,
		'Law 11 specifies wages of a hired man at 1 shekel silver per month (plus 60 sila per month, or 2 sila per day as provender).'
	),
	book('farber-2021', 18, 'who ruled Ešnunna around 1792')
];
const eshnunnaWage = (): AncientAnchor => ({
	year: (-2002 + -1849) / 2,
	span: (-1849 - -2002) / 2,
	value: 30,
	tier: 'E',
	source: 'farber-2021',
	note: `2003–1850 BCE, from the Laws of Eshnunna of about 1792 BCE: a hired man at a shekel of silver a month, besides his provender, so about 30 days a shekel. Later than the years it stands for. ${ESHNUNNA_WAGE_CITES.map(citeText).join(' ')}`,
	hub: 'X-XBS'
});
const hammurabiWage = (): AncientAnchor => ({
	year: -1799,
	span: 50,
	value: Math.sqrt(25 * 36),
	low: 25,
	high: 36,
	tier: 'D',
	source: 'wiki-shekel',
	note: `Unskilled work in Hammurabi’s laws (c. 1800 BCE): about ten shekels a year, so 25 to 36 days a shekel over 250 to 360 working days. ${HAMMURABI_CITES.map(citeText).join(' ')}`,
	hub: 'X-XBS'
});

/**
 * Wheat in Francia in 794: the Capitulary of Frankfurt's maximum, 4 deniers a modius (Devroey's
 * Table 4), of 40 to 55 litres (no agreed size): a point in the denier itself, D.
 */
const FRANKFURT_CITES = [
	book(DEVROEY, 205, 'Froment 24 livres 4 deniers 6 deniers'),
	book(DEVROEY, 207, 'une fourchette raisonnable de 40 à 55 ℓ de grain pour le muid')
];
function frankfurtWheat(): AncientAnchor {
	const per = (litres: number) => litres / 4 / 100;
	return {
		year: 794,
		span: 0,
		value: Math.sqrt(per(40) * per(55)),
		low: per(40),
		high: per(55),
		tier: 'D',
		source: DEVROEY,
		note: `Wheat in Francia, 794: at most 4 deniers a modius of 40 to 55 litres (the Capitulary of Frankfurt), ${(per(40) * 100).toFixed(0)} to ${(per(55) * 100).toFixed(1)} litres a denier. ${FRANKFURT_CITES.map(citeText).join(' ')}`,
		hub: 'X-XFD'
	};
}

/**
 * Byzantine wheat and wages, quoted in the gold coin itself (hub `X-XRS`), so the coin's
 * own gold carries them, and no gold:silver ratio is needed where none is known (700–1100).
 * Wheat: 1/12 nomisma a modios of 17.084 litres, "from the ninth to the eleventh century, up to
 * … Michael VII's reign" (1071). Wages: 10 nomismata a year, "from the sixth to the thirteenth
 * century", over the authors' own 250 working days; here to the coin's end in 1092.
 */
const MODIOS_LITRES = 17.084;
const BYZANTINE_WHEAT_CITES = [
	book(
		'morrisson-cheynet-2002',
		830,
		'From the ninth to the eleventh century, wheat was normally sold in Constantinople for 1⁄12 nomisma per modios, up to the critical period of revolts and invasions during Michael VII’s reign'
	),
	book('morrisson-cheynet-2002', 817, '17.084 liters (Schilbach, Metrologie, 95)')
];
const BYZANTINE_WAGE_CITES = [
	book(
		'morrisson-cheynet-2002',
		869,
		'The more modest salaries hover at around 1 nomisma a month or 10 nomismata a year, though employment was not assured throughout the year'
	),
	book('morrisson-cheynet-2002', 869, 'from the sixth to the thirteenth century'),
	book('morrisson-cheynet-2002', 867, 'We have calculated the annual salary over 250 working days')
];
const WORKING_DAYS = 250;

function byzantine(
	years: [Year, Year],
	value: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	hub: CurrencyId = 'X-XRS'
): AncientAnchor {
	const [from, to] = years;
	return {
		year: (from + to) / 2,
		span: (to - from) / 2,
		value,
		tier,
		source: 'morrisson-cheynet-2002',
		note: `${how} ${cites.map(citeText).join(' ')}`,
		hub
	};
}

const byzantineWheat = (): AncientAnchor =>
	byzantine(
		[800, 1070],
		(12 * MODIOS_LITRES) / 100,
		'C',
		`Wheat in Constantinople, 800–1070, at its usual price: 12 sea modioi (modios thalassios) of ${MODIOS_LITRES} litres to the gold coin, ${((12 * MODIOS_LITRES) / 100).toFixed(2)} hectolitres. Prices in dearth, and other modioi, differed.`,
		BYZANTINE_WHEAT_CITES
	);

/**
 * 1071 and 1072, between the usual price's years and Miletos's 1073: the usual price carried on, E.
 * Morrisson and Cheynet end it at the crises of Michael VII's reign (1071–78), whose own prices
 * they call tricky (p. 823, n. 19), so those are not used.
 */
const byzantineWheat1071 = (): AncientAnchor =>
	byzantine(
		[1071, 1072],
		(12 * MODIOS_LITRES) / 100,
		'E',
		`Wheat in Constantinople, 1071–1072, at the usual price of the years before: 12 sea modioi of ${MODIOS_LITRES} litres to the gold coin, ${((12 * MODIOS_LITRES) / 100).toFixed(2)} hectolitres. An estimate: the price held until the crises of Michael VII’s reign (1071–78), and no year is given for its end.`,
		BYZANTINE_WHEAT_CITES
	);

/**
 * Dated normal prices in Constantinople within 800–1070, from Morrisson and Cheynet's Table 5 (in
 * modioi thalassioi a nomisma, as they reduce them): under Basil I (867–886), 12 to the nomisma
 * (Skylitzes; 2 in the crisis before); 960, 8, "normal price" (Symeon Magistros); about 963, a load
 * for two mules, about 15 (Skylitzes, the authors' note 17). D: chroniclers' figures. Crisis prices
 * and the exceptional 766/767 are left out (R-050); the usual price stands for the years between.
 */
const BYZANTINE_DATED_WHEAT: [[Year, Year], number, string, Citation[]][] = [
	[
		[867, 886],
		12,
		'Wheat in Constantinople under Basil I, 867–886: 12 to the nomisma after a crisis at 2 (Skylitzes)',
		[book('morrisson-cheynet-2002', 822, '12 medimnoi, 1 nomisma')]
	],
	[
		[960, 960],
		8,
		'Wheat in Constantinople, 960: 8 modioi to the nomisma, the normal price (Symeon Magistros)',
		[book('morrisson-cheynet-2002', 823, '1⁄8 nomisma (normal')]
	],
	[
		[961, 965],
		15,
		'Wheat in Constantinople, about 963: a load for two mules to the nomisma, about 15 modioi (Skylitzes)',
		[
			book('morrisson-cheynet-2002', 823, 'load for 2 mules, 1 nomisma'),
			book(
				'morrisson-cheynet-2002',
				823,
				'amounting to around 15 modioi, given that one mule could'
			)
		]
	]
];
/**
 * Miletos, 1073: in the record of a handover of estates near Miletos (Patmos documents, vol. B,
 * no. 50, line 318), the curator's yearly allowance is paid as 1 nomisma "instead of 12 modioi of
 * wheat". The editor's note 51: the current price was somewhat lower, probably 13–15 modioi to the
 * nomisma, the price in the province where it was grown; in Constantinople it was surely higher.
 * Morrisson and Cheynet's Table 5 has it as 1⁄12 nomisma a modios. D: a commutation, provincial.
 */
const MILETOS_WHEAT_CITES = [
	book('patmos-2-1980', 6, 'αντί σίτου 12 μοδίων, νόμισμα 1'),
	book('patmos-2-1980', 34, 'ένώ είς τήν Κωνσταντινούπολιν θά ήτο ασφαλώς μεγαλύτερα'),
	book('morrisson-cheynet-2002', 823, '12 modioi, 1 nomisma'),
	BYZANTINE_WHEAT_CITES[1]!
];
/**
 * A Byzantine coin's price of wheat restated in gold (hub XAU), at the coin's gold in that year from
 * its standards, so that points in different coins of one region can be joined (R-088, 2026-12-15):
 * Miletos's nomisma of 1073 and the hyperpyron's 1170 are both gold. A conversion from the coin
 * itself gives the same result as before at the point's own year.
 */
function inGold(a: AncientAnchor, standards: Standard[]): AncientAnchor {
	const s = standards.find(({ years: [from, to] }) => from <= a.year && a.year <= to);
	if (!s) throw new Error(`No coin standard for ${a.year}`);
	const k = TROY_OUNCE / s.grams;
	return {
		...a,
		value: a.value * k,
		...(a.low !== undefined && a.high !== undefined ? { low: a.low * k, high: a.high * k } : {}),
		note: `${a.note} In gold, at the coin’s ${s.grams.toFixed(2)} g in ${a.year} (derived).`,
		hub: 'XAU'
	};
}
const miletosWheat = (): AncientAnchor =>
	inGold(
		{
			...byzantine(
				[1073, 1073],
				(12 * MODIOS_LITRES) / 100,
				'D',
				`Wheat near Miletos, 1073: a curator’s allowance of 12 modioi of wheat paid as 1 nomisma, ${((12 * MODIOS_LITRES) / 100).toFixed(2)} hectolitres at ${MODIOS_LITRES} litres a modios; the editor puts the local price at 13–15 modioi, and Constantinople’s higher. A commutation, not a sale, in the provinces, in the debased nomisma of the 1070s.`,
				MILETOS_WHEAT_CITES
			),
			high: (15 * MODIOS_LITRES) / 100,
			low: (12 * MODIOS_LITRES) / 100
		},
		SOLIDUS_STANDARDS
	);
/**
 * Wheat in Egypt under the Umayyads, 706–799 (699 is Bell's, below), from Ashtor (1976), p. 93's table "Wheat prices in
 * Egypt under the reign of the caliphs", read from the page images of the archive.org lending copy
 * (R-088, 2026-12-15). His prices are fractions of a dinar for an "irdabb (= 6 waibas)", which he
 * takes as "apparently of 109.6875 kg" (p. 94). The rows of 699–743 come from the Greek papyri
 * (his note 27 cites the Rainer papyri and his Histoire des prix), whose measure was the artaba of
 * 38.8 litres, the one Harper's prices up to 674 use; read that way they continue Harper's level,
 * read at 109.7 kg they fall 3–4-fold from it. The user's decision: the artaba as the value, his
 * 109.7 kg as the range's high end, E because the unit is inferred, for 743 and the century; 706–715
 * are D by Bell's artabas, with no such range (2026-12-24). In gold (hub XAU), at the
 * Umayyad dinar of 4.25 g at 98%. 714's "very low prices" (1/25) and 743's dearth are left out.
 */
const ASHTOR_1976_TABLE = read(
	'Ashtor, E. (1976). A Social and Economic History of the Near East in the Middle Ages. London: Collins, p. 93, “Wheat prices in Egypt under the reign of the caliphs”, read from the page images of the archive.org lending copy',
	'https://archive.org/details/socialeconomichi0000asht',
	'price of an irdabb (= 6 waibas)'
);
const ASHTOR_1976_IRDABB = read(
	'Ashtor, E. (1976). A Social and Economic History of the Near East in the Middle Ages, p. 94',
	'https://archive.org/details/socialeconomichi0000asht',
	'This table shows clearly that the price of an irdabb, apparently of 109.6875 kg, in the eighth century was 1/13–1/10 dinar'
);
const ASHTOR_EGYPT_WHEAT: [years: [Year, Year], irdabbs: number, row: string][] = [
	[[706, 707], 12, '706–707: 1/12 dinar'],
	[[709, 709], 13, '709: 1/13 dinar'],
	[[715, 715], 10, '715: 1/10 dinar'],
	[[743, 743], 14, '743: 1/14 dinar'],
	[[700, 799], 10, '8th cent.: 1/10 dinar']
];
const ASHTOR_IRDABB_KG = 109.6875;
/**
 * 699: 20 artabas a solidus in a papyrus of the Rainer collection (PERF 587), as Bell gives it twice
 * (p. xxxviii and the note on P.Lond. 1335, line 11), where Ashtor's table has ⅛ dinar. Bell's, since
 * he names the papyrus and its measure; Ashtor's is the range's low end. E: the two disagree, and
 * Bell's rates are those at which wheat owed as tax was turned into money.
 */
const BELL_1910_WHEAT = read(
	'Bell, H. I. (1910). Greek Papyri in the British Museum: Catalogue, with Texts, vol. IV: The Aphrodito Papyri. London: British Museum, p. xxxviii, read on the page image',
	'https://archive.org/details/greekpapyriinbri04brituoft',
	['In A.D. 699 it was 1 s. per 20 artabas', 'which may have been different from the market prices']
);
const BELL_1910_RATES = read(
	'Bell, H. I. (1910). Greek Papyri in the British Museum: Catalogue, with Texts, vol. IV: The Aphrodito Papyri. London: British Museum, p. xxxviii, read on the page image',
	'https://archive.org/details/greekpapyriinbri04brituoft',
	[
		'in 706–707, 1 s. per 12 artabas, in 709, 1 s. per 13 artabas, in 715–716, 1 s. per 10 artabas',
		'which may have been different from the market prices'
	]
);
function egypt699Wheat(): AncientAnchor {
	const k = (ARTABA_HL * TROY_OUNCE) / (4.25 * 0.98);
	return {
		year: 699,
		span: 0,
		value: 20 * k,
		low: 8 * k,
		high: 20 * k,
		tier: 'E',
		source: 'bell-1910',
		note: `Wheat in Egypt, 699: 20 artabas to the solidus in a papyrus (PERF 587), as Bell gives it. At ${(ARTABA_HL * 100).toFixed(1)} litres an artaba that is ${(20 * ARTABA_HL).toFixed(2)} hectolitres (derived). Ashtor’s table has ⅛ dinar an irdabb for the year, two and a half times as dear, which is the range’s other end. Bell’s is a rate for turning wheat owed as tax into money, perhaps not the market’s. In gold, at the Umayyad dinar of 4.25 g at 98%. ${[BELL_1910_WHEAT, ASHTOR_1976_TABLE].map(citeText).join(' ')}`,
		hub: 'XAU'
	};
}
/**
 * Wheat in Egypt in the quarter-centuries where Harper's sheet has no price: the normal range Rathbone
 * and von Reden give (their Table A8.17, from Morelli's unpublished collection), at its middle. D: a
 * period's range, not dated prices. At Harper's artaba and solidus, as his neighbouring groups are.
 */
const EGYPT_NORMAL_CITES = [
	bookText(
		'rathbone-vonreden-2015',
		'wheat was normally sold at 12 to 8 artaba per solidus in the fifth and sixth centuries AD'
	),
	bookText(
		'rathbone-vonreden-2015',
		'in the seventh into eighth centuries AD was somewhat lower at 13 to 9 artaba per solidus'
	)
];
const EGYPT_NORMAL: [from: Year, to: Year, few: number, many: number, cite: Citation][] = [
	[475, 499, 8, 12, EGYPT_NORMAL_CITES[0]!],
	[625, 649, 9, 13, EGYPT_NORMAL_CITES[1]!],
	[675, 698, 9, 13, EGYPT_NORMAL_CITES[1]!]
];
const egyptNormalWheat = (): AncientAnchor[] =>
	EGYPT_NORMAL.map(([from, to, few, many, cite]) => {
		const hl = (artabas: number) => (artabas * ARTABA_HL * TROY_OUNCE) / 4.51;
		const middle = (few + many) / 2;
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value: hl(middle),
			low: hl(few),
			high: hl(many),
			tier: 'D',
			source: 'rathbone-vonreden-2015',
			note: `Wheat in Egypt, ${from}–${to} CE: normally ${few} to ${many} artabas to the solidus; the middle, ${middle}, is ${(middle * ARTABA_HL).toFixed(2)} hectolitres at 38.8 litres an artaba (derived). A normal range for the period, not prices dated to these years. In gold, at 4.51 g a solidus. ${citeText(cite)}`,
			hub: 'XAU'
		};
	});
function ashtorEgyptWheat(): AncientAnchor[] {
	const dinarsPerOunce = TROY_OUNCE / (4.25 * 0.98);
	const artaba = (n: number) => n * ARTABA_HL;
	const irdabb = (n: number) => (n * ASHTOR_IRDABB_KG) / KG_PER_HECTOLITRE;
	// 706–707, 709 and 715: Bell gives the same rates from the papyri by the artaba, so the measure is
	// known and Ashtor's 109.7 kg is no longer their range's other end. D: tax rates, not sales.
	const byArtaba = (from: Year, to: Year, n: number, row: string): AncientAnchor => ({
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: artaba(n) * dinarsPerOunce,
		tier: 'D',
		source: 'bell-1910',
		note: `Wheat in Egypt, ${row}: ${n} artabas to the solidus in the Aphrodito papyri. At ${(ARTABA_HL * 100).toFixed(1)} litres an artaba that is ${artaba(n).toFixed(2)} hectolitres (derived). It is a rate for turning wheat owed as tax into money, perhaps not the market’s. Ashtor’s table has the same fraction, “an irdabb”. In gold, at the Umayyad dinar of 4.25 g at 98%. ${[BELL_1910_RATES, ASHTOR_1976_TABLE].map(citeText).join(' ')}`,
		hub: 'XAU'
	});
	return ASHTOR_EGYPT_WHEAT.map(([[from, to], n, row]) =>
		to <= 715
			? byArtaba(from, to, n, row.split(':')[0]!)
			: {
					year: (from + to) / 2,
					span: (to - from) / 2,
					value: artaba(n) * dinarsPerOunce,
					low: artaba(n) * dinarsPerOunce,
					high: irdabb(n) * dinarsPerOunce,
					tier: 'E',
					source: 'ashtor-1976',
					note: `Wheat in Egypt, ${row} an irdabb (Ashtor’s table). Read as the papyri’s artaba of ${(ARTABA_HL * 100).toFixed(1)} litres, ${artaba(n).toFixed(2)} hectolitres a dinar; at Ashtor’s irdabb, “apparently of ${ASHTOR_IRDABB_KG} kg”, ${irdabb(n).toFixed(2)} (derived, at ${KG_PER_HECTOLITRE.toFixed(1)} kg a hectolitre). The artaba continues Harper’s Egyptian prices to 674; the unit is inferred. In gold, at the Umayyad dinar of 4.25 g at 98%. ${[ASHTOR_1976_TABLE, ASHTOR_1976_IRDABB].map(citeText).join(' ')}`,
					hub: 'XAU'
				}
	);
}
const byzantineDatedWheat = (): AncientAnchor[] =>
	BYZANTINE_DATED_WHEAT.map(([years, modioi, how, cites]) =>
		byzantine(
			years,
			(modioi * MODIOS_LITRES) / 100,
			'D',
			`${how}; ${((modioi * MODIOS_LITRES) / 100).toFixed(2)} hectolitres at ${MODIOS_LITRES} litres a modios thalassios.`,
			[...cites, BYZANTINE_WHEAT_CITES[1]!]
		)
	);

/**
 * Wheat in England, 1177–1185, from the Pipe Rolls of Henry II (R-088, 2026-12-15): the Crown's
 * purchases of wheat by the seam (summa), most of it sent to Ireland, with what was paid, from the
 * Pipe Roll Society's editions (vols 26–34, 1905–1913, public domain; archive.org's text). Each
 * roll's year ends at Michaelmas, so 1176–1177 is 1177. A year's point is the median price a seam
 * of its purchases, the range their spread; purchases with bacon, oats or carriage in one sum are
 * left out. The seam is taken as a quarter of 8 Winchester bushels, and the penny at Allen and
 * Unger's 1.35 g of silver, as Clark's English prices are; both are assumptions for the 1170s, so D.
 * England is wheat's region from 1157 (EARLY_PIPE_ROLL_WHEAT), after Byzantium's 1073 (one region per
 * era).
 */
const PIPE_ROLL_WHEAT: [
	year: Year,
	vol: DocId,
	buys: [pence: number, seams: number, quote: string][]
][] = [
	[
		1177,
		'pipe-roll-26',
		[
			[
				29 * 240 + 19 * 12 + 1,
				500,
				'Et pro .d. summis frumenti quas rex dedit Philippo de Braiosa'
			],
			[18 * 240 + 8 * 12 + 4, 300, 'Et pro .ccc. summis frumenti quas rex dedit Roberto Poherio'],
			[75 * 240, 1800, 'Et pro .m. et .dccc. summis frumenti in Hiberniam missis']
		]
	],
	[
		1178,
		'pipe-roll-27',
		[
			[
				13 * 240 + 18 * 12 + 8,
				200,
				'Et pro .cc. summis frumenti missis in Hyberniam quas Rex dedit Hugoni de Laci'
			]
		]
	],
	[
		1179,
		'pipe-roll-28',
		[
			[20 * 240, 200, 'Et pro .cc. summis frumenti missis Roberto Poherio'],
			[10 * 240, 100, 'Et pro .c. summis frumenti missis Reimundo filio Willelmi'],
			[
				35 * 240,
				300,
				'Et pro .ccc. summis frumenti liberatis servientibus Hugonis de Laci ad opus familie Regis de Hybernia'
			]
		]
	],
	[
		1180,
		'pipe-roll-29',
		[
			[
				10 * 240 + 10 * 12,
				140,
				'summas frumenti per breve regis ad seminandam terram regis de Merleberga appreciatas in veteri moneta'
			],
			[30 * 240, 200, 'Et pro .cc. summis frumenti missis Roberto Puher']
		]
	],
	[
		1181,
		'pipe-roll-30',
		[[30 * 12, 20, 'Et pro .xx. summis frumenti quas Rex dedit Alchero .xxx. s. per breve regis.']]
	],
	[
		1185,
		'pipe-roll-34',
		[
			[
				45 * 12 + 4,
				16,
				'Et pro .xvj. summis frumenti ad seminandum .xlv. s. et .iiij. d. per idem breve.'
			]
		]
	]
];
const PIPE_ROLL_PENNY_G = 1.3505868544600905;
const PIPE_ROLL_SEAM_HL = (8 * BUSHEL_LITRES) / 100;
const pipeRollCites = (): Citation[] =>
	PIPE_ROLL_WHEAT.flatMap(([, vol, buys]) => buys.map(([, , q]) => doc(vol, q)));
/** £, s. and d. as pence. */
const lsd = (pounds: number, shillings = 0, pence = 0) => pounds * 240 + shillings * 12 + pence;
/**
 * The same before 1177 (R-198, 2027-01-02): every purchase of wheat with a sum of its own in the rolls
 * of 1157 and 1165–1176, as [pence, seams]. These rolls are printed in record type, with the scribes'
 * abbreviations, which the scans' text garbles ("frumti", "fruiriti"), so each was read on its page image
 * and none is checked again when the data is built. The pages are in docs/research/m0-data-sources.md.
 * Left out: wheat in one sum with other goods or carriage (1160, 1162), and Richmond hospital's 10s. for
 * 5 seams, the same each year: a fixed alms, not a price. The other rolls of 1156–1164 have none.
 */
const EARLY_PIPE_ROLL_WHEAT: [
	year: Year,
	volume: string,
	url: string,
	page: number,
	quote: string,
	buys: [pence: number, seams: number][]
][] = [
	[
		1157,
		'Hunter’s edition of 1844',
		'https://archive.org/details/greatrollspipef01huntgoog',
		93,
		'Et p .cc. 7 .xlv. Sumis frumti .xx. li. 7 .vii. s. 7 .viii. d. bl.',
		[
			[lsd(20, 7, 8), 245],
			[lsd(23, 11, 5), 180.5]
		]
	],
	[
		1165,
		'vol. 8, 1887',
		'https://archive.org/details/piperollsociety08pipeuoft',
		68,
		'Et p .M. sumis frumti libat Willo de Bellocapo apd Wirec .xlv. li. 7 .xvi. s. 7 .viii. d.',
		[
			[lsd(35, 7, 6), 849],
			[lsd(45, 16, 8), 1000],
			[lsd(19, 1, 8), 509],
			[lsd(45, 16, 8), 1000]
		]
	],
	[
		1166,
		'vol. 9, 1888',
		'https://archive.org/details/piperollsociety09pipeuoft',
		81,
		'Et p .c. 7 .lx. sumis frumti . portatis ad Stafford .xiiii. li. 7 .vi. s. 7 .viii. d.',
		[[lsd(14, 6, 8), 160]]
	],
	[
		1167,
		'vol. 11, 1889',
		'https://archive.org/details/piperollsociety11pipeuoft',
		197,
		'Et p .xl. sumis frumti .iiii. li.',
		[
			[lsd(3, 9, 6), 40],
			[lsd(5), 50],
			[lsd(5, 5, 7), 50],
			[lsd(8, 6, 8), 100],
			[lsd(4), 40]
		]
	],
	[
		1168,
		'vol. 12, 1890',
		'https://archive.org/details/greatrollofpipef1218grea',
		110,
		'Et p .xx. sumis frum ad muniend Castru de Witinton .xxv. s. 7 .vi. d.',
		[
			[lsd(1, 5, 6), 20],
			[lsd(1, 5, 6), 20],
			[lsd(4, 3, 8), 40]
		]
	],
	[
		1169,
		'vol. 13, 1890',
		'https://archive.org/details/piperollsociety13pipeuoft',
		137,
		'Et Ite p .lx. sumis frum libatis eisd .lviii. s. 7 .viii. d.',
		[
			[lsd(2, 17, 4), 60],
			[lsd(2, 18, 8), 60],
			[lsd(1, 1), 20]
		]
	],
	[
		1170,
		'vol. 15, 1892',
		'https://archive.org/details/piperollsociety15pipeuoft',
		55,
		'Et p .xl. sumis frum libatis Rogo de Powis .lix. s.',
		[
			[lsd(2, 19), 40],
			[lsd(2, 4, 10), 30]
		]
	],
	[
		1171,
		'vol. 16, 1893',
		'https://archive.org/details/piperollsociety16pipeuoft',
		139,
		'Et p .cccc. 7 .ii. sumis frumti missis in excitu Hybnie .xxxiii. li. 7 .x. s.',
		[
			[lsd(36, 13, 4), 400],
			[lsd(18, 6, 8), 200],
			[lsd(11, 11, 2), 200],
			[lsd(7, 2, 3), 100],
			[lsd(20), 300],
			[lsd(8, 6, 8), 100],
			[lsd(28, 12, 6), 400],
			[lsd(16, 13, 4), 200],
			[lsd(6, 10), 100],
			[lsd(4, 12), 50],
			[lsd(4, 11, 1), 50],
			[lsd(6, 9), 100],
			[lsd(33, 10), 402],
			[lsd(15, 18, 8), 200]
		]
	],
	[
		1172,
		'vol. 18, 1894',
		'https://archive.org/details/piperollsociety18pipeuoft',
		89,
		'Et p .dcc. sumis frum missis in Hibn .xlviii. li. 7 .xv. s.',
		[
			[lsd(8, 8, 1), 100],
			[lsd(18, 18, 9), 300],
			[lsd(15), 200],
			[lsd(30, 6), 400],
			[lsd(6, 5), 100],
			[lsd(40), 400],
			[lsd(7, 3, 9), 100],
			[lsd(48, 15), 700],
			[lsd(6, 12), 100],
			[lsd(41, 13, 4), 500],
			[lsd(8, 13, 10), 100],
			[lsd(50), 500],
			[lsd(0, 9, 3), 5]
		]
	],
	[
		1173,
		'vol. 19, 1895',
		'https://archive.org/details/piperollsociety19pipeuoft',
		188,
		'Et p .cc. 7 .lv. sumis frumti .xxiii. li. 7 .xvii. s.',
		[
			[lsd(6), 100],
			[lsd(9, 3, 4), 100],
			[lsd(12), 120],
			[lsd(12), 120],
			[lsd(10), 100],
			[lsd(4, 19, 4), 40],
			[lsd(4, 19, 10), 60],
			[lsd(4, 19), 60],
			[lsd(23, 19, 6), 200],
			[lsd(5, 6, 2), 49],
			[lsd(14, 11, 8), 128],
			[lsd(21), 125],
			[lsd(21, 13, 4), 200],
			[lsd(30, 7, 9), 286],
			[lsd(8, 11, 1), 100],
			[lsd(5, 7), 60],
			[lsd(7, 10), 100],
			[lsd(2, 8, 4), 33],
			[lsd(2, 13, 4), 40],
			[lsd(2, 10, 6), 20],
			[lsd(6, 13, 4), 80],
			[lsd(8, 6, 8), 100],
			[lsd(3, 18), 42],
			[lsd(23, 17), 255],
			[lsd(0, 9, 8), 5],
			[lsd(1, 4), 12]
		]
	],
	[
		1174,
		'vol. 21, 1896',
		'https://archive.org/details/piperollsociety21pipeuoft',
		74,
		'p .ccc. 7 .lx. sumis frumti .liiii. li.',
		[
			[lsd(14, 9, 6), 96.5],
			[lsd(7, 10), 50],
			[lsd(7, 4), 54],
			[lsd(6, 13, 7), 100],
			[lsd(21, 13, 4), 100],
			[lsd(3, 10, 3), 80],
			[lsd(54), 360],
			[lsd(8, 6, 8), 100],
			[lsd(5, 6), 60],
			[lsd(7, 10), 100]
		]
	],
	[
		1175,
		'vol. 22, 1897',
		'https://archive.org/details/piperollsociety22pipeuoft',
		56,
		'Et p .v. summ Frumti .xxi. s. 7 .viii. d.',
		[[lsd(1, 1, 8), 5]]
	],
	[
		1176,
		'vol. 25, 1904',
		'https://archive.org/details/piperollsociety25pipeuoft',
		28,
		'Et Willelmo de Rochella .iiij. l. pro .xx. summis frumenti quas Rex dedit ei',
		[[lsd(4), 20]]
	]
];
const earlyPipeRollCite = ([
	year,
	volume,
	url,
	page,
	quote
]: (typeof EARLY_PIPE_ROLL_WHEAT)[number]): Citation =>
	read(
		year === 1157
			? `The Great Rolls of the Pipe for the Second, Third, and Fourth Years of the Reign of King Henry the Second, ed. Hunter (1844), p. ${page} (abbreviation marks left out), archive.org`
			: `The Great Roll of the Pipe, ${year - 1}–${year} (Pipe Roll Society, ${volume}), p. ${page}${year < 1176 ? ' (abbreviation marks left out)' : ''}, archive.org`,
		url,
		quote
	);
function pipeRollPoint(
	year: Year,
	buys: (readonly [pence: number, seams: number, ...unknown[]])[],
	cites: Citation[]
): AncientAnchor {
	const perSeam = buys.map(([pence, seams]) => pence / seams).sort((a, b) => a - b);
	const m = perSeam.length;
	const median = m % 2 ? perSeam[(m - 1) / 2]! : (perSeam[m / 2 - 1]! + perSeam[m / 2]!) / 2;
	const hlPerOunce = (pence: number) =>
		TROY_OUNCE / ((pence * PIPE_ROLL_PENNY_G) / PIPE_ROLL_SEAM_HL);
	const list = perSeam.map((p) => p.toFixed(1));
	const paid =
		m > 6
			? `${m} of them, at ${list[0]} to ${list[m - 1]} pence a seam`
			: `${list.join(', ')} pence a seam`;
	return {
		year,
		span: 0,
		value: hlPerOunce(median),
		low: hlPerOunce(perSeam[m - 1]!),
		high: hlPerOunce(perSeam[0]!),
		tier: 'D' as Tier,
		source: 'pipe-rolls-henry-ii',
		note: `Wheat in England, the Exchequer year to Michaelmas ${year}: the Crown’s purchases in the Pipe Roll, ${paid}; the median, ${median.toFixed(1)} pence, is ${((median * PIPE_ROLL_PENNY_G) / PIPE_ROLL_SEAM_HL).toFixed(1)} g of silver a hectolitre, at a seam of 8 Winchester bushels and ${PIPE_ROLL_PENNY_G.toFixed(2)} g of silver a penny (derived). England’s prices stand for Europe’s. ${cites.map(citeText).join(' ')}`
	};
}
const pipeRollWheat = (): AncientAnchor[] =>
	PIPE_ROLL_WHEAT.map(([year, vol, buys]) =>
		pipeRollPoint(
			year,
			buys,
			buys.map(([, , q]) => doc(vol, q))
		)
	);
const earlyPipeRollWheat = (): AncientAnchor[] =>
	EARLY_PIPE_ROLL_WHEAT.map((row) => pipeRollPoint(row[0], row[5], [earlyPipeRollCite(row)]));
/**
 * Miletos's price of 1073 carried on a year and stated in silver, so that it joins England's of 1157
 * (the user's decision, 2027-01-02, R-198): no Byzantine price that could stand for the years between
 * was found. E, as is the join, which crosses from one region to the other. Silver at the app's own
 * ratio for 1074, between Goitein's of 1040–1070 and 1120.
 */
function wheat1074(): AncientAnchor {
	const miletos = miletosWheat();
	const perGold = (year: Year) => GOITEIN_GOLD_SILVER.find((g) => g.years.includes(year))!.ratio;
	const [from, to] = [1070, 1120];
	const ratio = perGold(from) * (perGold(to) / perGold(from)) ** ((1074 - from) / (to - from));
	return {
		year: 1074,
		span: 0,
		value: miletos.value / ratio,
		tier: 'E',
		source: 'morrisson-cheynet-2002',
		note: `Wheat in 1074: Miletos’s price of the year before carried on, in silver at ${ratio.toFixed(1)} times its weight to gold (derived), ${((TROY_OUNCE * ratio) / miletos.value).toFixed(1)} g a hectolitre. No usable Byzantine price is known from here to about 1170, so 1075–1156 are joined to England’s first, of 1157: an estimate across two regions.`
	};
}

const byzantineWage = (): AncientAnchor =>
	byzantine(
		[550, 1092],
		WORKING_DAYS / 10,
		'D',
		`A modest Byzantine wage, 550–1092: about 10 gold coins a year, over ${WORKING_DAYS} working days: ${WORKING_DAYS / 10} days of work to the coin.`,
		BYZANTINE_WAGE_CITES
	);

/**
 * The same wage in the hyperpyron, 1092–1300 (R-050, the user's choice, 2026-12-13): the authors'
 * "to the thirteenth century", and a cook and a servant of the late 13th century at 10 a year.
 */
const HYPERPYRON_WAGE_CITES = [
	...BYZANTINE_WAGE_CITES,
	book('morrisson-cheynet-2002', 866, 'Delehaye, Typika, 134')
];
const hyperpyronWage = (): AncientAnchor =>
	byzantine(
		[1092, 1300],
		WORKING_DAYS / 10,
		'D',
		`A modest Byzantine wage, 1092–1300: about 10 gold coins a year, now the hyperpyron, over ${WORKING_DAYS} working days: ${WORKING_DAYS / 10} days of work to the coin. A cook and a servant in late 13th-century Constantinople had 10 hyperpyra a year, probably with board.`,
		HYPERPYRON_WAGE_CITES,
		'X-XBH'
	);

/**
 * Gold in silver in antiquity, so gold coins (the solidus) meet wheat and wages, which are in
 * silver: 1:12 in Diocletian's Edict of 301, and 1:14.4 from about 350, the ratio Harper's wheat
 * prices in gold were turned into silver with. As ounces of gold per ounce of silver.
 */
/** Soetbeer's yearly commercial ratio, 1687–1791 (bullion.ts has 1789 on), from the same page. */
const EARLY_SOETBEER: Record<number, number> = {
	1687: 14.94,
	1688: 14.94,
	1689: 15.02,
	1690: 15.02,
	1691: 14.98,
	1692: 14.92,
	1693: 14.83,
	1694: 14.87,
	1695: 15.02,
	1696: 15,
	1697: 15.2,
	1698: 15.07,
	1699: 14.94,
	1700: 14.81,
	1701: 15.07,
	1702: 15.52,
	1703: 15.17,
	1704: 15.22,
	1705: 15.11,
	1706: 15.27,
	1707: 15.44,
	1708: 15.41,
	1709: 15.31,
	1710: 15.22,
	1711: 15.29,
	1712: 15.31,
	1713: 15.24,
	1714: 15.13,
	1715: 15.11,
	1716: 15.09,
	1717: 15.13,
	1718: 15.11,
	1719: 15.09,
	1720: 15.04,
	1721: 15.05,
	1722: 15.17,
	1723: 15.2,
	1724: 15.11,
	1725: 15.11,
	1726: 15.15,
	1727: 15.24,
	1728: 15.11,
	1729: 14.92,
	1730: 14.81,
	1731: 14.94,
	1732: 15.09,
	1733: 15.18,
	1734: 15.39,
	1735: 15.41,
	1736: 15.18,
	1737: 15.02,
	1738: 14.91,
	1739: 14.91,
	1740: 14.94,
	1741: 14.92,
	1742: 14.85,
	1743: 14.85,
	1744: 14.87,
	1745: 14.98,
	1746: 15.13,
	1747: 15.26,
	1748: 15.11,
	1749: 14.8,
	1750: 14.55,
	1751: 14.39,
	1752: 14.54,
	1753: 14.54,
	1754: 14.48,
	1755: 14.68,
	1756: 14.94,
	1757: 14.87,
	1758: 14.85,
	1759: 14.15,
	1760: 14.14,
	1761: 14.54,
	1762: 15.27,
	1763: 14.99,
	1764: 14.7,
	1765: 14.83,
	1766: 14.8,
	1767: 14.85,
	1768: 14.8,
	1769: 14.72,
	1770: 14.62,
	1771: 14.66,
	1772: 14.52,
	1773: 14.62,
	1774: 14.62,
	1775: 14.72,
	1776: 14.55,
	1777: 14.54,
	1778: 14.68,
	1779: 14.8,
	1780: 14.72,
	1781: 14.78,
	1782: 14.42,
	1783: 14.48,
	1784: 14.7,
	1785: 14.92,
	1786: 14.96,
	1787: 14.92,
	1788: 14.65,
	// Also in bullion.ts's yearly series; here they fill only years it leaves empty (1790).
	1789: 14.75,
	1790: 15.04,
	1791: 15.05
};
const LAUGHLIN = book('laughlin-1895', 220, 'Average Ratios of Silver to Gold');
/** Laughlin's Appendix II.A (Soetbeer 1879): average ratios by period, 1501–1700. */
const LAUGHLIN_RATIOS: [Year, Year, number][] = [
	[1501, 1520, 10.75],
	[1521, 1540, 11.25],
	[1541, 1560, 11.3],
	[1561, 1580, 11.5],
	[1581, 1600, 11.8],
	[1601, 1620, 12.25],
	[1621, 1640, 14],
	[1641, 1660, 14.5],
	[1661, 1680, 15],
	[1681, 1686, 14.98]
];
/**
 * Gold against silver in the Achaemenid empire, c. 500–330 BCE: Darius's daric of 8.4 g of gold
 * was worth 20 sigloi of 5.40–5.60 g of silver, about 13 to one (12.7–13.8 over the daric's
 * 8.10–8.50 g). An official ratio, and the coins' fineness isn't given (taken as fine): D.
 */
const DARIC_CITES = [
	wiki(
		'Daric',
		'Darius I (521–486 BC) introduced a new thick gold coin which had a standard weight of 8.4 grams, equaling in value 20 silver coins.'
	),
	wiki('Siglos', 'The Siglos was 5.40-5.60 grams each'),
	wiki('Siglos', 'A Daric was between 8.10 and 8.50 grams in weight'),
	wiki(
		'Daric',
		"Their use ended with Alexander the Great's invasion in 330 BC, after which they were mostly melted down and recoined as coins of Alexander."
	)
];
const DARIC_RATIO = (20 * 5.5) / 8.4;
/**
 * Mesoamerican cacao as money (R-024, 2026-12-14): valued only at Viceroy Velasco's official rate of
 * 17 June 1555, 140 beans to the Spanish real (Seeger 1978, p. 172), held to 1559, C. A real is an
 * eighth of the 1497 dollar's 25.561 g of silver: 3.195 g, so 0.0228 g a bean (derived). Seeger's
 * other figures (Simpson's undated 80–100 to the real; 40 to the real in 1560, p. 182) are left to
 * the note, as the user chose. Before the conquest the bean has no metal value.
 */
/**
 * Wampum (R-024, 2026-12-14), from Wikipedia ("Wampum", an Internet Archive copy): legal tender in
 * New England 1637–1661, and in New York "until 1673 at the rate of eight white or four black wampum
 * equalling one stuiver". A guilder was 20 stuivers, so 160 white beads; the guilder held 9.8 g of
 * silver throughout 1637–1673 (Allen–Unger, van Zanden's Amsterdam series), so a white bead 0.06125 g
 * (derived), C.
 */
const WAMPUM_DOC = (quote: string | string[]) => doc('enwiki-wampum', quote);
const WAMPUM_STANDARDS: Standard[] = [
	{
		years: [1637, 1673],
		grams: 9.8 / 160,
		tier: 'C',
		how: 'Eight white beads to the stuiver (New Netherland and New York, to 1673) and twenty stuivers to the guilder: 160 white beads to a guilder of 9.8 g of silver, 0.0613 g a bead (derived).',
		cites: [
			WAMPUM_DOC([
				'Wampum was legal tender in New England from 1637 to 1661.',
				'It continued as currency in New York until 1673 at the rate of eight white or four black wampum equalling one stuiver'
			]),
			wiki('Dutch guilder', 'The gulden, equal to 20 stuiver'),
			read(
				'Allen, R. C., & Unger, R. W., Global Commodity Prices database, Currencies table (van Zanden’s Amsterdam series)',
				'https://ssh.datastations.nl/api/access/datafile/183975?format=original',
				[
					'"Amsterdam","Guilder","Dutch","Dutch Guilder","1637",9.8,"gram","Silver"',
					'"Amsterdam","Guilder","Dutch","Dutch Guilder","1673",9.8,"gram","Silver"'
				]
			)
		],
		source: 'allen-unger'
	}
];
const CACAO_RATE = book('seeger-1978', 172, [
	'Viceroy Velasco, on June 17, 1555, ordered that one hundred forty cacao beans were to be valued at one Spanish real'
]);
const CACAO_OTHERS = book(
	'seeger-1978',
	171,
	'Simpson gives its value in Spanish money as 80 to 100 to the real'
);
const CACAO_1560 = book(
	'seeger-1978',
	182,
	'The cacao bean was still important in exchange in 1560, at a rate of 40 to a real.'
);
const CACAO_MONEY = doc(
	'enwiki-history-of-chocolate',
	'Cocoa beans were also used as a currency by at least 400 BC.'
);
const REAL_SILVER = 25.561 / 8;
/** The real of the 1772 dollar (24.443 g of silver, perhaps 0.89 fine in fact rather than 0.9028). */
const REAL_1772 = 24.443 / 8;
const REAL_1772_LOW = (24.443 * 0.89) / 0.9028 / 8;
const HUMBOLDT = (quote: string | string[]) => doc('humboldt-1811-3', quote);
/**
 * Gibson, The Aztecs Under Spanish Rule (1964), read on the Internet Archive (borrow-only) and
 * transcribed by hand, 2026-12-14, the passages checked against the page images.
 */
const GIBSON_URL = 'https://archive.org/details/aztecsunderspani00gibs';
const GIBSON = (page: number, quote: string | string[]) =>
	read(
		`Gibson, C. (1964). The Aztecs under Spanish rule (Stanford University Press), p. ${page}`,
		GIBSON_URL,
		quote
	);
const GIBSON_358 = GIBSON(
	358,
	'The ratios of cacao beans to reales declined from 200 to 1 and 180 to 1 in the middle sixteenth century to 150 to 1, 100 to 1, and 80 to 1 in the late sixteenth century. Rates of 140 to 1, 120 to 1, 80 to 1, 60 to 1, and 50 to 1 were reported in the seventeenth century and of 80 to 1 at the end of the colonial period.'
);
const GAGE = (quote: string | string[]) => doc('gage-1648', quote);
const GEMELLI = (quote: string | string[]) => doc('gemelli-1699-6', quote);
/** A period's range of beans to the real, valued at its geometric middle, D. */
const cacaoRange = (
	years: [number, number],
	most: number,
	fewest: number,
	when: string
): Standard => ({
	years,
	grams: REAL_SILVER / Math.sqrt(most * fewest),
	low: REAL_SILVER / most,
	high: REAL_SILVER / fewest,
	tier: 'D',
	how: `Gibson’s ratios for ${when}: ${fewest} to ${most} beans to the real, valued at their geometric middle, ${Math.sqrt(most * fewest).toFixed(0)} (derived); a real an eighth of the Spanish dollar’s 25.561 g of silver.`,
	cites: [GIBSON_358],
	source: 'gibson-1964'
});
/**
 * Cacao by the pound in Mexico City, 1718–35 (R-136, 2026-12-28): the yearly average retail price of
 * Guatemala's cacao, turned into beans to the real by the market's own rule: at 2 reales a pound, 80
 * beans to the half real, so 320 to the pound. A carga of 24,000 beans at about 50 lb would make 480.
 */
const REAL_1728 = 24.809 / 8;
const QUIROZ = (quote: string | string[]) =>
	read(
		'Quiroz, E. (2014). Circulación y consumo de cacao en la ciudad de México en el siglo XVIII. Secuencia, 88, 39–64, Cuadro 5, p. 53',
		'https://doi.org/10.18234/secuencia.v0i88.1214',
		quote
	);
const MINO = (page: number, quote: string | string[]) =>
	read(
		`Miño Grijalva, M. (2013). El cacao Guayaquil en Nueva España, 1774–1812. México: El Colegio de México, p. ${page}`,
		'https://repositorio.colmex.mx/downloads/70795b36h?locale=es',
		quote
	);
const CACAO_POUND_RULE = MINO(
	161,
	'si vale la libra de cacao dos reales de plata, regulan cuántos granos corresponden a cada medio real, y cabiéndole a ochenta granos, es cada Tlaco, o dos cuartos, veinte'
);
const CARGA_WEIGHT = read(
	'Yáñez Rosales, R. H. (2022). De la sementera a la mesa de la cofradía. Estudios de Cultura Náhuatl, 63, 67–102, n. 3',
	'https://nahuatl.historicas.unam.mx/index.php/ecn/article/view/77997',
	'Cada xiquipil equivalía a 8 000 granos de cacao. Tres xiquipiles componían una “carga”, cantidad que una persona puede cargar con un mecapal, aproximadamente 50 libras o 23 kilos.'
);
const cacaoByPound = (
	year: number,
	reales: number,
	printed: string,
	kind = 'Guatemala'
): Standard => {
	const real = year < 1728 ? REAL_SILVER : REAL_1728;
	return {
		years: [year, year],
		grams: (real * reales) / 320,
		low: (real * reales) / 480,
		high: (real * reales) / 320,
		tier: 'D',
		how: `From the price of cacao, not a count of beans in change: ${kind}’s cacao sold in Mexico City at ${printed} reales a pound on average in ${year}. The market set its count by that price: a witness of the eighteenth century has 80 beans to the half real at 2 reales a pound, so 320 beans to the pound and about ${(320 / reales).toFixed(0)} to the real (derived). He doesn’t say which kind of cacao. The range goes to 480 beans to the pound, from a carga of 24,000 beans at about 50 pounds.`,
		cites: [
			QUIROZ(
				'Precios del cacao vendido en la ciudad de México (precios promedio anuales. Reales por libra)'
			),
			CACAO_POUND_RULE,
			CARGA_WEIGHT
		],
		source: 'quiroz-2014'
	};
};
const COVARRUBIAS = (page: number, quote: string | string[]) =>
	read(
		`Covarrubias, J. E. (2000). La moneda de cobre en México, 1760–1842. México: UNAM, p. ${page}`,
		'https://historicas.unam.mx/publicaciones/publicadigital/libros/moneda/372_04_03_MonedaMenuda.pdf',
		quote
	);
/**
 * Tabasco's cacao at the port of Veracruz, 1701–1818 (R-136, 2026-12-28): Ruiz Abreu's table of prices
 * in pesos, by the carga to 1761 and by the fanega from 1784. By his own weights (p. 10) a carga of
 * 24,000 beans was 27 kg and a fanega 50 kg, so a fanega held about 44,400. The range takes the
 * market's 320 beans to the pound and a carga of 50 pounds (480), at a fanega of 110 pounds. His prices
 * of 1765–67 are by the "tercio", whose size he doesn't give, and aren't used; the counts of 1763–68,
 * 1777 and 1803–04 stand instead of the prices.
 */
const RUIZ_TABLE = read(
	'Ruiz Abreu, C. E. (1994). La economía de Tabasco en la Colonia. In Historia general de Tabasco, II. Villahermosa: Gobierno del Estado de Tabasco, p. 13; the same table in his thesis (UNAM, 1993), Cuadro 2, p. 20',
	'https://tesiunamdocumentos.dgb.unam.mx/pmig2016/0192003/0192003.pdf',
	'Precios del cacao de Tabasco en el puerto de Veracruz (en pesos)'
);
const RUIZ_WEIGHTS = read(
	'Ruiz Abreu, C. E. (1993). La economía agrícola de Tabasco en la colonia. Master’s thesis, UNAM, p. 10',
	'https://tesiunamdocumentos.dgb.unam.mx/pmig2016/0192003/0192003.pdf',
	[
		'tres xiquipiles era una carga (24 000 granos), que pesaba 27 kilos',
		'fanegas de cacao, que a razón de 50 kilos cada una'
	]
);
const BEANS_PER_KG = 24_000 / 27;
const FANEGA_110 = MINO(118, 'fanegas (de 110 libras)');
const CACAO_ANNEX = MINO(187, 'Precios de cacao en la Ciudad de México, 1721-1814 (en reales)');
const CACAO_1779 = MINO(152, [
	'el llegado a Veracruz últimamente se compró a 46 pesos fanega',
	'o hasta 5 rs. menudeo por libra'
]);
/** Mexico City's retail price over Veracruz's in 1779: 5 reales a pound against 46 pesos a fanega. */
const CACAO_RETAIL = (5 * 110) / (46 * 8);
const cacaoAtVeracruz = (
	year: number,
	unit: 'carga' | 'fanega',
	/** Pesos: one price, or the lowest and highest printed. */
	pesos: number | [number, number],
	/** Tabasco's cacao in Mexico City that year, reales a pound: the lowest and highest printed. */
	city?: [number, number],
	more = ''
): Standard => {
	const [least, most] = typeof pesos === 'number' ? [pesos, pesos] : pesos;
	const middle = (least + most) / 2;
	const real = year < 1728 ? REAL_SILVER : year < 1772 ? REAL_1728 : REAL_1772;
	const byCount = unit === 'carga';
	const count = byCount ? 24_000 : 50 * BEANS_PER_KG;
	const bean = (price: number, beans: number) => (real * price * 8) / beans;
	const printed = least === most ? `${least}` : `${least}–${most}`;
	// 1748–61: far below what cacao cost in Mexico City, so an order of magnitude.
	const cheap = year >= 1748 && year <= 1761;
	const above = city
		? `Tabasco’s cacao was ${city[0] === city[1] ? city[0] : `${city[0]} to ${city[1]}`} reales a pound in Mexico City that year, the top of the range.`
		: cheap
			? 'Cacao cost about two to three times as much in Mexico City: Maracaibo’s and Caracas’s were 3¼ to 4⅜ reales a pound in 1754–58. The top of the range is 3¼ reales.'
			: 'Cacao was dearer in Mexico City: in 1779 its shops asked about 1.5 times the price at the port, the top of the range.';
	return {
		years: [year, year],
		grams: bean(middle, count),
		low: bean(least, byCount ? count : 110 * 480),
		high: city
			? (real * city[1]) / 320
			: cheap
				? (real * 3.25) / 320
				: bean(most, byCount ? count : 110 * 320) * CACAO_RETAIL,
		tier: cheap || year === 1812 ? 'E' : 'D',
		how: `From the wholesale price of cacao, not a count of beans in change: Tabasco’s cacao at Veracruz was ${printed} pesos a ${unit} in ${year}, about ${(count / (middle * 8)).toFixed(0)} beans to the real (derived), at 24,000 beans to the carga${byCount ? '' : ' of 27 kg and 50 kg to the fanega; other fanegas are recorded'}. ${above}${more}`,
		cites: [
			RUIZ_TABLE,
			RUIZ_WEIGHTS,
			...(byCount ? [] : [FANEGA_110, CACAO_POUND_RULE, CARGA_WEIGHT]),
			...(city || cheap ? [CACAO_ANNEX] : [CACAO_1779])
		],
		source: 'ruiz-abreu-1994'
	};
};
const LERDO = (page: number, what: string, quote: string | string[]) =>
	read(
		`Lerdo de Tejada, M. (1853). Comercio esterior de México desde la conquista hasta hoy. México: Rafael Rafael, ${what}`,
		`https://archive.org/details/comercioesterior00lerguat/page/n${page}`,
		quote
	);
const LERDO_1802 = LERDO(93, 'no. 15, trade of Veracruz in 1802, imports from Spanish America', [
	'6.952 id. id. de Tabasco',
	'Total...... 1.607.729'
]);
const LERDO_1819 = LERDO(190, 'no. 29, trade of Veracruz in 1819, imports from America', [
	'fanegas cacao Guayaquil',
	'1.455 id. id. Tabasco',
	'80.025'
]);
const LERDO_1823 = LERDO(
	196,
	'no. 30, trade of Veracruz in 1823',
	'1.508 fanegas de cacao de Tabasco. 108.576'
);
/**
 * The years that Ruiz Abreu's table lacks, from the Veracruz consulate's trade balances in Lerdo
 * (R-174, 2027-01-02): value over fanegas, read from the page images. His 1811, 1812 and 1816–18
 * give Ruiz's prices exactly (35, 32, 36, 42, 60). 1802: a digit of the value is damaged, so it is
 * the column's total less its other entries, 313,002 pesos, 45 a fanega. 1813–15 have no balance.
 */
const cacaoInLerdo = (
	years: [number, number],
	pesos: number | [number, number],
	more: string,
	...cites: Citation[]
): Standard => ({
	...cacaoAtVeracruz(years[0], 'fanega', pesos, undefined, more),
	years,
	cites: [...cites, RUIZ_WEIGHTS, FANEGA_110, CACAO_POUND_RULE, CARGA_WEIGHT, CACAO_1779],
	source: 'lerdo-1853'
});
/**
 * Cacao by the carga of 24,000 beans in the first years of Spanish rule (R-136, 2026-12-29): Borah and
 * Cook's table of prices, in pesos of common gold of 8 reales. Wholesale prices, so more beans to the
 * real than a buyer of a few got: retail was about 1.5 times wholesale in the 1550s, the top of the range.
 */
const cacaoWholesale = (
	year: number,
	pesos: number,
	how: string,
	page: number,
	quote: string,
	/** The lowest price, where several are averaged. */
	least = pesos
): Standard => ({
	years: [year, year],
	grams: (REAL_SILVER * pesos * 8) / 24_000,
	low: (REAL_SILVER * least * 8) / 24_000,
	high: (REAL_SILVER * pesos * 8 * 1.5) / 24_000,
	tier: 'D',
	how: `${how} At 24,000 beans to the carga and 8 reales to the peso, about ${(24_000 / (pesos * 8)).toFixed(0)} beans to the real (derived). It is a wholesale price, not a count of beans in change. In the 1550s shops got 30 pesos where tribute was commuted at 20, so the range goes 1.5 times higher. From 1544 the values are counts of beans, about 190 to the real, which is why they jump.`,
	cites: [BORAH_CACAO(page, quote)],
	source: 'borah-cook-1958'
});
const CACAO_STANDARDS: Standard[] = [
	cacaoWholesale(
		1528,
		6,
		'Cacao in Mexico City was 6 pesos a carga in 1528.',
		77,
		'1528 México wholesale 6/0/0'
	),
	cacaoWholesale(
		1536,
		6.6,
		'Ten lots of the Crown’s cacao were auctioned in 1536 at 5⅝ to 8⅜ pesos a carga, 6.6 on average.',
		36,
		'give a mean of 6.6 pesos a carga',
		5.625
	),
	cacaoWholesale(1540, 6, 'Cacao in Mexico City was 6 pesos a carga in 1540.', 77, '1540 México'),
	cacaoRange([1544, 1554], 200, 180, 'the middle sixteenth century'),
	{
		years: [1555, 1559],
		grams: REAL_SILVER / 140,
		tier: 'C',
		how: `Viceroy Velasco’s official rate of 17 June 1555, 140 beans to the real; a real an eighth of the Spanish dollar’s 25.561 g of silver, so ${(REAL_SILVER / 140).toFixed(4)} g a bean (derived). Seeger also gives Simpson’s undated 80–100 to the real and 40 to the real in 1560, not used.`,
		cites: [
			CACAO_RATE,
			SPANISH(
				'In 1497: 8+3⁄8 dollars to a Castilian mark of silver (230.0465 grams), 134⁄144 or 0.9306 fine (25.561 g fine silver'
			),
			wiki('Spanish dollar', 'The dollar or peso was divided into eight reales'),
			CACAO_OTHERS,
			CACAO_1560,
			CACAO_MONEY
		],
		source: 'seeger-1978'
	},
	cacaoRange([1575, 1600], 150, 80, 'the late sixteenth century'),
	cacaoRange([1601, 1609], 140, 50, 'the seventeenth century'),
	{
		years: [1610, 1610],
		grams: REAL_SILVER / 50,
		tier: 'C',
		how: 'The Franciscans of Xochimilco took the cofradía’s cacao in 1610 at about 400 beans to the peso of eight reales: 50 to the real (derived).',
		cites: [
			GIBSON(
				128,
				'In 1610, in an average month, the cofradía received 680 cacao beans and eight and one-half reales in money. This income was paid to the Franciscans of Xochimilco, who accepted cacao beans at a ratio of approximately 400 per peso, with slightly changing rates of exchange from time to time.'
			)
		],
		source: 'gibson-1964'
	},
	cacaoRange([1611, 1624], 140, 50, 'the seventeenth century'),
	{
		years: [1625, 1625],
		grams: REAL_SILVER / 130,
		low: REAL_SILVER / 200,
		high: REAL_SILVER / 120,
		tier: 'C',
		how: 'Gage, describing Mexico as he found it in 1625: of the bigger beans 120 or 140 to the real, of the lesser 200; valued at 130 (derived), with the lesser beans as the low end.',
		cites: [
			GAGE([
				'In the yeare 1625. when I went to those parts',
				'In these times of the bigger sort sixscore or sevenscore, and of the lesser sort two hundred are worth a',
				'Riall, which is sixpence'
			])
		],
		source: 'gage-1648'
	},
	cacaoRange([1626, 1696], 140, 50, 'the seventeenth century'),
	{
		years: [1697, 1697],
		grams: REAL_SILVER / Math.sqrt(60 * 80),
		low: REAL_SILVER / 80,
		high: REAL_SILVER / 60,
		tier: 'C',
		how: 'Gemelli Careri in Mexico City’s market in 1697: 60 or 80 beans to the real, as the price of cacao was high or low; valued at their geometric middle, 69 (derived).',
		cites: [GEMELLI(['di Gennaio 1697.', 'frutta di Cacao', 'danno 60. e 80. a reale'])],
		source: 'gemelli-1699-6'
	},
	cacaoRange([1698, 1700], 140, 50, 'the seventeenth century'),
	cacaoAtVeracruz(1701, 'carga', 30),
	cacaoByPound(1718, 3 + 1 / 2, '3½'),
	cacaoByPound(1721, 3 + 3 / 5, '3⅗'),
	cacaoByPound(1722, 3 + 2 / 5, '3⅖'),
	cacaoByPound(1723, 2 + 2 / 3, '2⅔'),
	cacaoByPound(1724, 2 + 2 / 9, '2 2⁄9'),
	cacaoByPound(1726, 3, '3'),
	cacaoByPound(1727, 2 + 8 / 9, '2 8⁄9'),
	cacaoByPound(1728, 3 + 1 / 4, '3¼'),
	cacaoByPound(1729, 3 + 3 / 4, '3¾'),
	cacaoByPound(1730, 3 + 1 / 2, '3½'),
	cacaoByPound(1735, 3 + 1 / 2, '3½', 'Tabasco'),
	{
		years: [1741, 1741],
		grams: (REAL_1728 * 7.5 * 8) / (11.5 * BEANS_PER_KG),
		low: (REAL_1728 * 7 * 8) / (25 * 480),
		high: (REAL_1728 * 8 * 8) / (25 * 320),
		tier: 'E',
		how: `From a price of cacao, not a count of beans in change: for the sales tax on cacao entering Mexico City in 1741, Tabasco’s was put at 7 and 8 pesos an arroba. That this is its value, not the tax, is an inference from the size of the figure. At 25 pounds (11.5 kg) to the arroba and 24,000 beans to 27 kg, it is about ${((11.5 * BEANS_PER_KG) / 60).toFixed(0)} beans to the real (derived).`,
		cites: [
			MINO(127, [
				'Se cobraron de alcabalas en 1741 por concepto de ingreso del cacao a la Ciudad de México',
				'Tabasco 7 y 8p. @'
			]),
			RUIZ_WEIGHTS,
			CACAO_POUND_RULE,
			CARGA_WEIGHT
		],
		source: 'mino-2013'
	},
	cacaoAtVeracruz(
		1745,
		'carga',
		17,
		undefined,
		' The figures for 1718–35 are shop prices in Mexico City, so part of the difference from them is the kind of price.'
	),
	cacaoAtVeracruz(1746, 'carga', 20),
	cacaoAtVeracruz(1747, 'carga', 18),
	cacaoAtVeracruz(1748, 'carga', [12, 13]),
	cacaoAtVeracruz(1749, 'carga', [12, 13]),
	cacaoAtVeracruz(1750, 'carga', [10, 12]),
	cacaoAtVeracruz(1751, 'carga', [9, 10]),
	cacaoAtVeracruz(1753, 'carga', [10, 12]),
	cacaoAtVeracruz(1757, 'carga', 9),
	cacaoAtVeracruz(
		1761,
		'carga',
		11,
		undefined,
		' From 1763 the figure is a count of beans in change, so much of the jump is the kind of evidence.'
	),
	{
		years: [1763, 1768],
		grams: REAL_1728 / 160,
		low: REAL_1728 / 240,
		high: REAL_1728 / 160,
		tier: 'C',
		how: `Mexico City’s small change: 80 beans to the half real about 1763, from a petition put to the king in 1766, and 20 beans to the tlaco, an eighth of a real, from the merchants’ reply of 1768. Both make 160 to the real (derived); a real an eighth of the 1728 dollar’s 24.809 g of silver. The count moved with the price of cacao: a witness says a tlaco could go from 20 beans to 25 or 30, which is up to 240 to the real, the range.`,
		cites: [
			COVARRUBIAS(39, [
				'Hacia 1763, según un testimonio de la época, esa cantidad de granos solía equivaler a 1.25 medios reales.',
				'Pues 80 granos hacían el medio real, según un documento del AGN'
			]),
			COVARRUBIAS(44, [
				'el documento ya citado, presentado al rey en 1766',
				'En su comunicación, fechada en 1768'
			]),
			COVARRUBIAS(
				46,
				'el tlaco se cambiaba ahí frecuentemente por cacao a razón de 20 granos cada uno'
			),
			COVARRUBIAS(43, 'ocho tlacos hacían un real'),
			MINO(
				161,
				'mañana baja, no le sirven los veinte que recibió el pobre el día antes, sino veinte y cinco o treinta'
			),
			SPANISH('In 1728: $8.50 to a mark, 11⁄12 or 0.9167 fine (24.809 g fine silver')
		],
		source: 'covarrubias-2000'
	},
	{
		years: [1777, 1777],
		grams: REAL_1772 / 128,
		low: REAL_1772_LOW / 128,
		high: REAL_1772 / 128,
		tier: 'C',
		how: `Juan de Viera, writing on Mexico City in 1777, has 16 beans to a quarter of the half real: 64 to the half real and 128 to the real (derived), a real an eighth of the 1772 dollar’s 24.443 g of silver. Read as Miño quotes him; the book itself wasn’t seen.`,
		cites: [
			MINO(
				162,
				'con la cuarta parte del medio real que se compone de 16 cacaos, pueden comprar otras 16 cosas'
			),
			read(
				'Enciclopedia de la Literatura en México, on Viera’s Breve y compendiosa narración de la Ciudad de México',
				'https://www.elem.mx/obra/datos/215462',
				'Juan de Viera que escribió en 1777 esta breve y compendiosa narración'
			),
			SPANISH(
				'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
			)
		],
		source: 'mino-2013'
	},
	cacaoAtVeracruz(1784, 'fanega', 40),
	cacaoAtVeracruz(1785, 'fanega', 32),
	cacaoAtVeracruz(1787, 'fanega', 28),
	cacaoAtVeracruz(1788, 'fanega', 26),
	cacaoAtVeracruz(1789, 'fanega', 26),
	cacaoAtVeracruz(1790, 'fanega', 28),
	cacaoAtVeracruz(1791, 'fanega', 30),
	cacaoAtVeracruz(1792, 'fanega', 30),
	cacaoAtVeracruz(1793, 'fanega', 32, [4, 4]),
	cacaoAtVeracruz(1794, 'fanega', 36),
	cacaoAtVeracruz(1795, 'fanega', 40),
	cacaoAtVeracruz(1796, 'fanega', 40),
	cacaoAtVeracruz(1797, 'fanega', 40),
	cacaoAtVeracruz(1798, 'fanega', 40),
	cacaoAtVeracruz(1799, 'fanega', 26),
	cacaoAtVeracruz(1800, 'fanega', 28),
	cacaoAtVeracruz(1801, 'fanega', 40),
	cacaoInLerdo(
		[1802, 1802],
		45,
		' The port’s trade balance has 6,952 fanegas worth 313,002 pesos (derived from the column’s total).',
		LERDO_1802
	),
	{
		years: [1803, 1804],
		grams: REAL_1772 / 144,
		low: REAL_1772_LOW / 144,
		high: REAL_1772 / 144,
		tier: 'C',
		how: `Humboldt, in Mexico in 1803–04: a half real was twelve sous and a sou six beans, so 72 beans to the half real and 144 to the real (derived); a real an eighth of the 1772 dollar’s 24.443 g of silver, so ${(REAL_1772 / 144).toFixed(4)} g a bean (derived). Gibson gives 80 to the real at the end of the colonial period.`,
		cites: [
			HUMBOLDT([
				'The cocoa is still made use of as a sort of inferior coin in Mexico',
				'A sou is represented by six grains.'
			]),
			HUMBOLDT('equal to twelve sous'),
			SPANISH(
				'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
			),
			GIBSON_358
		],
		source: 'humboldt-1811-3'
	},
	cacaoAtVeracruz(
		1805,
		'fanega',
		74,
		undefined,
		' The price at the port rose from 49 pesos in 1804 to 74. The figure for 1803–04 is Humboldt’s count of beans in change, so the rest of the jump is the kind of evidence.'
	),
	cacaoAtVeracruz(1806, 'fanega', 70, [6.5, 7]),
	cacaoAtVeracruz(1807, 'fanega', 70, [7, 7]),
	cacaoAtVeracruz(1808, 'fanega', 70),
	cacaoAtVeracruz(1809, 'fanega', 55),
	cacaoAtVeracruz(1810, 'fanega', 40),
	cacaoAtVeracruz(1811, 'fanega', 35),
	cacaoAtVeracruz(
		1812,
		'fanega',
		32,
		[12, 12],
		' That is about five times the price at the port, in the middle of the war of independence.'
	),
	cacaoAtVeracruz(1816, 'fanega', 36),
	cacaoAtVeracruz(1817, 'fanega', 42),
	cacaoAtVeracruz(1818, 'fanega', 60),
	cacaoInLerdo(
		[1819, 1819],
		55,
		' The port’s trade balance has 1,455 fanegas worth 80,025 pesos.',
		LERDO_1819
	),
	{
		...cacaoInLerdo([1820, 1821], [55, 72], '', LERDO_1819, LERDO_1823),
		how: 'Midway between two years’ prices of Tabasco’s cacao at the port of Veracruz, 55 pesos a fanega in 1819 and 72 in 1823 (derived from the port’s trade balances), at about 44,400 beans to the fanega of 50 kg. A wholesale price, not a count of beans in change; cacao was dearer in Mexico City.'
	}
];
/**
 * The Kushan gold dinara (R-024, 2026-12-14; R-128, 2026-12-20): about 8 g, struck from Vima
 * Kadphises, at the fineness measured for each reign. To Huvishka it is Blet-Lemarquand's, by proton
 * activation, as Tandon (2023) gives it; from Vasudeva it is Bracey's, from the coins' density. The reigns
 * to 300 are Bracey's (2016); after that the years follow his reign lengths, so they are derived.
 */
const KUSHAN = (quote: string | string[]) => doc('enwiki-kushan-empire', quote);
/**
 * The Aksumite gold coin (R-024, 2026-12-14), from Wikipedia ("Aksumite currency", an Internet
 * Archive copy): half an aureus, 2.725 g in theory, from Endybis (270–300); 1.70 g after Constantine's
 * reform of 324 (taken from 330, as the coinage "may not have changed weights immediately"); 1.5 g
 * under Israel (570–600). Its gold "largely maintained", the lowest recorded 90%: valued at 90%,
 * with pure gold the high end, D.
 */
const AKSUM = (quote: string | string[]) => doc('enwiki-aksumite-currency', quote);
/**
 * The Carthaginian shekel by the gold in its electrum (R-024, 2026-12-14), from Wikipedia
 * ("Carthaginian currency", an Internet Archive copy), Jenkins and Lewis's groups: III (c. 350–320
 * BCE) 9.4 g at 95% gold, C; IV (from the 310s) 7.2 g at 72%, D; VII (c. 270) 7.2 g at 45%, D. The
 * electrum's silver (at most 0.2 g of gold's worth) is left out.
 */
const CARTHAGE = (quote: string | string[]) => doc('enwiki-carthaginian-currency', quote);
const CARTHAGE_STANDARDS: Standard[] = [
	{
		years: [-349, -320],
		grams: 9.4 * 0.95,
		tier: 'C',
		how: 'Jenkins and Lewis’s Group III, the first large electrum issue (c. 350–320 BCE): an overweight shekel of 9.4 g at 95% gold, 8.93 g of gold (derived).',
		cites: [
			CARTHAGE([
				'the first large Carthaginian electrum issue (95% gold, 5% silver)',
				'which began being minted some time after 350 BC and continued until around 320 BC. It consists of an overweight shekel of 9.4 g'
			])
		],
		source: 'wiki-carthaginian-currency'
	},
	{
		years: [-315, -306],
		grams: 7.2 * 0.72,
		tier: 'D',
		how: 'Group IV, perhaps from the 310s BCE: the normal shekel of 7.2 g at 72% gold, 5.18 g of gold (derived).',
		cites: [
			CARTHAGE([
				'perhaps began to be minted in the 310s BC',
				'It returned to the normal shekel of 7.2 g',
				'had a much lower gold content than the previous group (72% gold, 28% silver).'
			])
		],
		source: 'wiki-carthaginian-currency'
	},
	{
		years: [-272, -268],
		grams: 7.2 * 0.45,
		tier: 'D',
		how: 'Group VII, around 270 BCE: 7.2 g at 45% gold, 3.24 g of gold (derived).',
		cites: [
			CARTHAGE(
				'electrum was produced around 270 BC and has the same weight (7.2 g), gold content (45%)'
			)
		],
		source: 'wiki-carthaginian-currency'
	}
];
const AKSUM_GOLD = AKSUM([
	'Despite decreases in weight, the purity of the gold was largely maintained, even by later kings.',
	'the lowest purity of gold recorded thus far for Aphilas is 90 percent.'
]);
const aksum = (
	years: [number, number],
	weight: number,
	how: string,
	quote: string | string[]
): Standard => ({
	years,
	grams: weight * 0.9,
	high: weight,
	tier: 'D',
	how: `${how}: ${weight} g, at 90% gold (the lowest recorded; derived ${(weight * 0.9).toFixed(3)} g), pure gold the high end.`,
	cites: [AKSUM(quote), AKSUM_GOLD],
	source: 'wiki-aksumite-currency'
});
/**
 * The Fatimid dinar (R-024, 2026-12-14): the mithqal of 4.25 g (Wikipedia, "Gold dinar"), of a
 * fineness Wikipedia's "Fatimid coinage" calls exceptionally high for most of the dynasty and often
 * 100% after al-Amir's reform, though some studies dispute it. Taken as fine, D: no Fatimid weight
 * standard is given, and dinars struck in the Levant were often lighter.
 */
/**
 * Cowries in the Mali empire (R-024, 2026-12-14): Ibn Battuta, there from 28 June 1352 to 27
 * February 1353, saw them sold at Mali and Gao "at the rate of 1,150 for a gold dinar" (Gibb's
 * translation, 1929). The dinar taken as a mithqal of 4.25 g of fine gold (Wikipedia, "Gold dinar"):
 * 0.0037 g of gold a shell (derived), D. One traveller's rate in one year.
 */
const BATTUTA = (quote: string | string[]) => doc('gibb-1929', quote);
/**
 * Early Irish cattle money (R-089, 2026-12-15), by the user's decision: the milch cow, the law
 * texts' unit of value, equal to an ounce of silver (Kelly, p. 587); the ounce taken as Joyce's 576
 * grains of wheat, "about 432 grains Troy" (about 28.0 g, derived). From 1106 three-quarters of an
 * ounce, from the Annals of Ulster's levy. Both D: a legal equivalence, and a weight from grains.
 */
const IRISH_OUNCE_G = 432 * 0.06479891;
const KELLY_UNITS = read(
	'Kelly, F. (1997). Early Irish Farming. Dublin Institute for Advanced Studies, p. 587',
	'https://archive.org/details/earlyirishfarmin0000kell',
	'1 ungae or ounce (of silver) = 24 scruples = 2 séts = ⅓ cumal'
);
const JOYCE_OUNCE = doc(
	'joyce-1913-2',
	'The unga or ounce (576 grains of wheat or about 432 grains Troy) was the standard used in weighing metals.'
);
/**
 * What a cow was worth in Ireland from 1210 to 1540 (R-187, 2027-01-01), from sales, the king's
 * accounts, courts, wills and leases. The pages quoted were read on their images. The entries behind each median
 * are in docs/research/investigations/R-187-cattle-worth/data/irish-cow-prices.csv; most of the justiciary rolls'
 * and the wills' were read only in the search text.
 *
 * Stated in silver, at the sterling penny's silver in each year as the app has it (Allen–Unger), so that the years
 * between two values are filled in silver, rated E (`reach`). Irish money was at par with sterling until 1460.
 */
const PENNY_G = {
	1210: 1.3506,
	1260: 1.3506,
	1276: 1.3318,
	1351: 1.0774,
	1412: 0.899,
	1460: 0.899,
	1475: 0.7192,
	1537: 0.6393
};
const JUSTICIARY = (volume: 1 | 2 | 3, page: number, quote: string) =>
	read(
		volume === 3
			? `Wood, H., Langman, A. E., & Griffith, M. C. (Eds.). Calendar of the Justiciary Rolls of Ireland, I to VII years of Edward II. Dublin: Stationery Office, p. ${page}`
			: `Mills, J. (Ed.) (${volume === 1 ? 1905 : 1914}). Calendar of the Justiciary Rolls of Ireland, ${volume === 1 ? 'XXIII to XXXI' : 'XXXIII to XXXV'} years of Edward I. Dublin: Stationery Office, p. ${page}`,
		`https://archive.org/details/calendarofjustic0${volume}irel`,
		quote
	);
const IRISH_DOCUMENTS = (volume: 2 | 4, page: number, quote: string) =>
	read(
		`Sweetman, H. S. (Ed.) (1875–1886). Calendar of Documents Relating to Ireland (Vol. ${volume}). London: Longman, p. ${page}`,
		`https://archive.org/details/calendarofdocume0${volume}grea_0`,
		quote
	);
const IRISH_PIPE_ROLLS = (report: 36 | 37, page: number, quote: string) =>
	read(
		`${report === 36 ? 'Thirty-sixth' : 'Thirty-seventh'} Report of the Deputy Keeper of the Public Records in Ireland (${report === 36 ? 1904 : 1905}), appendix: accounts in the pipe rolls of the Irish Exchequer. Dublin: Stationery Office, p. ${page}`,
		`https://archive.org/details/op125503${report === 36 ? 1 : 2}-1001`,
		quote
	);
const ST_MARYS = (volume: 1 | 2, page: number, quote: string) =>
	read(
		`Gilbert, J. T. (Ed.) (1884). Chartularies of St. Mary’s Abbey, Dublin (Vol. ${volume}). London: Longman, p. ${page}`,
		`https://archive.org/details/chartulariesofst000${volume}john`,
		quote
	);
const HOLY_TRINITY = (page: number, quote: string) =>
	read(
		`Mills, J. (Ed.) (1891). Account Roll of the Priory of the Holy Trinity, Dublin, 1337–1346. Dublin: Royal Society of Antiquaries of Ireland, p. ${page}`,
		'https://archive.org/details/accountrollofpri00holy',
		quote
	);
/** The roll of 14 John, in the editors' translation (the Latin is on the facing page). Read on JSTOR's page images. */
const PIPE_ROLL_1211 = (page: number, quote: string) =>
	read(
		`Davies, O., & Quinn, D. B. (Eds.) (1941). The Irish Pipe Roll of 14 John, 1211–1212. Ulster Journal of Archaeology, 3rd series, 4, supplement, p. ${page}`,
		'https://www.jstor.org/stable/20608697',
		quote
	);
const ULSTER_1260 = read(
	'Ancient Exchequer Accounts of Ulster, A.D. 1260–62. (1855). Ulster Journal of Archaeology, 3, p. 158',
	'https://archive.org/details/jstor-20608757',
	'John Byset 7 cows, the price of each cow being 40d., for making a distress.'
);
const ORMOND = (volume: 2 | 3, page: number, quote: string) =>
	read(
		`Curtis, E. (Ed.) (${volume === 2 ? 1934 : 1935}). Calendar of Ormond Deeds (Vol. ${volume}). Dublin: Stationery Office for the Irish Manuscripts Commission, p. ${page}`,
		`https://www.irishmanuscripts.ie/product/ormond-deeds-${volume}/`,
		quote
	);
const DUBLIN_WILL = read(
	'Berry, H. F. (Ed.) (1898). Register of Wills and Inventories of the Diocese of Dublin, 1457–1483. Dublin: University Press for the Royal Society of Antiquaries of Ireland, p. 94',
	'https://archive.org/details/registerofwillsi00royarich',
	'11 cows, each cow worth 5s; sum total 55s.'
);
const DUBLIN_WILLS_HOW =
	'A cow in the wills and inventories of the diocese of Dublin: most often 5 shillings of Irish money, and in most of 44 entries between 3s 4d and 5s (derived).';
const IRISH_COW_PRICES: Standard[] = [
	{
		years: [1210, 1212],
		grams: 40 * PENNY_G[1210],
		low: 36 * PENNY_G[1210],
		high: 40 * PENNY_G[1210],
		tier: 'C',
		source: 'irish-pipe-roll-1211',
		how: `A cow in King John’s accounts for Ireland, 1210–1212: 40 pence, ${(40 * PENNY_G[1210]).toFixed(0)} g of silver, the median of seven entries for 1,093 cows (derived). Four herds sold in Meath, Ulster and Louth made 40 pence a head. In Munster, 500 cows were bought for the army at 3 shillings each, the low figure.`,
		cites: [
			PIPE_ROLL_1211(
				39,
				'And 272 cows sold for £45. 6s. 8d., of which he rendered an account in the roll of the thirteenth year Easter term.'
			),
			PIPE_ROLL_1211(55, 'And of £18. 10s. from the sale of 111 cows.'),
			PIPE_ROLL_1211(65, 'And of £11. 13s. 4d. from the sale of 70 cows.'),
			PIPE_ROLL_1211(
				71,
				'And for the purchase of 440 cows sent to the army of Clones and of 60 cows sent to the army of Ormond, at a cow for 3s.'
			)
		]
	},
	{
		years: [1260, 1261],
		grams: 40 * PENNY_G[1260],
		tier: 'D',
		source: 'ulster-exchequer-1260',
		how: `A cow in Ulster in the king’s accounts, 1260–1261: 40 pence, ${(40 * PENNY_G[1260]).toFixed(0)} g of silver (derived). One entry, and a valuation.`,
		cites: [ULSTER_1260]
	},
	{
		years: [1276, 1294],
		grams: 60 * PENNY_G[1276],
		low: 44 * PENNY_G[1276],
		high: 81.4 * PENNY_G[1276],
		tier: 'C',
		source: 'irish-pipe-rolls',
		how: 'A cow in the king’s accounts for Ireland, 1276–1294: 60 pence, the median of nine entries between 40 and 81 pence (derived). Four are herds or cows the government bought or sold: 20 for £4 18s 8d (59 pence each), 280 for £95 (81 pence), 60 for £17 6s 8d (69 pence) and 14 for 51s 4d (44 pence).',
		cites: [
			IRISH_DOCUMENTS(2, 258, 'for 20 cows bought by him for the K.’s use'),
			IRISH_PIPE_ROLLS(
				36,
				53,
				'95l. from sale of 280 cows out of prey of Thomund; 17l. 6s. 8d. from sale of 60 cows thereof'
			),
			IRISH_PIPE_ROLLS(37, 30, '51s. 4d. from John de Stratton for 14 cows'),
			IRISH_DOCUMENTS(4, 66, 'six cows and 4 bullocks, worth 4s. each')
		]
	},
	{
		years: [1295, 1314],
		grams: 60 * PENNY_G[1276],
		low: 48 * PENNY_G[1276],
		high: 80 * PENNY_G[1276],
		tier: 'C',
		source: 'irish-justiciary-rolls',
		how: 'A cow in the English courts of Ireland, 1295–1314: 5 shillings, the median of 59 entries (derived). Four in five lie between 4 shillings and half a mark (6s 8d). Most are valuations, not sales. Irish money was then at par with sterling.',
		cites: [
			JUSTICIARY(1, 8, 'they took 300 cows (value each 5s.)'),
			JUSTICIARY(2, 20, '60 cows (each 5s.)'),
			JUSTICIARY(3, 301, 'he sold a cow to Walter Godsone for 5s.')
		]
	},
	{
		years: [1318, 1318],
		grams: 80 * PENNY_G[1276],
		low: 80 * PENNY_G[1276],
		high: 120 * PENNY_G[1276],
		tier: 'D',
		source: 'st-marys-dublin',
		how: 'A cow near Dublin in November 1318, after the Bruces’ war: the sheriff took the abbey’s cows for debt at 6s 8d each. The abbey writes that a cow was sold back to it at 10 shillings, the high figure.',
		cites: [
			ST_MARYS(1, 262, 'xxx. vaccas, precio cujuslibet vi. solidorum et viii. denariorum'),
			ST_MARYS(1, 261, 'Revenditur nobis … vacca pro x. solidis')
		]
	},
	{
		years: [1337, 1343],
		grams: 72 * PENNY_G[1276],
		low: 48 * PENNY_G[1276],
		high: 99 * PENNY_G[1276],
		tier: 'D',
		source: 'holy-trinity-dublin',
		how: 'Worked out from oxen (derived): the priory of the Holy Trinity, Dublin, bought nine for its ploughs in 1337–1343, at 5 shillings to 8s 3d, the median 80 pence. In six Irish entries of 1305–1318 that price both, a cow is worth nine tenths of an ox: 72 pence. The accounts price no cow.',
		cites: [
			HOLY_TRINITY(22, 'And in 3 oxen bought of William the bailiff, for same, 24s. 8d.'),
			HOLY_TRINITY(36, 'Also in 2 oxen bought for ploughs, 13s.'),
			JUSTICIARY(2, 236, '60 oxen, value 24l., 17 afers (value 110s.), 80 cows (28l.)')
		]
	},
	{
		years: [1356, 1358],
		grams: 80 * PENNY_G[1351],
		low: 60 * PENNY_G[1351],
		high: 96 * PENNY_G[1351],
		tier: 'D',
		source: 'ormond-deeds',
		how: 'A cow in the Earl of Ormond’s courts, 1356–1358: half a mark, 6s 8d, the middle of three herds said to be stolen. They are 20 cows at half a mark each, 400 worth £100 (5 shillings each) and 100 worth £40 (8 shillings each). These are what accusers said, not sales.',
		cites: [
			ORMOND(2, 46, 'robbed Matthew de Loundres of twenty cows, each worth a half mark'),
			ORMOND(2, 49, 'four hundred cows worth 100l.')
		]
	},
	{
		years: [1402, 1404],
		grams: 80 * PENNY_G[1351],
		low: 40 * PENNY_G[1351],
		high: 80 * PENNY_G[1351],
		tier: 'D',
		source: 'ormond-deeds',
		how: 'A cow in the Earl of Ormond’s lands, 1402–1404: half a mark, 6s 8d, in five of seven entries in his courts and leases. A lease of 1404 has nine cows at 40 pence, the low figure. One entry has three cows at 20 shillings each, which is left out of the range. Most are what jurors said of stolen cattle.',
		cites: [
			ORMOND(2, 258, 'robbed Henry Smyth of 16 cows, each worth half a mark'),
			ORMOND(2, 275, 'robbed William son of Peter le Botiller of one cow worth 6s. 8d.'),
			ORMOND(2, 272, 'nine cows, each worth 40d.')
		]
	},
	{
		years: [1428, 1428],
		grams: 60 * PENNY_G[1412],
		tier: 'D',
		source: 'ormond-deeds',
		how: `A cow in the Earl of Ormond’s court, 1428: 5 shillings each for sixty said to be stolen, ${(60 * PENNY_G[1412]).toFixed(0)} g of silver (derived). One entry. The penny had lost a sixth of its silver in 1412.`,
		cites: [ORMOND(3, 63, 'of sixty cows each worth 5s.')]
	},
	{
		years: [1452, 1452],
		grams: 80 * PENNY_G[1412],
		tier: 'D',
		source: 'ormond-deeds',
		how: `A cow in a contract of the Earl of Ormond, February 1452: 228 cows, at 6s 8d each if paid in money, ${(80 * PENNY_G[1412]).toFixed(0)} g of silver (derived).`,
		cites: [ORMOND(3, 169, '228 kine, the price of every cow 6s. 8d., or the sum thereof in money')]
	},
	{
		years: [1460, 1483],
		// 60 Irish pence, 1¼ to the sterling penny in 1460 and 1475: the two years' silver, in the middle.
		grams: (60 / 1.25) * Math.sqrt(PENNY_G[1460] * PENNY_G[1475]),
		low: (40 / 1.5) * PENNY_G[1475],
		high: (80 / 1.25) * PENNY_G[1460],
		tier: 'D',
		source: 'dublin-wills-1898',
		how: `${DUBLIN_WILLS_HOW} In silver, at the Irish pound’s rates of 1460 and 1475, 1¼ to the pound sterling: 43 g and 35 g, here the middle (derived). Irish coins lost silver in these years, so what 5 shillings weighed changed from one year to the next.`,
		cites: [DUBLIN_WILL]
	},
	{
		years: [1537, 1540],
		grams: (120 / 1.5) * PENNY_G[1537],
		low: (120 / 1.5) * PENNY_G[1537],
		high: (120 / (4 / 3)) * PENNY_G[1537],
		tier: 'D',
		source: 'st-marys-dublin',
		how: 'A fat cow in leases of the abbey’s churches in Meath, 1537–1540: 28 for £14, or 17 or £8 10s, 10 shillings each of Irish money. In silver at 1½ Irish to the pound sterling, the rate of 1487; at 1⅓, that of 1561, the high figure (derived).',
		cites: [
			ST_MARYS(2, 88, 'xxviii. vaccas pingues et habiles, precii xiiii. li.'),
			ST_MARYS(2, 88, 'reddendo per annum xvii. vaccas vel viii. li. x. s.')
		]
	}
];
/** The wills' price in the Irish money they state it in, for conversions to that money alone. */
const IRISH_COW_IN_IRISH_MONEY: AncientAnchor = {
	year: 1471.5,
	span: 11.5,
	// Cows to the pound.
	value: 240 / 60,
	low: 240 / 80,
	high: 240 / 40,
	hub: 'X-IEO',
	ownHub: true,
	tier: 'D',
	source: 'dublin-wills-1898',
	note: `${DUBLIN_WILLS_HOW} ${citeText(DUBLIN_WILL)}`
};
const IRISH_COW: Standard[] = [
	{
		years: [600, 1105],
		grams: IRISH_OUNCE_G,
		tier: 'D',
		how: `The law texts of the 7th–8th centuries (Kelly): a milch cow equal to an ounce of silver, the ounce taken as Joyce’s 432 grains troy, ${IRISH_OUNCE_G.toFixed(2)} g (derived). Held from 600 to 1105; Viking Dublin’s weights suggest a lighter ounce of about 26.6 g.`,
		cites: [KELLY_UNITS, JOYCE_OUNCE],
		source: 'kelly-1997'
	},
	{
		years: [1106, 1106],
		grams: IRISH_OUNCE_G * 0.75,
		tier: 'D',
		how: `1106 (Annals of Ulster): Cellach’s levy of a cow for every six people or half an ounce for every four makes a cow ¾ ounce, ${(IRISH_OUNCE_G * 0.75).toFixed(2)} g of silver (derived; Kelly, p. 58, reads it the same way).`,
		cites: [
			doc(
				'celt-au-1106',
				'a cow for every six persons or an in-calf heifer for every three or half an ounce for every four'
			),
			JOYCE_OUNCE
		],
		source: 'celt-au'
	},
	{
		years: [1161, 1161],
		grams: IRISH_OUNCE_G * 3 * 0.9,
		low: IRISH_OUNCE_G * 2,
		high: IRISH_OUNCE_G * 3,
		tier: 'E',
		how: `Worked out from an ox (derived). In 1161 the head of St Columba’s monasteries took 420 ounces of silver from Ossory in place of a tribute of 140 oxen: 3 ounces each. A cow is put at nine tenths of an ox, as in Irish records of 1305–1318: 2.7 ounces, ${(IRISH_OUNCE_G * 2.7).toFixed(0)} g. In 1210–1212 cows went for between two thirds of an ox and a whole one, which gives the range.`,
		cites: [
			read(
				'Mac Carthy, B. (Ed. & Trans.) (1893). Annals of Ulster (Vol. 2). Dublin: H.M. Stationery Office, p. 139',
				'https://archive.org/details/annalauladhannal02magu',
				'four hundred and twenty ounces of pure silver: to wit, three ounces for every ox'
			),
			read(
				'O’Donovan, J. (Ed. & Trans.) (1856). Annals of the Kingdom of Ireland, by the Four Masters (2nd ed., Vol. 2). Dublin: Hodges, Smith, p. 1143',
				'https://archive.org/details/annalsofkingdomo02ocleuoft',
				'the tribute due to him was seven score oxen, but he selected, as a substitute for these, four hundred and twenty ounces of pure silver'
			),
			JOYCE_OUNCE
		],
		source: 'annals-of-ulster-1161'
	}
];
/**
 * Cowries in Bengal and Orissa (R-089, 2026-12-15), by the user's decision: dated counts of cowries
 * to the rupee, each valued in silver through the rupee of the day (Prinsep's assays, the sicca of
 * 1818 and Act XVII of 1835).
 */
const BOWREY = (quote: string | string[]) => doc('bowrey-1905', quote);
const ELLIOT = (quote: string | string[]) => doc('prinsep-1858-2', quote);
const bengal = (
	years: [Year, Year],
	count: number,
	rupeeGrains: number,
	tier: Tier,
	how: string,
	cites: Citation[],
	source: string,
	[fewest, most]: [number, number] = [count, count]
): Standard => ({
	years,
	grams: (rupeeGrains * GRAIN_G) / count,
	low: (rupeeGrains * GRAIN_G) / most,
	high: (rupeeGrains * GRAIN_G) / fewest,
	tier,
	how: `${how}: ${count.toLocaleString('en-GB')} cowries to a rupee of ${rupeeGrains} grains of pure silver, ${((rupeeGrains * GRAIN_G) / count).toFixed(5)} g of silver a shell (derived).`,
	cites,
	source
});
/** Wang Dayuan on Orissa, which he calls Wudie, and Bengal (R-175); Rockhill (1915), p. 444, identifies it. */
const WANG_1349 = read(
	'Wang Dayuan (1349). Daoyi zhilüe 島夷誌略, 烏爹 (Orissa) and 朋加剌 (Bengal), at Wikisource',
	'https://zh.wikisource.org/wiki/島夷誌略',
	['每箇銀錢重二錢八分', '易𧴩子計一萬一千五百二十有餘', '國鑄銀錢，名唐加']
);
const PIRES_COWRIES = read(
	'Pires, T. (1512–1515). The Suma Oriental, tr. A. Cortesão (Hakluyt Society, 1944), I, pp. 93–94',
	'https://archive.org/details/McGillLibrary-136385-182/page/n216',
	[
		'a tancat is worth eight thousand nine hundred and sixty cowries',
		'Cowries are current coinage in Orissa and in all the kingdom of Bengal'
	]
);
/** Cowries to the Bengal sultans' silver tanka, of 166 grains. */
const perTanka = (
	years: [Year, Year],
	count: number,
	fineness: number,
	tier: Tier,
	how: string,
	cite: Citation
): Standard => ({
	years,
	grams: (166 * GRAIN_G * fineness) / count,
	tier,
	how: `${how}: ${count.toLocaleString('en-GB')} cowries to a silver tanka of 166 grains, ${fineness * 1000} parts in 1,000 silver: ${((166 * GRAIN_G * fineness) / count).toFixed(5)} g of silver a shell (derived).`,
	cites: [cite, doc('thomas-1866', '166 grains is the precise weight of the majority')],
	source: 'bengal-tanka'
});
/**
 * Cuttack's market rate for cowries (R-174), by the Collector's letter of December 1812, in kahans
 * of 1,280 shells (16 pan of 80). The Amli year begins in September, so most of 1805–06 is 1806.
 */
const TOYNBEE = (quote: string | string[]) =>
	read(
		'Toynbee, G. (1873). A Sketch of the History of Orissa, from 1803 to 1828. Calcutta: Bengal Secretariat Press, p. 56',
		'https://archive.org/details/india.history.resource.107602/page/n65',
		quote
	);
const TOYNBEE_PETITION = read(
	'Toynbee, G. (1873). A Sketch of the History of Orissa, from 1803 to 1828. Calcutta: Bengal Secretariat Press, appendix, p. lxxiv',
	'https://archive.org/details/india.history.resource.107602',
	'I am obliged to pay at the bazaar rate of 6 kahuns'
);
const CUTTACK_RATES: [years: [Year, Year], count: number, label: string, row: string][] = [
	[[1805, 1807], 5000, '1805–06 and 1806–07', '3 kahans 14 pan 10 gandas'],
	[[1808, 1808], 5192, '1807–08', '4 kahans 18 gandas'],
	[[1809, 1809], 5600, '1808–09', '4 kahans 6 pan'],
	[[1810, 1810], 6400, '1809–10', '5 kahans'],
	[[1811, 1811], 7360, '1810–11', '5 kahans 12 pan'],
	[[1812, 1812], 8320, '1811–12', '6 kahans 8 pan']
];
const BENGAL_RECKONING = read(
	'Prinsep, J. (1834). Useful Tables, part 1: Coins, Weights, and Measures of British India. Calcutta, p. 1',
	'https://archive.org/details/usefultablesfor01pringoog',
	['their value is subject to considerable fluctuation', '5 Puns', '1 Anna']
);
const BENGAL_COWRIES: Standard[] = [
	perTanka(
		[1349, 1349],
		11520,
		0.989,
		'C',
		'Bengal and Orissa, by 1349 (Wang Dayuan, who gives the same for both)',
		WANG_1349
	),
	perTanka(
		[1512, 1515],
		8960,
		0.984,
		'D',
		'Bengal, 1512–1515 (Pires): seven kahans of 1,280. The coin’s fineness then is not known, and is taken from earlier coins',
		PIRES_COWRIES
	),
	bengal(
		[1669, 1679],
		3200,
		175.5,
		'C',
		'Bengal and Orissa, 1669–1679 (Bowrey): 3,200, seldom moving more than 2 pun; Marshall gives 31 to 40 pun of 80 (2,480–3,200). The rupee is Aurangzeb’s',
		[
			BOWREY([
				'A great quantitie passe for one Rupee, not lesse then 3200',
				'They Seldome rise or fall more then 2 Pone in one Rupee',
				'some times 31, 37, 38, 39, 40 Pond going for a Rupie, every Pond always consisting of 80 Cowries'
			]),
			PRINSEP_ASSAYS
		],
		'bowrey-1905',
		[2480, 3200]
	),
	bengal(
		[1740, 1740],
		2400,
		170.0,
		'C',
		'1740 (Elliot): the rupee is Muhammad Shah’s',
		[ELLIOT('In 1740, a rupee exchanged for 2,400 Cowrees'), PRINSEP_ASSAYS],
		'prinsep-1858'
	),
	bengal(
		[1766, 1766],
		2660,
		175.923,
		'C',
		'1766 (Elliot): the rupee taken as Bengal’s sicca (Murshidabad’s assays at 175.9 grains)',
		[ELLIOT('for 2,660 Cowrees'), SICCA_PURE],
		'prinsep-1858'
	),
	...CUTTACK_RATES.map(([years, count, label, row]) =>
		bengal(
			years,
			count,
			175.923,
			'C',
			`Cuttack’s market, ${label}: ${row} to the sicca rupee. The treasury stopped taking cowries after 1808, and they fell`,
			[TOYNBEE(['The market rate at various periods was as follows', 'Per Sicca Re.']), SICCA_PURE],
			'toynbee-1873'
		)
	),
	bengal(
		[1813, 1817],
		8960,
		175.923,
		'D',
		'Cuttack, 1813–1817: the country rate “varied at different times from 6 to 8 kahans”. The middle is taken, for the years after the yearly figures end (inference)',
		[TOYNBEE('varied at different times from 6 to 8 kahans'), SICCA_PURE],
		'toynbee-1873',
		[7680, 10240]
	),
	bengal(
		[1818, 1818],
		7680,
		175.923,
		'D',
		'Near Cuttack, 1818: a tenant told the Commissioner’s court in August that he changed his cowries “at the bazaar rate of 6 kahuns”',
		[TOYNBEE_PETITION, SICCA_PURE],
		'toynbee-1873'
	),
	bengal(
		[1834, 1834],
		6400,
		175.923,
		'D',
		'Bengal, 1834 (Prinsep): the usual reckoning, 5 pun of 80 to the anna. He adds that the value moved a good deal, and that copper had nearly replaced shells',
		[BENGAL_RECKONING, SICCA_PURE],
		'prinsep-1834'
	),
	bengal(
		[1835, 1844],
		6500,
		165,
		'D',
		'Bengal, 1835–1844: between the 6,400 of 1834 and the 6,600 of about 1845. The rupee is the Company’s of 1835',
		[
			BENGAL_RECKONING,
			ELLIOT('as many as 6,600 Cowrees may be obtained for the rupee'),
			ACT_XVII_1835
		],
		'prinsep-1834',
		[6400, 6600]
	),
	bengal(
		[1845, 1845],
		6600,
		165,
		'C',
		'c. 1845 (Elliot, “at this time”): the Company’s rupee of 1835',
		[ELLIOT('as many as 6,600 Cowrees may be obtained for the rupee'), ACT_XVII_1835],
		'prinsep-1858'
	)
];
/**
 * Cowries in Yunnan (R-024, 2026-12-15), from Peng Xinwei's Monetary History of China, p. 556:
 * the bazi or haiba sea-cowry, reckoned by the string of 80, in ounces (liang) of silver at four
 * points from the start of Yuan to the end of Ming. Each is one figure for a loosely dated period,
 * so D; the liang taken as 37.301 g, as for the tael (QING_TAEL_GRAMS). Peng also gives a gold rate
 * of 1282 (0.1 ounce of gold to 20 strings, p. 490), which is not used.
 */
const yunnan = (years: [Year, Year], ounces: number, when: string): Standard => ({
	years,
	grams: (ounces * QING_TAEL_GRAMS) / 80,
	tier: 'D',
	how: `Yunnan, ${when}: a string of 80 cowries worth ${ounces} ounce of silver, at 37.301 g to the ounce (liang): ${((ounces * QING_TAEL_GRAMS) / 80).toFixed(5)} g of silver a shell (derived).`,
	cites: [
		peng(556, [
			'Some say that 80 cowry made up one string.',
			{
				'1271': 'At the beginning of Yuan a string of cowry was worth 0.12 ounce of silver.',
				'1368': 'At the beginning of Ming, 1 string was worth 0.01 ounce of silver.',
				'1500': 'During the middle years of Ming, a string was only worth 0.006 ounce of silver.',
				'1620': 'By the end of Ming it had fallen to 0.0025.'
			}[String(years[0])]!
		])
	],
	source: 'peng-1994'
});
const YUNNAN_COWRIES: Standard[] = [
	yunnan([1271, 1280], 0.12, 'at the start of Yuan (taken as 1271–1280)'),
	yunnan([1368, 1398], 0.01, 'at the start of Ming (taken as the Hongwu reign, 1368–1398)'),
	yunnan([1500, 1500], 0.006, 'in the middle years of Ming (taken as 1500)'),
	yunnan([1620, 1644], 0.0025, 'at the end of Ming (taken as 1620–1644)')
];
/**
 * Cowries in West Africa (R-024, 2026-12-15), from Hogendorn and Johnson, The Shell Money of the
 * Slave Trade (1986), read by the Chrome worker from the user's borrowed copy. Table 9.2 gives
 * cowries to an ounce of gold for two markets, the Niger Bend and the coast, by period; Table 9.4
 * the coast's value in sterling, 1850–1895. Rated D: one figure for a period, often approximate.
 * By the user's decision, two currencies: the Niger Bend's (X-MLC, with Ibn Battuta's rate before)
 * and the Guinea coast's (X-NGC).
 */
const HOGENDORN = (page: string, quote: string | string[]) =>
	read(
		`Hogendorn, J. and Johnson, M. (1986). The Shell Money of the Slave Trade. Cambridge: Cambridge University Press, ${page}`,
		'https://archive.org/details/shellmoneyofslav0000hoge',
		quote
	);
const COWRIES_TO_GOLD = HOGENDORN('p. 132, Table 9.2', 'Cowries to one ounce of gold');
const COWRIES_IN_STERLING = HOGENDORN(
	'p. 140, Table 9.4',
	'Value of one head (2,000 cowries) in terms of shillings and pence, 1850–1895, at Accra, Whydah, and Lagos'
);
const perOunceOfGold = (
	years: [Year, Year],
	count: number,
	how: string,
	[fewest, most]: [number, number] = [count, count]
): Standard => ({
	years,
	grams: TROY_OUNCE / count,
	low: TROY_OUNCE / most,
	high: TROY_OUNCE / fewest,
	tier: 'D',
	how: `${how}: ${count.toLocaleString('en-GB')} cowries to an ounce of gold, ${(TROY_OUNCE / count).toFixed(5)} g of gold a shell (derived).`,
	cites: [COWRIES_TO_GOLD],
	source: 'hogendorn-1986'
});
/** The franc's gold, 0.3225806 g at 900 parts in 1,000. */
const FRANC_GOLD = 0.3225806 * 0.9;
/** Cowries to the French franc, by travellers (R-174). */
const perFranc = (
	years: [Year, Year],
	count: number,
	how: string,
	cites: Citation[],
	source: string,
	[fewest, most]: [number, number] = [count, count]
): Standard => ({
	years,
	grams: FRANC_GOLD / count,
	low: FRANC_GOLD / most,
	high: FRANC_GOLD / fewest,
	tier: 'D',
	how: `${how}: ${count.toLocaleString('en-GB')} cowries to the franc of 0.2903 g of gold, ${(FRANC_GOLD / count).toFixed(6)} g a shell (derived).`,
	cites,
	source
});
const PARK_1805 = read(
	'Park, M. (1815). The Journal of a Mission to the Interior of Africa, in the Year 1805, p. 161',
	'https://archive.org/details/in.ernet.dli.2015.43040/page/n309',
	'A minkalli of gold (12s. 6d. sterling)'
);
const CAILLIE = [
	read(
		'Caillié, R. (1830). Travels through Central Africa to Timbuctoo, vol. 1. London: Colburn and Bentley, p. 424',
		'https://archive.org/details/india.history.resource.71284',
		'equal to one franc and fifty centimes'
	),
	read(
		'Caillié, R. (1830). Travels through Central Africa to Timbuctoo, vol. 2. London: Colburn and Bentley, p. 13',
		'https://archive.org/details/india.history.resource.71285',
		'a fine of five thousand cowries (a sum equal to twenty-five francs)'
	)
];
const RAFFENEL = read(
	'Raffenel, A. (1856). Nouveau voyage dans le pays des nègres, vol. 1. Paris: Chaix',
	'https://archive.org/details/nouveauvoyagedan01raff',
	"J'ai fait échanger à Koghé des pièces de 5 francs contre 2,500 cauris"
);
const NIGER_BEND_COWRIES: Standard[] = [
	perOunceOfGold(
		[1700, 1750],
		20_000,
		'The Niger Bend, c. 1700–1750 (or 16,000)',
		[16_000, 20_000]
	),
	perOunceOfGold([1780, 1780], 20_000, 'The Niger Bend, c. 1780'),
	{
		...perOunceOfGold(
			[1800, 1809],
			20_000,
			'The Niger Bend, 1800–1809: the rate of c. 1780 and c. 1810. In 1805 Mungo Park had 3,000 cowries for 12s 6d of gold at Sansanding, which is within 2% of it (derived)'
		),
		cites: [COWRIES_TO_GOLD, PARK_1805]
	},
	perOunceOfGold([1810, 1816], 20_000, 'The Niger Bend, c. 1810–1816'),
	perOunceOfGold(
		[1817, 1820],
		20_000,
		'The Niger Bend, 1817–1820: the rate of c. 1810–1816 and of c. 1820'
	),
	perFranc(
		[1821, 1827],
		194,
		'The Niger Bend, 1821–1827: between the gold rate of c. 1820, which is 187 to the franc, and the 200 of 1828',
		[COWRIES_TO_GOLD, CAILLIE[1]!],
		'caillie-1830',
		[187, 200]
	),
	perFranc(
		[1828, 1828],
		200,
		'East of Ségou and below Djenné, 1828 (Caillié): 300 cowries were 1 franc 50, and 5,000 were 25 francs',
		CAILLIE,
		'caillie-1830'
	),
	perFranc(
		[1847, 1850],
		500,
		'Kaarta, north of the Niger, in 1847 (Raffenel): 2,500 cowries for a five-franc piece. It is carried to 1850, as Barth’s rate at Timbuktu in 1853–54 is within about 10%',
		[RAFFENEL],
		'raffenel-1856'
	)
];
/** The sovereign's gold, 7.32238 g to the pound (as in curation.ts), for Lagos's sterling values. */
const SOVEREIGN = 7.32238;
const lagos = (
	year: number,
	pence: number,
	[lo, hi]: [number, number] = [pence, pence]
): Standard => ({
	years: [year, year],
	grams: (SOVEREIGN * pence) / 240 / 2000,
	low: (SOVEREIGN * lo) / 240 / 2000,
	high: (SOVEREIGN * hi) / 240 / 2000,
	tier: 'D',
	how: `Lagos, ${year}: ${pence === lo && pence === hi ? `${pence} pence` : `${lo}–${hi} pence`} sterling for a head of 2,000 cowries, at the sovereign’s 7.32238 g of gold to the pound: ${((SOVEREIGN * pence) / 240 / 2000).toFixed(6)} g a shell (derived).`,
	cites: [COWRIES_IN_STERLING],
	source: 'hogendorn-1986'
});
const BURTON = read(
	'Burton, R. F. (1863). Abeokuta and the Camaroons Mountains, vol. 1. London: Tinsley, p. 318',
	'https://archive.org/details/abeokutaandcama00burtgoog/page/n341',
	[
		'10 heads, or 20,000 cowries = 1 bag (okkekan), now worth 18s',
		'now varying from 2s. to 1s. 5d.'
	]
);
const BOUCHE = read(
	'Bouche, P. (1885). La côte des Esclaves et le Dahomey. Paris: Plon, p. 198',
	'https://archive.org/details/lactedesesclav00bouc',
	['Voici le taux des cauris pendant mon séjour', 'Ordinairement, 8,000 valaient un dollar']
);
const CLAPPERTON = read(
	'Clapperton, H. (1829). Journal of a Second Expedition into the Interior of Africa. London: John Murray, p. 59',
	'https://archive.org/details/journalofsecond00clap/page/n98',
	'2000 cowries being equal to one Spanish dollar'
);
const DUNCAN = read(
	'Duncan, J. (1847). Travels in Western Africa, in 1845 & 1846, vol. 2. London: Bentley, p. 123',
	'https://archive.org/details/travelsinwester00duncgoog',
	'four heads of cowries, equal to four Spanish dollars on the west coast of Africa'
);
const FORBES = read(
	'Forbes, F. E. (1851). Dahomey and the Dahomans, vol. 1. London: Longman, p. 36',
	'https://archive.org/details/dahomeyanddahom02forbgoog',
	'the silver dollar is eagerly taken at 2,400 to 2,600 cowries'
);
const BOWEN = read(
	'Bowen, T. J. (1857). Central Africa: Adventures and Missionary Labors. Charleston: Southern Baptist Publication Society',
	'https://archive.org/details/centralafricaadv00bowe_0',
	'It is usual to value two thousand cowries at one dollar, which is twenty to the cent, but of late they are generally cheaper on the coast'
);
/**
 * The coast's cowries in silver dollars (R-174, 2027-01-02). Points that stand alone, not yearly
 * values: those would start the series in 1826, and no year after them would be joined in gold.
 */
const coastDollar = (
	[from, to]: [Year, Year],
	value: number,
	source: string,
	note: string,
	cites: Citation[],
	range?: [low: number, high: number]
): AncientAnchor => {
	checked(`ANCIENT ${source} ${from}–${to}`, cites);
	return {
		year: (from + to) / 2,
		span: (to - from) / 2,
		value,
		...(range ? { low: range[0], high: range[1] } : {}),
		tier: 'D',
		hub: 'MXP',
		alone: true,
		source,
		note: `${note} ${cites.map(citeText).join(' ')}`
	};
};
const coastDollars = (): AncientAnchor[] => [
	coastDollar(
		[1826, 1848],
		2000,
		'duncan-1847',
		'A “head” of 2,000 cowries passed for a silver dollar: by Hugh Clapperton inland from Badagry in 1826, by John Duncan in Dahomey in 1845, and by Frederick Forbes as the nominal rate in 1849. The market may have given more.',
		[DUNCAN, CLAPPERTON, FORBES]
	),
	coastDollar(
		[1849, 1852],
		2500,
		'forbes-1851',
		'A silver dollar was “eagerly taken at 2,400 to 2,600 cowries” in Dahomey, by Frederick Forbes, there in 1849–50. It is carried to 1852. Thomas Bowen, inland in those years, also has them cheaper on the coast than 2,000.',
		[FORBES, BOWEN],
		[2400, 2600]
	)
];
const COAST_COWRIES: Standard[] = [
	perOunceOfGold(
		[1700, 1750],
		15_680,
		'The Guinea coast, c. 1700–1750 (15,360–16,000, the middle taken)',
		[15_360, 16_000]
	),
	perOunceOfGold([1780, 1780], 32_000, 'The Guinea coast, c. 1780'),
	perOunceOfGold([1810, 1816], 25_600, 'The Guinea coast, c. 1810–1816'),
	perOunceOfGold([1820, 1820], 32_000, 'The Guinea coast, c. 1820'),
	lagos(1853, 48),
	lagos(1855, 30),
	lagos(1859, 19.75, [18, 21.5]),
	{
		...lagos(1861, 21.6, [17, 24]),
		how: 'Abeokuta and Lagos, 1861 (Burton): 18 shillings for a bag of 20,000 cowries, 21.6 pence for a head of 2,000, at the sovereign’s 7.32238 g of gold to the pound: 0.000330 g a shell (derived).',
		cites: [BURTON],
		source: 'burton-1863'
	},
	lagos(1863, 16),
	{
		...lagos(1864, 15.5, [11.9, 16]),
		years: [1864, 1869],
		how: 'Lagos, 1864–1869: between the 16 pence of 1863 and the 15 of 1870 for a head of 2,000 cowries, at the sovereign’s 7.32238 g of gold to the pound: 0.000236 g a shell (derived). Father Bouche, there from 1866, has nearer 12 pence.',
		cites: [COWRIES_IN_STERLING, BOUCHE]
	},
	lagos(1870, 15),
	perFranc(
		[1873, 1875],
		1600,
		'Lagos and Agoué, 1873–1875 (Bouche): usually 8,000 cowries to a dollar of five francs, and 12 francs 50 for a bag of 20,000',
		[BOUCHE],
		'bouche-1885'
	),
	lagos(1876, 12),
	lagos(1882, 6.5),
	lagos(1895, 6)
];
const COWRIE_STANDARDS: Standard[] = [
	{
		years: [1352, 1353],
		grams: 4.25 / 1150,
		tier: 'D',
		how: 'Ibn Battuta’s rate at Mali and Gao, 1352–1353: 1,150 cowries to a gold dinar, taken as a mithqal of 4.25 g of fine gold, 0.0037 g a shell (derived).',
		cites: [
			BATTUTA([
				'I saw them being sold at',
				'at the rate of 1,150 for a gold dinar.',
				'fifty-three [28th June 1352] and of my departure from it 22nd Muharram of the year fifty-four [27th February 1353].'
			]),
			wiki('Gold dinar', 'The weight of the dinar is 1 mithqal (4.25 grams')
		],
		source: 'gibb-1929'
	}
];
/**
 * The Hungarian gold florin (R-024, 2026-12-14), from Wikipedia ("Ducat", "Hungarian forint",
 * Internet Archive copies): Charles Robert's florentinus of 1325, on Florence's standard of 3.5 g
 * at 98.6% (its weight assumed, D), its purity kept by Louis I; from 1526 the ducat of 3.53133 g at
 * 98.6%, C.
 */
/**
 * The Iranian tūmān of 10,000 silver dinars (R-024, 2026-12-14), valued by gold coins rated in
 * dinars, from Fragner's "Ašrafī" (Encyclopædia Iranica): the ašrafī of 3.52 g (Esmāʿīl I) at about
 * 200 dinars in 1552, D; the ašrafī of 3.498 g at 1,800 dinars in 1718; the mohr of 11.016 g at
 * 10,000 dinars, "equivalent to a tūmān", from 1768; a standard of 9.72 g for the gold tūmān from
 * 1786, C. The gold is taken as fine (the ašrafī followed the ducat). Fragner's 1830–34 ašrafī of
 * 3.498 g "identical with the tūmān" falls in the qiran's years and is a check only.
 */
const FRAGNER = (page: number, quote: string | string[]) => book('fragner-1987', page, quote);
const BULLOCK = (page: number, quote: string | string[]) => book('bullock-1900', page, quote);
const CHALMERS = (page: number, quote: string | string[]) => book('chalmers-1893', page, quote);

/**
 * The paper rix-dollars of the Cape (1782–1841) and Ceylon (1785–1828), R-097 (2026-12-17), in
 * rix-dollars to the pound sterling from Chalmers's sterling values (derived: 20 ÷ shillings).
 */
const rixdollar = (
	years: [Year, Year],
	shillings: number,
	tier: Tier,
	how: string,
	cites: Citation[]
): AncientAnchor => ({
	year: (years[0] + years[1]) / 2,
	span: (years[1] - years[0]) / 2,
	value: 20 / shillings,
	tier,
	source: 'chalmers-1893',
	note: `${years[0] === years[1] ? years[0] : `${years[0]}–${years[1]}`}: ${how}, ${(20 / shillings).toFixed(3)} rix-dollars to the pound sterling (derived). ${cites.map((c) => citeText(checkedOne(`ANCIENT rix-dollar ${years.join('–')}`, c))).join(' ')}`
});
/**
 * The Madras star pagoda (R-097, 2026-12-17): 42.048 grains of fine gold by law before 1818, from
 * the Court of Directors' review of 1806, 2.725 g (derived). Before 1806 its content isn't stated.
 */
const STAR_PAGODA: Standard[] = [
	// R-104 (2026-12-18): the pagoda before the star type, from Love's extracts of the Company's records.
	{
		years: [1643, 1672],
		grams: 52.85 * 0.8625 * 0.06479891,
		tier: 'D',
		how: 'The Madras mint’s standard of 1692 for its old pagoda, 45.6 grains of fine gold (2.954 g, derived), carried back to 1643. No weight or fineness of these years has been found; in 1656 ten new pagodas fetched about 18 Spanish dollars, which fits it.',
		cites: [
			book('love-1913-early', 194, 'hardly put them off at 18 for 10 new pagodas'),
			book('love-1913', 509, 'Standard Weight and Mintage')
		],
		source: 'love-1913'
	},
	{
		years: [1673, 1691],
		grams: 53.3333 * 0.8625 * 0.06479891,
		tier: 'C',
		how: 'The traveller Fryer’s figures of 1673 for the pagoda of Fort St George: 53⅓ grains at 8⅝ parts of gold in ten, 46 grains of fine gold (2.981 g, derived). The mint’s own table of 1692 gives 45.6.',
		cites: [book('love-1913', 504, ['Fryer, writing of Fort St. George', 'of a pagoda was'])],
		source: 'love-1913'
	},
	{
		years: [1692, 1692],
		grams: 52.85 * 0.8625 * 0.06479891,
		tier: 'B',
		how: 'The mint’s table of 15 September 1692: the old Madras pagoda of 2 dwt 4.85 grains at 8⅝ parts of gold in ten, 45.6 grains of fine gold (2.954 g, derived). The new pagoda in Aurangzeb’s name, 46 grains at 9⅞, held 45.4.',
		cites: [book('love-1913', 509, 'Standard Weight and Mintage')],
		source: 'love-1913'
	},
	{
		years: [1693, 1701],
		grams: 52.85 * 0.8625 * 0.06479891,
		tier: 'C',
		how: 'The mint’s standard of 1692 for the old Madras pagoda, 45.6 grains of fine gold (2.954 g, derived), held to 1701, when the Madras council still took that pagoda as its standard and had others of equal weight and fineness recoined into it.',
		cites: [
			book('love-1913', 509, 'Standard Weight and Mintage'),
			book('love-1913', 510, 'a great Scarcity of Madrass Pagodas')
		],
		source: 'love-1913'
	},
	{
		years: [1702, 1740],
		grams: 52.85 * 0.8625 * 0.06479891,
		low: 42.048 * 0.06479891,
		high: 52.85 * 0.8625 * 0.06479891,
		tier: 'D',
		how: 'The mint’s standard of 1692, 45.6 grains of fine gold (2.954 g, derived), carried on to the star pagoda of 1741. The range runs down to the star pagoda’s later 42.048 grains; when the gold was cut is not known.',
		cites: [
			book('love-1913', 509, 'Standard Weight and Mintage'),
			CHALMERS(343, 'the star pagoda contains of fine gold')
		],
		source: 'love-1913'
	},
	{
		years: [1741, 1799],
		grams: 42.048 * 0.06479891,
		tier: 'D',
		how: 'The star pagoda, declared the standard pagoda of Madras on 9 April 1741, taken at its later legal 42.048 grains of fine gold (2.725 g, derived). No assay of these years has been found; surviving coins of about 1740–1807 weigh 3.36 to 3.43 g, so the weight at least did not change much.',
		cites: [
			CHALMERS(343, 'the star pagoda contains of fine gold'),
			doc('noble-star-pagoda', [
				'declared the standard pagoda of Madras 9th April 1741',
				'(3.43 grams)'
			])
		],
		source: 'chalmers-1893'
	},
	{
		years: [1800, 1805],
		grams: 42.048 * 0.06479891,
		tier: 'C',
		how: 'The star pagoda’s legal 42.048 grains of fine gold (2.725 g, derived), which Chalmers gives for Madras “prior to 1818”, carried back to 1800, when he says the pagoda was familiar throughout the Indian currency area and New South Wales proclaimed it legal tender.',
		cites: [
			CHALMERS(342, [
				'In Madras prior to 1818 the standard coin was the',
				'Even in ]Sew South Wales, in 1800, the pagoda was proclaimed a legal tender.'
			])
		],
		source: 'chalmers-1893'
	},
	{
		years: [1806, 1817],
		grams: 42.048 * 0.06479891,
		tier: 'B',
		how: 'The star pagoda of the Fort St George mint, Madras’s standard coin before 1818, held 42.048 grains of fine gold by law (2.725 g, derived), the figure of the Court of Directors’ review of 1806. Thurston could find no record of its first issue; its content before 1806 is not given.',
		cites: [
			CHALMERS(342, 'In Madras prior to 1818 the standard coin was the'),
			CHALMERS(343, 'the star pagoda contains of fine gold')
		],
		source: 'chalmers-1893'
	}
];
/**
 * The guilder of Demerara, Essequibo and Berbice (R-097, 2026-12-17), in guilders to the pound
 * sterling from the exchanges Chalmers gives, chapter IX (fractions read from the page images). The years
 * he leaves out (R-136, 2026-12-28) come from Martin and the colony's newspaper; those still without a rate
 * lie between the rates on either side, at their geometric mean (D).
 */
const guilder = (
	years: [Year, Year],
	value: number,
	tier: Tier,
	how: string,
	cites: Citation | Citation[],
	range?: [number, number],
	source = 'chalmers-1893'
): AncientAnchor => ({
	year: (years[0] + years[1]) / 2,
	span: (years[1] - years[0]) / 2,
	value,
	...(range ? { low: range[0], high: range[1] } : {}),
	tier,
	source,
	note: `${years[0] === years[1] ? years[0] : `${years[0]}–${years[1]}`}: ${how}, ${value} guilders to the pound sterling. ${[
		cites
	]
		.flat()
		.map((cite) => citeText(checkedOne(`ANCIENT X-GYG ${years.join('–')}`, cite)))
		.join(' ')}`
});
const GUIANA_1829 = CHALMERS(133, [
	'which had not been higher than',
	'had risen still higher, to 15, in 1831',
	'the exchange rose to 18 guilders per pound, as against the eighteenth century'
]);
const GUIANA_1808 = CHALMERS(
	129,
	'as the exchange for Government Bills has lately been as high as 15 guilders'
);
const GUIANA_1816 = CHALMERS(126, '12 guilders per £. sterling');
const GUIANA_1825 = CHALMERS(131, [
	'The exchange for several years has generally continued between',
	'the medium being therefore 14'
]);
const GUIANA_1838 = CHALMERS(134, 'or FL 2,176,129 at the current rate of exchange');
const GUIANA_FEB_1813 = demerary1813(
	'6 February 1813',
	'18130206',
	'at the rate of Thirteen Guilders to the Pound Sterling'
);
const GUIANA_MAR_1813 = demerary1813(
	'6 March 1813',
	'18130306',
	'in payment of Taxes, at the rate of f 12 10 to the pound sterling, until further notice'
);
const GUIANA_1834 = martin1834('133–134', [
	'for many years it has been at 14 f. per £. except for the year 1832, and part of 31 and 33, when it ranged as high as 16.10 f. per £.',
	'it is now at 14 f. per £.'
]);
const GUIANA_1836 = martinGuiana1839(
	'It is now (December 31, 1836,) at 13:15 guilders to the pound sterling.'
);
const GUIANA_1812 = demerary1813(
	'25 February 1812',
	'18120225',
	'The Course of Exchange, of 4 s 8 d. the Spanish Dollar brought into Demerary Currency, at f 3 the Dollar.'
);
const GUIANA_APR_1813 = demerary1813(
	'20 April 1813',
	'18130420',
	'1,200 Pounds Sterling, at f 12 - 10'
);
const GUIANA_1815 = dalton1855(
	327,
	'Colony agents in London, 800l. Exchange, 12 guilders to the 1l. each'
);
const GUIANA_LOW_13 = CHALMERS(135, 'by 1838 the exchange was up to');
const GUIANA_GUILDER: AncientAnchor[] = [
	guilder(
		[1796, 1807],
		12,
		'D',
		'the eighteenth-century par of 12, at which the Portuguese joe passed for 22 guilders',
		GUIANA_1829
	),
	guilder(
		[1808, 1808],
		15,
		'D',
		'the exchange on government bills, “lately … as high as 15 guilders”',
		GUIANA_1808
	),
	guilder(
		[1809, 1811],
		13.9,
		'D',
		'an estimate, no rate was found: between 15 in 1808 and 12.86 in 1812 (their geometric mean, derived)',
		[GUIANA_1808, GUIANA_1812],
		[12.86, 15]
	),
	guilder(
		[1812, 1812],
		12.86,
		'D',
		'from an almanac’s table that reckons the Spanish dollar at 3 guilders and at 4s 8d sterling (240 ÷ 56 × 3, derived); a reckoning, not a market rate',
		GUIANA_1812,
		[12.86, 13],
		'demerary-gazette'
	),
	guilder(
		[1813, 1813],
		12.5,
		'C',
		'the rate at which the colony took bills on London for taxes from 6 March, 12 guilders 10 stivers; from 6 February it had been 13. Money was sent to London at the same 12½ in April',
		[GUIANA_MAR_1813, GUIANA_FEB_1813, GUIANA_APR_1813],
		[12.5, 13],
		'demerary-gazette'
	),
	guilder(
		[1814, 1814],
		12.25,
		'D',
		'no rate was found: between 12½ in 1813 and 12 in 1815 (their geometric mean, derived)',
		[GUIANA_MAR_1813, GUIANA_1815],
		[12, 12.5]
	),
	guilder(
		[1815, 1815],
		12,
		'C',
		'the rate at which the colony reckoned its London agents’ pay for the year, equal to the old par; not a market rate',
		GUIANA_1815,
		undefined,
		'dalton-1855'
	),
	guilder([1816, 1816], 12, 'C', 'Berbice’s paper guilders, reported in 1816 at par', GUIANA_1816),
	guilder(
		[1817, 1820],
		13,
		'D',
		'an estimate, no rate was found: between 12 in 1816 and 14 in the early 1820s (their geometric mean, derived)',
		[GUIANA_1816, GUIANA_1825],
		[12, 14]
	),
	guilder(
		[1821, 1824],
		14,
		'D',
		'the governor wrote in 1825 that the exchange had kept near this “for several years”; how many is not said',
		GUIANA_1825,
		[13.75, 14.25]
	),
	guilder(
		[1825, 1825],
		14,
		'C',
		'the exchange of several years, whose medium of 14 stivers to the shilling the Proclamation of 8 September 1825 adopted',
		CHALMERS(131, ['the medium being therefore 14', 'British shilling at 14 stivers'])
	),
	guilder([1826, 1827], 14.25, 'D', 'not higher than 14¼', GUIANA_1829),
	guilder(
		[1828, 1828],
		14.44,
		'D',
		'no rate was found: between those of 1826–27 and 1829 (their geometric mean, derived). Martin has 14 “for many years”',
		[GUIANA_1829, GUIANA_1834],
		[14, 14.75]
	),
	guilder(
		[1829, 1829],
		14.625,
		'C',
		'between 14½ and 14¾ (the midpoint)',
		GUIANA_1829,
		[14.5, 14.75]
	),
	guilder(
		[1830, 1830],
		14.81,
		'D',
		'no rate was found: between those of 1829 and 1831 (their geometric mean, derived). Martin has 14 “for many years”',
		[GUIANA_1829, GUIANA_1834],
		[14, 15]
	),
	guilder(
		[1831, 1831],
		15,
		'C',
		'the exchange in 1831',
		CHALMERS(132, 'at the current exchange of 15 guilders per pound')
	),
	guilder(
		[1832, 1832],
		16.5,
		'D',
		'the highest exchange Martin gives for 1831–33, 16 guilders 10 stivers, so the average was probably lower; Chalmers has 15 in 1831 and 18 by 1833',
		[GUIANA_1834, GUIANA_1829],
		[15, 18],
		'martin-1834'
	),
	guilder(
		[1833, 1833],
		18,
		'D',
		'the exchange two years after 1831, by Chalmers. Martin, writing at the time, has it no higher than 16 guilders 10 stivers',
		[GUIANA_1829, GUIANA_1834],
		[16.5, 18]
	),
	guilder(
		[1834, 1834],
		14,
		'C',
		'the exchange as Martin was writing, back to that of most years',
		GUIANA_1834,
		undefined,
		'martin-1834'
	),
	guilder(
		[1835, 1835],
		13.5,
		'D',
		'an estimate: between 14 in 1834 and the low of 13 that Chalmers gives after 1833 (their geometric mean, derived). The low came with the compensation paid on the abolition of slavery, which began in August 1835',
		[GUIANA_1834, GUIANA_LOW_13],
		[13, 14]
	),
	guilder(
		[1836, 1836],
		13.75,
		'C',
		'the exchange on 31 December, 13 guilders 15 stivers; Martin says that private bills vary from 13 to 16',
		GUIANA_1836,
		undefined,
		'martin-1839'
	),
	guilder(
		[1837, 1837],
		14.12,
		'D',
		'no rate was found: between 13¾ at the end of 1836 and 14½ in 1838 (their geometric mean, derived)',
		[GUIANA_1836, GUIANA_1838],
		[13.75, 14.5]
	),
	guilder(
		[1838, 1839],
		14.5,
		'C',
		'the exchange by 1838, and the rate at which the colony’s London stock was valued against its paper in 1839 (£150,077 = 2,176,129 guilders)',
		GUIANA_1838
	)
];
/**
 * The Gold Coast's ackie of gold dust (R-097, 2026-12-17), in ackies to the pound sterling: 1/16 of an ounce of
 * gold dust, which passed at £3 12s (4s 6d the ackie), legal tender at that rate from 1880 to 1889. Bowditch's
 * earlier £4 the ounce (5s the ackie) is the only figure before 1821.
 */
const ACKIE = (
	y0: Year,
	y1: Year,
	value: number,
	tier: Tier,
	how: string,
	cite: Citation
): AncientAnchor => ({
	year: (y0 + y1) / 2,
	span: (y1 - y0) / 2,
	value,
	tier,
	source: 'chalmers-1893',
	note: `${y0 === y1 ? y0 : `${y0}–${y1}`}: ${how}, ${Math.round(value * 1000) / 1000} ackies to the pound sterling. ${citeText(checkedOne(`ANCIENT X-GHA ${y0}–${y1}`, cite))}`
});
const GOLD_COAST_ACKIE: AncientAnchor[] = [
	ACKIE(
		1817,
		1820,
		4,
		'D',
		'gold at £4 the ounce, 5s the ackie, in the glossary of Bowditch’s Mission to Ashanti (1819), as Chalmers gives it',
		CHALMERS(212, ['make the price of gold 41. per ounce (i.e., 5s. per "ackie"'])
	),
	ACKIE(
		1821,
		1879,
		40 / 9,
		'C',
		'gold dust at its customary £3 12s the ounce, 4s 6d the ackie',
		CHALMERS(212, [
			'The general rate at which rock gold and gold dust passed current was 3 /. 12 s. per ounce',
			'sixteen "ackies" (4 s. 6d. each)'
		])
	),
	ACKIE(
		1880,
		1888,
		40 / 9,
		'B',
		'gold dust legal tender at £3 12s the ounce under the Demonetisation Ordinance, No. 2 of 1880, until its demonetisation on 12 April 1889',
		CHALMERS(214, ['Gold dust and nuggets, at per oz.', 'No. 2 of 1880'])
	)
];
const CAPE_ISSUE = CHALMERS(230, [
	'It was in 1782, during the war, that Governor Joachim Van Plettenberg issued the first',
	'a money of account, equal to 8 skillings or 48 stivers'
]);
const CAPE_STAGES = CHALMERS(
	234,
	'the successive stages of the depreciation in sterling value of the paper rix-dollar from 1806 onwards, as shown by the exchanges'
);
const CAPE_1825 = CHALMERS(235, [
	'It had received a sterling rating at which it was readily exchangeable into sterling bills',
	'would not be paid or exchanged after 31st March 1841'
]);
const CAPE_RIXDOLLAR: AncientAnchor[] = [
	rixdollar(
		[1782, 1794],
		4,
		'D',
		'the paper rix-dollar at its par of 4s, at which it passed in 1795',
		[CAPE_ISSUE]
	),
	rixdollar(
		[1795, 1796],
		4,
		'C',
		'at par, 4s, “the value at which they passed in circulation” when the British took the colony',
		[CHALMERS(231, 'at 4 s. the rix-dollar, the value at which they passed in circulation')]
	),
	rixdollar(
		[1797, 1805],
		3,
		'D',
		'at 20 to 30 per cent below the par of 4s after the British issues of 1797 (3s taken)',
		[
			CHALMERS(
				231,
				'which depreciated the paper rix-dollar from the par of 1795 to from 20 to 30 per cent, discount'
			)
		]
	),
	rixdollar([1806, 1810], 3.5, 'C', 'at 3s 6d by the exchanges', [CAPE_STAGES]),
	rixdollar([1811, 1815], 2.5, 'C', 'at 2s 6d by the exchanges', [CAPE_STAGES]),
	rixdollar([1816, 1820], 1 + 10 / 12, 'C', 'at 1s 10d by the exchanges', [CAPE_STAGES]),
	rixdollar([1821, 1825], 1.5, 'C', 'at 1s 6d by the exchanges', [CAPE_STAGES]),
	rixdollar(
		[1826, 1841],
		1.5,
		'B',
		'rated at 1s 6d by the Order in Council of 1825 and exchangeable for sterling bills, until the paper was called in on 31 March 1841',
		[CAPE_1825]
	)
];
const CEYLON_FIXED = [
	CHALMERS(352, [
		'stuivers, 48 of which make one rix-dollar',
		'that standard was taken as the rate of exchange between England and Ceylon'
	]),
	CHALMERS(
		353,
		'up till 1805, the fixed exchange at which the Colonial Government sold their bills'
	)
];
const CODRINGTON = (page: number, quote: string | string[]) => book('codrington-1924', page, quote);
const CODRINGTON_TABLE = CODRINGTON(145, 'Value of rix-dollar calculated on that of various coins');
/** Codrington's value of the Dutch rix-dollar in pence (first column of his table), with its range. */
const dutchRixdollar = (
	year: Year,
	pence: number,
	how: string,
	range?: [number, number]
): AncientAnchor => ({
	...rixdollar([year, year], pence / 12, 'C', `${how}, ${pence}d by Codrington’s reckoning`, [
		CODRINGTON_TABLE
	]),
	...(range ? { low: 240 / range[1], high: 240 / range[0] } : {}),
	source: 'codrington-1924'
});
const CEYLON_RIXDOLLAR: AncientAnchor[] = [
	{
		...rixdollar(
			[1785, 1786],
			42.2 / 12,
			'C',
			'the Spanish dollar at 63 Indian stuivers (1784), 42.2d by Codrington’s reckoning',
			[CODRINGTON_TABLE]
		),
		source: 'codrington-1924'
	},
	dutchRixdollar(1787, 31.0, 'the Ceylon rupee of 1787, of 127.09 grains fine, at 30 stuivers'),
	dutchRixdollar(1788, 31.5, 'the Spanish dollar at 84 to 85 Indian stuivers', [31.3, 31.7]),
	dutchRixdollar(
		1791,
		27.2,
		'the Spanish dollar at 96 to 99 Indian stuivers in copper',
		[26.8, 27.7]
	),
	dutchRixdollar(1792, 27.4, 'the ducatoon at its usual 50 per cent premium, 120 Indian stuivers'),
	dutchRixdollar(1793, 28.5, 'the ducatoon sold for 114 to 117 Indian stuivers', [28.1, 28.9]),
	dutchRixdollar(1795, 27.4, 'the ducatoon at its 50 per cent premium'),
	dutchRixdollar(
		1796,
		22.0,
		'at the end of Dutch rule, the ducatoon at 150 and the Spanish dollar at 120 Indian stuivers',
		[21.9, 22.0]
	),
	{
		...rixdollar(
			[1800, 1800],
			20 / 9.375,
			'C',
			'the currency notes of March 1800, at 3¾ rix-dollars to the star pagoda of 8 shillings',
			[CODRINGTON(147, 'rix-dollars went to the pound sterling')]
		),
		source: 'codrington-1924'
	},
	rixdollar(
		[1801, 1805],
		20 / 9.375,
		'C',
		'the fixed exchange of 9⅜ rix-dollars (112½ fanams) to the pound at which the government sold its bills, from Madras’s 2½ star pagodas',
		CEYLON_FIXED
	),
	rixdollar(
		[1812, 1812],
		1.75,
		'C',
		'the rate of issue fixed at 1s 9d by the Proclamation of 10 March 1812',
		[
			CHALMERS(
				354,
				'By Proclamation of 10th March 1812, the sterling rate of issue of the rix-dollar was fixed at'
			)
		]
	),
	rixdollar([1813, 1813], 1 + 4 / 36, 'D', 'the exchange at the end of 1813, 1s 1⅓d', [
		CHALMERS(354, 'end of 1813 the exchange had fallen to')
	]),
	rixdollar(
		[1825, 1825],
		4 / 3,
		'C',
		'about 15 rix-dollars to the pound on the sale of Treasury bills on London',
		[
			CHALMERS(
				355,
				'the price realised on the sale of Treasury Bills on London was about 15 rix-dollars per £., or 1 s. 4 d. per rix-dollar at this time'
			)
		]
	),
	rixdollar(
		[1826, 1828],
		1.5,
		'B',
		'fixed at 1s 6d when sterling denominations were introduced in 1825',
		[CHALMERS(355, 'the value of the silver and paper rix-dollar was fixed at 1 s. 6 d.')]
	)
];
/**
 * New England's pounds (R-024, 2026-12-14; R-136, 2026-12-28). In coin they are the lawful money rated at
 * 6 shillings to the Spanish dollar (Chalmers p. 9, quoting Robert Morris): 133⅓ to £100 sterling, as
 * Bullock says of 1702 (p. 39), so 111.358 × 100 ÷ 133⅓ g of silver (derived). In paper, 1703–1764, they
 * follow the price of silver in their bills (new-england.ts), and in 1777–80 the states' scales of
 * depreciation (state-scales.ts).
 */
const STERLING_SILVER = 111.3581;
const NE_RATE = (rate: number) => (STERLING_SILVER * 100) / rate;
const LAWFUL = NE_RATE(400 / 3);
const BULLOCK_NE = BULLOCK(39, [
	'In New England sterling exchange was 133 in 1702, a rate corresponding exactly to the rating of the dollar at 6s.',
	'it rose to 150, and had reached 550 by the year 1740.'
]);
const SIX_SHILLINGS = CHALMERS(
	9,
	'In Virginia and the four Eastern States this 6s. rating persisted until the coinage of the United States began'
);
/** Lawful money in coin. */
const LAWFUL_HOW =
	'Lawful money at 6 shillings to the Spanish dollar, 133⅓ to £100 sterling: 83.5 g of silver to the pound (derived).';
/** Before the war's paper. */
const lawful = (from: number, how: string, cites: Citation[], source: string): Standard => ({
	years: [from, 1776],
	grams: LAWFUL,
	tier: 'C',
	how: `${LAWFUL_HOW} ${how}`,
	cites: [...cites, SIX_SHILLINGS],
	source
});
/** After a paper money. */
const lawfulAgain = (
	years: [number, number] = [1781, 1793],
	cites: Citation[] = [],
	how = 'The scales for the war’s paper run on into 1781, but coin is taken from that year (an inference).'
): Standard => ({
	years,
	grams: LAWFUL,
	tier: 'C',
	how: `${LAWFUL_HOW} ${how} The jump from the year before is a change of money, from paper to coin, not a recovery.`,
	cites: [...cites, SIX_SHILLINGS],
	source: 'chalmers-1893'
});
/** A colony's standards with its state's paper of 1777–80 between them. */
const newEngland = (id: string, standards: Standard[]): AncientAnchor[] =>
	[...anchorsOf(standards), ...wartimeAnchors(id)].sort((a, b) => a.year - b.year);
const MASSACHUSETTS_STANDARDS: Standard[] = [
	{
		years: [1652, 1671],
		grams: STERLING_SILVER * 0.775,
		tier: 'C',
		how: 'Pine-tree shillings 22.5% lighter than sterling: 86.3 g of silver to the pound (derived).',
		cites: [
			doc('enwiki-massachusetts-pound', 'were smaller than the equivalent sterling coins by 22.5%.')
		],
		source: 'wiki-colonial-pounds'
	},
	{
		years: [1672, 1702],
		grams: LAWFUL,
		tier: 'C',
		how: 'The Spanish dollar rated at 6 shillings, 133⅓ to £100 sterling: 83.5 g of silver to the pound (derived).',
		cites: [CHALMERS(12, 'In 1672 the rating was 6s. in New England and New York'), BULLOCK_NE],
		source: 'chalmers-1893'
	},
	...MASSACHUSETTS_PAPER,
	lawful(
		1750,
		'Massachusetts redeemed its paper in 1749 at 7½ shillings to one of silver (Bullock p. 41).',
		[BULLOCK(41, 'shillings of paper for one shilling of specie.')],
		'bullock-1900'
	),
	lawfulAgain()
];
const CONNECTICUT_STANDARDS: Standard[] = [
	...CONNECTICUT_PAPER,
	lawful(
		1755,
		'Accounts began to be kept in it about 1755, and the colony ordered it for all of them from November 1756. The act of March 1755 took old tenor at 51s for 6s, or 8½ to 1.',
		[
			BRONSON(
				74,
				'In the beginning of 1755, or a little earlier, accounts began to be kept in “lawful money.”'
			),
			BRONSON(
				73,
				'old tenor at fifty-one shillings, for six shillings [a Spanish dollar] lawful money'
			)
		],
		'bronson-1865'
	),
	lawfulAgain()
];
const RHODE_ISLAND_STANDARDS: Standard[] = [
	...RHODE_ISLAND_PAPER,
	lawful(
		1763,
		'Rhode Island’s lawful money replaced old and new tenor in 1763 (Wikipedia). The colony’s table for its courts still has the old bills that year, at £7 to the dollar.',
		[
			doc('enwiki-rhode-island-pound', 'Both Old and New Tenor notes were replaced in 1763 by'),
			RHODE_ISLAND_TABLE
		],
		'wiki-colonial-pounds'
	),
	lawfulAgain([1781, 1785]),
	...RHODE_ISLAND_1786,
	lawfulAgain([1790, 1793], [], 'The paper of 1786 was no longer legal tender from September 1789.')
];
const NEW_HAMPSHIRE_STANDARDS: Standard[] = [
	...NEW_HAMPSHIRE_PAPER,
	lawful(
		1765,
		'Belknap’s table has the dollar back at 6s from 1765 to 1776.',
		[BELKNAP],
		'belknap-1813'
	),
	lawfulAgain([1781, 1793], [BELKNAP_SCALE], 'Belknap has the dollar at 6s from 1781 to 1791.')
];

/**
 * Egypt's gold from Saladin to Barsbay (R-024, 2026-12-14), from Bacharach (1973): from 1171 the dinar
 * was struck at any weight, "almost all" of "a very high degree of fineness", and traded by weight,
 * rates being "announced as if each coin weighed one mithqal" of 4.25 g. The gold is taken as pure:
 * C. From 1399 the ducat circulated beside it, at about 90% of the mithqal.
 */
const MITHQAL_STANDARDS: Standard[] = [
	{
		years: [1171, 1424],
		grams: 4.25,
		tier: 'C',
		how: 'The mithqal of 4.25 g of gold, the weight Egyptian rates assumed for each dinar from Saladin to Barsbay; the dinars themselves varied in weight and were nearly pure gold (taken as pure).',
		cites: [
			book('bacharach-1973', 84, [
				'The traditional Muslim coin was the dinar with a canonical weight standard, the mithqal, of 4.25 grams.',
				'this traditional weight standard for individual dinars was dropped and stamped pieces of coined gold of varying weight were issued.',
				'had a very high degree of fineness.'
			]),
			book(
				'bacharach-1973',
				85,
				'it had to be traded by weight, and exchange rates were announced as if each coin weighed one mithqal.'
			)
		],
		source: 'bacharach-1973'
	}
];

/**
 * The Mamluk ashrafi (R-024, 2026-12-14), from Bacharach (1973): first called for by Barsbay on
 * 27 December 1425, "about 3.41 grams and of almost pure gold"; Qaytbay's (1468–1496) 3.37 g; then
 * lowered "until the ashrafi became a 'yellowed copper coin'" (D after 1496, at most Qaytbay's).
 * Fragner ("Ašrafī") dates the first ashrafi to 810/1407–08 at about 3.45 g; Bacharach, from the
 * chronicles, puts the first issue in 1425, as Wikipedia ("Mamluk Sultanate") does.
 */
const MAMLUK_ASHRAFI_CITE = FRAGNER(797, [
	'a gold coin first minted in Mamluk Egypt in 810/1407-08',
	'The original coin weighed about 3.45 gm and corresponded in standard and fineness to the Venetian ducat (zecchino) or Florentine fiorino.'
]);
const MAMLUK_STANDARDS: Standard[] = [
	{
		years: [1425, 1467],
		grams: 3.41,
		high: 3.45 * 0.9947,
		tier: 'C',
		how: 'Barsbay’s ashrafi of about 3.41 g, almost pure gold, by numismatic evidence (Bacharach). Fragner gives about 3.45 g on the ducat’s standard, 3.43 g of gold (derived), the high end.',
		cites: [
			book('bacharach-1973', 88, [
				'on 15 Safar 829/27 December 1425 called a meeting of the leading',
				'was about 3.41 grams and of almost pure gold.'
			]),
			MAMLUK_ASHRAFI_CITE
		],
		source: 'bacharach-1973'
	},
	{
		years: [1468, 1496],
		grams: 3.37,
		tier: 'C',
		how: 'Qaytbay’s ashrafi, 3.37 g on average (Bacharach’s Table II), almost pure gold.',
		cites: [book('bacharach-1973', 91, 'Qayitbay 3.37')],
		source: 'bacharach-1973'
	},
	{
		years: [1497, 1517],
		grams: 3.37,
		tier: 'D',
		how: 'The last sultans lowered the ashrafi’s weight and fineness; Qaytbay’s 3.37 g is the most it held, until the Ottoman conquest.',
		cites: [
			book(
				'bacharach-1973',
				90,
				'The last Mamluk sultans continued to lower the weight and degree of fineness until the ashrafi became a'
			),
			doc('enwiki-mamluk-sultanate', 'was conquered by the Ottoman Empire in 1517.')
		],
		source: 'bacharach-1973'
	}
];
const POOLE = (quote: string | string[]) => doc('poole-1887', quote);
/** Fifty ʿabbāsī of 200 dinars to the tūmān, worth £3 6s 8d in the 1670s. */
const FRYER_TUMAN = doc('fryer-1698', 'their thomand is valued at Three Pounds and a Noble');
/**
 * The tūmān in silver, 1629–1767 (R-174, 2027-01-02): 50 ʿabbāsī of 200 dinars, at the weights Hanway
 * gives for each shah, which Poole set beside the British Museum's coins. Checks: Fryer's £3 6s 8d in
 * the 1670s is 371 g at the English standard, against 369 g here; and the gold of 1718 at about 15 to 1
 * is 290 g, between Husayn's two weights. The coins weren't assayed: the silver is counted as pure, D,
 * except where Fryer's rate agrees, C. Nothing is known for 1553–1628: Poole calls the earliest silver
 * "as yet an enigma".
 */
const abbasi = (
	years: [Year, Year],
	grains: number,
	tier: Tier,
	how: string,
	cites: Citation[]
): Standard => ({
	years,
	grams: 50 * grains * GRAIN,
	tier,
	how: `${how} Fifty of them, 10,000 dinars, made a tūmān: ${Math.round(50 * grains * GRAIN)} g of silver (derived, the silver taken as pure).`,
	cites,
	source: 'poole-1887'
});
/**
 * The first Qajars, by Album's standards of the silver coinage in nokhod to the tūmān (R-174). He dates
 * them by the Muslim year: 600 to AH 1204 (1789–90), 528 to 1211 (1796–97), 480 to 1213 (1798–99), 432 to 1232 (1816–17), 384 to 1240 (1824–25).
 */
const ALBUM_QAJAR = (page: number, quote: string | string[]) => book('album-2011', page, quote);
const qajar = (
	years: [Year, Year],
	nokhod: number,
	how: string,
	cites: Citation[],
	tier: Tier = 'C'
): Standard => ({
	years,
	grams: nokhod * 0.192,
	tier,
	how: `${how} At 0.192 g to the nokhod that is ${(nokhod * 0.192).toFixed(1)} g of silver to the tūmān (derived, the silver taken as pure).`,
	cites: [
		...cites,
		ALBUM_QAJAR(275, 'about 0.192g according to the present canonical mithqal of 4.61g')
	],
	source: 'album-2011'
});
const QAJAR_SILVER: Standard[] = [
	// 1787–96 must be in silver too: a gold point and a silver one are never joined.
	qajar(
		[1787, 1789],
		600,
		'The tūmān was probably revalued to 600 nokhod of silver in these years. Album calls this likely “at the present state of research”.',
		[
			ALBUM_QAJAR(292, [
				'at the present state of research',
				'From 1201-1204, the toman was revalued to 600 nokhod'
			])
		],
		'D'
	),
	qajar(
		[1790, 1796],
		528,
		'The tūmān was probably reduced to 528 nokhod of silver, eight of the new riyals. Album calls this likely “at the present state of research”.',
		[
			ALBUM_QAJAR(292, [
				'at the present state of research',
				'From 1204-1211, the toman was reduced to 528 nokhod'
			])
		],
		'D'
	),
	qajar(
		[1797, 1798],
		480,
		'The last coins of Agha Muhammad Khan and the first of Fath-ʿAli Shah were struck at 480 nokhod to the tūmān.',
		[ALBUM_QAJAR(292, 'with the toman reduced to 480 nokhod')]
	),
	qajar(
		[1799, 1816],
		432,
		'Fath-ʿAli Shah’s silver was struck at 432 nokhod to the tūmān. His gold tūmān fell from 6.14 g to 4.61 g in the same years: worth about 15% more than the silver at first and 14% less by the end, at 15½ to 1.',
		[
			ALBUM_QAJAR(293, [
				'to standard of 432 nokhod for the toman (1 riyal = 10.36g), used 1213-1218',
				'standard of 432 nokhod, used 1222-1232'
			])
		]
	),
	qajar(
		[1817, 1824],
		384,
		'Fath-ʿAli Shah’s silver was struck at 384 nokhod to the tūmān, and his gold tūmān at 4.61 g, the same value within about 5%.',
		[
			ALBUM_QAJAR(
				293,
				'standard reduced to 384 nokhod for the toman (1 riyal = 9.21g), used 1232-1240'
			)
		]
	)
];
const TUMAN_SILVER: Standard[] = [
	abbasi(
		[1629, 1641],
		120,
		'D',
		'Shah Safi’s ʿabbāsī should weigh 120 grains, by Hanway’s tables.',
		[POOLE('Id. Safi .... 120'), wiki('Safi of Persia', 'ruling from 1629 to 1642')]
	),
	abbasi(
		[1642, 1694],
		114,
		'C',
		'The ʿabbāsī of ʿAbbās II and Sulaymān was struck to a standard of 114 grains. An English traveller of the 1670s valued the tūmān at £3 6s 8d, which is the same silver within 1%.',
		[
			POOLE('28-5, 85-5, 114, 285, and 570 grs'),
			FRYER_TUMAN,
			wiki('Abbas II of Persia', 'ruling from 1642 to 1666')
		]
	),
	{
		...abbasi(
			[1695, 1717],
			99,
			'D',
			'Sultan Husayn’s ʿabbāsī fell from the old 114 grains to 84, in which year isn’t recorded; halfway between is used.',
			[POOLE(['28-5, 85-5, 114, 285, and 570 grs', 'Id. Husain .... 84'])]
		),
		low: 50 * 84 * GRAIN,
		high: 50 * 114 * GRAIN
	},
	abbasi(
		[1719, 1722],
		84,
		'D',
		'Sultan Husayn’s later ʿabbāsī weighed 84 grains, by Hanway’s tables.',
		[POOLE('Id. Husain .... 84')]
	),
	abbasi(
		[1743, 1750],
		72,
		'D',
		'Nader Shah’s ʿabbāsī weighed 72 grains when Hanway was in Persia, and his successors to 1750 kept to it.',
		[
			POOLE(['The period referred to is the reign of Nadir Shah', 'to 72 grains']),
			wiki('Jonas Hanway', 'Leaving St Petersburg on 10 September 1743')
		]
	),
	abbasi(
		[1751, 1767],
		72,
		'E',
		'Karim Khan began with Nader Shah’s rupee and ʿabbāsī and later changed them, in which year isn’t recorded; Nader’s 72 grains are carried on.',
		[POOLE('but Kerim Khan after a time issued the')]
	),
	...QAJAR_SILVER
];

const TUMAN_STANDARDS: Standard[] = [
	{
		years: [1552, 1552],
		grams: 3.52 * 50,
		tier: 'D',
		how: 'An ašrafī of 3.52 g worth about 200 dinars: 50 to the tūmān of 10,000 dinars, 176 g of gold (derived, the gold taken as fine).',
		cites: [
			FRAGNER(
				797,
				'Under the Safavid Shah Esmāʿīl I (907-30/1501-24) ašrafī coins of 3.52 gm were minted'
			),
			FRAGNER(798, 'in 1552 an ašrafī was worth about 200 dinars')
		],
		source: 'fragner-1987'
	},
	{
		years: [1718, 1718],
		grams: (3.498 * 10000) / 1800,
		tier: 'C',
		how: 'An ašrafī of 3.498 g worth 1,800 dinars: 19.43 g of gold to the tūmān of 10,000 dinars (derived, the gold taken as fine).',
		cites: [FRAGNER(798, ['the coin of 1718 (3.498 gm, 54 grains)', 'in 1718, 1,800 dinars.'])],
		source: 'fragner-1987'
	},
	{
		years: [1768, 1785],
		grams: 11.016,
		tier: 'C',
		how: 'The mohr-e ašrafī of 11.016 g valued at 10,000 dinars, equal to the tūmān (the gold taken as fine).',
		cites: [
			FRAGNER(
				798,
				'In 1768 the mohr ašrafī of 11.016 gm was valued at 10,000 silver dinars and thus was made equivalent to a tūmān.'
			)
		],
		source: 'fragner-1987'
	},
	{
		years: [1786, 1786],
		grams: 9.72,
		tier: 'C',
		how: 'From 1786 a gold coin of 2.915 g at 3,000 dinars, a standard of 9.72 g for the tūmān (the gold taken as fine).',
		cites: [
			FRAGNER(798, [
				'from 1786 a shift is found to an issue of 2.915 gm (45 grains) valued at 3,000 dinars',
				'this coin reflected a standard of 9.72 gm (150 grains) for a gold tūmān.'
			])
		],
		source: 'fragner-1987'
	}
];
const DUCAT = (quote: string | string[]) => doc('enwiki-ducat', quote);
const HUNGARY_GOLD_STANDARDS: Standard[] = [
	{
		years: [1325, 1525],
		grams: 3.5 * 0.986,
		tier: 'D',
		how: 'Florence’s florin of 3.5 g at 98.6% gold, 3.45 g of gold (derived): the Hungarian coin was named after it and Louis I kept its purity; its weight is taken as Florence’s.',
		cites: [
			doc(
				'enwiki-hungarian-forint',
				'In Hungary, the florentinus (later forint), also a gold-based currency, was used from 1325 under Charles Robert'
			),
			DUCAT([
				'both of 3.5 grams of 98.6% fine gold',
				"Charles I of Hungary began a gold coinage exploiting ores of Aba's ancient gold mines.",
				'but he maintained the purity of the gold.'
			])
		],
		source: 'wiki-ducat'
	},
	{
		years: [1526, 1753],
		grams: 3.53133 * 0.986,
		tier: 'C',
		how: 'The Hungarian ducat of 3.53133 g at 98.6% gold, 3.48 g of gold (derived), struck from 1526.',
		cites: [
			DUCAT([
				'brought this system to Hungary in 1526, when he inherited its throne.',
				'Hungary continued to strike ducats with 3.53133 grams of 98.6% fine gold.'
			])
		],
		source: 'wiki-ducat'
	}
];
const FATIMID = (quote: string | string[]) => doc('enwiki-fatimid-coinage', quote);
const FATIMID_STANDARDS: Standard[] = [
	{
		years: [910, 1171],
		grams: 4.25,
		tier: 'D',
		how: 'A dinar of one mithqal, 4.25 g, taken as fine gold: the Fatimids’ dinars were known for their purity, often 100% after al-Amir’s reform, though some studies dispute it and the Levant’s dinars were often lighter.',
		cites: [
			wiki('Gold dinar', 'The weight of the dinar is 1 mithqal (4.25 grams'),
			FATIMID([
				'Early Fatimid gold dinar of al-Mahdi, struck at Kairouan in 910 or 911.',
				'the fineness of Fatimid gold coinage is generally reported to have remained exceptionally high throughout most of their history.',
				'This high standard of fineness is corroborated by some modern studies',
				'which often reached 100% purity.',
				'the full dinar was often of less weight than its Egyptian counterpart.',
				'By the time of the last Fatimid caliph, al-Adid (r. 1160–1171)'
			])
		],
		source: 'wiki-fatimid-coinage'
	}
];
const AKSUM_STANDARDS: Standard[] = [
	aksum(
		[270, 329],
		2.725,
		'Half an aureus, from Endybis',
		'with gold issues at half-aureus around 2.70 grams (more precisely, the theoretical weight may have been 2.725g).'
	),
	aksum([330, 569], 1.7, 'After Constantine’s reform of 324', [
		'weight reform in 324, indicating a conversion before this date or perhaps a few years after, as the Aksumite coinage may not have changed weights immediately.',
		'theoretical weights in Aksumite coins likewise dropping to 1.70 g for the gold coins.'
	]),
	aksum([570, 600], 1.5, 'The issue of Israel', 'The issue of Israel (570-600) weighed 1.5 grams')
];
/** As struck: Tandon's weight for an unworn coin, 7.95 g; the standard of 120 grains to 8 g is the range. */
const KUSHAN_STRUCK = 7.95;
/** Shaka's coins: between Mahi's 7.74 g and Kipunadha's 7.40 g, the nearest coins weighed (derived). */
const KUSHAN_SHAKA = 7.57;
const kushanGold = (quote: string | string[]) => book('bracey-kushan-production', 4, quote);
const SWABI_WEIGHT = book('tandon-swabi-2023', 145, 'Initial Weight 7.951549');
const SWABI_GOLD = book('tandon-swabi-2023', 143, [
	'Swabi 99.383 98.966 97.471',
	'Lemarquand 98.900 98.233 97.320'
]);
const KUSHAN_REIGNS = book(
	'bracey-kushan-2016',
	5,
	'The coins of Kanishka I (127-150 CE), Huvishka (150-190 CE), and Vasudeva (190-230 CE) use a wide variety of types but retain the gold dinar/stater of about 8 g'
);
const KUSHAN_LATE_REIGNS = book(
	'bracey-kushan-2016',
	7,
	'The coinage of Kanishka II (ca. 230-247 CE) and Vasishka (ca. 247-67 CE)'
);
const VASUDEVA_II = book(
	'bracey-kushan-2016',
	13,
	'issued under Vasudeva II, MK569 (267-300 CE), 7.89 g'
);
const KUSHAN_DENSITY = book('bracey-oddy-2010', 4, [
	'the actual gold content will lie somewhere between the value calculated',
	'assuming that only gold and silver are present in the alloy, and a value which is about 3% higher.'
]);
const KUSHAN_LATE_WEIGHTS = book('bracey-kushan-2016', 13, [
	'issued under Mahi (c.300 CE), 7.74 g',
	'issued under Kipunadha (mid 4th century) early in his reign, 7.40 g',
	'issued under Kipunadha (mid-late 4th century) late in his reign, 7.15 g'
]);
const SHAKA = book(
	'oddy-cribb-1998',
	278,
	'The coinage of SHAKA seems to have been struck at three different standards'
);
const KIPUNADHA = book('oddy-cribb-1998', 280, [
	'After SHAKA, the coinage runs naturally into that of KIPUNADA at a fineness of about 48 % fine',
	'fall gradually away to zero.'
]);
const KUSHAN_STANDARDS: Standard[] = [
	{
		years: [95, 126],
		grams: KUSHAN_STRUCK * 0.989,
		low: 120 * GRAIN_G * 0.98,
		high: 8 * 0.994,
		tier: 'C',
		how: 'Vima Kadphises: 98.9% gold by proton activation (98% by density, 99.4% by X-ray fluorescence). The reign began about 113 by Bracey’s dates and about 95 by others. 7.95 g × 98.9%: 7.86 g of gold (derived).',
		cites: [
			SWABI_WEIGHT,
			SWABI_GOLD,
			kushanGold('Wima Kadphises 27 19.1 ± 0.06 98'),
			KUSHAN('He issued gold coins in addition to the existing copper and silver coinage.')
		],
		source: 'tandon-swabi-2023'
	},
	{
		years: [127, 149],
		grams: KUSHAN_STRUCK * 0.982,
		low: 120 * GRAIN_G * 0.98,
		high: 8 * 0.99,
		tier: 'C',
		how: 'Kanishka I: 98.2% gold by proton activation (98% by density, 99.0% by X-ray fluorescence). 7.95 g × 98.2%: 7.81 g of gold (derived).',
		cites: [SWABI_WEIGHT, SWABI_GOLD, kushanGold('Kanishka 19 19.0 ± 0.07 98 23'), KUSHAN_REIGNS],
		source: 'tandon-swabi-2023'
	},
	{
		years: [150, 189],
		grams: KUSHAN_STRUCK * 0.973,
		low: 120 * GRAIN_G * 0.96,
		high: 8 * 0.975,
		tier: 'C',
		how: 'Huvishka: 97.3% gold by proton activation (96% by density, 97.5% by X-ray fluorescence). 7.95 g × 97.3%: 7.74 g of gold (derived).',
		cites: [SWABI_WEIGHT, SWABI_GOLD, kushanGold('Huvishka 38 18.7 ± 0.19 96 40'), KUSHAN_REIGNS],
		source: 'tandon-swabi-2023'
	},
	{
		years: [190, 229],
		grams: KUSHAN_STRUCK * 0.96,
		low: 120 * GRAIN_G * 0.96,
		high: 8 * 0.99,
		tier: 'C',
		how: 'Vasudeva I: about 96% gold, from the density of 33 coins. 7.95 g × 96%: 7.63 g of gold (derived).',
		cites: [
			SWABI_WEIGHT,
			kushanGold('Vasudeva I 33 18.7 ± 0.20 96 40'),
			KUSHAN_DENSITY,
			KUSHAN_REIGNS
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [230, 246],
		grams: 7.85 * 0.88,
		low: 7.85 * 0.88,
		high: 7.85 * 0.91,
		tier: 'C',
		how: 'Kanishka II: about 88% gold, from the density of 5 coins, in a coin of 7.85 g. 7.85 g × 88%: 6.91 g of gold (derived).',
		cites: [
			kushanGold('Kanishka II 5 17.2 ± 0.49 88 10'),
			KUSHAN_DENSITY,
			KUSHAN_LATE_REIGNS,
			book('bracey-kushan-2016', 13, 'issued under Kanishka II, MK 541 (230-247 CE), 7.85 g')
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [247, 266],
		grams: 7.83 * 0.9,
		low: 7.83 * 0.88,
		high: 7.83 * 0.93,
		tier: 'C',
		how: 'Vasishka: about 90% gold, 88% at the end, from the density of 13 coins, in a coin of 7.83 g. 7.83 g × 90%: 7.05 g of gold (derived).',
		cites: [
			kushanGold(['Vasishka 9 17.9 ± 0.15 90 15', 'Vasishka Phase 3 4 17.2 ± 0.23 88 10']),
			KUSHAN_DENSITY,
			KUSHAN_LATE_REIGNS,
			book('bracey-kushan-2016', 13, 'issued under Vasishka, MK 568A (247-267 CE), 7.83 g')
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [267, 281],
		grams: 7.89 * 0.93,
		low: 7.89 * 0.92,
		high: 7.89 * 0.97,
		tier: 'C',
		how: 'Kanishka III and Vasudeva II’s early coins, which overlap: 92–94% gold, from the density of 19 coins, taken as 93%, in a coin of 7.89 g. 7.89 g × 93%: 7.34 g of gold (derived).',
		cites: [
			kushanGold([
				'Kanishka III 8 18.1 ± 0.45 92',
				'Main Mint 3 18.1 ± 0.12 92 15',
				'Early Subsid Mint 8 18.4 ± 0.13 94 10'
			]),
			KUSHAN_DENSITY,
			VASUDEVA_II
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [282, 311],
		grams: 7.89 * 0.88,
		low: 7.89 * 0.88,
		high: 7.89 * 0.91,
		tier: 'D',
		how: 'Vasudeva II’s late coins, and Mahi’s, which no one has measured and Bracey takes to be alike: about 88% gold, from the density of 16 coins, in a coin of 7.89 g. 7.89 g × 88%: 6.94 g of gold (derived). The years follow Bracey’s reign lengths (derived).',
		cites: [
			kushanGold([
				'Late 16 17.1 ± 1.01 88 30',
				'As we don’t have test on Mahi coins it is assumed the gold content is similar to late Vasudeva II.'
			]),
			KUSHAN_DENSITY,
			VASUDEVA_II
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [312, 326],
		grams: KUSHAN_SHAKA * 0.79,
		low: KUSHAN_SHAKA * 0.75,
		high: KUSHAN_SHAKA * 0.82,
		tier: 'D',
		how: 'Shaka’s early coins: about 79% gold, from the density of 10 coins; Oddy and Cribb make it about 75%. 7.57 g × 79%: 5.98 g of gold (derived). The years follow Bracey’s reign lengths (derived).',
		cites: [
			kushanGold('Shaka Early 10 16.1 ± 0.12 79 15'),
			SHAKA,
			KUSHAN_DENSITY,
			KUSHAN_LATE_WEIGHTS
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [327, 346],
		grams: KUSHAN_SHAKA * 0.58,
		low: KUSHAN_SHAKA * 0.5,
		high: KUSHAN_SHAKA * 0.784,
		tier: 'D',
		how: 'Shaka’s late coins: about 58% gold, from the density of 19 coins. Oddy and Cribb make it 60% falling to 50%. How much copper was added is not known, and a coin of this density could hold up to 78%. 7.57 g × 58%: 4.39 g of gold (derived). The years follow Bracey’s reign lengths (derived).',
		cites: [
			kushanGold('Shaka Late 19 14.0 ± 0.41 58 20'),
			SHAKA,
			book(
				'bracey-oddy-2010',
				6,
				'has an SG of 14.21 and will contain between 56.8% and 78.4% gold'
			),
			KUSHAN_LATE_WEIGHTS
		],
		source: 'bracey-kushan-production'
	},
	{
		years: [347, 361],
		grams: 7.4 * 0.45,
		low: 7.4 * 0.45,
		high: 7.4 * 0.48,
		tier: 'D',
		how: 'Kipunadha’s early coins: about 45% gold, from the density of 9 coins (48% by Oddy and Cribb), in a coin of 7.40 g. 7.40 g × 45%: 3.33 g of gold (derived). The years follow Bracey’s reign lengths (derived).',
		cites: [kushanGold('Kipunadha Early 9 13.0 ± 0.80 45 15'), KIPUNADHA, KUSHAN_LATE_WEIGHTS],
		source: 'bracey-kushan-production'
	},
	{
		years: [362, 375],
		grams: 7.15 * 0.09,
		tier: 'E',
		how: 'Kipunadha’s late coins: about 9% gold on average, from the density of 15 coins, and falling to almost none, in a coin of 7.15 g. 7.15 g × 9%: 0.64 g of gold (derived). The years follow Bracey’s reign lengths (derived).',
		cites: [kushanGold('second mint 15 10.5 ± 1.23 9 15'), KIPUNADHA, KUSHAN_LATE_WEIGHTS],
		source: 'bracey-kushan-production'
	}
];
/**
 * The Ptolemaic silver drachm (R-024, 2026-12-14), from Wikipedia ("Ptolemaic coinage", an Internet
 * Archive copy): a tetradrachm of about 14.2 g, so 3.55 g a drachm (derived), of pure silver at
 * first; debasement from 136 BCE; a third silver after Cleopatra VII's reform of 51 BCE, its weight
 * assumed unchanged (D). 136–51 BCE are interpolated.
 */
const PTOLEMAIC = (quote: string | string[]) => doc('enwiki-ptolemaic-coinage', quote);
const PTOLEMAIC_WEIGHT = PTOLEMAIC(
	'Phoenician weight, also known as Ptolemaic weight, was about 14.20 grams which was the weight of a Ptolemaic tetradrachm.'
);
const PTOLEMAIC_STANDARDS: Standard[] = [
	{
		years: [-322, -137],
		grams: 14.2 / 4,
		tier: 'C',
		how: 'A tetradrachm of about 14.2 g of pure silver: 3.55 g a drachm (derived), from the dynasty’s start (323 BCE) until debasement began in 136 BCE.',
		cites: [
			PTOLEMAIC_WEIGHT,
			PTOLEMAIC([
				'Early Ptolemaic silver coinage was struck from pure silver',
				'economically notable debasement began in 136 BC.',
				'Ptolemaic Dynasty: 323 to 30 BC'
			])
		],
		source: 'wiki-ptolemaic-coinage'
	},
	{
		years: [-50, -29],
		grams: 14.2 / 4 / 3,
		tier: 'D',
		how: 'After Cleopatra VII’s reform of 51 BCE a stater (tetradrachm) one third silver: 1.18 g a drachm, assuming the 14.2 g weight held (derived).',
		cites: [
			PTOLEMAIC_WEIGHT,
			PTOLEMAIC('reform in 51 BC a type of stater that was only one third silver was issued.')
		],
		source: 'wiki-ptolemaic-coinage'
	}
];
/**
 * The Gupta gold coin (R-024, 2026-12-14), from Wikipedia ("Coinage of India"): the 8 g dīnāra at
 * 90% gold under Chandragupta I (319–335), and Skandagupta's 9.2 g suvarṇa at 75–80% (467). The
 * years between are interpolated; none are given after 467.
 */
const GUPTA = (quote: string | string[]) => wiki('Coinage of India', quote);
const GUPTA_STANDARDS: Standard[] = [
	{
		years: [320, 335],
		grams: 8 * 0.9,
		tier: 'C',
		how: 'The 8 g dīnāra at 90% gold under Chandragupta I: 7.2 g of gold (derived).',
		cites: [
			GUPTA([
				'The standard gold coin was the 8g Dīnāra',
				'it decreases from 90% pure gold under Chandragupta I (319–335)'
			])
		],
		source: 'wiki-coinage-india'
	},
	{
		years: [455, 467],
		grams: 9.2 * 0.775,
		low: 9.2 * 0.75,
		high: 9.2 * 0.8,
		tier: 'C',
		how: 'Skandagupta’s 9.2 g suvarṇa at 75–80% gold: 6.90–7.36 g, taken as 7.13 g (derived), for his reign (455–467).',
		cites: [
			GUPTA([
				'Skandagupta later introduced the 9.2g Suvarṇa',
				'to a mere 75–80% under Skandagupta (467)'
			])
		],
		source: 'wiki-coinage-india'
	}
];
/**
 * The Delhi Sultanate's silver tanka (R-024, 2026-12-14): one tola of 96 rattis, 11.2 g, made up of
 * 48 jitals each holding 2 rattis of silver, so 96 rattis of silver in all: taken as fine (derived).
 * Iltutmish's standard (C); held after Muhammad bin Tughluq's token coinage at D, the article giving
 * no later weights. 1330–1332, the copper and brass token tankas, are left out.
 */
const TANKA = wiki('History of the taka', [
	'Sultan Shams al-Din Iltutmish (r. 1210–1235) established the currency of the Delhi Sultanate',
	'The basic units were the silver tanka having the weight of one tola of 96 rattis (11.2 grams).',
	'The tanka was made up of 48 billon jitals containing 2 rattis of silver'
]);
const TANKA_TOKEN = wiki('History of the taka', [
	"Tughluq's tanka was minted in copper and brass.",
	'Over time, the tanka was minted in silver.'
]);
const TANKA_STANDARDS: Standard[] = [
	{
		years: [1210, 1329],
		grams: 11.2,
		tier: 'C',
		how: 'Iltutmish’s silver tanka of one tola (96 rattis, 11.2 g), worth 48 jitals of 2 rattis of silver each: 96 rattis of silver, so fine (derived).',
		cites: [TANKA],
		source: 'wiki-tanka'
	},
	{
		years: [1333, 1539],
		grams: 11.2,
		tier: 'D',
		how: 'After Muhammad bin Tughluq’s copper and brass token tankas (about 1330–1332), the tanka was minted in silver again; its tola weight is assumed to have held, no later figure being given.',
		cites: [TANKA, TANKA_TOKEN],
		source: 'wiki-tanka'
	}
];
/**
 * The Castilian maravedí, 1312–1496 (R-024, 2026-12-14), from Shaw's table of its silver (1895,
 * p. 321, read from the page image): maravedís to the Cologne mark of fine silver, and the grains
 * of fine silver in each. The two columns imply a mark of about 217.7 g, against the Cologne mark's
 * 233.856 g, so each year's range runs from the grains column (the value used) to the mark divided
 * by the count (derived).
 */
const MARAVEDI_TABLE = book('shaw-1895', 321, [
	'Its depreciation in this latter form and through its third form of billon money was as follows',
	'Number of Maravedis',
	'Contents of',
	'Fine Silver,'
]);
const MARAVEDI: [year: number, count: number, grains: number][] = [
	[1312, 130, 25.85],
	[1324, 125, 26.86],
	[1368, 200, 16.79],
	[1379, 250, 13.43],
	[1390, 500, 6.71],
	[1406, 1000, 3.35]
];
const MARAVEDI_STANDARDS: Standard[] = [
	...MARAVEDI.map(([year, count, grains]): Standard => ({
		years: [year, year],
		grams: grains * GRAIN_G,
		low: grains * GRAIN_G,
		high: COLOGNE_MARK / count,
		tier: 'C',
		how: `${count} maravedís to the Cologne mark of fine silver, ${grains} grains of fine silver each (Shaw): ${(grains * GRAIN_G).toFixed(4)} g, up to ${(COLOGNE_MARK / count).toFixed(4)} g by the mark’s weight (derived). Years between Shaw’s dates are interpolated.`,
		cites: [MARAVEDI_TABLE],
		source: 'shaw-1895'
	})),
	{
		years: [1454, 1496],
		grams: 1.49 * GRAIN_G,
		low: 1.49 * GRAIN_G,
		high: COLOGNE_MARK / 2250,
		tier: 'C',
		how: `2250 maravedís to the Cologne mark, 1.49 grains of fine silver each, from 1454 (Shaw): ${(1.49 * GRAIN_G).toFixed(4)} g, held to 1496; Shaw’s 1550 figure (2210 to the mark, 1.52 grains) shows it barely moved.`,
		cites: [MARAVEDI_TABLE],
		source: 'shaw-1895'
	}
];
/**
 * The Muscovite ruble of account, 1535–1703 (R-024, 2026-12-14): 100 silver kopeks, valued by the
 * kopek's weight in Russian Wikipedia ("Проволочные монеты", "Копейка"), at the 960 fineness the
 * mints refined to until 1626. After 1626 the silver was no longer refined and its fineness is not
 * given, so 960 is an upper bound and the tier D.
 */
const WIRE = (quote: string | string[]) => doc('ruwiki-provolochnye', quote);
/**
 * Before 1535 (R-024, 2026-12-14), from English Wikipedia ("Grivna", an Internet Archive copy): the
 * ruble of account was 216 dengas of about 0.8 g when Moscow began coining (taken as 1400), and by the
 * later fifteenth and early sixteenth centuries 200 Moscow dengas of 0.4 g (taken as 1490–1534). The
 * dengas' fineness isn't given, so their weight stands for their silver: D. Before 1400, the grivna of
 * silver, a Novgorod ingot of 204 g (Kievan ones 140–165 g), from the eleventh century: D.
 */
const GRIVNA = (quote: string | string[]) => doc('enwiki-grivna', quote);
/**
 * The convention gulden (R-024, 2026-12-14): from the Convention of 1754, half a Conventionsthaler,
 * 1/20 of a Cologne mark of silver. For 1797–1857 the paper gulden, from Pribram
 * (allen-unger.ts `viennaPaperGulden`); yearly rates begin in 1858.
 */
const CONVENTION_GULDEN_STANDARDS: Standard[] = [
	{
		years: [1754, 1796],
		grams: 11.6928,
		tier: 'B',
		how: 'The convention standard: 1/20 of a Cologne mark, 11.6928 g of silver. Pribram’s Vienna series (Allen–Unger) gives 11.71 g for 1750–1766 and 11.68 g from 1767, within 0.2%.',
		cites: [
			wiki(
				'Austro-Hungarian gulden',
				'The Gulden was defined as half of a Conventionsthaler, equivalent to 1⁄20 of a Cologne mark of silver, or 11.6928 g.'
			)
		],
		source: 'wiki-convention-gulden'
	}
];

/**
 * The Portuguese real by the gold peça, 1722–1800 (R-024, 2026-12-14; the user chose gold over
 * Godinho's silver, which the gold coin overvalued by about a fifth). Yearly rates begin in 1801,
 * after the paper money of 1797 had begun to trade at a discount.
 */
/**
 * The Wallachian leu after Popa's series ends (R-024, 2026-12-14): the Organic Regulation of 1831
 * rated the Austrian ducat at 31 lei 20 para, which holds the leu at 0.1093 g of gold to 1866,
 * within 1% of Popa's 1831. C: a legal rating, which the market may have left.
 */
const ORGANIC_LEU_STANDARDS: Standard[] = [
	{
		years: [1832, 1866],
		grams: 3.442 / 31.5,
		tier: 'C',
		how: 'The Organic Regulation rated the gold ducat at 31 lei 20 para; the Austrian ducat held 3.442 g of gold, so the leu 0.1093 g (derived), until the leu of 1867.',
		cites: [
			doc('rowiki-romanat', [
				'Prima încercare de a reglementa politica monetară a fost redactată în Regulamentul Organic, o lege cvasi-constituțională adoptată în 1830.',
				'Ducatul de aur era echivalent cu 31 de lei și 20 de parale'
			]),
			wiki(
				'Ducat',
				'The ducat weighed 3.49 grams and was 23+2⁄3 carats fine (3.442 g of pure gold)'
			)
		],
		source: 'rowiki-organic-leu'
	}
];

/**
 * The gulden of southern Germany (R-024, 2026-12-14): Frankfurt, Bavaria, Baden, Württemberg. From
 * the Leipzig standard of 1690; the South German gulden proper from 1754, 1/24 Cologne mark, until
 * the mark of 1873. Wikipedia's table dates the Carolin rating (11 gulden) to 1741; its text says
 * the 1730s.
 */
const SG_GULDEN = 'South German gulden';
const SOUTH_GERMAN_STANDARDS: Standard[] = [
	{
		years: [1690, 1740],
		grams: 12.992,
		tier: 'B',
		how: 'The Leipzig standard: 1/18 of a Cologne mark, half a Reichsthaler specie, 12.992 g of silver.',
		cites: [
			wiki(
				SG_GULDEN,
				'As of 1690 the Gulden used in Southern Germany and the Austrian Empire adhered to the Leipzig standard, with the Gulden worth 1⁄18 a Cologne Mark of fine silver or 1⁄2 the Reichsthaler specie coin, or 12.992 g per Gulden.'
			)
		],
		source: 'wiki-south-german-gulden'
	},
	{
		years: [1741, 1753],
		grams: 9.9,
		tier: 'C',
		how: 'The gold Carolin of 7.51 g rated at 11 gulden: 0.6827 g of gold, about 9.9 g of silver at 14.5 to 1 (Wikipedia’s arithmetic).',
		cites: [
			wiki(
				SG_GULDEN,
				'Each South German gulden was therefore worth 7.51 ÷ 11 = 0.6827 g fine gold or 0.6827 × 14.5 = 9.9 g fine silver.'
			)
		],
		source: 'wiki-south-german-gulden'
	},
	{
		years: [1754, 1806],
		grams: 9.744,
		tier: 'B',
		how: 'The South German gulden of 1/24 Cologne mark, 5/12 of the Conventionsthaler: 9.744 g of silver.',
		cites: [
			wiki(
				SG_GULDEN,
				'They instead adopted a lower-valued South German Gulden worth 1⁄24 Cologne Mark of fine silver, or 5⁄12 Conventionsthaler, or 9.744 g silver per gulden.'
			)
		],
		source: 'wiki-south-german-gulden'
	},
	{
		years: [1807, 1836],
		grams: 9.524,
		tier: 'B',
		how: 'The Kronenthaler of 25.71 g of silver current at 2.7 gulden: 9.524 g a gulden.',
		cites: [
			wiki(
				SG_GULDEN,
				'was superseded between 1807 and 1837 by the minting of Kronenthaler coins containing 25.71 g fine silver but valued at 2.7 gulden (or only 9.524 g per Gulden)'
			)
		],
		source: 'wiki-south-german-gulden'
	},
	{
		years: [1837, 1856],
		grams: 9.545,
		tier: 'B',
		how: 'The Munich Coinage Treaty of 1837: 2/49 Cologne mark, 9.545 g of silver.',
		cites: [
			wiki(
				SG_GULDEN,
				'The situation above was only resolved by the Munich Coinage Treaty of 1837 which redefined the Gulden at 2⁄49 Cologne mark or 9.545 g of silver.'
			)
		],
		source: 'wiki-south-german-gulden'
	},
	{
		years: [1857, 1875],
		grams: 50 / 3 / 1.75,
		tier: 'B',
		how: 'The Vereinsthaler of 16⅔ g of silver at 1¾ gulden: 9.524 g a gulden (derived), until the gulden was withdrawn from 1 January 1876.',
		cites: [
			wiki(
				SG_GULDEN,
				'In 1857 the Vienna Monetary Treaty introduced a second Vereinsmünze in the form of the Vereinsthaler, with fractionally less silver than the Prussian Thaler, but still valued at 1+3⁄4 Gulden.'
			),
			wiki(
				'Austro-Hungarian gulden',
				'In 1857, the Vereinsthaler was introduced across the German Confederation and Austria-Hungary, with a silver content of 16+2⁄3 grams.'
			)
		],
		source: 'wiki-south-german-gulden'
	}
];

/** The Neapolitan acino in grams: 7,200 to the pound of 320.759 g (Liganda). */
const NEAPOLITAN_ACINO = 320.759 / 7200;

/** The ducat of the Two Sicilies, by the law of 20 April 1818 (R-024, 2026-12-14). */
/** Galiani’s carlino and ducat before 1734, in grams of fine silver a ducat of 10 carlini (R-139). */
const NAPLES_FINE = 11 / 12;
const GALIANI_CARLINO = book('galiani-1915', 324, [
	'ogni carlino pesava trappesi quattro ed acino uno e mezzo, e si spendeva per grana dieci',
	'pesarono trappesi due ed acini sei',
	'il carlino di Alfonso valesse quanto diciotto grana attuali'
]);
const GALIANI_1684 = book('galiani-1915', 334, [
	"Gli batté del peso d'un'oncia, un trappeso",
	'quindici acini, con lega di un duodecimo',
	"Tutte queste nel 1688 furono alzate d'un dieci per cento, ed indi nel 1691 d'un altro ventidue per cento: in tutto d'un trentadue per cento",
	'siegue a tenersi il conto in carlini'
]);
const GALIANI_ELEVEN = book(
	'galiani-1915',
	329,
	'era di undici once di puro a libra. Su questo piede si è battuta fino al 1735'
);
/** The ducat of del Carpio’s coinage of 1684: 635 acini, a twelfth alloy. */
const CARPIO_DUCAT = 635 * NEAPOLITAN_ACINO * NAPLES_FINE;
const NAPLES_BEFORE_1734: Standard[] = [
	{
		years: [1442, 1509],
		grams: 81.5 * NEAPOLITAN_ACINO * NAPLES_FINE * 10,
		low: 33.28,
		high: 33.81,
		tier: 'C',
		how: 'Alfonso I’s carlino of 10 grana weighed 4 trappesi 1½ acini, 3.631 g. At the eleven twelfths fine of later coins, ten carlini held 33.28 g of silver (derived); Galiani’s “18 grana” of his own day make 33.81 g. The old alloy’s fineness is not given.',
		cites: [GALIANI_CARLINO, GALIANI_ELEVEN],
		source: 'galiani-naples'
	},
	{
		years: [1510, 1541],
		grams: 80.5 * NEAPOLITAN_ACINO * NAPLES_FINE * 10,
		tier: 'C',
		how: 'From 1510 the carlino was one acino lighter, 80½ acini: 32.87 g of silver a ducat at eleven twelfths fine (derived; the fineness is assumed).',
		cites: [
			book(
				'galiani-1915',
				333,
				'Cosi restarono fino al 1510, che sotto Ferdinando il cattolico furono mancati di un acino'
			)
		],
		source: 'galiani-naples'
	},
	{
		years: [1542, 1595],
		grams: 70.5 * NEAPOLITAN_ACINO * NAPLES_FINE * 10,
		low: 28.79,
		high: 30.06,
		tier: 'C',
		how: 'From 1542 the carlino weighed 3 trappesi 10½ acini: 28.79 g of silver a ducat at eleven twelfths fine (derived; the fineness is assumed). Galiani values it at about 16 grana of his day, 30.06 g.',
		cites: [
			book(
				'galiani-1915',
				326,
				"nell'anno 1542 si erano cominciati a battere del peso di trappesi tre, acini dieci e mezzo"
			)
		],
		source: 'galiani-naples'
	},
	{
		years: [1596, 1683],
		grams: 671 * NEAPOLITAN_ACINO * NAPLES_FINE,
		low: 25.93,
		high: 27.4,
		tier: 'D',
		how: 'The silver ducat first struck in 1596 weighed 1 ounce 3 trappesi 11 acini: 27.40 g of silver at eleven twelfths fine (derived; the fineness is assumed). The coins grew lighter until 1684, when the ducat held 25.93 g.',
		cites: [
			book('galiani-1915', 333, [
				"Fu cominciato nel 1596 a batterne d'argento, del peso di un'oncia, trappesi tre ed acini undici",
				'andarono diminuendosi'
			])
		],
		source: 'galiani-naples'
	},
	{
		years: [1684, 1687],
		grams: CARPIO_DUCAT,
		tier: 'B',
		how: 'The marquis del Carpio’s silver ducat of 1684 weighed 1 ounce 1 trappeso 15 acini, a twelfth alloy: 25.93 g of fine silver (derived).',
		cites: [GALIANI_1684, GALIANI_ELEVEN],
		source: 'galiani-naples'
	},
	{
		years: [1688, 1690],
		grams: CARPIO_DUCAT / 1.1,
		tier: 'C',
		how: 'In 1688 the silver coins were raised 10% in value, so a ducat of account was 25.93 ÷ 1.1 = 23.57 g of silver (derived).',
		cites: [GALIANI_1684],
		source: 'galiani-naples'
	},
	{
		years: [1691, 1733],
		grams: CARPIO_DUCAT / 1.32,
		low: 18.79,
		high: 19.65,
		tier: 'B',
		how: 'In 1691 they were raised a further 22%, 32% in all: 25.93 ÷ 1.32 = 19.65 g of silver a ducat (derived). The carlini of Charles II and Philip V, 2 trappesi 6 acini at eleven twelfths, make 18.79 g; the pragmatic of 1749, 19.57 g.',
		cites: [
			GALIANI_1684,
			GALIANI_CARLINO,
			doc('liganda-itsz', 'Piastre of 1.2 Ducats at 575 Neapolitan acini of 11-deniers silver')
		],
		source: 'galiani-naples'
	}
];
const TWO_SICILIES_STANDARDS: Standard[] = [
	// R-132: 18 and 18.5 g before, from Italian Wikipedia. The range is Kelly's assay to Liganda's figure.
	{
		years: [1734, 1783],
		grams: (((570 * NEAPOLITAN_ACINO * 10.9) / 12) * 10) / 12,
		low: 18.92,
		high: 19.57,
		tier: 'B',
		how: 'The piastra of 12 carlini weighed 570 acini, 25.39 g, at 10 ounces 18 sterlini fine in 12, the “usual” fineness of the decree of 20 December 1756: 19.22 g of silver a ducat (derived). Kelly’s assay of one such coin (1821) gives 18.92 g (derived). The first coins of 1734 may be 1% finer.',
		cites: [
			book('prammatiche-1804-v7', 367, 'bontà di carate dieci'),
			book('galiani-1915', 329, 'si battettero di once dieci e sterlini 18'),
			doc(
				'carboneri-sicilia',
				'Pezza o piastra nuova anteriore al 1784 del peso di 28 trappesi e 10 acini'
			),
			book('kelly-cambist-1821-v2', 165, 'Piece of 12 Carlini (before 1784)'),
			wiki(
				'Two Sicilies ducat',
				'Accounts were kept in ducats, each of 100 grana or 200 tornesels.'
			)
		],
		source: 'prammatiche-1804-v7'
	},
	{
		years: [1784, 1794],
		grams: (510.625 * NEAPOLITAN_ACINO * 10) / 12,
		tier: 'B',
		how: 'The decree of 21 May 1784: a ducat of 510⅝ acini, 22.75 g, at 10 twelfths fine: 18.957 g of silver (derived). Kelly’s assays (1821) of the new ducat and the 12 carlini of 1791 give 19.14 and 19.22 g (derived).',
		cites: [
			doc(
				'carboneri-sicilia',
				'Ducato del 1784 e seg del peso di 25 trappesi e 10 5/8 acini al titolo di oncie 10'
			),
			doc('liganda-itsz', 'Piastre of 1.2 Ducats at 612¾ Neapolitan acini of 10-deniers silver'),
			book('kelly-cambist-1821-v2', 165, 'Piece of 12 Carlini of 1791')
		],
		source: 'liganda-itsz'
	},
	{
		years: [1795, 1817],
		grams: (515 * NEAPOLITAN_ACINO * 10) / 12,
		tier: 'B',
		how: 'From November 1794 the piastra of 12 carlini weighed 618 acini, 27.53 g, at 10 twelfths fine: 19.119 g of silver a ducat (derived), kept by the law of 1818. Kelly’s assays (1821) of the coins of 1796, 1799 and 1805 give 19.11 to 19.18 g (derived), and Joseph Bonaparte’s kept the same weight. The value is the coin’s: the banks’ paper, forced currency from 1795, fell far below it.',
		cites: [
			doc('liganda-itsz', 'Piastre of 1.2 Ducats at 618 Neapolitan acini of 10-deniers silver'),
			book('kelly-cambist-1821-v2', 165, 'Ditto of the Neapolitan Republic (1799)'),
			doc('carboneri-sicilia', [
				'corrispondono per titolo, peso e diametro a quelle borboniche',
				'decretando il corso forzoso'
			])
		],
		source: 'liganda-itsz'
	},
	{
		years: [1818, 1860],
		grams: 22.943 * 0.83333,
		tier: 'B',
		how: 'The law of 20 April 1818: a silver ducat of 22.943 g at 833.33 thousandths, 19.119 g of fine silver (derived). The 120-grana piastra, 1.2 ducats, was taken at 5.1 lire in 1861: 22.95 g at the lira’s 4.5 g (derived), within 0.1%.',
		cites: [
			doc(
				'itwiki-ducato-due-sicilie',
				'La legge del 20 aprile 1818 fissò l’unità monetaria del regno nel ducato delle Due Sicilie d’argento del peso di grammi 22,943, con 833,33 millesimi di fino.'
			)
		],
		source: 'itwiki-two-sicilies-ducat'
	}
];

/** The Sicilian coccio in grams: 5,760 to the pound of 317.368 g (Liganda). */
const SICILIAN_COCCIO = 317.368 / 5760;

/** Sicily's onza of 30 tarì, a coin and money of account (R-122, the user's choice, 2026-12-19). */
/** The Sicilian acino in grams: 20 to the trappeso, 7,200 to the pound of 317.368 g (R-122). */
const SICILIAN_ACINO = 317.368 / 7200;
/** The tarì of the pragmatic of 1531: 3 trappesi 7 acini, 67 acini. */
const TARI_1531 = 67 * SICILIAN_ACINO;
const PRAMMATICA_1531 = book(
	'bianchini-sicilia-v1',
	333,
	'in ogni tari fossero di argento tre trappesi e acini sette, con bontà di undici parti di argento puro ed una di liga in ogni libbra'
);
const SICILY_1545 = book('bianchini-sicilia-v1', 334, [
	'nel 1545 la bontà dell’argento puro fu minorata in essi a dodici once',
	'Nel 1565 si ritornò al sistema'
]);

/** The onza of 30 tarì by its silver before 1735 (R-139). None is given for 1607–1696. */
const SICILIAN_ONZA_BEFORE_1735: Standard[] = [
	{
		years: [1531, 1544],
		grams: TARI_1531 * (11 / 12) * 30,
		tier: 'B',
		how: 'The pragmatic of 15 June 1531: a tarì of 3 trappesi 7 acini, eleven parts fine in twelve. Thirty tarì held 81.22 g of silver (derived).',
		cites: [
			PRAMMATICA_1531,
			book(
				'bianchini-sicilia-v1',
				333,
				'mentre prima ogni tari costava di trappesi tre ed acini dieci e mezzo'
			)
		],
		source: 'bianchini-sicilia-1841-v1'
	},
	{
		years: [1545, 1564],
		grams: TARI_1531 * (10.15 / 12) * 30,
		low: 74.94,
		high: 81.22,
		tier: 'C',
		how: 'In 1545 the fineness was lowered. The book prints “twelve ounces and three sterlini”, finer than pure silver; read as ten ounces three sterlini, the fineness of 1735, the onza held 74.94 g (derived; the weight is taken as unchanged).',
		cites: [SICILY_1545],
		source: 'bianchini-sicilia-1841-v1'
	},
	{
		years: [1565, 1606],
		grams: TARI_1531 * (11 / 12) * 30,
		tier: 'C',
		how: 'From 1565 the standard of 1531 again: 81.22 g of silver an onza (derived). A new silver coinage of 1607, whose weight is not given, and the lower fineness again from 1609 end it.',
		cites: [
			SICILY_1545,
			book(
				'bianchini-sicilia-v1',
				335,
				'ma di poi nel 1609 si adottò di nuovo la minorazione del 1545'
			),
			book(
				'bianchini-sicilia-v1',
				336,
				'rifar nuova moneta di argento sotto il Viceré Vigliena nel 1607'
			)
		],
		source: 'bianchini-sicilia-1841-v1'
	},
	{
		years: [1697, 1734],
		grams: 1674 * SICILIAN_ACINO * (10.15 / 12),
		low: 60.5,
		high: 62.41,
		tier: 'C',
		how: 'Charles VI’s silver onza of 30 tarì weighed 2 ounces 23 trappesi 14 acini at ten ounces three sterlini fine: 62.41 g of silver (derived). Gold agrees: the Venetian sequin passed for 25 tarì in 1697 and 26 in 1732, 60.5–62.9 g of silver an onza at fifteen of silver to one of gold.',
		cites: [
			book('bianchini-sicilia-v1', 339, [
				'anche l’oncia uguale a trenta tari',
				'Il peso di tale straordinaria ed incomoda moneta è di once due, trappesi ventitré e acini quattordici secondo il titolo di once dieci e sterlini tre di argento puro per ogni libbra',
				'il corso per tari venticinque d’argento'
			]),
			book('bianchini-sicilia-v1', 334, 'nel 1732 giunse a ventisei'),
			book('galiani-1915', 333, 'è saltata ad essere di uno a quindici')
		],
		source: 'bianchini-sicilia-1841-v1'
	}
];
const SICILIAN_ONZA_STANDARDS: Standard[] = [
	// Liganda's own figure for the ducat, 61.9 g an onza, applies the gold coins' fineness to the silver: an error.
	{
		// Its 10¼ deniers (58.36 g) is set aside too: Bianchini and Carboneri both give 10 ounces 3 sterlini.
		years: [1735, 1820],
		grams: (1240 * SICILIAN_COCCIO * 10.15) / 12,
		low: 56.41,
		high: 57.79,
		tier: 'B',
		how: 'From 1735 the scudo of 12 tarì weighed 1 ounce and 20 acini of Sicily, and the onza of 1785 in the same proportion 2 ounces, 17 trappesi and 8 cocci, 68.32 g, at 10 ounces 3 sterlini fine in 12: 57.79 g of silver (derived). Kelly’s assay of scudi (1821) gives 56.41 g (derived).',
		cites: [
			book('bianchini-sicilia-v2', 209, [
				'oncie dieci e sterline tre di puro argento',
				'ossia scudo di oncia una ed acini venti'
			]),
			book(
				'bianchini-sicilia-v2',
				214,
				'Sotto Re Ferdinando non fu cangiato in Sicilia il sistema'
			),
			doc('carboneri-sicilia', 'del peso di oncie 2, trappesi 17 e coccia 8'),
			doc('liganda-itsz', '317.368 grams'),
			book('kelly-cambist-1821', 313, 'Accounts are kept in Onzie, of 30 Tari'),
			book('kelly-cambist-1821-v2', 167, 'Scudo (4 in proportion)')
		],
		source: 'bianchini-sicilia-1841'
	},
	{
		years: [1821, 1839],
		grams: 3 * 22.943 * 0.83333,
		tier: 'B',
		how: 'Three ducats of 1818, 57.36 g of silver (derived). Palermo struck no silver after 1815, and 30 Neapolitan carlini, 3 ducats, had made an onza by law since 1745. Sicily still kept accounts in onze until 1840: those of its roads for 1824–1838 put 150,000 ducats at 50,000 onze.',
		cites: [
			book('bianchini-sicilia-v2', 210, 'trenta carlini napolitani formassero un’ oncia siciliana'),
			book('bianchini-sicilia-v2', 219, 'inoperosa restò la zecca di Palermo dal 1815 in poi'),
			book('bianchini-sicilia-v2', 220, [
				'Aveva il Re con decreto del 6 marzo 1820 disposto che dal 1 gennaro 1821',
				'venne ingiunto non è guari mandarsi ad effetto dal 1 gennaro 1840'
			])
		],
		source: 'bianchini-sicilia-1841'
	}
];

/** Rome's scudo and the Papal lira by their silver (R-120, 2026-12-18). */
/** Bukhara's tenga before the dollar's rates, which begin in 1789 and miss 1790 (R-124). FX_PEGS has the rest. */
const BUKHARA_STANDARDS: Standard[] = [
	{
		years: [1785, 1790],
		grams: 3.36 * 0.96,
		tier: 'D',
		how: 'The reform of 1785 set the coin at 3.36 g; surviving ones are 96% silver. This is the coin’s silver, not a rate paid.',
		cites: [
			read(
				'Davidovich, E. A., Rtveladze, E. V. and Moosvi, S. (2003). Monetary systems and prices. In History of Civilizations of Central Asia, vol. V. Paris: UNESCO, p. 447–448',
				'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
				'This was the weight of a dirham – 3.36 g'
			)
		],
		source: 'hcca-5-money'
	}
];

const ROMAN_SCUDO_STANDARDS: Standard[] = [
	{
		years: [1753, 1817],
		grams: 24.52982,
		tier: 'C',
		how: 'From 1753 the scudo was 24.53 g of fine silver. Kelly (1821) has 403 grains of English standard silver, 24.16 g fine (derived), 1.5% less. The value is the silver scudo’s: large sums were paid in the notes of two Roman banks, “constantly at a discount” (p. 293). French money was official in about 1809–1814.',
		cites: [
			doc('liganda-itpp', "24'529.82mg AG fine"),
			book('kelly-cambist-1821', 293, [
				'403 Grains of English standard silver',
				'constantly at a discount'
			])
		],
		source: 'liganda-itpp'
	},
	{
		years: [1818, 1834],
		grams: 24.22572,
		tier: 'C',
		how: 'The mint ordinance of 25 March 1818 took the scudo to 24.23 g of fine silver.',
		cites: [doc('liganda-itpp', "24'225.72mg AG fine")],
		source: 'liganda-itpp'
	},
	{
		years: [1835, 1866],
		grams: 24.2082,
		tier: 'C',
		how: 'From 10 January 1835 the scudo was 26.898 g of silver at 900 thousandths, 24.21 g fine. It became 5.375 lire of 4.5 g in 1866: 24.19 g (derived).',
		cites: [doc('liganda-itpp', "24'208.20mg AG fine")],
		source: 'liganda-itpp'
	}
];
const PAPAL_LIRA_STANDARDS: Standard[] = [
	{
		years: [1866, 1870],
		grams: 4.5,
		tier: 'C',
		how: 'The French franc’s silver: 4.5 g fine, in the five-lira piece. Smaller silver was 835 thousandths fine.',
		cites: [
			doc('liganda-itpp', "4'500.00mg AG fine"),
			wiki(
				'Papal lira',
				'The lira, was introduced with the same value of the French franc and the Italian lira'
			)
		],
		source: 'liganda-itpp'
	}
];

/** The Sardinian lira of 1816: the franc's silver (R-120). */
const SARDINIAN_LIRA_STANDARDS: Standard[] = [
	{
		years: [1816, 1861],
		grams: 4.5,
		tier: 'C',
		how: 'The mint ordinance of 6 August 1816: 5 g of silver at 900 thousandths, 4.5 g fine, as the French franc. Kelly (1821, p. 339) says pieces “of the value of the French Franc, which are called Nuove Lire” had been coined.',
		cites: [
			doc('liganda-itsa', "4'500.00mg AG fine"),
			wiki('Sardinian lira', 'was equal in value to the French franc (4.5 grams of silver)'),
			book(
				'kelly-cambist-1821',
				339,
				'of the value of the French Franc, which are called Nuove Lire'
			)
		],
		source: 'liganda-itsa'
	}
];

/** The Napoleonic Kingdom of Italy's lira: the French franc's silver. */
const NAPOLEONIC_LIRA_STANDARDS: Standard[] = [
	{
		years: [1806, 1823],
		grams: 4.5,
		tier: 'C',
		how: 'The decree of 21 March 1806 adopted the French currency: 200 lire to the kilogram of silver 900 thousandths fine, 4.5 g fine, as the franc.',
		cites: [
			doc('liganda-itlv', [
				"Metallic Lira: 290.32mg AU fine & 4'500.00mg AG fine",
				'200 Lire to the kilogram of 0.900 silver'
			]),
			wiki(
				'Italian lira',
				'It was introduced by the Napoleonic Kingdom of Italy in 1807 at par with the French franc'
			)
		],
		source: 'liganda-itlv'
	}
];

/** The revolutionary lira of Venice and Lombardy, 1848–49: the Sardinian standard. */
const REVOLUTIONARY_LIRA_STANDARDS: Standard[] = [
	{
		years: [1848, 1849],
		grams: 4.5,
		tier: 'C',
		how: 'The provisional governments coined gold and silver in the Sardinian standard, the lira of 4.5 g of fine silver, at par with the French franc.',
		cites: [
			doc(
				'liganda-itlv',
				'the provisional governments ordered the issuance of gold and silver coins in the Sardinian (Italian) standard'
			),
			wiki(
				'Venetian lira',
				'The Italian lira was reintroduced by the Republic of San Marco in 1848 at par with the French franc'
			)
		],
		source: 'liganda-itlv'
	}
];

/** Tuscany's provisional lira, 1859–60: the Sardinian lira's silver. */
const TUSCAN_LIRA_STANDARDS: Standard[] = [
	{
		years: [1859, 1860],
		grams: 4.5,
		tier: 'C',
		how: 'Equal to the Sardinian lira, 4.5 g of fine silver.',
		cites: [
			wiki(
				'Tuscan fiorino',
				'the fiorino was replaced in 1859 by a provisional currency denominated in "Italian lira", equal to the Sardinian lira'
			)
		],
		source: 'wiki-tuscan-fiorino'
	}
];

/** The lira austriaca: a sixth of the convention thaler (R-120). */
const LOMBARDO_VENETIAN_STANDARDS: Standard[] = [
	{
		years: [1823, 1858],
		grams: 3.89788,
		tier: 'C',
		how: '3.898 g of fine silver, a third of the convention gulden. At the legal 87 Italian lire to 100 it would be 3.915 g (derived), 0.4% more.',
		cites: [
			doc('liganda-itlv', ["3'897.88mg AG fine", '100 : 87 Italian Lire']),
			wiki(
				'Lombardo-Venetian lira',
				'The lira was made of 4.33 grams of silver (with 9/10 of purity).'
			)
		],
		source: 'liganda-itlv'
	}
];

/** Malta's scudo: the Order's silver, then the Sicilian dollar's (R-120). */
const MALTESE_SCUDO_STANDARDS: Standard[] = [
	{
		years: [1755, 1800],
		grams: 9.89378,
		tier: 'C',
		how: 'From about 1755 the scudo was 9.894 g of fine silver. Kelly (1821, p. 250) has the piece of 30 tarì, 2½ scudi, at 458¼ grains, ten twelfths fine: 9.898 g a scudo (derived).',
		cites: [
			doc('liganda-mt', "9'893.78mg AG fine"),
			book('kelly-cambist-1821', 250, 'the silver is to be 10 Carats')
		],
		source: 'liganda-mt'
	},
	{
		years: [1801, 1825],
		grams: (877.75 * 0.06479891 * 12) / 30 / 2.5,
		tier: 'C',
		how: 'The Order’s coins went out of use after 1800, and scudi were counted in Sicilian dollars at 2½ (30 tarì of Malta). That dollar, 12 of the 30 Sicilian tarì in an onza of 877¾ grains of fine silver, held 22.75 g: 9.10 g a scudo (derived). Sterling’s rating of 12 scudi to the pound (1826) is close: 9.4 g at 15½ of silver to one of gold (derived).',
		cites: [
			book('kelly-cambist-1821', 249, [
				'which are now nearly out of circulation',
				'Accounts are kept in this Island in Scudi of 12 Tari'
			]),
			book('kelly-cambist-1821', 313, 'English Grains of fine silver'),
			doc('liganda-mt', 'Rating of the Sicilian 12 Tarì in silver at 2½ Maltese Scudo')
		],
		source: 'kelly-cambist-1821'
	}
];

/** Menelik's birr by its silver (R-119, 2026-12-19). */
const MENELIK_BIRR_STANDARDS: Standard[] = [
	{
		years: [1894, 1936],
		grams: 28.075 * 0.835,
		tier: 'C',
		how: '28.075 g of silver at 835 thousandths, 23.44 g fine (derived), a little more than the Maria Theresa thaler’s 23.39 g. It passed above its silver: about 2 shillings in 1913, 5% more than this. At first few were struck, and many people preferred the thaler.',
		cites: [doc('syb-1913', ['worth about 2s.', 'Menelik piastres (16 to the dollar)'])],
		source: 'syb-1913'
	}
];

/** The Brazilian real from 1747, when the gold peça was raised to 7,040 réis in Brazil (R-024). */
const BRAZIL_PEÇA_STANDARDS: Standard[] = [
	{
		years: [1747, 1807],
		grams: 13.145 / 7040,
		tier: 'B',
		how: 'From 1747 the gold peça of 13.145 g was current at 7,040 réis in Brazil, against 6,400 in Portugal: 0.001867 g of gold a real (derived). The yearly rates from 1808 are within 8% (806 réis to the dollar by gold in 1808, against 742).',
		cites: [
			wiki(
				'Brazilian real (old)',
				'After that date, however, the Brazilian real started to become a separate currency unit when the value of the peça was raised by 10% in Brazil (but not in Portugal) to 7,040 réis.'
			)
		],
		source: 'wiki-brazil-peca'
	}
];

/**
 * The Swedish daler of account, 4 marks (R-024, 2026-12-14): the daler of the silver mark coins to
 * 1624, then the daler kopparmynt, to the reform of 1777. From Edvinsson's Table A4.7, the riksdaler
 * in marks each year (the market rate, or the official one where no market rate is given; 1576 in
 * proper coins), and his silver for the riksdaler coin: 28.06 g to 1539, 25.6 g from 1540, 25.2739 g
 * for 1639–1718 and 25.6973 g from 1719. Rows he interpolated, took as a median or based on silver
 * contents are C; the rest B.
 */
const SWEDISH_MARKS: [number, string, number, 'B' | 'C'][] = [
	[1534, '3.169', 211, 'C'],
	[1535, '3.688', 211, 'B'],
	[1536, '3.5', 211, 'B'],
	[1537, '3.25', 211, 'C'],
	[1538, '3', 211, 'B'],
	[1539, '3.5', 211, 'C'],
	[1540, '4', 211, 'B'],
	[1541, '3.5', 211, 'B'],
	[1542, '3', 211, 'B'],
	[1543, '3', 211, 'B'],
	[1544, '3.5', 211, 'C'],
	[1545, '4', 211, 'B'],
	[1546, '4', 211, 'B'],
	[1547, '4', 211, 'B'],
	[1548, '4', 211, 'B'],
	[1549, '4.125', 211, 'B'],
	[1550, '3.875', 211, 'B'],
	[1551, '3.5', 211, 'B'],
	[1552, '3.5', 211, 'C'],
	[1553, '3.5', 211, 'B'],
	[1554, '4', 211, 'B'],
	[1555, '3.5', 211, 'B'],
	[1556, '3.5', 211, 'B'],
	[1557, '3.5', 211, 'B'],
	[1558, '3.625', 211, 'B'],
	[1559, '3.750', 211, 'B'],
	[1560, '3.750', 211, 'B'],
	[1561, '4', 211, 'B'],
	[1562, '4', 211, 'B'],
	[1563, '4.5', 211, 'B'],
	[1564, '5', 211, 'B'],
	[1565, '6.187', 211, 'C'],
	[1566, '6.187', 211, 'B'],
	[1567, '6.5', 211, 'B'],
	[1568, '7.5', 211, 'B'],
	[1569, '9', 212, 'B'],
	[1570, '10', 212, 'B'],
	[1571, '13.250', 212, 'B'],
	[1572, '20', 212, 'B'],
	[1573, '26', 212, 'B'],
	[1574, '32', 212, 'B'],
	[1575, '28', 212, 'B'],
	[1576, '4', 212, 'B'],
	[1577, '4.250', 212, 'B'],
	[1578, '4.460', 212, 'B'],
	[1579, '4.250', 212, 'B'],
	[1580, '4.250', 212, 'B'],
	[1581, '4.250', 212, 'B'],
	[1582, '4.250', 212, 'B'],
	[1583, '4.250', 212, 'B'],
	[1584, '4.250', 212, 'B'],
	[1585, '4.250', 212, 'B'],
	[1586, '4.5', 212, 'B'],
	[1587, '4.5', 212, 'B'],
	[1588, '4.5', 212, 'B'],
	[1589, '4.5', 212, 'B'],
	[1590, '4.65', 212, 'C'],
	[1591, '4.8', 212, 'B'],
	[1592, '15.75', 212, 'B'],
	[1593, '4.5', 212, 'B'],
	[1594, '4.5', 212, 'B'],
	[1595, '4.444', 212, 'B'],
	[1596, '4.5', 212, 'B'],
	[1597, '4.5', 212, 'B'],
	[1598, '4.5', 212, 'B'],
	[1599, '4.480', 212, 'B'],
	[1600, '4.5', 212, 'B'],
	[1601, '4.6875', 212, 'B'],
	[1602, '4.5', 212, 'B'],
	[1603, '4.5', 212, 'B'],
	[1604, '4.550', 212, 'B'],
	[1605, '4.5', 213, 'B'],
	[1606, '4.5', 213, 'B'],
	[1607, '4.5', 213, 'B'],
	[1608, '5.250', 213, 'B'],
	[1609, '5.250', 213, 'C'],
	[1610, '5.250', 213, 'C'],
	[1611, '6', 213, 'B'],
	[1612, '6', 213, 'B'],
	[1613, '7', 213, 'B'],
	[1614, '6.250', 213, 'B'],
	[1615, '6.5', 213, 'B'],
	[1616, '6.5', 213, 'B'],
	[1617, '6.375', 213, 'B'],
	[1618, '6.625', 213, 'B'],
	[1619, '6.5', 213, 'B'],
	[1620, '6.5', 213, 'B'],
	[1621, '6.5', 213, 'B'],
	[1622, '6.583', 213, 'B'],
	[1623, '6.5', 213, 'B'],
	[1624, '6.5', 213, 'B'],
	[1625, '6.667', 213, 'B'],
	[1626, '7', 213, 'B'],
	[1627, '7', 213, 'B'],
	[1628, '9.5', 213, 'B'],
	[1629, '14.5', 213, 'B'],
	[1630, '15.750', 213, 'B'],
	[1631, '16.240', 213, 'B'],
	[1632, '15.132', 213, 'B'],
	[1633, '14.491', 214, 'B'],
	[1634, '12.961', 214, 'B'],
	[1635, '13.565', 214, 'B'],
	[1636, '13', 214, 'B'],
	[1637, '13.491', 214, 'B'],
	[1638, '13', 214, 'B'],
	[1639, '14.5', 214, 'B'],
	[1640, '15', 214, 'B'],
	[1641, '15', 214, 'B'],
	[1642, '15', 214, 'B'],
	[1643, '15', 214, 'B'],
	[1644, '15.021', 214, 'B'],
	[1645, '16', 214, 'B'],
	[1646, '15.789', 214, 'B'],
	[1647, '15.041', 214, 'B'],
	[1648, '15.575', 214, 'B'],
	[1649, '16', 214, 'B'],
	[1650, '16', 214, 'B'],
	[1651, '16', 214, 'B'],
	[1652, '16', 214, 'B'],
	[1653, '16', 214, 'B'],
	[1654, '16', 214, 'B'],
	[1655, '16.301', 214, 'B'],
	[1656, '16.562', 214, 'B'],
	[1657, '16.695', 214, 'B'],
	[1658, '17.031', 214, 'B'],
	[1659, '17.457', 214, 'B'],
	[1660, '17.726', 214, 'B'],
	[1661, '18.187', 214, 'B'],
	[1662, '18.25', 214, 'B'],
	[1663, '18.56', 214, 'B'],
	[1664, '19.907', 214, 'B'],
	[1665, '21.207', 214, 'B'],
	[1666, '21', 214, 'B'],
	[1667, '21', 214, 'B'],
	[1668, '21.047', 214, 'B'],
	[1669, '21.031', 214, 'B'],
	[1670, '21', 214, 'B'],
	[1671, '21', 215, 'B'],
	[1672, '21', 215, 'B'],
	[1673, '21.068', 215, 'B'],
	[1674, '21.533', 215, 'B'],
	[1675, '23.398', 215, 'B'],
	[1676, '24.978', 215, 'B'],
	[1677, '26.164', 215, 'B'],
	[1678, '26.833', 215, 'B'],
	[1679, '27', 215, 'B'],
	[1680, '27.135', 215, 'B'],
	[1681, '24.884', 215, 'B'],
	[1682, '24.979', 215, 'B'],
	[1683, '25.14', 215, 'B'],
	[1684, '25', 215, 'B'],
	[1685, '25.062', 215, 'B'],
	[1686, '24.241', 215, 'B'],
	[1687, '25.25', 215, 'B'],
	[1688, '25.25', 215, 'B'],
	[1689, '25.25', 215, 'B'],
	[1690, '25.25', 215, 'B'],
	[1691, '24.749', 215, 'B'],
	[1692, '25', 215, 'B'],
	[1693, '24.75', 215, 'B'],
	[1694, '25', 215, 'B'],
	[1695, '25', 215, 'B'],
	[1696, '27.016', 215, 'C'],
	[1697, '27.187', 215, 'B'],
	[1698, '26.535', 215, 'C'],
	[1699, '24.864', 215, 'C'],
	[1700, '25.747', 215, 'C'],
	[1701, '24.989', 215, 'C'],
	[1702, '24.611', 215, 'C'],
	[1703, '26.463', 215, 'C'],
	[1704, '26.244', 215, 'C'],
	[1705, '26.186', 215, 'B'],
	[1706, '26.259', 215, 'B'],
	[1707, '26.146', 215, 'B'],
	[1708, '26.25', 215, 'B'],
	[1709, '26.244', 215, 'C'],
	[1710, '26.244', 216, 'C'],
	[1711, '26', 216, 'B'],
	[1712, '26.244', 216, 'C'],
	[1713, '26.244', 216, 'C'],
	[1714, '25.723', 216, 'C'],
	[1715, '25', 216, 'B'],
	[1716, '26', 216, 'B'],
	[1717, '34.273', 216, 'C'],
	[1718, '52.625', 216, 'C'],
	[1719, '41.405', 216, 'B'],
	[1720, '40.314', 216, 'B'],
	[1721, '37.775', 216, 'C'],
	[1722, '38.103', 216, 'C'],
	[1723, '36.576', 216, 'C'],
	[1724, '36.44', 216, 'C'],
	[1725, '34', 216, 'B'],
	[1726, '34.712', 216, 'C'],
	[1727, '35.696', 216, 'C'],
	[1728, '36', 216, 'B'],
	[1729, '36', 216, 'B'],
	[1730, '36', 216, 'C'],
	[1731, '36', 216, 'C'],
	[1732, '36', 216, 'C'],
	[1733, '36', 216, 'B'],
	[1734, '36.634', 216, 'B'],
	[1735, '36.75', 216, 'B'],
	[1736, '37.614', 216, 'B'],
	[1737, '37.234', 216, 'C'],
	[1738, '37.25', 216, 'B'],
	[1739, '37.161', 216, 'C'],
	[1740, '37.779', 216, 'B'],
	[1741, '38.02', 216, 'B'],
	[1742, '38.456', 216, 'B'],
	[1743, '40.025', 216, 'B'],
	[1744, '41.531', 216, 'B'],
	[1745, '40.949', 217, 'B'],
	[1746, '40', 217, 'B'],
	[1747, '44.384', 217, 'B'],
	[1748, '46.258', 217, 'B'],
	[1749, '46.497', 217, 'B'],
	[1750, '45.389', 217, 'B'],
	[1751, '41.55', 217, 'B'],
	[1752, '41.643', 217, 'B'],
	[1753, '40.411', 217, 'B'],
	[1754, '40.795', 217, 'B'],
	[1755, '40.759', 217, 'B'],
	[1756, '42.97', 217, 'B'],
	[1757, '44.572', 217, 'B'],
	[1758, '52.618', 217, 'B'],
	[1759, '56.754', 217, 'B'],
	[1760, '64.067', 217, 'B'],
	[1761, '71.654', 217, 'B'],
	[1762, '84.994', 217, 'B'],
	[1763, '87.701', 217, 'B'],
	[1764, '91.702', 217, 'B'],
	[1765, '87.461', 217, 'B'],
	[1766, '76.417', 217, 'B'],
	[1767, '59.894', 217, 'B'],
	[1768, '50.172', 217, 'B'],
	[1769, '60.692', 217, 'B'],
	[1770, '68.916', 217, 'B'],
	[1771, '67.371', 217, 'B'],
	[1772, '72.614', 217, 'B'],
	[1773, '82.143', 217, 'B'],
	[1774, '78.584', 217, 'B'],
	[1775, '72.478', 217, 'B'],
	[1776, '71.594', 217, 'B']
];

const riksdalerSilver = (year: number) =>
	year < 1540 ? 28.06 : year < 1639 ? 25.6 : year < 1719 ? 25.2739 : 25.6973;

const SWEDISH_DALER_STANDARDS: Standard[] = SWEDISH_MARKS.map(([year, marks, page, tier]) => ({
	years: [year, year],
	grams: (riksdalerSilver(year) * 4) / Number(marks),
	tier,
	how: `In ${year} the riksdaler, ${riksdalerSilver(year)} g of silver, went for ${marks} marks${year >= 1624 ? ' kopparmynt' : ''}: a daler of 4 marks held ${((riksdalerSilver(year) * 4) / Number(marks)).toFixed(3)} g (derived).`,
	cites: [
		book('edvinsson-2010', page, ['Riksdaler in marks 1534–1776', marks]),
		...(year === 1534 || year === 1540 || year === 1639 || year === 1719
			? [
					book(
						'edvinsson-2010',
						year < 1639 ? 142 : 165,
						year < 1639
							? 'At first the fine silver content of one daler was 28.06 grams. From 1540 it was reduced to 25.6 grams'
							: 'the assumption in this study is that the riksdaler coin contained 25.2739 grams of fine silver in 1639–1718, and 25.6973 grams in 1719–1830.'
					)
				]
			: [])
	],
	source: 'edvinsson-2010'
}));

/**
 * The real by Portugal's gold coins, 1457–1687 (R-195, R-197): their weight, fineness and price in réis at
 * each change, from Teixeira de Aragão. The mark of 4,608 grãos is 229.5 g, half the arrátel of 459 g weighed
 * at the Lisbon mint in 1815 (his tomo I, p. 40). A price counts from the year it held for more than half of.
 * In 1688 his coin, at 102,400 réis to the mark of 22 carats, holds the same gold as the moidore below.
 *
 * C where the coin's price and the metal's were apart: from 1609, when Castile raised gold's price and Portugal
 * didn't, and from 1642, when the crown's wars raised the coin above what the mint paid for gold.
 */
const ARAGAO = (page: number, leaf: number, quote: string | string[]) =>
	read(
		`Teixeira de Aragão, A. C. (1875). Descripção geral e historica das moedas cunhadas em nome dos reis, regentes e governadores de Portugal, tomo I, p. ${page}`,
		`https://archive.org/details/descripogera01araguoft/page/n${leaf}`,
		quote
	);
const ARAGAO_II = (page: number, leaf: number, quote: string | string[]) =>
	read(
		`Teixeira de Aragão, A. C. (1877). Descripção geral e historica das moedas cunhadas em nome dos reis, regentes e governadores de Portugal, tomo II, p. ${page}`,
		`https://archive.org/details/descripogera02araguoft/page/n${leaf}`,
		quote
	);
const PORTUGUESE_MARK = book('henriques-2008', 45, 'Portuguese marks of pure gold (229.5 g)');
const MARK_GRAOS = 4608;
/** Fine gold in a weight of grãos at a fineness in carats. */
const fineGold = (graos: number, carats: number) => ((graos * 229.5) / MARK_GRAOS) * (carats / 24);
const CRUZADO_GOLD = fineGold(71.25, 23.75);

/** The cruzado of 23¾ carats, by its price in réis, with the lowest and highest price where there are any. */
const cruzado = (
	years: [Year, Year],
	reis: number,
	what: string,
	cites: Citation[],
	{ prices, tier = 'B' }: { prices?: [number, number]; tier?: Tier } = {}
): Standard => ({
	years,
	grams: CRUZADO_GOLD / reis,
	...(prices ? { low: CRUZADO_GOLD / prices[1], high: CRUZADO_GOLD / prices[0] } : {}),
	tier,
	how: `The gold cruzado weighed 71¼ grãos (3.549 g) at 23¾ carats, ${CRUZADO_GOLD.toFixed(3)} g of fine gold. ${what} That is ${(CRUZADO_GOLD / reis).toFixed(5)} g a real (derived).`,
	cites: [...cites, PORTUGUESE_MARK],
	source: 'aragao-1875'
});

/** Later gold, by the réis struck from a mark of it; `metal` is a lower price the mark had as metal. */
const goldMark = (
	years: [Year, Year],
	reis: number,
	carats: number,
	tier: Tier,
	what: string,
	cites: Citation[],
	{ low, metal }: { low?: number; metal?: number } = {}
): Standard => {
	const grams = fineGold(MARK_GRAOS, carats) / reis;
	return {
		years,
		grams,
		...(low ? { low, high: grams } : {}),
		...(metal ? { low: grams, high: fineGold(MARK_GRAOS, carats) / metal } : {}),
		tier,
		how: `${what} That is ${grams.toFixed(5)} g of fine gold a real (derived).`,
		cites: [...cites, PORTUGUESE_MARK],
		source: years[0] < 1642 ? 'aragao-1875' : 'aragao-1877'
	};
};

const CRUZADO_1457 = ARAGAO(230, 237, [
	'O n.º 4 é o cruzado de oiro de 23 3/4 quilates, entrando 64 64/95 peças em marco, tendo de peso cada uma 71 1/4 grãos; o seu valor primitivo foi de 253 reaes brancos.'
]);
const CRUZADO_1460 = ARAGAO(230, 237, [
	'ficavam os cruzados a 255 reaes',
	'O valor do cruzado foi subindo gradualmente. Na lei de 16 de setembro de 1472 encontra-se com o preço de 324 reaes brancos'
]);
const CRUZADO_MANUEL = ARAGAO(252, 259, [
	'Entravam approximadamente 64½ peças em marco, e pesava cada uma 71¼ grãos. N’este reinado o seu valor foi de 390 reaes brancos, e em 1517 subiram a 400 reaes.'
]);
const CRUZADO_FINENESS = ARAGAO(249, 256, 'Cruzado, N de 23¾ quilates.');
const LAW_OF_1538 = ARAGAO(267, 274, [
	'foi feita a lei de 26 de novembro de 1538, a qual suspende a cunhagem dos portuguezes, e que os cruzados se continuassem a lavrar do mesmo peso, mas de liga de 22 5/8 quilates largos, e no valor, cada um, de 400 reaes',
	'o n.º 3 devia ter sido lavrado anteriormente com o toque de 23 3/4 quilates, como os de el-rei D. Manuel'
]);

const CRUZADO_STANDARDS: Standard[] = [
	cruzado(
		[1457, 1460],
		253,
		'Afonso V’s first, of 1457, passed for 253 réis, and for 255 from August 1460.',
		[CRUZADO_1457, CRUZADO_1460]
	),
	cruzado(
		[1461, 1472],
		(255 + 324) / 2,
		'Its price rose “gradually” from 255 réis in 1460 to 324 by the law of September 1472. The years between aren’t given, so the middle, 289½, is used for all of them, with the two ends as the range.',
		[CRUZADO_1457, CRUZADO_1460],
		{ prices: [255, 324], tier: 'D' }
	),
	cruzado(
		[1473, 1489],
		324,
		'It passed for 324 réis from September 1472 until the law of 25 December 1489.',
		[
			CRUZADO_1457,
			CRUZADO_1460,
			ARAGAO(243, 250, [
				'A lei de 25 de dezembro de 1489 parece recapitular no começo disposições decretadas anteriormente, pois falla nos cruzados lavrados pelo toque, peso e valia dos de seu pae, que eram de 324 reaes brancos'
			])
		]
	),
	cruzado(
		[1490, 1495],
		380,
		'The law of 25 December 1489 set it at 380 réis. The chronicler Resende gives 390, perhaps for the end of the reign.',
		[
			CRUZADO_1457,
			ARAGAO(242, 249, [
				'Em 1489 foram mandados correr por 380 reaes brancos. Garcia de Resende lhe dá o preço de 390 reaes, o que teria logar no fim d’este reinado.'
			])
		],
		{ prices: [380, 390] }
	),
	cruzado(
		[1496, 1516],
		390,
		'It passed for 390 réis until 1517. Changers gave 385 when it was plentiful, and it later cost 410 when it was scarce.',
		[
			CRUZADO_MANUEL,
			ARAGAO(252, 259, [
				'valendo 390 reaes se dava para os trocarem 5 reaes, ficando assim reputados em 385 reaes, mas que depois foram escasseando, e quem os precisava comprava-os por 410 reaes'
			]),
			CRUZADO_FINENESS
		],
		{ prices: [385, 410] }
	),
	cruzado(
		[1517, 1538],
		400,
		'It passed for 400 réis from 1517. The law of November 1538 kept that price and lowered the gold’s fineness.',
		[CRUZADO_MANUEL, CRUZADO_FINENESS, LAW_OF_1538]
	),
	{
		years: [1539, 1554],
		grams: fineGold(71.25, 22.625) / 400,
		low: fineGold(71.5 + 3 / 32, 22.125) / 400,
		high: fineGold(71.25, 22.625) / 400,
		tier: 'B',
		how: `From November 1538 the cruzado kept its weight of 71¼ grãos (3.549 g) and its price of 400 réis, at 22⅝ carats: ${(fineGold(71.25, 22.625) / 400).toFixed(5)} g of fine gold a real (derived). The cruzado with the Calvary cross, struck some years later, was of 22⅛ carats and a little heavier, 2% less gold.`,
		cites: [
			LAW_OF_1538,
			ARAGAO(281, 288, [
				'Cruzados com a cruz do monte calvario, de oiro de 22 1/8 quilates e o peso de 71 1/2 grãos e 3/4 de oitavo de grão'
			]),
			PORTUGUESE_MARK
		],
		source: 'aragao-1875'
	},
	goldMark(
		[1555, 1608],
		30_000,
		22.125,
		'B',
		'By the law of 10 June 1555 a mark of gold (229.5 g) at 22⅛ carats made 30 São Vicentes of 1,000 réis. Later coins kept the 30,000 réis to the mark.',
		[
			ARAGAO(268, 275, [
				'determina, com relação ás de oiro, se fizessem de 22 1/8 quilates',
				'O marco de oiro assim amoedado passava por esta lei ao preço de 30:000 reaes.'
			]),
			ARAGAO(312, 319, [
				'A modificação de cunho não alterou o preço do marco de oiro amoedado, que foi sempre de 30:000 reaes no reinado dos tres Filippes.'
			])
		]
	),
	goldMark(
		[1609, 1641],
		30_000,
		22.125,
		'C',
		'A mark of gold (229.5 g) at 22⅛ carats was still coined into 30,000 réis, until João IV. But in January 1609 Castile, under the same king, raised its own gold to 29,920 maravedís the mark of 22 carats. At 40 réis to the Castilian real of 34 maravedís that is 35,200 réis, so gold was probably worth more than its legal price in Portugal. The lower figure follows Castile’s price.',
		[
			ARAGAO(320, 327, [
				'A moeda de oiro continuou-se a lavrar pela lei de 18 de fevereiro de 1584, conservando o preço de 30:000 reaes o marco até D. João IV',
				'O oiro era tambem de 22 1/8 quilates.',
				'Em 1 de janeiro de 1609 acrescentou o valor á moeda de oiro, passando o marco amoedado de 22 quilates a 29:920 maravedises'
			]),
			ARAGAO(321, 328, [
				'a cunhagem das moedas de oitenta e quarenta reaes',
				'dos reales singellos de Castella, que lhe correspondiam em valor'
			])
		],
		{ low: fineGold(MARK_GRAOS, 22) / ((29_920 / 34) * 40) }
	),
	goldMark(
		[1642, 1645],
		56_250,
		22,
		'C',
		'By the decree of 29 March 1642 a mark of gold (229.5 g) at 22 carats made 18¾ coins of four cruzados, now 3,000 réis each. The mint paid 660 réis an oitava for uncoined gold, 42,240 the mark, which gives the higher figure.',
		[
			ARAGAO_II(15, 38, [
				'os quatro cruzados n.º 1, no valor de 3$000 réis, pesavam como os dos Filippes 246 1/3 grãos, entrando 18 3/4 peças em marco',
				'devia ser pesada e posta em lei de 22 quilates',
				'O oiro do mesmo quilate, sem ser amoedado, pagar-se-hia a 660 réis a oitava'
			])
		],
		{ metal: 660 * 64 }
	),
	goldMark(
		[1646, 1662],
		18.75 * 3500,
		22,
		'C',
		'In May 1646 the coin of four cruzados, 18¾ to the mark (229.5 g) of 22 carats, was let pass for 3,500 réis. The mint paid 48,960 réis for a mark of uncoined gold, which gives the higher figure.',
		[
			ARAGAO_II(16, 39, [
				'pagar o oiro que ali levassem por mais 32 ½ réis em oitava do preço até ali estabelecido, ficando assim o marco a 48$960 réis',
				'por essa occasião se permittiu que as moedas de quatro cruzados de 3$000 réis corressem a 3$500'
			]),
			ARAGAO_II(15, 38, 'entrando 18 3/4 peças em marco')
		],
		{ metal: 48_960 }
	),
	goldMark(
		[1663, 1667],
		18.75 * 4000,
		22,
		'C',
		'From 20 November 1662 the coin of four cruzados, 18¾ to the mark (229.5 g) of 22 carats, was countermarked to pass for 4,000 réis. Goldsmiths’ work was priced at 940 réis an oitava in December 1663, 60,160 the mark, which gives the higher figure.',
		[
			ARAGAO_II(36, 59, [
				'Só a 20 de novembro de 1662 se levou a effeito o augmento na moeda de oiro, imprimindo-se-lhe uma contramarca, para as de quatro cruzados, que valiam 3$500 réis, passarem a 4$000 réis'
			]),
			ARAGAO_II(37, 60, [
				'A 17 de dezembro ordenou-se que o oiro lavrado pelos ourives seria de 22 quilates e do preço de 940 réis a oitava. Reputava-se assim o marco, manufacturado em obra pelos ourives, em 60$160 réis'
			]),
			ARAGAO_II(15, 38, 'entrando 18 3/4 peças em marco')
		],
		{ metal: 60_160 }
	),
	goldMark(
		[1668, 1676],
		18.75 * 4400,
		22,
		'C',
		'By the law of 12 April 1668 the coin of 4,000 réis, 18¾ to the mark (229.5 g) of 22 carats, passed for 4,400. The mint paid 1,200 réis an oitava for uncoined gold, 76,800 the mark, which gives the higher figure.',
		[
			ARAGAO_II(51, 74, 'deu em resultado a lei de 12 de abril do mesmo anno'),
			ARAGAO_II(52, 75, [
				'na qual as moedas de oiro de 4$000 réis passaram a valer 4$400 réis',
				'Ordenou-se a 10 de outubro que o oiro dos dobrões hespanhoes, e em pasta, sendo de lei de 22 quilates, se pagasse nas casas de moeda a 1$200 réis a oitava'
			]),
			ARAGAO_II(15, 38, 'entrando 18 3/4 peças em marco')
		],
		{ metal: 1200 * 64 }
	),
	goldMark(
		[1677, 1687],
		(64 / 3) * 4000,
		22,
		'C',
		'By the order of 24 March 1677 a mark of gold (229.5 g), taken at 22 carats as before, made 21⅓ new coins of 4,000 réis, of 216 grãos each. In August 1688 the coin was raised to 4,800 réis.',
		[
			ARAGAO_II(53, 76, [
				'determinando que na nova fundição as moedas de oiro tivessem o valor de 4$000 réis',
				'entrando no marco 21 1/3 peças de 4$000 réis, devendo pesar cada uma 216 grãos'
			]),
			ARAGAO_II(57, 80, [
				'A lei de 4 de agosto de 1688 levantou 20 por cento ao valor corrente da moeda de prata e oiro; por isso as moedas da fabrica nova de 4$000 réis, n.º 13, subiram a 4$800 réis'
			])
		]
	)
];

const PEÇA_STANDARDS: Standard[] = [
	{
		years: [1688, 1721],
		grams: 9.86 / 4800,
		tier: 'C',
		how: 'The moidore series of 1688–1732: the moeda d’ouro, stamped 4,000 réis but valued 20% higher at 4$800, held 9.86 g of fine gold, 0.002054 g a real (derived), the same as the peça’s after 1722. Its first year is taken as the series’ start (R-024, 2026-12-17).',
		cites: [
			wiki('Portuguese real', [
				'Gold coins issued during the Brazilian Gold Rush of the 18th century belonged to either the moidore series of 1688–1732 or the joannese series of 1722–1835.',
				'stamped 4,000 réis but actually valued 20% higher or 4,800 réis (4$800).',
				'This coin weighed 3⁄8 onça (explained below) and contained 9.86 g fine gold.'
			])
		],
		source: 'wiki-portuguese-peca'
	},
	{
		years: [1722, 1800],
		grams: 13.145 / 6400,
		tier: 'B',
		how: 'The gold peça of the Joannese series, half an onça of 28.68 g at 22 carats, was valued at 6$400 réis until 1826: 13.145 g of fine gold, 0.002054 g a real (derived). Godinho’s silver real (Allen–Unger) is about a fifth lower, the silver coin being undervalued against the gold.',
		cites: [
			wiki('Portuguese real', [
				'gold coins were issued instead in binary fractions of the gold onça (or ounce), which contained 28.68 g of 22-karat or 91.7% fine gold, and which was valued at 12$800.',
				'The most familiar coin of this series is the peça or 1⁄2 onça worth 6$400.',
				'the gold peça of 13.145 g fine gold was raised in value from 6$400 to 7$500 in 1826'
			])
		],
		source: 'wiki-portuguese-peca'
	}
];

/**
 * The Flemish pound of 240 groten (R-024, 2026-12-14), from Munro's table of the groot's pure
 * silver at each mint ordinance, 1300–1482 (Table 1A). Each year takes the ordinance in force on
 * 1 July, B. Allen–Unger's Flemish groat (source unknown) is not used: it matches Munro to 1%
 * until 1392, then misses the changes of 1409–1428 and runs 40–50% above him from 1434.
 */
const flemish = (
	years: [Year, Year],
	groot: number,
	ordinance: string,
	page: number,
	row: string
): Standard => ({
	years,
	grams: 240 * groot,
	tier: 'B',
	how: `The groot held ${groot} g of pure silver under the ordinance of ${ordinance} (Munro), so the pound of 240 groten ${(240 * groot).toFixed(1)} g (derived).`,
	cites: [book('munro-2009', page, row)],
	source: 'munro-2009'
});
const FLEMISH_STANDARDS: Standard[] = [
	flemish([1300, 1331], 3.7944, '1300-4-2', 44, '1300-4-2 11 11.50 95.660% 59.133 3.7944'),
	flemish([1332, 1336], 3.4843, '1332-3-13', 44, '1332-3-13 10 6.00 85.417% 57.500 3.4843'),
	flemish([1337, 1342], 2.9077, '1337-5-25', 44, '1337-5-25 9 0.00 75.000% 60.500 2.9077'),
	flemish([1343, 1345], 2.3692, '1343-4-16', 44, '1343-4-16 8 0.00 66.667% 66.000 2.3692'),
	flemish([1346, 1346], 2.2705, '1346-1-20', 44, '1346-1-20 7 16.00 63.889% 66.000 2.2705'),
	flemish([1347, 1350], 2.0669, '1346-11-24', 44, '1346-11-24 6 23.50 58.160% 66.000 2.0669'),
	flemish([1351, 1353], 1.925, '1351-5-28', 44, '1351-5-28 6 12.00 54.167% 66.000 1.9250'),
	flemish([1354, 1354], 1.834, '1353-9-7', 45, '1353-9-7 6 8.00 52.778% 67.500 1.8340'),
	flemish([1355, 1359], 1.7469, '1354-12-20', 45, '1354-12-20 6 4.00 51.389% 69.000 1.7469'),
	flemish([1360, 1361], 1.6754, '1359-10-22', 45, '1359-10-22 6 0.00 50.000% 70.000 1.6754'),
	flemish([1362, 1363], 1.6289, '1361-12-4', 45, '1361-12-4 6 0.00 50.000% 72.000 1.6289'),
	flemish([1364, 1364], 1.5036, '1363-12-1', 45, '1363-12-1 6 0.00 50.000% 78.000 1.5036'),
	flemish([1365, 1367], 1.3717, '1365-4-12', 45, '1365-4-12 8 0.00 66.667% 114.000 1.3717'),
	flemish([1368, 1368], 1.2859, '1368-1-21', 45, '1368-1-21 7 12.00 62.500% 114.000 1.2859'),
	flemish([1369, 1369], 1.2288, '1369-4-21', 45, '1369-4-21 7 4.00 59.722% 114.000 1.2288'),
	flemish([1370, 1372], 1.1728, '1369-9-22', 45, '1369-9-22 6 0.00 50.000% 100.000 1.1728'),
	flemish([1373, 1379], 1.1145, '1373-6-18', 45, '1373-6-18 6 12.00 54.167% 114.000 1.1145'),
	flemish([1380, 1383], 1.011, '1380-1-30', 45, '1380-1-30 6 0.00 50.000% 116.000 1.0110'),
	flemish([1384, 1384], 0.9689, '1383-9-12', 45, '1383-9-12 5 18.00 47.917% 116.000 0.9689'),
	flemish([1385, 1386], 1.1728, '1384-9-10', 45, '1384-9-10 6 0.00 50.000% 100.000 1.1728'),
	flemish([1387, 1388], 0.8486, '1387-4-3', 45, '5 4.00 43.056% 119.000 0.8486'),
	flemish([1389, 1389], 0.7808, '1388-10-1', 46, '1388-10-1 4 20.00 40.278% 121.000 0.7808'),
	flemish([1390, 1409], 1.018, '1389-12-20', 46, '1389-12-20 5 0.00 41.667% 96.000 1.0180'),
	flemish([1410, 1416], 1.1822, '1409-8-17', 46, '1409-8-17 5 0.00 41.667% 82.667 1.1822'),
	flemish([1417, 1417], 0.9581, '1416-12-6', 46, '1416-12-6 4 4.00 34.722% 85.000 0.9581'),
	flemish([1418, 1428], 0.8498, '1418-6-12', 46, '1418-6-12 5 0.00 41.667% 115.000 0.8498'),
	flemish([1429, 1433], 0.7486, '1428-11-7', 46, '1428-11-7 4 12.00 37.500% 117.500 0.7486'),
	flemish([1434, 1465], 0.8144, '1433-10-12', 46, '1433-10-12 6 0.00 50.000% 144.000 0.8144'),
	flemish([1466, 1467], 0.7031, '1466-5-23', 46, '1466-5-23 5 0.00 41.667% 139.000 0.7031'),
	flemish([1468, 1474], 0.6766, '1467-10-13', 46, '1467-10-13 4 12.00 37.500% 130.000 0.6766'),
	flemish([1475, 1477], 0.5968, '1474-12-10', 46, '1474-12-10 4 0.00 33.333% 131.000 0.5968'),
	flemish([1478, 1482], 0.5222, '1477-9-20', 46, '1477-9-20 3 12.00 29.167% 131.000 0.5222'),
	flemish([1483, 1484], 0.4663, '1482-7', 46, '1482-7 3 3.00 26.042% 131.000 0.4663')
];

const KIEVAN_RUS = (quote: string | string[]) => wiki("Money of Kievan Rus'", quote);
/** The grivna of kuna: 25 kuny of 2 g, then 50 of 1 g (Wikipedia, "Money of Kievan Rus'"). */
const GRIVNA_KUN_STANDARDS: Standard[] = [
	{
		years: [1001, 1100],
		grams: 50,
		tier: 'D',
		how: '25 kuny of 2 g of silver: “1 kuna = 2 g of silver = 1/25 grivna” in the tenth and eleventh centuries, 50 g (derived). The silver’s fineness is not given and is taken as fine.',
		cites: [
			KIEVAN_RUS([
				'The early grivna could be divided into 20 nogatÿ, 25 kunÿ, or 50 rezanÿ.',
				"As the currency of Kievan Rus', kuna was 1/25 grivna in the 10th–11th centuries, 1/50 grivna before the beginning of the 13th century.",
				'1 kuna = 2 g of silver = 1/25 grivna = 2 rezanas = 6 vekshas.'
			])
		],
		source: 'wiki-kievan-rus-money'
	},
	{
		years: [1101, 1199],
		grams: 50,
		tier: 'E',
		how: 'In the twelfth century the kuna “became twice as light and was not 1/25, but 1/50 grivna”: 50 kuny of about 1 g, still about 50 g (derived), as the rezana, half the old kuna, came to equal the kuna.',
		cites: [
			KIEVAN_RUS([
				'in the 12th century equated to kuna due to the fact that kuna became twice as light and was not 1/25, but 1/50 grivna.'
			])
		],
		source: 'wiki-kievan-rus-money'
	}
];
const GRIVNA_STANDARDS: Standard[] = [
	{
		years: [1001, 1399],
		grams: 204,
		low: 140,
		high: 204,
		tier: 'D',
		how: 'The grivna of silver: a Novgorod ingot of 204 g (the Kievan grivna 140–165 g, the low end), its fineness not given and taken as fine, from the eleventh century until coins replaced the ingots in the fourteenth.',
		cites: [
			GRIVNA([
				"was a currency as well as a measure of weight used in Kievan Rus' and other states in Eastern Europe from the 11th century.",
				'The weight of the Kievan grivna was around 140–165 g',
				'The Novgorod grivna had the weight 204 grams',
				'the currency system of silver bullions and furs was becoming obsolete.'
			])
		],
		source: 'wiki-grivna'
	}
];
const MUSCOVY_EARLY: Standard[] = [
	{
		years: [1400, 1400],
		grams: 216 * 0.8,
		tier: 'D',
		how: 'The ruble of account when Moscow began coining: 216 dengas of about 0.8 g, 172.8 g (derived; the dengas’ fineness not given). The year is taken as 1400.',
		cites: [
			GRIVNA([
				"Since the 14th century, when coins started to be minted in northeastern Rus' (firstly in Moscow)",
				'Thus one account ruble was equal to 216 denga coins (each weighted about 0.8 gram).'
			])
		],
		source: 'wiki-grivna'
	},
	{
		years: [1490, 1534],
		grams: 200 * 0.4,
		tier: 'D',
		how: 'By the later fifteenth and early sixteenth centuries: 200 Moscow dengas of 0.4 g, or 100 Novgorod dengas, 80 g (derived; fineness not given).',
		cites: [
			GRIVNA([
				'In the 15th century, the Moscow denga fell as low as 0.4 gram, while the Novgorod denga remained the same.',
				'Thus since the later 15th – the early 16th centuries one account ruble was equal to 100 Novgorod dengas (later known as kopeks) or to 200 Moscow dengas.'
			])
		],
		source: 'wiki-grivna'
	}
];
const KOPEK_HUNDRED = doc('ruwiki-glinskaya', '100 новгородок составляли 1 рубль');
const KOPEK_FINE = 0.96;
const MUSCOVY_STANDARDS: Standard[] = [
	{
		years: [1535, 1605],
		grams: 100 * 0.68 * KOPEK_FINE,
		tier: 'C',
		how: 'A hundred kopeks of 0.68 g (the Novgorod denga of the 1535 reform, double the Moscow denga’s 0.34 g) at 960 fine: 65.28 g of silver to the ruble (derived).',
		cites: [
			WIRE([
				'московская денга с изображением всадника с саблей и весом в 0,34 г и новгородская денга удвоенного веса',
				'серебра 960-й пробы'
			]),
			doc('ruwiki-kopeika', 'Первоначальный вес серебряной копейки составлял 0,68 г.'),
			KOPEK_HUNDRED
		],
		source: 'ruwiki-kopek'
	},
	{
		years: [1613, 1625],
		grams: 100 * 0.47 * KOPEK_FINE,
		tier: 'C',
		how: 'The Time of Troubles cut the kopek from 0.68 g to 0.47 g, a standard Michael kept from 1613; at 960 fine, 45.12 g to the ruble (derived). 1606–1612, when the weight fell step by step, are interpolated.',
		cites: [
			WIRE([
				'вес чеканившихся копеек последовательно уменьшался с 0,68 до 0,47 г',
				'но оставил облегчённую монетную стопу'
			]),
			KOPEK_HUNDRED
		],
		source: 'ruwiki-kopek'
	},
	{
		years: [1626, 1680],
		grams: 100 * 0.47 * KOPEK_FINE,
		tier: 'D',
		how: 'The same 0.47 g kopek, but from 1626 the mints stopped refining the silver, so its fineness varied with the metal they had: 45.12 g is an upper bound (derived). The copper kopeks of 1654–63 are left out; they were withdrawn at 100 to one silver kopek.',
		cites: [
			WIRE([
				'теперь на монетных дворах перестали выжигать примеси из серебра',
				'монеты обменены на серебряные по курсу 100:1'
			])
		],
		source: 'ruwiki-kopek'
	},
	{
		years: [1681, 1695],
		grams: 100 * 0.42 * KOPEK_FINE,
		low: 100 * 0.39 * KOPEK_FINE,
		high: 100 * 0.48 * KOPEK_FINE,
		tier: 'D',
		how: 'The 1681 standard of 0.42 g (coins weighed 0.39–0.41 g), at most 960 fine: 40.32 g to the ruble (derived). The article “Копейка” gives 0.48 g until 1696, which sets the top of the range.',
		cites: [
			WIRE([
				'Нормативный вес копейки декларируется в 0,42 грамма',
				'реальный же вес монет был ещё меньше: 0,39-0,41 г'
			]),
			doc('ruwiki-kopeika', 'Вес серебряной копейки до 1696 года составлял 0,48 г.')
		],
		source: 'ruwiki-kopek'
	},
	{
		years: [1696, 1703],
		grams: 100 * 0.28 * KOPEK_FINE,
		tier: 'D',
		how: 'The kopek’s actual weight had fallen to 0.28 g, with its fineness lowered too: 26.88 g to the ruble at 960 fine is an upper bound (derived).',
		cites: [
			WIRE(
				'фактический вес проволочных копеек падает до 0,28 г, одновременно снижается и проба металла'
			),
			doc('ruwiki-kopeika', 'С 1696 года её вес был уменьшен и уже составлял 0,28 г.')
		],
		source: 'ruwiki-kopek'
	}
];
/** The daric itself (R-024, 2026-12-14): 8.4 g at 95.83% gold, from about 500 BCE to 330 BCE. */
const DARIC_GOLD = wiki('Daric', [
	'Darius I (521–486 BC) introduced a new thick gold coin which had a standard weight of 8.4 grams',
	'The gold used in the coins was of very high quality with a purity of 95.83%'
]);
const DARIC_DATED = wiki(
	'Siglos',
	'by around 500 BCE, a clay tablet, issued in year 22 of the reign of Darius I, contained the impression on clay of two Type II Sigloi'
);
const DARIC_STANDARDS: Standard[] = [
	{
		years: [-499, -329],
		grams: 8.4 * 0.9583,
		low: 8.1 * 0.9583,
		high: 8.5 * 0.9583,
		tier: 'C',
		how: `Darius’s daric of 8.4 g (8.10–8.50 g) at 95.83% gold: ${(8.4 * 0.9583).toFixed(2)} g of gold (derived). From about 500 BCE, when a tablet of Darius’s 22nd year bears the new coins’ impression, to Alexander’s conquest in 330 BCE.`,
		cites: [DARIC_GOLD, DARIC_CITES[2]!, DARIC_DATED, DARIC_CITES[3]!],
		source: 'wiki-daric'
	}
];
/**
 * The Sasanian drachm's silver by reign (R-184, 2027-01-01): weights from Alram and Schindel, and the share of
 * silver from Gordus's figure 5, which plots each coin by king, read to about 1% (the medians are derived).
 */
const GORDUS_SASANIAN = read(
	'Gordus, A. A. (1972). Neutron activation analysis of coins and coin-streaks. University of Michigan, for the US Atomic Energy Commission, p. 5 and fig. 5',
	'https://www.osti.gov/servlets/purl/4699888',
	'Shown in Fig. 5 are silver fineness data for over 400'
);
const ALRAM = (quote: string | string[]) =>
	read(
		'Alram, M., & Gyselen, R. (2003). Sylloge Nummorum Sasanidarum I: Ardashir I. – Shapur I. Vienna: Austrian Academy of Sciences, introduction',
		'https://austriaca.at/3224-7inhalt1/alram_s021-045_einleitung.pdf',
		quote
	);
const ALRAM_LATE = ALRAM(
	'The weight of the drachm has been raised uniformly to ca. 4.20 g, and the average silver content in both groups/mints lies at around 90.6% (±2.1%).'
);
const SCHINDEL = read(
	'Schindel, N. (2004). Sylloge Nummorum Sasanidarum III: Shapur II. – Kawad I. Vienna: Austrian Academy of Sciences, English summary',
	'https://austriaca.at/0xc1aa5572%200x0022a204.pdf',
	'it seems that the intended weight of the drachm was about 4.25 g.'
);
/** The drachm's weight from Ardashir I to the end: 4.25 g, and 4.15 g from Peroz on. */
const SCHAAF = read(
	'Schindel, N. (2014). Sylloge Nummorum Sasanidarum: The Schaaf collection. Vienna: Austrian Academy of Sciences, p. 16',
	'https://www.ciando.com/img/books/extract/3700178794_lp.pdf',
	[
		'its weight remains stable until Peroz, who reduces it by half a siliqua',
		'This weight remains canonical until the end of Arab-Sasanian coinage.'
	]
);
const LINKE_SHAPUR = read(
	'Linke, R., & Schreiner, M. (2003). Metallurgie. In M. Alram & R. Gyselen, Sylloge Nummorum Sasanidarum I. Vienna: Austrian Academy of Sciences, pp. 81–82',
	'https://austriaca.at/0xc1aa5572%200x000587f5.pdf',
	'Die Drachmen Shapurs I. weisen einen durchschnittlichen Silbergehalt von 94,1±3,1% auf'
);
const KHUSRAU_I_WEIGHT = read(
	'Schindel, N. (2019). A Kufic graffito citing al-Hajjaj? Journal of the Oriental Numismatic Society, 237, 12',
	'https://coinindia.com/HunKings.pdf',
	'the deviation from the ideal weight of ca. 4.15 g.'
);
const BACHARACH = (quote: string) =>
	read(
		'Bacharach, J. L., & Gordus, A. A. (1972). The purity of Sasanian silver coins: an introduction. Journal of the American Oriental Society, 92(2), 280–283',
		'https://www.jstor.org/stable/600656',
		quote
	);
const KHUSRAU_COINS = read(
	'Hajivaliei, M., et al. (2008). Application of PIXE to study ancient Iranian silver coins. Nuclear Instruments and Methods in Physics Research B, 266, 1578–1582',
	'https://doi.org/10.1016/j.nimb.2007.12.101',
	'The weight of coins varied between 4.02 and 4.30 g.'
);
const sasanian = (
	years: [Year, Year],
	[weight, silver]: [number, number],
	[low, high]: [number, number],
	tier: Tier,
	how: string,
	cites: Citation[]
): Standard => ({
	years,
	grams: (weight * silver) / 100,
	low,
	high,
	tier,
	how: `${how} ${((weight * silver) / 100).toFixed(2)} g of silver (derived).`,
	cites,
	source: 'gordus-sasanian'
});
const SASANIAN_STANDARDS: Standard[] = [
	sasanian(
		[224, 229],
		[3.75, 88.7],
		[3.7 * 0.75, 3.8 * 0.918],
		'D',
		'Ardashir I’s first drachms as king of kings: 3.70–3.80 g on average, by mint, and 85.4–91.8% silver in the four coins analysed. The earliest coins, on the Parthian model, had about 75%. At 3.75 g and 88.7%, the middle of the two mints:',
		[
			ALRAM([
				'The mean weight of the drachms lies between 3.70 (Group/Mint B) and 3.80 g (Group/Mint C)',
				'in one drachm analysed from Group/Mint B (Type IIa/3a; no. 11) is 91.8%',
				'contain only between 85.4 and 85.8% silver'
			]),
			BACHARACH('about 75% silver')
		]
	),
	sasanian(
		[230, 239],
		[4.2, 90.6],
		[3.9 * 0.885, 4.2 * 0.96],
		'C',
		'Ardashir I, from about 230: the drachm was raised to about 4.20 g, at 90.6% silver on average. Another study has about 4.00 g at about 95%, nearly the same silver.',
		[ALRAM_LATE, BACHARACH('weighed about 4.00 grams and were about'), GORDUS_SASANIAN]
	),
	sasanian(
		[240, 271],
		[4.25, 94.1],
		[4.25 * 0.12, 4.25 * 0.97],
		'D',
		'Shapur I’s good drachms: 94.1% silver, the average of 29 coins in Vienna, at a weight of about 4.25 g. He also struck very poor ones: seven more of the Vienna coins had only 12–62% silver, which is why the range goes so low.',
		[SCHAAF, LINKE_SHAPUR, GORDUS_SASANIAN]
	),
	sasanian(
		[272, 308],
		[4.25, 88],
		[3.9 * 0.82, 4.25 * 0.91],
		'C',
		'Hormizd I to Hormizd II: 88% silver, the median of 44 coins read from a figure, half of them 82–91%. It was meant to weigh about 4.25 g:',
		[SCHAAF, GORDUS_SASANIAN]
	),
	sasanian(
		[309, 378],
		[4.25, 94.5],
		[3.9 * 0.91, 4.25 * 0.96],
		'C',
		'Shapur II: meant to weigh about 4.25 g, at 94.5% silver, the median of 42 coins read from a figure, half of them 91–96%. Coins put in his minority had only about 70%.',
		[SCHINDEL, GORDUS_SASANIAN, BACHARACH('his minority were only 70% silver')]
	),
	sasanian(
		[379, 456],
		[4.25, 92],
		[3.9 * 0.9, 4.25 * 0.95],
		'C',
		'Ardashir II to Yazdgerd II: meant to weigh about 4.25 g, at 92% silver, the median of 35 coins read from a figure, half of them 90–95%:',
		[SCHINDEL, GORDUS_SASANIAN]
	),
	sasanian(
		[457, 483],
		[4.15, 96],
		[3.9 * 0.94, 4.2 * 0.97],
		'C',
		'Peroz: slightly lighter, about 4.15 g, at 96% silver, the median of 12 coins read from a figure:',
		[SCHAAF, GORDUS_SASANIAN]
	),
	sasanian(
		[484, 530],
		[4.15, 92.5],
		[3.9 * 0.89, 4.2 * 0.96],
		'C',
		'Balash, Kavad I and Jamasp: Peroz’s 4.15 g, at 92.5% silver, the median of 14 coins read from a figure, half of them 89–96%:',
		[SCHAAF, GORDUS_SASANIAN]
	),
	sasanian(
		[531, 578],
		[4.15, 91.5],
		[3.9 * 0.86, 4.2 * 0.94],
		'C',
		'Khusrau I: 91.5% silver, the median of 22 coins read from a figure, half of them 86–94%. It was meant to weigh about 4.15 g:',
		[KHUSRAU_I_WEIGHT, GORDUS_SASANIAN]
	),
	sasanian(
		[579, 601],
		[4.15, 95],
		[4.02 * 0.88, 4.2 * 0.99],
		'C',
		'Hormizd IV and Khusrau II’s early years: about 95% silver, 88–99% by year, at 4.15 g, the average of 30 coins of Khusrau II:',
		[BACHARACH('The percentage of silver averaged around 95%'), GORDUS_SASANIAN, KHUSRAU_COINS]
	),
	sasanian(
		[602, 621],
		[4.15, 90],
		[4.02 * 0.86, 4.2 * 0.95],
		'D',
		'Khusrau II’s middle two decades, during his war with Byzantium: about 90% silver, from fewer coins, at 4.15 g. The years are approximate.',
		[BACHARACH('the fineness dropped to about 90%'), KHUSRAU_COINS]
	),
	sasanian(
		[622, 631],
		[4.15, 95],
		[4.02 * 0.9, 4.2 * 0.99],
		'C',
		'Khusrau II’s last years and the short reigns after him: 95% silver or better, at 4.15 g:',
		[BACHARACH('the average purity increased to 95% or better'), GORDUS_SASANIAN, KHUSRAU_COINS]
	),
	sasanian(
		[632, 651],
		[4.15, 88],
		[4.02 * 0.84, 4.2 * 0.9],
		'D',
		'Yazdgerd III: three coins at 90%, 88% and 84% silver. The middle one is used, at Khusrau II’s 4.15 g:',
		[BACHARACH('were 90%, 88% and 84% silver'), KHUSRAU_COINS]
	)
];
/**
 * Coins added for the lineage timeline's gaps (R-024, 2026-12-15), each by its metal from English
 * Wikipedia: approximate weights and no assays, so D, and E for electrum, whose gold varied.
 */
const ELECTRUM = (quote: string | string[]) => wiki('Electrum', quote);
const CROESEID = (quote: string | string[]) => wiki('Croeseid', quote);
export const ANU_SIGLOS = read(
	'ANU Classics Museum, “Siglos of Kroisos (Croesus) of Lydia”, 1968.11',
	'https://slll.cass.anu.edu.au/classics-museum/catalogue/objects/siglos-kroisos-croesus-lydia-196811',
	'Twenty silver sigloi were equivalent to one gold stater, giving a ratio of gold to silver of 1: 13.5, which lasted with minor variations down to the time of Alexander the Great.'
);
/** Croesus's gold:silver ratio, used to count the electrum stater's silver in gold (derived). */
const LYDIAN_RATIO = 13.3;
const electrum = (gold: number) => 14.1 * gold + (14.1 * (1 - gold)) / LYDIAN_RATIO;
const LYDIAN_STANDARDS: Standard[] = [
	{
		years: [-649, -550],
		grams: electrum(0.5),
		low: electrum(0.45),
		high: electrum(0.55),
		tier: 'E',
		how: `An electrum stater of about 14.1 g, 45–55% gold, the rest silver counted at Croesus's 13.3 of silver to 1 of gold: ${electrum(0.5).toFixed(2)} g of gold (${electrum(0.45).toFixed(2)}–${electrum(0.55).toFixed(2)} g, derived). The gold varied from coin to coin and was often lowered on purpose.`,
		cites: [
			ELECTRUM([
				'currently dated to the first half of the 7th century BC (c.650 BC)',
				'with a weight of about 14.1 grams (0.50 oz)',
				'in contrast to the 45–55% of gold in electrum used in ancient Lydian coinage of the same geographical area'
			]),
			CROESEID('since the current exchange rate on a weight basis was 1 to 13.3 at the time')
		],
		source: 'wiki-croeseid'
	},
	{
		years: [-549, -546],
		grams: 10.7,
		tier: 'D',
		how: 'Croesus’s gold stater of 10.7 g, taken as fine, from about 550 BCE.',
		cites: [
			CROESEID(['from around 550 BC', 'The gold coins had an initial weight of 10.7 grams.']),
			ELECTRUM('when the Croeseids, coins of pure gold and silver, were introduced')
		],
		source: 'wiki-croeseid'
	},
	{
		years: [-545, -500],
		grams: 8.1,
		tier: 'D',
		how: 'The lighter gold stater of 8.1 g, taken as fine, struck under the Persians at Sardis until about 520 BCE and replaced by the daric about 515 BCE. The source says only that the change came “soon after” the first issue; dating it to the Persian conquest of 546 BCE is an inference.',
		cites: [
			CROESEID([
				'Soon after however, the gold coins were struck in a lighter standard of 8.1 grams.',
				'continued to strike gold and silver coins at Sardis according to the model of the Croeseid until around 520 BC'
			])
		],
		source: 'wiki-croeseid'
	}
];
/** Croesus's silver stater, and its half, which numismatists call the siglos (R-182). */
const LYDIAN_SILVER: Standard[] = [
	{
		years: [-549, -500],
		grams: 10.7,
		tier: 'D',
		how: 'Croesus’s silver stater of 10.7 g, taken as fine, from about 550 BCE: ten to the gold stater of 8.1 g. Under the Persians its half, the siglos of 5.35 g, was the usual coin, struck until about 520–515 BCE.',
		cites: [
			CROESEID([
				'The silver coins also were issued in 10.7 grams, together with many smaller denominations, from 1/3 to 1/48.',
				'1 gold stater of 8.1 grams corresponded precisely in value to 10 silver staters of 10.7 grams',
				'20 silver coins of 5.35 grams (weight of the future Achaemenid Siglos)',
				'according to the model of the Croeseid until around 520 BC'
			]),
			ANU_SIGLOS
		],
		source: 'wiki-croeseid'
	}
];
const SIGLOS = wiki('Achaemenid coinage', [
	'The Siglos was 5.40-5.60 grams each',
	'Purity was at first issue 97-98% but by the middle 4th century was 94-95%.'
]);
/** Read in the user's copy (2027-01-01): the published text, Numismatic Chronicle 171, pp. 1–5. */
const PETAC = (page: number, quote: string | string[]) =>
	read(
		`Petac, E., Niculescu, G., & Georgescu, M. (2011). The Fineness of Persian Silver Coins. Numismatic Chronicle, 171, p. ${page}`,
		'https://www.academia.edu/2556710/XRF_analysis_on_Persian_sigloi',
		quote
	);
const SIGLOS_STANDARDS: Standard[] = [
	{
		years: [-499, -400],
		grams: 5.5 * 0.975,
		low: 5.4 * 0.97,
		high: 5.6 * 0.98,
		tier: 'C',
		how: `The siglos of 5.40–5.60 g at 97–98% silver: ${(5.5 * 0.975).toFixed(2)} g of silver (derived), 20 to the daric.`,
		cites: [SIGLOS, DARIC_DATED],
		source: 'wiki-achaemenid'
	},
	{
		years: [-399, -360],
		grams: 5.5 * 0.901,
		low: 5.39 * 0.7825,
		high: 5.6 * 0.95,
		tier: 'D',
		how: `The siglos with less silver: five coins had 94, 93, 90.1, 88.4 and 78.25%. The middle one, 90.1%: ${(5.5 * 0.901).toFixed(2)} g of silver (derived). Four were assayed in the 1870s and not described, and their years are the authors’ estimate.`,
		cites: [
			SIGLOS,
			PETAC(1, [
				'with silver content measured as respectively 90,10% and 88,40%',
				'who reported silver content of 94% and 93%'
			]),
			PETAC(4, [
				'through the period c.400-385 BC (88-94%), to c.370 BC (78%)',
				'the Persian silver coins analyzed by von Bibra and Lenormant were probably struck around 400 BC or in the first decades of the 4th century'
			])
		],
		source: 'petac-2011'
	},
	{
		years: [-359, -329],
		grams: 5.5 * 0.925,
		low: 5.39 * 0.92,
		high: 5.6 * 0.95,
		tier: 'D',
		how: `Better silver again: one siglos of about 350–340 BCE, perhaps a governor’s, had 92.48%, and the governors’ coins 92–94%. At 92.5%: ${(5.5 * 0.925).toFixed(2)} g of silver (derived). Wikipedia has 94–95%.`,
		cites: [
			SIGLOS,
			PETAC(3, '92,48% silver for the first piece (satrapal coin from Ionia, c.350-340 BC)'),
			PETAC(
				4,
				'For the satrapal issues between 360/350-334 BC there is a recovery to 92-94% silver'
			)
		],
		source: 'petac-2011'
	}
];

/** A mint's median weight in the KBR's database of ancient silver coins (R-184). */
const SILVER_MEDIAN = (title: string, grams: string) =>
	read(
		`SILVER (KBR, Brussels), “${title}”`,
		`https://silver.kbr.be/${encodeURI(title.replaceAll(' ', '_'))}`,
		`Median weight in grams ${grams}`
	);
/** Weights of 328 staters by governor: medians, and the years of each (R-182). */
const TARSUS_WEIGHTS = (row: string, years: string) =>
	read(
		'Veselý, P. (2026). Aspendos, Tarsos and Cilicia Trachea. Dismounting Rider, Tables 2 and 3',
		'https://dismountingrider.info/weight-analyses/comparative-analyses/comparative-analyses-aspendos-tarsos-cilicia-trachea/',
		[row, years]
	);
/**
 * Assays made at the Prussian mint; read from the page images (R-182, R-184).
 * Its value of each coin, in Silbergroschen, gives the silver where no weight is printed: 30 thalers of 30
 * to 500 g of fine silver, so 0.556 g each.
 */
const RAUCH = (page: number, quote: string | string[]) =>
	read(
		`Rauch, A. von (1874). Metallwerth griechischer Münzen. Zeitschrift für Numismatik, 1, p. ${page}`,
		'https://archive.org/details/dli.ministry.24989',
		quote
	);
export const TARSUS_EGYPT = read(
	'Lawrence University, Ottilia Buerger Collection, no. 38: stater of Tarsos',
	'https://www2.lawrence.edu/dept/art/BUERGER/catalogue/038.html',
	"In the 370's the mint at Tarsos issued coins for the satraps (provincial Persian governors) Pharnabazus and Datames, joint commanders of an expedition to recapture Egypt. For this purpose they issued a large number of coins apparently designed to appeal simultaneously to their own subjects and to the Greek mercenaries in the force."
);
/** The two staters assayed in 1874 had 94.2% and 93.4%; Wikipedia has 94–95% for the siglos by the middle of the century. */
const TARSUS_FINENESS = 0.94;
const tarsus = (
	years: [Year, Year],
	who: string,
	median: number,
	coins: number,
	tier: Tier,
	cites: Citation[],
	{ heaviest = median, also = '' } = {}
): Standard => ({
	years,
	grams: median * TARSUS_FINENESS,
	low: median * 0.934,
	high: heaviest * 0.95,
	tier,
	how: `${who}: ${median.toFixed(2)} g, the median of ${coins} coins, at about 94% silver: ${(median * TARSUS_FINENESS).toFixed(2)} g of silver (derived). Two of the governors’ coins were assayed: one of the type of Pharnabazus had 94.2% silver, and one of Mazaeus’s, of Tarsus, 93.4%.${also}`,
	cites: [
		...cites,
		RAUCH(38, [
			'Cilicia. Persisch. Satrap. Av. Behelmt. K. Rv. Sitz. Jupiter … 942',
			'Cilicia. Tarsus. Av. Sitz. Jup. Rv. Löwe Stier zerreissend … 934'
		]),
		PETAC(
			1,
			'we can today identify them as of the satraps Pharnabazos (379-374; 94,2% silver) and Mazaios (361-334; 93,4% silver)'
		),
		SIGLOS
	],
	source: 'tarsus-staters'
});
/**
 * The governors overlapped: each year has the one who began last. C where a coin of the governor's type was
 * assayed: a helmeted head with the seated Baal is Pharnabazus's (SILVER, “Tarsus (Pharnabazus)”), the lion and
 * bull Mazaeus's.
 */
const TARSUS_STANDARDS: Standard[] = [
	tarsus(
		[-385, -380],
		'Struck for Tiribazus',
		10.22,
		35,
		'D',
		[
			TARSUS_WEIGHTS('Tarsos, Tiribazos 35 10.15 10.22 0.41 0.55 0.04', 'Tiribazos 388 – 380 BC'),
			...['Mallus', 'Issus', 'Soli'].map((town) =>
				SILVER_MEDIAN(
					`${town} (Tiribazus), silver, double sigloi (standing Baal/Ahura Mazda) (388-380 BCE)`,
					'10.60'
				)
			)
		],
		{
			heaviest: 10.6,
			also: ' Mallus, Issus and Soli struck the same coin for him, with a median of 10.60 g in each town.'
		}
	),
	tarsus([-379, -373], 'Struck for Pharnabazus', 10.64, 87, 'C', [
		TARSUS_WEIGHTS(
			'Tarsos, Pharnabazos 87 10.52 10.64 0.38 0.29 0.04',
			'Pharnabazos 380 – 374/3 BC'
		)
	]),
	tarsus([-372, -361], 'Struck for Datames', 10.5, 104, 'D', [
		TARSUS_WEIGHTS(
			'Tarsos, Datames 104 10.43 10.50 0.33 0.45 0.03',
			'Datames (Tarkumuwa) 384 – 361/0 BC'
		)
	]),
	tarsus([-360, -333], 'Struck for Mazaeus', 10.75, 102, 'C', [
		TARSUS_WEIGHTS('Tarsos, Mazaios 102 10.68 10.75 0.34 0.32 0.03', 'Mazaios 361/0 – 334 BC')
	])
];

const ELAYI_2016 = 'https://open.rstfen.cnr.it/index.php/rsf/article/view/46';
/** Its English abstract, and the French text, pp. 77–78. */
export const ELAYI_DEVALUED = read(
	'Elayi, J. (2016). L’impact de la guerre navale sur l’économie des cités phéniciennes. Rivista di Studi Fenici, 44, 73–80, abstract',
	ELAYI_2016,
	[
		'One after another, the kings of Sidon, Tyre and Arwad began to devalue their coinages in order to reap the benefits of the reduction in silver and thus replenish State coffers.',
		'The king of Sidon gradually decreased the silver percentage of his double shekels down to 74.2%, while the king of Tyre went as far as changing the standard'
	]
);
const ELAYI_TEXT = (page: number, quote: string | string[]) =>
	read(
		`Elayi, J. (2016). L’impact de la guerre navale sur l’économie des cités phéniciennes. Rivista di Studi Fenici, 44, p. ${page}`,
		'https://open.rstfen.cnr.it/index.php/rsf/article/download/46/24/192',
		quote
	);
const DUYRAT_PONTING = (quote: string | string[], page = 10) =>
	read(
		`Duyrat, F., & Ponting, M., North and South: two regional cultures of silver minting in the Levant, p. ${page}`,
		'https://ora.ox.ac.uk/objects/uuid:d012fdb4-bd65-4a73-ae9b-db8fcaaf40d4',
		quote
	);
const SIDON_CHART = read(
	'Duyrat, F., & Ponting, M., North and South: two regional cultures of silver minting in the Levant, p. 11, Fig. 12',
	'https://ora.ox.ac.uk/objects/uuid:d012fdb4-bd65-4a73-ae9b-db8fcaaf40d4',
	'Fig. 12. Copper and lead (weight percentage) in the silver Persian period coinage or Sidon according to Elayi et al. 2007 (20 coins analysed)'
);
const HECATOMNUS_HOARD = (page: number, quote: string | string[]) =>
	read(
		`Ashton, R., Kinns, P., Konuk, K., & Meadows, A. (2002). The Hecatomnus Hoard. Coin Hoards, IX, p. ${page}`,
		'https://www.academia.edu/39601298/The_Hecatomnus_Hoard_CH_5_17_8_96_9_387_',
		quote
	);
const CARIA = 'ashton-2002';
/** Eleven half-drachms of Caunus were analysed: 96.84 to 99.62% silver, with a median of 98.85% (derived). */
const CAUNUS_ANALYSED = HECATOMNUS_HOARD(115, [
	'The eleven specimens from the private collection have been analysed by proton activation by Jean-Noël Barrandon of the Centre Ernest-Babelon, CNRS.',
	'The silver percentages are quite high and, except for no. 4, range from 97.12 to 99.62 %, with no. 13 just under 97 %.'
]);
/** The stater's own silver wasn't analysed, but small silver of the same city was, early and late (R-182). */
const CAUNUS_STANDARDS: Standard[] = [
	{
		years: [-489, -389],
		grams: 11.6 * 0.9885,
		low: 11.13 * 0.9684,
		high: 11.6 * 0.9962,
		tier: 'C',
		how: `The stater, 11.60 g, the median of the coins in a die study. Eleven half-drachms of the city were analysed, with a median of 98.85% silver: ${(11.6 * 0.9885).toFixed(2)} g of silver (derived). One of them is of about 490–470 BCE and ten are later. The staters are taken to be of the same silver.`,
		cites: [
			SILVER_MEDIAN(
				'Caunus, silver, staters (Iris/triangle in incuse square) (490-390 BCE)',
				'11.60'
			),
			CAUNUS_ANALYSED,
			HECATOMNUS_HOARD(
				115,
				'The full weight hemidrachms will be earlier and belong with period I, while the lighter ones were struck well after 470 BC and may have continued into the fourth century.'
			)
		],
		source: CARIA
	}
];
/**
 * No coin of the dynasts has been analysed, so D. Their silver is taken between Caunus's, which was in the same
 * hoard as Hecatomnus's coins, and the 92–94% of other Persian governors' coins after 360 BCE.
 */
const CARIAN_FINENESS = 0.96;
const carian = (
	years: [Year, Year],
	who: string,
	median: number,
	coins: number,
	cites: Citation[]
): Standard => ({
	years,
	grams: median * CARIAN_FINENESS,
	low: median * 0.92,
	high: median * 0.9962,
	tier: 'D',
	how: `${who}: a median of ${median.toFixed(2)} g, from a study of ${coins} coins. No analysis of their silver is known. Small coins of Caunus, a Carian city, had about 98.9%, and other Persian governors’ coins 92–94%. At 96%, between them: ${(median * CARIAN_FINENESS).toFixed(1)} g of silver (derived).`,
	cites: [
		...cites,
		CAUNUS_ANALYSED,
		PETAC(4, 'For the satrapal issues between 360/350-334 BC there is a recovery to 92-94% silver')
	],
	source: CARIA
});
const CARIAN_STANDARDS: Standard[] = [
	carian([-391, -376], 'Struck for Hecatomnus', 14.5, 83, [
		SILVER_MEDIAN(
			'Mylasa (Hecatomnus), silver, tetradrachms (Zeus Labraundos/lion) (392-377 BCE)',
			'14.50'
		),
		HECATOMNUS_HOARD(128, 'the recorded weights vary greatly between 14.3 and 15.2g')
	]),
	carian([-375, -336], 'Struck for Mausolus, Idrieus and Pixodarus', 15.2, 661, [
		SILVER_MEDIAN(
			'Halicarnassus (Mausolus), silver, tetradrachms (Apollo/Zeus Labraundos) (375-352 BCE)',
			'15.20'
		),
		SILVER_MEDIAN(
			'Halicarnassus (Idrieus), silver, tetradrachms (Apollo/Zeus Labraundos) (351-343 BCE)',
			'15.20'
		),
		SILVER_MEDIAN(
			'Halicarnassus (Pixodarus), silver, tetradrachms (Apollo/Zeus Labraundos) (340-335 BCE)',
			'15.20'
		)
	]),
	carian([-335, -333], 'Struck for Orontopates', 15, 11, [
		SILVER_MEDIAN(
			'Halicarnassus (Orontopates) silver, tetradrachms (Apollo/Zeus Labraundos) (336-334 BCE)',
			'15.00'
		)
	])
];
const MORKHOLM = read(
	'Mørkholm, O. (1964). The Classification of Lycian Coins before Alexander the Great. Jahrbuch für Numismatik und Geldgeschichte, 14, abstract',
	'https://bngev.de/en/publikationen/archiv/1964/m-rkholm-classification-lycian-coins-before-alexander',
	'comparison with staters bearing city names places the light standard of about 8.10 to 8.60 g in western Lycia and the heavy one of about 9.50 to 10.00 g at Antiphellos'
);
/**
 * No Lycian coin's silver is known to have been measured, so D throughout (R-182). It is taken between that of
 * Caunus, on Lycia's border, and that of the Persian siglos, 97–98% in the same years. Two weights were in use.
 */
const LYCIAN_FINENESS = 0.98;
const lycian = (
	years: [Year, Year],
	which: string,
	grams: number,
	[low, high]: [number, number],
	cites: Citation[]
): Standard => ({
	years,
	grams: grams * LYCIAN_FINENESS,
	low: low * 0.95,
	high: high * 0.9962,
	tier: 'D',
	how: `${which}. No analysis of Lycia’s silver is known. Coins of Caunus, on its border, had about 98.9%, and the Persian siglos 97–98%. At 98%: ${(grams * LYCIAN_FINENESS).toFixed(1)} g of silver (derived). The west of the country struck lighter staters, of 8.1–8.6 g, than the south, of 9.5–10 g.`,
	cites: [...cites, MORKHOLM, CAUNUS_ANALYSED, SIGLOS],
	source: 'silver-lycia'
});
const LYCIAN_STANDARDS: Standard[] = [
	lycian(
		[-519, -480],
		'The first staters, with a boar: 9.10 g, the median of 120 coins',
		9.1,
		[8.1, 9.5],
		[
			SILVER_MEDIAN(
				'Lycia (uncertain mint), silver, staters (forepart of boar/incuse square) (520-480 BCE)',
				'9.10'
			)
		]
	),
	lycian(
		[-479, -425],
		'Struck for Kuprlli and others: 9.50 g, the median of 77 of his coins',
		9.5,
		[8.1, 10],
		[
			SILVER_MEDIAN(
				'Lycia (uncertain mint) (Kuprlli), silver, staters (various types/triskeles) (450-425 BCE)',
				'9.50'
			),
			doc('head-1911-lycia', 'Kubernis (?). Class I. Circ. B.C. 480-450.')
		]
	),
	lycian(
		[-424, -389],
		'Struck for Kherei and Erbbina in the west: 8.40 g, the median of 20 of Kherei’s coins',
		8.4,
		[8.1, 10],
		[
			SILVER_MEDIAN(
				'Lycia (uncertain mint) (Kherei), silver, staters (Athena/satrap) (425-400 BCE)',
				'8.40'
			),
			SILVER_MEDIAN('Telmessus (Erbbina), silver, staters (Athena/Heracles) (410-390 BCE)', '8.20')
		]
	),
	lycian(
		[-388, -361],
		'The last dynasts, Mithrapata and Perikle, on the heavier weight: about 9.75 g, the middle of 9.5–10',
		9.75,
		[9.5, 10],
		[
			doc('head-1911-lycia', [
				'The coinage doubtless ended with the acquisition of Lycia by Mausolus in 362 B.C.',
				'but conforms more rigidly to the Babylonic standard'
			])
		]
	)
];
/** Nunn's review of Elayi, Barrandon and Elayi (2008), who analysed 39 coins of Tyre. */
const TYRE_ANALYSED = read(
	'Nunn, A. (2011). Review of Elayi and others, The Change of Standard of Tyrian Silver Coinage (Numismatic Chronicle, 168, 2008, 15–20). Abstracta Iranica, 31, document 42',
	'https://journals.openedition.org/abstractairanica/39174',
	'entre 395 et 358 av. J.-C. le pourcentage de 98-99% d’argent est transformé en un mélange de 66% d’argent et de 32% de cuivre'
);
const PHOENICIAN = 'elayi-2016';
/** Tyre's shekel under Persia: debased at an unknown pace to 65.9%, then light and nearly pure. */
const EARLY_TYRE_STANDARDS: Standard[] = [
	{
		years: [-449, -425],
		grams: 13.6 * 0.985,
		low: 13.6 * 0.98,
		high: 13.6 * 0.99,
		tier: 'C',
		how: `The first shekels: a median of 13.60 g, of 98–99% silver: ${(13.6 * 0.985).toFixed(1)} g of silver (derived).`,
		cites: [
			SILVER_MEDIAN('Tyre, silver, shekels (450-425 BCE)', '13.60'),
			TYRE_ANALYSED,
			ELAYI_TEXT(78, 'à partir d’un argent très pur, jusqu’à tomber à 65,9%')
		],
		source: PHOENICIAN
	},
	{
		years: [-424, -393],
		grams: 13.4 * 0.985,
		low: 13.4 * 0.98,
		high: 13.4 * 0.99,
		tier: 'C',
		how: `A median of 13.40 g, still of 98–99% silver until about 395 BCE: ${(13.4 * 0.985).toFixed(1)} g (derived).`,
		cites: [SILVER_MEDIAN('Tyre, silver, shekels (425-394 BCE)', '13.40'), TYRE_ANALYSED],
		source: PHOENICIAN
	},
	{
		years: [-392, -357],
		grams: 13.3 * 0.725,
		low: 13.3 * 0.659,
		high: 13.3 * 0.98,
		tier: 'D',
		how: `A median of 13.30 g. Its silver fell from 98–99% about 395 BCE to 66% by 358. The coins often have 25–30% copper, so 72.5% silver is taken: ${(13.3 * 0.725).toFixed(1)} g (derived). The range is the whole fall.`,
		cites: [
			SILVER_MEDIAN('Tyre, silver, shekels (393-358 BCE)', '13.30'),
			TYRE_ANALYSED,
			DUYRAT_PONTING('is otherwise often around 25-30%'),
			ELAYI_TEXT(78, 'de 65,9 à 99%')
		],
		source: PHOENICIAN
	},
	{
		years: [-356, -332],
		grams: 8.6 * 0.99,
		low: 8.6 * 0.98,
		high: 8.77 * 0.99,
		tier: 'C',
		how: `From about 357 BCE a lighter shekel of nearly pure silver: a median of 8.60 g at 99%, ${(8.6 * 0.99).toFixed(2)} g of silver (derived). Elayi has 8.77 g for the standard.`,
		cites: [
			SILVER_MEDIAN('Tyre, silver, shekels (357-333 BCE)', '8.60'),
			ELAYI_TEXT(78, ['de 65,9 à 99%', 'de 13,56 à 8,77 g'])
		],
		source: PHOENICIAN
	}
];
/**
 * Sidon's double shekel: good silver, a debasement from 372 BCE, and a lighter, purer coin from 365.
 * The two accounts of the copper rest on one table (Elayi and others 2007). Duyrat and Ponting chart its
 * 20 coins: the ninth, with about 24.6% copper, is Elayi's 74.2%; their "0.51 to 6.6%" is the others.
 */
const SIDON_STANDARDS: Standard[] = [
	...(
		[
			[[-434, -401], 28, 'Sidon (uncertain king), silver, double shekels (425-402 BCE)', '28.00'],
			[[-400, -372], 27.6, 'Sidon (Baalshillem II), silver, double shekels (401-365 BCE)', '27.60']
		] as const
	).map(([years, grams, title, median]): Standard => ({
		years: [...years],
		grams: grams * 0.965,
		low: grams * 0.934,
		high: grams * 0.995,
		tier: 'C',
		how: `A median of ${median} g with 0.51–6.6% copper, the middle taken: 96.5% silver, ${(grams * 0.965).toFixed(1)} g (derived).`,
		cites: [
			SILVER_MEDIAN(title, median),
			DUYRAT_PONTING(
				'In Sidon, copper additions range from 0.51 to 6.6% before the standard devaluation of c. 365 BC'
			)
		],
		source: PHOENICIAN
	})),
	{
		years: [-371, -367],
		grams: 27.6 * 0.93,
		low: 27.6 * 0.742,
		high: 27.6 * 0.965,
		tier: 'D',
		how: `The silver was lowered little by little from 372 BCE. Before the worst coin, the most alloyed of the 20 analysed have about 6–7% copper and lead, read from the chart, so 93%: ${(27.6 * 0.93).toFixed(1)} g of silver in 27.6 g (derived).`,
		cites: [
			ELAYI_TEXT(
				77,
				'Mais à partir de 372, il fut obligé de diminuer progressivement le titre en argent de ses monnaies'
			),
			SIDON_CHART,
			SILVER_MEDIAN('Sidon (Baalshillem II), silver, double shekels (401-365 BCE)', '27.60')
		],
		source: PHOENICIAN
	},
	{
		years: [-366, -365],
		grams: 27.6 * 0.742,
		low: 27.6 * 0.735,
		high: 27.6 * 0.93,
		tier: 'D',
		how: `The end of the reign: 74.2% silver in the one coin analysed, ${(27.6 * 0.742).toFixed(1)} g in 27.6 g (derived). The chart of the same analyses has it at about 24.6% copper, far above the rest, so others of these years may have held more silver.`,
		cites: [
			ELAYI_TEXT(77, 'qui tomba à la fin de son règne, en 366, à 74,2%'),
			SIDON_CHART,
			SILVER_MEDIAN('Sidon (Baalshillem II), silver, double shekels (401-365 BCE)', '27.60')
		],
		source: PHOENICIAN
	},
	{
		years: [-364, -332],
		grams: 25.7 * 0.99,
		low: 25.6 * 0.982,
		high: 25.8 * 0.99,
		tier: 'C',
		how: `From 365 BCE a lighter coin of nearly pure silver: medians of 25.6 to 25.8 g for each ruler, taken as 25.7 g at 99%: ${(25.7 * 0.99).toFixed(1)} g of silver (derived).`,
		cites: [
			SILVER_MEDIAN('Sidon (`Abd`aštart), silver, double shekels (365-352 BCE)', '25.70'),
			SILVER_MEDIAN('Sidon (Mazday), silver, double shekels (353-333 BCE)', '25.60'),
			SILVER_MEDIAN('Sidon (`Abd`aštart II), silver, double shekels (342-333 BCE)', '25.80'),
			ELAYI_TEXT(77, 'de 74,2 à 99%')
		],
		source: PHOENICIAN
	}
];
const COUNTED_BYBLOS =
	'In Byblus, Series IV.1 (end of the fifth century) was the most alloyed with 1.4 to 5.7% copper';
/**
 * Byblos raised its shekel twice, alloyed the heaviest, and went back (R-184). Elayi's weights and silver;
 * p. 78 prints “335-325” for the first rise, where p. 74 has 435–425 for the same coins.
 */
const BYBLOS_STANDARDS: Standard[] = [
	{
		years: [-449, -430],
		grams: 9.42 * 0.98,
		low: 9.42 * 0.95,
		high: 9.42 * 0.995,
		tier: 'D',
		how: `The first shekel, 9.42 g. Its silver isn’t given, but it was less alloyed than the coins of the end of the century, with 1.4–5.7% copper, so 98% is taken: ${(9.42 * 0.98).toFixed(2)} g of silver (derived).`,
		cites: [
			ELAYI_TEXT(78, [
				'L’inauguration de son monnayage un peu avant 450',
				'augmenta le poids du sicle de 9,42 à 13,66 g'
			]),
			DUYRAT_PONTING(COUNTED_BYBLOS)
		],
		source: PHOENICIAN
	},
	{
		years: [-429, -420],
		grams: 13.66 * 0.98,
		low: 13.2 * 0.95,
		high: 13.66 * 0.995,
		tier: 'D',
		how: `From about 430 BCE a heavier shekel, 13.66 g, as the city built a war fleet. Its silver isn’t given; 98% is taken, as before: ${(13.66 * 0.98).toFixed(1)} g of silver (derived).`,
		cites: [
			ELAYI_TEXT(78, 'augmenta le poids du sicle de 9,42 à 13,66 g'),
			ELAYI_TEXT(74, 'de 435-425 pour Byblos'),
			SILVER_MEDIAN('S 1834 - Byblus (uncertain king), silver, shekels (430-420 BCE)', '13.20'),
			DUYRAT_PONTING(COUNTED_BYBLOS)
		],
		source: PHOENICIAN
	},
	{
		years: [-419, -400],
		grams: 14.21 * 0.945,
		low: 14.21 * 0.916,
		high: 14.21 * 0.98,
		tier: 'D',
		how: `King Elpaal raised the shekel to 14.21 g, then put copper in it, down to 91.6% silver. When isn’t known, so the middle is taken, 94.5%: ${(14.21 * 0.945).toFixed(1)} g of silver (derived).`,
		cites: [
			ELAYI_TEXT(78, 'le poids du sicle de 13,66 à 14,21 g'),
			ELAYI_TEXT(79, 'il diminua la quantité d’argent du sicle d’environ 1g (91,6%)'),
			DUYRAT_PONTING(COUNTED_BYBLOS)
		],
		source: PHOENICIAN
	},
	{
		years: [-399, -332],
		grams: 13.18 * 0.99,
		low: 13 * 0.99,
		high: 13.3 * 0.995,
		tier: 'C',
		how: `King Ozbaal took the shekel back to 13.18 g, of silver “almost pure, of more than 99%”: ${(13.18 * 0.99).toFixed(2)} g of silver (derived). The last king’s coins have a median of 13.0 g.`,
		cites: [
			ELAYI_TEXT(
				79,
				'il ramena le poids du sicle de 14,21 à 13,18 g, en rétablissant un titre en argent pratiquement pur, de plus de 99%'
			),
			SILVER_MEDIAN('S 1825 - Byblus (Aynel), silver, shekels (350-333 BCE)', '13.00')
		],
		source: PHOENICIAN
	}
];
/**
 * Arwad's shekel, on the Persian weight and not the Phoenician (R-184): good silver, a small debasement, and a
 * lighter and purer coin under the last king. His dated coins have the years 10 to 17 (Head 1911); if the last
 * is 333/332 BCE, when Alexander came, the first is 340/339 (derived).
 */
const ARWAD_STANDARDS: Standard[] = [
	{
		years: [-439, -410],
		grams: 10.48 * 0.985,
		low: 10.48 * 0.97,
		high: 10.48 * 0.995,
		tier: 'D',
		how: `10.48 g, of “high-quality bullion” with little lead and almost no copper, taken as 98.5%: ${(10.48 * 0.985).toFixed(2)} g of silver (derived). The first coins were its thirds and smaller parts.`,
		cites: [
			ELAYI_TEXT(74, 'de 440 environ pour Arwad'),
			ELAYI_TEXT(
				78,
				'diminua le poids de ses monnaies de 4% en compensation, de 10,48 g à 10,07 g'
			),
			DUYRAT_PONTING(
				[
					'Arwad’s silver coins of the fifth and fourth century are generally of high-',
					'quality bullion with a small amount of lead (no more than 2%) and almost no copper'
				],
				9
			)
		],
		source: PHOENICIAN
	},
	{
		years: [-409, -340],
		grams: 10.48 * 0.965,
		low: 10.48 * 0.948,
		high: 10.48 * 0.985,
		tier: 'C',
		how: `10.48 g, its silver lowered little by little from about 420–400 BCE, to 94.8%. The middle, 96.5%: ${(10.48 * 0.965).toFixed(2)} g of silver (derived).`,
		cites: [
			ELAYI_TEXT(78, [
				'Une diminution progressive et modérée du titre en argent avait commencé à partir de la Série III.1 (vers 420-400)',
				'il descendit seulement jusqu’à 94,8%'
			])
		],
		source: PHOENICIAN
	},
	{
		years: [-339, -332],
		grams: 10.07 * 0.989,
		low: 10.07 * 0.98,
		high: 10.07 * 0.995,
		tier: 'C',
		how: `The last king, Gerashtart, made the coin lighter and purer: 10.07 g at 98.9%, ${(10.07 * 0.989).toFixed(2)} g of silver (derived). His coins are dated by his years 10 to 17, so from about 340 BCE if the last is the year Alexander came (derived).`,
		cites: [
			ELAYI_TEXT(
				78,
				'Le dernier roi Gerashtart augmenta le pourcentage en argent de 4% jusqu’à 98,9%, et diminua le poids de ses monnaies de 4% en compensation, de 10,48 g à 10,07 g'
			),
			doc(
				'head-1911-phoenicia',
				'Staters similar to those of preceding period, with regnal dates (10-17)'
			)
		],
		source: PHOENICIAN
	}
];
/** What the cities' coins looked like, for their histories. */
export const PHOENICIAN_COINS = (quote: string | string[]) =>
	read(
		'CoinWeek, “CoinWeek Ancient Coin Series: Coinage of the Phoenicians”',
		'https://coinweek.com/ancient-phoenician-coins/',
		quote
	);
const SELEUCID_STANDARDS: Standard[] = [
	{
		years: [-311, -62],
		grams: 4.31,
		low: 16.7 / 4,
		high: 17.28 / 4,
		tier: 'D',
		how: 'The drachm of the Attic standard that Alexander’s coinage spread and his successors kept: 4.31 g of silver, as the Athenian drachma. The Seleucid mints’ own weights are not given, so D.',
		cites: [
			ATTIC,
			wiki('Tetradrachm', [
				'retaining the Attic standard of about 17.2 g',
				'His successors initially continued to use his types before substituting their own'
			])
		],
		source: 'wiki-attic'
	}
];
/** The silver of 194 Parthian drachms, measured with neutrons: a coin-by-coin table with weights (R-184). */
export const GORDUS = (quote: string | string[]) =>
	read(
		'Gordus, A. A. (2008). Parthian Coin Metrological Analysis. Parthia.com',
		'https://www.parthia.com/parthia_stats_gordus.htm',
		quote
	);
/** Chemical assays and a hoard, read on the American Numismatic Society's page of the book (2027-01-01). */
const PARTHIAN_ASSAYS = (quote: string | string[]) => doc('caley-1955', quote);
const TANDON_WEIGHT = read(
	'Tandon, P., New Light on the Pāratarājas, p. 32',
	'https://people.bu.edu/ptandon/Paratarajas.pdf',
	'The chart shows clearly the decline in the average weight of the Parthian drachm, from a high of around 4.1g at the time of Arsakes I'
);
/**
 * 62 Parthian coins by PIXE. Table 3 gives each coin's silver without its king, so which are the first kings' is
 * inferred from the order of Table 1 (m0-data-sources.md, R-184). It supports the value and widens the range only.
 */
const OLIAIY = read(
	'Oliaiy, P., Afarideh, H., & Agha-Aligol, D. (2015). Elemental analysis of Achaemenid and Parthian silver coins by PIXE [in Persian]. Pazhoheshha-ye Bastan Shenasi Iran, 8, pp. 39–52, Tables 1 and 3',
	'https://nbsh.basu.ac.ir/article_1131.html',
	'ارشک اول ۳ نیسا … ارشک دوم ۱ نیسا … فریاپت ۱ نیسا'
);
const PARTHIAN_SILVER = 'gordus-parthian';
/** Gordus's drachms of some kings: the median of each coin's weight times its silver, and the middle half. */
const parthian = (
	years: [Year, Year],
	kings: string,
	coins: number,
	[weight, silver]: [number, number],
	[grams, low, high]: [number, number, number],
	tier: Tier,
	cites: Citation[] = []
): Standard => ({
	years,
	grams,
	low,
	high,
	tier,
	how: `${kings}: ${coins} drachms with a median weight of ${weight.toFixed(2)} g and ${silver}% silver. The median of each coin’s own silver is ${grams.toFixed(2)} g, and half of them hold ${low.toFixed(2)}–${high.toFixed(2)} g (derived).`,
	cites: [
		GORDUS([
			'The measured silver contents of 194 Parthian drachms are displayed on the enclosed graph, sorted by the approximate year of the coinage.',
			'In general, there is a gradual decrease in the average silver content throughout the Parthian period.'
		]),
		...cites
	],
	source: PARTHIAN_SILVER
});
const VOLOGASES_VI = read(
	'Alram, M., & Gyselen, R. (2003). Sylloge Nummorum Sasanidarum I: Ardashir I. – Shapur I. Vienna: Austrian Academy of Sciences, p. 162',
	'https://austriaca.at/0xc1aa5572%200x000587f7.pdf',
	'erbrachten einen Silbergehalt von 70,2 bis 73,5% (±3,0 rel.%)'
);
/** The drachm's silver by reign: 3.9 g at first, 2.3 g at the end. */
const PARTHIAN_STANDARDS: Standard[] = [
	{
		years: [-246, -171],
		grams: 4.1 * 0.946,
		low: 4.1 * 0.9,
		high: 4.15 * 0.989,
		tier: 'D',
		how: `The first kings: about 4.1 g, and 94.6% silver in the one coin assayed, which may be a later king’s: ${(4.1 * 0.946).toFixed(2)} g of silver (derived). That coin was worth 7.2 silver groschen in 1874, about 4.0 g of silver (derived). Five more coins, of Arsaces I, Arsaces II and Phriapatius, were measured at the surface: they seem to be the ones with 90.5–98.9%, about 95.5% on average (derived), but the study does not say which coin is whose.`,
		cites: [
			TANDON_WEIGHT,
			OLIAIY,
			RAUCH(37, 'Arsaces I. Rex Parth. Rv. Sitzend. Bogenschütze … 946'),
			PARTHIAN_ASSAYS('the correctness of this attribution is very much in doubt')
		],
		source: PARTHIAN_SILVER
	},
	parthian([-170, -138], 'Mithridates I', 16, [4.05, 92.2], [3.73, 3.47, 3.97], 'C', [
		PARTHIAN_ASSAYS(['Mithradates I 171–138 (?) b.c. 942 943 3.81 3.59', 'Av. = 917 920 3.62 3.32'])
	]),
	parthian(
		[-137, -123],
		'Phraates II, standing for 138–124 BCE',
		12,
		[3.67, 85.3],
		[3.12, 2.8, 3.31],
		'C'
	),
	parthian([-122, -87], 'Mithridates II', 45, [3.97, 88.3], [3.45, 3.26, 3.61], 'C'),
	parthian(
		[-86, -57],
		'The kings of about 77–54 BCE, standing for 87–58',
		28,
		[3.9, 79],
		[2.99, 2.78, 3.19],
		'C'
	),
	{
		years: [-56, -38],
		grams: 2.4,
		low: 2.07,
		high: 3.84 * 0.74,
		tier: 'C',
		how: 'Orodes II, at war with Rome: 144 drachms of one hoard, each weighed in air and in water, which shows its silver; ten were also assayed. The median has 2.40 g of silver in 3.85 g, about 62%, and half of them hold 2.07–2.71 g (derived). Thirteen coins assayed average 2.32 g. Another 96, from one collection, suggest about 74% (derived), up to 2.84 g.',
		cites: [
			PARTHIAN_ASSAYS([
				'the specific gravity measurements that were made on the remaining 134 coins of the part of the hoard that was available should be a fairly reliable index of their fineness',
				'Av. 3.84 620 2.38'
			]),
			GORDUS(
				'They average 89% silver+gold by the streak method of analysis and only about 10% (11 of the 96) showed less than 80% Ag+Au.'
			)
		],
		source: PARTHIAN_SILVER
	},
	parthian([-37, -2], 'Phraates IV', 20, [3.83, 68.8], [2.69, 2.38, 2.77], 'C'),
	parthian(
		[-1, 39],
		'Phraates V, Vonones I and Artabanus II',
		13,
		[3.7, 81],
		[2.89, 2.85, 2.97],
		'C'
	),
	parthian([40, 50], 'Vardanes I and Gotarzes II', 14, [3.64, 74.9], [2.81, 2.69, 2.84], 'C', [
		PARTHIAN_ASSAYS(['Gotarzes 40/41–51 a.d. 805 808 3.50 2.82', 'Av. = 776 779 3.58 2.78'])
	]),
	parthian([51, 104], 'Vologases I to Pacorus II', 12, [3.6, 69.5], [2.44, 2.25, 2.64], 'C'),
	parthian(
		[105, 190],
		'Mithridates IV, Vologases IV and Osroes II, standing for 105–190',
		23,
		[3.74, 73.1],
		[2.62, 2.47, 2.83],
		'C'
	),
	{
		years: [191, 224],
		grams: 2.33,
		low: 2.15,
		high: 3.71 * 0.735,
		tier: 'D',
		how: 'The last kings: seven drachms with a median weight of 3.71 g and 62% silver. The median of each coin’s own silver is 2.33 g, and half of them hold 2.15–2.40 g (derived). Three more, of Vologases VI, read 70.2–73.5% at the surface, which would be up to 2.73 g.',
		cites: [
			GORDUS(
				'The measured silver contents of 194 Parthian drachms are displayed on the enclosed graph, sorted by the approximate year of the coinage.'
			),
			VOLOGASES_VI
		],
		source: PARTHIAN_SILVER
	}
];
const KARSHAPANA_STANDARDS: Standard[] = [
	{
		years: [-599, 0],
		grams: 3.3,
		low: 50 * 0.06479891,
		high: 54 * 0.06479891,
		tier: 'D',
		how: 'The punch-marked silver kārṣāpaṇa of 32 ratti, 3.3 g of silver (50–54 grains in worn coins, 3.24–3.50 g, derived). Struck from about 600 BCE; the Mauryan empire (322–185 BCE) struck it with its own marks.',
		cites: [
			wiki('Coinage of India', [
				'1 Karshapana = 32 Rattis/ 3.3 grams of pure silver',
				'Sometime around 600BC in the lower Ganges valley in eastern India a coin called a punchmarked Karshapana was created.',
				'The Mauryan Empire coins were punch marked with the royal standard to ascertain their authenticity.'
			]),
			wiki('Punch-marked coins', [
				'Each coin contained on average 50–54 grains of silver (depending on wear)',
				'as circulating in the North until approximately the beginning of 1 AD'
			])
		],
		source: 'wiki-karshapana'
	}
];
const DARIC_ANCHOR: AncientAnchor = {
	// 500–330 BCE, astronomically −499 to −329.
	year: -414,
	span: 85,
	value: 1 / DARIC_RATIO,
	low: 8.1 / (20 * 5.6),
	high: 8.5 / (20 * 5.4),
	tier: 'D',
	source: 'wiki-daric',
	note: `Gold at about ${DARIC_RATIO.toFixed(1)} times its weight in silver (12.7–13.8), c. 500–330 BCE: the Persian daric of 8.4 g of gold was worth 20 silver sigloi of 5.40–5.60 g. An official ratio; the coins’ fineness isn’t given. ${DARIC_CITES.map(citeText).join(' ')}`
};

/**
 * Gold against silver in Rome before 301, from Wikipedia's "Aureus": the treasury sold gold for
 * silver at 1 to 12 in the 3rd century BCE; and the aureus was tariffed at 25 denarii, so with the
 * denarius's silver (the standards above): about 11.7 from Caesar's aureus of about 8 g (Augustus's
 * 7.79 g) to 63 CE, and about 10 after Nero's reform (an aureus of 7.3 g, denarii of 3.24–3.4 g at
 * 80–100% silver, to 99). Not later: the tariff held while the denarius kept losing silver, so it
 * stopped tracking the metals (by 160 it would give 7.4). Tariffs, not market prices: D.
 */
const AUREUS = (quote: string) => wiki('Aureus', quote);
const AUREUS_CITES = [
	AUREUS(
		'According to the needs of the state finances, the gold in the reserve was sold for minted silver, at a ratio of 1 to 12.'
	),
	AUREUS(
		'Julius Caesar struck the coin more often, and standardized the weight at one-fortieth of a Roman pound, about 8 grams.'
	),
	AUREUS(
		'The aureus, which mint was placed at Lugdunum, weighed 1⁄42 of a pound (7.79 grams) and was worth 25 denarii and 100 sestertii.'
	),
	AUREUS(
		'The mass of the aureus was decreased to 1⁄45 of a Roman pound (7.3 g) during the reign of Nero'
	),
	AUREUS(
		'While the correspondence of 25 denarii for 1 aureus was maintained during the 1st and 2nd centuries'
	)
];
const romanRatio = (
	years: [Year, Year],
	ratio: number,
	low: number,
	high: number,
	what: string,
	cites: Citation[]
): AncientAnchor => ({
	year: (years[0] + years[1]) / 2,
	span: (years[1] - years[0]) / 2,
	value: 1 / ratio,
	low: 1 / high,
	high: 1 / low,
	tier: 'D',
	source: 'wiki-aureus',
	note: `Gold at about ${ratio.toFixed(1)} times its weight in silver${low === high ? '' : ` (${low.toFixed(1)}–${high.toFixed(1)})`}: ${what}. ${cites.map(citeText).join(' ')}`
});
const REPUBLIC_DENARIUS = STANDARDS.find((s) => s.years[0] === -199)!;
const NERO_DENARIUS = {
	low: WEIGHT[0] * 0.8,
	high: WEIGHT[1],
	mid: ((WEIGHT[0] + WEIGHT[1]) / 2) * 0.9
};
const ROMAN_RATIOS: AncientAnchor[] = [
	romanRatio(
		[-299, -201],
		12,
		12,
		12,
		'Rome’s treasury sold its gold for silver at 1 to 12 in the 3rd century BCE',
		[AUREUS_CITES[0]!]
	),
	romanRatio(
		[-45, 63],
		(25 * REPUBLIC_DENARIUS.grams) / 7.9,
		(25 * REPUBLIC_DENARIUS.low!) / 8,
		(25 * REPUBLIC_DENARIUS.high!) / 7.79,
		`46 BCE–63 CE, the aureus of about 8 g (Caesar), then 7.79 g (Augustus), at 25 denarii of ${REPUBLIC_DENARIUS.low}–${REPUBLIC_DENARIUS.high} g of silver`,
		[AUREUS_CITES[1]!, AUREUS_CITES[2]!, AUREUS_CITES[4]!]
	),
	romanRatio(
		[64, 99],
		(25 * NERO_DENARIUS.mid) / 7.3,
		(25 * NERO_DENARIUS.low) / 7.3,
		(25 * NERO_DENARIUS.high) / 7.3,
		'64–99 CE, Nero’s aureus of 7.3 g at 25 denarii of 3.24–3.4 g at 80–100% silver',
		[AUREUS_CITES[3]!, AUREUS_CITES[4]!, NERO_WEIGHT]
	)
];

/**
 * Gold in silver in the caliphate, 698–983, from Ashtor (1976), the user's decision of 2026-12-15
 * (R-032): his own ratios for the Umayyads and early Abbasids (p. 84), then the dinar's rate in
 * dirhams that his revenue tables imply, giving the same sums in both coins (pp. 172–174; the
 * division is ours). The rates become ratios at the app's dirham of 2.97 g of silver (Encyclopaedia
 * Iranica) and its Abbasid dinar's gold (Ehrenkreutz): 4.08 g to 812 and 833–945, 4.00 g in
 * 813–832, 3.95 g after 945. D: a Near Eastern ratio, and the budgets' figures are accounting
 * conversions, not market quotes. MMIE's 10.5–13.0 for 698–1065 (not shipped) is a check: the
 * stated ratios are below it, 786–809 and 870 above.
 */
/** A ratio's years as the notes write them: BCE below 1 (astronomical years), CE below 1000. */
const goldYears = ([a, b]: [Year, Year]): string => {
	const y = (n: Year) => (n <= 0 ? 1 - n : n);
	const era = b <= 0 ? ' BCE' : b < 1000 ? ' CE' : '';
	return a === b ? `${y(a)}${era}` : `${y(a)}–${y(b)}${era}`;
};
const ASHTOR_84 = (quote: string) =>
	read(
		'Ashtor, E. (1976). A Social and Economic History of the Near East in the Middle Ages. London: Collins, p. 84, read from the page images of the archive.org lending copy',
		'https://archive.org/details/socialeconomichi0000asht',
		quote
	);
const ASHTOR_BUDGETS = (rows: string) =>
	read(
		'Ashtor, E. (1976). A Social and Economic History of the Near East in the Middle Ages. London: Collins, pp. 172–174, tables of tax revenue (Irak; Upper Mesopotamia; South-West Persia), read from the page images of the archive.org lending copy',
		'https://archive.org/details/socialeconomichi0000asht',
		rows
	);
const DIRHAM_G = 2.97;
const ashtorRate = (
	years: [Year, Year],
	rates: number[],
	dinarG: number,
	rows: string
): (typeof GOLD_IN_SILVER)[number] => {
	const [lo, hi] = [Math.min(...rates), Math.max(...rates)];
	const ratio = (r: number) => Math.round(((r * DIRHAM_G) / dinarG) * 10) / 10;
	const mid = (lo + hi) / 2;
	return {
		years,
		ratio: ratio(mid),
		...(lo !== hi ? { low: ratio(lo), high: ratio(hi) } : {}),
		tier: 'D',
		source: 'ashtor-1976',
		what: `the caliphate’s revenues stated in dinars and in dirhams, ${lo === hi ? lo : `${lo}–${hi}`} dirhams a dinar (derived: ${rows}); at a dirham of ${DIRHAM_G} g of silver and a dinar of ${dinarG} g of gold (derived). An accounting conversion, not a market quote`,
		cite: ASHTOR_BUDGETS(rows)
	};
};
const ASHTOR_GOLD_SILVER: (typeof GOLD_IN_SILVER)[number][] = [
	{
		years: [698, 749],
		ratio: 8.5,
		tier: 'D',
		source: 'ashtor-1976',
		what: 'Umayyad Iraq and Syria, the dinar at “at least 10 dirhams”, as Ashtor infers it from the jurists',
		cite: ASHTOR_84('the gold-silver ratio would have been 1:8.5')
	},
	{
		years: [750, 785],
		ratio: 8.4,
		tier: 'D',
		source: 'ashtor-1976',
		what: 'the early Abbasids, the dinar at 12 dirhams',
		cite: ASHTOR_84(
			'the exchange rate rose to 12 dirhams, so that the gold-silver ratio became 1:8.4'
		)
	},
	ashtorRate(
		[786, 809],
		[20],
		4.08,
		'786–809, Khuzistan 1.25 m din. (25 m dir.), Fars 1.35 m din. (27 m dir.)'
	),
	ashtorRate(
		[819, 819],
		[15, 21.7],
		4.0,
		'819, Irak 5 m dinars (108,457,650 dirh.), Khuzistan 1.2 m din. (18 m dir.), Fars 1.6 m din. (24 m dir.)'
	),
	ashtorRate(
		[870, 870],
		[24.5, 25.1],
		4.08,
		'870, Irak 3,120,000 dinars (78,309,340 dirh.), Upper Mesopotamia 692,000 din. (17,300,000 dir.), Khuzistan 2 m din. (49 m dir.), Fars 1.32 m din. (33 m dir.)'
	),
	ashtorRate(
		[879, 905],
		[13.9, 15],
		4.08,
		'Fars 879–900, 4 m din. (60 m dir.); Upper Mesopotamia c. 900–905, 700,000 din. (9,715,000)'
	),
	ashtorRate(
		[959, 983],
		[14.5, 15],
		3.95,
		'959, Upper Mesopotamia 200,000 din. (2.9 m); 964–968, 80,000 din. (1.2 m); Irak 969, 2,800,000 dinars (42 m dirh.), 977–983, 2 m dinars (30 m dirh.)'
	)
];
/**
 * Gold in silver 1005–1145, from the Cairo Geniza (Goitein 1967, Appendix D), the user's request of
 * 2026-12-15 to fill 984–1146 (R-032): the four letters that price full silver, not the low-value
 * dirhams most of the appendix is about, in gold dinars. Ratios at the canonical dirham of 2.97 g
 * (taken as pure) and the app's Fatimid dinar of 4.25 g (derived). E: the silver's fineness is
 * assumed, the markets are Qayrawan and Alexandria, and the Alexandrian prices are of scarce silver.
 * Goitein describes the full coin as "nuqra, pure silver" (p. 360) but gives no assay. Checks: the
 * Pipe Roll of 1130 took £6 for a mark of gold (see m0-data-sources, "Gold against silver, 1130"),
 * 9 to 1 by tale; MMIE's 10.5–13.0 holds the 11.8 of 1005–1035 and the 12.1 of 1040–1070 (R-032).
 */
const GOITEIN = (page: number, quote: string) => book('goitein-1967', page, quote);
const FATIMID_DINAR_G = 4.25;
const goitein = (
	years: [Year, Year],
	perDinar: [number, number],
	what: string,
	cite: Citation
): (typeof GOLD_IN_SILVER)[number] => {
	const ratio = (n: number) => Math.round(((n * DIRHAM_G) / FATIMID_DINAR_G) * 10) / 10;
	const [lo, hi] = perDinar;
	return {
		years,
		ratio: ratio((lo + hi) / 2),
		...(lo !== hi ? { low: ratio(lo), high: ratio(hi) } : {}),
		tier: 'E',
		source: 'goitein-1967',
		what: `${what}; at ${DIRHAM_G} g of silver a dirham and ${FATIMID_DINAR_G} g of gold a dinar (derived, the silver taken as pure, as Goitein describes it without an assay)`,
		cite
	};
};
const GOITEIN_GOLD_SILVER: (typeof GOLD_IN_SILVER)[number][] = [
	goitein(
		[1005, 1035],
		[17 - 1 / 6, 17 - 1 / 6],
		'Qayrawan, about 1005–1035: “the price of silver … namely the coined one, is 17 less one daniq” a dinar (Goitein, App. D sec. 5), Spanish dirhams being plentiful',
		GOITEIN(370, 'namely the coined one, is 17 less one daniq')
	),
	{
		// Sec. 89 in place of sec. 30 (R-032). The low end is sec. 30's price: 11½ less a kharruba, 8.0.
		...goitein(
			[1040, 1070],
			[17, 17.5],
			'Fustat, about 1053: nuqra, full silver, at 17 to 17½ a dinar in one merchant’s accounts, its sales slightly below 17 (sec. 89). Silver sold by weight in Tunisia, about 1040–1070, at 11½ less a kharruba (sec. 30; perhaps Byzantine coin, as Grierson suggests) gives 8.0, the low end',
			GOITEIN(387, 'Nuqra 1:17-17½')
		),
		low: 8
	},
	goitein(
		[1120, 1120],
		[100 / 8.5, 100 / 8.5],
		'Alexandria, about 1120: “hundred pieces of silver cost 8-½ dinars” (sec. 90, nuqra)',
		GOITEIN(387, 'hundred pieces of silver cost 8-½ dinars')
	),
	goitein(
		[1125, 1145],
		[100 / 8, 100 / 7.875],
		'Alexandria, about 1125–1145: nuqra, full silver coins, “rare in Alexandria”, 100 for 8 to 7⅞ dinars (sec. 49)',
		GOITEIN(380, '100 are worth 8 to 8 less one eighth')
	)
];
/**
 * Gold in silver before the daric and in Rome's gaps (R-033), the user's choices of 2026-12-15.
 * 680–500 BCE from Ross and Bettenay (2023, CC BY): Babylonia's naltar gold (about 90% pure, not
 * adjusted) at 15 in three contracts of about 680, 634 and 606 BCE and 12 about 590 (E); Anatolia's
 * pure gold at Ephesus about 625 (11.7, after Kroll) and Croesus's coins about 560 (12, after Nimchuk),
 * D; Persian darics and sigloi from about 546 BCE at 13, D. Jursa's one Babylonian purchase under
 * Nabonidus, 52 shekels of gold for 6 minas 56 shekels of silver (8.0, gold of unstated quality), is
 * left in the notes. 189–49 BCE: the Aetolian treaty's payment term (Polybius), Sulla's aureus
 * (Ross and Bettenay's derivation from Harl), and Caesar's Gallic gold at 3,000 sesterces a pound
 * (Suetonius), E. 100–295 CE: the Roman "tariff rate" of Ross and Bettenay's workbook (25 denarii an
 * aureus with the denarius at its full silver weight, after Walker 1976 and Harl 1996), E: an
 * official tariff, not a market price; the denarius's real silver fell well below it.
 */
const ROSS = (page: number, quote: string) => book('ross-2023', page, quote);
const ROSS_WORKBOOK = (rows: string) =>
	read(
		'Ross, J. & Bettenay, L. (2023), online supplementary workbook (CC BY 4.0), sheet Au|Ag_Table',
		'https://static.cambridge.org/content/id/urn%3Acambridge.org%3Aid%3Aarticle%3AS0959774323000355/resource/name/S0959774323000355sup001.xlsx',
		rows
	);
const NALTAR = ROSS(413, 'had a GSR of 15, before declining to 12 at about 590 BCE');
const naltar = (y: Year, ratio: number): (typeof GOLD_IN_SILVER)[number] => ({
	years: [y, y],
	ratio,
	tier: 'E',
	source: 'ross-2023',
	what: `Babylonia, naltar gold from Arabia, about 90% pure (not adjusted), in a temple contract (dated about that year); Jursa (2010, p. 524) has one purchase under Nabonidus at 8.0 for gold of unstated quality`,
	cite: NALTAR
});
const tariff = (
	years: [Year, Year],
	ratio: number,
	rows: string
): (typeof GOLD_IN_SILVER)[number] => ({
	years,
	ratio,
	tier: 'E',
	source: 'ross-2023',
	what: 'the Roman tariff of 25 denarii an aureus, with the denarius at its full silver weight (Ross and Bettenay’s “tariff rate”, after Walker 1976 and Harl 1996); an official tariff, not a market price, while the denarius’s real silver fell',
	cite: ROSS_WORKBOOK(`rows ${rows}, “Based on Tarriff rate”`)
});
/**
 * Gold in silver before 680 BCE, the user's choice of 2026-12-16 (R-033): Mesopotamia only (Egypt's
 * 1.7–3.33 stays with the gold deben), one point a period, at the best gold the period records with
 * the period's whole range kept as low and high, E, from Ross and Bettenay's workbook. Ur III at 10
 * from NBC 6641, a purchase of gold at Drehem, D, in place of the single 21 for pure gold.
 */
const bestGold = (
	years: [Year, Year],
	ratio: number,
	low: number,
	high: number,
	what: string,
	rows: string
): (typeof GOLD_IN_SILVER)[number] => ({
	years,
	ratio,
	low,
	high,
	tier: 'E',
	source: 'ross-2023',
	what: `Mesopotamia, ${what}: the best gold the period records, with the range of all its figures`,
	cite: ROSS_WORKBOOK(`rows ${rows}`)
});
const BRONZE_AGE_GOLD_SILVER: (typeof GOLD_IN_SILVER)[number][] = [
	bestGold([-2449, -2334], 8, 5, 8, 'Lagash, Ebla and Akkad, about 2450–2335 BCE', '3–7'),
	{
		years: [-2333, -2153],
		ratio: 7.5,
		low: 6,
		high: 7.5,
		tier: 'E',
		source: 'gelb-1991',
		what: 'Mesopotamia under the Akkad dynasty (about 2334–2154 BCE): two sales of gold, at 6 and 7.5 shekels of silver a shekel (Serota Coll. A 10 and MAD IV 4)',
		cite: book('gelb-1991', 279, '1 GIN KUG.GI = 7.5 GIN K.B.')
	},
	{
		years: [-2111, -2003],
		ratio: 10,
		low: 7,
		high: 21,
		tier: 'D',
		source: 'cdli-nbc-6641',
		what: 'Ur III: at Drehem in Šū-Suen’s 8th year (about 2030 BCE), 1 talent 10 minas of silver was the purchase price of gold at 10 shekels a shekel; other Ur III texts give 7 to 21, 21 for the purest gold (Ross and Bettenay’s workbook, rows 8–15)',
		cite: doc('cdli-nbc-6641', 'nig2-sa10-ma ku3-sig17 1(u)-ta-sze3')
	},
	bestGold(
		[-1944, -1834],
		10,
		8,
		10,
		'the Old Assyrian trade and Larsa, about 1945–1835 BCE',
		'16–23'
	),
	bestGold([-1833, -1756], 9, 3, 9, 'Larsa, Mari and Babylon, about 1835–1757 BCE', '24–34'),
	bestGold(
		[-1449, -1224],
		9,
		3,
		9,
		'the Kassites, Mitanni and the Levant, about 1450–1225 BCE',
		'37–50'
	),
	{
		years: [-1755, -1450],
		ratio: 9,
		low: 3,
		high: 9,
		tier: 'E',
		source: 'ross-2023',
		what: 'a bridge, not a recorded price: no gold price survives between Hammurabi and the Kassite texts, so the best gold on both sides, 9 under Larsa and Babylon and 9 in the 15th century, is carried across, with the range of both periods',
		cite: ROSS_WORKBOOK('rows 24–34 and 37–40')
	},
	{
		years: [-1223, -1154],
		ratio: 8,
		low: 4,
		high: 8,
		tier: 'E',
		source: 'kleber-2016',
		what: 'Babylonia, the late Kassite period to its end (about 1225–1155 BCE): “red” gold at 8 shekels of silver, ordinary or “silvery” gold at 4, while gold was the standard of value',
		cite: book('kleber-2016', 42, 'with a gold-silver ratio of 1: 8')
	},
	{
		years: [-1102, -942],
		ratio: 12,
		low: 6,
		high: 12,
		tier: 'E',
		source: 'kleber-2016',
		what: 'Babylonia under the second dynasty of Isin and after, to Nabû-mukīn-apli (about 1103–943 BCE): red gold at 12 shekels of silver, ordinary gold, worth half as much, at 6; about 1034 BCE one text gives 6.2 (Ross and Bettenay’s workbook, rows 57–58)',
		cite: book(
			'kleber-2016',
			47,
			'tell us that one shekel of red gold was worth twelve shekels of silver'
		)
	},
	{
		years: [-941, -680],
		ratio: 12,
		low: 6,
		high: 15,
		tier: 'E',
		source: 'kleber-2016',
		what: 'a bridge, not a recorded price: no gold price survives for the 9th and 8th centuries, and Kleber puts the best gold at 12 both after the Kassites (red gold) and in the Neo-Babylonian period (naltar gold), so 12 is carried across; the range runs from ordinary gold at 6 to the 15 of the first naltar gold, about 680 BCE',
		cite: book('kleber-2016', 56, 'Neo-Babylonian 1 š 1/12 (naltar-gold)')
	}
];
const EARLY_GOLD_SILVER: (typeof GOLD_IN_SILVER)[number][] = [
	naltar(-679, 15),
	naltar(-633, 15),
	{
		years: [-624, -624],
		ratio: 11.7,
		tier: 'D',
		source: 'ross-2023',
		what: 'Anatolia, about that year: pure gold, from a tablet at Ephesus (Kroll 2020)',
		cite: ROSS(413, 'a GSR of 11.7 from a tablet from Ephesus referring to pure gold')
	},
	naltar(-605, 15),
	naltar(-589, 12),
	{
		years: [-559, -559],
		ratio: 12,
		tier: 'D',
		source: 'ross-2023',
		what: 'Lydia, about that year: from the weights of Croesus’s gold and silver coins (Nimchuk 2002)',
		cite: ROSS(413, 'calculated a GSR of 12 for gold/silver Croesid coinage dated at about 560 BCE')
	},
	{
		years: [-545, -500],
		ratio: 13,
		tier: 'D',
		source: 'ross-2023',
		what: 'the Persian empire from the conquest of Lydia, about 546 BCE: darics and sigloi (Nimchuk 2002)',
		cite: ROSS(416, 'they minted high-purity darics and sigloi with a GSR of 13')
	},
	{
		years: [-188, -182],
		ratio: 10,
		tier: 'E',
		source: 'polybius-21',
		what: 'Greece: the Aetolians’ indemnity to Rome, payable in six yearly instalments, a third of it in gold if they chose; a legal payment term, not a market price',
		cite: doc(
			'polybius-21',
			'In place of one third of this silver, they may, if they so choose, pay gold, at the rate of a mina of gold to ten minae of silver.'
		)
	},
	{
		years: [-83, -80],
		ratio: 11.06,
		tier: 'E',
		source: 'ross-2023',
		what: 'Rome, Sulla’s aureus: derived by Ross and Bettenay from Harl (1996) and Woytek (2012) on the assumption of a tariff of 1,000 denarii a pound of gold',
		cite: ROSS_WORKBOOK('row 108, “Sulla at 84 BCE”, 11.06')
	},
	{
		years: [-57, -49],
		ratio: Math.round(((3000 / 4) * REPUBLIC_DENARIUS.grams * 100) / ROMAN_POUND) / 100,
		tier: 'E',
		source: 'rolfe-suetonius-julius',
		what: `Italy and the provinces, during the Gallic wars: Caesar sold his plundered gold at 3,000 sesterces (750 denarii) a pound; at ${REPUBLIC_DENARIUS.grams} g of silver a denarius and a pound of ${ROMAN_POUND} g (derived), a glut price`,
		cite: doc(
			'rolfe-suetonius-julius',
			'offered it for sale throughout Italy and the provinces at the rate of three thousand sesterces the pound'
		)
	},
	tariff([100, 117], 11.69, '144 (Trajan, 99–117 CE)'),
	tariff([117, 180], 11.7, '146–158 (Hadrian to Marcus Aurelius)'),
	tariff([181, 198], 10.8, '160–168 (Commodus to Septimius Severus, 180–198 CE)'),
	tariff([199, 211], 11.7, '170 (Septimius Severus, 198–211 CE)'),
	tariff([212, 213], 10.8, '172–174 (Caracalla, 211–213 CE)'),
	tariff([214, 219], 13, '176–178 (Caracalla’s lighter aureus to Elagabalus, 213–219 CE)'),
	tariff([220, 235], 12, '180–186 (Elagabalus and Severus Alexander, 220–235 CE)'),
	tariff([236, 237], 12.72, '188 (Maximinus Thrax, 236–238 CE)'),
	tariff([238, 238], 14.4, '190 (Balbinus and Pupienus, 238 CE)'),
	tariff([244, 249], 10.19, '192 (Philip I, 244–249 CE)'),
	tariff([250, 251], 11.04, '194 (Decius, 249–251 CE)'),
	tariff([252, 253], 11.7, '196 (Gallus, 251–253 CE)'),
	tariff(
		[294, 295],
		12.5,
		'199 (Diocletian’s pure aureus against the argenteus at 1:20, after Estiot 2012)'
	)
];
/**
 * Gold against silver 1292–1323, from the florin's recorded price in good silver coin over its 3.499 g
 * of gold (R-077, the user's choice 2026-12-17), in place of Florence's 10.0–10.8 (allen-unger.ts).
 * England's penny held 1.3318 g (Allen's £ of 319.64 g), the Venetian grosso 2.1 g (GROSSO), the gros
 * tournois 3.93 g in the 14th century (Schäfer, p. 122*). Years between are joined (E).
 * Checks, not used: 34 pence in 1307 (12.9) and 35.4 in 1309 (13.5) in England; 40 and 41 pence in 1321
 * and 1323 at the papal court (15.2, 15.6). 1302 is D: another source still has 10 gros to the florin.
 */
const florinPrice = (
	years: [Year, Year],
	ratio: number,
	tier: Tier,
	source: string,
	what: string,
	cite: Citation
): (typeof GOLD_IN_SILVER)[number] => ({ years, ratio, tier, source, what, cite });
const GROSSI_24 = 'the florin at 24 Venetian grossi of 2.1 g in the papal accounts';
const FLORIN_PRICES: (typeof GOLD_IN_SILVER)[number][] = [
	florinPrice(
		[1292, 1292],
		11.42,
		'C',
		'turner-1841',
		'florins bought in England at 30 pence, of 1.332 g of silver each',
		book('turner-1841', 118, 'florinis emptis, pretii florini ij.s. vj.d.')
	),
	florinPrice(
		[1302, 1302],
		13.48,
		'D',
		'schafer-1911',
		'the florin at 12 gros tournois of 3.93 g',
		book('schafer-1911', 123, '12 tur. gross. = 1 fl.')
	),
	florinPrice(
		[1309, 1309],
		14.4,
		'C',
		'schafer-1911',
		GROSSI_24,
		book('schafer-1911', 127, '6 s. venet. gross. = 3 fl., 24 venet. gross. = 1 fl.')
	),
	florinPrice(
		[1314, 1314],
		14.27,
		'C',
		'patent-rolls-1313',
		'the florin at 37½ pence, of 1.332 g of silver each, in Clement V’s loan to Edward II',
		book('patent-rolls-1313', 205, '160,000 gold florins, each florin of the value of')
	),
	florinPrice(
		[1317, 1317],
		14.4,
		'C',
		'schafer-1911',
		GROSSI_24,
		book('schafer-1911', 127, '2 s. venet. gross. arg. = 1 fl.')
	),
	florinPrice(
		[1321, 1323],
		14.4,
		'C',
		'schafer-1911',
		GROSSI_24,
		book('schafer-1911', 127, '2 s. gross. venet. (24 venet.) = 1 fl.')
	),
	// R-105 (the user's choice 2026-12-17): Florence's own price of the florin, in soldi di piccioli, over the
	// app's lira (Malanima: 11.5 g in the 1350s, 11.1 g in the 1370s), in place of Cipolla's 9.4 for 1350–1374.
	florinPrice(
		[1352, 1353],
		11.17,
		'C',
		'zanetti-1775',
		'the florin at 68 soldi di piccioli in Florence, at a lira of 11.5 g of silver',
		book('zanetti-1775-1', 290, ['1352 1 3. 8. — 816', '1353 1 3. 8. — 816'])
	),
	florinPrice(
		[1355, 1355],
		11.34,
		'C',
		'zanetti-1775',
		'the florin at 69 soldi di piccioli in Florence, at a lira of 11.5 g of silver',
		book('zanetti-1775-1', 290, '1355 1 3. 9. — 822')
	),
	florinPrice(
		[1370, 1370],
		10.83,
		'C',
		'zanetti-1775',
		'the florin at 68¼ soldi di piccioli in Florence, at a lira of 11.1 g of silver',
		book('zanetti-1775-1', 290, '1370 1 3. 8. 3 821')
	)
];
/**
 * The Florentine lira's silver in 1320–1336 from the florin's price in soldi di piccioli (Zanetti's table,
 * p. 290) and the app's gold:silver ratio then (14.4 from Venice's 24 grossi in 1321–1323 and from Cipolla
 * in 1328–1336; Cipolla's 13.75 in 1324–1327): 20 × 3.499 g × ratio ÷ soldi (R-105, the user's choice
 * 2026-12-17). Malanima's 12.8 g and 14.4 g put the florin at 70–79 soldi where Zanetti has 60–67. The same
 * sum gives his own figure in 1319 and 1337 (15.9 g against 16.2 g, 14.45 g against 14.4 g). C: a
 * reported price over a ratio.
 */
const FLORENTINE_LIRA_ZANETTI: AncientAnchor[] = (
	[
		[1322, [65 + 7 / 12], 14.4, ['1322 1 3. 5. 7 787']],
		[1327, [66 + 1 / 12, 66 + 11 / 12], 13.75, ['1327 1 3. 6. 1 793', '3. 6. 11 804']],
		[1331, [60], 14.4, ['1331 1 3. — — 720']],
		[1333, [61, 62], 14.4, ['1333 1 3. 1. — 732', '3. 2. — 744']]
	] as [Year, number[], number, string[]][]
).map(([year, soldi, ratio, quotes]) => {
	const grams = (s: number) => (20 * 3.499 * ratio) / s;
	const mean = soldi.reduce((a, b) => a + b, 0) / soldi.length;
	const cite = checkedOne(`ANCIENT X-XFL ${year} (Zanetti)`, book('zanetti-1775-1', 290, quotes));
	const given = soldi.map((s) => (Number.isInteger(s) ? `${s}` : s.toFixed(2))).join(' and ');
	return {
		year,
		span: 0,
		value: perOunce(grams(mean)),
		...(soldi.length > 1
			? { low: perOunce(grams(Math.min(...soldi))), high: perOunce(grams(Math.max(...soldi))) }
			: {}),
		tier: 'C' as Tier,
		source: 'zanetti-1775',
		note: `The lira of 20 soldi passed for ${grams(mean).toFixed(2)} g of silver in ${year}: the florin at ${given} soldi di piccioli in Florence (Zanetti’s table, in lire, soldi and denari, then the denari in all), and its 3.499 g of gold at ${ratio} times its weight in silver (20 × 3.499 × ${ratio} ÷ soldi). ${citeText(cite)}`
	};
});
const GOLD_IN_SILVER: {
	years: [Year, Year];
	ratio: number;
	/** Where the evidence spans a range of ratios. */
	low?: number;
	high?: number;
	tier: Tier;
	source: string;
	cite: Citation;
	what?: string;
}[] = [
	{
		years: [301, 301],
		ratio: 12,
		tier: 'C',
		source: 'wiki-siliqua',
		cite: wiki(
			'Siliqua',
			"gold was worth about 12 times as much as silver in ancient Rome (in Diocletian's Edict on Maximum Prices of 301)"
		)
	},
	{
		years: [350, 650],
		ratio: 14.4,
		tier: 'C',
		source: 'harper-2016',
		cite: book(
			'harper-2016',
			819,
			'The gold:silver value ratio in late antiquity, from ~AD 350 on, is accepted to be 1:14.4'
		)
	},
	...ASHTOR_GOLD_SILVER,
	...GOITEIN_GOLD_SILVER,
	...BRONZE_AGE_GOLD_SILVER,
	...EARLY_GOLD_SILVER,
	...FLORIN_PRICES,
	{
		// Odo of Deuil's account of the Second Crusade (1147): 2 deniers of 0.39 g of silver for
		// 1/48 of a hyperpyron of 3.65 g of gold.
		years: [1147, 1147],
		ratio: 10.3,
		tier: 'D',
		source: 'morrisson-2002',
		what: 'French crusaders’ exchange at Constantinople (Odo of Deuil, 1147)',
		cite: book(
			'morrisson-2002',
			965,
			'imply a gold:silver ratio of 1:10.3, which is not far from the 1:11.9 ratio that has been deduced from the explicit accord drawn up between Frederick I and Isaac II'
		)
	},
	{
		// The accord of Frederick I and Isaac II on the Third Crusade (1189–1190): a mark of 231.16 g
		// of silver at 5½ hyperpyra of 19.4 g of gold.
		years: [1190, 1190],
		ratio: 11.9,
		tier: 'D',
		source: 'morrisson-2002',
		what: 'the accord of Frederick I and Isaac II, a mark of silver at 5½ hyperpyra (1189–1190)',
		cite: book(
			'morrisson-2002',
			965,
			'imply a gold:silver ratio of 1:10.3, which is not far from the 1:11.9 ratio that has been deduced from the explicit accord drawn up between Frederick I and Isaac II'
		)
	},
	...LAUGHLIN_RATIOS.map(([from, to, ratio]) => ({
		years: [from, to] as [Year, Year],
		ratio,
		tier: 'C' as Tier,
		source: 'laughlin-1895',
		what: 'the average for the period (Soetbeer)',
		cite: LAUGHLIN
	})),
	...Object.entries(EARLY_SOETBEER).map(([y, ratio]) => ({
		years: [Number(y), Number(y)] as [Year, Year],
		ratio,
		tier: 'C' as Tier,
		source: 'us-mint-1912',
		what: 'the year’s commercial ratio (Soetbeer)',
		cite: SOETBEER_CITE
	}))
];

/**
 * Currencies held at a fixed number to one valued by its metal (a peg to a silver series): each year
 * takes the base's silver times the rate, and the worse of the two tiers. Pegs in curation.ts need
 * the base's yearly dollar values, which these bases don't have.
 */
export interface PegRow {
	years: [Year, Year];
	/** Units of this currency per unit of the base. */
	units: number;
	tier: Tier;
	note: string;
	cite: Citation;
}

function peggedAnchors(base: AncientAnchor[], rows: PegRow[], source: string): AncientAnchor[] {
	const out: AncientAnchor[] = [];
	const at = (y: Year) => base.find((a) => a.year - a.span <= y && y <= a.year + a.span);
	for (const r of rows) {
		let y = r.years[0];
		while (y <= r.years[1]) {
			const b = at(y);
			if (!b) {
				y++;
				continue;
			}
			let e = y;
			while (e + 1 <= r.years[1] && at(e + 1) === b) e++;
			out.push({
				year: (y + e) / 2,
				span: (e - y) / 2,
				value: b.value * r.units,
				tier: worstTier([b.tier, r.tier]),
				source,
				note: `${r.note} ${citeText(checkedOne(`ANCIENT ${source} ${r.years.join('–')}`, r.cite))}`
			});
			y = e + 1;
		}
	}
	return out;
}

/** Currencies named in other currencies' articles (2026-12-21), valued through the coin they were rated in. */
const COLOMBIAN_REAL: PegRow[] = [
	{
		years: [1820, 1837],
		units: 8,
		tier: 'D',
		note: 'Eight reales to the peso, by the silver of the coins in use.',
		cite: wiki('Colombian real', 'However, 8 reales = 1 peso and 16 reales = 1 escudo.')
	}
];
const COSTA_RICAN_REAL: PegRow[] = [
	{
		years: [1842, 1850],
		units: 8,
		tier: 'C',
		note: 'Taken as the Central American real it followed, eight to the peso, the rate at which Costa Rica’s peso replaced it.',
		cite: wiki(
			'Costa Rican real',
			'The real was replaced by the peso at a rate of 1 peso = 8 reales.'
		)
	}
];
/** Lucca's lira before 1800: Florence's passed there at 22 soldi. */
const LUCCA_REPUBLIC_LIRA: PegRow[] = [
	{
		years: [1781, 1800],
		units: 22 / 20,
		tier: 'D',
		note: 'Florence’s lira passed at Lucca for 22 soldi, so 1.1 Luccan lire. Kelly’s book is of 1821 and does not date the rate; it is taken for the lira’s last twenty years.',
		cite: book('kelly-cambist-1821', 243, 'and the Lira of Florence at 22 Soldi')
	}
];
const ARGENTINE_REAL: PegRow[] = [
	{
		years: [1813, 1826],
		units: 8,
		tier: 'D',
		note: 'Eight reales to the peso, the peso taken as the Spanish dollar it followed; to 1826, the last year the dollar is valued here.',
		cite: wiki('Argentine real', 'whilst the peso was worth 8 reales')
	}
];
const SALVADORAN_REAL: PegRow[] = [
	{
		years: [1828, 1858],
		units: 8,
		tier: 'D',
		note: 'Taken as the Central American real it circulated beside, eight to the peso; no source here gives the weight of El Salvador’s own coins.',
		cite: wiki(
			'Salvadoran real',
			'The Spanish colonial and Central American Republic reales both circulated in El Salvador.'
		)
	}
];
/** The North German thaler of account, by the mint standards its article gives. */
const NORTH_GERMAN_THALER: Standard[] = [
	{
		years: [1667, 1689],
		grams: 233.856 / 10.5,
		tier: 'C',
		how: 'The Zinna standard of 1667, 10½ thalers to the Cologne mark of fine silver: 22.27 g (derived). Few states followed it before 1690.',
		cites: [
			wiki(
				'North German thaler',
				'The Zinnaische currency standard was agreed upon in 1667 by Saxony and Brandenburg at Zinna'
			)
		],
		source: 'wiki-north-german-thaler'
	},
	{
		years: [1690, 1729],
		grams: 19.488,
		tier: 'B',
		how: 'The Leipzig standard of 1690: 12 thalers to the Cologne mark, 19.488 g of fine silver.',
		cites: [wiki('North German thaler', 'or 12 to a Mark, or 19.488 g silver')],
		source: 'wiki-north-german-thaler'
	},
	{
		years: [1730, 1752],
		grams: 18.15,
		tier: 'D',
		how: 'An unofficial gold standard: the thaler of the 1730s was 1.2518 g of gold, 18.15 g of silver at France’s ratio of 14.5.',
		cites: [
			wiki(
				'North German thaler',
				'hence each thaler was worth 1.2518 g fine gold or 18.15 g fine silver'
			)
		],
		source: 'wiki-north-german-thaler'
	},
	{
		years: [1753, 1849],
		grams: 17.5392,
		tier: 'C',
		how: 'The Convention standard of 1753: three quarters of the Conventionsthaler, 17.54 g of fine silver. Prussia (its own entry) and some other states kept lower ones.',
		cites: [wiki('North German thaler', 'or 17.5392 g.')],
		source: 'wiki-north-german-thaler'
	},
	{
		years: [1850, 1857],
		grams: 16.704,
		tier: 'C',
		how: 'At par with the Prussian thaler, 14 to the Cologne mark: 16.704 g of fine silver.',
		cites: [
			wiki(
				'North German thaler',
				'After the 1840s the different Northern German states fixed their respective thalers at par with the Prussian thaler'
			)
		],
		source: 'wiki-north-german-thaler'
	}
];
/**
 * The VOC's guilder of account in the Indies: 20 stuivers, by what the rijksdaalder of 25.7 g of silver
 * passed for, then by the Java rupee at 30 stuivers. 1651–54 is left out: the rise of 1640 “was ended in
 * 1651”, to what isn't said. So is 1743–46, between the end of light money and the rupee.
 */
const VOC_GUILDER = (quote: string | string[]) => [wiki('Netherlands Indies guilder', quote)];
const RIJKSDAALDER_SILVER = 25.7;
const VOC_GUILDER_STANDARDS: Standard[] = [
	{
		years: [1608, 1639],
		grams: (RIJKSDAALDER_SILVER * 20) / 48,
		tier: 'C',
		how: 'The Company kept its guilder at the value of 1608, a rijksdaalder of 25.7 g of silver to 48 stuivers: 10.71 g (derived).',
		cites: VOC_GUILDER(
			"the VOC's accounting guilder of 20 stuivers was fixed at the 1608 valuation of the 25.7g rijksdaalder at 48 stuiver"
		),
		source: 'wiki-voc-guilder'
	},
	{
		years: [1640, 1650],
		grams: (RIJKSDAALDER_SILVER * 20) / 60,
		tier: 'C',
		how: 'Batavia raised the rijksdaalder and the Spanish dollar to 60 stuivers, to keep them from leaving: 8.57 g (derived).',
		cites: VOC_GUILDER(
			'in 1640 the rijksdaalder (valued at 50 stuivers in the Netherlands) and the Spanish 8 Real were both increased in value to 60 stuiver coins'
		),
		source: 'wiki-voc-guilder'
	},
	{
		years: [1655, 1657],
		grams: (RIJKSDAALDER_SILVER * 20) / 60,
		tier: 'C',
		how: 'The rate of 60 stuivers to the rijksdaalder, dropped in 1651, was brought back: 8.57 g (derived).',
		cites: VOC_GUILDER('in 1655 the 25% devaluation was restored'),
		source: 'wiki-voc-guilder'
	},
	{
		years: [1658, 1742],
		grams: (RIJKSDAALDER_SILVER * 20) / 60,
		low: (RIJKSDAALDER_SILVER * 20) / 75,
		high: (RIJKSDAALDER_SILVER * 20) / 60,
		tier: 'D',
		how: 'Two guilders were counted at once. In “heavy” money the rijksdaalder was 60 stuivers, 8.57 g of silver to the guilder, the value used here; in “light” money it was 75, 6.85 g, the low end of the range (derived). Which one an amount is in must be read from its source.',
		cites: VOC_GUILDER([
			"in 'light' stuivers, things were valued 25% higher, so a stuiver coin was worth 1.25 'light' stuivers, and the rijksdaalder was worth 75 'light' stuivers",
			"'light' money was not abolished until 1742 locally, and in 1766 in the VOC accounts"
		]),
		source: 'wiki-voc-guilder'
	},
	{
		years: [1747, 1799],
		grams: (11.44 * 20) / 30,
		tier: 'D',
		how: 'By the Java rupee at 30 stuivers, taken at the Mughal rupee’s 11.44 g of silver: 7.63 g (derived). The Company’s paper money lost value from 1782 and isn’t followed.',
		cites: VOC_GUILDER([
			'an excessive value given the silver weight of only 11.44 g',
			'valued at 30 stuivers, identical in weight to the Surat rupee of the Mughal Empire'
		]),
		source: 'wiki-voc-guilder'
	},
	{
		years: [1800, 1816],
		grams: (13.15 * 0.792 * 20) / 30,
		tier: 'D',
		how: 'By the Java rupee at 30 stuivers, with the 10.41 g of silver of a rupee of 1803: 6.94 g (derived).',
		cites: VOC_GUILDER(
			'of the same weight as previous issues, and still worth 30 stuivers or 120 duit'
		),
		source: 'wiki-voc-guilder'
	}
];
/** The Java rupee, struck at Batavia from 1747 on the pattern of the Mughal rupee of Surat. */
const JAVA_RUPEE_STANDARDS: Standard[] = [
	{
		years: [1747, 1799],
		grams: 11.44,
		tier: 'D',
		how: '11.44 g of silver, that of the Mughal rupees the Dutch first took in. The rupee struck at Batavia from 1747 was of the Surat rupee’s weight; its own fineness isn’t given. It passed for 30 stuivers, more than its silver was worth.',
		cites: [
			wiki('Netherlands Indies guilder', [
				'an excessive value given the silver weight of only 11.44 g',
				'identical in weight to the Surat rupee of the Mughal Empire'
			])
		],
		source: 'wiki-java-rupee'
	},
	{
		years: [1800, 1816],
		grams: 13.15 * 0.792,
		tier: 'C',
		how: 'A rupee of 1803 is given as 13.15 g at .792 fine, 10.41 g of silver (derived), and the British struck theirs from 1811 at the same weight. The tariff of January 1817, 120 duits against the Spanish dollar’s 264, makes 11.1 g (derived).',
		cites: [
			read(
				'Rupee of Java, 1803, struck by the Java mint; Heritage Auctions’ description, on Wikimedia Commons',
				'https://commons.wikimedia.org/wiki/File:Netherlands_East_Indies_Java_Rupee_1803-Z.jpg',
				'silver (0.7920 fine), 13.15g'
			),
			wiki(
				'Netherlands Indies guilder',
				'of the same weight as previous issues, and still worth 30 stuivers or 120 duit'
			)
		],
		source: 'wiki-java-rupee'
	}
];
/** The Luccan lira of 1826: 4.72 g at 666 thousandths (Wikipedia in Italian). */
const LUCCAN_LIRA_STANDARDS: Standard[] = [
	{
		years: [1826, 1847],
		grams: 4.72 * 0.666,
		tier: 'B',
		how: 'The lira of 1826: 4.72 g at 666 thousandths, 3.14 g of fine silver (derived). Half a Tuscan fiorino, the rate of 1847, comes to almost the same, 3.15 g.',
		cites: [doc('itwiki-lira-lucchese', 'Pesava 4,72 g con un titolo di 666/1000')],
		source: 'itwiki-lira-lucchese'
	}
];
const TRINIDADIAN_DOLLAR: PegRow[] = [
	{
		years: [1798, 1814],
		units: 1,
		tier: 'C',
		note: 'Spanish dollars, cut and countermarked.',
		cite: wiki(
			'Trinidadian dollar',
			'The currency comprised various cut Spanish dollars and other Spanish colonial coins.'
		)
	}
];
const TOBAGONIAN_DOLLAR: PegRow[] = [
	{
		years: [1798, 1814],
		units: 1,
		tier: 'C',
		note: 'Spanish dollars, cut and countermarked.',
		cite: wiki(
			'Tobagonian dollar',
			'The currency comprised various cut Spanish dollars and countermarked French colonial coins.'
		)
	}
];
const LIVRE_PARISIS: PegRow[] = [
	{
		years: [1203, 1667],
		units: 0.8,
		tier: 'C',
		note: 'Four livres parisis to five tournois: the Parisian coins were “notionally worth 125%” of those of Tours. A notional rate.',
		cite: wiki(
			'Livre parisis',
			'Although the Parisian coins were notionally worth 125% of their Tournais counterparts'
		)
	}
];

/** The livre of New France in livres tournois, to the conquest (R-129). */
export const NEW_FRANCE: PegRow[] = [
	{
		years: [1662, 1679],
		units: 4 / 3,
		tier: 'C',
		note: 'Derived from a fixed rate. French coins were rated a third higher in Canada than in France from 1662, so four livres of the country were three of France. Sources differ on these years: the premium may have been an eighth or a quarter for part of them.',
		cite: shortt1925(5, 'hereafter the silver écu shall be rated at four francs')
	},
	{
		years: [1680, 1717],
		units: 4 / 3,
		tier: 'B',
		note: 'Derived from a fixed rate. Four livres of the country to three of France. The card money itself was cut to half its face in 1717, so this overstates a card in its last years.',
		cite: shortt1925(
			399,
			'a card of four livres, money of the country, shall circulate for only two livres, of the same money, and shall be worth only one livre ten sols, money of France'
		)
	},
	{
		years: [1718, 1759],
		units: 1,
		tier: 'B',
		note: 'Derived from a fixed rate. The declaration of 5 July 1717 abolished the money of the country: a livre in Canada was then a livre of France. The colony’s paper fell below this in the 1750s.',
		cite: mccullough1983(
			85,
			'from 1720 to 1760 the money of account of New France and France were the same'
		)
	}
];

/** The livre as a money of account under British rule, by the Spanish dollar's silver, until the US dollar (R-129). */
const QUEBEC_LIVRE: Standard[] = [
	{
		years: [1760, 1764],
		grams: 24.809 / 6,
		tier: 'C',
		how: 'Derived from a fixed rate. After the conquest the British governor at Trois-Rivières took a Spanish dollar, of 24.809 g of silver, for six livres (October 1760). The French paper money was worth far less.',
		cites: [regneMilitaire1870(154, ['Le piastre', '64 schelings', '48 livres'])],
		source: 'wiki-spdollar'
	},
	...[
		{ years: [1765, 1771] as [number, number], silver: 24.809 },
		{ years: [1772, 1791] as [number, number], silver: 24.443 }
	].map(({ years, silver }) => ({
		years,
		grams: silver / 6,
		tier: 'C' as Tier,
		how: `Derived from a fixed rate. From 1 January 1765 the law took six livres for a Spanish dollar, of ${silver} g of silver.`,
		cites: [
			mccullough1983(
				86,
				'Six livres, money of account, was equal to one dollar in both Halifax currency and Quebec currency'
			)
		],
		source: 'wiki-spdollar'
	}))
];

/** Suriname's card money, by the Spanish dollar's silver, until the US dollar (R-129). */
const SURINAME_CARDS: Standard[] = [
	{ years: [1761, 1771] as [number, number], silver: 24.809 },
	{ years: [1772, 1791] as [number, number], silver: 24.443 }
].map(({ years, silver }) => ({
	years,
	grams: silver / 2.75,
	tier: 'D' as Tier,
	how: `Rough. A Spanish dollar, of ${silver} g of silver, “formerly never” cost more than 55 stuivers (2.75 guilders) in card money. Wolbers gives no years for it, so it is taken for all of them; the cards may have been worth a little more.`,
	cites: [
		wolbers1861(
			483,
			'vroeger gold de zilveren spaansche daalder of piaster nooit meer dan 55 stuivers papieren geld'
		)
	],
	source: 'wiki-spdollar'
}));

/** The livre of Saint-Domingue in livres tournois (McCusker 1978, pp. 280–290). */
export const SAINT_DOMINGUE: PegRow[] = [
	{
		years: [1672, 1726],
		units: 4 / 3,
		tier: 'C',
		note: 'Derived from a fixed rate. The par set in Paris for all the French colonies: 133⅓ colonial livres to 100 livres tournois, made law by the arrêt of 18 November 1672 (a colonial currency already existed by 1650).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'The par of exchange between France and her American colonies was 133⅓ livres colonial currency (monnaie du pays) per 100 livres tournois (monnaie de France) from perhaps as early as the 1640s to 1727.'
		)
	},
	{
		years: [1727, 1763],
		units: 1.5,
		tier: 'C',
		note: 'Derived from a fixed rate. From 1727 the par was 150 colonial livres to 100 livres tournois, a loss of one-third.',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'From 1727 till 1775, and well beyond that year, the par of exchange for the French colonies (other than Canada) was 150 livres colonial currency per 100 livres tournois.'
		)
	},
	{
		years: [1764, 1764],
		units: 152.16 / 100,
		tier: 'B',
		note: '152.16 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français, February–December in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1765, 1765],
		units: 154.8 / 100,
		tier: 'B',
		note: '154.80 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1766, 1766],
		units: 157.78 / 100,
		tier: 'B',
		note: '157.78 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1767, 1767],
		units: 159.83 / 100,
		tier: 'B',
		note: '159.83 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1768, 1768],
		units: 154.74 / 100,
		tier: 'B',
		note: '154.74 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1769, 1769],
		units: 155.31 / 100,
		tier: 'B',
		note: '155.31 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1770, 1770],
		units: 155.29 / 100,
		tier: 'B',
		note: '155.29 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Cap Français in the Gazette de Saint-Domingue (McCusker, table 4.8, p. 289).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1771, 1771],
		units: 152.88 / 100,
		tier: 'B',
		note: '152.88 livres of Saint-Domingue to 100 livres tournois (derived): the monthly rates on Paris at Cap Français to July and at Port-au-Prince from August, as McCusker combines them for 1771 (tables 4.8 and 4.9, pp. 289–290).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 289',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Cap Français) on Paris, 1764–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1772, 1772],
		units: 158.57 / 100,
		tier: 'B',
		note: '158.57 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Port-au-Prince in the Gazette de Saint-Domingue (McCusker, table 4.9, p. 290); Cap Français has a few months only.',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 290',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Port-au-Prince) on Paris, 1765–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1773, 1773],
		units: 158.78 / 100,
		tier: 'B',
		note: '158.78 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Port-au-Prince in the Gazette de Saint-Domingue (McCusker, table 4.9, p. 290); Cap Français has a few months only.',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 290',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Port-au-Prince) on Paris, 1765–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1774, 1774],
		units: 160.0 / 100,
		tier: 'B',
		note: '160.00 livres of Saint-Domingue to 100 livres tournois, the year’s average of the monthly rates on Paris at Port-au-Prince in the Gazette de Saint-Domingue (McCusker, table 4.9, p. 290); Cap Français has a few months only.',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 290',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'Rate of Exchange: St. Domingue (Port-au-Prince) on Paris, 1765–1775 (Livres St. Domingue Currency per 100 Livres Tournois of France)'
		)
	},
	{
		years: [1775, 1789],
		units: 1.5,
		tier: 'C',
		note: 'Derived from a fixed rate. The par of 150 colonial livres to 100 livres tournois held “well beyond” 1775; the commercial rate was nearer 155, and a price list of 1786 rates the piastre gourde at 8 livres 5 sous of the island to 5 livres 5 sous tournois (157.14).',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'From 1727 till 1775, and well beyond that year, the par of exchange for the French colonies (other than Canada) was 150 livres colonial currency per 100 livres tournois.'
		)
	},
	{
		years: [1790, 1795],
		units: 1.5,
		tier: 'D',
		note: 'Derived from a fixed rate. The par of 150 to 100 livres tournois, carried past McCusker’s years through the revolution in Saint-Domingue: no rate is known.',
		cite: read(
			'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, p. 282',
			'https://archive.org/details/moneyexchangeine0000mccu',
			'From 1727 till 1775, and well beyond that year, the par of exchange for the French colonies (other than Canada) was 150 livres colonial currency per 100 livres tournois.'
		)
	}
];

/** Portuguese India's rupia at par with the rupees of the rest of India, 1668–1834. */
const GOA_RUPIA: PegRow[] = [
	{
		years: [1668, 1834],
		units: 1,
		tier: 'D',
		note: 'Taken at par with the Mughal rupee’s silver: Portuguese India’s double xerafim of 1666, the rupia, was declared equal to the rupee current in the rest of India. Goa, Damão and Diu struck their own coins, whose silver isn’t recorded here.',
		cite: wiki('Portuguese Indian rupia', [
			'In 1666, the Portuguese administration struck a silver coin calling it double xerafin and this was declared equal to a rupia in circulation in India outside of Portuguese possessions.',
			'The rupia was equal in value to the Indian rupee.'
		])
	}
];

/** Mauritius's colonial dollar at two (sicca) rupees, 1820–1834 (Chalmers 1893). */
const MAURITIUS: PegRow[] = [
	{
		years: [1820, 1834],
		units: 0.5,
		tier: 'C',
		note: 'Derived from a fixed rate. From 1810 the island’s colonial dollar was reckoned at two sicca rupees, and was still so regarded after the law of 1826 rated it at 4 shillings. Valued here through the Mughal rupee, of which the sicca rupee was the Bengal form.',
		cite: book('chalmers-1893', 363, 'continued to be regarded as equal to 2 sicca rupees')
	}
];

/** Central America's silver pesos of 25 g at .900, valued by their silver (Young 1925). */
const SALVADOR_PESO_LAW = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 64',
	'https://archive.org/details/bwb_W9-DEE-197',
	'This law adopted as the monetary unit the silver peso of 25 grams .900 fine'
);
const SALVADOR_FOLLOWS_SILVER = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 68',
	'https://archive.org/details/bwb_W9-DEE-197',
	'Since Salvador was on the silver standard exchange rates during this period followed, in general, movements of the price of silver'
);
const HONDURAS_PESO_LAW = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 93',
	'https://archive.org/details/bwb_W9-DEE-197',
	'The law provided that the unit be the silver peso of 100 centavos consisting of 25 grams of silver .900 fine.'
);
const HONDURAS_ONLY_SILVER = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 96',
	'https://archive.org/details/bwb_W9-DEE-197',
	'Since in gold standard countries the Honduran peso is worth only the silver it contains'
);
const COSTA_RICA_PESOS = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 191',
	'https://archive.org/details/bwb_W9-DEE-197',
	'Most of the silver pesos circulating throughout Central America were 25 grams .900 fine, although together with these were ones of lighter weight, also some of heavier weight, such as those of Mexico.'
);
const COSTA_RICA_FOLLOWS_SILVER = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 192',
	'https://archive.org/details/bwb_W9-DEE-197',
	'The rising exchange rates were merely following the fall in the price of silver.'
);
const NICARAGUA_PESO_SILVER = read(
	'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 124',
	'https://archive.org/details/bwb_W9-DEE-197',
	'The silver peso was one of about 25 grams .900 fine.'
);
const COSTA_RICA_COLON_SILVER: Standard[] = [
	{
		years: [1896, 1899],
		grams: 22.5,
		tier: 'D',
		how: 'The colón of the law of October 1896 was gold, but gold was paid out only from July 1900: until then the money in use was the silver peso and the notes redeemable in it, 22.5 g of silver (derived), and debts were settled at one gold colón for each silver peso. In January 1900 a pound cost 12.79 colones, against a gold par of 10.45.',
		cites: [
			read(
				'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 196',
				'https://archive.org/details/bwb_W9-DEE-197',
				'all obligations contracted in national money should be settled after that date on the basis of one gold colon for each silver peso'
			),
			read(
				'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 196',
				'https://archive.org/details/bwb_W9-DEE-197',
				'In January 1900 there were needed 12.79 colones to purchase a pound.'
			)
		],
		source: 'young-1925'
	}
];
const COSTA_RICA_SILVER_PESO: Standard[] = [
	{
		years: [1850, 1885],
		grams: 22.5,
		tier: 'D',
		how: 'The silver peso current in Central America, 25 g at .900: 22.5 g of silver (derived). Costa Rica’s money was a mixture of foreign coins of different weights, with gold onzas rated at 16 to 17½ pesos, and from 1871 a gold peso at about 15½ to 1; by the mid-1880s the gold had gone and the country was on silver.',
		cites: [COSTA_RICA_PESOS, COSTA_RICA_FOLLOWS_SILVER],
		source: 'young-1925'
	},
	{
		years: [1886, 1895],
		grams: 22.5,
		tier: 'C',
		how: 'The silver peso, 22.5 g of silver (derived): Costa Rica was on the silver standard until the reform of 1896, and its exchange rates followed the price of silver (the premium on sterling about 42% in 1886, nearly 150% in 1894).',
		cites: [COSTA_RICA_PESOS, COSTA_RICA_FOLLOWS_SILVER],
		source: 'young-1925'
	}
];
const NICARAGUA_SILVER_PESO: Standard[] = [
	{
		years: [1878, 1894],
		grams: 22.5,
		tier: 'C',
		how: 'The silver peso of about 25 g at .900: 22.5 g of silver (derived). Until the government notes of 1894 the bank notes were redeemable in coin; Young’s yearly rates begin in 1895.',
		cites: [NICARAGUA_PESO_SILVER],
		source: 'young-1925'
	}
];
/** El Salvador's reales after the Central American coinage, an eighth of the foreign peso (R-136). */
const SALVADOR_FOREIGN_SILVER: Standard[] = [
	{
		years: [1859, 1876],
		grams: 22.5 / 8,
		tier: 'D',
		how: 'Before the law of 1883 Salvador’s money was foreign silver, chiefly of Spain, Mexico, Peru and Bolivia. The real is taken as an eighth of a peso of 25 g at .900, the customary weight (derived); worn and cut coins held less.',
		cites: [
			read(
				'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 64',
				'https://archive.org/details/bwb_W9-DEE-197',
				'The money was chiefly from Spain, Mexico, Peru and Bolivia.'
			)
		],
		source: 'young-1925'
	}
];
const SALVADOR_SILVER_PESO: Standard[] = [
	{
		years: [1877, 1882],
		grams: 22.5,
		tier: 'C',
		how: 'Before the law of 1883 Salvador had no monetary law of its own: its money was foreign silver, chiefly of Spain, Mexico, Peru and Bolivia, and the peso the law then adopted, 25 g at .900 (22.5 g of silver, derived), was the customary weight of the time.',
		cites: [
			read(
				'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 64',
				'https://archive.org/details/bwb_W9-DEE-197',
				'The money was chiefly from Spain, Mexico, Peru and Bolivia.'
			),
			read(
				'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 64',
				'https://archive.org/details/bwb_W9-DEE-197',
				'which was the customary weight for pesos of other countries at this time'
			)
		],
		source: 'young-1925'
	},
	{
		years: [1883, 1898],
		grams: 22.5,
		tier: 'C',
		how: 'The silver peso of the law of February 1883, 25 g at .900: 22.5 g of silver (derived). Salvador kept the silver standard until 1914 (the gold law of 1892 was repealed in 1894), and its exchange rates followed the price of silver.',
		cites: [SALVADOR_PESO_LAW, SALVADOR_FOLLOWS_SILVER],
		source: 'young-1925'
	},
	{
		years: [1899, 1905],
		grams: 22.5,
		tier: 'D',
		how: 'The silver peso, 22.5 g of silver (derived). From March 1899 a tax of 30% on exporting silver money held exchange rates somewhat above the peso’s silver, by as much as it was enforced; Young’s yearly rates begin in 1906.',
		cites: [SALVADOR_PESO_LAW, SALVADOR_FOLLOWS_SILVER],
		source: 'young-1925'
	}
];
/**
 * Three pounds of account that curation.ts ties to sterling from 1789, where the yearly rates begin
 * (R-136, 2026-12-25): the same ratings before that, and in 1790, for which sterling has no yearly rate,
 * through sterling's silver.
 */
const beforeSterlingRates = (
	from: number,
	perPound: number,
	how: string,
	page: number,
	quote: string,
	also: Citation[] = []
): Standard[] =>
	(
		[
			[from, 1788],
			[1790, 1790]
		] as const
	).map(([a, b]) => ({
		years: [a, b],
		grams: STERLING_SILVER / perPound,
		tier: 'C',
		how: `${how}, against sterling’s 111.36 g of silver: ${(STERLING_SILVER / perPound).toFixed(2)} g to the pound (derived). A par of account, not a market rate.`,
		cites: [...also, book('chalmers-1893', page, quote)],
		source: 'chalmers-1893'
	}));
/**
 * Honduras's copper money (R-136, 2026-12-28), as copper for one in silver. The silver dollar is the app's
 * Central American one for the same years. It ends in 1858, and is carried forward to 1862.
 * Travellers and an auction catalogue give the rates; the years between them take the geometric mean of
 * the rates on either side (E).
 */
const HN_DOLLAR = 415 * 0.06479891;
const HN_SILVER = { early: HN_DOLLAR * 0.896, forties: HN_DOLLAR * 0.887, later: HN_DOLLAR * 0.85 };
const DUNLOP_THIRD = dunlop1847(
	322,
	'This debased money has already fallen to a third of its nominal value'
);
const SQUIER_TWELVE = squier1855(
	229,
	'until now it passes at the rate of twelve dollars of “cobre” for one of “plata” or silver'
);
const WELLS_SIXTEEN = wells1857(567, [
	'The dollar referred to is of copper, rating from 15 to 17 to the “duro,” or silver dollar.',
	'Sometimes, however, these are received as low as 12 and as high as 25 to the dollar'
]);
const SQUIER_TWENTY = squier1858(
	271,
	'until now it passes at the rate of twenty dollars of “cobre” for one of “plata” or silver'
);
const VERA_HALF = vera1899(224, 'en el interior la moneda perdió la mitad de su valor');
const HERITAGE_64 = heritage2014Honduras(
	'1 Real of good silver was worth 64 Reales in provisional copper coins'
);
const LAZO_HALF = lazo1888(
	72,
	'en 1832, por decreto del Supremo Gobierno, se mandó ligar la moneda á una ley que corresponde actualmente á 500 milésimos'
);
const HONDURAS_REAL: Standard[] = [
	{
		years: [1832, 1838],
		grams: (HN_DOLLAR / 8) * 0.5,
		low: (HN_DOLLAR / 8) * (1 / 3),
		high: HN_SILVER.early / 8,
		tier: 'D',
		how: 'By its silver. A decree of 1832 made the coins half copper, called “media leche” (half milk): 1.68 g of silver at the old weight, which is assumed (derived). Vera says the money lost half its value inland, in a passage on about 1837. Wikipedia has a third silver (the bottom of the range); a full real, its face, is the top.',
		cites: [
			LAZO_HALF,
			VERA_HALF,
			wiki('Honduran real', 'The first issues were minted in 33.3% silver')
		],
		source: 'lazo-1888'
	},
	{
		years: [1839, 1843],
		grams: HN_SILVER.forties / 8 / Math.sqrt(6),
		low: HN_SILVER.forties / 8 / 3,
		high: HN_SILVER.forties / 8 / 2,
		tier: 'E',
		how: 'An estimate: no rate was found. It lies between half its face, as Vera has it by about 1837, and a third, what it passed for by 1844–46 (their geometric mean, derived). The coins were issued without limit from 1839.',
		cites: [VERA_HALF, DUNLOP_THIRD],
		source: 'dunlop-1847'
	},
	{
		years: [1844, 1846],
		grams: HN_SILVER.forties / 8 / 3,
		tier: 'D',
		how: 'Fallen “to a third of its nominal value”, says Dunlop, who was in Central America in these years: 3 for one in silver, or 0.99 g (derived). The government paid in it, but took its duties only in gold or silver.',
		cites: [DUNLOP_THIRD],
		source: 'dunlop-1847'
	},
	{
		years: [1847, 1852],
		grams: HN_SILVER.later / 8 / 6,
		low: HN_SILVER.later / 8 / 12,
		high: HN_SILVER.later / 8 / 3,
		tier: 'E',
		how: 'An estimate: no rate was found. It fell from 3 for one in silver in 1844–46 to 12 by about 1853; 6 is their geometric mean (derived).',
		cites: [DUNLOP_THIRD, SQUIER_TWELVE],
		source: 'squier-1855'
	},
	{
		years: [1853, 1853],
		grams: HN_SILVER.later / 8 / 12,
		tier: 'D',
		how: '12 for one in silver (derived). Squier travelled there in 1853 and published in 1855; his “now” could be either. The northern departments refused the copper and used silver.',
		cites: [SQUIER_TWELVE],
		source: 'squier-1855'
	},
	{
		years: [1854, 1854],
		grams: HN_SILVER.later / 8 / 14,
		low: HN_SILVER.later / 8 / 17,
		high: HN_SILVER.later / 8 / 12,
		tier: 'C',
		how: '14 for one in silver at Comayagua, the capital, where Scherzer was given 70 copper pesos for a pound sterling, reckoned at 5 in silver (derived). Squier has 12 at about this time, and Wells 15 to 17 a little later (the range).',
		cites: [
			scherzer1857(325, [
				'Während meiner Reisen bezahlte man in Comayagua für einen Piaster in Silber vierzehn Piaster in Kupfer.',
				'erhielt ich siebenzig Piaster in Kupfer'
			]),
			SQUIER_TWELVE,
			WELLS_SIXTEEN
		],
		source: 'scherzer-1857'
	},
	{
		years: [1855, 1855],
		grams: HN_SILVER.later / 8 / 16,
		low: HN_SILVER.later / 8 / 32,
		high: HN_SILVER.later / 8 / 12,
		tier: 'D',
		how: '15 to 17 for one in silver: 16 is the middle (derived). Wells, there from 1854 to the spring of 1855, saw 12 to 25, as copper was scarce or plentiful. Three pages on he contradicts himself: 16 was the first rate, now fallen to half its value, which would be 32 (the bottom of the range).',
		cites: [
			WELLS_SIXTEEN,
			wells1857(570, [
				'though originally passed at the rate of sixteen to a silver dollar',
				'have now depreciated to half that nominal value'
			])
		],
		source: 'wells-1857'
	},
	{
		years: [1856, 1856],
		grams: HN_SILVER.later / 8 / Math.sqrt(16 * 20),
		low: HN_SILVER.later / 8 / 32,
		high: HN_SILVER.later / 8 / 12,
		tier: 'E',
		how: 'An estimate: about 18 for one in silver, between Wells’s 16 for 1855 and Squier’s 20 for 1858 (their geometric mean, derived).',
		cites: [WELLS_SIXTEEN, SQUIER_TWENTY],
		source: 'squier-1858'
	},
	{
		years: [1857, 1858],
		grams: HN_SILVER.later / 8 / 20,
		low: HN_SILVER.later / 8 / 64,
		high: HN_SILVER.later / 8 / 15,
		tier: 'D',
		how: '20 for one in silver, says Squier in 1858 (derived), who had 12 in his book of 1855. An auction catalogue puts it at about 64 “by the late 1850’s” (the bottom of the range). The coins of these years were pure copper.',
		cites: [
			SQUIER_TWENTY,
			HERITAGE_64,
			lazo1888(72, 'pero la de 1857 y 1858 fué pura moneda de cobre')
		],
		source: 'squier-1858'
	},
	{
		years: [1859, 1862],
		grams: HN_SILVER.later / 8 / 64,
		low: HN_SILVER.later / 8 / 64,
		high: HN_SILVER.later / 8 / 20,
		tier: 'D',
		how: 'About 64 for one in silver (derived), from an auction catalogue that names no source and says “by the late 1850’s”. Squier had 20 in 1858 (the top of the range). The mint closed in 1859. The copper coins of 1862, up to 8 pesos, fit 64: 8 pesos would be one silver real.',
		cites: [
			HERITAGE_64,
			SQUIER_TWENTY,
			lazo1888(72, 'En el año de 1859, la Casa de Moneda se cerró')
		],
		source: 'heritage-3032'
	}
];
/** The copper in a peso of 1862 at New York's lowest price of 1861, in grams of silver by the dollar. */
const HN_COPPER = (27.8 / 8 / 453.59237) * 0.175 * (371.25 * 0.06479891);
const HONDURAS_SILVER_PESO: Standard[] = [
	{
		years: [1862, 1862],
		grams: HN_SILVER.later / 64,
		low: HN_SILVER.later / 64,
		high: HN_SILVER.later / 20,
		tier: 'D',
		how: 'The first peso was copper, struck in England to replace the old provisional coins and counted in the same money: about 64 for one in silver (derived), from an auction catalogue that names no source; Squier had 20 in 1858 (the top of the range). It was accepted at first, then lost value and went out of use.',
		cites: [
			HERITAGE_64,
			heritage2014Honduras('the denominations of these coins are stated in Moneda Provisional'),
			lazo1888(
				73,
				'Tuvo esta moneda aceptación al principio, pero cuando se notó la gran cantidad que había en circulación, fué perdiendo su valor y hasta dejó de circular.'
			)
		],
		source: 'heritage-3032'
	},
	{
		years: [1863, 1865],
		grams: Math.sqrt((HN_SILVER.later / 64) * HN_COPPER),
		low: HN_COPPER,
		high: HN_SILVER.later / 64,
		tier: 'E',
		how: `A rough estimate for the copper peso of 1862: no rate was found for these years. A peso in silver, which passed too, was worth 64 times as much or more. The copper lost value and went out of use, at a date no source gives. So this is the geometric middle, about ${Math.sqrt((64 * HN_SILVER.later) / HN_COPPER).toFixed(0)} for one in silver (derived), between its last known rate, 64, and the copper in the coin: 27.8 g, taken as the 8 pesos, at New York’s lowest copper price of 1861, the last year before American prices were in depreciated paper. From 1866 the rate here is the silver one, so the jump that year is a change of coin, not a rise in value.`,
		cites: [
			HERITAGE_64,
			lazo1888(73, [
				'Tuvo esta moneda aceptación al principio, pero cuando se notó la gran cantidad que había en circulación, fué perdiendo su valor y hasta dejó de circular.',
				'dándole un valor tal, que fuese imposible introducir otra igual sin pérdida'
			]),
			read(
				'Rodríguez, Y. Monedas antiguas de Honduras: los pesos de 1862. Bucentauro',
				'https://revistabucentauro.com/numismatica/monedas-antiguas-de-honduras-los-pesos-de-1862/',
				'Tenían un diámetro de 41 mm y pesaban 27.80 gramos.'
			),
			read(
				'Copper Manual, vol. 2 (New York: D. Houston & Co., 1899), p. 144, 1861: 17½ to 27 cents a pound',
				'https://archive.org/details/coppermanualcop03cogoog/page/n152',
				'the highest and lowest prices in cents per pound for Lake Superior refined ingot copper in the New York market for the past 38 years'
			)
		],
		source: 'heritage-3032'
	},
	...(
		[
			[1866, 1868, 'C', ''],
			[
				1869,
				1869,
				'D',
				' Carried on to 1869, the year the government ordered nickel money from France.'
			]
		] as const
	).map(([from, to, tier, more]): Standard => ({
		years: [from, to],
		grams: HN_SILVER.later,
		low: REAL_1772 * 8 * 0.8,
		high: 415 * 0.06479891 * 0.896,
		tier,
		how: `Silver again. A decree of 22 October 1866 found no coin in use that was known as national, and made Guatemala’s peso legal tender at its face value and the English shilling at 25 centavos. The value is the Guatemalan peso’s 22.86 g of silver (derived); four shillings had 20.9 g and an American dollar in quarters 22.4 g. The decree came late in 1866, and the whole year takes its value. The greater part of the silver was cut coin, which had been a fifth lighter than a dollar in the 1840s: the low end. Copper was in use too, but no rate for it was found, so this is the value of the silver money only.${more}`,
		cites: [
			read(
				'Zepeda Ordóñez, I. (2024). Monedas que circularon en Honduras durante la década de 1860. La Tribuna, 23 November 2024, quoting the decree of 22 October 1866',
				'https://www.latribuna.hn/2024/11/23/monedas-que-circularon-en-honduras-durante-la-decada-de-1860/',
				[
					'en las diversas monedas que circulan en la República no hay ninguna conocida como nacional con curso forzoso',
					'Se tendrá como moneda de la República la de Guatemala, con el busto del finado presidente Carrera y la de Inglaterra. La primera por el valor que representa, y la segunda por veinticinco centavos'
				]
			),
			read(
				'Swett, C. (1868). A Trip to British Honduras, and to San Pedro, Republic of Honduras. New Orleans, pp. 116–117, 120',
				'https://archive.org/details/atriptobritishh01swetgoog/page/n127',
				[
					'Most of the money in circulation is the Macaco or cut money, though there is now considerable American coin to be seen, which passes for its full value, except the dime and half dime.',
					'The English shilling will pass for as much as an American quarter'
				]
			),
			read(
				'Watkins, E. P. (1867). A Report on the Republic of Honduras. Atlanta: Intelligencer, p. 35',
				'https://archive.org/details/reportonrepublic00watk/page/n36',
				[
					'The currency of Honduras is gold, silver, and copper',
					'The greater part of the silver currency is denominated cut coin, and passes in any shape.'
				]
			),
			dunlop1847(
				323,
				'eight reals of the current money being one-fifth lighter than a new hard dollar, which passes for the same value'
			),
			lazo1888(
				73,
				'En 1869, la necesidad del metálico para las transacciones hizo que el Gobierno mandara acuñar á Francia la “moneda de níquel”'
			)
		],
		source: 'zepeda-2024'
	})),
	{
		years: [1870, 1870],
		grams: 22.5 / 1.92,
		tier: 'D',
		how: 'The nickel money. In November 1870 the governor of Yoro ordered it taken at 192 centavos for a silver peso, since merchants refused it: a silver peso of 22.5 g divided by 1.92 (derived). It is one department’s forced rate, and nickel was often refused at any price.',
		cites: [
			read(
				'Zepeda Ordóñez, I. (2026). Monedas que circularon en Honduras durante la década de 1870. La Tribuna, 19 September 2026, quoting the order of 17 November 1870',
				'https://www.latribuna.hn/2026/09/19/monedas-que-circularon-en-honduras-durante-la-decada-de-1870/',
				'dándole a la primera el valor de ciento noventidos centavos por un peso de plata'
			)
		],
		source: 'young-1925'
	},
	{
		years: [1871, 1878],
		grams: 22.5,
		tier: 'D',
		how: 'The nickel money of 1869 fell to 500 for one and was refused, and foreign silver came back into use. The value is that of a peso of 25 g at .900, 22.5 g of silver (derived), which the law of 1879 then adopted. The year the silver returned is inferred: the source says only that it followed the nickel.',
		cites: [
			read(
				'Lazo, J. E. (1888), on the history of the coinage, reprinted in Revista de la Universidad (Tegucigalpa), February 1909, p. 73',
				'https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/202/RUNAH190902.pdf?sequence=2&isAllowed=y',
				'al desaparecer el níquel volvió á circular la plata, de todas partes (Chile, Perú, etc).'
			),
			HONDURAS_PESO_LAW
		],
		source: 'young-1925'
	},
	{
		years: [1879, 1911],
		grams: 22.5,
		tier: 'C',
		how: 'The silver peso of the law of 1879, 25 g at .900: 22.5 g of silver (derived). Honduras was on the silver standard, and abroad its peso was worth its silver; Young’s yearly rates begin in 1912.',
		cites: [HONDURAS_PESO_LAW, HONDURAS_ONLY_SILVER],
		source: 'young-1925'
	}
];

/**
 * Nepal's silver mohar, 1650–1834 (R-024), from Rhodes, Gabrisch and Valdettaro (1989), read in the
 * user's borrowed copy: the weight of about 5.4 g (their table of weights, pp. 222–223) times the
 * fineness of their assays (pp. 226–229) and of Prinsep's (1834). From 1835 the mohar goes by the
 * Kathmandu rate to the Indian rupee (curation.ts).
 */
const MOHAR_G = 5.4;
const MOHAR_WEIGHT = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'In contrast to the silver content, the weight standard adopted for the mohars after AD 1640 never changed from about 5.4 g.'
);
const MOHAR_FINENESS = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'After AD 1640 a good standard of silver was adopted, and until about AD 1728 averaged about 95 per cent or better. After AD 1728 the fineness reduced slightly to 92.5 per cent, but about AD 1735 all the Malla silver coins were dramatically debased to about 67 per cent fine'
);
const MOHAR_WORST = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'The fineness deteriorated even further in the late AD 1740s to about 50 per cent (i.e. equal parts silver and copper/brass), and this debased standard continued until about AD 1753.'
);
const MOHAR_LIGHT = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'during the period of greatest debasement, from AD 1745-53, a weight standard of 5.25-5.3 g was used in all three Valley kingdoms.'
);
const MOHAR_RESTORED = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 64',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'After AD 1753, all coins struck in the Valley once again reverted to about 95 per cent fine.'
);
const MOHAR_KIRKPATRICK = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 121',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'implying that the coins should average 92 per cent fine, which roughly equates with the fineness of the actual specimens analysed.'
);
const MOHAR_PRINSEP = read(
	'Rhodes, N. G., Gabrisch, K., & Valdettaro, C. (1989). The Coinage of Nepal from the Earliest Times until 1911. London: Royal Numismatic Society, p. 124',
	'https://archive.org/details/coinageofnepalfr0000ngrh',
	'Princep analysed a number of mohars dated between AD 1808 and 1824, and there ranged from 68.5 per cent to 82.9 per cent fine, with an average of 76.8 per cent fine. After AD 1820 the fineness of the silver mohar seems to have settled down at about 80 per cent'
);
const MOHAR_HALF_RUPEE = read(
	'Walsh, E. H. C. (1908). The Coinage of Nepal. Journal of the Royal Asiatic Society, July 1908, p. 683',
	'https://archive.org/details/coinageofnepal00wals',
	'The value of the mohar was eight annas, and two of them were equivalent to the Mogul rupee.'
);
const MOHAR_STANDARDS: Standard[] = [
	{
		years: [1640, 1727],
		grams: MOHAR_G * 0.95,
		tier: 'B',
		how: `About 5.4 g at about 95% silver: ${(5.4 * 0.95).toFixed(2)} g (derived). Assays of the Malla kings’ mohars give 92–99%; two mohars went to the Mughal rupee.`,
		cites: [MOHAR_WEIGHT, MOHAR_FINENESS, MOHAR_HALF_RUPEE],
		source: 'rhodes-1989'
	},
	{
		years: [1728, 1734],
		grams: MOHAR_G * 0.925,
		tier: 'C',
		how: `About 5.4 g at 92.5%: ${(5.4 * 0.925).toFixed(2)} g (derived); Jagajjaya’s mohars of 1728–36 assay at 92–93%.`,
		cites: [MOHAR_WEIGHT, MOHAR_FINENESS],
		source: 'rhodes-1989'
	},
	{
		years: [1735, 1744],
		grams: MOHAR_G * 0.67,
		low: MOHAR_G * 0.6,
		high: MOHAR_G * 0.73,
		tier: 'C',
		how: `About 5.4 g at about 67%, two parts silver to one of copper or brass: ${(5.4 * 0.67).toFixed(2)} g (derived); assays of these years give 65–73%. The three Valley kingdoms did not all debase at once.`,
		cites: [MOHAR_WEIGHT, MOHAR_FINENESS],
		source: 'rhodes-1989'
	},
	{
		years: [1745, 1753],
		grams: 5.275 * 0.5,
		low: 5.25 * 0.41,
		high: 5.3 * 0.58,
		tier: 'C',
		how: `5.25–5.3 g at about 50%, equal parts silver and copper: ${(5.275 * 0.5).toFixed(2)} g (derived); assays give 41–58%, and some mints struck fine coin beside the base.`,
		cites: [MOHAR_LIGHT, MOHAR_WORST],
		source: 'rhodes-1989'
	},
	{
		years: [1754, 1788],
		grams: MOHAR_G * 0.95,
		tier: 'C',
		how: `About 5.4 g, back to about 95%: ${(5.4 * 0.95).toFixed(2)} g (derived). Prithvi Narayan Shah, who took the Valley in 1768, struck fine mohars; the debased “Chyasing” mohars of 1775 were for Tibet.`,
		cites: [MOHAR_WEIGHT, MOHAR_RESTORED],
		source: 'rhodes-1989'
	},
	{
		years: [1789, 1807],
		grams: MOHAR_G * 0.93,
		low: MOHAR_G * 0.88,
		high: MOHAR_G * 0.94,
		tier: 'B',
		how: `About 5.4 g at about 93%: ${(5.4 * 0.93).toFixed(2)} g (derived). Kirkpatrick (1793) implies 92%; dated assays of 1794–1807 give 88–94%.`,
		cites: [MOHAR_WEIGHT, MOHAR_KIRKPATRICK],
		source: 'rhodes-1989'
	},
	{
		years: [1808, 1819],
		grams: MOHAR_G * 0.768,
		low: MOHAR_G * 0.685,
		high: MOHAR_G * 0.829,
		tier: 'B',
		how: `About 5.4 g at Prinsep’s average of 76.8% (68.5–82.9%) for mohars of 1808–1824: ${(5.4 * 0.768).toFixed(2)} g (derived).`,
		cites: [MOHAR_WEIGHT, MOHAR_PRINSEP],
		source: 'rhodes-1989'
	},
	{
		years: [1820, 1834],
		grams: MOHAR_G * 0.8,
		tier: 'B',
		how: `About 5.4 g at about 80%, the fineness from 1820 to at least 1866: ${(5.4 * 0.8).toFixed(2)} g (derived).`,
		cites: [MOHAR_WEIGHT, MOHAR_PRINSEP],
		source: 'rhodes-1989'
	}
];

/**
 * The Swiss franc before the federal franc of 1850 (R-024, 2026-12-17): the Helvetic Republic's
 * franc of 1798, the catalogue's CHF from 1799 (its link from the livre tournois), by its silver.
 */
/**
 * Two silver units of the 1920s–30s before their rates (R-024, 2026-12-17): the Manchukuo yuan of
 * 1932, on silver until 1935, and the Mongolian tögrög of 1925, introduced at the Soviet ruble’s
 * 18 g of silver.
 */
const MANCHUKUO_SILVER: Standard[] = [
	{
		years: [1932, 1934],
		grams: 23.91,
		tier: 'C',
		how: 'The Manchukuo yuan of June 1932, based on 23.91 g of pure silver, until it left silver in 1935 for a peg to the yen.',
		cites: [
			wiki('Manchukuo yuan', [
				'The monetary unit was based on one basic pure silver patron of 23.91 grams.',
				'Manchukuo took the yuan off the silver standard in 1935'
			])
		],
		source: 'wiki-asian-silver-units'
	}
];
const TOGROG_SILVER: Standard[] = [
	{
		years: [1925, 1928],
		grams: 18,
		tier: 'C',
		how: 'The tögrög introduced on 9 December 1925 at one Soviet ruble, 18 g of silver; the sole legal currency from 1 April 1928. Its value after that is not given.',
		cites: [
			wiki(
				'Mongolian tögrög',
				'The tögrög was introduced on December 9, 1925, at a value equal to one Soviet ruble, where one ruble or tögrög was equal to 18 grams (0.58 ozt) of silver.'
			)
		],
		source: 'wiki-asian-silver-units'
	}
];
/** Chile's peso of 8 reales before its rates (R-024, 2026-12-17), at the Spanish dollar's silver. */
const CHILE_REALES: Standard[] = [
	{
		years: [1817, 1826],
		grams: 24.443,
		tier: 'D',
		how: 'Chile kept the Spanish system, 8 reales to the peso, from independence until the decimal law of 1851; the peso is taken at the Spanish dollar of 1772’s 24.443 g of silver.',
		cites: [
			wiki(
				'Chilean peso (1817–1960)',
				'the Spanish currency system continued to be used, in which 8 reales were equal to 1 peso and 16 reales to 1 escudo.'
			),
			SPANISH(
				'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
			)
		],
		source: 'wiki-spdollar'
	},
	{
		years: [1828, 1829],
		grams: 24.431,
		tier: 'D',
		how: 'The peso of 8 reales on the Spanish standard, which Chile’s first monetary law kept: 27.064 g holding 24.431 g of silver. The law is a few years later; these two years have no rate.',
		cites: [book('subercaseaux-1922', 46, ['each peso weighed', 'of fine silver'])],
		source: 'wiki-spdollar'
	}
];
/**
 * Peru's peso of 8 reales (R-136, 2026-12-20): the Spanish standard, kept by the regulation of 1830, until the
 * debased coin of Bolivia and southern Peru had driven it out; then exchange rates (FX_PEGS); then the sol's law.
 */
const FULL_PESO = (542 + 2 / 17) * (230.0465 / 4608) * (130 / 144);
const FEBLE_PESO = (542 + 2 / 17) * (230.0465 / 4608) * (8 / 12);
const PERU_PESO: Standard[] = [
	{
		years: [1822, 1835],
		grams: FULL_PESO,
		tier: 'B',
		how: 'The Spanish standard, which the republic kept: 542 2⁄17 granos at 10 dineros 20 granos, 24.43 g of silver (derived). Lima’s dollars of 1822–35, assayed at the US Mint, held 24.29 g.',
		cites: [
			dargent2021(55, [
				'reglamento del 24 de abril de 1830',
				'las de plata tenían 10 dineros 20 granos'
			]),
			eckfeldt1842(98, 'Dollar … 1822–35 … 416 … 901')
		],
		source: 'eckfeldt-1842'
	},
	{
		years: [1836, 1839],
		grams: FULL_PESO,
		low: FEBLE_PESO,
		high: FULL_PESO,
		tier: 'C',
		how: 'The full peso, still struck: 24.43 g of silver (derived). The south was using debased half and quarter pesos of two-thirds silver, 18.04 g to the peso, and by early 1839 so was the whole country.',
		cites: [
			flatt1988(
				'by the first part of 1839, the only coins remaining in circulation in all of Peru were the debased pesetas and cuatros of Bolivia and South Peru.'
			),
			eckfeldt1842(97, 'The pieces are generally about two-thirds fine')
		],
		source: 'flatt-1988'
	},
	{
		years: [1862, 1863],
		grams: 18,
		tier: 'B',
		how: 'The peso in use was put at 80 centavos of the new sol, which held 22.5 g of silver: 18 g (derived). The debased coin itself held 18.04 g. The old full peso was worth about a sol.',
		cites: [
			flatt1988('the debased peso’s value was established as 80 centavos worth of the new coins')
		],
		source: 'flatt-1988'
	}
];
/** The Central American Republic's peso (R-136), by assays at the US Mint. A grain is 0.06479891 g. */
const CENTRAL_AMERICA_PESO: Standard[] = [
	{
		years: [1824, 1839],
		grams: 415 * 0.06479891 * 0.896,
		tier: 'B',
		how: 'Dollars of 1824–36 averaged 415 grains, 0.896 fine, at the US Mint: 24.09 g of silver (derived). The standard was Spain’s, 10 dineros 20 granos, as the coins say.',
		cites: [
			eckfeldt1842(43, [
				'The monetary system continues the same as that of the mother country.',
				'The dollars, 1824–36, average 415 grains in weight, and 896 thousandths fine'
			])
		],
		source: 'eckfeldt-1842'
	},
	{
		years: [1840, 1846],
		grams: 415 * 0.06479891 * 0.887,
		low: FULL_PESO * 0.8,
		high: 415 * 0.06479891 * 0.896,
		tier: 'C',
		how: 'Dollars of 1840–42 were 0.887 fine; at the older coins’ 415 grains, which is assumed, 23.85 g of silver (derived). Worn cut silver, the commonest coin, was a fifth lighter than a dollar but passed for the same: 19.5 g.',
		cites: [
			eckfeldt1852(2, 'those of 1840 to 1842 averaged 887'),
			dunlop1847(
				323,
				'eight reals of the current money being one-fifth lighter than a new hard dollar, which passes for the same value'
			)
		],
		source: 'eckfeldt-1842'
	},
	{
		years: [1847, 1849],
		grams: 415 * 0.06479891 * 0.85,
		low: FULL_PESO * 0.8,
		high: 415 * 0.06479891 * 0.896,
		tier: 'C',
		how: 'Dollars of 1847 were 0.82 to 0.88 fine: the middle, at 415 grains, which is assumed, is 22.86 g of silver (derived). The US Mint advised paying 92 to 95 cents for one. Cut silver, a fifth lighter than a dollar, is the bottom of the range.',
		cites: [
			eckfeldt1852(
				2,
				'the dollar of 1847 is found to vary from 880 to 820 thousandths in fineness'
			),
			dunlop1847(
				323,
				'eight reals of the current money being one-fifth lighter than a new hard dollar, which passes for the same value'
			)
		],
		source: 'eckfeldt-1842'
	},
	{
		years: [1850, 1858],
		grams: 415 * 0.06479891 * 0.85,
		low: FULL_PESO * 0.8,
		high: 415 * 0.06479891 * 0.896,
		tier: 'C',
		how: 'The coins of 1847, at 22.86 g of silver (derived): no later assay was found. Squier, in 1858, has the same money still in use in Honduras, with foreign coin at its true value: full dollars, and cut silver a fifth lighter (the range).',
		cites: [
			eckfeldt1852(
				2,
				'the dollar of 1847 is found to vary from 880 to 820 thousandths in fineness'
			),
			squier1858(271, [
				'the macaco, or cut money of the old kingdom, a portion of its coinage and that of the Federal Republic',
				'The foreign coins pass at their true valuation'
			])
		],
		source: 'eckfeldt-1842'
	}
];
const GUATEMALA_PESO: Standard[] = [
	{
		years: [1859, 1869],
		grams: 415 * 0.06479891 * 0.85,
		low: FULL_PESO * 0.8,
		high: 415 * 0.06479891 * 0.896,
		tier: 'C',
		how: 'The Central American peso of 8 reales went on until the decimal law of 1869–70 made the unit 25 g at .900. Guatemala’s mint struck about 2,455,000 silver pesos in 1859–70; no assay of them was found, so the coins of 1847, at 22.86 g of silver (derived), are kept, with cut silver a fifth lighter as the low end.',
		cites: [
			read(
				'Young, J. P. (1925). Central American Currency and Finance. Princeton: Princeton University Press, p. 22',
				'https://archive.org/details/bwb_W9-DEE-197',
				'From 1859 to 1870 the mint in Guatemala coined about'
			),
			eckfeldt1852(2, 'the dollar of 1847 is found to vary from 880 to 820 thousandths in fineness')
		],
		source: 'young-1925'
	}
];
/** Curaçao's peso of 8 reaal, a money of account below the Spanish dollar (R-136). */
const CURACAO_PESO: Standard[] = (
	[
		[1799, 1814, 12, 'Between 1799 and 1815, 12 reaal were equal to a Spanish dollar (8 reales).'],
		[1815, 1826, 15, 'From 1815 until 1828, 15 reaal were equal to a Spanish dollar.']
	] as const
).map(([from, to, reaal, quote]) => ({
	years: [from, to],
	grams: (FULL_PESO * 8) / reaal,
	tier: 'C',
	how: `The peso was 8 reaal, and the Spanish dollar passed for ${reaal}: 8⁄${reaal} of its 24.43 g of silver, ${((FULL_PESO * 8) / reaal).toFixed(2)} g (derived). Kelly, in 1821, has the dollar at 11 reaal, probably an older rating.`,
	cites: [
		wiki('Curaçao reaal', quote),
		simons1868(124, 'De peso op acht realen en de reaal op zes stuivers gerekend.')
	],
	source: 'simons-1868'
}));
/** Nearly all the silver struck at Bogotá and Popayán was below standard. */
const COLOMBIA_STRUCK = dargent2021(101, [
	'en moneda de buena ley fue apenas de $ 112,672',
	'(0,666) se acuñaron $ 2’583,972. Y en la de siete dineros (0.583) – de la China - $ 277,832.'
]);
/**
 * Colombia's peso of 8 reales, 1819–1846 (R-136, 2026-12-20; R-024 had the Spanish dollar's silver). A full peso
 * kept the Spanish standard in law, but few were struck: nearly all the coin was of 8 dineros, two-thirds silver.
 */
const COLOMBIA_REALES: Standard[] = [
	{
		years: [1819, 1821],
		grams: 363 * 0.06479891 * 0.73,
		tier: 'C',
		how: 'Dollars of 8 reales of 1819–21 averaged 363 grains, 0.730 fine, at the US Mint: 17.17 g of silver (derived). They varied widely.',
		cites: [
			eckfeldt1842(48, [
				'Dollar, of 8 reals … 1819–21 … 363 … 730',
				'This dollar varies from 707 to 770 in fineness'
			])
		],
		source: 'eckfeldt-1842'
	},
	{
		years: [1822, 1825],
		grams: 363 * 0.06479891 * 0.73,
		low: 363 * 0.06479891 * 0.73,
		high: FULL_PESO,
		tier: 'D',
		how: 'The coins of 1819–21 went on, at 17.17 g of silver to 8 reales (derived). A law of 1821 called for recoining at the Spanish standard, 24.43 g, but little good silver was struck: 96% of the silver of 1820–35 was of 7 or 8 dineros (derived).',
		cites: [COLOMBIA_STRUCK],
		source: 'eckfeldt-1842'
	},
	{
		years: [1826, 1838],
		grams: 8 * 68 * (230.0465 / 4608) * (8 / 12),
		low: 8 * 68 * (230.0465 / 4608) * (8 / 12),
		high: FULL_PESO,
		tier: 'D',
		how: 'The small coins in use: the law of 1826 made the real 68 granos at 8 dineros, so 18.11 g of silver to 8 reales (derived). A full peso of the Spanish standard, kept by the laws of 1826 and 1836, held 24.43 g, but few were struck.',
		cites: [
			colombiaLaws1826(
				286,
				'serà de solo ocho dineros; y el peso del real de sesenta y ocho granos'
			),
			newGranadaLaws1845(375, 'tendrán la lei de diez dineros i veinte granos'),
			COLOMBIA_STRUCK
		],
		source: 'colombia-laws'
	},
	{
		years: [1839, 1846],
		grams: 8 * 68 * (230.0465 / 4608) * (8 / 12),
		low: (230.0465 / 10) * (8 / 12),
		high: FULL_PESO,
		tier: 'D',
		how: 'The small coins in use, 18.11 g of silver to 8 reales (derived). The new pesos of 1839 were a tenth of the mark at 8 dineros, 15.34 g; the few full pesos of the law of 1836 held 24.43 g. The old pesos were later taken at a fifth below the new one of five francs: 18 g.',
		cites: [
			colombiaLaws1826(
				286,
				'serà de solo ocho dineros; y el peso del real de sesenta y ocho granos'
			),
			newGranadaLaws1845(375, [
				'Permitiendo la acuñacion de monedas de plata con la lei de ocho dineros.',
				'á un décimo del marco'
			]),
			read(
				'Tate’s Modern Cambist (1874), p. 182',
				'https://archive.org/details/tatesmoderncamb00tategoog',
				'The old pesos, or pesos Macuquina, which are 20% less in value'
			)
		],
		source: 'colombia-laws'
	},
	{
		years: [1847, 1852],
		grams: 22.5,
		low: 18,
		high: 22.5,
		tier: 'C',
		how: 'From 1847 the peso was 10 reales, equal to five French francs in silver: 25 g at .900, 22.5 g of silver (derived). The older peso of 8 reales, a fifth less, stayed in use beside it until the peso of 10 became the unit in 1853.',
		cites: [
			book('sanchez-1994', 3, 'fuera igual a 5 francos y a 10 reales domésticos'),
			book('mejia-parra-2022', 137, 'making peso of 10 reales the new monetary unit')
		],
		source: 'ocampo-1994'
	}
];
const PH = (quote: string | string[]) => wiki('Philippine peso', quote);
/**
 * The Spanish-Filipino peso (R-097, 2026-12-17), by the Mexican peso's silver: under the bimetallic standard to
 * 1876. From 1877 its exchange on London is used (FX_PEGS).
 */
const SPANISH_FILIPINO_SILVER: Standard[] = [
	{
		years: [1857, 1876],
		grams: 27.07 * 0.903,
		tier: 'C',
		how: 'Accounts were kept in pesos and céntimos from 1857. On the bimetallic standard the peso was worth the silver Mexican peso, 27.07 g at 0.903 fine, 24.44 g of silver (derived), or 1/16 of the gold onza. In 1869 sight rates on London ran from 4s 1¾d to 4s 5¼d (Foreman), which fits its silver.',
		cites: [
			PH([
				'An 1857 decree requiring the keeping of accounts in pesos and céntimos',
				'worth either the silver Mexican peso (27.07 g 0.903 fine'
			])
		],
		source: 'wiki-philippine-peso'
	}
];
const HELVETIC = (quote: string) => wiki('Swiss franc', quote);
const HELVETIC_FRANC: Standard[] = [
	{
		years: [1799, 1803],
		grams: 20 / 3,
		tier: 'C',
		how: 'The Helvetic Republic’s franc of 1798, modelled on the Bern livre of a quarter écu: 6⅔ g of fine silver, 1.48 French francs; struck until 1803.',
		cites: [
			HELVETIC(
				'It contained 6+2⁄3 grams of fine silver and was initially worth 1+1⁄2 livres tournois or 1.48 French francs.'
			)
		],
		source: 'wiki-swiss-franc'
	},
	{
		years: [1804, 1849],
		grams: 20 / 3,
		tier: 'D',
		how: 'The cantons’ francs of the Mediation and after, modelled on the Helvetic franc (6⅔ g of silver), among some 8,000 different coins in circulation by 1820; taken at the Helvetic franc’s silver until the federal franc of 4.5 g in 1850.',
		cites: [
			HELVETIC(
				'but served as the model for the currencies of several cantons in the Mediation period (1803–1814).'
			),
			HELVETIC('As of 1820, a total of 8,000 distinct coins were current in Switzerland')
		],
		source: 'wiki-swiss-franc'
	}
];

/** The Angolan real before 1801 (R-024, 2026-12-17), at the Portuguese real's gold. */
const ANGOLAN_REAL: Standard[] = [
	{
		years: [1750, 1800],
		grams: 13.145 / 6400,
		tier: 'D',
		how: 'The Angolan real “was equal to the Portuguese real”, whose gold peça of 13.145 g passed at 6$400 (0.002054 g a real, derived). Angola’s own coins were copper and silver macutas of 50 réis, so the par is nominal.',
		cites: [
			wiki('Angolan real', [
				'It was equal to the Portuguese real.',
				'In the mid-eighteenth century, copper coins were issued in denominations of 10, 20 and 40 réis'
			]),
			wiki(
				'Portuguese real',
				'The most familiar coin of this series is the peça or 1⁄2 onça worth 6$400.'
			)
		],
		source: 'wiki-portuguese-peca'
	}
];

/** The Afghan rupee's last coins (R-024, 2026-12-17), from the afghani's rate to it. */
/**
 * The Durrani rupee, 1747–1835 (R-174, 2027-01-02): Whitehead's standards from the coins at Lahore. Not
 * assayed, so counted as pure, D. Vigne's rate of 1836 implies about 7.7 g of silver, less than the 10.7 g
 * of these last years, so the real rupee was probably worth less than this by then.
 */
/**
 * The Tibetan tangka before the 1880s (R-174, 2027-01-02), by what it passed for in 1879: both the
 * Sino-Tibetan coins of fine silver and the old Nepalese ones of alloy went at 6 annas of the Indian
 * rupee, 3/8 of its 165 grains. The coins' own silver is a check: about 5.2 g, two-thirds fine, is 3.5 g.
 */
const TANGKA_SILVER: Standard[] = [
	{
		years: [1800, 1878],
		grams: (6 / 16) * 165 * GRAIN,
		tier: 'D',
		how: 'By its worth in 1879, six annas of the Indian rupee’s 16: three eighths of the rupee’s 165 grains of silver, 4.01 g (derived), carried back. Old Nepalese coins of alloy and the Chinese mint’s of fine silver passed at the same value.',
		cites: [
			read(
				'Rhodes, N. G. (1983). The Gaden Tangka of Tibet. Oriental Numismatic Society Occasional Paper 17, p. 4',
				'https://orientalnumismaticsociety.org/archive/OP_017.pdf',
				'Both were equal in value at 6 annas'
			),
			ACT_XVII_1835
		],
		source: 'rhodes-1983'
	}
];
const DURRANI_RUPEE: Standard[] = [
	{
		years: [1747, 1814],
		grams: 178 * GRAIN,
		tier: 'D',
		how: 'The Durrani rupee was struck to a full standard of 178 grains at most mints, 11.5 g of silver (derived, the silver taken as pure). Kashmir’s and the Derajat’s were nearer 170 grains.',
		cites: [
			doc('whitehead-1934', [
				'Early silver issues at most mints are on the full standard of 178 grains',
				'on a scale of about 170 grains throughout'
			])
		],
		source: 'whitehead-1934'
	},
	{
		years: [1815, 1835],
		grams: 165 * GRAIN,
		tier: 'D',
		how: 'From the sixth or seventh year of Mahmud Shah’s second reign, which began in 1809, the rupee of Kandahar, Peshawar and Kabul fell to about 165 grains, 10.7 g of silver (derived, the silver taken as pure).',
		cites: [
			doc('whitehead-1934', [
				'A critical date is the sixth or seventh year of the second reign of Mahmud',
				'drops from the full weight to about 165 grains'
			])
		],
		source: 'whitehead-1934'
	}
];

const AFGHAN_RUPEE_SILVER: Standard[] = [
	{
		years: [1917, 1922],
		grams: 9 / 1.1,
		tier: 'D',
		how: 'The last rupee coins, of Amanullah Khan’s reign: the afghani of 9 g of silver is quoted at 1 rupee 6 paisas (1.1 rupees, 60 paisas to the rupee) “based on the silver contents of the last rupee coins”, so the rupee held about 8.18 g (derived). The rupee followed its silver: an engineer in Kabul wrote in 1917–18 that it had almost doubled from 16 US cents, “because of the rise in silver”.',
		cites: [
			read(
				'Jewett, A. C. (1948). An American Engineer in Afghanistan. Minneapolis: University of Minnesota Press, p. 305',
				'https://archive.org/details/an-american-engineer-in-afghanistan',
				'has almost doubled in value because of the rise in silver'
			),
			wiki('Afghan afghani', [
				'The rate of conversion from the rupee is sometimes quoted as 1 afghani = 1 rupee 6 paisas, based on the silver contents of the last rupee coins and the first afghani coins.',
				'The afghani initially contained 9 grams of silver.'
			])
		],
		source: 'wiki-afghani'
	}
];

/** The afghani's first silver coins, before the fixed rate of 1935 (R-024). */
const AFGHANI_SILVER: Standard[] = [
	{
		years: [1927, 1934],
		grams: 9,
		tier: 'D',
		how: 'The afghani as first coined, 9 g of silver. The exchange rate was set by the market in these years; the coin’s silver is taken as its value.',
		cites: [
			wiki('Afghan afghani', [
				'The afghani initially contained 9 grams of silver.',
				'Except during World War I, Afghanistan’s foreign exchange rate has been freely determined by market forces.'
			])
		],
		source: 'wiki-afghani'
	}
];

/**
 * Bolivia's sol, the real of eight to the peso, 1827–1863 (R-024): the Spanish dollar's real until
 * the decree of 10 October 1829, then the moneda feble, struck at 8 dineros (two-thirds fine) at the
 * old weight (Mitre 1986). The peso fuerte went on at the old standard beside it.
 */
const SOL_FEBLE = read(
	'Mitre, A. (1986). El monedero de los Andes: región económica y moneda boliviana en el siglo XIX. La Paz: Hisbol, p. 31',
	'https://archive.org/details/1981mitreantoniopatriarcasdelaplataestructurasocioeconomicamineriaboliviaxix1',
	'con la ley de 8 dineros justos sin alterar el peso ni la estampa'
);
const SOL_DISCOUNT = read(
	'Mitre, A. (1986). El monedero de los Andes: región económica y moneda boliviana en el siglo XIX. La Paz: Hisbol, p. 60',
	'https://archive.org/details/1981mitreantoniopatriarcasdelaplataestructurasocioeconomicamineriaboliviaxix1',
	'por un 35% de diferencia que había entre la fuerte y la feble'
);
const SOL_STANDARDS: Standard[] = [
	{
		years: [1827, 1829],
		grams: 24.443 / 8,
		tier: 'C',
		how: 'An eighth of the peso fuerte, struck at the colonial standard: the Spanish dollar of 1772’s 24.443 g of silver over 8, 3.055 g (derived).',
		cites: [
			SPANISH(
				'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
			)
		],
		source: 'mitre-1986'
	},
	{
		years: [1830, 1863],
		grams: ((24.443 / 8) * (8 / 12)) / (130 / 144),
		high: 24.443 / 8,
		tier: 'D',
		how: 'The moneda feble: the real at its old weight but 8 dineros fine (two-thirds) instead of 10 dineros 20 granos, 2.26 g of silver (derived). Inside Bolivia it passed at face beside the fuerte; at the coast it was discounted by up to 35% around 1860, more than its silver warranted. The upper bound is the fuerte’s real.',
		cites: [SOL_FEBLE, SOL_DISCOUNT],
		source: 'mitre-1986'
	}
];

/** Bolivia's boliviano of 1864, five francs in silver, until the gold standard of 1908 (R-024). */
const BOLIVIANO_1864: Standard[] = [
	{
		years: [1863, 1863],
		grams: 500 * (230.0465 / 4608) * 0.9,
		tier: 'C',
		how: 'The law of 29 June 1863 made the boliviano 500 granos of the Castilian mark at 900 thousandths, 22.46 g of silver (derived). It was rated at five to four against the coin then in use, of 400 granos; the first pieces are of 1864.',
		cites: [
			read(
				'Bolivia, Ley de 29 de junio de 1863, arts. 1, 2 and 7. LexiVox',
				'https://www.lexivox.org/norms/BO-L-18630629-6.xhtml',
				'El Boliviano ó peso fuerte que tendrá el peso de 500 granos del marco castellano'
			)
		],
		source: 'eswiki-boliviano-1864'
	},
	{
		years: [1864, 1908],
		grams: 22.5,
		tier: 'D',
		how: 'Five French francs in silver: the five-franc piece of 25 g at .900, 22.5 g of silver (derived). The boliviano was fixed at 5 francs when it was introduced and went onto gold only at the end of 1908; once silver fell after 1873 a silver boliviano was worth its silver, not five gold francs. That Bolivia kept the silver standard is an inference from the gold law of 1908, not a source’s statement.',
		cites: [
			doc('eswiki-boliviano-1864', [
				'El boliviano se fijó inicialmente a una cotización de 1 boliviano = 5 francos franceses.',
				'El 31 de diciembre de 1908, la moneda fue puesto en un nuevo estándar de oro'
			])
		],
		source: 'eswiki-boliviano-1864'
	}
];

/** Puerto Rico's peso of eight reales, the Spanish dollar, before its yearly rates (R-024). */
const PUERTO_RICO_DOLLAR = [
	doc(
		'eswiki-peso-pr',
		'Inicialmente estaba dividido en ocho reales que equivalían a ocho reales españoles.'
	),
	SPANISH(
		'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
	)
];
const MACUQUINA = (page: number, quote: string | string[]) =>
	book('navarro-macuquina', page, quote);
/**
 * Puerto Rico's peso before 1884, as a share of the Spanish dollar's silver (R-104). The island
 * reckoned in cut coin (macuquina) from 1813 to 1857, which passed at par with milled dollars at
 * first, then at a discount the crown came to state: 12½%.
 */
const PUERTO_RICO_PESO: Standard[] = [
	{
		years: [1812, 1820],
		grams: 24.443,
		low: (24.443 * 0.89) / 0.9028,
		high: 24.443,
		tier: 'D',
		how: 'The peso of eight reales, as the Spanish dollar of 1772, 24.443 g of silver at its legal 0.9028 (perhaps 0.89 in fact). Notes to 1813, then cut coin (macuquina), far lighter, which the public took “por su valor representativo de fuerte”, at the milled dollar’s value; the notes’ fall is not shown.',
		cites: [
			...PUERTO_RICO_DOLLAR,
			MACUQUINA(
				113,
				'libre circulación de la moneda macuquina por su valor representativo de fuerte que los'
			)
		],
		source: 'navarro-macuquina'
	},
	{
		years: [1821, 1823],
		grams: (24.443 * 8) / 9,
		low: (24.443 * 0.89) / 0.9028 / 1.25,
		high: (24.443 * 8) / 9,
		tier: 'C',
		how: 'The peso of cut coin (macuquina): from 1821 foreign ships paid half their duties in milled silver, and Aguadilla’s merchants complained of losing 12½% on the exchange. In April 1823 the premium in the capital had reached 25%, the low figure. Nine reales to the milled dollar’s eight: eight ninths of the Spanish dollar’s 24.443 g of silver (derived).',
		cites: [
			...PUERTO_RICO_DOLLAR,
			MACUQUINA(
				112,
				'la isla y que esta singularidad le ocasionaba la pérdida de un 12½% en el cambio'
			),
			MACUQUINA(113, 'por lo cual había llegado el agio hasta el 25%')
		],
		source: 'navarro-macuquina'
	},
	{
		years: [1824, 1827],
		grams: (24.443 * 8) / 9,
		low: (24.443 * 0.89) / 0.9028 / 1.25,
		high: 24.443 / 1.065,
		tier: 'D',
		how: 'The peso of cut coin (macuquina). No rate is dated to these years: the 12½% of 1821 and of 1831 is taken, eight ninths of the Spanish dollar’s 24.443 g of silver (derived). The premium on milled money was 25% in April 1823 and 6½% after September 1827, the low and high figures.',
		cites: [
			...PUERTO_RICO_DOLLAR,
			MACUQUINA(
				112,
				'la isla y que esta singularidad le ocasionaba la pérdida de un 12½% en el cambio'
			),
			MACUQUINA(120, 'pesos fuertes aumento a la macuquina un 12 ½ %')
		],
		source: 'navarro-macuquina'
	},
	{
		years: [1828, 1828],
		grams: 24.443 / 1.065,
		low: (24.443 * 0.89) / 0.9028 / 1.065,
		high: 24.443 / 1.065,
		tier: 'C',
		how: 'The peso of cut coin (macuquina): merchants of Aguadilla wrote, some months after September 1827, that those who paid duties in the capital gained 6½% by changing milled money into cut. The Spanish dollar’s 24.443 g of silver, divided by 1.065 (derived).',
		cites: [
			...PUERTO_RICO_DOLLAR,
			MACUQUINA(
				117,
				'6½% que les resultaba del cambio de la moneda fuerte a macuquina por manera que la'
			)
		],
		source: 'navarro-macuquina'
	},
	{
		years: [1829, 1830],
		grams: (24.443 * 8) / 9,
		low: (24.443 * 0.89) / 0.9028 / 1.25,
		high: 24.443 / 1.065,
		tier: 'D',
		how: 'The peso of cut coin (macuquina). No rate is dated to these years: the 12½% of 1831 is taken, eight ninths of the Spanish dollar’s 24.443 g of silver (derived). The high figure is the 6½% of about 1828.',
		cites: [
			...PUERTO_RICO_DOLLAR,
			MACUQUINA(
				112,
				'la isla y que esta singularidad le ocasionaba la pérdida de un 12½% en el cambio'
			),
			MACUQUINA(120, 'pesos fuertes aumento a la macuquina un 12 ½ %')
		],
		source: 'navarro-macuquina'
	},
	{
		years: [1831, 1857],
		grams: (24.443 * 8) / 9,
		low: (24.443 * 0.875 * 0.89) / 0.9028,
		high: (24.443 * 8) / 9,
		tier: 'C',
		how: 'The peso of cut coin (macuquina), at nine reales to the milled dollar’s eight: a pension of 1831 in dollars was paid in cut coin with 12½% added. The decree of 5 May 1857 withdrew it at “the official discount of twelve and a half per cent at which it now circulates”, 7⁄8 if taken off the face: the low figure. Eight ninths of the Spanish dollar’s 24.443 g of silver (derived).',
		cites: [
			...PUERTO_RICO_DOLLAR,
			MACUQUINA(120, 'pesos fuertes aumento a la macuquina un 12 ½ %'),
			MACUQUINA(122, 'descuento oficial del doce y medio por ciento con que actualmente'),
			MACUQUINA(132, 'a razón de nueve (9) reales macuquinos por cada peso de cuño español')
		],
		source: 'navarro-macuquina'
	},
	{
		years: [1858, 1883],
		grams: 24.443,
		low: (24.443 * 0.89) / 0.9028,
		high: 24.443,
		tier: 'D',
		how: 'After the cut coin was withdrawn in 1857, the peso of full-weight silver, “peso fuerte”, then Mexican dollars: the Spanish dollar of 1772, 24.443 g of silver at its legal 0.9028 (perhaps 0.89 in fact). No exchange rate is used, but for 1878, which has one.',
		cites: [...PUERTO_RICO_DOLLAR, MACUQUINA(109, 'llamado de peso fuerte, 1857 a 1861')],
		source: 'navarro-macuquina'
	}
];

/** Four drachmas to the denarius, in which the point is quoted (R-138; before-1800.ts). */
function egyptianDrachma(): AncientAnchor {
	const cites = [...EGYPT_TETRADRACHM_CITES, OBOL_CITE];
	checked('ANCIENT Egyptian drachma', cites);
	return {
		year: (20 + 296) / 2,
		span: (296 - 20) / 2,
		value: 4,
		tier: 'C',
		source: 'egypt-tetradrachm',
		note: `Four drachmas, the tetradrachm of Alexandria, passed for one denarius. The coin held less silver than the denarius: 3.4 g under Tiberius, 2.45 g under Nero, and 0.6 g in 167–169 and again by 192, when the denarius held about 2 g. Egypt’s coinage was closed, so the rate is what it bought. ${cites.map(citeText).join(' ')}`
	};
}

/**
 * The Song huizi in written cash (R-139; before-1800.ts): guan of notes per cash, 770 / (1,000 × coins),
 * as a guan was a short string of 770 coins and the app's Song cash is written cash. The last point,
 * of 1276, is in guan of Zhongtong notes (X-CNZ), so it is never joined to the others.
 */
function huiziAnchors(): AncientAnchor[] {
	const perCash = (coins: number) => 770 / (1000 * coins);
	const points = HUIZI_POINTS.map(({ years: [from, to], coins, low, high, tier, how, cites }) => {
		const all = [...cites, ...HUIZI_STRING];
		checked(`ANCIENT huizi ${from}–${to}`, all);
		const written = Math.round((1000 * coins) / 770);
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value: perCash(coins),
			// More coins to the note is fewer notes to the cash.
			...(low !== undefined && high !== undefined
				? { low: perCash(high), high: perCash(low) }
				: {}),
			tier,
			source: 'peng-1994-huizi',
			note: `${how} A guan of notes was a short string of 770 coins, and Song prices were written in such strings, so ${coins} coins are ${written} cash as written (1,000 × ${coins} / 770, derived). ${all.map(citeText).join(' ')}`
		};
	});
	checked('ANCIENT huizi 1276', HUIZI_END_CITES);
	return [
		...points,
		{
			year: 1276,
			span: 0,
			// 50 guanzi to the Zhongtong guan, 3 huizi of the 18th term to the guanzi (derived).
			value: 150,
			tier: 'E',
			source: 'peng-1994-huizi',
			hub: 'X-CNZ',
			note: `In 1276 the Mongols redeemed the last Song notes, Jia Sidao’s guanzi of 1264, at fifty to a guan of their Zhongtong notes. A guanzi was three huizi of the 18th term, so 150 huizi to the Zhongtong guan (50 × 3, derived), worth about a quarter of a gram of silver. ${HUIZI_END_CITES.map(citeText).join(' ')}`
		}
	];
}
export const ANCIENT_FX: AncientSeries[] = [
	SOUTH_RUSSIA,
	PRIMORYE,
	UKRAINE_1919,
	GEORGIA_COLLAPSE,
	...FAR_EAST_SERIES,
	BIAFRA,
	GUADELOUPE_CARRIED,
	{ id: 'X-XRD', hub: 'XAG', reach: REACH, anchors: anchorsOf(STANDARDS) },
	{ id: 'X-XRS', hub: 'XAU', reach: REACH, anchors: anchorsOf(SOLIDUS_STANDARDS) },
	{ id: 'X-XMS', hub: 'XAU', reach: REACH, anchors: anchorsOf(MEROVINGIAN_STANDARDS) },
	{ id: 'X-XUD', hub: 'XAU', reach: REACH, anchors: anchorsOf(UMAYYAD_STANDARDS) },
	{ id: 'X-XAD', hub: 'XAU', reach: REACH, anchors: anchorsOf(ABBASID_DINAR_STANDARDS) },
	{ id: 'X-XAH', hub: 'XAG', reach: REACH, anchors: anchorsOf(ABBASID_DIRHAM_STANDARDS) },
	{ id: 'X-XPD', hub: 'XAU', reach: REACH, anchors: anchorsOf(DARIC_STANDARDS) },
	{
		id: 'X-RUM',
		hub: 'XAG',
		reach: REACH,
		anchors: anchorsOf([...MUSCOVY_EARLY, ...MUSCOVY_STANDARDS])
	},
	{ id: 'X-RUG', hub: 'XAG', reach: REACH, anchors: anchorsOf(GRIVNA_STANDARDS) },
	{ id: 'X-RUK', hub: 'XAG', reach: 0, anchors: anchorsOf(GRIVNA_KUN_STANDARDS) },
	{ id: 'X-AHG', hub: 'XAG', reach: 0, anchors: anchorsOf(CONVENTION_GULDEN_STANDARDS) },
	{ id: 'X-BEG', hub: 'XAG', reach: 0, anchors: anchorsOf(FLEMISH_STANDARDS) },
	{
		id: 'X-PTR',
		hub: 'XAU',
		reach: 0,
		anchors: anchorsOf([...CRUZADO_STANDARDS, ...PEÇA_STANDARDS])
	},
	{ id: 'X-SED', hub: 'XAG', reach: 0, anchors: anchorsOf(SWEDISH_DALER_STANDARDS) },
	{ id: 'X-BRS', hub: 'XAU', reach: 0, anchors: anchorsOf(BRAZIL_PEÇA_STANDARDS) },
	{ id: 'X-DES', hub: 'XAG', reach: 0, anchors: anchorsOf(SOUTH_GERMAN_STANDARDS) },
	{
		id: 'X-ITN',
		hub: 'XAG',
		reach: 0,
		anchors: anchorsOf([...NAPLES_BEFORE_1734, ...TWO_SICILIES_STANDARDS])
	},
	{
		id: 'X-ITO',
		hub: 'XAG',
		reach: 0,
		anchors: anchorsOf([...SICILIAN_ONZA_BEFORE_1735, ...SICILIAN_ONZA_STANDARDS])
	},
	{ id: 'X-ETM', hub: 'XAG', reach: 0, anchors: anchorsOf(MENELIK_BIRR_STANDARDS) },
	{ id: 'X-UZB', hub: 'XAG', reach: 0, anchors: anchorsOf(BUKHARA_STANDARDS) },
	{ id: 'X-ITR', hub: 'XAG', reach: 0, anchors: anchorsOf(ROMAN_SCUDO_STANDARDS) },
	{ id: 'X-ITH', hub: 'XAG', reach: 0, anchors: anchorsOf(PAPAL_LIRA_STANDARDS) },
	{ id: 'X-ITS', hub: 'XAG', reach: 0, anchors: anchorsOf(SARDINIAN_LIRA_STANDARDS) },
	{ id: 'X-ITK', hub: 'XAG', reach: 0, anchors: anchorsOf(NAPOLEONIC_LIRA_STANDARDS) },
	{ id: 'X-ITE', hub: 'XAG', reach: 0, anchors: anchorsOf(REVOLUTIONARY_LIRA_STANDARDS) },
	{ id: 'X-ITT', hub: 'XAG', reach: 0, anchors: anchorsOf(TUSCAN_LIRA_STANDARDS) },
	{ id: 'X-ITV', hub: 'XAG', reach: 0, anchors: anchorsOf(LOMBARDO_VENETIAN_STANDARDS) },
	{ id: 'X-MTS', hub: 'XAG', reach: 0, anchors: anchorsOf(MALTESE_SCUDO_STANDARDS) },
	{ id: 'X-CNZ', hub: 'XAG', reach: REACH, anchors: anchorsOf(YUAN_PAPER_STANDARDS) },
	{ id: 'X-DEI', hub: 'XAG', reach: REACH, anchors: anchorsOf(REICHSTHALER_STANDARDS) },
	{ id: 'X-DEL', hub: 'XAG', reach: REACH, anchors: anchorsOf(LUBECK_MARK_STANDARDS) },
	{ id: 'X-NLL', hub: 'XAG', reach: REACH, anchors: anchorsOf(LION_DOLLAR_STANDARDS) },
	// The silver fell and rose in the Hussite wars, so 1419 and 1471 are not joined.
	{ id: 'X-CZG', hub: 'XAG', reach: 10, anchors: anchorsOf(PRAGUE_GROSCHEN_STANDARDS) },
	{ id: 'X-PLT', hub: 'XAG', reach: REACH, anchors: anchorsOf(PRUSSIAN_MARK_STANDARDS) },
	{ id: 'X-XAM', hub: 'XAU', reach: 0, anchors: anchorsOf(ALMORAVID_STANDARDS) },
	{ id: 'X-INY', hub: 'XAU', reach: 0, anchors: anchorsOf(VIJAYANAGARA_STANDARDS) },
	// R-137
	{ id: 'X-XGA', hub: 'XAG', reach: 0, anchors: anchorsOf(AEGINA_STANDARDS) },
	{ id: 'X-XGK', hub: 'XAG', reach: 0, anchors: anchorsOf(CORINTH_STANDARDS) },
	{ id: 'X-XTY', hub: 'XAG', reach: 0, anchors: anchorsOf(TYRE_STANDARDS) },
	{ id: 'X-XAK', hub: 'XAU', reach: 0, anchors: anchorsOf(ALMOHAD_STANDARDS) },
	{ id: 'X-XCB', hub: 'XAU', reach: 0, anchors: anchorsOf(CRUSADER_BEZANT_STANDARDS) },
	// Its longest gap, 609 to 636, is a gradual decline.
	{ id: 'X-XVT', hub: 'XAU', reach: 30, anchors: anchorsOf(TREMISSIS_STANDARDS) },
	// R-138
	{ id: 'X-PLK', hub: 'XAG', reach: 0, anchors: anchorsOf(KRAKOW_GROSZ_STANDARDS) },
	{ id: 'X-ITD', hub: 'XAG', reach: 0, anchors: anchorsOf(PIEDMONTESE_LIRA_STANDARDS) },
	{ id: 'X-EGR', hub: 'X-XRD', reach: 0, anchors: [egyptianDrachma()] },
	// R-139
	// Points 23 years apart (1210–1233) are joined; 1234 and 1264 are not.
	{ id: 'X-CNH', hub: 'X-CNW', reach: 25, anchors: huiziAnchors() },
	// R-139. Its ranges meet end to end.
	{ id: 'X-CNP', hub: 'XAG', reach: 0, anchors: anchorsOf(BAOCHAO_STANDARDS) },
	// R-139
	{ id: 'X-DEB', hub: 'XAU', reach: 0, anchors: anchorsOf(BREMEN_THALER_STANDARDS) },
	{ id: 'X-CHG', hub: 'XAG', reach: 0, anchors: anchorsOf(GENEVAN_FLORIN_STANDARDS) },
	// R-139
	{ id: 'X-MMS', hub: 'XAG', reach: 0, anchors: anchorsOf(KYAT_STANDARDS) },
	// R-139. A value every year, so nothing to join.
	{ id: 'X-SEM', hub: 'XAG', reach: 0, anchors: anchorsOf(SWEDISH_MARK_STANDARDS) },
	// R-139. João I's coins are given at their first and last emissions; 1415 to 1434 is the longest gap.
	{ id: 'X-PTL', hub: 'XAG', reach: 20, anchors: anchorsOf(PORTUGUESE_LIBRA_STANDARDS) },
	// R-139
	{ id: 'X-AMT', hub: 'XAG', reach: 0, anchors: anchorsOf(TRAM_STANDARDS) },
	{ id: 'X-XTA', hub: 'XAG', reach: 0, anchors: anchorsOf(TREBIZOND_ASPER_STANDARDS) },
	{ id: 'X-BDT', hub: 'XAG', reach: 0, anchors: anchorsOf(BENGAL_TANKA_STANDARDS) },
	{ id: 'X-ESM', hub: 'XAG', reach: REACH, anchors: anchorsOf(MARAVEDI_STANDARDS) },
	{ id: 'X-INT', hub: 'XAG', reach: REACH, anchors: anchorsOf(TANKA_STANDARDS) },
	{ id: 'X-INV', hub: 'XAG', reach: REACH, anchors: anchorsOf(PRATIHARA_STANDARDS) },
	{ id: 'X-AFS', hub: 'XAG', reach: REACH, anchors: anchorsOf(SHAHI_STANDARDS) },
	{ id: 'X-INC', hub: 'XAG', reach: REACH, anchors: anchorsOf(GUJARAT_STANDARDS) },
	{ id: 'X-IND', hub: 'XAG', reach: REACH, anchors: anchorsOf(DELHI_STANDARDS) },
	{ id: 'X-ING', hub: 'XAU', reach: 150, anchors: anchorsOf(GUPTA_STANDARDS) },
	{ id: 'X-EGD', hub: 'XAG', reach: REACH, anchors: anchorsOf(PTOLEMAIC_STANDARDS) },
	{ id: 'X-INK', hub: 'XAU', reach: REACH, anchors: anchorsOf(KUSHAN_STANDARDS) },
	{ id: 'X-ETA', hub: 'XAU', reach: REACH, anchors: anchorsOf(AKSUM_STANDARDS) },
	{ id: 'X-EGF', hub: 'XAU', reach: REACH, anchors: anchorsOf(FATIMID_STANDARDS) },
	{
		id: 'X-MLC',
		hub: 'XAU',
		reach: REACH,
		anchors: anchorsOf([...COWRIE_STANDARDS, ...NIGER_BEND_COWRIES])
	},
	{
		id: 'X-NGC',
		hub: 'XAU',
		reach: REACH,
		anchors: [...anchorsOf(COAST_COWRIES), ...coastDollars()].sort((a, b) => a.year - b.year)
	},
	{ id: 'X-CNB', hub: 'XAG', reach: REACH, anchors: anchorsOf(YUNNAN_COWRIES) },
	{ id: 'X-INW', hub: 'XAG', reach: REACH, anchors: anchorsOf(BENGAL_COWRIES) },
	{
		id: 'X-IEB',
		hub: 'XAG',
		reach: REACH,
		anchors: [...anchorsOf([...IRISH_COW, ...IRISH_COW_PRICES]), IRISH_COW_IN_IRISH_MONEY]
	},
	{ id: 'X-XOX', hub: 'XAG', reach: 0, anchors: anchorsOf(ATHENS_OX) },
	{ id: 'X-HUD', hub: 'XAU', reach: REACH, anchors: anchorsOf(HUNGARY_GOLD_STANDARDS) },
	{
		id: 'X-IRT',
		hub: 'XAU',
		reach: REACH,
		anchors: [
			...anchorsOf(TUMAN_STANDARDS),
			...anchorsOf(TUMAN_SILVER).map((a) => ({ ...a, hub: 'XAG' as const }))
		].sort((a, b) => a.year - b.year)
	},
	{ id: 'X-EGA', hub: 'XAU', reach: REACH, anchors: anchorsOf(MAMLUK_STANDARDS) },
	{ id: 'X-EGM', hub: 'XAU', reach: REACH, anchors: anchorsOf(MITHQAL_STANDARDS) },
	{ id: 'X-MAC', hub: 'XAG', reach: 30, anchors: newEngland('X-MAC', MASSACHUSETTS_STANDARDS) },
	{ id: 'X-CTC', hub: 'XAG', reach: 30, anchors: newEngland('X-CTC', CONNECTICUT_STANDARDS) },
	{ id: 'X-RIC', hub: 'XAG', reach: 30, anchors: newEngland('X-RIC', RHODE_ISLAND_STANDARDS) },
	{ id: 'X-NHC', hub: 'XAG', reach: 30, anchors: newEngland('X-NHC', NEW_HAMPSHIRE_STANDARDS) },
	{ id: 'X-TNC', hub: 'XAU', reach: REACH, anchors: anchorsOf(CARTHAGE_STANDARDS) },
	{ id: 'X-MXC', hub: 'XAG', reach: REACH, anchors: anchorsOf(CACAO_STANDARDS) },
	{ id: 'X-USW', hub: 'XAG', reach: REACH, anchors: anchorsOf(WAMPUM_STANDARDS) },
	{ id: 'X-XSN', hub: 'XAG', reach: REACH, anchors: anchorsOf(SASANIAN_STANDARDS) },
	{ id: 'X-XLY', hub: 'XAU', reach: 0, anchors: anchorsOf(LYDIAN_STANDARDS) },
	{ id: 'X-XLS', hub: 'XAG', reach: 0, anchors: anchorsOf(LYDIAN_SILVER) },
	{ id: 'X-XPS', hub: 'XAG', reach: 0, anchors: anchorsOf(SIGLOS_STANDARDS) },
	{ id: 'X-XCI', hub: 'XAG', reach: 0, anchors: anchorsOf(TARSUS_STANDARDS) },
	{ id: 'X-XLC', hub: 'XAG', reach: 0, anchors: anchorsOf(LYCIAN_STANDARDS) },
	{ id: 'X-XKN', hub: 'XAG', reach: 0, anchors: anchorsOf(CAUNUS_STANDARDS) },
	{ id: 'X-XHE', hub: 'XAG', reach: 0, anchors: anchorsOf(CARIAN_STANDARDS) },
	{ id: 'X-XTP', hub: 'XAG', reach: 0, anchors: anchorsOf(EARLY_TYRE_STANDARDS) },
	{ id: 'X-XSI', hub: 'XAG', reach: 0, anchors: anchorsOf(SIDON_STANDARDS) },
	{ id: 'X-XBY', hub: 'XAG', reach: 0, anchors: anchorsOf(BYBLOS_STANDARDS) },
	{ id: 'X-XAW', hub: 'XAG', reach: 0, anchors: anchorsOf(ARWAD_STANDARDS) },
	{ id: 'X-XSE', hub: 'XAG', reach: 0, anchors: anchorsOf(SELEUCID_STANDARDS) },
	{ id: 'X-XPA', hub: 'XAG', reach: 0, anchors: anchorsOf(PARTHIAN_STANDARDS) },
	{ id: 'X-INA', hub: 'XAG', reach: 0, anchors: anchorsOf(KARSHAPANA_STANDARDS) },
	{ id: 'X-XDH', hub: 'XAG', reach: REACH, anchors: anchorsOf(DIRHAM_STANDARDS) },
	{ id: 'X-XFD', hub: 'XAG', reach: REACH, anchors: anchorsOf(DENIER_STANDARDS) },
	{ id: 'X-XEP', hub: 'XAG', reach: REACH, anchors: anchorsOf(PENNY_STANDARDS) },
	{ id: 'X-XLT', hub: 'XAG', reach: REACH, anchors: livreAnchors() },
	{ id: 'X-SVO', hub: 'XAG', reach: 0, anchors: anchorsOf(SALVADOR_SILVER_PESO) },
	{ id: 'X-GTP', hub: 'XAG', reach: 0, anchors: anchorsOf(GUATEMALA_PESO) },
	{ id: 'CRC', hub: 'XAG', reach: 0, anchors: anchorsOf(COSTA_RICA_COLON_SILVER) },
	{ id: 'X-CRP', hub: 'XAG', reach: 0, anchors: anchorsOf(COSTA_RICA_SILVER_PESO) },
	{ id: 'X-NIP', hub: 'XAG', reach: 0, anchors: anchorsOf(NICARAGUA_SILVER_PESO) },
	{ id: 'X-HNR', hub: 'XAG', reach: 0, anchors: anchorsOf(HONDURAS_REAL) },
	{ id: 'X-HNP', hub: 'XAG', reach: 0, anchors: anchorsOf(HONDURAS_SILVER_PESO) },
	{
		id: 'X-NSC',
		hub: 'XAG',
		reach: 0,
		anchors: anchorsOf(
			beforeSterlingRates(
				1750,
				10 / 9,
				'The Halifax rating, 5 shillings to the Spanish dollar of 4s 6d sterling, which the colony took up by custom about 1750 and kept until 1842',
				188,
				'the Halifax rating of 5',
				[mccullough1983(85, 'The rating was only established by custom')]
			)
		)
	},
	{
		id: 'X-PEC',
		hub: 'XAG',
		reach: 0,
		anchors: anchorsOf(
			beforeSterlingRates(
				1785,
				10 / 9,
				'Five shillings to the Spanish dollar of 4s 6d sterling, the island’s “lawful money” by its act of 1785',
				195,
				'lawful money of this island'
			)
		)
	},
	{
		id: 'X-BZC',
		hub: 'XAG',
		reach: 0,
		anchors: anchorsOf(
			beforeSterlingRates(
				1784,
				(6 + 8 / 12) / (4 + 4 / 12),
				'Jamaica currency, in which the Spanish dollar was 6s 8d, against 4s 4d in sterling, the rating the order of 1825 used (at the usual 4s 6d the pound would hold 4% more)',
				140,
				'the basis of'
			)
		)
	},
	{
		id: 'X-COR',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(anchorsOf(COLOMBIA_REALES), COLOMBIAN_REAL, 'wiki-colombian-real')
	},
	{
		id: 'X-CRR',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(
			anchorsOf(CENTRAL_AMERICA_PESO),
			COSTA_RICAN_REAL,
			'wiki-costa-rican-real'
		)
	},
	{
		id: 'X-ARE',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(anchorsOf(SPDOLLAR_STANDARDS), ARGENTINE_REAL, 'wiki-argentine-real')
	},
	{
		id: 'X-SVR',
		hub: 'XAG',
		reach: 0,
		anchors: [
			...peggedAnchors(anchorsOf(CENTRAL_AMERICA_PESO), SALVADORAN_REAL, 'wiki-salvadoran-real'),
			...anchorsOf(SALVADOR_FOREIGN_SILVER)
		]
	},
	{ id: 'X-DEN', hub: 'XAG', reach: 0, anchors: anchorsOf(NORTH_GERMAN_THALER) },
	{
		id: 'X-ITU',
		hub: 'XAG',
		reach: 0,
		anchors: anchorsOf(LUCCAN_LIRA_STANDARDS)
	},
	{ id: 'X-IDG', hub: 'XAG', reach: 0, anchors: anchorsOf(VOC_GUILDER_STANDARDS) },
	{ id: 'X-IDV', hub: 'XAG', reach: 0, anchors: anchorsOf(JAVA_RUPEE_STANDARDS) },
	{
		id: 'X-TTS',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(
			anchorsOf(SPDOLLAR_STANDARDS),
			TRINIDADIAN_DOLLAR,
			'wiki-trinidadian-dollar'
		)
	},
	{
		id: 'X-TTB',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(
			anchorsOf(SPDOLLAR_STANDARDS),
			TOBAGONIAN_DOLLAR,
			'wiki-tobagonian-dollar'
		)
	},
	{
		id: 'X-XLP',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(livreAnchors(), LIVRE_PARISIS, 'wiki-livre-parisis')
	},
	{
		id: 'X-HTL',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(livreAnchors(), SAINT_DOMINGUE, 'mccusker-1978')
	},
	{
		id: 'X-CAL',
		hub: 'XAG',
		reach: 0,
		anchors: [
			...peggedAnchors(livreAnchors(), NEW_FRANCE, 'shortt-1925'),
			...anchorsOf(QUEBEC_LIVRE)
		]
	},
	{ id: 'X-SRC', hub: 'XAG', reach: 0, anchors: anchorsOf(SURINAME_CARDS) },
	{
		id: 'X-INP',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(anchorsOf(MUGHAL_STANDARDS), GOA_RUPIA, 'wiki-goa-rupia')
	},
	{
		id: 'X-MUD',
		hub: 'XAG',
		reach: 0,
		anchors: peggedAnchors(anchorsOf(MUGHAL_STANDARDS), MAURITIUS, 'chalmers-1893')
	},
	{ id: 'X-XAR', hub: 'XAG', reach: REACH, anchors: anchorsOf(DRACHMA_STANDARDS) },
	{ id: 'X-XBS', hub: 'XAG', reach: REACH, anchors: anchorsOf(SHEKEL_STANDARDS) },
	{ id: 'X-EGB', hub: 'XAG', reach: REACH, anchors: anchorsOf(DEBEN_STANDARDS) },
	{ id: 'X-EGG', hub: 'XAG', reach: REACH, anchors: anchorsOf(GOLD_DEBEN_STANDARDS) },
	{ id: 'X-XVD', hub: 'XAU', reach: REACH, anchors: anchorsOf(DUCAT_STANDARDS) },
	{ id: 'X-JPR', hub: 'XAU', reach: REACH, anchors: anchorsOf(RYO_STANDARDS) },
	{ id: 'X-JPM', hub: 'XAG', reach: REACH, anchors: anchorsOf(MONME_STANDARDS) },
	// No reach: 1734–1735 and the years outside the table stay empty.
	{ id: 'X-JPC', hub: 'XAU', reach: 0, anchors: monAnchors() },
	{ id: 'X-OTA', hub: 'XAG', reach: REACH, anchors: anchorsOf(AKCE_STANDARDS) },
	// Clio Infra's yearly exchange replaces this in ancientSeries.
	{ id: 'X-IEO', hub: 'GBP', reach: REACH, anchors: [] },
	// The same for the Canadian pound.
	{ id: 'X-CAP', hub: 'GBP', reach: REACH, anchors: [] },
	{ id: 'X-DKC', hub: 'GBP', reach: REACH, anchors: [] },
	// The Danish West Indian rigsdaler, from the courant's (R-097).
	{ id: 'X-VIR', hub: 'GBP', reach: 0, anchors: [] },
	{ id: 'X-ZAR', hub: 'GBP', reach: 0, anchors: CAPE_RIXDOLLAR },
	{ id: 'X-INH', hub: 'XAU', reach: 0, anchors: anchorsOf(STAR_PAGODA) },
	{ id: 'X-GHA', hub: 'GBP', reach: 0, anchors: GOLD_COAST_ACKIE },
	{ id: 'X-PHF', hub: 'XAG', reach: 0, anchors: anchorsOf(SPANISH_FILIPINO_SILVER) },
	{ id: 'X-GYG', hub: 'GBP', reach: 0, anchors: GUIANA_GUILDER },
	{ id: 'X-LKR', hub: 'GBP', reach: 0, anchors: CEYLON_RIXDOLLAR },
	// Before its yearly rates, which start in 1803.
	{ id: 'X-SER', hub: 'GBP', reach: REACH, anchors: [] },
	// The silver ruble before its yearly rates (1839), and the paper assignat (R-024).
	{ id: 'X-RUE', hub: 'XAG', reach: REACH, anchors: anchorsOf(RUBLE_STANDARDS) },
	{ id: 'X-RUA', hub: 'XAG', reach: 0, anchors: anchorsOf(ASSIGNAT_STANDARDS) },
	// Before its yearly rates (1821); no reach, so the war years 1757–1763 stay empty.
	{ id: 'X-DET', hub: 'XAG', reach: 0, anchors: anchorsOf(PRUSSIAN_THALER_STANDARDS) },
	{ id: 'X-GBS', hub: 'GBP', reach: REACH, anchors: SCOTS_POUNDS },
	{ id: 'X-INM', hub: 'XAG', reach: REACH, anchors: anchorsOf(MUGHAL_STANDARDS) },
	{ id: 'X-DEH', hub: 'XAG', reach: REACH, anchors: anchorsOf(BANCO_STANDARDS) },
	{
		id: 'X-THS',
		hub: 'XAG',
		reach: REACH,
		anchors: [
			TICAL_1638,
			...anchorsOf(AYUTTHAYA_TICAL).map((a) => ({ ...a, alone: true as const })),
			...anchorsOf([...THAI_EARLY, ...THAI_STANDARDS])
		]
	},
	{ id: 'X-TNR', hub: 'XAG', reach: REACH, anchors: anchorsOf(TUNIS_STANDARDS) },
	{ id: 'X-ATT', hub: 'XAG', reach: REACH, anchors: anchorsOf(MTT_STANDARDS) },
	{
		id: 'X-CNW',
		hub: 'XAG',
		reach: REACH,
		anchors: [...CASH_GOLD, ...anchorsOf(CASH_STANDARDS)].sort((a, b) => a.year - b.year)
	},
	{ id: 'X-CNL', hub: 'XAG', reach: REACH, anchors: anchorsOf(TAEL_STANDARDS) },
	{ id: 'X-OTK', hub: 'XAG', reach: REACH, anchors: anchorsOf(KURUS_STANDARDS) },
	{ id: 'X-XBH', hub: 'XAU', reach: REACH, anchors: anchorsOf(HYPERPYRON_STANDARDS) },
	{ id: 'X-XBT', hub: 'XAG', reach: REACH, anchors: anchorsOf(STAVRATON_STANDARDS) },
	{
		id: 'X-XVL',
		hub: 'XAG',
		reach: REACH,
		anchors: [
			...anchorsOf(EARLY_VENLIRA),
			...PAPADOPOLI_ANCHORS,
			VENLIRA_1472,
			...VENLIRA_YEARLY,
			...anchorsOf(VENLIRA_STANDARDS)
		].sort((a, b) => a.year - b.year)
	},
	{ id: 'X-XFF', hub: 'XAU', reach: REACH, anchors: anchorsOf(FLORIN_STANDARDS) },
	{ id: 'X-XTF', hub: 'XAG', reach: REACH, anchors: anchorsOf(TUSFIORINO_STANDARDS) },
	{ id: 'X-XRG', hub: 'XAU', reach: REACH, anchors: anchorsOf(RHGULDEN_STANDARDS) },
	{ id: 'X-XSD', hub: 'XAG', reach: REACH, anchors: anchorsOf(SPDOLLAR_STANDARDS) },
	{ id: 'X-PRP', hub: 'XAG', reach: 0, anchors: anchorsOf(PUERTO_RICO_PESO) },
	{ id: 'X-BOS', hub: 'XAG', reach: 0, anchors: anchorsOf(SOL_STANDARDS) },
	{ id: 'BOL', hub: 'XAG', reach: 0, anchors: anchorsOf(BOLIVIANO_1864) },
	{ id: 'AFA', hub: 'XAG', reach: 0, anchors: anchorsOf(AFGHANI_SILVER) },
	{
		id: 'X-AFR',
		hub: 'XAG',
		reach: 0,
		anchors: [...anchorsOf(DURRANI_RUPEE), ...KABUL_RUPEE, ...anchorsOf(AFGHAN_RUPEE_SILVER)]
	},
	{ id: 'X-AOM', hub: 'XAU', reach: 0, anchors: anchorsOf(ANGOLAN_REAL) },
	{ id: 'CHF', hub: 'XAG', reach: 0, anchors: anchorsOf(HELVETIC_FRANC) },
	{ id: 'COP', hub: 'XAG', reach: 0, anchors: anchorsOf(COLOMBIA_REALES) },
	{ id: 'X-PEP', hub: 'XAG', reach: 0, anchors: anchorsOf(PERU_PESO) },
	{ id: 'X-XCA', hub: 'XAG', reach: 0, anchors: anchorsOf(CENTRAL_AMERICA_PESO) },
	{ id: 'X-CWP', hub: 'XAG', reach: 0, anchors: anchorsOf(CURACAO_PESO) },
	{ id: 'X-CNM', hub: 'XAG', reach: 0, anchors: anchorsOf(MANCHUKUO_SILVER) },
	{ id: 'MNT', hub: 'XAG', reach: 0, anchors: anchorsOf(TOGROG_SILVER) },
	{ id: 'X-CLS', hub: 'XAG', reach: 0, anchors: anchorsOf(CHILE_REALES) },
	{ id: 'X-XTB', hub: 'XAG', reach: 0, anchors: anchorsOf(TANGKA_SILVER) },
	{ id: 'X-NPM', hub: 'XAG', reach: 0, anchors: anchorsOf(MOHAR_STANDARDS) },
	CONTINENTAL_SERIES,
	NEW_EMISSION_SERIES,
	ASSIGNAT_SERIES,
	MANDAT_SERIES,
	...TRADE_UNIT_SERIES,
	...MISSING_SERIES,
	...COLLECTOR_SERIES,
	...OLDER_SERIES,
	...LIVESTOCK_SERIES,
	...CATTLE_MONEY_SERIES,
	{
		id: 'XAU',
		hub: 'XAG',
		reach: REACH,
		anchors: [
			DARIC_ANCHOR,
			...ROMAN_RATIOS,
			...GOLD_IN_SILVER.map((g) => ({
				year: (g.years[0] + g.years[1]) / 2,
				span: (g.years[1] - g.years[0]) / 2,
				value: 1 / g.ratio,
				...(g.low !== undefined && g.high !== undefined
					? { low: 1 / g.high, high: 1 / g.low }
					: {}),
				tier: g.tier,
				source: g.source,
				note: `Gold at ${g.ratio}${g.low !== undefined && g.high !== undefined ? ` (${g.low}–${g.high})` : ''} times its weight in silver, ${goldYears(g.years)}${g.what ? `: ${g.what}` : ''}. ${citeText(g.cite)}`
			}))
		]
	}
];

export const ANCIENT_CITES = [
	...GAPS_BEFORE_1800_CITES,
	...TRADE_UNIT_CITES,
	...MISSING_CITES,
	...COLLECTOR_CITES,
	...OLDER_CITES,
	...LIVESTOCK_CITES,
	...CATTLE_MONEY_CITES,
	...CONTINENTAL_CITES.map((cite, i) => ({
		label: `ANCIENT X-USC (Phillips, Bullock) ${i}`,
		cite
	})),
	...CONFEDERATE_CITES.map((cite, i) => ({ label: `ANCIENT X-XCD (Schwab) ${i}`, cite })),
	...SEINE_CITES.map((cite, i) => ({ label: `ANCIENT X-FRA, X-FRM (Seine, Harris) ${i}`, cite })),
	...WEST_INDIES_CITES.map((cite, i) => ({ label: `ANCIENT West Indies (McCusker) ${i}`, cite })),
	...QUOTED_CITES,
	...WEST_INDIES_PAR_CITES.map((cite, i) => ({
		label: `ANCIENT West Indies (Chalmers) ${i}`,
		cite
	})),
	...DARIC_CITES.map((cite, i) => ({ label: `ANCIENT XAU in XAG (daric) ${i}`, cite })),
	...AUREUS_CITES.map((cite, i) => ({ label: `ANCIENT XAU in XAG (aureus) ${i}`, cite })),
	{ label: 'ANCIENT X-XVL 1472 (in ducats)', cite: VENLIRA_1472_CITE },
	...PAPADOPOLI_DUCAT.map(([from, , , , , quote]) => ({
		label: `ANCIENT X-XVL ${from} (Papadopoli)`,
		cite: PAPADOPOLI(quote)
	})),
	{ label: 'ANCIENT X-THS 1638 (in reals of eight)', cite: VLIET_TICAL },
	{ label: 'ANCIENT X-XRD', cite: DENARIUS_CITE },
	{ label: 'ANCIENT X-XRS', cite: SOLIDUS_CITE },
	{ label: 'ANCIENT X-XWT (kg a hectolitre)', cite: BUSHEL_CITE },
	{ label: 'ANCIENT X-XBL (kg a hectolitre)', cite: BARLEY_CITE },
	...NMW_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 2010– (UK minimum wage)', cite })),
	{ label: 'ANCIENT X-XWG (an obol in silver)', cite: OBOL_CITE },
	...STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-XRD ${s.years.join('–')}`, cite }))
	),
	...SOLIDUS_STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-XRS ${s.years.join('–')}`, cite }))
	),
	...GOLD_IN_SILVER.filter(
		(g, i) =>
			g.source !== 'us-mint-1912' && GOLD_IN_SILVER.findIndex((h) => h.cite === g.cite) === i
	).map((g) => ({
		label: `ANCIENT XAU in XAG ${g.years.join('–')}`,
		cite: g.cite
	})),
	...TALENT_CITES.map((cite) => ({ label: 'ANCIENT X-XRD after 301 (a talent)', cite })),
	{ label: 'ANCIENT X-XWG 301 (the Edict)', cite: EDICT_WAGE_CITE },
	{ label: 'ANCIENT X-XFD', cite: DEVROEY_SPAN },
	{ label: 'ANCIENT X-OTA 1327–1687', cite: AKCE_LIFE },
	{ label: 'ANCIENT X-IEO 1701–1825', cite: IRISH_POUND },
	...IRISH_TARIFFS.map((t) => ({ label: `ANCIENT X-IEO ${t.years[0]}`, cite: t.cite })),
	...CANADIAN_FIRST_YEARS_CITES.map((cite) => ({ label: 'ANCIENT X-CAP 1760–1761', cite })),
	{ label: 'ANCIENT X-CAP 1762–1857', cite: CANADIAN_POUND },
	{ label: 'ANCIENT X-DKC 1714–1807', cite: DANISH_COURANT },
	{
		label: 'ANCIENT X-AHG 1797–1857',
		cite: wiki('Austro-Hungarian gulden', [
			'Between 1759 and 1811, the Wiener Stadt Banco issued paper money denominated in gulden.',
			'in later years, the notes fell in value relative to the coins until their value was fixed in 1811 at one fifth of their face value in coins.',
			'In 1858, new notes were issued denominated in "Austrian Currency" rather than "Convention Currency".'
		])
	},
	{
		label: 'ANCIENT X-DKM 1541–1712',
		cite: wiki(
			'Danish rigsdaler',
			'The more generally used currency system until 1813, however, was the Danish rigsdaler worth 11⁄2 krone (or schlecht daler), 6 marks, or 96 skilling.'
		)
	},
	{
		label: 'ANCIENT X-ESB X-ESV X-ESY',
		cite: doc('cawiki-lliura-barcelonina', [
			'Els tres sistemes comptaven amb lliures que tenien com a divisors 20 sous o també 240 diners.',
			'era equivalent 10 rals, 20 sous, 240 diners i 2,67 pessetes.'
		])
	},
	{
		label: 'ANCIENT X-BEB 1363–1601',
		cite: wiki(
			'Dutch guilder',
			'The stuiver of 1.63 g fine silver, equal to 2 Flemish grote or 3 Brabant grote'
		)
	},
	{
		label: 'ANCIENT X-ROW 1774–1831',
		cite: doc(
			'rowiki-leu',
			'Chiar și după ieșirea din uz a talerilor, numele de „leu” a fost păstrat ca termen generic pentru monede.'
		)
	},
	{
		label: 'ANCIENT X-ITG 1252–1797',
		cite: doc('enwiki-genoese-lira', [
			'was the currency of the Republic of Genoa until 1797.',
			'with 4.19 g fine silver in 1746'
		])
	},
	{
		label: 'ANCIENT X-ITM 1252–1806',
		cite: doc('enwiki-milanese-lira', [
			'The Milanese scudo and lira were then replaced in 1806 by the Italian lira of the Napoleonic Kingdom of Italy.',
			'Its exchange rate of 27 Milanese lire = 4.5 Milanese scudi = 20.723 Italian lire'
		])
	},
	{ label: 'ANCIENT X-SER 1777–1788', cite: SWEDISH_RIKSDALER },
	{ label: 'ANCIENT X-GBS 1124–1707', cite: SCOTS_POUND },
	{ label: 'ANCIENT X-INM 1540–1835', cite: MUGHAL_RUPEE },
	{ label: 'ANCIENT X-INM 1662–1754 (Prinsep, uniformity)', cite: PRINSEP_UNIFORM },
	{ label: 'ANCIENT X-INM 1662–1754 (Prinsep, assays)', cite: PRINSEP_ASSAYS },
	{ label: 'ANCIENT X-INM 1755 (Prinsep, debasement)', cite: PRINSEP_DEBASED },
	{ label: 'ANCIENT X-ATT 1945', cite: MTT_END },
	{ label: 'LINEAGE X-INM → INR, Act XVII of 1835', cite: ACT_XVII_1835 },
	{ label: 'ANCIENT X-GBS James III', cite: JAMES_III },
	{ label: 'ANCIENT X-GBS before 1355', cite: COCHRAN_INTRO },
	{ label: 'ANCIENT X-GBS 1355', cite: COCHRAN_1355 },
	{ label: 'ANCIENT X-GBS 1560–1707', cite: SCOTS_NRS },
	{ label: 'ANCIENT X-GBS 1357 (Cochran-Patrick)', cite: COCHRAN_1357 },
	{ label: 'ANCIENT X-GBS 1373 (Cochran-Patrick)', cite: COCHRAN_1373 },
	{ label: 'ANCIENT X-GBS 1387 (Cochran-Patrick)', cite: COCHRAN_1387 },
	{ label: 'ANCIENT X-GBS 1398 (Cochran-Patrick)', cite: COCHRAN_1398 },
	{ label: 'ANCIENT X-GBS 1451 (Cochran-Patrick)', cite: COCHRAN_1451 },
	{ label: 'ANCIENT X-GBS 1456 (Cochran-Patrick)', cite: COCHRAN_1456 },
	{ label: 'ANCIENT X-GBS 1561 (Cochran-Patrick)', cite: COCHRAN_1561 },
	{ label: 'ANCIENT X-GBS 1582 (Cochran-Patrick)', cite: COCHRAN_1582 },
	{ label: 'ANCIENT X-GBS 1591 (Cochran-Patrick)', cite: COCHRAN_1591 },
	{ label: 'ANCIENT X-GBS 1598 October (Cochran-Patrick)', cite: COCHRAN_1598_OCT },
	{ label: 'ANCIENT X-GBS 1598 December (Cochran-Patrick)', cite: COCHRAN_1598_DEC },
	{ label: 'ANCIENT X-GBS the angel, 10s (1550–1612)', cite: ANGEL },
	...WAILLY_CITES.map((cite) => ({ label: 'ANCIENT X-XLT (Wailly)', cite })),
	...DENIER_STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-XFD ${s.years.join('–')}`, cite }))
	),
	...PENNY_STANDARDS.flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT X-XEP ${s.years.join('–')}`, cite }))
	),
	...SERJEANT_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1161–1167 (England)', cite })),
	...STATUTE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1342–1350 (England)', cite })),
	...ROGERS_I_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1351–1400 (Rogers)', cite })),
	...CURTLER_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1351–1400 (Curtler)', cite })),
	...ROGERS_IV_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1401–1582 (Rogers)', cite })),
	...ROGERS_V_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1583–1702 (Rogers)', cite })),
	...ROGERS_VII_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1703–1793 (Rogers)', cite })),
	...BOWLEY_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1795 (Bowley)', cite })),
	{ label: 'ANCIENT X-XWG 1800–1849 (Clark)', cite: CLARK_2007_CITE },
	{ label: 'ANCIENT X-XWG 1850–1893 (Board of Trade)', cite: BOT_1908_CITE },
	...BOT_1916_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1894–1913 (Board of Trade)', cite })),
	...BOWLEY_1921_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1915–1920 (Bowley)', cite })),
	...Object.values(HANSARD_CITES).map((cite) => ({
		label: 'ANCIENT X-XWG 1921–2007 (Hansard)',
		cite
	})),
	...Object.values(AWB_CITES).map((cite) => ({ label: 'ANCIENT X-XWG 1953–2009 (AWB)', cite })),
	...FRANKFURT_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 794 (Frankfurt)', cite })),
	...BYZANTINE_WHEAT_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 800–1070 (Byzantium)', cite })),
	...BYZANTINE_DATED_WHEAT.flatMap(([, , , cites]) => cites).map((cite) => ({
		label: 'ANCIENT X-XWT 867–965 (Constantinople)',
		cite
	})),
	...MILETOS_WHEAT_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 1073 (Miletos)', cite })),
	...pipeRollCites().map((cite) => ({ label: 'ANCIENT X-XWT 1177–1185 (Pipe Rolls)', cite })),
	...[ASHTOR_1976_TABLE, ASHTOR_1976_IRDABB].map((cite) => ({
		label: 'ANCIENT X-XWT 699–799 (Egypt, Ashtor)',
		cite
	})),
	...EMMER_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 1550–1070 BCE (emmer)', cite })),
	...HARPER_EARLY_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 1–24 CE (Egypt)', cite })),
	{ label: 'ANCIENT X-XWT 1236–1259 (Clark)', cite: CLARK_WHEAT_CITE },
	...BYZANTINE_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 550–1092 (Byzantium)', cite })),
	...HYPERPYRON_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1092–1300 (hyperpyron)', cite })),
	...[
		...DRACHMA_STANDARDS,
		...SHEKEL_STANDARDS,
		...DUCAT_STANDARDS,
		...RYO_STANDARDS,
		...MONME_STANDARDS,
		...AKCE_STANDARDS,
		...KURUS_STANDARDS,
		...MUGHAL_STANDARDS,
		...BANCO_STANDARDS,
		...AYUTTHAYA_TICAL,
		...THAI_EARLY,
		...THAI_STANDARDS,
		...TUNIS_STANDARDS,
		...MTT_STANDARDS,
		...CASH_STANDARDS,
		...TAEL_STANDARDS,
		...ZLOTY_STANDARDS,
		...PRUSSIAN_THALER_STANDARDS,
		...RUBLE_STANDARDS,
		...ASSIGNAT_STANDARDS,
		...SPDOLLAR_STANDARDS,
		...HYPERPYRON_STANDARDS,
		...STAVRATON_STANDARDS,
		...MEROVINGIAN_STANDARDS,
		...UMAYYAD_STANDARDS,
		...NIGER_BEND_COWRIES,
		...COAST_COWRIES,
		...YUNNAN_COWRIES,
		...BENGAL_COWRIES,
		...IRISH_COW,
		...ABBASID_DINAR_STANDARDS,
		...ABBASID_DIRHAM_STANDARDS,
		...PRATIHARA_STANDARDS,
		...SHAHI_STANDARDS,
		...GUJARAT_STANDARDS,
		...DELHI_STANDARDS,
		...DARIC_STANDARDS,
		...MUSCOVY_STANDARDS,
		...CONVENTION_GULDEN_STANDARDS,
		...FLEMISH_STANDARDS,
		...ORGANIC_LEU_STANDARDS,
		...CRUZADO_STANDARDS,
		...PEÇA_STANDARDS,
		...MITHQAL_STANDARDS,
		...SWEDISH_DALER_STANDARDS,
		...BRAZIL_PEÇA_STANDARDS,
		...SOUTH_GERMAN_STANDARDS,
		...NAPLES_BEFORE_1734,
		...TWO_SICILIES_STANDARDS,
		...SICILIAN_ONZA_BEFORE_1735,
		...SICILIAN_ONZA_STANDARDS,
		...MARAVEDI_STANDARDS,
		...TANKA_STANDARDS,
		...GUPTA_STANDARDS,
		...PTOLEMAIC_STANDARDS,
		...KUSHAN_STANDARDS,
		...AKSUM_STANDARDS,
		...FATIMID_STANDARDS,
		...COWRIE_STANDARDS,
		...HUNGARY_GOLD_STANDARDS,
		...TUMAN_STANDARDS,
		...MAMLUK_STANDARDS,
		...MASSACHUSETTS_STANDARDS,
		...CONNECTICUT_STANDARDS,
		...RHODE_ISLAND_STANDARDS,
		...NEW_HAMPSHIRE_STANDARDS,
		...CARTHAGE_STANDARDS,
		...GRIVNA_STANDARDS,
		...MUSCOVY_EARLY,
		...CACAO_STANDARDS,
		...DEBEN_STANDARDS,
		...GOLD_DEBEN_STANDARDS,
		...WAMPUM_STANDARDS,
		...SASANIAN_STANDARDS,
		...LYDIAN_STANDARDS,
		...SIGLOS_STANDARDS,
		...SELEUCID_STANDARDS,
		...PARTHIAN_STANDARDS,
		...KARSHAPANA_STANDARDS,
		...DIRHAM_STANDARDS,
		...EARLY_VENLIRA,
		...VENLIRA_STANDARDS,
		...FLORIN_STANDARDS,
		...RHGULDEN_STANDARDS,
		...TUSFIORINO_STANDARDS
	].flatMap((s) =>
		s.cites.map((cite) => ({ label: `ANCIENT ${s.source} ${s.years.join('–')}`, cite }))
	),
	...ATHENS_WHEAT_CITES.map((cite) => ({ label: 'ANCIENT X-XWT c. 404 BCE (Athens)', cite })),
	...ATHENS_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 440 BCE (Athens)', cite })),
	...ROME_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 27 BCE (Rome)', cite })),
	...AMERICAN_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1486–1815 (Mexico)', cite })),
	...EGYPT_NK_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1550–1070 BCE (Egypt)', cite })),
	...ASSUR_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 620 BCE (Assur)', cite })),
	...BARLEY_NORM_CITES.map((cite) => ({ label: 'ANCIENT X-XBL 2600–583 BCE (Ur III norm)', cite })),
	...UR3_BARLEY_CITES.map((cite) => ({ label: 'ANCIENT X-XBL 2100–2004 BCE (range)', cite })),
	...RATION_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 3300–2601 BCE (ration)', cite })),
	...DEMOSTHENES_WHEAT_CITES.map((cite) => ({
		label: 'ANCIENT X-XWT about 335 BCE (Athens)',
		cite
	})),
	...SOLON_GRAIN_CITES.map((cite) => ({
		label: 'ANCIENT X-XWT about 594 BCE (Athens, Solon)',
		cite
	})),
	...WESZELI_WHEAT_CITES.map((cite) => ({
		label: 'ANCIENT X-XWT about 964 BCE (Babylonia)',
		cite
	})),
	...NBK_EMMER_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 571 BCE (Babylonia, emmer)', cite })),
	...JURSA_BARLEY_CITES.map((cite) => ({ label: 'ANCIENT X-XBL 617–487 BCE (Jursa)', cite })),
	...SAMSUILUNA_BARLEY_CITES.map((cite) => ({
		label: 'ANCIENT X-XBL 1749–1727 BCE (Farber)',
		cite
	})),
	{ label: 'ANCIENT X-XBL 733 BCE (Kleber)', cite: BARLEY_733_CITE },
	{ label: 'ANCIENT X-XWT 2032 BCE (Snell)', cite: SNELL_WHEAT_CITE },
	{ label: 'ANCIENT X-XWT 699 (Bell)', cite: BELL_1910_WHEAT },
	{ label: 'ANCIENT X-XWT 706–715 (Bell)', cite: BELL_1910_RATES },
	...WESZELI_BARLEY_CITES.map((cite) => ({
		label: 'ANCIENT X-XBL about 964 BCE (Babylonia)',
		cite
	})),
	...WESZELI_NORM_CITES.map((cite) => ({ label: 'ANCIENT X-XBL 1069–723 BCE (norm)', cite })),
	...NINEVEH_BARLEY_CITES.map((cite) => ({
		label: 'ANCIENT X-XBL late 8th c. BCE (Nineveh)',
		cite
	})),
	...PERSEPOLIS_TARMU_CITES.map((cite) => ({
		label: 'ANCIENT X-XWT 509–494 BCE (Persepolis)',
		cite
	})),
	...PTOLEMAIC_WHEAT_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 271–61 BCE (Egypt)', cite })),
	{ label: 'ANCIENT X-XWT 600–624 CE (a papyrus left out)', cite: CPR_10_1 },
	...EGYPT_NORMAL_CITES.map((cite) => ({ label: 'ANCIENT X-XWT 475–698 CE (Egypt)', cite })),
	...PTOLEMAIC_WHEAT.flatMap(([, , , payments]) => payments.map(([, , cite]) => cite)).map(
		(cite) => ({ label: 'ANCIENT X-XWT 271–99 BCE (Egypt, papyri)', cite })
	),
	...SHEKEL_FROM_CITES.map((cite) => ({ label: 'ANCIENT X-XBS from 2600 BCE (Fara)', cite })),
	...UR3_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 2100–2004 BCE (Ur III)', cite })),
	...ESHNUNNA_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 2003–1850 BCE (Eshnunna)', cite })),
	...CONVENTION_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 1625–632 BCE (convention)', cite })),
	...PERSEPOLIS_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 538–501 BCE (Persepolis)', cite })),
	...JURSA_LIGHT.map((cite) => ({
		label: 'ANCIENT X-XWG 610–539 BCE (Babylonia)',
		cite
	})),
	...CASUAL_314_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 314 (Egypt)', cite })),
	...KERATION_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 315–549 (keration)', cite })),
	...[FARBER_HEADER, FARBER_TWELVE, ...FARBER_CITES].map((cite) => ({
		label: 'ANCIENT X-XWG 1749–1626 BCE (Babylon)',
		cite
	})),
	...DARIC_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 500 BCE (Persia)', cite })),
	...DELOS_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 250 BCE (Delos)', cite })),
	...ATHENS_330_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 330 BCE (Athens)', cite })),
	...EGYPT_237_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 215–259 (Egypt)', cite })),
	...EGYPT_179_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG 178/79 (Egypt)', cite })),
	...ATHENS_STATE_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 400 BCE (Athens)', cite })),
	...POLYBIUS_WAGE_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 150 BCE (Rome)', cite })),
	...HAMMURABI_CITES.map((cite) => ({ label: 'ANCIENT X-XWG c. 1800 BCE (Hammurabi)', cite })),
	...CASH_GOLD_CITES.map((cite) => ({ label: 'ANCIENT X-CNW in gold (Han, Tang)', cite })),
	...ANCHOR_CITES
];
