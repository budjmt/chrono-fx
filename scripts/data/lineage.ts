/**
 * Currency lineage: redenominations, replacements and fixed conversions (README §4.2, §6.1).
 *
 * Every link cites where its ratio and date come from, and its tier reflects that citation
 * (README §6.3, "Lineage is cited per link"):
 *   A: ratio stated in the governing instrument or an official notice (EU regulation, ECB,
 *      central bank, ISO 4217 amendment).
 *   B: ratio stated in a reputable secondary reference (Wikipedia, checked against the article
 *      text on 2026-11-29).
 *   C: several ratios applied at the time (the one used is noted), or the reference is
 *      ambiguous / marked "citation needed".
 *   D: ratio not found in any source checked.
 *
 * `ratio` is units of `from` per 1 unit of `to` (e.g. DEM→EUR = 1.95583). `date` is the
 * changeover day where the source gives one, otherwise just the year.
 * Verification notes: docs/research/m0-data-sources.md §"Lineage and redenominations".
 */
import type { Currency, LineageLink, Reference, Source } from '../../src/lib/domain/types.js';

/** When the lineage citations were checked. */
const CHECKED = '2026-11-29';

export const LINEAGE_SOURCES: Source[] = [
	{
		id: 'bcca-1964',
		name: 'British Caribbean Currency Agreement, 1964 (British Guiana Currency Ordinance No. 8 of 1965)',
		url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf',
		ref: {
			type: 'legislation',
			title: 'British Caribbean Currency Agreement, 1964',
			date: '1965-05-05',
			legal:
				'Currency Ordinance, 1965 (No. 8 of 1965), sch. (British Caribbean Currency Agreement, 1964) (British Guiana)',
			url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf'
		}
	},
	{
		id: 'ecb-euro',
		name: 'European Central Bank — euro conversion rates',
		url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
		ref: {
			type: 'webpage',
			author: 'European Central Bank',
			title: 'Euro conversion rates',
			container: 'European Central Bank',
			url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
			retrieved: CHECKED
		}
	},
	{
		id: 'eu-2866-98',
		name: 'Council Regulation (EC) No 2866/98 and its amendments (euro conversion rates)',
		url: 'https://eur-lex.europa.eu/eli/reg/1998/2866/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EC) No 2866/98',
			date: '1998-12-31',
			legal:
				'Council Regulation (EC) No 2866/98 of 31 December 1998 on the conversion rates between the euro and the currencies of the Member States adopting the euro, art. 1, 1998 O.J. (L 359) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1998/2866/oj'
		}
	},
	{
		id: 'eu-3180-78',
		name: 'Council Regulation (EEC) No 3180/78, Art. 1 (the ECU basket)',
		url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EEC) No 3180/78',
			date: '1978-12-18',
			legal:
				'Council Regulation (EEC) No 3180/78 of 18 December 1978 changing the value of the unit of account used by the European Monetary Cooperation Fund, art. 1, 1978 O.J. (L 379) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj'
		}
	},
	{
		id: 'eu-1103-97',
		name: 'Council Regulation (EC) No 1103/97, Art. 2 (ECU → euro at 1:1)',
		url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EC) No 1103/97',
			date: '1997-06-17',
			legal:
				'Council Regulation (EC) No 1103/97 of 17 June 1997 on certain provisions relating to the introduction of the euro, 1997 O.J. (L 162) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj'
		}
	},
	{
		id: 'cbn',
		name: 'Central Bank of Nigeria — history of Nigerian currency',
		url: 'https://www.cbn.gov.ng/Currency/historycur.html',
		ref: {
			type: 'webpage',
			author: 'Central Bank of Nigeria',
			title: 'History of Nigerian currency',
			container: 'Central Bank of Nigeria',
			url: 'https://www.cbn.gov.ng/Currency/historycur.html',
			retrieved: '2026-11-30'
		}
	},
	{
		id: 'iso4217',
		name: 'ISO 4217 Maintenance Agency (SIX) amendment notices',
		url: 'https://www.six-group.com/en/products-services/financial-information/data-standards.html',
		ref: {
			type: 'webpage',
			author: 'ISO 4217 Maintenance Agency',
			title: 'Currency codes: amendments',
			container: 'SIX Financial Information',
			url: 'https://www.six-group.com/en/products-services/financial-information/data-standards.html',
			retrieved: CHECKED
		}
	},
	{
		id: 'loc-nicaragua',
		name: 'Library of Congress, Nicaragua: A Country Study (1994)',
		url: 'https://countrystudies.us/nicaragua/35.htm',
		license: 'US government work (public domain)',
		ref: {
			type: 'book',
			author: 'Merrill, T. L. (Ed.)',
			date: '1994',
			title: 'Nicaragua: A country study',
			detail: '3rd ed.',
			publisher: 'Federal Research Division, Library of Congress',
			url: 'https://countrystudies.us/nicaragua/35.htm'
		}
	},
	{
		id: 'wikipedia',
		name: 'Wikipedia (currency articles, checked 2026-11-29)',
		url: 'https://en.wikipedia.org/',
		license: 'CC BY-SA 4.0 (facts cited, no text reused)',
		ref: {
			type: 'webpage',
			author: 'Wikipedia contributors',
			title: 'Wikipedia: The free encyclopedia',
			container: 'Wikimedia Foundation',
			url: 'https://en.wikipedia.org/',
			retrieved: CHECKED
		}
	},
	{
		id: 'eurostat-ecu',
		name: 'Eurostat — ECU/EUR exchange rates (ert_bil_eur_a)',
		url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'Eurostat',
			title: 'Euro/ECU exchange rates: annual data',
			detail: 'ert_bil_eur_a',
			url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table',
			retrieved: CHECKED,
			date: '2026'
		}
	}
];

const ISO = (n: number, date: string) => {
	const url = `https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/amendments/${n === 176 ? 'dl-currency-iso-amendment-' : 'dl_currency_iso_amendment_'}${n}.pdf`;
	return {
		source: 'iso4217',
		citation: `ISO 4217 Amendment No. ${n} (${date})`,
		url,
		ref: {
			type: 'report',
			author: 'ISO 4217 Maintenance Agency',
			date,
			title: `ISO 4217 amendment number ${n}`,
			publisher: 'SIX Financial Information',
			url
		} satisfies Reference
	};
};

/** ISO 4217 List Three: historic codes with their withdrawal dates. */
const ISO_LIST3 = (entry: string) => {
	const url =
		'https://www.six-group.com/dam/download/financial-information/data-center/iso-currrency/lists/list-three.xml';
	return {
		source: 'iso4217',
		citation: `ISO 4217 List Three (historic denominations): ${entry}`,
		url,
		ref: {
			type: 'dataset',
			author: 'ISO 4217 Maintenance Agency',
			title: 'Current currency & funds code list: List three (historic denominations)',
			publisher: 'SIX Financial Information',
			url,
			retrieved: '2026-11-30'
		} satisfies Reference
	};
};

/** Central Bank of Nigeria, history of the currency. */
const CBN = {
	source: 'cbn',
	citation: 'Central Bank of Nigeria, history of Nigerian currency',
	url: 'https://www.cbn.gov.ng/Currency/historycur.html',
	ref: {
		type: 'webpage',
		author: 'Central Bank of Nigeria',
		title: 'History of Nigerian currency',
		container: 'Central Bank of Nigeria',
		url: 'https://www.cbn.gov.ng/Currency/historycur.html',
		retrieved: '2026-11-30'
	} satisfies Reference
};

const WIKI = (article: string) => {
	const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(article.replaceAll(' ', '_'))}`;
	return {
		source: 'wikipedia',
		citation: `Wikipedia, “${article}”`,
		url,
		ref: {
			type: 'encyclopedia',
			title: article,
			container: 'Wikipedia',
			url,
			retrieved: CHECKED
		} satisfies Reference
	};
};

const ECB = {
	source: 'ecb-euro',
	citation: 'ECB, irrevocable euro conversion rates',
	url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
	ref: {
		type: 'webpage',
		author: 'European Central Bank',
		title: 'Euro conversion rates',
		container: 'European Central Bank',
		url: 'https://www.ecb.europa.eu/euro/intro/html/index.en.html',
		retrieved: CHECKED
	} satisfies Reference
};

type L = Omit<LineageLink, 'from' | 'to' | 'date' | 'ratio' | 'tier'>;
const link = (
	from: string,
	to: string,
	date: string,
	ratio: number,
	tier: LineageLink['tier'],
	cite: L
): LineageLink => ({ from, to, date, ratio, tier, ...cite });

/**
 * The legal instrument fixing each conversion rate: Council Regulation (EC) No 2866/98, art. 1,
 * for the founding members, and the regulation amending it for each later member (all checked
 * against the text, 2026-11-30). The ECB's table is cited alongside.
 */
const EURO_REGS: Record<string, [eli: string, date: string, oj: string, name: string]> = {
	'2866/98': [
		'1998/2866',
		'1998-12-31',
		'1998 O.J. (L 359) 1',
		'Council Regulation (EC) No 2866/98'
	],
	'1478/2000': [
		'2000/1478',
		'2000-06-19',
		'2000 O.J. (L 167) 1',
		'Council Regulation (EC) No 1478/2000'
	],
	'1086/2006': [
		'2006/1086',
		'2006-07-11',
		'2006 O.J. (L 195) 1',
		'Council Regulation (EC) No 1086/2006'
	],
	'1134/2007': [
		'2007/1134',
		'2007-07-10',
		'2007 O.J. (L 256) 1',
		'Council Regulation (EC) No 1134/2007'
	],
	'1135/2007': [
		'2007/1135',
		'2007-07-10',
		'2007 O.J. (L 256) 2',
		'Council Regulation (EC) No 1135/2007'
	],
	'694/2008': [
		'2008/694',
		'2008-07-08',
		'2008 O.J. (L 195) 3',
		'Council Regulation (EC) No 694/2008'
	],
	'671/2010': [
		'2010/671',
		'2010-07-13',
		'2010 O.J. (L 196) 4',
		'Council Regulation (EU) No 671/2010'
	],
	'870/2013': [
		'2013/870',
		'2013-07-09',
		'2013 O.J. (L 243) 1',
		'Council Regulation (EU) No 870/2013'
	],
	'851/2014': [
		'2014/851',
		'2014-07-23',
		'2014 O.J. (L 233) 21',
		'Council Regulation (EU) No 851/2014'
	],
	'2022/1208': [
		'2022/1208',
		'2022-07-12',
		'2022 O.J. (L 187) 18',
		'Council Regulation (EU) 2022/1208'
	],
	'2025/1409': [
		'2025/1409',
		'2025-07-08',
		'O.J. (L series) 2025/1409',
		'Council Regulation (EU) 2025/1409'
	]
};

const MONTHS =
	'January February March April May June July August September October November December'.split(
		' '
	);
/** "31 December 1998", as the Official Journal titles its acts. */
const legalDate = (iso: string) => {
	const [y, m, d] = iso.split('-').map(Number);
	return `${d} ${MONTHS[m! - 1]} ${y}`;
};

const euro = (
	from: string,
	date: string,
	ratio: number,
	reg: keyof typeof EURO_REGS = '2866/98'
) => {
	const [eli, adopted, oj, name] = EURO_REGS[reg]!;
	const url = `https://eur-lex.europa.eu/eli/reg/${eli}/oj`;
	return link(from, 'EUR', date, ratio, 'A', {
		source: 'eu-2866-98',
		citation:
			reg === '2866/98' ? `${name}, art. 1` : `${name}, amending Regulation (EC) No 2866/98`,
		url,
		ref: {
			type: 'legislation',
			title: name,
			date: adopted,
			legal: `${name} of ${legalDate(adopted)}${reg === '2866/98' ? ', art. 1' : ''}, ${oj}`,
			url
		},
		seeAlso: [ECB.ref]
	});
};

export const LINEAGE: LineageLink[] = [
	// ── Euro (fixed conversion rates) ────────────────────────────────────────────
	euro('ATS', '1999-01-01', 13.7603),
	euro('BEF', '1999-01-01', 40.3399),
	euro('DEM', '1999-01-01', 1.95583),
	euro('ESP', '1999-01-01', 166.386),
	euro('FIM', '1999-01-01', 5.94573),
	euro('FRF', '1999-01-01', 6.55957),
	euro('IEP', '1999-01-01', 0.787564),
	euro('ITL', '1999-01-01', 1936.27),
	euro('LUF', '1999-01-01', 40.3399),
	euro('NLG', '1999-01-01', 2.20371),
	euro('PTE', '1999-01-01', 200.482),
	euro('GRD', '2001-01-01', 340.75, '1478/2000'),
	euro('SIT', '2007-01-01', 239.64, '1086/2006'),
	euro('CYP', '2008-01-01', 0.585274, '1135/2007'),
	euro('MTL', '2008-01-01', 0.4293, '1134/2007'),
	euro('SKK', '2009-01-01', 30.126, '694/2008'),
	euro('EEK', '2011-01-01', 15.6466, '671/2010'),
	euro('LVL', '2014-01-01', 0.702804, '870/2013'),
	euro('LTL', '2015-01-01', 3.4528, '851/2014'),
	euro('HRK', '2023-01-01', 7.5345, '2022/1208'),
	euro('BGN', '2026-01-01', 1.95583, '2025/1409'),
	// Pegged at par to a euro-legacy currency, so they share its euro rate.
	link('ADP', 'EUR', '1999-01-01', 166.386, 'B', {
		...WIKI('Andorran peseta'),
		note: 'At par with the Spanish peseta'
	}),
	link('MCF', 'EUR', '1999-01-01', 6.55957, 'B', {
		...WIKI('Monegasque franc'),
		note: 'At par with the French franc'
	}),
	// The euro's primary predecessor (D9): ECU, and before it the EUA.
	{
		...link('XEU', 'EUR', '1999-01-01', 1, 'A', {
			source: 'eu-1103-97',
			citation: 'Council Regulation (EC) No 1103/97, Art. 2(1)',
			url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj',
			ref: {
				type: 'legislation',
				title: 'Council Regulation (EC) No 1103/97',
				date: '1997-06-17',
				legal:
					'Council Regulation (EC) No 1103/97 of 17 June 1997 on certain provisions relating to the introduction of the euro, art. 2(1), 1997 O.J. (L 162) 1',
				url: 'https://eur-lex.europa.eu/eli/reg/1997/1103/oj'
			}
		}),
		primary: true
	},
	// 3180/78 defines the ECU as the same nine currency amounts that Decision 75/250/EEC set for
	// the European unit of account (0.828 DM, 0.0885 £, 1.15 FF, 109 Lit, 0.286 HFL, 3.66 BF,
	// 0.14 LF, 0.217 DKr, 0.00759 IR£; both checked against the texts, 2026-11-30), so one ECU
	// equals one EUA by definition. Regulation 3308/80 later replaced "European unit of account"
	// with "ECU" throughout Community law.
	link('X-EUA', 'XEU', '1979-01-01', 1, 'A', {
		source: 'eu-3180-78',
		citation: 'Council Regulation (EEC) No 3180/78, art. 1',
		url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj',
		ref: {
			type: 'legislation',
			title: 'Council Regulation (EEC) No 3180/78',
			date: '1978-12-18',
			legal:
				'Council Regulation (EEC) No 3180/78 of 18 December 1978 changing the value of the unit of account used by the European Monetary Cooperation Fund, art. 1, 1978 O.J. (L 379) 1',
			url: 'https://eur-lex.europa.eu/eli/reg/1978/3180/oj'
		},
		note: 'From 1 January 1979 the ECU, defined by the same basket of currencies as the European unit of account (Council Decision 75/250/EEC), so at par',
		seeAlso: [
			{
				type: 'legislation',
				title: 'Council Decision 75/250/EEC',
				date: '1975-04-21',
				legal:
					'Council Decision 75/250/EEC of 21 April 1975 on the definition and conversion of the European unit of account used for expressing the amounts of aid mentioned in Article 42 of the ACP-EEC Convention of Lomé, art. 1, 1975 O.J. (L 104) 35',
				url: 'https://eur-lex.europa.eu/eli/dec/1975/250/oj'
			}
		]
	}),

	// ── ISO 4217 amendments that state the ratio ─────────────────────────────────
	// Primary: the 1993 som, tenge and dram also descend from RUR, but Russia's own successor is the
	// one a withdrawn RUR amount follows to today.
	{ ...link('RUR', 'RUB', '1998-01-01', 1000, 'A', ISO(97, '1997-12-19')), primary: true },
	link('BGL', 'BGN', '1999-07-05', 1000, 'A', ISO(103, '1999-06-24')),
	link('BYB', 'BYR', '2000-01-01', 1000, 'A', ISO(106, '1999-12-10')),
	// Amendment 107: "The effective date is 13th December 1999."
	link('AOR', 'AOA', '1999-12-13', 1_000_000, 'A', ISO(107, '2000-02-17')),
	link('TJR', 'TJS', '2000-10-30', 1000, 'A', ISO(110, '2000-11-02')),
	link('AFA', 'AFN', '2002-10-07', 1000, 'A', ISO(117, '2002-11-27')),
	link('AZM', 'AZN', '2006-01-01', 5000, 'A', ISO(127, '2005-06-01')),
	link('MZM', 'MZN', '2006-07-01', 1000, 'A', ISO(130, '2006-01-13')),
	link('TMM', 'TMT', '2009-01-01', 5000, 'A', ISO(142, '2008-10-27')),
	link('ZMK', 'ZMW', '2013-01-01', 1000, 'A', ISO(154, '2012')),
	link('BYR', 'BYN', '2016-07-01', 10_000, 'A', ISO(161, '2015')),
	link('STD', 'STN', '2018-01-01', 1000, 'A', ISO(164, '2017')),
	link('MRO', 'MRU', '2018-01-01', 10, 'A', ISO(165, '2017')),
	// Amendment 171: "Effective from 1 April 2022" for the code; the new notes circulated from
	// 1 July (CLDR currencyData: SLE from 2022-07-01), so amounts for 2022 are in old leones.
	link('SLL', 'SLE', '2022-07-01', 1000, 'A', ISO(171, '2022')),
	link('ANG', 'XCG', '2025-03-31', 1, 'A', ISO(176, '2023-12-06')),

	// ── Ratios checked against Wikipedia article text ────────────────────────────
	link('ARM', 'ARL', '1970-01-01', 100, 'B', WIKI('Argentine peso ley')),
	link('ARL', 'ARP', '1983-06-01', 10_000, 'B', WIKI('Argentine peso argentino')),
	link('ARP', 'ARA', '1985-06-15', 1000, 'B', WIKI('Argentine peso argentino')),
	link('ARA', 'ARS', '1992-01-01', 10_000, 'B', WIKI('Argentine austral')),
	// “In 1990, the novo kwanza was introduced … it replaced the kwanza at par”.
	link('AOK', 'AON', '1990', 1, 'B', {
		...WIKI('Angolan kwanza'),
		note: 'At par, but only 5% of old notes could be exchanged; the rest went into government securities'
	}),
	link('AON', 'AOR', '1995-07-01', 1000, 'B', WIKI('Angolan kwanza')),
	link('BGO', 'BGM', '1952-05-12', 100, 'B', WIKI('Bulgarian lev')),
	link('BGM', 'BGL', '1962-01-01', 10, 'B', WIKI('Bulgarian lev')),
	link('BOL', 'BOP', '1963-01-01', 1000, 'B', WIKI('Bolivian peso')),
	link('BOP', 'BOB', '1987-01-01', 1_000_000, 'B', WIKI('Bolivian boliviano')),
	link('BRZ', 'BRB', '1967', 1000, 'B', WIKI('Brazilian cruzeiro (1967–1986)')),
	link('BRB', 'BRC', '1986-02-28', 1000, 'B', WIKI('Brazilian cruzado')),
	link('BRC', 'BRN', '1989-01-15', 1000, 'B', WIKI('Brazilian cruzado novo')),
	link('BRN', 'BRE', '1990-03-16', 1, 'B', {
		...WIKI('Brazilian cruzado novo'),
		note: 'Renamed at par'
	}),
	link('BRE', 'BRR', '1993-08-01', 1000, 'B', WIKI('Brazilian cruzeiro real')),
	link('BRR', 'BRL', '1994-07-01', 2750, 'B', WIKI('Brazilian real')),
	link('CLE', 'CLP', '1975-09-29', 1000, 'B', WIKI('Chilean peso')),
	link('ECS', 'USD', '2000-03-13', 25_000, 'B', WIKI('Ecuadorian sucre')),
	link('GEK', 'GEL', '1995-10-02', 1_000_000, 'B', WIKI('Georgian lari')),
	link('GHC', 'GHS', '2007-07-01', 10_000, 'B', WIKI('Ghanaian cedi')),
	// Wikipedia says the franc returned "in 1985"; ISO withdrew the syli in February 1986.
	link('GNS', 'GNF', '1986', 1, 'B', {
		...ISO_LIST3('GNS, Syli, withdrawn 1986-02'),
		note: 'At par (Wikipedia, “Guinean franc”, dates the reintroduction to 1985)'
	}),
	link('GQE', 'XAF', '1985-01-02', 4, 'B', WIKI('Equatorial Guinean ekwele')),
	link('GWP', 'XOF', '1997-05-02', 65, 'B', WIKI('Guinea-Bissau peso')),
	link('GWE', 'GWP', '1975-02-28', 1, 'B', { ...WIKI('Guinea-Bissau peso'), note: 'At par' }),
	link('HRD', 'HRK', '1994-05-30', 1000, 'B', WIKI('Croatian kuna')),
	link('ILP', 'ILR', '1980-02-24', 10, 'B', WIKI('Israeli pound')),
	link('ILR', 'ILS', '1985-09-04', 1000, 'B', WIKI('Old Israeli shekel')),
	link('ISJ', 'ISK', '1981-01-01', 100, 'B', WIKI('Icelandic króna')),
	link('KRO', 'KRH', '1953-02-15', 100, 'B', WIKI('South Korean hwan')),
	link('KRH', 'KRW', '1962-06-10', 10, 'B', WIKI('South Korean won')),
	link('LTT', 'LTL', '1993-06-25', 100, 'B', WIKI('Lithuanian talonas')),
	link('LVR', 'LVL', '1993-03-05', 200, 'B', WIKI('Latvian lats')),
	link('MAF', 'MAD', '1960-10-16', 100, 'B', WIKI('Moroccan dirham')),
	link('MDC', 'MDL', '1993-11-29', 1000, 'B', WIKI('Moldovan leu')),
	link('MGF', 'MGA', '2005-01-01', 5, 'B', WIKI('Malagasy ariary')),
	link('MKN', 'MKD', '1993-05-01', 100, 'B', WIKI('Macedonian denar')),
	link('MLF', 'XOF', '1984-06-01', 2, 'B', WIKI('Malian franc')),
	link('MTP', 'MTL', '1972', 1, 'B', {
		...WIKI('Maltese lira'),
		note: 'Same currency; English name changed from pound to lira'
	}),
	// CLDR's MVP is the Maldivian rupee, which ISO listed as MVQ until December 1989
	// (Wikipedia: "In 1990, the ISO 4217 code was changed from MVQ … into MVR").
	link('MVP', 'MVR', '1989-12', 1, 'B', {
		...ISO_LIST3('MVQ, Maldive Rupee, withdrawn 1989-12'),
		note: 'Code change only: the rupee and rufiyaa were the same unit'
	}),
	link('MXP', 'MXN', '1993-01-01', 1000, 'B', WIKI('Mexican peso')),
	link('MZE', 'MZM', '1980-06-16', 1, 'B', { ...WIKI('Mozambican metical'), note: 'At par' }),
	link('PES', 'PEI', '1985-02-01', 1000, 'B', WIKI('Peruvian inti')),
	link('PEI', 'PEN', '1991-07-01', 1_000_000, 'B', WIKI('Peruvian sol')),
	link('PLZ', 'PLN', '1995-01-01', 10_000, 'B', WIKI('Polish złoty')),
	link('ROL', 'RON', '2005-07-01', 10_000, 'B', WIKI('Romanian leu')),
	link('SUR', 'RUR', '1992-01-01', 1, 'B', { ...WIKI('Russian ruble'), note: 'At par' }),
	link('SDP', 'SDD', '1992-06-08', 10, 'B', WIKI('Sudanese dinar')),
	link('SDD', 'SDG', '2007-01-10', 100, 'B', WIKI('Sudanese dinar')),
	link('SRG', 'SRD', '2004-01-01', 1000, 'B', WIKI('Surinamese dollar')),
	link('SVC', 'USD', '2001-01-01', 8.75, 'B', WIKI('Salvadoran colón')),
	link('TRL', 'TRY', '2005-01-01', 1_000_000, 'B', WIKI('Turkish lira')),
	link('UAK', 'UAH', '1996-09-02', 100_000, 'B', WIKI('Ukrainian hryvnia')),
	link('UGS', 'UGX', '1987-05-18', 100, 'B', WIKI('Ugandan shilling')),
	link('UYP', 'UYU', '1993-03-01', 1000, 'B', WIKI('Uruguayan peso')),
	link('VNN', 'VND', '1985-09-14', 10, 'B', WIKI('Vietnamese đồng')),
	link('ZRZ', 'ZRN', '1993-10-22', 3_000_000, 'B', WIKI('Zairean zaire')),
	link('ZRN', 'CDF', '1998-06-30', 100_000, 'B', WIKI('Congolese franc')),
	link('ALK', 'ALL', '1965-08-01', 10, 'B', WIKI('Albanian lek')),
	link('CSK', 'CZK', '1993-02-08', 1, 'B', { ...WIKI('Czech koruna'), primary: true }),
	link('CSD', 'RSD', '2006-10-25', 1, 'B', { ...WIKI('Serbian dinar'), note: 'Same dinar' }),
	// The country was renamed Myanmar on 20 June 1989 (Wikipedia, "Myanmar kyat"); ISO withdrew
	// BUK in February 1990.
	link('BUK', 'MMK', '1989-06-20', 1, 'B', {
		...ISO_LIST3('BUK, Kyat, withdrawn 1990-02'),
		note: 'Code change only'
	}),

	// Pre-ISO predecessors added to the catalog (see PRE_ISO below).
	link('X-FRF-1795', 'FRF', '1960-01-01', 100, 'B', WIKI('French franc')),
	link('X-FIM-1860', 'FIM', '1963-01-01', 100, 'B', WIKI('Finnish markka')),
	link('X-AUP', 'AUD', '1966-02-14', 0.5, 'B', WIKI('Australian pound')),
	link('X-NZP', 'NZD', '1967-07-10', 0.5, 'B', WIKI('New Zealand pound')),
	link('X-ZAP', 'ZAR', '1961-02-14', 0.5, 'B', WIKI('South African pound')),

	// Mid-century currencies, so the IMF's 1950s data has somewhere to go (README M2 gaps).
	// Each successor's own article states the date and the par ratio ("replaced the East African
	// shilling at par"); Uganda's gives only the year.
	{ ...link('X-EAS', 'KES', '1966-09-14', 1, 'B', WIKI('Kenyan shilling')), primary: true },
	link('X-EAS', 'UGS', '1966', 1, 'B', WIKI('Ugandan shilling')),
	link('X-EAS', 'TZS', '1966-06-14', 1, 'B', WIKI('Tanzanian shilling')),
	{
		// "Notes were issued on 1 July 1959" (Central Bank of Nigeria); Wikipedia's British West
		// African pound article only says "beginning in 1958".
		...link('X-BWAP', 'X-NGP', '1959-07-01', 1, 'A', CBN),
		primary: true
	},
	link('X-BWAP', 'SLL', '1964-08-04', 0.5, 'B', WIKI('Sierra Leonean leone')),
	link('X-BWAP', 'X-GMP', '1964-10-01', 1, 'B', WIKI('British West African pound')),
	link('X-NGP', 'NGN', '1973-01-01', 0.5, 'B', WIKI('Nigerian pound')),
	link('X-GMP', 'GMD', '1971-07-01', 0.2, 'B', WIKI('Gambian pound')),
	{ ...link('X-BWID', 'XCD', '1965', 1, 'B', WIKI('British West Indies dollar')), primary: true },
	link('X-JMP', 'JMD', '1969-09-08', 0.5, 'B', {
		...WIKI('Jamaican pound'),
		note: 'The dollar was worth 10 shillings, half a pound'
	}),
	link('X-GRD-1944', 'GRD', '1954-05-01', 1000, 'B', WIKI('Modern drachma')),
	link('X-BWID', 'TTD', '1964-12-14', 1, 'A', {
		source: 'bcca-1964',
		citation:
			'British Caribbean Currency Agreement, 1964, art. 11(6)(b); IMF Annual Report 1965, table 46',
		url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf',
		note: 'The agreement redeems Board dollars at 4s 2d each when a territory issues its own currency; the IMF registered the TT dollar’s initial par value at 1.71429 per US dollar (the same 4s 2d) from Feb. 10, 1965. Both sides are worth 4s 2d, so the switch was at par',
		ref: {
			type: 'legislation',
			title: 'British Caribbean Currency Agreement, 1964',
			date: '1965-05-05',
			legal:
				'Currency Ordinance, 1965 (No. 8 of 1965), sch. (British Caribbean Currency Agreement, 1964, art. 11(6)(b)) (British Guiana)',
			url: 'https://parliament.gov.gy/documents/acts/15907-act_8_of_1965.pdf'
		},
		seeAlso: [
			{
				type: 'report',
				author: 'International Monetary Fund',
				date: '1965',
				title: 'Annual report of the Executive Directors for the fiscal year ended April 30, 1965',
				detail: 'Table 46, Initial par values established, p. 107',
				url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1965.pdf'
			}
		]
	}),
	// Central Africa (Wikipedia: Southern Rhodesian, Rhodesia and Nyasaland, Rhodesian, Zambian,
	// Malawian pounds; Belgian Congo franc; zaire).
	link('X-SRP', 'X-RNP', '1956-04-03', 1, 'B', WIKI('Rhodesia and Nyasaland pound')),
	{ ...link('X-RNP', 'X-RHP', '1964', 1, 'B', WIKI('Rhodesian pound')), primary: true },
	link('X-RNP', 'X-ZMP', '1964-10-24', 1, 'B', WIKI('Zambian pound')),
	link('X-RNP', 'X-MWP', '1964-07-06', 1, 'B', WIKI('Malawian pound')),
	link('X-RHP', 'RHD', '1970-02-17', 0.5, 'B', WIKI('Rhodesian pound')),
	link('X-ZMP', 'ZMK', '1968-01-16', 0.5, 'B', WIKI('Zambian pound')),
	link('X-MWP', 'MWK', '1971', 0.5, 'B', WIKI('Malawian pound')),
	link('X-BCF', 'ZRZ', '1967-06-23', 1000, 'B', WIKI('Zaire (currency)')),
	// Post-Soviet currencies that replaced the rouble in 1993 (Wikipedia: "1 som = RUR 200",
	// "₸ 1 = Rbls 500", "Rbls 200 = 1 dram"). From a currency Russia kept until 1998, so, like
	// the links below, they mark the changeover without joining the series.
	link('RUR', 'KGS', '1993-05-10', 200, 'B', {
		...WIKI('Kyrgyz som'),
		note: '200 roubles per som'
	}),
	link('RUR', 'KZT', '1993-11-15', 500, 'B', {
		...WIKI('Kazakhstani tenge'),
		note: '500 roubles per tenge'
	}),
	link('RUR', 'AMD', '1993-11-22', 200, 'B', {
		...WIKI('Armenian dram'),
		note: '200 roubles per dram'
	}),
	// New national currencies introduced at par with the one they replaced, which stayed in use
	// elsewhere (Wikipedia: Eritrean nakfa, South Sudanese pound, Bangladeshi taka, Namibian
	// dollar, Swazi lilangeni, Botswana pula).
	link('ETB', 'ERN', '1997-11-15', 1, 'B', WIKI('Eritrean nakfa')),
	link('SDG', 'SSP', '2011-07-18', 1, 'B', WIKI('South Sudanese pound')),
	link('PKR', 'BDT', '1972-03-04', 1, 'B', WIKI('Bangladeshi taka')),
	link('ZAR', 'NAD', '1993', 1, 'B', WIKI('Namibian dollar')),
	link('ZAR', 'SZL', '1974', 1, 'B', WIKI('Swazi lilangeni')),
	link('ZAR', 'BWP', '1976-08-23', 1, 'B', WIKI('Botswana pula')),
	// Guyana and Barbados left the EC dollar for their own at par. These links start from a
	// currency still in use, so Lineage.fixedPath ignores them (the pairs float later).
	link('XCD', 'GYD', '1966', 1, 'B', WIKI('Guyanese dollar')),
	link('XCD', 'BBD', '1973', 1, 'B', WIKI('Barbadian dollar')),
	{ ...link('X-BWAP', 'X-GHP', '1958', 1, 'B', WIKI('British West African pound')) },
	link('X-GHP', 'X-GHC-1965', '1965-07-19', 1 / 2.4, 'B', WIKI('Ghanaian cedi')),
	link('X-GHC-1965', 'GHC', '1967-02-23', 1.2, 'B', WIKI('Ghanaian cedi')),
	link('X-DZF-1848', 'X-DZF', '1960-01-01', 100, 'B', WIKI('Algerian franc')),
	link('X-DZF', 'DZD', '1964-04-01', 1, 'B', WIKI('Algerian franc')),
	link('X-BSP', 'BSD', '1966-05-25', 7 / 20, 'B', {
		...WIKI('Bahamian pound'),
		note: '7 shillings = $1, so £1 = $2.857'
	}),

	// ── Several ratios applied, or the reference is weak ─────────────────────────
	link('DDM', 'DEM', '1990-07-01', 1, 'C', {
		...WIKI('East German mark'),
		note: '1:1 for wages, prices and basic savings (used here); 2:1 for larger savings and debts; 3:1 for speculative money'
	}),
	// Across the 1945–46 hyperinflation: price indices break at 1946, so this link only connects
	// the catalog (conversions across it are unavailable).
	link('X-HUP', 'HUF', '1946-08-01', 4e29, 'B', {
		...WIKI('Hungarian pengő'),
		note: '400 octillion (4×10²⁹) pengő per forint, ending the 1945–46 hyperinflation'
	}),
	link('X-RM', 'DEM', '1948-06-21', 1, 'C', {
		...WIKI('German reichsmark'),
		note: 'Prices, wages and current accounts converted 1:1 (used here, so price indices stay continuous); most other money balances 10:1'
	}),
	link('CSK', 'SKK', '1993-02-08', 1, 'C', {
		...WIKI('Czech koruna'),
		note: 'Split at par with the Czech koruna; not checked against a Slovak source'
	}),
	link('YDD', 'YER', '1990-05-22', 1 / 26, 'C', {
		...WIKI('South Yemeni dinar'),
		note: '26 rials per dinar; marked “citation needed” in the source'
	}),
	link('CUC', 'CUP', '2021-01-01', 1 / 24, 'C', {
		...WIKI('Cuban convertible peso'),
		note: 'Uses the long-standing 24 CUP per CUC exchange rate; state accounts used 1:1'
	}),

	// Nicaragua's córdoba oro: the Library of Congress country study gives the ratio; Decree 13-91
	// gives the dollar parity, which with the old córdoba's rate (about 25 million per dollar in
	// March 1991) implies the same 5,000,000:1. No Gazette text stating the ratio was found online.
	link('NIC', 'NIO', '1991-04-30', 5_000_000, 'B', {
		source: 'loc-nicaragua',
		citation: 'Merrill (Ed.), Nicaragua: A Country Study (Library of Congress, 1994), “Currency”',
		url: 'https://countrystudies.us/nicaragua/35.htm',
		note: 'The study gives “a conversion rate of 5 million new córdobas to one gold córdoba”, both legal tender until April 30, 1991. Decree 13-91 (March 3, 1991) set the gold córdoba at 5 per US dollar. Not checked against the official Gazette',
		ref: {
			type: 'book',
			author: 'Merrill, T. L. (Ed.)',
			date: '1994',
			title: 'Nicaragua: A country study',
			detail: '3rd ed., “Currency”',
			publisher: 'Federal Research Division, Library of Congress',
			url: 'https://countrystudies.us/nicaragua/35.htm'
		},
		seeAlso: [
			{
				type: 'legislation',
				title: 'Ley de Corrección Monetaria',
				date: '1991-03-03',
				legal:
					'Decreto No. 13-91, Ley de Corrección Monetaria, art. 1(a) (Nicaragua, Mar. 3, 1991)',
				url: 'https://nicaragua.justia.com/nacionales/decretos-ejecutivos/ley-de-correccion-monetaria-mar-3-1991/gdoc'
			}
		]
	})
];

/**
 * Pre-ISO currencies needed for 1900+ coverage of major economies. Namespaced ids per the
 * spec (README §6.1). Validity years from the cited articles.
 */
export const PRE_ISO: Currency[] = [
	{
		id: 'X-FRF-1795',
		name: 'French franc (1795–1959)',
		aliases: ['old franc', 'ancien franc', 'France'],
		symbol: 'F',
		minorUnits: 2,
		issuers: ['FR'],
		region: 'europe',
		validFrom: 1795,
		validTo: 1959,
		kind: 'national',
		economy: 'FR'
	},
	{
		id: 'X-RM',
		name: 'German Reichsmark',
		aliases: ['Reichsmark', 'RM', 'Germany'],
		symbol: 'ℛℳ',
		minorUnits: 2,
		issuers: ['DE'],
		region: 'europe',
		validFrom: 1924,
		validTo: 1948,
		kind: 'national',
		economy: 'DE'
	},
	{
		id: 'X-HUP',
		name: 'Hungarian pengő',
		aliases: ['pengő', 'pengo', 'Hungary'],
		symbol: 'P',
		minorUnits: 2,
		issuers: ['HU'],
		region: 'europe',
		validFrom: 1927,
		validTo: 1946,
		kind: 'national',
		economy: 'HU'
	},
	{
		id: 'X-FIM-1860',
		name: 'Finnish markka (1860–1962)',
		aliases: ['old markka', 'Finland'],
		minorUnits: 2,
		issuers: ['FI'],
		region: 'europe',
		validFrom: 1860,
		validTo: 1962,
		kind: 'national',
		economy: 'FI'
	},
	{
		id: 'X-AUP',
		name: 'Australian pound',
		aliases: ['Australia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['AU'],
		region: 'oceania',
		validFrom: 1910,
		validTo: 1966,
		kind: 'national',
		economy: 'AU'
	},
	{
		id: 'X-NZP',
		name: 'New Zealand pound',
		aliases: ['New Zealand'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['NZ'],
		region: 'oceania',
		validFrom: 1933,
		validTo: 1967,
		kind: 'national',
		economy: 'NZ'
	},
	{
		id: 'X-ZAP',
		name: 'South African pound',
		aliases: ['South Africa'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZA'],
		region: 'africa',
		validFrom: 1910,
		validTo: 1961,
		kind: 'national',
		economy: 'ZA'
	},
	{
		id: 'X-EAS',
		name: 'East African shilling',
		aliases: ['Kenya', 'Uganda', 'Tanganyika', 'Tanzania', 'East Africa'],
		symbol: 'Sh',
		minorUnits: 2,
		issuers: ['KE', 'UG', 'TZ'],
		region: 'africa',
		validFrom: 1921,
		validTo: 1969,
		kind: 'union',
		economy: 'KE',
		economyProxy: true
	},
	{
		id: 'X-BWAP',
		name: 'British West African pound',
		aliases: ['Nigeria', 'Gold Coast', 'Ghana', 'Sierra Leone', 'Gambia', 'West Africa'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['NG', 'GH', 'SL', 'GM'],
		region: 'africa',
		validFrom: 1912,
		validTo: 1965,
		kind: 'union',
		economy: 'NG',
		economyProxy: true
	},
	{
		id: 'X-NGP',
		name: 'Nigerian pound',
		aliases: ['Nigeria'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['NG'],
		region: 'africa',
		validFrom: 1959,
		validTo: 1973,
		kind: 'national',
		economy: 'NG'
	},
	{
		id: 'X-GMP',
		name: 'Gambian pound',
		aliases: ['Gambia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['GM'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1971,
		kind: 'national',
		economy: 'GM'
	},
	{
		id: 'X-BWID',
		name: 'British West Indies dollar',
		aliases: [
			'BWI$',
			'Trinidad',
			'Barbados',
			'British Guiana',
			'Eastern Caribbean',
			'Grenada',
			'Saint Lucia'
		],
		symbol: 'BWI$',
		minorUnits: 2,
		issuers: ['TT', 'BB', 'GY', 'GD', 'LC', 'VC', 'DM', 'KN', 'AG'],
		region: 'americas',
		validFrom: 1949,
		validTo: 1965,
		kind: 'union',
		economy: 'TT',
		economyProxy: true
	},
	{
		id: 'X-JMP',
		name: 'Jamaican pound',
		aliases: ['Jamaica'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['JM'],
		region: 'americas',
		validFrom: 1840,
		validTo: 1969,
		kind: 'national',
		economy: 'JM'
	},
	{
		id: 'X-GRD-1944',
		name: 'Greek drachma (1944–1953)',
		aliases: ['Greece', 'old drachma'],
		symbol: '₯',
		minorUnits: 2,
		issuers: ['GR'],
		region: 'europe',
		validFrom: 1944,
		validTo: 1953,
		kind: 'national',
		economy: 'GR'
	},
	{
		id: 'X-GHP',
		name: 'Ghanaian pound',
		aliases: ['Ghana'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['GH'],
		region: 'africa',
		validFrom: 1958,
		validTo: 1965,
		kind: 'national',
		economy: 'GH'
	},
	{
		id: 'X-GHC-1965',
		name: 'Ghanaian cedi (1965–1967)',
		aliases: ['Ghana', 'first cedi'],
		symbol: '₵',
		minorUnits: 2,
		issuers: ['GH'],
		region: 'africa',
		validFrom: 1965,
		validTo: 1967,
		kind: 'national',
		economy: 'GH'
	},
	{
		id: 'X-DZF-1848',
		name: 'Algerian franc (1848–1959)',
		aliases: ['Algeria', 'old franc'],
		symbol: 'F',
		minorUnits: 2,
		issuers: ['DZ'],
		region: 'africa',
		validFrom: 1848,
		validTo: 1959,
		kind: 'national',
		economy: 'DZ'
	},
	{
		id: 'X-DZF',
		name: 'Algerian new franc (1960–1964)',
		aliases: ['Algeria', 'new franc'],
		symbol: 'NF',
		minorUnits: 2,
		issuers: ['DZ'],
		region: 'africa',
		validFrom: 1960,
		validTo: 1964,
		kind: 'national',
		economy: 'DZ'
	},
	{
		id: 'X-BSP',
		name: 'Bahamian pound',
		aliases: ['Bahamas'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['BS'],
		region: 'americas',
		// The Bahamas legislature made sterling "the local money of account" in November 1838,
		// replacing Bahama currency (8s. currency = $1 = 4s. 2d. sterling). Chalmers, A History
		// of Currency in the British Colonies (1893), p. 165:
		// https://archive.org/details/historyofcurrenc00chaluoft
		validFrom: 1838,
		validTo: 1966,
		kind: 'national',
		economy: 'BS'
	},
	{
		id: 'X-SRP',
		name: 'Southern Rhodesian pound',
		aliases: ['Southern Rhodesia', 'Rhodesia', 'Northern Rhodesia', 'Nyasaland'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZW', 'ZM', 'MW'],
		region: 'africa',
		validFrom: 1940,
		validTo: 1956,
		kind: 'national',
		economy: 'ZW'
	},
	{
		id: 'X-RNP',
		name: 'Rhodesia and Nyasaland pound',
		aliases: ['Rhodesia', 'Nyasaland', 'Federation', 'Zambia', 'Malawi', 'Zimbabwe'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZW', 'ZM', 'MW'],
		region: 'africa',
		validFrom: 1956,
		validTo: 1964,
		kind: 'union',
		economy: 'ZW',
		economyProxy: true
	},
	{
		id: 'X-RHP',
		name: 'Rhodesian pound',
		aliases: ['Rhodesia', 'Southern Rhodesia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZW'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1970,
		kind: 'national',
		economy: 'ZW'
	},
	{
		id: 'X-ZMP',
		name: 'Zambian pound',
		aliases: ['Zambia'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['ZM'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1968,
		kind: 'national',
		economy: 'ZM'
	},
	{
		id: 'X-MWP',
		name: 'Malawian pound',
		aliases: ['Malawi'],
		symbol: '£',
		minorUnits: 2,
		issuers: ['MW'],
		region: 'africa',
		validFrom: 1964,
		validTo: 1971,
		kind: 'national',
		economy: 'MW'
	},
	{
		id: 'X-BCF',
		name: 'Belgian Congo franc',
		aliases: ['Belgian Congo', 'Congo', 'Ruanda-Urundi', 'Congolese franc'],
		symbol: 'F',
		minorUnits: 2,
		issuers: ['CD'],
		region: 'africa',
		validFrom: 1887,
		validTo: 1967,
		kind: 'national',
		economy: 'CD'
	},
	{
		id: 'X-EUA',
		name: 'European Unit of Account',
		aliases: ['EUA', 'unit of account', 'European Communities'],
		minorUnits: 2,
		issuers: ['EU'],
		region: 'europe',
		validFrom: 1975,
		validTo: 1978,
		kind: 'account',
		economy: 'EA'
	}
];

/**
 * Territory periods CLDR lacks. The CFA franc dates from 26 December 1945 (Wikipedia, “CFA
 * franc”), but CLDR only lists it from when each country's current ISO code began (Benin
 * 1975, Burkina Faso 1984, Central Africa 1993). `to` undefined = still in use.
 */
export const EXTRA_PERIODS: { area: string; id: string; from: number; to?: number }[] = [
	...['SN', 'CI', 'BJ', 'BF', 'NE', 'TG'].map((area) => ({ area, id: 'XOF', from: 1945 })),
	{ area: 'ML', id: 'XOF', from: 1945, to: 1962 },
	{ area: 'MR', id: 'XOF', from: 1945, to: 1973 },
	{ area: 'GN', id: 'XOF', from: 1945, to: 1960 },
	...['CM', 'CF', 'TD', 'CG', 'GA'].map((area) => ({ area, id: 'XAF', from: 1945 })),
	// Guyana used the EC dollar for a year before its own (Wikipedia, “Guyanese dollar”).
	{ area: 'GY', id: 'XCD', from: 1965, to: 1966 },
	// Ghana's second (“new”) cedi of 1967 is ISO GHC; CLDR starts it in 1979.
	{ area: 'GH', id: 'GHC', from: 1967, to: 2007 },
	// The birr was called the Ethiopian dollar in English from 1945 to 1976: same currency.
	{ area: 'ET', id: 'ETB', from: 1945 },
	// The zaire dates from 1967 (Wikipedia, “Zaire (currency)”); CLDR starts it in 1971.
	{ area: 'CD', id: 'ZRZ', from: 1967, to: 1993 }
];

/** Catalog validity CLDR gets wrong for the reason above. */
export const VALIDITY_FIXES: Record<string, { validFrom?: number; validTo?: number }> = {
	XOF: { validFrom: 1945 },
	XAF: { validFrom: 1945 },
	GHC: { validFrom: 1967 },
	ETB: { validFrom: 1945 },
	ZRZ: { validFrom: 1967 },
	// Introduced 1 January 1998 (ISO 4217 Amendment 97, the RUR → RUB link); CLDR says 1999.
	RUB: { validFrom: 1998 },
	// In use until 16 September 1996, when the hryvnia replaced it (Wikipedia, "Karbovanets"; the
	// UAK → UAH link). CLDR ends it in 1993.
	UAK: { validTo: 1996 }
};

/**
 * Hyperinflation chains whose redenominations aren't all visible in the codes (e.g. VES in
 * 2021, ZWD in 2006). Their history is deferred to M6 rather than risk silently wrong results.
 */
export const HISTORY_DEFERRED: Record<string, string> = {
	ZW: 'The Zimbabwe dollar’s redenominations (2006–2009) need the high-inflation work planned for M6.',
	VE: 'Venezuela’s 2021 redenomination kept the same code; its history is planned for M6.',
	YU: 'Yugoslavia’s 1990s hyperinflation is planned for M6.',
	BA: 'Bosnia’s wartime dinars are planned for M6.',
	GW: 'Guinea-Bissau’s sources disagree by a factor of about 500 for 1960–1994; pending review.'
};

/** First year a deferral applies (whole history when absent): Rhodesia before 1980 is fine. */
export const DEFERRED_FROM: Record<string, number> = { ZW: 1980 };
