/**
 * Currency events of the Asian and African currencies that ended in 1800 or later, research task R-126.
 * Most were colonial or occupation currencies, so most events are their pegs, set when they were
 * introduced or by a later law. From the IMF's annual reports and its reports on exchange arrangements
 * (tier A); Kurt Schuler's tables of modern monetary history, which date each country's exchange-rate
 * arrangements and cite the laws, Chalmers (1893) and other histories (tier B); Wikipedia last. A crawl,
 * a run of rates that followed the market and the IMF's changes of label are not events. Same shape as
 * currency-events-official.ts. Currencies left without one, and why, are in the task's report.
 */
import { book, doc, wiki, type Citation } from './cite.js';
import {
	RUPIAH_COMMERCE_1963,
	RUPIAH_COMMERCE_1964,
	RUPIAH_DECREE_1963,
	RUPIAH_DECREE_1964,
	RUPIAH_DECREE_1965
} from './sources/midcentury-fx.js';
import type { OfficialEvent } from './currency-events-official.js';

const b = (id: Parameters<typeof book>[0], page: number, ...quote: string[]) =>
	book(id, page, quote);
const w = (article: string, ...quote: string[]) => wiki(article, quote);
const africa = (...quote: string[]) => doc('schuler-africa-2005', quote);
const asia = (...quote: string[]) => doc('schuler-asia-2005', quote);

type Event = OfficialEvent['event'];
type Rate = [rate: number, against: string];

/** An event whose record is its currency and date. */
const on = (
	currency: string,
	date: string,
	kind: NonNullable<Event['kind']>,
	tier: Event['tier'],
	rate: Rate | undefined,
	text: string,
	...cites: Citation[]
): OfficialEvent => ({
	record: `R126-${currency}-${date}-${kind}`,
	event: { currency, date, kind, tier, ...(rate && { rate: rate[0], against: rate[1] }), text },
	cites
});

/** The sterling colonies' first par values and their devaluation with sterling, in the IMF's schedules. */
const FIRST_PAR = 'First par value agreed with the IMF';
const WITH_STERLING = 'Devalued with sterling, by 30.5% against the US dollar.';
const DEVALUED_1949 = b(
	'imf-ar-1950',
	31,
	'This agreement covered an equivalent devaluation of the currencies of the non-metropolitan territories'
);

const AFRICA: OfficialEvent[] = [
	// Angola
	on(
		'X-AOM',
		'1861',
		'devaluation',
		'B',
		undefined,
		'The old paper reals were called in at 62.5% of their face value, and the real was put at par with Portugal’s.',
		africa(
			'Old real notes were declared to be worth 62.5% of their face value against the Portuguese real.'
		)
	),
	on(
		'X-AOP',
		'1914-01-01',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo. From about 1922 it passed below par.',
		africa('1 January 1914 -31 December? 1921 pegged; 1 local escudo = 1 Portuguese escudo')
	),
	on(
		'X-AOG',
		'1928-08-01',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo.',
		africa('1 August 1928 -30 December 1958 pegged; 1 Angolan angolar = 1 Portuguese escudo')
	),
	on(
		'X-AOE',
		'1958-12-31',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo.',
		africa('31 December 1958 -May 1976 pegged; 1 Angolan escudo = 1 Portuguese escudo')
	),
	on(
		'X-AOE',
		'1976',
		'peg',
		'A',
		[29.918, 'USD'],
		'Pegged to the US dollar at 29.918 in May, in place of the Portuguese escudo, after independence.',
		b(
			'imf-areaer-1990',
			10,
			'Since May 1976, the kwanza has been pegged to the U.S. doUar at Kz 29.918 = US$1.'
		),
		africa('Switched from the Portuguese escudo to the US dollar as the anchor currency')
	),
	on(
		'AOK',
		'1977-01-08',
		'peg',
		'A',
		[29.918, 'USD'],
		'Introduced at the escudo’s peg of 29.918 to the US dollar, which the kwanza kept to its end.',
		b(
			'imf-areaer-1990',
			10,
			'Since May 1976, the kwanza has been pegged to the U.S. doUar at Kz 29.918 = US$1.'
		),
		b('bundesbank-metadata', 8, '8 January 1977 - 24 April 1994: Pegged to the US dollar')
	),
	// The other Portuguese colonies
	on(
		'X-CVR',
		'1853-10-19',
		'peg',
		'B',
		[1, 'X-PTR'],
		'A decree gave coins the same values in Cape Verde as in Portugal, so the real was at par with Portugal’s.',
		africa(
			'The decree of 1853 established the same ratings for coins in Cape Verde as in Portugal.'
		)
	),
	on(
		'X-GWR',
		'1853-10-19',
		'peg',
		'B',
		[1, 'X-PTR'],
		'A decree brought in Portugal’s values for coins, so the real was at par with Portugal’s.',
		africa(
			'Portugal, decree of 19 October 1853',
			'The decree introduced Portuguese currency ratings.'
		)
	),
	on(
		'X-MZR',
		'1854',
		'peg',
		'B',
		[1, 'X-PTR'],
		'A decree of 1852, in force from 1854, gave coins the same values in Mozambique as in Portugal, so the real was at par with Portugal’s.',
		africa(
			'26 May 1854 -28 February 1909 pegged; 1 local real = 1 Portuguese real',
			'The 1852 decree established the same ratings for coins in Mozambique as in Portugal.'
		),
		doc('liganda-mozambique', [
			'29.12.1852 Portuguese ordinance on the introduction of Portuguese coins for circulation at the same rate as in Portugal; effective 26.04.1854'
		])
	),
	on(
		'X-STR',
		'1859-10-25',
		'peg',
		'B',
		[1, 'X-PTR'],
		'A decree brought in Portugal’s values for coins, so the real was at par with Portugal’s.',
		africa(
			'Portugal, decree of 25 October 1859',
			'Established Portuguese currency ratings in the colony.'
		)
	),
	on(
		'GWE',
		'1914-01-01',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo.',
		africa('1 January 1914 -27 February 1975 pegged; 1 local escudo = 1 Portuguese escudo')
	),
	on(
		'MZE',
		'1914-01-01',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo. It passed below par in the 1920s.',
		africa(
			'Accounting in the new unit did not actually begin overseas until 1 January 1914.',
			'pegged; 1 local escudo = 1 Portuguese escudo and local'
		)
	),
	on(
		'MZE',
		'1977-03-11',
		'peg',
		'B',
		undefined,
		'Pegged to a basket of currencies, in place of par with the Portuguese escudo.',
		b(
			'bundesbank-metadata',
			168,
			'25 July 1975 - 10 March 1977: Pegged to the Portuguese escudo 11 March 1977 - 30 January 1987: Pegged to a currency basket'
		)
	),
	on(
		'X-STE',
		'1914-01-01',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo.',
		africa('1 January 1914 -14 July 1976 pegged; 1 local escudo = 1 Portuguese escudo')
	),
	// Spanish and French Africa
	on(
		'GQE',
		'1975',
		'peg',
		'A',
		[1, 'ESP'],
		'Introduced at par with the Spanish peseta.',
		b(
			'imf-areaer-1981',
			152,
			'The ekuele replaced the Equatorial Guinean peseta and was at par with the Spanish peseta'
		)
	),
	on(
		'GQE',
		'1977-07-12',
		'peg',
		'A',
		undefined,
		'Left the peseta, which Spain had devalued, for a basket of currencies. Most exchange dealings stopped.',
		b(
			'imf-areaer-1981',
			152,
			'Equatorial Guinea suspended exchange operations with the exception of some small transactions that took place on the basis of a fixed relationship between the ekuele and a currency basket.'
		)
	),
	on(
		'GQE',
		'1979-04-09',
		'peg',
		'A',
		undefined,
		'Pegged to the IMF’s special drawing right at 90 ekuele.',
		b(
			'imf-areaer-1981',
			152,
			'From April 9, 1979 to August 5, 1979 the ekuele was pegged to the SDR at the rate of EK 90 = SDR 1.'
		)
	),
	on(
		'GQE',
		'1979-08-06',
		'peg',
		'A',
		[1, 'ESP'],
		'Pegged to the Spanish peseta again, at par.',
		b(
			'imf-areaer-1981',
			152,
			'From August 6, 1979 to June 20, 1980 the ekuele was pegged at par to the Spanish peseta, i.e., EK 1 = Pta 1.'
		)
	),
	on(
		'GQE',
		'1980-06-21',
		'devaluation',
		'A',
		[2, 'ESP'],
		'Devalued by half, from 1 to 2 ekuele to the Spanish peseta.',
		b('imf-areaer-1981', 153, 'The ekuele was depreciated from EK 1 = Pta 1 to EK 1 = Pta 0.5.')
	),
	on(
		'X-GNR',
		'1960-03-01',
		'peg',
		'B',
		[50, 'FRF'],
		'Introduced at the CFA franc’s rate of 50 to the new French franc.',
		africa('1 March 1960 -January 1962 pegged; 50 Guinea francs = 1 new French franc')
	),
	on(
		'X-GNR',
		'1972-01-01',
		'revaluation',
		'B',
		[227.36, 'USD'],
		'Kept its value in gold when the US dollar was devalued: from 246.853 to 227.36 francs to the dollar.',
		africa(
			'official rate 44.44 Guinea francs = 1 French franc, or 1 Guinea franc = 0.0036g gold (nominally), or 227.36 Guinea francs = US$1'
		)
	),
	on(
		'GNS',
		'1972-10-02',
		'peg',
		'B',
		[22.736, 'USD'],
		'Introduced at 22.736 to the US dollar, the Guinean franc’s rate in the new unit.',
		africa('22.736 sylis = US$1'),
		b('bundesbank-metadata', 105, '2 October 1972 - 10 June 1975: Pegged to the US dollar')
	),
	on(
		'GNS',
		'1973-02-13',
		'revaluation',
		'A',
		[20.463, 'USD'],
		'Kept its value in gold when the US dollar was devalued: from 22.736 to 20.463 sylis to the dollar.',
		b('imf-ar-1973', 71, 'syli 0.036'),
		africa('20.463 sylis = US$1')
	),
	on(
		'GNS',
		'1975-06-11',
		'peg',
		'A',
		undefined,
		'Pegged to the IMF’s special drawing right, at 24.6853 sylis, instead of the US dollar.',
		b(
			'imf-areaer-1983',
			224,
			'The currency of Guinea is the Guinean Syli, which is pegged to the SDR at GS 24.6853 = SDR 1.'
		),
		b('bundesbank-metadata', 105, '11 June 1975 - 5 January 1986: Pegged to the SDR')
	),
	on(
		'X-DZF',
		'1960-01-01',
		'peg',
		'B',
		[1, 'FRF'],
		'Introduced with the new French franc, at par with it.',
		africa('1 January 1960 -9 April 1964 pegged; 1 (new) Algerian franc = 1 (new) French franc')
	),
	on(
		'X-REF',
		'1839',
		'peg',
		'B',
		[1, 'X-FRR'],
		'Introduced at par with the French franc, in place of the colonial livre.',
		africa('1839 -November 1942 pegged; 1 local franc = 1 French franc')
	),
	on(
		'X-REF',
		'1943-02-03',
		'devaluation',
		'B',
		[200, 'GBP'],
		'Devalued from 176.625 to 200 francs to the pound, by agreement between Britain and the Free French.',
		africa(
			'Anglo-Free French agreement of 2 February 1943',
			'the Free French government devalued local francs from pre-Second World War rates'
		)
	),
	on(
		'X-REF',
		'1945-12-26',
		'revaluation',
		'B',
		[1 / 1.7, 'X-FRR'],
		'Became a CFA franc, worth 1.70 French francs, which spared it most of the French franc’s devaluation.',
		africa('26 December 1945 -16 October 1948 pegged; 1 (R', 'CFA franc = 1.70 French francs')
	),
	on(
		'X-REF',
		'1948-10-17',
		'revaluation',
		'B',
		[0.5, 'X-FRR'],
		'Raised from 1.70 to 2 French francs, as the French franc was devalued.',
		africa('17 October 1948 -31 December 1959 pegged; 1 (R', 'CFA franc = 2 French francs')
	),
	on(
		'X-TNR',
		'1855-10-23',
		'peg',
		'B',
		undefined,
		'A decree fixed the rial in both silver (2.7873 g) and gold (0.17716 g).',
		africa(
			'1 Tunis gold piastre = 2.7873g silver = 0.17716g gold',
			'Tunis, decree of 23 October 1855'
		)
	),
	on(
		'X-MAR',
		'1902',
		'devaluation',
		'B',
		undefined,
		'The silver in the rial was cut to match five Spanish pesetas or French francs.',
		africa(
			'devalued the currency moderately, to parity with the silver Spanish peseta and French franc coins, as a means of gaining revenue'
		)
	),
	on(
		'X-MAR',
		'1917',
		'peg',
		'B',
		[0.248, 'X-FRR'],
		'Held at 1.24 pesetas hassani (0.248 rial) to the French franc from January.',
		africa('in practice stabilized at 1.24 Moroccan pesetas hassani = 1 French franc')
	),
	on(
		'X-MAR',
		'1917-09-18',
		'revaluation',
		'B',
		[0.22, 'X-FRR'],
		'Raised to 1.10 pesetas hassani (0.22 rial) to the French franc, as silver rose.',
		africa('the rate was 1.10 Moroccan pesetas hassani = 1 French franc')
	),
	on(
		'X-MAR',
		'1917-10-08',
		'revaluation',
		'B',
		[0.2, 'X-FRR'],
		'Raised to par: 1 peseta hassani (0.2 rial) to the French franc.',
		africa(
			'the rate was 1 Moroccan peseta hassani = 1 French franc, by Morocco, order of 8 October 1917'
		)
	),
	on(
		'X-MAR',
		'1919-10-16',
		'revaluation',
		'B',
		[0.125, 'X-FRR'],
		'Raised to 0.625 peseta hassani (0.125 rial) to the French franc, as silver rose and the franc fell.',
		africa('16 October 1919-30 December 1919: 0.625')
	),
	// Egypt and the Horn
	on(
		'X-EGQ',
		'1834-04-09',
		'peg',
		'B',
		undefined,
		'Put on both gold and silver by Muhammad Ali’s reform, after decades of debasement.',
		africa('Egypt, vice-regal ordinance of 9 April 1834'),
		b('pamuk-2000', 177, 'Egypt adopted the bimetallic standard in 1834')
	),
	on(
		'X-ERT',
		'1890-08-10',
		'peg',
		'B',
		[0.2, 'ITL'],
		'Introduced at 5 Italian lire, to pass for the Maria Theresa thaler. It held less silver, and people refused it.',
		africa(
			'fixed; 1 tallero = 1 silver Maria Theresa thaler = 5 Italian lire Italy, royal decree of 10 August 1890'
		)
	),
	on(
		'X-ETM',
		'1894',
		'peg',
		'B',
		[1, 'X-ATT'],
		'Introduced at par with the silver Maria Theresa thaler.',
		africa('1894 -August 1931 pegged; 1 Ethiopian talari = 1 Maria Theresa thaler = 23.44g silver')
	),
	on(
		'X-ETM',
		'1931',
		'peg',
		'B',
		undefined,
		'Tied to sterling in August, to end the swings between silver and gold. Britain left gold in September.',
		africa('introducing a gold-exchange standard through the pound sterling')
	),
	on(
		'X-SOR',
		'1910-12-08',
		'peg',
		'B',
		[1, 'INR'],
		'Fixed at par with the Indian rupee, at 1.68 Italian lire.',
		africa('1 "Italian rupee" = 1 Indian rupee = 1.68 Italian lire')
	),
	on(
		'X-SOR',
		'1919-09-19',
		'peg',
		'B',
		[1 / 1.68, 'ITL'],
		'Cut loose from the Indian rupee, which was rising, and held at 1.68 Italian lire.',
		africa(
			'19 September 1919 -30 June 1925 fixed; 1 "Italian rupee" = 1.68 Italian lire',
			'ceased being linked to the Indian rupee'
		)
	),
	on(
		'X-SOM',
		'1950-05-22',
		'peg',
		'A',
		[20, 'GBP'],
		'Introduced at par with the East African shilling it replaced, 20 to the pound sterling, with a gold parity of 0.124414 grams.',
		b(
			'cassa-somalia-1966',
			63,
			'al tasso di un somalo per uno scellino E.A.',
			'si intendono convertite in somali'
		),
		b('cassa-somalia-1966', 56, 'La parità aurea del somalo è di grammi 0,124414 di oro'),
		africa(
			'22 May 1950 -25 June 1961 fixed; 20 Somali somali = UK',
			'introduced the somalo, equal to the East African shilling'
		)
	),
	// East Africa
	on(
		'X-TZR',
		'1904',
		'peg',
		'B',
		[0.75, 'X-DEG'],
		'Fixed at 15 rupien to 20 German marks. Before, it was worth an Indian rupee.',
		w(
			'German East African rupie',
			'At the same time, a fixed exchange rate of 15 Rupien = 20 German Mark was established.'
		)
	),
	on(
		'X-TZZ',
		'1908-03-11',
		'peg',
		'A',
		[1, 'INR'],
		'A decree made British India’s silver rupee the standard coin, and provided for notes payable in it.',
		b(
			'zanzibar-currency-1908',
			4,
			'silver rupee of British India',
			'Zanzibar according to the standard coin'
		),
		africa('1 January 1908 -31 December 1935 pegged; 1 Zanzibar rupee = 1 Indian rupee')
	),
	on(
		'X-KER',
		'1906',
		'peg',
		'A',
		[15, 'GBP'],
		'Issued under an order of 1905 that made the gold sovereign legal tender at 15 rupees, as in India.',
		b(
			'east-africa-currency-1905',
			25,
			'tender in payment or on account at the rate of fifteen rupees for',
			'one sovereign'
		),
		africa('set an exchange rate of 15 Indian silver rupees = 1 British gold sovereign')
	),
	on(
		'X-KER',
		'1920-03-02',
		'revaluation',
		'A',
		[8.5, 'GBP'],
		'Fixed provisionally at 8½ to the pound (about 2s 4d), up from 15, after silver rose in the First World War. The florin replaced it that year, at 2s.',
		b(
			'eacb-1921',
			2,
			'was passed on the 2nd March, 1920 fixing the value of the Indian rupee',
			'at the rate of 8½ rupees to the £. sterling'
		),
		africa('East Africa and Uganda (Currency) Order in Council, 2 March 1920')
	),
	on(
		'X-EAF',
		'1920',
		'peg',
		'A',
		[10, 'GBP'],
		'Introduced at 2 shillings sterling, at par with the rupee it replaced.',
		b('eacb-1921', 3, 'in March, 1920, been stabilised at 2s. sterling'),
		africa(
			'31 July 1920 -31 December 1921 fixed (as part of a currency union); 10 East African rupees/florins = UK'
		)
	),
	on(
		'X-EAS',
		'1922-01-01',
		'peg',
		'A',
		[20, 'GBP'],
		'Introduced at par with the British shilling, under a currency board.',
		b(
			'zanzibar-currency-1935',
			103,
			'may be made in shillings at the rate of twenty shillings',
			'to the pound or pound sterling'
		),
		b(
			'zanzibar-currency-1935',
			101,
			'a British East African shilling to be the',
			'standard coin of the said Colony and Protectorates'
		),
		africa(
			'1 January 1922 -1956 fixed (as part of a currency union); 20 East African shillings = UK'
		)
	),
	on(
		'X-EAS',
		'1946-12-18',
		'peg',
		'A',
		[4.96278, 'USD'],
		`${FIRST_PAR}, at 20 shillings to the pound sterling.`,
		b('imf-ar-1947', 76, 'East African Shilling (20 per pound sterling)', '4.962 78')
	),
	on(
		'X-EAS',
		'1949-09-18',
		'devaluation',
		'A',
		[7.14286, 'USD'],
		WITH_STERLING,
		DEVALUED_1949,
		b('imf-ar-1950', 149, 'East African Shilling (20 per pound sterling)', '7.142 86')
	),
	// West and southern Africa
	on(
		'X-XWP',
		'1913-06-26',
		'peg',
		'A',
		[1, 'GBP'],
		'Coins of its own, at par with sterling, under the West African Currency Board.',
		b('wacb-1914', 7, 'fineness as corresponding coins of the United'),
		b('wacb-1914', 8, 'to exchange into British coin', 'at par coins of the new currency'),
		africa('26 June 1913 -30 June 1959 fixed (as part of a currency union); West African')
	),
	on(
		'X-XWP',
		'1946-12-18',
		'peg',
		'A',
		[0.248139, 'USD'],
		`${FIRST_PAR}, at par with sterling.`,
		b('imf-ar-1947', 75, 'West African Pound | (Parity with sterling)', '0.248 139')
	),
	on(
		'X-XWP',
		'1949-09-18',
		'devaluation',
		'A',
		[0.357143, 'USD'],
		WITH_STERLING,
		DEVALUED_1949,
		b('imf-ar-1950', 148, 'West African Pound (Parity with sterling)')
	),
	on(
		'X-SRP',
		'1940-03-01',
		'peg',
		'A',
		[1, 'GBP'],
		'Introduced at par with sterling, under a currency board set up by an Act of 1938.',
		b('srhodesia-currency-1938', 5, 'of the same face value as the sums in sterling lodged'),
		africa(
			'The Southern Rhodesian pound was created when a regional currency board came into existence.'
		)
	),
	on(
		'X-SRP',
		'1946-12-18',
		'peg',
		'A',
		[0.248139, 'USD'],
		`${FIRST_PAR}, at par with sterling.`,
		b('imf-ar-1947', 75, 'Southern Rhodesian Pound (Parity)', '0.248 139')
	),
	on(
		'X-SRP',
		'1949-09-18',
		'devaluation',
		'A',
		[0.357143, 'USD'],
		WITH_STERLING,
		DEVALUED_1949,
		b('imf-ar-1950', 148, 'Southern Rhodesian Pound (Parity with sterling)')
	),
	on(
		'X-RNP',
		'1956-04-01',
		'peg',
		'A',
		[1, 'GBP'],
		'Kept at par with sterling by the new central bank, which replaced a currency board.',
		b('imf-ar-1958', 205, 'Rhodesia and Nyasaland Pound', 'Parity with sterling.'),
		africa(
			'replaced its currency board with a central bank, so the exchange rate changed from fixed to pegged'
		),
		w(
			'Rhodesia and Nyasaland pound',
			'The Rhodesia and Nyasaland pound replaced the Southern Rhodesian pound at par and was pegged at par to sterling.'
		)
	),
	on(
		'X-RHP',
		'1964-11-16',
		'peg',
		'B',
		[1, 'GBP'],
		'Introduced at par with sterling.',
		africa('16 November 1964 -mid or late November 1965 pegged; Rhodesian')
	),
	on(
		'X-RHP',
		'1965',
		'peg',
		'B',
		[0.357143, 'USD'],
		'Held at 2.80 US dollars after Britain expelled Rhodesia from the sterling area in November. It did not follow sterling down in 1967.',
		africa(
			'Rhodesia switched to gold as its anchor currency at the prevailing cross rate.',
			'mid or late November 1965 -16 February 1970'
		),
		b('imf-ar-1968', 96, 'There was no change in the par values of the', 'Rhodesian pound')
	),
	on(
		'RHD',
		'1970-02-17',
		'peg',
		'B',
		[1 / 1.4, 'USD'],
		'Introduced at 1.40 US dollars, half the Rhodesian pound.',
		africa('17 February 1970 -22? August 1971 pegged; Rhodesian $1 = US$1.40 = 1.22414g gold')
	),
	on(
		'RHD',
		'1971',
		'peg',
		'B',
		[1, 'ZAR'],
		'Pegged to the South African rand at par, in August.',
		africa('Switched to the South African rand as the anchor currency.')
	),
	on(
		'RHD',
		'1971-12-20',
		'peg',
		'B',
		[1 / 1.52, 'USD'],
		'Pegged to the US dollar again, at 1.52 dollars, after the dollar was devalued.',
		africa('20 December 1971 -29 June 1972 pegged; Rhodesian $1 = US$1.52')
	),
	on(
		'RHD',
		'1972-06-30',
		'float',
		'B',
		undefined,
		'Left to float, a week after sterling. Pegged again at 1.52 US dollars in October.',
		africa(
			'30 June 1972 -25? October 1972 managed float',
			'Restored the exchange rate with the US dollar that had existed before the Rhodesian dollar floated.'
		)
	),
	on(
		'RHD',
		'1973-02-14',
		'revaluation',
		'B',
		[1 / 1.69, 'USD'],
		'Kept its value in gold when the US dollar was devalued: from 1.52 to 1.69 dollars.',
		africa('14 February 1973 -4 June 1973 pegged; Rhodesian $1 = US$1.69')
	),
	on(
		'RHD',
		'1973-06-05',
		'revaluation',
		'B',
		[1 / 1.773, 'USD'],
		'Revalued with the South African rand, from 1.69 to 1.773 US dollars.',
		africa('5 June 1973 -21 September 1975 pegged; Rhodesian $1 = US$1.773')
	),
	on(
		'RHD',
		'1975-09-22',
		'devaluation',
		'B',
		[1 / 1.6, 'USD'],
		'Devalued the same day as the South African rand, but by less: from 1.773 to 1.60 US dollars.',
		africa('22 September 1975 -12 October 1977 pegged; Rhodesian $1 = US$1.60')
	),
	on(
		'RHD',
		'1977-10-13',
		'devaluation',
		'B',
		[1 / 1.5, 'USD'],
		'Devalued from 1.60 to 1.50 US dollars.',
		africa('13 October 1977 -2 April 1978 pegged; Rhodesian $1 = US$1.50')
	),
	on(
		'RHD',
		'1978-04-03',
		'devaluation',
		'B',
		[1 / 1.471, 'USD'],
		'Devalued from 1.50 to 1.471 US dollars.',
		africa('3 April 1978 -6 March 1980 pegged; Rhodesian $1 = US$1.471')
	),
	on(
		'RHD',
		'1980-03-07',
		'peg',
		'B',
		undefined,
		'Pegged to a basket of six currencies, in place of the US dollar and the rand.',
		africa('Discontinued pegging to the US dollar and the South African rand.')
	),
	on(
		'X-ZAR',
		'1806-01-23',
		'peg',
		'B',
		[5, 'GBP'],
		'Rated at 4 shillings sterling by the British, who had just taken the Cape. The paper money soon passed for less.',
		africa(
			'23 January 1806 -31 December 1825 pegged, 5 Cape of Good Hope rijksdaalders (rix dollars) = UK'
		)
	),
	on(
		'X-ZAR',
		'1826-01-01',
		'devaluation',
		'B',
		[40 / 3, 'GBP'],
		'Cut from 4 shillings to 1s 6d sterling, about what the paper money passed for, as sterling became the Cape’s money.',
		b(
			'chalmers-1893',
			235,
			'which came into operation on 1st January 1826, and introduced sterling denominations of money into the public accounts',
			'It had received a sterling rating at which it was readily exchangeable into sterling bills'
		)
	),
	on(
		'X-MUD',
		'1826-01-01',
		'peg',
		'B',
		[5, 'GBP'],
		'Set at 4 shillings sterling by law. In practice a dollar went on meaning two Indian rupees.',
		b(
			'chalmers-1893',
			364,
			'a tender and payment of four shillings British silver money or British silver and copper money shall in this colony and its dependencies be considered equivalent to and a legal tender and payment of one current dollar of the colonial money of account of Mauritius'
		)
	),
	// Independent Africa, 1990s on
	on(
		'SDD',
		'1998-10-21',
		'float',
		'B',
		undefined,
		'The official rate unified with the free one, and left to float.',
		africa('21 October 1998 -31 December 1998 independent float'),
		b('bundesbank-metadata', 229, '21 October 1998 - 29 September 2000: Independently floating')
	),
	on(
		'SDD',
		'1999',
		'peg',
		'B',
		[258, 'USD'],
		'Held at about 258 to the US dollar, the rate it kept until 2004.',
		africa('1 January 1999 -29 September 2000 pegged; 258 Sudanese dinars = US$1')
	),
	on(
		'X-USD-ZW',
		'2016-10-31',
		'peg',
		'A',
		[1, 'USD'],
		'The Reserve Bank allowed to issue bond notes and coins, legal tender at par with the US dollar.',
		b(
			'imf-areaer-2017',
			5,
			'authorized the bank to issue bond notes and bond coins, at parity with the US dollar'
		)
	)
];

const ASIA: OfficialEvent[] = [
	// The Caucasus, Central Asia and Turkey
	on(
		'AZM',
		'1994-05-24',
		'float',
		'B',
		undefined,
		'Left to float, after its peg to the Russian rouble.',
		b(
			'bundesbank-metadata',
			18,
			'18 October 1992 - 23 May 1994: Pegged to the Soviet/Russian rouble 24 May 1994 - 29 September 1998: Independently floating'
		)
	),
	on(
		'GEK',
		'1993-04-05',
		'peg',
		'B',
		[1, 'RUR'],
		'Introduced at par with the rouble, beside which it circulated.',
		b(
			'bundesbank-metadata',
			94,
			'5 April 1993 - 2 August 1993: Pegged to the Soviet/Russian rouble',
			'conversion rate: 1 rouble = 1 Georgian coupon'
		)
	),
	on(
		'GEK',
		'1993-08-03',
		'float',
		'B',
		undefined,
		'Left to float when it became the only legal tender.',
		b('bundesbank-metadata', 94, '3 August 1993 - 31 March 1994: Independently floating')
	),
	on(
		'TJR',
		'1995-05-10',
		'float',
		'B',
		undefined,
		'Introduced with a floating rate, in place of the Russian rouble.',
		b('bundesbank-metadata', 237, '10 May 1995 - 30 December 1997: Independently floating')
	),
	on(
		'X-OTK',
		'1789',
		'devaluation',
		'B',
		undefined,
		'Debased to 5.90 g of silver, where it stayed until 1808.',
		b(
			'pamuk-2000',
			193,
			'still contained 5.90 grams of silver, unchanged since the debasement of 1789'
		)
	),
	on(
		'X-OTK',
		'1810',
		'devaluation',
		'B',
		undefined,
		'Debased from 4.42 to 3.74 g of silver, early in the Great Debasement of Mahmud II.',
		b('pamuk-2000', 191, '1809 9.6 46.5 4.42 20.5 1810 5.13 73 3.74 19.8')
	),
	on(
		'X-OTK',
		'1829',
		'devaluation',
		'B',
		undefined,
		'Debased by half, from 1.47 to 0.72 g of silver.',
		b('pamuk-2000', 191, '1828 3.20 46 1.47 59 1829 3.10 22 0.72 69')
	),
	on(
		'X-OTK',
		'1832',
		'revaluation',
		'B',
		undefined,
		'Raised from 0.53 to 0.94 g of silver, which ended the Great Debasement.',
		b('pamuk-2000', 191, '1831 3.00 17.5 0.53 80 1832 2.14 44 0.94 88')
	),
	// The Near East and the Gulf
	on(
		'X-LSP',
		'1920-05-01',
		'peg',
		'B',
		[0.05, 'X-FRR'],
		'Pegged at 20 French francs, in place of the Egyptian pound.',
		asia(
			'1 May 1920 -22 January 1924 hard peg (as part of currency union); Syrian',
			'1 = 20 French francs'
		)
	),
	on(
		'X-LSP',
		'1941-11-12',
		'peg',
		'B',
		[8.83125, 'GBP'],
		'Tied to sterling, at 8.83 to the pound, under the Free French.',
		asia('12 November 1941 -24 January 1944 hard peg', '1 = 20 French francs (nominally), or')
	),
	on(
		'X-LSP',
		'1947-07-29',
		'peg',
		'B',
		[2.19148, 'USD'],
		`${FIRST_PAR}.`,
		asia('29 July 1947 -25 January 1948 hard peg', 'Syria registered a gold parity with the IMF')
	),
	on(
		'X-IRQ',
		'1930-03-01',
		'peg',
		'B',
		[59.75, 'GBP'],
		'Fixed at 59.75 to the pound, after a fall in the price of silver.',
		asia('1 March 1930 -21 March 1932 hard peg; legal rate 59.75 Persian krans = UK')
	),
	on(
		'X-GUR',
		'1959',
		'peg',
		'B',
		[1, 'INR'],
		'Introduced at par with the Indian rupee, for use only in the Gulf.',
		asia('used Indian-issued Gulf rupee (1 Gulf rupee = 1 Indian rupee)')
	),
	on(
		'X-GUR',
		'1966-06-06',
		'peg',
		'B',
		[40 / 3, 'GBP'],
		'Held at its old rate of 13⅓ to the pound when India devalued its own rupee.',
		asia('6 June 1966 -end June 1966 fixed; 13-1/3 (Qatar and Dubai) Gulf rupees = UK')
	),
	on(
		'X-OMS',
		'1970-05-07',
		'peg',
		'B',
		[1, 'GBP'],
		'Introduced at par with sterling.',
		asia('7 May 1970 -22 August 1971 fixed, dual rate; official rate 1 (new) rial Saidi = UK')
	),
	on(
		'X-OMS',
		'1972-06-26',
		'peg',
		'B',
		[1 / 2.60571, 'USD'],
		'Pegged to the US dollar, at 2.60571 dollars, after sterling floated.',
		asia(
			'26 June 1972 -10 November 1972 fixed, dual rate; official rate 1 rial Saidi = US$2.60571',
			'Ceased using the pound sterling as the anchor currency'
		)
	),
	on(
		'YDD',
		'1965-04-01',
		'peg',
		'A',
		[1, 'GBP'],
		'Introduced at par with sterling. It fell with sterling in 1967.',
		b(
			'south-arabia-currency-1964',
			25,
			'The unit of currency shall be the Dinar with a parity of one pound sterling'
		),
		asia('1 April 1965 -August 1968 fixed; 1 South Arabian dinar = UK')
	),
	on(
		'YDD',
		'1972-01-12',
		'revaluation',
		'A',
		[1 / 2.60571, 'USD'],
		'A central rate of 2.60571 US dollars set, up from 2.40, as the dollar was devalued.',
		b('imf-ar-1972', 64, '0.416667 0.416667', '1/12/72'),
		asia('12 January 1972 -22 June 1972 hard peg; 1 Southern Yemeni dinar = US$2.60571')
	),
	on(
		'YDD',
		'1972-06-23',
		'peg',
		'B',
		[1 / 2.60571, 'USD'],
		'Pegged to the US dollar instead of sterling, which had been floated.',
		asia('Ceased pegging to the pound sterling when it was floated on 23 June 1972.')
	),
	on(
		'YDD',
		'1973-02-16',
		'revaluation',
		'A',
		[1 / 2.89524, 'USD'],
		'Kept its value in gold when the US dollar was devalued: from 2.60571 to 2.89524 dollars.',
		b('imf-areaer-1981', 451, 'at YD 1 = US$2.89524'),
		asia('16 February 1973 -31 March 1978 hard peg; 1 Southern Yemeni dinar = US$2.89524')
	),
	on(
		'YDD',
		'1990-05-04',
		'peg',
		'A',
		[1 / 26, 'YER'],
		'Fixed at 26 Yemeni rials, as the two Yemens prepared to merge.',
		b('imf-areaer-1991', 547, 'at YRls 26 = YD 1', 'May 4. In anticipation of the merger')
	),
	// South Asia
	on(
		'X-INF',
		'1946-12-18',
		'peg',
		'A',
		[3.30852, 'USD'],
		`${FIRST_PAR}, at 36 French francs, level with the Indian rupee.`,
		b('imf-ar-1947', 75, 'French possessions in India', 'Rupee ( = 36 French francs)', '3.308 52')
	),
	on(
		'X-INF',
		'1949-09-18',
		'devaluation',
		'A',
		[4.7619, 'USD'],
		'Devalued with the Indian rupee, from 3.30852 to 4.7619 to the US dollar.',
		b('imf-ar-1950', 148, '4.761 90')
	),
	on(
		'X-INP',
		'1881-05-01',
		'peg',
		'B',
		[1, 'INR'],
		'Put on British India’s standard by a law of 1880, with new coins equal to the Indian rupee, which became legal tender.',
		doc('liganda-portuguese-india', [
			'12.04.1880 Currency law on the adoption of the (British) Indian standard; effective 01.05.1881',
			'(British) Indian coins obtained legal tender status'
		]),
		w('Portuguese Indian rupia', 'The rupia was equal in value to the Indian rupee.'),
		asia(
			'The British government made coins for Goa by the 1881 act and they were legal tender in India.'
		)
	),
	on(
		'X-INE',
		// 1 January by the decree (R-113); Schuler has the 2nd.
		'1959-01-01',
		'peg',
		'B',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo, as in Portugal’s other colonies.',
		asia('1 Portuguese Indian escudo = 1 Portuguese escudo')
	),
	on(
		'X-INO',
		'1868',
		'peg',
		'C',
		undefined,
		'An official rate fixed against the Indian rupee, about 117 Hyderabad rupees to 100. The market’s rate still moved, and swung widely in 1901–1902.',
		doc('modern-hyderabad-1914', [
			'fixed the official rate of exchange between it and the British Government rupee at Rs. 16-14-6'
		])
	),
	on(
		'X-INO',
		'1904',
		'peg',
		'A',
		undefined,
		'Held steady, at 115 to 116 for 100 Indian rupees, by limiting the supply of a new coin. It settled at 7 to 6.',
		doc('igi-hyderabad-1909', [
			'since this new rupee was issued, the supply has been regulated so as to prevent serious fluctuations of exchange',
			'The rate now stands at between 115 and 116 to'
		])
	),
	on(
		'X-LKR',
		'1812-03-10',
		'peg',
		'B',
		[80 / 7, 'GBP'],
		'Rated at 1s 9d sterling. The paper money passed for less within two years.',
		b(
			'chalmers-1893',
			354,
			'By Proclamation of 10th March 1812, the sterling rate of issue of the rix-dollar was fixed at'
		),
		asia(
			'10 March 1812 -3 April 1825 officially, hard peg, 1 Ceylonese rix dollar = UK 1 shilling 9 pence'
		)
	),
	on(
		'X-LKR',
		'1825',
		'devaluation',
		'B',
		[40 / 3, 'GBP'],
		'Cut from 1s 9d to 1s 6d sterling, as sterling became Ceylon’s money.',
		b('chalmers-1893', 355, 'the value of the silver and paper rix-dollar was fixed at 1 s. 6 d.')
	),
	on(
		'MVP',
		'1947',
		'peg',
		'B',
		[40 / 3, 'GBP'],
		'Introduced at 13⅓ to the pound, the Indian and Ceylonese rupees’ rate.',
		asia('hard peg; 13-1/3 Maldivian rupees = UK')
	),
	on(
		'MVP',
		'1967-11-22',
		'revaluation',
		'B',
		[11.4286, 'GBP'],
		'Did not follow sterling down: from 13⅓ to 11.4286 to the pound.',
		asia('22 November 1967 -date unknown hard peg; 11.4286 Maldivian rupees = UK')
	),
	on(
		'MVP',
		'1979',
		'devaluation',
		'A',
		[7.5, 'USD'],
		'Steadied at about 7.50 to the US dollar from April. The old official rate of 3.93 was kept for government accounts.',
		b(
			'imf-areaer-1981',
			272,
			'by instructing the commercial banks to buy foreign exchange at the rate of Mai Rs 7.50 per US$1'
		),
		asia(
			'officially, managed float; in practice, hard peg, 7.50 Maldivian rupees = US$1',
			'was used only for some accounting purposes'
		)
	),
	// South-East Asia
	on(
		'X-THS',
		'1857',
		'peg',
		'B',
		undefined,
		'A proclamation made foreign silver dollars legal tender, at 0.60 dollar to the tical.',
		asia(
			'Siam, Proclamation Concerning the Use of Foreign Coins, 1857',
			'Straits Settlements silver $0.60'
		)
	),
	// The ordinance came into force on 21 October 1938; the catalog's year is Wikipedia's.
	on(
		'X-MYD',
		'1939',
		'peg',
		'A',
		[60 / 7, 'GBP'],
		'Introduced at 2s 4d sterling, the Straits dollar’s rate, under a currency board shared by Malaya’s governments.',
		b('straits-currency-1938', 2842, 'at the rate of one dollar for two shillings and fourpence')
	),
	on(
		'X-MYD',
		'1946-12-18',
		'peg',
		'A',
		[60 / 7 / 4.03, 'USD'],
		`${FIRST_PAR}, at 2s 4d sterling.`,
		b(
			'imf-ar-1947',
			77,
			'(8.571 428 57 per pound sterling, or 2 shillings 4 pence per Malayan Dollar)'
		)
	),
	on(
		'X-MYD',
		'1949-09-18',
		'devaluation',
		'A',
		[3.06122, 'USD'],
		WITH_STERLING,
		DEVALUED_1949,
		b('imf-ar-1950', 149, 'Malaya (Singapore and Federation of Malaya)', '3.061 22')
	),
	on(
		'X-SKD',
		'1880',
		'peg',
		'B',
		[1, 'MXP'],
		'Government notes issued in September, payable in Mexican silver dollars, the standard coin.',
		b(
			'zou-kim-2022',
			5,
			'They were convertible into Mexican dollars, which were recognized as the standard coin in Sarawak'
		)
	),
	on(
		'X-SKD',
		'1904-11-30',
		'peg',
		'B',
		[1, 'X-SSD'],
		'The Straits dollar became the standard coin, in place of the Mexican.',
		b(
			'zou-kim-2022',
			5,
			'the Rajah proclaimed that no dollar except the Straits dollar would be accepted by the Treasury'
		),
		asia('September 1880 -September 1927 hard peg; Sarawak $1 = Straits $1')
	),
	on(
		'X-SKD',
		'1906-01-29',
		'peg',
		'B',
		[60 / 7, 'GBP'],
		'Put at 2s 4d sterling with the Straits dollar, a rate kept until the Japanese invasion of 1941.',
		b('zou-kim-2022', 4, '29 January 1906', '$8.57 = £1 sterling')
	),
	on(
		'X-SKD',
		'1946-12-18',
		'peg',
		'A',
		[60 / 7 / 4.03, 'USD'],
		`${FIRST_PAR}, at par with the Malayan dollar.`,
		b('imf-ar-1947', 77, 'The Sarawak and British', 'North Borneo Dollars which circulate')
	),
	on(
		'X-SKD',
		'1949-09-18',
		'devaluation',
		'A',
		[3.06122, 'USD'],
		WITH_STERLING,
		DEVALUED_1949,
		b('imf-ar-1950', 149, 'have the same value', '3.061 22')
	),
	on(
		'X-XMB',
		'1953',
		'peg',
		'A',
		[60 / 7, 'GBP'],
		'Issued at 2s 4d sterling, the Malayan dollar’s rate, by a currency board for Malaya, Singapore, Sarawak, North Borneo and Brunei.',
		b('malaya-borneo-currency-1951', 1265, 'rate of one dollar for two shillings and four pence'),
		asia('Malayan $1 = UK 2 shillings 4 pence')
	),
	on(
		'X-XMB',
		'1962-07-20',
		'peg',
		'B',
		[3.06122, 'USD'],
		'Malaya’s first par value of its own agreed with the IMF, still at 2s 4d sterling.',
		asia('20 July 1962 -15 September 1963 fixed', 'Malaya registered a gold parity with the IMF.')
	),
	on(
		'X-XMB',
		'1967',
		'devaluation',
		'B',
		[60 / 7 / 2.4, 'USD'],
		'Its notes, still legal tender beside the new dollars of Malaysia, Singapore and Brunei, fell with sterling in November, to 85 cents of the new money.',
		w(
			'Malaysian ringgit',
			'but earlier notes of the Malaya and British Borneo dollar were devalued from US$2.80 to US$2.40 for 8.57 dollars; consequently these notes were reduced in value to 85 cents per dollar.'
		)
	),
	on(
		'X-LRK',
		'1957-08-05',
		'peg',
		'B',
		[35, 'USD'],
		'Official rates set at 35 to the US dollar and 98 to the pound. It had been tied only to the French franc.',
		asia('Laos, Ordonnance Royale No. 149, 5 August 1957', '35 kip = US$1')
	),
	on(
		'X-LRK',
		'1958-10-10',
		'devaluation',
		'B',
		[80, 'USD'],
		'Devalued from 35 to 80 to the US dollar, its anchor from then on.',
		asia(
			'10 October 1958 -31 December 1963 hard peg; 80 Lao kip = US$1',
			'Switched to the US dollar as the anchor currency'
		)
	),
	on(
		'X-LRK',
		'1964-01-01',
		'devaluation',
		'A',
		[240, 'USD'],
		'Official rate devalued from 80 to 240 to the US dollar, beside a free rate of about 500.',
		b('imf-ar-1972', 63, 'kip 240.000'),
		asia(
			'official rate 240 Lao kip = US$1',
			'Devalued the official exchange rate and introduced a floating free rate.'
		)
	),
	on(
		'X-LRK',
		'1972-04-03',
		'devaluation',
		'A',
		[600, 'USD'],
		'Rates unified at 600 to the US dollar; the official rate had been 240.',
		b('imf-ar-1973', 71, 'kip 600.000'),
		asia('3 April 1972 -25 May 1972 hard peg; 600 Lao kip = US$1')
	),
	on(
		'X-LRK',
		'1975-03-31',
		'devaluation',
		'A',
		[750, 'USD'],
		'Devalued from 600 to 750 to the US dollar.',
		b('imf-ar-1975', 69, 'kip 750.00'),
		asia('31 March 1975 -14 June 1976 hard peg, dual rate; official rate 750 Lao kip = US$1')
	),
	on(
		'X-LAL',
		'1976-06-15',
		'peg',
		'A',
		[200, 'USD'],
		'Introduced at an official 200 to the US dollar.',
		b('imf-ar-1976', 71, 'liberation kip 200.00'),
		asia(
			'15 June 1976 -30 April 1978 hard peg, multiple rates (controlled); official rate 200 Lao kip'
		)
	),
	on(
		'X-LAL',
		'1978-05-01',
		'devaluation',
		'A',
		[400, 'USD'],
		'Official rate devalued from 200 to 400 to the US dollar, one rate for all dealings.',
		b('imf-ar-1979', 99, 'liberation 400.00'),
		asia('1 May 1978 -9 December 1979 hard peg (controlled); official rate 400 Lao kip')
	),
	on(
		'X-KHL',
		'1956-03-26',
		'peg',
		'B',
		[35, 'USD'],
		'Defined in gold, at 35 to the US dollar. It had been tied only to the French franc.',
		asia('26 March 1956 -31 December 1959 hard peg', 'or 35 Cambodian riels = US$1')
	),
	on(
		'X-KHL',
		'1969',
		'devaluation',
		'A',
		[55.54, 'USD'],
		'Devalued from 35 to 55.54 to the US dollar, in August.',
		b('imf-ar-1972', 62, 'riel 55.5419'),
		b('un-syb-26', 673, '35.00 35.00 55.54 55.54 130.00 187.00 275.00'),
		asia('or 55.54 Cambodian riels = US$1')
	),
	on(
		'X-KHL',
		'1971-10-29',
		'devaluation',
		'B',
		[140, 'USD'],
		'Devalued from 55.54 to 140 to the US dollar, in the civil war, and the rates unified.',
		asia('29 October 1971 -14 December 1971 hard peg; 140 Khmer riels = US$1')
	),
	on(
		'X-KHL',
		'1972',
		'devaluation',
		'B',
		[187, 'USD'],
		'Official rate devalued to 187 to the US dollar in November, from 130. It was cut again in 1973, and then crept down.',
		asia('November 1972 -April 1973 soft peg, multiple rates; official rate 187 Khmer riels = US$1')
	),
	on(
		'X-SVP',
		'1955-11-17',
		'peg',
		'A',
		[35, 'USD'],
		'Pegged to the US dollar at 35, on leaving the French franc zone.',
		b('imf-ar-1957', 137, 'In Viet-Nam, the official exchange rate is 35 piastres per U.S. dollar'),
		asia(
			'17 November 1955 -17 January 1958 hard peg, multiple rates; official rate 35 South Vietnamese piastres = US$1',
			'switched to the US dollar as its anchor currency'
		)
	),
	on(
		'X-SVP',
		'1966-06-18',
		'devaluation',
		'A',
		[80, 'USD'],
		'Official rate devalued from 35 to 80 to the US dollar. With a premium, most dealings were at 118.',
		b('imf-ar-1972', 64, 'piastre 80.0000'),
		asia(
			'18 June 1966 -7 July 1972 hard peg, multiple rates; official rate 80 South Vietnamese piastres = US$1'
		)
	),
	on(
		'X-SVP',
		'1972-07-08',
		'devaluation',
		'B',
		[425, 'USD'],
		'Devalued to 425 to the US dollar, the first of many small devaluations.',
		asia(
			'South Vietnam, Decree Law No. 003/TT/SLU, 8 July 1972',
			'This was the beginning of frequent small devaluations.',
			'425; 28 July 1972, 430'
		)
	),
	on(
		'X-VNL',
		'1976-01-16',
		'devaluation',
		'B',
		[1.85, 'USD'],
		'Devalued from 1.51 to 1.85 to the US dollar.',
		b('imf-ar-1976', 72, 'South Viet-Nam dong 1.85'),
		doc('liganda-south-vietnam', [
			'22.09.1975 Fixed US Dollar at 1 : 1.51',
			'16.01.1976 Fixed US Dollar at 1 : 1.85'
		])
	),
	on(
		'TPE',
		'1960-01-02',
		'peg',
		'A',
		[1, 'PTE'],
		'Introduced at par with the Portuguese escudo, at 6.25 to the pataca.',
		b(
			'pt-dg-277-1957',
			1278,
			'A unidade monetária da província de Timor é o escudo, trocável ao par pelo escudo da metrópole',
			'e a actual pataca será feita à base do câmbio de 6$25 por pataca'
		),
		b('pt-dg-287-1959', 1943, 'com início em 2 de Janeiro próximo futuro')
	),
	// The Netherlands Indies and Indonesia
	on(
		'X-NIG',
		'1846-03-26',
		'inconvertible',
		'B',
		undefined,
		'The Javasche Bank was let off paying its notes in silver.',
		asia('De Javasche Bank was allowed to cease making its notes redeemable in silver')
	),
	on(
		'X-NIG',
		'1877-06-01',
		'peg',
		'B',
		[1, 'NLG'],
		'Went from silver to gold at par with the Dutch guilder, at 0.6048 g of fine gold.',
		asia(
			'1 June 1877 -4 August 1914 hard peg; 1 Netherlands Indies guilder (rupiah) = 1 Netherlands guilder = 0.6048g gold'
		)
	),
	on(
		'X-NIG',
		'1914-08-05',
		'inconvertible',
		'B',
		undefined,
		'The Javasche Bank’s notes made forced tender, as the First World War began. Payment in gold resumed in 1926.',
		asia('Notes of De Javasche Bank were made forced tender during the First World War')
	),
	on(
		'X-NIG',
		'1936-09-26',
		'inconvertible',
		'B',
		undefined,
		'Left the gold standard with the Netherlands.',
		asia(
			'26 September 1936 -14 May 1940 hard peg',
			'The Netherlands abandoned the gold standard on 26 September 1936.'
		)
	),
	on(
		'X-NIG',
		'1940-05-15',
		'peg',
		'B',
		[1.88, 'USD'],
		'Pegged to the US dollar at 1.88, after Germany invaded the Netherlands.',
		asia('15 May 1940 -24 May 1940 hard peg; 1.88 Netherlands Indies guilder (rupiah) = US$1')
	),
	on(
		'X-NIG',
		'1940-05-25',
		'peg',
		'B',
		[7.6, 'GBP'],
		'Tied to sterling, at 7.60 to the pound.',
		asia('25 May 1940 -March 1942 hard peg; 7.60 Netherlands Indies guilder = UK')
	),
	on(
		'X-NIG',
		'1946-03-07',
		'peg',
		'B',
		[1, 'NLG'],
		'At par with the Dutch guilder again, after the war.',
		asia(
			'7 March 1946 -1 November 1949 hard peg; 1 Netherlands Indies guilder = 1 Netherlands guilder'
		)
	),
	on(
		'X-NIG',
		'1949-09-20',
		'devaluation',
		'A',
		[3.8, 'USD'],
		'Devalued with the Dutch guilder, to 3.80 to the US dollar.',
		b(
			'imf-ar-1950',
			54,
			'the Indonesian guilder was devalued in September 1949 to the same extent as the Netherlands guilder'
		),
		asia(
			'13 March 1950 -3 February 1952 hard peg, dual rate; official rate 3.80 Indonesian rupiah = US$1'
		)
	),
	on(
		'X-IDP',
		'1949-11-02',
		'peg',
		'B',
		[1, 'NLG'],
		'Set at par with the Dutch guilder, at independence.',
		asia('2 November 1949 -12 March 1950 hard peg; 1 Indonesian rupiah = 1 Netherlands guilder')
	),
	on(
		'X-IDP',
		'1952-02-04',
		'devaluation',
		'A',
		[11.4, 'USD'],
		'Official rate devalued from 3.80 to 11.40 to the US dollar, and the exchange certificates of 1950 ended.',
		b(
			'imf-ar-1952',
			73,
			'abolished on February 4, 1952, when a new official rate of 11.40 rupiah replaced a former nominal rate of 3.80 rupiah'
		)
	),
	on(
		'X-IDP',
		'1959-08-25',
		'devaluation',
		'A',
		[45, 'USD'],
		'Devalued from 11.40 to 45 to the US dollar.',
		b(
			'imf-ar-1960',
			130,
			'was abolished on August 25, 1959',
			'A new basic exchange rate of Rp 45.00 per U.S. dollar'
		),
		asia(
			'25 August 1959 -12 December 1965 hard peg, multiple rates; official rate 45 Indonesian rupiah = US$1'
		)
	),
	on(
		'X-IDP',
		'1963-05-27',
		'devaluation',
		'A',
		[315, 'USD'],
		'Exporters and visitors now got 315 for a US dollar: 270 on top of the official 45, which stayed on paper.',
		RUPIAH_DECREE_1963,
		RUPIAH_COMMERCE_1963
	),
	on(
		'X-IDP',
		'1964-04-17',
		'devaluation',
		'B',
		[520, 'USD'],
		'Visitors now got 520 for a US dollar, up from 315. Trade was at 250, but exporters could sell certificates for a fifth of their dollars, which made about 520 too.',
		RUPIAH_COMMERCE_1964,
		RUPIAH_DECREE_1964
	),
	on(
		'IDR',
		'1965-12-21',
		'devaluation',
		'A',
		[10, 'USD'],
		'Exporters now got 10 new rupiah (10,000 old) for a US dollar, instead of 250 old and certificates.',
		RUPIAH_DECREE_1965
	),
	on(
		'X-PHF',
		'1898-08-19',
		'peg',
		'B',
		[2, 'USD'],
		'Held at 2 to the US dollar, with the Mexican silver dollar, by the American army and the banks.',
		asia('19 August 1898 -31 December 1901 hard peg; 2 Philippine pesos = Mexican silver $2 = US$1')
	),
	on(
		'X-PHF',
		'1902-01-01',
		'devaluation',
		'B',
		[2.1, 'USD'],
		'Official rate cut from 2 to 2.10 to the US dollar, as silver fell. From then on it followed the price of silver.',
		asia(
			'1 January 1902 -31 March 1902 hard peg; 2.10 Philippine pesos = Mexican silver $2.10 = US$1',
			'The price of silver against gold fell, so the government abandoned the previous'
		)
	),
	// Japanese occupation money
	on(
		'X-HKJ',
		'1942-01-02',
		'peg',
		'B',
		[0.5, 'HKD'],
		'Set at 2 Hong Kong dollars, and nominally at par with the Japanese yen.',
		asia(
			'2 January 1942 -August 1942 hard peg; Hong Kong $2 = 1 Japanese military yen (= 1 Japanese yen)'
		)
	),
	on(
		'X-HKJ',
		'1942',
		'revaluation',
		'B',
		[0.25, 'HKD'],
		'Raised from 2 to 4 Hong Kong dollars in July, by order.',
		b('lon-yearbook-1942-44', 202, 'H.- K. dollar = Military yen 0.50 0.25'),
		asia('Hong Kong $4 = 1 Japanese military yen (= 1 Japanese yen)')
	),
	on(
		'X-MYJ',
		'1942-02-23',
		'peg',
		'B',
		[1, 'JPY'],
		'Issued at par with the Japanese yen and the Malayan dollar.',
		asia(
			'23 February 1942 -31 March 1943 hard peg (as part of currency union); Malayan $1 = Japanese military $1 (= 1 Japanese yen)'
		),
		b('huff-2020', 85, 'set a unit of the prevailing currency equal to one yen')
	),
	on(
		'X-PHJ',
		'1942-01-03',
		'peg',
		'B',
		[1, 'JPY'],
		'Issued at par with the Japanese yen and the Philippine peso.',
		asia(
			'3 January 1942 -31 July 1943 hard peg; 1 Philippine peso = 1 Japanese military peso (= 1 Japanese yen)'
		),
		b('huff-2020', 85, 'set a unit of the prevailing currency equal to one yen')
	),
	on(
		'X-MMJ',
		'1942-03-15',
		'peg',
		'B',
		[1, 'JPY'],
		'Issued at par with the Japanese yen and the Burmese rupee.',
		asia('15 March 1942 -August 1944 hard peg; 1 Japanese military rupee (= 1 Japanese yen)'),
		b('huff-2020', 85, 'set a unit of the prevailing currency equal to one yen')
	),
	on(
		'X-XOP',
		'1943',
		'peg',
		'B',
		[0.1, 'JPY'],
		'Japan officially fixed its occupation currencies to the yen and to one another: two of these shillings to the yen, so 10 yen to the pound. Exchange between them was restricted.',
		asia(
			'were not officially all pegged to one another and to the yen until 1943, when the rate was established at 1 Japanese yen',
			'1 Thai baht = 2 Japanese Oceanic shillings'
		)
	),
	// China
	on(
		'X-CNU',
		'1935-11-03',
		'peg',
		'B',
		[1 / 0.2975, 'USD'],
		'China left the silver standard, and fixed the yuan at 14½ pence sterling and 29¾ US cents.',
		b(
			'lon-yearbook-1941-42',
			185,
			'On November 3rd, 1935, the Government abandoned the silver standard and fixed the rate of the Chinese dollar in sterling'
		)
	),
	on(
		'X-CNU',
		'1938',
		'float',
		'B',
		undefined,
		'The fixed rate given up in March, in the war with Japan.',
		b('lon-yearbook-1941-42', 185, 'This stabilisation level was abandoned in March 1938')
	),
	on(
		'X-CNU',
		'1941-08-18',
		'peg',
		'B',
		[1 / 0.053125, 'USD'],
		'Pegged at 5.3125 US cents (18.82 to the dollar) by the Stabilization Board.',
		asia('The Stabilization Board pegged the value of the yuan.', '18.81 Chinese yuan = US$1')
	),
	on(
		'X-CNU',
		'1942-07-10',
		'devaluation',
		'B',
		[20, 'USD'],
		'Pegged to the US dollar at 20.',
		asia('10 July 1942 -June 1945 hard peg; 20 Chinese yuan = US$1')
	),
	on(
		'X-CNU',
		'1946-03-08',
		'devaluation',
		'B',
		[2020, 'USD'],
		'Devalued to 2,020 to the US dollar, after the wartime inflation.',
		asia('8 March 1946 -18 August 1946 soft peg; 2,020 Chinese yuan = US$1')
	),
	on(
		'X-CNU',
		'1946-08-19',
		'devaluation',
		'B',
		[3350, 'USD'],
		'Devalued from 2,020 to 3,350 to the US dollar.',
		asia('19 August 1946 -16 February 1947 soft peg; 3,350 Chinese yuan = US$1')
	),
	on(
		'X-CNU',
		'1947-02-17',
		'devaluation',
		'B',
		[12000, 'USD'],
		'Devalued from 3,350 to 12,000 to the US dollar. An open market rate ran beside it from August.',
		asia('17 February 1947 -16 August 1947 soft peg; 12,000 Chinese yuan = US$1')
	),
	on(
		'X-CNG',
		'1948-08-19',
		'peg',
		'B',
		undefined,
		'Introduced at 0.2217 g of gold, about a quarter of a US dollar, though never paid in gold.',
		asia(
			'19 August 1948 -10 November 1948 hard peg; 1 (Nationalist) Chinese gold yuan = 0.2217g gold (nominally)'
		)
	),
	on(
		'X-CNG',
		'1948-11-11',
		'devaluation',
		'B',
		[20, 'USD'],
		'Devalued to 20 to the US dollar, a fifth of its value three months before.',
		asia(
			'11 November 1948 -27 May 1949 hard peg, multiple rates; 20 (Nationalist) Chinese gold yuan = US$1'
		)
	),
	on(
		'X-CNM',
		'1935',
		'peg',
		'B',
		[1, 'JPY'],
		'Taken off silver and pegged to the Japanese yen at par, by September.',
		b('lon-yearbook-1941-42', 186, 'Manchuria yuan = Yen 1'),
		w(
			'History of Chinese currency',
			'became pegged to the Japanese yen at 1:1 in 1935 after Japan left the gold standard'
		)
	),
	on(
		'X-CNF',
		'1938',
		'peg',
		'B',
		[1, 'JPY'],
		'Introduced at par with the Japanese yen, in March.',
		b('lon-yearbook-1941-42', 186, 'Tientsin yuan = Yen 1')
	),
	on(
		'X-CNJ',
		'1937',
		'peg',
		'B',
		[1, 'JPY'],
		'Introduced at par with the Japanese yen.',
		w(
			'History of Chinese currency',
			'issued Mengjiang yuan from 1937 which was pegged to the Japanese military yen and Japanese yen at par'
		)
	),
	on(
		'X-CNN',
		'1941',
		'peg',
		'B',
		[4, 'JPY'],
		'Held at a quarter of a Japanese military yen from March.',
		b('lon-yearbook-1942-44', 202, 'Nanking yuan = Military yen 0.25')
	),
	on(
		'X-CNN',
		'1942',
		'devaluation',
		'B',
		[1 / 0.18, 'JPY'],
		'Lowered to 0.20 of a Japanese military yen in March and 0.18 in May.',
		b('lon-yearbook-1942-44', 202, 'Nanking yuan = Military yen 0.20 0.18')
	),
	on(
		'X-TWY',
		'1904',
		'peg',
		'B',
		[1, 'JPY'],
		'Taiwan went from silver to gold in July: its notes became payable in gold and the silver yen stopped being legal tender.',
		b(
			'conant-1915',
			567,
			'authorizing the bank to issue notes redeemable in gold, and suspending the legal tender quality of the silver yen'
		),
		asia('1 Taiwanese yen / Taiwan dollar or yuan = 1 Japanese yen')
	),
	on(
		'X-TWL',
		'1946-05-22',
		'peg',
		'B',
		[95.7, 'USD'],
		'Introduced at 30 to the mainland yuan, or 95.70 to the US dollar. The rate was cut many times before 1949.',
		asia(
			'22 May 1946 -1947 hard peg; 95.70 Taiwan dollars (yuan taipi) = US$1',
			'The exchange rate was 1 yuan taipi = 30 yuan fapi.'
		)
	),
	// Korea and Japan
	on(
		'X-KRW',
		'1905-06-01',
		'peg',
		'B',
		[1, 'JPY'],
		'Put on gold, at par with the Japanese yen, on the advice of a Japanese financial adviser.',
		asia('1 June 1905 -15 September 1917 hard peg; 1 Korean won = 0.75g gold = 1 Japanese yen')
	),
	on(
		'X-KRY',
		'1917-09-16',
		'inconvertible',
		'B',
		undefined,
		'Left gold with Japan in the First World War, and stayed at par with the Japanese yen.',
		asia(
			'16 September 1917 -14 August 1945 hard peg; 1 Korean won = 1 Japanese yen',
			'Japan abandoned the gold standard during the First World War; Korea, as its colony, followed.'
		)
	),
	on(
		'KRO',
		'1945',
		'peg',
		'B',
		[15, 'USD'],
		'Pegged to the US dollar at 15, in October.',
		asia(
			'October 1945 -14 July 1947 hard peg (as part of currency union); 15 South Korean won = US$1'
		)
	),
	on(
		'KRO',
		'1947-07-15',
		'devaluation',
		'B',
		[50, 'USD'],
		'Devalued from 15 to 50 to the US dollar.',
		asia(
			'15 July 1947 -30 September 1948 hard peg (as part of currency union to 5 December 1947); 50 South Korean won = US$1'
		)
	),
	on(
		'KRO',
		'1948-10-01',
		'devaluation',
		'B',
		[450, 'USD'],
		'Devalued from 50 to 450 to the US dollar.',
		asia('1 October 1948 -13 June 1949 hard peg; 450 South Korean won = US$1')
	),
	on(
		'KRO',
		'1950-05-01',
		'devaluation',
		'B',
		[1800, 'USD'],
		'Official rate devalued from 450 to 1,800 to the US dollar.',
		asia('1 May 1950 -31 October 1950 hard peg; 1,800 South Korean won = US$1')
	),
	on(
		'KRO',
		'1950-11-01',
		'devaluation',
		'B',
		[2500, 'USD'],
		'Devalued from 1,800 to 2,500 to the US dollar, in the Korean War.',
		asia('1 November 1950 -31 March 1951 hard peg; 2,500 South Korean won = US$1')
	),
	on(
		'KRO',
		'1951-04-01',
		'devaluation',
		'B',
		[6000, 'USD'],
		'Devalued from 2,500 to 6,000 to the US dollar.',
		asia('1 April 1951 -14 February 1953 hard peg; 6,000 South Korean won = US$1')
	),
	on(
		'KRH',
		'1953-02-15',
		'peg',
		'A',
		[60, 'USD'],
		'Introduced at 60 to the US dollar, the won’s rate in the new unit.',
		b(
			'imf-ar-1954',
			99,
			'the currency reform of February 1953',
			'raise the exchange rate of the Korean hwan from 60 to 180 per U. S. dollar'
		),
		asia('15 February 1953 -14 December 1953 hard peg; 60 South Korean hwan =US$1')
	),
	on(
		'KRH',
		'1953-12-15',
		'devaluation',
		'A',
		[180, 'USD'],
		'Devalued from 60 to 180 to the US dollar.',
		b(
			'imf-ar-1954',
			99,
			'A formal devaluation was finally declared in December 1953, which fixed the official exchange rate at 180 hwan per U. S. dollar.'
		),
		asia('15 December 1953 -October 1954 hard peg; 180 South Korean hwan = US$1')
	),
	on(
		'KRH',
		'1955-08-15',
		'devaluation',
		'A',
		[500, 'USD'],
		'Devalued from 180 to 500 to the US dollar.',
		b('imf-ar-1956', 109, 'was changed to 500 hwan on August 15, 1955')
	),
	on(
		'KRH',
		'1960-02-23',
		'devaluation',
		'A',
		[650, 'USD'],
		'Devalued from 500 to 650 to the US dollar.',
		b(
			'imf-ar-1960',
			131,
			'On February 23, 1960, the official exchange rate in Korea was changed from 500 hwan per U.S. dollar'
		)
	),
	on(
		'KRH',
		'1961-01-01',
		'devaluation',
		'B',
		[1000, 'USD'],
		'Devalued from 650 to 1,000 to the US dollar, and the rates unified.',
		asia('1 January 1961 -1 February 1961 hard peg; 1,000 South Korean hwan = US$1')
	),
	on(
		'KRH',
		'1961-02-02',
		'devaluation',
		'A',
		[1250, 'USD'],
		'Devalued from 1,000 to 1,250 to the US dollar.',
		b('imf-ar-1962', 206, 'Korean hwan 1,250.00'),
		asia(
			'2 February 1961 -9 June 1962 soft peg, dual rate; base rate 1,250 South Korean hwan = US$1'
		)
	),
	on(
		'X-KPA',
		'1958',
		'peg',
		'C',
		[30, 'X-SUL'],
		'Pegged to the Soviet rouble, its first official rate since 1947.',
		doc('liganda-north-korea', ['??.??.1958 Fixed Soviet Ruble (1947) at 1 : 30']),
		asia('Officially became attached to the Soviet currency bloc.')
	),
	on(
		'X-JPM',
		'1609',
		'peg',
		'B',
		[50, 'X-JPR'],
		'Official rate set at 50 monme of silver to the gold ryō. The market rate moved around it.',
		w('Ryō (Japanese coin)', 'The official rate was set in 1609 at one ryō equal to 50 monme')
	),
	on(
		'X-JPM',
		'1700',
		'devaluation',
		'B',
		[60, 'X-JPR'],
		'Official rate changed from 50 to 60 monme of silver to the gold ryō.',
		w(
			'Ryō (Japanese coin)',
			'In 1700 the official exchange rate was adjusted to 1 ryō equal to 60 monme silver'
		)
	),
	on(
		'X-JPR',
		'1860',
		'devaluation',
		'B',
		undefined,
		'Recoined with less gold (2.0 g), to stop gold flowing abroad after Japan opened to foreign trade.',
		asia(
			'1 Japanese ryo = 2.0g gold',
			'Undertook a new coinage, reducing the gold content of the ryo'
		)
	),
	on(
		'X-JPR',
		'1868-05-25',
		'inconvertible',
		'B',
		undefined,
		'The new Meiji government issued paper money to pay for the civil war, and it passed for less than gold.',
		asia('The central government issued paper money to finance its spending during a civil')
	)
];

export const ASIA_AFRICA_EVENTS: OfficialEvent[] = [...AFRICA, ...ASIA];
