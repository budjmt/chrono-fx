/**
 * Loaders for the historical datasets chosen in M0 (docs/research/m0-data-sources.md).
 * Each returns plain observations; unit normalization happens in build-history.ts.
 */
import { createRequire } from 'node:module';
import { monthNumber, utcStamp, yearOf } from '../../../src/lib/domain/period.js';
import type { Reference, Source } from '../../../src/lib/domain/types.js';
import { cachedCsv } from './csv.js';
import { cachedJson, cacheRetrievalDate } from './fetch.js';
import { cachedSheets } from './xlsx.js';

export interface Obs {
	/** ISO 3166 alpha-2, or an aggregate: "XC" (WB euro area), "XM" (BIS euro area), "EA". */
	area: string;
	year: number;
	value: number;
	/** Reporting currency where the source states it (BIS). */
	unit?: string;
	/** How the value was adjusted on the way in, for the explanation (F5). */
	note?: string;
}

/**
 * Data sets are updated continuously, so references carry the date the cached sources were
 * downloaded (not the date of this run, so rebuilds are idempotent).
 */
const TODAY = cacheRetrievalDate() ?? utcStamp().today;
const YEAR = String(yearOf(TODAY));
const ds = (r: Omit<Reference, 'type' | 'date' | 'retrieved'>, date = YEAR): Reference => ({
	type: 'dataset',
	date,
	retrieved: TODAY,
	...r
});

/** An article of the British Numismatic Journal (free PDFs, © the British Numismatic Society). */
const bnj = (
	id: string,
	name: string,
	author: string,
	date: string,
	title: string,
	volume: string,
	pages: string,
	url: string
): Source => ({
	id,
	name,
	url,
	license: '© British Numismatic Society, free PDF; figures cited as facts, with short quotes',
	ref: {
		type: 'article',
		author,
		date,
		title,
		container: 'British Numismatic Journal',
		volume,
		pages,
		url
	}
});

export const SOURCES: Record<string, Source> = {
	definition: { id: 'definition', name: 'Base currency (USD = 1)', url: '' },
	'bls-average-prices': {
		id: 'bls-average-prices',
		name: 'US Bureau of Labor Statistics, Average price data (APU0000702111, APU0000701312, APU000072610)',
		url: 'https://www.bls.gov/cpi/factsheets/average-prices.htm',
		license: 'Public domain (US government work)',
		ref: {
			type: 'dataset',
			author: 'U.S. Bureau of Labor Statistics',
			date: '2026',
			title: 'Average price data, U.S. city average',
			detail: 'APU0000702111, APU0000701312, APU000072610',
			url: 'https://www.bls.gov/cpi/factsheets/average-prices.htm',
			retrieved: '2026-12-22'
		}
	},
	'wb-fx': {
		id: 'wb-fx',
		name: 'World Bank, Official exchange rate (PA.NUS.FCRF)',
		url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'World Bank',
			title: 'Official exchange rate (LCU per US$, period average)',
			detail: 'PA.NUS.FCRF',
			container: 'World Development Indicators',
			url: 'https://data.worldbank.org/indicator/PA.NUS.FCRF'
		})
	},
	'wb-dec-fx': {
		id: 'wb-dec-fx',
		name: 'World Bank, DEC alternative conversion factor (PA.NUS.ATLS)',
		url: 'https://data.worldbank.org/indicator/PA.NUS.ATLS',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'World Bank',
			title: 'DEC alternative conversion factor (LCU per US$)',
			detail: 'PA.NUS.ATLS',
			container: 'World Development Indicators',
			url: 'https://data.worldbank.org/indicator/PA.NUS.ATLS'
		})
	},
	'wb-cpi': {
		id: 'wb-cpi',
		name: 'World Bank, Consumer price index (FP.CPI.TOTL)',
		url: 'https://data.worldbank.org/indicator/FP.CPI.TOTL',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'World Bank',
			title: 'Consumer price index (2010 = 100)',
			detail: 'FP.CPI.TOTL',
			container: 'World Development Indicators',
			url: 'https://data.worldbank.org/indicator/FP.CPI.TOTL'
		})
	},
	'wb-deflator': {
		id: 'wb-deflator',
		name: 'World Bank, GDP deflator (NY.GDP.DEFL.ZS)',
		url: 'https://data.worldbank.org/indicator/NY.GDP.DEFL.ZS',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'World Bank',
			title: 'GDP deflator (base year varies by country)',
			detail: 'NY.GDP.DEFL.ZS',
			container: 'World Development Indicators',
			url: 'https://data.worldbank.org/indicator/NY.GDP.DEFL.ZS'
		})
	},
	'wb-gdp': {
		id: 'wb-gdp',
		name: 'World Bank, GDP in current US$ (NY.GDP.MKTP.CD), used as weights',
		url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'World Bank',
			title: 'GDP (current US$)',
			detail: 'NY.GDP.MKTP.CD',
			container: 'World Development Indicators',
			url: 'https://data.worldbank.org/indicator/NY.GDP.MKTP.CD'
		})
	},
	'bis-fx': {
		id: 'bis-fx',
		name: 'BIS, US dollar exchange rates (WS_XRU)',
		url: 'https://data.bis.org/topics/XRU',
		license: 'BIS terms: free reuse with source cited',
		ref: ds({
			author: 'Bank for International Settlements',
			title: 'US dollar exchange rates',
			detail: 'WS_XRU',
			container: 'BIS Data Portal',
			url: 'https://data.bis.org/topics/XRU'
		})
	},
	'bis-cpi': {
		id: 'bis-cpi',
		name: 'BIS, Long series on consumer prices (WS_LONG_CPI)',
		url: 'https://data.bis.org/topics/CPI',
		license: 'BIS terms: free reuse with source cited',
		ref: ds({
			author: 'Bank for International Settlements',
			title: 'Consumer prices, long series',
			detail: 'WS_LONG_CPI',
			container: 'BIS Data Portal',
			url: 'https://data.bis.org/topics/CPI'
		})
	},
	'gus-cpi': {
		id: 'gus-cpi',
		name: 'Statistics Poland (GUS), yearly consumer price indices from 1950',
		url: 'https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/roczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych/',
		license: 'Free use with the source named',
		ref: ds({
			author: 'Statistics Poland (Główny Urząd Statystyczny)',
			title: 'Roczne wskaźniki cen towarów i usług konsumpcyjnych od 1950 r.',
			container: 'Statistics Poland',
			url: 'https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/roczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych/'
		})
	},
	'gus-cpi-months': {
		id: 'gus-cpi-months',
		name: 'Statistics Poland (GUS), monthly consumer price indices from 1982',
		url: 'https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/miesieczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych-od-1982-roku/',
		license: 'Free use with the source named',
		ref: ds({
			author: 'Statistics Poland (Główny Urząd Statystyczny)',
			title: 'Miesięczne wskaźniki cen towarów i usług konsumpcyjnych od 1982 r.',
			container: 'Statistics Poland',
			url: 'https://stat.gov.pl/obszary-tematyczne/ceny-handel/wskazniki-cen/wskazniki-cen-towarow-i-uslug-konsumpcyjnych-pot-inflacja-/miesieczne-wskazniki-cen-towarow-i-uslug-konsumpcyjnych-od-1982-roku/'
		})
	},
	'un-syb-53': {
		id: 'un-syb-53',
		name: 'United Nations, Statistical Yearbook, 53rd issue',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB53.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook: Fifty-third issue',
			detail: 'Consumer price indices',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB53.pdf'
		}
	},
	'un-syb-1955': {
		id: 'un-syb-1955',
		name: 'United Nations, Statistical Yearbook 1955, table 155',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1955',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook 1955',
			detail: '7th issue, table 155, pp. 444–452',
			publisher: 'United Nations',
			url: 'https://archive.org/details/united-nations-statistical-yearbook_1955'
		}
	},
	'un-syb-1962': {
		id: 'un-syb-1962',
		name: 'United Nations, Statistical Yearbook 1962, table 161',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB14.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook 1962',
			detail: '14th issue, table 161, pp. 480–486',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB14.pdf'
		}
	},
	'un-syb-1970': {
		id: 'un-syb-1970',
		name: 'United Nations, Statistical Yearbook 1970, table 177',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB22.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook 1970',
			detail: '22nd issue, table 177, pp. 565–571',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB22.pdf'
		}
	},
	'bcn-50-anios': {
		id: 'bcn-50-anios',
		name: 'Banco Central de Nicaragua, 50 años de Estadísticas Macroeconómicas 1960–2009, table II-3, p. 42',
		url: 'https://www.bcn.gob.ni/sites/default/files/documentos/informe_50_anios.pdf',
		license: 'No licence stated. 39 figures cited',
		ref: {
			type: 'report',
			author: 'Banco Central de Nicaragua',
			title: '50 años de Estadísticas Macroeconómicas 1960–2009',
			detail: 'table II-3, p. 42',
			url: 'https://www.bcn.gob.ni/sites/default/files/documentos/informe_50_anios.pdf'
		}
	},
	'wb-uga-1995': {
		id: 'wb-uga-1995',
		name: 'World Bank, Uganda: The challenge of growth and poverty reduction, table VIII.2, p. 134',
		url: 'https://documents.worldbank.org/curated/en/262601468760239747/text/multi0page.txt',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1995',
			title: 'Uganda: The challenge of growth and poverty reduction',
			detail: 'table VIII.2, p. 134',
			url: 'https://documents.worldbank.org/curated/en/262601468760239747/text/multi0page.txt'
		}
	},
	'bsl-2023': {
		id: 'bsl-2023',
		name: 'Bank of Sierra Leone, yearly inflation 2008–2014 and monthly prices of 2015',
		url: 'https://bsl.gov.sl/BSL%20Annual%20Macroeconomic%20and%20Financial%20Stability%20Statistics%20MARCH%202023.pdf',
		license: 'All rights reserved. Nine figures cited',
		ref: ds({
			author: 'Bank of Sierra Leone',
			title:
				'Annual Macroeconomic and Financial Stability Statistics, March 2023, section 2; Annual Report 2015, table 6',
			container: 'Bank of Sierra Leone',
			url: 'https://bsl.gov.sl/BSL%20Annual%20Macroeconomic%20and%20Financial%20Stability%20Statistics%20MARCH%202023.pdf'
		})
	},
	'un-state-prices': {
		id: 'un-state-prices',
		name: 'United Nations, Statistical Yearbook, issues of 1957, 1961 and 14–38: official prices in the USSR, Bulgaria, Romania, East Germany and Czechoslovakia',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB37.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook',
			detail:
				'Issues of 1957 and 1961, and 14, 20, 22, 23, 26, 31, 33, 35, 37 and 38, consumer price indices (from the International Labour Office)',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB37.pdf'
		}
	},
	'statssa-cpi': {
		id: 'statssa-cpi',
		name: 'Statistics South Africa, CPI History (P0141), official yearly inflation, 2004–2008',
		url: 'https://www.statssa.gov.za/publications/P0141/CPIHistory.pdf',
		license: 'Free use with acknowledgement; not for sale. Five figures cited',
		ref: ds({
			author: 'Statistics South Africa',
			title: 'CPI History (Statistical release P0141), table B2',
			container: 'Statistics South Africa',
			url: 'https://www.statssa.gov.za/publications/P0141/CPIHistory.pdf'
		})
	},
	'cbsl-2025': {
		id: 'cbsl-2025',
		name: 'Central Bank of Sri Lanka, Annual Economic Review 2025, p. 2',
		url: 'https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/aer/2025/en/Full_Text.pdf',
		license: 'No licence stated. Two figures cited',
		ref: {
			type: 'report',
			author: 'Central Bank of Sri Lanka',
			date: '2026',
			title: 'Annual Economic Review 2025',
			detail: 'p. 2',
			url: 'https://www.cbsl.gov.lk/sites/default/files/cbslweb_documents/publications/aer/2025/en/Full_Text.pdf'
		}
	},
	'wb-mwi-2020': {
		id: 'wb-mwi-2020',
		name: 'World Bank, Malawi Economic Monitor, July 2020, table 5, p. 37',
		url: 'https://documents.worldbank.org/curated/en/835161595529532367',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '2020',
			title: 'Malawi Economic Monitor: From Crisis Response to a Strong Recovery',
			detail: 'table 5, p. 37',
			url: 'https://documents.worldbank.org/curated/en/835161595529532367'
		}
	},
	'wb-gha-2019': {
		id: 'wb-gha-2019',
		name: 'World Bank, Fourth Ghana Economic Update, June 2019, p. 6',
		url: 'https://documents.worldbank.org/curated/en/395721560318628665',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '2019',
			title: 'Fourth Ghana Economic Update: Enhancing Financial Inclusion',
			detail: 'p. 6',
			url: 'https://documents.worldbank.org/curated/en/395721560318628665'
		}
	},
	'ons-cpi': {
		id: 'ons-cpi',
		name: 'ONS, Consumer Prices Index (D7BT, from 1988; modelled estimates JFDN, 1950–1987)',
		url: 'https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/d7bt/mm23',
		license: 'Open Government Licence v3.0',
		ref: ds({
			author: 'Office for National Statistics',
			title:
				'CPI index 00: all items, 2015=100 (D7BT); Consumer price inflation, historical data, UK 1950 to 1988 (JFDN)',
			container: 'ONS',
			url: 'https://www.ons.gov.uk/economy/inflationandpriceindices/timeseries/d7bt/mm23'
		})
	},
	'imf-fx': {
		id: 'imf-fx',
		name: 'IMF, Exchange Rates (ER), from International Financial Statistics',
		url: 'https://data.imf.org/',
		license: 'IMF terms: free non-commercial reuse with attribution',
		ref: ds({
			author: 'International Monetary Fund',
			title: 'Exchange rates (ER)',
			detail: 'International Financial Statistics',
			container: 'IMF Data',
			url: 'https://data.imf.org/'
		})
	},
	'imf-cpi': {
		id: 'imf-cpi',
		name: 'IMF, Consumer Price Index (CPI), monthly',
		url: 'https://data.imf.org/en/datasets/IMF.STA:CPI',
		license: 'IMF terms: free non-commercial reuse with attribution',
		ref: ds({
			author: 'International Monetary Fund',
			title: 'Consumer price index (CPI)',
			detail: 'SRP_IX, monthly',
			container: 'IMF Data',
			url: 'https://data.imf.org/en/datasets/IMF.STA:CPI'
		})
	},
	'cbl-2009': {
		id: 'cbl-2009',
		name: 'Central Bank of Lesotho, Annual Report 2009, section 3.2.3, p. 16',
		url: 'https://centralbank.org.ls/wp-content/uploads/2009_CBL_Annual_Report.pdf',
		license: 'Central Bank of Lesotho publication; no licence stated',
		ref: {
			type: 'report',
			author: 'Central Bank of Lesotho',
			date: '2010',
			title: 'Annual report 2009',
			detail: 'section 3.2.3, p. 16',
			url: 'https://centralbank.org.ls/wp-content/uploads/2009_CBL_Annual_Report.pdf'
		}
	},
	'cbn-2002': {
		id: 'cbn-2002',
		name: 'Central Bank of Nigeria, Statistical Bulletin, volume 13 (2002), table C.3.1a, p. 147',
		url: 'https://www.cbn.gov.ng/OUT/PUBLICATIONS/STATBULLETIN/RD/2003/STATISTICAL%20BULLETIN%20_VOLUME%2013%2C%202002_PRICE%20STATISTICS.PDF',
		license: 'Central Bank of Nigeria publication; no licence stated',
		ref: {
			type: 'report',
			author: 'Central Bank of Nigeria',
			date: '2002',
			title: 'Statistical bulletin, volume 13',
			detail: 'table C.3.1a, p. 147',
			url: 'https://www.cbn.gov.ng/OUT/PUBLICATIONS/STATBULLETIN/RD/2003/STATISTICAL%20BULLETIN%20_VOLUME%2013%2C%202002_PRICE%20STATISTICS.PDF'
		}
	},
	'wb-rou-1991': {
		id: 'wb-rou-1991',
		name: 'World Bank, Romania: The challenge of transition, Report No. 9497-RO, volume 1, p. 33',
		url: 'https://documents.worldbank.org/curated/en/707811468294348121',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1991',
			title: 'Romania: The challenge of transition, volume 1',
			detail: 'Report No. 9497-RO, paragraph 1.67, p. 33',
			url: 'https://documents.worldbank.org/curated/en/707811468294348121'
		}
	},
	'ins-gn-2015': {
		id: 'ins-gn-2015',
		name: 'Institut National de la Statistique (Guinea), consumer prices in Conakry, December 2015, p. 2',
		url: 'https://www.stat-guinee.org/images/Documents/Publications/INS/infra_annuelles/IHPC/IHPC_Dec_2015.pdf',
		license: 'No licence stated. Two figures cited',
		ref: {
			type: 'report',
			author: 'Institut National de la Statistique (Guinée)',
			date: '2016',
			title: 'Indice harmonisé des prix à la consommation, décembre 2015',
			detail: 'p. 2',
			url: 'https://www.stat-guinee.org/images/Documents/Publications/INS/infra_annuelles/IHPC/IHPC_Dec_2015.pdf'
		}
	},
	'cso-lc': {
		id: 'cso-lc',
		name: 'Central Statistical Office of Saint Lucia, Inflation Rates (Revised), 2020 to 2026 Q2',
		url: 'https://stats.gov.lc/subjects/economy/prices-and-price-indices/inflation-rates-revised-2020-to-2026-q2/',
		license: 'All rights reserved. Six figures cited',
		ref: ds({
			author: 'Central Statistical Office of Saint Lucia',
			title: 'Inflation Rates (Revised), 2020 to 2026 Q2',
			container: 'Central Statistical Office of Saint Lucia',
			url: 'https://stats.gov.lc/subjects/economy/prices-and-price-indices/inflation-rates-revised-2020-to-2026-q2/'
		})
	},
	'bceao-prix-2019': {
		id: 'bceao-prix-2019',
		name: 'BCEAO, report on consumer prices in the West African monetary union in 2019, table 1, p. 7',
		url: 'https://www.bceao.int/sites/default/files/2020-03/Rapport%20annuel%20sur%20l%27%C3%A9volution%20des%20prix%20%C3%A0%20la%20consommation%20dans%20l%27UEMOA%20en%202019.pdf',
		license: 'No licence stated. Two figures cited',
		ref: {
			type: 'report',
			author: 'Banque Centrale des États de l’Afrique de l’Ouest',
			date: '2020',
			title:
				'Rapport sur l’évolution des prix à la consommation dans l’UEMOA en 2019 et perspectives',
			detail: 'table 1, p. 7',
			url: 'https://www.bceao.int/sites/default/files/2020-03/Rapport%20annuel%20sur%20l%27%C3%A9volution%20des%20prix%20%C3%A0%20la%20consommation%20dans%20l%27UEMOA%20en%202019.pdf'
		}
	},
	'imf-weo': {
		id: 'imf-weo',
		name: 'IMF, World Economic Outlook: consumer prices (PCPI), actual years only',
		url: 'https://data.imf.org/',
		license: 'IMF terms: free non-commercial reuse with attribution',
		ref: ds({
			author: 'International Monetary Fund',
			title: 'World Economic Outlook database',
			detail: 'PCPI, consumer prices index',
			container: 'IMF Data',
			url: 'https://data.imf.org/'
		})
	},
	'escwa-sa-1989': {
		id: 'escwa-sa-1989',
		name: 'ESCWA, Statistical Abstract of the ESCWA Region 1978–1987 (12th issue), table VIII-5',
		url: 'https://digitallibrary.un.org/record/97359',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'Economic and Social Commission for Western Asia',
			date: '1989',
			title:
				'Statistical abstract of the region of the Economic and Social Commission for Western Asia, 1978–1987',
			detail: '12th issue, E/ESCWA/STAT/89/27, table VIII-5, p. 145',
			publisher: 'United Nations',
			url: 'https://digitallibrary.un.org/record/97359'
		}
	},
	'un-syb-1981': {
		id: 'un-syb-1981',
		name: 'United Nations, Statistical Yearbook 1981, table 37',
		url: 'https://digitallibrary.un.org/record/47183',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1983',
			title: 'Statistical yearbook 1981',
			detail: 'ST/ESA/STAT/SER.S/8, table 37, p. 169',
			publisher: 'United Nations',
			url: 'https://digitallibrary.un.org/record/47183'
		}
	},
	'un-syb-2008': {
		id: 'un-syb-2008',
		name: 'United Nations, Statistical Yearbook, 52nd issue, table 33',
		url: 'https://archive.org/details/micro_IA40706425_0108',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '2008',
			title: 'Statistical yearbook: Fifty-second issue',
			detail:
				'Table 33, consumer price indices, p. 389 (the Falkland Islands). Scan in the Internet Archive (Index to International Statistics microfiche)',
			publisher: 'United Nations',
			url: 'https://archive.org/details/micro_IA40706425_0108'
		}
	},
	'un-syb-2011': {
		id: 'un-syb-2011',
		name: 'United Nations, Statistical Yearbook 2011, 56th issue, table 28',
		url: 'https://archive.org/details/micro_IA40706432_0212',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '2013',
			title: 'Statistical yearbook 2011: Fifty-sixth issue',
			detail:
				'Table 28, consumer price indices, p. 283 (Saint Helena). Scan of the wages and prices chapter in the Internet Archive (Index to International Statistics microfiche)',
			publisher: 'United Nations',
			url: 'https://archive.org/details/micro_IA40706432_0212'
		}
	},
	'sh-inflation': {
		id: 'sh-inflation',
		name: 'Saint Helena Government, Statistics Office: inflation (price indices, 1994 to the present)',
		url: 'https://www.sainthelena.gov.sh/documents/Inflation-12.xlsx',
		license: '© St Helena Government 2025; no terms found; facts cited',
		ref: {
			type: 'dataset',
			author: 'Saint Helena Government, Statistics Office',
			date: '2026-10-20',
			title: 'Inflation',
			detail: 'Sheet “Quarterly”, all items, Q3 2024 = 100; the mean of each year’s four quarters',
			url: 'https://www.sainthelena.gov.sh/documents/Inflation-12.xlsx'
		}
	},
	'un-syb-1985': {
		id: 'un-syb-1985',
		name: 'United Nations, Statistical Yearbook 1985/86, table 26',
		url: 'https://digitallibrary.un.org/record/56539',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1988',
			title: 'Statistical yearbook 1985/86',
			detail: 'ST/ESA/STAT/SER.S/11, table 26, p. 117',
			publisher: 'United Nations',
			url: 'https://digitallibrary.un.org/record/56539'
		}
	},
	'stjb-1955': {
		id: 'stjb-1955',
		name: 'West Germany, Statistical Yearbook 1955, currency parities',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1955/pdf/514402342_0412.pdf',
		license: 'Official publication (digitised by Mannheim University Library)',
		ref: {
			type: 'book',
			author: 'Statistisches Bundesamt',
			date: '1955',
			title: 'Statistisches Jahrbuch für die Bundesrepublik Deutschland 1955',
			detail: '“Währungs- und Valutaparitäten”, pp. 368–369',
			container: 'Mannheim University Library, digitised statistical yearbooks',
			url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1955/pdf/514402342_0412.pdf'
		}
	},
	'stjb-1967': {
		id: 'stjb-1967',
		name: 'West Germany, Statistical Yearbook 1967, currency parities',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1967/pdf/514402342_0405.pdf',
		license: 'Official publication (digitised by Mannheim University Library)',
		ref: {
			type: 'book',
			author: 'Statistisches Bundesamt',
			date: '1967',
			title: 'Statistisches Jahrbuch für die Bundesrepublik Deutschland 1967',
			detail: '“Paritäten und Vergleichswerte”, p. 385',
			container: 'Mannheim University Library, digitised statistical yearbooks',
			url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1967/pdf/514402342_0405.pdf'
		}
	},
	'stjb-ddr-1957': {
		id: 'stjb-ddr-1957',
		name: 'East Germany, Statistical Yearbook 1957, currency parities',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1957/pdf/514402644_0567.pdf',
		license: 'Official publication (digitised by Mannheim University Library)',
		ref: {
			type: 'book',
			author: 'Staatliche Zentralverwaltung für Statistik',
			date: '1958',
			title: 'Statistisches Jahrbuch der Deutschen Demokratischen Republik 1957',
			detail: '“Währungsparitäten”, p. 531',
			container: 'Mannheim University Library, digitised statistical yearbooks',
			url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1957/pdf/514402644_0567.pdf'
		}
	},
	'stjb-ddr-1970': {
		id: 'stjb-ddr-1970',
		name: 'East Germany, Statistical Yearbook 1970, currency parities',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1970/pdf/514402644_0643.pdf',
		license: 'Official publication (digitised by Mannheim University Library)',
		ref: {
			type: 'book',
			author: 'Staatliche Zentralverwaltung für Statistik',
			date: '1970',
			title: 'Statistisches Jahrbuch der Deutschen Demokratischen Republik 1970',
			detail: 'Table 61, p. 86*',
			container: 'Mannheim University Library, digitised statistical yearbooks',
			url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402644_1970/pdf/514402644_0643.pdf'
		}
	},
	// CC0 is the legacy DANS deposit's licence, which the cached files match byte for byte (R-046). The
	// migrated deposit, doi:10.34894/IPVXMW, says CC BY-SA 4.0: re-check before downloading from it.
	'allen-unger': {
		id: 'allen-unger',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): the pound sterling in silver',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail: 'Currencies: London, British Pound (grams of silver); Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-06'
		}
	},
	'bullock-1900': {
		id: 'bullock-1900',
		name: 'Bullock, Essays on the Monetary History of the United States (New England’s exchange on London)',
		url: 'https://archive.org/details/essaysonmonetary00bulluoft',
		license: 'Public domain (1900)',
		ref: {
			type: 'book',
			author: 'Bullock, C. J.',
			date: '1900',
			title: 'Essays on the Monetary History of the United States',
			publisher: 'Macmillan',
			detail: 'pp. 39, 41, 209 and 254',
			url: 'https://archive.org/details/essaysonmonetary00bulluoft',
			retrieved: '2026-12-14'
		}
	},
	'love-1913': {
		id: 'love-1913',
		name: 'Love, Vestiges of Old Madras (1913): the pagoda’s weight and fineness, 1673 and 1692',
		url: 'https://archive.org/details/in.ernet.dli.2015.33659',
		license: 'Public domain (1913)',
		ref: {
			type: 'book',
			author: 'Love, H. D.',
			date: '1913',
			title: 'Vestiges of Old Madras, 1640–1800, vol. 1',
			publisher: 'John Murray',
			detail: 'pp. 504 and 509',
			url: 'https://archive.org/details/in.ernet.dli.2015.33659',
			retrieved: '2026-12-18'
		}
	},
	'codrington-1924': {
		id: 'codrington-1924',
		name: 'Codrington, Ceylon Coins and Currency (1924): the rix-dollar in pence, 1780–1801',
		url: 'https://archive.org/details/tdl.19191-ceylon-coins-and-currency',
		license: 'Public domain (1924; author died 1942)',
		ref: {
			type: 'book',
			author: 'Codrington, H. W.',
			date: '1924',
			title: 'Ceylon Coins and Currency',
			publisher: 'Colombo Museum',
			detail: 'pp. 145 and 147',
			url: 'https://archive.org/details/tdl.19191-ceylon-coins-and-currency',
			retrieved: '2026-12-17'
		}
	},
	'navarro-macuquina': {
		id: 'navarro-macuquina',
		name: 'Navarro Zayas, Apuntes para el estudio de la moneda macuquina en Puerto Rico, 1813–1857 (2013)',
		url: 'https://www.caribbean.edu/publicaciones/Numiexpo.pdf',
		license: 'Copyright; figures cited, text quoted only',
		ref: {
			type: 'chapter',
			author: 'Navarro Zayas, Á. O.',
			date: '2013',
			title: 'Apuntes para el estudio de la moneda macuquina en Puerto Rico (1813–1857)',
			publisher: 'Sociedad Numismática de Puerto Rico',
			detail: 'pp. 109, 112, 113, 117, 120, 122 and 132',
			url: 'https://www.caribbean.edu/publicaciones/Numiexpo.pdf',
			retrieved: '2026-12-18'
		}
	},
	'bullion-report-1810': {
		id: 'bullion-report-1810',
		name: 'Great Britain, House of Commons, Report, together with Minutes of Evidence, and Accounts, from the Select Committee on the High Price of Gold Bullion (Jamaica’s exchange, 1810)',
		url: 'https://archive.org/details/cu31924030185361',
		license: 'Public domain (1810)',
		ref: {
			type: 'book',
			author: 'Great Britain, House of Commons',
			date: '1810',
			title:
				'Report, together with Minutes of Evidence, and Accounts, from the Select Committee on the High Price of Gold Bullion',
			publisher: 'House of Commons',
			detail: 'p. 64',
			url: 'https://archive.org/details/cu31924030185361',
			retrieved: '2026-12-18'
		}
	},
	'stewart-1823': {
		id: 'stewart-1823',
		name: 'Stewart, J., A View of the Past and Present State of the Island of Jamaica (Jamaica’s exchange, 1823)',
		url: 'https://archive.org/details/b29308732',
		license: 'Public domain (1823)',
		ref: {
			type: 'book',
			author: 'Stewart, J.',
			date: '1823',
			title: 'A View of the Past and Present State of the Island of Jamaica',
			publisher: 'Oliver & Boyd',
			detail: 'p. 129',
			url: 'https://archive.org/details/b29308732',
			retrieved: '2026-12-18'
		}
	},
	'dalton-1855': {
		id: 'dalton-1855',
		name: 'Dalton, The History of British Guiana, vol. I (the colony’s salaries for 1815)',
		url: 'https://archive.org/details/historybritishg01daltgoog',
		license: 'Public domain (1855)',
		ref: {
			type: 'book',
			author: 'Dalton, H. G.',
			date: '1855',
			title: 'The History of British Guiana',
			publisher: 'Longman',
			detail: 'Vol. I, p. 327',
			url: 'https://archive.org/details/historybritishg01daltgoog',
			retrieved: '2026-12-28'
		}
	},
	'martin-1834': {
		id: 'martin-1834',
		name: 'Martin, History of the British Colonies, vol. II (British Guiana’s exchange, 1831–34)',
		url: 'https://archive.org/details/historyofbritish02mart',
		license: 'Public domain (1834)',
		ref: {
			type: 'book',
			author: 'Martin, R. M.',
			date: '1834',
			title: 'History of the British Colonies',
			publisher: 'Cochrane',
			detail: 'Vol. II, pp. 133–134',
			url: 'https://archive.org/details/historyofbritish02mart',
			retrieved: '2026-12-28'
		}
	},
	'demerary-gazette': {
		id: 'demerary-gazette',
		name: 'Essequebo and Demerary Royal Gazette, transcribed (the exchange of 1812 and 1813)',
		url: 'https://www.vc.id.au/edg/18130306edrg.html',
		license:
			'Newspaper in the public domain; transcript CC BY-ND-NC 1.0 (figures and short quotations used)',
		ref: {
			type: 'webpage',
			author: 'Wilmer, J. (transcriber)',
			date: '1813',
			title: 'Essequebo and Demerary Royal Gazette',
			detail: '25 February 1812; 6 February, 6 March and 20 April 1813',
			url: 'https://www.vc.id.au/edg/18130306edrg.html',
			retrieved: '2026-12-28'
		}
	},
	nouvelliste: {
		id: 'nouvelliste',
		name: 'Le Nouvelliste, Port-au-Prince (the premium on American gold, 1901 and 1903)',
		url: 'https://dloc.com/UF00000081',
		license:
			'Public domain (newspaper of 1903); read in the Digital Library of the Caribbean, figures and short quotations used',
		ref: {
			type: 'webpage',
			author: 'Le Nouvelliste',
			date: '1903',
			title: 'Le Nouvelliste',
			detail:
				'53 issues of 1903; for 1901, 12 March 1903, p. 2, reprinting P. Dreyfus in L’Économiste français',
			url: 'https://dloc.com/UF00000081',
			retrieved: '2026-12-28'
		}
	},
	'nc-colonial-records': {
		id: 'nc-colonial-records',
		name: 'Colonial Records of North Carolina, vols. II and IV (1886): the first paper money, 1712–21',
		url: 'https://archive.org/details/colonialrecordso04nort',
		license: 'Public domain (published 1886)',
		ref: {
			type: 'book',
			author: 'Saunders, W. L. (Ed.)',
			date: '1886',
			title: 'The Colonial Records of North Carolina',
			detail: 'Vol. II, pp. 270 and 416–417; vol. IV, p. 576',
			url: 'https://archive.org/details/colonialrecordso04nort',
			retrieved: '2026-12-28'
		}
	},
	'nj-gazette-1781': {
		id: 'nj-gazette-1781',
		name: 'New Jersey Gazette, 23 May 1781 (reprinted 1917): the state’s own money',
		url: 'https://archive.org/details/ser2newjerseyrev05newjuoft',
		license: 'Public domain (published 1917)',
		ref: {
			type: 'book',
			author: 'Scott, A. (Ed.)',
			date: '1917',
			title:
				'Documents Relating to the Revolutionary History of the State of New Jersey, 2nd ser., vol. 5',
			detail: 'P. 251',
			url: 'https://archive.org/details/ser2newjerseyrev05newjuoft',
			retrieved: '2026-12-28'
		}
	},
	'davis-1901': {
		id: 'davis-1901',
		name: 'Davis, Currency and Banking in the Province of the Massachusetts-Bay (1901)',
		url: 'https://archive.org/details/currencybankingi01davi',
		license: 'Public domain (published 1901)',
		ref: {
			type: 'book',
			author: 'Davis, A. McF.',
			date: '1901',
			title: 'Currency and banking in the province of the Massachusetts-Bay, part I: Currency',
			detail: 'Prices of silver, pp. 368–370',
			publisher: 'Macmillan for the American Economic Association',
			container: 'Internet Archive',
			url: 'https://archive.org/details/currencybankingi01davi',
			retrieved: '2026-12-28'
		}
	},
	'belknap-1813': {
		id: 'belknap-1813',
		name: 'Belknap, The History of New-Hampshire (1813)',
		url: 'https://archive.org/details/historyofnewhamp03belkuoft',
		license: 'Public domain (published 1813)',
		ref: {
			type: 'book',
			author: 'Belknap, J.',
			date: '1813',
			title: 'The history of New-Hampshire, vol. 3',
			detail: 'Prices of silver and scale of depreciation, pp. 168–169',
			publisher: 'Bradford and Read',
			container: 'Internet Archive',
			url: 'https://archive.org/details/historyofnewhamp03belkuoft',
			retrieved: '2026-12-28'
		}
	},
	'potter-rider-1880': {
		id: 'potter-rider-1880',
		name: 'Potter and Rider, Paper Money of Rhode Island (1880)',
		url: 'https://archive.org/details/PaperMoneyOfRhodeIslandPotter1880',
		license: 'Public domain (published 1880)',
		ref: {
			type: 'book',
			author: 'Potter, E. R., & Rider, S. S.',
			date: '1880',
			title: 'Some account of the bills of credit or paper money of Rhode Island',
			detail: 'Old tenor bills, p. 100; scales of depreciation, pp. 114–115 and 130',
			publisher: 'Sidney S. Rider',
			container: 'Internet Archive',
			url: 'https://archive.org/details/PaperMoneyOfRhodeIslandPotter1880',
			retrieved: '2026-12-28'
		}
	},
	'bronson-1865': {
		id: 'bronson-1865',
		name: 'Bronson, A Historical Account of Connecticut Currency (1865)',
		url: 'https://archive.org/details/historicalaccoun00bron',
		license: 'Public domain (published 1865)',
		ref: {
			type: 'book',
			author: 'Bronson, H.',
			date: '1865',
			title:
				'A historical account of Connecticut currency, continental money, and the finances of the Revolution',
			detail: 'Pp. 73–74, 128 and 135',
			publisher: 'New Haven Colony Historical Society',
			container: 'Internet Archive',
			url: 'https://archive.org/details/historicalaccoun00bron',
			retrieved: '2026-12-28'
		}
	},
	'behrens-1923': {
		id: 'behrens-1923',
		name: 'Behrens, Paper Money in Maryland, 1727–1789 (1923): the red money of 1781',
		url: 'https://archive.org/details/IA41541116_0028',
		license: 'Public domain in the United States (published 1923)',
		ref: {
			type: 'book',
			author: 'Behrens, K. L.',
			date: '1923',
			title: 'Paper Money in Maryland, 1727–1789',
			publisher: 'Johns Hopkins Press',
			detail: 'Pp. 72–74',
			url: 'https://archive.org/details/IA41541116_0028',
			retrieved: '2026-12-28'
		}
	},
	'deleage-1887': {
		id: 'deleage-1887',
		name: 'Deléage, Haïti en 1886 (the premium on exchange, 1885–86)',
		url: 'https://manioc.org/sites/default/files/2024-02/haitien188_0.pdf',
		license: 'Public domain (published 1887)',
		ref: {
			type: 'book',
			author: 'Deléage, P.',
			date: '1887',
			title: 'Haïti en 1886',
			publisher: 'Dentu',
			detail: 'P. 183',
			url: 'https://manioc.org/sites/default/files/2024-02/haitien188_0.pdf',
			retrieved: '2026-12-28'
		}
	},
	'marcelin-1892': {
		id: 'marcelin-1892',
		name: 'Marcelin, L.-J., Haïti: ses guerres civiles (the premium on exchange in February 1890, quoting F. Marcelin)',
		url: 'https://archive.org/details/hatisesguerresc00marcgoog',
		license: 'Public domain (published 1892)',
		ref: {
			type: 'book',
			author: 'Marcelin, L.-J.',
			date: '1892',
			title: 'Haïti: ses guerres civiles',
			publisher: 'Rousseau',
			detail: 'P. 86',
			url: 'https://archive.org/details/hatisesguerresc00marcgoog',
			retrieved: '2026-12-28'
		}
	},
	'martin-1839': {
		id: 'martin-1839',
		name: 'Martin, R. M., Statistics of the Colonies of the British Empire (the exchanges of Jamaica and British Guiana, and Newfoundland’s cod, 1836)',
		url: 'https://archive.org/details/statisticsofcolo00mart_0',
		license: 'Public domain (1839)',
		ref: {
			type: 'book',
			author: 'Martin, R. M.',
			date: '1839',
			title: 'Statistics of the Colonies of the British Empire',
			publisher: 'W. H. Allen',
			detail: 'pp. 20, 134 and 271',
			url: 'https://archive.org/details/statisticsofcolo00mart_0',
			retrieved: '2026-12-18'
		}
	},
	'chalmers-1893': {
		id: 'chalmers-1893',
		name: 'Chalmers, A History of Currency in the British Colonies (the Spanish dollar’s rating in each of the thirteen states, from Robert Morris, 1782)',
		url: 'https://archive.org/details/historyofcurrenc00chaluoft',
		license: 'Public domain (1893)',
		ref: {
			type: 'book',
			author: 'Chalmers, R.',
			date: '1893',
			title: 'A History of Currency in the British Colonies',
			publisher: 'HMSO',
			detail: 'pp. 9, 12 and 18',
			url: 'https://archive.org/details/historyofcurrenc00chaluoft',
			retrieved: '2026-12-14'
		}
	},
	'eswiki-boliviano-1864': {
		id: 'eswiki-boliviano-1864',
		name: 'Wikipedia (Español) — Boliviano (moneda de Bolivia de 1864): five francs, gold from 1908',
		url: 'https://es.wikipedia.org/wiki/Boliviano_(moneda_de_Bolivia_de_1864)',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Boliviano (moneda de Bolivia de 1864)',
			container: 'Wikipedia (Español)',
			url: 'https://es.wikipedia.org/wiki/Boliviano_(moneda_de_Bolivia_de_1864)',
			retrieved: '2026-12-16'
		}
	},
	'wiki-afghani': {
		id: 'wiki-afghani',
		name: 'Wikipedia — Afghan afghani (its first silver coins)',
		url: 'https://en.wikipedia.org/wiki/Afghan_afghani',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Afghan afghani',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Afghan_afghani',
			retrieved: '2026-12-16'
		}
	},
	'rhodes-1989': {
		id: 'rhodes-1989',
		name: 'Rhodes, Gabrisch and Valdettaro, The Coinage of Nepal (Nepal’s silver mohar, 1640–1931)',
		url: 'https://archive.org/details/coinageofnepalfr0000ngrh',
		license: 'In copyright; figures transcribed from a borrowed copy, the book not redistributed',
		ref: {
			type: 'book',
			author: 'Rhodes, N. G., Gabrisch, K., & Valdettaro, C.',
			date: '1989',
			title: 'The Coinage of Nepal from the Earliest Times until 1911',
			publisher: 'Royal Numismatic Society',
			detail:
				'Metrology (p. 64), the mohar rupee (p. 175), tables of weights and analyses (pp. 222–229)',
			url: 'https://archive.org/details/coinageofnepalfr0000ngrh',
			retrieved: '2026-12-17'
		}
	},
	'dunlop-1847': {
		id: 'dunlop-1847',
		name: 'Dunlop, Travels in Central America (Honduras’s copper money, 1844–46)',
		url: 'https://archive.org/details/travelsincentra00dunlgoog',
		license: 'Public domain (published 1847)',
		ref: {
			type: 'book',
			author: 'Dunlop, R. G.',
			date: '1847',
			title: 'Travels in Central America',
			publisher: 'Longman',
			detail: 'P. 322',
			url: 'https://archive.org/details/travelsincentra00dunlgoog',
			retrieved: '2026-12-28'
		}
	},
	'squier-1855': {
		id: 'squier-1855',
		name: 'Squier, Notes on Central America (Honduras’s copper money, about 1853)',
		url: 'https://archive.org/details/notesoncentralam00squi',
		license: 'Public domain (published 1855)',
		ref: {
			type: 'book',
			author: 'Squier, E. G.',
			date: '1855',
			title: 'Notes on Central America',
			publisher: 'Harper',
			detail: 'P. 229',
			url: 'https://archive.org/details/notesoncentralam00squi',
			retrieved: '2026-12-28'
		}
	},
	'squier-1858': {
		id: 'squier-1858',
		name: 'Squier, The States of Central America (Honduras’s copper money, 1858)',
		url: 'https://archive.org/details/statescentralam00squigoog',
		license: 'Public domain (published 1858)',
		ref: {
			type: 'book',
			author: 'Squier, E. G.',
			date: '1858',
			title: 'The States of Central America',
			publisher: 'Harper',
			detail: 'P. 271',
			url: 'https://archive.org/details/statescentralam00squigoog',
			retrieved: '2026-12-28'
		}
	},
	'scherzer-1857': {
		id: 'scherzer-1857',
		name: 'Scherzer, Wanderungen durch die mittel-amerikanischen Freistaaten (Honduras’s copper money, 1854)',
		url: 'https://archive.org/details/durchdiemittel00sche',
		license: 'Public domain (published 1857)',
		ref: {
			type: 'book',
			author: 'Scherzer, C.',
			date: '1857',
			title:
				'Wanderungen durch die mittel-amerikanischen Freistaaten Nicaragua, Honduras und San Salvador',
			publisher: 'Westermann',
			detail: 'P. 325',
			url: 'https://archive.org/details/durchdiemittel00sche',
			retrieved: '2026-12-28'
		}
	},
	'wells-1857': {
		id: 'wells-1857',
		name: 'Wells, Explorations and Adventures in Honduras (Honduras’s copper money, 1854–55)',
		url: 'https://archive.org/details/explorationsadve00inwell',
		license: 'Public domain (published 1857)',
		ref: {
			type: 'book',
			author: 'Wells, W. V.',
			date: '1857',
			title: 'Explorations and Adventures in Honduras',
			publisher: 'Harper',
			detail: 'Pp. 567 and 570',
			url: 'https://archive.org/details/explorationsadve00inwell',
			retrieved: '2026-12-28'
		}
	},
	'lazo-1888': {
		id: 'lazo-1888',
		name: 'Lazo, history of the coinage of Honduras (1888)',
		url: 'https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/202/RUNAH190902.pdf?sequence=2&isAllowed=y',
		license: 'Public domain (published 1909); figures cited as facts',
		ref: {
			type: 'article',
			author: 'Lazo, J. E.',
			date: '1909',
			title:
				'On the history of the coinage of Honduras, written in 1888 and reprinted in the issue of February 1909',
			publisher: 'Revista de la Universidad (Tegucigalpa)',
			detail: 'Pp. 72–73',
			url: 'https://tzibalnaah.unah.edu.hn/bitstream/handle/123456789/202/RUNAH190902.pdf?sequence=2&isAllowed=y',
			retrieved: '2026-12-28'
		}
	},
	'heritage-3032': {
		id: 'heritage-3032',
		name: 'Heritage Auctions, sale 3032, lot 25211 (Honduras’s copper money, late 1850s)',
		url: 'https://coins.ha.com/itm/honduras/world-coins/honduras-republic-bronze-proof-pattern-8-pesos-1862-t-a-/a/3032-25211.s',
		license: 'Copyrighted; one figure cited as a fact, with a short quotation',
		ref: {
			type: 'webpage',
			author: 'Heritage Auctions',
			date: '2014',
			title: 'Honduras: Republic bronze Proof Pattern 8 Pesos 1862 T-A',
			publisher: 'Heritage Auctions',
			detail: 'Lot 25211',
			url: 'https://coins.ha.com/itm/honduras/world-coins/honduras-republic-bronze-proof-pattern-8-pesos-1862-t-a-/a/3032-25211.s',
			retrieved: '2026-12-28'
		}
	},
	'eckfeldt-1842': {
		id: 'eckfeldt-1842',
		name: 'Eckfeldt and Du Bois, A Manual of Gold and Silver Coins (assays at the US Mint)',
		url: 'https://archive.org/details/manualofgoldsilv00eckfuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Eckfeldt, J. R., & Du Bois, W. E.',
			date: '1842',
			title: 'A Manual of Gold and Silver Coins of All Nations',
			publisher: 'Assay Office of the Mint',
			detail:
				'Pp. 43, 48 and 98; coins of 1840–47 from New Varieties of Gold and Silver Coins (1852), p. 2',
			url: 'https://archive.org/details/manualofgoldsilv00eckfuoft',
			retrieved: '2026-12-20'
		}
	},
	'flatt-1988': {
		id: 'flatt-1988',
		name: 'Flatt, Moneda Feble in Peru, 1830–1867',
		url: 'https://numismatics.org/digitallibrary/ark:/53695/nnan75697',
		license: 'CC BY-NC; figures cited, the text not redistributed',
		ref: {
			type: 'book',
			author: 'Flatt, H. P.',
			date: '1988',
			title: 'Moneda Feble in Peru, 1830–1867, in The Coinage of El Perú',
			publisher: 'American Numismatic Society',
			detail: 'Peru’s debased coin, its exchange on London, and the law of 1863',
			url: 'https://numismatics.org/digitallibrary/ark:/53695/nnan75697',
			retrieved: '2026-12-20'
		}
	},
	'ocampo-1994': {
		id: 'ocampo-1994',
		name: 'Ocampo, Regímenes monetarios variables en una economía preindustrial: Colombia 1850–1933',
		url: 'https://publicaciones.asobancaria.com/wp-content/uploads/Libros/8/ENSAYOS%20DE%20HISTORIA%20MONETARIA%20Y%20BANCARIA%20DE%20COLOMBIA%201994.pdf',
		license: 'All rights reserved; cited for facts',
		ref: {
			type: 'book',
			author: 'Ocampo, J. A.',
			date: '1994',
			title: 'Regímenes monetarios variables en una economía preindustrial: Colombia 1850–1933',
			publisher: 'Tercer Mundo Editores',
			detail: 'In F. Sánchez (ed.), Ensayos de historia monetaria y bancaria de Colombia, p. 3',
			url: 'https://publicaciones.asobancaria.com/wp-content/uploads/Libros/8/ENSAYOS%20DE%20HISTORIA%20MONETARIA%20Y%20BANCARIA%20DE%20COLOMBIA%201994.pdf',
			retrieved: '2026-12-24'
		}
	},
	'colombia-laws': {
		id: 'colombia-laws',
		name: 'Laws of Colombia and New Granada on silver coin, 1826–1839',
		url: 'https://archive.org/details/recopilacindele00plazgoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Nueva Granada',
			date: '1845',
			title: 'Recopilacion de leyes de la Nueva Granada',
			publisher: 'Bogotá',
			detail:
				'The laws of 1836 and 1839 (p. 375); the law of 14 March 1826 from the Coleccion de las leyes, p. 286',
			url: 'https://archive.org/details/recopilacindele00plazgoog',
			retrieved: '2026-12-20'
		}
	},
	'simons-1868': {
		id: 'simons-1868',
		name: 'Simons, Beschrijving van het eiland Curaçou',
		url: 'https://www.dbnl.org/tekst/simo041besc01_01/simo041besc01_01_0011.php',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Simons, G. J.',
			date: '1868',
			title: 'Beschrijving van het eiland Curaçou',
			publisher: 'Oosterwolde',
			detail:
				'The island’s money (pp. 124–125), with the dollar’s ratings from Wikipedia, “Curaçao reaal”',
			url: 'https://www.dbnl.org/tekst/simo041besc01_01/simo041besc01_01_0011.php',
			retrieved: '2026-12-20'
		}
	},
	'mitre-1986': {
		id: 'mitre-1986',
		name: 'Mitre, El monedero de los Andes (Bolivia’s sol and the moneda feble, 1827–1863)',
		url: 'https://archive.org/details/1981mitreantoniopatriarcasdelaplataestructurasocioeconomicamineriaboliviaxix1',
		license: 'In copyright; figures transcribed, the book not redistributed',
		ref: {
			type: 'book',
			author: 'Mitre, A.',
			date: '1986',
			title: 'El monedero de los Andes: región económica y moneda boliviana en el siglo XIX',
			publisher: 'Hisbol',
			detail: 'The decree of 10 October 1829 (p. 31); the feble’s discount (p. 60)',
			url: 'https://archive.org/details/1981mitreantoniopatriarcasdelaplataestructurasocioeconomicamineriaboliviaxix1',
			retrieved: '2026-12-17'
		}
	},
	'crosby-1875': {
		id: 'crosby-1875',
		name: 'Crosby, The Early Coins of America (the first colonial ratings of the piece of eight)',
		url: 'https://archive.org/details/earlycoinsofamer00cros',
		license: 'Public domain (1875)',
		ref: {
			type: 'book',
			author: 'Crosby, S. S.',
			date: '1875',
			title: 'The Early Coins of America and the Laws Governing their Issue',
			publisher: 'Boston',
			detail: 'Virginia (p. 22), New York (p. 289)',
			url: 'https://archive.org/details/earlycoinsofamer00cros',
			retrieved: '2026-12-17'
		}
	},
	'wiki-philippine-peso': {
		id: 'wiki-philippine-peso',
		name: 'Wikipedia — Philippine peso (the Spanish-Filipino peso, 1857–1903)',
		url: 'https://en.wikipedia.org/wiki/Philippine_peso',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Philippine peso',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Philippine_peso',
			retrieved: '2026-12-17'
		}
	},
	'wiki-swiss-franc': {
		id: 'wiki-swiss-franc',
		name: 'Wikipedia — Swiss franc (the Helvetic franc, 1799–1849)',
		url: 'https://en.wikipedia.org/wiki/Swiss_franc',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Swiss franc',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Swiss_franc',
			retrieved: '2026-12-17'
		}
	},
	'wiki-asian-silver-units': {
		id: 'wiki-asian-silver-units',
		name: 'Wikipedia — Manchukuo yuan and Mongolian tögrög (their silver at introduction)',
		url: 'https://en.wikipedia.org/wiki/Manchukuo_yuan',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Manchukuo yuan; Mongolian tögrög',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Manchukuo_yuan',
			retrieved: '2026-12-17'
		}
	},
	'leaming-spicer-1881': {
		id: 'leaming-spicer-1881',
		name: 'Leaming and Spicer, The Grants, Concessions, and Original Constitutions of New-Jersey (its coin ratings of 1681 and 1686)',
		url: 'https://archive.org/details/grantsconcession00newj',
		license: 'Public domain (1758; 1881 edition)',
		ref: {
			type: 'book',
			author: 'Leaming, A., & Spicer, J.',
			date: '1881',
			title: 'The Grants, Concessions, and Original Constitutions of the Province of New-Jersey',
			publisher: 'Somerville, NJ',
			detail: 'Laws passed in 1686 (p. 287); laws passed in West Jersey (p. 434)',
			url: 'https://archive.org/details/grantsconcession00newj',
			retrieved: '2026-12-17'
		}
	},
	'wiki-goa-rupia': {
		id: 'wiki-goa-rupia',
		name: 'Wikipedia — Portuguese Indian rupia (at par with the rupee of the rest of India)',
		url: 'https://en.wikipedia.org/wiki/Portuguese_Indian_rupia',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Portuguese Indian rupia',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Portuguese_Indian_rupia',
			retrieved: '2026-12-16'
		}
	},
	'wiki-colonial-pounds': {
		id: 'wiki-colonial-pounds',
		name: 'Wikipedia — Massachusetts, Connecticut and Rhode Island pounds (the pine-tree shilling, and lawful money of 1755 and 1763)',
		url: 'https://en.wikipedia.org/wiki/Massachusetts_pound',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Massachusetts pound; Connecticut pound; Rhode Island pound',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Massachusetts_pound',
			retrieved: '2026-12-14'
		}
	},
	'metz-1990': {
		id: 'metz-1990',
		name: 'Metz, Geld, Währung und Preisentwicklung (Cologne’s albus of account, 1704–1815)',
		url: 'https://search.gesis.org/research_data/ZA8055',
		license: 'GESIS data archive (study ZA8055); figures transcribed, the file not redistributed',
		ref: {
			type: 'dataset',
			author: 'Metz, R.',
			date: '1990',
			title:
				'Geld, Währung und Preisentwicklung: Der Niederrheinraum im europäischen Vergleich, 1350–1800',
			detail:
				'Table A.3.g (pp. 381 f.) and table 01, “Kurs des Talers” (pp. 82 ff.); GESIS study ZA8055',
			publisher: 'GESIS – Leibniz-Institut für Sozialwissenschaften',
			url: 'https://search.gesis.org/research_data/ZA8055',
			retrieved: '2026-12-16'
		}
	},
	'allen-unger-europe': {
		id: 'allen-unger-europe',
		name: 'Allen–Unger Global Commodity Prices database: Vienna’s pound (Pribram), the Danish skilling (Christiansen; Friis and Glamann), the lire of Genoa and Milan (Malanima), and the sueldos of Catalonia, Valencia and Majorca (Feliu), the Brabant groot (van der Wee), in silver; the Wallachian leu (Popa), in gold',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail:
				'Currencies: Vienna Pfund, Danish Skilling, Genoese Lira, Milano Lire, Cataluna Sueldo, Valencia Sueldo, Mallorca Sueldo, Brabant groat (grams of silver); Wallachian Leu (grams of gold); Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-14'
		}
	},
	'allen-unger-colonial': {
		id: 'allen-unger-colonial',
		name: 'Allen–Unger Global Commodity Prices database: nine colonial pounds in silver (from McCusker)',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail:
				'Currencies: New York, Pennsylvania, Virginia, New Jersey, Maryland Hard, North Carolina, South Carolina and Georgia Pounds (grams of silver), from McCusker, Money and Exchange in Europe and America, 1600–1775; Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-14'
		}
	},
	'allen-unger-barley': {
		id: 'allen-unger-barley',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): barley in Southern England, from Thorold Rogers',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail: 'Commodities: Southern England, barley (Thorold Rogers), 1261–1280; Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-06'
		}
	},
	'allen-unger-wheat': {
		id: 'allen-unger-wheat',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): wheat in Southern England, from Thorold Rogers',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail:
				'Commodities: Southern England, wheat (Thorold Rogers to 1702, B. R. Mitchell 1703–1914); Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-06'
		}
	},
	'allen-unger-clark-wheat': {
		id: 'allen-unger-clark-wheat',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): wheat in England 1236–1259, from Gregory Clark',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail:
				'Commodities: England, wheat (Gregory Clark’s series, from the Global Price and Income History Group’s file), 1237–1260; Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-14'
		}
	},
	'gpih-allen-london': {
		id: 'gpih-allen-london',
		name: 'Robert Allen, Prices and Wages in London & Southern England (GPIH file): bread in London 1545–1914',
		url: 'https://gpih.ucdavis.edu/files/Allen_London_South_Eng_1259-1914.xlsx',
		license: 'No licence stated (GPIH, checked 2026-12-24); the yearly prices are cited as facts',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C.',
			date: '2013',
			title: 'Prices and Wages in London & Southern England, 1259–1914',
			detail: 'Sheet Prices, column BF, 1545–1914, from Mitchell and Deane (1971)',
			publisher: 'Global Price and Income History Group, UC Davis',
			url: 'https://gpih.ucdavis.edu/Datafilelist.htm',
			retrieved: '2026-12-24'
		}
	},
	'de-zwart-2013': {
		id: 'de-zwart-2013',
		name: 'De Zwart, Real wages at the Cape of Good Hope, 1652–1912',
		url: 'https://doi.org/10.18352/tseg.198',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Zwart, P. de',
			date: '2013',
			title: 'Real wages at the Cape of Good Hope: a long-term perspective, 1652–1912',
			detail: 'Figure A1, p. 57; tables A1 and A2, pp. 53–54',
			container: 'Tijdschrift voor Sociale en Economische Geschiedenis, 10(2), 28–58',
			url: 'https://doi.org/10.18352/tseg.198'
		}
	},
	'gpih-cape': {
		id: 'gpih-cape',
		name: 'De Zwart, Cape Colony prices, 1836–1913 (GPIH file)',
		url: 'https://gpih.ucdavis.edu/files/Cape_Colony_p%27s_1836-1913.xls',
		license: 'No licence stated (GPIH); figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'Zwart, P. de',
			date: '2011',
			title: 'Cape Colony prices, 1836–1913',
			detail: 'Sheet “Bare bones, w wheat”, column “basket” (grams of silver a year)',
			publisher: 'Global Price and Income History Group, UC Davis',
			url: 'https://gpih.ucdavis.edu/Datafilelist.htm',
			retrieved: '2027-01-01'
		}
	},
	'gpih-clark-wheat': {
		id: 'gpih-clark-wheat',
		name: 'Gregory Clark, England prices and wages since the 13th century (GPIH file): wheat in England 1208–1235',
		url: 'https://gpih.ucdavis.edu/files/England_1209-1914_(Clark).xls',
		license:
			'No licence stated (GPIH and Clark’s data page, checked 2026-12-14); the yearly prices are cited as facts',
		ref: {
			type: 'dataset',
			author: 'Clark, G.',
			date: '2006',
			title: 'England, prices and wages since 13th century',
			detail:
				'Main data sheet, series 75, “Wheat s/bu”, 1209–1236; reformatted by P. H. Lindert, 10 April 2006',
			publisher: 'Global Price and Income History Group, UC Davis',
			url: 'https://gpih.ucdavis.edu/Datafilelist.htm',
			retrieved: '2026-12-14'
		}
	},
	'allen-unger-prices': {
		id: 'allen-unger-prices',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): English prices 1209–1498, as an index',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail: 'Commodities: England (Gregory Clark’s series), 1209–1520; Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-06'
		}
	},
	'allen-unger-paris': {
		id: 'allen-unger-paris',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): Paris prices 1500–1870, as an index',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail:
				'Commodities: Paris (Hoffman; Baulant and Meuvret; Hauser; Labrousse, Romano and Dreyfus; Lachiver; Husson; Chabert; Singer-Kérel; d’Avenel’s beef and wine), 1500–1870; Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-11'
		}
	},
	'allen-unger-japan': {
		id: 'allen-unger-japan',
		name: 'Allen–Unger Global Commodity Prices database (DANS edition): Japanese prices 1741–1870, as an index',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail:
				'Commodities: Kyoto, Osaka and Edo (Mitsui Bunko, Trends of Major Prices in Early Modern Japan, 1989, tables 6–8), 1741–1871; Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-10'
		}
	},
	'km-nickel-coin': {
		id: 'km-nickel-coin',
		name: 'Korea’s nickel coin against the yen, 1898–1905 (Do Myeon-hoe, National Institute of Korean History)',
		url: 'https://contents.history.go.kr/mobile/km/view.do?levelId=km_008_0050_0020_0020',
		license:
			'In copyright, free to read online; figures read off a chart and cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: '도면회',
			title: '일본 화폐의 환류와 한국 정부의 백동화 남발',
			container: '한국문화사, 우리역사넷 (National Institute of Korean History)',
			retrieved: '2027-01-01',
			url: 'https://contents.history.go.kr/mobile/km/view.do?levelId=km_008_0050_0020_0020'
		}
	},
	'nch-retrospect-1868': {
		id: 'nch-retrospect-1868',
		name: 'The Shanghai tael’s average exchange in 1868 (North-China Herald, 1873)',
		url: 'https://archive.org/details/cu31924023144565',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'North-China Herald',
			date: '1873',
			title:
				'A retrospect of political and commercial affairs in China during the five years 1868 to 1872',
			detail: 'p. 95',
			publisher: 'North-China Herald Office, Shanghai',
			url: 'https://archive.org/details/cu31924023144565'
		}
	},
	'kemmerer-pr-silver': {
		id: 'kemmerer-pr-silver',
		name: 'Puerto Rico’s Mexican silver from 1879 (Kemmerer, 1916)',
		url: 'https://archive.org/details/moderncurrencyre00kemmuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Kemmerer, E. W.',
			date: '1916',
			title: 'Modern currency reforms',
			detail: 'pp. 156–157',
			publisher: 'Macmillan',
			url: 'https://archive.org/details/moderncurrencyre00kemmuoft'
		}
	},
	'us-mint-gold-1933': {
		id: 'us-mint-gold-1933',
		name: 'Annual Report of the Director of the Mint, 1935: the average price of gold in 1933',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1935_annual-report.pdf',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'report',
			author: 'United States, Director of the Mint',
			date: '1935',
			title: 'Annual report of the Director of the Mint for the fiscal year ended June 30, 1935',
			detail: 'p. 21',
			publisher: 'Government Printing Office',
			container: 'FRASER, Federal Reserve Bank of St. Louis',
			url: 'https://fraser.stlouisfed.org/files/docs/publications/usmint/usmint_1935_annual-report.pdf'
		}
	},
	'us-mint-silver': {
		id: 'us-mint-silver',
		name: 'Annual Reports of the Director of the Mint, 1950 and 1961 (price of silver in New York)',
		url: 'https://fraser.stlouisfed.org/title/annual-report-director-mint-6098',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'report',
			author: 'United States, Director of the Mint',
			date: '1961',
			title: 'Annual report of the Director of the Mint (fiscal years 1950 and 1961)',
			detail: 'Price of silver in New York: 1950, p. 72; 1961, table 25, p. 37',
			publisher: 'Government Printing Office',
			container: 'FRASER, Federal Reserve Bank of St. Louis',
			url: 'https://fraser.stlouisfed.org/title/annual-report-director-mint-6098',
			retrieved: '2026-12-06'
		}
	},
	'tooke-1838': {
		id: 'tooke-1838',
		name: 'Tooke, A History of Prices (1838), vol. II: gold in London, 1797–1820; with Cannan’s Paper Pound (1919)',
		url: 'https://archive.org/details/historyofpriceso02tookuoft',
		license: 'Public domain (1838; 1919 reprint)',
		ref: {
			type: 'book',
			author: 'Tooke, T.',
			date: '1838',
			title: 'A history of prices, and of the state of the circulation, from 1793 to 1837',
			detail:
				'Vol. II, Tables, pp. 384–385 (price of standard gold in bars); gaps from Cannan (ed.), The paper pound of 1797–1821 (1919), p. xxvii and the Bullion Report p. 3',
			publisher: 'Longman, Orme, Brown, Green, and Longmans',
			container: 'Internet Archive',
			url: 'https://archive.org/details/historyofpriceso02tookuoft',
			retrieved: '2026-12-10'
		}
	},
	'us-mint-ratio': {
		id: 'us-mint-ratio',
		name: 'Annual Report of the Director of the Mint, 1912 (commercial ratio of silver to gold since 1687)',
		url: 'https://archive.org/details/annualreportofdi1913unit_e1p6',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'report',
			author: 'United States, Director of the Mint',
			date: '1913',
			title: 'Annual report of the Director of the Mint for the fiscal year ended June 30, 1912',
			detail: 'Commercial ratio of silver to gold each year since 1687, p. 291',
			publisher: 'Government Printing Office',
			container: 'Internet Archive',
			url: 'https://archive.org/details/annualreportofdi1913unit_e1p6',
			retrieved: '2026-12-06'
		}
	},
	'us-mint-1921': {
		id: 'us-mint-1921',
		name: 'Annual Report of the Director of the Mint, 1921 (value of silver, 1837–1920)',
		url: 'https://archive.org/details/annualreportofdi1921unit_b7v1',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'report',
			author: 'United States, Director of the Mint',
			date: '1921',
			title: 'Annual report of the Director of the Mint for the fiscal year ended June 30, 1921',
			detail: 'Bullion value of the silver dollar, p. 138',
			publisher: 'Government Printing Office',
			container: 'Internet Archive',
			url: 'https://archive.org/details/annualreportofdi1921unit_b7v1',
			retrieved: '2026-12-28'
		}
	},
	'us-mint-1912': {
		id: 'us-mint-1912',
		name: 'Annual Report of the Director of the Mint, 1912, table 17 (value of silver)',
		url: 'https://archive.org/details/annualreportofdi1913unit_e1p6',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'report',
			author: 'United States, Director of the Mint',
			date: '1913',
			title: 'Annual report of the Director of the Mint for the fiscal year ended June 30, 1912',
			detail: 'Table 17, p. 102',
			publisher: 'Government Printing Office',
			container: 'Internet Archive',
			url: 'https://archive.org/details/annualreportofdi1913unit_e1p6'
		}
	},
	'wb-cmo': {
		id: 'wb-cmo',
		name: 'World Bank, Commodity Price Data (the Pink Sheet), monthly',
		url: 'https://www.worldbank.org/en/research/commodity-markets',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'World Bank',
			title: 'Commodity price data (the Pink Sheet): monthly prices',
			detail: 'CMO-Historical-Data-Monthly',
			container: 'Commodity Markets',
			url: 'https://www.worldbank.org/en/research/commodity-markets'
		})
	},
	'ers-wheat': {
		id: 'ers-wheat',
		name: 'USDA Economic Research Service, Wheat Data (all years), Table 1: the farm price of wheat',
		url: 'https://www.ers.usda.gov/data-products/wheat-data',
		license: 'Public domain (US government work)',
		ref: ds({
			author: 'USDA Economic Research Service',
			title: 'Wheat data: all years',
			detail:
				'Table 1, Wheat: planted acreage, harvested acreage, production, yield, and farm price (from NASS)',
			url: 'https://www.ers.usda.gov/data-products/wheat-data'
		})
	},
	'uk-guinea-1717': {
		id: 'uk-guinea-1717',
		name: 'Royal Proclamation of 22 December 1717 (the guinea at 21 shillings)',
		url: 'https://en.wikipedia.org/wiki/Gold_standard',
		license: 'Public domain (statute)',
		ref: {
			type: 'legislation',
			title: 'Royal Proclamation fixing the guinea at twenty-one shillings',
			date: '1717',
			legal: 'Royal Proclamation of 22 December 1717',
			url: 'https://en.wikipedia.org/wiki/Gold_standard'
		}
	},
	'us-gold-dollar': {
		id: 'us-gold-dollar',
		name: 'Coinage Act of 1834 and Gold Standard Act of 1900 (gold at $20.67 an ounce)',
		url: 'https://en.wikipedia.org/wiki/Gold_Standard_Act',
		license: 'Public domain (US statute)',
		ref: {
			type: 'legislation',
			title: 'Gold Standard Act',
			date: '1900',
			legal: 'Gold Standard Act, ch. 41, 31 Stat. 45 (1900)',
			url: 'https://en.wikipedia.org/wiki/Gold_Standard_Act'
		}
	},
	'babylon-prices': {
		id: 'babylon-prices',
		name: 'van der Spek, van Leeuwen & van Zanden, Monthly prices of various commodities in Babylon, 582–61 BCE',
		url: 'https://doi.org/10.34894/VJZ5Z9',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'van der Spek, R. J., van Leeuwen, B., & van Zanden, J. L.',
			date: '2014',
			title: 'Monthly prices of various commodities in Babylon, -582BC to -61BC',
			publisher: 'DataverseNL',
			url: 'https://doi.org/10.34894/VJZ5Z9',
			retrieved: '2026-12-07'
		}
	},
	'harper-2016': {
		id: 'harper-2016',
		name: 'Harper, Database of Prices, Wages, and Rents for Roman Egypt (DARMC 2016-5)',
		url: 'https://darmc.harvard.edu/news/new-data-available-download',
		license: 'No licence stated; used with the citation it asks for (decided 2026-12-06)',
		ref: {
			type: 'dataset',
			author: 'Harper, K.',
			date: '2016',
			title:
				'Database of prices, wages, and rents for Roman Egypt from the first through seventh centuries AD',
			detail: 'DARMC Scholarly Data Series 2016-5',
			publisher: 'Center for Geographic Analysis, Harvard University',
			url: 'https://darmc.harvard.edu/news/new-data-available-download',
			retrieved: '2026-12-06'
		}
	},
	'pipe-rolls-henry-ii': {
		id: 'pipe-rolls-henry-ii',
		name: 'The Great Rolls of the Pipe of Henry II, 1156–1185 (Hunter; Pipe Roll Society): the Crown’s purchases of wheat',
		url: 'https://archive.org/details/piperollsociety26pipeuoft',
		license: 'Public domain (published 1844–1913)',
		ref: {
			type: 'book',
			author: 'Pipe Roll Society',
			date: '1905',
			title:
				'The Great Rolls of the Pipe for the Third to Thirty-first Years of the Reign of King Henry the Second',
			detail:
				'Publications of the Pipe Roll Society, vols 8–34 (1887–1913), and Hunter’s edition of 1844 for 1156–1157',
			publisher: 'Pipe Roll Society',
			url: 'https://archive.org/details/piperollsociety26pipeuoft',
			retrieved: '2026-12-15'
		}
	},
	'bell-1910': {
		id: 'bell-1910',
		name: 'Bell, Greek Papyri in the British Museum, vol. IV (1910): wheat in Egypt, 699–715',
		url: 'https://archive.org/details/greekpapyriinbri04brituoft',
		license: 'Public domain (1910)',
		ref: {
			type: 'book',
			author: 'Bell, H. I.',
			date: '1910',
			title:
				'Greek Papyri in the British Museum: Catalogue, with Texts, vol. IV: The Aphrodito Papyri',
			detail: 'p. xxxviii',
			publisher: 'British Museum',
			url: 'https://archive.org/details/greekpapyriinbri04brituoft',
			retrieved: '2026-12-24'
		}
	},
	'snell-1982': {
		id: 'snell-1982',
		name: 'Snell, Ledgers and Prices: Early Mesopotamian Merchant Accounts (1982): wheat in Sumer, 2032 BCE',
		url: 'https://babylonian-collection.yale.edu/sites/default/files/files/YNER%208%20Snell%2C%20Ledgers%20and%20Prices%20-%20Early%20Mesopotamian%20Merchant%20Accounts%2C%201982.PDF',
		license:
			'Copyright, free download from Yale’s Babylonian Collection; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Snell, D. C.',
			date: '1982',
			title: 'Ledgers and Prices: Early Mesopotamian Merchant Accounts',
			detail: 'Yale Near Eastern Researches 8, pp. 138, 140',
			publisher: 'Yale University Press',
			url: 'https://babylonian-collection.yale.edu/sites/default/files/files/YNER%208%20Snell%2C%20Ledgers%20and%20Prices%20-%20Early%20Mesopotamian%20Merchant%20Accounts%2C%201982.PDF',
			retrieved: '2026-12-24'
		}
	},
	'ashtor-1976': {
		id: 'ashtor-1976',
		name: 'Ashtor, A Social and Economic History of the Near East in the Middle Ages (1976): wheat prices in Egypt under the caliphs, and the dinar’s worth in silver',
		url: 'https://archive.org/details/socialeconomichi0000asht',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Ashtor, E.',
			date: '1976',
			title: 'A Social and Economic History of the Near East in the Middle Ages',
			detail: 'pp. 84, 93–94, 172–174',
			publisher: 'Collins',
			url: 'https://archive.org/details/socialeconomichi0000asht',
			retrieved: '2026-12-15'
		}
	},
	'naismith-2017': {
		id: 'naismith-2017',
		name: 'Naismith, Medieval European Coinage 8 (2017): the penny’s silver, 840–845',
		url: 'https://www.cambridge.org/9780521260169',
		license: '© Cambridge University Press, 2017; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Naismith, R.',
			date: '2017',
			title: 'Medieval European Coinage 8: Britain and Ireland c. 400–1066',
			detail: 'p. 153',
			publisher: 'Cambridge University Press',
			url: 'https://www.cambridge.org/9780521260169'
		}
	},
	'naismith-2010': bnj(
		'naismith-2010',
		'Naismith, The coinage of Offa revisited (penny weights, c. 765–796)',
		'Naismith, R.',
		'2010',
		'The coinage of Offa revisited',
		'80',
		'76–106',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2010_BNJ_80_4.pdf'
	),
	'lyon-1969': bnj(
		'lyon-1969',
		'Lyon, Denominations and weights of Anglo-Saxon coinage (penny weights, 797–839)',
		'Lyon, S.',
		'1969',
		'Historical problems of Anglo-Saxon coinage (3): Denominations and weights',
		'38',
		'204–222',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1969_BNJ_38_18.pdf'
	),
	'mackay-2015': bnj(
		'mackay-2015',
		'MacKay, The coinage of Burgred of Mercia (penny weights and silver, 852–876)',
		'MacKay, W. A.',
		'2015',
		'The coinage of Burgred of Mercia 852–874',
		'85',
		'101–237',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2015_BNJ_85_3.pdf'
	),
	'mackay-2019': bnj(
		'mackay-2019',
		'MacKay, The London Monogram coinage of Alfred the Great (the heavier penny, c. 880)',
		'MacKay, W. A.',
		'2019',
		'The London Monogram coinage of Alfred the Great and the Danelaw',
		'89',
		'19–60',
		'https://www.britnumsoc.org/images/Annual_BNJ/2019v89/02.pdf'
	),
	'lyon-2006': bnj(
		'lyon-2006',
		'Lyon, Silver weight and minted weight in England (penny weights, c. 990–1135)',
		'Lyon, S.',
		'2006',
		'Silver weight and minted weight in England c. 1000–1320, with a discussion of Domesday terminology, Edwardian farthings, and the origin of English troy',
		'76',
		'227–241',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2006_BNJ_76_9.pdf'
	),
	'lyon-2012': {
		id: 'lyon-2012',
		name: 'Lyon, Minting in Winchester (penny weights, c. 976–1152)',
		url: 'https://www.archaeopress.com/Archaeopress/download/9781803270128',
		license: 'CC BY-NC-ND 4.0; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Lyon, S.',
			date: '2012',
			title: 'Minting in Winchester: an introduction and statistical analysis',
			editor: 'M. Biddle',
			container:
				'The Winchester Mint and Coins and Related Finds from the Excavations of 1961–71 (Winchester Studies 8)',
			pages: '3–55',
			publisher: 'Oxford University Press (facsimile, Archaeopress, 2023)',
			url: 'https://www.archaeopress.com/Archaeopress/download/9781803270128'
		}
	},
	'metcalf-northover-1986': bnj(
		'metcalf-northover-1986',
		'Metcalf and Northover, The alloy of the later Anglo-Saxon coinage (assays, c. 973–1066)',
		'Metcalf, D. M., & Northover, J. P.',
		'1986',
		'Interpreting the alloy of the later Anglo-Saxon coinage',
		'56',
		'35–63',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1986_BNJ_56_5.pdf'
	),
	'metcalf-1992': bnj(
		'metcalf-1992',
		'Metcalf, The Rome (Forum) hoard of 1883 (penny weights and silver, 899–945)',
		'Metcalf, D. M.',
		'1992',
		'The Rome (Forum) hoard of 1883',
		'62',
		'63–96',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1992_BNJ_62_4.pdf'
	),
	'grueber-keary-1893': {
		id: 'grueber-keary-1893',
		name: 'Grueber and Keary, Catalogue of English Coins in the British Museum (penny weights, 946–959)',
		url: 'https://archive.org/details/catalogueofengli02brit',
		license: 'Out of copyright (1893)',
		ref: {
			type: 'book',
			author: 'Grueber, H. A., & Keary, C. F.',
			date: '1893',
			title:
				'A Catalogue of English Coins in the British Museum: Anglo-Saxon Series, vol. II, Wessex and England to the Norman Conquest',
			detail: 'pp. 144–155, 158–162',
			publisher: 'Trustees of the British Museum',
			url: 'https://archive.org/details/catalogueofengli02brit',
			retrieved: '2026-12-25'
		}
	},
	'nightingale-2008': bnj(
		'nightingale-2008',
		'Nightingale, English medieval weight-standards revisited (penny weights, 1053–1158)',
		'Nightingale, P.',
		'2008',
		'English medieval weight-standards revisited',
		'78',
		'177–193',
		'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/2008_BNJ_78_7.pdf'
	),
	'allen-2005': {
		id: 'allen-2005',
		name: 'Allen, The weight standard of the English coinage 1158–1279',
		url: 'https://www.royalnumismaticsociety.org/NC_Offprints/NC165/NC165_16_Allen.pdf',
		license: '© Royal Numismatic Society, free offprint; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Allen, M.',
			date: '2005',
			title: 'The weight standard of the English coinage 1158–1279',
			container: 'Numismatic Chronicle',
			volume: '165',
			pages: '227–233',
			url: 'https://www.royalnumismaticsociety.org/NC_Offprints/NC165/NC165_16_Allen.pdf'
		}
	},
	'round-1895': {
		id: 'round-1895',
		name: 'Round, Feudal England (soldiers’ pay from the Pipe Rolls of the 1160s)',
		url: 'https://archive.org/details/feudalenglandhis00rounuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Round, J. H.',
			date: '1895',
			title: 'Feudal England: Historical studies on the XIth and XIIth centuries',
			publisher: 'Swan Sonnenschein',
			url: 'https://archive.org/details/feudalenglandhis00rounuoft'
		}
	},
	'wailly-1857': {
		id: 'wailly-1857',
		name: 'Wailly, Mémoire sur les variations de la livre tournois (its silver, 1258–1513)',
		url: 'https://archive.org/details/MemoireSurLesVariationsDeLaLivreTournoisDepuisLeRegneDeSaint-louis',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Wailly, N. de',
			date: '1857',
			title:
				'Mémoire sur les variations de la livre tournois depuis le règne de saint Louis jusqu’à l’établissement de la monnaie décimale',
			publisher: 'Imprimerie impériale',
			url: 'https://archive.org/details/MemoireSurLesVariationsDeLaLivreTournoisDepuisLeRegneDeSaint-louis'
		}
	},
	'goitein-1967': {
		id: 'goitein-1967',
		name: 'Goitein, A Mediterranean Society, vol. I (1967): the price of full silver in gold dinars, from the Cairo Geniza',
		url: 'https://archive.org/details/mediterraneansoc0001goit_u3j2',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Goitein, S. D.',
			date: '1967',
			title: 'A Mediterranean Society, vol. I: Economic Foundations',
			detail: 'Appendix D, pp. 370, 377, 380, 387',
			publisher: 'University of California Press',
			url: 'https://archive.org/details/mediterraneansoc0001goit_u3j2',
			retrieved: '2026-12-15'
		}
	},
	'devroey-2015': {
		id: 'devroey-2015',
		name: 'Devroey, Carolingian coinage and markets (the denier’s weight and silver, 675–877)',
		url: 'https://dipot.ulb.ac.be/dspace/bitstream/2013/220435/4/RBN2015.pdf',
		license: 'No licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Devroey, J.-P.',
			date: '2015',
			title: 'Activité monétaire, marchés et politique à l’âge des empereurs carolingiens',
			container: 'Revue belge de numismatique et de sigillographie',
			volume: '161',
			pages: '177–232',
			url: 'https://dipot.ulb.ac.be/dspace/bitstream/2013/220435/4/RBN2015.pdf'
		}
	},
	'blet-lemarquand-2010': {
		id: 'blet-lemarquand-2010',
		name: 'Blet-Lemarquand, Bompaire and Morrisson, “Platine et plomb dans les monnaies d’or mérovingiennes” (2010): Merovingian gold by reign',
		url: 'https://www.persee.fr/doc/numi_0484-8942_2010_num_6_166_2934',
		license: 'Persée, free access; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Blet-Lemarquand, M., Bompaire, M., & Morrisson, C.',
			date: '2010',
			title:
				'Platine et plomb dans les monnaies d’or mérovingiennes : nouvelles perspectives analytiques',
			container: 'Revue numismatique',
			detail: '166, pp. 175–198',
			url: 'https://www.persee.fr/doc/numi_0484-8942_2010_num_6_166_2934'
		}
	},
	'jonson-2014': {
		id: 'jonson-2014',
		name: 'Jonson, A Numismatic History of the Early Islamic Precious Metal Coinage of North Africa and the Iberian Peninsula (2014): the Umayyad dinar’s gold',
		url: 'https://ora.ox.ac.uk/objects/uuid:0106e465-930c-43f4-9174-28ae143c9609',
		license:
			'Oxford University Research Archive, terms of use; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Jonson, T.',
			date: '2014',
			title:
				'A Numismatic History of the Early Islamic Precious Metal Coinage of North Africa and the Iberian Peninsula',
			detail: 'DPhil thesis, University of Oxford, vol. 2, p. 440',
			url: 'https://doi.org/10.5287/ora-447rv5zwe'
		}
	},
	'wong-2025': {
		id: 'wong-2025',
		name: 'Wong, “The ‘internal financing mechanism’ and (hyper)inflation in the wartime Japanese Empire” (2025): Beijing’s and Shanghai’s prices',
		url: 'https://doi.org/10.1017/S0968565025100073',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Wong, T. H.',
			date: '2025',
			title:
				'The ‘internal financing mechanism’ and (hyper)inflation in the wartime Japanese Empire',
			detail: 'Table 6, pp. 69–70',
			container: 'Financial History Review',
			url: 'https://doi.org/10.1017/S0968565025100073'
		}
	},
	'hk-cap250-1950': {
		id: 'hk-cap250-1950',
		name: 'Debtor and Creditor (Occupation Period) Ordinance, Laws of Hong Kong, Cap. 250 (1950 edition): the military yen’s value',
		url: 'https://oelawhk.lib.hku.hk/archive/files/fafffb61d2c4d541d16a0d336ea0fd76.pdf',
		license: 'Official legislation; figures cited as facts',
		ref: {
			type: 'legislation',
			title: 'Debtor and Creditor (Occupation Period) Ordinance',
			date: '1948',
			legal: 'Ordinance No. 24 of 1948; Laws of Hong Kong, 1950 revised edition, Cap. 250',
			detail: 'Schedule, paragraph 3, pp. 50–51',
			container: 'Historical Laws of Hong Kong Online, University of Hong Kong',
			url: 'https://oelawhk.lib.hku.hk/archive/files/fafffb61d2c4d541d16a0d336ea0fd76.pdf'
		}
	},
	'kratoska-1997': {
		id: 'kratoska-1997',
		name: 'Kratoska, The Japanese Occupation of Malaya (1997): Singapore’s prices and the sliding scale',
		url: 'https://archive.org/details/japaneseoccupati0000krat',
		license: '© University of Hawaiʻi Press, 1997; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Kratoska, P. H.',
			date: '1997',
			title: 'The Japanese occupation of Malaya: a social and economic history',
			detail: 'Tables 6.5 (pp. 202–203) and 11.8 (p. 332)',
			publisher: 'University of Hawaiʻi Press',
			container: 'Internet Archive',
			url: 'https://archive.org/details/japaneseoccupati0000krat'
		}
	},
	'santamaria-2000': {
		id: 'santamaria-2000',
		name: 'Santamaría García, prices in Cuba (2000), with Zanetti and García Álvarez’s index',
		url: 'https://e-archivo.uc3m.es/handle/10016/2146',
		license:
			'An article under copyright, open to read in the repository of Universidad Carlos III de Madrid; its figures are cited as facts',
		ref: {
			type: 'article',
			author: 'Santamaría García, A.',
			date: '2000',
			title: 'Precios y salarios reales en Cuba, 1872–1914',
			container: 'Revista de Historia Económica 18 (2)',
			detail:
				'Appendix 2, pp. 374–376: “IP general” for 1872–97, and “IP alimentación” from 1903, from Zanetti and García Álvarez (1976)',
			url: 'https://e-archivo.uc3m.es/handle/10016/2146'
		}
	},
	'meisel-1994': {
		id: 'meisel-1994',
		name: 'Meisel, prices in Colombia’s paper pesos, 1886–1906 (1994), from Pardo',
		url: 'https://publicaciones.asobancaria.com/wp-content/uploads/Libros/8/ENSAYOS%20DE%20HISTORIA%20MONETARIA%20Y%20BANCARIA%20DE%20COLOMBIA%201994.pdf',
		license:
			'A book under copyright, open to read on the publisher’s site; its figures are cited as facts',
		ref: {
			type: 'book',
			author: 'Meisel, A.',
			date: '1994',
			title: 'Inflación y mercados cambiarios durante la Regeneración y la Guerra de los Mil Días',
			detail: 'Appendix 2, p. 185, “Índice de precios 1”, from Pardo (1972)',
			container: 'F. Sánchez (Ed.), Ensayos de historia monetaria y bancaria de Colombia',
			publisher: 'Tercer Mundo, Bogotá',
			url: 'https://publicaciones.asobancaria.com/wp-content/uploads/Libros/8/ENSAYOS%20DE%20HISTORIA%20MONETARIA%20Y%20BANCARIA%20DE%20COLOMBIA%201994.pdf'
		}
	},
	'buscemi-ridolfi-2026': {
		id: 'buscemi-ridolfi-2026',
		name: 'Buscemi and Ridolfi, prices in Venice, 1391–1789, and the silver of its lira (2026)',
		url: 'https://doi.org/10.1093/ereh/heag002',
		license: 'CC BY 4.0 (the article; its supplement states no terms of its own)',
		ref: {
			type: 'article',
			author: 'Buscemi, T. and Ridolfi, L.',
			date: '2026',
			title:
				'The decline of a fully matured economy: Rural and urban real wages in the Republic of Venice, 1390–1790',
			detail: '30(3), 445–471; supplement, Data.xlsx',
			container: 'European Review of Economic History',
			url: 'https://doi.org/10.1093/ereh/heag002'
		}
	},
	'allen-valencia': {
		id: 'allen-valencia',
		name: 'Robert Allen, prices and wages in Valencia, 1392–1812 (workbook, from Hamilton)',
		url: 'https://web.archive.org/web/20120401231149/http://www.nuffield.ox.ac.uk/users/Allen/studer/valencia.xls',
		license: 'No licence stated; its figures are cited as facts',
		ref: {
			type: 'webpage',
			author: 'Allen, R. C.',
			title: 'Prices and Wages in Valencia, 1392–1812',
			detail: 'Sheet “Prices”, section A4, “NEW CPI” in diners',
			container: 'Nuffield College, Oxford (Internet Archive copy, 2012-04-01)',
			url: 'https://web.archive.org/web/20120401231149/http://www.nuffield.ox.ac.uk/users/Allen/studer/valencia.xls',
			retrieved: '2026-12-24'
		}
	},
	'reher-ballesteros-1993': {
		id: 'reher-ballesteros-1993',
		name: 'Reher and Ballesteros, prices in New Castile, 1501–1991 (1993)',
		url: 'https://e-archivo.uc3m.es/handle/10016/1888',
		license:
			'An article under copyright, open to read in the repository of Universidad Carlos III de Madrid; its figures are cited as facts',
		ref: {
			type: 'article',
			author: 'Reher, D. S., & Ballesteros, E.',
			date: '1993',
			title:
				'Precios y salarios en Castilla la Nueva: la construcción de un índice de salarios reales, 1501–1991',
			detail: '11(1), 101–151, Apéndice 1, tabla 1 (pp. 131–134)',
			container: 'Revista de Historia Económica',
			url: 'https://e-archivo.uc3m.es/handle/10016/1888',
			retrieved: '2026-12-24'
		}
	},
	'van-riel-2021': {
		id: 'van-riel-2021',
		name: 'Van Riel, commodity, product and factor prices in the Netherlands, 1800–1913 (Utrecht University)',
		url: 'https://doi.org/10.24416/UU01-DTZOGY',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'van Riel, A.',
			date: '2021',
			title: 'Commodity, product and factor prices in the Netherlands, 1800-1913',
			detail:
				'Consumer price indices.csv, “adaptive manual worker” (appendix table F.9, pp. 708–709)',
			container: 'Utrecht University',
			url: 'https://doi.org/10.24416/UU01-DTZOGY',
			retrieved: '2027-01-01'
		}
	},
	'van-zanden-leeuwen-2018': {
		id: 'van-zanden-leeuwen-2018',
		name: 'Van Zanden and van Leeuwen, Reconstruction National Accounts of Holland, 1500–1800 (Utrecht University)',
		url: 'https://doi.org/10.24416/UU01-NCTC93',
		license: 'CC BY-SA 4.0; a few figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'van Zanden, J. L., & van Leeuwen, B.',
			date: '2018',
			title: 'Reconstruction National Accounts of Holland, 1500-1800',
			detail: 'EstimatesHolland1510-1807.xlsx, sheet “banking”, column B (“is cpi”)',
			container: 'Utrecht University',
			url: 'https://doi.org/10.24416/UU01-NCTC93',
			retrieved: '2027-01-01'
		}
	},
	'maluquer-2013': {
		id: 'maluquer-2013',
		name: 'Maluquer de Motes, a consumer price index for Spain, 1830–2012 (Banco de España, 2013)',
		url: 'https://www.bde.es/wbe/en/publicaciones/analisis-economico-investigacion/historia-economica/inflacion-espana--indice-precios-consumo--18302012.html',
		license:
			'Reproduction allowed for teaching or non-profit purposes with the source cited (“Se permite la reproducción para fines docentes o sin ánimo de lucro, siempre que se cite la fuente”, p. 2); accepted by the user, 2026-12-17',
		ref: {
			type: 'book',
			author: 'Maluquer de Motes, J.',
			date: '2013',
			title: 'La inflación en España. Un índice de precios de consumo, 1830-2012',
			detail: 'Estudios de Historia Económica 64, Cuadros A1.4 (pp. 98–99) and A1.7 (p. 104)',
			container: 'Banco de España',
			url: 'https://www.bde.es/wbe/en/publicaciones/analisis-economico-investigacion/historia-economica/inflacion-espana--indice-precios-consumo--18302012.html'
		}
	},
	'bfs-hsso': {
		id: 'bfs-hsso',
		name: 'Federal Statistical Office, Historical Statistics of Switzerland: wholesale and consumer price indices, 1804–2003',
		url: 'https://www.bfs.admin.ch/bfs/en/home/services/historical-data/tables.assetdetail.222119.html',
		license:
			'OPEN-BY: open use, the source must be named (the Federal Statistical Office’s terms of use)',
		ref: {
			type: 'dataset',
			author: 'Federal Statistical Office (Switzerland)',
			date: '2008',
			retrieved: '2026-12-17',
			title: 'Grosshandels- und Konsumentenpreisindizes 1804–2003',
			detail: 'Table T 5.1.1 (hs-d-05.02.01); consumer prices before 1914 after Föllmi (2001)',
			container: 'Historical Statistics of Switzerland',
			url: 'https://www.bfs.admin.ch/bfs/en/home/services/historical-data/tables.assetdetail.222119.html'
		}
	},
	'boj-1947': {
		id: 'boj-1947',
		name: 'Bank of Japan, wartime financial statistics (1947): prices in Taiwan under Japanese rule, and in occupied China and South-East Asia',
		url: 'https://dl.ndl.go.jp/pid/1454605',
		license: 'Public domain (the National Diet Library’s statement)',
		ref: {
			type: 'book',
			author: 'Bank of Japan, Statistics Bureau',
			date: '1947',
			title: 'Senjichū kin’yū tōkei yōran: Shōwa 12-nen kara Shōwa 20-nen (8-gatsu) made',
			detail: 'Tables 56 and 57, pp. 159–161',
			container: 'National Diet Library Digital Collections',
			url: 'https://dl.ndl.go.jp/pid/1454605'
		}
	},
	'huff-2020': {
		id: 'huff-2020',
		name: 'Huff, World War II and Southeast Asia (2020): the occupation currencies',
		url: 'https://doi.org/10.1017/9781108599405',
		license: '© Cambridge University Press, 2020; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Huff, G.',
			date: '2020',
			title: 'World War II and Southeast Asia: economy and society under Japanese occupation',
			detail: 'p. 88',
			publisher: 'Cambridge University Press',
			url: 'https://doi.org/10.1017/9781108599405'
		}
	},
	'gibbs-1949': {
		id: 'gibbs-1949',
		name: 'Gibbs, in the American Chamber of Commerce Journal (1949): the Ballantyne scale',
		url: 'https://repository.mainlib.upd.edu.ph/omekas/files/original/06a3b5c012c6a953f3f29faca6d00bc745040741.pdf',
		license:
			'In copyright, educational use permitted (the repository’s statement); figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Gibbs, F. J.',
			date: '1949',
			title: 'Claims arising from Japanese seizure of American property in the Philippines',
			container: 'American Chamber of Commerce Journal',
			detail: '25 (10), p. 431',
			url: 'https://repository.mainlib.upd.edu.ph/omekas/files/original/06a3b5c012c6a953f3f29faca6d00bc745040741.pdf'
		}
	},
	'bps-1945': {
		id: 'bps-1945',
		name: 'Bulletin of Philippine Statistics (1945): Manila’s cost of living, 1935–1945',
		url: 'https://seadelt.net/Asset/Source/Document_ID-424_No-01.pdf',
		license: 'A Philippine government publication; figures cited as facts',
		ref: {
			type: 'article',
			author: 'Bureau of the Census and Statistics',
			date: '1945',
			title:
				'Index numbers of the cost of living of wage earners and low-salaried workers and the purchasing power of a peso in Manila: 1935–1945',
			container: 'Bulletin of Philippine Statistics',
			detail: 'vol. I, no. 1, Table A, p. 9',
			url: 'https://seadelt.net/Asset/Source/Document_ID-424_No-01.pdf'
		}
	},
	'mccusker-1992': {
		id: 'mccusker-1992',
		name: 'McCusker, How Much Is That in Real Money? (1992): a price index for the United States',
		url: 'https://www.americanantiquarian.org/proceedings/44517778.pdf',
		license: '© American Antiquarian Society, 1992; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'McCusker, J. J.',
			date: '1992',
			title:
				'How much is that in real money? A historical price index for use as a deflator of money values in the economy of the United States',
			container: 'Proceedings of the American Antiquarian Society',
			detail: '101 (2), Table A-2, pp. 323–325',
			url: 'https://www.americanantiquarian.org/proceedings/44517778.pdf'
		}
	},
	'mccusker-1978': {
		id: 'mccusker-1978',
		name: 'McCusker, Money and Exchange in Europe and America, 1600–1775 (1978): the West Indies’ rates of exchange on London',
		url: 'https://archive.org/details/moneyexchangeine0000mccu',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'McCusker, J. J.',
			date: '1978',
			title: 'Money and Exchange in Europe and America, 1600–1775: A Handbook',
			detail: 'University of North Carolina Press, chapter 4, Tables 4.1–4.7, pp. 239–279',
			url: 'https://archive.org/details/moneyexchangeine0000mccu'
		}
	},
	'shortt-1925': {
		id: 'shortt-1925',
		name: 'Shortt, Documents relating to Canadian Currency during the French Period (1925): the livre of New France',
		url: 'https://archive.org/details/trent_0199900041989_1',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Shortt, A.',
			date: '1925',
			title:
				'Documents relating to Canadian Currency, Exchange and Finance during the French Period',
			detail: 'vol. 1, pp. 5, 399',
			publisher: 'F. A. Acland, Ottawa',
			container: 'Internet Archive',
			url: 'https://archive.org/details/trent_0199900041989_1'
		}
	},
	'deyell-1990': {
		id: 'deyell-1990',
		name: 'Deyell, Living Without Silver (1990): the silver of early medieval North India’s coins',
		url: 'https://archive.org/details/livingwithoutsil0000deye',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Deyell, J. S.',
			date: '1990',
			title: 'Living Without Silver: The Monetary History of Early Medieval North India',
			detail: 'Oxford University Press, pp. 26–54, 114–122, 163–215',
			url: 'https://archive.org/details/livingwithoutsil0000deye'
		}
	},
	'olsen-1910': {
		id: 'olsen-1910',
		name: 'Ólsen, Um silfurverð og vaðmálsverð (1910): silver and homespun in Iceland’s laws',
		url: 'https://archive.org/details/skrnirnt84islauoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Ólsen, B. M.',
			date: '1910',
			title: 'Um silfurverð og vaðmálsverð, sérstaklega á landnámsöld Íslands',
			detail: 'Skírnir 84, pp. 1–18',
			url: 'https://archive.org/details/skrnirnt84islauoft'
		}
	},
	'icelandic-charters': {
		id: 'icelandic-charters',
		name: 'Diplomatarium Islandicum: silver and homespun in contracts of 1474–80',
		url: 'https://archive.org/details/Islenzktfornbref000197700v5JonReyk',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Hið íslenzka bókmentafélag',
			date: '1899',
			title: 'Diplomatarium Islandicum (Íslenzkt fornbréfasafn)',
			detail: 'vols V, VI and VIII',
			url: 'https://archive.org/details/Islenzktfornbref000197700v5JonReyk'
		}
	},
	'mal-og-vog': {
		id: 'mal-og-vog',
		name: 'National Archives of Iceland, Mál og vog: the hundred of 120 ells in dollars, 1700–1785',
		url: 'https://heimildir.is/wp-content/uploads/MalVog.pdf',
		license: 'Facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Þjóðskjalasafn Íslands',
			date: '2022',
			title: 'Mál og vog',
			detail: 'pp. 27–28, 37',
			url: 'https://heimildir.is/wp-content/uploads/MalVog.pdf'
		}
	},
	'carlos-lewis-2008': {
		id: 'carlos-lewis-2008',
		name: 'Carlos and Lewis, The Economic History of the Fur Trade: beaver skins in London, 1713–1763',
		url: 'https://eh.net/encyclopedia/the-economic-history-of-the-fur-trade-1670-to-1870/',
		license: 'Facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Carlos, A. and Lewis, F.',
			date: '2008',
			title: 'The Economic History of the Fur Trade: 1670 to 1870',
			detail: 'EH.Net Encyclopedia, table 1, from the Hudson’s Bay Company’s accounts',
			url: 'https://eh.net/encyclopedia/the-economic-history-of-the-fur-trade-1670-to-1870/'
		}
	},
	'sessional-papers-1890': {
		id: 'sessional-papers-1890',
		name: 'Canada, Sessional Papers 1890, no. 12: Made Beaver in dollars at Heart Lake, 1889',
		url: 'https://publications.gc.ca/collections/collection_2021/parl/x12-3/X12-3-10-1890-eng.pdf',
		license: 'Facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Canada, Department of Indian Affairs',
			date: '1890',
			title: 'Sessional Papers, no. 12',
			detail: 'Saddle Lake agency, 30 June 1889',
			url: 'https://publications.gc.ca/collections/collection_2021/parl/x12-3/X12-3-10-1890-eng.pdf'
		}
	},
	'hmpps-capsules': {
		id: 'hmpps-capsules',
		name: 'HM Prison and Probation Service, prices of the prison shop (vape capsules, 2017–2026), with letters to Inside Time for 2018 and 2024',
		url: 'https://www.gov.uk/government/publications/items-prisoners-can-buy-in-prison-national-product-list',
		license:
			'Crown copyright, Open Government Licence v3.0; © Inside Time: figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'HM Prison and Probation Service',
			title: 'Items prisoners can buy in prison: national product list',
			container: 'GOV.UK',
			url: 'https://www.gov.uk/government/publications/items-prisoners-can-buy-in-prison-national-product-list',
			retrieved: '2027-01-01'
		}
	},
	'us-prison-accounts': {
		id: 'us-prison-accounts',
		name: 'Accounts by prisoners of US federal prisons (mackerel pouches and stamps, 2004–2025)',
		url: 'https://prisonjournalismproject.org/2022/01/21/prison-currency/',
		license:
			'© their authors; the Prison Journalism Project’s is CC BY-ND 4.0: figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Prison Journalism Project',
			title: 'Prison currency, with other prisoners’ accounts named at each value',
			container: 'Prison Journalism Project',
			url: 'https://prisonjournalismproject.org/2022/01/21/prison-currency/',
			retrieved: '2027-01-01'
		}
	},
	'us-prison-cigarettes': {
		id: 'us-prison-cigarettes',
		name: 'Studies of San Quentin (1966–68) and Southern Michigan (1976–77): cigarettes as money in prison',
		url: 'https://archive.org/details/chicanoprisoners0000davi',
		license:
			'Single figures and short quotations from books in copyright, read in previews on archive.org',
		ref: {
			type: 'book',
			author: 'Davidson, R. T.',
			date: '1974',
			title: 'Chicano Prisoners: The Key to San Quentin, with Kalinich (1980) named at its value',
			publisher: 'Holt, Rinehart and Winston',
			url: 'https://archive.org/details/chicanoprisoners0000davi',
			retrieved: '2027-01-02'
		}
	},
	'varella-carandiru': {
		id: 'varella-carandiru',
		name: 'Varella, Estação Carandiru: what a pack of cigarettes was worth inside the prison, 1990s',
		url: 'https://archive.org/details/estacaocarandiru00vare',
		license:
			'Single figures and short quotations from a book in copyright, read in previews on archive.org',
		ref: {
			type: 'book',
			author: 'Varella, D.',
			date: '1999',
			title: 'Estação Carandiru',
			publisher: 'Companhia das Letras',
			url: 'https://archive.org/details/estacaocarandiru00vare',
			retrieved: '2027-01-02'
		}
	},
	'lopes-prison-money': {
		id: 'lopes-prison-money',
		name: 'Lopes, money in five Portuguese prisons: what an ounce of tobacco counted for, 2023',
		url: 'https://doi.org/10.3989/arbor.2025.813.2893',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Lopes, D. S.',
			date: '2025',
			title: 'Behind bars: stories, old and new, of money in prison',
			container: 'Arbor',
			volume: '201(813)',
			url: 'https://doi.org/10.3989/arbor.2025.813.2893',
			retrieved: '2027-01-02'
		}
	},
	'hilton-truck': {
		id: 'hilton-truck',
		name: 'Hilton, The Truck System: what truck tickets sold for in cash, 1829 and 1869',
		url: 'https://archive.org/details/trucksysteminclu0000geor',
		license:
			'Single figures and short quotations from a book in copyright, read in previews on archive.org',
		ref: {
			type: 'book',
			author: 'Hilton, G. W.',
			date: '1960',
			title: 'The Truck System, including a History of the British Truck Acts, 1465–1960',
			publisher: 'W. Heffer',
			url: 'https://archive.org/details/trucksysteminclu0000geor',
			retrieved: '2027-01-02'
		}
	},
	'us-coal-scrip': {
		id: 'us-coal-scrip',
		name: 'Reports on US company scrip: what it sold for in cash, 1890, about 1908, 1912, 1922 and 1934',
		url: 'https://archive.org/details/sim_monthly-labor-review_1935-07_41_1',
		license:
			'Public domain: works of the US government of 1911, 1916, 1935 and 1936, and a letter of 1890',
		ref: {
			type: 'article',
			author: 'United States Bureau of Labor Statistics',
			date: '1935-07',
			title: 'Company Stores and the Scrip System, with the other sources named at their values',
			container: 'Monthly Labor Review',
			volume: '41(1)',
			pages: '45–53',
			url: 'https://archive.org/details/sim_monthly-labor-review_1935-07_41_1',
			retrieved: '2027-01-01'
		}
	},
	'lodz-ghetto-books': {
		id: 'lodz-ghetto-books',
		name: 'The Łódź ghetto’s Chronicle and Trunk’s history: ghetto marks to the Reichsmark, 1940 and 1942',
		url: 'https://archive.org/details/chronicleofdghet0000unse',
		license:
			'Single figures and short quotations from books in copyright, read in copies borrowed on archive.org',
		ref: {
			type: 'book',
			author: 'Dobroszycki, L. (ed.)',
			date: '1984',
			title:
				'The Chronicle of the Łódź Ghetto, 1941–1944, with the other sources named at their values',
			publisher: 'Yale University Press',
			url: 'https://archive.org/details/chronicleofdghet0000unse',
			retrieved: '2027-01-01'
		}
	},
	'podmore-1907': {
		id: 'podmore-1907',
		name: 'Podmore, Robert Owen (1907): what the labour exchange took for its notes, 1832',
		url: 'https://archive.org/details/robertowenbiogra02podm',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Podmore, F.',
			date: '1907',
			title: 'Robert Owen: A Biography',
			detail: 'vol. 2, p. 408',
			url: 'https://archive.org/details/robertowenbiogra02podm'
		}
	},
	'kalinski-dwilewicz': {
		id: 'kalinski-dwilewicz',
		name: 'Kaliński and Dwilewicz, The Transferable Rouble: its gold content and rates',
		url: 'https://doi.org/10.5771/9783845254227_169',
		license: 'Facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Kaliński, J. and Dwilewicz, Ł.',
			date: '2014',
			title: 'The Transferable Rouble and ‘Socialist Integration’: What Kind of Relationship?',
			detail: 'pp. 175–177',
			url: 'https://doi.org/10.5771/9783845254227_169'
		}
	},
	'icelandic-charters-1496': {
		id: 'icelandic-charters-1496',
		name: 'Diplomatarium Islandicum: homespun in silver and daler, 1496–1571',
		url: 'https://archive.org/details/diplomatariumisl07kaupuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Hið íslenzka bókmentafélag',
			date: '1903',
			title: 'Diplomatarium Islandicum (Íslenzkt fornbréfasafn)',
			detail: 'vols VII, X, XI, XIII and XIV',
			url: 'https://archive.org/details/diplomatariumisl07kaupuoft'
		}
	},
	'lovsamling-island': {
		id: 'lovsamling-island',
		name: 'Lovsamling for Island: homespun in specie dollars, 1782',
		url: 'https://archive.org/details/LovsamlingforIsl000195669v4IslaReyk',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Stephensen, O. and Sigurðsson, J. (eds)',
			date: '1854',
			title: 'Lovsamling for Island',
			detail: 'vol. IV, p. 668',
			url: 'https://archive.org/details/LovsamlingforIsl000195669v4IslaReyk'
		}
	},
	// R-140
	'jackson-1809': {
		id: 'jackson-1809',
		name: 'Jackson, An Account of the Empire of Marocco (1809): the mithqal in dollars',
		url: 'https://archive.org/details/accountofempireo00jack',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Jackson, J. G.',
			date: '1809',
			title: 'An Account of the Empire of Marocco',
			detail: 'p. 247; with Meakin, B. (1901), The Land of the Moors, p. 193',
			url: 'https://archive.org/details/accountofempireo00jack'
		}
	},
	// R-155, R-024
	'rennell-1948': {
		id: 'rennell-1948',
		name: 'Rennell of Rodd, British Military Administration in Africa (1948): the military lira of Tripolitania',
		url: 'https://archive.org/details/brit-mil-admin-africa',
		license: 'Public domain (Crown copyright, published 1948, expired)',
		ref: {
			type: 'book',
			author: 'Rennell of Rodd, Lord',
			date: '1948',
			title:
				'British Military Administration of Occupied Territories in Africa during the Years 1941–1947',
			detail: 'pp. 275, 282 and 375',
			publisher: 'HMSO',
			url: 'https://archive.org/details/brit-mil-admin-africa'
		}
	},
	'symes-biafra': {
		id: 'symes-biafra',
		name: 'Symes, The Bank Notes of Biafra (1997): the Biafran pound after the war',
		url: 'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/biafra.htm',
		license: '© Peter Symes; one figure cited as a fact, with short quotes',
		ref: {
			type: 'article',
			author: 'Symes, P.',
			date: '1997',
			title: 'The Bank Notes of Biafra',
			container: 'International Bank Note Society Journal 36(4), updated edition',
			url: 'https://web.archive.org/web/2024/http://www.pjsymes.com.au/articles/biafra.htm'
		}
	},
	'wb-congo-1964': {
		id: 'wb-congo-1964',
		name: 'World Bank, The Economy of the Republic of Congo (1964): the Katangese franc’s official rate',
		url: 'https://documents1.worldbank.org/curated/en/867701468028818383/pdf/multi0page.pdf',
		license: '© World Bank; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'International Bank for Reconstruction and Development',
			date: '1964',
			title: 'The Economy of the Republic of Congo (Léopoldville)',
			detail: 'report AF-23a, vol. 2, “Currency Equivalents”',
			url: 'https://documents1.worldbank.org/curated/en/867701468028818383/pdf/multi0page.pdf'
		}
	},
	'gazetteer-cutch-1880': {
		id: 'gazetteer-cutch-1880',
		name: 'Gazetteer of the Bombay Presidency, vol. V (1880): the Kutch kori in rupees',
		url: 'https://archive.org/details/in.ernet.dli.2015.546999',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Campbell, J. M. (ed.)',
			date: '1880',
			title: 'Gazetteer of the Bombay Presidency, vol. V: Cutch, Pálanpur, and Mahi Kántha',
			detail: 'p. 111, note 1',
			url: 'https://archive.org/details/in.ernet.dli.2015.546999'
		}
	},
	'gosbank-usd': {
		id: 'gosbank-usd',
		name: 'Bank of Russia, the State Bank of the USSR’s rates for the US dollar, 1924–92',
		url: 'https://web.archive.org/web/20130203063808/http://www.cbr.ru/currency_base/OldDataFiles/USD.xls',
		license: 'No terms found; figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'Bank of Russia',
			date: '2013',
			title: 'USD.xls, rates of the State Bank of the USSR',
			detail: 'in force on the first of each month',
			url: 'https://web.archive.org/web/20130203063808/http://www.cbr.ru/currency_base/OldDataFiles/USD.xls'
		}
	},
	'frus-china-1944': {
		id: 'frus-china-1944',
		name: 'Foreign Relations of the United States, 1943–46: yuan to the dollar on the open markets of Chungking and Shanghai',
		url: 'https://history.state.gov/historicaldocuments/frus1944v06/d683',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'book',
			author: 'US Department of State',
			date: '1967',
			title: 'Foreign Relations of the United States, 1944, vol. VI, China',
			detail:
				'document 683; 1943, vol. III, document 939; 1944, vol. V, documents 1042 and 1045; 1945, vol. VII, documents 561 and 873; 1946, vol. X, documents 686 and 722',
			url: 'https://history.state.gov/historicaldocuments/frus1944v06/d683'
		}
	},
	'sakharet-1957': {
		id: 'sakharet-1957',
		name: 'Sakharet, Thailand’s Balance of Payments (1957): baht to the dollar on the open market',
		url: 'https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download',
		license: 'In copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Sakharet, C.',
			date: '1957',
			title: 'Thailand’s Balance of Payments and its Effect on the External Value of her Money',
			container: 'University of Ottawa, thesis',
			detail: 'pp. 53 and 77',
			url: 'https://ruor.uottawa.ca/bitstreams/c8c5e780-acb9-4a8e-8d32-a3d96d1bd1c4/download'
		}
	},
	'tarling-1987': {
		id: 'tarling-1987',
		name: 'Tarling, British and Siamese rice, 1945–7 (1987): the tical after the war',
		url: 'https://thesiamsociety.org/wp-content/uploads/1987/03/JSS_075_0i_Tarling_AnAttemptToFlyBritishAndSiameseRice.pdf',
		license: 'In copyright, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Tarling, N.',
			date: '1987',
			title:
				'‘An Attempt to Fly in the Face of the Ordinary Laws of Supply and Demand’: the British and Siamese Rice 1945–7',
			container: 'Journal of the Siam Society',
			volume: '75',
			pages: '152',
			url: 'https://thesiamsociety.org/wp-content/uploads/1987/03/JSS_075_0i_Tarling_AnAttemptToFlyBritishAndSiameseRice.pdf'
		}
	},
	'ziemke-1975': {
		id: 'ziemke-1975',
		name: 'Ziemke, The U.S. Army in the Occupation of Germany (1975): the black-market mark',
		url: 'https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/occ-gy/ch18.htm',
		license: 'Public domain (US government)',
		ref: {
			type: 'book',
			author: 'Ziemke, E. F.',
			date: '1975',
			title: 'The U.S. Army in the Occupation of Germany, 1944–1946',
			detail: 'p. 336',
			publisher: 'Center of Military History, United States Army',
			url: 'https://webdoc.sub.gwdg.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/occ-gy/ch18.htm'
		}
	},
	'time-1945-franc': {
		id: 'time-1945-franc',
		name: 'Time (1945): the franc in Paris',
		url: 'https://content.time.com/time/magazine/article/0,9171,855227,00.html',
		license: 'In copyright, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Time',
			date: '1945-09-03',
			title: 'France: Bonus',
			container: 'Time',
			url: 'https://content.time.com/time/magazine/article/0,9171,855227,00.html'
		}
	},
	'bis-ar-notes-1944': {
		id: 'bis-ar-notes-1944',
		name: 'BIS, Fourteenth Annual Report (1944): bank-notes in Switzerland',
		url: 'https://www.bis.org/publications/annual-report-1944.pdf',
		license: 'BIS terms: free reuse with source cited',
		ref: {
			type: 'report',
			author: 'Bank for International Settlements',
			date: '1944',
			title: 'Fourteenth Annual Report',
			detail: 'p. 44, graph',
			url: 'https://www.bis.org/publications/annual-report-1944.pdf'
		}
	},
	'southard-1946': {
		id: 'southard-1946',
		name: 'European currencies 1943–46 (Southard, 1946): Rome’s black market',
		url: 'https://ies.princeton.edu/pdf/E7.pdf',
		license: 'In copyright, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Southard, F. A.',
			date: '1946',
			title: 'Some European Currency and Exchange Experiences: 1943–1946',
			container: 'Essays in International Finance 7, Princeton University',
			detail: 'p. 4',
			url: 'https://ies.princeton.edu/pdf/E7.pdf'
		}
	},
	'gatt-w7-16': {
		id: 'gatt-w7-16',
		name: 'GATT paper W.7/16 (1952): Indonesia’s exchange certificates',
		url: 'https://www.wto.org/gatt_docs/English/SULPDF/91850240.pdf',
		license: 'In copyright, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'General Agreement on Tariffs and Trade',
			date: '1952-10-11',
			title: 'W.7/16 (Indonesia)',
			container: 'GATT documents',
			url: 'https://www.wto.org/gatt_docs/English/SULPDF/91850240.pdf'
		}
	},
	'imf-kabul-bazaar': {
		id: 'imf-kabul-bazaar',
		name: 'IMF, Annual Reports on Exchange Arrangements and Exchange Restrictions 1986–1993: the afghani in Kabul’s bazaar and at its commercial banks',
		url: 'https://www.imf.org/en/Publications/Annual-Report-on-Exchange-Arrangements-and-Exchange-Restrictions',
		license: 'IMF publications; figures cited',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1986',
			title: 'Annual report on exchange arrangements and exchange restrictions',
			detail: '1986 to 1993, “Afghanistan”',
			url: 'https://www.imf.org/en/Publications/Annual-Report-on-Exchange-Arrangements-and-Exchange-Restrictions'
		}
	},
	'maletta-2002': {
		id: 'maletta-2002',
		name: 'Maletta (2002), Wages of War, Wages of Peace (FAO), table 7: afghanis per dollar in Kabul, by month, 1996–2001',
		url: 'https://ageconsearch.umn.edu/record/289100/files/a-ae033t.pdf',
		license: 'FAO discussion paper; figures cited with attribution',
		ref: {
			type: 'report',
			author: 'Maletta, Hector',
			date: '2002',
			title:
				'Wages of war, wages of peace: Food prices and unskilled labour pay in Afghanistan, 1996–2002',
			detail: 'table 7, pp. 24–25',
			url: 'https://ageconsearch.umn.edu/record/289100/files/a-ae033t.pdf'
		}
	},
	'cbl-ar-2025': {
		id: 'cbl-ar-2025',
		name: 'Central Bank of Liberia, Annual Report 2025, table 14: the Liberian dollar’s average in 2025',
		url: 'https://cbl.org.lr/sites/default/files/documents/CENTRAL%20BANK%20OF%20LIBERIA%20ANNUAL%20REPORT%202025.pdf',
		license: 'Central Bank of Liberia publication; figure cited',
		ref: {
			type: 'report',
			author: 'Central Bank of Liberia',
			date: '2026',
			title: 'Annual report 2025',
			detail: 'table 14, p. 49',
			url: 'https://cbl.org.lr/sites/default/files/documents/CENTRAL%20BANK%20OF%20LIBERIA%20ANNUAL%20REPORT%202025.pdf'
		}
	},
	'cia-factbook-1995': {
		id: 'cia-factbook-1995',
		name: 'CIA World Factbook 1995 and 1999 (Afghanistan’s free market rates)',
		url: 'https://www.gutenberg.org/ebooks/571',
		license: 'Public domain (US Government work)',
		ref: {
			type: 'book',
			author: 'Central Intelligence Agency',
			date: '1995',
			title: 'The World Factbook 1995',
			detail: '“Afghanistan”, exchange rates; also the 1999 edition',
			url: 'https://www.gutenberg.org/ebooks/571'
		}
	},
	'cia-factbook-1991': {
		id: 'cia-factbook-1991',
		name: 'CIA World Factbook 1991 (Egypt’s exchange rates)',
		url: 'https://www.gutenberg.org/ebooks/25',
		license: 'Public domain (US Government work)',
		ref: {
			type: 'book',
			author: 'Central Intelligence Agency',
			date: '1991',
			title: 'The World Factbook 1991',
			detail: '“Egypt”, exchange rates',
			url: 'https://www.gutenberg.org/ebooks/25'
		}
	},
	'cbn-afem': {
		id: 'cbn-afem',
		name: 'Central Bank of Nigeria: the naira on the Autonomous Foreign Exchange Market',
		url: 'https://www.cbn.gov.ng/out/2010/publications/statisticalbulletins/2009/PartD/PartD.html',
		license: 'No terms stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Central Bank of Nigeria',
			date: '2010',
			title: 'Statistical Bulletin 2009',
			detail: 'table D.3.2',
			url: 'https://www.cbn.gov.ng/out/2010/publications/statisticalbulletins/2009/PartD/TableD.3.2.xls'
		}
	},
	'us-treasury-rates': {
		id: 'us-treasury-rates',
		name: 'US Treasury Reporting Rates of Exchange, 1985, 1990 and 1991',
		url: 'https://www.govinfo.gov/app/details/GOVPUB-T63_100-7eddaf4273a66e80b5be6d4909795a8e',
		license: 'Public domain (US Government work)',
		ref: {
			type: 'report',
			author: 'US Department of the Treasury, Financial Management Service',
			date: '1991',
			title: 'Treasury Reporting Rates of Exchange',
			detail: 'quarterly lists and amendments of 1985, 1990 and 1991',
			url: 'https://www.govinfo.gov/app/details/GOVPUB-T63_100-7eddaf4273a66e80b5be6d4909795a8e'
		}
	},
	'martner-1962': {
		id: 'martner-1962',
		name: 'Martner (1962): Bolivia’s free-market dollar by the month, 1953–1956',
		url: 'https://www.eltrimestreeconomico.com.mx/index.php/te/article/view/2920',
		license: 'In copyright (El Trimestre Económico); figures cited as facts',
		ref: {
			type: 'article',
			author: 'Martner, G.',
			date: '1962',
			title: 'Un análisis estructural de la inflación en Bolivia',
			container: 'El Trimestre Económico 29 (116)',
			detail: 'table 9, p. 612, from the Banco Central de Bolivia',
			url: 'https://www.eltrimestreeconomico.com.mx/index.php/te/article/view/2920'
		}
	},
	'irwin-korea-2025': {
		id: 'irwin-korea-2025',
		name: 'Irwin (2025): bids for dollars in South Korea, 1954',
		url: 'https://kdijep.org/v.47/2/1/From+Hermit+Kingdom+to+Miracle+on+the+Han:+Sources+of+Policy+Change+in+Korea%E2%80%99s+Trade+Transformation',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Irwin, D.',
			date: '2025',
			title:
				'From Hermit Kingdom to Miracle on the Han: Sources of Policy Change in Korea’s Trade Transformation',
			container: 'KDI Journal of Economic Policy 47 (2)',
			url: 'https://kdijep.org/v.47/2/1/From+Hermit+Kingdom+to+Miracle+on+the+Han:+Sources+of+Policy+Change+in+Korea%E2%80%99s+Trade+Transformation'
		}
	},
	'banguat-tc': {
		id: 'banguat-tc',
		name: 'Banco de Guatemala: the quetzal’s yearly exchange rates',
		url: 'https://banguat.gob.gt/sites/default/files/banguat/pim/pim02.htm',
		license: 'No terms stated; figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'Banco de Guatemala',
			date: '2026',
			title: 'Tipo de cambio, años 1980–2025',
			retrieved: '2026-12-31',
			url: 'https://banguat.gob.gt/sites/default/files/banguat/pim/pim02.htm'
		}
	},
	'oenb-ws13-2007': {
		id: 'oenb-ws13-2007',
		name: 'The dinar’s exchange rates 1945–1990 (Stojanović, 2008)',
		url: 'https://web.archive.org/web/20251108220411/https://www.oenb.at/dam/jcr:dceeca43-b473-407e-8586-d81a3ae554cd/stojanovic_tcm16-80905.pdf',
		license: 'In copyright, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Stojanović, B.',
			date: '2008',
			title:
				'Exchange Rate Regimes of the Dinar 1945–1990: An Assessment of Appropriateness and Efficiency',
			container: 'Workshops: Proceedings of OeNB Workshops 13, Oesterreichische Nationalbank',
			detail: 'pp. 203, 205 and 206',
			url: 'https://web.archive.org/web/20251108220411/https://www.oenb.at/dam/jcr:dceeca43-b473-407e-8586-d81a3ae554cd/stojanovic_tcm16-80905.pdf'
		}
	},
	'bsi-dinar-history': {
		id: 'bsi-dinar-history',
		name: 'Bank of Slovenia: history of exchange rates 1945–1998',
		url: 'https://www.bsi.si/sl/statistika/devizni-tecaji/zgodovina-deviznih-tecajev-1945-1998',
		license: 'Reuse with the source named and the data unchanged; averages derived here are marked',
		ref: {
			type: 'webpage',
			author: 'Banka Slovenije',
			title: 'Zgodovina deviznih tečajev 1945–1998',
			container: 'Banka Slovenije',
			detail: '§5',
			url: 'https://www.bsi.si/sl/statistika/devizni-tecaji/zgodovina-deviznih-tecajev-1945-1998'
		}
	},
	'imes-2018-e-17': {
		id: 'imes-2018-e-17',
		name: 'Black-market prices in wartime Japan (Bank of Japan, 2018): five foods, 1943–46',
		url: 'https://www.imes.boj.or.jp/research/papers/english/18-E-17.pdf',
		license:
			'In copyright, free to read on the Bank of Japan’s site; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Shizume, M.',
			date: '2018',
			title:
				'Black Market Prices during World War II in Japan: An Estimate Using the Hedonic Approach',
			container: 'Bank of Japan, IMES Discussion Paper 2018-E-17',
			detail: 'table 4, p. 18',
			url: 'https://www.imes.boj.or.jp/research/papers/english/18-E-17.pdf'
		}
	},
	'kutch-arya-samaj-1945': {
		id: 'kutch-arya-samaj-1945',
		name: 'Kutch Pradesh Arya Samaj, accounts for 1942–45: rupees turned into koris at the market rate',
		url: 'https://archive.org/details/ktdj016',
		license: 'Rights not stated; two figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Kutch Pradesh Arya Samaj',
			date: '1946',
			title:
				'Three-year accounts of the office at Mundra, in the papers of the Kutch Kadva Patidar Sanatani Samaj',
			detail: 'document set 5, accounts pp. 8 and 10 (in Gujarati)',
			url: 'https://archive.org/details/ktdj016'
		}
	},
	'gazetteer-kutch-1971': {
		id: 'gazetteer-kutch-1971',
		name: 'Gujarat State Gazetteers, Kutch District (1971): the withdrawal of the kori',
		url: 'https://archive.org/details/dli.ministry.13697',
		license: 'Copyright Government of Gujarat; facts and short quotes cited',
		ref: {
			type: 'book',
			author: 'Government of Gujarat',
			date: '1971',
			title: 'Gujarat State Gazetteers: Kutch District',
			detail: 'p. 288',
			url: 'https://archive.org/details/dli.ministry.13697/page/n306'
		}
	},
	'cutch-administration-1909': {
		id: 'cutch-administration-1909',
		name: 'Cutch State, administration reports (1909–18): koris for bills on Bombay',
		url: 'https://archive.org/details/india.history.resource.108971',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Cutch State',
			date: '1910',
			title: 'Report on the Administration of the Cutch State, 1909–1910 to 1917–1918',
			detail: 'the paragraph on the exchange or hundi rates in each report',
			url: 'https://archive.org/details/india.history.resource.108971'
		}
	},
	'bertsch-1996': {
		id: 'bertsch-1996',
		name: 'Bertsch, A Survey of Tibetan Paper Currency (1996): srang to the Mexican silver dollar in 1947',
		url: 'https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/bot/pdf/bot_1996_03_01.pdf',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Bertsch, W.',
			date: '1996',
			title: 'A Survey of Tibetan Paper Currency (1912–1959)',
			container: 'Bulletin of Tibetology',
			detail: '1996, no. 3, p. 12',
			url: 'https://d1i1jdw69xsqx0.cloudfront.net/digitalhimalaya/collections/journals/bot/pdf/bot_1996_03_01.pdf'
		}
	},
	'cutch-administration-1903': {
		id: 'cutch-administration-1903',
		name: 'Cutch State, administration reports (1903–08): koris for bills on Bombay',
		url: 'https://archive.org/details/india.history.resource.108970',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Cutch State',
			date: '1903',
			title: 'Report on the Administration of the Cutch State, 1902–1903 to 1907–1908',
			detail: 'the paragraph on the exchange or hundi rates in each report',
			url: 'https://archive.org/details/india.history.resource.108970'
		}
	},
	'travancore-manual-1906': {
		id: 'travancore-manual-1906',
		name: 'Nagam Aiya, The Travancore State Manual (1906): the state’s rate for the British rupee',
		url: 'https://archive.org/details/india.history.resource.117312',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Nagam Aiya, V.',
			date: '1906',
			title: 'The Travancore State Manual',
			detail: 'vol. III, p. 540',
			url: 'https://archive.org/details/india.history.resource.117312'
		}
	},
	'noback-1858-lire': {
		id: 'noback-1858-lire',
		name: 'Noback, Münz-, Maass- und Gewichtsbuch (1858): the liras of Parma and Modena',
		url: 'https://archive.org/details/10291470bsb',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Noback, C. and Noback, F.',
			date: '1858',
			title: 'Münz-, Maass- und Gewichtsbuch',
			detail: 'pp. 489 and 573',
			url: 'https://archive.org/details/10291470bsb'
		}
	},
	'hnb-money-croatia': {
		id: 'hnb-money-croatia',
		name: 'Kolar-Dimitrijević, The History of Money in Croatia (2018): four krone to the dinar',
		url: 'https://hnb.hr/documents/20182/121504/The-History-of-Money-in-Croatia.pdf',
		license: 'No terms found; figures cited as facts, with short quotes (Croatian National Bank)',
		ref: {
			type: 'book',
			author: 'Kolar-Dimitrijević, M.',
			date: '2018',
			title: 'The History of Money in Croatia, 1527–1941',
			detail: 'p. 155',
			publisher: 'Croatian National Bank',
			url: 'https://hnb.hr/documents/20182/121504/The-History-of-Money-in-Croatia.pdf'
		}
	},
	// R-024, 2026-12-24
	'prb-fx': {
		id: 'prb-fx',
		name: 'Transnistrian Republican Bank, average rates of exchange',
		url: 'https://www.cbpmr.net/content.php?id=75',
		license:
			'© Transnistrian Republican Bank, no terms stated for the figures; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Transnistrian Republican Bank',
			title: 'Средние номинальные курсы иностранных валют',
			detail: 'with its bulletin (Вестник) for 1994 and 1999–2003',
			url: 'https://www.cbpmr.net/content.php?id=75'
		}
	},
	'prb-cpi': {
		id: 'prb-cpi',
		name: 'Transnistria’s consumer price index (Transnistrian Republican Bank)',
		url: 'https://www.cbpmr.net/content.php?id=14',
		license:
			'© Transnistrian Republican Bank, no terms stated for the figures; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Transnistrian Republican Bank',
			title: 'Индекс потребительских цен',
			detail:
				'after Transnistria’s State Statistical Service; 1997–99 from the bank’s bulletin (Вестник)',
			url: 'https://www.cbpmr.net/content.php?id=14'
		}
	},
	'sl-early-fx': {
		id: 'sl-early-fx',
		name: 'The Somaliland shilling in its first months, 1994–95',
		url: 'http://www.pjsymes.com.au/articles/somalia(part4).htm',
		license: '© the authors; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Symes, P.',
			title: 'The Bank Notes of Somalia, Part 4',
			detail:
				'The rate at which the notes were put into circulation, and the official rate of August 1995',
			url: 'http://www.pjsymes.com.au/articles/somalia(part4).htm'
		}
	},
	'sl-figures-fx': {
		id: 'sl-figures-fx',
		name: 'Somaliland in Figures, exchange rates by year',
		url: 'https://slministryofplanning.org/documents/SomalilandInfigures2015.pdf',
		license: 'No terms of reuse found; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Republic of Somaliland, Ministry of National Planning and Development',
			date: '2015',
			title: 'Somaliland in Figures',
			detail: 'edition 8 (2010), table 105, p. 86; 2015, table 89, p. 86',
			url: 'https://slministryofplanning.org/documents/SomalilandInfigures2015.pdf'
		}
	},
	'so-fews-fx': {
		id: 'so-fews-fx',
		name: 'FSNAU/FEWS NET, Somalia, exchange rate: yearly averages, 1995–2025',
		url: 'https://fdw.fews.net/',
		license: 'Public, with attribution (FEWS NET data policy)',
		ref: {
			type: 'dataset',
			author: 'FSNAU and FEWS NET',
			title: 'Somali shilling per US dollar: exchange rate',
			detail: 'Monthly figures. The yearly averages are ChronoFX’s',
			container: 'FEWS NET Data Warehouse',
			// The policy asks for the address of its terms with the credit.
			url: 'https://help.fews.net/fdp/data-and-information-use-and-attribution-policy',
			retrieved: '2026-12-25'
		}
	},
	'sl-fews-fx': {
		id: 'sl-fews-fx',
		name: 'FSNAU/FEWS NET, Somalia, exchange rate: the Somaliland shilling, 1996–2006 and 2026',
		url: 'https://fdw.fews.net/',
		license: 'Public, with attribution (FEWS NET data policy)',
		ref: {
			type: 'dataset',
			author: 'FSNAU and FEWS NET',
			title: 'Somaliland shilling per US dollar: exchange rate',
			detail: 'Monthly figures. The yearly averages are ChronoFX’s',
			container: 'FEWS NET Data Warehouse',
			// The policy asks for the address of its terms with the credit.
			url: 'https://help.fews.net/fdp/data-and-information-use-and-attribution-policy',
			retrieved: '2026-12-25'
		}
	},
	'sl-wfp-fx': {
		id: 'sl-wfp-fx',
		name: 'World Food Programme, food prices in Somalia (exchange rate): Somaliland, yearly averages',
		url: 'https://data.humdata.org/dataset/wfp-food-prices-for-somalia',
		license: 'CC BY 3.0 IGO',
		ref: {
			type: 'dataset',
			author: 'World Food Programme',
			title: 'Somalia: Food Prices',
			detail:
				'“Exchange rate” in Hargeysa, Burco and Borama, 2016–20. The yearly averages of the markets’ median are ChronoFX’s. CC BY 3.0 IGO',
			container: 'Humanitarian Data Exchange',
			url: 'https://data.humdata.org/dataset/wfp-food-prices-for-somalia',
			retrieved: '2026-12-25'
		}
	},
	'sl-door-fx': {
		id: 'sl-door-fx',
		name: 'DOOR Center, the Somaliland shilling per dollar, 2021–25',
		url: 'https://assets.zyrosite.com/YRqEaTsZ7G2rCq2x/rising-living-costs-in-somaliland-summary-report-OCUiLq930qwTNQDi.pdf',
		license: 'No terms of reuse found; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'DOOR Center',
			date: '2026',
			title: 'Rising Living Costs in Somaliland: Summary Report',
			detail: 'p. 5, from Somaliland in Figures 2026, table 58',
			url: 'https://assets.zyrosite.com/YRqEaTsZ7G2rCq2x/rising-living-costs-in-somaliland-summary-report-OCUiLq930qwTNQDi.pdf'
		}
	},
	'sl-door-cpi': {
		id: 'sl-door-cpi',
		name: 'DOOR Center, inflation in Somaliland, 2021–25',
		url: 'https://assets.zyrosite.com/YRqEaTsZ7G2rCq2x/rising-living-costs-in-somaliland-summary-report-OCUiLq930qwTNQDi.pdf',
		license: 'No terms of reuse found; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'DOOR Center',
			date: '2026',
			title: 'Rising Living Costs in Somaliland: Summary Report',
			detail: 'p. 5, headline inflation, annual average',
			url: 'https://assets.zyrosite.com/YRqEaTsZ7G2rCq2x/rising-living-costs-in-somaliland-summary-report-OCUiLq930qwTNQDi.pdf'
		}
	},
	'wb-transnistria-1998': {
		id: 'wb-transnistria-1998',
		name: 'World Bank, Economic Review of the Transnistria Region (1998)',
		url: 'https://documents1.worldbank.org/curated/en/492631468773991051/pdf/multi0page.pdf',
		license: '© World Bank; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1998',
			title: 'Republic of Moldova: Economic Review of the Transnistria Region',
			detail: 'report no. 17886-MD, table 4.1, p. 17',
			url: 'https://documents1.worldbank.org/curated/en/492631468773991051/pdf/multi0page.pdf'
		}
	},
	'edvinsson-2010-ch5': {
		id: 'edvinsson-2010-ch5',
		name: 'Edvinsson, Foreign exchange rates in Sweden 1658–1803 (Sveriges Riksbank, 2010)',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/5.pdf',
		license: 'Facts from a published book (Sveriges Riksbank’s copy)',
		ref: {
			type: 'chapter',
			author: 'Edvinsson, R.',
			date: '2010',
			title: 'Foreign exchange rates in Sweden 1658–1803',
			container: 'Exchange rates, prices, and wages, 1277–2008',
			detail: 'tables A5.23 and A5.24, pp. 287–288',
			publisher: 'Sveriges Riksbank',
			url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/5.pdf'
		}
	},
	'lobell-2010-ch6': {
		id: 'lobell-2010-ch6',
		name: 'Lobell, Foreign exchange rates 1804–1914 (Sveriges Riksbank, 2010)',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/6.pdf',
		license: 'Facts from a published book (Sveriges Riksbank’s copy)',
		ref: {
			type: 'chapter',
			author: 'Lobell, H.',
			date: '2010',
			title: 'Foreign exchange rates 1804–1914',
			container: 'Exchange rates, prices, and wages, 1277–2008',
			detail: 'table A6.2, p. 322',
			publisher: 'Sveriges Riksbank',
			url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/6.pdf'
		}
	},
	'abildgren-2017': {
		id: 'abildgren-2017',
		name: 'Abildgren, A Chart & Data Book on the Monetary and Financial History of Denmark (2017): kroner to the pound',
		url: 'https://sites.google.com/view/kim-abildgren/historical-statistics',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'dataset',
			author: 'Abildgren, K.',
			date: '2017',
			title: 'A Chart & Data Book on the Monetary and Financial History of Denmark',
			detail: 'Time Series Database, series S033A',
			url: 'https://sites.google.com/view/kim-abildgren/historical-statistics',
			retrieved: '2026-12-24'
		}
	},
	'simon-1810': {
		id: 'simon-1810',
		name: 'Simon, Essay on Irish Coins (1749; 1810 edition)',
		url: 'https://archive.org/details/simonsessayonir01snelgoog',
		license: 'Public domain (1810)',
		ref: {
			type: 'book',
			author: 'Simon, J.',
			date: '1810',
			title: 'Essay on Irish Coins, and of the Currency of Foreign Monies in Ireland',
			url: 'https://archive.org/details/simonsessayonir01snelgoog'
		}
	},
	'mccullough-1983': {
		id: 'mccullough-1983',
		name: 'McCullough, Currency Conversion in British North America, 1760–1900 (1983)',
		url: 'https://archivaria.ca/index.php/archivaria/article/view/12649',
		license: 'All rights reserved; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'McCullough, A. B.',
			date: '1983',
			title: 'Currency Conversion in British North America, 1760–1900',
			container: 'Archivaria',
			detail: 'no. 16, pp. 83–94',
			url: 'https://archivaria.ca/index.php/archivaria/article/view/12649'
		}
	},
	'us-mint-haiti': {
		id: 'us-mint-haiti',
		name: 'US Director of the Mint, annual reports 1898–1919: the premium on gold in Haiti',
		url: 'https://archive.org/details/annualreportofdi1909unit',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			author: 'United States, Director of the Mint',
			title: 'Annual Report of the Director of the Mint',
			detail: '1898–1919: Haiti, for 1897–1900, 1902, 1904–1913, 1915, 1916 and 1918',
			url: 'https://archive.org/details/annualreportofdi1909unit'
		}
	},
	'us-consuls-haiti': {
		id: 'us-consuls-haiti',
		name: 'US consuls in Haiti, in Commercial Relations of the United States, 1896–97 and 1901: the premium on gold',
		url: 'https://archive.org/details/commercialrelat15unkngoog/page/n757',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			author: 'US Department of State',
			title: 'Commercial Relations of the United States with Foreign Countries',
			detail: '1896 and 1897, and 1901, vol. I: Haiti',
			url: 'https://archive.org/details/commercialrelat15unkngoog/page/n757'
		}
	},
	'us-state-haiti-1914': {
		id: 'us-state-haiti-1914',
		name: 'US minister in Haiti, dispatch of 9 June 1914 (Foreign Relations of the United States)',
		url: 'https://history.state.gov/historicaldocuments/frus1914/d519',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			date: '1914',
			author: 'US Department of State',
			title: 'Papers Relating to the Foreign Relations of the United States, 1914',
			detail: 'document 519',
			url: 'https://history.state.gov/historicaldocuments/frus1914/d519'
		}
	},
	'us-senate-haiti-1922': {
		id: 'us-senate-haiti-1922',
		name: 'US Senate inquiry into the occupation of Haiti (1922): five gourdes to the dollar',
		url: 'https://archive.org/details/inquiryintooccu00conggoog/page/n663',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			date: '1922',
			author: 'US Senate',
			title: 'Inquiry into Occupation and Administration of Haiti and Santo Domingo',
			detail: 'p. 655',
			url: 'https://archive.org/details/inquiryintooccu00conggoog/page/n663'
		}
	},
	'siam-press-rates': {
		id: 'siam-press-rates',
		name: 'Hong Kong Telegraph (1906), Board of Trade Journal (1907) and Japan Times (1909): ticals to the pound',
		url: 'https://archive.org/details/NPTG19060323',
		license: 'Public domain in the United States (published 1906–09)',
		ref: {
			type: 'article',
			date: '1906',
			title: 'The Siamese Coinage',
			container: 'Hong Kong Telegraph',
			detail:
				'23 March 1906, p. 5; Board of Trade Journal, 26 December 1907, p. 627; Japan Times, 11 December 1909, p. 5',
			url: 'https://archive.org/details/NPTG19060323'
		}
	},
	'fo406-jedda': {
		id: 'fo406-jedda',
		name: 'British Legation, Jedda, reports in the Foreign Office’s confidential print (FO 406): riyals to the gold pound',
		url: 'https://archive.org/details/eastern-affairs',
		license: 'No terms found (British official papers); figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'British Legation, Jedda',
			date: '1940',
			title: 'Eastern Affairs: further correspondence',
			container: 'Foreign Office confidential print',
			detail: 'FO 406/68–78',
			url: 'https://archive.org/details/eastern-affairs'
		}
	},
	'mej-1947-riyal': {
		id: 'mej-1947-riyal',
		name: '“Monetary Problems of Saudi Arabia”, Middle East Journal (1947): riyals to the sovereign, 1939–45',
		url: 'https://archive.org/details/sim_middle-east-journal_1947-04_1_2',
		license: 'In copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			date: '1947',
			title: 'Monetary Problems of Saudi Arabia',
			container: 'Middle East Journal',
			detail: '1(2), pp. 171–173, notes 2 and 3',
			url: 'https://archive.org/details/sim_middle-east-journal_1947-04_1_2'
		}
	},
	'us-legation-jidda': {
		id: 'us-legation-jidda',
		name: 'American Legation, Jidda, telegram of 22 June 1943: the riyal’s value a year before',
		url: 'https://archive.org/details/saudi-arabia-records',
		license: 'US federal government document (public domain)',
		ref: {
			type: 'report',
			author: 'American Legation, Jidda',
			date: '1943',
			title: 'Telegram no. 55, 22 June 1943',
			container: 'State Department',
			detail: 'file 890F.515/15',
			url: 'https://archive.org/details/saudi-arabia-records'
		}
	},
	'young-1953-riyal': {
		id: 'young-1953-riyal',
		name: 'Young, Saudi Arabian Currency and Finance (1953): the riyal at Jidda by month, 1946–53',
		url: 'https://archive.org/details/sim_middle-east-journal_summer-1953_7_3',
		license: 'In copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Young, A. N.',
			date: '1953',
			title: 'Saudi Arabian Currency and Finance',
			container: 'Middle East Journal',
			detail: '7(3), table III, p. 368',
			url: 'https://archive.org/details/sim_middle-east-journal_summer-1953_7_3'
		}
	},
	'syb-1896': {
		id: 'syb-1896',
		name: 'The Statesman’s Year-Book (1896): krans to the pound, 1884–95',
		url: 'https://archive.org/details/statesmansyearbo1896londuoft',
		license: 'Public domain (published 1896)',
		ref: {
			type: 'book',
			date: '1896',
			title: 'The Statesman’s Year-Book',
			container: 'Macmillan',
			detail: 'p. 814',
			url: 'https://archive.org/details/statesmansyearbo1896londuoft'
		}
	},
	'fo-persia-1896': {
		id: 'fo-persia-1896',
		name: 'British consular reports on Kerman and Isfahan (1896): krans to the pound',
		url: 'https://archive.org/details/diplomaticconsul1657grea',
		license: 'Public domain (published 1896)',
		ref: {
			type: 'report',
			date: '1896',
			title: 'Diplomatic and Consular Reports: Persia',
			container: 'Foreign Office, London',
			detail: 'no. 1671, p. 10; no. 1662, p. 3',
			url: 'https://archive.org/details/diplomaticconsul1657grea'
		}
	},
	'spalding-1924': {
		id: 'spalding-1924',
		name: 'Spalding, Eastern Exchange, Currency and Finance (1924): krans to the pound',
		url: 'https://archive.org/details/dli.ernet.1012',
		license: 'Public domain in the United States (published 1924)',
		ref: {
			type: 'book',
			author: 'Spalding, W. F.',
			date: '1924',
			title: 'Eastern Exchange, Currency and Finance',
			container: 'Pitman',
			detail: 'pp. 149–150',
			url: 'https://archive.org/details/dli.ernet.1012'
		}
	},
	'near-east-weekly': {
		id: 'near-east-weekly',
		name: 'The Near East (London), 1919–20: krans and Turkish piastres to the pound',
		url: 'https://archive.org/details/neareast1919julytodec',
		license: 'Public domain in the United States (published 1919–20)',
		ref: {
			type: 'article',
			date: '1920',
			title: 'The Near East',
			container: 'London',
			detail:
				'11 July 1919, p. 51; 29 August 1919, p. 234; 12 December 1919, p. 680; and weekly in 1920',
			url: 'https://archive.org/details/neareast1919julytodec'
		}
	},
	'pamuk-2005': {
		id: 'pamuk-2005',
		name: 'Pamuk, The Ottoman economy in World War I (2005): paper lira to the gold lira',
		url: 'https://web.archive.org/web/2024/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/pamuk_sevket_the_ottoman_economy_in_world_war_i.pdf',
		license: 'In copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Pamuk, Ş.',
			date: '2005',
			title: 'The Ottoman economy in World War I',
			container: 'The Economics of World War I (Cambridge University Press)',
			detail: 'table 4.4, p. 129',
			url: 'https://web.archive.org/web/2024/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/pamuk_sevket_the_ottoman_economy_in_world_war_i.pdf'
		}
	},
	'bnb-1952': {
		id: 'bnb-1952',
		name: 'Banque Nationale de Belgique, Bulletin d’Information et de Documentation (June 1952): the Congo’s money',
		url: 'https://www.nbb.be/doc/ts/publications/economicreview/1952/1952.06.01-bull.pdf',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Banque Nationale de Belgique',
			date: '1952',
			title: 'Bulletin d’Information et de Documentation',
			detail: 'June 1952, p. 317',
			url: 'https://www.nbb.be/doc/ts/publications/economicreview/1952/1952.06.01-bull.pdf'
		}
	},
	'bis-ar-1943': {
		id: 'bis-ar-1943',
		name: 'Bank for International Settlements, annual report for 1942–43: the yen area’s rates',
		url: 'https://www.bis.org/publications/annual-report-1943.pdf',
		license: '© Bank for International Settlements; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Bank for International Settlements',
			date: '1943',
			title: 'Thirteenth Annual Report, 1st April 1942 – 31st March 1943',
			detail: 'Basle, pp. 48–49',
			url: 'https://www.bis.org/publications/annual-report-1943.pdf'
		}
	},
	'jeon-2019': {
		id: 'jeon-2019',
		name: 'Kim and Park (2007), consumer prices in Seoul 1936–56, as reprinted by Jeon (2019)',
		url: 'http://kapf.or.kr/kapf/data/imgfile/3-1-2-%EC%A0%84%EC%98%81%EC%A4%80.pdf',
		license: '© The authors; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Jeon, Y.-J.',
			date: '2019',
			title: '일제강점기와 미군정기의 세대간 회계',
			detail:
				'Table 3, p. 22, from Kim, N. N. & Park, K.-J. (2007), 해방 전후(1936-1956) 서울의 물가와 임금, 경제사학 42',
			url: 'http://kapf.or.kr/kapf/data/imgfile/3-1-2-%EC%A0%84%EC%98%81%EC%A4%80.pdf'
		}
	},
	'wu-1992': {
		id: 'wu-1992',
		name: 'Wu, Taiwan’s post-war inflation (1992): wholesale prices in Taipei 1940–51',
		url: 'https://homepage.ntu.edu.tw/~ntut019/ltes/BigInflation.pdf',
		license: '© The author; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Wu, T.-M.',
			date: '1992',
			title: '台灣戰後的惡性物價膨脹',
			detail: 'National Taiwan University, table 1, p. 34',
			url: 'https://homepage.ntu.edu.tw/~ntut019/ltes/BigInflation.pdf'
		}
	},
	'cia-north-korea-1957': {
		id: 'cia-north-korea-1957',
		name: 'CIA, The Foreign Trade of North Korea 1946–56 (1957), and its estimate of the national product (1959): won to the dollar',
		url: 'https://archive.org/details/cia-readingroom-document-cia-rdp79r01141a000900100002-8',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			author: 'Central Intelligence Agency',
			date: '1957',
			title: 'The Foreign Trade of North Korea 1946–56',
			detail: 'CIA/RR 108, pp. 32–33; and CIA/RR 59-3 (1959)',
			url: 'https://archive.org/details/cia-readingroom-document-cia-rdp79r01141a000900100002-8'
		}
	},
	'ragusa-ducat-rates': {
		id: 'ragusa-ducat-rates',
		name: 'Živković (1985) and Vinaver (1959, 1962), the Venetian ducat’s price in Ragusan dinars',
		url: 'https://hrcak.srce.hr/243090',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Živković, P.; Vinaver, V.',
			date: '1985',
			title: 'Pariteti dubrovačkog novca u srednjem vijeku; Kursevi moneta u Dubrovniku XVIII veka',
			container: 'Anali Zavoda za povijesne znanosti u Dubrovniku',
			detail: '22–23, pp. 33–34; 6–7, pp. 237–242; 8–9, pp. 481–485',
			url: 'https://hrcak.srce.hr/243090'
		}
	},
	'world-today-1952': {
		id: 'world-today-1952',
		name: 'The World Today, October 1952: the lira of Trieste’s Yugoslav zone in Italian lire',
		url: 'https://archive.org/details/sim_world-today_1952-10_8_10',
		license:
			'© Royal Institute of International Affairs; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			date: '1952',
			title: 'Trieste',
			container: 'The World Today',
			detail: 'vol. 8, no. 10, p. 432',
			url: 'https://archive.org/details/sim_world-today_1952-10_8_10'
		}
	},
	'hamilton-1820': {
		id: 'hamilton-1820',
		name: 'Walter Hamilton, Description of Hindostan (1820): the kori of Kutch in rupees',
		url: 'https://archive.org/details/in.ernet.dli.2015.150248',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Hamilton, W.',
			date: '1820',
			title:
				'A Geographical, Statistical, and Historical Description of Hindostan, and the Adjacent Countries, vol. I',
			publisher: 'John Murray, London',
			detail: 'p. 653',
			url: 'https://archive.org/details/in.ernet.dli.2015.150248'
		}
	},
	'codrington-1895': {
		id: 'codrington-1895',
		name: 'Codrington, The Coinages of Cutch and Kathiawar (1895): the kori of Kutch in Surat rupees, 1837',
		url: 'https://archive.org/details/in.ernet.dli.2015.530031',
		license: 'Public domain',
		ref: {
			type: 'article',
			author: 'Codrington, O.',
			date: '1895',
			title: 'The Coinages of Cutch and Kathiawar',
			container: 'The Numismatic Chronicle, 3rd ser., 15',
			detail: 'p. 68, quoting Leech (1837)',
			url: 'https://archive.org/details/in.ernet.dli.2015.530031'
		}
	},
	'gazetteer-baroda-1883': {
		id: 'gazetteer-baroda-1883',
		name: 'Gazetteer of the Bombay Presidency, vol. VII (1883): the Baroda rupee in British rupees',
		url: 'https://archive.org/details/bk1282',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Campbell, J. M. (ed.)',
			date: '1883',
			title: 'Gazetteer of the Bombay Presidency, vol. VII: Baroda',
			detail: 'p. 135',
			url: 'https://archive.org/details/bk1282'
		}
	},
	'gazetteer-baroda-1923': {
		id: 'gazetteer-baroda-1923',
		name: 'Gazetteer of the Baroda State (1923): the Baroda rupee in British rupees',
		url: 'https://archive.org/details/in.ernet.dli.2015.94277',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Desai, G. H. and Clarke, A. B.',
			date: '1923',
			title: 'Gazetteer of the Baroda State',
			detail: 'vol. I, p. 360',
			url: 'https://archive.org/details/in.ernet.dli.2015.94277'
		}
	},
	'daily-excelsior-2024': {
		id: 'daily-excelsior-2024',
		name: 'Khajuria, Demonetisation of Jammu & Kashmir Currency: 1898 (Daily Excelsior, 2024)',
		url: 'https://www.dailyexcelsior.com/demonetisation-of-jammu-kashmir-currency-1898/',
		license: '© Daily Excelsior; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Khajuria, A.',
			date: '2024-12-01',
			title: 'Demonetisation of Jammu & Kashmir Currency: 1898',
			container: 'Daily Excelsior',
			url: 'https://www.dailyexcelsior.com/demonetisation-of-jammu-kashmir-currency-1898/',
			retrieved: '2026-12-24'
		}
	},
	'enwiki-fiume-krone': {
		id: 'enwiki-fiume-krone',
		name: 'Wikipedia, “Fiume krone”: its price in lire in November 1919',
		url: 'https://en.wikipedia.org/wiki/Fiume_krone',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Fiume krone',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Fiume_krone',
			retrieved: '2026-12-24'
		}
	},
	'klinger-2011': {
		id: 'klinger-2011',
		name: 'Klinger, Germania e Fiume (2011): the Fiume krone in lire, by the German consul',
		url: 'https://archive.org/details/germania-e-fiume-la-questione-fiumana-ne',
		license:
			'© Deputazione di Storia Patria per la Venezia Giulia; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Klinger, W.',
			date: '2011',
			title: 'Germania e Fiume: La questione fiumana nella diplomazia tedesca (1921–1924)',
			detail: 'pp. 140 and 164',
			publisher: 'Deputazione di Storia Patria per la Venezia Giulia',
			url: 'https://archive.org/details/germania-e-fiume-la-questione-fiumana-ne'
		}
	},
	'fiume-decree-1924': {
		id: 'fiume-decree-1924',
		name: 'Italy, Regio decreto-legge no. 235 of 1924: the Fiume krone in lire',
		url: 'https://www.gazzettaufficiale.it/eli/gu/1924/03/01/52/sg/pdf',
		license: 'Public domain (a law or official text: Italy’s Law no. 633 of 1941, art. 5)',
		ref: {
			type: 'webpage',
			title: 'Regio decreto-legge 24 February 1924, no. 235, Gazzetta Ufficiale no. 52, p. 1007',
			url: 'https://www.gazzettaufficiale.it/eli/gu/1924/03/01/52/sg/pdf',
			retrieved: '2026-12-24'
		}
	},
	'noback-1858': {
		id: 'noback-1858',
		name: 'Noback, Münz-, Maass- und Gewichtsbuch (1858): the Moroccan mithqal in dollars',
		url: 'https://archive.org/details/10291470bsb',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Noback, C. and Noback, F.',
			date: '1858',
			title: 'Münz-, Maass- und Gewichtsbuch',
			detail: 'pp. 194–195, “Fez”',
			url: 'https://archive.org/details/10291470bsb'
		}
	},
	'windus-1725': {
		id: 'windus-1725',
		name: 'Windus, A Journey to Mequinez (1725): Moroccan copper in pence, 1721',
		url: 'https://archive.org/details/b30505562',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Windus, J.',
			date: '1725',
			title: 'A journey to Mequinez',
			detail: 'p. 65',
			container: 'Internet Archive',
			url: 'https://archive.org/details/b30505562'
		}
	},
	'chenier-1787': {
		id: 'chenier-1787',
		name: 'Chénier, Recherches historiques sur les Maures (1787): Moroccan copper in French money',
		url: 'https://archive.org/details/rechercheshistor03ch',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Chénier, L. de',
			date: '1787',
			title: 'Recherches historiques sur les Maures, vol. III',
			detail: 'p. 535',
			container: 'Internet Archive',
			url: 'https://archive.org/details/rechercheshistor03ch'
		}
	},
	'lempriere-1793': {
		id: 'lempriere-1793',
		name: 'Lempriere, A Tour from Gibraltar to Tangier (1793): Moroccan copper in farthings, 1789–90',
		url: 'https://archive.org/details/b28762071',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Lempriere, W.',
			date: '1793',
			title: 'A tour from Gibraltar to Tangier, Sallee, Mogodore, Santa Cruz, Tarudant (2nd edn)',
			detail: 'p. 199',
			container: 'Internet Archive',
			url: 'https://archive.org/details/b28762071'
		}
	},
	'godard-1860': {
		id: 'godard-1860',
		name: 'Godard, Description et histoire du Maroc (1860): the five-franc piece by tariff and in trade',
		url: 'https://archive.org/details/descriptionethis00goda',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Godard, L.',
			date: '1860',
			title: 'Description et histoire du Maroc, vol. 1',
			detail: 'pp. 166–168',
			container: 'Internet Archive',
			url: 'https://archive.org/details/descriptionethis00goda'
		}
	},
	'rohlfs-1873': {
		id: 'rohlfs-1873',
		name: 'Rohlfs, Mein erster Aufenthalt in Marokko (1873): money at Fez, 1861–62',
		url: 'https://archive.org/details/bub_gb_7z5aAAAAcAAJ',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Rohlfs, G.',
			date: '1873',
			title: 'Mein erster Aufenthalt in Marokko',
			detail: 'pp. 255–256',
			container: 'Internet Archive',
			url: 'https://archive.org/details/bub_gb_7z5aAAAAcAAJ'
		}
	},
	'leared-1876': {
		id: 'leared-1876',
		name: 'Leared, Morocco and the Moors (1876): the five-franc piece in ounces, 1872',
		url: 'https://archive.org/details/moroccoandmoors00leargoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Leared, A.',
			date: '1876',
			title: 'Morocco and the Moors',
			detail: 'pp. 343–344',
			container: 'Internet Archive',
			url: 'https://archive.org/details/moroccoandmoors00leargoog'
		}
	},
	'nasiri-istiqsa': {
		id: 'nasiri-istiqsa',
		name: 'Al-Nasiri, Kitab al-Istiqsa (translated 1907): the dollar at Marrakesh and Fez, 1877',
		url: 'https://archive.org/details/32882019289126-archivesmarocai',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Al-Nāṣirī, A.',
			date: '1907',
			title: 'Kitāb al-Istiqṣā, trans. E. Fumey (Archives marocaines X)',
			detail: 'pp. 188–189, 317–318 and 382',
			container: 'Internet Archive',
			url: 'https://archive.org/details/32882019289126-archivesmarocai'
		}
	},
	'foucauld-1888': {
		id: 'foucauld-1888',
		name: 'Foucauld, Reconnaissance au Maroc (1888): the five-franc piece in copper by town, 1883–84',
		url: 'https://archive.org/details/reconnaissanceaufouc',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Foucauld, C. de',
			date: '1888',
			title: 'Reconnaissance au Maroc, 1883–1884',
			detail: 'pp. 22–23',
			container: 'Internet Archive',
			url: 'https://archive.org/details/reconnaissanceaufouc'
		}
	},
	'frus-1879-morocco': {
		id: 'frus-1879-morocco',
		name: 'US consul at Tangier (1879): copper ounces to the five-franc piece',
		url: 'https://history.state.gov/historicaldocuments/frus1879/d401',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Mathews, F. A.',
			date: '1879',
			title: 'Papers relating to the Foreign Relations of the United States, 1879',
			detail: 'document 401, p. 843',
			url: 'https://history.state.gov/historicaldocuments/frus1879/d401'
		}
	},
	'gardner-2014': {
		id: 'gardner-2014',
		name: 'Gardner, The Rise and Fall of Sterling in Liberia (2014): the Liberian dollar’s par and discount',
		url: 'https://researchonline.lse.ac.uk/id/eprint/88849/1/Gardner_The%20Rise%20and%20Fall%20of%20Sterling_Accepted.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Gardner, L.',
			date: '2014',
			title: 'The Rise and Fall of Sterling in Liberia, 1847–1943',
			detail: 'Economic History Review 67(4), accepted manuscript, pp. 4 and 14',
			url: 'https://researchonline.lse.ac.uk/id/eprint/88849/1/Gardner_The%20Rise%20and%20Fall%20of%20Sterling_Accepted.pdf'
		}
	},
	'syb-1878': {
		id: 'syb-1878',
		name: 'The Statesman’s Year-Book (1878): Liberia’s paper dollars in sterling',
		url: 'https://archive.org/details/statesmansyearbo1878londuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Martin, F. (ed.)',
			date: '1878',
			title: 'The Statesman’s Year-Book',
			detail: '“Liberia”, pp. 642–643',
			url: 'https://archive.org/details/statesmansyearbo1878londuoft'
		}
	},
	'frus-1879-liberia': {
		id: 'frus-1879-liberia',
		name: 'Message of the president of Liberia (1879): the paper near par',
		url: 'https://history.state.gov/historicaldocuments/frus1879/d348',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'United States Department of State',
			date: '1879',
			title: 'Papers relating to the Foreign Relations of the United States, 1879',
			detail: 'document 348',
			url: 'https://history.state.gov/historicaldocuments/frus1879/d348'
		}
	},
	'theal-1889': {
		id: 'theal-1889',
		name: 'Theal, History of South Africa (1889): the Transvaal’s paper against gold',
		url: 'https://archive.org/details/historysouthafr03theagoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Theal, G. M.',
			date: '1889',
			title: 'History of South Africa: The Republics and Native Territories from 1854 to 1872',
			detail: 'pp. 219 and 230–231',
			url: 'https://archive.org/details/historysouthafr03theagoog'
		}
	},
	'pelzer-papiergeld': {
		id: 'pelzer-papiergeld',
		name: 'Pelzer, on the paper money of the South African Republic: the notes at the diamond fields, 1871',
		url: 'https://upjournals.up.ac.za/index.php/historia/article/view/3276',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Pelzer, A. N.',
			date: '1966',
			title: 'Die ingebruikstelling van papiergeld in die Suid-Afrikaanse Republiek',
			detail: 'Historia 11(1), part II, pp. 15 and 17',
			url: 'https://upjournals.up.ac.za/index.php/historia/article/view/3276'
		}
	},
	'dartevelle-1953': {
		id: 'dartevelle-1953',
		name: 'Dartevelle, Les “N’zimbu”, monnaie du Royaume de Congo (1953): the shells in cruzados and réis',
		url: 'https://biblio.naturalsciences.be/associated_publications/anthropologica-prehistorica/bulletin-de-la-societe-royale-belge-d-anthropologie-et-de-prehistoire/ap-064-1953-memoires/ap-64_p99-p120.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Dartevelle, E.',
			date: '1953',
			title: 'Les “N’zimbu”, monnaie du Royaume de Congo',
			detail:
				'Mémoires de la Société royale belge d’Anthropologie et de Préhistoire, nouvelle série 1, pp. 109–112',
			url: 'https://biblio.naturalsciences.be/associated_publications/anthropologica-prehistorica/bulletin-de-la-societe-royale-belge-d-anthropologie-et-de-prehistoire/ap-064-1953-memoires/ap-64_p99-p120.pdf'
		}
	},
	'hauberg-1884': {
		id: 'hauberg-1884',
		name: 'Hauberg, Danmarks Myntvæsen 1241–1377 (1884): marks of pennies to a mark of silver',
		url: 'https://www.danskmoent.dk/artikler/hbg3b.htm',
		license:
			'Free to use with a link, not commercially (Dansk Mønt); the book is in the public domain',
		ref: {
			type: 'book',
			author: 'Hauberg, P.',
			date: '1884',
			title: 'Danmarks Myntvæsen og Mynter i Tidsrummet 1241–1377',
			detail: 'pp. 248–267, as transcribed by Dansk Mønt',
			url: 'https://www.danskmoent.dk/artikler/hbg3b.htm'
		}
	},
	'galster-mark': {
		id: 'galster-mark',
		name: 'Galster, Danmarks Mønter: the silver in the Danish mark',
		url: 'https://www.danskmoent.dk/artikler/galkult.htm',
		license: 'Free to use with a link, not commercially (Dansk Mønt); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Galster, G.',
			title: 'Danmarks Mønter',
			detail: 'as transcribed by Dansk Mønt',
			url: 'https://www.danskmoent.dk/artikler/galkult.htm'
		}
	},
	'wilcke-mark': {
		id: 'wilcke-mark',
		name: 'Wilcke, Renæssancens Mønt- og Pengeforhold: Danish marks to the Rhenish gulden',
		url: 'https://www.danskmoent.dk/artikler/w7hans.htm',
		license: 'Free to use with a link, not commercially (Dansk Mønt); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Wilcke, J.',
			date: '1950',
			title: 'Renæssancens Mønt- og Pengeforhold 1481–1588',
			detail: 'as transcribed by Dansk Mønt',
			url: 'https://www.danskmoent.dk/artikler/w7hans.htm'
		}
	},
	'altherr-1910': {
		id: 'altherr-1910',
		name: 'Altherr, Das Münzwesen der Schweiz bis zum Jahre 1798 (1910): the Zurich gulden’s silver',
		url: 'https://archive.org/details/dasmnzwesendersc00alth',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Altherr, H.',
			date: '1910',
			title: 'Das Münzwesen der Schweiz bis zum Jahre 1798',
			detail: 'pp. 10 and 60–61',
			url: 'https://archive.org/details/dasmnzwesendersc00alth'
		}
	},
	'kelly-zurich': {
		id: 'kelly-zurich',
		name: 'Kelly, The Universal Cambist (1821): the Zurich gulden’s silver',
		url: 'https://archive.org/details/b22012060_0001',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Kelly, P.',
			date: '1821',
			title: 'The Universal Cambist, and Commercial Instructor',
			detail: '2nd ed., vol. 1, p. 375',
			url: 'https://archive.org/details/b22012060_0001'
		}
	},
	'zurich-1851': {
		id: 'zurich-1851',
		name: 'Canton of Zurich, decree of 28 January 1851: the gulden in Swiss francs',
		url: 'https://suche.staatsarchiv.djiktzh.ch/Dateien/107/D538802.pdf',
		license: 'Official publication (Staatsarchiv Zürich)',
		ref: {
			type: 'book',
			author: 'Canton of Zurich',
			date: '1851',
			title: 'Beschluss of 28 January 1851 on the five-franc piece',
			detail: 'Offizielle Sammlung vol. 8, pp. 232–233',
			url: 'https://suche.staatsarchiv.djiktzh.ch/Dateien/107/D538802.pdf'
		}
	},
	'goncharov-fedan-dang': {
		id: 'goncharov-fedan-dang',
		name: 'Goncharov (2026) and Fedan and others (2020): the Golden Horde dang’s weight and fineness',
		url: 'https://doi.org/10.18503/1992-0431-2026-2-92-269–282',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Goncharov, E. Yu.',
			date: '2026',
			title: 'Восточные монеты из собрания Н. К. Минко. Часть 2. Золотая Орда',
			detail:
				'Проблемы истории, филологии, культуры, 2, 269–282; with Fedan and others (2020), Археология евразийских степей, 5, 216–217',
			url: 'https://doi.org/10.18503/1992-0431-2026-2-92-269–282'
		}
	},
	'azes-berlin': {
		id: 'azes-berlin',
		name: 'Berlin’s Münzkabinett: the weight of a tetradrachm of Azes',
		url: 'https://smb.museum-digital.de/pdf/object/144991.pdf?lang=en',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Münzkabinett, Staatliche Museen zu Berlin',
			title: 'Azes: tetradrachm',
			url: 'https://smb.museum-digital.de/pdf/object/144991.pdf?lang=en'
		}
	},
	'western-satraps': {
		id: 'western-satraps',
		name: 'National Museum of Finland and G. Bud: the Western Satraps’ drachm',
		url: 'https://escholarship.org/content/qt4hf6h077/qt4hf6h077.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Bud, G.',
			title: 'Evidence for Cultural Influence and Trade in the Coinage of the Western Kshatrapas',
			url: 'https://escholarship.org/content/qt4hf6h077/qt4hf6h077.pdf'
		}
	},
	'davidovich-tanga': {
		id: 'davidovich-tanga',
		name: 'UNESCO, History of Civilizations of Central Asia V: the tanga of Bukhara, 1507–1785',
		url: 'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Davidovich, E. A.',
			title:
				'Monetary Policy and Currency Circulation under the Shaybanid and the Janid (Astarkhanid) Dynasties',
			url: 'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf'
		}
	},
	'khan-novgorod': {
		id: 'khan-novgorod',
		name: 'N. Khan: the weight and fineness of the Novgorod denga',
		url: 'https://nkhan.ru/glava-iz-monografii-denezhnyie-sistemyi-drevney-rusi-i-zolotoy-ordyi-v-kontse-xiii-pervoy-polovine-xv-vv-vzaimovliyanie-i-protivostoyanie/',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Khan, Nikolay',
			title:
				'Денежные системы Древней Руси и Золотой Орды в конце XIII – первой половине XV вв.: взаимовлияние и противостояние',
			url: 'https://nkhan.ru/glava-iz-monografii-denezhnyie-sistemyi-drevney-rusi-i-zolotoy-ordyi-v-kontse-xiii-pervoy-polovine-xv-vv-vzaimovliyanie-i-protivostoyanie/'
		}
	},
	'federici-ganza': {
		id: 'federici-ganza',
		name: 'Cesare Federici: the ganza of Pegu, 1569',
		url: 'https://slipperybannanapeel.blogspot.com/2006/02/federicis-most-quoted-passage-is-on.html',
		license: 'Out of copyright; quoted at Burmese History',
		ref: {
			type: 'webpage',
			author: 'Federici, Cesare',
			title: 'Duties and Currency in Pegu',
			url: 'https://slipperybannanapeel.blogspot.com/2006/02/federicis-most-quoted-passage-is-on.html'
		}
	},
	'wakae-qin-gold': {
		id: 'wakae-qin-gold',
		name: 'Wakae: gold and coins in the laws of Qin and the early Han',
		url: 'https://ehime-u.repo.nii.ac.jp/record/2000381/files/AN10579404_2014_37-1.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: '若江賢三',
			date: '2014',
			title: '秦律における爵価と贖刑の制度',
			detail: 'pp. 2 and 9',
			publisher: 'Ehime University',
			url: 'https://ehime-u.repo.nii.ac.jp/record/2000381/files/AN10579404_2014_37-1.pdf'
		}
	},
	'wiki-euthydemus': {
		id: 'wiki-euthydemus',
		name: 'Wikipedia — Euthydemus I (the weight of Bactria’s silver)',
		url: 'https://en.wikipedia.org/wiki/Euthydemus_I',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Euthydemus I',
			container: 'Wikipedia',
			retrieved: '2026-12-29',
			url: 'https://en.wikipedia.org/wiki/Euthydemus_I'
		}
	},
	'jitals-collector': {
		id: 'jitals-collector',
		name: 'Ancient Indian coin collection: bull-and-horseman jitals',
		url: 'https://ancient-indian-coins.blogspot.com/2018/05/bull-horseman-jitals.html',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Bull & Horseman Jitals',
			date: '2018',
			url: 'https://ancient-indian-coins.blogspot.com/2018/05/bull-horseman-jitals.html'
		}
	},
	'album-checklist': {
		id: 'album-checklist',
		name: 'Album, Checklist of Islamic Coins: the metal of jitals',
		url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Checklist of Islamic Coins, 3rd edition',
			date: '2011',
			url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf'
		}
	},
	'pheru-dravyapariksha': {
		id: 'pheru-dravyapariksha',
		name: 'Pherū’s mint manual of 1318, translated by S. R. Sarma',
		url: 'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf',
		license: 'Free for academic and personal use; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'The Dravyaparīkṣā of Ṭhakkura Pherū',
			date: '2021',
			url: 'https://srsarma.in/pdf/mybooks/The_Dravyapariksa_of_Thakkura_Pheru.pdf'
		}
	},
	'goryeosa-money': {
		id: 'goryeosa-money',
		name: 'History of Goryeo (Goryeosa), on money: cloth and silver',
		url: 'https://zh.wikisource.org/wiki/高麗史/卷七十九',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			title: '高麗史, vol. 79',
			date: '1451',
			url: 'https://zh.wikisource.org/wiki/高麗史/卷七十九'
		}
	},
	'met-lost-kingdoms': {
		id: 'met-lost-kingdoms',
		name: 'Lost Kingdoms (Metropolitan Museum of Art): the weight of Pyu coins',
		url: 'https://resources.metmuseum.org/resources/metpublications/pdf/Lost_Kingdoms_Hindu_Buddhist_Sculpture_of_Early_Southeast_Asia.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Lost Kingdoms: Hindu-Buddhist Sculpture of Early Southeast Asia',
			date: '2014',
			url: 'https://resources.metmuseum.org/resources/metpublications/pdf/Lost_Kingdoms_Hindu_Buddhist_Sculpture_of_Early_Southeast_Asia.pdf'
		}
	},
	'kirfel-himyar': {
		id: 'kirfel-himyar',
		name: 'Kirfel, Kockelmann and Yule: the silver in Himyarite coins',
		url: 'https://d-nb.info/1231947721/34',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Non-destructive chemical analysis of Old South Arabian coins',
			date: '2011',
			url: 'https://d-nb.info/1231947721/34'
		}
	},
	'album-yemen': {
		id: 'album-yemen',
		name: 'Album, Checklist of Islamic Coins: Yemen',
		url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Checklist of Islamic Coins, 3rd edition',
			date: '2011',
			url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf'
		}
	},
	'coinweek-thrymsas': {
		id: 'coinweek-thrymsas',
		name: 'CoinWeek: England’s first gold coins',
		url: 'https://coinweek.com/thrymsas-the-tiny-gold-coins-that-launched-anglo-saxon-englands-money/',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Thrymsas: The Tiny Gold Coins That Launched Anglo-Saxon England’s Money',
			date: '2026-05-29',
			url: 'https://coinweek.com/thrymsas-the-tiny-gold-coins-that-launched-anglo-saxon-englands-money/'
		}
	},
	'pires-suma': {
		id: 'pires-suma',
		name: 'Tomé Pires: coins of Malacca, Pasai and Pegu, about 1511–1515',
		url: 'https://archive.org/details/McGillLibrary-136385-182',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Pires, T.',
			date: '1944',
			title: 'The Suma Oriental of Tomé Pires',
			detail: 'Translated by A. Cortesão, Hakluyt Society, pp. 99, 140, 144 and 275',
			url: 'https://archive.org/details/McGillLibrary-136385-182'
		}
	},
	'davis-1600': {
		id: 'davis-1600',
		name: 'John Davis: Aceh’s gold coin in 1599',
		url: 'https://archive.org/details/voyagesandworks00wriggoog/page/n255',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Davis, J.',
			date: '1880',
			title: 'The Voyages and Works of John Davis the Navigator',
			detail: 'Hakluyt Society, p. 131, a letter of 1600',
			url: 'https://archive.org/details/voyagesandworks00wriggoog/page/n255'
		}
	},
	'crosse-1613': {
		id: 'crosse-1613',
		name: 'Ralph Crosse: money at Aceh in 1613',
		url: 'https://archive.org/details/voyagesofsirjame00markrich/page/n293',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Crosse, R.',
			date: '1877',
			title: 'Journal of the Hoseander',
			detail: 'In The Voyages of Sir James Lancaster, Hakluyt Society, pp. 258–259',
			url: 'https://archive.org/details/voyagesofsirjame00markrich/page/n293'
		}
	},
	'dampier-1705': {
		id: 'dampier-1705',
		name: 'William Dampier: coins at Aceh in 1688',
		url: 'https://archive.org/details/bim_eighteenth-century_voyages-and-descriptions_dampier-william_1705/page/n143',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Dampier, W.',
			date: '1705',
			title: 'Voyages and Descriptions',
			detail: 'Vol. II, part I, p. 132',
			url: 'https://archive.org/details/bim_eighteenth-century_voyages-and-descriptions_dampier-william_1705/page/n143'
		}
	},
	'marsden-1783': {
		id: 'marsden-1783',
		name: 'William Marsden: Aceh’s gold coin, 1783',
		url: 'https://archive.org/details/10359716bsb',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Marsden, W.',
			date: '1783',
			title: 'The History of Sumatra',
			detail: 'First edition, pp. 139 and 317',
			url: 'https://archive.org/details/10359716bsb'
		}
	},
	'anderson-acheen': {
		id: 'anderson-acheen',
		name: 'John Anderson: Aceh’s gold coin, 1820',
		url: 'https://archive.org/details/acheenandportso00andegoog/page/n234',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Anderson, J.',
			date: '1840',
			title: 'Acheen, and the Ports on the North and East Coasts of Sumatra',
			detail: 'P. 212, note to a record of 1820',
			url: 'https://archive.org/details/acheenandportso00andegoog/page/n234'
		}
	},
	'eic-letters': {
		id: 'eic-letters',
		name: 'East India Company letters: Aceh’s gold coin in 1602 and 1617',
		url: 'https://archive.org/details/lettersreceivedb06east',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'East India Company',
			date: '1902',
			title: 'Letters Received by the East India Company from its Servants in the East',
			detail: 'Vol. III, p. 314 (editor’s note), and vol. VI, p. 20',
			url: 'https://archive.org/details/lettersreceivedb06east'
		}
	},
	'tavernier-money': {
		id: 'tavernier-money',
		name: 'Jean-Baptiste Tavernier: coins of Makassar and Cambodia, 1648',
		url: 'https://archive.org/details/collectionsoftra15tave/page/n310',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Tavernier, J.-B.',
			date: '1684',
			title: 'Collections of Travels through Turky into Persia, and the East-Indies',
			detail: 'Part II, An Account of the Money of Asia, p. 7, and the table of moneys',
			url: 'https://archive.org/details/collectionsoftra15tave/page/n310'
		}
	},
	'groslier-1921': {
		id: 'groslier-1921',
		name: 'George Groslier: the coins of Cambodia',
		url: 'https://archive.org/details/recherchessurles01gros_0/page/n58',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Groslier, G.',
			date: '1921',
			title: 'Recherches sur les Cambodgiens',
			detail: 'Pp. 31–36',
			url: 'https://archive.org/details/recherchessurles01gros_0/page/n58'
		}
	},
	'muller-1917': {
		id: 'muller-1917',
		name: 'Dutch East India Company papers: Cambodia’s money, 1636–1642',
		url: 'https://archive.org/details/deoostindischeco00mull/page/n163',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Muller, H. P. N. (ed.)',
			date: '1917',
			title: 'De Oost-Indische Compagnie in Cambodja en Laos',
			detail: 'Linschoten-Vereeniging XIII, pp. 74, 88, 135 and 266',
			url: 'https://archive.org/details/deoostindischeco00mull/page/n163'
		}
	},
	'hamilton-1727': {
		id: 'hamilton-1727',
		name: 'Alexander Hamilton: Cambodia’s coin, about 1720',
		url: 'https://archive.org/details/b30529190_0002/page/n355',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Hamilton, A.',
			date: '1727',
			title: 'A New Account of the East Indies',
			detail: 'Vol. II, A Table of Weights, pp. 9–10',
			url: 'https://archive.org/details/b30529190_0002/page/n355'
		}
	},
	'lemire-1869': {
		id: 'lemire-1869',
		name: 'Charles Lemire: Cambodia’s money in 1869',
		url: 'https://archive.org/details/cochinehinefran00lemigoog/page/n482',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Lemire, C.',
			date: '1869',
			title: 'Cochinchine française et royaume de Cambodge',
			detail: 'P. 469',
			url: 'https://archive.org/details/cochinehinefran00lemigoog/page/n482'
		}
	},
	'dalrymple-sulu': {
		id: 'dalrymple-sulu',
		name: 'Alexander Dalrymple: cloth money at Sulu, 1761–1764',
		url: 'https://archive.org/details/orientalrepertor01dalr/page/n609',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Dalrymple, A.',
			date: '1793',
			title: 'Oriental Repertory',
			detail: 'Vol. I, pp. 569–570',
			url: 'https://archive.org/details/orientalrepertor01dalr/page/n609'
		}
	},
	'forrest-1779': {
		id: 'forrest-1779',
		name: 'Thomas Forrest: cloth money at Sulu and Maguindanao, 1775–1776',
		url: 'https://archive.org/details/voyagetonewguine00forr/page/n332',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Forrest, T.',
			date: '1779',
			title: 'A Voyage to New Guinea and the Moluccas',
			detail: 'Pp. 295–296 and 344',
			url: 'https://archive.org/details/voyagetonewguine00forr/page/n332'
		}
	},
	'pope-1992': {
		id: 'pope-1992',
		name: 'Pope: the price of cod at Newfoundland, 1623–1702',
		url: 'https://memorial.scholaris.ca/bitstreams/c66122d2-4903-488a-98d8-cdedfd8df258/download',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Pope, P. E.',
			date: '1992',
			title:
				'The South Avalon Planters, 1630 to 1700: Residence, Labour, Demand and Exchange in Seventeenth-Century Newfoundland',
			detail: 'PhD thesis, Memorial University of Newfoundland, table 1.1',
			url: 'https://memorial.scholaris.ca/bitstreams/c66122d2-4903-488a-98d8-cdedfd8df258/download'
		}
	},
	'andrews-1851': {
		id: 'andrews-1851',
		name: 'Andrews: Newfoundland’s exports of dried cod and their value, 1840–50',
		url: 'https://archive.org/details/cihm_64050',
		license: 'Public domain (US Senate documents of 1851 and 1853)',
		ref: {
			type: 'book',
			author: 'Andrews, I. D.',
			date: '1851',
			title:
				'Report on the Trade and Commerce of the British North American Colonies with the United States and Other Countries',
			detail: 'Senate Ex. Doc. no. 23, pp. 474, 480 and 489; for 1850, his report of 1853, p. 582',
			url: 'https://archive.org/details/cihm_64050'
		}
	},
	'murray-1839': {
		id: 'murray-1839',
		name: 'Murray: the price of Newfoundland’s cod, 1834–35',
		url: 'https://archive.org/details/10281079bsb',
		license: 'Public domain (1839)',
		ref: {
			type: 'book',
			author: 'Murray, H.',
			date: '1839',
			title: 'An Historical and Descriptive Account of British America',
			detail: 'vol. 2, p. 311',
			url: 'https://archive.org/details/10281079bsb/page/n318'
		}
	},
	'ryan-1971': {
		id: 'ryan-1971',
		name: 'Ryan: the price of Newfoundland’s dried cod, 1801–1901',
		url: 'https://memorial.scholaris.ca/bitstreams/95c56296-a25d-4825-af33-1d1cc50638a3/download',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Ryan, S.',
			date: '1971',
			title: 'The Newfoundland cod fishery in the nineteenth century',
			detail: 'MA thesis, Memorial University of Newfoundland, tables 15 and 36',
			url: 'https://memorial.scholaris.ca/bitstreams/95c56296-a25d-4825-af33-1d1cc50638a3/download'
		}
	},
	'ryan-1983': {
		id: 'ryan-1983',
		name: 'Ryan: cod at St John’s, 1790–1815',
		url: 'https://journals.lib.unb.ca/index.php/Acadiensis/article/download/11587/12336/15581',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Ryan, S.',
			date: '1983',
			title: 'Fishery to Colony: A Newfoundland Watershed, 1793–1815',
			detail: 'Acadiensis, 12(2)',
			url: 'https://journals.lib.unb.ca/index.php/Acadiensis/article/download/11587/12336/15581'
		}
	},
	'cspc-cod': {
		id: 'cspc-cod',
		name: 'Calendar of State Papers, Colonial: the price of cod at Newfoundland, 1700–29',
		url: 'https://archive.org/details/calendarofstatep1721grea',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Calendar of State Papers, Colonial Series: America and West Indies, 1700–1729',
			detail: 'printed 1910–1937; the commodores’ yearly answers and returns',
			url: 'https://archive.org/details/calendarofstatep1721grea'
		}
	},
	'lydon-2008': {
		id: 'lydon-2008',
		name: 'Lydon: the price of cod at Newfoundland, 1722–75',
		url: 'https://www.librarycompany.org/Economics/PDF%20Files/lydon_web.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Lydon, J. G.',
			date: '2008',
			title:
				'Fish and Flour for Gold, 1600–1800: Southern Europe in the Colonial Balance of Payments',
			detail: 'Library Company of Philadelphia, table 7-1',
			url: 'https://www.librarycompany.org/Economics/PDF%20Files/lydon_web.pdf'
		}
	},
	'hutcheson-2009': {
		id: 'hutcheson-2009',
		name: 'Hutcheson: coins lost in East Anglia, 470–939',
		url: 'https://ueaeprints.uea.ac.uk/19100/1/ARJ_Hutcheson_Thesis.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'The Origins of East Anglian Towns: Coin Loss in the Landscape, AD 470–939',
			date: '2009',
			url: 'https://ueaeprints.uea.ac.uk/19100/1/ARJ_Hutcheson_Thesis.pdf'
		}
	},
	'kushiki-2002': {
		id: 'kushiki-2002',
		name: 'Kushiki: wages and rice prices at Nara, 711–772',
		url: 'https://rekihaku.repo.nii.ac.jp/record/1020/files/kenkyuhokoku_092_02.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: '長屋王家の消費と流通経済',
			date: '2002',
			url: 'https://rekihaku.repo.nii.ac.jp/record/1020/files/kenkyuhokoku_092_02.pdf'
		}
	},
	'sceattas-jmp': {
		id: 'sceattas-jmp',
		name: 'Op den Velde and Metcalf: the early pennies of England and Frisia',
		url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2003/2003a.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title:
				'The Monetary Economy of the Netherlands, c. 690 – c. 715 and the Trade with England: A Study of the Sceattas of Series D',
			date: '2003',
			url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2003/2003a.pdf'
		}
	},
	'robinson-arakan': {
		id: 'robinson-arakan',
		name: 'Robinson: the coins of Arakan',
		url: 'https://orientalnumismaticsociety.org/archive/ONS_077.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Four new coins of the Mrohaung Dynasty of Arakan',
			date: '1982',
			url: 'https://orientalnumismaticsociety.org/archive/ONS_077.pdf'
		}
	},
	'shoku-nihongi': {
		id: 'shoku-nihongi',
		name: 'Shoku Nihongi: the coin in rice and silver, 711–722',
		url: 'https://zh.wikisource.org/wiki/續日本紀/卷第五',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			title: '續日本紀, 卷第五',
			date: '0797',
			url: 'https://zh.wikisource.org/wiki/續日本紀/卷第五'
		}
	},
	'van-vliet-1638': {
		id: 'van-vliet-1638',
		name: 'Van Vliet, Description of the Kingdom of Siam (1638): the tical and the cowrie',
		url: 'https://thesiamsociety.org/wp-content/uploads/2020/02/JSS_007_1b_Ravenswaay_VanVlietsDescriptionOfTheKingdomOfSiam-2.pdf',
		license: 'Translation of 1910, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Van Vliet, J.',
			date: '1910',
			title: 'Description of the Kingdom of Siam (L. F. van Ravenswaay, Trans.; written in 1638)',
			container: 'Journal of the Siam Society',
			volume: '7(1)',
			pages: '95–96',
			url: 'https://thesiamsociety.org/wp-content/uploads/2020/02/JSS_007_1b_Ravenswaay_VanVlietsDescriptionOfTheKingdomOfSiam-2.pdf'
		}
	},
	'kaempfer-siam': {
		id: 'kaempfer-siam',
		name: 'Kaempfer: cowries in Siam in 1690',
		url: 'https://www.ayutthaya-history.com/Misc_Currency1.html',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Ayutthayan Currency',
			date: '2011',
			url: 'https://www.ayutthaya-history.com/Misc_Currency1.html'
		}
	},
	'nachtigal-wadai': {
		id: 'nachtigal-wadai',
		name: 'Nachtigal, Saharâ und Sûdân, vol. 3: money at Abéché in 1873',
		url: 'https://archive.org/details/saharaundsudaner03nach',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			title: 'Saharâ und Sûdân, vol. 3',
			date: '1889',
			url: 'https://archive.org/details/saharaundsudaner03nach'
		}
	},
	'hecquard-1853': {
		id: 'hecquard-1853',
		name: 'Hecquard, Voyage sur la côte et dans l’intérieur de l’Afrique occidentale (1853): guinée cloth in francs, 1850',
		url: 'https://archive.org/details/bub_gb_R6YTAAAAYAAJ',
		license: 'Public domain (published 1853)',
		ref: {
			type: 'book',
			author: 'Hecquard, H.',
			date: '1853',
			title: 'Voyage sur la côte et dans l’intérieur de l’Afrique occidentale',
			detail: 'p. 180',
			url: 'https://archive.org/details/bub_gb_R6YTAAAAYAAJ'
		}
	},
	'carrere-holle-1855': {
		id: 'carrere-holle-1855',
		name: 'Carrère and Holle, De la Sénégambie française (1855): guinée cloth in francs',
		url: 'https://archive.org/details/delasngambie00carr',
		license: 'Public domain (published 1855)',
		ref: {
			type: 'book',
			author: 'Carrère, F. and Holle, P.',
			date: '1855',
			title: 'De la Sénégambie française',
			detail: 'p. 74',
			publisher: 'Firmin Didot',
			url: 'https://archive.org/details/delasngambie00carr'
		}
	},
	'desire-vuillemin-1962': {
		id: 'desire-vuillemin-1962',
		name: 'Désiré-Vuillemin, Essai sur le gommier (1962): guinée cloth in francs, 1891',
		url: 'https://archive.org/details/IA41555608_0004',
		license: 'Copyright; a figure cited as a fact, with a short quote',
		ref: {
			type: 'book',
			author: 'Désiré-Vuillemin, G.',
			date: '1962',
			title: 'Essai sur le gommier et le commerce de la gomme dans les escales du Sénégal',
			detail: 'p. 40',
			url: 'https://archive.org/details/IA41555608_0004'
		}
	},
	'baillaud-1902': {
		id: 'baillaud-1902',
		name: 'Baillaud, Sur les routes du Soudan (1902): guinée cloth in francs, 1895–99',
		url: 'https://archive.org/details/surlesroutesduso00bail',
		license: 'Public domain (published 1902)',
		ref: {
			type: 'book',
			author: 'Baillaud, É.',
			date: '1902',
			title: 'Sur les routes du Soudan',
			detail: 'pp. 30, 43',
			publisher: 'Privat',
			url: 'https://archive.org/details/surlesroutesduso00bail'
		}
	},
	'senegal-soudan-1900': {
		id: 'senegal-soudan-1900',
		name: 'Sénégal-Soudan: agriculture, industrie, commerce (1900): guinée cloth at Kayes',
		url: 'https://archive.org/details/sngalsoudanagri00parigoog',
		license: 'Public domain (published 1900)',
		ref: {
			type: 'book',
			author: 'Colonies du Sénégal et du Soudan',
			date: '1900',
			title: 'Sénégal-Soudan : agriculture, industrie, commerce',
			detail: 'notice for the Exposition universelle, pp. 93–94',
			url: 'https://archive.org/details/sngalsoudanagri00parigoog'
		}
	},
	'denham-1826': {
		id: 'denham-1826',
		name: 'Denham and Clapperton, Narrative of Travels (1826): Bornu’s cotton strips to the dollar, 1823–24',
		url: 'https://archive.org/details/narrativetravel01salagoog',
		license: 'Public domain (published 1826)',
		ref: {
			type: 'book',
			author: 'Denham, D. and Clapperton, H.',
			date: '1826',
			title: 'Narrative of Travels and Discoveries in Northern and Central Africa',
			detail: '2nd ed., vol. 2, pp. 157, 189',
			publisher: 'John Murray',
			url: 'https://archive.org/details/narrativetravel01salagoog'
		}
	},
	'barth-bornu': {
		id: 'barth-bornu',
		name: 'Barth’s Travels, vol. 2: money at Kukawa in 1851',
		url: 'https://www.gutenberg.org/files/76317/76317-h/76317-h.htm',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			title: 'Travels and Discoveries in North and Central Africa, vol. 2',
			date: '1857',
			url: 'https://www.gutenberg.org/files/76317/76317-h/76317-h.htm'
		}
	},
	'coinindia-indo-greek': {
		id: 'coinindia-indo-greek',
		name: 'CoinIndia: the Indian standard of Indo-Greek silver',
		url: 'https://coinindia.com/galleries-apollodotus1.html',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'The Coin Galleries: Bactria: Apollodotus I',
			url: 'https://coinindia.com/galleries-apollodotus1.html'
		}
	},
	'wiki-kalachuri-rupaka': {
		id: 'wiki-kalachuri-rupaka',
		name: 'Wikipedia — Kalachuris of Mahishmati (the weight of the rupaka)',
		url: 'https://en.wikipedia.org/wiki/Kalachuris_of_Mahishmati',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Kalachuris of Mahishmati',
			container: 'Wikipedia',
			retrieved: '2026-12-29',
			url: 'https://en.wikipedia.org/wiki/Kalachuris_of_Mahishmati'
		}
	},
	'wiki-nummus': {
		id: 'wiki-nummus',
		name: 'Wikipedia — Nummus (its rate in gold)',
		url: 'https://en.wikipedia.org/wiki/Nummus',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Nummus',
			container: 'Wikipedia',
			retrieved: '2026-12-29',
			url: 'https://en.wikipedia.org/wiki/Nummus'
		}
	},
	'lakdiva-deccan': {
		id: 'lakdiva-deccan',
		name: 'Lakdiva: gold coins of the Deccan',
		url: 'https://lakdiva.net/nupam/maratha1.html',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Coins of Marathas',
			url: 'https://lakdiva.net/nupam/maratha1.html'
		}
	},
	'lakdiva-kahavanu': {
		id: 'lakdiva-kahavanu',
		name: 'Lakdiva: the gold in the kahavanu, by X-ray',
		url: 'https://coins.lakdiva.org.lk/medievalgold/kahavanu_omrs.html',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Medieval gold kahavanu of Lanka',
			url: 'https://coins.lakdiva.org.lk/medievalgold/kahavanu_omrs.html'
		}
	},
	'macdowall-heraus': {
		id: 'macdowall-heraus',
		name: 'Encyclopaedia Iranica: the tetradrachms of Heraus',
		url: 'https://www.iranicaonline.org/articles/heraus/',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'MacDowall, David W.',
			title: 'Heraus',
			url: 'https://www.iranicaonline.org/articles/heraus/'
		}
	},
	'davidovich-masud': {
		id: 'davidovich-masud',
		name: 'UNESCO, History of Civilizations of Central Asia IV: Masʿud Beg’s reform',
		url: 'https://www.yumpu.com/en/document/view/16564758/history-of-civilizations-of-central-asia-v-4-the-age-of-achievement-/395',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Davidovich, E. A. and Dani, A. H.',
			title: 'Coinage and the monetary system',
			url: 'https://www.yumpu.com/en/document/view/16564758/history-of-civilizations-of-central-asia-v-4-the-age-of-achievement-/395'
		}
	},
	'stein-dinnara': {
		id: 'stein-dinnara',
		name: 'Stein (1900): the dinnāra and the money of Kashmir',
		url: 'https://archive.org/details/dli.pahar.1528/page/n312',
		license: 'Public domain (1900)',
		ref: {
			type: 'book',
			author: 'Stein, M. A.',
			date: '1900',
			title: 'Kalhaṇa’s Rājataraṅgiṇī: A Chronicle of the Kings of Kaśmīr',
			detail: 'vol. II, Note H, pp. 308–328',
			publisher: 'Archibald Constable',
			url: 'https://archive.org/details/dli.pahar.1528/page/n312'
		}
	},
	'groeneveldt-tin': {
		id: 'groeneveldt-tin',
		name: 'Groeneveldt (1880): Chinese accounts of Malacca’s tin',
		url: 'https://archive.org/details/notes-on-the-malay-archipelago',
		license: 'Public domain (published 1880)',
		ref: {
			type: 'book',
			author: 'Groeneveldt, W. P.',
			date: '1880',
			title: 'Notes on the Malay Archipelago and Malacca, compiled from Chinese sources',
			url: 'https://archive.org/details/notes-on-the-malay-archipelago'
		}
	},
	'radner-copper': {
		id: 'radner-copper',
		name: 'Radner (2015): copper and silver in Assyria',
		url: 'https://epub.ub.uni-muenchen.de/26267/',
		license: '© the author; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Radner, K.',
			date: '2015',
			title:
				'A Neo-Assyrian Slave Sale Contract of 725 BC from the Peshdar Plain and the Location of the Palace Herald’s Province',
			container: 'Zeitschrift für Assyriologie',
			volume: '105',
			pages: '192–197',
			url: 'https://epub.ub.uni-muenchen.de/26267/'
		}
	},
	'fedorov-karakhanid': {
		id: 'fedorov-karakhanid',
		name: 'Oriental Numismatic Society: money in the Karakhanid khanates',
		url: 'https://www.orientalnumismaticsociety.org/archive/ONS_173.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Fedorov, M.',
			date: '2002',
			title: 'On the money circulation in the Qarakhanid khaqanate',
			container: 'Oriental Numismatic Society Newsletter',
			volume: '173',
			pages: '3–11',
			url: 'https://www.orientalnumismaticsociety.org/archive/ONS_173.pdf'
		}
	},
	'ming-horse-fair': {
		id: 'ming-horse-fair',
		name: 'The Precious Summary: the Ming horse fair of 1571',
		url: 'https://dokumen.pub/the-precious-summary-a-history-of-the-mongols-from-chinggis-khan-to-the-qing-dynasty-9780231556736.html',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Elverskog, Johan (trans.)',
			title:
				'The Precious Summary: A History of the Mongols from Chinggis Khan to the Qing Dynasty',
			url: 'https://dokumen.pub/the-precious-summary-a-history-of-the-mongols-from-chinggis-khan-to-the-qing-dynasty-9780231556736.html'
		}
	},
	'gellius-frank': {
		id: 'gellius-frank',
		name: 'Gellius and Tenney Frank: the ox and the sheep in early Rome’s fines, and bronze against silver',
		url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/11*.html',
		license: 'Public domain (Frank 1923; the Loeb Gellius of 1927); short quotes',
		ref: {
			type: 'webpage',
			author: 'LacusCurtius',
			title: 'Aulus Gellius, Attic Nights 11.1; T. Frank, A History of Rome (1923), ch. V',
			url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Gellius/11*.html',
			retrieved: '2026-12-31'
		}
	},
	'welsh-law': {
		id: 'welsh-law',
		name: 'The Laws of Howel the Good, and Seebohm on the Welsh cow',
		url: 'https://www.gutenberg.org/ebooks/56145',
		license: 'Public domain (Wade-Evans 1909; Seebohm 1902)',
		ref: {
			type: 'book',
			author: 'Seebohm, F.; Wade-Evans, A. W. (trans.)',
			date: '1902',
			title: 'Tribal Custom in Anglo-Saxon Law',
			detail: 'with Welsh Medieval Law (1909), from Harleian MS 4353',
			publisher: 'Longmans, Green',
			url: 'https://www.gutenberg.org/ebooks/56145',
			retrieved: '2026-12-31'
		}
	},
	'brets-and-scots': {
		id: 'brets-and-scots',
		name: 'The laws of the Brets and Scots: a cow at three ores',
		url: 'https://www.gutenberg.org/ebooks/56145',
		license: 'Public domain (Seebohm 1902)',
		ref: {
			type: 'book',
			author: 'Seebohm, F.',
			date: '1902',
			title: 'Tribal Custom in Anglo-Saxon Law',
			detail: 'Leges inter Brettos et Scottos',
			publisher: 'Longmans, Green',
			url: 'https://www.gutenberg.org/ebooks/56145',
			retrieved: '2026-12-31'
		}
	},
	kugildi: {
		id: 'kugildi',
		name: 'A Lexicon of Medieval Nordic Law: the cow-value (kúgildi) in ells of cloth',
		url: 'https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml',
		license: 'CC BY 4.0',
		ref: {
			type: 'book',
			author: 'Love, J.; Larsson, I.; Djärv, U.; Peel, C.; Simensen, E.',
			date: '2020',
			title: 'A Lexicon of Medieval Nordic Law',
			detail: 'appendix D1',
			publisher: 'Open Book Publishers',
			url: 'https://doi.org/10.11647/OBP.0188',
			retrieved: '2026-12-31'
		}
	},
	'mccooey-2017': {
		id: 'mccooey-2017',
		name: 'McCooey: Iceland’s cow-value (kúgildi) in ells of cloth, before and after it was fixed',
		url: 'https://etheses.bham.ac.uk/id/eprint/7371/',
		license:
			'All rights reserved (thesis, University of Birmingham); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'McCooey, B.',
			date: '2017',
			title: 'Farming Practices in Pre-modern Iceland',
			detail: 'PhD thesis, pp. 80–83',
			publisher: 'University of Birmingham',
			url: 'https://etheses.bham.ac.uk/id/eprint/7371/',
			retrieved: '2027-01-01'
		}
	},
	'vedic-index': {
		id: 'vedic-index',
		name: 'Vedic Index: the cow as the unit of price in the Vedas',
		url: 'https://archive.org/details/vedicindexofname01macduoft',
		license: 'Public domain (1912)',
		ref: {
			type: 'book',
			author: 'Macdonell, A. A.; Keith, A. B.',
			date: '1912',
			title: 'Vedic Index of Names and Subjects',
			detail: 'vol. I, p. 196',
			publisher: 'John Murray',
			url: 'https://archive.org/details/vedicindexofname01macduoft',
			retrieved: '2027-01-01'
		}
	},
	'avasyaka-curni': {
		id: 'avasyaka-curni',
		name: 'The Āvaśyakacūrṇi: a cow for fifty, in a Jain teaching story',
		url: 'https://jainqq.org/explore/006203/123',
		license: 'Public domain (7th-century text, printed in 1928)',
		ref: {
			type: 'book',
			author: 'Jinadāsa Gaṇi Mahattara (attributed)',
			date: '1928',
			title: 'Āvaśyakacūrṇi, part I',
			detail: 'leaf 117',
			publisher: 'Rishabhdev Kesharimal Shvetambar Sanstha, Ratlam',
			url: 'https://jainqq.org/explore/006203/123',
			retrieved: '2027-01-02'
		}
	},
	'jataka-257': {
		id: 'jataka-257',
		name: 'The Jātaka, no. 257: the price of two oxen in a Buddhist birth story',
		url: 'https://ancient-buddhist-texts.net/English-Texts/Jataka/257.htm',
		license: 'Public domain (1895 translation)',
		ref: {
			type: 'book',
			author: 'Rouse, W. H. D. (trans.)',
			date: '1895',
			title: 'The Jātaka, or Stories of the Buddha’s Former Births, vol. II',
			detail: 'no. 257, p. 212',
			publisher: 'Cambridge University Press',
			url: 'https://ancient-buddhist-texts.net/English-Texts/Jataka/257.htm',
			retrieved: '2027-01-01'
		}
	},
	'vendidad-1880': {
		id: 'vendidad-1880',
		name: 'The Vendidad: pledges and fees in oxen, and the commentary’s 12 stērs for one',
		url: 'https://archive.org/details/MullerSacredBooksOfTheEastVolIV1880TheZendAvesta',
		license: 'Public domain (1880)',
		ref: {
			type: 'book',
			author: 'Darmesteter, J. (trans.)',
			date: '1880',
			title: 'The Zend-Avesta, part I: The Vendîdâd',
			detail: 'Sacred Books of the East IV, pp. 35, 85 and 129',
			publisher: 'Clarendon Press',
			url: 'https://archive.org/details/MullerSacredBooksOfTheEastVolIV1880TheZendAvesta',
			retrieved: '2027-01-01'
		}
	},
	'capitulare-saxonicum': {
		id: 'capitulare-saxonicum',
		name: 'The Saxon capitulary of 797 and the Law of the Saxons: the solidus as a year-old ox',
		url: 'https://www.gutenberg.org/ebooks/56145',
		license: 'Public domain (Seebohm 1902)',
		ref: {
			type: 'book',
			author: 'Seebohm, F.',
			date: '1902',
			title: 'Tribal Custom in Anglo-Saxon Law',
			detail: 'ch. VII, section III, The Lex Saxonum',
			publisher: 'Longmans, Green',
			url: 'https://www.gutenberg.org/ebooks/56145',
			retrieved: '2027-01-01'
		}
	},
	'lex-ribuaria': {
		id: 'lex-ribuaria',
		name: 'The Ripuarian Franks’ law: what an ox counted for in solidi',
		url: 'https://www.gutenberg.org/ebooks/56145',
		license: 'Public domain (Seebohm 1902)',
		ref: {
			type: 'book',
			author: 'Seebohm, F.',
			date: '1902',
			title: 'Tribal Custom in Anglo-Saxon Law',
			detail: 'ch. VI, section IV, on Title XXXVI',
			publisher: 'Longmans, Green',
			url: 'https://www.gutenberg.org/ebooks/56145',
			retrieved: '2027-01-01'
		}
	},
	'ridgeway-1892': {
		id: 'ridgeway-1892',
		name: 'Ridgeway: the ox as the measure of worth in Homer and Draco',
		url: 'https://www.gutenberg.org/ebooks/66160',
		license: 'Public domain (1892)',
		ref: {
			type: 'book',
			author: 'Ridgeway, W.',
			date: '1892',
			title: 'The Origin of Metallic Currency and Weight Standards',
			detail: 'ch. I',
			publisher: 'Cambridge University Press',
			url: 'https://www.gutenberg.org/ebooks/66160',
			retrieved: '2026-12-31'
		}
	},
	'aio-cattle': {
		id: 'aio-cattle',
		name: 'Attic Inscriptions Online: what cattle cost at Athens, about 440–350 BCE',
		url: 'https://atticinscriptions.com/papers/aiuk-3',
		license:
			'CC BY-SA 3.0 (the translations online) and CC BY-NC-SA 4.0 (Attic Inscriptions in UK Collections); short quotes',
		ref: {
			type: 'webpage',
			author: 'Lambert, S. D. (ed. and trans.)',
			title: 'Attic Inscriptions Online',
			detail:
				'Thorikos (OR 146), the treasury of Athena in 410/9 BCE (IG I³ 375), Delos in 377–373 BCE (AIUK 3), the Salaminioi (RO 37) and Marathon (SEG 50.168)',
			url: 'https://atticinscriptions.com/',
			retrieved: '2026-12-31'
		}
	},
	'hittite-prices': {
		id: 'hittite-prices',
		name: 'Hittite prices, from the laws',
		url: 'https://dergipark.org.tr/en/download/article-file/782107',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'DergiPark',
			title: 'Hititlerde Gündelik Hayata Dair İktisadi İlişkiler',
			url: 'https://dergipark.org.tr/en/download/article-file/782107'
		}
	},
	'russkaya-pravda': {
		id: 'russkaya-pravda',
		name: 'Russkaya Pravda: what livestock was worth',
		url: 'https://ru.wikisource.org/wiki/Русская_Правда_(Ключевский)',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Ключевский, В. О.',
			title: 'Русская Правда',
			url: 'https://ru.wikisource.org/wiki/Русская_Правда_(Ключевский)'
		}
	},
	'juyan-horses': {
		id: 'juyan-horses',
		name: 'Han slips from Juyan: the price of a horse',
		url: 'https://www.jianshu.com/p/2dffb3a89d20',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Jianshu',
			title: '两汉时期的马匹价格',
			url: 'https://www.jianshu.com/p/2dffb3a89d20'
		}
	},
	'juyan-sheep': {
		id: 'juyan-sheep',
		name: 'Han slips from Juyan: the price of a sheep',
		url: 'https://www.jianshu.com/p/650e7b9fa3be',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Jianshu',
			title: '对于汉代的肉价你有多少了解？',
			url: 'https://www.jianshu.com/p/650e7b9fa3be'
		}
	},
	'ding-horses': {
		id: 'ding-horses',
		name: 'Ding Juntao: the price of a horse under the Tang',
		url: 'https://www.sohu.com/a/618783254_121124715',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Ding Juntao 丁君涛',
			title: 'On the silk and horse trade of the Tang and the Uyghurs',
			url: 'https://www.sohu.com/a/618783254_121124715'
		}
	},
	'battuta-horses': {
		id: 'battuta-horses',
		name: 'Ibn Battuta: the price of a horse in the Golden Horde',
		url: 'https://www.vostlit.info/Texts/rus5/Battuta_2/text1.phtml?id=12573',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Ibn Battuta',
			title: 'Travels, in Tiesenhausen’s translation of 1884',
			url: 'https://www.vostlit.info/Texts/rus5/Battuta_2/text1.phtml?id=12573'
		}
	},
	'trepavlov-horses': {
		id: 'trepavlov-horses',
		name: 'Trepavlov: the Nogais’ horse trade',
		url: 'https://www.reenactor.ru/ARH/PDF/Trepavlov.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Трепавлов, В. В.',
			title: 'On the Nogais’ horse trade with Russia',
			url: 'https://www.reenactor.ru/ARH/PDF/Trepavlov.pdf'
		}
	},
	'trepavlov-sheep': {
		id: 'trepavlov-sheep',
		name: 'Trepavlov: the Nogais’ reckoning in sheep',
		url: 'https://iriran.ru/publications/2602',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Трепавлов, В. В.',
			title: 'История Ногайской Орды',
			detail: '2nd ed., p. 529',
			date: '2016',
			url: 'https://iriran.ru/publications/2602'
		}
	},
	'hsus-livestock': {
		id: 'hsus-livestock',
		name: 'Historical Statistics of the United States: livestock',
		url: 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chK.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'U.S. Bureau of the Census',
			title: 'Historical Statistics of the United States, Colonial Times to 1970, series K 564–582',
			url: 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chK.pdf'
		}
	},
	'farber-cattle': {
		id: 'farber-cattle',
		name: 'Farber: the price of oxen and cows in Babylonia, 1683–1626 BCE',
		url: 'https://knowledge.uchicago.edu/records/nzeh6-a4a58',
		license: 'Copyright thesis; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Farber, H. M.',
			date: '2021',
			title: 'An Examination of Prices and Wages in Babylonia, ca. 2000–1600 B.C.E.',
			detail: 'PhD dissertation, pp. 92–93',
			publisher: 'University of Chicago',
			url: 'https://knowledge.uchicago.edu/records/nzeh6-a4a58',
			retrieved: '2027-01-01'
		}
	},
	'pritchett-1956': {
		id: 'pritchett-1956',
		name: 'Pritchett: the price of cattle on Delos, 190–169 BCE',
		url: 'https://www.ascsa.edu.gr/uploads/media/hesperia/147037.pdf',
		license: 'Copyright; figures cited as facts, with a short quote',
		ref: {
			type: 'article',
			author: 'Pritchett, W. K.',
			date: '1956',
			title: 'The Attic Stelai, Part II',
			publisher: 'Hesperia',
			detail: '25, p. 257',
			url: 'https://www.ascsa.edu.gr/uploads/media/hesperia/147037.pdf',
			retrieved: '2027-01-01'
		}
	},
	'egypt-cow-sales': {
		id: 'egypt-cow-sales',
		name: 'Papyri of Roman Egypt: cows sold in 124 and 128',
		url: 'https://aquila.zaw.uni-heidelberg.de/hgv/17024',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Heidelberger Gesamtverzeichnis der griechischen Papyrusurkunden Ägyptens',
			title: 'P.Sarap. 10 and 11',
			url: 'https://aquila.zaw.uni-heidelberg.de/hgv/17024',
			retrieved: '2027-01-01'
		}
	},
	'diocletian-animals': {
		id: 'diocletian-animals',
		name: 'Diocletian’s edict: the price of animals',
		url: 'https://kark.uib.no/antikk/dias/priceedict.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'University of Bergen',
			title: 'Diocletian’s edict on maximum prices, in translation',
			url: 'https://kark.uib.no/antikk/dias/priceedict.pdf'
		}
	},
	'curtler-1909': {
		id: 'curtler-1909',
		name: 'Curtler: English livestock before 1200',
		url: 'https://www.gutenberg.org/files/16594/16594-h/16594-h.htm',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'Curtler, W. H. R.',
			title: 'A Short History of English Agriculture',
			url: 'https://www.gutenberg.org/files/16594/16594-h/16594-h.htm'
		}
	},
	'fitch-rogers': {
		id: 'fitch-rogers',
		name: 'Thorold Rogers’s English livestock prices, by decade',
		url: 'https://tudorcook.co.uk/blog/wp-content/uploads/2016/01/Meat-and-Status-R-Fitch-Final-V2.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Fitch, R.',
			title: 'Meat and Status, Table 6',
			url: 'https://tudorcook.co.uk/blog/wp-content/uploads/2016/01/Meat-and-Status-R-Fitch-Final-V2.pdf'
		}
	},
	'khalji-prices': {
		id: 'khalji-prices',
		name: 'Prices fixed by Alauddin Khalji at Delhi',
		url: 'https://en.wikipedia.org/wiki/Market_reforms_of_Alauddin_Khalji',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			author: 'Wikipedia',
			title: 'Market reforms of Alauddin Khalji',
			url: 'https://en.wikipedia.org/wiki/Market_reforms_of_Alauddin_Khalji'
		}
	},
	'kiel-1987': {
		id: 'kiel-1987',
		name: 'Kiel 1987: the price of a sheep in the Ottoman Empire',
		url: 'https://isamveri.org/pdfsbv/D007414K/1987/1987_KIELM.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Kiel, M.',
			title: 'On sheep and prices in Ottoman Greece',
			url: 'https://isamveri.org/pdfsbv/D007414K/1987/1987_KIELM.pdf'
		}
	},
	'cape-auctions': {
		id: 'cape-auctions',
		name: 'Cape Historical Data Repository: livestock at auction',
		url: 'https://github.com/leapstellenbosch/cape-historical-data',
		license: 'CC BY 4.0',
		ref: {
			type: 'webpage',
			author: 'Walters, L.; Schoots, J.; Fourie, J.',
			title: 'Cape Historical Data Repository, version 1.2 (doi:10.5281/zenodo.23935169)',
			url: 'https://github.com/leapstellenbosch/cape-historical-data'
		}
	},
	'tamu-cattle': {
		id: 'tamu-cattle',
		name: 'Texas A&M: the value of US cattle, 1985–2016',
		url: 'https://agecoext.tamu.edu/wp-content/uploads/2016/06/USLivestock.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Texas A&M AgriLife Extension',
			title: 'U.S. Livestock',
			url: 'https://agecoext.tamu.edu/wp-content/uploads/2016/06/USLivestock.pdf'
		}
	},
	'nass-livestock': {
		id: 'nass-livestock',
		name: 'USDA: the value of sheep and cattle',
		url: 'https://esmis.nal.usda.gov/sites/default/release-files/795793/agpr0226.txt',
		license: 'Public domain',
		ref: {
			type: 'webpage',
			author: 'USDA, National Agricultural Statistics Service',
			title: 'Agricultural Prices, February 2026, and Meat Animals, 2004 Summary',
			url: 'https://esmis.nal.usda.gov/sites/default/release-files/795793/agpr0226.txt'
		}
	},
	'levshin-1832': {
		id: 'levshin-1832',
		name: 'Levshin 1832: the price of Kazakh sheep in 1827',
		url: 'https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text18.htm',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Лёвшин, А. И.',
			title: 'Описание киргиз-казачьих, или киргиз-кайсацких, орд и степей',
			url: 'https://vostlit.narod.ru/Texts/Dokumenty/M.Asien/XIX/1820-1840/Levschin/text18.htm'
		}
	},
	'valikhanov-1856': {
		id: 'valikhanov-1856',
		name: 'Valikhanov: what a sheep was worth among the Kyrgyz in 1856',
		url: 'https://silkadv.com/en/content/zapiski-o-kirgizah',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Валиханов, Ч. Ч.',
			title: 'Записки о киргизах',
			url: 'https://silkadv.com/en/content/zapiski-o-kirgizah'
		}
	},
	'millward-pul': {
		id: 'millward-pul',
		name: 'Millward: the pul and silver in 1760',
		url: 'https://openlibrary.org/works/OL2715632W',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Millward, J. A.',
			date: '1998',
			title: 'Beyond the Pass: Economy, Ethnicity, and Empire in Qing Central Asia, 1759–1864',
			detail: 'Pp. 66 and 72',
			publisher: 'Stanford University Press',
			url: 'https://openlibrary.org/works/OL2715632W'
		}
	},
	'kostomarov-sable': {
		id: 'kostomarov-sable',
		name: 'Kostomarov: sable at Perm and Kholmogory',
		url: 'https://ru.wikisource.org/wiki/Очерк_торговли_Московского_государства_в_XVI_и_XVII_столетиях_(Костомаров)',
		license: 'Public domain (1857)',
		ref: {
			type: 'book',
			author: 'Костомаров, Н. И.',
			title: 'Очерк торговли Московского государства в XVI и XVII столетиях',
			date: '1857',
			url: 'https://ru.wikisource.org/wiki/Очерк_торговли_Московского_государства_в_XVI_и_XVII_столетиях_(Костомаров)'
		}
	},
	'muller-cloth': {
		id: 'muller-cloth',
		name: 'Müller: cotton cloth as the measure of prices among the Dzungars',
		url: 'https://archive.org/details/mullergfsammlungrussischergeschichte42',
		license: 'Public domain (1758)',
		ref: {
			type: 'book',
			author: 'Müller, G. F.',
			title: 'Sammlung Russischer Geschichte, vol. 3',
			date: '1758',
			url: 'https://archive.org/details/mullergfsammlungrussischergeschichte42'
		}
	},
	'tounsy-darfour': {
		id: 'tounsy-darfour',
		name: 'El-Tounsy: cloth and the dollar in Darfur',
		url: 'https://www.gutenberg.org/ebooks/79165',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'El-Tounsy, Mohammed ibn-Omar',
			title: 'Voyage au Darfour',
			url: 'https://www.gutenberg.org/ebooks/79165'
		}
	},
	'edict-brass': {
		id: 'edict-brass',
		name: 'Diocletian’s price edict of 301: brass and silver',
		url: 'https://kark.uib.no/antikk/dias/priceedict.pdf',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Kropff, Antony',
			title: 'An English translation of the Edict on Maximum Prices',
			url: 'https://kark.uib.no/antikk/dias/priceedict.pdf'
		}
	},
	'miles-cordoba': {
		id: 'miles-cordoba',
		name: 'Tonegawa Collection: the silver in the dirhams of al-Andalus',
		url: 'https://feluses.ucm.es/tone_nota5',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Colección Tonegawa, nota 5',
			url: 'https://feluses.ucm.es/tone_nota5'
		}
	},
	'barkay-malichus': {
		id: 'barkay-malichus',
		name: 'Barkay: the silver coins of the last Nabataean kings',
		url: 'https://www.academia.edu/11133189/The_Coinage_of_the_Nabataean_King_Malichus_II_40_70_AD_',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Barkay, Rachel',
			title: 'The Coinage of the Nabataean King Malichus II (40–70 AD)',
			url: 'https://www.academia.edu/11133189/The_Coinage_of_the_Nabataean_King_Malichus_II_40_70_AD_'
		}
	},
	'laslett-macedonia': {
		id: 'laslett-macedonia',
		name: 'Laslett: the coinage of the kings of Macedon',
		url: 'https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Laslett, Laura',
			title: 'The Making of Philip’s Macedonia',
			url: 'https://ora.ox.ac.uk/objects/uuid:b07e4257-ccd4-4e82-9d11-0eb4e67824e2/files/dwh246s12d'
		}
	},
	'timurid-coinage': {
		id: 'timurid-coinage',
		name: 'Ancient History Sites, “Timurid Coinage and Money”: the weight of the tanga',
		url: 'https://www.ancient-history-sites.com/timurid/context/economy/coinage/',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Ancient History Sites',
			title: 'Timurid Coinage and Money',

			url: 'https://www.ancient-history-sites.com/timurid/context/economy/coinage/'
		}
	},
	'noble-kebek': {
		id: 'noble-kebek',
		name: 'Noble Numismatics, sale 51: the weight of Kebek’s dinar',
		url: 'https://www.noble.com.au/auctions/lot/?id=35595',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Noble Numismatics',
			title: 'Sale 51, lot 4343',

			url: 'https://www.noble.com.au/auctions/lot/?id=35595'
		}
	},
	'yule-balish': {
		id: 'yule-balish',
		name: 'Yule, Cathay and the Way Thither (1866): the weight of a balish',
		url: 'https://dsr.nii.ac.jp/toyobunko/III-2-F-b-2/V-1/page/0390.html.en',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Yule, H.',
			title: 'Cathay and the Way Thither, vol. I',

			url: 'https://dsr.nii.ac.jp/toyobunko/III-2-F-b-2/V-1/page/0390.html.en'
		}
	},
	'album-2011': {
		id: 'album-2011',
		name: 'Album, Checklist of Islamic Coins (2011): standards of silver coins',
		url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
		license: 'Copyright Stephen Album; facts and short quotes cited',
		ref: {
			type: 'book',
			author: 'Album, S.',
			date: '2011',
			title: 'Checklist of Islamic Coins, 3rd edition',
			detail: 'pp. 49, 216, 225–227 and 275–279',
			publisher: 'Stephen Album Rare Coins',
			url: 'https://www.stevealbum.com/pdfs/ChecklistOfIslamicCoins3rdEdition2011Free.pdf',
			retrieved: '2027-01-02'
		}
	},
	'mikolajczyk-1980': {
		id: 'mikolajczyk-1980',
		name: 'Mikołajczyk, Obieg pieniężny w Polsce środkowej (1980): Polish coins in silver and their market rates, 1604–1795',
		url: 'https://bazhum.muzhp.pl/media/texts/acta-archaeologica-lodziensia/1980-numer-28/acta_archaeologica_lodziensia-r1980-t-n28-s7-159.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Mikołajczyk, A.',
			date: '1980',
			title: 'Obieg pieniężny w Polsce środkowej w wiekach od XVI do XVIII',
			detail: 'Acta Archaeologica Lodziensia, 28, pp. 14 and 35',
			publisher: 'Łódzkie Towarzystwo Naukowe',
			url: 'https://bazhum.muzhp.pl/media/texts/acta-archaeologica-lodziensia/1980-numer-28/acta_archaeologica_lodziensia-r1980-t-n28-s7-159.pdf',
			retrieved: '2027-01-02'
		}
	},
	'francisco-olmos-2003': {
		id: 'francisco-olmos-2003',
		name: 'Francisco Olmos, La moneda de la Castilla bajo medieval (2003): the maravedí of account in silver',
		url: 'https://www.ucm.es/data/cont/docs/446-2013-08-22-11%20mone.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Francisco Olmos, J. M. de',
			date: '2003',
			title: 'La moneda de la Castilla bajo medieval: medio de propaganda e instrumento económico',
			detail: 'pp. 290–294',
			publisher: 'Universidad Complutense de Madrid',
			url: 'https://www.ucm.es/data/cont/docs/446-2013-08-22-11%20mone.pdf',
			retrieved: '2027-01-02'
		}
	},
	'desimoni-1887': {
		id: 'desimoni-1887',
		name: 'Desimoni, Le prime monete d’argento della zecca di Genova: the soldo in silver, 1139–1288',
		url: 'https://memoriedigitaliliguri.it/Docs/Biblioteca_Digitale/SB/619ed2f0c43179836ebfd1c242eb3493/Estratti/3a352aa28744431693ae230d23eabd61.pdf',
		license: 'Public domain (19th century; Società Ligure di Storia Patria’s copy)',
		ref: {
			type: 'article',
			author: 'Desimoni, C.',
			date: '1887',
			title: 'Le prime monete d’argento della zecca di Genova ed il loro valore (1139–1493)',
			detail: 'Atti della Società Ligure di Storia Patria, 19, pp. 181 and 198',
			publisher: 'Società Ligure di Storia Patria',
			url: 'https://memoriedigitaliliguri.it/Docs/Biblioteca_Digitale/SB/619ed2f0c43179836ebfd1c242eb3493/Estratti/3a352aa28744431693ae230d23eabd61.pdf',
			retrieved: '2027-01-02'
		}
	},
	'gianazza-2013': {
		id: 'gianazza-2013',
		name: 'Gianazza, La zecca di Milano (2013): assays of Milanese pennies',
		url: 'https://www.sibrium.org/wp-content/uploads/BdNonline_Materiali_12_2013.pdf',
		license: 'Copyright Ministero dei beni culturali; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Gianazza, L.',
			date: '2013',
			title: 'La zecca di Milano (961 – metà sec. XIII)',
			detail: 'Bollettino di Numismatica online, Materiali 12, p. 29',
			publisher: 'Ministero dei beni e delle attività culturali',
			url: 'https://www.sibrium.org/wp-content/uploads/BdNonline_Materiali_12_2013.pdf',
			retrieved: '2027-01-02'
		}
	},
	'mulazzani-1888': {
		id: 'mulazzani-1888',
		name: 'Mulazzani, Studii economici sulle monete di Milano (1888)',
		url: 'https://it.wikisource.org/wiki/Studii_economici_sulle_monete_di_Milano',
		license: 'Public domain (1888; Italian Wikisource)',
		ref: {
			type: 'book',
			author: 'Mulazzani, G.',
			date: '1888',
			title: 'Studii economici sulle monete di Milano',
			detail: 'p. 56',
			url: 'https://it.wikisource.org/wiki/Studii_economici_sulle_monete_di_Milano',
			retrieved: '2027-01-02'
		}
	},
	'botet-1908': {
		id: 'botet-1908',
		name: 'Botet i Sisó, Les monedes catalanes, vol. 1 (1908): Barcelona’s and Valencia’s pennies',
		url: 'https://archive.org/details/lesmonedescatala01boteuoft',
		license: 'Public domain (1908; the author died in 1917)',
		ref: {
			type: 'book',
			author: 'Botet i Sisó, J.',
			date: '1908',
			title: 'Les monedes catalanes',
			detail: 'vol. 1, pp. 4, 28–57 and 250–251',
			publisher: 'Institut d’Estudis Catalans',
			url: 'https://archive.org/details/lesmonedescatala01boteuoft',
			retrieved: '2027-01-02'
		}
	},
	'campaner-1879': {
		id: 'campaner-1879',
		name: 'Campaner, Numismática balear (1879): Majorca’s silver real',
		url: 'https://archive.org/details/numismticbalear00fuergoog',
		license: 'Public domain (1879)',
		ref: {
			type: 'book',
			author: 'Campaner y Fuertes, A.',
			date: '1879',
			title: 'Numismática balear',
			detail: 'pp. 112, 144 and 153–154',
			url: 'https://archive.org/details/numismticbalear00fuergoog',
			retrieved: '2027-01-02'
		}
	},
	'schrotter-1910': {
		id: 'schrotter-1910',
		name: 'Schrötter, Das Geld des siebenjährigen Krieges (1910): Prussia’s coinage standards, 1756–1763',
		url: 'https://archive.org/details/Krieges',
		license: 'Public domain (1910; the author died in 1944)',
		ref: {
			type: 'book',
			author: 'Schrötter, F. Frhr. von',
			date: '1910',
			title:
				'Das preußische Münzwesen im 18. Jahrhundert: Münzgeschichtlicher Teil, vol. 3, Das Geld des siebenjährigen Krieges',
			detail: 'pp. 25–26, 155 and 163',
			publisher: 'Paul Parey, Berlin',
			url: 'https://archive.org/details/Krieges',
			retrieved: '2027-01-02'
		}
	},
	'ibanez-navarra-2': {
		id: 'ibanez-navarra-2',
		name: 'Ibáñez Artica, Catálogo numismático de Navarra II: sanchetes and deniers tournois in 1244',
		url: 'https://dialnet.unirioja.es/descarga/articulo/78976.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Ibáñez Artica, M.',
			title: 'Catálogo numismático de Navarra II: Monetarios',
			detail: 'p. 176',
			url: 'https://dialnet.unirioja.es/descarga/articulo/78976.pdf',
			retrieved: '2027-01-02'
		}
	},
	'wiki-zurich-thaler': {
		id: 'wiki-zurich-thaler',
		name: 'Wikipedia, “Zürich thaler”',
		url: 'https://en.wikipedia.org/wiki/Zürich_thaler',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			author: 'Wikipedia contributors',
			title: 'Zürich thaler',
			publisher: 'Wikimedia Foundation',
			url: 'https://en.wikipedia.org/wiki/Zürich_thaler',
			retrieved: '2027-01-02'
		}
	},
	'sillokwiki-sangpyeong': {
		id: 'sillokwiki-sangpyeong',
		name: 'Academy of Korean Studies, Sillokwiki: Sangpyeong Tongbo, 1678–1680',
		url: 'https://dh.aks.ac.kr/sillokwiki/index.php/상평통보(常平通寶)',
		license: 'Academy of Korean Studies; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Academy of Korean Studies',
			title: '상평통보 (Sangpyeong Tongbo)',
			publisher: 'Sillokwiki',
			url: 'https://dh.aks.ac.kr/sillokwiki/index.php/상평통보(常平通寶)',
			retrieved: '2027-01-02'
		}
	},
	'wiki-tibet-money': {
		id: 'wiki-tibet-money',
		name: 'Wikipedia, “Historical money of Tibet”',
		url: 'https://en.wikipedia.org/wiki/Historical_money_of_Tibet',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			author: 'Wikipedia contributors',
			title: 'Historical money of Tibet',
			publisher: 'Wikimedia Foundation',
			url: 'https://en.wikipedia.org/wiki/Historical_money_of_Tibet',
			retrieved: '2027-01-02'
		}
	},
	'acoriano-oriental-2023': {
		id: 'acoriano-oriental-2023',
		name: 'Açoriano Oriental (2023): the islands’ money against the mainland’s',
		url: 'https://www.acorianooriental.pt/noticia/livro-conta-a-historia-da-moeda-insulana-nos-acores-350655',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Açoriano Oriental',
			date: '2023',
			title: 'Livro conta a história da moeda insulana nos Açores',
			url: 'https://www.acorianooriental.pt/noticia/livro-conta-a-historia-da-moeda-insulana-nos-acores-350655',
			retrieved: '2027-01-02'
		}
	},
	'almeida-1954': {
		id: 'almeida-1954',
		name: 'Almeida: salt bars to the pataca across Ethiopia, 1624–1633',
		url: 'https://archive.org/details/30081001257033',
		license: 'In copyright; figures cited as facts, with a short quote',
		ref: {
			type: 'book',
			author: 'Almeida, Manoel de',
			date: '1954',
			title: 'Some Records of Ethiopia, 1593–1646',
			detail: 'tr. and ed. C. F. Beckingham & G. W. B. Huntingford, Hakluyt Society, p. 44',
			url: 'https://archive.org/details/30081001257033',
			retrieved: '2027-01-02'
		}
	},
	'leyten-2004': {
		id: 'leyten-2004',
		name: 'Leyten: weight and gold of the coins of Samudra-Pasai and Aceh',
		url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2004/2004a.pdf',
		license: 'Free to read; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Leyten, J.',
			date: '2004',
			title:
				'Gold Coins of Samudra-Pasai and Acheh: Their Origin, Name and Weight in a Historical Context',
			detail: 'Jaarboek voor Munt- en Penningkunde 91, pp. 5, 12, 197',
			url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/2004/2004a.pdf',
			retrieved: '2027-01-02'
		}
	},
	'moreland-1923': {
		id: 'moreland-1923',
		name: 'Moreland: old and new pagodas in Spanish dollars, 1621–1656',
		url: 'https://archive.org/details/in.ernet.dli.2015.178889',
		license: 'Public domain in the US (1923); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Moreland, W. H.',
			date: '1923',
			title: 'From Akbar to Aurangzeb',
			detail: 'Appendix D, pp. 332–333',
			url: 'https://archive.org/details/in.ernet.dli.2015.178889',
			retrieved: '2027-01-02'
		}
	},
	'ganesh-2009': {
		id: 'ganesh-2009',
		name: 'Ganesh: the weight of Vijayanagara’s gold coin',
		url: 'https://archive.org/details/studies-in-vijayanagar-coins',
		license: 'In copyright; figures cited as facts, with a short quote',
		ref: {
			type: 'book',
			author: 'Ganesh, K.',
			date: '2009',
			title: 'Studies in Vijayanagar Coins',
			detail: 'pp. 24–26',
			url: 'https://archive.org/details/studies-in-vijayanagar-coins',
			retrieved: '2027-01-02'
		}
	},
	'luschin-1876': {
		id: 'luschin-1876',
		name: 'Luschin: the Vienna pfennig’s silver, 1203–1328',
		url: 'https://archive.org/details/numismatische-zeitschrift_1876_8',
		license: 'Public domain (published 1876)',
		ref: {
			type: 'article',
			author: 'Luschin von Ebengreuth, A.',
			date: '1876',
			title: 'Die Wiener Pfenninge',
			detail: 'Numismatische Zeitschrift 8, pp. 292 and 305–306',
			url: 'https://archive.org/details/numismatische-zeitschrift_1876_8',
			retrieved: '2027-01-02'
		}
	},
	'homan-1916': {
		id: 'homan-1916',
		name: 'Hóman: the silver in Hungary’s pennies, 1000–1325',
		url: 'https://archive.org/details/magyarpnztrt00hm',
		license: 'Public domain (published 1916)',
		ref: {
			type: 'book',
			author: 'Hóman, B.',
			date: '1916',
			title: 'Magyar pénztörténet, 1000–1325',
			detail: 'pp. 187, 212, 263–267, 304–309, 326–328, 404 and 425',
			url: 'https://archive.org/details/magyarpnztrt00hm',
			retrieved: '2027-01-02'
		}
	},
	'wiki-poniatowski-coins': {
		id: 'wiki-poniatowski-coins',
		name: 'Polish Wikipedia: the coins of Stanisław August, 1766–1795',
		url: 'https://pl.wikipedia.org/wiki/Monety_Stanis%C5%82awa_Augusta_Poniatowskiego',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			author: 'Wikipedia contributors',
			title: 'Monety Stanisława Augusta Poniatowskiego',
			publisher: 'Wikimedia Foundation',
			url: 'https://pl.wikipedia.org/wiki/Monety_Stanis%C5%82awa_Augusta_Poniatowskiego',
			retrieved: '2027-01-02'
		}
	},
	'sylhet-records': {
		id: 'sylhet-records',
		name: 'Sylhet District Records: cowries to the rupee at Dacca, 1783–1785',
		url: 'https://archive.org/details/in.ernet.dli.2015.135622',
		license: 'Public domain (Digital Library of India)',
		ref: {
			type: 'book',
			title: 'Sylhet District Records',
			detail: 'letters 208 and 293, pp. 155, 215–216',
			url: 'https://archive.org/details/in.ernet.dli.2015.135622'
		}
	},
	'colebrooke-1817': {
		id: 'colebrooke-1817',
		name: 'Bhāskara’s Līlāvatī (1150), in Colebrooke’s translation: cowries to the silver dramma',
		url: 'https://archive.org/details/algebrawitharith00brahuoft',
		license: 'Public domain (1817)',
		ref: {
			type: 'book',
			author: 'Colebrooke, H. T. (tr.)',
			date: '1817',
			title:
				'Algebra, with Arithmetic and Mensuration, from the Sanscrit of Brahmegupta and Bháscara',
			detail: 'London: John Murray, p. 1, § 2',
			url: 'https://archive.org/details/algebrawitharith00brahuoft'
		}
	},
	'crusafont-2013': {
		id: 'crusafont-2013',
		name: 'Medieval European Coinage 6: The Iberian Peninsula (2013): Barcelona’s penny before 1000',
		url: 'https://www.cambridge.org/9780521260145',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'book',
			author: 'Crusafont, M., Balaguer, A. M. & Grierson, P.',
			date: '2013',
			title: 'Medieval European Coinage 6: The Iberian Peninsula',
			detail: 'Cambridge University Press, pp. 14–15',
			url: 'https://www.cambridge.org/9780521260145'
		}
	},
	'huffman-1995': {
		id: 'huffman-1995',
		name: 'Huffman (1995): the silver of Cologne’s pfennig',
		url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1995_BNJ_65_5.pdf',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'article',
			author: 'Huffman, J. P.',
			date: '1995',
			title:
				'Documentary Evidence of Anglo-German Currency Movement in the Central Middle Ages: Cologne and English Sterling',
			detail: 'British Numismatic Journal 65, pp. 34–35',
			url: 'https://www.britnumsoc.org/publications/Digital%20BNJ/pdfs/1995_BNJ_65_5.pdf'
		}
	},
	'diepenbach-1940': {
		id: 'diepenbach-1940',
		name: 'Diepenbach (1940): Frankfurt’s pfennig at half its old value',
		url: 'https://sbc.org.pl/Content/661786/PDF/Gd37-1940-453_454-0001.pdf',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'article',
			author: 'Diepenbach, W.',
			date: '1940',
			title: 'Ein mittelalterlicher Münzfund am Fuße der rheinseitigen Stadtmauer zu Mainz',
			detail: 'Deutsche Münzblätter 453/454, p. 133',
			url: 'https://sbc.org.pl/Content/661786/PDF/Gd37-1940-453_454-0001.pdf'
		}
	},
	'nordic-law-lexicon-2020': {
		id: 'nordic-law-lexicon-2020',
		name: 'A Lexicon of Medieval Nordic Law (2020): Norway’s counted and weighed marks',
		url: 'https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml',
		license: 'CC BY 4.0',
		ref: {
			type: 'book',
			author: 'Love, J., Larsson, I., Djärv, U., Peel, C. and Simensen, E.',
			date: '2020',
			title: 'A Lexicon of Medieval Nordic Law',
			detail: 'Open Book Publishers, Appendix D1',
			url: 'https://books.openbookpublishers.com/10.11647/obp.0188/appendixD1.xhtml'
		}
	},
	'uio-magnus-penny': {
		id: 'uio-magnus-penny',
		name: 'University Museum of Cultural Heritage, Oslo: Magnus Bareleg’s penny',
		url: 'https://www.dokpro.uio.no/umk_eng/myntherr/mb_hist.html',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'webpage',
			author: 'University Museum of Cultural Heritage, Oslo',
			title: 'Magnus Berføtt’s coinage',
			detail: 'its weight and silver, 1093–1103',
			url: 'https://www.dokpro.uio.no/umk_eng/myntherr/mb_hist.html'
		}
	},
	'zamanillo-1988': {
		id: 'zamanillo-1988',
		name: 'Zamanillo (1988): the weight of Navarre’s pennies, 1134–1234',
		url: 'https://www.culturanavarra.es/uploads/files/Anejo%208/APV8_25_239-245.pdf',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'article',
			author: 'Zamanillo Arizabalo, M. Á.',
			date: '1988',
			title: 'Circulación monetaria y sistemas de pago en Navarra en los siglos X a XIII',
			detail: 'Príncipe de Viana, Anejo 8, p. 242, note 19',
			url: 'https://www.culturanavarra.es/uploads/files/Anejo%208/APV8_25_239-245.pdf'
		}
	},
	'carrasco-2011': {
		id: 'carrasco-2011',
		name: 'Carrasco (2011): the standard of Navarre’s sanchete in 1264',
		url: 'https://www.culturanavarra.es/uploads/files/04_Carrasco%20RPV%20252%20WEB.pdf',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'article',
			author: 'Carrasco, J.',
			date: '2011',
			title: 'El impuesto del monedaje en el reino de Navarra (ca. 1243–1355)',
			detail: 'Príncipe de Viana 252, pp. 81 and 142',
			url: 'https://www.culturanavarra.es/uploads/files/04_Carrasco%20RPV%20252%20WEB.pdf'
		}
	},
	'herlihy-1954': {
		id: 'herlihy-1954',
		name: 'Herlihy, Pisan Coinage and the Monetary Development of Tuscany (1954)',
		url: 'https://archive.org/details/ANSMusNotes1954Vols6to8',
		license: 'CC BY-NC-SA 4.0; facts cited, with short quotes',
		ref: {
			type: 'article',
			author: 'Herlihy, D.',
			date: '1954',
			title: 'Pisan Coinage and the Monetary Development of Tuscany, 1150–1250',
			container: 'American Numismatic Society Museum Notes',
			detail: '6, pp. 143–168',
			url: 'https://archive.org/details/ANSMusNotes1954Vols6to8'
		}
	},
	'herlihy-1958': {
		id: 'herlihy-1958',
		name: 'Herlihy, Pisa in the Early Renaissance (1958): the Pisan penny before 1250',
		url: 'https://archive.org/details/pisainearlyrenai0000herl',
		license: 'Copyright; a fact cited, with a short quote',
		ref: {
			type: 'book',
			author: 'Herlihy, D.',
			date: '1958',
			title: 'Pisa in the Early Renaissance: A Study of Urban Growth',
			detail: 'Yale University Press, p. 63',
			url: 'https://archive.org/details/pisainearlyrenai0000herl'
		}
	},
	'alvares-1881': {
		id: 'alvares-1881',
		name: 'Alvares: salt bars to the drachm of gold in Ethiopia, 1520–1527',
		url: 'https://archive.org/details/narrativeofportu00alvarich',
		license: 'Public domain (1881)',
		ref: {
			type: 'book',
			author: 'Álvares, Francisco',
			date: '1881',
			title: 'Narrative of the Portuguese Embassy to Abyssinia during the Years 1520–1527',
			detail: 'tr. Lord Stanley of Alderley, Hakluyt Society, p. 99',
			url: 'https://archive.org/details/narrativeofportu00alvarich',
			retrieved: '2027-01-02'
		}
	},
	'leo-africanus-1896': {
		id: 'leo-africanus-1896',
		name: 'Leo Africanus: cowries to the ducat at Timbuktu, about 1510',
		url: 'https://archive.org/details/historyanddescr04porygoog',
		license: 'Public domain (1896)',
		ref: {
			type: 'book',
			author: 'Leo Africanus',
			date: '1896',
			title: 'The History and Description of Africa, vol. III',
			detail: 'tr. John Pory (1600), ed. Robert Brown, Hakluyt Society, p. 825',
			url: 'https://archive.org/details/historyanddescr04porygoog',
			retrieved: '2027-01-02'
		}
	},
	'poncet-1709': {
		id: 'poncet-1709',
		name: 'Poncet: salt bars in French livres at Gondar, 1699–1700',
		url: 'https://archive.org/details/bim_eighteenth-century_a-voyage-to-thiopia-ma_poncet-charles-jacques_1709',
		license: 'Public domain (1709)',
		ref: {
			type: 'book',
			author: 'Poncet, Charles Jacques',
			date: '1709',
			title: 'A Voyage to Æthiopia, Made in the Years 1698, 1699, and 1700',
			detail: 'pp. 55–56',
			url: 'https://archive.org/details/bim_eighteenth-century_a-voyage-to-thiopia-ma_poncet-charles-jacques_1709',
			retrieved: '2027-01-02'
		}
	},

	'mangi-yoram-1808': {
		id: 'mangi-yoram-1808',
		name: 'Man’gi yoram (1808): silver counted in coin by Korea’s government, 1752–1784',
		url: 'https://zh.wikisource.org/wiki/萬機要覽',
		license: 'Public domain (1808; Chinese Wikisource)',
		ref: {
			type: 'book',
			author: 'Sim Sanggyu & Sŏ Yŏngbo (eds.)',
			date: '1808',
			title: '萬機要覽 (Man’gi yoram)',
			detail: 'Finance (財用編), parts 4 and 5',
			url: 'https://zh.wikisource.org/wiki/萬機要覽',
			retrieved: '2027-01-02'
		}
	},

	'hafsid-dinar': {
		id: 'hafsid-dinar',
		name: 'Berlin’s Münzkabinett and Classical Numismatic Group: two Hafsid dinars',
		url: 'https://smb.museum-digital.de/object/256927',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Münzkabinett, Staatliche Museen zu Berlin',
			title: 'Hafsiden: Abu ’Amr Uthman',

			url: 'https://smb.museum-digital.de/object/256927'
		}
	},
	'umk-norway': {
		id: 'umk-norway',
		name: 'University of Oslo’s coin cabinet: Harald Hardrada’s penny',
		url: 'https://www.dokpro.uio.no/umk_eng/tidsreise/1055.html',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'University Museum of Cultural Heritage, Oslo',
			title: 'Year 1055',

			url: 'https://www.dokpro.uio.no/umk_eng/tidsreise/1055.html'
		}
	},
	'otto-adelheid': {
		id: 'otto-adelheid',
		name: 'Wikipedia, “Otto Adelheid Pfennig”: its weight',
		url: 'https://en.wikipedia.org/wiki/Otto_Adelheid_Pfennig',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Wikipedia',
			title: 'Otto Adelheid Pfennig',

			url: 'https://en.wikipedia.org/wiki/Otto_Adelheid_Pfennig'
		}
	},
	'nusantara-massa': {
		id: 'nusantara-massa',
		name: 'Wikipedia, “Early Nusantara coins”: the massa’s weight',
		url: 'https://en.wikipedia.org/wiki/Early_Nusantara_coins',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Wikipedia',
			title: 'Early Nusantara coins',

			url: 'https://en.wikipedia.org/wiki/Early_Nusantara_coins'
		}
	},
	'khalili-ilkhanid': {
		id: 'khalili-ilkhanid',
		name: 'Khalili Collections, Islamic Coins: the weights of Ilkhanid silver',
		url: 'https://khalilicollections.org/islamic-coins/',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Khalili Collections',
			date: '2026',
			title: 'Islamic Coins, online catalogue',
			detail: 'weights of the Ilkhanid silver; fineness from Pegolotti, ed. Evans (1936), p. 27',
			url: 'https://khalilicollections.org/islamic-coins/'
		}
	},
	'peng-1994-sichuan': {
		id: 'peng-1994-sichuan',
		name: 'Peng, A Monetary History of China (1994): Sichuan’s paper money in copper cash',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Peng, X.',
			date: '1994',
			title: 'A Monetary History of China',
			detail: 'trans. E. H. Kaplan, pp. 409 and 421–422',
			url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
		}
	},
	'radic-2016': {
		id: 'radic-2016',
		name: 'Radić, Новац српске деспотовине (2016): the Serbian dinar’s weight and fineness',
		url: 'https://fedorabg.bg.ac.rs/fedora/get/o:15800/bdef:Content/get',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Radić, V. R.',
			date: '2016',
			title: 'Новац српске деспотовине',
			detail: 'doctoral thesis, University of Belgrade, pp. 56, 60, 83–95 and 205',
			url: 'https://fedorabg.bg.ac.rs/fedora/get/o:15800/bdef:Content/get'
		}
	},
	'vigne-1840': {
		id: 'vigne-1840',
		name: 'Vigne, A Visit to Ghuzni, Kabul, and Afghanistan (1840): the Kabul rupee in sterling',
		url: 'https://archive.org/details/dli.pahar.0269',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Vigne, G. T.',
			date: '1840',
			title: 'A Personal Narrative of a Visit to Ghuzni, Kabul, and Afghanistan',
			detail: 'p. 373',
			url: 'https://archive.org/details/dli.pahar.0269'
		}
	},
	'bellew-1862': {
		id: 'bellew-1862',
		name: 'Bellew, Journal of a Political Mission to Afghanistan in 1857 (1862): a soldier’s pay in Kabul rupees',
		url: 'https://archive.org/details/in.ernet.dli.2015.69758',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Bellew, H. W.',
			date: '1862',
			title: 'Journal of a Political Mission to Afghanistan in 1857',
			detail: 'p. 354',
			url: 'https://archive.org/details/in.ernet.dli.2015.69758'
		}
	},
	'abdur-rahman-1900': {
		id: 'abdur-rahman-1900',
		name: 'The Life of Abdur Rahman (1900): the Kabul rupee in pence',
		url: 'https://archive.org/details/in.ernet.dli.2015.211005',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Sultan Mahomed Khan (ed.)',
			date: '1900',
			title: 'The Life of Abdur Rahman, Amir of Afghanistan',
			detail: 'vol. 1, p. 203, note',
			url: 'https://archive.org/details/in.ernet.dli.2015.211005'
		}
	},
	'bruce-1804': {
		id: 'bruce-1804',
		name: 'Bruce, Travels to Discover the Source of the Nile (1804): salt bars at Gondar, 1769–70',
		url: 'https://archive.org/details/b22012254_0007',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Bruce, J.',
			date: '1804',
			title: 'Travels to Discover the Source of the Nile',
			detail: '2nd ed., vol. 7, p. 64',
			url: 'https://archive.org/details/b22012254_0007'
		}
	},
	'pearce-1820': {
		id: 'pearce-1820',
		name: 'Pearce, A Small but True Account of the Ways and Manners of the Abyssinians (1820): salt bars at Gondar, about 1814',
		url: 'https://archive.org/details/s6id13658330',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Pearce, N.',
			date: '1820',
			title: 'A Small but True Account of the Ways and Manners of the Abyssinians',
			detail: 'Transactions of the Literary Society of Bombay, vol. 2, p. 57 of the reprint',
			url: 'https://archive.org/details/s6id13658330'
		}
	},
	'pearce-1831': {
		id: 'pearce-1831',
		name: 'Pearce, The Life and Adventures of Nathaniel Pearce (1831): salt bars at Gondar, 1818',
		url: 'https://archive.org/details/lifeandadventur00coffgoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Pearce, N.',
			date: '1831',
			title: 'The Life and Adventures of Nathaniel Pearce',
			detail: 'vol. 2, p. 200',
			url: 'https://archive.org/details/lifeandadventur00coffgoog'
		}
	},
	'gobat-1834': {
		id: 'gobat-1834',
		name: 'Gobat, Journal of a Three Years’ Residence in Abyssinia (1834): salt bars at Gondar, 1830',
		url: 'https://archive.org/details/journalathreeye00leegoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Gobat, S.',
			date: '1834',
			title: 'Journal of a Three Years’ Residence in Abyssinia',
			detail: 'p. 76',
			url: 'https://archive.org/details/journalathreeye00leegoog'
		}
	},
	'ruppell-1840': {
		id: 'ruppell-1840',
		name: 'Rüppell, Reise in Abyssinien (1840): salt bars at Gondar, 1833',
		url: 'https://archive.org/details/reiseinabyssinie02rupp',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Rüppell, E.',
			date: '1840',
			title: 'Reise in Abyssinien',
			detail: 'vol. 2, p. 231',
			url: 'https://archive.org/details/reiseinabyssinie02rupp'
		}
	},
	'combes-tamisier-1838': {
		id: 'combes-tamisier-1838',
		name: 'Combes, Voyage en Abyssinie (1838): salt bars at Gondar, 1836',
		url: 'https://archive.org/details/voyageenabyssin03goog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Combes, E. and Tamisier, M.',
			date: '1838',
			title: 'Voyage en Abyssinie',
			detail: 'vol. 4, p. 111',
			url: 'https://archive.org/details/voyageenabyssin03goog'
		}
	},
	'ferret-galinier-1847': {
		id: 'ferret-galinier-1847',
		name: 'Ferret, Voyage en Abyssinie (1847): salt bars at Gondar, 1839–43, with Lefebvre’s',
		url: 'https://archive.org/details/voyageenabyssin00galigoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Ferret, P. V. A. and Galinier, J. G.',
			date: '1847',
			title: 'Voyage en Abyssinie',
			detail: 'vol. 1, p. 453',
			url: 'https://archive.org/details/voyageenabyssin00galigoog'
		}
	},
	'heuglin-1868': {
		id: 'heuglin-1868',
		name: 'Heuglin, Reise nach Abessinien (1868): salt bars at Gondar, 1862',
		url: 'https://archive.org/details/reisenachabessin00heug',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Heuglin, T. von',
			date: '1868',
			title: 'Reise nach Abessinien',
			detail: 'p. 252',
			url: 'https://archive.org/details/reisenachabessin00heug'
		}
	},
	'raffray-1876': {
		id: 'raffray-1876',
		name: 'Raffray, Abyssinie (1876): salt bars at Gondar, 1873–74',
		url: 'https://archive.org/details/abyssinie00raff',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Raffray, A.',
			date: '1876',
			title: 'Abyssinie',
			detail: 'p. 188',
			url: 'https://archive.org/details/abyssinie00raff'
		}
	},
	'matteucci-1880': {
		id: 'matteucci-1880',
		name: 'Matteucci, In Abissinia (1880): salt bars at Gondar, 1879',
		url: 'https://archive.org/details/inabissiniaviag01mattgoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Matteucci, P.',
			date: '1880',
			title: 'In Abissinia',
			detail: 'p. 168',
			url: 'https://archive.org/details/inabissiniaviag01mattgoog'
		}
	},
	'rohlfs-1883': {
		id: 'rohlfs-1883',
		name: 'Rohlfs, Meine Mission nach Abessinien (1883): salt bars at Gondar, 1881',
		url: 'https://archive.org/details/meinemissionnac00rohlgoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Rohlfs, G.',
			date: '1883',
			title: 'Meine Mission nach Abessinien',
			detail: 'p. 267',
			url: 'https://archive.org/details/meinemissionnac00rohlgoog'
		}
	},
	'powell-cotton-1902': {
		id: 'powell-cotton-1902',
		name: 'Powell-Cotton, A Sporting Trip through Abyssinia (1902): salt bars at Gondar, 1900',
		url: 'https://archive.org/details/sportingtripthro00powe',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Powell-Cotton, P. H. G.',
			date: '1902',
			title: 'A Sporting Trip through Abyssinia',
			detail: 'p. 301',
			url: 'https://archive.org/details/sportingtripthro00powe'
		}
	},
	'norden-1930': {
		id: 'norden-1930',
		name: 'Norden, Durch Abessinien und Erythräa (1930): salt bars at Gondar, about 1929',
		url: 'https://digi.econbiz.de/viewer/fullscreen/1835107648/168',
		license: 'Rights not evaluated; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Norden, H.',
			date: '1930',
			title: 'Durch Abessinien und Erythräa',
			detail: 'p. 144',
			url: 'https://digi.econbiz.de/viewer/fullscreen/1835107648/168'
		}
	},
	'southern-nigeria-1900': {
		id: 'southern-nigeria-1900',
		name: 'Southern Nigeria, Report for 1900: the manilla in pence',
		url: 'https://www.wasc.org.uk/Colonial%20reports/Southern%20Nigeria%20colonial%20report%201900.pdf',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Colonial Office',
			date: '1901',
			title: 'Southern Nigeria: Report for 1900',
			detail: 'Colonial Reports, Annual, no. 353, p. 8',
			url: 'https://www.wasc.org.uk/Colonial%20reports/Southern%20Nigeria%20colonial%20report%201900.pdf'
		}
	},
	'southern-nigeria-1901': {
		id: 'southern-nigeria-1901',
		name: 'Southern Nigeria, Report for 1901: the manilla in pence',
		url: 'https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20reports%20SN/SN%20report%201901.pdf',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Colonial Office',
			date: '1902',
			title: 'Southern Nigeria: Report for 1901',
			detail: 'p. 6',
			url: 'https://www.wasc.org.uk/Nigeria%20history%20docs/Annual%20reports%20SN/SN%20report%201901.pdf'
		}
	},
	'naanen-1993': {
		id: 'naanen-1993',
		name: 'Naanen, Economy within an Economy (1993): manillas to the shilling, 1902–48',
		url: 'https://www.jstor.org/stable/183101',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Naanen, B.',
			date: '1993',
			title:
				'Economy within an Economy: The Manilla Currency, Exchange Rate Instability and Social Conditions in South-Eastern Nigeria, 1900–48',
			detail: 'Journal of African History 34 (3), table 1, p. 431',
			url: 'https://www.jstor.org/stable/183101'
		}
	},
	'tan-2017': {
		id: 'tan-2017',
		name: 'Tan, Monetary Policy in Tang China (2017): a bolt of silk in coins, 725–838',
		url: 'https://www.cuhk.edu.hk/ics/journal/articles/v64p035.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Tan Mei Ah',
			date: '2017',
			title: 'Monetary Policy as Key to State Authority and Income in Tang China',
			detail: 'Journal of Chinese Studies 64, pp. 94–95, note 167',
			url: 'https://www.cuhk.edu.hk/ics/journal/articles/v64p035.pdf'
		}
	},
	'hansen-rong-2013': {
		id: 'hansen-rong-2013',
		name: 'Hansen and Rong, on textiles as money at Turfan (2013): cash to the silver coin and to the bolt of silk, 692',
		url: 'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20XINJIANG%20RONG.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Hansen, V., & Rong, X.',
			date: '2013',
			title: 'How the Residents of Turfan used Textiles as Money, 273–796 CE',
			detail: 'Journal of the Royal Asiatic Society 23 (2), pp. 281–305',
			url: 'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20XINJIANG%20RONG.pdf'
		}
	},
	'hansen-wang-2013': {
		id: 'hansen-wang-2013',
		name: 'Hansen and Wang, on textiles as money on the Silk Road (2013): a bolt of silk in coins, 731–732',
		url: 'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Hansen, V., & Wang, H.',
			date: '2013',
			title: 'Introduction',
			detail: 'Journal of the Royal Asiatic Society 23 (2), pp. 155–163',
			url: 'https://history.yale.edu/sites/default/files/files/VALERIE%20HANSEN%20and%20HELEN%20WANG%20intro.pdf'
		}
	},
	'pallaver-2015': {
		id: 'pallaver-2015',
		name: 'Pallaver, “The African Native Has No Pocket” (2015): cowries to the rupee in Uganda, 1893–1905',
		url: 'https://www.academia.edu/30747439/_The_African_Native_Has_No_Pocket_Monetary_Practices_and_Currency_Transitions_in_Early_Colonial_Uganda',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Pallaver, K.',
			date: '2015',
			title:
				'“The African Native Has No Pocket”: Monetary Practices and Currency Transitions in Early Colonial Uganda',
			detail: 'International Journal of African Historical Studies 48 (3), pp. 481–497, table 1',
			url: 'https://www.academia.edu/30747439/_The_African_Native_Has_No_Pocket_Monetary_Practices_and_Currency_Transitions_in_Early_Colonial_Uganda'
		}
	},
	'pasquier-1987': {
		id: 'pasquier-1987',
		name: 'Pasquier, Le Sénégal au milieu du XIXe siècle (1987): guinée cloth in francs, 1842–55',
		url: 'https://www.sfhom.com/sfhom/theserogerpasquierlesenegal1.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Pasquier, R.',
			date: '1987',
			title: 'Le Sénégal au milieu du XIXe siècle : la crise économique et sociale',
			detail: 'Thesis, Université de Paris-Sorbonne, pp. 191, 268, 916, 930, 2034',
			url: 'https://www.sfhom.com/sfhom/theserogerpasquierlesenegal1.pdf'
		}
	},
	'mage-1868': {
		id: 'mage-1868',
		name: 'Mage, Voyage dans le Soudan occidental (1868): guinée cloth in francs, 1863–64',
		url: 'https://www.gutenberg.org/ebooks/76506',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Mage, E.',
			date: '1868',
			title: 'Voyage dans le Soudan occidental (Sénégambie-Niger)',
			detail: 'Paris: Hachette',
			url: 'https://www.gutenberg.org/ebooks/76506'
		}
	},
	'rojas-1987': {
		id: 'rojas-1987',
		name: 'Rojas, La moneda indígena en México (1987): cotton cloaks in cacao beans',
		url: 'https://revistas.ucm.es/index.php/REAA/article/download/REAA8787110075A/24801/0',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Rojas, J. L. de',
			date: '1987',
			title: 'La moneda indígena en México',
			detail: 'Revista Española de Antropología Americana XVII, pp. 75–88',
			url: 'https://revistas.ucm.es/index.php/REAA/article/download/REAA8787110075A/24801/0'
		}
	},
	'hosler-2003': {
		id: 'hosler-2003',
		name: 'Hosler, Metal Production (2003): copper axe-money in reales, 1548',
		url: 'https://bhroberts.org/records/dMTmWh-0Lgse7/dorothy_hosler_discusses_metal_production_in_postclassic_mesoamerica',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Hosler, D.',
			date: '2003',
			title: 'Metal Production',
			detail: 'In The Postclassic Mesoamerican World, University of Utah Press, pp. 167–169',
			url: 'https://bhroberts.org/records/dMTmWh-0Lgse7/dorothy_hosler_discusses_metal_production_in_postclassic_mesoamerica'
		}
	},
	'oberem-1980': {
		id: 'oberem-1980',
		name: 'Oberem, Los Quijos (1980): the Quijos’ bone beads, about 1595',
		url: 'https://www.ioaotavalo.com.ec/download/pendoneros_n16/',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Oberem, U.',
			date: '1980',
			title:
				'Los Quijos: Historia de la transculturación de un grupo indígena en el Oriente Ecuatoriano',
			detail: 'Pendoneros, 16. Otavalo: Instituto Otavaleño de Antropología, pp. 95 and 203',
			url: 'https://www.ioaotavalo.com.ec/download/pendoneros_n16/'
		}
	},
	'oberem-1958': {
		id: 'oberem-1958',
		name: 'Ortegón’s report on the Quijos (1577), in Oberem (1958): a day’s work in bone beads',
		url: 'https://digi.evifa.de/viewer/image/1552306660907/240/',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Oberem, U.',
			date: '1958',
			title:
				'Diego de Ortegóns Beschreibung der «Gobernación de los Quijos, Zumaco y la Canela»: Ein ethnographischer Bericht aus dem Jahre 1577',
			detail: 'Zeitschrift für Ethnologie, 83, pp. 230–51',
			url: 'https://digi.evifa.de/viewer/image/1552306660907/240/'
		}
	},
	'salomon-2011': {
		id: 'salomon-2011',
		name: 'Salomon, Los señores étnicos de Quito (2011): the Pastos’ bone beads, 1570',
		url: 'https://openlibrary.org/books/OL31294730M',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Salomon, F.',
			date: '2011',
			title: 'Los señores étnicos de Quito en la época de los incas',
			detail:
				'2nd ed. Quito: Instituto Metropolitano de Patrimonio and Universidad Andina Simón Bolívar, pp. 174–75, 361–62 and 386',
			url: 'https://openlibrary.org/books/OL31294730M'
		}
	},
	'calero-1997': {
		id: 'calero-1997',
		name: 'Calero, Chiefdoms under Siege (1997): a day’s forced work about Pasto, 1570',
		url: 'https://openlibrary.org/books/OL987283M',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Calero, L. F.',
			date: '1997',
			title:
				'Chiefdoms under Siege: Spain’s Rule and Native Adaptation in the Southern Colombian Andes, 1535–1700',
			detail: 'Albuquerque: University of New Mexico Press, pp. 33, 39, 70, 74–76, 140 and 199',
			url: 'https://openlibrary.org/books/OL987283M'
		}
	},
	'harlow-1926': {
		id: 'harlow-1926',
		name: 'Harlow, A History of Barbados (1926): sugar by the hundredweight, 1652 and 1663–64',
		url: 'https://archive.org/details/historyofbarbado0000unse',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Harlow, V. T.',
			date: '1926',
			title: 'A History of Barbados, 1625–1685',
			detail: 'Oxford: Clarendon Press, pp. 260, 312–313',
			url: 'https://archive.org/details/historyofbarbado0000unse'
		}
	},
	'bakewell-1989': {
		id: 'bakewell-1989',
		name: 'Bakewell, Mineros de la Montaña Roja (1989): coca by the basket, 1587–1649',
		url: 'https://estadisticas.bcrp.gob.pe/estadisticas/series/documentos/Anexo-CHE-Tomo-II-630.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Bakewell, P.',
			date: '1989',
			title: 'Mineros de la Montaña Roja: El trabajo de los indios en Potosí, 1545–1650',
			detail:
				'Madrid: Alianza, p. 199; as tabulated in Compendio de historia económica del Perú II, BCRP, VI.1.3',
			url: 'https://estadisticas.bcrp.gob.pe/estadisticas/series/documentos/Anexo-CHE-Tomo-II-630.pdf'
		}
	},
	'saguier-peso-hueco': {
		id: 'saguier-peso-hueco',
		name: 'Saguier, Un debate inconcluso en América Latina: the peso hueco in silver',
		url: 'https://www.er-saguier.org/obras/udhielal/pdfs/Tomo_13/0-AG-04.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Saguier, E. R.',
			date: '2004',
			title: 'Un debate inconcluso en América Latina (1600–2000)',
			detail: 'Vol. XIII, ch. 4, pp. 3–4',
			url: 'https://www.er-saguier.org/obras/udhielal/pdfs/Tomo_13/0-AG-04.pdf'
		}
	},
	'ruiz-de-montoya-1639': {
		id: 'ruiz-de-montoya-1639',
		name: 'Ruiz de Montoya, Conquista espiritual (1639): the peso hueco in silver',
		url: 'https://archive.org/details/A1100623',
		license: 'Public domain (1639)',
		ref: {
			type: 'book',
			author: 'Ruiz de Montoya, A.',
			date: '1639',
			title:
				'Conquista espiritual hecha por los religiosos de la Compañía de Jesús en las provincias del Paraguay, Paraná, Uruguay y Tape',
			detail: 'Madrid: Imprenta del Reyno, f. 2',
			url: 'https://archive.org/details/A1100623'
		}
	},
	'urbina-2011': {
		id: 'urbina-2011',
		name: 'Urbina, the alerce in Chiloé (2011): boards in reales, 1740–1842',
		url: 'https://www.redalyc.org/pdf/506/50621641005.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Urbina, M. X.',
			date: '2011',
			title:
				'Análisis histórico-cultural del alerce en la Patagonia septentrional occidental, Chiloé, siglos XVI al XIX',
			detail: 'Magallania 39 (2), pp. 57–73',
			url: 'https://www.redalyc.org/pdf/506/50621641005.pdf'
		}
	},
	'vanegas-2018': {
		id: 'vanegas-2018',
		name: 'Vanegas Durán, Los textiles indígenas en la época colonial (2018): Muisca cloths in gold, 1555–1603',
		url: 'https://www.redalyc.org/pdf/3803/380370401002.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Vanegas Durán, C. M.',
			date: '2018',
			title: 'Los textiles indígenas en la época colonial',
			detail:
				'Historia y Sociedad 35, pp. 33–60; the peso’s weight and the values of 1599–1603 from the author’s thesis (UNAM, 2016)',
			url: 'https://www.redalyc.org/pdf/3803/380370401002.pdf'
		}
	},
	'hudson-1897': {
		id: 'hudson-1897',
		name: 'Hudson, Pomo Wampum Makers (1897): clam-shell beads to the dollar',
		url: 'https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1897-08_30_176',
		license: 'Public domain',
		ref: {
			type: 'article',
			author: 'Hudson, J. W.',
			date: '1897',
			title: 'Pomo Wampum Makers: An Aboriginal Double Standard',
			detail: 'Overland Monthly 30 (176), pp. 101–108',
			url: 'https://archive.org/details/sim_overland-monthly-and-out-west-magazine_1897-08_30_176'
		}
	},
	'sc-gazette-1757': {
		id: 'sc-gazette-1757',
		name: 'The South-Carolina Gazette, price lists: deerskins, 1732–57',
		url: 'https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_the-south-carolina-gaze_march-15-22-1735_60',
		license: 'Public domain',
		ref: {
			type: 'article',
			author: 'The South-Carolina Gazette',
			date: '1757',
			title: 'Prices of the following Goods; Price Current at Charles-Town',
			detail: 'Charles Town, weekly lists of 1732–57, read in 54 issues',
			url: 'https://archive.org/details/per_south-carolina-state-gazette-and-timothys-dail_the-south-carolina-gaze_march-15-22-1735_60'
		}
	},
	'powers-1877': {
		id: 'powers-1877',
		name: 'Powers, Tribes of California (1877): clam-shell beads in dollars',
		url: 'https://archive.org/details/tribescaliforni00powegoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Powers, S.',
			date: '1877',
			title: 'Tribes of California',
			detail: 'Washington: Government Printing Office, p. 336; with Yates 1877 and Kroeber 1925',
			url: 'https://archive.org/details/tribescaliforni00powegoog'
		}
	},
	'mass-records-1853': {
		id: 'mass-records-1853',
		name: 'Records of the Massachusetts Bay colony, corn’s rate for taxes: 1633–85',
		url: 'https://archive.org/details/cu31924026109789',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Shurtleff, N. B., ed.',
			date: '1853',
			title: 'Records of the Governor and Company of the Massachusetts Bay in New England',
			detail: 'Boston: William White, 5 vols; with Felt 1839',
			url: 'https://archive.org/details/cu31924026109789'
		}
	},
	'zeisberger-1910': {
		id: 'zeisberger-1910',
		name: 'Zeisberger, buckskins as money in the Ohio country (1910): 1779–80',
		url: 'https://archive.org/details/zeisbergerhistnaind00zeisrich',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Zeisberger, D.',
			date: '1910',
			title: 'History of the Northern American Indians',
			detail:
				'Written 1779–80; Hulbert, A. B. and Schwarze, W. N., eds., Columbus: Ohio State Archaeological and Historical Society; with Hildreth 1848',
			url: 'https://archive.org/details/zeisbergerhistnaind00zeisrich'
		}
	},
	'houck-1908': {
		id: 'houck-1908',
		name: 'Houck, deerskins as money at St. Louis (1908): 1776–99',
		url: 'https://archive.org/details/historyofmissour02houc',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Houck, L.',
			date: '1908',
			title: 'A History of Missouri, vol. 2',
			detail: 'Chicago: R. R. Donnelley, pp. 238, 259–260; with Billon 1886 and Stoddard 1812',
			url: 'https://archive.org/details/historyofmissour02houc'
		}
	},
	'chaunu-1959': {
		id: 'chaunu-1959',
		name: 'Chaunu, pearls as money at Caracas (1959): 1595',
		url: 'https://books.openedition.org/iheal/5745',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Chaunu, P.',
			date: '1959',
			title: 'Séville et l’Atlantique, 1504–1650: Structures et conjoncture, vol. 1',
			detail: 'Paris: SEVPEN, ch. 12; the council’s minutes in notes 86–88',
			url: 'https://books.openedition.org/iheal/5745'
		}
	},
	'lima-2012-sugar': {
		id: 'lima-2012-sugar',
		name: 'Lima, sugar as money in colonial Brazil (2012): 1614–98',
		url: 'https://www.ie.ufrj.br/images/IE/TDS/2012/008_2012_IE_TD_008.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Lima, F. C. G. C.',
			date: '2012',
			title: 'Sugar and metals as commodity money in colonial Brazil',
			detail: 'IE-UFRJ Discussion Paper 008',
			url: 'https://www.ie.ufrj.br/images/IE/TDS/2012/008_2012_IE_TD_008.pdf'
		}
	},
	'biggs-1922': {
		id: 'biggs-1922',
		name: 'Biggs, a ransom in buckskins on the Wabash (1922): 1788',
		url: 'https://archive.org/details/narrativeofcapti00bigg',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Biggs, W.',
			date: '1922',
			title:
				'Narrative of the Captivity of William Biggs among the Kickapoo Indians in Illinois in 1788',
			detail: 'New York: C. F. Heartman, p. 33',
			url: 'https://archive.org/details/narrativeofcapti00bigg'
		}
	},
	'johnson-papers-5': {
		id: 'johnson-papers-5',
		name: 'Papers of Sir William Johnson, buckskins in traders’ accounts (1927): 1761–63',
		url: 'https://archive.org/details/papersofsirwilli05johnuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Flick, A. C., ed.',
			date: '1927',
			title: 'The Papers of Sir William Johnson, vol. 5',
			detail: 'Albany: University of the State of New York, pp. 347–356',
			url: 'https://archive.org/details/papersofsirwilli05johnuoft'
		}
	},

	'alden-1976': {
		id: 'alden-1976',
		name: 'Alden, cacao prices at Belém do Pará: 1730–50',
		url: 'https://www.jstor.org/stable/986517',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Alden, D.',
			date: '1976',
			title:
				'The significance of cacao production in the Amazon region during the late colonial period: An essay in comparative economic history',
			container: 'Proceedings of the American Philosophical Society',
			volume: '120(2)',
			pages: '103–135',
			url: 'https://www.jstor.org/stable/986517'
		}
	},
	'griswold-1927': {
		id: 'griswold-1927',
		name: 'Fort Wayne trading house, deerskins: 1806–11 (Griswold)',
		url: 'https://archive.org/details/fortwaynegateway0000gris',
		license: 'Public domain (published in the United States in 1927)',
		ref: {
			type: 'book',
			author: 'Griswold, B. J. (Ed.)',
			date: '1927',
			title:
				'Fort Wayne, gateway of the West, 1802–1813: Garrison orderly books, Indian agency account book',
			detail: 'Indiana Historical Collections, Vol. XV; read in the 1973 reprint',
			url: 'https://archive.org/details/fortwaynegateway0000gris'
		}
	},
	'pittsburgh-waste-book': {
		id: 'pittsburgh-waste-book',
		name: 'Pittsburgh Waste Book, deerskins at Pittsburgh: 1759–60',
		url: 'https://digital.library.pitt.edu/islandora/object/pitt%3A31735061278424',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Allen, G.',
			date: '1760',
			title: 'Pittsburgh Waste Book, 19 June 1759 – 19 June 1760',
			detail:
				'Manuscript ledger, Darlington Collection, University of Pittsburgh, images 5, 8, 60, 90 and 120',
			url: 'https://digital.library.pitt.edu/islandora/object/pitt%3A31735061278424'
		}
	},
	'sc-indian-trade-1718': {
		id: 'sc-indian-trade-1718',
		name: 'South Carolina’s Indian trade commissioners, deerskins (1955): 1716–18',
		url: 'https://scdah.sc.gov/research-and-genealogy/resources/native-american-resources',
		license: 'Figures cited as facts',
		ref: {
			type: 'book',
			author: 'McDowell, W. L. (ed.)',
			date: '1955',
			title:
				'Journals of the Commissioners of the Indian Trade, September 20, 1710 – August 29, 1718',
			detail:
				'Columbia: South Carolina Archives Department, pp. 72, 92, 162, 171, 241, 263, 269, 313',
			url: 'https://scdah.sc.gov/research-and-genealogy/resources/native-american-resources'
		}
	},
	'sc-indian-affairs-1754': {
		id: 'sc-indian-affairs-1754',
		name: 'South Carolina’s Indian affairs papers, deerskins (1958): 1741–48',
		url: 'https://scdah.sc.gov/research-and-genealogy/resources/native-american-resources',
		license: 'Figures cited as facts',
		ref: {
			type: 'book',
			author: 'McDowell, W. L. (ed.)',
			date: '1958',
			title: 'Documents Relating to Indian Affairs, May 21, 1750 – August 7, 1754',
			detail: 'Columbia: South Carolina Archives Department, p. 388',
			url: 'https://scdah.sc.gov/research-and-genealogy/resources/native-american-resources'
		}
	},
	'sc-cherokee-trade-1765': {
		id: 'sc-cherokee-trade-1765',
		name: 'South Carolina’s Cherokee trade directors, deerskins (1970): 1757–65',
		url: 'https://scdah.sc.gov/research-and-genealogy/resources/native-american-resources',
		license: 'Figures cited as facts',
		ref: {
			type: 'book',
			author: 'McDowell, W. L. (ed.)',
			date: '1970',
			title: 'Documents Relating to Indian Affairs, 1754–1765',
			detail:
				'Columbia: South Carolina Department of Archives and History, pp. 387, 518–54, 566, 597',
			url: 'https://scdah.sc.gov/research-and-genealogy/resources/native-american-resources'
		}
	},
	'fauvelle-2025': {
		id: 'fauvelle-2025',
		name: 'Fauvelle, Chumash shell beads as money (2025): 1823',
		url: 'https://doi.org/10.1007/s10816-025-09694-9',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Fauvelle, M.',
			date: '2025',
			title: 'The Trade Theory of Money: External Exchange and the Origins of Money',
			detail: 'Journal of Archaeological Method and Theory 32:23, p. 6, citing Woodward 1934',
			url: 'https://doi.org/10.1007/s10816-025-09694-9'
		}
	},
	'swan-1855': {
		id: 'swan-1855',
		name: 'Swan, chalks in the Creek trade (in Schoolcraft 1855): 1791',
		url: 'https://archive.org/details/historicalstatis05scho',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Swan, C.',
			date: '1855',
			title: 'Position and State of Manners and Arts in the Creek, or Muscogee Nation, in 1791',
			detail:
				'In Schoolcraft, H. R., Information Respecting the History, Condition and Prospects of the Indian Tribes, vol. 5, pp. 251–283',
			url: 'https://archive.org/details/historicalstatis05scho'
		}
	},
	'hawkins-1916': {
		id: 'hawkins-1916',
		name: 'Hawkins, chalks in the Creek trade (1916): 1796–97',
		url: 'https://archive.org/details/lettersofbenjami00hawk',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Hawkins, B.',
			date: '1916',
			title: 'Letters of Benjamin Hawkins, 1796–1806',
			detail: 'Savannah: Georgia Historical Society, pp. 229, 262, 270',
			url: 'https://archive.org/details/lettersofbenjami00hawk'
		}
	},
	'haywood-1823': {
		id: 'haywood-1823',
		name: 'Haywood, the State of Franklin’s money (1823): 1785',
		url: 'https://archive.org/details/civilpoliticalhi00hayw',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Haywood, J.',
			date: '1823',
			title: 'The Civil and Political History of the State of Tennessee',
			detail: 'Reprint, Nashville 1891, p. 163; with Ramsey 1853',
			url: 'https://archive.org/details/civilpoliticalhi00hayw'
		}
	},
	'lima-2006-cloth': {
		id: 'lima-2006-cloth',
		name: 'Lima, cloth and cacao as money in Maranhão and Pará (2006): 1653–1741',
		url: 'https://www.repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Lima, A. J. da S.',
			date: '2006',
			title:
				'Do “dinheiro da terra” ao “bom dinheiro”: moeda natural e moeda metálica na Amazônia colonial (1706–1750)',
			detail:
				'Dissertation, Universidade Federal do Pará; the value of 1653 from Vieira in Galante 2009',
			url: 'https://www.repositorio.ufpa.br/bitstream/2011/4221/1/Dissertacao_DinheiroTerraBom.pdf'
		}
	},
	'spanoghe-1997': {
		id: 'spanoghe-1997',
		name: 'Spanoghe, forced-labour wages in the Valley of Mexico (1997): 1530–1633',
		url: 'https://estudiosamericanos.revistas.csic.es/index.php/estudiosamericanos/article/download/398/404/404',
		license: 'CC BY-NC 3.0 ES; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Spanoghe, S.',
			date: '1997',
			title:
				'Los salarios dentro del sistema del repartimiento forzoso en el Valle de México, 1549–1632',
			detail: 'Anuario de Estudios Americanos LIV (1), pp. 43–64',
			url: 'https://estudiosamericanos.revistas.csic.es/index.php/estudiosamericanos/article/download/398/404/404'
		}
	},
	'arroyo-abad-2012': {
		id: 'arroyo-abad-2012',
		name: 'Arroyo Abad, Davies and van Zanden, Between conquest and independence (2012): wages in Mexico City',
		url: 'https://gpih.ucdavis.edu/files/prices-wages-argentina-bolivia_20-05-2012.xls',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Arroyo Abad, L., Davies, E. and van Zanden, J. L.',
			date: '2012',
			title:
				'Between conquest and independence: Real wages and demographic change in Spanish America, 1530–1820',
			detail: 'Explorations in Economic History 49, pp. 149–166, and its data file',
			url: 'https://gpih.ucdavis.edu/files/prices-wages-argentina-bolivia_20-05-2012.xls'
		}
	},
	'borah-cook-1958': {
		id: 'borah-cook-1958',
		name: 'Borah and Cook, Price Trends in Central Mexico (1958): cacao, 1528–40, and wages in it',
		url: 'https://archive.org/details/pricetrendsofsom0000bora',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Borah, W. and Cook, S. F.',
			date: '1958',
			title: 'Price Trends of Some Basic Commodities in Central Mexico, 1531–1570',
			detail: 'Ibero-Americana 40, University of California Press, pp. 36, 45, 77',
			url: 'https://archive.org/details/pricetrendsofsom0000bora'
		}
	},
	'masaki-2025': {
		id: 'masaki-2025',
		name: 'Masaki, The French Invasion of the Upper Senegal River (2025): guinée cloth in francs, 1881–95',
		url: 'https://aeh.uwpress.org/content/wpaeh/53/1/60.full.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Masaki, T.',
			date: '2025',
			title: 'The French Invasion of the Upper Senegal River and Payment Issues, 1880–1900',
			detail: 'African Economic History 53 (1), pp. 66–68, 77',
			url: 'https://aeh.uwpress.org/content/wpaeh/53/1/60.full.pdf'
		}
	},
	'bell-1950': {
		id: 'bell-1950',
		name: 'Bell, The Manilla Token (1950): the redemption of 1948–49',
		url: 'https://archive.org/details/Numismatist1950August',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Bell, A. S.',
			date: '1950',
			title: 'The Manilla Token',
			detail: 'The Numismatist, August 1950, p. 521',
			url: 'https://archive.org/details/Numismatist1950August'
		}
	},
	'hsus-1975-tobacco': {
		id: 'hsus-1975-tobacco',
		name: 'Historical Statistics of the United States (1975): tobacco prices in the Chesapeake 1619–58 and Maryland 1711–75',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/histstatus/pages/1995-1999/61075_1995-1999.pdf',
		license: 'Public domain (US government work)',
		ref: {
			type: 'book',
			author: 'US Census Bureau',
			date: '1975',
			title: 'Historical Statistics of the United States, Colonial Times to 1970, part 2',
			detail: 'Series Z 578–582, pp. 1166–1167, 1198',
			url: 'https://fraser.stlouisfed.org/files/docs/publications/histstatus/pages/1995-1999/61075_1995-1999.pdf',
			retrieved: '2026-12-24'
		}
	},
	'menard-1973': {
		id: 'menard-1973',
		name: 'Menard, Farm Prices of Maryland Tobacco, 1659–1710 (1973)',
		url: 'https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000269/pdf/msa_sc_5881_1_269.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Menard, R. R.',
			date: '1973',
			title: 'Farm Prices of Maryland Tobacco, 1659–1710',
			container: 'Maryland Historical Magazine',
			volume: '68(1)',
			detail: 'pp. 80–85',
			url: 'https://msa.maryland.gov/megafile/msa/speccol/sc5800/sc5881/000001/000000/000269/pdf/msa_sc_5881_1_269.pdf',
			retrieved: '2026-12-24'
		}
	},
	'brock-1880': {
		id: 'brock-1880',
		name: 'Brock, tobacco in Virginia, in the Tenth Census (1880): prices 1739–1788',
		url: 'https://www2.census.gov/library/publications/decennial/1880/vol-03-agriculture/1880v3-22.pdf',
		license: 'Public domain (US government work)',
		ref: {
			type: 'book',
			author: 'Brock, R. A.',
			date: '1883',
			title:
				'Culture and Curing of Tobacco in Virginia, in Tenth Census of the United States, vol. III',
			detail: 'pp. 216–224',
			url: 'https://www2.census.gov/library/publications/decennial/1880/vol-03-agriculture/1880v3-22.pdf',
			retrieved: '2026-12-24'
		}
	},
	'va-act-1755': {
		id: 'va-act-1755',
		name: 'Virginia’s act of 1755 on paying tobacco debts in money (Encyclopedia Virginia)',
		url: 'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-tobacco-debts-in-money-for-this-present-year-1755/',
		license: 'Public domain (a law); transcription by Encyclopedia Virginia',
		ref: {
			type: 'webpage',
			title:
				'An act to enable the inhabitants of this colony to discharge their tobacco debts in money (1755)',
			container: 'Encyclopedia Virginia',
			url: 'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-tobacco-debts-in-money-for-this-present-year-1755/',
			retrieved: '2026-12-24'
		}
	},
	'va-act-1758': {
		id: 'va-act-1758',
		name: 'Virginia’s act of 1758 on paying tobacco debts in money (Encyclopedia Virginia)',
		url: 'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-public-dues-officers-fees-and-other-tobacco-debts-in-money-for-the-ensuing-year-1758/',
		license: 'Public domain (a law); transcription by Encyclopedia Virginia',
		ref: {
			type: 'webpage',
			title:
				'An act to enable the inhabitants of this colony to discharge their public dues, officers’ fees and other tobacco debts in money (1758)',
			container: 'Encyclopedia Virginia',
			url: 'https://encyclopediavirginia.org/primary-documents/an-act-to-enable-the-inhabitants-of-this-colony-to-discharge-their-public-dues-officers-fees-and-other-tobacco-debts-in-money-for-the-ensuing-year-1758/',
			retrieved: '2026-12-24'
		}
	},
	'gpih-korea': {
		id: 'gpih-korea',
		name: 'Jun and Lewis, Korean prices and wages 1696–1910 (GPIH file): rice at Yŏngam 1745–1891',
		url: 'https://gpih.ucdavis.edu/files/Korea_prices_wages_1696-1910.xls',
		license: 'No licence stated (GPIH); the figures are cited as facts',
		ref: {
			type: 'dataset',
			author: 'Jun, S. H.; Lewis, J. B.',
			date: '2007',
			title: 'Korea, prices and wages 1696–1910',
			detail: 'Sheet “Rice 1713-1900”, column C; notes by W. Ambrosini and P. Lindert',
			publisher: 'Global Price and Income History Group, UC Davis',
			url: 'https://gpih.ucdavis.edu/files/Korea_prices_wages_1696-1910.xls',
			retrieved: '2026-12-24'
		}
	},
	'iwahashi-1981': {
		id: 'iwahashi-1981',
		name: 'Iwahashi, prices in early modern Japan (GPIH file): rice at Edo 1652–1863 and Osaka 1701–1867',
		url: 'https://gpih.ucdavis.edu/files/Japan_rice_P_1620-1867.xls',
		license: 'No licence stated (GPIH, checked 2026-12-20); the figures are cited as facts',
		ref: {
			type: 'dataset',
			author: 'Iwahashi, M.',
			date: '1981',
			title: '近世日本物価史の研究 (A Study of the History of Price in Early Modern Japan)',
			detail: 'Appendix table 1, pp. 460–465; sheet “koku of rice”, columns B and J',
			publisher: 'Global Price and Income History Group, UC Davis',
			url: 'https://gpih.ucdavis.edu/files/Japan_rice_P_1620-1867.xls',
			retrieved: '2026-12-24'
		}
	},
	'tankyuclub-kuramai': {
		id: 'tankyuclub-kuramai',
		name: '探究クラブ, on the shogun’s retainers and their rice brokers: the posted price of 1866',
		url: 'https://web.archive.org/web/20250621143451/http://tankyuclub.com/hudasashi/pg144.html',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: '札旦那としての旗本・御家人',
			container: '探究クラブ',
			detail: 'From Kōda Shigetomo, 日本経済史研究, p. 128',
			url: 'https://web.archive.org/web/20250621143451/http://tankyuclub.com/hudasashi/pg144.html',
			retrieved: '2026-12-24'
		}
	},
	'hope-2016': {
		id: 'hope-2016',
		name: 'Hope, Britain and the Fur Trade (2016): beaver at the Hudson’s Bay Company’s sales, 1783–1808',
		url: 'https://web.archive.org/web/20230404220930/http://nrl.northumbria.ac.uk/id/eprint/31598/1/hope.david_phd.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Hope, D.',
			date: '2016',
			title:
				'Britain and the Fur Trade: Commerce and Consumers in the North-Atlantic World, 1783–1821',
			detail: 'doctoral thesis, Northumbria University, pp. 174–175, figure 4.4',
			url: 'https://web.archive.org/web/20230404220930/http://nrl.northumbria.ac.uk/id/eprint/31598/1/hope.david_phd.pdf'
		}
	},
	'simpson-dispatch-1829': {
		id: 'simpson-dispatch-1829',
		name: 'Part of Dispatch from George Simpson, 1829 (1947): the North West Company’s beaver in London, 1792–95',
		url: 'https://archive.org/details/31221012781923',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Rich, E. E. (ed.)',
			date: '1947',
			title: 'Part of Dispatch from George Simpson, 1829',
			detail: 'appendix A, pp. 123–126',
			url: 'https://archive.org/details/31221012781923'
		}
	},
	'dall-1870': {
		id: 'dall-1870',
		name: 'Dall, Alaska and Its Resources (1870), and three others: the Made Beaver in shillings, 1862–68',
		url: 'https://archive.org/details/cihm_14841',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Dall, W. H.',
			date: '1870',
			title: 'Alaska and Its Resources',
			detail: 'p. 104',
			url: 'https://archive.org/details/cihm_14841'
		}
	},
	'petitot-1889': {
		id: 'petitot-1889',
		name: 'Petitot, Quinze ans sous le cercle polaire (1889): the Made Beaver in francs, 1878',
		url: 'https://archive.org/details/cihm_15868',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Petitot, É.',
			date: '1889',
			title: 'Quinze ans sous le cercle polaire',
			detail: 'p. 10',
			url: 'https://archive.org/details/cihm_15868'
		}
	},
	'mcconnell-1891': {
		id: 'mcconnell-1891',
		name: 'McConnell, Yukon and Mackenzie Basins (1891): the Made Beaver in dollars, 1888',
		url: 'https://archive.org/details/cihm_09385',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'McConnell, R. G.',
			date: '1891',
			title: 'Report on an Exploration in the Yukon and Mackenzie Basins, N.W.T.',
			detail: 'Geological Survey of Canada, p. 116 D',
			url: 'https://archive.org/details/cihm_09385'
		}
	},
	'whitney-1896': {
		id: 'whitney-1896',
		name: 'Whitney, On Snow-Shoes to the Barren Grounds (1896): the Made Beaver in cents, 1895',
		url: 'https://archive.org/details/onsnowshoestobar00whituoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Whitney, C.',
			date: '1896',
			title: 'On Snow-Shoes to the Barren Grounds',
			detail: 'p. 162',
			url: 'https://archive.org/details/onsnowshoestobar00whituoft'
		}
	},
	'cameron-1909': {
		id: 'cameron-1909',
		name: 'Cameron, The New North (1909): skins to the dollar, about 1908',
		url: 'https://archive.org/details/newnorthbeingsom00cameuoft',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Cameron, A. D.',
			date: '1909',
			title: 'The New North',
			detail: 'p. 70',
			url: 'https://archive.org/details/newnorthbeingsom00cameuoft'
		}
	},
	'crisis-1833': {
		id: 'crisis-1833',
		name: 'The Crisis (1833–34): the labour note at a discount',
		url: 'https://archive.org/details/letterpresscris00unkngoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Owen, R. and Smith, J. E. (eds)',
			date: '1833',
			title: 'The Crisis',
			detail: 'vol. III, p. 131; vol. IV, p. 96',
			url: 'https://archive.org/details/letterpresscris00unkngoog'
		}
	},
	'van-brabant-1985': {
		id: 'van-brabant-1985',
		name: 'Van Brabant, Exchange Rates in Eastern Europe (1985): the transferable rouble’s basket',
		url: 'https://documents.worldbank.org/curated/en/246281468750306968/pdf/multi0page.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Van Brabant, J. M.',
			date: '1985',
			title: 'Exchange Rates in Eastern Europe: Types, Derivation, and Application',
			detail: 'World Bank Staff Working Paper 778, pp. 41, 48–49',
			url: 'https://documents.worldbank.org/curated/en/246281468750306968/pdf/multi0page.pdf'
		}
	},
	'soviet-economy-1991': {
		id: 'soviet-economy-1991',
		name: 'IMF, World Bank, OECD and EBRD, A Study of the Soviet Economy (1991): the transferable rouble in dollars, 1985–90',
		url: 'https://documents1.worldbank.org/curated/en/308201468147582494/pdf/777730PUB0v10Box377312B00OUO060.pdf',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'IMF, World Bank, OECD and EBRD',
			date: '1991',
			title: 'A Study of the Soviet Economy',
			detail: 'vol. 1, table III.4.5, p. 450',
			url: 'https://documents1.worldbank.org/curated/en/308201468147582494/pdf/777730PUB0v10Box377312B00OUO060.pdf'
		}
	},
	'lenid-island-2020': {
		id: 'lenid-island-2020',
		name: 'Kristinsdóttir, Lénið Ísland (2020): homespun in rigsdaler in the royal accounts, 1627–46',
		url: 'https://opinvisindi.is/server/api/core/bitstreams/a22357c1-8781-454a-919a-f61a926704d0/content',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Kristinsdóttir, K.',
			date: '2020',
			title: 'Lénið Ísland 1541–1683',
			detail: 'doctoral thesis, University of Iceland, pp. 108, 309–313',
			url: 'https://opinvisindi.is/server/api/core/bitstreams/a22357c1-8781-454a-919a-f61a926704d0/content'
		}
	},
	'ross-fur-hunters': {
		id: 'ross-fur-hunters',
		name: 'Ross, The Fur Hunters of the Far West: beaver skins in England, 1818–20',
		url: 'https://archive.org/details/furhuntersofthef001819mbp',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Ross, A.',
			date: '1855',
			title: 'The Fur Hunters of the Far West',
			detail: 'ed. M. M. Quaife (1924), pp. 187–188, 248',
			url: 'https://archive.org/details/furhuntersofthef001819mbp'
		}
	},
	'hbc-select-committee-1857': {
		id: 'hbc-select-committee-1857',
		name: 'Select Committee on the Hudson’s Bay Company (1857): the Made Beaver in shillings',
		url: 'https://archive.org/details/P000347',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'House of Commons',
			date: '1857',
			title: 'Report from the Select Committee on the Hudson’s Bay Company',
			detail: 'evidence of John Rae, 23 February 1857, questions 480–481',
			url: 'https://archive.org/details/P000347'
		}
	},
	'davidson-1918': {
		id: 'davidson-1918',
		name: 'Davidson, The North West Company (1918): beaver from Canada in London, 1802',
		url: 'https://archive.org/details/northwestcompan00davigoog',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Davidson, G. C.',
			date: '1918',
			title: 'The North West Company',
			detail: 'appendices C, D and J, pp. 269–270, 283',
			url: 'https://archive.org/details/northwestcompan00davigoog'
		}
	},
	'carlos-1981': {
		id: 'carlos-1981',
		name: 'Carlos: “fine” beaver at the Hudson’s Bay Company’s sales in London, 1804–08',
		url: 'https://www.cambridge.org/core/journals/journal-of-economic-history/article/causes-and-origins-of-the-north-american-fur-trade-rivalry-18041810/F2B6B70FE77B8080CB03065CCCE5724A',
		license: 'Copyright; figures cited as facts, with a short quote',
		ref: {
			type: 'article',
			author: 'Carlos, A.',
			date: '1981',
			title: 'The Causes and Origins of the North American Fur Trade Rivalry: 1804–1810',
			container: 'Journal of Economic History',
			volume: '41(4)',
			pages: '777–794',
			url: 'https://www.cambridge.org/core/journals/journal-of-economic-history/article/causes-and-origins-of-the-north-american-fur-trade-rivalry-18041810/F2B6B70FE77B8080CB03065CCCE5724A'
		}
	},
	'hbc-token-letter': {
		id: 'hbc-token-letter',
		name: 'Hudson’s Bay Company, letter on its Made Beaver tokens: their value as late as 1910',
		url: 'https://www.coinbooks.org/v22/esylum_v22n01a26.html',
		license: 'Copyright; one figure cited as a fact, with a short quote',
		ref: {
			type: 'webpage',
			author: 'Hudson’s Bay Company',
			title: 'H.B.C. “Made Beavers” (undated letter, transcribed in January 2019)',
			container: 'The E-Sylum, 22(1)',
			url: 'https://www.coinbooks.org/v22/esylum_v22n01a26.html',
			retrieved: '2027-01-02'
		}
	},
	'gray-1809': {
		id: 'gray-1809',
		name: 'Gray, Letters from Canada (1809): beaver skins shipped to Britain, 1803',
		url: 'https://archive.org/details/lettersfromcanad00gray_0',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Gray, H.',
			date: '1809',
			title: 'Letters from Canada',
			detail: 'p. 173',
			url: 'https://archive.org/details/lettersfromcanad00gray_0'
		}
	},
	'mcloughlin-1941': {
		id: 'mcloughlin-1941',
		name: 'The Letters of John McLoughlin (1941): a beaver skin in London, 1827–36',
		url: 'https://archive.org/details/31221012781840',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Rich, E. E. (ed.)',
			date: '1941',
			title: 'The Letters of John McLoughlin, First Series, 1825–38',
			detail: 'introduction by W. K. Lamb, p. lxxvii',
			url: 'https://archive.org/details/31221012781840'
		}
	},
	'innis-1930': {
		id: 'innis-1930',
		name: 'Innis, The Fur Trade in Canada (1930): the Made Beaver in shillings, 1851',
		url: 'https://archive.org/details/FURTRADEINCANADA',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Innis, H. A.',
			date: '1930',
			title: 'The Fur Trade in Canada',
			detail: 'pp. 324, 333',
			url: 'https://archive.org/details/FURTRADEINCANADA'
		}
	},
	'hogendorn-1986': {
		id: 'hogendorn-1986',
		name: 'Hogendorn and Johnson, The Shell Money of the Slave Trade (1986): cowries to gold and sterling in West Africa',
		url: 'https://archive.org/details/shellmoneyofslav0000hoge',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Hogendorn, J. and Johnson, M.',
			date: '1986',
			title: 'The Shell Money of the Slave Trade',
			detail: 'Cambridge University Press, pp. 129–145, with Tables 9.2–9.5',
			url: 'https://archive.org/details/shellmoneyofslav0000hoge'
		}
	},
	'gibson-1964': {
		id: 'gibson-1964',
		name: 'Gibson, The Aztecs Under Spanish Rule (1964): cacao beans to the real, 1540–1700',
		url: 'https://archive.org/details/aztecsunderspani00gibs',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Gibson, C.',
			date: '1964',
			title:
				'The Aztecs Under Spanish Rule: A History of the Indians of the Valley of Mexico, 1519–1810',
			detail: 'Stanford University Press, pp. 128, 358',
			url: 'https://archive.org/details/aztecsunderspani00gibs'
		}
	},
	'gage-1648': {
		id: 'gage-1648',
		name: 'Gage, The English-American (1648): cacao at 120–140 large or 200 small beans to the real, 1625',
		url: 'https://www.gutenberg.org/ebooks/54425',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Gage, T.',
			date: '1648',
			title:
				'The English-American his Travail by Sea and Land: or, a New Survey of the West India’s',
			detail: 'chap. XII (Project Gutenberg ebook 54425)',
			url: 'https://www.gutenberg.org/ebooks/54425'
		}
	},
	'gemelli-1699-6': {
		id: 'gemelli-1699-6',
		name: 'Gemelli Careri, Giro del mondo, vol. 6 (1699): cacao at 60–80 beans to the real in Mexico City, 1697',
		url: 'https://archive.org/details/girodelmondodeld06geme',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Gemelli Careri, G. F.',
			date: '1699',
			title: 'Giro del mondo',
			detail: 'vol. 6 (Naples: Giuseppe Roselli), pp. 5, 55',
			url: 'https://archive.org/details/girodelmondodeld06geme'
		}
	},
	'humboldt-1811-3': {
		id: 'humboldt-1811-3',
		name: 'Humboldt, Political Essay on the Kingdom of New Spain, vol. 3 (1811): cacao at six beans to the sou',
		url: 'https://archive.org/details/10912704bsb',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Humboldt, A. de',
			date: '1811',
			title: 'Political Essay on the Kingdom of New Spain',
			detail: 'trans. J. Black, vol. 3, p. 26',
			url: 'https://archive.org/details/10912704bsb'
		}
	},
	'seeger-1978': {
		id: 'seeger-1978',
		name: 'Seeger, “Media of Exchange in 16th Century New Spain and the Spanish Response” (1978): cacao at 140 beans to the real, 1555',
		url: 'https://doi.org/10.2307/980902',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Seeger, M. L.',
			date: '1978',
			title: 'Media of Exchange in 16th Century New Spain and the Spanish Response',
			container: 'The Americas',
			detail: '35(2), pp. 168–184',
			url: 'https://doi.org/10.2307/980902'
		}
	},
	'merkel-2023': {
		id: 'merkel-2023',
		name: 'Merkel, Oravisjärvi and Kershaw, “Sources of early Islamic silver” (2023): the Umayyad dirham’s fineness',
		url: 'https://doi.org/10.15184/aqy.2023.165',
		license: 'CC BY-NC-ND 4.0; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Merkel, S. W., Oravisjärvi, T., & Kershaw, J.',
			date: '2023',
			title: 'Sources of early Islamic silver: lead isotope analysis of dirhams',
			container: 'Antiquity',
			detail: '97(396), pp. 1564–1580',
			url: 'https://doi.org/10.15184/aqy.2023.165'
		}
	},
	'grierson-doc3-1973': {
		id: 'grierson-doc3-1973',
		name: 'Grierson, Dumbarton Oaks Catalogue of Byzantine Coins, vol. 3 (1973): the histamenon’s fineness, 913–1081',
		url: 'https://archive.org/details/docoins-3',
		license: 'CC BY-NC-ND 4.0 (Dumbarton Oaks); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Grierson, P.',
			date: '1973',
			title:
				'Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 3: Leo III to Nicephorus III, 717–1081',
			detail: 'Part 1, pp. 39–41',
			publisher: 'Dumbarton Oaks'
		}
	},
	'kroll-1993-agora26': {
		id: 'kroll-1993-agora26',
		name: 'Kroll, The Athenian Agora XXVI: The Greek Coins (1993): the end of the Athenian drachm',
		url: 'https://www.ascsa.edu.gr/uploads/media/oa_ebooks/oa_agora/Agora_XXVI.pdf',
		license: 'CC BY-NC-ND (American School of Classical Studies at Athens); short quotes',
		ref: {
			type: 'book',
			author: 'Kroll, J. H.',
			date: '1993',
			title: 'The Athenian Agora, vol. XXVI: The Greek Coins',
			detail: 'pp. 5, 15',
			publisher: 'American School of Classical Studies at Athens'
		}
	},
	'grierson-doc5-1999': {
		id: 'grierson-doc5-1999',
		name: 'Grierson, Dumbarton Oaks Catalogue of Byzantine Coins, vol. 5 (1999): the hyperpyron’s weights and the stavraton',
		url: 'https://archive.org/details/docoins-5',
		license: 'CC BY-NC-ND 4.0 (Dumbarton Oaks); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Grierson, P.',
			date: '1999',
			title:
				'Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 5: Michael VIII to Constantine XI, 1258–1453',
			detail: 'Part 1, pp. 42–46, 214, 230',
			publisher: 'Dumbarton Oaks'
		}
	},
	'morrisson-cheynet-2002': {
		id: 'morrisson-cheynet-2002',
		name: 'Morrisson and Cheynet, Prices and wages in the Byzantine world (wheat and wages in nomismata)',
		url: 'https://archive.org/details/laiou-economic-history-of-byzantium',
		license: 'CC BY-NC-ND 4.0 (Dumbarton Oaks); prices cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Morrisson, C., & Cheynet, J.-C.',
			date: '2002',
			title: 'Prices and wages in the Byzantine world',
			editor: 'A. E. Laiou',
			container:
				'The economic history of Byzantium: From the seventh through the fifteenth century',
			detail: 'Vol. 2',
			pages: '815–878',
			publisher: 'Dumbarton Oaks',
			url: 'https://archive.org/details/laiou-economic-history-of-byzantium'
		}
	},
	'morrisson-2002': {
		id: 'morrisson-2002',
		name: 'Morrisson, Byzantine money (the gold coin’s fineness by reign, from assays)',
		url: 'https://archive.org/details/laiou-economic-history-of-byzantium',
		license: 'CC BY-NC-ND 4.0 (Dumbarton Oaks); a fineness cited as a fact, with a short quote',
		ref: {
			type: 'chapter',
			author: 'Morrisson, C.',
			date: '2002',
			title: 'Byzantine money: Its production and circulation',
			editor: 'A. E. Laiou',
			container:
				'The economic history of Byzantium: From the seventh through the fifteenth century',
			detail: 'Vol. 3',
			pages: '909–966',
			publisher: 'Dumbarton Oaks',
			url: 'https://archive.org/details/laiou-economic-history-of-byzantium'
		}
	},
	'wiki-solidus': {
		id: 'wiki-solidus',
		name: 'Wikipedia — Solidus (coin) (weight and gold content)',
		url: 'https://en.wikipedia.org/wiki/Solidus_(coin)',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Solidus (coin)',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Solidus_(coin)',
			retrieved: '2026-12-06'
		}
	},
	'laughlin-1895': {
		id: 'laughlin-1895',
		name: 'Laughlin, The History of Bimetallism in the United States (1895), Appendix II.A',
		url: 'https://archive.org/details/historyofbimetal00laug',
		license: 'Public domain (1895)',
		ref: {
			type: 'book',
			author: 'Laughlin, J. L.',
			date: '1895',
			title: 'The history of bimetallism in the United States',
			detail:
				'Appendix II.A, “Average ratios of silver to gold, by periods, since 1500”, p. 220, after Soetbeer (1879)',
			publisher: 'D. Appleton',
			url: 'https://archive.org/details/historyofbimetal00laug'
		}
	},
	'wiki-siliqua': {
		id: 'wiki-siliqua',
		name: 'Wikipedia — Siliqua (gold against silver in 301)',
		url: 'https://en.wikipedia.org/wiki/Siliqua',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Siliqua',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Siliqua',
			retrieved: '2026-12-06'
		}
	},
	'cripps-2017': {
		id: 'cripps-2017',
		name: 'Cripps (2017), the structure of prices in the Neo-Sumerian economy (a hired worker’s pay in silver)',
		url: 'https://cdli.earth/articles/cdlj/2017-2',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Cripps, E. L.',
			date: '2017',
			title: 'The structure of prices in the Neo-Sumerian economy (I): barley:silver price ratios',
			container: 'Cuneiform Digital Library Journal',
			volume: '2017:2',
			url: 'https://cdli.earth/articles/cdlj/2017-2'
		}
	},
	'gov-nmw': {
		id: 'gov-nmw',
		name: 'GOV.UK, National Minimum Wage and National Living Wage rates (adult rates, 2009–2026)',
		url: 'https://www.gov.uk/national-minimum-wage-rates',
		license: 'Crown copyright, Open Government Licence v3.0',
		ref: {
			type: 'webpage',
			title: 'National Minimum Wage and National Living Wage rates',
			container: 'GOV.UK',
			url: 'https://www.gov.uk/national-minimum-wage-rates',
			retrieved: '2026-12-14'
		}
	},
	'englund-2011': {
		id: 'englund-2011',
		name: 'Englund (2011), accounting in proto-cuneiform (the archaic daily ration; silver as money by about 2600 BCE)',
		url: 'https://cdli.earth/files-up/publications/englund2011a.pdf',
		license:
			'© Oxford University Press; author’s copy on CDLI; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Englund, R. K.',
			date: '2011',
			title: 'Accounting in proto-cuneiform',
			container: 'The Oxford Handbook of Cuneiform Culture',
			publisher: 'Oxford University Press',
			url: 'https://cdli.earth/files-up/publications/englund2011a.pdf'
		}
	},
	'englund-2012': {
		id: 'englund-2012',
		name: 'Englund (2012), equivalency values of the Ur III period (a shekel of silver for 300 litres of barley)',
		url: 'https://cdli.earth/files-up/publications/englund2012a.pdf',
		license:
			'© Cotsen Institute of Archaeology; author’s copy on CDLI; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Englund, R. K.',
			date: '2012',
			title: 'Equivalency values and the command economy of the Ur III period in Mesopotamia',
			container: 'The Construction of Value in the Ancient World',
			publisher: 'Cotsen Institute of Archaeology Press',
			url: 'https://cdli.earth/files-up/publications/englund2012a.pdf'
		}
	},
	'ross-2023': {
		id: 'ross-2023',
		name: 'Ross & Bettenay (2023), gold and silver: relative values in the ancient past',
		url: 'https://doi.org/10.1017/S0959774323000355',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Ross, J. & Bettenay, L.',
			date: '2023',
			title: 'Gold and silver: relative values in the ancient past',
			container: 'Cambridge Archaeological Journal',
			volume: '34(3)',
			url: 'https://doi.org/10.1017/S0959774323000355'
		}
	},
	'perrin-solon': {
		id: 'perrin-solon',
		name: 'Plutarch, Solon 23.3 (Perrin’s translation and text, Perseus): grain and the ox in Athens, early 6th century BCE',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A2008.01.0060%3Achapter%3D23%3Asection%3D3',
		license: 'CC BY-SA (Perseus Digital Library); short quotes',
		ref: {
			type: 'book',
			author: 'Plutarch; Perrin, B. (trans.)',
			date: '1914',
			title: 'Lives, vol. I: Theseus and Romulus, Lycurgus and Numa, Solon and Publicola',
			detail:
				'Solon 23.3; Perseus Digital Library, canonical-greekLit tlg0007.tlg007.perseus-eng2 and perseus-grc2',
			publisher: 'Perseus Digital Library, Tufts University',
			url: 'https://github.com/PerseusDL/canonical-greekLit',
			retrieved: '2026-12-15'
		}
	},
	'cdli-nbc-6641': {
		id: 'cdli-nbc-6641',
		name: 'NBC 6641 (CDLI P298493): silver spent on gold at 10 shekels a shekel, Drehem, about 2030 BCE',
		url: 'https://cdli.earth/artifacts/298493',
		license: 'CC0 (CDLI transliteration and photograph)',
		ref: {
			type: 'dataset',
			author: 'Cuneiform Digital Library Initiative',
			date: '2008',
			title: 'NBC 6641, P298493',
			detail: 'Ur III, Puzriš-Dagan, Šū-Suen 8; primary publication Garfinkle 2008, Fs Sigrist 64',
			url: 'https://cdli.earth/artifacts/298493',
			retrieved: '2026-12-16'
		}
	},
	'polybius-21': {
		id: 'polybius-21',
		name: 'Polybius 21.32 (Shuckburgh’s translation, Perseus): gold for silver in the Aetolian treaty, 189 BCE',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0234%3Abook%3D21%3Achapter%3D32',
		license: 'CC BY-SA (Perseus Digital Library); short quotes',
		ref: {
			type: 'book',
			author: 'Polybius; Shuckburgh, E. S. (trans.)',
			date: '1889',
			title: 'The Histories of Polybius',
			detail: '21.32; Perseus Digital Library, canonical-greekLit tlg0543.tlg001.perseus-eng2',
			publisher: 'Perseus Digital Library, Tufts University',
			url: 'https://github.com/PerseusDL/canonical-greekLit',
			retrieved: '2026-12-15'
		}
	},
	'rolfe-suetonius-julius': {
		id: 'rolfe-suetonius-julius',
		name: 'Suetonius, The Deified Julius 54 (Rolfe’s translation, LacusCurtius): Caesar’s Gallic gold sold at 3,000 sesterces a pound',
		url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html',
		license: 'Public domain (Loeb, 1913)',
		ref: {
			type: 'book',
			author: 'Suetonius; Rolfe, J. C. (trans.)',
			date: '1913',
			title: 'The Lives of the Caesars, vol. I',
			detail: 'The Deified Julius 54; LacusCurtius',
			publisher: 'Loeb Classical Library; LacusCurtius (B. Thayer)',
			url: 'https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Julius*.html',
			retrieved: '2026-12-15'
		}
	},
	'murray-dem34': {
		id: 'murray-dem34',
		name: 'Demosthenes, Against Phormio 39 (Murray’s translation, Perseus): wheat in Athens, about 335 BCE',
		url: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A1999.01.0074%3Aspeech%3D34%3Asection%3D39',
		license: 'CC BY-SA (Perseus Digital Library); short quotes',
		ref: {
			type: 'book',
			author: 'Demosthenes; Murray, A. T. (trans.)',
			date: '1936',
			title: 'Private Orations XXVII–XL',
			detail:
				'Against Phormio (34) 39; Perseus Digital Library, canonical-greekLit tlg0014.tlg034.perseus-eng2',
			publisher: 'Perseus Digital Library, Tufts University',
			url: 'https://github.com/PerseusDL/canonical-greekLit',
			retrieved: '2026-12-14'
		}
	},
	'rathbone-vonreden-2015': {
		id: 'rathbone-vonreden-2015',
		name: 'Rathbone and von Reden, Mediterranean grain prices in classical antiquity (2015), with papyri from the Duke Databank: wheat in Athens about 400 BCE and in Egypt, 271–61 BCE and 475–698 CE',
		url: 'https://www.taylorfrancis.com/chapters/edit/10.4324/978131585237-10/mediterranean-grain-prices-classical-antiquity-dominic-rathbone-sitta-von-reden',
		license:
			'© Routledge; read from a copy in the user’s cache. Figures cited as facts, with short quotes. The papyri’s texts: Duke Databank of Documentary Papyri, CC BY 3.0',
		ref: {
			type: 'chapter',
			author: 'Rathbone, D.; von Reden, S.',
			date: '2015',
			title: 'Mediterranean grain prices in classical antiquity',
			detail:
				'In R. J. van der Spek, B. van Leeuwen & J. L. van Zanden (eds.), A History of Market Performance, ch. 8, pp. 149–235; Tables 8.1, A8.2 and A8.17. The papyri from papyri.info',
			publisher: 'Routledge',
			url: 'https://www.taylorfrancis.com/chapters/edit/10.4324/978131585237-10/mediterranean-grain-prices-classical-antiquity-dominic-rathbone-sitta-von-reden',
			retrieved: '2026-12-14'
		}
	},
	'eyre-1999': {
		id: 'eyre-1999',
		name: 'Eyre (1999), The village economy in Pharaonic Egypt (grain at 2 deben of copper a khar)',
		url: 'https://www.thebritishacademy.ac.uk/documents/3872/96p033.pdf',
		license:
			'© British Academy 1999, all rights reserved; free PDF; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Eyre, C. J.',
			date: '1999',
			title: 'The village economy in Pharaonic Egypt',
			container: 'Proceedings of the British Academy',
			volume: '96',
			pages: '33–60',
			detail:
				'p. 54 n. 114; the khar of 76.88 litres from Morfini (2019), Leiden thesis, ch. 6, p. 1',
			url: 'https://www.thebritishacademy.ac.uk/documents/3872/96p033.pdf',
			retrieved: '2026-12-14'
		}
	},
	'rademakers-2024': {
		id: 'rademakers-2024',
		name: 'Rademakers, Odler & Auenmüller (2024), copper-based metallurgy in Egypt (the copper deben and its value in silver)',
		url: 'https://escholarship.org/uc/item/6rn017r8',
		license: 'CC BY',
		ref: {
			type: 'article',
			author: 'Rademakers, F., Odler, M. & Auenmüller, J.',
			date: '2024',
			title: 'Copper-based metallurgy (up to 332 BCE)',
			container: 'UCLA Encyclopedia of Egyptology',
			url: 'https://escholarship.org/uc/item/6rn017r8'
		}
	},
	'kleber-2016': {
		id: 'kleber-2016',
		name: 'Kleber (2016), the Kassite gold and post-Kassite silver standards (gold in silver, Babylonia, 14th–7th centuries BCE)',
		url: 'https://www.nino-leiden.nl/publication/silver-money-and-credit',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Kleber, K.',
			date: '2016',
			title: 'The Kassite gold and the post-Kassite silver standards revisited',
			editor: 'K. Kleber & R. Pirngruber',
			container: 'Silver, Money and Credit: A Tribute to Robartus J. van der Spek',
			detail: 'PIHANS 128',
			pages: '39–60',
			publisher: 'Nederlands Instituut voor het Nabije Oosten'
		}
	},
	'gelb-1991': {
		id: 'gelb-1991',
		name: 'Gelb, Steinkeller and Whiting (1991), Earliest Land Tenure Systems in the Near East: Ancient Kudurrus (OIP 104)',
		url: 'https://isac.uchicago.edu/sites/default/files/uploads/shared/docs/oip104_text.pdf',
		license: 'Free download from the publisher; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Gelb, I. J., Steinkeller, P. & Whiting, R. M.',
			date: '1991',
			title: 'Earliest Land Tenure Systems in the Near East: Ancient Kudurrus',
			detail: 'Oriental Institute Publications 104',
			publisher: 'The Oriental Institute of the University of Chicago',
			url: 'https://isac.uchicago.edu/sites/default/files/uploads/shared/docs/oip104_text.pdf'
		}
	},
	'wang-1992': {
		id: 'wang-1992',
		name: 'Wang, Secular Trends of Rice Prices in the Yangzi Delta (1992): rice in Suzhou 1696–1856',
		url: 'https://publishing.cdlib.org/ucpressebooks/view?docId=ft6489p0n6&chunk.id=d0e2119&doc.view=content',
		license:
			'Copyright, free to read in the UC Press E-Books Collection; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Wang, Y.',
			date: '1992',
			title: 'Secular Trends of Rice Prices in the Yangzi Delta, 1638–1935',
			editor: 'T. G. Rawski & L. M. Li',
			container: 'Chinese History in Economic Perspective',
			detail: 'Table 1.1, pp. 40–47',
			publisher: 'University of California Press',
			retrieved: '2026-12-24'
		}
	},
	'weszeli-2010': {
		id: 'weszeli-2010',
		name: 'Weszeli (2010), a boundary stone of Nabû-mukīn-apli (wheat valued in silver, about 964 BCE)',
		url: 'https://shs.cairn.info/revue-d-assyriologie-2010-1-page-99',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Weszeli, M.',
			date: '2010',
			title: 'A new boundary stone of the reign of Nabû-mukīn-apli (978–943 BC)',
			container: 'Revue d’Assyriologie et d’archéologie orientale',
			volume: '104',
			url: 'https://shs.cairn.info/revue-d-assyriologie-2010-1-page-99'
		}
	},
	'dubberstein-1938': {
		id: 'dubberstein-1938',
		name: 'Dubberstein (1938), comparative prices in later Babylonia, 625–400 BCE (emmer, 571 BCE)',
		url: 'https://archive.org/details/IA41548403_0074',
		license:
			'No licence stated (1938 reprint of a 1934 dissertation); figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Dubberstein, W. H.',
			date: '1938',
			title: 'Comparative prices in later Babylonia (625–400 B.C.)',
			container: 'American Journal of Semitic Languages and Literatures',
			volume: '56',
			url: 'https://archive.org/details/IA41548403_0074'
		}
	},
	'hallock-1969': {
		id: 'hallock-1969',
		name: 'Hallock (1969), Persepolis Fortification Tablets (grain valued against sheep, 509–494 BCE)',
		url: 'https://isac.uchicago.edu/research/publications/oip/oip-92-persepolis-fortification-tablets',
		license:
			'© 1969 University of Chicago; free PDF from ISAC; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Hallock, R. T.',
			date: '1969',
			title: 'Persepolis Fortification Tablets',
			detail: 'Oriental Institute Publications 92, pp. 5, 17',
			publisher: 'University of Chicago Press',
			url: 'https://isac.uchicago.edu/research/publications/oip/oip-92-persepolis-fortification-tablets'
		}
	},
	'cameron-1948': {
		id: 'cameron-1948',
		name: 'Cameron (1948), Persepolis Treasury Tablets (workmen’s wages in silver under Xerxes)',
		url: 'https://isac.uchicago.edu/node/3228',
		license:
			'© 1948 University of Chicago; free PDF from ISAC; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Cameron, G. G.',
			date: '1948',
			title: 'Persepolis Treasury Tablets',
			detail: 'Oriental Institute Publications 65, p. 36',
			publisher: 'University of Chicago Press',
			url: 'https://isac.uchicago.edu/node/3228'
		}
	},
	'wiki-achaemenid': {
		id: 'wiki-achaemenid',
		name: 'Wikipedia — Achaemenid coinage (a soldier’s month at a daric)',
		url: 'https://en.wikipedia.org/wiki/Achaemenid_coinage',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Achaemenid coinage',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Achaemenid_coinage',
			retrieved: '2026-12-14'
		}
	},
	'silver-kbr': {
		id: 'silver-kbr',
		name: 'SILVER (KBR, Brussels): Athens, silver, didrachms (Wappenmünzen) (545–515 BCE), with Kroll (1993)',
		url: 'https://silver.kbr.be/Athens,_silver,_didrachms_(Wappenm%C3%BCnzen)_(545-515_BCE)',
		license: 'CC BY 4.0',
		ref: {
			type: 'webpage',
			title: 'Athens, silver, didrachms (Wappenmünzen) (545-515 BCE)',
			container: 'SILVER',
			url: 'https://silver.kbr.be/Athens,_silver,_didrachms_(Wappenm%C3%BCnzen)_(545-515_BCE)',
			retrieved: '2026-12-16'
		}
	},
	'wiki-attic': {
		id: 'wiki-attic',
		name: 'Wikipedia — Attic weight, Tetradrachm, Medimnos, Ancient drachma and Economy of ancient Greece (silver, wheat and wages)',
		url: 'https://en.wikipedia.org/wiki/Attic_weight',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Attic weight',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Attic_weight',
			retrieved: '2026-12-07'
		}
	},
	'wiki-venlira': {
		id: 'wiki-venlira',
		name: 'Wikipedia — Venetian lira (its silver, 1578–1848)',
		url: 'https://en.wikipedia.org/wiki/Venetian_lira',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Venetian lira',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Venetian_lira',
			retrieved: '2026-12-07'
		}
	},
	'zanetti-1775': {
		id: 'zanetti-1775',
		name: 'Zanetti, Nuova raccolta delle monete e zecche d’Italia (1775), vol. 1: the Florentine florin’s value in soldi, 1252–1533',
		url: 'https://archive.org/details/nuovaraccoltadel01zane',
		license: 'Public domain (1775)',
		ref: {
			type: 'book',
			author: 'Zanetti, G. A.',
			date: '1775',
			title: 'Nuova raccolta delle monete e zecche d’Italia',
			detail:
				'vol. 1, “Riflessioni sulle cause dell’accrescimento di valuta del fiorino d’oro”, pp. 289–291',
			publisher: 'Lelio dalla Volpe, Bologna',
			url: 'https://archive.org/details/nuovaraccoltadel01zane'
		}
	},
	'papadopoli-1893': {
		id: 'papadopoli-1893',
		name: 'Papadopoli, Le monete di Venezia (1893), vol. 1: the gold ducat’s value in lire, 1284–1472',
		url: 'https://www.gutenberg.org/ebooks/30164',
		license: 'Public domain (1893; Project Gutenberg)',
		ref: {
			type: 'book',
			author: 'Papadopoli Aldobrandini, N.',
			date: '1893',
			title: 'Le monete di Venezia descritte ed illustrate',
			detail: 'vol. 1, appendix: the gold ducat’s value in lire',
			publisher: 'F. Ongania, Venice',
			url: 'https://www.gutenberg.org/ebooks/30164'
		}
	},
	'wiki-tuscany': {
		id: 'wiki-tuscany',
		name: 'Wikipedia — Tuscan fiorino and Tuscan lira',
		url: 'https://en.wikipedia.org/wiki/Tuscan_fiorino',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Tuscan fiorino',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Tuscan_fiorino',
			retrieved: '2026-12-07'
		}
	},
	'wiki-guilder': {
		id: 'wiki-guilder',
		name: 'Wikipedia — Dutch guilder (the gulden of 1434)',
		url: 'https://en.wikipedia.org/wiki/Dutch_guilder',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Dutch guilder',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Dutch_guilder',
			retrieved: '2026-12-07'
		}
	},
	'enwiki-pound-scots': {
		id: 'enwiki-pound-scots',
		name: 'Wikipedia — Pound Scots (its ratio to sterling, 1460–1707)',
		url: 'https://en.wikipedia.org/wiki/Pound_Scots',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Pound Scots',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Pound_Scots',
			retrieved: '2026-12-11'
		}
	},
	'gibson-smout-1995': {
		id: 'gibson-smout-1995',
		name: 'Gibson and Smout, Prices, Food and Wages in Scotland (1995): food, drink, shoes and candles, 1503–1714',
		url: 'https://doi.org/10.1017/CBO9780511470578',
		license:
			'Copyright Cambridge University Press; figures cited as facts. Aberdeen’s shoes, boots, oatbread and candles are from the authors’ database, free to use with a reference to its URL (http://www.ex.ac.uk/~ajgibson/scotdata/scot_database_home.html)',
		ref: {
			type: 'book',
			author: 'Gibson, A. J. S., & Smout, T. C.',
			date: '1995',
			title: 'Prices, food and wages in Scotland, 1550–1780',
			publisher: 'Cambridge University Press',
			url: 'https://doi.org/10.1017/CBO9780511470578'
		}
	},
	'buttikofer-1890': {
		id: 'buttikofer-1890',
		name: 'Büttikofer, Reisebilder aus Liberia (1890): Liberian paper, 1880–1889',
		url: 'https://archive.org/details/reisebilderausli02btti',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Büttikofer, J.',
			date: '1890',
			title: 'Reisebilder aus Liberia, vol. 2',
			container: 'Leiden: E. J. Brill',
			detail: 'pp. 92–93',
			url: 'https://archive.org/details/reisebilderausli02btti'
		}
	},
	'chen-silver-2026': {
		id: 'chen-silver-2026',
		name: 'Chen, Li, Pang and Zi (2026), after Lin: cash to the tael of silver, 1798–1869',
		url: 'https://repository.graduateinstitute.ch/record/322177/files/HEIDWP24-2026.pdf',
		license: '© the authors (free to read online); figures read off a chart and cited as facts',
		ref: {
			type: 'report',
			author: 'Chen, T., Li, J., Pang, C. and Zi, Y.',
			date: '2026',
			title:
				'A Thirst for Silver: Trade Shock, Taxation, and Local Unrest in Nineteenth-Century China',
			container:
				'Graduate Institute of International and Development Studies, Geneva, Working Paper HEIDWP24-2026',
			detail: 'Figure 3, from Lin’s series, and appendix A.2',
			url: 'https://repository.graduateinstitute.ch/record/322177/files/HEIDWP24-2026.pdf'
		}
	},
	'kruse-1808': {
		id: 'kruse-1808',
		name: 'Kruse’s Hamburg handbook (1808): the złoty from 1766, and in Prussian Warsaw',
		url: 'https://archive.org/details/10227426bsb',
		license: 'Public domain (1808)',
		ref: {
			type: 'book',
			author: 'Kruse, J. E.',
			date: '1808',
			title: 'Allgemeiner und besonders Hamburgischer Contorist',
			detail: 'pp. 442, “Polen”, and 552, “Warschau”',
			url: 'https://archive.org/details/10227426bsb/page/n581'
		}
	},
	'allen-2007': {
		id: 'allen-2007',
		name: 'Allen et al. (2007): cash to the tael by a store’s books near Peking, 1807–1852',
		url: 'https://ora.ox.ac.uk/objects/uuid:2649015b-12b5-4e65-a83e-538b3a3aaed0',
		license: 'Copyright the authors; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Allen, R. C., Bassino, J.-P., Ma, D., Moll-Murata, C. and van Zanden, J. L.',
			date: '2007',
			title: 'Wages, Prices, and Living Standards in China, 1738–1925',
			container: 'University of Oxford, Department of Economics Discussion Paper 316',
			detail: 'pp. 33–34, Appendix Table I',
			url: 'https://ora.ox.ac.uk/objects/uuid:2649015b-12b5-4e65-a83e-538b3a3aaed0'
		}
	},
	'von-glahn-1996': {
		id: 'von-glahn-1996',
		name: 'von Glahn, Fountain of Fortune (1996): Ming standard coins per silver tael, 1480–1608',
		url: 'https://archive.org/details/fountainoffortun0000vong',
		license: 'Copyright University of California Press; figures cited as facts',
		ref: {
			type: 'book',
			author: 'von Glahn, R.',
			date: '1996',
			title: 'Fountain of Fortune: Money and Monetary Policy in China, 1000–1700',
			container: 'University of California Press',
			detail: 'table 4, pp. 106–107',
			url: 'https://archive.org/details/fountainoffortun0000vong'
		}
	},
	'pamuk-istanbul': {
		id: 'pamuk-istanbul',
		name: 'Pamuk, consumer price index for Istanbul, 1469–1918 (tables 1.1 and 1.3): 1469–1800',
		url: 'https://web.archive.org/web/20261003210758/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.1._tablo_istanbulda_tuketici_fiyatlari.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'Pamuk, Ş.',
			title: 'İstanbul tüketici fiyatları endeksi, 1469-1918',
			container: 'Boğaziçi University (archived by the Internet Archive)',
			detail: 'table 1.1, pp. 1–5; seven years from table 1.3',
			url: 'https://web.archive.org/web/20261003210758/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/1.1._tablo_istanbulda_tuketici_fiyatlari.pdf'
		}
	},
	'pamuk-2000': {
		id: 'pamuk-2000',
		name: 'Pamuk, A Monetary History of the Ottoman Empire (2000): the akçe’s and the kuruş’s silver',
		url: 'https://openlibrary.org/books/OL381540M',
		license: 'Copyright Cambridge University Press; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Pamuk, Ş.',
			date: '2000',
			title: 'A Monetary History of the Ottoman Empire',
			container: 'Cambridge University Press',
			detail: 'tables 3.1, 4.1, 8.2, 10.1 and 12.1, pp. 46, 63, 136, 163 and 191',
			url: 'https://openlibrary.org/books/OL381540M'
		}
	},
	'shimbo-1976': {
		id: 'shimbo-1976',
		name: 'Shimbo, The copper coin market, 1736–88 (1976): the mon’s rate in Edo and Osaka',
		url: 'https://doi.org/10.24546/00172002',
		license:
			'In copyright, open access in Kobe University’s repository, no licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Shimbo, H.',
			date: '1976',
			title: 'Zeni sōba no hendō, 1736–88 nen: hitotsu no sūryōteki sekkin',
			container: 'Kokumin keizai zasshi',
			detail: '133 (6), Table 1, pp. 4–5',
			url: 'https://doi.org/10.24546/00172002'
		}
	},
	'coin-walk-nenpyo': {
		id: 'coin-walk-nenpyo',
		name: 'Coin Walk, year table: the mon’s rate in Edo, 1694–1735',
		url: 'https://coin-walk.site/J063.htm',
		license: 'In copyright, no licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Coin Walk',
			title: 'Edo jidai no kahei nenpyō (year table of the Edo period’s money)',
			url: 'https://coin-walk.site/J063.htm'
		}
	},
	'kamiki-1985': {
		id: 'kamiki-1985',
		name: 'Kamiki, The use of money in medieval Japan (1985): gold in copper cash, 1336–1590',
		url: 'https://doi.org/10.24546/00173513',
		license:
			'In copyright, open access in Kobe University’s repository, no licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Kamiki, T.',
			date: '1985',
			title: 'Chūsei ni okeru kahei shiyō: Nihon chūsei kaheishi no kōsei ni saishite',
			container: 'Kokumin keizai zasshi',
			detail: '152 (5), Table 4, p. 126, and pp. 127–128',
			url: 'https://doi.org/10.24546/00173513'
		}
	},
	'dokushi-biyo-1938': {
		id: 'dokushi-biyo-1938',
		name: 'Dokushi biyō (1938): prices of cash and gold in silver, 1556–1713',
		url: 'https://dl.ndl.go.jp/pid/1915733/1/398',
		license: 'Public domain in Japan (National Diet Library); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Tōkyō Teikoku Daigaku Shiryō Hensanjo (Ed.)',
			date: '1938',
			title: 'Dokushi biyō',
			detail: 'pp. 751–761',
			url: 'https://dl.ndl.go.jp/pid/1915733/1/398'
		}
	},
	'iwahashi-1998': {
		id: 'iwahashi-1998',
		name: 'Iwahashi, The dynamism of the Edo monetary system (1998): silver in copper cash at Kyoto, 1597–1643',
		url: 'https://www.imes.boj.or.jp/research/papers/japanese/kk17-3-1.pdf',
		license:
			'In copyright, free to read on the Bank of Japan’s site; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Iwahashi, M.',
			date: '1998',
			title: 'Edoki kahei seido no dainamizumu',
			container: 'Kin’yū kenkyū',
			detail: '17 (3), Table 1, p. 62',
			url: 'https://www.imes.boj.or.jp/research/papers/japanese/kk17-3-1.pdf'
		}
	},
	'takekoshi-1920': {
		id: 'takekoshi-1920',
		name: 'Takekoshi, Nihon keizaishi, vol. 8 (1920): gold and cash in silver, 1663 and 1669',
		url: 'https://dl.ndl.go.jp/pid/930917/1/111',
		license: 'Public domain (National Diet Library)',
		ref: {
			type: 'book',
			author: 'Takekoshi, Y. (Ed.)',
			date: '1920',
			title: 'Nihon keizaishi',
			detail: 'vol. 8, pp. 19–33',
			url: 'https://dl.ndl.go.jp/pid/930917/1/111'
		}
	},
	'kokusei-soran-1927': {
		id: 'kokusei-soran-1927',
		name: 'Meiji Taishō kokusei sōran (1927): the price of cash in Tokyo, 1868–1870',
		url: 'https://dl.ndl.go.jp/pid/1269537/1/217',
		license: 'Public domain in the United States (published 1927); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Tōyō Keizai Shinpōsha (Ed.)',
			date: '1927',
			title: 'Meiji Taishō kokusei sōran',
			detail: 'Table 373, p. 352',
			url: 'https://dl.ndl.go.jp/pid/1269537/1/217'
		}
	},
	'jawiki-koban': {
		id: 'jawiki-koban',
		name: 'Wikipedia (Japanese) — Koban, 小判 (its issues, 1601–1860)',
		url: 'https://ja.wikipedia.org/wiki/%E5%B0%8F%E5%88%A4',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: '小判 (Koban)',
			container: 'Wikipedia (Japanese)',
			url: 'https://ja.wikipedia.org/wiki/%E5%B0%8F%E5%88%A4',
			retrieved: '2026-12-10'
		}
	},
	'jawiki-chogin': {
		id: 'jawiki-chogin',
		name: 'Wikipedia (Japanese) — Chōgin, 丁銀 (its issues, 1601–1859)',
		url: 'https://ja.wikipedia.org/wiki/%E4%B8%81%E9%8A%80',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: '丁銀 (Chōgin)',
			container: 'Wikipedia (Japanese)',
			url: 'https://ja.wikipedia.org/wiki/%E4%B8%81%E9%8A%80',
			retrieved: '2026-12-10'
		}
	},
	'dewiki-rhgulden': {
		id: 'dewiki-rhgulden',
		name: 'Wikipedia (Deutsch) — Rheinischer Gulden (its standards, 1354–1559)',
		url: 'https://de.wikipedia.org/wiki/Rheinischer_Gulden',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Rheinischer Gulden',
			container: 'Wikipedia (Deutsch)',
			url: 'https://de.wikipedia.org/wiki/Rheinischer_Gulden',
			retrieved: '2026-12-07'
		}
	},
	'wiki-daric': {
		id: 'wiki-daric',
		name: 'Wikipedia — Daric and Siglos (the Persian daric at 20 sigloi)',
		url: 'https://en.wikipedia.org/wiki/Daric',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Daric',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Daric',
			retrieved: '2026-12-07'
		}
	},
	'ruwiki-kopek': {
		id: 'ruwiki-kopek',
		name: 'Wikipedia (Russian) — Проволочные монеты, Копейка, Денежная реформа Елены Глинской (the Muscovite kopek’s weight)',
		url: 'https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%BE%D0%B2%D0%BE%D0%BB%D0%BE%D1%87%D0%BD%D1%8B%D0%B5_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D1%8B',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Проволочные монеты',
			container: 'Wikipedia (Russian)',
			url: 'https://ru.wikipedia.org/wiki/%D0%9F%D1%80%D0%BE%D0%B2%D0%BE%D0%BB%D0%BE%D1%87%D0%BD%D1%8B%D0%B5_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D1%8B',
			retrieved: '2026-12-14'
		}
	},
	'ruwiki-rublevik': {
		id: 'ruwiki-rublevik',
		name: 'Wikipedia (Russian) — Один рубль (серебряная монета), Пятьдесят копеек (the silver ruble, 1704–1838)',
		url: 'https://ru.wikipedia.org/wiki/%D0%9E%D0%B4%D0%B8%D0%BD_%D1%80%D1%83%D0%B1%D0%BB%D1%8C_(%D1%81%D0%B5%D1%80%D0%B5%D0%B1%D1%80%D1%8F%D0%BD%D0%B0%D1%8F_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%B0)',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Один рубль (серебряная монета)',
			container: 'Wikipedia (Russian)',
			url: 'https://ru.wikipedia.org/wiki/%D0%9E%D0%B4%D0%B8%D0%BD_%D1%80%D1%83%D0%B1%D0%BB%D1%8C_(%D1%81%D0%B5%D1%80%D0%B5%D0%B1%D1%80%D1%8F%D0%BD%D0%B0%D1%8F_%D0%BC%D0%BE%D0%BD%D0%B5%D1%82%D0%B0)',
			retrieved: '2026-12-15'
		}
	},
	'ruwiki-assignat': {
		id: 'ruwiki-assignat',
		name: 'Wikipedia (Russian) — Ассигнационный рубль (the silver ruble in assignats, 1769–1843)',
		url: 'https://ru.wikipedia.org/wiki/%D0%90%D1%81%D1%81%D0%B8%D0%B3%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D1%8B%D0%B9_%D1%80%D1%83%D0%B1%D0%BB%D1%8C',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Ассигнационный рубль',
			container: 'Wikipedia (Russian)',
			url: 'https://ru.wikipedia.org/wiki/%D0%90%D1%81%D1%81%D0%B8%D0%B3%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D1%8B%D0%B9_%D1%80%D1%83%D0%B1%D0%BB%D1%8C',
			retrieved: '2026-12-15'
		}
	},
	'wiki-croeseid': {
		id: 'wiki-croeseid',
		name: 'Wikipedia — Croeseid (the Lydian electrum and gold staters)',
		url: 'https://en.wikipedia.org/wiki/Croeseid',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Croeseid',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Croeseid',
			retrieved: '2026-12-15'
		}
	},
	'elayi-2016': {
		id: 'elayi-2016',
		name: 'J. Elayi (2016) and the KBR’s SILVER database: the shekels of Tyre, Sidon, Byblos and Arwad under Persia',
		url: 'https://open.rstfen.cnr.it/index.php/rsf/article/view/46',
		license: 'Elayi: CC BY-NC-ND 4.0; SILVER: figures cited as facts',
		ref: {
			type: 'article',
			author: 'Elayi, J.',
			date: '2016',
			title: 'L’impact de la guerre navale sur l’économie des cités phéniciennes',
			container: 'Rivista di Studi Fenici',
			volume: '44',
			pages: '73–80',
			detail: 'pp. 77–79 for the silver; median weights from SILVER (KBR, Brussels)',
			url: 'https://open.rstfen.cnr.it/index.php/rsf/article/view/46',
			retrieved: '2027-01-01'
		}
	},
	'ashton-2002': {
		id: 'ashton-2002',
		name: 'Ashton, Kinns, Konuk and Meadows (2002) and the KBR’s SILVER database: the coins of Caunus and the dynasts of Caria',
		url: 'https://www.academia.edu/39601298/The_Hecatomnus_Hoard_CH_5_17_8_96_9_387_',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Ashton, R., Kinns, P., Konuk, K., & Meadows, A.',
			date: '2002',
			title: 'The Hecatomnus Hoard (CH 5.17, 8.96, 9.387)',
			container: 'Coin Hoards',
			volume: 'IX',
			pages: '95–158',
			detail: 'p. 115 for the silver; median weights from SILVER (KBR, Brussels)',
			url: 'https://www.academia.edu/39601298/The_Hecatomnus_Hoard_CH_5_17_8_96_9_387_',
			retrieved: '2027-01-01'
		}
	},
	'silver-lycia': {
		id: 'silver-lycia',
		name: 'The KBR’s SILVER database and O. Mørkholm (1964): the staters of Lycia',
		url: 'https://bngev.de/en/publikationen/archiv/1964/m-rkholm-classification-lycian-coins-before-alexander',
		license: 'SILVER: CC BY 4.0; Mørkholm: figures cited as facts',
		ref: {
			type: 'article',
			author: 'Mørkholm, O.',
			date: '1964',
			title: 'The Classification of Lycian Coins before Alexander the Great',
			container: 'Jahrbuch für Numismatik und Geldgeschichte',
			volume: '14',
			detail: 'abstract, for the two weights; median weights from SILVER (KBR, Brussels)',
			url: 'https://bngev.de/en/publikationen/archiv/1964/m-rkholm-classification-lycian-coins-before-alexander',
			retrieved: '2027-01-01'
		}
	},
	'petac-2011': {
		id: 'petac-2011',
		name: 'Petac, Niculescu and Georgescu (2011): the fineness of Persian silver coins',
		url: 'https://www.academia.edu/2556710/XRF_analysis_on_Persian_sigloi',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Petac, E., Niculescu, G., & Georgescu, M.',
			date: '2011',
			title: 'The Fineness of Persian Silver Coins',
			container: 'Numismatic Chronicle',
			volume: '171',
			pages: '1–5',
			url: 'https://www.academia.edu/2556710/XRF_analysis_on_Persian_sigloi',
			retrieved: '2027-01-01'
		}
	},
	'tarsus-staters': {
		id: 'tarsus-staters',
		name: 'Dismounting Rider (P. Veselý): weights of the Persian governors’ staters of Tarsus',
		url: 'https://dismountingrider.info/weight-analyses/comparative-analyses/comparative-analyses-aspendos-tarsos-cilicia-trachea/',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Veselý, P.',
			date: '2026',
			title: 'Aspendos, Tarsos and Cilicia Trachea',
			container: 'Dismounting Rider',
			detail: 'Tables 2 and 3: coins counted to 13 December 2026',
			url: 'https://dismountingrider.info/weight-analyses/comparative-analyses/comparative-analyses-aspendos-tarsos-cilicia-trachea/',
			retrieved: '2027-01-01'
		}
	},
	'gordus-sasanian': {
		id: 'gordus-sasanian',
		name: 'A. A. Gordus (1972), M. Alram and N. Schindel: the silver of the Sasanian drachm',
		url: 'https://www.osti.gov/servlets/purl/4699888',
		license: 'Figures cited as facts',
		ref: {
			type: 'report',
			author: 'Gordus, A. A.',
			date: '1972',
			title: 'Neutron activation analysis of coins and coin-streaks',
			container: 'University of Michigan, for the US Atomic Energy Commission',
			detail: 'fig. 5, for the silver; weights from the Sylloge Nummorum Sasanidarum I and III',
			url: 'https://www.osti.gov/servlets/purl/4699888',
			retrieved: '2027-01-01'
		}
	},
	'gordus-parthian': {
		id: 'gordus-parthian',
		name: 'A. A. Gordus (2008) and E. R. Caley (1955): the silver of the Parthian drachm',
		url: 'https://www.parthia.com/parthia_stats_gordus.htm',
		license: 'Figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'Gordus, A. A.',
			date: '2008',
			title: 'Parthian Coin Metrological Analysis',
			container: 'Parthia.com',
			detail: '194 drachms, each with its king, weight and silver; medians derived here',
			url: 'https://www.parthia.com/parthia_stats_gordus.htm',
			retrieved: '2027-01-01'
		}
	},
	'wiki-karshapana': {
		id: 'wiki-karshapana',
		name: 'Wikipedia — Coinage of India (the punch-marked kārṣāpaṇa of 3.3 g of silver)',
		url: 'https://en.wikipedia.org/wiki/Coinage_of_India',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Coinage of India',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Coinage_of_India',
			retrieved: '2026-12-15'
		}
	},
	'wiki-statute-labourers': {
		id: 'wiki-statute-labourers',
		name: 'Wikipedia — Statute of Labourers 1351 (its wage schedule)',
		url: 'https://en.wikipedia.org/wiki/Statute_of_Labourers_1351',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Statute of Labourers 1351',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Statute_of_Labourers_1351',
			retrieved: '2026-12-07'
		}
	},
	'rogers-wages': {
		id: 'rogers-wages',
		name: 'Rogers, A History of Agriculture and Prices in England, vols. I–II, IV, V and VII (labourers’ day wages, 1351–1793)',
		url: 'https://archive.org/details/historyofagricul04rogeuoft',
		license: 'Public domain (1866, 1882, 1887, 1902)',
		ref: {
			type: 'book',
			author: 'Rogers, J. E. T.',
			date: '1882',
			title: 'A History of Agriculture and Prices in England',
			detail:
				'Vols. I–II (1259–1400), 1866, Table IV, p. 321 (thatcher), and vol. II p. 273; vol. IV (1401–1582), 1882, Table II, p. 524; vol. V (1583–1702), 1887, weekly averages, p. 673; vol. VII (1703–1793), 1902, prices of labour, pp. 493–528',
			publisher: 'Clarendon Press',
			url: 'https://archive.org/details/historyofagricul04rogeuoft'
		}
	},
	'bowley-agricultural-wages': {
		id: 'bowley-agricultural-wages',
		name: 'Bowley, Wages in the United Kingdom in the Nineteenth Century (agricultural labourers’ weekly wages, England, 1795 and 1892–93)',
		url: 'https://archive.org/details/wagesinunitedkin00bowl',
		license:
			'Copyright Cambridge University Press (1900); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Bowley, A. L.',
			date: '1900',
			title: 'Wages in the United Kingdom in the Nineteenth Century',
			detail:
				'Table "Nominal weekly wages of agricultural labourers", at the end of the book, row "General Average"; pp. 25–35',
			publisher: 'Cambridge University Press',
			url: 'https://archive.org/details/wagesinunitedkin00bowl'
		}
	},
	'clark-farm-wages': {
		id: 'clark-farm-wages',
		name: 'Gregory Clark, The Long March of History (farm workers’ day wages, England, yearly 1800–1849)',
		url: 'https://ideas.repec.org/a/bla/ehsrev/v60y2007i1p97-135.html',
		license: 'Copyright Economic History Society (2006); figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Clark, G.',
			date: '2007',
			title:
				'The long march of history: Farm wages, population, and economic growth, England 1209–1869',
			detail:
				'Economic History Review, 60(1), 97–135. Table A2, “Nominal wage”, pp. 133–134; method, pp. 100–102',
			publisher: 'Economic History Society',
			url: 'https://ideas.repec.org/a/bla/ehsrev/v60y2007i1p97-135.html'
		}
	},
	'bot-farm-wages-1850': {
		id: 'bot-farm-wages-1850',
		name: 'Board of Trade, Twelfth Abstract of Labour Statistics (farm labourers’ average weekly cash wages, England and Wales, yearly 1850–1893)',
		url: 'https://archive.org/details/abstractlabours00tradgoog',
		license: 'Crown copyright expired (HMSO, 1908); scan marked not in copyright',
		ref: {
			type: 'report',
			author: 'Board of Trade (Labour Department)',
			date: '1908',
			title: 'Twelfth Abstract of Labour Statistics of the United Kingdom, 1906–1907',
			detail:
				'Ordinary agricultural labourers, England & Wales, and Ireland, 1850–1907, p. 69, column “1850–1907. (69 farms.)”',
			publisher: 'HMSO',
			url: 'https://archive.org/details/abstractlabours00tradgoog'
		}
	},
	'awb-foi-rates': {
		id: 'awb-foi-rates',
		name: 'Agricultural Wages Board for England and Wales, tables of minimum rates 1961–2009 (released under FOI)',
		url: 'https://www.whatdotheyknow.com/request/history_of_agricultural_wages',
		license:
			'Crown copyright; released under the Freedom of Information Act; figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'Agricultural Wages Board for England and Wales',
			date: '2026-12-14',
			title: '1960 1979 Minimum Rates; Spreadsheet of rates (1980–2010)',
			detail:
				'Two spreadsheets released in reply to the Freedom of Information request “History of Agricultural Wages” on WhatDoTheyKnow (responses 120511 and 120486)',
			publisher: 'WhatDoTheyKnow',
			url: 'https://www.whatdotheyknow.com/request/history_of_agricultural_wages'
		}
	},
	'west-1916': {
		id: 'west-1916',
		name: 'West (1916), the cost of living in Roman Egypt (day wages from the papyri)',
		url: 'https://archive.org/details/jstor-261854',
		license: 'Public domain (1916; JSTOR Early Journal Content)',
		ref: {
			type: 'article',
			author: 'West, L. C.',
			date: '1916',
			title: 'The cost of living in Roman Egypt',
			container: 'Classical Philology',
			volume: '11',
			pages: '293–314',
			url: 'https://archive.org/details/jstor-261854'
		}
	},
	'rasmussen-2024': {
		id: 'rasmussen-2024',
		name: 'Rasmussen (2024), the economy of priestly perquisites in ancient Greek cult (wages in Athens about 330 BCE)',
		url: 'https://tidsskrift.dk/classicaetmediaevalia/en/article/view/152429/195060',
		license: 'CC BY 3.0',
		ref: {
			type: 'article',
			author: 'Rasmussen, A. H.',
			date: '2024',
			title: 'The economy of priestly perquisites in ancient Greek cult',
			container: 'Classica et Mediaevalia, Supplementum',
			volume: '2',
			pages: '17–53',
			url: 'https://tidsskrift.dk/classicaetmediaevalia/en/article/view/152429/195060'
		}
	},
	'pakkanen-2023': {
		id: 'pakkanen-2023',
		name: 'Pakkanen (2023), building accounts and labour rates in the Classical and Hellenistic periods (day wages on Delos)',
		url: 'https://pure.royalholloway.ac.uk/ws/portalfiles/portal/56341214/Pakkanen-2023-author-final-version.pdf',
		license:
			'Author’s final version in Royal Holloway’s repository; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Pakkanen, J.',
			date: '2023',
			title:
				'Building accounts, monumental construction projects and labour rates in the Classical and Hellenistic periods',
			detail:
				'In S. Barker, C. Courault, J. Á. Domingo and D. Maschek (eds.), From Concept to Monument, p. 7 (author’s final version)',
			publisher: 'Archaeopress',
			url: 'https://pure.royalholloway.ac.uk/ws/portalfiles/portal/56341214/Pakkanen-2023-author-final-version.pdf'
		}
	},
	'jursa-2010': {
		id: 'jursa-2010',
		name: 'Jursa et al. (2010), the economic history of Babylonia in the first millennium BC (barley prices, 617–487 BCE)',
		url: 'https://keibi.uni-tuebingen.de/Record/KEI00122053',
		license: '© the authors; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Jursa, M., et al.',
			date: '2010',
			title: 'Aspects of the Economic History of Babylonia in the First Millennium BC',
			detail: 'AOAT 377, pp. 443–447 (barley prices)',
			publisher: 'Ugarit-Verlag',
			url: 'https://keibi.uni-tuebingen.de/Record/KEI00122053'
		}
	},
	'jursa-2015': {
		id: 'jursa-2015',
		name: 'Jursa (2015), labor in Babylonia in the first millennium BC (wages and rations in silver)',
		url: 'https://www.academia.edu/12080742/Labor_in_Babylonia_in_the_First_Millennium_BC',
		license: '© the author; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Jursa, M.',
			date: '2015',
			title: 'Labor in Babylonia in the first millennium BC',
			detail: 'In P. Steinkeller and M. Hudson (eds.), Labor in the Ancient World, pp. 345–396',
			publisher: 'ISLET',
			url: 'https://www.academia.edu/12080742/Labor_in_Babylonia_in_the_First_Millennium_BC'
		}
	},
	'banaji-2001': {
		id: 'banaji-2001',
		name: 'Banaji (2001), Agrarian Change in Late Antiquity (casual wages in 314 and in keratia)',
		url: 'https://doi.org/10.1093/acprof:oso/9780199216574.001.0001',
		license: '© Oxford University Press; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Banaji, J.',
			date: '2001',
			title: 'Agrarian Change in Late Antiquity: Gold, Labour, and Aristocratic Dominance',
			detail: 'p. 66',
			publisher: 'Oxford University Press',
			url: 'https://doi.org/10.1093/acprof:oso/9780199216574.001.0001'
		}
	},
	'farber-2021': {
		id: 'farber-2021',
		name: 'Farber (2021), prices and wages in Babylonia, ca. 2000–1600 BCE (wages by reign)',
		url: 'https://knowledge.uchicago.edu/records/nzeh6-a4a58',
		license:
			'© the author, free download from Knowledge@UChicago; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Farber, H. M.',
			date: '2021',
			title: 'An examination of prices and wages in Babylonia, ca. 2000–1600 B.C.E.',
			detail: 'PhD dissertation, Table 4.2-7, pp. 155–156',
			publisher: 'University of Chicago',
			url: 'https://knowledge.uchicago.edu/records/nzeh6-a4a58'
		}
	},
	'radner-2007': {
		id: 'radner-2007',
		name: 'Radner (2007), hired labour in the Neo-Assyrian Empire (wages in silver at Assur)',
		url: 'https://epub.ub.uni-muenchen.de/25020/',
		license: 'Open access copy (LMU Munich); figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Radner, K.',
			date: '2007',
			title: 'Hired labour in the Neo-Assyrian Empire',
			container: 'State Archives of Assyria Bulletin',
			volume: '16',
			pages: '185–226',
			url: 'https://epub.ub.uni-muenchen.de/25020/'
		}
	},
	'curtler-wages': {
		id: 'curtler-wages',
		name: 'Curtler, A Short History of English Agriculture (a labourer’s day without food, 1351–1400)',
		url: 'https://archive.org/details/shorthistoryofen00curtuoft',
		license: 'Public domain in the United States (1909); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Curtler, W. H. R.',
			date: '1909',
			title: 'A Short History of English Agriculture',
			detail: 'Appendix I, “Labour”, column “Labourer per day without food”, p. 348',
			publisher: 'Clarendon Press',
			url: 'https://archive.org/details/shorthistoryofen00curtuoft'
		}
	},
	'bowley-war-wages': {
		id: 'bowley-war-wages',
		name: 'Bowley, Prices and Wages in the United Kingdom, 1914–1920 (farm labourers’ average weekly wages, England and Wales)',
		url: 'https://archive.org/details/priceswagesinuni00bowluoft',
		license: 'Public domain in the United States (1921); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Bowley, A. L.',
			date: '1921',
			title: 'Prices and Wages in the United Kingdom, 1914–1920',
			detail: 'Table LXV, “General changes in agricultural wages, England and Wales”, p. 172',
			publisher: 'Clarendon Press, for the Carnegie Endowment for International Peace',
			url: 'https://archive.org/details/priceswagesinuni00bowluoft'
		}
	},
	'bot-agricultural-wages': {
		id: 'bot-agricultural-wages',
		name: 'Board of Trade, Seventeenth Abstract of Labour Statistics (index of farm labourers’ weekly cash wages, England and Wales, 1880–1913)',
		url: 'https://archive.org/details/op1256333-1001',
		license:
			'Crown copyright expired (HMSO, 1916); the University of Southampton’s scan is CC BY-NC-ND 3.0; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Board of Trade (Labour Department)',
			date: '1916',
			title: 'Seventeenth Abstract of Labour Statistics of the United Kingdom',
			detail:
				'Index numbers of wages and earnings of agricultural labourers, 1880–1913, p. 67, column "England and Wales, weekly rates of cash wages of ordinary labourers (156 farms)"',
			publisher: 'HMSO',
			url: 'https://archive.org/details/op1256333-1001'
		}
	},
	'awb-reports': {
		id: 'awb-reports',
		name: 'Reports of the Agricultural Wages Board’s proceedings: farm workers’ minimum wages in England and Wales (1953–1961, 2009)',
		url: 'https://archive.org/details/op1265993-1001',
		license:
			'Crown copyright: the 1962 report expired-term HMSO text, its scan CC BY-NC-ND 3.0; the 2009 report Open Government Licence v3.0; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Ministry of Agriculture, Fisheries and Food; Defra',
			date: '2011',
			title:
				'Safety, Health, Welfare and Wages in Agriculture (1962); Report on Wages in Agriculture 2009 (2011)',
			detail:
				'1962 report, Appendix VI, p. 37 (minimum weekly wage of adult male workers, 1945–1961, with hours); 2009 report, Appendix III, p. 18 (grade 2 standard worker)',
			publisher: 'HMSO; The Stationery Office',
			url: 'https://archive.org/details/op1265993-1001'
		}
	},
	'hansard-agricultural-wages': {
		id: 'hansard-agricultural-wages',
		name: 'Hansard, statements of farm workers’ minimum wages in England and Wales (1921–2007)',
		url: 'https://api.parliament.uk/historic-hansard/',
		license: 'Parliamentary copyright, Open Parliament Licence v3.0',
		ref: {
			type: 'report',
			author: 'House of Commons',
			date: '2008',
			title: 'Hansard (Official Report): answers by the Minister of Agriculture',
			detail:
				'Ministers’ answers of 14 June 1921; 31 March 1924 (1922–23); 8 December 1927; 8 March 1928; 17 November 1930; 24 July 1940; 20 November 1941; 10 February 1944; the debates of 2 June 1924, 31 July 1935 (1925–31) and 14 October 1941; answers of 16 November 1950 (1935–39 and 1945–49); 12 December 1952 (1950–52); 8 February 1966 (1964–65); 22 January 1969; 29 January 1974; 7 December 1981; 4 March 1985 (1982–84); 29 September 2008 (2006–07). MAFF and Welsh Office, Report on Wages in Agriculture 1998 (1999), Appendix II, p. 25. House of Commons Library Research Papers 95/7, A Minimum Wage (17 January 1995), and 97/133, National Minimum Wage Bill (4 December 1997), p. 23',
			publisher: 'UK Parliament',
			url: 'https://api.parliament.uk/historic-hansard/'
		}
	},
	'wiki-aureus': {
		id: 'wiki-aureus',
		name: 'Wikipedia — Aureus (Rome’s gold for silver at 1:12; the aureus at 25 denarii)',
		url: 'https://en.wikipedia.org/wiki/Aureus',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Aureus',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Aureus',
			retrieved: '2026-12-07'
		}
	},
	'wiki-florin': {
		id: 'wiki-florin',
		name: 'Wikipedia — Florin (the Florentine florin’s gold)',
		url: 'https://en.wikipedia.org/wiki/Florin',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Florin',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Florin',
			retrieved: '2026-12-07'
		}
	},
	'ehrenkreutz-1959': {
		id: 'ehrenkreutz-1959',
		name: 'Ehrenkreutz, the standard of fineness of some types of dinars (JESHO, 1959): the Abbasid dinar’s gold',
		url: 'https://www.jstor.org/stable/3596018',
		license: 'Facts from a journal article; the user’s copy',
		ref: {
			type: 'article',
			author: 'Ehrenkreutz, A. S.',
			date: '1959',
			title:
				'Studies in the monetary history of the Near East in the Middle Ages: the standard of fineness of some types of dinars',
			container: 'Journal of the Economic and Social History of the Orient',
			volume: '2',
			pages: '128–161',
			url: 'https://www.jstor.org/stable/3596018',
			retrieved: '2026-12-15'
		}
	},
	'ehrenkreutz-1963': {
		id: 'ehrenkreutz-1963',
		name: 'Ehrenkreutz, the fineness of dinars before the Crusades (JESHO, 1963), as transcribed by Measuring the Medieval Islamic Economy: the Abbasid dinar’s gold',
		url: 'https://medievalislamiceconomy.uwo.ca/money_coinage/metal_fineness/Gold-Fineness-Ehrenkreutz.xlsx',
		license: 'Facts from a journal article, read from MMIE’s transcription',
		ref: {
			type: 'article',
			author: 'Ehrenkreutz, A. S.',
			date: '1963',
			title:
				'Studies in the monetary history of the Near East in the Middle Ages, II: the standard of fineness of western and eastern dinars before the Crusades',
			container: 'Journal of the Economic and Social History of the Orient',
			volume: '6',
			pages: '243–277',
			url: 'https://medievalislamiceconomy.uwo.ca/money_coinage/metal_fineness/Gold-Fineness-Ehrenkreutz.xlsx',
			retrieved: '2026-12-15'
		}
	},
	'iranica-dirham': {
		id: 'iranica-dirham',
		name: 'Bates, “Dirham. ii. In the Islamic Period”, Encyclopædia Iranica: the dirham’s weight standard',
		url: 'https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/',
		license: 'Encyclopædia Iranica; figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'Bates, M. L.',
			title: 'Dirham. ii. In the Islamic Period',
			container: 'Encyclopædia Iranica',
			url: 'https://www.iranicaonline.org/articles/dirham/dirham-ii-in-the-islamic-period/',
			retrieved: '2026-12-15'
		}
	},
	'bacharach-1973': {
		id: 'bacharach-1973',
		name: 'Bacharach, “The Dinar Versus the Ducat” (IJMES, 1973): Egypt’s gold dinar and the Mamluk ashrafi, 1171–1517',
		url: 'https://www.cambridge.org/core/journals/international-journal-of-middle-east-studies/article/diner-versus-the-ducat/235FC7AF8D4DC061BB5EE60CAEBBC4C1',
		license: 'Facts from a journal article',
		ref: {
			type: 'article',
			author: 'Bacharach, J. L.',
			date: '1973',
			title: 'The Dinar Versus the Ducat',
			container: 'International Journal of Middle East Studies',
			volume: '4',
			pages: '77–96',
			url: 'https://www.cambridge.org/core/journals/international-journal-of-middle-east-studies/article/diner-versus-the-ducat/235FC7AF8D4DC061BB5EE60CAEBBC4C1',
			retrieved: '2026-12-15'
		}
	},
	'fragner-1987': {
		id: 'fragner-1987',
		name: 'Fragner, “Ašrafī”, Encyclopædia Iranica (the Mamluk ashrafi, and the tūmān in gold, 1552–1786)',
		url: 'https://www.iranicaonline.org/articles/asrafi-term-used-from-the-mid-15th-century-for-a-gold-coin-first-minted-in-mamluk-egypt-in-810-1407-08-the-name-probably-r/',
		license: 'Encyclopædia Iranica; figures cited as facts',
		ref: {
			type: 'encyclopedia',
			author: 'Fragner, B. G.',
			date: '1987',
			title: 'Ašrafī',
			container: 'Encyclopædia Iranica',
			detail: 'vol. II, fasc. 8, pp. 797–798',
			url: 'https://www.iranicaonline.org/articles/asrafi-term-used-from-the-mid-15th-century-for-a-gold-coin-first-minted-in-mamluk-egypt-in-810-1407-08-the-name-probably-r/'
		}
	},
	'wiki-ducat': {
		id: 'wiki-ducat',
		name: 'Wikipedia — Ducat (the Venetian ducat’s gold, and the Hungarian florin and ducat)',
		url: 'https://en.wikipedia.org/wiki/Ducat',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Ducat',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Ducat',
			retrieved: '2026-12-07'
		}
	},
	'wiki-spdollar': {
		id: 'wiki-spdollar',
		name: 'Wikipedia — Spanish dollar (its silver by reform)',
		url: 'https://en.wikipedia.org/wiki/Spanish_dollar',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Spanish dollar',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Spanish_dollar',
			retrieved: '2026-12-07'
		}
	},
	'wiki-kievan-rus-money': {
		id: 'wiki-kievan-rus-money',
		name: 'Wikipedia — Money of Kievan Rus’ (the kuna and the grivna of kuna)',
		url: 'https://en.wikipedia.org/wiki/Money_of_Kievan_Rus%27',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Money of Kievan Rus’',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Money_of_Kievan_Rus%27',
			retrieved: '2026-12-20'
		}
	},
	'wiki-colombian-real': {
		id: 'wiki-colombian-real',
		name: 'Wikipedia — Colombian real (the real of 1820–1837)',
		url: 'https://en.wikipedia.org/wiki/Colombian_real',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Colombian real',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Colombian_real',
			retrieved: '2026-12-21'
		}
	},
	'wiki-costa-rican-real': {
		id: 'wiki-costa-rican-real',
		name: 'Wikipedia — Costa Rican real (to 1850)',
		url: 'https://en.wikipedia.org/wiki/Costa_Rican_real',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Costa Rican real',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Costa_Rican_real',
			retrieved: '2026-12-21'
		}
	},
	'wiki-argentine-real': {
		id: 'wiki-argentine-real',
		name: 'Wikipedia — Argentine real (to 1881)',
		url: 'https://en.wikipedia.org/wiki/Argentine_real',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Argentine real',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Argentine_real',
			retrieved: '2026-12-24'
		}
	},
	'wiki-salvadoran-real': {
		id: 'wiki-salvadoran-real',
		name: 'Wikipedia — Salvadoran real (to 1877)',
		url: 'https://en.wikipedia.org/wiki/Salvadoran_real',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Salvadoran real',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Salvadoran_real',
			retrieved: '2026-12-24'
		}
	},
	'wiki-north-german-thaler': {
		id: 'wiki-north-german-thaler',
		name: 'Wikipedia — North German thaler (its mint standards)',
		url: 'https://en.wikipedia.org/wiki/North_German_thaler',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'North German thaler',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/North_German_thaler',
			retrieved: '2026-12-24'
		}
	},
	'itwiki-lira-lucchese': {
		id: 'itwiki-lira-lucchese',
		name: 'Wikipedia (Italiano) — Lira lucchese (the lira of 1826–1847)',
		url: 'https://it.wikipedia.org/wiki/Lira_lucchese',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Lira lucchese',
			container: 'Wikipedia',
			url: 'https://it.wikipedia.org/wiki/Lira_lucchese',
			retrieved: '2026-12-21'
		}
	},
	'wiki-voc-guilder': {
		id: 'wiki-voc-guilder',
		name: 'Wikipedia — Netherlands Indies guilder (the VOC’s unit of account)',
		url: 'https://en.wikipedia.org/wiki/Netherlands_Indies_guilder',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Netherlands Indies guilder',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Netherlands_Indies_guilder',
			retrieved: '2026-12-25'
		}
	},
	'wiki-java-rupee': {
		id: 'wiki-java-rupee',
		name: 'Wikipedia — Netherlands Indies guilder (the Java rupee before it)',
		url: 'https://en.wikipedia.org/wiki/Netherlands_Indies_guilder',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Netherlands Indies guilder',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Netherlands_Indies_guilder',
			retrieved: '2026-12-25'
		}
	},
	'wiki-trinidadian-dollar': {
		id: 'wiki-trinidadian-dollar',
		name: 'Wikipedia — Trinidadian dollar (to 1814)',
		url: 'https://en.wikipedia.org/wiki/Trinidadian_dollar',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Trinidadian dollar',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Trinidadian_dollar',
			retrieved: '2026-12-21'
		}
	},
	'wiki-tobagonian-dollar': {
		id: 'wiki-tobagonian-dollar',
		name: 'Wikipedia — Tobagonian dollar (to 1814)',
		url: 'https://en.wikipedia.org/wiki/Tobagonian_dollar',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Tobagonian dollar',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Tobagonian_dollar',
			retrieved: '2026-12-21'
		}
	},
	'wiki-livre-parisis': {
		id: 'wiki-livre-parisis',
		name: 'Wikipedia — Livre parisis (the Paris pound)',
		url: 'https://en.wikipedia.org/wiki/Livre_parisis',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Livre parisis',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Livre_parisis',
			retrieved: '2026-12-21'
		}
	},
	'wiki-tuscan-fiorino': {
		id: 'wiki-tuscan-fiorino',
		name: 'Wikipedia — Tuscan fiorino (the lira of 1859)',
		url: 'https://en.wikipedia.org/wiki/Tuscan_fiorino',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Tuscan fiorino',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Tuscan_fiorino',
			retrieved: '2026-12-20'
		}
	},
	'wiki-shekel': {
		id: 'wiki-shekel',
		name: 'Wikipedia — Shekel and Talent (measurement) (weight and Hammurabi’s wage)',
		url: 'https://en.wikipedia.org/wiki/Shekel',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Shekel',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Shekel',
			retrieved: '2026-12-07'
		}
	},
	'wiki-denarius': {
		id: 'wiki-denarius',
		name: 'Wikipedia — Denarius and Roman army of the mid-Republic (weight and silver content; a day’s wage)',
		url: 'https://en.wikipedia.org/wiki/Denarius',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Denarius',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Denarius',
			retrieved: '2026-12-06'
		}
	},
	'marussi-2022': {
		id: 'marussi-2022',
		name: 'Marussi et al. (2022), silver-copper coins of the Roman Empire (the antoninianus)',
		url: 'https://doi.org/10.3390/molecules27206903',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Marussi, G., Crosera, M., Prenesti, E., Cristofori, D., Callegher, B., & Adami, G.',
			date: '2022',
			title:
				'A multi-analytical approach on silver-copper coins of the Roman Empire to elucidate the economy of the 3rd century A.D.',
			container: 'Molecules',
			volume: '27(20)',
			pages: '6903',
			url: 'https://doi.org/10.3390/molecules27206903'
		}
	},
	'kropff-2016': {
		id: 'kropff-2016',
		name: 'Kropff, English translation of the Edict on Maximum Prices (301)',
		url: 'https://kark.uib.no/antikk/dias/priceedict.pdf',
		license: 'No licence stated; a price cited as a fact, with a short quote',
		ref: {
			type: 'book',
			author: 'Kropff, A.',
			date: '2016',
			title:
				'An English translation of the Edict on Maximum Prices, also known as the Price Edict of Diocletian',
			detail: 'Version 2.1',
			url: 'https://kark.uib.no/antikk/dias/priceedict.pdf',
			retrieved: '2026-12-06'
		}
	},
	'estiot-mairat-2012': {
		id: 'estiot-mairat-2012',
		name: 'Estiot and Mairat, "Monetary system", Roman Imperial Coinage V online (CNRS HiSoMA)',
		url: 'https://ric.mom.fr/en/info/sysmon',
		license:
			'© Estiot, Mairat, CNRS HiSoMA 2012; weights and tariffs cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Estiot, S., & Mairat, J.',
			date: '2012',
			title: 'Monetary system',
			container: 'Roman Imperial Coinage V online (MER-RIC)',
			detail: 'Summary of Estiot, BNCMER XII.1 (2004), pp. 39–48; English translation by R. Bland',
			url: 'https://ric.mom.fr/en/info/sysmon',
			retrieved: '2026-12-06'
		}
	},
	'butcher-ponting-2012': {
		id: 'butcher-ponting-2012',
		name: 'Butcher and Ponting, The beginning of the end? The denarius in the second century (assays, Trajan to 194)',
		url: 'https://royalnumismaticsociety.org/NC_Offprints/NC172/NC172_Offprint_120222_Butcher.pdf',
		license: '© Royal Numismatic Society; free offprint; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Butcher, K., & Ponting, M.',
			date: '2012',
			title: 'The beginning of the end? The denarius in the second century',
			container: 'Numismatic Chronicle',
			volume: '172',
			pages: '63–83',
			detail:
				'Tables 1 to 5; weights for 193 to 214 from a University of Oregon course table (archived 2015-07-10)',
			url: 'https://royalnumismaticsociety.org/NC_Offprints/NC172/NC172_Offprint_120222_Butcher.pdf',
			retrieved: '2026-12-24'
		}
	},
	'butcher-ponting-2015': {
		id: 'butcher-ponting-2015',
		name: 'Butcher and Ponting, The Metallurgy of Roman Silver Coinage, Appendix 1 (the denarius by issue, 2 BCE to 99 CE)',
		url: 'https://doi.org/10.1017/CBO9781139225274',
		license:
			'© Cambridge University Press; one page read in the publisher’s preview; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Butcher, K., & Ponting, M.',
			date: '2015',
			title:
				'The Metallurgy of Roman Silver Coinage: From the Reform of Nero to the Reform of Trajan',
			detail: 'Appendix 1, p. 701; fineness also from their assays of 2011',
			publisher: 'Cambridge University Press',
			url: 'https://doi.org/10.1017/CBO9781139225274',
			retrieved: '2026-12-24'
		}
	},
	'pannekeet-antoninianus': {
		id: 'pannekeet-antoninianus',
		name: 'Pannekeet, A theory on how the denarius disappeared and the debasement of the antoninianus (self-published)',
		url: 'https://www.pietrocaliceti.com/intranet/libretti/30-A_theory_on_how_the_denarius_disappeared.pdf',
		license: 'No licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Pannekeet, C. G. J.',
			title: 'A theory on how the denarius disappeared and the debasement of the antoninianus',
			detail: 'Self-published; Tables 3 and 7, averages of Le Gentilhomme’s assays (1962)',
			url: 'https://www.pietrocaliceti.com/intranet/libretti/30-A_theory_on_how_the_denarius_disappeared.pdf',
			retrieved: '2026-12-24'
		}
	},
	'vymazalova-2016': {
		id: 'vymazalova-2016',
		name: 'Vymazalová, Ration System (UCLA Encyclopedia of Egyptology): a workman’s monthly grain, New Kingdom',
		url: 'https://escholarship.org/uc/item/8g74r617',
		license:
			'© the author, all rights reserved; free on eScholarship; figures cited as facts, with a short quote',
		ref: {
			type: 'article',
			author: 'Vymazalová, H.',
			date: '2016',
			title: 'Ration System',
			container: 'UCLA Encyclopedia of Egyptology',
			volume: '1',
			detail: 'p. 7; the price of 2 deben a khar from Eyre (1999), p. 54',
			url: 'https://escholarship.org/uc/item/8g74r617',
			retrieved: '2026-12-24'
		}
	},
	'us-gold-reserve-1934': {
		id: 'us-gold-reserve-1934',
		name: 'Gold Reserve Act of 1934 (gold at $35 an ounce)',
		url: 'https://en.wikipedia.org/wiki/Gold_Reserve_Act',
		license: 'Public domain (US statute)',
		ref: {
			type: 'legislation',
			title: 'Gold Reserve Act of 1934',
			date: '1934',
			legal: 'Gold Reserve Act of 1934, ch. 6, 48 Stat. 337',
			url: 'https://en.wikipedia.org/wiki/Gold_Reserve_Act'
		}
	},
	'beer-1877': {
		id: 'beer-1877',
		name: 'Beer, Die Finanzen Oesterreichs im XIX. Jahrhundert (1877)',
		url: 'https://archive.org/details/diefinanzenoeste00beeruoft',
		license: 'Public domain (published 1877)',
		ref: {
			type: 'book',
			author: 'Beer, A.',
			date: '1877',
			title: 'Die Finanzen Oesterreichs im XIX. Jahrhundert',
			detail: 'Notes III and V, the exchange on Augsburg and the Bankozettel’s rate, pp. 394–397',
			publisher: 'F. Tempsky',
			container: 'Internet Archive',
			url: 'https://archive.org/details/diefinanzenoeste00beeruoft'
		}
	},
	'wb-rtfx-syr': {
		id: 'wb-rtfx-syr',
		name: 'World Bank, Real Time Prices: Syria’s market exchange rate',
		url: 'https://data.humdata.org/dataset/syrian-arab-republic-real-time-prices',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'World Bank',
			title: 'Syrian Arab Republic – Real Time Prices: exchange rate (unofficial)',
			detail:
				'The middle figure of the markets surveyed each month, and the yearly averages, are ChronoFX’s. CC BY 4.0',
			container: 'Humanitarian Data Exchange',
			url: 'https://data.humdata.org/dataset/syrian-arab-republic-real-time-prices',
			retrieved: '2027-01-02'
		}
	},
	'phillips-1866': {
		id: 'phillips-1866',
		name: 'Phillips, Continental Paper Money (1866)',
		url: 'https://archive.org/details/continentalpaper00phil',
		license: 'Public domain (published 1866)',
		ref: {
			type: 'book',
			author: 'Phillips, H.',
			date: '1866',
			title:
				'Continental paper money: historical sketches of American paper currency, second series',
			detail: 'Appendix D, scales of depreciation by state, pp. 206–209',
			publisher: 'W. Elliot Woodward',
			container: 'Internet Archive',
			url: 'https://archive.org/details/continentalpaper00phil'
		}
	},
	'nj-acts-1784': {
		id: 'nj-acts-1784',
		name: 'Acts of the General Assembly of New Jersey (1784): the scales of depreciation of 1781',
		url: 'https://archive.org/details/bim_eighteenth-century_acts-of-the-council-and-_new-jersey_1784',
		license: 'Public domain (published 1784)',
		ref: {
			type: 'book',
			author: 'New Jersey',
			date: '1784',
			title: 'Acts of the Council and General Assembly of the State of New-Jersey',
			detail: 'Acts of 6 January, 22 June and 25 December 1781, pp. 160, 204 and 246–248',
			container: 'Internet Archive',
			url: 'https://archive.org/details/bim_eighteenth-century_acts-of-the-council-and-_new-jersey_1784'
		}
	},
	'hening-10-1822': {
		id: 'hening-10-1822',
		name: 'Hening, Statutes at Large of Virginia, vol. 10 (1822): the scale of depreciation of 1781',
		url: 'https://archive.org/details/statutesatlargeb10virg',
		license: 'Public domain (published 1822)',
		ref: {
			type: 'book',
			author: 'Hening, W. W. (Ed.)',
			date: '1822',
			title: 'The statutes at large; being a collection of all the laws of Virginia, vol. 10',
			detail: 'November 1781, chapter XXII, pp. 471–473',
			container: 'Internet Archive',
			url: 'https://archive.org/details/statutesatlargeb10virg'
		}
	},
	'quiroz-2014': {
		id: 'quiroz-2014',
		name: 'Quiroz (2014): the price of cacao in Mexico City, 1718–35',
		url: 'https://doi.org/10.18234/secuencia.v0i88.1214',
		license: 'CC BY-NC (Secuencia, Instituto Mora); figures cited as facts',
		ref: {
			type: 'article',
			author: 'Quiroz, E.',
			date: '2014',
			title: 'Circulación y consumo de cacao en la ciudad de México en el siglo XVIII',
			container: 'Secuencia',
			detail: '88, 39–64',
			url: 'https://doi.org/10.18234/secuencia.v0i88.1214'
		}
	},
	'lerdo-1853': {
		id: 'lerdo-1853',
		name: 'Lerdo de Tejada (1853): Veracruz’s trade balances, the price of Tabasco’s cacao in 1802, 1819 and 1823',
		url: 'https://archive.org/details/comercioesterior00lerguat',
		license: 'Public domain (1853)',
		ref: {
			type: 'book',
			author: 'Lerdo de Tejada, M.',
			date: '1853',
			title: 'Comercio esterior de México desde la conquista hasta hoy',
			detail: 'Nos. 15, 29 and 30, the balances of Veracruz for 1802, 1819 and 1823',
			publisher: 'Rafael Rafael',
			url: 'https://archive.org/details/comercioesterior00lerguat'
		}
	},
	'ruiz-abreu-1994': {
		id: 'ruiz-abreu-1994',
		name: 'Ruiz Abreu (1994): the price of Tabasco’s cacao at Veracruz, 1701–1818',
		url: 'https://cultura.tabasco.gob.mx/wp/wp-content/uploads/2022/02/historia-general-de-tabasco-TOMO-II-cabrera-PRIMERA-PARTE.pdf',
		license:
			'© the author and the Government of Tabasco (free to read online); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Ruiz Abreu, C. E.',
			date: '1994',
			title: 'La economía de Tabasco en la Colonia (Historia general de Tabasco, II)',
			publisher: 'Gobierno del Estado de Tabasco',
			url: 'https://cultura.tabasco.gob.mx/wp/wp-content/uploads/2022/02/historia-general-de-tabasco-TOMO-II-cabrera-PRIMERA-PARTE.pdf'
		}
	},
	'covarrubias-2000': {
		id: 'covarrubias-2000',
		name: 'Covarrubias (2000): cacao beans as small change in Mexico City, 1763–68',
		url: 'https://historicas.unam.mx/publicaciones/publicadigital/libros/moneda/372.html',
		license: '© UNAM (free to read online); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Covarrubias, J. E.',
			date: '2000',
			title: 'La moneda de cobre en México, 1760–1842: un problema administrativo',
			publisher: 'Universidad Nacional Autónoma de México',
			url: 'https://historicas.unam.mx/publicaciones/publicadigital/libros/moneda/372.html'
		}
	},
	'mino-2013': {
		id: 'mino-2013',
		name: 'Miño Grijalva (2013): cacao beans as small change in Mexico City, 1777',
		url: 'https://repositorio.colmex.mx/downloads/70795b36h?locale=es',
		license: '© El Colegio de México (free to download); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Miño Grijalva, M.',
			date: '2013',
			title: 'El cacao Guayaquil en Nueva España, 1774–1812 (política imperial, mercado y consumo)',
			publisher: 'El Colegio de México',
			url: 'https://repositorio.colmex.mx/downloads/70795b36h?locale=es'
		}
	},
	'zepeda-2024': {
		id: 'zepeda-2024',
		name: 'Zepeda Ordóñez (2024): Honduras’s decree of 1866 on foreign coins',
		url: 'https://www.latribuna.hn/2024/11/23/monedas-que-circularon-en-honduras-durante-la-decada-de-1860/',
		license: '© La Tribuna; the decree itself is public domain',
		ref: {
			type: 'article',
			author: 'Zepeda Ordóñez, I.',
			date: '2024-11-23',
			title: 'Monedas que circularon en Honduras durante la década de 1860',
			container: 'La Tribuna',
			url: 'https://www.latribuna.hn/2024/11/23/monedas-que-circularon-en-honduras-durante-la-decada-de-1860/'
		}
	},
	'cartago-protocolos': {
		id: 'cartago-protocolos',
		name: 'Index of the notaries’ records of Cartago: cacao against silver in Costa Rica, 1699–1817',
		url: 'https://archive.org/details/indicedelosproto04arch',
		license: 'Public domain (published by Costa Rica’s government, 1909 on)',
		ref: {
			type: 'book',
			author: 'Archivos Nacionales de Costa Rica',
			date: '1909',
			title: 'Índice de los protocolos de Cartago, vols. 1–5 (1607–1817)',
			publisher: 'Tipografía Nacional',
			container: 'Internet Archive',
			url: 'https://archive.org/details/indicedelosproto04arch'
		}
	},
	'hening-4': {
		id: 'hening-4',
		name: 'Hening, Statutes at Large of Virginia, vol. 4 (1820): tobacco’s rate in money, 1732 and 1736',
		url: 'https://usgenwebsites.org/vagenweb/hening/vol04.htm',
		license: 'Public domain (published 1820)',
		ref: {
			type: 'book',
			author: 'Hening, W. W. (Ed.)',
			date: '1820',
			title: 'The statutes at large; being a collection of all the laws of Virginia, vol. 4',
			container: 'VAGenWeb',
			url: 'https://usgenwebsites.org/vagenweb/hening/vol04.htm'
		}
	},
	'board-of-trade-journal': {
		id: 'board-of-trade-journal',
		name: 'Journal of the Board of Trade: tobacco’s price in Virginia, 1720',
		url: 'https://www.british-history.ac.uk/jrnl-trade-plantations/vol3',
		license: 'Public domain (British History Online’s statement)',
		ref: {
			type: 'book',
			author: 'Great Britain, Board of Trade',
			date: '1924',
			title: 'Journals of the Board of Trade and Plantations, vols. 3 and 4 (1715–1722)',
			container: 'British History Online',
			url: 'https://www.british-history.ac.uk/jrnl-trade-plantations/vol3'
		}
	},
	'nelson-letters': {
		id: 'nelson-letters',
		name: 'William Nelson’s letter book (1770): tobacco in Virginia about 1731',
		url: 'https://archive.org/details/williammarycolle07tyle',
		license: 'Public domain (published 1899)',
		ref: {
			type: 'article',
			author: 'Nelson, W.',
			date: '1899',
			title: 'Nelson Letter Book',
			detail: 'p. 27',
			container: 'William and Mary College Quarterly Historical Magazine, 7',
			url: 'https://archive.org/details/williammarycolle07tyle/page/n39'
		}
	},
	'csp-bahamas': {
		id: 'csp-bahamas',
		name: 'Calendar of State Papers, Colonial: the piece of eight in sterling in the Bahamas, 1722–28',
		url: 'https://www.british-history.ac.uk/cal-state-papers/colonial/america-west-indies/vol33',
		license: 'Public domain (British History Online’s statement)',
		ref: {
			type: 'book',
			author: 'Headlam, C. (Ed.)',
			date: '1934',
			title:
				'Calendar of State Papers Colonial, America and West Indies, vols. 33, 35 and 36 (1722–1729)',
			container: 'British History Online',
			url: 'https://www.british-history.ac.uk/cal-state-papers/colonial/america-west-indies/vol33'
		}
	},
	'nc-records-24': {
		id: 'nc-records-24',
		name: 'State Records of North Carolina, vol. 24 (1905): the scale of depreciation of 1783',
		url: 'https://docsouth.unc.edu/csr/index.php/page/p24-485',
		license:
			'Public domain (laws of 1783, printed 1905); figures cited as facts from a transcription',
		ref: {
			type: 'book',
			author: 'Clark, W. (Ed.)',
			date: '1905',
			title: 'The State Records of North Carolina, vol. 24',
			detail: 'Laws of 1783, chapters I and IV, pp. 475 and 485',
			container: 'Documenting the American South',
			url: 'https://docsouth.unc.edu/csr/index.php/page/p24-485'
		}
	},
	'georgia-digest-1800': {
		id: 'georgia-digest-1800',
		name: 'Digest of the Laws of the State of Georgia (1800): the depreciation table of 1783',
		url: 'https://archive.org/details/digestoflawsofst1800stat',
		license: 'Public domain (published 1800)',
		ref: {
			type: 'book',
			author: 'Georgia',
			date: '1800',
			title: 'A digest of the laws of the state of Georgia',
			detail: 'Act No. 275 of 17 February 1783, pp. 266–271',
			container: 'Internet Archive',
			url: 'https://archive.org/details/digestoflawsofst1800stat'
		}
	},
	'sc-statutes-1838': {
		id: 'sc-statutes-1838',
		name: 'Statutes at Large of South Carolina, vol. 4 (1838): the depreciation table of 1783',
		url: 'https://archive.org/details/statutesatlargeo04edit',
		license: 'Public domain (published 1838)',
		ref: {
			type: 'book',
			author: 'Cooper, T. (Ed.)',
			date: '1838',
			title: 'The statutes at large of South Carolina, vol. 4',
			detail: 'Acts Nos. 1162 and 1185 of 1783, pp. 542–543 and 563–564',
			container: 'Internet Archive',
			url: 'https://archive.org/details/statutesatlargeo04edit'
		}
	},
	'burdekin-weidenmier-2002': {
		id: 'burdekin-weidenmier-2002',
		name: 'Burdekin and Weidenmier, Suppressing Asset Price Inflation: The Confederate Experience (2002), after Lerner (1955)',
		url: 'https://www.nber.org/papers/w9230',
		license: '© the authors, 2002; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Burdekin, R. C. K.; Weidenmier, M. D.',
			date: '2002',
			title: 'Suppressing asset price inflation: the Confederate experience, 1861–1865',
			detail:
				'NBER Working Paper 9230; data appendix, “Confederate Price Indices” (Lerner’s index, from Lerner, “Money, Prices, and Wages in the Confederacy, 1861–65”, Journal of Political Economy 63, 1955)',
			publisher: 'National Bureau of Economic Research',
			url: 'https://www.nber.org/papers/w9230'
		}
	},
	'hsus-2006': {
		id: 'hsus-2006',
		name: 'Historical Statistics of the United States, Millennial Edition (2006), Table Eh128–130, after Lerner (1955)',
		url: 'https://hsus.cambridge.org/HSUSWeb/toc/treeTablePathIdEh128-130.html',
		license: '© Cambridge University Press, 2006; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Ransom, R. L.',
			date: '2006',
			title: 'Prices and wage indexes for the eastern Confederacy: 1861–1865',
			detail:
				'Table Eh128–130, series Eh128, in Carter, S. B., et al. (eds.), Historical Statistics of the United States, Earliest Times to the Present: Millennial Edition (from Lerner, “Money, Prices, and Wages in the Confederacy, 1861–65”, Journal of Political Economy 63, 1955, Table 2, p. 24)',
			publisher: 'Cambridge University Press',
			container: 'Historical Statistics of the United States',
			url: 'https://hsus.cambridge.org/HSUSWeb/toc/treeTablePathIdEh128-130.html'
		}
	},
	'schwab-1901': {
		id: 'schwab-1901',
		name: 'Schwab, The Confederate States of America, 1861–1865',
		url: 'https://archive.org/details/confederatestate00schw',
		license: 'Public domain (published 1901)',
		ref: {
			type: 'book',
			author: 'Schwab, J. C.',
			date: '1901',
			title:
				'The Confederate States of America, 1861–1865: a financial and industrial history of the South during the Civil War',
			detail: 'Average monthly value in currency of one gold dollar, p. 167',
			publisher: 'Charles Scribner’s Sons',
			container: 'Internet Archive',
			url: 'https://archive.org/details/confederatestate00schw'
		}
	},
	'gregory-1982': {
		id: 'gregory-1982',
		name: 'Gregory, Russian National Income, 1885–1913 (1982)',
		url: 'https://doi.org/10.1017/CBO9780511572500',
		license: '© Cambridge University Press, 1982; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Gregory, P. R.',
			date: '1982',
			title: 'Russian national income, 1885–1913',
			detail: 'Table A.1 (p. 205)',
			publisher: 'Cambridge University Press',
			url: 'https://doi.org/10.1017/CBO9780511572500'
		}
	},
	'arnold-1937': {
		id: 'arnold-1937',
		name: 'Arnold, Banks, Credit, and Money in Soviet Russia (1937)',
		url: 'https://archive.org/details/in.ernet.dli.2015.190041',
		license: '© Columbia University Press, 1937; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Arnold, A. Z.',
			date: '1937',
			title: 'Banks, credit, and money in Soviet Russia',
			detail: 'Tables 14 (p. 87), 23 (pp. 162–163) and 26 (pp. 182–183)',
			publisher: 'Columbia University Press',
			container: 'Internet Archive',
			url: 'https://archive.org/details/in.ernet.dli.2015.190041'
		}
	},
	'pogrebetsky-1924': {
		id: 'pogrebetsky-1924',
		name: 'Pogrebetsky, Money and notes of the Russian Far East, 1914–1924 (Harbin, 1924): the yen in Siberian and Primorye roubles, and gold in Chita’s and the Far Eastern Republic’s',
		url: 'https://archive.org/details/denezhnoeobraschenieidenezhnyeznakidaln24',
		license: 'Public domain (published 1924)',
		ref: {
			type: 'book',
			author: 'Pogrebetsky, M. I.',
			date: '1924',
			title:
				'Denezhnoe obrashchenie i denezhnye znaki Dal’nego Vostoka za period voiny i revoliutsii (1914–1924)',
			detail:
				'the yen in Siberian notes, pp. 30 and 124; in Primorye’s, pp. 125 and 128; Chita’s, pp. 257–267; the Far Eastern Republic’s, pp. 226–227, 234, 300, 301 and 303',
			publisher: 'Harbin',
			container: 'Internet Archive',
			url: 'https://archive.org/details/denezhnoeobraschenieidenezhnyeznakidaln24'
		}
	},
	'slave-trade-evidence-1790': {
		id: 'slave-trade-evidence-1790',
		name: 'Evidence on the slave trade to the House of Commons, abridged (1789–1790): the West Indies’ exchange',
		url: 'https://archive.org/details/abridgementofmin02grea',
		license: 'Public domain (1789–1790)',
		ref: {
			type: 'book',
			author: 'House of Commons',
			date: '1790',
			title: 'Abridgment of the Minutes of the Evidence … to consider of the Slave-Trade',
			detail: 'Number I, p. 26; Number II, pp. 102 and 201; Number III, p. 79',
			container: 'Internet Archive',
			url: 'https://archive.org/details/abridgementofmin02grea'
		}
	},
	'luffman-1789': {
		id: 'luffman-1789',
		name: 'Luffman, A Brief Account of the Island of Antigua (1789): a rent in both moneys',
		url: 'https://archive.org/details/bim_eighteenth-century_a-brief-account-of-the-i_luffman-j-john_1789',
		license: 'Public domain (1789)',
		ref: {
			type: 'book',
			author: 'Luffman, J.',
			date: '1789',
			title: 'A Brief Account of the Island of Antigua',
			detail: 'p. 9',
			container: 'Internet Archive',
			url: 'https://archive.org/details/bim_eighteenth-century_a-brief-account-of-the-i_luffman-j-john_1789'
		}
	},
	'oliver-1894': {
		id: 'oliver-1894',
		name: 'Oliver, The History of the Island of Antigua (1894): sums in both moneys, 1790–1791',
		url: 'https://archive.org/details/historyofislando01oliv',
		license: 'Public domain (1894)',
		ref: {
			type: 'book',
			author: 'Oliver, V. L.',
			date: '1894',
			title: 'The History of the Island of Antigua, vol. 1',
			detail: 'p. cxxxix',
			publisher: 'Mitchell and Hughes',
			container: 'Internet Archive',
			url: 'https://archive.org/details/historyofislando01oliv'
		}
	},
	'grenada-almanac-1787': {
		id: 'grenada-almanac-1787',
		name: 'An Almanac, Calculated for the Island of Grenada, for the Year 1787: exchanges in use',
		url: 'https://archive.org/details/bim_eighteenth-century_an-almanac-calculated-f_1787',
		license: 'Public domain (1787)',
		ref: {
			type: 'book',
			date: '1787',
			title: 'An Almanac, Calculated for the Island of Grenada, for the Year 1787',
			container: 'Internet Archive',
			url: 'https://archive.org/details/bim_eighteenth-century_an-almanac-calculated-f_1787'
		}
	},
	'atwood-1791': {
		id: 'atwood-1791',
		name: 'Atwood, The History of the Island of Dominica (1791): the exchange',
		url: 'https://archive.org/details/historyofislando06037atwo',
		license: 'Public domain (1791)',
		ref: {
			type: 'book',
			author: 'Atwood, T.',
			date: '1791',
			title: 'The History of the Island of Dominica',
			detail: 'pp. 114, 156 and 184',
			publisher: 'J. Johnson',
			container: 'Internet Archive',
			url: 'https://archive.org/details/historyofislando06037atwo'
		}
	},
	'hsus-1975': {
		id: 'hsus-1975',
		name: 'Historical Statistics of the United States (1975): wholesale prices in the Revolution',
		url: 'https://www.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970.html',
		license: 'Public domain (US government work)',
		ref: {
			type: 'book',
			author: 'US Bureau of the Census',
			date: '1975',
			title:
				'Historical Statistics of the United States, Colonial Times to 1970, Bicentennial Edition',
			detail: 'series Z 557, p. 1196; p. 1166',
			url: 'https://www.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970.html'
		}
	},
	'hai-nyzhnyk-1998': {
		id: 'hai-nyzhnyk-1998',
		name: 'Hai-Nyzhnyk, on the finances of the Ukrainian State, 1917–1919 (1998): the karbovanets in marks',
		url: 'https://nasu-periodicals.org.ua/index.php/uhj/article/download/22048/20819/40775',
		license: '© the author; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Hai-Nyzhnyk, P. P.',
			date: '1998',
			title: 'Teoretychni zasady finansovoi systemy Ukrainskoi derzhavy u 1917–1919 rr.',
			container: 'Ukrainskyi istorychnyi zhurnal, no. 4',
			detail: 'p. 10',
			url: 'https://nasu-periodicals.org.ua/index.php/uhj/article/download/22048/20819/40775'
		}
	},
	'hai-nyzhnyk-2013': {
		id: 'hai-nyzhnyk-2013',
		name: 'Hai-Nyzhnyk, on the finances of the Directory, 1918–1921 (2013): the karbovanets in gold',
		url: 'https://www.hai-nyzhnyk.in.ua/doc/2013doc.fin.pol.dyrektorii.php',
		license: '© the author; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Hai-Nyzhnyk, P. P.',
			date: '2013',
			title:
				'Finansova polityka uriadu Dyrektorii Ukrainskoi Narodnoi Respubliky (hruden 1918 – 1921 rr.)',
			container: 'Hileia 77',
			detail: 'pp. 48–57',
			url: 'https://www.hai-nyzhnyk.in.ua/doc/2013doc.fin.pol.dyrektorii.php'
		}
	},
	'frus-1918-russia': {
		id: 'frus-1918-russia',
		name: 'US State Department papers, Russia, 1918: the North Russian rouble',
		url: 'https://history.state.gov/historicaldocuments/frus1918Russiav03',
		license: 'Public domain (US government work)',
		ref: {
			type: 'book',
			author: 'US Department of State',
			date: '1932',
			title:
				'Papers Relating to the Foreign Relations of the United States, 1918, Russia, vol. III',
			detail: 'documents 111, 112 and 122',
			url: 'https://history.state.gov/historicaldocuments/frus1918Russiav03'
		}
	},
	'frus-1920-russia': {
		id: 'frus-1920-russia',
		name: 'US State Department papers, 1920: the pound in South Russia',
		url: 'https://history.state.gov/historicaldocuments/frus1920v03',
		license: 'Public domain (US government work)',
		ref: {
			type: 'book',
			author: 'US Department of State',
			date: '1936',
			title: 'Papers Relating to the Foreign Relations of the United States, 1920, vol. III',
			detail: 'documents 691, 698 and 710',
			url: 'https://history.state.gov/historicaldocuments/frus1920v03'
		}
	},
	'bechhofer-1921': {
		id: 'bechhofer-1921',
		name: 'Bechhofer, In Denikin’s Russia and the Caucasus (1921): the Don rouble',
		url: 'https://abkhazworld.com/aw/Pdf/In_Denikin_s_Russia_and_the_Caucasus_1919-1920_Carl_Bechhofer.pdf',
		license:
			'Public domain in the United States (published 1921); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Bechhofer, C. E.',
			date: '1921',
			title: 'In Denikin’s Russia and the Caucasus, 1919–1920',
			detail: 'pp. 23, 26 and 163',
			publisher: 'Collins',
			container: 'Internet Archive',
			url: 'https://abkhazworld.com/aw/Pdf/In_Denikin_s_Russia_and_the_Caucasus_1919-1920_Carl_Bechhofer.pdf'
		}
	},
	'hansard-1919': {
		id: 'hansard-1919',
		name: 'Hansard (1919): the rouble in the Caucasus',
		url: 'https://api.parliament.uk/historic-hansard/commons/1919/aug/18/caucasus-rate-of-exchange',
		license: 'Open Parliament Licence v3.0',
		ref: {
			type: 'webpage',
			author: 'UK Parliament',
			date: '1919',
			title: 'Caucasus (Rate of Exchange)',
			container: 'Hansard, HC Deb 18 August 1919 vol 119 cc1898–9',
			url: 'https://api.parliament.uk/historic-hansard/commons/1919/aug/18/caucasus-rate-of-exchange'
		}
	},
	'buxton-1926': {
		id: 'buxton-1926',
		name: 'Buxton, Trans-Caucasia (1926): the Georgian rouble',
		url: 'https://archive.org/details/transcaucasia00buxtuoft',
		license: 'Book of 1926; facts cited',
		ref: {
			type: 'book',
			author: 'Buxton, H.',
			date: '1926',
			title: 'Trans-Caucasia',
			detail: 'p. 38',
			publisher: 'The Faith Press',
			container: 'Internet Archive',
			url: 'https://archive.org/details/transcaucasia00buxtuoft'
		}
	},
	'statesmans-1921': {
		id: 'statesmans-1921',
		name: 'The Statesman’s Year-Book 1921: the Georgian rouble',
		url: 'https://commons.wikimedia.org/wiki/File:Statesman%27s_Year-Book_1921.djvu',
		license: 'Public domain (published 1921)',
		ref: {
			type: 'book',
			date: '1921',
			title: 'The Statesman’s Year-Book 1921',
			detail: 'p. 916',
			publisher: 'Macmillan',
			container: 'Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Statesman%27s_Year-Book_1921.djvu'
		}
	},
	'denizet-1899': {
		id: 'denizet-1899',
		name: 'Denizet, Essai sur les banques coloniales (1899): Guadeloupe’s exchange on Paris',
		url: 'https://archive.org/details/IA41543707_0017',
		license: 'Public domain (1899)',
		ref: {
			type: 'book',
			author: 'Denizet, P.',
			date: '1899',
			title: 'Essai sur les banques coloniales',
			detail: 'p. 170',
			url: 'https://archive.org/details/IA41543707_0017'
		}
	},
	'felt-1839': {
		id: 'felt-1839',
		name: 'Felt, An Historical Account of Massachusetts Currency (1839)',
		url: 'https://archive.org/details/historicalaccoun00feltuoft',
		license: 'Public domain (published 1839)',
		ref: {
			type: 'book',
			author: 'Felt, J. B.',
			date: '1839',
			title: 'An historical account of Massachusetts currency',
			detail: 'Prices of silver, p. 135; Massachusetts’s scales of depreciation, p. 196',
			publisher: 'Perkins & Marvin',
			container: 'Internet Archive',
			url: 'https://archive.org/details/historicalaccoun00feltuoft'
		}
	},
	'seine-1797': {
		id: 'seine-1797',
		name: 'Tableau de dépréciation du papier-monnaie dans le département de la Seine (1797)',
		url: 'https://archive.org/details/tableaudedprciat00sein_0',
		license: 'Public domain (published 1797)',
		ref: {
			type: 'book',
			author: 'Département de la Seine',
			date: '1797',
			title:
				'Tableau de dépréciation du papier-monnaie dans le département de la Seine, calculé sur l’unité de 100 liv. assignats et 100 liv. mandats',
			detail:
				'The value in coin of 100 livres in assignats, 1791–1796, and in mandats, 1796, pp. 4–8',
			publisher: 'Calixte Volland',
			container: 'Internet Archive',
			url: 'https://archive.org/details/tableaudedprciat00sein_0'
		}
	},
	'williams-1920': {
		id: 'williams-1920',
		name: 'Williams, Argentine International Trade under Inconvertible Paper Money',
		url: 'https://archive.org/details/argentineinterna00willuoft',
		license: 'Public domain (published 1920)',
		ref: {
			type: 'book',
			author: 'Williams, J. H.',
			date: '1920',
			title: 'Argentine international trade under inconvertible paper money, 1880–1900',
			detail: 'Yearly averages of the gold premium, pp. 62, 139 and 156',
			publisher: 'Harvard University Press',
			container: 'Internet Archive',
			url: 'https://archive.org/details/argentineinterna00willuoft'
		}
	},
	seemhn: {
		id: 'seemhn',
		name: 'South-Eastern European Monetary and Economic Statistics (four central banks, 2014)',
		url: 'https://bankofalbania.org/Publications/SEEMHN/SEEMHN_Data_Volume',
		license: 'Reproduction permitted for non-commercial purposes, with the source acknowledged',
		ref: {
			type: 'book',
			author:
				'Bank of Greece, Bulgarian National Bank, National Bank of Romania and Oesterreichische Nationalbank',
			date: '2014',
			title:
				'South-Eastern European monetary and economic statistics from the nineteenth century to World War II',
			detail:
				'Tables GR, OE, BG, RO, SE, YU and AL 3_A; GR 5.1_A and GR 7_M, BG 5_A, RO 5_A and AL 5_A',
			publisher: 'Athens, Sofia, Bucharest and Vienna',
			url: 'https://bankofalbania.org/Publications/SEEMHN/SEEMHN_Data_Volume'
		}
	},
	'rahlf-2015': {
		id: 'rahlf-2015',
		name: 'Rahlf (2015), German Time Series Dataset, chapter 14 (Metz): German consumer prices, 1834–1912',
		url: 'https://doi.org/10.6084/m9.figshare.1450809.v1',
		license: 'Open download, no licence stated; figures cited with attribution',
		ref: {
			type: 'dataset',
			author: 'Rahlf, T. (Ed.)',
			date: '2015',
			title: 'German Time Series Dataset, 1834–2012',
			container: 'figshare',
			url: 'https://doi.org/10.6084/m9.figshare.1450809.v1'
		}
	},
	'pfister-2010': {
		id: 'pfister-2010',
		name: 'Pfister (2010), Consumer prices and wages in Germany, 1500–1850: the price of a basket in silver',
		url: 'https://www.wiwi.uni-muenster.de/cqe/sites/cqe/files/CQE_Paper/CQE_WP_15_2010.pdf',
		license: 'Working paper; figures cited with attribution',
		ref: {
			type: 'book',
			author: 'Pfister, U.',
			date: '2010',
			title: 'Consumer prices and wages in Germany, 1500–1850',
			detail: 'CQE Working Paper 15/2010, appendix 2.1, pp. 37–38',
			publisher: 'University of Münster',
			url: 'https://www.wiwi.uni-muenster.de/cqe/sites/cqe/files/CQE_Paper/CQE_WP_15_2010.pdf'
		}
	},
	'diaz-wagner-cpi': {
		id: 'diaz-wagner-cpi',
		name: 'Díaz and Wagner (2008), Inflación y tipo de cambio, tables 2.2.1 and 4.1: Chilean consumer prices, 1810–1928 by year and from 1961 by month',
		url: 'https://economia.uc.cl/wp-content/uploads/2022/10/dt_328.pdf',
		license: 'Working paper; figures cited with attribution',
		ref: {
			type: 'book',
			author: 'Díaz, J., & Wagner, G.',
			date: '2008',
			title: 'Inflación y tipo de cambio: Chile 1810–2005',
			detail: 'Documento de Trabajo 328, tables 2.2.1 and 4.1, pp. 62–78',
			publisher: 'Pontificia Universidad Católica de Chile',
			url: 'https://economia.uc.cl/wp-content/uploads/2022/10/dt_328.pdf'
		}
	},
	'cendas-basket': {
		id: 'cendas-basket',
		name: 'Cendas-FVM, Venezuela: the monthly cost of living for a family of five, 2012–2018, in press reports',
		url: 'https://lapatilla.com/2017/03/06/alimentos-y-servicios-cuestan-104-veces-mas-que-hace-cinco-anos/',
		license: 'No licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author:
				'Centro de Documentación y Análisis Social de la Federación Venezolana de Maestros (Cendas-FVM)',
			date: '2018',
			title: 'Canasta básica familiar and canasta alimentaria familiar',
			container: 'La Patilla and other newspapers',
			url: 'https://lapatilla.com/2017/03/06/alimentos-y-servicios-cuestan-104-veces-mas-que-hace-cinco-anos/',
			retrieved: '2027-01-01'
		}
	},
	'san-luis-ipc': {
		id: 'san-luis-ipc',
		name: 'San Luis province, Argentina: consumer price index, 2003 = 100',
		url: 'https://infra.datos.gob.ar/catalog/sspm/dataset/197/distribution/197.1/download/indice-precios-consumidor-san-luis-2003-100.csv',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'Dirección Provincial de Estadística y Censos, San Luis',
			date: '2026',
			retrieved: '2027-01-01',
			title: 'Índice de Precios al Consumidor de la Provincia de San Luis, base 2003 = 100',
			detail: 'Series 197.1, nivel general',
			publisher: 'Datos Argentina',
			url: 'https://infra.datos.gob.ar/catalog/sspm/dataset/197/distribution/197.1/download/indice-precios-consumidor-san-luis-2003-100.csv'
		}
	},
	'oenb-cpi': {
		id: 'oenb-cpi',
		name: 'Oesterreichische Nationalbank, A new long-run consumer price index for Austria',
		url: 'https://www.oenb.at/dam/jcr:ca9a17b8-4fa3-4165-927b-b5e802a2d2e4/06_MOP_Q3_20_A-new-long-run-consumer-price-index.pdf',
		license: 'Reproduction permitted for non-commercial purposes, with the source acknowledged',
		ref: {
			type: 'report',
			author: 'Hubmann, G., Jobst, C., & Maier, M.',
			date: '2020',
			title: 'A new long-run consumer price index for Austria (1800–2018)',
			detail: 'Table 6, pp. 80–81',
			container: 'Monetary Policy & the Economy, Q3/20',
			publisher: 'Oesterreichische Nationalbank',
			url: 'https://www.oenb.at/dam/jcr:ca9a17b8-4fa3-4165-927b-b5e802a2d2e4/06_MOP_Q3_20_A-new-long-run-consumer-price-index.pdf'
		}
	},
	'hjm-vpi-2020': {
		id: 'hjm-vpi-2020',
		name: 'Hubmann, Jobst and Maier, Long-Run Consumer Price Index for Austria, 1800–2018 (replication data)',
		url: 'https://doi.org/10.15456/vswg.2020009.155049',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'Hubmann, G., Jobst, C., & Maier, M.',
			date: '2020',
			title: 'Long-Run Consumer Price Index for Austria, 1800–2018',
			detail:
				'Version 1; VPI Tabellen und Dokumentation.xlsx, sheet “Monatswerte ab 1914”, KHPI 26',
			container: 'ZBW Journal Data Archive',
			url: 'https://doi.org/10.15456/vswg.2020009.155049'
		}
	},
	'frb-1928-01': {
		id: 'frb-1928-01',
		name: 'Federal Reserve Bulletin, January 1928: foreign exchange rates, 1919–1927, monthly averages',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1920s/frb_011928.pdf#page=61',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			author: 'Federal Reserve Board',
			date: '1928',
			title: 'Foreign exchange rates, 1919–1927: monthly averages',
			detail: 'pp. 57–59',
			container: 'Federal Reserve Bulletin, January 1928',
			url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1920s/frb_011928.pdf#page=61'
		}
	},
	'young-1925': {
		id: 'young-1925',
		name: 'Young, Central American Currency and Finance (exchange rates in Guatemala, 1871–1920)',
		url: 'https://archive.org/details/bwb_W9-DEE-197',
		license: 'Public domain in the United States (published 1925)',
		ref: {
			type: 'book',
			author: 'Young, John Parke',
			date: '1925',
			title: 'Central American Currency and Finance',
			publisher: 'Princeton University Press',
			detail: 'p. 39',
			url: 'https://archive.org/details/bwb_W9-DEE-197',
			retrieved: '2026-12-16'
		}
	},
	'lon-fx-1929': {
		id: 'lon-fx-1929',
		name: 'League of Nations, Statistical Year-Book 1929, table 107',
		url: 'https://deriv.nls.uk/dcn23/1912/1514/191215144.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1930',
			title: 'Statistical year-book of the League of Nations 1929',
			detail: 'Table 107, pp. 231–236',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/1514/191215144.23.pdf'
		}
	},
	'lon-fx-1938-39': {
		id: 'lon-fx-1938-39',
		name: 'League of Nations, Statistical Year-Book 1938/39, table 120',
		url: 'https://deriv.nls.uk/dcn23/1912/5387/191253872.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1939',
			title: 'Statistical year-book of the League of Nations 1938/39',
			detail: 'Table 120, pp. 220–230',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5387/191253872.23.pdf'
		}
	},
	'lon-fx-1941-42': {
		id: 'lon-fx-1941-42',
		name: 'League of Nations, Statistical Year-Book 1941/42, table 93',
		url: 'https://deriv.nls.uk/dcn23/1912/5388/191253881.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1943',
			title: 'Statistical year-book of the League of Nations 1941/42',
			detail: 'Table 93, pp. 180–191',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5388/191253881.23.pdf'
		}
	},
	'lon-fx-1942-44': {
		id: 'lon-fx-1942-44',
		name: 'League of Nations, Statistical Year-Book 1942/44, table 96',
		url: 'https://deriv.nls.uk/dcn23/1912/5390/191253905.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1945',
			title: 'Statistical year-book of the League of Nations 1942/44',
			detail: 'Table 96, pp. 200–211',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5390/191253905.23.pdf'
		}
	},
	// R-124
	'hcca-5-money': {
		id: 'hcca-5-money',
		name: 'UNESCO — History of Civilizations of Central Asia, vol. V: monetary systems and prices (Bukhara’s tenga from 1785)',
		url: 'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
		license: 'Facts, cited (UNESCO)',
		ref: {
			type: 'chapter',
			author: 'Davidovich, E. A., Rtveladze, E. V. and Moosvi, S.',
			date: '2003',
			title: 'Monetary systems and prices',
			container: 'History of Civilizations of Central Asia, vol. V',
			detail: 'pp. 447–448',
			publisher: 'UNESCO',
			url: 'https://web.archive.org/web/20210514160337/https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_V%20silk%20road_monetary%20systems%20and%20prices.pdf',
			retrieved: '2026-12-25'
		}
	},
	'liganda-itpp': {
		id: 'liganda-itpp',
		name: 'Liganda — Monetary History: Papal States (Italy) (silver of the scudo and the Papal lira)',
		url: 'https://liganda.ch/ligmohi/ITPP_ccyunit.html',
		license: 'Facts, cited (Liganda)',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Papal States (Italy)',
			container: 'Liganda',
			url: 'https://liganda.ch/ligmohi/ITPP_ccyunit.html',
			retrieved: '2026-12-18'
		}
	},
	'liganda-itsz': {
		id: 'liganda-itsz',
		name: 'Liganda — Monetary History: Sicily (Italy) (silver of the Neapolitan ducat, 1784 and 1794)',
		url: 'https://liganda.ch/ligmohi/ITSZ_ccyunit.html',
		license: 'Facts, cited (Liganda)',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Sicily (Italy)',
			container: 'Liganda',
			url: 'https://liganda.ch/ligmohi/ITSZ_ccyunit.html',
			retrieved: '2026-12-19'
		}
	},
	'bianchini-sicilia-1841': {
		id: 'bianchini-sicilia-1841',
		name: 'Bianchini, Della storia economico-civile di Sicilia, vol. 2 (1841): the silver of the Sicilian onza',
		url: 'https://archive.org/details/bub_gb_I0xwUoye7pAC',
		license: 'Public domain (1841)',
		ref: {
			type: 'book',
			author: 'Bianchini, L.',
			date: '1841',
			title: 'Della storia economico-civile di Sicilia (Vol. 2)',
			publisher: 'Palermo: Francesco Lao',
			url: 'https://archive.org/details/bub_gb_I0xwUoye7pAC',
			retrieved: '2026-12-19'
		}
	},
	'liganda-itsa': {
		id: 'liganda-itsa',
		name: 'Liganda — Monetary History: Sardinia-Piedmont (Italy) (silver of the lira of 1816)',
		url: 'https://liganda.ch/ligmohi/ITSA_ccyunit.html',
		license: 'Facts, cited (Liganda)',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Sardinia-Piedmont (Italy)',
			container: 'Liganda',
			url: 'https://liganda.ch/ligmohi/ITSA_ccyunit.html',
			retrieved: '2026-12-18'
		}
	},
	'liganda-itlv': {
		id: 'liganda-itlv',
		name: 'Liganda — Monetary History: Lombardy-Venice (Italy) (silver of the lira of 1823)',
		url: 'https://liganda.ch/ligmohi/ITLV_ccyunit.html',
		license: 'Facts, cited (Liganda)',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Lombardy-Venice (Italy)',
			container: 'Liganda',
			url: 'https://liganda.ch/ligmohi/ITLV_ccyunit.html',
			retrieved: '2026-12-18'
		}
	},
	'liganda-mt': {
		id: 'liganda-mt',
		name: 'Liganda — Monetary History: Malta (silver of the scudo)',
		url: 'https://liganda.ch/ligmohi/MT_ccyunit.html',
		license: 'Facts, cited (Liganda)',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Malta',
			container: 'Liganda',
			url: 'https://liganda.ch/ligmohi/MT_ccyunit.html',
			retrieved: '2026-12-18'
		}
	},
	'prammatiche-1804-v7': {
		id: 'prammatiche-1804-v7',
		name: 'Nuova collezione delle prammatiche del Regno di Napoli, vol. 7 (1804): the fineness of Naples’s silver, decree of 1756',
		url: 'https://archive.org/details/bub_gb_A9m2H-WMJAoC',
		license: 'Public domain (published 1804)',
		ref: {
			type: 'book',
			date: '1804',
			title: 'Nuova collezione delle prammatiche del Regno di Napoli (Vol. 7)',
			detail: 'De monetis, Prammatica LXVIII (20 December 1756), p. 367',
			publisher: 'Stamperia Simoniana',
			container: 'Internet Archive',
			url: 'https://archive.org/details/bub_gb_A9m2H-WMJAoC'
		}
	},
	'kelly-cambist-1821': {
		id: 'kelly-cambist-1821',
		name: 'Kelly, The Universal Cambist (1821): the silver of the Maltese scudo',
		url: 'https://archive.org/details/b22012060_0001',
		license: 'Public domain (published 1821)',
		ref: {
			type: 'book',
			author: 'Kelly, P.',
			date: '1821',
			title: 'The universal cambist, and commercial instructor (2nd ed., Vol. 1)',
			detail: 'Malta, pp. 249–250; Sicily, p. 313',
			publisher: 'London',
			container: 'Internet Archive',
			url: 'https://archive.org/details/b22012060_0001'
		}
	},
	'syb-1913': {
		id: 'syb-1913',
		name: 'The Statesman’s Year-Book 1913: the silver of Menelik’s dollar',
		url: 'https://archive.org/details/statesmansyearbo1913newy',
		license: 'Public domain (published 1913)',
		ref: {
			type: 'book',
			date: '1913',
			title: 'The statesman’s year-book 1913',
			detail: 'Abyssinia, pp. 593–594',
			publisher: 'Macmillan',
			container: 'Internet Archive',
			url: 'https://archive.org/details/statesmansyearbo1913newy'
		}
	},
	'lon-memorandum-1926': {
		id: 'lon-memorandum-1926',
		name: 'League of Nations, Memorandum on Currency and Central Banks 1913–1925: the Danzig gulden in New York',
		url: 'https://archive.org/details/memorandumoncurr0001leag',
		license: 'League of Nations publication',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1926',
			title: 'Memorandum on currency and central banks 1913–1925',
			detail: 'Rates on New York, p. 116',
			publisher: 'League of Nations',
			container: 'Internet Archive',
			url: 'https://archive.org/details/memorandumoncurr0001leag'
		}
	},
	'lon-syb-1934-35': {
		id: 'lon-syb-1934-35',
		name: 'League of Nations, Statistical Year-Book 1934/35, cost of living',
		url: 'https://deriv.nls.uk/dcn23/1912/5386/191253860.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1935',
			title: 'Statistical year-book of the League of Nations 1934/35',
			detail: 'Cost of living, p. 231',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5386/191253860.23.pdf'
		}
	},
	'lon-syb-1931-32': {
		id: 'lon-syb-1931-32',
		name: 'League of Nations, Statistical Year-Book 1931/32, table 135 a)',
		url: 'https://deriv.nls.uk/dcn23/1912/5385/191253851.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1932',
			title: 'Statistical year-book of the League of Nations 1931/32',
			detail: 'Table 135 a), pp. 316–317',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5385/191253851.23.pdf'
		}
	},
	'lon-syb-1938-39': {
		id: 'lon-syb-1938-39',
		name: 'League of Nations, Statistical Year-Book 1938/39, table 122',
		url: 'https://deriv.nls.uk/dcn23/1912/5387/191253872.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1939',
			title: 'Statistical year-book of the League of Nations 1938/39',
			detail: 'Table 122, pp. 234–235',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5387/191253872.23.pdf'
		}
	},
	'asi-cost-of-living': {
		id: 'asi-cost-of-living',
		name: 'Annuaire statistique de l’Indochine, cost of living of the working class, 1910–1930',
		url: 'https://seadelt.net/Asset/Source/Document_ID-244_No-01.PDF',
		license: 'Official statistics (Hanoi, 1927 and 1931); figures cited as facts',
		ref: {
			type: 'book',
			author: 'Gouvernement général de l’Indochine',
			date: '1931',
			title: 'Annuaire statistique de l’Indochine, 1923–1929',
			detail: 'Pp. 266–267; for 1910–1922, the volume for 1913–1922, p. 197',
			url: 'https://seadelt.net/Asset/Source/Document_ID-244_No-01.PDF'
		}
	},
	'schuyler-1876': {
		id: 'schuyler-1876',
		name: 'Schuyler, Turkistan (1876), vol. I: average prices at Katta-Kurgan, 1862–1871, p. 285',
		url: 'https://archive.org/details/india.history.resource.90400',
		license: 'Public domain (1876)',
		ref: {
			type: 'book',
			author: 'Schuyler, E.',
			date: '1876',
			title: 'Turkistan: Notes of a Journey in Russian Turkistan, Khokand, Bukhara, and Kuldja',
			detail: 'Vol. I, p. 285',
			publisher: 'Sampson Low',
			url: 'https://archive.org/details/india.history.resource.90400'
		}
	},
	'lon-syb-1942-44': {
		id: 'lon-syb-1942-44',
		name: 'League of Nations, Statistical Year-Book 1942/44, table 95',
		url: 'https://deriv.nls.uk/dcn23/1912/5390/191253905.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1945',
			title: 'Statistical year-book of the League of Nations 1942/44',
			detail: 'Table 95, pp. 196–198',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1912/5390/191253905.23.pdf'
		}
	},
	'banrep-revista': {
		id: 'banrep-revista',
		name: 'Banco de la República (Colombia), Revista del Banco de la República',
		url: 'https://publicaciones.banrepcultural.org/index.php/banrep',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Banco de la República',
			date: '1935',
			title: 'Revista del Banco de la República',
			detail: 'nos. 98 (p. 440) and 110 (p. 451), and 1939, p. 307',
			publisher: 'Banco de la República',
			url: 'https://publicaciones.banrepcultural.org/index.php/banrep'
		}
	},
	'ibrd-thailand-1950': {
		id: 'ibrd-thailand-1950',
		name: 'World Bank, Economic Report on Thailand (1950)',
		url: 'https://documents1.worldbank.org/curated/en/902711468119358584/pdf/669970SR0Box260c0report0on0Thailand.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'International Bank for Reconstruction and Development',
			date: '1950',
			title: 'Economic report on Thailand',
			detail:
				'p. 15; 1939 and 1943 from the UN Statistical Yearbooks 1952 and 1958; 1942 from Huff, World War II and Southeast Asia (2020), p. 344',
			publisher: 'World Bank',
			url: 'https://documents1.worldbank.org/curated/en/902711468119358584/pdf/669970SR0Box260c0report0on0Thailand.pdf'
		}
	},
	'th-syb-1945-55': {
		id: 'th-syb-1945-55',
		name: 'Thailand, Statistical Yearbook, B.E. 2488–98 (1945–1955)',
		url: 'https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2488-2498-V2/',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Thailand, Central Statistical Office, Office of the National Economic Council',
			title: 'Statistical yearbook, Thailand, B.E. 2488–2498',
			detail: 'vol. 2, chapter XIV, table 3, pp. 502–503',
			publisher: 'Central Statistical Office',
			url: 'https://www.nso.go.th/public/e-book/Statistical-Yearbook/SYB-2488-2498-V2/'
		}
	},
	'ine-ultramar-1953': {
		id: 'ine-ultramar-1953',
		name: 'Instituto Nacional de Estatística, Anuário Estatístico do Ultramar 1953',
		url: 'https://www.ine.pt/',
		license:
			'No licence stated; figures cited as facts. Read from a copy in the user’s cache (shipping accepted 2026-12-18)',
		ref: {
			type: 'book',
			author: 'Instituto Nacional de Estatística',
			date: '1955',
			title: 'Anuário Estatístico do Ultramar 1953',
			detail: 'retail price indices, pp. 182–183 (PDF pp. 188–189)',
			publisher: 'Sociedade Tipográfica',
			url: 'https://www.ine.pt/'
		}
	},
	'un-city-prices': {
		id: 'un-city-prices',
		name: 'United Nations, Statistical Yearbook, issues of 1951 to 1974: cost of living in Saigon and Jakarta',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB26.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook',
			detail:
				'1951, table 155, p. 426; 1957, table 161, p. 479; 1959, table 165, p. 443; issue 14, table 161; issue 20, table 181; issue 23, table 176; issue 26, table 179',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB26.pdf'
		}
	},
	'statbel-1980': {
		id: 'statbel-1980',
		name: 'Institut national de statistique (Belgium), Indices des prix à la consommation depuis 1920',
		url: 'https://doc.statbel.fgov.be/publications/S321.A4/S321.A4F_Stat_soc_1980_5.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Institut national de statistique',
			date: '1980',
			title: 'Statistiques sociales, 1980, no. 5',
			detail: 'p. 8',
			url: 'https://doc.statbel.fgov.be/publications/S321.A4/S321.A4F_Stat_soc_1980_5.pdf'
		}
	},
	'ires-leuven-1952': {
		id: 'ires-leuven-1952',
		name: 'Institut de Recherches Economiques de Louvain, index of retail prices (Belgian parliament, document 475)',
		url: 'https://www.dekamer.be/digidoc/OCR/K3146/K31461142/K31461142.PDF',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Chambre des Représentants (Belgium)',
			date: '1952',
			title: 'Document 475, session 1951–1952',
			detail:
				'Annex 2, p. 7, Institut de Recherches Economiques de Louvain, retail prices, 1929 = 100',
			url: 'https://www.dekamer.be/digidoc/OCR/K3146/K31461142/K31461142.PDF'
		}
	},
	'bcs-manila-1954': {
		id: 'bcs-manila-1954',
		name: 'Bureau of the Census and Statistics, Cost of living price index for wage earners’ families in Manila, 1935–1954',
		url: 'https://repository.mainlib.upd.edu.ph/omekas/files/original/01ce2e13e5b98813d2892edc7c635f14613413d1.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Bureau of the Census and Statistics',
			date: '1954-03',
			title:
				'Cost of living price index for wage earners’ families in Manila, by year and month, 1935–1954',
			detail: 'American Chamber of Commerce Journal, March 1954, p. 115',
			url: 'https://repository.mainlib.upd.edu.ph/omekas/files/original/01ce2e13e5b98813d2892edc7c635f14613413d1.pdf'
		}
	},
	'hanke-gg-2020': {
		id: 'hanke-gg-2020',
		name: 'Hanke, Krus and Gawlik, Hyperinflation in the General Government (2020)',
		url: 'https://www.cato.org/sites/cato.org/files/2020-07/hanke-world-economics-spring-2020.pdf',
		license: '© World Economics; figures cited as facts',
		ref: {
			type: 'article',
			author: 'Hanke, S. H., Krus, N. and Gawlik, J.',
			date: '2020',
			title: 'Hyperinflation in the General Government: German-Occupied Poland During World War II',
			detail: 'figure 2, p. 123, Kraków’s prices by month, read off the chart',
			container: 'World Economics 21(2)',
			url: 'https://www.cato.org/sites/cato.org/files/2020-07/hanke-world-economics-spring-2020.pdf'
		}
	},
	'simeonova-2023': {
		id: 'simeonova-2023',
		name: 'Simeonova-Ganeva, Ivanov and Ganev, consumer prices in Bulgaria (chart)',
		url: 'https://csii.bg/series/2023-8/pdf/21-Ganeva-Ivanov-Ganev-236-251.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Simeonova-Ganeva, R., Ivanov, M. and Ganev, K.',
			date: '2023',
			title: 'Currency reforms and inflation in communist and post-communist Bulgaria',
			detail: 'Figure 2, p. 248: CPI, 1924 = 100, measured on the chart',
			publisher: 'Proceedings of the Centre for Economic History Research 8',
			url: 'https://csii.bg/series/2023-8/pdf/21-Ganeva-Ivanov-Ganev-236-251.pdf'
		}
	},
	'dertilis-mitrofanis': {
		id: 'dertilis-mitrofanis',
		name: 'Mitrofanis’s general price index for Greece, 1833–1914, in Dertilis, History of the Greek State',
		url: 'https://web.archive.org/web/20150510155305/http://www.cup.gr/Files/files/DERTILIS_ParartimaPosotikwnStoixeiwn.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Δερτιλής, Γ. Β.',
			title: 'Ιστορία του ελληνικού κράτους 1830–1920',
			detail:
				'Quantitative annex, table 6.1, pp. 1202–1210: general price index, 1914 = 100 (Μητροφάνης, unpublished, 2002)',
			publisher: 'Πανεπιστημιακές Εκδόσεις Κρήτης',
			url: 'https://web.archive.org/web/20150510155305/http://www.cup.gr/Files/files/DERTILIS_ParartimaPosotikwnStoixeiwn.pdf'
		}
	},
	'un-wes-romania': {
		id: 'un-wes-romania',
		name: 'Romania 1954–60, worked out from the UN’s World Economic Survey 1957, 1959 and 1960, and from pay and real wages',
		url: 'https://web.archive.org/web/20240825191730/https://www.un.org/en/development/desa/policy/wess/wess_archive/searchable_archive/1960_WESS_Full.PDF',
		license:
			'United Nations, Romanian government and Statistisches Bundesamt publications; figures cited as facts',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1961',
			title: 'World Economic Survey 1957, 1959 and 1960',
			detail:
				'1957, p. 119; 1959, table 6-14, p. 237; 1960, p. 228. Pay: Romania’s pension bill of 2023, annex 7. Real wages: Statistisches Bundesamt, Rumänien (1967), p. 21; for 1952, Revista de Statistică, February 1961, p. 52',
			publisher: 'United Nations, New York',
			url: 'https://web.archive.org/web/20240825191730/https://www.un.org/en/development/desa/policy/wess/wess_archive/searchable_archive/1960_WESS_Full.PDF'
		}
	},
	'nsi-bg-1956': {
		id: 'nsi-bg-1956',
		name: 'Bulgaria, Statistical Yearbook 1956: index of state retail prices',
		url: 'https://www.nsi.bg/file/17457/God1956.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Централно статистическо управление',
			title: 'Статистически годишник на Народна република България 1956',
			detail: 'Table 15, p. 77, state retail prices, 1952 = 100',
			publisher: 'Централно статистическо управление, Sofia',
			url: 'https://www.nsi.bg/file/17457/God1956.pdf'
		}
	},
	'allen-china-2011': {
		id: 'allen-china-2011',
		name: 'Allen et al., Beijing cost of a subsistence basket, 1738–1923 (GPIH file)',
		url: 'https://gpih.ucdavis.edu/files/China_1730-1933_Allen_et_al.xls',
		license: 'No licence stated (GPIH); figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., et al.',
			title: 'China 1730–1933',
			detail: 'Global Price and Income History Group, sheet Figures2-6 (grams of silver a year)',
			url: 'https://gpih.ucdavis.edu/files/China_1730-1933_Allen_et_al.xls'
		}
	},
	'destatis-ydr-1970': {
		id: 'destatis-ydr-1970',
		name: 'Statistisches Bundesamt, Jemen (Südjemen), 1970',
		url: 'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00036035/LB-JemenNS-1970.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Statistisches Bundesamt',
			date: '1970',
			title: 'Jemen (Südjemen)',
			detail: 'p. 27, cost of living in Aden, 1963 = 100',
			url: 'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEHeft_derivate_00036035/LB-JemenNS-1970.pdf'
		}
	},
	'wb-ydr-1976': {
		id: 'wb-ydr-1976',
		name: 'World Bank, report 1231a-YDR (1976), table 9.1',
		url: 'https://documents1.worldbank.org/curated/en/450691468170663472/pdf/multi0page.pdf',
		license: 'World Bank document; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1976',
			title:
				'Memorandum on the Economic Position and Prospects of the People’s Democratic Republic of Yemen',
			detail:
				'Report 1231a-YDR, table 9.1, Aden cost of living index, annual averages (PDF p. 110)',
			publisher: 'World Bank',
			url: 'https://documents1.worldbank.org/curated/en/450691468170663472/pdf/multi0page.pdf'
		}
	},
	'wb-ydr-agriculture': {
		id: 'wb-ydr-agriculture',
		name: 'World Bank, People’s Democratic Republic of Yemen: Agricultural Sector Memorandum, annex 1, table 13',
		url: 'https://documents1.worldbank.org/curated/en/689531468340266401/pdf/multi-page.pdf',
		license: 'World Bank document; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1983',
			title: 'People’s Democratic Republic of Yemen: Agricultural Sector Memorandum',
			detail: 'Report 4006-YDR, annex 1, table 13, p. 47 (PDF p. 57)',
			publisher: 'World Bank',
			url: 'https://documents1.worldbank.org/curated/en/689531468340266401/pdf/multi-page.pdf'
		}
	},
	'escwa-sa-1987': {
		id: 'escwa-sa-1987',
		name: 'ESCWA, Statistical Abstract of the Region 1976–1985 (10th issue), table VIII-5',
		url: 'https://digitallibrary.un.org/record/196973',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'Economic and Social Commission for Western Asia',
			date: '1987',
			title:
				'Statistical abstract of the region of the Economic and Social Commission for Western Asia, 1976–1985',
			detail: '10th issue, E/ESCWA/STAT/87/27, table VIII-5, p. 68 (consumer prices in Aden)',
			publisher: 'United Nations',
			url: 'https://digitallibrary.un.org/record/196973'
		}
	},
	'wb-yemen-1992': {
		id: 'wb-yemen-1992',
		name: 'World Bank, report 9172-YEM (1992), table 5.3',
		url: 'https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf',
		license: 'World Bank document; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1992',
			title: 'Republic of Yemen: A Medium-Term Economic Framework',
			detail: 'Report 9172-YEM, tables 5.3 and 5.5, consumer price index by cities, pp. 49–50',
			publisher: 'World Bank',
			url: 'https://documents1.worldbank.org/curated/en/676171468170362942/pdf/multi0page.pdf'
		}
	},
	'un-syb-1948': {
		id: 'un-syb-1948',
		name: 'United Nations, Statistical Yearbook 1948, table 138',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1948_1',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1949',
			title: 'Statistical yearbook 1948',
			detail: '1st issue, table 138, pp. 367–369',
			publisher: 'United Nations',
			url: 'https://archive.org/details/united-nations-statistical-yearbook_1948_1'
		}
	},
	'un-syb-1951': {
		id: 'un-syb-1951',
		name: 'United Nations, Statistical Yearbook 1951, table 155',
		url: 'https://digitallibrary.un.org/search?p=statistical+yearbook+1951',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1951',
			title: 'Statistical yearbook 1951',
			detail: 'table 155, p. 429',
			publisher: 'United Nations',
			url: 'https://digitallibrary.un.org/search?p=statistical+yearbook+1951'
		}
	},
	'faostat-cp': {
		id: 'faostat-cp',
		name: 'FAO, FAOSTAT: Consumer Price Indices',
		url: 'https://www.fao.org/faostat/en/#data/CP',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'FAO',
			date: '2026',
			title: 'FAOSTAT: Consumer Price Indices',
			detail: 'general indices, 2015 = 100; release of 20 October 2026',
			url: 'https://www.fao.org/faostat/en/#data/CP'
		}
	},
	'wb-mpo-er': {
		id: 'wb-mpo-er',
		name: 'World Bank, Macro Poverty Outlook: Eritrea (October 2022 to October 2026)',
		url: 'https://thedocs.worldbank.org/en/doc/bae48ff2fefc5a869546775b3f010735-0500062021/related/mpo-eri.pdf',
		license: 'World Bank; non-commercial reproduction with full attribution',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '2026',
			title: 'Macro Poverty Outlook: Eritrea',
			detail:
				'2020 and 2021 from the edition of October 2022, 2022 from April 2024, 2023 from October 2024, 2024 from October 2025, 2025 from October 2026',
			url: 'https://thedocs.worldbank.org/en/doc/bae48ff2fefc5a869546775b3f010735-0500062021/related/mpo-eri.pdf'
		}
	},
	'gbos-cpi-2025': {
		id: 'gbos-cpi-2025',
		name: 'Gambia Bureau of Statistics, consumer price index, November and December 2025',
		url: 'https://www.gbosdata.org/downloads/117-cpi-2023',
		license: 'No licence stated. Two figures cited',
		ref: {
			type: 'report',
			author: 'Gambia Bureau of Statistics',
			date: '2026',
			title: 'Consumer Price Index',
			detail:
				'January 2020 = 100; 178.00 in December 2025, and 177.28 in November as Trading Economics gives it',
			url: 'https://www.gbosdata.org/downloads/117-cpi-2023'
		}
	},
	'snbs-cpi-2025': {
		id: 'snbs-cpi-2025',
		name: 'Somalia National Bureau of Statistics, Consumer Price Index, December 2025',
		url: 'https://nbs.gov.so/wp-content/uploads/2026/02/CPI-December-2025.pdf',
		license: 'No licence stated. One figure cited',
		ref: {
			type: 'report',
			author: 'Somalia National Bureau of Statistics',
			date: '2026',
			title: 'Consumer Price Index, December 2025',
			detail: 'average inflation for 2025',
			url: 'https://nbs.gov.so/wp-content/uploads/2026/02/CPI-December-2025.pdf'
		}
	},
	'reach-jmmi-ssd': {
		id: 'reach-jmmi-ssd',
		name: 'REACH, South Sudan Joint Market Monitoring Initiative, factsheets for May 2025 to December 2026',
		url: 'https://repository.impact-initiatives.org/document/impact/d242c2bd/REACH_SSD_Factsheet_JMMI_December-2026.pdf',
		license: '© IMPACT Initiatives, all rights reserved; figures cited as facts',
		ref: {
			type: 'report',
			author: 'REACH',
			date: '2026',
			title: 'South Sudan Joint Market Monitoring Initiative (JMMI)',
			detail:
				'median cost of the survival minimum expenditure basket; the yearly average is ChronoFX’s',
			url: 'https://repository.impact-initiatives.org/document/impact/d242c2bd/REACH_SSD_Factsheet_JMMI_December-2026.pdf'
		}
	},
	'frankfurter-years': {
		id: 'frankfurter-years',
		name: 'Frankfurter, central banks’ daily rates: yearly averages',
		url: 'https://frankfurter.dev/',
		license: 'Free incl. commercial use; per-provider terms. Only yearly averages are kept',
		ref: {
			type: 'dataset',
			author: 'Frankfurter',
			date: '2026',
			title: 'Frankfurter: Exchange rates API',
			detail: 'v2, monthly averages; the yearly averages are ChronoFX’s',
			url: 'https://frankfurter.dev/',
			retrieved: '2027-01-01'
		}
	},
	'asiapress-2026': {
		id: 'asiapress-2026',
		name: 'AsiaPress, prices on North Korea’s markets: the dollar in 2026',
		url: 'https://www.asiapress.org/korean/nk-korea-prices/',
		license: 'No terms of reuse found (“All Rights Reserved”). One yearly average is taken',
		ref: {
			type: 'webpage',
			author: 'AsiaPress',
			date: '2026',
			title: '북한 시장 최신 물가 정보',
			detail: '1USD 환율, 50 weekly reports; the yearly average is ChronoFX’s',
			url: 'https://www.asiapress.org/korean/nk-korea-prices/',
			retrieved: '2027-01-01'
		}
	},
	'bcc-2026': {
		id: 'bcc-2026',
		name: 'Banco Central de Cuba, Segmento III: the average for 2026',
		url: 'https://www.bc.gob.cu/tasas-de-cambio',
		license:
			'The rates page offers its figures for other sites; the site’s general terms ask for permission to copy. One yearly average is taken',
		ref: {
			type: 'webpage',
			author: 'Banco Central de Cuba',
			date: '2026',
			title: 'Tasas de cambio',
			detail: 'Segmento III, pesos per US dollar, daily; the yearly average is ChronoFX’s',
			url: 'https://www.bc.gob.cu/tasas-de-cambio',
			retrieved: '2027-01-01'
		}
	},
	'onei-series-1996': {
		id: 'onei-series-1996',
		name: 'ONE, Series de Cuentas Nacionales de Cuba 1996–2007',
		url: 'https://istmat.org/files/uploads/46605/cuba_series_cuentas_nacionales_1996-2007.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Oficina Nacional de Estadísticas (Cuba)',
			date: '2008',
			title: 'Series de Cuentas Nacionales de Cuba 1996–2007',
			detail:
				'pp. 6 and 9, household consumption at current and at 1997 prices; the ratio is ChronoFX’s. Read in the Internet Archive’s copy',
			url: 'https://istmat.org/files/uploads/46605/cuba_series_cuentas_nacionales_1996-2007.pdf',
			retrieved: '2027-01-01'
		}
	},
	'onei-hogares-2008': {
		id: 'onei-hogares-2008',
		name: 'ONEI, Anuario Estadístico de Cuba, 2013 to 2023 editions, chapter 5',
		url: 'http://www.one.cu/aec2018/05%20Cuentas%20Nacionales.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Oficina Nacional de Estadística e Información (Cuba)',
			date: '2024',
			title: 'Anuario Estadístico de Cuba: Cuentas Nacionales',
			detail:
				'household consumption at current and at 1997 prices: tables 5.14 (2013 and 2015 editions), 5.10 (2018) and 5.2 (2023); the ratio is ChronoFX’s. Read in the Internet Archive’s copies',
			url: 'http://www.one.cu/aec2018/05%20Cuentas%20Nacionales.pdf',
			retrieved: '2027-01-01'
		}
	},
	'mods-cpi-2026': {
		id: 'mods-cpi-2026',
		name: 'Ministry of Data and Statistics (South Korea), consumer prices, December and year 2026',
		url: 'https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=448762',
		license: 'No licence read; one figure cited',
		ref: {
			type: 'report',
			author: '국가데이터처',
			date: '2026-12-31',
			title: '2026년 12월 및 연간 소비자물가동향',
			detail: 'p. 12',
			url: 'https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=448762',
			retrieved: '2027-01-01'
		}
	},
	'surs-cpi-2026': {
		id: 'surs-cpi-2026',
		name: 'Statistical Office of Slovenia, consumer price indices, December 2026',
		url: 'https://www.stat.si/StatWeb/News/Index/14860',
		license: 'Free to use, naming the source (SURS)',
		ref: {
			type: 'webpage',
			author: 'Statistični urad Republike Slovenije',
			date: '2026-12-30',
			title: 'Indeksi cen življenjskih potrebščin, december 2026',
			detail: 'average growth, January to December',
			url: 'https://www.stat.si/StatWeb/News/Index/14860',
			retrieved: '2027-01-01'
		}
	},
	'ubos-cpi-2026': {
		id: 'ubos-cpi-2026',
		name: 'Uganda Bureau of Statistics, Consumer Price Index, December 2026',
		url: 'https://www.ubos.org/wp-content/uploads/publications/12_2026CPI_Publication_December_2026.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Uganda Bureau of Statistics',
			date: '2026-12-31',
			title: 'Consumer Price Index, December 2026',
			detail: 'PDF p. 27, calendar years, all items',
			url: 'https://www.ubos.org/wp-content/uploads/publications/12_2026CPI_Publication_December_2026.pdf',
			retrieved: '2027-01-01'
		}
	},
	'statbel-cpi-2026': {
		id: 'statbel-cpi-2026',
		name: 'Statbel, consumer price index, December 2026',
		url: 'https://statbel.fgov.be/nl/nieuws/de-inflatie-bedraagt-515',
		license: 'No licence read; one figure cited',
		ref: {
			type: 'webpage',
			author: 'Statbel',
			date: '2026-12-23',
			title: 'De inflatie bedraagt 5,15%',
			detail: 'Consumptieprijsindex van december 2026',
			url: 'https://statbel.fgov.be/nl/nieuws/de-inflatie-bedraagt-515',
			retrieved: '2027-01-01'
		}
	},
	'knbs-cpi-2026': {
		id: 'knbs-cpi-2026',
		name: 'Kenya National Bureau of Statistics, consumer price indices, October to December 2026',
		url: 'https://www.the-star.co.ke/news/2026-12-31-annual-consumer-price-inflation-rises-to-77-in-december-knbs',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'Kenya National Bureau of Statistics',
			date: '2026-12-31',
			title: 'Consumer Price Indices and Inflation Rates',
			detail: '157.60, 158.30 and 159.40, as the press gives them',
			url: 'https://www.the-star.co.ke/news/2026-12-31-annual-consumer-price-inflation-rises-to-77-in-december-knbs',
			retrieved: '2027-01-01'
		}
	},
	'inei-cpi-2026': {
		id: 'inei-cpi-2026',
		name: 'INEI (Peru), Resolución Jefatural 273-2026-INEI: the consumer price index',
		url: 'https://busquedas.elperuano.pe/dispositivo/NL/2588490-1',
		license: 'A legal notice; figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'Instituto Nacional de Estadística e Informática (Perú)',
			date: '2027-01-01',
			title:
				'Índices de Precios al Consumidor a Nivel Nacional y de Lima Metropolitana, diciembre de 2026',
			detail: 'article 1, the national index; the yearly average is ChronoFX’s',
			url: 'https://busquedas.elperuano.pe/dispositivo/NL/2588490-1',
			retrieved: '2027-01-01'
		}
	},
	'zamstats-cpi-2026': {
		id: 'zamstats-cpi-2026',
		name: 'Zambia Statistics Agency, inflation in December 2026',
		url: 'https://diggers.news/business/2027/01/01/inflation-closes-year-at-6-9/',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'webpage',
			author: 'News Diggers!',
			date: '2027-01-01',
			title: 'Inflation closes year at 6.9%',
			detail: 'from the agency’s briefing of 31 December',
			url: 'https://diggers.news/business/2027/01/01/inflation-closes-year-at-6-9/',
			retrieved: '2027-01-01'
		}
	},
	'onei-hogares-2024': {
		id: 'onei-hogares-2024',
		name: 'ONEI, Anuario Estadístico de Cuba 2024, chapter 5, table 5.2',
		url: 'https://www.onei.gob.cu/sites/default/files/publicaciones/2025-09/05-cuentas-nacionales_aec2024.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Oficina Nacional de Estadística e Información (Cuba)',
			date: '2025',
			title: 'Anuario Estadístico de Cuba 2024: Cuentas Nacionales',
			detail:
				'table 5.2, household consumption at current and at 1997 prices; the ratio is ChronoFX’s. Read in the Internet Archive’s copy of 27 October 2025',
			url: 'https://www.onei.gob.cu/sites/default/files/publicaciones/2025-09/05-cuentas-nacionales_aec2024.pdf'
		}
	},
	'onei-ipc-2025': {
		id: 'onei-ipc-2025',
		name: 'ONEI, Índice de Precios al Consumidor, monthly bulletins for 2025',
		url: 'https://onei.gob.cu/sites/default/files/publicaciones/2025-11/ipc-octubre-2025.pdf',
		license: 'No licence stated; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Oficina Nacional de Estadística e Información (Cuba)',
			date: '2025',
			title: 'Índice de Precios al Consumidor',
			detail:
				'December 2010 = 100; some months from press reports of the bulletins; the yearly average is ChronoFX’s',
			url: 'https://onei.gob.cu/sites/default/files/publicaciones/2025-11/ipc-octubre-2025.pdf'
		}
	},
	'sy-psc-2026': {
		id: 'sy-psc-2026',
		name: 'Syrian Planning and Statistics Commission, study of inflation in Syria 2010–2025 (2026)',
		url: 'https://psc.gov.sy/EG8/Studies/inflation-2010-2025.pdf',
		license: 'All rights reserved; figures cited',
		ref: {
			type: 'report',
			author: 'Syrian Planning and Statistics Commission',
			date: '2026',
			title: 'دراسة واقع التضخم في سوريا',
			detail: 'in Arabic; table 3, p. 12',
			url: 'https://psc.gov.sy/EG8/Studies/inflation-2010-2025.pdf'
		}
	},
	'schuler-asia': {
		id: 'schuler-asia',
		name: 'K. Schuler, Tables of modern monetary history: Asia (2005)',
		url: 'https://web.archive.org/web/20060113080122/http://users.erols.com/kurrency/asia.htm',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Schuler, K.',
			date: '2005',
			title: 'Tables of modern monetary history: Asia',
			detail: 'North Yemen',
			url: 'https://web.archive.org/web/20060113080122/http://users.erols.com/kurrency/asia.htm'
		}
	},
	'quintessences-budju': {
		id: 'quintessences-budju',
		name: 'Quintessences, on the coins of the Regency of Algiers (2016)',
		url: 'https://web.archive.org/web/20181001143619/http://quintessences.unblog.fr/2016/12/25/les-monnaies-de-la-regence-dalger-1ere-partie/',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			date: '2016',
			title: 'Les monnaies de la Régence d’Alger, 1ère partie',
			url: 'https://web.archive.org/web/20181001143619/http://quintessences.unblog.fr/2016/12/25/les-monnaies-de-la-regence-dalger-1ere-partie/'
		}
	},
	'rhodes-1983': {
		id: 'rhodes-1983',
		name: 'N. G. Rhodes, The Gaden Tangka of Tibet (1983)',
		url: 'https://orientalnumismaticsociety.org/archive/OP_017.pdf',
		license: 'Copyright; single figures quoted',
		ref: {
			type: 'article',
			author: 'Rhodes, N. G.',
			date: '1983',
			title: 'The Gaden Tangka of Tibet',
			detail: 'Oriental Numismatic Society Occasional Paper 17, p. 4'
		}
	},
	'poole-1887': {
		id: 'poole-1887',
		name: 'R. S. Poole, The Coins of the Shahs of Persia (1887)',
		url: 'https://archive.org/details/coinsofshahsofp00brit',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Poole, R. S.',
			date: '1887',
			title: 'The coins of the Shahs of Persia, Safavis, Afgháns, Efsháris, Zands, and Kájárs',
			detail: 'pp. lxi–lxiv',
			publisher: 'British Museum'
		}
	},
	'whitehead-1934': {
		id: 'whitehead-1934',
		name: 'R. B. Whitehead, Coins of Nādir Shāh and the Durrānī Dynasty (1934)',
		url: 'https://archive.org/details/in.ernet.dli.2015.502242',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Whitehead, R. B.',
			date: '1934',
			title:
				'Catalogue of coins in the Panjab Museum, Lahore, vol. III: Coins of Nādir Shāh and the Durrānī dynasty',
			detail: 'pp. xxxiii–xxxiv',
			publisher: 'Clarendon Press'
		}
	},
	'kann-1927': {
		id: 'kann-1927',
		name: 'E. Kann, The Currencies of China (1927)',
		url: 'https://archive.org/details/currenciesofchin00kann',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Kann, E.',
			date: '1927',
			title: 'The currencies of China',
			detail: 'pp. 419–426',
			publisher: 'Kelly & Walsh'
		}
	},
	'slatin-1896': {
		id: 'slatin-1896',
		name: 'R. C. Slatin, Fire and Sword in the Sudan (1896)',
		url: 'https://archive.org/details/fireswordinsuda00slat',
		license: 'Public domain (published 1896)',
		ref: {
			type: 'book',
			author: 'Slatin, R. C.',
			date: '1896',
			title: 'Fire and sword in the Sudan',
			detail: 'pp. 407 and 541–542',
			publisher: 'Arnold',
			url: 'https://archive.org/details/fireswordinsuda00slat'
		}
	},
	'china-year-book-1935': {
		id: 'china-year-book-1935',
		name: 'The China Year Book 1935',
		url: 'https://archive.org/details/china-year-book-1935',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			date: '1935',
			title: 'The China year book 1935',
			detail: 'p. 166',
			url: 'https://archive.org/details/china-year-book-1935'
		}
	},
	'becker-1938': {
		id: 'becker-1938',
		name: 'Becker, A Critical Study of China’s Monetary Problems (1938)',
		url: 'https://scholar.uc.edu/downloads/4b29b599p?locale=es',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Becker',
			date: '1938',
			title: 'A critical study of China’s monetary problems',
			detail: 'table 4, p. 156',
			publisher: 'University of Cincinnati',
			url: 'https://scholar.uc.edu/downloads/4b29b599p?locale=es'
		}
	},
	'china-year-book-1939': {
		id: 'china-year-book-1939',
		name: 'The China Year Book 1939',
		url: 'https://archive.org/details/china-year-book-1939',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			date: '1939',
			title: 'The China year book 1939',
			detail: 'pp. 30 and 612',
			url: 'https://archive.org/details/china-year-book-1939'
		}
	},
	'china-handbook-1943': {
		id: 'china-handbook-1943',
		name: 'China Handbook 1937–1943',
		url: 'https://archive.org/details/chinahandbook19300chin',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Chinese Ministry of Information',
			date: '1943',
			title: 'China handbook 1937–1943',
			detail: 'p. 537',
			publisher: 'Macmillan',
			url: 'https://archive.org/details/chinahandbook19300chin'
		}
	},
	'cig-manchuria-1947': {
		id: 'cig-manchuria-1947',
		name: 'US Central Intelligence Group, currency in use in Manchuria (1947)',
		url: 'https://archive.org/details/CIA-RDP82-00457R000300220006-2',
		license: 'Public domain (a work of the United States government)',
		ref: {
			type: 'report',
			author: 'Central Intelligence Group',
			date: '1947',
			title: 'Currency in use in Manchuria',
			detail: 'pp. 1–3',
			url: 'https://archive.org/details/CIA-RDP82-00457R000300220006-2'
		}
	},
	'frus-1948-mukden': {
		id: 'frus-1948-mukden',
		name: 'US consul general at Mukden, 27 May 1948 (FRUS 1948, vol. VII)',
		url: 'https://history.state.gov/historicaldocuments/frus1948v07/d204',
		license: 'Public domain (a work of the United States government)',
		ref: {
			type: 'report',
			author: 'US Department of State',
			date: '1973',
			title: 'Foreign Relations of the United States, 1948, vol. VII',
			detail: 'document 204, p. 263',
			url: 'https://history.state.gov/historicaldocuments/frus1948v07/d204'
		}
	},
	'tw-archives-gold-yuan': {
		id: 'tw-archives-gold-yuan',
		name: 'National Archives Administration (Taiwan), papers on the gold yuan (1948)',
		url: 'https://www.archives.gov.tw/tw/arctw/69-2018.html',
		license: 'No terms read; an official document, cited as fact',
		ref: {
			type: 'report',
			author: 'National Archives Administration',
			title: '金圓券',
			detail: '0037/000308/1, figures 1 and 2',
			url: 'https://www.archives.gov.tw/tw/arctw/69-2018.html'
		}
	},
	'fisch-1988': {
		id: 'fisch-1988',
		name: 'A. G. Fisch, Military Government in the Ryukyu Islands, 1945–1950 (1988)',
		url: 'https://archive.org/details/militarygovernme00arno',
		license: 'Public domain (a work of the United States government)',
		ref: {
			type: 'book',
			author: 'Fisch, A. G.',
			date: '1988',
			title: 'Military government in the Ryukyu Islands, 1945–1950',
			detail: 'p. 242',
			publisher: 'US Army Center of Military History',
			url: 'https://archive.org/details/militarygovernme00arno'
		}
	},
	'ryukyu-ordinances': {
		id: 'ryukyu-ordinances',
		name: 'US Military Government and Civil Administration in the Ryukyus, proclamations and ordinances (1946–1958)',
		url: 'https://www3.archives.pref.okinawa.jp/RDA/data01/RDAP000027/index.html?page=110',
		license: 'Public domain (a work of the United States government)',
		ref: {
			type: 'legislation',
			author: 'US Military Government in the Ryukyu Islands',
			date: '1950',
			title: 'Proclamations and ordinances',
			detail:
				'Special Proclamation 7 and 30, Ordinances 6 and 14, as scanned by the Okinawa Prefectural Archives',
			url: 'https://www3.archives.pref.okinawa.jp/RDA/data01/RDAP000027/index.html?page=110'
		}
	},
	'ryukyu-mission-1949': {
		id: 'ryukyu-mission-1949',
		name: 'SCAP, Economic Mission to the Ryukyus (1949)',
		url: 'https://onthebanks.msu.edu/recordFiles/162-565-7221/UA17-348_Box5384_folder23.pdf',
		license: 'Public domain (a work of the United States government)',
		ref: {
			type: 'report',
			author: 'Supreme Commander for the Allied Powers, Economic and Scientific Section',
			date: '1949',
			title: 'Economic mission to the Ryukyus',
			detail: 'p. 34',
			url: 'https://onthebanks.msu.edu/recordFiles/162-565-7221/UA17-348_Box5384_folder23.pdf'
		}
	},
	'laporte-1908': {
		id: 'laporte-1908',
		name: 'L. Laporte, Le problème monétaire dans nos vieilles colonies (1908)',
		url: 'https://archive.org/details/leproblememoneta00lapo',
		license: 'Public domain (published 1908)',
		ref: {
			type: 'book',
			author: 'Laporte, L.',
			date: '1908',
			title: 'Le problème monétaire dans nos vieilles colonies',
			detail: 'pp. 114–138',
			url: 'https://archive.org/details/leproblememoneta00lapo'
		}
	},
	'unienville-1838': {
		id: 'unienville-1838',
		name: 'C. M. A. d’Unienville, Statistique de l’île Maurice (1838)',
		url: 'https://archive.org/details/bub_gb_IJE9AAAAMAAJ',
		license: 'Public domain (published 1838)',
		ref: {
			type: 'book',
			author: 'd’Unienville, C. M. A.',
			date: '1838',
			title: 'Statistique de l’île Maurice et ses dépendances, vol. 1',
			detail: 'pp. 357–358',
			url: 'https://archive.org/details/bub_gb_IJE9AAAAMAAJ'
		}
	},
	'prentout-1901': {
		id: 'prentout-1901',
		name: 'H. Prentout, L’Île de France sous Decaen (1901)',
		url: 'https://archive.org/details/liledefrancesous00pren',
		license: 'Public domain (published 1901)',
		ref: {
			type: 'book',
			author: 'Prentout, H.',
			date: '1901',
			title: 'L’Île de France sous Decaen, 1803–1810',
			detail: 'pp. 209–211',
			publisher: 'Hachette',
			url: 'https://archive.org/details/liledefrancesous00pren'
		}
	},
	'liganda-reunion': {
		id: 'liganda-reunion',
		name: 'liganda.ch, Réunion',
		url: 'https://liganda.ch/ligmohi/RE_ccyunit.html',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'liganda.ch',
			title: 'Réunion: timeline',
			url: 'https://liganda.ch/ligmohi/RE_ccyunit.html'
		}
	},
	'kharunova-2019': {
		id: 'kharunova-2019',
		name: 'M. M.-B. Kharunova and R. Sh. Kharunov, in New Research of Tuva (2019)',
		url: 'https://nit.tuva.asia/nit/en/article/download/876/1269',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Kharunova, M. M.-B., & Kharunov, R. Sh.',
			date: '2019',
			title: 'Новые исследования Тувы, no. 3',
			container: 'New Research of Tuva',
			url: 'https://nit.tuva.asia/nit/en/article/download/876/1269'
		}
	},
	'azerbaijan-baku-1920': {
		id: 'azerbaijan-baku-1920',
		name: 'The newspaper Azerbaijan (Baku), 1920',
		url: 'https://dspace.nplg.gov.ge/handle/1234/618680',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			date: '1920',
			title: 'Бюллетень Бакинской биржи',
			detail: 'nos. 14 and 19, p. 4',
			container: 'Азербайджанъ (Baku)',
			url: 'https://dspace.nplg.gov.ge/handle/1234/618680'
		}
	},
	'zarya-vostoka-1922': {
		id: 'zarya-vostoka-1922',
		name: 'Zarya Vostoka (Tiflis), 1922',
		url: 'https://dspace.nplg.gov.ge/handle/1234/465196',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			date: '1922',
			title: 'Справочник биржи',
			detail: 'nos. 20, 23, 79, 93 and 163',
			container: 'Заря Востока (Tiflis)',
			url: 'https://dspace.nplg.gov.ge/handle/1234/465196'
		}
	},
	'fo-416-1921': {
		id: 'fo-416-1921',
		name: 'British intelligence summaries on Persia, 1921',
		url: 'https://archive.org/details/affairs-of-persia',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'UK Foreign Office',
			date: '1921',
			title: 'Affairs of Persia (FO 416/69 and 416/70)',
			detail: 'pp. 69 and 51',
			url: 'https://archive.org/details/affairs-of-persia'
		}
	},
	'commerce-reports-1920': {
		id: 'commerce-reports-1920',
		name: 'US Commerce Reports, November 1920',
		url: 'https://archive.org/details/supplementt16192010unit',
		license: 'Public domain (a US government publication)',
		ref: {
			type: 'report',
			author: 'US Department of Commerce',
			date: '1920',
			title: 'Supplement to Commerce Reports, no. 16b',
			detail: '10 November 1920, pp. 2, 4 and 8',
			url: 'https://archive.org/details/supplementt16192010unit'
		}
	},
	'near-east-relief-1921': {
		id: 'near-east-relief-1921',
		name: 'Near East Relief (Constantinople), 1921–22',
		url: 'https://archive.org/details/ldpd_12070546_003',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Near East Relief',
			date: '1921',
			title: 'Reports from Alexandropol and Erivan',
			detail: 'vol. III, no. 23 and vol. IV, no. 4',
			container: 'Near East Relief (Constantinople)',
			url: 'https://archive.org/details/ldpd_12070546_003'
		}
	},
	'cba-history': {
		id: 'cba-history',
		name: 'Central Bank of Armenia: history of its notes and coins',
		url: 'https://www.cba.am/en/SitePages/acharmeniannotescoins.aspx',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			author: 'Central Bank of Armenia',
			title: 'Armenian notes and coins',
			url: 'https://www.cba.am/en/SitePages/acharmeniannotescoins.aspx'
		}
	},
	'gelora-1964': {
		id: 'gelora-1964',
		name: 'Indonesia’s decree on the Riau rupiah, 1963',
		url: 'https://archive.org/details/GelorakonfrontasimengganjangMalaysia',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Departemen Penerangan',
			date: '1964',
			title: 'Gelora konfrontasi mengganjang “Malaysia”',
			detail: 'Penetapan Presiden no. 9/1963, pp. 227–233',
			url: 'https://archive.org/details/GelorakonfrontasimengganjangMalaysia'
		}
	},
	'wb-yar-1978': {
		id: 'wb-yar-1978',
		name: 'World Bank, report 2057a-YAR (1978), vol. II',
		url: 'https://documents.worldbank.org/curated/en/757041468168255148/pdf/multi0page.pdf',
		license: 'World Bank document; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1978',
			title: 'Yemen Arab Republic: development of a traditional economy',
			detail: 'Report 2057a-YAR, vol. II, p. 121',
			url: 'https://documents.worldbank.org/curated/en/757041468168255148/pdf/multi0page.pdf'
		}
	},
	'wb-yar-1989': {
		id: 'wb-yar-1989',
		name: 'World Bank, report 7777-YAR (1989), vol. II, table 10.1',
		url: 'https://documents.worldbank.org/curated/en/305381468183252280/pdf/multi0page.pdf',
		license: 'World Bank document; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1989',
			title:
				'Yemen Arab Republic: country economic memorandum. Agenda for sustainable growth during the oil era',
			detail: 'Report 7777-YAR, vol. II, table 10.1, p. 60',
			url: 'https://documents.worldbank.org/curated/en/305381468183252280/pdf/multi0page.pdf'
		}
	},
	'nguyen-anh-huy-2021': {
		id: 'nguyen-anh-huy-2021',
		name: 'Nguyễn Anh Huy, on the currency front in Vietnam (2021)',
		url: 'https://vjol.info.vn/index.php/ncpt-hue/article/download/55332/45876/',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Nguyễn Anh Huy',
			date: '2021',
			title: 'Về mặt trận tiền tệ ở Việt Nam',
			container: 'Tạp chí Nghiên cứu và Phát triển',
			detail: 'no. 1 (164), pp. 16, 21 and 39',
			url: 'https://vjol.info.vn/index.php/ncpt-hue/article/download/55332/45876/'
		}
	},
	'cia-vietnam': {
		id: 'cia-vietnam',
		name: 'US intelligence reports on the Việt Minh’s money (1947–1952)',
		url: 'https://archive.org/details/cia-readingroom-document-cia-rdp82-00457r009800080010-9',
		license: 'Public domain (a work of the United States government)',
		ref: {
			type: 'report',
			author: 'Central Intelligence Agency',
			date: '1951',
			title: 'Currency situation in Democratic Republic of Vietnam controlled zone',
			detail: 'with reports of July 1947, January and December 1950, and April 1952',
			url: 'https://archive.org/details/cia-readingroom-document-cia-rdp82-00457r009800080010-9'
		}
	},
	'tertrais-2002': {
		id: 'tertrais-2002',
		name: 'H. Tertrais, La piastre et le fusil (2002)',
		url: 'https://books.openedition.org/igpde/3322',
		license: '© the publisher; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Tertrais, H.',
			date: '2002',
			title: 'La piastre et le fusil: le coût de la guerre d’Indochine, 1945–1954',
			detail: 'chapters I and VI',
			publisher: 'Institut de la gestion publique et du développement économique',
			url: 'https://books.openedition.org/igpde/3322'
		}
	},
	'garnaut-manning-1974': {
		id: 'garnaut-manning-1974',
		name: 'R. Garnaut and C. Manning, Irian Jaya (1974), table 9',
		url: 'https://openresearch-repository.anu.edu.au/handle/1885/115044',
		license: 'No terms found; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Garnaut, R., & Manning, C.',
			date: '1974',
			title: 'Irian Jaya: the transformation of a Melanesian economy',
			detail: 'table 9, p. 33',
			publisher: 'Australian National University Press',
			url: 'https://openresearch-repository.anu.edu.au/handle/1885/115044'
		}
	},
	'bi-papua-2025': {
		id: 'bi-papua-2025',
		name: 'Bank Indonesia Institute, on eastern Indonesia’s money (2025)',
		url: 'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku-Papua.pdf',
		license: '© Bank Indonesia; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Bank Indonesia Institute',
			date: '2025',
			title: 'Membangun pilar kedaulatan ekonomi di Indonesia Timur',
			detail: 'pp. 267 and 297',
			url: 'https://www.bi.go.id/id/bi-institute/publikasi/Documents/Buku-Papua.pdf'
		}
	},
	'keppres-irian-1970': {
		id: 'keppres-irian-1970',
		name: 'Indonesia, presidential decree 31/1970',
		url: 'https://archive.org/details/peraturan-indonesia-keputusan-presiden-keppres-1970',
		license: 'A law; no terms found',
		ref: {
			type: 'legislation',
			author: 'Republic of Indonesia',
			date: '1970',
			title: 'Keputusan Presiden no. 31/1970',
			url: 'https://archive.org/details/peraturan-indonesia-keputusan-presiden-keppres-1970'
		}
	},
	'china-handbook-1950': {
		id: 'china-handbook-1950',
		name: 'China Handbook 1950, chapter 18',
		url: 'https://archive.org/details/chinahandbook19500chin',
		license: 'Public domain (HathiTrust)',
		ref: {
			type: 'book',
			author: 'China Handbook Editorial Board',
			date: '1950',
			title: 'China handbook 1950',
			detail: 'tables 1–2, pp. 442–443, and p. 447',
			publisher: 'Rockport Press',
			url: 'https://archive.org/details/chinahandbook19500chin'
		}
	},
	'un-syb-1964': {
		id: 'un-syb-1964',
		name: 'United Nations, Statistical Yearbook 1964, table 169',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB16.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1965',
			title: 'Statistical yearbook 1964',
			detail: '16th issue, table 169, pp. 520, 524',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB16.pdf'
		}
	},
	'un-syb-1968': {
		id: 'un-syb-1968',
		name: 'United Nations, Statistical Yearbook 1968, table 181',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB20.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1969',
			title: 'Statistical yearbook 1968',
			detail: '20th issue, table 181, p. 541',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB20.pdf'
		}
	},
	'un-syb-1974': {
		id: 'un-syb-1974',
		name: 'United Nations, Statistical Yearbook 1974, table 179',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB26.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1975',
			title: 'Statistical yearbook 1974',
			detail: '26th issue, table 179, pp. 592, 595',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB26.pdf'
		}
	},
	'un-syb-1979': {
		id: 'un-syb-1979',
		name: 'United Nations, Statistical Yearbook 1979/80, table 168',
		url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB31.pdf',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1981',
			title: 'Statistical yearbook 1979/80',
			detail: '31st issue, table 168, pp. 720–726',
			publisher: 'United Nations',
			url: 'https://unstats.un.org/UNSDWebsite/Publications/StatisticalYearbook/SYB31.pdf'
		}
	},
	'un-syb-1961': {
		id: 'un-syb-1961',
		name: 'United Nations, Statistical Yearbook 1961, table 162',
		url: 'https://digitallibrary.un.org/record/3845693',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1962',
			title: 'Statistical yearbook 1961',
			detail: '13th issue, table 162, pp. 480–485',
			publisher: 'United Nations',
			url: 'https://digitallibrary.un.org/record/3845693'
		}
	},
	'imf-cr-96-44': {
		id: 'imf-cr-96-44',
		name: 'IMF, Djibouti: Statistical Annex (Country Report 96/44), table 15',
		url: 'https://www.imf.org/en/Publications/CR/Issues/2016/12/30/Djibouti-Statistical-Annex-702',
		license: 'IMF terms: free non-commercial reuse with attribution',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1996',
			title: 'Djibouti: Statistical annex',
			detail: 'IMF Staff Country Report No. 96/44, table 15, p. 15',
			url: 'https://www.imf.org/en/Publications/CR/Issues/2016/12/30/Djibouti-Statistical-Annex-702'
		}
	},
	'imf-cr-96-104': {
		id: 'imf-cr-96-104',
		name: 'IMF, Bosnia and Herzegovina: Recent Economic Developments (Country Report 96/104), table 15',
		url: 'https://www.elibrary.imf.org/view/journals/002/1996/104/article-A001-en.xml',
		license: 'IMF terms: free non-commercial reuse with attribution',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1996',
			title: 'Bosnia and Herzegovina: Recent economic developments',
			detail: 'IMF Staff Country Report No. 96/104, table 15, p. 86',
			url: 'https://www.elibrary.imf.org/view/journals/002/1996/104/article-A001-en.xml'
		}
	},
	'wb-fsu-1995': {
		id: 'wb-fsu-1995',
		name: 'World Bank, Statistical Handbook 1995: States of the Former USSR, table 3-2 for Georgia, p. 205',
		url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/271611468757191932',
		license: '© 1995 World Bank, publicly disclosed; facts cited',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1995',
			title: 'Statistical Handbook 1995: States of the Former USSR',
			detail: 'Georgia, table 3-2, p. 205',
			url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/271611468757191932'
		}
	},
	'wb-fsu-1996': {
		id: 'wb-fsu-1996',
		name: 'World Bank, Statistical Handbook 1996: States of the Former USSR, table 7-1 for Georgia, pp. 189–190',
		url: 'https://documents1.worldbank.org/curated/en/849321468753273923/pdf/multi0page.pdf',
		license: '© 1996 World Bank, publicly disclosed; facts cited',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1996',
			title: 'Statistical Handbook 1996: States of the Former USSR',
			detail: 'Georgia, table 7-1, pp. 189–190',
			url: 'https://documents1.worldbank.org/curated/en/849321468753273923/pdf/multi0page.pdf'
		}
	},
	'nbg-coupon-days': {
		id: 'nbg-coupon-days',
		name: 'National Bank of Georgia, Official Daily Exchange Rates, 1993–2000',
		url: 'https://web.archive.org/web/20101221230231/http://www.nbg.gov.ge/uploads/exchangeratesunglisurad/official_daily_exchange_rates_19932000eng.xls',
		license: 'Published by the National Bank of Georgia; facts cited',
		ref: {
			type: 'report',
			author: 'National Bank of Georgia',
			date: '2008',
			title: 'Official Daily Exchange Rates, 1993–2000',
			url: 'https://web.archive.org/web/20101221230231/http://www.nbg.gov.ge/uploads/exchangeratesunglisurad/official_daily_exchange_rates_19932000eng.xls'
		}
	},
	'skrabo-2010': {
		id: 'skrabo-2010',
		name: 'Škrabo (2010), The last banknotes of the SFR Yugoslavia: the Croatian dinar’s first value, 1991',
		url: 'https://hrcak.srce.hr/file/344665',
		license: 'Open access at Hrčak; figures cited',
		ref: {
			type: 'article',
			author: 'Škrabo, Ivan',
			date: '2010',
			title: 'Posljednje novčanice SFR Jugoslavije',
			container: 'Numizmatičke vijesti 63',
			detail: 'p. 165',
			url: 'https://hrcak.srce.hr/file/344665'
		}
	},
	'cribb-1981': {
		id: 'cribb-1981',
		name: 'Cribb (1981), Political Dimensions of the Currency Question, 1945–1947: the Republic’s rupiah in Jakarta',
		url: 'https://hdl.handle.net/1813/53717',
		license: 'Open access at Cornell eCommons; figures cited',
		ref: {
			type: 'article',
			author: 'Cribb, Robert',
			date: '1981',
			title: 'Political Dimensions of the Currency Question, 1945–1947',
			container: 'Indonesia 31',
			detail: 'p. 133',
			url: 'https://hdl.handle.net/1813/53717'
		}
	},
	'mk-nbrm-1993': {
		id: 'mk-nbrm-1993',
		name: 'National Bank of the Republic of Macedonia, Annual Report 1993: the denar’s rate at the start of 1993',
		url: 'https://www.nbrm.mk/WBStorage/Files/annual_report_1993.pdf',
		license: 'Central bank publication; figures cited',
		ref: {
			type: 'report',
			author: 'National Bank of the Republic of Macedonia',
			date: '1994',
			title: 'Annual Report 1993',
			container: 'National Bank of the Republic of Macedonia',
			detail: 'pp. 30 and 32',
			url: 'https://www.nbrm.mk/WBStorage/Files/annual_report_1993.pdf'
		}
	},
	'imf-wp-1999-65': {
		id: 'imf-wp-1999-65',
		name: 'Wang, The Georgian Hyperinflation and Stabilization, IMF Working Paper 99/65, table 5 and chart 2, pp. 25 and 31',
		url: 'https://www.elibrary.imf.org/view/journals/001/1999/065/article-A001-en.xml',
		license: 'IMF publication; figures cited',
		ref: {
			type: 'report',
			author: 'Wang, Jian-Ye',
			date: '1999',
			title: 'The Georgian Hyperinflation and Stabilization (IMF Working Paper 99/65)',
			detail: 'table 5, p. 25; chart 2, p. 31',
			url: 'https://www.elibrary.imf.org/view/journals/001/1999/065/article-A001-en.xml'
		}
	},
	'wb-arm-1996': {
		id: 'wb-arm-1996',
		name: 'World Bank, Armenia: Confronting poverty issues, Report No. 15693-AM, statistical annex, table 2',
		url: 'https://documents.worldbank.org/curated/en/954471468768598640',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1996',
			title: 'Armenia: Confronting poverty issues',
			detail: 'Report No. 15693-AM, statistical annex, table 2',
			url: 'https://documents.worldbank.org/curated/en/954471468768598640'
		}
	},
	'wb-kgz-1995': {
		id: 'wb-kgz-1995',
		name: 'World Bank, Kyrgyz Republic: Economic report, Report No. 14643-KG, table 9-2A',
		url: 'https://documents.worldbank.org/curated/en/370441676269167102',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1995',
			title: 'Kyrgyz Republic: Economic report',
			detail: 'Report No. 14643-KG, table 9-2A',
			url: 'https://documents.worldbank.org/curated/en/370441676269167102'
		}
	},
	'wb-fsu-1994': {
		id: 'wb-fsu-1994',
		name: 'World Bank, Statistical Handbook 1994: States of the former USSR, table 8-1, p. 712',
		url: 'https://documents.worldbank.org/curated/en/839471468774310020',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1994',
			title: 'Statistical handbook 1994: States of the former USSR',
			detail: 'table 8-1, p. 712',
			url: 'https://documents.worldbank.org/curated/en/839471468774310020'
		}
	},
	'wb-fsu-1996-prices': {
		id: 'wb-fsu-1996-prices',
		name: 'World Bank, Statistical Handbook 1996: States of the former USSR, table 7-1, pp. 433–434, 465–466 and 533–534',
		url: 'https://documents.worldbank.org/curated/en/849321468753273923',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1996',
			title: 'Statistical handbook 1996: States of the former USSR',
			detail: 'table 7-1, pp. 433–434, 465–466 and 533–534',
			url: 'https://documents.worldbank.org/curated/en/849321468753273923'
		}
	},
	'wb-sle-1993': {
		id: 'wb-sle-1993',
		name: 'World Bank, Sierra Leone: Policies for sustained economic growth and poverty alleviation, Report No. 11371-SL, table 9.2',
		url: 'https://documents.worldbank.org/curated/en/977601468113353742',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1993',
			title: 'Sierra Leone: Policies for sustained economic growth and poverty alleviation',
			detail: 'Report No. 11371-SL, table 9.2',
			url: 'https://documents.worldbank.org/curated/en/977601468113353742'
		}
	},
	'wb-vnm-1990': {
		id: 'wb-vnm-1990',
		name: 'World Bank, Vietnam: Stabilization and structural reforms, Report No. 8249-VN, table 2.4, p. 19',
		url: 'https://documents.worldbank.org/curated/en/453021468143044423',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1990',
			title: 'Vietnam: Stabilization and structural reforms',
			detail: 'Report No. 8249-VN, table 2.4, p. 19',
			url: 'https://documents.worldbank.org/curated/en/453021468143044423'
		}
	},
	'un-mbs-1948': {
		id: 'un-mbs-1948',
		name: 'United Nations, Monthly Bulletin of Statistics, February 1948, table 64, and September 1948, table 59',
		url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1948-02_2_2',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1948',
			title: 'Monthly bulletin of statistics',
			detail: 'February 1948, table 64, pp. 151 and 155; September 1948, table 59, p. 150',
			publisher: 'United Nations',
			url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1948-02_2_2'
		}
	},
	'un-mbs-1953': {
		id: 'un-mbs-1953',
		name: 'United Nations, Monthly Bulletin of Statistics, December 1953, table 53, p. 139',
		url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1953-12_7_12',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			date: '1953',
			title: 'Monthly bulletin of statistics',
			detail: 'December 1953, table 53, p. 139',
			publisher: 'United Nations',
			url: 'https://archive.org/details/sim_united-nations-statistical-office-monthly-bulletin_1953-12_7_12'
		}
	},
	'lon-mbs-1944': {
		id: 'lon-mbs-1944',
		name: 'League of Nations, Monthly Bulletin of Statistics, February 1944, table 7',
		url: 'https://archive.org/details/united-nations-statistical-office-monthly-bulletin_1944-02_25_2',
		license: 'League of Nations publication',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1944',
			title: 'Monthly bulletin of statistics',
			detail: 'February 1944, table 7',
			publisher: 'League of Nations',
			url: 'https://archive.org/details/united-nations-statistical-office-monthly-bulletin_1944-02_25_2'
		}
	},
	'terzi-2023': {
		id: 'terzi-2023',
		name: 'Terzi (2023), table I, p. 297: the Ottoman Public Debt Administration’s consumer prices in Istanbul, after Çavdar (1971)',
		url: 'https://doi.org/10.53478/TUBA.978-625-8352-73-3.ch06',
		license: '© Türkiye Bilimler Akademisi; figures cited as facts',
		ref: {
			type: 'chapter',
			author: 'Terzi, A.',
			date: '2023',
			title: 'Mütareke Dönemi İstanbul’unda İktisâdi Düzenlemeler',
			detail: 'table I, p. 297, after Çavdar (1971), pp. 117–118',
			container: 'Millî Mücadele’nin Yerel Tarihi 1918–1923',
			publisher: 'Türkiye Bilimler Akademisi',
			url: 'https://doi.org/10.53478/TUBA.978-625-8352-73-3.ch06'
		}
	},
	'wb-khm-1999': {
		id: 'wb-khm-1999',
		name: 'World Bank, Cambodia: Public expenditure review, volume 2, statistical appendix, table 6, p. 109',
		url: 'https://documents.worldbank.org/curated/en/857481468020056187',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1999',
			title: 'Cambodia: Public expenditure review, volume 2',
			detail: 'statistical appendix, table 6, p. 109',
			url: 'https://documents.worldbank.org/curated/en/857481468020056187'
		}
	},
	'wb-mng-1997': {
		id: 'wb-mng-1997',
		name: 'World Bank, Mongolia: Country economic memorandum: Policies for faster growth, annex 3, table 27, pp. 86–89',
		url: 'https://documents.worldbank.org/curated/en/732251468758143721',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1997',
			title: 'Mongolia: Country economic memorandum: Policies for faster growth',
			detail: 'annex 3, table 27, pp. 86–89',
			url: 'https://documents.worldbank.org/curated/en/732251468758143721'
		}
	},
	'wb-moz-1990': {
		id: 'wb-moz-1990',
		name: 'World Bank, Mozambique: Restoring rural production and trade, volume 2: Statistical appendices, table 4.c, p. 25',
		url: 'https://documents.worldbank.org/curated/en/291761468287750919',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1990',
			title: 'Mozambique: Restoring rural production and trade, volume 2: Statistical appendices',
			detail: 'table 4.c, p. 25',
			url: 'https://documents.worldbank.org/curated/en/291761468287750919'
		}
	},
	'un-ama': {
		id: 'un-ama',
		name: 'United Nations, National Accounts Main Aggregates: IMF-based exchange rates',
		url: 'https://unstats.un.org/unsd/snaama/Downloads',
		license: 'United Nations terms: free reuse with source cited',
		ref: {
			type: 'dataset',
			author: 'United Nations Statistics Division',
			title: 'National accounts main aggregates database',
			detail: 'Exchange rates/population, all countries',
			url: 'https://unstats.un.org/unsd/snaama/Downloads',
			retrieved: '2026-12-03'
		}
	},
	'bcb-fx': {
		id: 'bcb-fx',
		name: 'Banco Central do Brasil, SGS series 3694: US dollar, selling rate, yearly average',
		url: 'https://dadosabertos.bcb.gov.br/dataset/3692-sgs',
		license: 'Open Data Commons Open Database License (ODbL)',
		ref: {
			type: 'dataset',
			author: 'Banco Central do Brasil',
			title: 'Taxa de câmbio - Livre - Dólar americano (venda) - Média de período - anual',
			detail: 'Sistema Gerenciador de Séries Temporais, series 3694',
			url: 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.3694/dados?formato=json',
			retrieved: '2026-12-04'
		}
	},
	'oenb-dinar': {
		id: 'oenb-dinar',
		name: 'Stojanović, Exchange rate regimes of the dinar 1945–1990 (OeNB), table 1',
		url: 'https://www.oenb.at/en/Publications/Economics/Workshops/2008.html',
		ref: {
			type: 'report',
			author: 'Stojanović, B.',
			date: '2008',
			title:
				'Exchange rate regimes of the dinar 1945–1990: An assessment of appropriateness and efficiency',
			detail: 'Proceedings of OeNB Workshops No. 13, table 1, p. 202',
			publisher: 'Oesterreichische Nationalbank',
			url: 'https://www.oenb.at/dam/jcr:dceeca43-b473-407e-8586-d81a3ae554cd/stojanovic_tcm16-80905.pdf'
		}
	},
	'wb-yugoslavia-1961': {
		id: 'wb-yugoslavia-1961',
		name: 'World Bank, The economy of Yugoslavia (1961): settlement rate',
		url: 'https://documents1.worldbank.org/curated/en/689341468303639324/pdf/multi0page.pdf',
		ref: {
			type: 'report',
			author: 'International Bank for Reconstruction and Development',
			date: '1961-01-19',
			title: 'The economy of Yugoslavia',
			detail: 'Currency equivalents and para. 54, p. 12',
			url: 'https://documents1.worldbank.org/curated/en/689341468303639324/pdf/multi0page.pdf'
		}
	},
	'nby-lists': {
		id: 'nby-lists',
		name: 'National Bank of Yugoslavia exchange rate lists, via Kursna Lista',
		url: 'https://www.kursna-lista.com/en/historical-serbian-dinar-rates',
		license: 'CC BY 4.0',
		ref: {
			type: 'webpage',
			title: 'Yugoslav dinar exchange rate history 1967–1999',
			container: 'Kursna Lista',
			detail: 'December 2000 from Liganda, Monetary history: Yugoslavia',
			url: 'https://www.kursna-lista.com/en/historical-serbian-dinar-rates',
			retrieved: '2026-12-03'
		}
	},
	'panic-2023': {
		id: 'panic-2023',
		name: 'Panić (2023), Implications of hyperinflation on economic activities, tables 5 and 7',
		url: 'https://aas.modul.ac.at/MU/MUDoc.pl?file=thesis1361.pdf&tid=1361',
		license: 'Official statistics, reprinted in a thesis',
		ref: {
			type: 'report',
			author: 'Panić, N.',
			date: '2023',
			title:
				'Implications of hyperinflation on economic activities: The example of the former Yugoslavia',
			detail: 'Bachelor’s thesis, tables 5 and 7, pp. 33–37, citing Bukvić and Ilić (1996)',
			publisher: 'Modul University Vienna',
			url: 'https://aas.modul.ac.at/MU/MUDoc.pl?file=thesis1361.pdf&tid=1361'
		}
	},
	'oecd-yugoslavia': {
		id: 'oecd-yugoslavia',
		name: 'OECD Economic Surveys: Yugoslavia (1965, 1972, 1981 and 1990), price tables',
		url: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/1990/01/oecd-economic-surveys-yugoslavia-1990_g1g17157/eco_surveys-yucs-1990-en.pdf',
		license: 'OECD publication',
		ref: {
			type: 'report',
			author: 'Organisation for Economic Co-operation and Development',
			date: '1990',
			title: 'OECD economic surveys: Yugoslavia',
			detail:
				'Statistical annex, table I, p. 98; with the surveys of 1965 (table V, pp. 48–49), 1972 (p. 63) and 1981 (p. 56)',
			publisher: 'OECD',
			url: 'https://www.oecd.org/content/dam/oecd/en/publications/reports/1990/01/oecd-economic-surveys-yugoslavia-1990_g1g17157/eco_surveys-yucs-1990-en.pdf'
		}
	},
	'reichsamt-1925': {
		id: 'reichsamt-1925',
		name: 'Statistisches Reichsamt, Zahlen zur Geldentwertung in Deutschland 1914 bis 1923 (1925)',
		url: 'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEMonografie_derivate_00001667/WiSta-Sonderheft-01.pdf',
		ref: {
			type: 'report',
			author: 'Statistisches Reichsamt',
			date: '1925',
			title: 'Zahlen zur Geldentwertung in Deutschland 1914 bis 1923',
			detail:
				'Sonderheft 1 zu Wirtschaft und Statistik, 5. Jahrgang; tables I (p. 5), II.1 (p. 6) and IV.1 (p. 33)',
			url: 'https://www.statistischebibliothek.de/mir/servlets/MCRFileNodeServlet/DEMonografie_derivate_00001667/WiSta-Sonderheft-01.pdf'
		}
	},
	'destatis-ddr': {
		id: 'destatis-ddr',
		name: 'Statistisches Bundesamt, cost of living in East Germany 1985–1990',
		url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1990/pdf/514402342_0667.pdf',
		license:
			'Reproduction allowed with the source named, except for commercial purposes. Thirteen figures cited',
		ref: {
			type: 'book',
			author: 'Statistisches Bundesamt',
			date: '1990',
			title: 'Statistisches Jahrbuch 1990 für die Bundesrepublik Deutschland',
			detail:
				'Table 17.2, p. 667; for 1990, Fachserie 17, Reihe 7, December 1991, table 9.1, p. 66',
			url: 'https://digi.bib.uni-mannheim.de/fileadmin/statjahrb/514402342_1990/pdf/514402342_0667.pdf'
		}
	},
	'destatis-1972': {
		id: 'destatis-1972',
		name: 'Statistisches Bundesamt, Bevölkerung und Wirtschaft 1872–1972',
		url: 'https://archive.org/details/bevoelkerung-und-wirtschaft-1872-1972',
		ref: {
			type: 'book',
			author: 'Statistisches Bundesamt',
			date: '1972',
			title: 'Bevölkerung und Wirtschaft 1872–1972',
			detail: 'Section XIX, table 8, p. 250',
			url: 'https://archive.org/details/bevoelkerung-und-wirtschaft-1872-1972'
		}
	},
	'hanke-kwok-2009': {
		id: 'hanke-kwok-2009',
		name: 'Hanke and Kwok, On the Measurement of Zimbabwe’s Hyperinflation',
		url: 'https://www.cato.org/sites/cato.org/files/serials/files/cato-journal/2009/5/cj29n2-8.pdf',
		ref: {
			type: 'report',
			author: 'Hanke, S. H., & Kwok, A. K. F.',
			date: '2009',
			title: 'On the measurement of Zimbabwe’s hyperinflation',
			container: 'Cato Journal',
			detail: '29(2), 353–364; table 1 (p. 355)',
			url: 'https://www.cato.org/sites/cato.org/files/serials/files/cato-journal/2009/5/cj29n2-8.pdf'
		}
	},
	'zw-parallel': {
		id: 'zw-parallel',
		name: 'Parallel-market rates of the Zimbabwean dollar, 2005–2008 (Wikipedia)',
		url: 'https://en.wikipedia.org/wiki/Zimbabwean_dollar_(1980%E2%80%932009)#Exchange_rate_history',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'encyclopedia',
			title: 'Zimbabwean dollar (1980–2009)',
			container: 'Wikipedia',
			detail: 'section “Exchange rate history”',
			url: 'https://en.wikipedia.org/wiki/Zimbabwean_dollar_(1980%E2%80%932009)#Exchange_rate_history',
			retrieved: '2026-12-03'
		}
	},
	'frb-1919-21': {
		id: 'frb-1919-21',
		name: 'Federal Reserve Bulletin, 1919–1921: foreign exchange rates, each month’s lowest and highest',
		url: 'https://archive.org/details/sim_federal-reserve-bulletin_1920-01_6_1',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			author: 'Federal Reserve Board',
			date: '1920',
			title: 'Foreign exchange rates',
			container: 'Federal Reserve Bulletin',
			detail:
				'August 1919, p. 811; November 1919, p. 1103; January 1920, p. 111; April 1920, p. 437; July 1920, p. 763; October 1920; January 1921, p. 130',
			url: 'https://archive.org/details/sim_federal-reserve-bulletin_1920-01_6_1'
		}
	},
	'ch-stj-1918-20': {
		id: 'ch-stj-1918-20',
		name: 'Statistical yearbook of Switzerland, 1918–1920: exchange rates, monthly averages',
		url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/346115/master',
		license:
			'Swiss federal publication of 1919–1921 (Federal Statistical Office); figures cited with attribution',
		ref: {
			type: 'report',
			author: 'Eidg. Statistisches Bureau',
			date: '1919',
			title: 'Statistisches Jahrbuch der Schweiz',
			detail: '1918, p. 110; 1919, p. 146; 1920, p. 136',
			url: 'https://dam-api.bfs.admin.ch/hub/api/dam/assets/346115/master'
		}
	},
	'haiti-letters-1868': {
		id: 'haiti-letters-1868',
		name: 'Market letters from Port-au-Prince in Dutch papers and the New York Herald, 1868–69',
		url: 'https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:010116970:mpeg21:a0069',
		license: 'Public domain (newspapers of 1868–69, at Delpher and the Library of Congress)',
		ref: {
			type: 'article',
			date: '1869',
			title: 'Port-au-Prince (market letters in the trade columns)',
			detail:
				'Nieuwe Rotterdamsche Courant and Opregte Haarlemsche Courant, 6 March 1868 to 21 December 1869; New York Herald, 6 May 1868 to 24 December 1869',
			url: 'https://www.delpher.nl/nl/kranten/view?coll=ddd&identifier=ddd:010116970:mpeg21:a0069'
		}
	},
	'eesti-majandus-1921': {
		id: 'eesti-majandus-1921',
		name: 'Eesti Majandus, January 1921: the pound’s free-market rate in Tallinn, 1919–20',
		url: 'https://www.digar.ee/arhiiv/et/perioodika/27782',
		license: 'Estonian periodical of 1921, free to read at DIGAR; figures cited with attribution',
		ref: {
			type: 'article',
			date: '1921',
			title: 'Eesti marga wabakurs',
			detail: 'Eesti Majandus, no. 1, pp. 1–3',
			publisher: 'Eesti Majanduspoliitiline Selts, Tallinn',
			url: 'https://www.digar.ee/arhiiv/et/perioodika/27782'
		}
	},
	'ee-statistika-1922': {
		id: 'ee-statistika-1922',
		name: 'Estonia’s statistical office: the dollar in Tallinn, 1921–22, by month',
		url: 'https://www.digar.ee/arhiiv/et/perioodika/29766',
		license: 'Estonian official publication of 1922; figures cited with attribution',
		ref: {
			type: 'report',
			author: 'Riigi Statistika Keskbüroo',
			date: '1922',
			title: 'Eesti Statistika: kuukiri',
			detail: 'No. 3–4, table 6, p. 97; no. 9–11, table 13, pp. 32–33',
			publisher: 'Riigi Statistika Keskbüroo, Tallinn',
			url: 'https://www.digar.ee/arhiiv/et/perioodika/29766'
		}
	},
	'ee-statistika-1928': {
		id: 'ee-statistika-1928',
		name: 'Estonia’s statistical office: the dollar in Tallinn, 1921–27',
		url: 'https://www.digar.ee/arhiiv/et/download/134558',
		license: 'Estonian official publication of 1928; figures cited with attribution',
		ref: {
			type: 'report',
			author: 'Riigi Statistika Keskbüroo',
			date: '1928',
			title: 'Eesti Statistika: kuukiri',
			detail: 'February 1928, p. 84',
			publisher: 'Riigi Statistika Keskbüroo, Tallinn',
			url: 'https://www.digar.ee/arhiiv/et/download/134558'
		}
	},
	'hagstofa-sog18006': {
		id: 'hagstofa-sog18006',
		name: 'Statistics Iceland, historical statistics: the króna’s rate and gold value, 1914–2020',
		url: 'https://px.hagstofa.is/pxis/pxweb/is/Sogulegar/Sogulegar__sogul_peningamal/SOG18006.px',
		license:
			'Free to reuse with Statistics Iceland cited (statice.is/services: “may be reused, copied and shared in any format or medium for any purpose as long as Statistics Iceland is cited as a source”)',
		ref: {
			type: 'dataset',
			author: 'Hagstofa Íslands',
			date: '2021',
			title:
				'Skráð sölugengi erlends gjaldeyris, gullgildi og raungengi íslenskrar krónu 1914–2020',
			detail:
				'table SOG18006, after Jóhannes Nordal and Ólafur Tómasson, Frá floti til flots, pp. 227–229',
			publisher: 'Hagstofa Íslands, Reykjavík',
			url: 'https://px.hagstofa.is/pxis/pxweb/is/Sogulegar/Sogulegar__sogul_peningamal/SOG18006.px'
		}
	},
	'hagstofa-1984': {
		id: 'hagstofa-1984',
		name: 'Statistics Iceland, Tölfræðihandbók 1984: yearly average gold value of the króna, 1922–1981',
		url: 'https://timarit.is/page/6644986',
		license:
			'Official publication of 1984 (Statistics Iceland), terms not found; figures cited with attribution',
		ref: {
			type: 'book',
			author: 'Hagstofa Íslands',
			date: '1984',
			title: 'Tölfræðihandbók 1984',
			detail: 'Hagskýrslur Íslands II, table XIII-18, p. 186',
			publisher: 'Hagstofa Íslands, Reykjavík',
			url: 'https://timarit.is/page/6644986'
		}
	},
	'karnups-lv': {
		id: 'karnups-lv',
		name: 'Karnups, Economic and financial developments in Latvia: roubles to the pound in Riga, 1919–1923',
		url: 'https://www.bank.lv/images/stories/pielikumi/publikacijas/citaspublikacijas/Karnups_EN.pdf',
		license: '© Latvijas Banka; figures measured on a chart, cited with attribution',
		ref: {
			type: 'book',
			author: 'Karnups, V. P.',
			title: 'Economic and financial developments in Latvia (1920–1940)',
			detail: 'chart 1, p. 26, from the Latvian statistical yearbooks',
			publisher: 'Latvijas Banka',
			url: 'https://www.bank.lv/images/stories/pielikumi/publikacijas/citaspublikacijas/Karnups_EN.pdf'
		}
	},
	'lon-course-1946': {
		id: 'lon-course-1946',
		name: 'League of Nations, The Course and Control of Inflation (1946): the litas’s first parity',
		url: 'https://deriv.nls.uk/dcn23/1903/1716/190317167.23.pdf',
		license: 'League of Nations publication (digitised by the National Library of Scotland)',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1946',
			title:
				'The Course and Control of Inflation: A Review of Monetary Experience in Europe after World War I',
			detail: 'p. 123',
			publisher: 'League of Nations',
			container: 'National Library of Scotland, League of Nations digitised collection',
			url: 'https://deriv.nls.uk/dcn23/1903/1716/190317167.23.pdf'
		}
	},
	'norges-bank-cpi': {
		id: 'norges-bank-cpi',
		name: 'Norges Bank, Price index for Norway (1777–1830 from Klovland, 2013)',
		url: 'https://www.norges-bank.no/globalassets/upload/hms/data/cpi.xlsx',
		license: 'Norges Bank; figures cited with attribution, as it asks',
		ref: {
			type: 'report',
			author: 'Klovland, J. T.',
			date: '2013',
			title: 'Contributions to a history of prices in Norway: Monthly price indices, 1777–1920',
			container: 'Norges Bank Working Paper 2013/23',
			detail: 'table A1, wholesale prices; the yearly figures are the bank’s own workbook’s',
			url: 'https://www.norges-bank.no/contentassets/1b97b1aef77f49fd966608232b2d1274/norges_bank_working_paper_2013_23.pdf'
		}
	},
	'batson-1974': {
		id: 'batson-1974',
		name: 'Batson, The Fall of the Phibun Government, 1944 (Journal of the Siam Society, 1974)',
		url: 'https://thesiamsociety.org/wp-content/uploads/1974/03/JSS_062_2e_Batson_FallOfPhibunGovernment1944.pdf',
		license: 'In copyright, free to read online; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Batson, B. A.',
			date: '1974',
			title: 'The fall of the Phibun government, 1944',
			container: 'Journal of the Siam Society, 62(2)',
			detail: 'p. 96, from Direk Jayanama’s memoir (1966)',
			url: 'https://thesiamsociety.org/wp-content/uploads/1974/03/JSS_062_2e_Batson_FallOfPhibunGovernment1944.pdf'
		}
	},
	'bancaditalia-1945': {
		id: 'bancaditalia-1945',
		name: 'Banca d’Italia, Report for 1945 (Rome, 1946)',
		url: 'https://www.bancaditalia.it/pubblicazioni/relazione-annuale/1945/rel1945_tot.pdf',
		license:
			'Official publication, free to read online; figures read off a chart and cited as facts',
		ref: {
			type: 'report',
			author: 'Banca d’Italia',
			date: '1946',
			title:
				'Adunanza generale ordinaria dei partecipanti tenuta in Roma il giorno 29 marzo 1946: anno 1945',
			detail: 'chart on p. 123: food prices in Rome and Milan',
			url: 'https://www.bancaditalia.it/pubblicazioni/relazione-annuale/1945/rel1945_tot.pdf'
		}
	},
	'skig-1947': {
		id: 'skig-1947',
		name: 'US Army Military Government in Korea, South Korean Interim Government Activities, No. 27 (December 1947)',
		url: 'https://archive.org/details/south-korean-interim-government-activities-no-27-1947-12',
		license: 'Public domain (a work of the US government)',
		ref: {
			type: 'report',
			author: 'United States Army Military Government in Korea, National Economic Board',
			date: '1947-12',
			title: 'South Korean Interim Government Activities, No. 27',
			detail: 'table 1, p. 26, from the Bank of Chosun',
			url: 'https://archive.org/details/south-korean-interim-government-activities-no-27-1947-12'
		}
	},
	'bohlin-2010-ch7': {
		id: 'bohlin-2010-ch7',
		name: 'Bohlin, The exchange rate of the Swedish krona, 1913–2008 (Sveriges Riksbank, 2010)',
		url: 'https://www.historia.se/Riksbanken__nat_upplaga.pdf',
		license: 'Facts from a published book (Sveriges Riksbank’s copy)',
		ref: {
			type: 'chapter',
			author: 'Bohlin, J.',
			date: '2010',
			title:
				'From appreciation to depreciation – the exchange rate of the Swedish krona, 1913–2008',
			container: 'Exchange rates, prices, and wages, 1277–2008',
			detail: 'tables A7.2 and A7.10a, pp. 373 and 391',
			publisher: 'Sveriges Riksbank',
			url: 'https://www.historia.se/Riksbanken__nat_upplaga.pdf'
		}
	},
	'miranda-2021': {
		id: 'miranda-2021',
		name: 'Miranda Parrondo (2021): Cuba’s informal rate, a chart of elTOQUE’s figures',
		url: 'https://horizontecubano.law.columbia.edu/news/monetary-reordering-and-exchange-rate-distortions',
		license: 'No open licence; figures read off a chart and cited',
		ref: {
			type: 'webpage',
			author: 'Miranda Parrondo, M. de',
			date: '2021',
			title: 'The “Monetary Reordering” and Exchange Rate Distortions',
			container: 'Horizonte Cubano, Columbia Law School',
			detail: 'graph 1, after elTOQUE. The monthly averages are ChronoFX’s',
			url: 'https://horizontecubano.law.columbia.edu/news/monetary-reordering-and-exchange-rate-distortions'
		}
	},
	'norges-bank-fx': {
		id: 'norges-bank-fx',
		name: 'Norges Bank, Historical exchange rates (from 1819)',
		url: 'https://www.norges-bank.no/globalassets/upload/hms/data/fx.xlsx',
		license: 'Norges Bank; figures cited with attribution, as it asks',
		ref: {
			type: 'report',
			author: 'Klovland, J. T.',
			date: '2004',
			title: 'Historical exchange rate data 1819–2003',
			container:
				'Norges Bank, Historical Monetary Statistics for Norway 1819–2003 (Occasional Papers 35)',
			detail: 'chapter 7, tables A1 and A3',
			url: 'https://www.norges-bank.no/globalassets/upload/hms/data/fx.xlsx'
		}
	},
	'michel-1959': {
		id: 'michel-1959',
		name: 'Michel (1959), The Kabul, Kunduz, and Helmand Valleys, table 63: afghanis per dollar in the free market, 1953–1958',
		url: 'https://archive.org/details/DTIC_AD0225909',
		license: 'Report for the US Office of Naval Research; figures cited',
		ref: {
			type: 'report',
			author: 'Michel, Aloys Arthur',
			date: '1959',
			title: 'The Kabul, Kunduz, and Helmand Valleys and the National Economy of Afghanistan',
			detail: 'table 63, p. 406',
			url: 'https://archive.org/details/DTIC_AD0225909'
		}
	},
	'wb-afghanistan-bazaar': {
		id: 'wb-afghanistan-bazaar',
		name: 'World Bank reports on Afghanistan (1967–78), from Da Afghanistan Bank: afghanis per dollar in the bazaar, by month, 1959–1976',
		url: 'https://documents.worldbank.org/curated/en/540181467995632715/pdf/multi0page.pdf',
		license: 'World Bank reports, publicly disclosed; figures cited with attribution',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1967',
			title: 'Afghanistan: country economic reports',
			detail:
				'1967, table 15; 1969, table 9; 1971, table 1.10; 1976, table 3.3; 1978, vol. 2, table 3.16',
			url: 'https://documents.worldbank.org/curated/en/540181467995632715/pdf/multi0page.pdf'
		}
	},
	'imf-restrictions-1962': {
		id: 'imf-restrictions-1962',
		name: 'International Monetary Fund, Thirteenth Annual Report on Exchange Restrictions (1962)',
		url: 'https://archive.org/details/annualreportonex0000inte',
		license: 'In copyright; figures transcribed from a borrowed copy, the book not redistributed',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1962',
			title: 'Thirteenth Annual Report on Exchange Restrictions',
			detail: 'Philippines, pp. 283–287',
			url: 'https://archive.org/details/annualreportonex0000inte'
		}
	},
	'imf-restrictions-1977': {
		id: 'imf-restrictions-1977',
		name: 'International Monetary Fund, Annual Report on Exchange Restrictions, 1977 and 1978 editions',
		url: 'https://archive.org/details/annualreportonex0000inte_s0k2',
		license: 'In copyright; figures transcribed from borrowed copies, the books not redistributed',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1977',
			title: 'Annual Report on Exchange Restrictions',
			detail: 'Egypt, 1977 pp. 161–165 and 1978 pp. 137–140; Jamaica, 1978 pp. 233–236',
			url: 'https://archive.org/details/annualreportonex0000inte_s0k2'
		}
	},
	'wb-sri-lanka-certificates': {
		id: 'wb-sri-lanka-certificates',
		name: 'World Bank (1978), Sri Lanka: Development issues and prospects: rupees per dollar with exchange certificates, 1969–1977',
		url: 'https://documents.worldbank.org/curated/en/590361468308384082/pdf/multi0page.pdf',
		license: 'World Bank report, publicly disclosed; figures cited with attribution',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1978',
			title: 'Sri Lanka: Development issues and prospects',
			detail: 'Report 1937-CE, currency equivalents',
			url: 'https://documents.worldbank.org/curated/en/590361468308384082/pdf/multi0page.pdf'
		}
	},
	'wagner-diaz-2008': {
		id: 'wagner-diaz-2008',
		name: 'Wagner and Díaz (2008), Inflación y tipo de cambio, table 5.2.2: Chilean pesos per dollar, 1945–1959',
		url: 'https://economia.uc.cl/wp-content/uploads/2022/10/dt_328.pdf',
		license: 'Working paper; figures cited with attribution',
		ref: {
			type: 'book',
			author: 'Wagner, G., & Díaz, J.',
			date: '2008',
			title: 'Inflación y tipo de cambio: Chile 1810–2005',
			detail: 'Documento de Trabajo 328, table 5.2.2, p. 89',
			publisher: 'Pontificia Universidad Católica de Chile',
			url: 'https://economia.uc.cl/wp-content/uploads/2022/10/dt_328.pdf'
		}
	},
	'bcb-historia-monetaria': {
		id: 'bcb-historia-monetaria',
		name: 'Banco Central de Bolivia, Historia monetaria de Bolivia, vol. 2: bolivianos to the pound, 1911–1929, and import rates, 1950–1952',
		url: 'https://archive.org/details/historia-monetaria-de-bolivia-t-2',
		license: 'Banco Central de Bolivia; figures cited with attribution',
		ref: {
			type: 'book',
			author: 'Banco Central de Bolivia',
			title: 'Historia monetaria de Bolivia, vol. 2',
			detail: 'chart 2.1, p. 82, from Pacheco (2005); table 3.4, p. 153',
			publisher: 'Banco Central de Bolivia',
			url: 'https://archive.org/details/historia-monetaria-de-bolivia-t-2'
		}
	},
	'djoulizibaritch-1925': {
		id: 'djoulizibaritch-1925',
		name: 'Djoulizibaritch, Le dinar serbe (1925): the dinar in Serbia and Greece, 1915–1918',
		url: 'https://archive.org/details/IA41547423_0059',
		license: 'Doctoral thesis; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Djoulizibaritch, D.',
			date: '1925',
			title: 'Le dinar serbe: l’évolution financière de la Serbie depuis 1914',
			detail: 'doctoral thesis, pp. 83–87',
			publisher: 'Paris',
			url: 'https://archive.org/details/IA41547423_0059'
		}
	},
	'krstic-2017': {
		id: 'krstic-2017',
		name: 'Krstić, Gligić Savić and Gligić Dumonjić, on the National Bank of Serbia in the First World War (2017)',
		url: 'https://scindeks-clanci.ceon.rs/data/pdf/0042-8426/2017/0042-84261707376K.pdf',
		license: 'Open to read; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Krstić, S., Gligić Savić, A. and Gligić Dumonjić, J.',
			date: '2017',
			title: 'Evakuacija Narodne banke i poslovanje za vreme Prvog svetskog rata',
			detail: 'Vojno delo 7/2017, pp. 377–378',
			publisher: 'Vojno delo',
			url: 'https://scindeks-clanci.ceon.rs/data/pdf/0042-8426/2017/0042-84261707376K.pdf'
		}
	},
	'balan-1925': {
		id: 'balan-1925',
		name: 'Balan, Les fluctuations du change roumain depuis 1914 (1925): Bucharest’s free market, 1915–1916',
		url: 'https://archive.org/details/IA41547423_0049',
		license: 'Doctoral thesis; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Balan, A. G.',
			date: '1925',
			title: 'Les fluctuations du change roumain depuis 1914',
			detail: 'doctoral thesis, pp. 49–51 and 65',
			publisher: 'Paris',
			url: 'https://archive.org/details/IA41547423_0049'
		}
	},
	'beyda-1921': {
		id: 'beyda-1921',
		name: 'Sidbon Beyda, La question monétaire au Maroc (1921): the hassani and the franc, 1907–1920',
		url: 'https://archive.org/details/IA41552825_0042',
		license: 'Doctoral thesis; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Sidbon Beyda, B.',
			date: '1921',
			title: 'La question monétaire au Maroc',
			detail: 'doctoral thesis, pp. 11, 14–15, 38, 57–58 and 79',
			publisher: 'Paris',
			url: 'https://archive.org/details/IA41552825_0042'
		}
	},
	'goulven-1921': {
		id: 'goulven-1921',
		name: 'Goulven, Traité d’économie et de législation marocaines (1921): the hassani and the franc, 1915–1920',
		url: 'https://archive.org/details/traitdconomi02goul',
		license: 'Figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Goulven, J.',
			date: '1921',
			title: 'Traité d’économie et de législation marocaines',
			detail: 'vol. 2, pp. 236–241',
			publisher: 'Paris',
			url: 'https://archive.org/details/traitdconomi02goul'
		}
	},
	'acs-liberia-1903': {
		id: 'acs-liberia-1903',
		name: 'American Colonization Society, Liberia, no. 23 (1903): the discount on Liberia’s paper',
		url: 'https://archive.org/details/liberia-1892_1903-11_23',
		license: 'Public domain (published before 1931)',
		ref: {
			type: 'article',
			author: 'American Colonization Society',
			date: '1903',
			title: 'Liberia, bulletin no. 23',
			detail: '‘Honest Money’, pp. 35–38',
			publisher: 'American Colonization Society',
			url: 'https://archive.org/details/liberia-1892_1903-11_23'
		}
	},
	'acs-liberia-1907': {
		id: 'acs-liberia-1907',
		name: 'American Colonization Society, Liberia, no. 30 (1907): the discount on Liberia’s paper',
		url: 'https://archive.org/details/liberia-1892_1907-02_30',
		license: 'Public domain (published before 1931)',
		ref: {
			type: 'article',
			author: 'American Colonization Society',
			date: '1907',
			title: 'Liberia, bulletin no. 30',
			detail: 'the consul-general’s report, pp. 94–95',
			publisher: 'American Colonization Society',
			url: 'https://archive.org/details/liberia-1892_1907-02_30'
		}
	},
	'lombard-1911': {
		id: 'lombard-1911',
		name: 'Lombard, La Banque d’État du Maroc (1911): the hassani, the Spanish peseta and the franc, 1891–1909',
		url: 'https://archive.org/details/IA41534915_0004',
		license: 'Doctoral thesis; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Lombard, A.',
			date: '1911',
			title: 'La Banque d’État du Maroc',
			detail: 'doctoral thesis, pp. 32–34 and 118–120',
			publisher: 'Montpellier',
			url: 'https://archive.org/details/IA41534915_0004'
		}
	},
	'schurz-1921': {
		id: 'schurz-1921',
		name: 'Schurz, Bolivia: A Commercial and Industrial Handbook: the boliviano in London, 1911–1919',
		url: 'https://archive.org/details/boliviacommercia00unitrich',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'book',
			author: 'Schurz, W. L.',
			date: '1921',
			title: 'Bolivia: A Commercial and Industrial Handbook',
			detail: 'p. 248',
			publisher: 'Government Printing Office',
			url: 'https://archive.org/details/boliviacommercia00unitrich'
		}
	},
	'frb-1921': {
		id: 'frb-1921',
		name: 'Federal Reserve Bulletin, April and July 1921: foreign exchange rates, each month’s lowest and highest',
		url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1920s/frb_041921.pdf',
		license: 'US federal government publication (public domain)',
		ref: {
			type: 'report',
			author: 'Federal Reserve Board',
			date: '1921',
			title: 'Foreign exchange rates',
			container: 'Federal Reserve Bulletin',
			detail: 'April 1921, p. 494 (January to March); July 1921, p. 890 (April to June)',
			url: 'https://fraser.stlouisfed.org/files/docs/publications/FRB/1920s/frb_041921.pdf'
		}
	},
	'lon-memorandum-1926-pl': {
		id: 'lon-memorandum-1926-pl',
		name: 'League of Nations, Memorandum on Currency and Central Banks 1913–1925: wholesale prices in Poland',
		url: 'https://archive.org/details/memorandumoncurr0001leag',
		license: 'League of Nations publication',
		ref: {
			type: 'book',
			author: 'League of Nations',
			date: '1926',
			title: 'Memorandum on currency and central banks 1913–1925',
			container: 'Internet Archive',
			detail: 'vol. 1, table VIII, p. 198',
			url: 'https://archive.org/details/memorandumoncurr0001leag'
		}
	},
	'shanghai-prices-1958': {
		id: 'shanghai-prices-1958',
		name: 'Shanghai prices before and after liberation, 1921–1957 (上海解放前后物价资料汇编, 1958)',
		url: 'https://www.virtualshanghai.net/Texts/E-Library?ID=1574',
		license: 'No licence statement found; figures cited',
		ref: {
			type: 'book',
			author:
				'Shanghai Institute of Economics, Chinese Academy of Sciences, & Institute of Economics, Shanghai Academy of Social Sciences',
			date: '1958',
			title: '上海解放前后物价资料汇编（1921年—1957年）',
			detail: 'p. 117, the market price of the US dollar in Shanghai',
			url: 'https://www.virtualshanghai.net/Texts/E-Library?ID=1574'
		}
	},
	'rocha-1991': {
		id: 'rocha-1991',
		name: 'Rocha, Inflation and Stabilization in Yugoslavia (World Bank, 1991)',
		url: 'https://documents1.worldbank.org/curated/en/809531468781182342/pdf/multi0page.pdf',
		license: 'World Bank working paper; figures cited',
		ref: {
			type: 'report',
			author: 'Rocha, R. de R.',
			date: '1991',
			title: 'Inflation and stabilization in Yugoslavia',
			container: 'World Bank Policy, Research, and External Affairs Working Paper WPS 752',
			detail: 'figure 8, p. 24',
			url: 'https://documents1.worldbank.org/curated/en/809531468781182342/pdf/multi0page.pdf'
		}
	},
	'imf-cr-05-359': {
		id: 'imf-cr-05-359',
		name: 'IMF, Zimbabwe: Selected Issues and Statistical Appendix, Country Report 05/359',
		url: 'https://www.imf.org/external/pubs/ft/scr/2005/cr05359.pdf',
		license: 'IMF publication; figures cited',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '2005',
			title: 'Zimbabwe: Selected issues and statistical appendix',
			container: 'IMF Country Report No. 05/359',
			detail: 'chart “Real Money Balances Growth and Parallel Exchange Rate”, p. 25',
			url: 'https://www.imf.org/external/pubs/ft/scr/2005/cr05359.pdf'
		}
	},
	'xjp-ve': {
		id: 'xjp-ve',
		name: 'xjp.cl, Datos del tipo de cambio venezolano: the parallel dollar, daily',
		url: 'https://xjp.cl/',
		license: 'CC BY 4.0 (the compiler’s; its sources’ own terms are unknown)',
		ref: {
			type: 'webpage',
			author: 'Jacques-Palmer, D.',
			date: '2026',
			title: 'Datos del tipo de cambio venezolano',
			container: 'xjp.cl',
			detail: 'Parallel_Daily_Full.csv; from DolarToday and EnParaleloVzla',
			url: 'https://xjp.cl/',
			retrieved: '2026-12-24'
		}
	},
	'growthlab-2016': {
		id: 'growthlab-2016',
		name: 'Harvard Growth Lab, Microeconomic binding constraints on private investment and growth in Venezuela (2016)',
		url: 'https://growthlab.hks.harvard.edu/wp-content/uploads/2016/10/microconstraints_venezuela.pdf',
		license: 'Copyright of the authors and Harvard College; figures cited',
		ref: {
			type: 'report',
			author: 'Obuchi, R., Lira, B., & Raguá, D.',
			date: '2016',
			title: 'Microeconomic binding constraints on private investment and growth in Venezuela',
			container: 'Harvard Growth Lab',
			detail: 'table B5.1, p. 30',
			url: 'https://growthlab.hks.harvard.edu/wp-content/uploads/2016/10/microconstraints_venezuela.pdf'
		}
	},
	'wb-gnb-1982': {
		id: 'wb-gnb-1982',
		name: 'World Bank, Guinea-Bissau: An Introductory Basic Economic Report (1982)',
		url: 'https://documents1.worldbank.org/curated/en/395661468034469765/pdf/multi0page.pdf',
		license: 'World Bank report; figures cited',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1982',
			title: 'Guinea-Bissau: An introductory basic economic report (3529-GUB)',
			detail: 'vol. 1, p. iv',
			url: 'https://documents1.worldbank.org/curated/en/395661468034469765/pdf/multi0page.pdf'
		}
	},
	'wb-gnb-1992': {
		id: 'wb-gnb-1992',
		name: 'World Bank, Program Performance Audit Report on Guinea-Bissau (1992)',
		url: 'http://documents.worldbank.org/curated/en/239451468915082796/text/multi0page.txt',
		license: 'World Bank report; figures cited',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1992',
			title:
				'Program performance audit report: Guinea-Bissau, reconstruction import credits I and II, first structural adjustment credit (10824)',
			detail: 'program completion report, table 1, p. 21',
			url: 'http://documents.worldbank.org/curated/en/239451468915082796/text/multi0page.txt'
		}
	},
	'guimaraes-1992': {
		id: 'guimaraes-1992',
		name: 'Guimarães, Structural adjustment in Guinea-Bissau (1992)',
		url: 'https://web.archive.org/web/20190412173713/https://core.ac.uk/download/pdf/80549261.pdf',
		license: 'Thesis, free to read; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Guimarães, E. M. da C. e M.',
			date: '1992',
			title: 'O ajustamento estrutural na Guiné-Bissau: A experiência dos anos 80',
			container: 'Master’s thesis, Instituto Superior de Economia e Gestão, Lisbon',
			detail: 'tables 18 and 19, pp. 135–136',
			url: 'https://web.archive.org/web/20190412173713/https://core.ac.uk/download/pdf/80549261.pdf'
		}
	},
	'shindo-1954': {
		id: 'shindo-1954',
		name: 'Shindo, The inflation in the early Meiji era (1954)',
		url: 'https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/1c4ac84c-043f-4695-84d4-999e3c4d60f7/content',
		license: 'Free PDF from Kyoto University; figures cited as facts',
		ref: {
			type: 'article',
			author: 'Shindo, M.',
			date: '1954',
			title: 'The inflation in the early Meiji era',
			container: 'Kyoto University Economic Review',
			volume: '24(2)',
			pages: '39–59',
			url: 'https://repository.kulib.kyoto-u.ac.jp/server/api/core/bitstreams/1c4ac84c-043f-4695-84d4-999e3c4d60f7/content'
		}
	},
	'droppers-1898': {
		id: 'droppers-1898',
		name: 'Droppers, Monetary changes in Japan (1898)',
		url: 'https://archive.org/details/jstor-1882117',
		license: 'Public domain (JSTOR Early Journal Content)',
		ref: {
			type: 'article',
			author: 'Droppers, G.',
			date: '1898',
			title: 'Monetary changes in Japan',
			container: 'The Quarterly Journal of Economics',
			volume: '12(2)',
			pages: '153–185',
			url: 'https://archive.org/details/jstor-1882117'
		}
	},
	'cesa-64-2002': {
		id: 'cesa-64-2002',
		name: 'CEsA, Documento de Trabalho 64: living standards in Bissau (2002)',
		url: 'https://cesa.rc.iseg.ulisboa.pt/RePEc/cav/cavwpp/wp64.pdf',
		license: 'The paper states no terms; the site is © CEsA. Figures cited',
		ref: {
			type: 'report',
			author: 'Costa, F., Moreira, A., & Proença, C. S.',
			date: '2002',
			title:
				'A metodologia do estudo da pobreza através da evolução dos níveis de vida, Bissau 1986/1991',
			container: 'CEsA, Documento de Trabalho 64',
			detail: 'table IV, p. 12',
			url: 'https://cesa.rc.iseg.ulisboa.pt/RePEc/cav/cavwpp/wp64.pdf'
		}
	},
	'cepal-cub-informal': {
		id: 'cepal-cub-informal',
		name: 'ECLAC, Cuba: the informal market’s yearly average (2023, 2025)',
		url: 'https://repositorio.cepal.org/server/api/core/bitstreams/cc6082da-1651-4123-b7ac-6181cc2d8b78/content',
		license: 'United Nations publication; figures cited',
		ref: {
			type: 'report',
			author: 'Comisión Económica para América Latina y el Caribe',
			date: '2025',
			title: 'Balance Preliminar de las Economías de América Latina y el Caribe 2025: Cuba',
			detail:
				'p. 2, for 2025; the 2023 edition, p. 2, for 2023; Estudio Económico 2025: Cuba, p. 3, for 2024',
			url: 'https://repositorio.cepal.org/server/api/core/bitstreams/cc6082da-1651-4123-b7ac-6181cc2d8b78/content'
		}
	},
	'luis-2023': {
		id: 'luis-2023',
		name: 'Luis (2023), and Vidal and Luis (2024): Cuba’s informal rate at the ends of 2020 to 2022',
		url: 'https://www.ascecuba.org/post/inflation-and-macro-policies-in-cuba-1',
		license: 'No open licence; figures cited',
		ref: {
			type: 'webpage',
			author: 'Luis, L. R.',
			date: '2023',
			title: 'Inflation and Macro Policies in Cuba',
			container: 'Association for the Study of the Cuban Economy',
			detail:
				'72 pesos at the end of 2021 and 170 at the end of 2022, from elTOQUE; the 40 of January 2021 is from Vidal and Luis (2024), Latin American Research Review. The averages are ChronoFX’s',
			url: 'https://www.ascecuba.org/post/inflation-and-macro-policies-in-cuba-1'
		}
	},
	'masaoud-almhjobe-2021': {
		id: 'masaoud-almhjobe-2021',
		name: 'Masaoud and Almhjobe (2021), the parallel market for foreign exchange in Libya',
		url: 'https://sebhau.edu.ly/journal/jopas/article/view/1666',
		license: 'CC BY 4.0',
		ref: {
			type: 'article',
			author: 'Masaoud & Almhjobe',
			date: '2021',
			title: 'The parallel market for foreign exchange: the Libyan dinar against the US dollar',
			container: 'Sebha University Journal of Pure & Applied Sciences, 20(4)',
			detail: 'figure 1, p. 37',
			url: 'https://sebhau.edu.ly/journal/jopas/article/view/1666'
		}
	},
	'imf-cr-17-73': {
		id: 'imf-cr-17-73',
		name: 'IMF, Republic of South Sudan: 2016 Article IV consultation, Country Report 17/73',
		url: 'https://www.imf.org/-/media/files/publications/cr/2017/cr1773.pdf',
		license: 'IMF publication; figures cited',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '2017',
			title: 'Republic of South Sudan: 2016 Article IV consultation',
			container: 'IMF Country Report No. 17/73',
			detail: 'figure 1, “Exchange Rates”, p. 20',
			url: 'https://www.imf.org/-/media/files/publications/cr/2017/cr1773.pdf'
		}
	},
	'imf-cr-22-266': {
		id: 'imf-cr-22-266',
		name: 'IMF, Republic of South Sudan: 2022 Article IV consultation, Country Report 22/266',
		url: 'https://www.imf.org/-/media/files/publications/cr/2022/english/1ssdea2022001.pdf',
		license: 'IMF publication; figures cited',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '2022',
			title: 'Republic of South Sudan: 2022 Article IV consultation',
			container: 'IMF Country Report No. 22/266',
			detail: 'annex IV, “Exchange Rate Developments”, p. 46',
			url: 'https://www.imf.org/-/media/files/publications/cr/2022/english/1ssdea2022001.pdf'
		}
	},
	'imf-cr-25-189': {
		id: 'imf-cr-25-189',
		name: 'IMF, The Federal Democratic Republic of Ethiopia: Selected issues, Country Report 25/189',
		url: 'https://www.imf.org/-/media/files/publications/cr/2025/english/1ethea2025003-source-pdf.pdf',
		license: 'IMF publication; figures cited',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '2025',
			title: 'The Federal Democratic Republic of Ethiopia: Selected issues',
			container: 'IMF Country Report No. 25/189',
			detail: 'figure 1, p. 5',
			url: 'https://www.imf.org/-/media/files/publications/cr/2025/english/1ethea2025003-source-pdf.pdf'
		}
	},
	'imf-cr-26-150': {
		id: 'imf-cr-26-150',
		name: 'IMF, Burundi: 2026 Article IV consultation, Country Report 26/150',
		url: 'https://www.imf.org/-/media/files/publications/cr/2026/english/1bdiea2026001.pdf',
		license: 'IMF publication; figures cited',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '2026',
			title: 'Burundi: 2026 Article IV consultation',
			container: 'IMF Country Report No. 26/150',
			detail: 'figure 5, “Parallel BIF/USD EOP”, p. 34',
			url: 'https://www.imf.org/-/media/files/publications/cr/2026/english/1bdiea2026001.pdf'
		}
	},
	'kdi-2024-06': {
		id: 'kdi-2024-06',
		name: 'Korea Development Institute, Market Price System in North Korea (2024)',
		url: 'https://www.kdi.re.kr/research/reportView?pub_no=18854',
		license: 'KOGL type 3 (credit, no changes); figures cited as facts',
		ref: {
			type: 'report',
			author: 'Lee, S., Nam, J. & Choi, J. Y.',
			date: '2024',
			title: '북한의 시장가격체계 분석과 정책적 시사점',
			container: 'KDI Research Monograph 2024-06',
			detail:
				'table 3-4, p. 105, and figures 3-4 and 3-5, pp. 107–108, from Daily NK and others; read from a copy in the user’s cache. The yearly averages are ChronoFX’s',
			url: 'https://www.kdi.re.kr/research/reportView?pub_no=18854'
		}
	},
	'bezanson-1951': {
		id: 'bezanson-1951',
		name: 'Bezanson, Prices and Inflation during the American Revolution (1951)',
		url: 'https://archive.org/details/pricesinflationd0000anne',
		license: 'In copyright; figures cited as facts',
		ref: {
			type: 'book',
			author: 'Bezanson, A.',
			date: '1951',
			title: 'Prices and Inflation during the American Revolution: Pennsylvania, 1770–1790',
			publisher: 'University of Pennsylvania Press',
			detail: 'Appendix Table 3, p. 344; read from a copy in the user’s cache',
			url: 'https://archive.org/details/pricesinflationd0000anne'
		}
	},
	'bok-2026-32': {
		id: 'bok-2026-32',
		name: 'Bank of Korea, North Korean market price index (Issue Note 2026-32)',
		url: 'https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=11067249&menuNo=200433',
		license: 'In copyright; figures cited as facts, with the credit the note asks for',
		ref: {
			type: 'report',
			author: 'Lim, S.',
			date: '2026',
			title: '최근 북한 시장의 물가·환율 급등 배경과 시사점',
			container: 'BOK 이슈노트 No. 2026-32',
			publisher: 'Bank of Korea',
			detail:
				'figure 1, p. 3: yearly changes in the bank’s index of North Korean market prices; read from a copy in the user’s cache. The index chained from them is ChronoFX’s',
			url: 'https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=11067249&menuNo=200433'
		}
	},
	'kdi-review-2026-01': {
		id: 'kdi-review-2026-01',
		name: 'Korea Development Institute, Review of the North Korean Economy, January 2026',
		url: 'https://www.kdi.re.kr/research/monNorth?pub_no=19058',
		license: 'KOGL type 1 (credit)',
		ref: {
			type: 'article',
			author: 'Nam, J.',
			date: '2026',
			title: '2025년 북한 시장 환율⋅물가 평가 및 전망',
			container: 'KDI 북한경제리뷰, January 2026',
			detail: 'tables 1 and 2, pp. 32 and 37, from AsiaPress and Daily NK',
			url: 'https://www.kdi.re.kr/research/monNorth?pub_no=19058'
		}
	},
	'wfp-market-years': {
		id: 'wfp-market-years',
		name: 'World Food Programme, food prices (exchange rate, unofficial): yearly averages',
		url: 'https://data.humdata.org/organization/wfp',
		license: 'CC BY 3.0 IGO',
		ref: {
			type: 'dataset',
			author: 'World Food Programme',
			title: 'Food prices: exchange rate (unofficial)',
			detail:
				'Malawi, South Sudan, Sudan, Libya, Ethiopia and Burundi. The yearly averages, and the median where there are several markets, are ChronoFX’s. CC BY 3.0 IGO',
			container: 'Humanitarian Data Exchange',
			url: 'https://data.humdata.org/organization/wfp',
			retrieved: '2026-12-24'
		}
	},
	'ebrd-tr-2018-tkm': {
		id: 'ebrd-tr-2018-tkm',
		name: 'EBRD, Transition Report 2018–19: Turkmenistan',
		url: 'https://www.ebrd.com/documents/oce/transition-report-201819-turkmenistan.pdf',
		license: '© EBRD; figures cited as facts',
		ref: {
			type: 'report',
			author: 'European Bank for Reconstruction and Development',
			date: '2018',
			title: 'Transition report 2018–19, country assessment: Turkmenistan',
			detail: 'the parallel market exchange rate, p. 2',
			url: 'https://www.ebrd.com/documents/oce/transition-report-201819-turkmenistan.pdf'
		}
	},
	'ebrd-tr-2019-tkm': {
		id: 'ebrd-tr-2019-tkm',
		name: 'EBRD, Transition Report 2019–20: Turkmenistan',
		url: 'https://www.ebrd.com/documents/oce/transition-report-201920-turkmenistan.pdf',
		license: '© EBRD; figures cited as facts',
		ref: {
			type: 'report',
			author: 'European Bank for Reconstruction and Development',
			date: '2019',
			title: 'Transition report 2019–20, country assessment: Turkmenistan',
			detail: 'the parallel market exchange rate, p. 2',
			url: 'https://www.ebrd.com/documents/oce/transition-report-201920-turkmenistan.pdf'
		}
	},
	'ebrd-tr-2020-tkm': {
		id: 'ebrd-tr-2020-tkm',
		name: 'EBRD, Transition Report 2020–21: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2020/country-assessments-2020-21/central-asia/Transition-Report-2020-21-Turkmenistan.pdf',
		license: '© EBRD; figures cited as facts',
		ref: {
			type: 'report',
			author: 'European Bank for Reconstruction and Development',
			date: '2020',
			title: 'Transition report 2020–21, country assessment: Turkmenistan',
			detail: 'the parallel market exchange rate, p. 2',
			url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2020/country-assessments-2020-21/central-asia/Transition-Report-2020-21-Turkmenistan.pdf'
		}
	},
	'ebrd-tr-2021-tkm': {
		id: 'ebrd-tr-2021-tkm',
		name: 'EBRD, Transition Report 2021–22: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2021/country-assessments-2021-22/central-asia/Transition-Report-2021-22-Turkmenistan.pdf',
		license: '© EBRD; figures cited as facts',
		ref: {
			type: 'report',
			author: 'European Bank for Reconstruction and Development',
			date: '2021',
			title: 'Transition report 2021–22, country assessment: Turkmenistan',
			detail: 'the parallel market exchange rate, p. 2',
			url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2021/country-assessments-2021-22/central-asia/Transition-Report-2021-22-Turkmenistan.pdf'
		}
	},
	'ebrd-tr-2022-tkm': {
		id: 'ebrd-tr-2022-tkm',
		name: 'EBRD, Transition Report 2022–23: Turkmenistan',
		url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2022/country-assessments-2022-23/central-asia/Transition-Report-2022-23-Turkmenistan.pdf',
		license: '© EBRD; figures cited as facts',
		ref: {
			type: 'report',
			author: 'European Bank for Reconstruction and Development',
			date: '2022',
			title: 'Transition report 2022–23, country assessment: Turkmenistan',
			detail: 'the parallel market exchange rate, p. 2',
			url: 'https://www.ebrd.com/content/dam/ebrd_dxp/assets/pdfs/office-of-the-chief-economist/transition-report-archive/transition-report-2022/country-assessments-2022-23/central-asia/Transition-Report-2022-23-Turkmenistan.pdf'
		}
	},
	'hronikatm-2026-11': {
		id: 'hronikatm-2026-11',
		name: 'Chronicles of Turkmenistan, the dollar on the black market (November 2026)',
		url: 'https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/',
		license: 'Free to use with a link to Chronicles of Turkmenistan',
		ref: {
			type: 'webpage',
			author: 'Хроника Туркменистана',
			date: '2026-11-26',
			title: 'Курс доллара на черном рынке стабилизировался на отметке 18 манатов',
			container: 'hronikatm.com',
			url: 'https://www.hronikatm.com/2026/11/the-black-market-exchange-rate-for-the-dollar-has-stabilized-at-18-manats/'
		}
	},
	'afdb-eri-2025': {
		id: 'afdb-eri-2025',
		name: 'African Development Bank, Eritrea: the parallel market’s premium (2025)',
		url: 'https://www.afdb.org/sites/default/files/documents/projects-and-operations/eritrea_interim_country_strategy_paper_2025-2027.pdf',
		license: '© African Development Bank; a figure is cited as a fact, with a short quote',
		ref: {
			type: 'report',
			author: 'African Development Bank Group',
			date: '2025',
			title: 'State of Eritrea: Interim country strategy paper (2025–2027)',
			detail: 'p. 5',
			url: 'https://www.afdb.org/sites/default/files/documents/projects-and-operations/eritrea_interim_country_strategy_paper_2025-2027.pdf'
		}
	},
	'wb-mmr-2025-12': {
		id: 'wb-mmr-2025-12',
		name: 'World Bank, Myanmar Economic Monitor (December 2025)',
		url: 'https://documents1.worldbank.org/curated/en/099120625204042781/pdf/P507203-7c4662b6-c1d8-4c3c-9b0c-d4835f2763cb.pdf',
		license: '© World Bank; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '2025',
			title: 'Surviving, not thriving: Myanmar economic monitor, December 2025',
			detail: 'figure 64, “Kyat per US dollar”, p. 34',
			url: 'https://documents1.worldbank.org/curated/en/099120625204042781/pdf/P507203-7c4662b6-c1d8-4c3c-9b0c-d4835f2763cb.pdf'
		}
	},
	'wb-mmr-2026-12': {
		id: 'wb-mmr-2026-12',
		name: 'World Bank, Myanmar Economic Monitor (December 2026)',
		url: 'https://thedocs.worldbank.org/en/doc/fc82143cf50037870501ff7cec5cc7f3-0070062026/original/MEM-DEC-2026-Report.pdf',
		license: '© World Bank; figures cited as facts',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '2026',
			title: 'Navigating a higher-cost economy: Myanmar economic monitor, December 2026',
			detail: 'figure 4, p. 2',
			url: 'https://thedocs.worldbank.org/en/doc/fc82143cf50037870501ff7cec5cc7f3-0070062026/original/MEM-DEC-2026-Report.pdf'
		}
	},
	'wb-mem-2022': {
		id: 'wb-mem-2022',
		name: 'World Bank, Malawi Economic Monitor (December 2022)',
		url: 'https://documents1.worldbank.org/curated/en/099945012012289449/pdf/P17952904c6c4603d0b0660c8a8483efa59.pdf',
		license: 'Non-commercial use with attribution',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '2022',
			title: 'Malawi economic monitor, December 2022',
			detail: 'figure 1.27, p. 34',
			url: 'https://documents1.worldbank.org/curated/en/099945012012289449/pdf/P17952904c6c4603d0b0660c8a8483efa59.pdf'
		}
	},
	'nielsen-2004': {
		id: 'nielsen-2004',
		name: 'Nielsen, Money Demand in the Yugoslavian Hyperinflation 1991–1994',
		url: 'https://www.nuffield.ox.ac.uk/economics/papers/2004/w31/NielsenYugo.pdf',
		ref: {
			type: 'report',
			author: 'Nielsen, B.',
			date: '2004',
			title: 'Money demand in the Yugoslavian hyperinflation 1991–1994',
			container: 'Nuffield College Economics Working Paper 2004-W31',
			detail: 'figure 1 (p. 6), after Petrović and Mladenović (2000)',
			url: 'https://www.nuffield.ox.ac.uk/economics/papers/2004/w31/NielsenYugo.pdf'
		}
	},
	'borba-1993': {
		id: 'borba-1993',
		name: 'Borba, Devizni barometar (July 1993 – January 1994)',
		url: 'https://pretraziva.rs/',
		ref: {
			type: 'article',
			date: '1994',
			title: 'Devizni barometar',
			container: 'Borba',
			detail:
				'a table in the issues of 2 July 1993 to 22 January 1994; scans of the University Library “Svetozar Marković”, Belgrade',
			url: 'https://pretraziva.rs/'
		}
	},
	'danyi-2022': {
		id: 'danyi-2022',
		name: 'Danyi, A hiperinfláció mértéke aranyban és dollárban',
		url: 'https://artortenet.hu/a-hiperinflacio-merteke-aranyban-es-dollarban/',
		ref: {
			type: 'webpage',
			author: 'Danyi, P.',
			date: '2022-10-05',
			title: 'A hiperinfláció mértéke aranyban és dollárban',
			container: 'Ártörténet',
			detail: 'daily prices of gold and the dollar, from the archive of the Magyar Nemzeti Bank',
			url: 'https://artortenet.hu/a-hiperinflacio-merteke-aranyban-es-dollarban/',
			retrieved: '2026-12-03'
		}
	},
	'botos-2015': {
		id: 'botos-2015',
		name: 'Botos, A fizetőeszköz inflációja az első világháború alatt és után 1914–1924',
		url: 'https://www.multunk.hu/wp-content/uploads/2017/01/botosj_15_3.pdf',
		ref: {
			type: 'report',
			author: 'Botos, J.',
			date: '2015',
			title: 'A fizetőeszköz inflációja az első világháború alatt és után 1914–1924',
			container: 'Múltunk',
			detail: '2015(3), pp. 70–138; tables 6–9 (pp. 118–132), after Benő Gál',
			url: 'https://www.multunk.hu/wp-content/uploads/2017/01/botosj_15_3.pdf'
		}
	},
	'nicb-1927': {
		id: 'nicb-1927',
		name: 'National Industrial Conference Board, The Cost of Living in Foreign Countries, table 43',
		url: 'https://archive.org/details/costoflivinginfo0000vari',
		license: 'Public domain in the United States (published 1927)',
		ref: {
			type: 'book',
			author: 'National Industrial Conference Board',
			date: '1927',
			title: 'The cost of living in foreign countries',
			detail: 'table 43, p. 207',
			publisher: 'National Industrial Conference Board',
			url: 'https://archive.org/details/costoflivinginfo0000vari'
		}
	},
	'botos-2016': {
		id: 'botos-2016',
		name: 'Botos, A pengő megsemmisülése, a forint születése',
		url: 'https://www.multunk.hu/wp-content/uploads/2017/01/botosj_16_1.pdf',
		ref: {
			type: 'report',
			author: 'Botos, J.',
			date: '2016',
			title: 'A pengő megsemmisülése, a forint születése',
			container: 'Múltunk',
			detail: '2016(1); table 5 (p. 178), after István Varga',
			url: 'https://www.multunk.hu/wp-content/uploads/2017/01/botosj_16_1.pdf'
		}
	},
	'marton-2012': {
		id: 'marton-2012',
		name: 'Marton, Infláció, fogyasztói árak Magyarországon a második világháború után',
		url: 'https://www.ksh.hu/statszemle_archive/2012/2012_05/2012_05_373.pdf',
		ref: {
			type: 'report',
			author: 'Marton, Á.',
			date: '2012',
			title: 'Infláció, fogyasztói árak Magyarországon a második világháború után',
			container: 'Statisztikai Szemle',
			detail: '90(5), 373–393, and 90(6), 489–520',
			url: 'https://www.ksh.hu/statszemle_archive/2012/2012_05/2012_05_373.pdf'
		}
	},
	'bundesbank-ppe': {
		id: 'bundesbank-ppe',
		name: 'Deutsche Bundesbank, Purchasing power equivalents of historical amounts in German currencies',
		url: 'https://www.bundesbank.de/resource/blob/622372/87bb480b1c663920e787ace4585e40f0/mL/purchaising-power-equivalents-data.pdf',
		ref: {
			type: 'report',
			author: 'Deutsche Bundesbank',
			date: '2026-01',
			title: 'Purchasing power equivalents of historical amounts in German currencies',
			url: 'https://www.bundesbank.de/resource/blob/622372/87bb480b1c663920e787ace4585e40f0/mL/purchaising-power-equivalents-data.pdf'
		}
	},
	'gi-irp': {
		id: 'gi-irp',
		name: 'HM Government of Gibraltar, Index of Retail Prices calculator (October 2026)',
		url: 'https://www.gibraltar.gov.gi/statistics/index-retail-prices-calculator',
		license: 'Crown Copyright; reuse with acknowledgement (gibraltar.gov.gi copyright terms)',
		ref: {
			type: 'dataset',
			author: 'HM Government of Gibraltar, Statistics Office',
			date: '2026-10',
			retrieved: '2026-12-08',
			title: 'Index of Retail Prices: inflation calculator',
			detail:
				'October 2026 Inflation Calculator.xls, IRP Calculator!W7:X220 (quarterly, July 1973 = 100)',
			url: 'https://www.gibraltar.gov.gi/uploads/statistics/2026/Index%20of%20Retail%20Prices/October%202026%20Inflation%20Calculator.xls'
		}
	},
	'bm-reports': {
		id: 'bm-reports',
		name: 'Colonial Office and Foreign and Commonwealth Office: reports on Bermuda, 1946–1971',
		url: 'https://archive.org/details/report-bermuda-1959',
		license: 'Public domain (Crown copyright, published 1948–1975, expired)',
		ref: {
			type: 'book',
			author: 'Colonial Office; Foreign and Commonwealth Office',
			date: '1975',
			title: 'Bermuda: Report for the years 1946–1971',
			publisher: 'HMSO',
			detail:
				'Cost-of-living index (June 1939 = 100): reports for 1946 (archive.org/details/colonial-report-bermuda-1946), p. 5; 1947, p. 4. Retail price index (January 1961 = 100): reports for 1961–62, p. 10; 1963–64, p. 14; 1965–66, p. 13; 1967, p. 9; 1968, p. 11; 1969, p. 11; 1970, p. 15; 1971 (archive.org/details/report-bermuda-1971), p. 32',
			url: 'https://archive.org/details/report-bermuda-1959'
		}
	},
	'bm-cpi': {
		id: 'bm-cpi',
		name: 'Government of Bermuda, Department of Statistics: Consumer Price Index',
		url: 'https://www.gov.bm/consumer-price-index',
		license: '© Government of Bermuda; no terms for reuse found; facts cited',
		ref: {
			type: 'dataset',
			author: 'Government of Bermuda, Department of Statistics',
			date: '2026',
			title: 'Consumer Price Index',
			detail:
				'All items, April 2015 = 100: annual averages 2006–15 in “Understanding the Consumer Price Index” (2016), p. 15; months of 2016–25 in the December reports',
			url: 'https://www.gov.bm/consumer-price-index'
		}
	},
	'imf-areaer-1984': {
		id: 'imf-areaer-1984',
		name: 'IMF, Annual Report on Exchange Arrangements and Exchange Restrictions 1984',
		url: 'https://www.elibrary.imf.org/display/book/9781475550191/9781475550191.xml',
		license: '© International Monetary Fund; facts cited',
		ref: {
			type: 'book',
			author: 'International Monetary Fund',
			date: '1984',
			title: 'Annual Report on Exchange Arrangements and Exchange Restrictions 1984',
			detail: 'Ghana’s exchange rates in 1983, pp. 15, 210 and 212',
			publisher: 'International Monetary Fund',
			url: 'https://www.elibrary.imf.org/display/book/9781475550191/9781475550191.xml'
		}
	},
	'ilo-ylb': {
		id: 'ilo-ylb',
		name: 'International Labour Office, Year Book of Labour Statistics, 1982–2009 editions',
		url: 'https://archive.org/details/micro_IA41948447_0103',
		license: 'ILO publication',
		ref: {
			type: 'book',
			author: 'International Labour Office',
			date: '2009',
			title: 'Year book of labour statistics',
			detail:
				'Consumer prices, general indices: 1982 ed., table 22, p. 592; 1989–90 ed., table 23, pp. 901–902; 1994 ed., table 23, pp. 861, 863; 1998 ed., table 7A, p. 1019; 2003 ed., table 7A, p. 1246; 2006 ed., table 7A, p. 1082; 2009 ed., vol. 1, table 7A, p. 1074. Bermuda: 1982 ed., table 22, p. 592; 1987 ed., table 23, p. 869; 1992 ed., table 23, p. 948; 1999 ed., table 7A, p. 1041; 2003 ed., table 7A, p. 1245. Scans in the Internet Archive (Index to International Statistics microfiche)',
			publisher: 'International Labour Office, Geneva',
			url: 'https://archive.org/details/micro_IA41948447_0103'
		}
	},
	'abs-retail-prices': {
		id: 'abs-retail-prices',
		name: 'Australian Bureau of Statistics, retail price index numbers from 1850 (Year Book Australia 2003)',
		url: 'https://web.archive.org/web/20250430044627/https://www.abs.gov.au/ausstats/abs@.nsf/Previousproducts/09BFC87C87DC317FCA256CAE00166AB4',
		license: 'Creative Commons (the ABS website’s terms)',
		ref: {
			type: 'webpage',
			author: 'Australian Bureau of Statistics',
			date: '2003',
			retrieved: '2026-12-24',
			title: 'Year Book Australia 2003: the consumer price index and other retail price series',
			detail: 'Table 28.4, retail price index numbers, 1945 = 100',
			container: 'Internet Archive copy, 2025-04-30',
			url: 'https://web.archive.org/web/20250430044627/https://www.abs.gov.au/ausstats/abs@.nsf/Previousproducts/09BFC87C87DC317FCA256CAE00166AB4'
		}
	},
	'butlin-1986': {
		id: 'butlin-1986',
		name: 'Butlin, Ginswick and Statham, Colonial Statistics before 1850: prices in New South Wales, 1818–1850',
		url: 'https://rse.anu.edu.au/files/2026-02/sp12_001b.pdf',
		license: '© the authors; figures cited as facts',
		ref: {
			type: 'report',
			author: 'Butlin, N. G., Ginswick, J., & Statham, P.',
			date: '1986',
			title: 'Colonial Statistics before 1850',
			detail: 'Source Papers in Economic History No. 12, table NSW-B7, p. 27',
			publisher: 'Australian National University',
			url: 'https://rse.anu.edu.au/files/2026-02/sp12_001b.pdf'
		}
	},
	'istat-foi': {
		id: 'istat-foi',
		name: 'Istat, Il valore della moneta in Italia dal 1861 al 2025',
		url: 'https://www.istat.it/wp-content/uploads/2026/07/Nota-informativa30luglio2026.pdf',
		license: 'CC BY 4.0',
		ref: {
			type: 'report',
			author: 'Istituto Nazionale di Statistica',
			date: '2026-07',
			retrieved: '2026-12-08',
			title: 'Il valore della moneta in Italia dal 1861 al 2025',
			detail: 'Prospetto 1, p. 2: FOI index, 1913 = 1',
			url: 'https://www.istat.it/wp-content/uploads/2026/07/Nota-informativa30luglio2026.pdf'
		}
	},
	'enwiki-tael': {
		id: 'enwiki-tael',
		name: 'Wikipedia — Tael (the Qing treasury tael, 37.301 g)',
		url: 'https://en.wikipedia.org/wiki/Tael',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Tael',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Tael',
			retrieved: '2026-12-12'
		}
	},
	'cheung-2008': {
		id: 'cheung-2008',
		name: 'Cheung, The Price of Rice (2008): first-grade rice in Hanyang, 1739–1798, table 4.1, p. 156',
		url: 'https://mabel.wwu.edu/do/95cab2cf-37dd-4763-be6d-40db0734a9ee',
		license:
			'© Center for East Asian Studies, Western Washington University, free PDF from its repository; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Cheung, S.',
			date: '2008',
			title: 'The Price of Rice: Market Integration in Eighteenth-Century China',
			detail: 'Table 4.1, p. 156',
			publisher: 'Center for East Asian Studies, Western Washington University',
			url: 'https://mabel.wwu.edu/do/95cab2cf-37dd-4763-be6d-40db0734a9ee'
		}
	},
	'nbs-compendium': {
		id: 'nbs-compendium',
		name: 'National Bureau of Statistics, China Compendium of Statistics 1949–2008 (2010): fixed-base price indices, p. 24',
		url: 'https://openlibrary.org/works/OL23455322W',
		license: 'Official statistics; figures cited as facts',
		ref: {
			type: 'book',
			author: 'National Bureau of Statistics of China',
			date: '2010',
			title: 'China Compendium of Statistics 1949–2008',
			detail: 'Table 1-22, Fixed-base Price Indices, p. 24',
			publisher: 'China Statistics Press',
			url: 'https://openlibrary.org/works/OL23455322W'
		}
	},
	'dgbas-cpi': {
		id: 'dgbas-cpi',
		name: 'DGBAS, Time Series of Consumer Price Indices (Taiwan)',
		url: 'https://eng.stat.gov.tw/cp.aspx?n=2327&s=2651',
		license: 'Open Government Data License, version 1.0 (Taiwan); attribution required',
		ref: {
			type: 'dataset',
			author: 'Directorate-General of Budget, Accounting and Statistics, Executive Yuan',
			date: '2026',
			retrieved: '2026-12-09',
			title: 'Time Series of Consumer Price Indices',
			detail: 'cpiidx.xls, yearly index, 2021 = 100',
			url: 'https://ws.dgbas.gov.tw/001/Upload/464/relfile/10320/2701/cpiidx.xls'
		}
	},
	'pwt-na': {
		id: 'pwt-na',
		name: 'Penn World Table 11.0, national accounts data',
		url: 'https://doi.org/10.34894/FABVLR',
		license: 'CC BY 4.0',
		ref: {
			type: 'dataset',
			author: 'Feenstra, R. C., Inklaar, R. and Timmer, M. P.',
			date: '2025',
			retrieved: '2026-12-03',
			title: 'Penn World Table version 11.0',
			detail: 'National accounts data (pwt110_na_data.xlsx): household consumption, v_c / q_c',
			container: 'Groningen Growth and Development Centre',
			url: 'https://doi.org/10.34894/FABVLR'
		}
	},
	'pwt-xr': {
		id: 'pwt-xr',
		name: 'Penn World Table 11.0, exchange rate (market+estimated)',
		url: 'https://fred.stlouisfed.org/series/XRNCUSIQA618NRUG',
		license: 'Public domain, citation requested (FRED)',
		ref: {
			type: 'dataset',
			author: 'Feenstra, R. C., Inklaar, R. and Timmer, M. P.',
			date: '2015',
			retrieved: '2026-12-01',
			title: 'The next generation of the Penn World Table',
			detail:
				'PWT 11.0, variable xr (exchange rate, market+estimated); American Economic Review 105(10), 3150–3182',
			container: 'Groningen Growth and Development Centre, via FRED',
			url: 'https://www.rug.nl/ggdc/productivity/pwt/'
		}
	},
	'reinhart-parallel': {
		id: 'reinhart-parallel',
		name: 'Reinhart and Rogoff, Exchange rates (official and parallel), 1946–1998',
		url: 'https://carmenreinhart.com/exchange-rates-official-and-parallel/',
		license: 'Published by the authors for research use, with citation',
		ref: {
			type: 'dataset',
			author: 'Reinhart, C. M. and Rogoff, K. S.',
			date: '2004',
			retrieved: '2026-12-01',
			title: 'Exchange rates: official and parallel (monthly)',
			detail:
				'Background material to “The Modern History of Exchange Rate Arrangements: A Reinterpretation”, Quarterly Journal of Economics 119(1)',
			container: 'carmenreinhart.com',
			url: 'https://carmenreinhart.com/exchange-rates-official-and-parallel/'
		}
	},
	'irr-unified': {
		id: 'irr-unified',
		name: 'Ilzetzki, Reinhart and Rogoff, Unified market analysis, 1946–2021',
		url: 'https://www.ilzetzki.com/irr-data',
		license: 'Published by the authors for research use, with citation',
		ref: {
			type: 'dataset',
			author: 'Ilzetzki, E., Reinhart, C. M. and Rogoff, K. S.',
			date: '2021',
			retrieved: '2026-12-01',
			title: 'Unified market analysis 1946–2021',
			detail: 'Monthly flags for dual, multiple or parallel exchange markets',
			container: 'ilzetzki.com',
			url: 'https://www.ilzetzki.com/irr-data'
		}
	},
	'fed-bms-1914-1941': {
		id: 'fed-bms-1914-1941',
		name: 'Federal Reserve, Banking and Monetary Statistics 1914–1941 (published 1943), table 173',
		url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'book',
			author: 'Board of Governors of the Federal Reserve System',
			date: '1943',
			title: 'Banking and monetary statistics',
			detail: 'Table 173, p. 671',
			container: 'FRASER, Federal Reserve Bank of St. Louis',
			url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38'
		}
	},
	'bde-weighted-fx': {
		id: 'bde-weighted-fx',
		name: 'Martínez-Ruiz and Nogues-Marco, Crisis cambiarias y políticas de intervención en España, 1880-1975 (Banco de España, 2014), appendix A.4, series 26b',
		url: 'https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/PublicacionesSeriadas/EstudiosHistoriaEconomica/Fic/roja66.pdf',
		license:
			'Banco de España publication; figures cited with attribution (its dataset edition is CC BY 4.0)',
		ref: {
			type: 'book',
			author: 'Martínez-Ruiz, E., & Nogues-Marco, P.',
			date: '2014',
			title: 'Crisis cambiarias y políticas de intervención en España, 1880-1975',
			detail: 'Estudios de Historia Económica 66, appendix A.4, p. 115',
			container: 'Banco de España',
			url: 'https://www.bde.es/f/webbde/SES/Secciones/Publicaciones/PublicacionesSeriadas/EstudiosHistoriaEconomica/Fic/roja66.pdf'
		}
	},
	'enwiki-prussian-thaler': {
		id: 'enwiki-prussian-thaler',
		name: 'Wikipedia — Prussian thaler (Graumann’s standard, 1750)',
		url: 'https://en.wikipedia.org/wiki/Prussian_thaler',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Prussian thaler',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Prussian_thaler',
			retrieved: '2026-12-15'
		}
	},
	'loubere-siam': {
		id: 'loubere-siam',
		name: 'La Loubère, A New Historical Relation of the Kingdom of Siam (1693): the tical’s weight',
		url: 'https://archive.org/details/bub_gb_RvpBAQAAMAAJ/page/n187',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'La Loubère, S. de',
			date: '1693',
			title: 'A New Historical Relation of the Kingdom of Siam',
			detail: 'Tome II, p. 164',
			url: 'https://archive.org/details/bub_gb_RvpBAQAAMAAJ/page/n187'
		}
	},
	'aragao-1875': {
		id: 'aragao-1875',
		name: 'Teixeira de Aragão, Descripção geral e historica das moedas I (1875): Portugal’s gold coins, 1457–1641',
		url: 'https://archive.org/details/descripogera01araguoft/page/n259',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Teixeira de Aragão, A. C.',
			date: '1875',
			title:
				'Descripção geral e historica das moedas cunhadas em nome dos reis, regentes e governadores de Portugal',
			detail: 'Tomo I, pp. 230–321',
			url: 'https://archive.org/details/descripogera01araguoft/page/n259'
		}
	},
	'aragao-1877': {
		id: 'aragao-1877',
		name: 'Teixeira de Aragão, Descripção geral e historica das moedas II (1877): Portugal’s gold coins, 1642–1687',
		url: 'https://archive.org/details/descripogera02araguoft/page/n38',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Teixeira de Aragão, A. C.',
			date: '1877',
			title:
				'Descripção geral e historica das moedas cunhadas em nome dos reis, regentes e governadores de Portugal',
			detail: 'Tomo II, pp. 15–57',
			url: 'https://archive.org/details/descripogera02araguoft/page/n38'
		}
	},
	'crawfurd-1828': {
		id: 'crawfurd-1828',
		name: 'Crawfurd, Journal of an Embassy to the Courts of Siam and Cochin China (1828): the tical’s assay',
		url: 'https://archive.org/details/in.ernet.dli.2015.34962',
		license: 'Public domain',
		ref: {
			type: 'book',
			author: 'Crawfurd, J.',
			date: '1828',
			title:
				'Journal of an Embassy from the Governor-General of India to the Courts of Siam and Cochin China',
			detail: 'p. 331',
			publisher: 'Henry Colburn',
			url: 'https://archive.org/details/in.ernet.dli.2015.34962'
		}
	},
	'enwiki-zloty': {
		id: 'enwiki-zloty',
		name: 'Wikipedia — Polish złoty (its silver, 1807–1841)',
		url: 'https://en.wikipedia.org/wiki/Polish_z%C5%82oty',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Polish złoty',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Polish_z%C5%82oty',
			retrieved: '2026-11-30'
		}
	},
	'enwiki-mtt': {
		id: 'enwiki-mtt',
		name: 'Wikipedia — Maria Theresa thaler (its silver, 1741 and from 1750)',
		url: 'https://en.wikipedia.org/wiki/Maria_Theresa_thaler',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Maria Theresa thaler',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Maria_Theresa_thaler',
			retrieved: '2026-12-11'
		}
	},
	'peng-1994': {
		id: 'peng-1994',
		name: 'Peng Xinwei, A Monetary History of China (1994): cash to the ounce of silver, Song, Ming and Qing (pp. 427–428, 581, 594, 736, 740, 748)',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		license:
			'© Center for East Asian Studies, Western Washington University, free PDF from its repository; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Peng Xinwei',
			date: '1994',
			title: 'A Monetary History of China',
			detail: 'E. H. Kaplan, Trans.',
			publisher: 'Center for East Asian Studies, Western Washington University',
			url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
		}
	},
	'enwiki-tunisian-rial': {
		id: 'enwiki-tunisian-rial',
		name: 'Wikipedia — Tunisian rial (its silver standard from 1855)',
		url: 'https://en.wikipedia.org/wiki/Tunisian_rial',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Tunisian rial',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Tunisian_rial',
			retrieved: '2026-12-15'
		}
	},
	'enwiki-thai-baht': {
		id: 'enwiki-thai-baht',
		name: 'Wikipedia — Thai baht (the silver baht, 1856–1902)',
		url: 'https://en.wikipedia.org/wiki/Thai_baht',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Thai baht',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Thai_baht',
			retrieved: '2026-12-13'
		}
	},
	'enwiki-hamburg-mark': {
		id: 'enwiki-hamburg-mark',
		name: 'Wikipedia — Hamburg mark (the mark banco’s silver, 1619–1875)',
		url: 'https://en.wikipedia.org/wiki/Hamburg_mark',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Hamburg mark',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Hamburg_mark',
			retrieved: '2026-12-13'
		}
	},
	'cochran-patrick-1876': {
		id: 'cochran-patrick-1876',
		name: 'Cochran-Patrick, Records of the Coinage of Scotland (1876), vol. 1: Scots money against English, 1357–1598',
		url: 'https://archive.org/details/recordsofcoinage01cochuoft',
		license: 'Public domain (1876)',
		ref: {
			type: 'book',
			author: 'Cochran-Patrick, R. W.',
			date: '1876',
			title: 'Records of the Coinage of Scotland, from the Earliest Period to the Union',
			detail: 'vol. 1, pp. 1, 10, 11, 15, 19, 21, 101, 105, 119, 134, 194',
			publisher: 'Edmonston and Douglas, Edinburgh',
			url: 'https://archive.org/details/recordsofcoinage01cochuoft'
		}
	},
	'wiki-carthaginian-currency': {
		id: 'wiki-carthaginian-currency',
		name: 'Wikipedia — Carthaginian currency (the electrum shekel’s gold, 350–270 BCE)',
		url: 'https://en.wikipedia.org/wiki/Carthaginian_currency',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Carthaginian currency',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Carthaginian_currency',
			retrieved: '2026-12-14'
		}
	},
	'edvinsson-2010': {
		id: 'edvinsson-2010',
		name: 'Edvinsson, The multiple currencies of Sweden–Finland 1534–1803 (Sveriges Riksbank, 2010): the riksdaler in marks, 1534–1776',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/4.pdf',
		license: 'Facts from a published book (Sveriges Riksbank’s copy)',
		ref: {
			type: 'report',
			author: 'Edvinsson, R.',
			date: '2010',
			title: 'The multiple currencies of Sweden–Finland 1534–1803',
			container:
				'Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden I)',
			publisher: 'Sveriges Riksbank',
			url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/4.pdf',
			retrieved: '2026-12-14'
		}
	},
	'munro-2009': {
		id: 'munro-2009',
		name: 'Munro, Coinage and monetary policies in Burgundian Flanders, 1384–1482 (2009): the Flemish groot’s silver, 1300–1482',
		url: 'https://www.economics.utoronto.ca/public/workingPapers/tecipa-361.pdf',
		license: 'Facts from a working paper (author’s copy)',
		ref: {
			type: 'report',
			author: 'Munro, J. H.',
			date: '2009',
			title:
				'Coinage and monetary policies in Burgundian Flanders during the late-medieval “bullion famines”, 1384–1482',
			publisher: 'Department of Economics, University of Toronto (Working Paper 361)',
			url: 'https://www.economics.utoronto.ca/public/workingPapers/tecipa-361.pdf',
			retrieved: '2026-12-14'
		}
	},
	'rowiki-organic-leu': {
		id: 'rowiki-organic-leu',
		name: 'Wikipedia (Română) — Romanat (the Organic Regulation’s rating of the ducat in lei), with English Wikipedia’s Ducat',
		url: 'https://ro.wikipedia.org/wiki/Romanat',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Romanat',
			container: 'Wikipedia (Română)',
			url: 'https://ro.wikipedia.org/wiki/Romanat',
			retrieved: '2026-12-14'
		}
	},
	'wiki-south-german-gulden': {
		id: 'wiki-south-german-gulden',
		name: 'Wikipedia — South German gulden (its silver standards, 1690–1873)',
		url: 'https://en.wikipedia.org/wiki/South_German_gulden',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'South German gulden',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/South_German_gulden',
			retrieved: '2026-12-14'
		}
	},
	'itwiki-two-sicilies-ducat': {
		id: 'itwiki-two-sicilies-ducat',
		name: 'Wikipedia (Italiano) — Ducato delle Due Sicilie (the silver standard of 1818)',
		url: 'https://it.wikipedia.org/wiki/Ducato_delle_Due_Sicilie',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Ducato delle Due Sicilie',
			container: 'Wikipedia (Italiano)',
			url: 'https://it.wikipedia.org/wiki/Ducato_delle_Due_Sicilie',
			retrieved: '2026-12-14'
		}
	},
	'wiki-brazil-peca': {
		id: 'wiki-brazil-peca',
		name: 'Wikipedia — Brazilian real (old) (the gold peça at 7,040 réis from 1747)',
		url: 'https://en.wikipedia.org/wiki/Brazilian_real_(old)',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Brazilian real (old)',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Brazilian_real_(old)',
			retrieved: '2026-12-14'
		}
	},
	'wiki-portuguese-peca': {
		id: 'wiki-portuguese-peca',
		name: 'Wikipedia — Portuguese real (the gold peça of 6$400, 1722–1826)',
		url: 'https://en.wikipedia.org/wiki/Portuguese_real',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Portuguese real',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Portuguese_real',
			retrieved: '2026-12-14'
		}
	},
	'wiki-convention-gulden': {
		id: 'wiki-convention-gulden',
		name: 'Wikipedia — Austro-Hungarian gulden (the convention standard of 1754)',
		url: 'https://en.wikipedia.org/wiki/Austro-Hungarian_gulden',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Austro-Hungarian gulden',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Austro-Hungarian_gulden',
			retrieved: '2026-12-14'
		}
	},
	'wiki-grivna': {
		id: 'wiki-grivna',
		name: 'Wikipedia — Grivna (the silver ingot, and the ruble of account in dengas)',
		url: 'https://en.wikipedia.org/wiki/Grivna',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Grivna',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Grivna',
			retrieved: '2026-12-14'
		}
	},

	'kelly-1997': {
		id: 'kelly-1997',
		name: 'Kelly, Early Irish Farming (1997): the milch cow, sét, scruple and cumal of the law texts',
		url: 'https://archive.org/details/earlyirishfarmin0000kell',
		license: 'Copyright; figures cited as facts, with a short quote',
		ref: {
			type: 'book',
			author: 'Kelly, F.',
			date: '1997',
			title:
				'Early Irish Farming: A Study Based Mainly on the Law-Texts of the 7th and 8th Centuries AD',
			detail: 'Dublin Institute for Advanced Studies, pp. 58, 587–593',
			publisher: 'Dublin Institute for Advanced Studies',
			url: 'https://archive.org/details/earlyirishfarmin0000kell'
		}
	},
	'celt-au': {
		id: 'celt-au',
		name: 'The Annals of Ulster, 1106: a cow, or three-quarters of an ounce of silver (CELT)',
		url: 'https://celt.ucc.ie/published/T100001A.html',
		license:
			'Copyright translation (Dublin Institute for Advanced Studies); cited with a short quote',
		ref: {
			type: 'book',
			author: 'Mac Airt, S. and Mac Niocaill, G. (eds and trans.)',
			date: '1983',
			title: 'The Annals of Ulster (to A.D. 1131)',
			detail: 's.a. 1106 §4',
			publisher: 'Dublin Institute for Advanced Studies',
			url: 'https://celt.ucc.ie/published/T100001A.html'
		}
	},
	'annals-of-ulster-1161': {
		id: 'annals-of-ulster-1161',
		name: 'The Annals of Ulster, 1161: an ox at three ounces of silver',
		url: 'https://archive.org/details/annalauladhannal02magu',
		license: 'Public domain (1893)',
		ref: {
			type: 'book',
			author: 'Mac Carthy, B. (ed. and trans.)',
			date: '1893',
			title: 'Annala Uladh: Annals of Ulster, vol. II',
			detail: 'pp. 138–139, under 1161',
			publisher: 'H.M. Stationery Office, Dublin',
			url: 'https://archive.org/details/annalauladhannal02magu',
			retrieved: '2027-01-01'
		}
	},
	'irish-pipe-roll-1211': {
		id: 'irish-pipe-roll-1211',
		name: 'The Irish Pipe Roll of 1211–1212: cows bought and sold',
		url: 'https://www.jstor.org/stable/20608697',
		license:
			'Copyright (Ulster Archaeological Society, 1941); read on JSTOR, with only figures and short quotes taken',
		ref: {
			type: 'article',
			author: 'Davies, O. and Quinn, D. B. (eds and trans.)',
			date: '1941',
			title: 'The Irish Pipe Roll of 14 John, 1211–1212',
			detail: '3rd series, vol. 4, supplement, pp. 17, 39, 55, 65 and 71',
			publisher: 'Ulster Journal of Archaeology',
			url: 'https://www.jstor.org/stable/20608697',
			retrieved: '2027-01-01'
		}
	},
	'ulster-exchequer-1260': {
		id: 'ulster-exchequer-1260',
		name: 'Ulster in the Irish pipe rolls, 1260–1262',
		url: 'https://archive.org/details/jstor-20608757',
		license: 'Public domain (1855)',
		ref: {
			type: 'article',
			author: 'Ferguson, J. F. (transcriber and translator)',
			date: '1855',
			title: 'Ancient Exchequer Accounts of Ulster, A.D. 1260–62',
			detail: 'vol. 3, p. 158',
			publisher: 'Ulster Journal of Archaeology',
			url: 'https://archive.org/details/jstor-20608757',
			retrieved: '2027-01-01'
		}
	},
	'irish-pipe-rolls': {
		id: 'irish-pipe-rolls',
		name: 'The king’s accounts for Ireland: cows bought and sold, 1276–1294',
		url: 'https://archive.org/details/op1255031-1001',
		license:
			'Public domain (1877–1905); the scans are shared for non-commercial use, and only short quotes are taken',
		ref: {
			type: 'book',
			author: 'Public Record Office of Ireland',
			date: '1904',
			title:
				'Thirty-sixth Report of the Deputy Keeper of the Public Records in Ireland: catalogue of accounts in the pipe rolls',
			detail:
				'p. 53; thirty-seventh report (1905), pp. 27, 30 and 55; Sweetman, Calendar of Documents Relating to Ireland, vol. 2, pp. 258 and 460, and vol. 4, p. 66',
			publisher: 'Stationery Office, Dublin',
			url: 'https://archive.org/details/op1255031-1001',
			retrieved: '2027-01-01'
		}
	},
	'st-marys-dublin': {
		id: 'st-marys-dublin',
		name: 'Chartularies of St. Mary’s Abbey, Dublin: cows in 1318 and 1537–1540',
		url: 'https://archive.org/details/chartulariesofst0001john',
		license: 'Public domain (1884)',
		ref: {
			type: 'book',
			author: 'Gilbert, J. T. (Ed.)',
			date: '1884',
			title: 'Chartularies of St. Mary’s Abbey, Dublin',
			detail: 'vol. 1, pp. 261–262; vol. 2, pp. 82 and 88',
			publisher: 'Longman, London',
			url: 'https://archive.org/details/chartulariesofst0001john',
			retrieved: '2027-01-01'
		}
	},
	'holy-trinity-dublin': {
		id: 'holy-trinity-dublin',
		name: 'Account roll of Holy Trinity Priory, Dublin, 1337–1346',
		url: 'https://archive.org/details/accountrollofpri00holy',
		license: 'Public domain (1891)',
		ref: {
			type: 'book',
			author: 'Mills, J. (Ed.)',
			date: '1891',
			title: 'Account Roll of the Priory of the Holy Trinity, Dublin, 1337–1346',
			detail: 'pp. 22–23, 35–36',
			publisher: 'Royal Society of Antiquaries of Ireland',
			url: 'https://archive.org/details/accountrollofpri00holy',
			retrieved: '2027-01-01'
		}
	},
	'ormond-deeds': {
		id: 'ormond-deeds',
		name: 'Calendar of Ormond Deeds: what cows were worth, 1356–1452',
		url: 'https://www.irishmanuscripts.ie/product/ormond-deeds-2/',
		license:
			'Irish Manuscripts Commission, free to read; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Curtis, E. (Ed.)',
			date: '1934',
			title: 'Calendar of Ormond Deeds, vol. 2, 1350–1413',
			detail: 'pp. 46, 49, 256–258, 272 and 275; vol. 3, 1413–1509 (1935), pp. 63 and 169',
			publisher: 'Stationery Office for the Irish Manuscripts Commission, Dublin',
			url: 'https://www.irishmanuscripts.ie/product/ormond-deeds-2/',
			retrieved: '2027-01-01'
		}
	},
	'irish-justiciary-rolls': {
		id: 'irish-justiciary-rolls',
		name: 'Calendar of the Justiciary Rolls of Ireland: what cows were worth, 1295–1314',
		url: 'https://archive.org/details/calendarofjustic01irel',
		license:
			'Volumes of 1905 and 1914: public domain. Third volume: Irish government publication, cited with short quotes',
		ref: {
			type: 'book',
			author: 'Mills, J. (Ed.)',
			date: '1905',
			title: 'Calendar of the Justiciary Rolls of Ireland',
			detail: 'vol. 1, p. 8; vol. 2 (1914), pp. 20 and 236; third volume (Edward II), p. 301',
			publisher: 'Stationery Office, Dublin',
			url: 'https://archive.org/details/calendarofjustic01irel',
			retrieved: '2027-01-01'
		}
	},
	'dublin-wills-1898': {
		id: 'dublin-wills-1898',
		name: 'Berry: wills and inventories of the diocese of Dublin, 1457–1483',
		url: 'https://archive.org/details/registerofwillsi00royarich',
		license: 'Public domain (1898)',
		ref: {
			type: 'book',
			author: 'Berry, H. F. (Ed.)',
			date: '1898',
			title: 'Register of Wills and Inventories of the Diocese of Dublin, 1457–1483',
			detail: 'p. 94',
			publisher: 'University Press for the Royal Society of Antiquaries of Ireland',
			url: 'https://archive.org/details/registerofwillsi00royarich',
			retrieved: '2027-01-01'
		}
	},
	'bowrey-1905': {
		id: 'bowrey-1905',
		name: 'Bowrey, A Geographical Account of Countries Round the Bay of Bengal, 1669 to 1679 (Temple’s edition, 1905): cowries to the rupee',
		url: 'https://archive.org/details/ageographicalac00bowrgoog',
		license: 'Public domain (written 1669–1679; edition published 1905)',
		ref: {
			type: 'book',
			author: 'Bowrey, T.',
			date: '1905',
			title: 'A Geographical Account of Countries Round the Bay of Bengal, 1669 to 1679',
			detail: 'ed. R. C. Temple, Hakluyt Society, 2nd ser. 12, pp. 200, 218–219',
			url: 'https://archive.org/details/ageographicalac00bowrgoog'
		}
	},
	'toynbee-1873': {
		id: 'toynbee-1873',
		name: 'Toynbee, History of Orissa (1873): Cuttack’s cowries, 1805–1818',
		url: 'https://archive.org/details/india.history.resource.107602',
		license: 'Public domain (published 1873)',
		ref: {
			type: 'book',
			author: 'Toynbee, G.',
			date: '1873',
			title: 'A Sketch of the History of Orissa, from 1803 to 1828',
			detail: 'p. 56 and appendix, p. lxxiv',
			publisher: 'Bengal Secretariat Press',
			url: 'https://archive.org/details/india.history.resource.107602'
		}
	},
	'caillie-1830': {
		id: 'caillie-1830',
		name: 'Caillié, Travels to Timbuctoo (1830): cowries in francs, 1828, and guinée cloth, 1824–25',
		url: 'https://archive.org/details/india.history.resource.71284',
		license: 'Public domain (published 1830)',
		ref: {
			type: 'book',
			author: 'Caillié, R.',
			date: '1830',
			title: 'Travels through Central Africa to Timbuctoo',
			detail:
				'vol. 1, p. 424, and vol. 2, p. 13; for the cloth, the French edition, vol. 1, pp. 87 and 182',
			publisher: 'Colburn and Bentley',
			url: 'https://archive.org/details/india.history.resource.71284'
		}
	},
	'raffenel-1856': {
		id: 'raffenel-1856',
		name: 'Raffenel, Nouveau voyage (1856): Kaarta’s cowries in francs, 1847',
		url: 'https://archive.org/details/nouveauvoyagedan01raff',
		license: 'Public domain (published 1856)',
		ref: {
			type: 'book',
			author: 'Raffenel, A.',
			date: '1856',
			title: 'Nouveau voyage dans le pays des nègres',
			detail: 'vol. 1',
			publisher: 'Chaix',
			url: 'https://archive.org/details/nouveauvoyagedan01raff'
		}
	},
	'burton-1863': {
		id: 'burton-1863',
		name: 'Burton, Abeokuta (1863): the coast’s cowries in shillings, 1861',
		url: 'https://archive.org/details/abeokutaandcama00burtgoog',
		license: 'Public domain (published 1863)',
		ref: {
			type: 'book',
			author: 'Burton, R. F.',
			date: '1863',
			title: 'Abeokuta and the Camaroons Mountains',
			detail: 'vol. 1, p. 318',
			publisher: 'Tinsley',
			url: 'https://archive.org/details/abeokutaandcama00burtgoog'
		}
	},
	'duncan-1847': {
		id: 'duncan-1847',
		name: 'Duncan, Travels in Western Africa (1847): a head of cowries to the dollar in Dahomey, 1845',
		url: 'https://archive.org/details/travelsinwester00duncgoog',
		license: 'Public domain (published 1847)',
		ref: {
			type: 'book',
			author: 'Duncan, J.',
			date: '1847',
			title: 'Travels in Western Africa, in 1845 & 1846',
			detail: 'vol. 2, p. 123',
			publisher: 'Bentley',
			url: 'https://archive.org/details/travelsinwester00duncgoog'
		}
	},
	'forbes-1851': {
		id: 'forbes-1851',
		name: 'Forbes, Dahomey and the Dahomans (1851): cowries to the silver dollar, 1849–50',
		url: 'https://archive.org/details/dahomeyanddahom02forbgoog',
		license: 'Public domain (published 1851)',
		ref: {
			type: 'book',
			author: 'Forbes, F. E.',
			date: '1851',
			title: 'Dahomey and the Dahomans',
			detail: 'vol. 1, p. 36',
			publisher: 'Longman',
			url: 'https://archive.org/details/dahomeyanddahom02forbgoog'
		}
	},
	'bouche-1885': {
		id: 'bouche-1885',
		name: 'Bouche, La côte des Esclaves (1885): the coast’s cowries in francs, 1873–75',
		url: 'https://archive.org/details/lactedesesclav00bouc',
		license: 'Public domain (published 1885)',
		ref: {
			type: 'book',
			author: 'Bouche, P.',
			date: '1885',
			title: 'La côte des Esclaves et le Dahomey',
			detail: 'p. 198',
			publisher: 'Plon',
			url: 'https://archive.org/details/lactedesesclav00bouc'
		}
	},
	'prinsep-1858': {
		id: 'prinsep-1858',
		name: 'Prinsep, Useful Tables (Thomas’s edition, 1858): Elliot’s cowries to the rupee, 1740–c. 1845',
		url: 'https://archive.org/details/essaysonindiana02pringoog',
		license: 'Public domain (published 1858)',
		ref: {
			type: 'book',
			author: 'Prinsep, J.',
			date: '1858',
			title: 'Essays on Indian Antiquities, vol. 2: Useful Tables',
			detail: 'ed. E. Thomas, p. 94, extracts from H. M. Elliot’s Supplemental Glossary (1845)',
			publisher: 'John Murray',
			url: 'https://archive.org/details/essaysonindiana02pringoog'
		}
	},
	'gibb-1929': {
		id: 'gibb-1929',
		name: 'Ibn Battuta, Travels in Asia and Africa 1325–1354 (Gibb’s translation, 1929)',
		url: 'https://archive.org/details/dli.ernet.16353',
		license: 'Public domain in the United States (published 1929)',
		ref: {
			type: 'book',
			author: 'Ibn Battuta',
			date: '1929',
			title: 'Travels in Asia and Africa, 1325–1354',
			detail: 'trans. H. A. R. Gibb, pp. 243 and 333',
			publisher: 'Routledge',
			url: 'https://archive.org/details/dli.ernet.16353'
		}
	},
	'wiki-fatimid-coinage': {
		id: 'wiki-fatimid-coinage',
		name: 'Wikipedia — Fatimid coinage (the gold dinar, 910–1171)',
		url: 'https://en.wikipedia.org/wiki/Fatimid_coinage',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Fatimid coinage',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Fatimid_coinage',
			retrieved: '2026-12-14'
		}
	},
	'wiki-aksumite-currency': {
		id: 'wiki-aksumite-currency',
		name: 'Wikipedia — Aksumite currency (the gold coin, 270–600)',
		url: 'https://en.wikipedia.org/wiki/Aksumite_currency',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Aksumite currency',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Aksumite_currency',
			retrieved: '2026-12-14'
		}
	},
	'tandon-swabi-2023': {
		id: 'tandon-swabi-2023',
		name: 'Tandon, A Hoard of Kushan Gold Coins from Swabi (2023): the dinara’s weight and gold to 190',
		url: 'https://coinindia.com/Swabi%20Hoard.pdf',
		license: 'Copyright; figures cited, text quoted only',
		ref: {
			type: 'chapter',
			author: 'Tandon, P.',
			date: '2023',
			title: 'A Hoard of Kushan Gold Coins from Swabi',
			container: 'Look at the Coins! Papers in Honour of Joe Cribb on his 75th Birthday',
			publisher: 'Archaeopress',
			detail: 'pp. 143 and 145',
			url: 'https://coinindia.com/Swabi%20Hoard.pdf',
			retrieved: '2026-12-20'
		}
	},
	'bracey-kushan-production': {
		id: 'bracey-kushan-production',
		name: 'Bracey, A Model of Kushan Coin Production (draft, c. 2015): the dinara’s gold by reign, from the coins’ density',
		url: 'https://www.researchgate.net/publication/282333415_A_Model_of_Kushan_Coin_Production',
		license: 'Copyright; figures cited, text quoted only',
		ref: {
			type: 'article',
			author: 'Bracey, R.',
			date: '2015',
			title: 'A Model of Kushan Coin Production (the author’s draft), table 2',
			url: 'https://www.researchgate.net/publication/282333415_A_Model_of_Kushan_Coin_Production',
			retrieved: '2026-12-20'
		}
	},
	'wiki-ptolemaic-coinage': {
		id: 'wiki-ptolemaic-coinage',
		name: 'Wikipedia — Ptolemaic coinage (the tetradrachm of 14.2 g and its debasement)',
		url: 'https://en.wikipedia.org/wiki/Ptolemaic_coinage',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Ptolemaic coinage',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Ptolemaic_coinage',
			retrieved: '2026-12-14'
		}
	},
	'wiki-coinage-india': {
		id: 'wiki-coinage-india',
		name: 'Wikipedia — Coinage of India (the Gupta dīnāra and suvarṇa)',
		url: 'https://en.wikipedia.org/wiki/Coinage_of_India',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'Coinage of India',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/Coinage_of_India',
			retrieved: '2026-12-14'
		}
	},
	'wiki-tanka': {
		id: 'wiki-tanka',
		name: 'Wikipedia — History of the taka (the Delhi Sultanate’s silver tanka of 11.2 g)',
		url: 'https://en.wikipedia.org/wiki/History_of_the_taka',
		license: 'CC BY-SA 4.0',
		ref: {
			type: 'webpage',
			title: 'History of the taka',
			container: 'Wikipedia',
			url: 'https://en.wikipedia.org/wiki/History_of_the_taka',
			retrieved: '2026-12-14'
		}
	},
	'turner-1841': {
		id: 'turner-1841',
		name: 'Turner (ed.), Manners and Household Expenses of England (1841): florins bought in 1292, p. 118',
		url: 'https://archive.org/details/cu31924027939820',
		license: 'Public domain (1841)',
		ref: {
			type: 'book',
			author: 'Turner, T. H. (ed.)',
			date: '1841',
			title: 'Manners and Household Expenses of England in the Thirteenth and Fifteenth Centuries',
			detail: 'Accounts of the executors of Queen Eleanor, p. 118',
			publisher: 'Roxburghe Club, London',
			url: 'https://archive.org/details/cu31924027939820'
		}
	},
	'patent-rolls-1313': {
		id: 'patent-rolls-1313',
		name: 'Calendar of the Patent Rolls, Edward II, 1313–1317 (1898): the florin in 1314, p. 205',
		url: 'https://archive.org/details/calendarofpaten02grea',
		license: 'Public domain (1898)',
		ref: {
			type: 'book',
			author: 'Public Record Office',
			date: '1898',
			title: 'Calendar of the Patent Rolls: Edward II, 1313–1317',
			detail: 'p. 205',
			publisher: 'HMSO, London',
			url: 'https://archive.org/details/calendarofpaten02grea'
		}
	},
	'schafer-1911': {
		id: 'schafer-1911',
		name: 'Schäfer, Die Ausgaben der apostolischen Kammer unter Johann XXII. (1911): the florin in silver coins, pp. 122*–127*',
		url: 'https://archive.org/details/dieausgabendera00schgoog',
		license: 'Public domain (1911; the author died in 1945)',
		ref: {
			type: 'book',
			author: 'Schäfer, K. H.',
			date: '1911',
			title: 'Die Ausgaben der apostolischen Kammer unter Johann XXII.',
			detail: 'Introduction, pp. 122*–127*',
			publisher: 'Schöningh, Paderborn',
			url: 'https://archive.org/details/dieausgabendera00schgoog'
		}
	},
	// R-138
	'allen-unger-vellon': {
		id: 'allen-unger-vellon',
		name: 'Allen–Unger Global Commodity Prices database: the Spanish real de vellón in silver (Hamilton, to 1800)',
		url: 'https://doi.org/10.17026/dans-zsu-xavf',
		license: 'CC0 1.0',
		ref: {
			type: 'dataset',
			author: 'Allen, R. C., & Unger, R. W.',
			date: '2026',
			title: 'Allen–Unger Global Commodity Prices database',
			detail: 'Currencies: New Castile vellon maravedis, Spanish Real (grams of silver); Version 2',
			publisher: 'DANS Data Station Social Sciences and Humanities',
			url: 'https://doi.org/10.17026/dans-zsu-xavf',
			retrieved: '2026-12-14'
		}
	},
	'kelly-vellon': {
		id: 'kelly-vellon',
		name: 'Kelly, The Universal Cambist (1821), and Wikipedia: the Spanish real as silver coin and as a twentieth of the dollar',
		url: 'https://archive.org/details/b22012060_0001',
		license: 'Public domain (1821); CC BY-SA 4.0 (Wikipedia)',
		ref: {
			type: 'book',
			author: 'Kelly, P.',
			date: '1821',
			title: 'The Universal Cambist, and Commercial Instructor',
			detail: 'Vol. 1, p. 316; with Wikipedia, “Spanish real”',
			publisher: 'London',
			url: 'https://archive.org/details/b22012060_0001'
		}
	},
	'gpih-pelc': {
		id: 'gpih-pelc',
		name: 'Pelc, Ceny w Krakowie w latach 1369–1600 (GPIH file): the silver in a grosz',
		url: 'https://gpih.ucdavis.edu/Datafilelist.htm',
		license: 'No licence stated (GPIH, checked 2026-12-20); the figures are cited as facts',
		ref: {
			type: 'dataset',
			author: 'Pelc, J.',
			date: '1935',
			title: 'Ceny w Krakowie w latach 1369–1600',
			detail:
				'File “Krakow prices, 1369-1600”, sheet “Currencies”; transcribed by D. Jacks and P. H. Lindert',
			publisher: 'Global Price and Income History Group, UC Davis',
			url: 'https://gpih.ucdavis.edu/Datafilelist.htm',
			retrieved: '2026-12-20'
		}
	},
	'liganda-piedmont': {
		id: 'liganda-piedmont',
		name: 'Liganda, Monetary History: Sardinia-Piedmont, and Kelly (1821): the Piedmontese lira’s silver',
		url: 'https://liganda.ch/ligmohi/ITSA_ccyunit.html',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Sardinia-Piedmont (Italy)',
			container: 'Liganda',
			detail: 'with Kelly, P. (1821), The Universal Cambist, vol. 1, p. 340',
			url: 'https://liganda.ch/ligmohi/ITSA_ccyunit.html',
			retrieved: '2026-12-20'
		}
	},
	'egypt-tetradrachm': {
		id: 'egypt-tetradrachm',
		name: 'Butcher and Ponting (2005), Howgego and others (2010) and Harper (2016): Alexandria’s tetradrachm and the denarius',
		url: 'https://doi.org/10.5169/seals-175929',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Butcher, K., & Ponting, M.',
			date: '2005',
			title:
				'The Egyptian billon tetradrachm under the Julio-Claudian emperors: fiduciary or intrinsic?',
			container: 'Schweizerische Numismatische Rundschau, 84',
			detail:
				'pp. 93–124, at p. 111; with Howgego and others (2010), pp. 3 and 11, and Harper (2016), p. 814',
			url: 'https://doi.org/10.5169/seals-175929',
			retrieved: '2026-12-20'
		}
	},
	// R-137: older currencies that lacked a fineness.
	'hill-1899-staters': {
		id: 'hill-1899-staters',
		name: 'Hill, A Handbook of Greek and Roman Coins (1899), and Head, Historia Numorum (1911): staters of Aegina and Corinth',
		url: 'https://archive.org/details/handbookofgreekr00hillrich',
		license: 'Public domain (1899 and 1911)',
		ref: {
			type: 'book',
			author: 'Hill, G. F.',
			date: '1899',
			title: 'A Handbook of Greek and Roman Coins',
			detail: 'p. 13; with Head, B. V. (1911), Historia Numorum, pp. 396 and 399',
			publisher: 'Macmillan, London',
			url: 'https://archive.org/details/handbookofgreekr00hillrich'
		}
	},
	'ponting-butcher-tyre': {
		id: 'ponting-butcher-tyre',
		name: 'Ponting and Butcher, Analysis of Roman Silver coins (2015), and Ajdler: the Tyrian shekel’s silver and weight',
		url: 'https://doi.org/10.5284/1035238',
		license: 'Archaeology Data Service terms of use; figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'Ponting, M., & Butcher, K.',
			date: '2015',
			title: 'Analysis of Roman Silver coins, Augustus to the reform of Trajan (27 BC – AD 100)',
			detail:
				'Provincial sheet, coins of Tyre; weight from Ajdler, J. J., Talmudic Metrology IV, p. 8',
			container: 'Archaeology Data Service, York',
			url: 'https://doi.org/10.5284/1035238',
			retrieved: '2026-12-20'
		}
	},
	'locatelli-2025-dinars': {
		id: 'locatelli-2025-dinars',
		name: 'Locatelli, The Florentine Florin (2025): the Almohad dinar and the crusader bezant',
		url: 'https://library.oapen.org/handle/20.500.12657/101219',
		license: 'Open access; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Locatelli, S.',
			date: '2025',
			title: 'The Florentine Florin: The Politics and Culture of Money in the Middle Ages',
			detail: 'pp. 33–34 and 42–43',
			publisher: 'Manchester University Press',
			url: 'https://library.oapen.org/handle/20.500.12657/101219'
		}
	},
	'yoon-2026-tremissis': {
		id: 'yoon-2026-tremissis',
		name: 'Yoon (2026), Kurt (2019) and Tomasini (1964): the Visigothic tremissis’s gold',
		url: 'https://doi.org/10.22618/TP.CEVKB.2026.246.003',
		license: 'Open access; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'Yoon, D.',
			date: '2026',
			title: 'Innovation and Adaptation in Visigothic Coinage',
			container: 'Coinage and Economy in the Visigothic Kingdom and Beyond',
			detail: 'pp. 46–48; with Kurt (2019), p. 189, and Tomasini (1964)',
			retrieved: '2026-12-20',
			url: 'https://doi.org/10.22618/TP.CEVKB.2026.246.003'
		}
	},
	// R-130: currencies from before 1800.
	'peng-1994-yuan': {
		id: 'peng-1994-yuan',
		name: 'Peng, A Monetary History of China (1994), and von Glahn, Fountain of Fortune (1996): Yuan paper money in silver',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Peng, X.',
			date: '1994',
			title: 'A Monetary History of China',
			detail: 'trans. E. H. Kaplan, pp. 517 and 523; with von Glahn (1996), pp. 61–66',
			publisher: 'Center for East Asian Studies, Western Washington University',
			url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
		}
	},
	'shaw-1895-coins': {
		id: 'shaw-1895-coins',
		name: 'Shaw, The History of Currency, 1252 to 1894 (1895): German and Dutch coins by their silver',
		url: 'https://archive.org/details/cu31924032520243',
		license: 'Public domain (1895)',
		ref: {
			type: 'book',
			author: 'Shaw, W. A.',
			date: '1895',
			title: 'The History of Currency, 1252 to 1894',
			detail: 'pp. 104, 356–357, 367 and 384–387',
			publisher: 'Wilsons & Milne, London',
			url: 'https://archive.org/details/cu31924032520243'
		}
	},
	'lse-late-medieval': {
		id: 'lse-late-medieval',
		name: 'Boerner and Volckart (LSE), Late medieval financial markets: the marks of Lübeck and Prussia',
		url: 'https://www.lse.ac.uk/Economic-History/Research3/Late-Medieval-Financial-Markets/Late-Medieval-Financial-Market.aspx',
		license: 'None stated; figures cited as facts',
		ref: {
			type: 'dataset',
			author: 'Boerner, L., & Volckart, O.',
			title: 'Late medieval financial markets',
			detail: 'data sheets “The Mark of Luebeck” and “The Mark of Prussia”',
			container: 'London School of Economics',
			url: 'https://www.lse.ac.uk/Economic-History/Research3/Late-Medieval-Financial-Markets/Late-Medieval-Financial-Market.aspx',
			retrieved: '2026-12-19'
		}
	},
	'jmp-leeuwendaalder': {
		id: 'jmp-leeuwendaalder',
		name: 'Jaarboek voor Munt- en Penningkunde: the leeuwendaalder’s weight and fineness',
		url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/1962/1962c.pdf',
		license: 'Free to read; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			author: 'van der Wiel, H. J.',
			date: '1962',
			title: 'Utrecht’s leeuwendaalders',
			container: 'Jaarboek voor Munt- en Penningkunde',
			volume: '49',
			detail: 'p. 42; with volume 89 (2002), p. 55',
			url: 'https://jaarboekvoormuntenpenningkunde.nl/jaarboek/1962/1962c.pdf',
			retrieved: '2026-12-19'
		}
	},
	'zabinski-groschen': {
		id: 'zabinski-groschen',
		name: 'Wikimedia Commons, chart of the Prague groschen’s silver, after Żabiński (1981)',
		url: 'https://commons.wikimedia.org/wiki/File:Prague_groschen_silver_content.png',
		license: 'CC BY-SA 3.0',
		ref: {
			type: 'webpage',
			title: 'Prague groschen silver content.png',
			detail: 'after Żabiński, Z. (1981), Systemy pieniężne na ziemiach polskich, p. 43',
			container: 'Wikimedia Commons',
			url: 'https://commons.wikimedia.org/wiki/File:Prague_groschen_silver_content.png',
			retrieved: '2026-12-19'
		}
	},
	'posvar-1981': {
		id: 'posvar-1981',
		name: 'Pošvář, the mint laws of Bohemia to 1528 (1981): the Prague groschen’s silver',
		url: 'https://karolinum.cz/data/clanek/17504/PHS_24_1_0019.pdf',
		license: 'CC BY 4.0 (the journal’s licence); cited for facts',
		ref: {
			type: 'article',
			author: 'Pošvář, J.',
			date: '1981',
			title: 'Vývoj mincovního práva v Čechách do tolarových mincovních řádů (1520–1528)',
			container: 'Právněhistorické studie',
			volume: '24',
			pages: '31–36',
			url: 'https://karolinum.cz/data/clanek/17504/PHS_24_1_0019.pdf',
			retrieved: '2026-12-19'
		}
	},
	'scirep-almoravid-2024': {
		id: 'scirep-almoravid-2024',
		name: 'Scientific Reports (2024): 58 Almoravid dinars weighed and analysed',
		url: 'https://doi.org/10.1038/s41598-024-53981-6',
		license: 'Open access; figures cited as facts, with short quotes',
		ref: {
			type: 'article',
			date: '2024',
			title:
				'Unveiling origins, composition, and appearance of ancient Islamic gold coins through elemental and smartphone-based colorimetric studies',
			container: 'Scientific Reports',
			volume: '14',
			url: 'https://doi.org/10.1038/s41598-024-53981-6',
			retrieved: '2026-12-19'
		}
	},
	'codrington-1924-pagoda': {
		id: 'codrington-1924-pagoda',
		name: 'Codrington, Ceylon Coins and Currency (1924): the pagoda and Goa’s S. Thomé, pp. 92–93',
		url: 'https://archive.org/details/tdl.19191-ceylon-coins-and-currency',
		license: 'Public domain (1924; author died 1942)',
		ref: {
			type: 'book',
			author: 'Codrington, H. W.',
			date: '1924',
			title: 'Ceylon Coins and Currency',
			publisher: 'Colombo Museum',
			detail: 'pp. 92–93',
			url: 'https://archive.org/details/tdl.19191-ceylon-coins-and-currency',
			retrieved: '2026-12-19'
		}
	},
	'shaw-1895': {
		id: 'shaw-1895',
		name: 'Shaw, The History of Currency, 1252 to 1894 (1895): the Castilian maravedí’s silver, p. 321',
		url: 'https://archive.org/details/cu31924032520243',
		license: 'Public domain (1895)',
		ref: {
			type: 'book',
			author: 'Shaw, W. A.',
			date: '1895',
			title: 'The History of Currency, 1252 to 1894',
			detail: 'Appendix III, p. 321',
			publisher: 'Wilsons & Milne, London',
			url: 'https://archive.org/details/cu31924032520243'
		}
	},
	'prinsep-1834': {
		id: 'prinsep-1834',
		name: 'Prinsep, Useful Tables (1834): the Mughal emperors’ rupees by assay, pp. 17–18',
		url: 'https://archive.org/details/usefultablesfor00pringoog',
		license: 'Public domain (1834)',
		ref: {
			type: 'book',
			author: 'Prinsep, J.',
			date: '1834',
			title:
				'Useful Tables, Forming an Appendix to the Journal of the Asiatic Society, part 1: Coins, Weights, and Measures of British India',
			detail: 'pp. 17–18',
			publisher: 'Baptist Mission Press, Calcutta',
			url: 'https://archive.org/details/usefultablesfor00pringoog'
		}
	},
	'thurston-1890': {
		id: 'thurston-1890',
		name: 'Thurston, History of the Coinage of the Territories of the East India Company (1890): the Bombay and Madras rupees, pp. 43, 45',
		url: 'https://archive.org/details/india.history.resource.89602',
		license: 'Public domain (1890)',
		ref: {
			type: 'book',
			author: 'Thurston, E.',
			date: '1890',
			title:
				'History of the Coinage of the Territories of the East India Company in the Indian Peninsula',
			detail: 'pp. 43, 45, 66',
			publisher: 'Government Press, Madras',
			url: 'https://archive.org/details/india.history.resource.89602'
		}
	},
	'haider-2024': {
		id: 'haider-2024',
		name: 'Haider, “Money and the Monetary Economy in the Ā’īn-i Akbarī” (2024): the rupee’s weight, p. 56, and ten assays, table 5 p. 50',
		url: 'https://tufs.repo.nii.ac.jp/record/2000323/files/jaas-supp003003.pdf',
		license: 'CC BY 4.0',
		ref: {
			type: 'book',
			author: 'Haider, N.',
			date: '2024',
			title: 'Money and the monetary economy in the Ā’īn-i Akbarī of Abū al-Fażl',
			detail: 'Table 5, p. 50; p. 56',
			container: 'Journal of Asian and African Studies, Supplement 3',
			url: 'https://tufs.repo.nii.ac.jp/record/2000323/files/jaas-supp003003.pdf'
		}
	},
	'michaely-fx': {
		id: 'michaely-fx',
		name: 'Michaely, Israel’s Foreign Exchange Rate System (Falk Institute, 1971), table 4-3, with the UN Statistical Yearbook 1955, table 146',
		url: 'https://en.falk.huji.ac.il/sites/default/files/falk/files/foratesystem.pdf',
		license: 'Falk Institute publication; figures cited with attribution',
		ref: {
			type: 'book',
			author: 'Michaely, M.',
			date: '1971',
			title: 'Israel’s foreign exchange rate system',
			detail: 'Table 4-3, p. 90',
			container: 'Maurice Falk Institute for Economic Research in Israel',
			url: 'https://en.falk.huji.ac.il/sites/default/files/falk/files/foratesystem.pdf'
		}
	},
	'lin-2013': {
		id: 'lin-2013',
		name: 'Lin (2013), appendix table 5: Taiwan’s money and exchange rates, 1942–1953',
		url: 'https://tdr.lib.ntu.edu.tw/bitstream/123456789/6211/1/ntu-102-1.pdf',
		license: 'Doctoral thesis; figures cited with attribution',
		ref: {
			type: 'report',
			author: 'Lin Zi-Xin (林子新)',
			date: '2013',
			title:
				'Encompassing villages with cities: China’s nation-state revolution and Taiwan’s urban-rural reverse (1945–1953)',
			detail:
				'Doctoral thesis; appendix table 5 (臺幣戰後的通貨發行、物價指數、與臺幣匯率), pp. 250–258',
			publisher: 'National Taiwan University',
			url: 'https://tdr.lib.ntu.edu.tw/bitstream/123456789/6211/1/ntu-102-1.pdf'
		}
	},
	'zunino-2009': {
		id: 'zunino-2009',
		name: 'Zunino, Uruguay’s exchange policy, 1931–1959 (2009), chart 5, from García Repetto (2004)',
		url: 'https://www.audhe.org.uy/sextas_jornadas/Zunino_Racionalidad_Politica_Cambiaria_1931_1959.pdf',
		license:
			'A conference paper, open to read, with no licence stated; figures cited as facts, with short quotes',
		ref: {
			type: 'report',
			author: 'Zunino, G.',
			date: '2009',
			title: 'Racionalidad de la política cambiaria en el período 1931–1959',
			detail: 'Gráfico 5, p. 28, from García Repetto, U. (2004)',
			publisher: 'Instituto de Economía, Universidad de la República',
			container: 'Sextas Jornadas, Asociación Uruguaya de Historia Económica',
			url: 'https://www.audhe.org.uy/sextas_jornadas/Zunino_Racionalidad_Politica_Cambiaria_1931_1959.pdf'
		}
	},
	'un-syb-1955-fx': {
		id: 'un-syb-1955-fx',
		name: 'United Nations, Statistical Yearbook 1955, table 159 (exchange rates)',
		url: 'https://archive.org/details/united-nations-statistical-yearbook_1955',
		license: 'United Nations publication',
		ref: {
			type: 'book',
			author: 'United Nations',
			title: 'Statistical yearbook 1955',
			detail: '7th issue, table 159, pp. 461–464, from data supplied by the IMF',
			publisher: 'United Nations',
			url: 'https://archive.org/details/united-nations-statistical-yearbook_1955'
		}
	},
	'wb-as143a': {
		id: 'wb-as143a',
		name: 'World Bank, Current Economic Position and Prospects of Indonesia (1968), table 43',
		url: 'https://documents1.worldbank.org/curated/en/341901468266149276/pdf/multi0page.pdf',
		license: 'World Bank document, publicly disclosed; no licence stated',
		ref: {
			type: 'report',
			author: 'World Bank',
			date: '1968',
			title: 'Current Economic Position and Prospects of Indonesia',
			detail: 'report AS-143a, statistical appendix, table 43, from Bank Negara Indonesia Unit I',
			url: 'https://documents1.worldbank.org/curated/en/341901468266149276/pdf/multi0page.pdf'
		}
	},
	'pitt-1981': {
		id: 'pitt-1981',
		name: 'Pitt, Alternative trade strategies and employment in Indonesia (1981), table 5.10',
		url: 'https://www.nber.org/books-and-chapters/trade-and-employment-developing-countries-volume-1-individual-studies/alternative-trade-strategies-and-employment-indonesia',
		license:
			'In copyright (National Bureau of Economic Research), open to read; figures cited as facts, with short quotes',
		ref: {
			type: 'chapter',
			author: 'Pitt, M. M.',
			date: '1981',
			title: 'Alternative trade strategies and employment in Indonesia',
			detail: 'Table 5.10, p. 201, column 1',
			container: 'Trade and Employment in Developing Countries, Volume 1: Individual Studies',
			publisher: 'University of Chicago Press',
			url: 'https://www.nber.org/system/files/chapters/c8734/c8734.pdf'
		}
	},
	'pl-official-fx': {
		id: 'pl-official-fx',
		name: 'Poland’s official złoty rate, 1946–1950: Federal Reserve, Review of Foreign Developments no. 37 (1946), and Narodowy Bank Polski, Obserwator Finansowy (March 2022)',
		url: 'https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf',
		license:
			'US government work (Federal Reserve); NBP publication, figures cited with attribution',
		ref: {
			type: 'report',
			author: 'Board of Governors of the Federal Reserve System',
			date: '1946',
			title: 'Review of Foreign Developments no. 37',
			detail: 'pp. 15–16; with Obserwator Finansowy no. 4 (March 2022), p. 22',
			url: 'https://www.federalreserve.gov/pubs/rfd/1946/37/rfd37.pdf'
		}
	},
	'fed-bms-1941-1970': {
		id: 'fed-bms-1941-1970',
		name: 'Federal Reserve, Banking and Monetary Statistics 1941–1970 (published 1976), table 15.24',
		url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1941-1970-41',
		license: 'Public domain (US federal government work)',
		ref: {
			type: 'book',
			author: 'Board of Governors of the Federal Reserve System',
			date: '1976',
			title: 'Banking and monetary statistics, 1941–1970',
			detail: 'Table 15.24, pp. 1035–1046',
			container: 'FRASER, Federal Reserve Bank of St. Louis',
			url: 'https://fraser.stlouisfed.org/title/banking-monetary-statistics-1941-1970-41'
		}
	},
	'imf-par': {
		id: 'imf-par',
		name: 'IMF par values, Annual Reports 1949 (Appendix XVII) and 1950 (Appendix I)',
		url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1949.pdf',
		license: 'IMF terms: free non-commercial reuse with attribution',
		ref: {
			type: 'report',
			author: 'International Monetary Fund',
			date: '1949',
			title: 'Annual report of the Executive Directors for the fiscal year ended April 30, 1949',
			detail:
				'Appendix XVII, Schedule of par values as of July 1, 1949; with Annual Report 1950, Appendix I',
			url: 'https://www.imf.org/external/pubs/ft/ar/archive/pdf/ar1949.pdf'
		}
	},
	'clio-fx': {
		id: 'clio-fx',
		name: 'Clio Infra, Exchange Rates to US Dollar (Denzel; Schneider et al.; IMF IFS)',
		url: 'https://doi.org/10.34894/NBIFGP',
		license: 'CC0 1.0 (the copy used, of 2026-11-29; since 2026-12-14 the dataset is CC BY-SA 4.0)',
		ref: ds(
			{
				author: 'Bosch, R.',
				title: 'Exchange rates to US dollar',
				detail: 'Version 1',
				container: 'DataverseNL',
				publisher: 'International Institute of Social History',
				url: 'https://doi.org/10.34894/NBIFGP'
			},
			'2014'
		)
	},
	'clio-gbp': {
		id: 'clio-gbp',
		name: 'Clio Infra, Exchange Rates to UK Pound (Denzel; Schneider et al.)',
		url: 'https://doi.org/10.34894/5NLBWR',
		license: 'CC0 1.0 (version 3.1, the copy used; version 3.2 of 2026-12-14 is CC BY-SA 4.0)',
		ref: ds(
			{
				author: 'Bosch, R., & van den Bos, K.',
				title: 'Exchange rates to UK pound',
				detail: 'Version 3',
				container: 'DataverseNL',
				publisher: 'International Institute of Social History',
				url: 'https://doi.org/10.34894/5NLBWR'
			},
			'2014'
		)
	},
	'clio-cpi': {
		id: 'clio-cpi',
		name: 'Clio Infra, Inflation',
		url: 'https://doi.org/10.34894/MMUGQL',
		license: 'CC0 1.0 (the copy used, of 2026-11-29; since 2026-12-14 the dataset is CC BY-SA 4.0)',
		ref: ds(
			{
				author: 'de Zwart, P.',
				title: 'Inflation',
				detail: 'Version 1',
				container: 'DataverseNL',
				publisher: 'International Institute of Social History',
				url: 'https://doi.org/10.34894/MMUGQL'
			},
			'2011'
		)
	},
	'eurostat-ecu': {
		id: 'eurostat-ecu',
		name: 'Eurostat, ECU/EUR exchange rates (ert_bil_eur_a)',
		url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'Eurostat',
			title: 'Euro/ECU exchange rates: annual data',
			detail: 'ert_bil_eur_a',
			url: 'https://ec.europa.eu/eurostat/databrowser/view/ert_bil_eur_a/default/table'
		})
	},
	'eurostat-hicp': {
		id: 'eurostat-hicp',
		name: 'Eurostat, HICP annual average index (prc_hicp_aind)',
		url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table',
		license: 'CC BY 4.0',
		ref: ds({
			author: 'Eurostat',
			title: 'HICP: annual data (average index and rate of change)',
			detail: 'prc_hicp_aind',
			url: 'https://ec.europa.eu/eurostat/databrowser/view/prc_hicp_aind/default/table'
		})
	},
	'ea-synthetic': {
		id: 'ea-synthetic',
		name: 'Synthetic euro-area consumer price index, 1960–1989 (derived in this app)',
		// In-app anchor: the Sources panel entry explains how it is built and from what.
		url: '#source-ea-synthetic',
		license: 'Derived from World Bank data (CC BY 4.0)',
		ref: {
			type: 'dataset',
			title: 'Synthetic euro-area consumer price index, 1960–1989',
			detail: 'derived from World Bank FP.CPI.TOTL and NY.GDP.MKTP.CD',
			url: '#source-ea-synthetic'
		}
	},
	// R-139
	'peng-1994-huizi': {
		id: 'peng-1994-huizi',
		name: 'Peng, A Monetary History of China (1994), and von Glahn, Fountain of Fortune (1996): the Song huizi in copper cash',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Peng, X.',
			date: '1994',
			title: 'A Monetary History of China',
			detail: 'trans. E. H. Kaplan, pp. 371, 411 and 423–425; with von Glahn (1996), pp. 51 and 53',
			publisher: 'Center for East Asian Studies, Western Washington University',
			url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
		}
	},
	'peng-1994-baochao': {
		id: 'peng-1994-baochao',
		name: 'Peng, A Monetary History of China (1994), and von Glahn, Fountain of Fortune (1996): the Ming paper money in silver',
		url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Peng, X.',
			date: '1994',
			title: 'A Monetary History of China',
			detail:
				'trans. E. H. Kaplan, pp. 537, 574–578 (the price table, p. 578) and 597; with von Glahn (1996), pp. 72–82',
			publisher: 'Center for East Asian Studies, Western Washington University',
			url: 'https://mabel.wwu.edu/do/ce6ce747-4d23-49a1-9107-247e9cb0d703'
		}
	},
	// R-139
	'kelly-bremen': {
		id: 'kelly-bremen',
		name: 'Kelly, The Universal Cambist (1821), with Shaw (1895): the Bremen thaler as a fifth of the gold pistole',
		url: 'https://archive.org/details/b22012060_0001',
		license: 'Public domain (1821, 1895)',
		ref: {
			type: 'book',
			author: 'Kelly, P.',
			date: '1821',
			title: 'The Universal Cambist, and Commercial Instructor',
			detail: 'Vol. 1, pp. 48–49; with Shaw, W. A. (1895), The History of Currency, p. 388',
			publisher: 'London',
			url: 'https://archive.org/details/b22012060_0001'
		}
	},
	'reichsgoldmuenzen-1871': {
		id: 'reichsgoldmuenzen-1871',
		name: 'German Empire, Gesetz betreffend die Ausprägung von Reichsgoldmünzen (4 December 1871), § 8: the old currencies in gold marks',
		url: 'https://de.wikisource.org/wiki/Gesetz,_betreffend_die_Ausprägung_von_Reichsgoldmünzen',
		license: 'Public domain (statute)',
		ref: {
			type: 'legislation',
			title: 'Gesetz, betreffend die Ausprägung von Reichsgoldmünzen',
			date: '1871',
			legal: 'Reichs-Gesetzblatt 1871, Nr. 47, pp. 404–406, §§ 1 and 8',
			url: 'https://de.wikisource.org/wiki/Gesetz,_betreffend_die_Ausprägung_von_Reichsgoldmünzen'
		}
	},
	'kelly-geneva': {
		id: 'kelly-geneva',
		name: 'Kelly, The Universal Cambist (1821): the Genevan florin by the silver of the écu of 10½ florins',
		url: 'https://archive.org/details/b22012060_0001',
		license: 'Public domain (1821)',
		ref: {
			type: 'book',
			author: 'Kelly, P.',
			date: '1821',
			title: 'The Universal Cambist, and Commercial Instructor',
			detail: 'Vol. 1, pp. 152–153',
			publisher: 'London',
			url: 'https://archive.org/details/b22012060_0001'
		}
	},
	'liganda-geneva': {
		id: 'liganda-geneva',
		name: 'Liganda, Monetary History: Geneva, the florin of 1816–1838 and the franc of 1839',
		url: 'https://liganda.ch/ligmohi/CHGE_ccyunit.html',
		license: 'Copyright; figures cited as facts, with short quotes',
		ref: {
			type: 'webpage',
			title: 'Monetary History: Swiss Cantons (Geneva)',
			container: 'Liganda',
			url: 'https://liganda.ch/ligmohi/CHGE_ccyunit.html',
			retrieved: '2026-12-20'
		}
	},
	// R-139
	'yule-crawfurd-kyat': {
		id: 'yule-crawfurd-kyat',
		name: 'Yule, Mission to the Court of Ava in 1855 (1858), and Crawfurd, Embassy to the Court of Ava in 1827 (1829): the kyat of silver',
		url: 'https://archive.org/details/narrativeofmissi00yulerich',
		license: 'Public domain (1858, 1829)',
		ref: {
			type: 'book',
			author: 'Yule, H.',
			date: '1858',
			title:
				'A Narrative of the Mission sent by the Governor-General of India to the Court of Ava in 1855',
			detail:
				'pp. 21, 144, 258–261; with Crawfurd, J. (1829), Journal of an Embassy to the Court of Ava, pp. 91, 433',
			publisher: 'London: Smith, Elder',
			url: 'https://archive.org/details/narrativeofmissi00yulerich',
			retrieved: '2026-12-20'
		}
	},
	// R-139
	'galiani-naples': {
		id: 'galiani-naples',
		name: 'Galiani, Della moneta (2nd ed., 1780; ed. Nicolini, 1915): the carlino’s weight, 1442–1733',
		url: 'https://archive.org/details/dellamoneta00galiuoft',
		license: 'Public domain (Galiani died in 1787; the 1915 edition’s notes quoted are his)',
		ref: {
			type: 'book',
			author: 'Galiani, F.',
			date: '1915',
			title: 'Della moneta',
			detail: 'ed. F. Nicolini; notes added to the second edition, pp. 324, 326, 329, 333–334',
			publisher: 'Bari: Laterza',
			url: 'https://archive.org/details/dellamoneta00galiuoft',
			retrieved: '2026-12-20'
		}
	},
	// R-139
	'bianchini-sicilia-1841-v1': {
		id: 'bianchini-sicilia-1841-v1',
		name: 'Bianchini, Della storia economico-civile di Sicilia, vol. 1 (1841): the Sicilian tarì, 1531–1734',
		url: 'https://archive.org/details/bub_gb_OtUTwxJCsS4C',
		license: 'Public domain (1841)',
		ref: {
			type: 'book',
			author: 'Bianchini, L.',
			date: '1841',
			title: 'Della storia economico-civile di Sicilia (Vol. 1)',
			detail: 'Part 4, chapter 1, pp. 333–339',
			publisher: 'Palermo: Francesco Lao',
			url: 'https://archive.org/details/bub_gb_OtUTwxJCsS4C',
			retrieved: '2026-12-20'
		}
	},
	// R-139
	'edvinsson-2010-a31': {
		id: 'edvinsson-2010-a31',
		name: 'Edvinsson, Franzén and Söderberg, Swedish payment systems 995–1534 (Sveriges Riksbank, 2010): the mark penningar in silver, 1277–1533',
		url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/3.pdf',
		license: 'Facts from a published book (Sveriges Riksbank’s copy)',
		ref: {
			type: 'report',
			author: 'Edvinsson, R., Franzén, B., & Söderberg, J.',
			date: '2010',
			title: 'Swedish payment systems 995–1534',
			container:
				'Exchange rates, prices, and wages, 1277–2008 (Historical Monetary and Financial Statistics for Sweden I)',
			detail: 'Table A3.1, pp. 106–113',
			publisher: 'Sveriges Riksbank',
			url: 'https://www.riksbank.se/globalassets/media/forskning/monetar-statistik/volym1/3.pdf',
			retrieved: '2026-12-20'
		}
	},
	'henriques-portuguese-libra': {
		id: 'henriques-portuguese-libra',
		name: 'Henriques, State Finance, War and Redistribution in Portugal, 1249–1527 (thesis, York, 2008): the silver in the libra, after Gomes Marques',
		url: 'https://etheses.whiterose.ac.uk/14207/',
		license: 'Copyright (open-access thesis); figures cited as facts, with short quotes',
		ref: {
			type: 'book',
			author: 'Henriques, A. M. B. de M. de C.',
			date: '2008',
			title: 'State Finance, War and Redistribution in Portugal, 1249–1527',
			detail:
				'Doctoral thesis, University of York; Fig. 2 (p. 53), Fig. 5 (p. 72), p. 161 n. 39, p. 186 n. 14',
			publisher: 'University of York',
			url: 'https://etheses.whiterose.ac.uk/14207/',
			retrieved: '2026-12-20'
		}
	},
	// R-139
	'cilicia-tram': {
		id: 'cilicia-tram',
		name: 'Armenian Numismatic Journal (Metcalf 1978; Saryan 1994; Nercessian 1994) and Pegolotti (ed. Evans, 1936): the silver of Cilician Armenia’s tram',
		url: 'https://archive.org/details/ANJ1994v20',
		license:
			'Copyright; figures cited as facts, with short quotes. Pegolotti’s text is medieval; Evans’s edition (1936) is quoted briefly.',
		ref: {
			type: 'article',
			author: 'Saryan, L. A.',
			date: '1994',
			title: 'A Silver Coin Hoard of Levon III and Oshin',
			container: 'Armenian Numismatic Journal, 20',
			detail:
				'p. 31; with Saryan and Dragen (same volume), p. 46; Nercessian (same volume), p. 60; Metcalf, ANJ Ser. I vol. 4 (1978), pp. 57–66; and Pegolotti, La pratica della mercatura, ed. A. Evans (1936), pp. 30, 59–60',
			url: 'https://archive.org/details/ANJ1994v20',
			retrieved: '2026-12-20'
		}
	},
	'trebizond-asper': {
		id: 'trebizond-asper',
		name: 'Grierson, Dumbarton Oaks Catalogue 5 (1999), Wroth (1911), Morrisson and Cheynet (2002) and Pegolotti (ed. Evans, 1936): the asper of Trebizond',
		url: 'https://archive.org/details/docoins-5',
		license:
			'Grierson: CC BY-NC-ND 4.0 (Internet Archive); Wroth: public domain (1911); others quoted briefly',
		ref: {
			type: 'book',
			author: 'Grierson, P.',
			date: '1999',
			title:
				'Catalogue of the Byzantine Coins in the Dumbarton Oaks Collection and in the Whittemore Collection, vol. 5',
			detail:
				'pp. 11, 34, 37–38, 43; with Wroth, BMC Vandals … Trebizond (1911), pp. lxxxiii–lxxxvi; Morrisson and Cheynet (2002), table 1; Pegolotti, ed. Evans (1936), pp. 25, 27, 30–31',
			publisher: 'Dumbarton Oaks',
			url: 'https://archive.org/details/docoins-5',
			retrieved: '2026-12-20'
		}
	},
	'bengal-tanka': {
		id: 'bengal-tanka',
		name: 'Thomas, The Initial Coinage of Bengal (1866), and Wright, Catalogue of the Coins in the Indian Museum, Calcutta, vol. 2 (1907): the Bengal tanka’s weight and assays',
		url: 'https://archive.org/details/initialcoinageb00thomgoog',
		license: 'Public domain (1866, 1907)',
		ref: {
			type: 'book',
			author: 'Thomas, E.',
			date: '1866',
			title: 'The Initial Coinage of Bengal',
			detail:
				'pp. 12–13 (the hoard’s weights and assays); with Wright, Catalogue of the Coins in the Indian Museum, Calcutta, vol. 2 (1907), introduction to Bengal',
			publisher: 'Asiatic Society of Bengal',
			url: 'https://archive.org/details/initialcoinageb00thomgoog',
			retrieved: '2026-12-20'
		}
	}
};

// ── World Bank ────────────────────────────────────────────────────────────────

type WbRow = { country: { id: string }; date: string; value: number | null };

export async function worldBank(indicator: string): Promise<Obs[]> {
	const [, rows] = await cachedJson<[unknown, WbRow[]]>(
		`wb-${indicator}.json`,
		`https://api.worldbank.org/v2/country/all/indicator/${indicator}?format=json&per_page=30000&date=1960:2030`
	);
	return rows
		.filter((r) => r.value !== null && r.value > 0)
		.map((r) => ({ area: r.country.id, year: Number(r.date), value: r.value! }));
}

// ── BIS ───────────────────────────────────────────────────────────────────────

export async function bisFx(): Promise<Obs[]> {
	const rows = await cachedCsv(
		'bis-xru.csv',
		'https://stats.bis.org/api/v1/data/WS_XRU/A....?format=csv',
		['COLLECTION', 'REF_AREA', 'CURRENCY', 'TIME_PERIOD', 'OBS_VALUE']
	);
	return rows
		.filter((r) => r.COLLECTION === 'A' && r.OBS_VALUE && r.OBS_VALUE !== 'NaN')
		.map((r) => ({
			area: r.REF_AREA,
			year: Number(r.TIME_PERIOD),
			value: Number(r.OBS_VALUE),
			unit: r.CURRENCY
		}))
		.filter((o) => o.value > 0);
}

/** Significant digits as printed ("5E-07" has one, "0.0001287" four). */
const printedDigits = (s: string) =>
	s
		.replace(/[eE].*$/, '')
		.replace('.', '')
		.replace(/^0+/, '')
		.replace(/0+$/, '').length;

/**
 * BIS's index levels (unit 628, 2010 = 100) are printed to few digits where they are tiny: Chile's
 * are 5E-07 for 1928–1932 and 6E-07 for 1933–1935, so a level can be 20% out. Its yearly rates
 * (unit 771) are printed in full. So before the last year whose level has fewer than four digits,
 * levels are rebuilt from the rates, chained back from the first year printed in full (R-102);
 * where a rate is missing, the printed level stays.
 */
export async function bisCpi(): Promise<Obs[]> {
	const rows = (
		await cachedCsv('bis-cpi.csv', 'https://stats.bis.org/api/v1/data/WS_LONG_CPI/A..?format=csv', [
			'REF_AREA',
			'UNIT_MEASURE',
			'TIME_PERIOD',
			'OBS_VALUE'
		])
	).filter((r) => r.OBS_VALUE && r.OBS_VALUE !== 'NaN');
	const rates = new Map<string, Map<number, number>>();
	for (const r of rows.filter((r) => r.UNIT_MEASURE === '771')) {
		const m = rates.get(r.REF_AREA) ?? new Map<number, number>();
		m.set(Number(r.TIME_PERIOD), Number(r.OBS_VALUE));
		rates.set(r.REF_AREA, m);
	}
	const levels = rows
		.filter((r) => r.UNIT_MEASURE === '628')
		.map((r) => ({
			area: r.REF_AREA,
			year: Number(r.TIME_PERIOD),
			value: Number(r.OBS_VALUE),
			digits: printedDigits(r.OBS_VALUE)
		}))
		.filter((o) => o.value > 0);
	const byArea = new Map<string, typeof levels>();
	for (const o of levels) byArea.set(o.area, [...(byArea.get(o.area) ?? []), o]);
	const out: Obs[] = [];
	for (const [area, obs] of byArea) {
		obs.sort((a, b) => a.year - b.year);
		// The base year (2010 = 100) is exact however it is printed.
		const coarse = obs.filter((o) => o.digits < 4 && o.year !== 2010).map((o) => o.year);
		const from = coarse.length ? Math.max(...coarse) + 1 : undefined;
		const value = new Map(obs.map((o) => [o.year, o.value]));
		const r = rates.get(area);
		if (from !== undefined && r && value.has(from))
			for (let y = from; value.has(y - 1) && r.has(y); y--)
				value.set(y - 1, value.get(y)! / (1 + r.get(y)! / 100));
		for (const o of obs) out.push({ area, year: o.year, value: value.get(o.year)! });
	}
	return out;
}

// ── IMF ───────────────────────────────────────────────────────────────────────

/** ISO 3166 alpha-3 → alpha-2, from CLDR. */
function alpha3Index(): Map<string, string> {
	const require = createRequire(import.meta.url);
	const m = require('cldr-core/supplemental/codeMappings.json').supplemental.codeMappings as Record<
		string,
		{ _alpha3?: string }
	>;
	return new Map(
		Object.entries(m)
			.filter(([k, v]) => /^[A-Z]{2}$/.test(k) && v._alpha3)
			.map(([k, v]) => [v._alpha3!, k])
	);
}

/**
 * National currency per US dollar, annual average, 1948–1962. IFS's annual series cover about
 * 160 economies from 1950 (versus ~25 in Clio Infra), filling the post-war gap.
 */
export async function imfFx(): Promise<Obs[]> {
	const rows = await cachedCsv(
		'imf-er-1948-1962.csv',
		'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,ER/.XDC_USD.PA_RT.A?startPeriod=1948&endPeriod=1962',
		['COUNTRY', 'TIME_PERIOD', 'OBS_VALUE'],
		{ accept: 'application/vnd.sdmx.data+csv;version=1.0.0' }
	);
	const a2 = alpha3Index();
	return rows
		.map((r) => ({
			area: a2.get(r.COUNTRY) ?? r.COUNTRY,
			year: Number(r.TIME_PERIOD),
			value: Number(r.OBS_VALUE)
		}))
		.filter((o) => o.value > 0 && /^[A-Z]{2}$/.test(o.area));
}

/** One month's value (`month` as a `monthNumber`). */
export interface MonthObs {
	area: string;
	month: number;
	value: number;
	/** Reporting currency where the source states it (BIS). */
	unit?: string;
}

/** "1989-07" (BIS) or "1989-M07" (IMF). */
const readMonth = (s: string) => {
	const m = /^(\d{4})-M?(\d{2})$/.exec(s);
	return m ? monthNumber(Number(m[1]), Number(m[2])) : NaN;
};

const monthRows = <R extends { TIME_PERIOD: string; OBS_VALUE: string; CURRENCY?: string }>(
	rows: readonly R[],
	area: (r: R) => string
): MonthObs[] =>
	rows
		.map((r) => ({
			area: area(r),
			month: readMonth(r.TIME_PERIOD),
			value: Number(r.OBS_VALUE || NaN),
			...(r.CURRENCY ? { unit: r.CURRENCY } : {})
		}))
		.filter((o) => o.value > 0 && Number.isFinite(o.month) && /^[A-Z]{2}$/.test(o.area));

/** Monthly consumer prices (BIS): the series behind the yearly ones, for about 60 economies. */
export async function bisCpiMonthly(): Promise<MonthObs[]> {
	const rows = await cachedCsv(
		'bis-cpi-monthly.csv',
		'https://stats.bis.org/api/v1/data/WS_LONG_CPI/M..?format=csv',
		['REF_AREA', 'UNIT_MEASURE', 'TIME_PERIOD', 'OBS_VALUE']
	);
	return monthRows(
		rows.filter((r) => r.UNIT_MEASURE === '628'),
		(r) => r.REF_AREA
	);
}

/** Monthly average exchange rates (BIS). */
export async function bisFxMonthly(): Promise<MonthObs[]> {
	const rows = await cachedCsv(
		'bis-xru-monthly.csv',
		'https://stats.bis.org/api/v1/data/WS_XRU/M...A?format=csv',
		['REF_AREA', 'CURRENCY', 'TIME_PERIOD', 'OBS_VALUE']
	);
	return monthRows(rows, (r) => r.REF_AREA);
}

/**
 * Monthly consumer prices (IMF), for about 185 economies. SRP_IX is the IMF's long series, joined
 * across base years; IX, the latest official index, starts later.
 */
export async function imfCpiMonthly(): Promise<MonthObs[]> {
	const a2 = alpha3Index();
	const rows = await cachedCsv(
		'imf-cpi-monthly.csv',
		'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,CPI/.CPI._T.SRP_IX.M?detail=dataonly',
		['COUNTRY', 'TIME_PERIOD', 'OBS_VALUE'],
		{ accept: 'application/vnd.sdmx.data+csv;version=1.0.0' }
	);
	return monthRows(rows, (r) => a2.get(r.COUNTRY) ?? r.COUNTRY);
}

/** Monthly average exchange rates (IMF), national currency per US dollar. */
export async function imfFxMonthly(): Promise<MonthObs[]> {
	const a2 = alpha3Index();
	const rows = await cachedCsv(
		'imf-er-monthly.csv',
		'https://api.imf.org/external/sdmx/2.1/data/IMF.STA,ER/.XDC_USD.PA_RT.M?detail=dataonly',
		['COUNTRY', 'TIME_PERIOD', 'OBS_VALUE'],
		{ accept: 'application/vnd.sdmx.data+csv;version=1.0.0' }
	);
	return monthRows(rows, (r) => a2.get(r.COUNTRY) ?? r.COUNTRY);
}

/**
 * Consumer price index, annual average, from the World Economic Outlook: only the years up to
 * each country's last actual (not projected) year. Used to fill gaps inside other series.
 */
/** The last calendar year over when the WEO was published (October 2026): later ones are forecasts in part. */
const WEO_LAST_FULL_YEAR = 2025;

/**
 * The last calendar year the WEO has actual figures for. "FY2025/26" stands for its second year, unless the dataset's
 * note maps fiscal years to the first ("FY(t/t+1) = CY(t)").
 */
export function weoLastYear(label: string, notes: string): { year: number; fiscal: boolean } {
	const m = /^FY(\d{4})\/\d{2}$/.exec(label);
	if (!m) return { year: Number(label), fiscal: false };
	const first = /[FS]Y\(t\/t\+1\)\s*=\s*CY\(t\)/.test(notes);
	return { year: Math.min(Number(m[1]) + (first ? 0 : 1), WEO_LAST_FULL_YEAR), fiscal: true };
}

export async function imfWeoCpi(): Promise<(Obs & { fiscal: boolean })[]> {
	const rows = await cachedCsv(
		'imf-weo-pcpi.csv',
		'https://api.imf.org/external/sdmx/2.1/data/IMF.RES,WEO/.PCPI.A?startPeriod=1980',
		['COUNTRY', 'LATEST_ACTUAL_ANNUAL_DATA', 'METHODOLOGY_NOTES', 'TIME_PERIOD', 'OBS_VALUE'],
		{ accept: 'application/vnd.sdmx.data+csv;version=1.0.0' }
	);
	const a2 = alpha3Index();
	return rows
		.map((r) => ({
			r,
			last: weoLastYear(r.LATEST_ACTUAL_ANNUAL_DATA, r.METHODOLOGY_NOTES)
		}))
		.filter(({ r, last }) => Number(r.TIME_PERIOD) <= last.year)
		.map(({ r, last }) => ({
			area: a2.get(r.COUNTRY) ?? r.COUNTRY,
			year: Number(r.TIME_PERIOD),
			value: Number(r.OBS_VALUE),
			fiscal: last.fiscal
		}))
		.filter((o) => o.value > 0 && /^[A-Z]{2}$/.test(o.area));
}

// ── Clio Infra ────────────────────────────────────────────────────────────────

/** English country name → ISO 3166 alpha-2, from ICU, plus Clio's own spellings. */
function countryNameIndex(): Map<string, string> {
	const names = new Intl.DisplayNames(['en'], { type: 'region' });
	const map = new Map<string, string>();
	const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	for (const a of A)
		for (const b of A) {
			const code = a + b;
			try {
				// Skip deprecated aliases (ICU names FX "France" and DD "Germany").
				if (Intl.getCanonicalLocales(`und-${code}`)[0] !== `und-${code}`) continue;
				const n = names.of(code);
				if (n && n !== code) map.set(n.toLowerCase(), code);
			} catch {
				/* not a region */
			}
		}
	const extra: Record<string, string> = {
		'united states': 'US',
		'united kingdom': 'GB',
		russia: 'RU',
		'russian federation': 'RU',
		'south korea': 'KR',
		'korea, republic of': 'KR',
		'north korea': 'KP',
		'czech republic': 'CZ',
		'slovak republic': 'SK',
		'ivory coast': 'CI',
		"cote d'ivoire": 'CI',
		'congo, democratic republic of the': 'CD',
		'congo, democratic republic of': 'CD',
		'democratic republic of the congo': 'CD',
		'congo, republic of': 'CG',
		'republic of the congo': 'CG',
		congo: 'CG',
		burma: 'MM',
		myanmar: 'MM',
		'cape verde': 'CV',
		macedonia: 'MK',
		swaziland: 'SZ',
		iran: 'IR',
		syria: 'SY',
		laos: 'LA',
		vietnam: 'VN',
		taiwan: 'TW',
		bolivia: 'BO',
		venezuela: 'VE',
		tanzania: 'TZ',
		moldova: 'MD',
		'east timor': 'TL',
		'timor-leste': 'TL',
		'the gambia': 'GM',
		gambia: 'GM',
		bahamas: 'BS',
		'hong kong': 'HK',
		'brunei darussalam': 'BN',
		brunei: 'BN',
		turkey: 'TR',
		türkiye: 'TR'
	};
	for (const [k, v] of Object.entries(extra)) map.set(k, v);
	return map;
}

type ClioSheet = ReadonlyMap<string, ReadonlyMap<number, number>>;
const clioSheets = new Map<string, Promise<ClioSheet>>();
/** A Clio Infra sheet by area and year, read once: several steps use the same one. */
function clioSheet(file: string, url: string): Promise<ClioSheet> {
	let sheet = clioSheets.get(file);
	if (!sheet) clioSheets.set(file, (sheet = readClioSheet(file, url)));
	return sheet;
}

async function readClioSheet(file: string, url: string): Promise<ClioSheet> {
	const rows = (await cachedSheets(file, url, 1))[0]!;
	const headerIdx = rows.findIndex((r) => Object.values(r).some((v) => /^1900(\.0)?$/.test(v)));
	const header = rows[headerIdx]!;
	const yearCols = Object.entries(header)
		.filter(([, v]) => /^\d{4}(\.0)?$/.test(v))
		.map(([col, v]) => [col, Math.round(Number(v))] as const);
	const nameCol = Object.entries(header).find(([, v]) => /country name/i.test(v))?.[0] ?? 'D';
	const index = countryNameIndex();
	const out = new Map<string, Map<number, number>>();
	const unmatched = new Set<string>();
	for (const row of rows.slice(headerIdx + 1)) {
		const name = row[nameCol]?.trim();
		if (!name) continue;
		const iso = index.get(name.toLowerCase());
		if (!iso) {
			unmatched.add(name);
			continue;
		}
		const series = out.get(iso) ?? new Map<number, number>();
		for (const [col, year] of yearCols) {
			const v = row[col];
			// Historical-border rows overlap; keep the first value seen for a year.
			if (v !== undefined && v !== '' && !series.has(year)) {
				const n = Number(v);
				if (Number.isFinite(n)) series.set(year, n);
			}
		}
		out.set(iso, series);
	}
	if (unmatched.size)
		console.log(
			`  Clio: ${unmatched.size} names unmatched (e.g. ${[...unmatched].slice(0, 5).join(', ')})`
		);
	return out;
}

const dataverseFile = (id: number) => `https://dataverse.nl/api/access/datafile/${id}`;

export async function clioFx(): Promise<Obs[]> {
	const m = await clioSheet('clio-fx-usd.xlsx', dataverseFile(575908));
	return [...m].flatMap(([area, s]) =>
		[...s].filter(([, v]) => v > 0).map(([year, value]) => ({ area, year, value }))
	);
}

/** Units per pound sterling, as published: which years are usable, and in what unit, is in CLIO_POUND. */
export async function clioPoundFx(): Promise<ClioSheet> {
	return clioSheet('clio-fx-gbp.xlsx', dataverseFile(575905));
}

/** Annual inflation rates in percent. */
export async function clioInflation(): Promise<Obs[]> {
	const m = await clioSheet('clio-inflation.xlsx', dataverseFile(575954));
	return [...m].flatMap(([area, s]) => [...s].map(([year, value]) => ({ area, year, value })));
}

// ── Eurostat (JSON-stat 2.0) ──────────────────────────────────────────────────

interface JsonStat {
	id: string[];
	size: number[];
	value: Record<string, number>;
	dimension: Record<string, { category: { index: Record<string, number> } }>;
}

function jsonStatSeries(d: JsonStat, fixed: Record<string, string>): Map<number, number> {
	// Row-major index over all dimensions; `fixed` picks one category per non-time dimension.
	const out = new Map<number, number>();
	const timeIdx = d.dimension.time!.category.index;
	for (const [year, t] of Object.entries(timeIdx)) {
		let flat = 0;
		for (let i = 0; i < d.id.length; i++) {
			const dim = d.id[i]!;
			const pos = dim === 'time' ? t : (d.dimension[dim]!.category.index[fixed[dim] ?? ''] ?? 0);
			flat = flat * d.size[i]! + pos;
		}
		const v = d.value[String(flat)];
		if (v !== undefined) out.set(Number(year), v);
	}
	return out;
}

const EUROSTAT = 'https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data';

/** ECU (EUA before 1979) / EUR per 1 USD. */
export async function eurostatEcu(): Promise<Obs[]> {
	const d = await cachedJson<JsonStat>(
		'eurostat-ecu-usd.json',
		`${EUROSTAT}/ert_bil_eur_a?format=JSON&currency=USD&statinfo=AVG&lang=en`
	);
	return [...jsonStatSeries(d, { currency: 'USD', statinfo: 'AVG' })].map(([year, usdPer]) => ({
		area: 'EA',
		year,
		value: 1 / usdPer
	}));
}

export async function eurostatHicp(): Promise<Obs[]> {
	const d = await cachedJson<JsonStat>(
		'eurostat-hicp-ea.json',
		`${EUROSTAT}/prc_hicp_aind?format=JSON&geo=EA&coicop=CP00&unit=INX_A_AVG&lang=en`
	);
	return [...jsonStatSeries(d, { geo: 'EA', coicop: 'CP00', unit: 'INX_A_AVG' })].map(
		([year, value]) => ({ area: 'EA', year, value })
	);
}
