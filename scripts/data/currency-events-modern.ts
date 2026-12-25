/**
 * Currency events of the modern era, research task R-117: those of the ISO currencies in use that had
 * none, and those since 2000. From the IMF's annual reports on exchange arrangements, central banks'
 * own releases and laws (tier A), the Bundesbank's metadata on its exchange-rate statistics, which
 * dates each country's arrangement as the IMF classed it, and Wikipedia last (tier B). The IMF's own
 * changes of label ("stabilised", "crawl-like"; every change dated 30 April 2008) are not events.
 * Same shape as currency-events-official.ts; `replaces` corrects an event held before.
 */
import { book, doc, wiki } from './cite.js';
import type { OfficialEvent } from './currency-events-official.js';

const b = (id: Parameters<typeof book>[0], page: number, ...quote: string[]) =>
	book(id, page, quote);
const d = (id: string, ...quote: string[]) => doc(id, quote);
const w = (article: string, ...quote: string[]) => wiki(article, quote);

export const MODERN_EVENTS: OfficialEvent[] = [
	{
		record: 'R117-ALL-1991-09-10',
		event: {
			currency: 'ALL',
			date: '1991-09-10',
			kind: 'peg',
			tier: 'A',
			rate: 30,
			against: 'XEU',
			text: 'Pegged to the ECU at 30 lekë.'
		},
		cites: [
			b('imf-areaer-1992', 6, 'fixed against the ECU at lek 30 per ECU1 on September 10, 1991')
		]
	},
	{
		record: 'R117-ALL-1992-01-20',
		event: {
			currency: 'ALL',
			date: '1992-01-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 62,
			against: 'XEU',
			text: 'Devalued, from 30 to 62 lekë to the ECU.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				6,
				'fixed against the ECU at lek 30 per ECU1 on September 10, 1991',
				'at lek 62 per ECU1 on January 20,1992'
			)
		]
	},
	{
		record: 'R117-ALL-1992-07-01',
		event: {
			currency: 'ALL',
			date: '1992-07-01',
			kind: 'float',
			tier: 'A',
			text: 'The peg to the ECU ended and the lek left to the market.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				7,
				'July 1. The official exchange rate, which had been pegged to the ECU, was abolished, and the exchange rate was allowed to be determined by market forces'
			)
		]
	},
	{
		record: 'R117-AMD-2009-03-03',
		event: {
			currency: 'AMD',
			date: '2009-03-03',
			kind: 'float',
			tier: 'A',
			text: 'The dram returned to a float and fell by about 22%.'
		},
		cites: [
			b(
				'imf-cr-09-140',
				101,
				'On March 3, the Central Bank of Armenia (CBA) announced a return to the floating exchange rate regime',
				'a depreciation of about 22 percent'
			)
		]
	},
	{
		record: 'R117-AOA-2016',
		event: {
			currency: 'AOA',
			date: '2016',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged again to the US dollar, in April.'
		},
		cites: [
			b(
				'imf-angola-2018',
				39,
				'The central bank repegged the currency against the U.S. dollar in April 2016.'
			)
		]
	},
	{
		record: 'R117-AOA-2018-01-09',
		event: {
			currency: 'AOA',
			date: '2018-01-09',
			kind: 'float',
			tier: 'A',
			text: 'The peg to the US dollar given up, in January.'
		},
		cites: [
			b(
				'imf-angola-2018',
				27,
				'The BNA exited the peg to the U.S. dollar in January 2018 and adopted greater exchange rate flexibility.'
			),
			b('bundesbank-metadata', 8, '15 April 2016 - 8 January 2018: Stabilised arrangement')
		]
	},
	{
		record: 'R117-ARS-2002-01-10',
		event: {
			currency: 'ARS',
			date: '2002-01-10',
			kind: 'devaluation',
			tier: 'A',
			rate: 1.4,
			against: 'USD',
			text: 'Convertibility ended; the official market’s rate set at 1.40 pesos to the US dollar, from 1.'
		},
		cites: [
			d(
				'decreto-71-2002',
				'Publicada en el Boletín Oficial: 10-01-2002',
				'las realizará a la relación de cambio de PESOS UNO CON CUARENTA CENTAVOS ($ 1,40) por cada unidad de DOLARES ESTADOUNIDENSES'
			)
		]
	},
	{
		record: 'R117-ARS-2002-02-11',
		replaces: 'ARS 2002 float',
		event: {
			currency: 'ARS',
			date: '2002-02-11',
			kind: 'float',
			tier: 'A',
			text: 'The official rate of 1.40 given up for a single free market; the peso fell to four to the dollar.'
		},
		cites: [
			d(
				'decreto-260-2002',
				'Sanción: 08-02-2002',
				'Las operaciones de cambio en divisas extranjeras serán realizadas al tipo de cambio que sea libremente pactado'
			),
			b(
				'bundesbank-metadata',
				11,
				'19 March 1991 - 10 February 2002: Pegged to the US dollar',
				'11 February 2002 - 31 May 2006: Managed floating'
			)
		]
	},
	{
		record: 'R117-ARS-2015-12-17',
		event: {
			currency: 'ARS',
			date: '2015-12-17',
			kind: 'float',
			tier: 'A',
			text: 'The managed rate given up and the peso left to float, as exchange controls were lifted.'
		},
		cites: [
			b('imf-areaer-2016', 9, 'Argentina Floating Crawl-like Floating December 17, 2015'),
			b(
				'imf-areaer-2017',
				19,
				'Argentina removed the restrictive exchange regime put in place in 2011'
			)
		]
	},
	{
		record: 'R117-ARS-2025-04-11',
		replaces: 'ARS 2025-04-14 float',
		event: {
			currency: 'ARS',
			date: '2025-04-11',
			kind: 'float',
			tier: 'A',
			text: 'Floats within a band of 1,000 to 1,400 to the US dollar, its limits moved apart by 1% a month, under an IMF agreement.'
		},
		cites: [
			d(
				'bcra-bandas',
				'se puso en marcha el 11 de abril de 2025 y estableció un rango de $/USD 1.000 a 1.400, en el cual el tipo de cambio fluctúa libremente'
			)
		]
	},
	{
		record: 'R117-AWG-1986-01-01',
		event: {
			currency: 'AWG',
			date: '1986-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 1.79,
			against: 'USD',
			text: 'The florin introduced, pegged to the US dollar at 1.79, as the Netherlands Antillean guilder was.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				18,
				'The currency of Aruba is the Aruban Florin, which is pegged to the U.S. dollar at Af. 1.7900 = US$1'
			),
			b('bundesbank-metadata', 15, 'Since June 1940: Pegged to the US dollar')
		]
	},
	{
		record: 'R117-AZN-2011-01-20',
		event: {
			currency: 'AZN',
			date: '2011-01-20',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the US dollar, in place of a basket of the dollar and the euro.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				18,
				'Effective January 20, 2011, the peg against the euro-dollar basket was abandoned, and a bilateral peg against the U.S. dollar was adopted'
			)
		]
	},
	{
		record: 'R117-AZN-2015-02-21',
		event: {
			currency: 'AZN',
			date: '2015-02-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 1.05,
			against: 'USD',
			text: 'Devalued to 1.05 manats to the US dollar, as oil prices fell.'
		},
		cites: [
			b(
				'cbar-annual-2015',
				36,
				'set the exchange rate of USD against AZN at AZN 1.05 as of 21 February 2015'
			)
		]
	},
	{
		record: 'R117-AZN-2015-12-21',
		event: {
			currency: 'AZN',
			date: '2015-12-21',
			kind: 'float',
			tier: 'A',
			text: 'The central bank moved to a managed float.'
		},
		cites: [b('cbar-annual-2015', 37, 'decided to move to managed float on 21 December 2015')]
	},
	{
		record: 'R117-BAM-1999-01-01',
		event: {
			currency: 'BAM',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'B',
			text: 'Pegged to the euro, in place of the Deutsche Mark, at the same value.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				34,
				'1 August 1994 - 31 December 1998: Pegged to the Deutsche Mark',
				'Since 1 January 1999: Pegged to the euro'
			)
		]
	},
	{
		record: 'R117-BDT-2003-05-31',
		event: {
			currency: 'BDT',
			date: '2003-05-31',
			kind: 'float',
			tier: 'A',
			text: 'The taka allowed to float: Bangladesh Bank no longer set a band for its dealings.'
		},
		cites: [
			b(
				'imf-cr-03-205',
				11,
				'effective May 31, 2003, BB announced that it would no longer set a band for its foreign exchange transactions, thus effectively allowing the taka to float'
			)
		]
	},
	{
		record: 'R117-BGL-1999-01-01',
		event: {
			currency: 'BGL',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 1955.83,
			against: 'EUR',
			text: 'The euro took the place of the Deutsche Mark as the currency board’s anchor.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				142,
				'Effective January 1, 1999, the euro replaced the deutsche mark as a peg at the rate of lev 1,955.83'
			)
		]
	},
	{
		record: 'R117-BGN-2020-07-10',
		replaces: 'BGN 2020-07-10 peg',
		event: {
			currency: 'BGN',
			date: '2020-07-10',
			kind: 'peg',
			tier: 'A',
			rate: 1.95583,
			against: 'EUR',
			text: 'The lev included in ERM II, its central rate 1.95583 to the euro, the rate of its currency board.'
		},
		cites: [
			d(
				'ecb-2020-07-10-bulgaria',
				'The central rate of the Bulgarian lev is set at 1 euro = 1.95583 leva',
				'10 July 2020'
			)
		]
	},
	{
		record: 'R117-BHD-2001',
		event: {
			currency: 'BHD',
			date: '2001',
			kind: 'peg',
			tier: 'B',
			rate: 0.376,
			against: 'USD',
			text: 'The rate of 0.376 dinars to the US dollar, long held in practice, made official.'
		},
		cites: [
			w(
				'Bahraini dinar',
				'This rate was made official in 2001 via Decree',
				'In practice, it is fixed at $1 USD = 0.376 BHD'
			)
		]
	},
	{
		record: 'R117-BIF-2002-08-28',
		event: {
			currency: 'BIF',
			date: '2002-08-28',
			kind: 'devaluation',
			tier: 'A',
			rate: 1062,
			against: 'USD',
			text: 'Fell from 885 to 1,062 to the US dollar at an official auction, when import limits were lifted.'
		},
		cites: [
			b(
				'imf-burundi-2002',
				16,
				'on August 28, 2002. The auction conducted on that day resulted in an exchange rate of FBu 1,062 per U.S. dollar, compared with a rate of FBu 885 in the previous auction'
			)
		]
	},
	{
		record: 'R117-BIF-2023-05-04',
		event: {
			currency: 'BIF',
			date: '2023-05-04',
			kind: 'devaluation',
			tier: 'A',
			rate: 2875.16,
			against: 'USD',
			text: 'The official rate tied to the new interbank market, taking it from 2,081 to 2,875 francs to the US dollar.'
		},
		cites: [
			b(
				'imf-burundi-2023',
				16,
				'On May 4, 2023, the BRB announced that the official ER will be calculated as the weighted average of the previous day’s transactions on the MID',
				'an automatic official ER depreciation of about 38 percent from BIF 2081 per US$ to BIF 2875.16 per US$'
			)
		]
	},
	{
		record: 'R117-BND-1973-06-21',
		event: {
			currency: 'BND',
			date: '1973-06-21',
			kind: 'peg',
			tier: 'B',
			rate: 1,
			against: 'SGD',
			text: 'Pegged to the Singapore dollar at par.'
		},
		cites: [
			b('bundesbank-metadata', 38, 'Since 21 June 1973: Pegged to the Singapore dollar'),
			b(
				'imf-areaer-1997',
				132,
				'issued by the Brunei Currency Board (BCB) only against payments in Singapore dollars and at par'
			)
		]
	},
	{
		record: 'R117-BOB-2011-11-02',
		event: {
			currency: 'BOB',
			date: '2011-11-02',
			kind: 'peg',
			tier: 'A',
			rate: 6.96,
			against: 'USD',
			text: 'Held at 6.96 bolivianos to the US dollar (selling), after years of small steps, until June 2026.'
		},
		cites: [
			b(
				'bcb-np42-2011',
				1,
				'1 de noviembre de 2011',
				'la cotización del tipo de cambio de venta del Bolsín se modificó a Bs6,96 por dólar estadounidense'
			),
			b('bundesbank-metadata', 32, '2 November 2011')
		]
	},
	{
		record: 'R117-BOB-2026-06-29',
		event: {
			currency: 'BOB',
			date: '2026-06-29',
			kind: 'float',
			tier: 'A',
			text: 'The fixed rate of 6.96 bolivianos to the US dollar given up for a flexible official rate.'
		},
		cites: [
			b(
				'bcb-tco-2026',
				5,
				'A partir del lunes 29 de junio de 2026, se abandonó definitivamente el régimen de tipo de cambio fijo y se adoptó un régimen cambiario flexible'
			)
		]
	},
	{
		record: 'R117-BRL-1999-01-18',
		replaces: 'BRL 1999 float',
		event: {
			currency: 'BRL',
			date: '1999-01-18',
			kind: 'float',
			tier: 'A',
			text: 'The real left to the market, after the Russian default; its band had been suspended three days before.'
		},
		cites: [
			d(
				'bcb-politica-cambial-1999',
				'6.565, de 18.01.1999, informou',
				'sociedade que, a partir daquela data, deixaria que o mercado definisse a taxa de c'
			)
		]
	},
	{
		record: 'R117-BTN-1974-06-01',
		event: {
			currency: 'BTN',
			date: '1974-06-01',
			kind: 'peg',
			tier: 'A',
			rate: 1,
			against: 'INR',
			text: 'The ngultrum introduced, pegged to the Indian rupee at par.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				106,
				'Since its introduction in 1974 it has been pegged to the Indian rupee, which also circulates in Bhutan, at a rate of Nu 1 = Rs 1'
			),
			b('bundesbank-metadata', 31, 'Since 1 June 1974: Pegged to the Indian rupee')
		]
	},
	{
		record: 'R117-BWP-2004-02-05',
		event: {
			currency: 'BWP',
			date: '2004-02-05',
			kind: 'devaluation',
			tier: 'B',
			text: 'Devalued by 7.5%.'
		},
		// B: the Bank gives the month, a newspaper of 2005 the day.
		cites: [
			d('bank-of-botswana-chronology', 'February 2004', '7.5 percent Pula devaluation'),
			d('mg-pula-2005', 'the last devaluation on February 5 last year was only 7,5%')
		]
	},
	{
		record: 'R117-BWP-2005-05-29',
		event: {
			currency: 'BWP',
			date: '2005-05-29',
			kind: 'devaluation',
			tier: 'B',
			text: 'Devalued by 12%, and then allowed to crawl against its basket.'
		},
		cites: [
			d(
				'bank-of-botswana-chronology',
				'May 2005',
				'12 percent Pula devaluation',
				'Adoption of the crawling band mechanism'
			),
			// B: the paper is of Monday 30 May 2005, so the Sunday is the 29th (derived).
			d('mg-pula-2005', 'on Sunday announced a 12% devaluation of the pula')
		]
	},
	{
		record: 'R117-BYR-2009-01-02',
		event: {
			currency: 'BYR',
			date: '2009-01-02',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 20% against the US dollar, and pegged to a basket of the dollar, the euro and the Russian rouble.'
		},
		cites: [
			b(
				'imf-cr-09-260',
				3,
				'The 20 percent devaluation of the rubel against the U.S. dollar on January 2 and the adoption of a peg to a basket of currencies'
			)
		]
	},
	{
		record: 'R117-BYR-2011-05-24',
		event: {
			currency: 'BYR',
			date: '2011-05-24',
			kind: 'devaluation',
			tier: 'A',
			text: 'The central rate devalued, from 1,054.68 to 1,810 roubles to the currency basket, and the band around it widened.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				18,
				'Effective May 24, 2011, the National Bank of the Republic of Belarus (NBRB) devalued the central exchange rate to 1810 rubels against the currency basket'
			)
		]
	},
	{
		record: 'R117-BYR-2011-10-20',
		replaces: 'BYR 2011-10-20 float',
		event: {
			currency: 'BYR',
			date: '2011-10-20',
			kind: 'float',
			tier: 'A',
			text: 'Left to a managed float, which ended the black market; the rouble fell 42%.',
			rate: undefined,
			against: undefined
		},
		cites: [
			b(
				'imf-areaer-2012',
				18,
				'Effective October 20, 2011, the NBRB devalued the official exchange rate, thereby unifying the official and black market exchange rates at the market rate',
				'introduced a managed floating regime'
			)
		]
	},
	{
		record: 'R117-BYR-2015',
		replaces: 'BYR 2015 devaluation',
		event: {
			currency: 'BYR',
			date: '2015',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued in steps by about 30% against the US dollar, from late December 2014, after the Russian rouble’s fall.'
		},
		cites: [
			b(
				'imf-cr-15-136',
				6,
				'stepwise devaluing the rubel by about 30 percent against the dollar',
				'in late December'
			)
		]
	},
	{
		record: 'R117-CDF-1998',
		event: {
			currency: 'CDF',
			date: '1998',
			kind: 'peg',
			tier: 'A',
			rate: 1.525,
			against: 'USD',
			text: 'The float replaced by a fixed official rate, in August.'
		},
		cites: [
			b(
				'imf-congo-dr-2001',
				40,
				'the floating exchange rate system was replaced (effective August 1998) by a fixed exchange rate system',
				'the official exchange rate was CGF 1.525 per U.S. dollar'
			)
		]
	},
	{
		record: 'R117-CDF-2000',
		event: {
			currency: 'CDF',
			date: '2000',
			kind: 'devaluation',
			tier: 'A',
			rate: 50,
			against: 'USD',
			text: 'The fixed official rate devalued three times, in January, June and October, from 4.5 to 50 to the US dollar.'
		},
		cites: [
			b(
				'imf-congo-dr-2001',
				40,
				'it was subsequently adjusted in September 1998 (1.775), October 1998 (2.45), February 1999 (2.95), April 1999 (4.5), January 2000 (9.0), June 2000 (23.5), and October 2000 (50.0)'
			)
		]
	},
	{
		record: 'R117-CDF-2001-05-26',
		event: {
			currency: 'CDF',
			date: '2001-05-26',
			kind: 'float',
			tier: 'A',
			text: 'Floated, ending the fixed official rate and unifying the exchange rates.'
		},
		cites: [
			b(
				'imf-congo-dr-2001',
				41,
				'the reintroduction of a floating exchange rate system on May 26, 2001 and the unification of the then existing multiple exchange rates'
			)
		]
	},
	{
		record: 'R117-CLP-1999-09-02',
		replaces: 'CLP 1999 float',
		event: {
			currency: 'CLP',
			date: '1999-09-02',
			kind: 'float',
			tier: 'B',
			text: 'Left to float freely, for the first time.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				51,
				'26 September 1982 - 1 September 1999: Exchange rates within a crawling band',
				'2 September 1999 - 19 December 2019: Free floating'
			)
		]
	},
	{
		record: 'R117-CNY-1986-01-01',
		event: {
			currency: 'CNY',
			date: '1986-01-01',
			kind: 'float',
			tier: 'A',
			text: 'The peg to a currency basket replaced by managed floating.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				159,
				'January 1. The exchange arrangement was modified from a system of pegging to a basket of currencies to one of managed floating'
			)
		]
	},
	{
		record: 'R117-CNY-1986-07-05',
		event: {
			currency: 'CNY',
			date: '1986-07-05',
			kind: 'devaluation',
			tier: 'A',
			rate: 3.7036,
			against: 'USD',
			text: 'Devalued by 13.6%, from 3.1983 to 3.7036 yuan to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				25,
				'a change on July 5 from',
				'representing a depreciation of 13.6 percent in terms of the U.S. dollar'
			)
		]
	},
	{
		record: 'R117-CNY-1989-12-16',
		event: {
			currency: 'CNY',
			date: '1989-12-16',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.72,
			against: 'USD',
			text: 'Devalued from 3.72 to 4.72 yuan to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				104,
				'was adjusted from Y 3.72 per US$1 to Y 4.72 per US$1, effective December 16'
			)
		]
	},
	{
		record: 'R117-CNY-1990-11-17',
		event: {
			currency: 'CNY',
			date: '1990-11-17',
			kind: 'devaluation',
			tier: 'A',
			rate: 5.22,
			against: 'USD',
			text: 'Devalued from 4.72 to 5.22 yuan to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				108,
				'November 17. The administered rate of the ren',
				'adjusted to Y 5.22 per US$1 from Y 4.72 per US$1'
			)
		]
	},
	{
		record: 'R117-CNY-1994-01-01',
		event: {
			currency: 'CNY',
			date: '1994-01-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'The official rate unified with the lower swap market rate.'
		},
		cites: [
			b(
				'imf-areaer-1995',
				114,
				'January 1. The official exchange rate and the swap market rate were unified at the prevailing swap market rate'
			)
		]
	},
	{
		record: 'R117-CNY-2010-06-19',
		event: {
			currency: 'CNY',
			date: '2010-06-19',
			kind: 'float',
			tier: 'A',
			text: 'The hold at about 6.83 yuan to the US dollar ended, and the managed float resumed.'
		},
		cites: [
			d(
				'safe-2010-07-30',
				'On June 19, 2010, the Peoples Bank of China announced the decision to further the reform of the RMB exchange rate formation mechanism',
				'RMB 6.83 against the USD, with minor fluctuations, until June 19 of this year'
			)
		]
	},
	{
		record: 'R117-COP-1999-09-25',
		event: {
			currency: 'COP',
			date: '1999-09-25',
			kind: 'float',
			tier: 'A',
			text: 'The crawling band given up for a free float.'
		},
		cites: [
			b(
				'banrep-banda-cambiaria',
				1,
				'El régimen de banda cambiaria estuvo vigente desde enero de 1994 hasta el 24 de septiembre de 1999. A partir del 25 de septiembre de 1999, fue sustituido por un sistema de libre flotación'
			)
		]
	},
	{
		record: 'R117-CRC-2006',
		event: {
			currency: 'CRC',
			date: '2006-10-17',
			kind: 'peg',
			tier: 'B',
			text: 'The crawling peg replaced by a crawling band, at first 3% wide: 514.78 to 530.22 colones to the US dollar.'
		},
		cites: [
			doc('nacion-bandas-2006', [
				'a partir del próximo martes abandonará el modelo cambiario',
				'serán de entre 514,78 y 530,22 colones por dólar'
			]),
			b(
				'cepal-ee-2007-cri',
				2,
				'A mediados de octubre de 2006 se decidió sustituir el régimen de ajuste diario del tipo de cambio nominal del colón',
				'por un régimen de bandas cambiarias de amplitud inicial moderada (3%)'
			)
		]
	},
	{
		record: 'R117-CRC-2015-02-02',
		event: {
			currency: 'CRC',
			date: '2015-02-02',
			kind: 'float',
			tier: 'B',
			text: 'The currency band ended, and a managed float begun.'
		},
		cites: [
			b(
				'eclac-prelim-2015-cri',
				2,
				'rate band regime, which started in 2006, officially ended on 2 February and a managed float was established'
			)
		]
	},
	{
		record: 'R117-CUC-2005-04-09',
		event: {
			currency: 'CUC',
			date: '2005-04-09',
			kind: 'revaluation',
			tier: 'B',
			text: 'Revalued by 8%, from US$1 to US$1.08.'
		},
		cites: [
			d(
				'gonzalez-corzo-2006',
				'increased the value of the convertible peso with respect to the U.S. dollar by 8%, beginning on April 9, 2005, resulting in a new official exchange rate of $1.08/1CUC'
			)
		]
	},
	{
		record: 'R117-CUC-2011-03-15',
		event: {
			currency: 'CUC',
			date: '2011-03-15',
			kind: 'devaluation',
			tier: 'B',
			rate: 1,
			against: 'USD',
			text: 'Devalued, from US$1.08 back to par with the US dollar.'
		},
		cites: [
			w(
				'Cuban convertible peso',
				'its value was increased to US$1.08 in April 2005, but reverted to US$1.00 on 15 March 2011'
			)
		]
	},
	{
		record: 'R117-CUP-2021-01-01',
		event: {
			currency: 'CUP',
			date: '2021-01-01',
			kind: 'devaluation',
			tier: 'B',
			rate: 24,
			against: 'USD',
			text: 'The official rate for state enterprises devalued from 1 to 24 pesos to the US dollar, the rate for the public.'
		},
		cites: [
			w(
				'Cuban peso',
				'From 1 January 2021, Cuba implemented the so-called "Day Zero" of monetary unification',
				'a single official exchange rate of 24 CUP/USD became applicable for both public and private transactions'
			)
		]
	},
	{
		record: 'R117-CUP-2022',
		event: {
			currency: 'CUP',
			date: '2022',
			kind: 'devaluation',
			tier: 'B',
			rate: 120,
			against: 'USD',
			text: 'A second official rate set in August for the public and private businesses, 120 pesos to the US dollar; the state kept 24.'
		},
		cites: [
			b(
				'cepal-bp-2024-cub',
				2,
				'Desde agosto de 2022, el régimen cambiario es un tipo de cambio dual',
				'para las operaciones cambiarias del sector no estatal y los hogares (120 pesos cubanos por dólar)'
			)
		]
	},
	{
		record: 'R117-CVE-1977-03-01',
		event: {
			currency: 'CVE',
			date: '1977-03-01',
			kind: 'peg',
			tier: 'B',
			text: 'Pegged to a basket of currencies, in place of parity with the Portuguese escudo.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				43,
				'Until 28 February 1977: Parity in relation to the Portuguese escudo',
				'1 March 1977 - 31 March 1998: Pegged to a currency basket'
			)
		]
	},
	{
		record: 'R117-CVE-1998-03-30',
		event: {
			currency: 'CVE',
			date: '1998-03-30',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.55,
			against: 'PTE',
			text: 'Pegged to the Portuguese escudo instead of a basket, and devalued from 0.50 to 0.55 escudos.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				179,
				'On March 30, 1998, the Cape Verde escudo was devalued to 0.55 from 0.50 relative to the Portuguese escudo'
			),
			b(
				'imf-areaer-1999',
				182,
				'The basket peg (to mainly European currencies) was replaced with the peg to the Portuguese escudo'
			)
		]
	},
	{
		record: 'R117-CVE-1999-01-01',
		event: {
			currency: 'CVE',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the euro, in place of the Portuguese escudo.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				183,
				'January 1. The peg to the Portuguese escudo was replaced with a peg to the euro'
			)
		]
	},
	{
		record: 'R117-CYP-2005-05-02',
		replaces: 'CYP 2005-05-02 peg',
		event: {
			currency: 'CYP',
			date: '2005-05-02',
			kind: 'peg',
			tier: 'A',
			rate: 0.585274,
			against: 'EUR',
			text: 'The Cypriot pound joined ERM II at 0.585274 to the euro, ahead of adopting it.'
		},
		cites: [d('ecb-pr050502', 'in force as of 2 May 2005', '0.673065 0.585274 0.497483')]
	},
	{
		record: 'R117-CZK-2013-11-07',
		event: {
			currency: 'CZK',
			date: '2013-11-07',
			kind: 'floor',
			tier: 'A',
			rate: 27,
			against: 'EUR',
			text: 'The Czech National Bank undertook to stop the koruna strengthening beyond about 27 to the euro.'
		},
		cites: [
			d(
				'cnb-faq-commitment',
				'to commence foreign exchange interventions, on 7 November 2013',
				'choose to weaken the koruna to CZK 27 to the euro'
			)
		]
	},
	{
		record: 'R117-CZK-2017-04-06',
		event: {
			currency: 'CZK',
			date: '2017-04-06',
			kind: 'float',
			tier: 'A',
			text: 'The Czech National Bank ended its commitment to keep the koruna near 27 to the euro.'
		},
		cites: [
			d(
				'cnb-2017-04-06',
				'6. 4. 2017',
				'the CNB Bank Board decided to end the CNB',
				'This decision takes effect immediately'
			)
		]
	},
	{
		record: 'R117-DKK-1999-01-01',
		event: {
			currency: 'DKK',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 7.46038,
			against: 'EUR',
			text: 'Joined ERM II, the euro in place of the ECU, at 7.46038 kroner with a band of 2.25%.'
		},
		cites: [d('ecb-pr981231-3', 'in force as of 1 January 1999', '7.62824 7.46038 7.29252')]
	},
	{
		record: 'R117-EGP-2001',
		event: {
			currency: 'EGP',
			date: '2001',
			kind: 'peg',
			tier: 'B',
			rate: 3.85,
			against: 'USD',
			text: 'A central rate set against the US dollar, in January.'
		},
		cites: [
			b(
				'massoud-willett-egypt-2014',
				4,
				'In January 2001, the CBE announced the adoption',
				'At that time the ER for the Egyptian Pound was set at 3.85 LE per 1$'
			)
		]
	},
	{
		record: 'R117-EGP-2001-2',
		event: {
			currency: 'EGP',
			date: '2001',
			kind: 'devaluation',
			tier: 'B',
			rate: 4.14,
			against: 'USD',
			text: 'The central rate devalued from 3.85 to 4.14 to the US dollar.'
		},
		cites: [
			b(
				'massoud-willett-egypt-2014',
				4,
				'The second time was on September 2001',
				'The CBE devalued the Egyptian Pound to 4.14 LE per 1$'
			)
		]
	},
	{
		record: 'R117-EGP-2002',
		event: {
			currency: 'EGP',
			date: '2002',
			kind: 'devaluation',
			tier: 'B',
			rate: 4.5,
			against: 'USD',
			text: 'The central rate devalued again, to 4.50 to the US dollar, in January.'
		},
		cites: [
			b('massoud-willett-egypt-2014', 4, 'The third time was in January 2002', '4.5 LE per 1$')
		]
	},
	{
		record: 'R117-EGP-2003-01-29',
		event: {
			currency: 'EGP',
			date: '2003-01-29',
			kind: 'float',
			tier: 'A',
			text: 'Allowed to float.'
		},
		cites: [
			b(
				'imf-egypt-2005',
				35,
				'Effective January 29, 2003, the Egyptian pound was allowed to float.'
			)
		]
	},
	{
		record: 'R117-EGP-2016',
		event: {
			currency: 'EGP',
			date: '2016',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 13% against the US dollar, in March.'
		},
		cites: [
			b(
				'imf-egypt-2017',
				7,
				'In March 2016 the official exchange rate of the pound against the U.S. dollar was devalued by 13 percent.'
			)
		]
	},
	{
		record: 'R117-EGP-2016-11-03',
		event: {
			currency: 'EGP',
			date: '2016-11-03',
			kind: 'float',
			tier: 'A',
			rate: 13,
			against: 'USD',
			text: 'Devalued by 32.5%, to 13 to the US dollar, and floated.'
		},
		cites: [
			b(
				'imf-egypt-2017',
				9,
				'On November 3, 2016 the CBE devalued the Egyptian pound by 32.5 percent against the US dollar and allowed the exchange rate to float.',
				'devalued the official exchange rate to EGP/$13'
			)
		]
	},
	{
		record: 'R117-EGP-2022-03-21',
		event: {
			currency: 'EGP',
			date: '2022-03-21',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by around 15%.'
		},
		cites: [
			b(
				'imf-egypt-2023',
				6,
				'On March 21, the CBE allowed the EGP to devalue by around 15 percent'
			),
			b('imf-egypt-2023', 49, 'On March 21, 2022, the pound depreciated by 16 percent')
		]
	},
	{
		record: 'R117-EGP-2022-10-27',
		event: {
			currency: 'EGP',
			date: '2022-10-27',
			kind: 'float',
			tier: 'A',
			text: 'A flexible rate announced, and the pound fell by 23% by 7 November.'
		},
		cites: [
			b(
				'imf-egypt-2023',
				49,
				'On October 27, 2022, the CBE made an announcement to move to a durably flexible exchange rate regime, after which the pound depreciated by 23 percent (October 26 to November 7).'
			)
		]
	},
	{
		record: 'R117-EGP-2024-03-06',
		event: {
			currency: 'EGP',
			date: '2024-03-06',
			kind: 'float',
			tier: 'A',
			text: 'Fell by 38% as the official and parallel rates were unified under a flexible rate.'
		},
		cites: [
			b(
				'imf-egypt-2024',
				7,
				'When exchange rate unification began on March 6, the official exchange rate of the Egyptian pound against the U.S. dollar depreciated by 38 percent'
			),
			b(
				'imf-egypt-2024',
				6,
				'The exchange rate was unified in March 2024 as part of a shift to a flexible exchange rate regime'
			)
		]
	},
	{
		record: 'R117-ERN-1998-05-01',
		event: {
			currency: 'ERN',
			date: '1998-05-01',
			kind: 'float',
			tier: 'A',
			text: 'Left to the market, as exchange bureaux were licensed.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				308,
				'May 1. The exchange rate of the Eritrean nakfa became market determined'
			)
		]
	},
	{
		record: 'R117-ERN-2001',
		event: {
			currency: 'ERN',
			date: '2001',
			kind: 'devaluation',
			tier: 'A',
			rate: 13.8,
			against: 'USD',
			text: 'Fell by almost 35%, in September, when the foreign exchange market was freed, then was held near the new rate.'
		},
		cites: [
			b(
				'imf-eritrea-2003',
				48,
				'After freeing the foreign exchange market, the nakfa immediately depreciated by almost 35 percent in September 2001 to around ERN 13.8 per U.S. dollar.',
				'Since then, the official exchange rate has remained virtually unchanged'
			)
		]
	},
	{
		record: 'R117-ERN-2005',
		event: {
			currency: 'ERN',
			date: '2005',
			kind: 'peg',
			tier: 'B',
			text: 'The dual exchange rates unified and fixed to the US dollar.'
		},
		cites: [d('monetary-frameworks-eritrea', '2005 dual exchange rates unified and fixed vs USD')]
	},
	{
		record: 'R117-ETB-2010-09-01',
		event: {
			currency: 'ETB',
			date: '2010-09-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 16.5%.'
		},
		cites: [
			b('imf-ethiopia-2010', 4, 'The authorities devalued the Birr by 16.5 percent on September 1'),
			b('imf-ethiopia-2010', 21, 'Exchange rate adjustment on September 1, 2010')
		]
	},
	{
		record: 'R117-ETB-2017',
		event: {
			currency: 'ETB',
			date: '2017',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15% against the US dollar, in October.'
		},
		cites: [
			b(
				'imf-ethiopia-2018',
				2,
				'In October 2017, the National Bank of Ethiopia (NBE) devalued the birr by 15 percent relative to the U.S. dollar'
			)
		]
	},
	{
		record: 'R117-ETB-2024-07-29',
		event: {
			currency: 'ETB',
			date: '2024-07-29',
			kind: 'float',
			tier: 'A',
			text: 'The managed rate given up for one set by the market.'
		},
		cites: [
			b(
				'nbe-reform-2024',
				1,
				'REFORM OF THE FOREIGN EXCHANGE REGIME WITH IMMEDIATE EFFECT 29 July 2024',
				'The reform introduces a competitive, market-based determination of the exchange rate'
			)
		]
	},
	{
		record: 'R117-FJD-1987-06-29',
		event: {
			currency: 'FJD',
			date: '1987-06-29',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 17.8% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				56,
				'6/29/87 Depreciation Fiji dollar devalued 17.8 percent against basket of currencies to which it is pegged'
			)
		]
	},
	{
		record: 'R117-FJD-1987-10-07',
		event: {
			currency: 'FJD',
			date: '1987-10-07',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15.25% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				56,
				'10/7/87 Depreciation Fiji dollar devalued 15.25 percent against reference basket'
			)
		]
	},
	{
		record: 'R117-FJD-2009-04-15',
		event: {
			currency: 'FJD',
			date: '2009-04-15',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 20%.'
		},
		cites: [
			d(
				'rbf-press-2009-16',
				'15 April 2009',
				'The Fiji Dollar is devalued by 20 percent with immediate effect'
			)
		]
	},
	{
		record: 'R117-GEL-1998-12-07',
		event: {
			currency: 'GEL',
			date: '1998-12-07',
			kind: 'float',
			tier: 'A',
			text: 'The National Bank stopped supporting the lari and let it float.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				342,
				'Effective December 7, 1998, the National Bank of Georgia (NBG) ceased to intervene in the foreign exchange market and allowed the exchange rate of the lari to float'
			)
		]
	},
	{
		record: 'R117-GMD-2015-05-04',
		event: {
			currency: 'GMD',
			date: '2015-05-04',
			kind: 'peg',
			tier: 'A',
			text: 'The exchange rate fixed by presidential directive, at a level overvalued by more than 20%.'
		},
		cites: [
			b(
				'imf-gambia-2015',
				7,
				'issued a directive in early May fixing the exchange rate at a level overvalued by more than 20 percent compared with prevailing market rates'
			),
			b('imf-gambia-2015', 6, 'with the most recent issued on May 4th 2015')
		]
	},
	{
		record: 'R117-GNF-1986-06-01',
		event: {
			currency: 'GNF',
			date: '1986-06-01',
			kind: 'float',
			tier: 'A',
			text: 'The official rate merged with the rate of the weekly auctions.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				243,
				'June 1. The exchange markets were unified; the "first window" was eliminated, and the weekly auction rate was made applicable to all transactions'
			)
		]
	},
	{
		record: 'R117-GNF-2005-03-01',
		event: {
			currency: 'GNF',
			date: '2005-03-01',
			kind: 'float',
			tier: 'A',
			text: 'Floated, in place of rates set at official auctions.'
		},
		cites: [
			b('imf-guinea-2006', 3, 'Guinea adopted a floating exchange rate regime on March 1, 2005'),
			b('imf-guinea-2006', 54, 'abandoned the foreign exchange rate auction mechanism')
		]
	},
	{
		record: 'R117-GRD-1998-03-16',
		event: {
			currency: 'GRD',
			date: '1998-03-16',
			kind: 'peg',
			tier: 'A',
			text: 'Joined the ERM of the European Monetary System, at a central rate some 12% below the market’s.'
		},
		cites: [
			b(
				'ec-convergence-2000',
				26,
				'The Greek drachma entered the exchange rate mechanism (ERM) on 16 March 1998',
				'the central rate of the drachma against the DEM was set some 12.4% below the average market rate in the ten preceding days'
			)
		]
	},
	{
		record: 'R117-GRD-1999-01-01',
		event: {
			currency: 'GRD',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 353.109,
			against: 'EUR',
			text: 'Joined ERM II, at 353.109 drachmas to the euro.'
		},
		cites: [d('ecb-pr981231-3', 'in force as of 1 January 1999', '406.075 353.109 300.143')]
	},
	{
		record: 'R117-GRD-2000-01-17',
		event: {
			currency: 'GRD',
			date: '2000-01-17',
			kind: 'revaluation',
			tier: 'A',
			rate: 340.75,
			against: 'EUR',
			text: 'Its ERM II central rate raised by 3.5%, to 340.750 drachmas to the euro.'
		},
		cites: [
			d(
				'ecb-pr000117',
				'Further to the decision taken on 15 January 2000',
				'in force as of 17 January 2000',
				'391.863 340.750 289.638'
			)
		]
	},
	{
		record: 'R117-HRK-2020-07-10',
		replaces: 'HRK 2020-07-10 peg',
		event: {
			currency: 'HRK',
			date: '2020-07-10',
			kind: 'peg',
			tier: 'A',
			rate: 7.5345,
			against: 'EUR',
			text: 'The kuna included in ERM II at 7.53450 to the euro.'
		},
		cites: [
			d(
				'ecb-2020-07-10-croatia',
				'The central rate of the Croatian kuna is set at 1 euro = 7.53450 kuna',
				'10 July 2020'
			)
		]
	},
	{
		record: 'R117-HUF-1991-01-07',
		event: {
			currency: 'HUF',
			date: '1991-01-07',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15%.'
		},
		cites: [d('mnb-forint-devaluations', '7 January 1991 15.0%')]
	},
	{
		record: 'R117-HUF-1991-11-08',
		event: {
			currency: 'HUF',
			date: '1991-11-08',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 5.8%.'
		},
		cites: [d('mnb-forint-devaluations', '8 November 1991 5.8%')]
	},
	{
		record: 'R117-HUF-1994-08-05',
		event: {
			currency: 'HUF',
			date: '1994-08-05',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 8%, the largest of seven steps that year.'
		},
		cites: [d('mnb-forint-devaluations', '5 August 1994 8.0%')]
	},
	{
		record: 'R117-HUF-2001-10-01',
		event: {
			currency: 'HUF',
			date: '2001-10-01',
			kind: 'peg',
			tier: 'A',
			text: 'The crawl ended: the forint held within 15% of a fixed central rate to the euro.'
		},
		cites: [
			d(
				'mnb-forint-devaluations',
				'1 October 2001– No devaluation',
				'±15% intervention band remaining unchanged'
			)
		]
	},
	{
		record: 'R117-HUF-2003-06-04',
		event: {
			currency: 'HUF',
			date: '2003-06-04',
			kind: 'devaluation',
			tier: 'A',
			rate: 282.36,
			against: 'EUR',
			text: 'Central rate devalued by 2.26%, to 282.36 to the euro.'
		},
		cites: [
			b('imf-cr-05-213', 38, 'fixed to the euro at Ft. 282.36 per euro, effective June 4, 2003')
		]
	},
	{
		record: 'R117-HUF-2008-02-26',
		event: {
			currency: 'HUF',
			date: '2008-02-26',
			kind: 'float',
			tier: 'A',
			text: 'The band given up, and the forint floated.'
		},
		cites: [
			d(
				'mnb-exchange-rate-regime',
				'With effect from 26 February 2008, the forint exchange rate has been floating freely vis-a-vis the euro'
			)
		]
	},
	{
		record: 'R117-ILS-1988-12-27',
		event: {
			currency: 'ILS',
			date: '1988-12-27',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 4.8% against the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				250,
				'December 27. The new sheqel was devalued by 4.8 percent against the U.S. dollar'
			)
		]
	},
	{
		record: 'R117-ILS-1989-01-03',
		event: {
			currency: 'ILS',
			date: '1989-01-03',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 8% against its currency basket.'
		},
		cites: [b('imf-areaer-1990', 249, 'January 3. The new sheqel was devalued by 8 per')]
	},
	{
		record: 'R117-ILS-2005-06-09',
		event: {
			currency: 'ILS',
			date: '2005-06-09',
			kind: 'float',
			tier: 'A',
			text: 'The band against the currency basket abolished.'
		},
		cites: [
			d(
				'boi-2005-06-09',
				'9.6.2005',
				'with immediate effect the exchange-rate band of the NIS vis-a-vis the currency basket is abolished'
			)
		]
	},
	{
		record: 'R117-IQD-1982-10-17',
		event: {
			currency: 'IQD',
			date: '1982-10-17',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 5%, from 3.3950 to 3.2249 US dollars to the dinar (buying).'
		},
		cites: [
			b(
				'imf-areaer-1983',
				263,
				'October 17. The buying and selling rates of the Iraqi dinar were adjusted',
				'implying a devaluation of 5 percent'
			)
		]
	},
	{
		record: 'R117-IQD-2023-02-08',
		event: {
			currency: 'IQD',
			date: '2023-02-08',
			kind: 'revaluation',
			tier: 'A',
			rate: 1300,
			against: 'USD',
			text: 'Revalued to 1,300 dinars to the US dollar, the rate at which the central bank buys from the finance ministry.'
		},
		cites: [
			d(
				'cbi-2023-02-07',
				'ابتداءً من يوم غد الأربعاء الموافق 2023/2/8',
				'1300 دينار لكل دولار سعر شراء الدولار من وزارة المالية'
			)
		]
	},
	{
		record: 'R117-IRR-1993-03-21',
		event: {
			currency: 'IRR',
			date: '1993-03-21',
			kind: 'float',
			tier: 'A',
			text: 'The official, competitive and floating rates replaced by one rate based on the free market.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				250,
				'March 21. The competitive and the floating exchange rates were abolished'
			)
		]
	},
	{
		record: 'R117-IRR-2002-03-21',
		event: {
			currency: 'IRR',
			date: '2002-03-21',
			kind: 'float',
			tier: 'A',
			text: 'The exchange rates unified under a managed float.'
		},
		cites: [
			b(
				'imf-cr-02-211',
				11,
				'the exchange rate was unified on March 21, 2002',
				'The authorities also adopted a managed floating exchange rate system'
			)
		]
	},
	{
		record: 'R117-IRR-2013-07-03',
		event: {
			currency: 'IRR',
			date: '2013-07-03',
			kind: 'devaluation',
			tier: 'A',
			text: 'The official rate devalued.'
		},
		cites: [
			b(
				'imf-areaer-2014',
				17,
				'Effective July 3, 2013, the rial was devalued and a new official exchange rate was introduced'
			)
		]
	},
	{
		record: 'R117-IRR-2018-04-10',
		event: {
			currency: 'IRR',
			date: '2018-04-10',
			kind: 'devaluation',
			tier: 'B',
			rate: 42000,
			against: 'USD',
			text: 'The official rate devalued from 37,830 to 42,000 rials to the US dollar, and all other rates banned.'
		},
		cites: [d('wb-iran-monitor-2018', 'IRR37,830 to IRR42,000 per USD', 'April 10, 2018')]
	},
	{
		record: 'R117-ISK-1993-06-28',
		event: {
			currency: 'ISK',
			date: '1993-06-28',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 7.5% against its basket of currencies.'
		},
		cites: [b('imf-areaer-1994', 226, 'June 28. The', 'devalued by 7.5 percent against the basket')]
	},
	{
		record: 'R117-ISK-2001-03-28',
		event: {
			currency: 'ISK',
			date: '2001-03-28',
			kind: 'float',
			tier: 'A',
			text: 'Its band abolished, and an inflation target put in its place.'
		},
		cites: [
			b(
				'cbi-declaration-2001',
				1,
				'effective March 28, 2001',
				'the fluctuation limits for the króna are abolished'
			)
		]
	},
	{
		record: 'R117-JOD-1988-10-15',
		event: {
			currency: 'JOD',
			date: '1988-10-15',
			kind: 'float',
			tier: 'A',
			text: 'The dinar allowed to float.'
		},
		cites: [
			b('imf-areaer-1989', 265, 'since October 15,1988, it has been effectively allowed to float')
		]
	},
	{
		record: 'R117-JOD-1989-02-08',
		event: {
			currency: 'JOD',
			date: '1989-02-08',
			kind: 'peg',
			tier: 'A',
			rate: 0.54,
			against: 'USD',
			text: 'Fixed at 0.540 dinars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				265,
				'February 8. The exchange rate for the Jordanian dinar was fixed against the U.S. dollar at JD 0.540 = US$1'
			)
		]
	},
	{
		record: 'R117-JOD-1990-02-17',
		event: {
			currency: 'JOD',
			date: '1990-02-17',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.6729,
			against: 'USD',
			text: 'The exchange rates unified at 0.6729 dinars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				271,
				'February 17. The dual exchange rate system was unified at JD 0.6729 = US$1'
			)
		]
	},
	{
		record: 'R117-KMF-1999-01-01',
		event: {
			currency: 'KMF',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 491.968,
			against: 'EUR',
			text: 'The peg moved from the French franc to the euro, with no change in value.'
		},
		cites: [
			d(
				'banque-de-france-africa',
				'1 euro = 491.968 Comorian francs (KMF)',
				'When it was introduced on 1 January 1999, the single European currency replaced the French franc as the monetary anchor for the CFA and Comorian francs, with no change in parity.'
			)
		]
	},
	{
		record: 'R117-KPW-2002',
		event: {
			currency: 'X-KPL',
			date: '2002',
			kind: 'devaluation',
			tier: 'B',
			rate: 150,
			against: 'USD',
			text: 'The trade rate devalued from 2.15 to 150 won to the US dollar, in the summer.'
		},
		cites: [d('nautilus-dprk-monetary', 'to 150 North Korean won = US$1 on 1 August 2002')]
	},
	{
		record: 'R117-KWD-2003-01-05',
		event: {
			currency: 'KWD',
			date: '2003-01-05',
			kind: 'peg',
			tier: 'A',
			rate: 0.29963,
			against: 'USD',
			text: 'The dinar pegged to the US dollar at 299.63 fils, with margins of 3.5% either way.'
		},
		cites: [
			d(
				'cbk-exchange-rate-policy',
				'Between 5 January 2003 and 19 May 2007, the KD was pegged to the US Dollar',
				'The exchange rate was set at 299.63 fils per dollar with margins of ±3.5%'
			)
		]
	},
	{
		record: 'R117-KWD-2007-05-20',
		replaces: 'KWD 2007-06-16 peg',
		event: {
			currency: 'KWD',
			date: '2007-05-20',
			kind: 'peg',
			tier: 'A',
			text: 'The dinar pegged to an undisclosed weighted basket of currencies again.'
		},
		cites: [
			d(
				'cbk-exchange-rate-policy',
				'Effective 20 May 2007 by virtue of the Decree No. 147/2007, the KD exchange rate was repegged to an undisclosed weighted basket of international currencies'
			)
		]
	},
	{
		record: 'R117-KYD-1974-04-01',
		event: {
			currency: 'KYD',
			date: '1974-04-01',
			kind: 'peg',
			tier: 'B',
			rate: 1 / 1.2,
			against: 'USD',
			text: 'The Cayman Islands dollar pegged to the US dollar, at US$1.20.'
		},
		cites: [
			w(
				'Cayman Islands dollar',
				'1 Cayman Islands dollar = 1.2 U.S. dollars since 1 April 1974, when the Currency Law of 1974 was enacted'
			)
		]
	},
	{
		record: 'R117-KZT-1999-04-05',
		event: {
			currency: 'KZT',
			date: '1999-04-05',
			kind: 'float',
			tier: 'A',
			text: 'The tenge allowed to float freely, in place of its crawling peg.'
		},
		cites: [
			b('imf-cr-00-29', 24, 'April 5, 1999, at the time of the floating of the exchange rate'),
			b(
				'imf-cr-00-29',
				11,
				'jointly announced the adoption of a freely floating exchange rate policy'
			)
		]
	},
	{
		record: 'R117-KZT-2009-02-04',
		event: {
			currency: 'KZT',
			date: '2009-02-04',
			kind: 'devaluation',
			tier: 'B',
			text: 'Devalued by 17.7% against the US dollar.'
		},
		cites: [
			b(
				'kase-weekly-2009-02-11',
				1,
				'Sharp tenge devaluation against USD by 17.7 % made on February 4, 2008'
			),
			b('imf-cr-09-300', 4, 'the central bank devalued the tenge by 20 percent in early February')
		]
	},
	{
		record: 'R117-LAK-1980-01-15',
		event: {
			currency: 'LAK',
			date: '1980-01-15',
			kind: 'revaluation',
			tier: 'A',
			rate: 10,
			against: 'USD',
			text: 'The official rate raised, from 16 to 10 kip to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1981',
				256,
				'January 15. The official exchange rate of the kip was changed from KN 16 = US$1 to KN 10 = US$1'
			)
		]
	},
	{
		record: 'R117-LAK-1987-09-01',
		event: {
			currency: 'LAK',
			date: '1987-09-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 350,
			against: 'USD',
			text: 'Three exchange rates unified at 350 kips to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				55,
				"Lao, People's Democratic Republic",
				'9/1/87 Depreciation Seven official exchange rates in effect',
				'at a level of KN 350 per dollar'
			)
		]
	},
	{
		record: 'R117-LAK-1995',
		event: {
			currency: 'LAK',
			date: '1995',
			kind: 'float',
			tier: 'A',
			text: 'The kip left to float, in September, and the official rate abolished.'
		},
		cites: [
			b(
				'imf-areaer-1996',
				274,
				'In mid-September 1995, a floating exchange rate system was introduced'
			),
			b(
				'imf-areaer-1996',
				275,
				'A floating exchange rate system was adopted. The "official exchange rate" was abolished'
			)
		]
	},
	{
		record: 'R117-LKR-2001-01-23',
		event: {
			currency: 'LKR',
			date: '2001-01-23',
			kind: 'float',
			tier: 'B',
			text: 'The rupee left to float, in place of a crawling band.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				227,
				'1 January 1999 - 22 January 2001: Exchange rates within a crawling band',
				'23 January 2001'
			)
		]
	},
	{
		record: 'R117-LKR-2022-03-07',
		event: {
			currency: 'LKR',
			date: '2022-03-07',
			kind: 'float',
			tier: 'B',
			text: 'The rupee allowed to float, as reserves ran out; its rate was managed again from 12 May.'
		},
		cites: [
			d(
				'wb-sri-lanka-2022',
				'CBSL floated the currency on March 7, 2022 but returned to a managed float on May 12',
				'usable reserves were almost fully depleted'
			)
		]
	},
	{
		record: 'R117-LSL-1980-01-22',
		event: {
			currency: 'LSL',
			date: '1980-01-22',
			kind: 'peg',
			tier: 'A',
			rate: 1,
			against: 'ZAR',
			text: 'The loti introduced, pegged to the South African rand at par.'
		},
		cites: [
			b(
				'imf-areaer-1981',
				260,
				'January 22. A national currency, the maloti, equal in',
				'value to the South African rand was introduced'
			)
		]
	},
	{
		record: 'R117-LTL-2004-06-28',
		replaces: 'LTL 2004-06-28 peg',
		event: {
			currency: 'LTL',
			date: '2004-06-28',
			kind: 'peg',
			tier: 'A',
			rate: 3.4528,
			against: 'EUR',
			text: 'The litas joined ERM II at 3.4528 to the euro, ahead of adopting it.'
		},
		cites: [d('ecb-pr040628', 'with effect from 28 June 2004', '3.97072 3.45280 2.93488')]
	},
	{
		record: 'R117-LVL-1994',
		event: {
			currency: 'LVL',
			date: '1994',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the SDR in February, at 0.7997 lats, at first informally.'
		},
		cites: [
			b(
				'imf-areaer-1997',
				483,
				'The lats is informally pegged to the SDR and, since February 1994, has maintained a constant exchange rate against the SDR of LVL 0.7997 per SDR 1'
			)
		]
	},
	{
		record: 'R117-LVL-2005-01-01',
		event: {
			currency: 'LVL',
			date: '2005-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 0.702804,
			against: 'EUR',
			text: 'The lats’ peg moved from the SDR to the euro, at 0.702804.'
		},
		cites: [
			b(
				'ecb-mb-2005-05',
				2,
				're-pegged from the special drawing right (SDR) to the euro on 1 January 2005',
				'LVL/EUR 0.702804'
			)
		]
	},
	{
		record: 'R117-LVL-2005-05-02',
		replaces: 'LVL 2005-05-02 peg',
		event: {
			currency: 'LVL',
			date: '2005-05-02',
			kind: 'peg',
			tier: 'A',
			rate: 0.702804,
			against: 'EUR',
			text: 'The lats joined ERM II at 0.702804 to the euro, ahead of adopting it.'
		},
		cites: [d('ecb-pr050502', 'in force as of 2 May 2005', '0.808225 0.702804 0.597383')]
	},
	{
		record: 'R117-LYD-2002-01-01',
		replaces: 'LYD 2002 devaluation',
		event: {
			currency: 'LYD',
			date: '2002-01-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'The official rate devalued by half, to 0.6080 SDR, unifying the exchange rates.',
			rate: undefined,
			against: undefined
		},
		cites: [
			d(
				'cbl-exchange-rate-history',
				'On January 1, 2002, the exchange rates of LD were unified by a fifty percent devaluation in the official rate',
				'to SDR 0.6080 per LD'
			)
		]
	},
	{
		record: 'R117-LYD-2003-06-16',
		event: {
			currency: 'LYD',
			date: '2003-06-16',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15%, to 0.5175 SDR.'
		},
		cites: [
			d(
				'cbl-exchange-rate-history',
				'On June 16, 2003, the LD was further devaluated by 15%, to SDR 0.5175 per one LD'
			)
		]
	},
	{
		record: 'R117-LYD-2021-01-03',
		replaces: 'LYD 2021-01-03 devaluation',
		event: {
			currency: 'LYD',
			date: '2021-01-03',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 70%, to 0.1555 SDR.',
			rate: undefined,
			against: undefined
		},
		cites: [
			d(
				'cbl-exchange-rate-history',
				'reduce the value of the Libyan dinar by 70%, so that each Libyan dinar becomes equivalent to 0.1555 Special Drawing Rights Units (SDR). This decision has been in effect since the 3rd of January 2021.'
			)
		]
	},
	{
		record: 'R117-LYD-2025-04-06',
		event: {
			currency: 'LYD',
			date: '2025-04-06',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 13.3%, to 0.1349 SDR.'
		},
		cites: [
			d(
				'cbl-exchange-rate-history',
				'reducing the value of the Libyan dinar by 13.3%, so that each Libyan dinar becomes equivalent to 0.1349 Special Drawing Rights Units (SDRs). This decision has been in effect since the 6th of April 2025.'
			)
		]
	},
	{
		record: 'R117-LYD-2026-01-18',
		event: {
			currency: 'LYD',
			date: '2026-01-18',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 14.7%, to 0.1150 SDR.'
		},
		cites: [
			d(
				'cbl-exchange-rate-history',
				'reducing the value of the Libyan dinar by 14.7%, so that each Libyan dinar becomes equivalent to 0.1150 Special Drawing Rights Units (SDRs). This decision has been in effect since the 18th of January 2026.'
			)
		]
	},
	{
		record: 'R117-MDL-1998-11-02',
		event: {
			currency: 'MDL',
			date: '1998-11-02',
			kind: 'float',
			tier: 'A',
			text: 'The National Bank stopped supporting the leu.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				586,
				'November 2. The NBM announced that it was ceasing its intervention in support of the leu'
			)
		]
	},
	{
		record: 'R117-MKD-1995',
		event: {
			currency: 'MKD',
			date: '1995',
			kind: 'peg',
			tier: 'A',
			text: 'The denar held at a steady rate to the Deutsche Mark, and later to the euro.'
		},
		cites: [
			d(
				'nbrm-bis-2015',
				'This monetary strategy, the NBRM is conducting since the 1995 with fixed exchange rate of Denar, first with Deutsche Mark, and afterward with Euro'
			)
		]
	},
	{
		record: 'R117-MKD-1997',
		event: {
			currency: 'MKD',
			date: '1997',
			kind: 'devaluation',
			tier: 'B',
			text: 'Devalued by 15.5% in the middle of the year, under market pressure, then held steady again.'
		},
		cites: [
			b(
				'wb-fyrm-psmal',
				1,
				'Market pressures forced a 15.5 percent devaluation',
				'the denar in mid-1997, but otherwise the de facto peg was maintained'
			)
		]
	},
	{
		record: 'R117-MMK-2012-04-02',
		event: {
			currency: 'MMK',
			date: '2012-04-02',
			kind: 'float',
			tier: 'A',
			text: 'The official peg to the IMF’s special drawing rights, at 8.50847 kyats, ended for a managed float.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				20,
				'Effective April 2, 2012, the de jure exchange rate arrangement was reclassified to a managed float from a conventional peg to the Special Drawing Right (SDR) at K 8.50847 per SDR, with the elimination of the official exchange rate'
			)
		]
	},
	{
		record: 'R117-MMK-2022',
		event: {
			currency: 'MMK',
			date: '2022',
			kind: 'peg',
			tier: 'B',
			rate: 1850,
			against: 'USD',
			text: 'The reference rate fixed at 1,850 kyats to the US dollar, in April.'
		},
		cites: [
			d(
				'wb-myanmar-2023',
				'The CBM fixed the reference rate of 1,850 kyat per US dollar in April 2022'
			)
		]
	},
	{
		record: 'R117-MMK-2022-08-05',
		event: {
			currency: 'MMK',
			date: '2022-08-05',
			kind: 'devaluation',
			tier: 'B',
			rate: 2100,
			against: 'USD',
			text: 'The reference rate cut from 1,850 to 2,100 kyats to the US dollar.'
		},
		cites: [
			d(
				'tilleke-2022',
				"August 5, 2022, the Central Bank of Myanmar (CBM) adjusted the country's official reference exchange rates",
				'USD 1 to MMK 2,100'
			)
		]
	},
	{
		record: 'R117-MNT-1990',
		event: {
			currency: 'MNT',
			date: '1990',
			kind: 'peg',
			tier: 'A',
			rate: 5.63,
			against: 'USD',
			text: 'Pegged to the US dollar, in July, with a base rate of 5.63.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				322,
				'Since July 1990, the tugrik has been pegged to the U.S. dollar',
				'a "base rate" was established at Tug 5.63 per US$1'
			)
		]
	},
	{
		record: 'R117-MNT-1991-06-10',
		event: {
			currency: 'MNT',
			date: '1991-06-10',
			kind: 'devaluation',
			tier: 'A',
			rate: 40,
			against: 'USD',
			text: 'The commercial and non-commercial rates unified at 40 to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				324,
				'June 10. The commercial and noncommercial exchange rates were unified at Tug 40 per US$1'
			)
		]
	},
	{
		record: 'R117-MNT-1993-05-27',
		event: {
			currency: 'MNT',
			date: '1993-05-27',
			kind: 'float',
			tier: 'A',
			text: 'The tögrög left to float.'
		},
		cites: [
			b('imf-areaer-1994', 336, 'May 27. A unified floating exchange rate system was adopted')
		]
	},
	{
		record: 'R117-MOP-1977',
		event: {
			currency: 'MOP',
			date: '1977',
			kind: 'peg',
			tier: 'B',
			rate: 1.075,
			against: 'HKD',
			text: 'Pegged to the Hong Kong dollar at 1.075 patacas, after the Portuguese escudo was devalued.'
		},
		cites: [
			d(
				'wikipedia-mop',
				'1 Hong Kong dollar = 1977 1.075 patacas 1978 1.0025 patacas 1979 1.0425 patacas 1983 1.03 patacas'
			)
		]
	},
	{
		record: 'R117-MOP-1978',
		event: {
			currency: 'MOP',
			date: '1978',
			kind: 'revaluation',
			tier: 'B',
			rate: 1.0025,
			against: 'HKD',
			text: 'Revalued to 1.0025 patacas to the Hong Kong dollar.'
		},
		cites: [
			d(
				'wikipedia-mop',
				'1 Hong Kong dollar = 1977 1.075 patacas 1978 1.0025 patacas 1979 1.0425 patacas 1983 1.03 patacas'
			)
		]
	},
	{
		record: 'R117-MOP-1979',
		event: {
			currency: 'MOP',
			date: '1979',
			kind: 'devaluation',
			tier: 'B',
			rate: 1.0425,
			against: 'HKD',
			text: 'Devalued to 1.0425 patacas to the Hong Kong dollar.'
		},
		cites: [
			d(
				'wikipedia-mop',
				'1 Hong Kong dollar = 1977 1.075 patacas 1978 1.0025 patacas 1979 1.0425 patacas 1983 1.03 patacas'
			)
		]
	},
	{
		record: 'R117-MOP-1983',
		event: {
			currency: 'MOP',
			date: '1983',
			kind: 'revaluation',
			tier: 'B',
			rate: 1.03,
			against: 'HKD',
			text: 'Revalued to 1.03 patacas to the Hong Kong dollar, the rate since.'
		},
		cites: [
			d(
				'wikipedia-mop',
				'1 Hong Kong dollar = 1977 1.075 patacas 1978 1.0025 patacas 1979 1.0425 patacas 1983 1.03 patacas'
			)
		]
	},
	{
		record: 'R117-MTL-2005-05-02',
		replaces: 'MTL 2005-05-02 peg',
		event: {
			currency: 'MTL',
			date: '2005-05-02',
			kind: 'peg',
			tier: 'A',
			rate: 0.4293,
			against: 'EUR',
			text: 'The Maltese lira joined ERM II at 0.4293 to the euro, ahead of adopting it.'
		},
		cites: [d('ecb-pr050502', 'in force as of 2 May 2005', '0.493695 0.429300 0.364905')]
	},
	{
		record: 'R117-MVR-1985-07-01',
		event: {
			currency: 'MVR',
			date: '1985-07-01',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a trade-weighted basket, at 7.1 rufiyaa to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				9,
				'with effect from July 1, 1985, the Maldivian rufiyaa',
				'was linked to a trade-weighted basket of currencies',
				'the previous level of Rf 7.10 = US$1'
			)
		]
	},
	{
		record: 'R117-MVR-1994',
		event: {
			currency: 'MVR',
			date: '1994',
			kind: 'peg',
			tier: 'A',
			rate: 11.77,
			against: 'USD',
			text: 'Pegged at 11.77 rufiyaa to the US dollar, in October.'
		},
		cites: [
			b(
				'imf-mdv-2001',
				6,
				'pegged to the U.S. dollar at a central rate of 11.77 rufiyaa per dollar since October 1994'
			)
		]
	},
	{
		record: 'R117-MVR-2001-07-25',
		event: {
			currency: 'MVR',
			date: '2001-07-25',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 9%, from 11.77 rufiyaa to the US dollar to 12.75 buying and 12.85 selling.'
		},
		cites: [
			b('imf-mdv-2001', 2, 'On July 25, the rufiyaa was devalued by 9 percent'),
			b(
				'imf-mdv-2001',
				6,
				'12.75 rufiyaa and 12.85 rufiyaa, respectively, with effect from the following day'
			)
		]
	},
	{
		record: 'R117-MVR-2011-04-11',
		event: {
			currency: 'MVR',
			date: '2011-04-11',
			kind: 'devaluation',
			tier: 'A',
			text: 'The peg to the US dollar replaced by a band of 20% either side of 12.85.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				19,
				'Effective April 11, 2011, the Maldives government adopted a new exchange rate regime under which the rufiyaa (Rf) floated within a band of 20% in either direction around a central parity of Rf 12.85 per U.S. dollar'
			)
		]
	},
	{
		record: 'R117-MWK-2012-05-07',
		replaces: 'MWK 2012 devaluation',
		event: {
			currency: 'MWK',
			date: '2012-05-07',
			kind: 'devaluation',
			tier: 'A',
			rate: 250,
			against: 'USD',
			text: 'Devalued from 168 to 250 to the US dollar, and unpegged from it.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				19,
				'Effective May 7, 2012, the Reserve Bank of Malawi (RBM) devalued the kwacha (MK) from MK 168 to MK 250 per U.S. dollar'
			)
		]
	},
	{
		record: 'R117-MWK-2022-05-26',
		event: {
			currency: 'MWK',
			date: '2022-05-26',
			kind: 'devaluation',
			tier: 'B',
			text: 'The official rate devalued by 25%.'
		},
		cites: [
			b(
				'world-bank-malawi-2022',
				29,
				'the RBM decided to cut the official rate by 25 percent in a landmark decision on May 26, 2022'
			)
		]
	},
	{
		record: 'R117-MWK-2023-11-09',
		event: {
			currency: 'MWK',
			date: '2023-11-09',
			kind: 'devaluation',
			tier: 'A',
			rate: 1700,
			against: 'USD',
			text: 'Devalued from 1,180 to 1,700 to the US dollar.'
		},
		cites: [
			b(
				'imf-malawi-2023',
				136,
				'adjusted the exchange rate from the selling rate of MWK 1180.29 to a selling rate of MWK 1700.00 to the US Dollar with effect from November 9, 2023'
			)
		]
	},
	{
		record: 'R117-NAD-1993-09-15',
		event: {
			currency: 'NAD',
			date: '1993-09-15',
			kind: 'peg',
			tier: 'A',
			rate: 1,
			against: 'ZAR',
			text: 'The Namibia dollar introduced, pegged to the South African rand at par.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				350,
				'September 15. The Namibia dollar, pegged to the South African rand at par, was introduced as the national currency'
			)
		]
	},
	{
		record: 'R117-NGN-2014-11-25',
		event: {
			currency: 'NGN',
			date: '2014-11-25',
			kind: 'devaluation',
			tier: 'A',
			rate: 168,
			against: 'USD',
			text: 'The midpoint of the official band moved from 155 to 168 to the US dollar.'
		},
		cites: [
			b(
				'cbn-communique-98',
				16,
				'Move the midpoint of the official window of the foreign exchange market from N155/US$ to N168/US$'
			),
			b('cbn-communique-98', 1, 'Monday 24th and Tuesday 25th November, 2014')
		]
	},
	{
		record: 'R117-NGN-2015',
		event: {
			currency: 'NGN',
			date: '2015-02-18',
			kind: 'devaluation',
			tier: 'A',
			text: 'The official auctions closed, devaluing the official rate by about 18%.'
		},
		// The day is that of the release's file name (180215); its text says “from the date of this press release”.
		cites: [
			b(
				'cbn-rdas-2015',
				1,
				'with effect from the date of this press release, the rDAS/wDAS foreign exchange window at the CBN is hereby closed'
			),
			b(
				'imf-nigeria-2016',
				5,
				'closed the official FX auction window, and channeled those transactions to the interbank market, effectively devaluing the official rate to the interbank rate by about 18 percent (February 2015)'
			)
		]
	},
	{
		record: 'R117-NGN-2020',
		event: {
			currency: 'NGN',
			date: '2020',
			kind: 'devaluation',
			tier: 'A',
			text: 'The official rate devalued by 18% in March, and by 6% in August.'
		},
		cites: [
			b(
				'imf-nigeria-2021',
				8,
				'the current account (CA) remained in deficit in 2020H1',
				'The authorities responded by adjusting the official exchange rate by 18 percent in March and 6 percent in August'
			)
		]
	},
	{
		record: 'R117-NZD-1983-03-08',
		event: {
			currency: 'NZD',
			date: '1983-03-08',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 6% against its weighted basket.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				353,
				'March 8. The New Zealand dollar was devalued by 6 percent against its weighted basket of currencies'
			)
		]
	},
	{
		record: 'R117-PGK-1983-03-08',
		event: {
			currency: 'PGK',
			date: '1983-03-08',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10% against the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				382,
				'March 8. The kina was devalued by 10 percent against the U.S. dollar'
			)
		]
	},
	{
		record: 'R117-PLN-1995-12-22',
		event: {
			currency: 'PLN',
			date: '1995-12-22',
			kind: 'revaluation',
			tier: 'A',
			text: 'Central rate revalued by 6%, with capital flowing in.'
		},
		cites: [b('imf-op-256', 46, 'December 22, 1995 Revaluation of the central parity rate by 6.0%')]
	},
	{
		record: 'R117-PLN-2000-04-12',
		event: {
			currency: 'PLN',
			date: '2000-04-12',
			kind: 'float',
			tier: 'A',
			text: 'The crawling band given up, and the zloty floated.'
		},
		cites: [
			b('imf-op-256', 46, 'April 12, 2000 Formal introduction of the floating exchange rate regime')
		]
	},
	{
		record: 'R117-PLZ-1992-02-26',
		event: {
			currency: 'PLZ',
			date: '1992-02-26',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12% against its basket of currencies, besides the daily crawl.'
		},
		cites: [b('imf-op-256', 46, 'February 26, 1992 The zloty devalued against the basket by 12.0%')]
	},
	{
		record: 'R117-PLZ-1993-08-27',
		event: {
			currency: 'PLZ',
			date: '1993-08-27',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 8% against its basket of currencies, besides the daily crawl.'
		},
		cites: [
			b(
				'imf-op-256',
				46,
				'August 27, 1993 Monthly rate of crawl: 1.6%; the zloty devalued against the basket by 8.0%'
			)
		]
	},
	{
		record: 'R117-QAR-1975-03-19',
		event: {
			currency: 'QAR',
			date: '1975-03-19',
			kind: 'peg',
			tier: 'B',
			text: 'The riyal’s value set in the IMF’s special drawing rights, at 4.7619 riyals with wide margins; in practice it has held to the US dollar at 3.64 since June 1980.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				198,
				'19 March 1975 - 13 June 1980: Flexibility limited vis-a-vis the SDR',
				'Since 14 June 1980: Pegged to the US dollar'
			),
			b('imf-areaer-1981', 344, 'pegged to the SDR at QR 4.7619 = SDR 1')
		]
	},
	{
		record: 'R117-QAR-2001-07-09',
		event: {
			currency: 'QAR',
			date: '2001-07-09',
			kind: 'peg',
			tier: 'B',
			rate: 3.64,
			against: 'USD',
			text: 'The peg of 3.64 riyals to the US dollar made law.'
		},
		cites: [
			w(
				'Qatari riyal',
				'signed by Hamad bin Khalifa Al Thani',
				'on 9 July 2001',
				'pegged against the US dollar at QR 3.64'
			)
		]
	},
	{
		record: 'R117-ROL-1990-02-01',
		event: {
			currency: 'ROL',
			date: '1990-02-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 21,
			against: 'USD',
			text: 'The commercial and non-commercial rates made one, at 21 to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				417,
				'February 1. The commercial and noncommercial',
				'rates against convertible currencies were unified at the level of lei 21 = US$1'
			)
		]
	},
	{
		record: 'R117-ROL-1990-11-01',
		event: {
			currency: 'ROL',
			date: '1990-11-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 35,
			against: 'USD',
			text: 'Devalued to 35 to the US dollar.'
		},
		cites: [b('imf-areaer-1991', 417, 'the peg was set at lei 35 = US$1')]
	},
	{
		record: 'R117-ROL-1991-04-01',
		event: {
			currency: 'ROL',
			date: '1991-04-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 60,
			against: 'USD',
			text: 'Devalued, from 35 to 60 to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				409,
				'April 1. The official exchange rate was depreciated from lei 35 per US$1 to lei 60 per US$1'
			)
		]
	},
	{
		record: 'R117-ROL-1991-11-11',
		event: {
			currency: 'ROL',
			date: '1991-11-11',
			kind: 'devaluation',
			tier: 'A',
			text: 'The official rate unified with the interbank market’s.'
		},
		cites: [b('imf-areaer-1992', 409, 'November 11. The official exchange rate was uni')]
	},
	{
		record: 'R117-ROL-2004-11-02',
		event: {
			currency: 'ROL',
			date: '2004-11-02',
			kind: 'float',
			tier: 'A',
			text: 'Left to a managed float, in place of a guided crawl against the euro.'
		},
		cites: [
			b(
				'imf-wp-05-128',
				5,
				'Romania: Managed float since November 2004; previously, managed crawl against euro within an unannounced band'
			),
			b('bundesbank-metadata', 199, '2 November 2004')
		]
	},
	{
		record: 'R117-RUB-1998-09-02',
		event: {
			currency: 'RUB',
			date: '1998-09-02',
			kind: 'float',
			tier: 'A',
			text: 'The band abolished, and the rouble left to float.'
		},
		cites: [
			b('imf-areaer-1999', 713, 'On September 2, 1998, the CBR abolished the exchange rate band')
		]
	},
	{
		record: 'R117-RUB-2014-11-10',
		event: {
			currency: 'RUB',
			date: '2014-11-10',
			kind: 'float',
			tier: 'A',
			text: 'The band for the rouble against the dollar and the euro abolished, and regular intervention ended.'
		},
		cites: [
			d(
				'cbr-fx-policy-history',
				'From 10 November 2014, the Bank of Russia abolished the exchange rate policy mechanism'
			)
		]
	},
	{
		record: 'R117-RUR-1995-07-06',
		event: {
			currency: 'RUR',
			date: '1995-07-06',
			kind: 'peg',
			tier: 'A',
			text: 'Held within a band, at first 4,300 to 4,900 to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1996',
				403,
				'July 6. A band of Rub 4,300 to Rub 4,900 per $1 was introduced for the official exchange rate'
			)
		]
	},
	{
		record: 'R117-SBD-2012-10-01',
		event: {
			currency: 'SBD',
			date: '2012-10-01',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a basket of currencies, in place of the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-2013',
				16,
				'Effective October 1, 2012, the de jure exchange rate regime is classified as a peg against a basket of currencies'
			)
		]
	},
	{
		record: 'R117-SCR-2007',
		event: {
			currency: 'SCR',
			date: '2007',
			kind: 'devaluation',
			tier: 'A',
			rate: 8,
			against: 'USD',
			text: 'Devalued in steps to 8 to the US dollar, from October 2006 to October 2007.'
		},
		cites: [
			b(
				'imf-seychelles-2008',
				77,
				'From October 2006 to October 2007, the rupee was gradually devalued to SR/US$8, and has been kept at this level since then.'
			)
		]
	},
	{
		record: 'R117-SCR-2008-11-03',
		replaces: 'SCR 2008 devaluation',
		event: {
			currency: 'SCR',
			date: '2008-11-03',
			kind: 'float',
			tier: 'A',
			text: 'The peg to the US dollar given up for a managed float, and the rupee devalued.',
			rate: undefined,
			against: undefined
		},
		cites: [
			b(
				'imf-seychelles-2008',
				3,
				'The de facto exchange regime was a peg to a single currency until a managed float was announced on October 31, effective November 3, 2008'
			)
		]
	},
	{
		record: 'R117-SDG-2012-06-25',
		event: {
			currency: 'SDG',
			date: '2012-06-25',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.42,
			against: 'USD',
			text: 'The official rate devalued from 2.67 to 4.42 to the US dollar.'
		},
		cites: [
			b(
				'imf-sudan-2012',
				18,
				'on June 25, the authorities have allowed for a corrective outright exchange rate depreciation of the CBOS indicative rate from 2.67 to 4.42 SDG/USD'
			)
		]
	},
	{
		record: 'R117-SDG-2018',
		event: {
			currency: 'SDG',
			date: '2018',
			kind: 'devaluation',
			tier: 'B',
			rate: 47.5,
			against: 'USD',
			text: 'The official rate devalued to 18 to the US dollar in January, and to 47.5 in October.'
		},
		cites: [
			d(
				'carnegie-sudan-2018',
				'effective January 2018, the government devalued the pound and unified the official exchange rates at 18 pounds to the dollar'
			),
			b(
				'imf-sudan-2020',
				7,
				'In October 2018, the central bank (official) and commercial bank exchange rates were unified and devalued (from SDG 18/$ to SDG 47.5/$).'
			)
		]
	},
	{
		record: 'R117-SIT-2004-06-28',
		replaces: 'SIT 2004-06-28 peg',
		event: {
			currency: 'SIT',
			date: '2004-06-28',
			kind: 'peg',
			tier: 'A',
			rate: 239.64,
			against: 'EUR',
			text: 'The tolar joined ERM II at 239.64 to the euro, ahead of adopting it.'
		},
		cites: [d('ecb-pr040628', 'with effect from 28 June 2004', '275.586 239.640 203.694')]
	},
	{
		record: 'R117-SKK-1993-07-10',
		event: {
			currency: 'SKK',
			date: '1993-07-10',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10% against the convertible currencies.'
		},
		cites: [
			d(
				'nbs-history-1993-1999',
				'led to the devaluation of the SKK exchange rate with respect to freely convertible currencies by 10 % on July 10'
			)
		]
	},
	{
		record: 'R117-SKK-1998-10-02',
		event: {
			currency: 'SKK',
			date: '1998-10-02',
			kind: 'float',
			tier: 'A',
			text: 'The peg to the mark and the dollar, and its band, given up for a float.'
		},
		cites: [
			d(
				'nbs-historical-rates',
				'On 2 October 1998 the Slovak koruna’s fluctuation band and currency basket peg were abolished'
			)
		]
	},
	{
		record: 'R117-SKK-2007-03-19',
		replaces: 'SKK 2007-03-17 revaluation',
		event: {
			currency: 'SKK',
			date: '2007-03-19',
			kind: 'revaluation',
			tier: 'A',
			rate: 35.4424,
			against: 'EUR',
			text: 'Its ERM II central rate raised 8.5%, to 35.4424 to the euro.'
		},
		cites: [d('ecb-pr070319', 'in force as of 19 March 2007', '40.7588 35.4424 30.1260')]
	},
	{
		record: 'R117-SKK-2008-05-29',
		replaces: 'SKK 2008-05-28 revaluation',
		event: {
			currency: 'SKK',
			date: '2008-05-29',
			kind: 'revaluation',
			tier: 'A',
			rate: 30.126,
			against: 'EUR',
			text: 'Its ERM II central rate raised again, by 17.6%, to 30.1260 to the euro.'
		},
		cites: [d('ecb-pr080529', 'in force as of 29 May 2008', '34.6449 30.1260 25.6071')]
	},
	{
		record: 'R117-SRD-2011-01-20',
		event: {
			currency: 'SRD',
			date: '2011-01-20',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 20% against the US dollar, to a band of 3.25 to 3.35.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				20,
				'Effective January 20, 2011, the authorities devalued the currency by 20% vis-à-vis the U.S. dollar in the official market',
				'a band of Surinamese dollars (SRD) 3.25–3.35 per U.S. dollar'
			)
		]
	},
	{
		record: 'R117-SRD-2015-11-18',
		event: {
			currency: 'SRD',
			date: '2015-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.04,
			against: 'USD',
			text: 'Devalued by 20.6%, from 3.35 to 4.04 dollars to the US dollar (selling).'
		},
		cites: [
			b(
				'cbvs-jaarverslag-2015',
				29,
				'besloot de Bank op 18 november 2015',
				'met 20,6% te devalueren ten opzichte van de oude verkoopkoers van SRD 3,35 per US$',
				'SRD 3,96 en SRD 4,04'
			)
		]
	},
	{
		record: 'R117-SRD-2016-05-10',
		event: {
			currency: 'SRD',
			date: '2016-05-10',
			kind: 'float',
			tier: 'A',
			text: 'Left to the market, after two months of currency auctions.'
		},
		cites: [
			b(
				'sdmo-jaarverslag-2016',
				8,
				'Na deze veilingen 2 maanden te hebben gehouden, is de Centrale Bank van Suriname op 10 mei 2016 overgegaan tot een vrije markt voor de deviezenhandel'
			)
		]
	},
	{
		record: 'R117-SRD-2020-09-22',
		event: {
			currency: 'SRD',
			date: '2020-09-22',
			kind: 'devaluation',
			tier: 'A',
			rate: 14.29,
			against: 'USD',
			text: 'Devalued from 7.52 to 14.29 dollars to the US dollar (selling).'
		},
		cites: [
			b(
				'cbvs-jaarrekening-2018',
				108,
				'werd de verkoopkoers van de Amerikaanse dollar op 22 september 2020 aangepast van SRD 7,520 per USD naar SRD 14,290 per USD'
			)
		]
	},
	{
		record: 'R117-SRD-2021-06-07',
		event: {
			currency: 'SRD',
			date: '2021-06-07',
			kind: 'float',
			tier: 'A',
			text: 'The managed rate given up for a flexible one, with money supply as the anchor instead.'
		},
		cites: [
			b(
				'cbvs-jaarrekening-2018',
				109,
				'De Bank heeft per 7 juni 2021 ingevolge de Resolutie van 3 juni 2021',
				'wisselkoerssysteem verlaten en een flexibel wisselkoerssysteem geadopteerd'
			)
		]
	},
	{
		record: 'R117-SSP-2011',
		event: {
			currency: 'SSP',
			date: '2011',
			kind: 'peg',
			tier: 'A',
			rate: 2.95,
			against: 'USD',
			text: 'Pegged to the US dollar, in September.'
		},
		cites: [
			b(
				'imf-south-sudan-2017',
				50,
				'In September 2011, the Bank of South Sudan (BSS) pegged the exchange rate at 2.95 SSP per U.S. dollar.'
			)
		]
	},
	{
		record: 'R117-SSP-2015-12-15',
		event: {
			currency: 'SSP',
			date: '2015-12-15',
			kind: 'float',
			tier: 'A',
			text: 'The peg to the US dollar given up, and the pound fell by 84%.'
		},
		cites: [
			b(
				'imf-south-sudan-2017',
				51,
				'In mid-December 2015 the authorities introduced a de jure floating exchange rate regime, which led to an 84 percent depreciation of the exchange rate.',
				'effective on December 15, 2015'
			)
		]
	},
	{
		record: 'R117-STD-2010-01-01',
		event: {
			currency: 'STD',
			date: '2010-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 24500,
			against: 'EUR',
			text: 'Pegged to the euro.'
		},
		cites: [
			b('imf-sao-tome-2010', 5, 'pegging the Dobra to the Euro from the beginning of 2010'),
			b('imf-sao-tome-2010', 13, 'the rate was set at Dobra 24,500 per Euro')
		]
	},
	{
		record: 'R117-SZL-1974-09-06',
		event: {
			currency: 'SZL',
			date: '1974-09-06',
			kind: 'peg',
			tier: 'B',
			rate: 1,
			against: 'ZAR',
			text: 'The lilangeni introduced, pegged to the South African rand at par.'
		},
		cites: [
			b('bundesbank-metadata', 83, 'Since 6 September 1974: Pegged to the South African rand'),
			b('imf-areaer-1981', 392, 'pegged to the South African rand at E 1 = R 1')
		]
	},
	{
		record: 'R117-TMM-1998-04-20',
		event: {
			currency: 'TMM',
			date: '1998-04-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 5200,
			against: 'USD',
			text: 'The two rates unified at 5,200 to the US dollar, the official rate devalued by 20%.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				899,
				'On April 20,1998, the dual exchange rate system was unified at manat 5,200 per $1 with a 20% devaluation of the official rate'
			)
		]
	},
	{
		record: 'R117-TMM-2008',
		event: {
			currency: 'TMM',
			date: '2008',
			kind: 'peg',
			tier: 'B',
			text: 'The official and commercial rates unified and the manat pegged to the US dollar, by May.'
		},
		cites: [
			d(
				'monetaryframeworks-turkmenistan',
				'exchange rate unification and reorganisation of forex market over first four months of 2008, with currency then pegged to USD'
			)
		]
	},
	{
		record: 'R117-TMT-2015-01-01',
		event: {
			currency: 'TMT',
			date: '2015-01-01',
			kind: 'devaluation',
			tier: 'B',
			rate: 3.5,
			against: 'USD',
			text: 'Devalued from 2.85 to 3.50 manats to the US dollar.'
		},
		cites: [
			w(
				'Economy of Turkmenistan',
				'On 1 January 2015, the official exchange rate was changed to US$1 to 3.50 manats',
				'the rate was set at US$1 to 2.85 manats'
			)
		]
	},
	{
		record: 'R117-TRL-2001-02-22',
		event: {
			currency: 'TRL',
			date: '2001-02-22',
			kind: 'float',
			tier: 'A',
			text: 'The path set in advance for the lira given up in a banking crisis, and the lira floated.'
		},
		cites: [
			b(
				'cbrt-ar-2001',
				14,
				'The floating exchange rate regime was adopted on February 22, when the exchange rate policy had become unsustainable under existing circumstances'
			)
		]
	},
	{
		record: 'R117-UAH-1998-09-04',
		event: {
			currency: 'UAH',
			date: '1998-09-04',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued: its band moved to 2.5–3.5 to the US dollar, from 1.8–2.25.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				906,
				'Effective September 4,1998, the exchange rate band moved to a new range of Hrv 2.5-3.5 per $1, from the previous band of Hrv 1.8-2.25 per $1'
			)
		]
	},
	{
		record: 'R117-UAH-1999-02-09',
		event: {
			currency: 'UAH',
			date: '1999-02-09',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued again: its band moved to 3.4–4.6 to the US dollar.'
		},
		cites: [
			b('imf-cr-05-15', 45, 'most recently on February 9, 1999, to HRV 3.4–4.6 per U.S. dollar')
		]
	},
	{
		record: 'R117-UAH-2000-02-22',
		replaces: 'UAH 2000 devaluation',
		event: {
			currency: 'UAH',
			date: '2000-02-22',
			kind: 'float',
			tier: 'A',
			text: 'The National Bank of Ukraine confirmed that the hryvnia would float, though it went on managing the rate.'
		},
		cites: [
			b(
				'imf-cr-05-15',
				45,
				'On February 22, 2000, the NBU officially confirmed its intention of allowing the free float of the hryvnia',
				'the authorities intervene regularly to limit fluctuations in the exchange rate'
			)
		]
	},
	{
		record: 'R117-UAH-2005-04-20',
		event: {
			currency: 'UAH',
			date: '2005-04-20',
			kind: 'revaluation',
			tier: 'B',
			rate: 5.05,
			against: 'USD',
			text: 'Revalued by nearly 3%, to 5.05 to the US dollar, against inflation.'
		},
		cites: [
			b(
				'wb-ukraine-dpl-2005',
				7,
				'On April 20, the NBU slowed its purchases',
				'de facto peg to 5.05 hryvnia per U'
			)
		]
	},
	{
		record: 'R117-UAH-2015-02-05',
		event: {
			currency: 'UAH',
			date: '2015-02-05',
			kind: 'float',
			tier: 'A',
			text: 'The central bank stopped its currency auctions, and the official rate fell to the black market’s.'
		},
		cites: [
			b(
				'imf-cr-15-69',
				9,
				'On February 5, in an effort to eliminate the parallel market, the NBU halted its FX auctions allowing the interbank exchange rate to converge to the parallel market rate'
			)
		]
	},
	{
		record: 'R117-UAH-2022-02-24',
		event: {
			currency: 'UAH',
			date: '2022-02-24',
			kind: 'peg',
			tier: 'A',
			rate: 29.25,
			against: 'USD',
			text: 'Fixed at 29.25 to the US dollar, on the day of Russia’s full-scale invasion.'
		},
		cites: [
			b(
				'nbu-ar-2022',
				24,
				'the official hryvnia exchange rate, which was set at UAH 29.25 per USD 1 as of 24 February 2022'
			)
		]
	},
	{
		record: 'R117-UAH-2022-07-21',
		replaces: 'UAH 2022-07-21 devaluation',
		event: {
			currency: 'UAH',
			date: '2022-07-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 36.5686,
			against: 'USD',
			text: 'Devalued from 29.25 to 36.5686 to the US dollar, and fixed there.'
		},
		cites: [
			d(
				'nbu-2022-07-21',
				'the NBU has made a one-time change in the official exchange rate of hryvnia against U.S. dollar and fixed it at UAH/USD 36.5686',
				'comes into force on 21 July 2022'
			)
		]
	},
	{
		record: 'R117-UAH-2023-10-03',
		event: {
			currency: 'UAH',
			date: '2023-10-03',
			kind: 'float',
			tier: 'A',
			text: 'The fixed rate of wartime given up for “managed flexibility”.'
		},
		cites: [
			d(
				'nbu-2023-10-02',
				'Effective 03 October 2023, the NBU is shifting to the regime of managed flexibility of the exchange rate'
			)
		]
	},
	{
		record: 'R117-UYU-2002-06-20',
		replaces: 'UYU 2002 float',
		event: {
			currency: 'UYU',
			date: '2002-06-20',
			kind: 'float',
			tier: 'B',
			text: 'Left to float after a banking crisis; it lost almost half its value in weeks.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				258,
				'31 March 1992 - 19 June 2002: Exchange rates within a crawling band',
				'20 June 2002 - 29 November 2005: Independently floating'
			)
		]
	},
	{
		record: 'R117-UZS-2017-09-05',
		event: {
			currency: 'UZS',
			date: '2017-09-05',
			kind: 'devaluation',
			tier: 'A',
			rate: 8100,
			against: 'USD',
			text: 'The official rate devalued to 8,100 sums to the US dollar.'
		},
		cites: [
			d(
				'cbu-2017-09-04',
				'валютный курс Центрального банка, начиная с 5 сентября 2017 года, устанавливается на уровне 8100 сум за 1 доллар США'
			)
		]
	},
	{
		record: 'R117-VEB-2002-02-13',
		event: {
			currency: 'VEB',
			date: '2002-02-13',
			kind: 'float',
			tier: 'B',
			text: 'The bolívar left to a managed float, in place of a crawling band.'
		},
		cites: [
			b(
				'bundesbank-metadata',
				262,
				'1 January 1999 - 12 February 2002: Exchange rates within a crawling band',
				'13 February 2002 - 4 February 2003: Managed floating'
			)
		]
	},
	{
		record: 'R117-VEB-2003-02-05',
		event: {
			currency: 'VEB',
			date: '2003-02-05',
			kind: 'peg',
			tier: 'A',
			rate: 1600,
			against: 'USD',
			text: 'Fixed at 1,600 bolívares to the US dollar, under new exchange controls.'
		},
		cites: [
			d(
				'convenio-cambiario-2-2003',
				'Caracas, miércoles 5 de febrero de 2003',
				'Se fija el tipo de cambio a partir de la entrada en vigencia del presente convenio',
				'1.600,00) por dólar de los Estados Unidos de América para la venta'
			)
		]
	},
	{
		record: 'R117-VEB-2004-02-09',
		event: {
			currency: 'VEB',
			date: '2004-02-09',
			kind: 'devaluation',
			tier: 'B',
			rate: 1920,
			against: 'USD',
			text: 'Devalued from 1,600 to 1,920 bolívares to the US dollar.'
		},
		cites: [
			d(
				'elcano-balza-2010',
				'on 9 February 2004 President Chávez authorised his first devaluation, by increasing the official dollar rate by 20% to 1,920 bolivares'
			)
		]
	},
	{
		record: 'R117-VEB-2005-03-03',
		event: {
			currency: 'VEB',
			date: '2005-03-03',
			kind: 'devaluation',
			tier: 'B',
			rate: 2150,
			against: 'USD',
			text: 'Devalued from 1,920 to 2,150 bolívares to the US dollar.'
		},
		cites: [
			d(
				'elcano-balza-2010',
				'The second devaluation, which added another 12% to the official dollar-bolivar exchange rate, took place on 3 March 2005',
				'The US dollar went from costing 2,150 bolivares to costing 2.15 bolivares fuertes'
			)
		]
	},
	{
		record: 'R117-VEF-2010-01-08',
		event: {
			currency: 'VEF',
			date: '2010-01-08',
			kind: 'devaluation',
			tier: 'B',
			rate: 4.3,
			against: 'USD',
			text: 'Devalued from 2.15 to 4.30 bolívares fuertes to the US dollar; essential imports kept a rate of 2.60.'
		},
		cites: [
			d(
				'elcano-balza-2010',
				'Friday 8 January 2010 that the official US dollar exchange rate would increase from 2.15 bolivares fuertes to 2.60 for essential goods and services, and to 4.30 for the rest'
			)
		]
	},
	{
		record: 'R117-VEF-2011-01-11',
		replaces: 'VEF 2011-01-04 peg',
		event: {
			currency: 'VEF',
			date: '2011-01-11',
			kind: 'peg',
			tier: 'A',
			rate: 4.3,
			against: 'USD',
			text: 'The rate of 2.60 for essential imports ended; the official rate unified at 4.30 bolívares fuertes to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				21,
				'Effective January 11, 2011, the Central Bank of Venezuela unified the official exchange rate at Bs 4.30 per U.S. dollar from Bs 4.30 and Bs 2.60 per U.S. dollar'
			)
		]
	},
	{
		record: 'R117-VEF-2013-02-08',
		replaces: 'VEF 2013-02-13 devaluation',
		event: {
			currency: 'VEF',
			date: '2013-02-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 6.3,
			against: 'USD',
			text: 'Devalued from 4.30 to 6.30 bolívares fuertes to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-2014',
				18,
				'Effective February 8, 2013, the official bolívar–U.S. dollar exchange rate was devalued to Bs 6.30 from Bs 4.30 per U.S. dollar'
			)
		]
	},
	{
		record: 'R117-VND-1989-03-13',
		event: {
			currency: 'VND',
			date: '1989-03-13',
			kind: 'devaluation',
			tier: 'A',
			rate: 4500,
			against: 'USD',
			text: 'The two official rates, 900 and 3,500 dong to the US dollar, unified at 4,500.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				539,
				'March 13. The two official exchange rates',
				'were unified and depreciated to D 4,500 per US$1'
			)
		]
	},
	{
		record: 'R117-VND-2011-02-11',
		event: {
			currency: 'VND',
			date: '2011-02-11',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 9.3% against the US dollar, and the band narrowed to 1%.'
		},
		cites: [
			b(
				'imf-areaer-2012',
				21,
				'Effective February 11, 2011, the State Bank of Vietnam (SBV) devalued the dong by increasing the average interbank exchange rate by 9.3% against the U.S. dollar'
			)
		]
	},
	{
		record: 'R117-VUV-1981-09-10',
		event: {
			currency: 'VUV',
			date: '1981-09-10',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the IMF’s special drawing rights at 106.20 vatu, in place of the French franc.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				465,
				'September 10. The exchange arrangement was changed from a system based on pegging to the French franc to a system based on pegging to the SDR',
				'the vatu has been pegged to the SDR at the rate of VT 106.20 = SDR 1'
			)
		]
	},
	{
		record: 'R117-VUV-1984-03-12',
		event: {
			currency: 'VUV',
			date: '1984-03-12',
			kind: 'revaluation',
			tier: 'A',
			text: 'Revalued by 5.6%, from 106.20 to 100.60 vatu to the IMF’s special drawing right.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				519,
				'March 12. The exchange rate of the vatu was changed from VT 106.20 = SDR 1 to VT 100.60',
				'representing a revaluation of 5.6 percent'
			)
		]
	},
	{
		record: 'R117-VUV-1986-02-13',
		event: {
			currency: 'VUV',
			date: '1986-02-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 9.8%, from 110 to 122 vatu to the IMF’s special drawing right.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				520,
				'February 13. The Central Bank of Vanuatu adjusted the exchange rate of the vatu from VT 110 per SDR 1 to VT 122 per SDR 1, representing a devaluation of 9.8 percent'
			)
		]
	},
	{
		record: 'R117-VUV-1986-10-23',
		event: {
			currency: 'VUV',
			date: '1986-10-23',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 14.1%, from 122 to 142 vatu to the IMF’s special drawing right.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				521,
				'October 23. The Central Bank of Vanuatu adjusted the exchange rate of the vatu from VT 122 per SDR 1 to VT 142 per SDR 1, representing a devaluation of 14.1 percent'
			)
		]
	},
	{
		record: 'R117-VUV-1988-02-05',
		event: {
			currency: 'VUV',
			date: '1988-02-05',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a basket of currencies, whose weights are not published, in place of the IMF’s special drawing rights.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				523,
				'February 5. The SDR-peg arrangement was replaced by a peg to an undisclosed transactions',
				'weighted basket of currencies'
			)
		]
	},
	{
		record: 'R117-X-SYL-2022',
		event: {
			currency: 'X-SYL',
			date: '2022',
			kind: 'devaluation',
			tier: 'B',
			rate: 3015,
			against: 'USD',
			text: 'The official rate devalued twice, to 3,015 pounds to the US dollar.'
		},
		cites: [
			b(
				'wb-syria-2022',
				32,
				'the CBS has devalued the Syrian pound twice since early 2022, with the latest official exchange rate recording SYP 3,015 per dollar'
			)
		]
	},
	{
		record: 'R117-X-SYL-2023',
		event: {
			currency: 'X-SYL',
			date: '2023',
			kind: 'devaluation',
			tier: 'B',
			rate: 6532,
			against: 'USD',
			text: 'The rate for banks devalued to 6,532 pounds to the US dollar in April, the second cut of the year.'
		},
		cites: [
			b(
				'wb-syria-2023',
				32,
				'in early April, setting it at SYP 6,532/US$',
				'This marked the second devalua'
			)
		]
	},
	{
		record: 'R117-X-VEL-2018-08-21',
		event: {
			currency: 'X-VEL',
			date: '2018-08-21',
			kind: 'devaluation',
			tier: 'B',
			rate: 59.85,
			against: 'USD',
			text: 'Devalued by 96%, from 2.48 to 59.85 sovereign bolívares to the US dollar, the day after their introduction.'
		},
		cites: [d('frb-h10-venezuela', '20-AUG-18 2.4821', '21-AUG-18 59.8500')]
	},
	{
		record: 'R117-X-ZWN-2007-09-06',
		event: {
			currency: 'X-ZWN',
			date: '2007-09-06',
			kind: 'devaluation',
			tier: 'B',
			rate: 30000,
			against: 'USD',
			text: 'The official rate devalued to 30,000 to the US dollar.'
		},
		cites: [
			w(
				'Zimbabwean dollar (1980–2009)',
				'On 6 September 2007, the Zimbabwe dollar was devalued again by 92%',
				'creating an official exchange rate of ZW$30000 to US$1'
			)
		]
	},
	{
		record: 'R117-XAF-1999-01-01',
		event: {
			currency: 'XAF',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 655.957,
			against: 'EUR',
			text: 'The peg moved from the French franc to the euro, with no change in value.'
		},
		cites: [
			d(
				'banque-de-france-africa',
				'1 euro = 655.957 CFA francs (XAF/XOF)',
				'When it was introduced on 1 January 1999, the single European currency replaced the French franc as the monetary anchor for the CFA and Comorian francs, with no change in parity.'
			)
		]
	},
	{
		record: 'R117-XOF-1999-01-01',
		event: {
			currency: 'XOF',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 655.957,
			against: 'EUR',
			text: 'The peg moved from the French franc to the euro, with no change in value.'
		},
		cites: [
			d(
				'bceao-cfa-history',
				'Pegging of the CFA F to the euro',
				'January 1st, 1999',
				'CFA F 655.957 = 1euro'
			)
		]
	},
	{
		record: 'R117-YER-1995-03-29',
		event: {
			currency: 'YER',
			date: '1995-03-29',
			kind: 'devaluation',
			tier: 'A',
			rate: 50.04,
			against: 'USD',
			text: 'The official rate devalued by 76%, from 12 to 50.04 rials to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1996',
				529,
				'March 29. The number of exchange rates used in Yemen was reduced from five to three',
				'was devalued by 76 percent to YRls 50.04 from YRls 12 per $1'
			)
		]
	},
	{
		record: 'R117-YER-1996-01-15',
		event: {
			currency: 'YER',
			date: '1996-01-15',
			kind: 'devaluation',
			tier: 'A',
			rate: 100,
			against: 'USD',
			text: 'The official rate halved, from 50 to 100 rials to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1997',
				931,
				'January 15. The official exchange rate was depreciated from RYls 50 to RYls 100 per $1'
			)
		]
	},
	{
		record: 'R117-YER-1996-07-01',
		event: {
			currency: 'YER',
			date: '1996-07-01',
			kind: 'float',
			tier: 'A',
			text: 'The official rate ended and the rial left to the market.'
		},
		cites: [
			b(
				'imf-areaer-1997',
				931,
				'July 1. The exchange system was unified by canceling the official exchange rate and adopting the floating free market rate'
			)
		]
	},
	{
		record: 'R117-YER-2016',
		event: {
			currency: 'YER',
			date: '2016',
			kind: 'devaluation',
			tier: 'B',
			rate: 250,
			against: 'USD',
			text: 'The official rate devalued from 214.9 to 250 rials to the US dollar.'
		},
		cites: [
			d(
				'sanaa-center-4740',
				"the CBY lowered the rial's official value from YR 214.9 to YR 250 per USD"
			)
		]
	},
	{
		record: 'R117-YER-2017-08-14',
		event: {
			currency: 'YER',
			date: '2017-08-14',
			kind: 'float',
			tier: 'B',
			text: 'The central bank in Aden announced that the rial would float.'
		},
		cites: [
			d(
				'sanaa-center-4740',
				'On August 14, the CBY in Aden issued a circular stating that it would float the value of the rial'
			)
		]
	},
	{
		record: 'R117-YUM-2000-12-05',
		event: {
			currency: 'YUM',
			date: '2000-12-05',
			kind: 'devaluation',
			tier: 'A',
			rate: 30,
			against: 'DEM',
			text: 'The official rate of 6 dinars to the Deutsche Mark given up for the market’s, 30.'
		},
		cites: [
			b(
				'imf-cr-01-7',
				30,
				'to discontinue transactions at the official exchange rate of 6 dinars per DM. On December 5, 2000 we unified the exchange rate at 30 dinars per DM'
			)
		]
	},
	{
		record: 'R117-YUM-2001-01-01',
		event: {
			currency: 'YUM',
			date: '2001-01-01',
			kind: 'float',
			tier: 'A',
			text: 'A managed float adopted.'
		},
		cites: [b('imf-cr-04-202', 39, 'On January 1, 2001, Serbia adopted a managed float system')]
	},
	{
		record: 'R117-YUN-1991-04-19',
		event: {
			currency: 'YUN',
			date: '1991-04-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 13,
			against: 'DEM',
			text: 'Devalued, from 9 to 13 dinars to the Deutsche Mark.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				541,
				'January 1. The external value of the dinar was adjusted to Din 9 per DM 1',
				'April 19. The external value of the dinar was',
				'Din 13 per DM 1'
			)
		]
	},
	{
		record: 'R117-ZWD-1999-03-31',
		event: {
			currency: 'ZWD',
			date: '1999-03-31',
			kind: 'peg',
			tier: 'B',
			rate: 38,
			against: 'USD',
			text: 'The official rate pegged to the US dollar.'
		},
		cites: [
			d(
				'wikipedia-zwd',
				'On 31 March 1999, the Official Exchange Rate was pegged at ZWD 38 per USD'
			)
		]
	},
	{
		record: 'R117-ZWD-2000',
		event: {
			currency: 'ZWD',
			date: '2000',
			kind: 'devaluation',
			tier: 'B',
			rate: 50,
			against: 'USD',
			text: 'The official peg devalued from 38 to 50 to the US dollar, in August, and later to 55.'
		},
		cites: [
			d(
				'wikipedia-zwd',
				'In August 2000, the Official Exchange Rate was pegged at ZWD 50, then ZWD 51 and finally at ZWD 55 per USD'
			)
		]
	},
	{
		record: 'R117-ZWD-2003',
		event: {
			currency: 'ZWD',
			date: '2003',
			kind: 'devaluation',
			tier: 'B',
			rate: 824,
			against: 'USD',
			text: 'The official peg devalued from 55 to 824 to the US dollar, in February.'
		},
		cites: [
			d(
				'wikipedia-zwd',
				'In February 2003, the Official Exchange Rate was re-pegged at ZWD 824 per US $'
			)
		]
	},
	{
		record: 'R117-ZWG-2024-09-27',
		event: {
			currency: 'ZWG',
			date: '2024-09-27',
			kind: 'devaluation',
			tier: 'A',
			text: 'Lost nearly 43% of its value overnight in the official market.'
		},
		cites: [
			b(
				'imf-zimbabwe-2025',
				7,
				'led to an overnight sharp drop in the value of the ZiG in the Willing-Buyer-Willing-Seller (WBWS) market by nearly 43 percent on September 27'
			),
			b('imf-zimbabwe-2025', 33, 'In conjunction with the September devaluation')
		]
	},
	{
		record: 'R117-ZWL-2020',
		event: {
			currency: 'ZWL',
			date: '2020',
			kind: 'float',
			tier: 'B',
			text: 'The fixed rate given up for foreign exchange auctions, in June.'
		},
		cites: [
			d(
				'world-bank-zimbabwe-2021',
				'The fixed exchange regime was discontinued',
				'foreign exchange auction system in June 2020'
			)
		]
	},
	{
		record: 'R117-ZWL-2020-03-26',
		event: {
			currency: 'ZWL',
			date: '2020-03-26',
			kind: 'peg',
			tier: 'A',
			rate: 25,
			against: 'USD',
			text: 'The managed float suspended for a fixed rate, at the start of the COVID-19 pandemic.'
		},
		cites: [
			b(
				'rbz-covid-statement-2020',
				3,
				'has suspended the managed ﬂoating exchange rate system',
				'with immediate eﬀect, adopted a ﬁxed exchange rate system at the current interbank level of ZW$25 to the US$',
				'26 March 2020'
			)
		]
	}
];
