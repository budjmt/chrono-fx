/**
 * Currency events from official sources, research task R-100: the IMF's annual reports and press
 * releases (tier A where they state the date and rate), the Federal Reserve's Banking and Monetary
 * Statistics and the League of Nations' statistical year-book (tier B). Each record's id is its row in
 * docs/research/investigations/R-100-currency-events/findings.json. An entry with `replaces` corrects or
 * re-cites a Wikipedia event in currency-events.ts: its fields win, the rest (and its quote) are kept.
 */
import { book, doc, read, wiki, type BookId, type Citation } from './cite.js';
import type { CurrencyEvent } from '../../src/lib/domain/types.js';

export interface OfficialEvent {
	record: string;
	event: Partial<Omit<CurrencyEvent, 'source' | 'citation' | 'url'>> &
		Pick<CurrencyEvent, 'currency' | 'date' | 'tier'>;
	cites: Citation[];
	/** The `currency date kind` of the Wikipedia event this one corrects. */
	replaces?: string;
}

const b = (id: BookId, page: number, ...quote: string[]) => book(id, page, quote);

export const OFFICIAL_EVENTS: OfficialEvent[] = [
	{
		record: 'IMF46-BEF',
		event: {
			currency: 'BEF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 43.8275,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Belgium', 'Franc', '0.020 276 5', '1,533.96', '43.827 5', '2.281 67'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-BOL',
		event: {
			currency: 'BOL',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 42.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				72,
				'Bolivia',
				'Boliviano',
				'0.021 158 8',
				'1,470.00',
				'42.000 0',
				'2.380 95'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-CAD',
		event: {
			currency: 'CAD',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Canada', 'Dollar', '0.888 671', '35.000 0', '1.000 00', '100.000'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-X-CLS',
		event: {
			currency: 'X-CLS',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 31.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Chile', 'Peso', '0.028 666 8', '1,085.00', '31.000 0', '3.225 81'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-COP',
		event: {
			currency: 'COP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 1.74999,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Colombia', 'Peso', '0.507 816', '61.249 5', '1.749 99', '57.143 3'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-CRC',
		event: {
			currency: 'CRC',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 5.615,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Costa Rica', 'Colon', '0.158 267', '196.525', '5.615 00', '17.809 4'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-CUP',
		event: {
			currency: 'CUP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Cuba', 'Peso', '0.888 671', '35.000 0', '1.000 00', '100.000'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-X-CSR',
		event: {
			currency: 'X-CSR',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 50.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				72,
				'Czechoslovakia',
				'Koruna',
				'0.017 773 4',
				'1,750.00',
				'50.000 0',
				'2.000 00'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-DKK',
		event: {
			currency: 'DKK',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 4.79901,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Denmark', 'Krone', '0.185 178', '167.965', '4.799 01', '20.837 6'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-ECS',
		event: {
			currency: 'ECS',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 13.5,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Ecuador', 'Sucre', '0.065 827 5', '472.500', '13.500 0', '7.407 41'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-EGP',
		event: {
			currency: 'EGP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 0.241955,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Egypt', 'Pound', '3.672 88', '8.468 42', '0.241 955', '413.300'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-SVC',
		event: {
			currency: 'SVC',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 2.5,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'El Salvador', 'Colon', '0.355 468', '87.500 0', '2.500 00', '40.000 0'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-ETB',
		event: {
			currency: 'ETB',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 2.48447,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 72, 'Ethiopia', 'Dollar', '0.357 690', '86.956 5', '2.484 47', '40.250 0'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-X-FRR',
		event: {
			currency: 'X-FRR',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 119.107,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'France', 'Franc', '0.007 461 13', '4,168.73', '119.107', '0.839 583'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-GTQ',
		event: {
			currency: 'GTQ',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Guatemala', 'Quetzal', '0.888 671', '35.000 0', '1.000 00', '100.000'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-HNL',
		event: {
			currency: 'HNL',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 2.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Honduras', 'Lempira', '0.444 335', '70.000 0', '2.000 00', '50.000 0'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-ISJ',
		event: {
			currency: 'ISJ',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 6.48885,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Iceland', 'Krona', '0.136 954', '227.110', '6.488 85', '15.411 1'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-INR',
		event: {
			currency: 'INR',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 3.30852,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'India', 'Rupee', '0.268 601', '115.798', '3.308 52', '30.225 0'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-IRR',
		event: {
			currency: 'IRR',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 32.25,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Iran', 'Rial', '0.027 555 7', '1,128.75', '32.250 0', '3.100 78'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-IQD',
		event: {
			currency: 'IQD',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 0.248139,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Iraq', 'Dinar', '3.581 34', '8.684 86', '0.248 139', '403.000'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-LUF',
		event: {
			currency: 'LUF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 43.8275,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				73,
				'Luxembourg',
				'Franc',
				'0.020 276 5',
				'1,533.96',
				'43.827 5',
				'2.281 67'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-MXP',
		event: {
			currency: 'MXP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 4.855,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Mexico', 'Peso', '0.183 042', '169.925', '4.855 00', '20.597 3'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-NLG',
		event: {
			currency: 'NLG',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 2.65285,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				73,
				'Netherlands',
				'Guilder',
				'0.334 987',
				'92.849 8',
				'2.652 85',
				'37.695 3'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-X-NIR',
		event: {
			currency: 'X-NIR',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 5.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Nicaragua', 'Cordoba', '0.177 734', '175.000', '5.000 00', '20.000 0'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-NOK',
		event: {
			currency: 'NOK',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 4.96278,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Norway', 'Krone', '0.179 067', '173.697', '4.962 78', '20.150 0'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-PAB',
		event: {
			currency: 'PAB',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Panama', 'Balboa', '0.888 671', '35.000 0', '1.000 00', '100.000'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-PYG',
		event: {
			currency: 'PYG',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 3.09,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Paraguay', 'Guarani', '0.287 595', '108.150', '3.090 00', '32.362 5'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-PES',
		event: {
			currency: 'PES',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 6.5,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Peru', 'Sol', '0.136 719', '227.500', '6.500 00', '15.384 6'),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-PHP',
		event: {
			currency: 'PHP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 2.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				73,
				'Philippine Republic',
				'Peso',
				'0.444 335',
				'70.000 0',
				'2.000 00',
				'50.000 0'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-X-ZAP',
		event: {
			currency: 'X-ZAP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 0.248139,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				73,
				'Union of South Africa',
				'Pound',
				'3.581 34',
				'8.684 86',
				'0.248 139',
				'403.000'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-GBP',
		event: {
			currency: 'GBP',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 0.248139,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				73,
				'United Kingdom',
				'Pound',
				'3.581 34',
				'8.684 86',
				'0.248 139',
				'403.000'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF46-USD',
		event: {
			currency: 'USD',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'First par value agreed with the IMF.'
		},
		cites: [
			b(
				'imf-ar-1947',
				73,
				'United States',
				'Dollar',
				'0.888 671',
				'35.000 0',
				'1.000 00',
				'100.000'
			),
			b(
				'imf-ar-1947',
				26,
				'The establishment of initial par values by the Fund on December 18, 1946'
			)
		]
	},
	{
		record: 'IMF47-TRL',
		event: {
			currency: 'TRL',
			date: '1947',
			kind: 'peg',
			tier: 'A',
			rate: 2.8,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Turkey', 'Lira', '0.317 382', '98.000 0', '2.800 00', '35.714 3'),
			b(
				'imf-ar-1947',
				26,
				'later, as membership was assumed, it accepted the par values of the currencies of Venezuela and Turkey'
			)
		]
	},
	{
		record: 'IMF47-VEB',
		event: {
			currency: 'VEB',
			date: '1947',
			kind: 'peg',
			tier: 'A',
			rate: 3.35,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b('imf-ar-1947', 73, 'Venezuela', 'Bolivar', '0.265 275', '117.250', '3.350 00', '29.850 7'),
			b(
				'imf-ar-1947',
				26,
				'later, as membership was assumed, it accepted the par values of the currencies of Venezuela and Turkey'
			)
		]
	},
	{
		record: 'IMF46-X-BCF',
		event: {
			currency: 'X-BCF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 43.8275,
			against: 'USD',
			text: 'First par value agreed with the IMF (at par with the Belgian franc).'
		},
		cites: [
			b(
				'imf-ar-1947',
				74,
				'Belgian Congo',
				'Parity with Belgian franc',
				'0.020 276 5',
				'1,533.96',
				'43.827 5',
				'2.281 67'
			)
		]
	},
	{
		record: 'IMF46-XAF',
		event: {
			currency: 'XAF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 70.0628,
			against: 'USD',
			text: 'First par value agreed with the IMF (1 CFA franc = 1.70 French francs).'
		},
		cites: [b('imf-ar-1947', 74, '=1.70 French francs', '70.062 8', '1.427 29')]
	},
	{
		record: 'IMF46-XOF',
		event: {
			currency: 'XOF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 70.0628,
			against: 'USD',
			text: 'First par value agreed with the IMF (1 CFA franc = 1.70 French francs).'
		},
		cites: [b('imf-ar-1947', 74, '=1.70 French francs', '70.062 8', '1.427 29')]
	},
	{
		record: 'IMF46-X-MGC',
		event: {
			currency: 'X-MGC',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 70.0628,
			against: 'USD',
			text: 'First par value agreed with the IMF (1 CFA franc = 1.70 French francs).'
		},
		cites: [b('imf-ar-1947', 74, '=1.70 French francs', '70.062 8', '1.427 29')]
	},
	{
		record: 'IMF46-X-DZR',
		event: {
			currency: 'X-DZR',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 119.107,
			against: 'USD',
			text: 'First par value agreed with the IMF (at par with the French franc).'
		},
		cites: [
			b('imf-ar-1947', 73, '0.839 583'),
			b('imf-ar-1947', 74, 'Parity with French franc', '0.007 461 13', '4,168.73', '119.107')
		]
	},
	{
		record: 'IMF46-MAF',
		event: {
			currency: 'MAF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 119.107,
			against: 'USD',
			text: 'First par value agreed with the IMF (at par with the French franc).'
		},
		cites: [
			b('imf-ar-1947', 73, '0.839 583'),
			b('imf-ar-1947', 74, 'Parity with French franc', '0.007 461 13', '4,168.73', '119.107')
		]
	},
	{
		record: 'IMF46-X-TNF',
		event: {
			currency: 'X-TNF',
			date: '1946-12-18',
			kind: 'peg',
			tier: 'A',
			rate: 119.107,
			against: 'USD',
			text: 'First par value agreed with the IMF (at par with the French franc).'
		},
		cites: [
			b('imf-ar-1947', 73, '0.839 583'),
			b('imf-ar-1947', 74, 'Parity with French franc', '0.007 461 13', '4,168.73', '119.107')
		]
	},
	{
		record: 'IMF48-X-FRR',
		event: {
			currency: 'X-FRR',
			date: '1948-01-26',
			kind: 'devaluation',
			tier: 'A',
			rate: 214.392,
			against: 'USD',
			text: 'Devalued (not agreed with the IMF).'
		},
		cites: [
			b(
				'imf-ar-1948',
				37,
				'The plan for exchange adjustment was put into operation on January 26, 1948. Under the program the parity of the French franc was changed from 119.107 francs to the dollar to a new official rate of 214.392 francs, a devaluation of 44.4 per cent.'
			)
		]
	},
	{
		record: 'IMF48-DOP',
		event: {
			currency: 'DOP',
			date: '1948-04-23',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1948',
				35,
				'An initial par value for the Dominican Republic peso, which was introduced as the local circulating medium replacing at par the United States dollar notes which formerly circulated, was agreed with the Fund, and became effective on April 23, 1948.'
			)
		]
	},
	{
		record: 'IMF48-BRZ',
		event: {
			currency: 'BRZ',
			date: '1948-07-14',
			kind: 'peg',
			tier: 'A',
			rate: 18.5,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1949',
				25,
				'On July 14, 1948, a par value was announced for the Brazilian cruzeiro at the rate of 18.5 cruzeiros =. US$1.'
			)
		]
	},
	{
		record: 'IMF48-MXP-float',
		event: { currency: 'MXP', date: '1948', kind: 'float', tier: 'A', text: 'Left to float.' },
		cites: [
			b(
				'imf-ar-1949',
				25,
				'In July 1948, the Mexican Government informed the Fund that loss of reserves compelled the Bank of Mexico temporarily to interrupt its normal foreign exchange transactions and that it had to allow the Mexican peso to fluctuate and find its level in the free market.'
			)
		]
	},
	{
		record: 'IMF48-COP',
		event: {
			currency: 'COP',
			date: '1948-12-17',
			kind: 'devaluation',
			tier: 'A',
			rate: 1.95,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-ar-1949',
				57,
				'The Government of Colombia has proposed, and the International Monetary Fund has concurred in, the change of the par value of the Colombian currency from the previous rate of approximately 1.75 pesos to the U. S. dollar to approximately 1.95 pesos to the U. S. dollar.'
			)
		]
	},
	{
		record: 'IMF49-DJF',
		event: {
			currency: 'DJF',
			date: '1949-03-22',
			kind: 'devaluation',
			tier: 'A',
			rate: 214.392,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-ar-1949',
				58,
				'The new par value of the Djibouti franc is: one franc equals 0.00414507 gram of fine gold, which, expressed in terms of U. S. dollars, is Djibouti francs 214.392 per U. S. dollar.'
			)
		]
	},
	{
		record: 'IMF49-X-YUF',
		event: {
			currency: 'X-YUF',
			date: '1949-05-24',
			kind: 'peg',
			tier: 'A',
			rate: 50.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1949',
				25,
				'The establishment of an initial par value of 50 dinars — US$1 for the Yugoslav dinar was announced by the Fund on May 24, 1949.'
			)
		]
	},
	{
		record: 'IMF49-MXP',
		event: {
			currency: 'MXP',
			date: '1949-06-17',
			kind: 'peg',
			tier: 'A',
			rate: 8.65,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1949',
				25,
				'A new par value for the Mexican peso of 8.65 pesos — US$1 was announced on June 17, 1949.'
			)
		]
	},
	{
		record: 'IMF49-X-AUP',
		event: {
			currency: 'X-AUP',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.446429,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 3, '221.000 U. S. cents per Australian pound.')]
	},
	{
		record: 'IMF49-X-ZAP',
		event: {
			currency: 'X-ZAP',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 4, '0.357143 South african')]
	},
	{
		record: 'IMF49-NOK',
		event: { currency: 'NOK', date: '1949-09-18', tier: 'A', rate: 7.14286, against: 'USD' },
		cites: [
			b(
				'imf-pr-1949-09',
				5,
				'7.14286 Norwegian kroner equal one',
				'250,000 Norwegian kroner per troy ounce of fine gold'
			)
		],
		replaces: 'NOK 1949 devaluation'
	},
	{
		record: 'IMF49-INR',
		event: {
			currency: 'INR',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.7619,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-pr-1949-09',
				6,
				'21.0000 U.S. cents per Indian rupee.',
				'30.2250 U.S. cents per rupee.'
			)
		]
	},
	{
		record: 'IMF49-DKK',
		event: {
			currency: 'DKK',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 6.90714,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 7, '6.90714 Danish kroner per U. S. dollar')]
	},
	{
		record: 'IMF49-EGP',
		event: {
			currency: 'EGP',
			date: '1949-09-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.348242,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 8, 'rate is one Egyptian pound equals 2.87156 U.S. dollars and')]
	},
	{
		record: 'IMF49-X-FIR',
		event: {
			currency: 'X-FIR',
			date: '1949-09-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 230.0,
			against: 'USD',
			text: 'Devalued, from 160 to the US dollar (not a par value).'
		},
		cites: [
			b(
				'imf-pr-1949-09',
				9,
				'Markka rate from 160 Markkas to the',
				'The Fund has advised Finland it has no objection to the proposed change'
			)
		]
	},
	{
		record: 'IMF49-CAD',
		event: { currency: 'CAD', date: '1949-09-19', tier: 'A', rate: 1.1, against: 'USD' },
		cites: [
			b(
				'imf-pr-1949-09',
				11,
				'has changed the par value of the Canadian dollar to one Canadian dollar equals .90 10/11 United States dollar of the weight and fineness in effect on July 1'
			)
		],
		replaces: 'CAD 1949 devaluation'
	},
	{
		record: 'IMF49-ISJ',
		event: {
			currency: 'ISJ',
			date: '1949-09-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 9.34107,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 12, 'The new rate is 9.34107 kronur per U.S. dollar and')]
	},
	{
		record: 'IMF49-NLG',
		event: { currency: 'NLG', date: '1949-09-20', tier: 'A', rate: 3.8, against: 'USD' },
		cites: [b('imf-pr-1949-09', 13, '3.80000 Netherlands guilders per U.S. dollar')],
		replaces: 'NLG 1949 devaluation'
	},
	{
		record: 'IMF49-X-GRC',
		event: {
			currency: 'X-GRC',
			date: '1949-09-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 15000.0,
			against: 'USD',
			text: 'Devalued (not a par value).'
		},
		cites: [
			b(
				'imf-pr-1949-09',
				14,
				'the Government of Greece has changed the exchange rates for the drachma to 15,000 drachmas per U.S. dollar and 42,000 drachmas per pound sterling.',
				'of Greece has changed the exchange rates for the drachma to 15,000 drachmas'
			)
		]
	},
	{
		record: 'IMF49-IQD',
		event: {
			currency: 'IQD',
			date: '1949-09-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 15, '0.357143 Iraqi dinar per U.S. dollar')]
	},
	{
		record: 'IMF49-BEF',
		event: { currency: 'BEF', date: '1949-09-21', tier: 'A', rate: 50.0, against: 'USD' },
		cites: [
			b(
				'imf-pr-1949-09',
				16,
				'The new rate for the Belgian franc is 50 Belgian francs equal one U.S. dollar and replaces the initial par value of 43.8275 Belgian francs equal one U.S. dollar.',
				'50.0000 francs per U.S. dollar'
			)
		],
		replaces: 'BEF 1949 devaluation'
	},
	{
		record: 'IMF49-X-BCF',
		event: {
			currency: 'X-BCF',
			date: '1949-09-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 50.0,
			against: 'USD',
			text: 'Devalued (as the Belgian franc was).'
		},
		cites: [
			b(
				'imf-pr-1949-09',
				16,
				'50.0000 francs per U.S. dollar',
				'Section 9 of the Fund Articles of Agreement'
			)
		]
	},
	{
		record: 'IMF49-LUF',
		event: {
			currency: 'LUF',
			date: '1949-09-23',
			kind: 'devaluation',
			tier: 'A',
			rate: 50.0,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [b('imf-pr-1949-09', 17, '50.0000 Luxembourg francs per U.S. dollar')]
	},
	{
		record: 'IMF49-XPF',
		event: {
			currency: 'XPF',
			date: '1949-09-19',
			kind: 'peg',
			tier: 'A',
			rate: 0.181818,
			against: 'X-FRR',
			text: 'Pegged to the French franc, at 5.50 francs to the CFP franc, instead of the US dollar.'
		},
		cites: [b('imf-pr-1949-09', 10, 'metropolitan francs per CFP franc', 'at a ratio of 5.50')]
	},
	{
		record: 'IMF49-AFA',
		event: {
			currency: 'AFA',
			date: '1949-10-19',
			kind: 'devaluation',
			tier: 'B',
			rate: 16.8,
			against: 'USD',
			text: 'Devalued, from 14.000 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1950',
				88,
				'AFGHANISTAN',
				'Oct 19 1949',
				'Afghani',
				'5.952',
				'7.143',
				'16.800',
				'14.000'
			)
		]
	},
	{
		record: 'IMF49-BOL',
		event: {
			currency: 'BOL',
			date: '1950-04-24',
			kind: 'devaluation',
			tier: 'A',
			rate: 60.0,
			against: 'USD',
			text: 'Devalued, from 42.000 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1950',
				88,
				'BOLIVIA',
				'Apr 24 1950',
				'Boliviano',
				'1.667',
				'2.381',
				'60.000',
				'42.000'
			)
		]
	},
	{
		record: 'IMF49-X-MMR',
		event: {
			currency: 'X-MMR',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.762,
			against: 'USD',
			text: 'Devalued, from 3.309 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 88, 'BURMA', 'Sep 18 1949', 'Rupee', '21.000', '30.225', '4.762', '3.309')
		]
	},
	{
		record: 'IMF49-LKR',
		event: {
			currency: 'LKR',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.762,
			against: 'USD',
			text: 'Devalued, from 3.309 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 88, 'CEYLON', 'Sep 18 1949', 'Rupee', '21.000', '30.225', '4.762', '3.309')
		]
	},
	{
		record: 'IMF49-X-FRR-350',
		event: { currency: 'X-FRR', date: '1949-09-20', tier: 'B', rate: 350.0, against: 'USD' },
		cites: [b('imf-ar-1950', 88, 'FRANCE', 'Sep 20 1949', 'Franc', '0.286', '350.000')],
		replaces: 'X-FRR 1949 devaluation'
	},
	{
		record: 'IMF49-DEM',
		event: {
			currency: 'DEM',
			date: '1949-09-29',
			kind: 'devaluation',
			tier: 'B',
			rate: 4.202,
			against: 'USD',
			text: 'Devalued, from 3.333 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1950',
				88,
				'GERMANY, WESTERN',
				'Sep 29 1949',
				'Mark',
				'23.810',
				'30.000',
				'4.202',
				'3.333'
			)
		]
	},
	{
		record: 'IMF49-ISJ-1950',
		event: {
			currency: 'ISJ',
			date: '1950-03-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 16.286,
			against: 'USD',
			text: 'Devalued, from 9.341 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 88, 'ICELAND', 'Mar 20 1950', 'Krona', '6.140', '10.705', '16.286', '9.341')
		]
	},
	{
		record: 'IMF49-IEP',
		event: {
			currency: 'IEP',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Devalued, from 0.248 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 89, 'IRELAND', 'Pound', '403.000', '0.248'),
			b('imf-ar-1950', 88, '0.357', '280.000', 'Sep 18 1949')
		]
	},
	{
		record: 'IMF49-ILP',
		event: {
			currency: 'ILP',
			date: '1949-09-19',
			kind: 'devaluation',
			tier: 'B',
			rate: 0.357143,
			against: 'USD',
			text: 'Devalued, from 0.248 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 89, 'ISRAEL', 'Pound', '403.000', '0.248'),
			b('imf-ar-1950', 88, '0.357', '280.000', 'Sep 19 1949')
		]
	},
	{
		record: 'IMF49-X-NZP',
		event: {
			currency: 'X-NZP',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Devalued, from 0.248 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 89, 'NEW ZEALAND', 'Pound', '403.000', '0.248'),
			b('imf-ar-1950', 88, '0.357', '280.000', 'Sep 18 1949')
		]
	},
	{
		record: 'IMF49-PTE',
		event: {
			currency: 'PTE',
			date: '1949-09-19',
			kind: 'devaluation',
			tier: 'B',
			rate: 28.75,
			against: 'USD',
			text: 'Devalued, from 25.000 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 89, 'PORTUGAL', 'Escudo', '3.478', '4.000', '28.750', '25.000'),
			b('imf-ar-1950', 88, 'Sep 19 1949')
		]
	},
	{
		record: 'IMF49-SEK',
		event: {
			currency: 'SEK',
			date: '1949-09-18',
			kind: 'devaluation',
			tier: 'B',
			rate: 5.18,
			against: 'USD',
			text: 'Devalued, from 3.600 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 89, 'SWEDEN', 'Krona', '0.193', '0.278', '5.180', '3.600'),
			b('imf-ar-1950', 88, 'Sep 18 1949')
		]
	},
	{
		record: 'IMF49-X-SUL',
		event: {
			currency: 'X-SUL',
			date: '1950-02-28',
			kind: 'revaluation',
			tier: 'B',
			rate: 4.0,
			against: 'USD',
			text: 'Revalued, from 5.300 to the US dollar.'
		},
		cites: [
			b('imf-ar-1950', 40, 'U.S.S.R.'),
			b('imf-ar-1950', 89, 'Feb 28 1950', 'Ruble', '0.189', '4.000', '5.300'),
			b('imf-ar-1950', 130, '0.250')
		]
	},
	{
		record: 'IMF50-CAD',
		event: { currency: 'CAD', date: '1950-09-30', tier: 'A' },
		cites: [
			b(
				'imf-ar-1951',
				44,
				'On September 30, 1950, the Government of Canada suspended its fixed rate of exchange and announced that the rate would be permitted to fluctuate in response to market forces.'
			)
		],
		replaces: 'CAD 1950 float'
	},
	{
		record: 'IMF50-ECS',
		event: {
			currency: 'ECS',
			date: '1950-12-02',
			kind: 'devaluation',
			tier: 'A',
			rate: 15.0,
			against: 'USD',
			text: 'Devalued, from 13.50 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1951',
				41,
				'The change in the par value of Ecuador from 13.50 sucres to 15 sucres per dollar, in which the Fund concurred on December 2, 1950'
			)
		]
	},
	{
		record: 'IMF51-PYG',
		event: {
			currency: 'PYG',
			date: '1951-03-05',
			kind: 'devaluation',
			tier: 'A',
			rate: 6.0,
			against: 'USD',
			text: 'Devalued, from 3.09 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1951',
				43,
				'a change in the par value of the guarani, effective March 5, 1951, from 3.09 to 6.00 guaranies per dollar, was agreed with the Fund'
			)
		]
	},
	{
		record: 'IMF51-PKR',
		event: {
			currency: 'PKR',
			date: '1951-03-19',
			kind: 'peg',
			tier: 'A',
			rate: 3.30852,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1951',
				44,
				'On March 19, 1951, an initial par value for the Pakistan rupee of PRs 3.30852 per U.S. dollar, which was identical with the exchange rate prior to the devaluations of September 1949, was accepted by the Fund.'
			)
		]
	},
	{
		record: 'IMF51-X-FIR',
		event: {
			currency: 'X-FIR',
			date: '1951-06-28',
			kind: 'peg',
			tier: 'A',
			rate: 230.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1951',
				41,
				'The establishment of an initial par value of 230 markkas = US$1 for the Finnish markka was also announced by the Fund on June 28, 1951.'
			)
		]
	},
	{
		record: 'IMF51-SEK',
		event: {
			currency: 'SEK',
			date: '1951-11-05',
			kind: 'peg',
			tier: 'A',
			rate: 5.17321,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1952',
				64,
				'A par value of 230 markkas per U.S. dollar was established for the Finnish markka on June 27, 1951, of 5.17321 kroner per U.S. dollar for the Swedish krona on November 5, 1951, and of 4.76190 rupees per U.S. dollar for the Ceylon rupee on January 16, 1952.'
			)
		]
	},
	{
		record: 'IMF52-LKR',
		event: {
			currency: 'LKR',
			date: '1952-01-16',
			kind: 'peg',
			tier: 'A',
			rate: 4.7619,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1952',
				64,
				'A par value of 230 markkas per U.S. dollar was established for the Finnish markka on June 27, 1951, of 5.17321 kroner per U.S. dollar for the Swedish krona on November 5, 1951, and of 4.76190 rupees per U.S. dollar for the Ceylon rupee on January 16, 1952.'
			)
		]
	},
	{
		record: 'IMF52-X-YUF',
		event: {
			currency: 'X-YUF',
			date: '1952-01-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 300.0,
			against: 'USD',
			text: 'Devalued, from 50 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1952',
				64,
				'On December 28, 1951, the Fund concurred in a proposal of the Yugoslav Government for a change in the par value of the Yugoslav dinar, effective January 1, 1952. The new rate is 300 dinars per U.S. dollar, and replaces the initial par value of 50 dinars per U.S. dollar.'
			)
		]
	},
	{
		record: 'IMF49-PES-float',
		event: { currency: 'PES', date: '1949', kind: 'float', tier: 'B', text: 'Left to float.' },
		cites: [
			b(
				'imf-ar-1952',
				66,
				'Since November 1949, when it was decided that the official rate of 6.5 soles per U.S. dollar would no longer govern any transactions, Peru has maintained two free exchange markets, one for exchange certificates and the other for drafts and currency. The rates in both markets fluctuate freely.'
			)
		]
	},
	{
		record: 'IMF53-DEM',
		event: {
			currency: 'DEM',
			date: '1953-02-02',
			kind: 'peg',
			tier: 'A',
			rate: 4.2,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1953',
				63,
				'1953. This value is identical with the exchange rate in effect since the devaluation of September 1949.',
				'initial par value of 4.20 Deutsche Marks per U.S. dollar'
			)
		]
	},
	{
		record: 'IMF53-ATS',
		event: {
			currency: 'ATS',
			date: '1953-05-04',
			kind: 'peg',
			tier: 'A',
			rate: 26.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1953',
				63,
				'An initial par value of 26 schillings per U.S. dollar for the currency of Austria was agreed by the Fund on April 30, 1953 and became effective on May 4.'
			)
		]
	},
	{
		record: 'IMF53-JPY',
		event: {
			currency: 'JPY',
			date: '1953-05-11',
			kind: 'peg',
			tier: 'A',
			rate: 360.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1953',
				64,
				'An initial par value of 360 yen per U.S. dollar for the currency of Japan was agreed by the Fund on May 11, 1953. This value is identical with the exchange rate in effect since April 1949.'
			)
		]
	},
	{
		record: 'IMF53-BOL',
		event: {
			currency: 'BOL',
			date: '1953-05-13',
			kind: 'devaluation',
			tier: 'A',
			rate: 190.0,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-ar-1953',
				64,
				'On May 13',
				'1953',
				'the Fund concurred in a proposal of the Bolivian Government for a change in the par value of the boliviano. The new rate is Bs 190 per U.S. dollar'
			)
		]
	},
	{
		record: 'IMF53-BUK',
		event: {
			currency: 'BUK',
			date: '1953-08-07',
			kind: 'peg',
			tier: 'A',
			rate: 4.7619,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1954',
				81,
				'An initial par value of 4.76190 kyats per U. S. dollar for the currency of Burma was agreed by the Fund on August 7, 1953. This value is identical with the exchange rate in effect in Burma (where the rupee was replaced by the kyat on July 1, 1952) since the devaluation of September 22, 1949.'
			)
		]
	},
	{
		record: 'IMF53-JOD',
		event: {
			currency: 'JOD',
			date: '1953-10-02',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1954',
				81,
				'An initial par value of 0.357143 dinars per U. S. dollar for the currency of the Hashemite Kingdom of the Jordan was agreed by the Fund on October 2, 1953.'
			)
		]
	},
	{
		record: 'IMF54-HTG',
		event: {
			currency: 'HTG',
			date: '1954-04-09',
			kind: 'peg',
			tier: 'A',
			rate: 5.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1954',
				81,
				'An initial par value of 5 gourdes per U. S. dollar for the currency of Haiti was agreed by the Fund on April 9, 1954. This par value is identical with the exchange rate maintained by Haiti since 1919 without the use of any exchange restrictions.'
			)
		]
	},
	{
		record: 'IMF53-X-CLS',
		event: {
			currency: 'X-CLS',
			date: '1953-10-02',
			kind: 'devaluation',
			tier: 'A',
			rate: 110.0,
			against: 'USD',
			text: 'Devalued, from 31 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1954',
				82,
				'On October 2, 1953, the Fund concurred in a proposal by the Government of Chile for a change in the par value of the Chilean peso, from 31 pesos to 110 pesos per U. S. dollar.'
			)
		]
	},
	{
		record: 'IMF54-PYG',
		event: {
			currency: 'PYG',
			date: '1954-01-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 15.0,
			against: 'USD',
			text: 'Devalued, from 6 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1954',
				83,
				'On December 24, 1953, the Fund concurred in a proposal by the Government of Paraguay for a change in the par value of the Paraguayan guarani from 6 guaranies to 15 guaranies per U. S. dollar, effective January 1, 1954.'
			)
		]
	},
	{
		record: 'IMF54-MXP',
		event: {
			currency: 'MXP',
			date: '1954-04-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 12.5,
			against: 'USD',
			text: 'Devalued, from 8.65 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1954',
				84,
				'the par value of the Mexican peso was changed on April 19, 1954 from 8.65 pesos to 12.50 pesos per U. S. dollar. The new par value represented a devaluation of 30.8 per cent from the previous rate, which had been in effect since June 17, 1949.'
			)
		]
	},
	{
		record: 'IMF53-X-ICP',
		event: {
			currency: 'X-ICP',
			date: '1953-05-10',
			kind: 'devaluation',
			tier: 'B',
			rate: 0.1,
			against: 'X-FRR',
			text: 'Devalued, from 17 to the French franc.'
		},
		cites: [
			b(
				'imf-ar-1954',
				86,
				'The exchange rate of the piastre of Indo-China, for which no par value has yet been established, was changed on May 10, 1953 from 17 French francs to 10 French francs per 1 Indo-Chinese piastre.'
			)
		]
	},
	{
		record: 'IMF53-CSK',
		event: {
			currency: 'CSK',
			date: '1953-06-01',
			kind: 'peg',
			tier: 'A',
			rate: 7.2,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1954',
				86,
				'On June 1, 1953, the Government of Czechoslovakia changed the par value of its currency, the koruna, from 0.0177734 grams of fine gold per koruna, or 50 korunas per U. S. dollar, which had been agreed with the Fund on December 18, 1946, to 0.123426 grams of fine gold per koruna, or the equivalent of 7.20 korunas per U. S. dollar.'
			)
		]
	},
	{
		record: 'IMF54-PYG-21',
		event: {
			currency: 'PYG',
			date: '1954-08-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 21.0,
			against: 'USD',
			text: 'Devalued, from 15 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1955',
				100,
				'On August 18, 1954, the Fund concurred in a proposal by the Government of Paraguay for a change in the par value of the Paraguayan guarani from 15 guaranies to 21 guaranies per U. S. dollar.'
			)
		]
	},
	{
		record: 'IMF55-X-NIR',
		event: {
			currency: 'X-NIR',
			date: '1955-07-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 7.0,
			against: 'USD',
			text: 'Devalued, from 5 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1956',
				83,
				'The Fund concurred in a proposal by the Government of Nicaragua for a change in the par value of the cordoba from 5 cordobas to 7 cordobas per U. S. dollar, effective July 1, 1955.'
			)
		]
	},
	{
		record: 'IMF55-PKR',
		event: {
			currency: 'PKR',
			date: '1955-07-31',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.76,
			against: 'USD',
			text: 'Devalued, from 3.31 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1956',
				83,
				'On July 31, 1955, with approval of the Fund, the Government of Pakistan changed the par value of the Pakistan rupee from 3.31 rupees to 4.76 rupees per U. S. dollar.'
			)
		]
	},
	{
		record: 'IMF56-PYG',
		event: {
			currency: 'PYG',
			date: '1956-03-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 60.0,
			against: 'USD',
			text: 'Devalued, from 21 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1956',
				84,
				'The Fund also concurred in a proposal by the Government of Paraguay for a change in the par value of the guarani from 21 guaranies to 60 guaranies per U. S. dollar, effective March 1, 1956.'
			)
		]
	},
	{
		record: 'IMF56-THB',
		event: {
			currency: 'THB',
			date: '1956-01-01',
			kind: 'float',
			tier: 'B',
			text: 'Left to float.'
		},
		cites: [
			b(
				'imf-ar-1956',
				87,
				"Beginning January 1, 1956, government transactions and student remittances, which previously had been settled at the official rate, were transferred to the free market. At present, therefore, all Thailand's foreign exchange transactions are effected at the fluctuating free market rate."
			)
		]
	},
	{
		record: 'IMF57-ARM',
		event: {
			currency: 'ARM',
			date: '1957-01-09',
			kind: 'peg',
			tier: 'A',
			rate: 18.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1957',
				127,
				'which had become a member of the Fund in September 1956',
				'18 per U.S. dollar was agreed on January 9, 1957'
			)
		]
	},
	{
		record: 'IMF57-ILP',
		event: {
			currency: 'ILP',
			date: '1957-03-13',
			kind: 'peg',
			tier: 'A',
			rate: 1.8,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1957',
				128,
				'On March 13, 1957, an initial par value for the currency of Israel, which had become a member of the Fund in July 1954, was established at I£1.800 per U.S. dollar. This rate had, since September 1954, been the effective rate for practically all Israeli exchange transactions.'
			)
		]
	},
	{
		record: 'IMF56-BOL',
		event: {
			currency: 'BOL',
			date: '1956-12-19',
			kind: 'float',
			tier: 'A',
			rate: 7750.0,
			against: 'USD',
			text: 'Left to float, Bs 7,750 per US dollar at the start.'
		},
		cites: [
			b(
				'imf-ar-1957',
				129,
				'The boliviano was to be allowed to find its appropriate level in the free market, the Central Bank of Bolivia intervening only when necessary to avoid excessive fluctuations arising from temporary factors. The boliviano had depreciated in the free market from approximately Bs 5,800 per U.S. dollar in April 1956 to over Bs 12,000 shortly before the exchange reform. The Central Bank began operations under the new system at a rate of Bs 7,750 per U.S. dollar on December 19, 1956.'
			)
		]
	},
	{
		record: 'IMF56-X-CLS',
		event: { currency: 'X-CLS', date: '1956', kind: 'float', tier: 'A', text: 'Left to float.' },
		cites: [
			b(
				'imf-ar-1957',
				129,
				'in April 1956, Chile had introduced an exchange system under which there are no transactions at rates within the prescribed margins. In each of these countries, there are now two fluctuating free exchange rates.'
			)
		]
	},
	{
		record: 'IMF58-IEP',
		event: {
			currency: 'IEP',
			date: '1958-05-14',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1958',
				19,
				'On May 14, 1958, an initial par value for the currency of Ireland was established at the rate of 0.357143 Irish pound per U.S. dollar, or US$2.80 per pound, which had been the Irish exchange rate since September 1949.'
			)
		]
	},
	{
		record: 'IMF57-X-FIR',
		event: {
			currency: 'X-FIR',
			date: '1957-09-15',
			kind: 'devaluation',
			tier: 'A',
			rate: 320.0,
			against: 'USD',
			text: 'Devalued, from 230 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1958',
				130,
				'On September 15, 1957, the Fund concurred in a proposal by the Government of Finland for a change in the par value of the Finnish markka from Fmk 230 per U.S. dollar, the rate established on July 1, 1951, to Fmk 320 per U.S. dollar.'
			)
		]
	},
	{
		record: 'IMF57-IRR',
		event: {
			currency: 'IRR',
			date: '1957-05-22',
			kind: 'devaluation',
			tier: 'A',
			rate: 75.75,
			against: 'USD',
			text: 'Devalued, from 32.25 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1958',
				130,
				'On May 8, 1957, the Fund concurred in a proposal by Iran to change the initial par value of the rial from Rls 32.25 per U.S. dollar, the rate established on December 18, 1946, to Rls 75.75 per U.S. dollar, effective May 22, 1957.'
			)
		]
	},
	{
		record: 'IMF57-COP',
		event: {
			currency: 'COP',
			date: '1957-06-18',
			kind: 'float',
			tier: 'A',
			text: 'Left to float.'
		},
		cites: [
			b(
				'imf-ar-1958',
				132,
				'The foreign exchange reform in Colombia',
				'approval of which was announced by the Fund on June 18',
				'1957',
				'The new system provided for two exchange markets',
				'in each of which the rate was to fluctuate freely.'
			)
		]
	},
	{
		record: 'IMF57-PYG',
		event: {
			currency: 'PYG',
			date: '1957',
			kind: 'float',
			tier: 'A',
			rate: 95.0,
			against: 'USD',
			text: 'Left to float, opened at G 95 per US dollar.'
		},
		cites: [
			b(
				'imf-ar-1958',
				133,
				'In August 1957, when the Fund was informed that the Paraguayan exchange rate would not be maintained within the prescribed margins of the par value of 60 guaranies per U.S. dollar, which had been agreed with the Fund in March 1956, Paraguay eliminated its quantitative restrictions on imports and adopted a freely fluctuating exchange rate'
			)
		]
	},
	{
		record: 'IMF58-X-GHN',
		event: {
			currency: 'X-GHN',
			date: '1958-11-05',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1959',
				134,
				'A par value at the same rate',
				'£G 0.357143 per U.S. dollar',
				'or $2.80 per Ghana pound',
				'was agreed on November 5 for the currency of Ghana',
				'the issue of which had begun in July 1958.'
			)
		]
	},
	{
		record: 'IMF58-SDP',
		event: {
			currency: 'SDP',
			date: '1958-07-23',
			kind: 'peg',
			tier: 'A',
			rate: 0.348242,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1959',
				134,
				'The par value of LSd 0.348242 per U.S. dollar, or $2.87 per Sudanese pound, agreed with the Sudan on July 23, maintained the hitherto existing parity with the Egyptian pound'
			)
		]
	},
	{
		record: 'IMF58-ARM',
		event: { currency: 'ARM', date: '1958', kind: 'float', tier: 'A', text: 'Left to float.' },
		cites: [
			b(
				'imf-ar-1959',
				136,
				'a single exchange market was established in Argentina in which the peso is free to fluctuate, without direct restrictions, in accordance with changing conditions of supply and demand.'
			)
		]
	},
	{
		record: 'IMF59-ESP',
		event: { currency: 'ESP', date: '1959-07-17', tier: 'A', rate: 60.0, against: 'USD' },
		cites: [
			b(
				'imf-ar-1960',
				124,
				'The establishment on July 17, 1959 of a par value of 60 pesetas per U.S. dollar for the currency of Spain was part of a general program of economic and financial reconstruction'
			)
		],
		replaces: 'ESP 1959 peg'
	},
	{
		record: 'IMF59-X-LYP',
		event: {
			currency: 'X-LYP',
			date: '1959-08-12',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1960',
				124,
				'On August 12',
				'1959',
				'or $2.80 per Libyan pound',
				'was agreed for the currency of Libya.'
			)
		]
	},
	{
		record: 'IMF59-MAD',
		event: {
			currency: 'MAD',
			date: '1959-10-16',
			kind: 'peg',
			tier: 'A',
			rate: 5.06049,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1960',
				124,
				'On October 16, 1959, a par value of 5.06049 dirhams per U.S. dollar was agreed for the currency of Morocco. The dirham is a new currency unit, equal to 100 Moroccan francs, and its par value represented a devaluation of 17 per cent in relation to the previous official Moroccan exchange rate.'
			)
		]
	},
	{
		record: 'IMF60-SAR',
		event: {
			currency: 'SAR',
			date: '1960-01-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.5,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-ar-1960',
				124,
				'On January 8, 1960, a par value of 4.50 riyals per U.S. dollar was agreed for the currency of Saudi Arabia, which had become a member of the Fund in August 1957 and whose official exchange rate had been 3.75 riyals per U.S. dollar.'
			)
		]
	},
	{
		record: 'IMF60-ITL',
		event: {
			currency: 'ITL',
			date: '1960-03-31',
			kind: 'peg',
			tier: 'A',
			rate: 625.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1960',
				125,
				'On March 31, 1960, a par value of 625 lire per U.S. dollar was agreed for the currency of Italy. Italy, which had become a member of the Fund on March 27, 1947, had maintained since 1949 a stable exchange rate equivalent to the par value now agreed.'
			)
		]
	},
	{
		record: 'IMF60-ISJ',
		event: {
			currency: 'ISJ',
			date: '1960-02-22',
			kind: 'devaluation',
			tier: 'A',
			rate: 38.0,
			against: 'USD',
			text: 'Devalued, from 16.2857 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1960',
				125,
				'a new par value of 38 krónur per U.S. dollar was proposed for the currency of Iceland and agreed by the Fund on February 22, 1960.'
			)
		]
	},
	{
		record: 'IMF61-ECS',
		event: {
			currency: 'ECS',
			date: '1961-07-14',
			kind: 'devaluation',
			tier: 'A',
			rate: 18.0,
			against: 'USD',
			text: 'Devalued, from 15 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1962',
				55,
				'These countries, and the dates upon which the changes took place, were Ecuador (July 14, 1961), Iceland (August 4, 1961), Costa Rica (September 3, 1961), and Israel (February 9, 1962). Each change involved a devaluation required to correct a fundamental disequilibrium.'
			),
			b('imf-ar-1962', 227, '5.555 56', '18.000 0', '630.000', '0.049 370 6'),
			b('imf-ar-1962', 212, 'Sucre')
		]
	},
	{
		record: 'IMF61-ISJ',
		event: {
			currency: 'ISJ',
			date: '1961-08-04',
			kind: 'devaluation',
			tier: 'A',
			rate: 43.0,
			against: 'USD',
			text: 'Devalued, from 38 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1962',
				55,
				'These countries, and the dates upon which the changes took place, were Ecuador (July 14, 1961), Iceland (August 4, 1961), Costa Rica (September 3, 1961), and Israel (February 9, 1962). Each change involved a devaluation required to correct a fundamental disequilibrium.'
			),
			b('imf-ar-1962', 228, '2.325 58', '43.000 0', '1,505.00', '0.020 666 8')
		]
	},
	{
		record: 'IMF61-CRC',
		event: {
			currency: 'CRC',
			date: '1961-09-03',
			kind: 'devaluation',
			tier: 'A',
			rate: 6.625,
			against: 'USD',
			text: 'Devalued, from 5.615 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1962',
				55,
				'These countries, and the dates upon which the changes took place, were Ecuador (July 14, 1961), Iceland (August 4, 1961), Costa Rica (September 3, 1961), and Israel (February 9, 1962). Each change involved a devaluation required to correct a fundamental disequilibrium.'
			),
			b('imf-ar-1962', 227, '15.094 3', '6.625 00', '231.875', '0.134 139')
		]
	},
	{
		record: 'IMF62-ILP',
		event: {
			currency: 'ILP',
			date: '1962-02-09',
			kind: 'devaluation',
			tier: 'A',
			rate: 3.0,
			against: 'USD',
			text: 'Devalued, from 1.800 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1962',
				55,
				'These countries, and the dates upon which the changes took place, were Ecuador (July 14, 1961), Iceland (August 4, 1961), Costa Rica (September 3, 1961), and Israel (February 9, 1962). Each change involved a devaluation required to correct a fundamental disequilibrium.',
				'Pound'
			),
			b('imf-ar-1962', 228, '33.333 3', '3.000 00', '105.000', '0.296 224')
		]
	},
	{
		record: 'IMF61-X-NZP',
		event: {
			currency: 'X-NZP',
			date: '1961-10-27',
			kind: 'peg',
			tier: 'A',
			rate: 0.359596,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1962',
				55,
				'The Fund also agreed to initial par values proposed by New Zealand (October 27, 1961) and Portugal (June 1, 1962) in accordance with the Membership Resolutions for these members. The values established did not involve any change in the effective exchange rate for the New Zealand pound or the escudo.',
				'Pound'
			),
			b('imf-ar-1962', 215, '278.090'),
			b('imf-ar-1962', 228, '0.359 596', '12.585 9', '2.471 30')
		]
	},
	{
		record: 'IMF62-PTE',
		event: {
			currency: 'PTE',
			date: '1962-06-01',
			kind: 'peg',
			tier: 'A',
			rate: 28.75,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1962',
				55,
				'The Fund also agreed to initial par values proposed by New Zealand (October 27, 1961) and Portugal (June 1, 1962) in accordance with the Membership Resolutions for these members. The values established did not involve any change in the effective exchange rate for the New Zealand pound or the escudo.',
				'Escudo'
			),
			b('imf-ar-1962', 229, '3.478 26', '28.750 0', '1,006.25', '0.030 910 3')
		]
	},
	{
		record: 'IMF62-CAD',
		event: { currency: 'CAD', date: '1962-05-02', tier: 'A', rate: 1.08108, against: 'USD' },
		cites: [
			b(
				'imf-ar-1962',
				56,
				'These arrangements were terminated by the adoption on May 2, 1962 of a new par value, as noted above.',
				'Dollar'
			),
			b('imf-ar-1962', 227, '92.500 0', '1.081 08', '37.837 8', '0.822 021')
		],
		replaces: 'CAD 1962 peg'
	},
	{
		record: 'IMF62-PHP',
		event: {
			currency: 'PHP',
			date: '1962',
			kind: 'float',
			tier: 'A',
			text: 'The peso left to a free market, ending its peg of 2 to the US dollar; no new par value until 1965.'
		},
		cites: [
			b(
				'imf-ar-1962',
				57,
				'In January 1962, the Philippines substantially simplified its multiple exchange rate system and at the same time removed almost all restrictions on payments. A freely fluctuating rate is now applied to all exchange payments and to all receipts other than 20 per cent of the proceeds of merchandise exports, to which the official par value of P 2 = $1 is applicable.'
			)
		],
		replaces: 'PHP 1962 devaluation'
	},
	{
		record: 'IMF63-AFA',
		event: {
			currency: 'AFA',
			date: '1963',
			kind: 'peg',
			tier: 'A',
			rate: 45.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1963',
				14,
				'In March 1963, Afghanistan and the Fund agreed to an initial par value of 45 afghanis per U.S. dollar.'
			)
		]
	},
	{
		record: 'IMF63-X-JMP',
		event: {
			currency: 'X-JMP',
			date: '1963-03-08',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1964', 9, 'Jamaica', 'March 8', '0.357143')]
	},
	{
		record: 'IMF63-KWD',
		event: {
			currency: 'KWD',
			date: '1963-04-26',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1964', 9, 'Kuwait', 'April 26', '0.357143')]
	},
	{
		record: 'IMF63-LRD',
		event: {
			currency: 'LRD',
			date: '1963-03-13',
			kind: 'peg',
			tier: 'A',
			rate: 1.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1964', 9, 'Liberia', 'March 13', '1.00000')]
	},
	{
		record: 'IMF63-X-NGP',
		event: {
			currency: 'X-NGP',
			date: '1963-04-17',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1964', 9, 'Nigeria', 'April 17', '0.357143')]
	},
	{
		record: 'IMF63-SOS',
		event: {
			currency: 'SOS',
			date: '1963-06-14',
			kind: 'peg',
			tier: 'A',
			rate: 7.14286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1964', 9, 'Somalia', 'June 14', '7.14286')]
	},
	{
		record: 'IMF63-THB',
		event: {
			currency: 'THB',
			date: '1963-10-20',
			kind: 'peg',
			tier: 'A',
			rate: 20.8,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1964', 9, 'Thailand', 'October 20', '20.8000')]
	},
	{
		record: 'IMF63-ETB',
		event: {
			currency: 'ETB',
			date: '1963-12-31',
			kind: 'devaluation',
			tier: 'A',
			rate: 2.5,
			against: 'USD',
			text: 'Devalued, from 2.48447 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1964',
				9,
				'Ethiopia consulted the Fund in December 1963 about a change in the par value of its currency to Eth$2.50000 per U.S. dollar',
				'from the initial par value of Eth$2.48447 per U.S. dollar',
				'established with the Fund on December 18',
				'1946.',
				'noted without objection the new par value',
				'which became effective on December 31',
				'1963.'
			)
		]
	},
	{
		record: 'IMF65-TND',
		event: { currency: 'TND', date: '1964-09-28', tier: 'A', rate: 0.525, against: 'USD' },
		cites: [b('imf-ar-1965', 107, 'Tunisia', 'September 28, 1964', '0.52500')],
		replaces: 'TND 1964 devaluation'
	},
	{
		record: 'IMF65-BIF',
		event: {
			currency: 'BIF',
			date: '1965-01-26',
			kind: 'peg',
			tier: 'A',
			rate: 87.5,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1965', 107, 'Burundi', 'January 26, 1965', '87.50000')]
	},
	{
		record: 'IMF65-TTD',
		event: {
			currency: 'TTD',
			date: '1965-02-10',
			kind: 'peg',
			tier: 'A',
			rate: 1.71429,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1965', 107, 'Trinidad and Tobago', 'February 10, 1965', '1.71429')]
	},
	{
		record: 'IMF66-RWF',
		event: {
			currency: 'RWF',
			date: '1966-04-07',
			kind: 'peg',
			tier: 'A',
			rate: 100.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1966', 123, 'Rwanda', 'Franc April 7, 1966', '100.000')]
	},
	{
		record: 'IMF66-SLL',
		event: {
			currency: 'SLL',
			date: '1965-08-06',
			kind: 'peg',
			tier: 'A',
			rate: 0.714286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1966', 123, 'Sierra Leone', 'Leone August 6, 1965', '0.714286')]
	},
	{
		record: 'IMF66-X-ZMP',
		event: {
			currency: 'X-ZMP',
			date: '1966-03-07',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1966', 123, 'Zambia', 'Pound March 7, 1966', '0.357143')]
	},
	{
		record: 'IMF65-X-GHD',
		event: {
			currency: 'X-GHD',
			date: '1965-07-19',
			kind: 'peg',
			tier: 'A',
			rate: 0.857143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1966',
				123,
				'The Government of Ghana notified the Fund that, with effect from July 19, 1965, it proposed to introduce a new monetary unit to be called the "cedi," which would replace the Ghana pound as the legal unit of currency. The Fund concurred in the proposal to establish a par value for the cedi at $ 0.857143 = US$1.'
			)
		]
	},
	{
		record: 'IMF65-X-YUF',
		event: {
			currency: 'X-YUF',
			date: '1965-07-26',
			kind: 'devaluation',
			tier: 'A',
			rate: 1250.0,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-ar-1966',
				123,
				'The Fund also concurred in the proposals of the Government of Yugoslavia for a change in the par value of the Yugoslav dinar from Din 300 = US$1 to Din 1,250 = US$1, with effect from July 26, 1965'
			)
		]
	},
	{
		record: 'IMF65-PHP',
		event: {
			currency: 'PHP',
			date: '1965-11-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 3.9,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'imf-ar-1966',
				123,
				'and of the Government of the Philippines for a change in the par value of the Philippine peso from P 2.00 = US$1 to P 3.90 = US$1 from November 8, 1965.'
			)
		]
	},
	{
		record: 'IMF66-YUD',
		event: {
			currency: 'YUD',
			date: '1966-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 12.5,
			against: 'USD',
			text: 'Par value set (the new dinar of 100 old).'
		},
		cites: [
			b(
				'imf-ar-1966',
				123,
				'with effect from January 1, 1966, a new monetary unit, also called the dinar, would be introduced to become the legal unit of currency and proposed a par value for the new dinar equivalent to 100 former dinars. The Fund concurred in this proposal for a par value for the new dinar at the rate of Din 12.50 = US$1.'
			)
		]
	},
	{
		record: 'IMF66-BSD',
		event: {
			currency: 'BSD',
			date: '1966-05-25',
			kind: 'peg',
			tier: 'A',
			rate: 1.02041,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1967',
				129,
				'The Fund concurred in the par value proposed by the United Kingdom for the new monetary unit of the Bahama Islands, in respect of which the United Kingdom has accepted the Fund Agreement, at the rate of 1.02041 Bahamian dollars per U.S. dollar, effective May 25, 1966.'
			)
		]
	},
	{
		record: 'IMF67-GHC',
		event: {
			currency: 'GHC',
			date: '1967-02-23',
			kind: 'peg',
			tier: 'A',
			rate: 0.714286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1967', 130, 'effective February 23', '1967.', '0.714286 per U.S. dol')]
	},
	{
		record: 'IMF67-SGD',
		event: {
			currency: 'SGD',
			date: '1967-06-12',
			kind: 'peg',
			tier: 'A',
			rate: 3.06122,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1967', 130, 'the Singapore dollar', 'effective June 12', '1967.', '3.06122')]
	},
	{
		record: 'IMF67-GHC-dev',
		event: {
			currency: 'GHC',
			date: '1967-07-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 1.02041,
			against: 'USD',
			text: 'Devalued, from 0.714286 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1967',
				130,
				'effective July 8',
				'1967.',
				'1.02041',
				'from N¢ 0.714286 per U.S. dollar'
			)
		]
	},
	{
		record: 'IMF67-NZD',
		event: {
			currency: 'NZD',
			date: '1967-07-10',
			kind: 'peg',
			tier: 'A',
			rate: 0.719194,
			against: 'USD',
			text: 'Par value set for the new New Zealand dollar.'
		},
		cites: [
			b(
				'imf-ar-1967',
				130,
				'the New Zealand dollar',
				'which replaced the New Zealand pound',
				'effective July 10',
				'1967.',
				'0.719194'
			)
		]
	},
	{
		record: 'IMF66-GYD',
		event: {
			currency: 'GYD',
			date: '1967-02-13',
			kind: 'peg',
			tier: 'A',
			rate: 1.71429,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1967', 130, 'Guyana', 'Dollar', 'February 13, 1967', '1.71429')]
	},
	{
		record: 'IMF66-KES',
		event: {
			currency: 'KES',
			date: '1966-09-14',
			kind: 'peg',
			tier: 'A',
			rate: 7.14286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b('imf-ar-1967', 166, 'September 14, 1966'),
			b('imf-ar-1967', 130, 'Kenya', 'Shilling', '7.14286')
		]
	},
	{
		record: 'IMF66-X-MWP',
		event: {
			currency: 'X-MWP',
			date: '1966-05-27',
			kind: 'peg',
			tier: 'A',
			rate: 0.357143,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1967', 130, 'Malawi', 'Pound', 'May 27, 1966', '0.357143')]
	},
	{
		record: 'IMF66-TZS',
		event: {
			currency: 'TZS',
			date: '1966-08-04',
			kind: 'peg',
			tier: 'A',
			rate: 7.14286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1967', 130, 'Tanzania', 'Shilling', 'August 4, 1966', '7.14286')]
	},
	{
		record: 'IMF66-UGS',
		event: {
			currency: 'UGS',
			date: '1966-08-15',
			kind: 'peg',
			tier: 'A',
			rate: 7.14286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1967', 130, 'Uganda', 'Shilling', 'August 15, 1966', '7.14286')]
	},
	{
		record: 'IMF67-LKR',
		event: {
			currency: 'LKR',
			date: '1967-11-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 5.95237,
			against: 'USD',
			text: 'Devalued, from 4.76190 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Ceylon', 'Rupee', '4.76190', '5.95237', 'Nov. 21, 1967')]
	},
	{
		record: 'IMF67-CYP',
		event: {
			currency: 'CYP',
			date: '1967-11-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Devalued, from 0.357143 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Cyprus', 'Pound', '0.357143', '0.416667', 'Nov. 20, 1967')]
	},
	{
		record: 'IMF67-DKK',
		event: {
			currency: 'DKK',
			date: '1967-11-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 7.5,
			against: 'USD',
			text: 'Devalued, from 6.90714 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Denmark', 'Krone', '6.90714', '7.50000', 'Nov. 21, 1967')]
	},
	{
		record: 'IMF67-FIM',
		event: { currency: 'FIM', date: '1967-10-12', tier: 'A', rate: 4.19997, against: 'USD' },
		cites: [b('imf-ar-1968', 96, 'Finland', 'Markka', '3.20000', '4.19997', 'Oct. 12, 1967')],
		replaces: 'FIM 1967 devaluation'
	},
	{
		record: 'IMF67-GYD',
		event: {
			currency: 'GYD',
			date: '1967-11-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 2.0,
			against: 'USD',
			text: 'Devalued, from 1.71429 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Guyana', 'Dollar', '1.71429', '2.00000', 'Nov. 20, 1967')]
	},
	{
		record: 'IMF67-ISJ',
		event: {
			currency: 'ISJ',
			date: '1967-11-27',
			kind: 'devaluation',
			tier: 'A',
			rate: 57.0,
			against: 'USD',
			text: 'Devalued, from 43.0000 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Iceland', '43.0000', '57.0000', 'Nov. 27, 1967')]
	},
	{
		record: 'IMF67-IEP',
		event: {
			currency: 'IEP',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Devalued, from 0.357143 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Ireland', 'Pound', '0.357143', '0.416667', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-ILP',
		event: {
			currency: 'ILP',
			date: '1967-11-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 3.5,
			against: 'USD',
			text: 'Devalued, from 3.00000 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Israel', 'Pound', '3.00000', '3.50000', 'Nov. 19, 1967')]
	},
	{
		record: 'IMF67-X-JMP',
		event: {
			currency: 'X-JMP',
			date: '1967-11-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Devalued, from 0.357143 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Jamaica', 'Pound', '0.357143', '0.416667', 'Nov. 21, 1967')]
	},
	{
		record: 'IMF67-X-MWP',
		event: {
			currency: 'X-MWP',
			date: '1967-11-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Devalued, from 0.357143 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Malawi', 'Pound', '0.357143', '0.416667', 'Nov. 20, 1967')]
	},
	{
		record: 'IMF67-NPR',
		event: {
			currency: 'NPR',
			date: '1967-12-11',
			kind: 'peg',
			tier: 'A',
			rate: 10.125,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1968', 96, 'Nepal', 'Rupee', '10.1250', 'initial par value', 'Dec. 11, 1967')]
	},
	{
		record: 'IMF67-SLL',
		event: {
			currency: 'SLL',
			date: '1967-11-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.833333,
			against: 'USD',
			text: 'Devalued, from 0.714286 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Sierra Leone', 'Leone', '0.714286', '0.833333', 'Nov. 21, 1967')]
	},
	{
		record: 'IMF67-ESP',
		event: { currency: 'ESP', date: '1967-11-20', tier: 'A', rate: 70.0, against: 'USD' },
		cites: [b('imf-ar-1968', 96, 'Spain', 'Peseta', '60.0000', '70.0000', 'Nov. 20, 1967')],
		replaces: 'ESP 1967 devaluation'
	},
	{
		record: 'IMF67-TTD',
		event: {
			currency: 'TTD',
			date: '1967-11-22',
			kind: 'devaluation',
			tier: 'A',
			rate: 2.0,
			against: 'USD',
			text: 'Devalued, from 1.71429 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1968',
				96,
				'Trinidad and Tobago',
				'TT Dollar',
				'1.71429',
				'2.00000',
				'Nov. 22, 1967'
			)
		]
	},
	{
		record: 'IMF67-ZMK',
		event: {
			currency: 'ZMK',
			date: '1968-01-16',
			kind: 'peg',
			tier: 'A',
			rate: 0.714286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [b('imf-ar-1968', 96, 'Zambia', 'Kwacha', '0.357143', '0.714286', 'Jan. 16, 1968')]
	},
	{
		record: 'IMF67-XCD',
		event: {
			currency: 'XCD',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 2.0,
			against: 'USD',
			text: 'Devalued, from 1.71429 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, '1.71429', '2.00000', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-BZD',
		event: {
			currency: 'BZD',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 1.66667,
			against: 'USD',
			text: 'Devalued, from 1.42857 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'British Honduras', '1.42857', '1.66667', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-FKP',
		event: {
			currency: 'FKP',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Devalued, from 0.357143 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Falkland Islands', '0.357143', '0.416667', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-GIP',
		event: {
			currency: 'GIP',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Devalued, from 0.357143 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Falkland Islands', '0.357143', '0.416667', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-X-FJP',
		event: {
			currency: 'X-FJP',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.4625,
			against: 'USD',
			text: 'Devalued, from 0.396429 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Fiji', '0.396429', '0.462500', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-X-FJP-rev',
		event: {
			currency: 'X-FJP',
			date: '1967-11-26',
			kind: 'revaluation',
			tier: 'A',
			rate: 0.435417,
			against: 'USD',
			text: 'Revalued, from 0.462500 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Fiji', 'Pound', '0.462500', '0.435417', 'Nov. 26, 1967')]
	},
	{
		record: 'IMF67-HKD',
		event: {
			currency: 'HKD',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 6.66667,
			against: 'USD',
			text: 'Devalued, from 5.71429 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Hong Kong', '5.71429', '6.66667', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-HKD-rev',
		event: {
			currency: 'HKD',
			date: '1967-11-22',
			kind: 'revaluation',
			tier: 'A',
			rate: 6.06061,
			against: 'USD',
			text: 'Revalued, from 6.66667 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, 'Hong Kong', 'Dollar', '6.66667', '6.06061', 'Nov. 22, 1967')]
	},
	{
		record: 'IMF67-MUR',
		event: {
			currency: 'MUR',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 5.55555,
			against: 'USD',
			text: 'Devalued, from 4.76190 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, '4.76190', '5.55555', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-SCR',
		event: {
			currency: 'SCR',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 5.55555,
			against: 'USD',
			text: 'Devalued, from 4.76190 to the US dollar.'
		},
		cites: [b('imf-ar-1968', 96, '4.76190', '5.55555', 'Nov. 18, 1967')]
	},
	{
		record: 'IMF67-NZD-dev',
		event: { currency: 'NZD', date: '1967-11-20', tier: 'A', rate: 0.892857, against: 'USD' },
		cites: [b('imf-ar-1968', 96, 'New Zealand', 'Dollar', '0.719194', '0.892857', 'Nov. 20, 1967')],
		replaces: 'NZD 1967-11-21 devaluation'
	},
	{
		record: 'IMF68-ISJ',
		event: {
			currency: 'ISJ',
			date: '1968-11-12',
			kind: 'devaluation',
			tier: 'A',
			rate: 88.0,
			against: 'USD',
			text: 'Devalued, from 57 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1969',
				140,
				'the par value of the Icelandic krona was changed from IKr 57 per U.S. dollar to IKr 88 per U.S. dollar, effective November 12, 1968.'
			)
		]
	},
	{
		record: 'IMF68-X-GMP',
		event: {
			currency: 'X-GMP',
			date: '1968-07-08',
			kind: 'peg',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1969',
				140,
				'An initial par value for the Gambian pound',
				'was established by agreement between the Government of The Gambia and the Fund',
				'effective July 8',
				'1968. This did not involve any change in the existing exchange rate.',
				'equals US$2.40, was established'
			)
		]
	},
	{
		record: 'IMF61-ZAR',
		event: {
			currency: 'ZAR',
			date: '1961-02-14',
			kind: 'peg',
			tier: 'A',
			rate: 0.714286,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1969',
				140,
				'the par value of the South African rand, as established in agreement with the Fund effective February 14, 1961, was R 1 equals US$ 1.40.'
			)
		]
	},
	{
		record: 'IMF69-X-QDR',
		event: {
			currency: 'X-QDR',
			date: '1969-03-11',
			kind: 'peg',
			tier: 'A',
			rate: 4.7619,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1969',
				141,
				'The Fund agreed to the proposal for an initial par value',
				'effective March 11',
				'1969',
				'the same exchange value as the Indian rupee prior to June 6',
				'1966.',
				'Dubai riyal equals US$0.21, the same exchange'
			)
		]
	},
	{
		record: 'IMF69-TOP',
		event: {
			currency: 'TOP',
			date: '1969-03-11',
			kind: 'peg',
			tier: 'A',
			rate: 0.892857,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1969',
				141,
				"This par value is 1 pa'anga equals US$1.12 and became effective March 11, 1969."
			)
		]
	},
	{
		record: 'IMF71-ATS',
		event: {
			currency: 'ATS',
			date: '1971-12-22',
			kind: 'revaluation',
			tier: 'A',
			rate: 23.3001,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 61, 'Austria', 'schilling', '24.7500', '25.2971', '12/22/71')]
	},
	{
		record: 'IMF71-BEF',
		event: {
			currency: 'BEF',
			date: '1971-12-21',
			kind: 'revaluation',
			tier: 'A',
			rate: 44.816,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 61, 'Belgium', 'franc', '50.0000', '48.6572', '12/21/71')]
	},
	{
		record: 'IMF71-DKK',
		event: {
			currency: 'DKK',
			date: '1971-12-21',
			kind: 'revaluation',
			tier: 'A',
			rate: 6.98,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 61, 'Denmark', 'krone', '7.50000', '7.57828', '12/21/71')]
	},
	{
		record: 'IMF71-FIM',
		event: {
			currency: 'FIM',
			date: '1971-12-20',
			kind: 'revaluation',
			tier: 'A',
			rate: 4.1,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 62, 'Finland', 'markka', '4.19997', '4.45143', '12/20/71')]
	},
	{
		record: 'IMF71-DEM',
		event: { currency: 'DEM', date: '1971-12-21', tier: 'A', rate: 3.2225, against: 'USD' },
		cites: [
			b('imf-ar-1972', 62, 'floating', '3.49872', '12/21/71'),
			b('imf-ar-1972', 1, 'deutsche mark'),
			b('imf-ar-1972', 118, 'Germany, Federal Republic of')
		],
		replaces: 'DEM 1971-12-17 revaluation'
	},
	{
		record: 'IMF71-GHC',
		event: {
			currency: 'GHC',
			date: '1971-12-27',
			kind: 'devaluation',
			tier: 'A',
			rate: 1.8182,
			against: 'USD',
			text: 'Devalued in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 62, 'Ghana', 'new cedi', '1.02041', '1.97403', '12/27/71')]
	},
	{
		record: 'IMF71-INR',
		event: {
			currency: 'INR',
			date: '1971-12-20',
			kind: 'revaluation',
			tier: 'A',
			rate: 7.2793,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 62, 'India', 'rupee', '7.50000', '7.90321', '12/20/71')]
	},
	{
		record: 'IMF71-ITL',
		event: {
			currency: 'ITL',
			date: '1971-12-20',
			kind: 'revaluation',
			tier: 'A',
			rate: 581.5015,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 62, 'Italy', 'lira', '625.000', '631.342', '12/20/71')]
	},
	{
		record: 'IMF71-JPY',
		event: { currency: 'JPY', date: '1971-12-20', tier: 'A', rate: 308.0012, against: 'USD' },
		cites: [b('imf-ar-1972', 62, 'Japan', 'yen', '360.000', '334.400', '12/20/71')],
		replaces: 'JPY 1971 revaluation'
	},
	{
		record: 'IMF71-LUF',
		event: {
			currency: 'LUF',
			date: '1971-12-21',
			kind: 'revaluation',
			tier: 'A',
			rate: 44.816,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [
			b('imf-ar-1972', 63, 'Luxembourg', 'franc', '48.6572', '12/21/71'),
			b('imf-ar-1972', 61, '50.0000')
		]
	},
	{
		record: 'IMF71-NLG',
		event: {
			currency: 'NLG',
			date: '1971-12-21',
			kind: 'revaluation',
			tier: 'A',
			rate: 3.2447,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [
			b('imf-ar-1972', 2, 'Netherlands'),
			b('imf-ar-1972', 63, 'guilder', 'floating', '3.52281', '12/21/71')
		]
	},
	{
		record: 'IMF71-NOK',
		event: {
			currency: 'NOK',
			date: '1971-12-21',
			kind: 'revaluation',
			tier: 'A',
			rate: 6.6454,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [
			b('imf-ar-1972', 5, 'Norway'),
			b('imf-ar-1972', 59, 'krone'),
			b('imf-ar-1972', 63, '7.14286', '7.21500', '12/21/71')
		]
	},
	{
		record: 'IMF71-PTE',
		event: {
			currency: 'PTE',
			date: '1971-12-22',
			kind: 'revaluation',
			tier: 'A',
			rate: 27.2501,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [
			b('imf-ar-1972', 5, 'Portugal'),
			b('imf-ar-1972', 61, 'escudo'),
			b('imf-ar-1972', 63, '28.7500', '29.5857', '12/22/71')
		]
	},
	{
		record: 'IMF71-ZAR',
		event: {
			currency: 'ZAR',
			date: '1971-12-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.75,
			against: 'USD',
			text: 'Devalued in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 63, 'South Africa', 'rand', '0.714286', '0.814286', '12/21/71')]
	},
	{
		record: 'IMF71-SEK',
		event: {
			currency: 'SEK',
			date: '1971-12-21',
			kind: 'revaluation',
			tier: 'A',
			rate: 4.8129,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 63, 'Sweden', 'krona', '5.17321', '5.22545', '12/21/71')]
	},
	{
		record: 'IMF71-TRL',
		event: {
			currency: 'TRL',
			date: '1971-12-22',
			kind: 'revaluation',
			tier: 'A',
			rate: 14.0001,
			against: 'USD',
			text: 'Central rate set in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 64, 'Turkey', 'lira', '15.0000', '15.2000', '12/22/71')]
	},
	{
		record: 'IMF71-YUD',
		event: {
			currency: 'YUD',
			date: '1971-12-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 17.0,
			against: 'USD',
			text: 'Devalued in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 64, 'Yugoslavia', 'dinar', '15.0000', '18.4571', '12/21/71')]
	},
	{
		record: 'IMF71-ILP',
		event: {
			currency: 'ILP',
			date: '1971-08-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.2,
			against: 'USD',
			text: 'Devalued in the Smithsonian realignment; the dollar rate is derived from the rate per SDR.'
		},
		cites: [b('imf-ar-1972', 62, '5/17/72', '4.56000', '3.50000'), b('imf-ar-1972', 38, 'pound')]
	},
	{
		record: 'IMF72-USD',
		event: {
			currency: 'USD',
			date: '1972-05-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 38.0,
			against: 'XAU',
			text: 'The dollar devalued against gold, from $35 an ounce.'
		},
		cites: [
			b(
				'imf-ar-1972',
				39,
				'the United States authorities proposed a new par value for the U. S. dollar of US$38 per troy ounce of fine gold, which became effective on May 8, 1972.'
			)
		]
	},
	{
		record: 'IMF72-GBP',
		event: {
			currency: 'GBP',
			date: '1972-06-23',
			kind: 'float',
			tier: 'A',
			text: 'Sterling left to float: its rate no longer held within the announced limits.'
		},
		cites: [
			b(
				'imf-ar-1972',
				39,
				'On June 23, 1972, the Fund was notified by the Government of the United Kingdom that for the time being the market rate for sterling would not necessarily be confined within announced limits either in respect of the U. S. dollar or in respect of EEC currencies.'
			)
		]
	},
	{
		record: 'BMS-CAD-1946',
		event: {
			currency: 'CAD',
			date: '1946-07-05',
			kind: 'revaluation',
			tier: 'B',
			rate: 1.0,
			against: 'USD',
			text: 'Revalued.'
		},
		cites: [
			b(
				'fed-bms-1941-1970',
				1032,
				'On July 5 the Canadian government reduced its official buying rate from 1.10 to 1.00 Canadian dollar per U.S. dollar.'
			)
		]
	},
	{
		record: 'BMS-CAD-1970',
		event: { currency: 'CAD', date: '1970-06-01', tier: 'A' },
		cites: [
			b(
				'imf-ar-1971',
				136,
				'Effective June 1, 1970 the Canadian authorities have not maintained the exchange rate for their currency within the established margins.'
			),
			b(
				'fed-bms-1941-1970',
				1032,
				'On June 1',
				'the Canadian Government announced that',
				'for the time being'
			)
		],
		replaces: 'CAD 1970 float'
	},
	{
		record: 'BMS-SEK-1946',
		event: {
			currency: 'SEK',
			date: '1946-07-13',
			kind: 'revaluation',
			tier: 'B',
			rate: 3.6,
			against: 'USD',
			text: 'Revalued.'
		},
		cites: [
			b(
				'fed-bms-1941-1970',
				1040,
				'Effective July 13, the Swedish Riksbank reduced its buying rate from 4.20 to 3.60 kronor per one U.S. dollar.'
			)
		]
	},
	{
		record: 'BMS-X-NZP-1948',
		event: {
			currency: 'X-NZP',
			date: '1948-08-19',
			kind: 'revaluation',
			tier: 'B',
			rate: 1.0,
			against: 'GBP',
			text: 'Revalued to par with sterling.'
		},
		cites: [
			b(
				'fed-bms-1941-1970',
				1038,
				'Beginning Aug. 19',
				'placing it on a par with the British pound.'
			)
		]
	},
	{
		record: 'BMS-X-FRR-1957',
		event: {
			currency: 'X-FRR',
			date: '1957-08-12',
			kind: 'devaluation',
			tier: 'B',
			rate: 420.0,
			against: 'USD',
			text: 'Devalued.'
		},
		cites: [
			b(
				'fed-bms-1941-1970',
				1033,
				'On Aug. 12',
				'1957',
				'the French authorities established an effective rate of 420 francs per U.S. dollar applicable to most foreign exchange transactions until Oct. 28.'
			)
		]
	},
	{
		record: 'BMS-X-FRR-1958',
		event: { currency: 'X-FRR', date: '1958-12-29', tier: 'B', rate: 493.706, against: 'USD' },
		cites: [
			b(
				'fed-bms-1941-1970',
				1033,
				'Effective Dec. 29, the French franc was devalued from 420 to 493.706 francs per U.S. dollar.'
			)
		],
		replaces: 'X-FRR 1958 devaluation'
	},
	{
		record: 'BMS-FRF-1969',
		event: { currency: 'FRF', date: '1969-08-10', tier: 'A', rate: 5.55419, against: 'USD' },
		cites: [
			b(
				'imf-ar-1970',
				134,
				'the par value of the franc was',
				'changed from F 4.93706 = US$1 to F 5.55419',
				'= US$1, effective August 10, 1969'
			),
			b(
				'fed-bms-1941-1970',
				1033,
				'Effective Aug. 10, the French franc was devalued from 4.94 to 5.55 francs per U.S. dollar.'
			)
		],
		replaces: 'FRF 1969 devaluation'
	},
	{
		record: 'BMS-NLG-1961',
		event: { currency: 'NLG', date: '1961-03-07', tier: 'B', rate: 3.62, against: 'USD' },
		cites: [
			b(
				'fed-bms-1941-1970',
				1037,
				'Effective Mar. 7, the par value of the guilder was changed from 3.80 to 3.62 guilders per U.S. dollar.'
			)
		],
		replaces: 'NLG 1961 revaluation'
	},
	{
		record: 'LON-X-ZAP',
		event: {
			currency: 'X-ZAP',
			date: '1932-12-28',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'28/XII/32',
				'—',
				'I/33'
			),
			b('lon-yearbook-1934-35', 27, 'Union Sud-Africaine — Union of South Africa')
		]
	},
	{
		record: 'LON-ARM',
		event: {
			currency: 'ARM',
			date: '1929-12-16',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Argentine',
				'16/XII/29',
				'10/X/31',
				'XI/29'
			)
		]
	},
	{
		record: 'LON-X-AUP',
		event: {
			currency: 'X-AUP',
			date: '1929-12-17',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Australie — Australia',
				'17/XII/29',
				'—',
				'III/30'
			)
		]
	},
	{
		record: 'LON-X-ATC',
		event: {
			currency: 'X-ATC',
			date: '1933-04-05',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Autriche — Austria',
				'5/IV/33',
				'9/X/31',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-BEF',
		event: {
			currency: 'BEF',
			date: '1935-03-30',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Belgique — Belgium',
				'30/III/35',
				'18/III/35',
				'III/35'
			)
		]
	},
	{
		record: 'LON-BOL',
		event: {
			currency: 'BOL',
			date: '1931-09-25',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Bolivie — Bolivia',
				'25/IX/31',
				'3/X/31',
				'1930'
			)
		]
	},
	{
		record: 'LON-CAD',
		event: {
			currency: 'CAD',
			date: '1931-10-19',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Canada',
				'19/X/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-X-CLS',
		event: {
			currency: 'X-CLS',
			date: '1932-04-20',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Chili — Chile',
				'20/IV/32',
				'30/VII/31',
				'IV/32'
			)
		]
	},
	{
		record: 'LON-COP',
		event: {
			currency: 'COP',
			date: '1931-09-21',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Colombie — Colombia',
				'21/IX/31',
				'21/IX/31',
				'I/32'
			)
		]
	},
	{
		record: 'LON-DKK',
		event: {
			currency: 'DKK',
			date: '1931-09-29',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Danemark — Denmark',
				'29/IX/31',
				'18/XI/31',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-EGP',
		event: {
			currency: 'EGP',
			date: '1931-09-21',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Egypte — Egypt',
				'21/IX/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-ECS',
		event: { currency: 'ECS', date: '1932-02-09', tier: 'B' },
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Equateur — Ecuador',
				'9/II/32',
				'VI/32'
			)
		],
		replaces: 'ECS 1932-02-08 inconvertible'
	},
	{
		record: 'LON-X-EER',
		event: {
			currency: 'X-EER',
			date: '1933-06-28',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Estonie — Estonia',
				'28/VI/33',
				'18/XI/31',
				'28/VI/33'
			)
		]
	},
	{
		record: 'LON-USD',
		event: {
			currency: 'USD',
			date: '1933-03-06',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Etats-Unis — U. S. A.',
				'6/III/33',
				'6/III/33',
				'19/IV/33'
			)
		]
	},
	{
		record: 'LON-X-FIR',
		event: {
			currency: 'X-FIR',
			date: '1931-10-12',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Finlande — Finland',
				'12/X/31',
				'—',
				'X/31'
			)
		]
	},
	{
		record: 'LON-X-GRR',
		event: {
			currency: 'X-GRR',
			date: '1932-04-26',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'26/IV/32',
				'28/IX/31',
				'IV/32'
			)
		]
	},
	{
		record: 'LON-INR',
		event: {
			currency: 'INR',
			date: '1931-09-21',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Inde — India',
				'21/IX/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-IEP',
		event: {
			currency: 'IEP',
			date: '1931-09-26',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'26/IX/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-JPY',
		event: { currency: 'JPY', date: '1931-12-13', tier: 'B' },
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Japon — Japan',
				'13/XII/31',
				'XII/31'
			)
		],
		replaces: 'JPY 1931 inconvertible'
	},
	{
		record: 'LON-X-LUR',
		event: {
			currency: 'X-LUR',
			date: '1935-04-01',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Luxembourg',
				'18/III/35',
				'III/35'
			)
		]
	},
	{
		record: 'LON-X-SSD',
		event: {
			currency: 'X-SSD',
			date: '1931-09-21',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Malaisie brit.',
				'21/IX/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-MXP',
		event: {
			currency: 'MXP',
			date: '1931-07-25',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Mexique — Mexico',
				'25/VII/31',
				'—',
				'VIII/31'
			)
		]
	},
	{
		record: 'LON-NOK',
		event: { currency: 'NOK', date: '1931-09-27', tier: 'A' },
		// The League has the 29th, Denmark's day.
		cites: [
			doc('norges-bank-history', 'On 27 September the gold standard was abolished'),
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'29/IX/31',
				'—',
				'IX/31'
			)
		],
		replaces: 'NOK 1931 inconvertible'
	},
	{
		record: 'LON-X-PAP',
		event: {
			currency: 'X-PAP',
			date: '1931-09-21',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Palestine',
				'21/IX/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-PES',
		event: {
			currency: 'PES',
			date: '1932-05-18',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'18/V/32',
				'—',
				'V/32'
			)
		]
	},
	{
		record: 'LON-PTE',
		event: {
			currency: 'PTE',
			date: '1931-12-31',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Portugal',
				'31/XII/31',
				'21/X/22',
				'X/31'
			)
		]
	},
	{
		record: 'LON-SVC',
		event: { currency: 'SVC', date: '1931-10-08', kind: 'inconvertible', tier: 'B' },
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Salvador',
				'8/X/31',
				'—',
				'X/31'
			)
		],
		replaces: 'SVC 1931 float'
	},
	{
		record: 'LON-THB',
		event: {
			currency: 'THB',
			date: '1932-05-11',
			kind: 'inconvertible',
			tier: 'B',
			text: 'Gold standard suspended.'
		},
		cites: [
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'Siam',
				'—',
				'VI/32'
			)
		]
	},
	{
		record: 'LON-SEK',
		event: {
			currency: 'SEK',
			date: '1931-09-27',
			kind: 'inconvertible',
			tier: 'A',
			text: 'Gold standard suspended: the Riksbank released from redeeming its notes in gold.'
		},
		// Issued on a Sunday at the Riksbank's request of that day; Abildgren (dnb-wp-12) has the 28th and
		// the League the 29th.
		cites: [
			b(
				'se-bankoutskottet-1932-3',
				1,
				'samma den 27 september',
				'30 november 1931 fritog riksbanken från skyldigheten att inlösa av banken'
			),
			b(
				'lon-yearbook-1934-35',
				219,
				'Official Foreign Exchange Control',
				'Depreciation in relation to gold',
				'29/IX/31',
				'—',
				'IX/31'
			)
		]
	},
	{
		record: 'LON-BEF-1935',
		event: { currency: 'BEF', date: '1935-03-31', tier: 'B' },
		cites: [b('lon-yearbook-1934-35', 220, 'Le 31/III', "150632 g d'or fin")],
		replaces: 'BEF 1935 devaluation'
	},
	{
		record: 'IMF66-INR',
		event: {
			currency: 'INR',
			date: '1966-06-06',
			kind: 'devaluation',
			tier: 'A',
			rate: 7.5,
			against: 'USD'
		},
		cites: [
			b(
				'imf-ar-1967',
				129,
				'The Fund concurred in the proposal of the Government of India for a change in the par value of the rupee from Rs 4.7619 per U.S. dollar to Rs 7.5 per U.S. dollar, effective June 6, 1966.'
			)
		],
		replaces: 'INR 1966-06-06 devaluation'
	},
	{
		record: 'IMF67-GBP',
		event: {
			currency: 'GBP',
			date: '1967-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.416667,
			against: 'USD'
		},
		cites: [
			b(
				'imf-ar-1968',
				96,
				'United Kingdom',
				'Pound Sterling',
				'0.357143',
				'0.416667',
				'Nov. 18, 1967'
			)
		],
		replaces: 'GBP 1967-11-18 devaluation'
	},
	{
		record: 'IMF71-PKR',
		event: {
			currency: 'PKR',
			date: '1972-05-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 11.0,
			against: 'USD'
		},
		cites: [b('imf-ar-1972', 63, '11.9428 5/11/72')],
		replaces: 'PKR 1972-05-11 devaluation'
	},
	{
		record: 'IMF61-DEM',
		event: {
			currency: 'DEM',
			date: '1961-03-06',
			kind: 'revaluation',
			tier: 'A',
			rate: 4.0,
			against: 'USD'
		},
		cites: [
			b(
				'imf-ar-1961',
				6,
				'The decision to appreciate the deutsche mark by 5 per cent, effective on March 6, was made in order to lessen the expansionary pressures in the domestic economy'
			)
		],
		replaces: 'DEM 1961-03-06 revaluation'
	},
	{
		record: 'BMS-DEM-1969',
		event: {
			currency: 'DEM',
			date: '1969-10-26',
			kind: 'revaluation',
			tier: 'A',
			rate: 3.66,
			against: 'USD'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'the par value of the deutsche mark was',
				'changed from DM4.0 = US$1 to DM3.66 =',
				'US$1, effective October 26, 1969'
			),
			b('fed-bms-1941-1970', 1033, 'Effective Oct. 26, the new par value of', '3.66 per U.S.')
		],
		replaces: 'DEM 1969-10-24 revaluation'
	},
	// From the IMF's reports for 1970 and 1971: the changes of May 1969 to May 1971.
	{
		record: 'IMF70-XAF',
		event: {
			currency: 'XAF',
			date: '1969-08-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 277.71,
			against: 'USD',
			text: 'Devalued with the French franc, from 246.853 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1970',
				134,
				'a change in the exchange rate of the CFA franc',
				'from CFAF 246.853 = US$1 to CFAF 277.710',
				'August 11, 1969'
			)
		]
	},
	{
		record: 'IMF70-XOF',
		event: {
			currency: 'XOF',
			date: '1969-08-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 277.71,
			against: 'USD',
			text: 'Devalued with the French franc, from 246.853 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1970',
				134,
				'a change in the exchange rate of the CFA franc',
				'from CFAF 246.853 = US$1 to CFAF 277.710',
				'August 11, 1969'
			)
		]
	},
	{
		record: 'IMF70-MGF',
		event: {
			currency: 'MGF',
			date: '1969-08-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 277.71,
			against: 'USD',
			text: 'Devalued with the French franc, from 246.853 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1970',
				134,
				'of the Malagasy Republic for a change',
				'FMG 246.853 = US$1 to FMG 277.710',
				'August 11, 1969'
			)
		]
	},
	{
		record: 'IMF70-MLF',
		event: {
			currency: 'MLF',
			date: '1969-08-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 555.419,
			against: 'USD',
			text: 'Devalued with the French franc, from 493.706 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1970',
				134,
				'of Mali for a change in the exchange',
				'rate of the Mali franc from MF 493.706 =',
				'US$1 to MF 555.419',
				'August 11, 1969'
			)
		]
	},
	{
		record: 'IMF70-XPF',
		event: {
			currency: 'XPF',
			date: '1969-08-10',
			kind: 'devaluation',
			tier: 'A',
			rate: 100.985,
			against: 'USD',
			text: 'Devalued with the French franc, from 89.7647 to the US dollar.'
		},
		cites: [b('imf-ar-1970', 134, 'CFP franc', '=0.055 French', '89.7647', '100.985')]
	},
	{
		record: 'IMF70-DEM-float',
		event: {
			currency: 'DEM',
			date: '1969-09-30',
			kind: 'float',
			tier: 'A',
			text: 'The Deutsche Mark left to float, outside its margins, until its revaluation of 26 October.'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'would',
				'not ensure that rates for exchange transactions',
				'involving the deutsche mark within their territory',
				'This situation existed from September 30, 1969',
				'until October 26, 1969.'
			)
		]
	},
	{
		record: 'IMF70-MTL',
		event: {
			currency: 'MTL',
			date: '1969-06-27',
			kind: 'peg',
			tier: 'A',
			rate: 0.416667,
			against: 'USD',
			text: 'First par value agreed with the IMF, at the existing rate.'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'An initial par value for the Malta pound at the',
				'0.416667 = US$1 was established',
				'effective June 27, 1969. This did',
				'not involve any change in the existing rate of'
			)
		]
	},
	{
		record: 'IMF70-JMD',
		event: {
			currency: 'JMD',
			date: '1969-09-08',
			kind: 'peg',
			tier: 'A',
			rate: 0.833333,
			against: 'USD',
			text: 'Par value set for the new Jamaica dollar, at the pound’s rate.'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'the par value of',
				'the Jamaica dollar was established at J$0.833333',
				'effective September 8, 1969'
			)
		]
	},
	{
		record: 'IMF70-FJD',
		event: {
			currency: 'FJD',
			date: '1969-05-14',
			kind: 'peg',
			tier: 'A',
			rate: 0.870836,
			against: 'USD',
			text: 'Par value set for the new Fiji dollar, at the pound’s rate.'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'values for the Fiji dollar, which replaced the Fiji',
				'pound, at $F 0.870836 =',
				'May 14, 1969'
			)
		]
	},
	{
		record: 'IMF70-BMD',
		event: {
			currency: 'BMD',
			date: '1970-02-06',
			kind: 'peg',
			tier: 'A',
			rate: 1,
			against: 'USD',
			text: 'Par value set for the new Bermuda dollar, at par with the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'for the Bermuda dollar, which',
				'replaced the Bermuda pound, at BER$1 =',
				'US$1, effective February 6, 1970'
			)
		]
	},
	{
		record: 'IMF70-BSD',
		event: {
			currency: 'BSD',
			date: '1970-02-02',
			kind: 'revaluation',
			tier: 'A',
			rate: 1,
			against: 'USD',
			text: 'Revalued to par with the US dollar, from 1.02041.'
		},
		cites: [
			b(
				'imf-ar-1970',
				135,
				'the par value of the Bahamian',
				'was changed from B$ 1.02041 = US$1 to',
				'effective February 2, 1970'
			)
		]
	},
	{
		record: 'IMF71-TRL-1970',
		event: {
			currency: 'TRL',
			date: '1970-08-09',
			kind: 'devaluation',
			tier: 'A',
			rate: 15,
			against: 'USD',
			text: 'Devalued, from 9 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1971',
				155,
				'the par value of',
				'the Turkish lira was changed from LT 9 = US$1',
				'to LT 15 = US$1, effective August 9, 1970'
			)
		]
	},
	{
		record: 'IMF71-ECS-1970',
		event: {
			currency: 'ECS',
			date: '1970-08-17',
			kind: 'devaluation',
			tier: 'A',
			rate: 25,
			against: 'USD',
			text: 'Devalued, from 18 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1971',
				156,
				'par value of the sucre from S/ 18 = US$1 to',
				'S/ 25 = US$1, effective August 17, 1970'
			)
		]
	},
	{
		record: 'IMF71-YUD-1971',
		event: {
			currency: 'YUD',
			date: '1971-01-23',
			kind: 'devaluation',
			tier: 'A',
			rate: 15,
			against: 'USD',
			text: 'Devalued, from 12.5 to the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1971',
				156,
				'dinar',
				'from Din',
				'12.5 = US$1 to',
				'Din 15 = US$1, effective January 23, 1971'
			)
		]
	},
	{
		record: 'IMF71-ZRZ',
		event: {
			currency: 'ZRZ',
			date: '1970-09-02',
			kind: 'peg',
			tier: 'A',
			rate: 0.5,
			against: 'USD',
			text: 'First par value agreed with the IMF, at the existing rate.'
		},
		cites: [
			b(
				'imf-ar-1971',
				156,
				'the zaire',
				'at Z 0.50 = US$1, effective September 2, 1970',
				'Both par values were established',
				'at the existing rates of exchange.'
			)
		]
	},
	{
		record: 'IMF71-TWD',
		event: {
			currency: 'TWD',
			date: '1970-09-04',
			kind: 'peg',
			tier: 'A',
			rate: 40,
			against: 'USD',
			text: 'First par value agreed with the IMF, at the existing rate.'
		},
		cites: [
			b(
				'imf-ar-1971',
				156,
				'for the new',
				'Taiwan dollar at NT$40 = US$1, effective Sep',
				'tember 4, 1970'
			)
		]
	},
	{
		record: 'IMF71-MWK',
		event: {
			currency: 'MWK',
			date: '1971-02-15',
			kind: 'peg',
			tier: 'A',
			rate: 0.833333,
			against: 'USD',
			text: 'Par value set for the new kwacha, at the pound’s rate.'
		},
		cites: [
			b(
				'imf-ar-1971',
				156,
				'A par value',
				'for the Malawi kwacha of MK 0.833333 = US$1',
				'effective the same date'
			)
		]
	},
	{
		record: 'IMF71-CHF-1971',
		event: {
			currency: 'CHF',
			date: '1971-05-10',
			kind: 'revaluation',
			tier: 'A',
			text: 'The Swiss franc revalued, after the exchange markets closed on 5 May.'
		},
		cites: [b('imf-ar-1971', 136, 'Revaluation of the Swiss franc, effective May 10, 1971.')]
	},
	{
		record: 'IMF71-DEM-1971',
		event: {
			currency: 'DEM',
			date: '1971-05-10',
			kind: 'float',
			tier: 'A',
			text: 'The Deutsche Mark left to float, outside its margins, until the realignment of December.'
		},
		cites: [
			b(
				'imf-ar-1971',
				137,
				'Effective May 10, 1971 the German and the Netherlands authorities have not maintained the exchange rates for their currencies within the established margins.'
			)
		]
	},
	{
		record: 'IMF71-NLG-1971',
		event: {
			currency: 'NLG',
			date: '1971-05-10',
			kind: 'float',
			tier: 'A',
			text: 'The guilder left to float, outside its margins, until the realignment of December.'
		},
		cites: [
			b(
				'imf-ar-1971',
				137,
				'Effective May 10, 1971 the German and the Netherlands authorities have not maintained the exchange rates for their currencies within the established margins.'
			)
		]
	},
	// From the IMF's reports for 1974–1980: the changes after the par values ended that they date.
	{
		record: 'IMF74-DEM-1973',
		event: {
			currency: 'DEM',
			date: '1973-06-29',
			kind: 'revaluation',
			tier: 'A',
			text: 'The Deutsche Mark revalued by a further 5.5%, within the European joint float.'
		},
		cites: [
			b(
				'imf-ar-1974',
				54,
				'On June 29, 1973 the German authorities communicated to the Fund a new central rate that revalued the deutsche mark by a further 5.5 per cent.'
			)
		]
	},
	{
		record: 'IMF74-NLG-1973',
		event: {
			currency: 'NLG',
			date: '1973-09-17',
			kind: 'revaluation',
			tier: 'A',
			text: 'The guilder revalued by 5%, within the European joint float.'
		},
		cites: [
			b(
				'imf-ar-1974',
				54,
				'the Netherlands and Norway also revalued their currencies by 5 per cent',
				'new central rates were communicated to the Fund by the Netherlands, effective September 17'
			)
		]
	},
	{
		record: 'IMF74-NOK-1973',
		event: {
			currency: 'NOK',
			date: '1973-11-16',
			kind: 'revaluation',
			tier: 'A',
			text: 'The krone revalued by 5%, within the European joint float.'
		},
		cites: [
			b(
				'imf-ar-1974',
				54,
				'the Netherlands and Norway also revalued their currencies by 5 per cent',
				'and by Norway, effective November 16'
			)
		]
	},
	{
		record: 'IMF74-USD-1973',
		event: {
			currency: 'USD',
			date: '1973-10-18',
			kind: 'devaluation',
			tier: 'A',
			text: 'The dollar’s par value lowered by 10%, as proposed in February, after the Congress approved it.'
		},
		cites: [
			b(
				'imf-ar-1974',
				54,
				'the United States proposed and the Fund concurred in a change of the par value of the U.S. dollar effective October 18, 1973, thereby formalizing the devaluation proposed in February.'
			)
		]
	},
	{
		record: 'IMF74-FRF-1974',
		event: {
			currency: 'FRF',
			date: '1974-01-21',
			kind: 'float',
			tier: 'A',
			text: 'The franc left the European joint float, at first for six months.'
		},
		cites: [
			b(
				'imf-ar-1974',
				55,
				'it had decided that from January 21, for a period of six months and on a provisional basis, the exchange rate between the French franc and certain other currencies in the official market would not necessarily be confined within predetermined margins'
			)
		]
	},
	{
		record: 'IMF74-ESP-1974',
		event: {
			currency: 'ESP',
			date: '1974-01-22',
			kind: 'float',
			tier: 'A',
			text: 'The peseta no longer held within its margins against the US dollar.'
		},
		cites: [
			b(
				'imf-ar-1974',
				55,
				'Spain similarly discontinued from January 22 observance of specified margins in exchange transactions between the peseta and the U.S. dollar.'
			)
		]
	},
	{
		record: 'IMF74-CRC-1974',
		event: {
			currency: 'CRC',
			date: '1974-04-25',
			kind: 'peg',
			tier: 'A',
			text: 'A new par value, in a reform of the exchange system.'
		},
		cites: [
			b(
				'imf-ar-1974',
				55,
				'In the context of a reform of its exchange system, Costa Rica adopted a new par value, effective April 25, 1974.'
			)
		]
	},
	{
		record: 'IMF75-ISJ-1974',
		event: {
			currency: 'ISJ',
			date: '1974-09-02',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 17% against the US dollar, as the exchange market reopened after ten days’ suspension.'
		},
		cites: [
			b(
				'imf-ar-1975',
				65,
				'On September 2, 1974 the Icelandic authorities reopened the exchange market after trading had been suspended for the period August 21-30, 1974 and depreciated the krona/U.S. dollar rate by 17 per cent.'
			)
		]
	},
	{
		record: 'IMF75-ZAR-1974-06-24',
		event: {
			currency: 'ZAR',
			date: '1974-06-24',
			kind: 'float',
			tier: 'A',
			text: 'The rand no longer pegged to the US dollar: a managed float.'
		},
		cites: [
			b('sarb-fx-policy-1974', 1, 'effect from 24 June 1974', 'independent managed floating'),
			b(
				'imf-ar-1975',
				65,
				'noted the circumstances that led South Africa to cease pegging the rand to the U.S. dollar and to adopt an exchange rate policy of independent managed floating'
			)
		]
	},
	{
		record: 'IMF75-FJD-1975',
		event: {
			currency: 'FJD',
			date: '1975',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a basket of its main trading partners’ currencies instead of the US dollar, in April.'
		},
		cites: [
			b(
				'imf-ar-1975',
				66,
				'The Fund noted the decision of Fiji to maintain the value of its currency in terms of a weighted basket of the currencies of major trading partners rather than in terms of the U.S. dollar.'
			)
		]
	},
	{
		record: 'IMF80-DEM-1979',
		event: {
			currency: 'DEM',
			date: '1979-09-23',
			kind: 'revaluation',
			tier: 'A',
			text: 'The Deutsche Mark revalued in the European Monetary System: by 5% against the Danish krone, 2% against the others.'
		},
		cites: [
			b(
				'imf-ar-1980',
				47,
				'On September 23, 1979 the deutsche mark was revalued by 5 per cent against the Danish krone and by 2 per cent against the other participating currencies.'
			)
		]
	},
	{
		record: 'IMF80-DKK-1979',
		event: {
			currency: 'DKK',
			date: '1979-11-30',
			kind: 'devaluation',
			tier: 'A',
			text: 'The krone devalued by 4.76% against the other currencies of the European Monetary System.'
		},
		cites: [
			b(
				'imf-ar-1980',
				47,
				'the Danish authorities announced a further devaluation of 4.76 per cent of the krone against all other participating currencies.'
			)
		]
	},
	// The Reichsmark of 30 August 1924, back on gold at the pre-war mark's parity: the Fed's rate for
	// converting the Reichsbank's gold (p. 531, "1924-Jan. 1934"), as dollars per mark; 4.198 is derived.
	{
		record: 'BMS14-X-DER-1924',
		event: {
			currency: 'X-DER',
			date: '1924-08-30',
			kind: 'peg',
			tier: 'B',
			rate: 4.198,
			against: 'USD',
			text: 'The Reichsmark, legal tender from 30 August, back on gold at the old mark’s parity, under the Dawes Plan.'
		},
		cites: [
			b('fed-bms-1914-1941', 531, '1924-Jan. 1934, 1 Reichsmark = $0.2382'),
			wiki(
				'Rentenmark',
				'The Reichsmark became the new legal tender on 30 August 1924, equal in value to the Rentenmark; this marked a return to a gold-backed currency in connection with the implementation of the Dawes Plan.'
			)
		]
	},
	// The returns to gold of 1925–1929, from the notes to the exchange table of the League's 1929 year-book
	// (p. 236). Rates only where the note states one; the table's parities are too garbled in the scan to quote.
	{
		record: 'LON29-BOL',
		event: {
			currency: 'BOL',
			date: '1928-07-11',
			kind: 'peg',
			tier: 'B',
			text: 'Gold parity introduced.'
		},
		cites: [b('lon-yearbook-1929', 236, 'Bolivia : parity in force since July 11th, 1928.')]
	},
	{
		record: 'LON29-X-BRS',
		event: {
			currency: 'X-BRS',
			date: '1926-12-18',
			kind: 'peg',
			tier: 'B',
			text: 'A new gold parity, lower than the old one of 16 pence to the milréis.'
		},
		cites: [
			b(
				'lon-yearbook-1929',
				236,
				'Brazil : according to the parity fixed on December 18th, 1926',
				'The old parity was 16d. per'
			)
		]
	},
	{
		record: 'LON29-X-CLS',
		event: {
			currency: 'X-CLS',
			date: '1925-09-16',
			kind: 'peg',
			tier: 'B',
			text: 'Gold parity set.'
		},
		cites: [
			b('lon-yearbook-1929', 236, 'Chile : according to the par fixed on September 16th, 1925.')
		]
	},
	{
		record: 'LON29-ECS',
		event: {
			currency: 'ECS',
			date: '1927-03-04',
			kind: 'peg',
			tier: 'B',
			text: 'Gold parity set.'
		},
		cites: [
			b('lon-yearbook-1929', 236, 'Ecuador : according to the parity fixed on March 4th, 1927.')
		]
	},
	{
		record: 'LON29-INR',
		event: {
			currency: 'INR',
			date: '1927-04-01',
			kind: 'peg',
			tier: 'B',
			rate: 13.3333,
			against: 'GBP',
			text: 'A new legal parity of 18 pence to the rupee, in place of the 24 pence of 1920.'
		},
		cites: [
			b(
				'lon-yearbook-1929',
				236,
				'new parity in force since April 1st, 1927',
				'legal parity fixed in February 1920'
			)
		]
	},
	{
		record: 'LON29-THB',
		event: {
			currency: 'THB',
			date: '1927',
			kind: 'peg',
			tier: 'B',
			rate: 11,
			against: 'GBP',
			text: 'The rate fixed at 11 to the pound sterling, in April.'
		},
		cites: [b('lon-yearbook-1929', 236, 'the rate has been fixed at 11 ticals for £1')]
	},
	{
		record: 'LON29-BGO',
		event: {
			currency: 'BGO',
			date: '1928-11-22',
			kind: 'peg',
			tier: 'B',
			text: 'Gold parity set.'
		},
		cites: [
			b('lon-yearbook-1929', 236, 'Bulgaria : according to the par fixed on November 22nd, 1928.')
		]
	},
	{
		// R-014. The BIS's reports of 1946 and 1947 speak of a nominal 120 leva from October 1945, which
		// the National Bank's own report for the year doesn't mention.
		record: 'BNB45-BGO',
		event: {
			currency: 'BGO',
			date: '1945-12-14',
			kind: 'devaluation',
			tier: 'A',
			rate: 286.5,
			against: 'USD',
			text: 'The National Bank began to pay 250% on top of its rates for the dollar and other convertible money.'
		},
		cites: [
			read(
				'Bulgarian National Bank, report for 1945 (typescript), p. 8',
				'https://www.bnb.bg/bnbweb/groups/public/documents/bnb_publication/anual_report_1945_bg.pdf',
				'От 14.XII.1945 г. Банката започна да прилага обща премия от 250% към обявения камбиален курс'
			),
			b('frb-1947-10', 1238, 'OFFICIAL ALTERATIONS IN EXCHANGE RATES', 'Leva', '286.50')
		]
	},
	{
		record: 'LON29-X-FIR',
		event: {
			currency: 'X-FIR',
			date: '1925-12-21',
			kind: 'peg',
			tier: 'B',
			text: 'Gold parity set by law.'
		},
		cites: [
			b(
				'lon-yearbook-1929',
				236,
				'Finland : according to the legal par fixed on December 21st, 1925.'
			)
		]
	},
	{
		record: 'LON29-X-GRR',
		event: {
			currency: 'X-GRR',
			date: '1928-05-12',
			kind: 'peg',
			tier: 'B',
			text: 'A new gold parity, at 14.87 drachmae to the old gold drachma.'
		},
		cites: [
			b(
				'lon-yearbook-1929',
				236,
				'Greece : according to the new parity fixed on May 12th, 1928.',
				'1 old gold drachma = 14.87 new drachmae.'
			)
		]
	},
	{
		record: 'LON29-X-PLL',
		event: {
			currency: 'X-PLL',
			date: '1927',
			kind: 'peg',
			tier: 'B',
			text: 'A new gold parity, in October, at 1.719 new złoty to the old.'
		},
		cites: [
			b(
				'lon-yearbook-1929',
				236,
				'according to the new parity in force since October 1927',
				'1.719 new zloty'
			)
		]
	},
	{
		record: 'LON29-X-CSO',
		event: {
			currency: 'X-CSO',
			date: '1929-11-27',
			kind: 'peg',
			tier: 'B',
			text: 'Gold parity set; the rates before were based on the Austro-Hungarian crown’s.'
		},
		cites: [
			b(
				'lon-yearbook-1929',
				236,
				'Czechoslovakia: according to the par introduced on November 27th, 1929.'
			)
		]
	},
	{
		record: 'LON29-BEF',
		event: { currency: 'BEF', date: '1926-10-26', tier: 'B' },
		cites: [
			b('lon-yearbook-1929', 236, 'Belgium : unit in force since October 26th, 1926, the belga')
		],
		replaces: 'BEF 1926 peg'
	},
	{
		record: 'LON29-X-FRR',
		event: { currency: 'X-FRR', date: '1928-06-25', tier: 'B' },
		cites: [
			b('lon-yearbook-1929', 236, 'France : according to the new parity fixed on June 25th, 1928')
		],
		replaces: 'X-FRR 1928 peg'
	},
	{
		record: 'LON29-ITL',
		event: { currency: 'ITL', date: '1927-12-21', tier: 'B' },
		cites: [b('lon-yearbook-1929', 236, 'Italy : parity in force since December 21st, 1927.')],
		replaces: 'ITL 1927 peg'
	},
	// The IMF's Annual Report on Exchange Arrangements and Exchange Restrictions, 1981–1999: each
	// country's "Changes during" the year before the volume. Only clear changes of regime and devaluations of
	// about 10% or more; the many small moves of a basket peg or crawl are left out.
	{
		record: 'AREAER98-CZK-1997-05-27',
		event: {
			currency: 'CZK',
			date: '1997-05-27',
			kind: 'float',
			tier: 'A',
			text: 'Band given up for a managed float.'
		},
		cites: [
			b(
				'imf-areaer-1998',
				278,
				'The foreign exchange rate band was cancelled and a new exchange arrangement was introduced based on a managed floating system'
			)
		]
	},
	{
		record: 'AREAER92-AON-1991-03-15',
		event: {
			currency: 'AON',
			date: '1991-03-15',
			kind: 'devaluation',
			tier: 'A',
			rate: 59.24,
			against: 'USD',
			text: 'Official rate devalued from 29.92 to 59.24 new kwanzas to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				16,
				'The official exchange rate was devalued from NKz 29.92 per US$1 to NKz 59.24 per US$1.'
			)
		]
	},
	{
		record: 'AREAER92-AON-1991-11-18',
		event: {
			currency: 'AON',
			date: '1991-11-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 90,
			against: 'USD',
			text: 'Official rate devalued from 59.24 to 90 new kwanzas to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				16,
				'The official exchange rate was devalued from NKz 59.24 per US$1 to NKz 90 per US$1 and was applied to official transactions'
			)
		]
	},
	{
		record: 'AREAER92-AON-1991-12-28',
		event: {
			currency: 'AON',
			date: '1991-12-28',
			kind: 'devaluation',
			tier: 'A',
			rate: 180,
			against: 'USD',
			text: 'Official rate devalued to 180 new kwanzas to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				16,
				'The official exchange rate was devalued to NKz 180 per US$1, and the surcharge of NKz 90 per US$1 was eliminated'
			)
		]
	},
	{
		record: 'AREAER99-AOR-1998-12-31',
		event: {
			currency: 'AOR',
			date: '1998-12-31',
			kind: 'devaluation',
			tier: 'A',
			rate: 700000,
			against: 'USD',
			text: 'Official rate devalued to 700,000 readjusted kwanzas to the US dollar.'
		},
		cites: [
			b('imf-areaer-1999', 27, 'The official exchange rate was devalued to KZR 700,000 per $1')
		]
	},
	{
		record: 'AREAER90-ARA-1989-12-20',
		event: {
			currency: 'ARA',
			date: '1989-12-20',
			kind: 'float',
			tier: 'A',
			text: 'Exchange market unified under a free float.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				17,
				'The foreign exchange market was unified under a freely floating system'
			)
		]
	},
	{
		record: 'AREAER83-ARL-1982-05-05',
		event: {
			currency: 'ARL',
			date: '1982-05-05',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 14.6% against the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				68,
				'The exchange rate for the peso was changed from $a 11,950 (buying) and $a 12,000 (selling) to $a 14,000 (buying) and $a 14,050 (selling), representing a devaluation of 14.6'
			)
		]
	},
	{
		record: 'AREAER84-AUD-1983-03-08',
		event: {
			currency: 'AUD',
			date: '1983-03-08',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10% against its trade-weighted basket.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				70,
				'The Australian dollar was devalued by 10 percent against its peg level on a trade-weighted basket of currencies, resulting in a middle'
			)
		]
	},
	{
		record: 'AREAER84-AUD-1983-12-12',
		event: {
			currency: 'AUD',
			date: '1983-12-12',
			kind: 'float',
			tier: 'A',
			text: 'Left to float from 12 December 1983; the basket rate was no longer announced.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				70,
				'It was announced that the practice of announcing an exchange rate based on a trade-weighted basket of currencies was being discontinued, and that from December 12, 1983'
			)
		],
		replaces: 'AUD 1983-12-09 float'
	},
	{
		record: 'AREAER98-BGL-1997-07-01',
		event: {
			currency: 'BGL',
			date: '1997-07-01',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the Deutsche Mark under a currency board.'
		},
		cites: [
			b(
				'imf-areaer-1998',
				152,
				'The Bulgarian lev was pegged to the deutsche mark in the context of a currency board arrangement.'
			)
		],
		replaces: 'BGL 1997 peg'
	},
	{
		record: 'AREAER84-BIF-1983-11-23',
		event: {
			currency: 'BIF',
			date: '1983-11-23',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the SDR at 122.70 francs, in place of the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				118,
				'The Burundi franc, which had been pegged to the U.S. dollar at FBu 90 = US$1 since May 1976, was pegged to the SDR at a rate of FBu 122.70'
			)
		]
	},
	{
		record: 'AREAER84-BOP-1983-11-21',
		event: {
			currency: 'BOP',
			date: '1983-11-21',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 60.8%, from 200 to 510.2 pesos to the US dollar (selling).'
		},
		cites: [
			b(
				'imf-areaer-1984',
				102,
				'The exchange rate of the Bolivian peso was changed from $b 196.0 (buying) and $b 200.0 (selling) per US$1 to $b 500.0 (buying) and $b 510.2 (selling) per US$1, representing a devaluation of 60.8'
			)
		]
	},
	{
		record: 'AREAER85-BOP-1984-04-13',
		event: {
			currency: 'BOP',
			date: '1984-04-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 75%, from 510.2 to 2,039 pesos to the US dollar (selling).'
		},
		cites: [
			b(
				'imf-areaer-1985',
				105,
				'The exchange rate of the Bolivian peso was changed from $b 500 (buying) and $b 510.2 (selling) per US$1 to $b 2,000 (buying) and $b 2,039 (selling) per US$1, representing a devaluation of 75'
			)
		]
	},
	{
		record: 'AREAER86-BOP-1985-02-11',
		event: {
			currency: 'BOP',
			date: '1985-02-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 45000,
			against: 'USD',
			text: 'Devalued by 80.95%, from 8,571 to 45,000 pesos to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				131,
				'The official exchange rate of the Bolivian peso was adjusted from $b 8,571 = US$1 to $b 45,000 = US$1 (buying rates), representing a devaluation of 80.95'
			)
		]
	},
	{
		record: 'AREAER86-BOP-1985-05-16',
		event: {
			currency: 'BOP',
			date: '1985-05-16',
			kind: 'devaluation',
			tier: 'A',
			rate: 67000,
			against: 'USD',
			text: 'Devalued by 32.83%, from 45,000 to 67,000 pesos to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				131,
				'The official exchange rate of the Bolivian peso was adjusted from $b 45,000 per U.S. dollar to $b 67,000 (buying rates), representing a devaluation of 32.83'
			)
		]
	},
	{
		record: 'AREAER86-BOP-1985-08-29',
		event: {
			currency: 'BOP',
			date: '1985-08-29',
			kind: 'float',
			tier: 'A',
			text: 'Official rate set by an auction market from now on.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				131,
				'In a major modification of the exchange arrangement, the official exchange rate began to be determined by means of an auction market'
			)
		]
	},
	{
		record: 'AREAER84-BRB-1983-02-27',
		event: {
			currency: 'BRB',
			date: '1983-02-27',
			kind: 'devaluation',
			tier: 'A',
			rate: 379,
			against: 'USD',
			text: 'Devalued by 23%, from 291.95 to 379 cruzeiros to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				110,
				'The exchange rate of the cruzeiro was adjusted from Cr$291.95 = US$1 to Cr$379.00 = US$1 (representing a devaluation of 23 percent)'
			)
		]
	},
	{
		record: 'AREAER81-BWP-1980-06-03',
		event: {
			currency: 'BWP',
			date: '1980-06-03',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a basket of the SDR and the South African rand in equal amounts, in place of the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1981',
				79,
				'The pula was pegged to a basket of currencies consisting of equal amounts for the SDR and the South African rand; this'
			)
		],
		replaces: 'BWP 1980 peg'
	},
	{
		record: 'AREAER86-BWP-1985-01-09',
		event: {
			currency: 'BWP',
			date: '1985-01-09',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				132,
				'The pula was devalued by 15 percent against the currency basket used for determining its exchange rate, and the weight of the'
			)
		]
	},
	{
		record: 'AREAER83-CLP-1982-06-15',
		replaces: 'CLP 1982 devaluation',
		event: {
			currency: 'CLP',
			date: '1982-06-15',
			kind: 'peg',
			tier: 'A',
			rate: 46,
			against: 'USD',
			text: 'Pegged to a currency basket, giving 46 pesos to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				137,
				'The peso was pegged to a basket -of currencies, yielding a rate of Ch$46 per US$1'
			)
		]
	},
	{
		record: 'AREAER85-CLP-1984-09-18',
		event: {
			currency: 'CLP',
			date: '1984-09-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 115,
			against: 'USD',
			text: 'Devalued by 19.1%, from 93 to 115 pesos to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				141,
				'The exchange rate of the peso was changed from Ch$93 per US$1 to Ch$115 per US$1, representing a devaluation of 19.1 percent.'
			)
		]
	},
	{
		record: 'AREAER82-CRC-1981-12-10',
		event: {
			currency: 'CRC',
			date: '1981-12-10',
			kind: 'devaluation',
			tier: 'A',
			rate: 20.16,
			against: 'USD',
			text: 'Official rate devalued from 8.60 to 20.16 colones to the US dollar (selling).'
		},
		cites: [
			b(
				'imf-areaer-1982',
				139,
				'The Legislative Assembly approved a law by which the official exchange rate was devalued from 08.60 per US$1 (selling) to 020.16 per'
			)
		]
	},
	{
		record: 'AREAER93-CYP-1992-06-19',
		event: {
			currency: 'CYP',
			date: '1992-06-19',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the ECU, in place of a trade-weighted basket.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				142,
				'The peg of the Cyprus pound was changed from a trade-weighted basket to a basket based on the ECU. The central rate'
			)
		]
	},
	{
		record: 'AREAER82-DEM-1981-10-05',
		event: {
			currency: 'DEM',
			date: '1981-10-05',
			kind: 'revaluation',
			tier: 'A',
			text: 'Revalued by 5.5% in the European Monetary System.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				188,
				'The deutsche mark and the Netherlands guilder were revalued by 5.5 per cent, while the French franc and the Italian lira were'
			)
		]
	},
	{
		record: 'AREAER84-DEM-1983-03-21',
		event: {
			currency: 'DEM',
			date: '1983-03-21',
			kind: 'revaluation',
			tier: 'A',
			text: 'Revalued by 5.5% in the European Monetary System.'
		},
		cites: [b('imf-areaer-1984', 209, 'The deutsche mark was revalued by 5.5 per')]
	},
	{
		record: 'AREAER95-DZD-1994-04-10',
		event: {
			currency: 'DZD',
			date: '1994-04-10',
			kind: 'devaluation',
			tier: 'A',
			rate: 36,
			against: 'USD',
			text: 'Devalued by 28.1% to 36 dinars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1995',
				10,
				'The exchange rate of the Algerian dinar was devalued by 28.1 percent to DA 36 per US$1'
			)
		]
	},
	{
		record: 'AREAER93-ECS-1992-09-03',
		event: {
			currency: 'ECS',
			date: '1992-09-03',
			kind: 'devaluation',
			tier: 'A',
			rate: 2000,
			against: 'USD',
			text: 'Devalued by 35% and pegged for a time at 2,000 sucres to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				157,
				'The sucre was devalued by 35 percent and pegged temporarily at S/. 2,000 per US$1, and the weekly devaluations were suspended'
			)
		]
	},
	{
		record: 'AREAER99-ECS-1999-02-12',
		event: {
			currency: 'ECS',
			date: '1999-02-12',
			kind: 'float',
			tier: 'A',
			text: 'Allowed to float freely; the dual exchange rate was unified.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				291,
				'The sucre was allowed to float freely, and the dual exchange rate system was unified'
			)
		]
	},
	{
		record: 'AREAER99-EEK-1999-01-01',
		event: {
			currency: 'EEK',
			date: '1999-01-01',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the euro.'
		},
		cites: [b('imf-areaer-1999', 312, 'The exchange rate of the kroon was pegged to the euro')]
	},
	{
		record: 'AREAER90-ESP-1989-06-19',
		event: {
			currency: 'ESP',
			date: '1989-06-19',
			kind: 'peg',
			tier: 'A',
			text: 'Joined the ERM of the European Monetary System.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				450,
				'Spain joined the exchange rate mechanism of the European Monetary System (EMS)'
			)
		]
	},
	{
		record: 'AREAER93-ESP-1992-09-17',
		event: {
			currency: 'ESP',
			date: '1992-09-17',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the ERM devalued by 4.8%.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				470,
				'The central rate of the peseta against the central rates of the currencies of the countries participating in the ERM of the EMS was devalued by 4.8'
			)
		]
	},
	{
		record: 'AREAER93-ESP-1992-11-22',
		event: {
			currency: 'ESP',
			date: '1992-11-22',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the ERM devalued by 6%.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				470,
				'The central rate of the peseta against the central rate of the currencies of the countries participating in the ERM of the EMS was devalued by 6'
			)
		]
	},
	{
		record: 'AREAER94-ESP-1993-05-13',
		event: {
			currency: 'ESP',
			date: '1993-05-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the ERM devalued by 8%.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				464,
				'The central rate of the peseta against the central rates of the currencies of the countries participating in the ERM of the EMS was devalued by 8'
			)
		]
	},
	{
		record: 'AREAER92-FIM-1991-06-07',
		event: {
			currency: 'FIM',
			date: '1991-06-07',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the ECU at 4.87580 markkas.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				167,
				'The Finnish markka was pegged to the ECU at Fmk 4.87580 per ECU 1.'
			)
		],
		replaces: 'FIM 1991 peg'
	},
	{
		record: 'AREAER92-FIM-1991-11-15',
		event: {
			currency: 'FIM',
			date: '1991-11-15',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12.3% after a day’s float, and pegged at 5.55841 markkas to the ECU.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				167,
				'The markka was devalued by 12.3 percent following a temporary float on the previous day, and pegged at Fmk 5.55841 per ECU'
			)
		],
		replaces: 'FIM 1991 devaluation'
	},
	{
		record: 'AREAER82-FRF-1981-10-05',
		event: {
			currency: 'FRF',
			date: '1981-10-05',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 3% in the European Monetary System.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				188,
				'The deutsche mark and the Netherlands guilder were revalued by 5.5 per cent, while the French franc and the Italian lira were devalued by 3'
			)
		]
	},
	{
		record: 'AREAER87-FRF-1986-04-07',
		event: {
			currency: 'FRF',
			date: '1986-04-07',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the European Monetary System lowered from 6.86402 to 6.9628 francs to the ECU.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				220,
				'The central rate of the French franc in the EMS was changed from ECU 1 = F 6.86402 to ECU 1 = F 6.9628'
			)
		]
	},
	{
		record: 'AREAER85-GMD-1984-02-25',
		event: {
			currency: 'GMD',
			date: '1984-02-25',
			kind: 'devaluation',
			tier: 'A',
			rate: 5,
			against: 'GBP',
			text: 'Devalued by 25%, from 4 to 5 dalasis to the pound sterling.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				217,
				'The exchange rate of the dalasi was changed from D 4 = £ stg. 1 to D 5 = £ stg. 1, representing a devaluation of 25'
			)
		]
	},
	{
		record: 'AREAER87-GMD-1986-01-20',
		event: {
			currency: 'GMD',
			date: '1986-01-20',
			kind: 'float',
			tier: 'A',
			text: 'A freely floating interbank market introduced.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				226,
				'An independently floating interbank exchange market system was introduced, under which the commercial banks are free to transact either among themselves or'
			)
		]
	},
	{
		record: 'AREAER86-GRD-1985-10-11',
		event: {
			currency: 'GRD',
			date: '1985-10-11',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15% against all currencies.'
		},
		cites: [
			b('imf-areaer-1986', 252, 'The drachma was devalued by 15 percent in terms of all currencies')
		]
	},
	{
		record: 'AREAER88-GWP-1987-05-04',
		event: {
			currency: 'GWP',
			date: '1987-05-04',
			kind: 'devaluation',
			tier: 'A',
			rate: 650,
			against: 'USD',
			text: 'Devalued by 60%, from 263 to 650 pesos to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				237,
				'The Guinea-Bissau peso was devalued by 60 percent from PG 263 per US$1 to PG 650 per US$1'
			)
		]
	},
	{
		record: 'AREAER85-GYD-1984-01-11',
		event: {
			currency: 'GYD',
			date: '1984-01-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 3.75,
			against: 'USD',
			text: 'Devalued by 20%, from 3.00 to 3.75 dollars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				242,
				'The exchange rate for the Guyana dollar was changed from G$3.00 = US$1 toG$3.75 = US$1, representing a depreciation of 20 percent'
			)
		]
	},
	{
		record: 'AREAER88-GYD-1987-01-19',
		event: {
			currency: 'GYD',
			date: '1987-01-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 10,
			against: 'USD',
			text: 'Central rate changed from 4.40 to 10.00 dollars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				240,
				'The central rate for the Guyana dollar was changed from G$4.40 = US$1 to G$10.00 = US$1.'
			)
		]
	},
	{
		record: 'AREAER90-GYD-1989-04-01',
		event: {
			currency: 'GYD',
			date: '1989-04-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 33,
			against: 'USD',
			text: 'Exchange rates unified, and the official rate changed from 10 to 33 dollars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				199,
				'The exchange rate system was unified, with the abolishments of the bank window rate and the special rates for gold and diamond, and the official rate was changed from G$10.0 = US$1 to G$33.0'
			)
		]
	},
	{
		record: 'AREAER96-HUF-1995-03-13',
		event: {
			currency: 'HUF',
			date: '1995-03-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 8.3%, then adjusted by a crawl announced in advance.'
		},
		cites: [
			b(
				'imf-areaer-1996',
				219,
				'The exchange rate was devalued by 8.3 percent and from that date, the exchange rate peg has been adjusted in accordance with'
			)
		]
	},
	{
		record: 'AREAER86-ILR-1985-07-01',
		event: {
			currency: 'ILR',
			date: '1985-07-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 1500,
			against: 'USD',
			text: 'Devalued by 15.84%, from 1,262.40 to 1,500 sheqalim to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				307,
				'The sheqel was devalued from IS 1,262.40 per US$1 to IS 1,500.00 per US$1, representing a devaluation of 15.84 percent.'
			)
		]
	},
	{
		record: 'AREAER87-ILS-1986-08-01',
		event: {
			currency: 'ILS',
			date: '1986-08-01',
			kind: 'peg',
			tier: 'A',
			text: 'Linked to a trade-weighted basket of five currencies.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				289,
				'The new sheqel was linked to a trade-weighted basket of five major currencies comprising the U.S. dollar, the deutsche mark, the pound'
			)
		]
	},
	{
		record: 'AREAER94-INR-1993-03-01',
		event: {
			currency: 'INR',
			date: '1993-03-01',
			kind: 'float',
			tier: 'A',
			text: 'Exchange rate unified at rates set by the market.'
		},
		cites: [b('imf-areaer-1994', 235, 'The exchange rate system was unified')]
	},
	{
		record: 'AREAER81-IRR-1980-05-22',
		event: {
			currency: 'IRR',
			date: '1980-05-22',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the SDR at 92.300 rials.'
		},
		cites: [
			b(
				'imf-areaer-1981',
				220,
				'The Iranian rial was pegged to the SDR at a rate of Rls 92.300 = SDR 1'
			)
		]
	},
	{
		record: 'AREAER83-ISK-1982-01-14',
		event: {
			currency: 'ISK',
			date: '1982-01-14',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12% on average against foreign currencies.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				245,
				'The krona was devalued by 12 percent on average against foreign currencies as measured by a trade- and payments-weighted exchange rate index.'
			)
		]
	},
	{
		record: 'AREAER83-ISK-1982-08-23',
		event: {
			currency: 'ISK',
			date: '1982-08-23',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 14.3% on average against foreign currencies.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				245,
				'The krona was devalued by 14.3 percent on average against foreign currencies as measured by a trade- and payments-weighted exchange rate index'
			)
		]
	},
	{
		record: 'AREAER84-ISK-1983-05-27',
		event: {
			currency: 'ISK',
			date: '1983-05-27',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 14.6% on average against foreign currencies.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				246,
				'The krona was devalued by 14.6 percent on average against foreign currencies, as measured by an index weighted on a trade and'
			)
		]
	},
	{
		record: 'AREAER85-ISK-1984-11-20',
		event: {
			currency: 'ISK',
			date: '1984-11-20',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12% against a trade-weighted basket.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				256,
				'The Icelandic krona was devalued by 12 percent with reference to its value on a trade-weighted basket of currencies'
			)
		]
	},
	{
		record: 'AREAER82-ITL-1981-03-23',
		event: {
			currency: 'ITL',
			date: '1981-03-23',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rates in the European Monetary System lowered by 6%.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				251,
				'The central rates for the lira in the EMS were adjusted downward by 6 per cent.'
			)
		]
	},
	{
		record: 'AREAER82-ITL-1981-10-05',
		event: {
			currency: 'ITL',
			date: '1981-10-05',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rates in the European Monetary System lowered by 3%.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				252,
				'The central rates of the lira in the EMS were adjusted downward by 3 per cent.'
			)
		]
	},
	{
		record: 'AREAER93-ITL-1992-09-13',
		event: {
			currency: 'ITL',
			date: '1992-09-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the ERM devalued by 7%.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				261,
				'The central rate of the Italian lira against other currencies participating in the exchange rate and intervention mechanism of the EMS was devalued by 7'
			)
		]
	},
	{
		record: 'AREAER93-ITL-1992-09-17',
		event: {
			currency: 'ITL',
			date: '1992-09-17',
			kind: 'float',
			tier: 'A',
			text: 'Withdrawn from the ERM for a time and allowed to float.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				261,
				'The Italian authorities temporarily withdrew the lira from the exchange rate and intervention mechanism of the EMS, and the lira was allowed'
			)
		]
	},
	{
		record: 'AREAER97-ITL-1996-11-25',
		event: {
			currency: 'ITL',
			date: '1996-11-25',
			kind: 'peg',
			tier: 'A',
			text: 'Rejoined the ERM at a central rate of 1,906 lire to the ECU.'
		},
		cites: [
			b(
				'imf-areaer-1997',
				435,
				'Italy rejoined the ERM of the EMS with a central rate of Lit 1,906 to the ECU.'
			)
		]
	},
	{
		record: 'AREAER90-JMD-1989-11-01',
		event: {
			currency: 'JMD',
			date: '1989-11-01',
			kind: 'peg',
			tier: 'A',
			rate: 6.5,
			against: 'USD',
			text: 'Auction market ended; pegged at 6.50 dollars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1990',
				258,
				'The auction foreign exchange market was discontinued, and the external value of the Jamaican dollar was pegged to the U.S. dollar at J$6.50'
			)
		]
	},
	{
		record: 'AREAER83-KES-1982-12-10',
		event: {
			currency: 'KES',
			date: '1982-12-10',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 13%, from 11.95 to 13.74 shillings to the SDR.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				290,
				'The exchange rate of the Kenyan shilling was adjusted from K Sh 11.95 = SDR 1 to K Sh 13.74 = SDR'
			)
		]
	},
	{
		record: 'AREAER94-KES-1993-03-09',
		event: {
			currency: 'KES',
			date: '1993-03-09',
			kind: 'devaluation',
			tier: 'A',
			rate: 45.6,
			against: 'USD',
			text: 'Official rate devalued from 36 to 45.6 shillings to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				272,
				'The official exchange rate was devalued from K Sh 36 to K Sh 45.6 per US$1.'
			)
		]
	},
	{
		record: 'AREAER94-KES-1993-04-20',
		event: {
			currency: 'KES',
			date: '1993-04-20',
			kind: 'devaluation',
			tier: 'A',
			rate: 60,
			against: 'USD',
			text: 'Official rate devalued from 45.6 to 60 shillings to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				272,
				'The official exchange rate was devalued from K Sh 45.6 to K Sh 60 per US$1.'
			)
		]
	},
	{
		record: 'AREAER94-KMF-1994-01-12',
		event: {
			currency: 'KMF',
			date: '1994-01-12',
			kind: 'devaluation',
			tier: 'A',
			rate: 75,
			against: 'FRF',
			text: 'Devalued from 50 to 75 francs to the French franc.'
		},
		cites: [
			b('imf-areaer-1994', 121, 'The Comorian franc was devalued from CF 50 to CF 75 per F 1.')
		]
	},
	{
		record: 'AREAER83-MGF-1982-04-02',
		event: {
			currency: 'MGF',
			date: '1982-04-02',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a currency basket, in place of the French franc at 50 francs.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				306,
				'The Malagasy franc, which was previously pegged to the French franc at FMG 50 = F 1, was pegged to a basket'
			)
		]
	},
	{
		record: 'AREAER88-MGF-1987-06-25',
		event: {
			currency: 'MGF',
			date: '1987-06-25',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 35.75% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				319,
				'The Malagasy franc was devalued by 35.75 percent against the currency basket being used to determine its exchange rate'
			)
		]
	},
	{
		record: 'AREAER86-MRO-1985-02-14',
		event: {
			currency: 'MRO',
			date: '1985-02-14',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 16% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				357,
				'The ouguiya was devalued by 16 percent vis-a-vis the basket of currencies used for determining its exchange rate'
			)
		]
	},
	{
		record: 'AREAER93-MTL-1992-11-25',
		event: {
			currency: 'MTL',
			date: '1992-11-25',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10%.'
		},
		cites: [b('imf-areaer-1993', 325, 'The Maltese lira was devalued by 10 percent')]
	},
	{
		record: 'AREAER88-MVR-1987-03-01',
		event: {
			currency: 'MVR',
			date: '1987-03-01',
			kind: 'float',
			tier: 'A',
			text: 'Allowed to float freely.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				327,
				'The external value of the rufiyaa was allowed to float freely and be determined by demand and supply conditions in the market'
			)
		]
	},
	{
		record: 'AREAER83-MWK-1982-04-24',
		event: {
			currency: 'MWK',
			date: '1982-04-24',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15% against the SDR.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				308,
				'The exchange rate of the Malawi kwacha in terms of its SDR peg was changed from MK 1 = SDR 0.9487 to MK 1 = SDR 0.8250, representing a devaluation of 15'
			)
		]
	},
	{
		record: 'AREAER89-MWK-1988-01-16',
		event: {
			currency: 'MWK',
			date: '1988-01-16',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 15% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				300,
				'The external value of the kwacha was devalued by 15 percent against the basket of currencies to which it is pegged, and'
			)
		]
	},
	{
		record: 'AREAER95-MXN-1994-12-22',
		event: {
			currency: 'MXN',
			date: '1994-12-22',
			kind: 'float',
			tier: 'A',
			text: 'Allowed to float; the crawling peg was given up.'
		},
		cites: [
			b(
				'imf-areaer-1995',
				326,
				'The peso was allowed to float, and the exchange regime based on the crawling peg was abandoned'
			)
		]
	},
	{
		record: 'AREAER86-MXP-1985-07-25',
		event: {
			currency: 'MXP',
			date: '1985-07-25',
			kind: 'devaluation',
			tier: 'A',
			rate: 279.7,
			against: 'USD',
			text: 'Controlled-market rate devalued by 16.7%, from 233.1 to 279.7 pesos to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				363,
				'The midpoint exchange rate in the controlled market was changed from Mex$233.1 = US$1 to Mex$279.7 = US$1, representing a devaluation of 16.7'
			)
		]
	},
	{
		record: 'AREAER88-MZM-1987-01-31',
		event: {
			currency: 'MZM',
			date: '1987-01-31',
			kind: 'devaluation',
			tier: 'A',
			rate: 202,
			against: 'USD',
			text: 'Pegged to the US dollar and devalued by 81%, from 38.674 to 202 meticais.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				348,
				'The metical was pegged to the U.S. dollar and devalued by 81 percent (in foreign currency terms) from Mt. 38.674 (midpoint) = US$1 to Mt. 202'
			)
		]
	},
	{
		record: 'AREAER88-MZM-1987-06-27',
		event: {
			currency: 'MZM',
			date: '1987-06-27',
			kind: 'devaluation',
			tier: 'A',
			rate: 404,
			against: 'USD',
			text: 'Devalued by 50%, from 202 to 404 meticais to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				348,
				'The exchange rate of the metical was devalued by 50 percent (in foreign currency terms) from Mt. 202 (midpoint) = US$1 to Mt. 404'
			)
		]
	},
	{
		record: 'AREAER82-NLG-1981-10-05',
		event: {
			currency: 'NLG',
			date: '1981-10-05',
			kind: 'revaluation',
			tier: 'A',
			text: 'Revalued by 5.5% in the European Monetary System.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				188,
				'The deutsche mark and the Netherlands guilder were revalued by 5.5 per cent, while the French franc and the Italian lira were'
			)
		]
	},
	{
		record: 'AREAER87-NOK-1986-05-12',
		event: {
			currency: 'NOK',
			date: '1986-05-12',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued: the central value of the exchange rate index was raised from 100 to 112.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				380,
				'The Norwegian Government devalued the krone by changing the central value of the Norwegian exchange rate index from 100 to 112 with'
			)
		]
	},
	{
		record: 'AREAER91-NOK-1990-10-19',
		event: {
			currency: 'NOK',
			date: '1990-10-19',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the ECU at 7.9940 kroner, with margins of 2.25%.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				365,
				'The Norwegian krone was pegged to the ECU at NKr 7.9940 = ECU 1, with margins of 2.25 percent around its central'
			)
		]
	},
	{
		record: 'AREAER86-NPR-1985-11-30',
		event: {
			currency: 'NPR',
			date: '1985-11-30',
			kind: 'devaluation',
			tier: 'A',
			rate: 20.5,
			against: 'USD',
			text: 'Devalued from 17.50 to 20.50 rupees to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				374,
				'The Nepalese rupee was devalued from NRs 1.45075 per Indian rupee to NRs 1.70075 per Indian rupee, and from NRs 17.50 = US$1 to NRs 20.50'
			)
		]
	},
	{
		record: 'AREAER85-NZD-1984-07-18',
		event: {
			currency: 'NZD',
			date: '1984-07-18',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 20% against its trade-weighted basket, as exchange dealing resumed.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				362,
				'The suspension of foreign exchange dealings was lifted, and the New Zealand dollar was devalued by 20 percent in terms of its'
			)
		]
	},
	{
		record: 'AREAER87-OMR-1986-01-25',
		event: {
			currency: 'OMR',
			date: '1986-01-25',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10.2%, from 2.89524 to 2.6008 US dollars to the rial.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				382,
				'The exchange rate of the rial Omani was adjusted from RO 1 = US$2.89524 to RO 1 = US$2.6008, representing a devaluation of 10.2'
			)
		],
		replaces: 'OMR 1986 devaluation'
	},
	{
		record: 'AREAER95-PGK-1994-09-11',
		event: {
			currency: 'PGK',
			date: '1994-09-11',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1995',
				384,
				'The kina was devalued by 12 percent against the basket of currencies to which it is pegged'
			)
		]
	},
	{
		record: 'AREAER95-PGK-1994-10-10',
		event: {
			currency: 'PGK',
			date: '1994-10-10',
			kind: 'float',
			tier: 'A',
			text: 'Allowed to float, at rates set in twice-daily auctions.'
		},
		cites: [b('imf-areaer-1995', 384, 'The exchange rate of the kina was allowed to float')]
	},
	{
		record: 'AREAER87-PLZ-1986-02-01',
		event: {
			currency: 'PLZ',
			date: '1986-02-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 13.5% against the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				414,
				'The zloty was devalued by 13.5 percent against the U.S. dollar and by 3.3 percent against the transferable and clearing rubles.'
			)
		]
	},
	{
		record: 'AREAER87-PLZ-1986-09-01',
		event: {
			currency: 'PLZ',
			date: '1986-09-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 19.4% against the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				414,
				'The zloty was devalued by 19.4 percent against the U.S. dollar and by 4.2 percent against the transferable and clearing rubles'
			)
		]
	},
	{
		record: 'AREAER91-PLZ-1990-01-01',
		event: {
			currency: 'PLZ',
			date: '1990-01-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued against the currencies of countries outside the Comecon.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				406,
				"The exchange rate of the zloty was devalued against the currencies of countries other than CMEA members, Albania, and the Democratic People's"
			)
		]
	},
	{
		record: 'AREAER92-PLZ-1991-05-17',
		event: {
			currency: 'PLZ',
			date: '1991-05-17',
			kind: 'devaluation',
			tier: 'A',
			rate: 11100,
			against: 'USD',
			text: 'Devalued from 9,500 to 11,100 zlotys to the US dollar, and pegged to a basket of five currencies.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				399,
				'The exchange rate of the zloty was changed from Zl 9,500 per US$1 to Zl 11,100 per'
			)
		]
	},
	{
		record: 'AREAER84-PTE-1983-06-21',
		event: {
			currency: 'PTE',
			date: '1983-06-21',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12% in effective terms.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				401,
				'The escudo was devalued by 12 percent in terms of its effective exchange rate.'
			)
		]
	},
	{
		record: 'AREAER93-PTE-1992-11-23',
		event: {
			currency: 'PTE',
			date: '1992-11-23',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the ERM devalued by 6%.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				414,
				'The central rate of the Portuguese escudo in the ERM was devalued by 6 percent (together with the Spanish peseta) against other'
			)
		]
	},
	{
		record: 'AREAER94-PTE-1993-05-13',
		event: {
			currency: 'PTE',
			date: '1993-05-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Central rate in the ERM devalued by 6.5%.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				404,
				'The central rate of the Portuguese escudo in the ERM of the EMS was devalued by 6.5 percent (together with the Spanish'
			)
		]
	},
	{
		record: 'AREAER83-SBD-1982-08-13',
		event: {
			currency: 'SBD',
			date: '1982-08-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				412,
				'The Solomon Islands dollar was devalued in terms of its basket of currencies by 10 percent'
			)
		]
	},
	{
		record: 'AREAER97-SCR-1996-05-13',
		event: {
			currency: 'SCR',
			date: '1996-05-13',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to a weighted basket of currencies, in place of the SDR.'
		},
		cites: [
			b(
				'imf-areaer-1997',
				747,
				"The Seychelles rupee ceased to be pegged to the SDR and was pegged to a weighted basket of currencies of Seychelles' main"
			)
		]
	},
	{
		record: 'AREAER82-SDP-1981-11-09',
		event: {
			currency: 'SDP',
			date: '1981-11-09',
			kind: 'devaluation',
			tier: 'A',
			rate: 0.9,
			against: 'USD',
			text: 'Official and parallel rates unified at 0.90 pounds to the US dollar, a fall of 44.4%.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				406,
				'The official and parallel exchange rates were unified at the rate of US$1.11 per LSd 1 (LSd 0.90 per US$1); representing a depreciation of 44.4'
			)
		]
	},
	{
		record: 'AREAER86-SDP-1985-08-12',
		event: {
			currency: 'SDP',
			date: '1985-08-12',
			kind: 'peg',
			tier: 'A',
			rate: 2.5,
			against: 'USD',
			text: 'Pegged to an undisclosed currency basket at 2.50 pounds to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				475,
				'The Sudanese pound was pegged to an undisclosed basket of currencies at the prevailing rate of LSd 2.50 = US$1'
			)
		]
	},
	{
		record: 'AREAER88-SDP-1987-10-03',
		event: {
			currency: 'SDP',
			date: '1987-10-03',
			kind: 'devaluation',
			tier: 'A',
			rate: 4.5,
			against: 'USD',
			text: 'Official and commercial bank rates unified at 4.5 pounds to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				452,
				'The official and commercial bank exchange rates, previously set at US$1 = LSd 2.50 and US$1 = LSd 4.05, respectively, were unified at the rate of US$1 = LSd 4.50'
			)
		]
	},
	{
		record: 'AREAER92-SDP-1991-10-06',
		event: {
			currency: 'SDP',
			date: '1991-10-06',
			kind: 'devaluation',
			tier: 'A',
			rate: 15,
			against: 'USD',
			text: 'Official rate devalued from 4.5 to 15 pounds to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				459,
				'The official exchange rate was devalued from Lsd 4.5 per US$1 to Lsd 15 per US$1'
			)
		]
	},
	{
		record: 'AREAER82-SEK-1981-09-14',
		event: {
			currency: 'SEK',
			date: '1981-09-14',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10% against its basket of 15 currencies.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				416,
				'The Swedish krona was devalued by 10 per cent in relation to the composite of 15 currencies'
			)
		]
	},
	{
		record: 'AREAER83-SEK-1982-10-08',
		event: {
			currency: 'SEK',
			date: '1982-10-08',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued: the benchmark of the currency index was raised from 111 to 132.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				443,
				'The Sveriges Riksbank increased the benchmark of the currency index from a level of 111 to 132 (August 1977 = 100)'
			)
		]
	},
	{
		record: 'AREAER92-SEK-1991-05-17',
		event: {
			currency: 'SEK',
			date: '1991-05-17',
			kind: 'peg',
			tier: 'A',
			text: 'Pegged to the ECU at 7.40054 kronor, in place of a trade-weighted basket.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				467,
				'The peg of the Swedish krona was changed from a trade-weighted basket to a basket based on the ECU. The central value was set at Skr 7.40054'
			)
		]
	},
	{
		record: 'AREAER93-SEK-1992-11-19',
		event: {
			currency: 'SEK',
			date: '1992-11-19',
			kind: 'float',
			tier: 'A',
			text: 'ECU peg given up; allowed to float.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				493,
				'The Riksbank announced that the peg of the Swedish krona to the ECU would be discontinued and that the exchange rate would'
			)
		]
	},
	{
		record: 'AREAER84-SLL-1983-07-01',
		event: {
			currency: 'SLL',
			date: '1983-07-01',
			kind: 'peg',
			tier: 'A',
			rate: 2.5,
			against: 'USD',
			text: 'Rates unified and pegged at 2.50 leones to the US dollar, in place of the SDR.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				424,
				'The official and commercial rates for the leone were unified; the peg of the leone to the SDR was discontinued, and a new exchange rate of Le 2.50'
			)
		]
	},
	{
		record: 'AREAER86-SLL-1985-02-21',
		event: {
			currency: 'SLL',
			date: '1985-02-21',
			kind: 'devaluation',
			tier: 'A',
			rate: 6,
			against: 'USD',
			text: 'Devalued by 58.3%, from 2.5 to 6 leones to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				453,
				'The leone was devalued from Le 2.5 = US$1 to Le 6 = US$1, representing a devaluation of 58.3 percent, and the'
			)
		]
	},
	{
		record: 'AREAER83-SOS-1982-07-01',
		event: {
			currency: 'SOS',
			date: '1982-07-01',
			kind: 'peg',
			tier: 'A',
			text: 'Dual rates unified, and pegged to the SDR at 16.5 shillings.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				415,
				'The dual exchange rate system was unified and the Somali shilling was pegged to the SDR at the rate of So. Sh. 16.5'
			)
		]
	},
	{
		record: 'AREAER88-STD-1987-07-22',
		event: {
			currency: 'STD',
			date: '1987-07-22',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 54.75%, from 45.25 to 100 dobras to the SDR.'
		},
		cites: [
			b(
				'imf-areaer-1988',
				422,
				'The exchange rate of the dobra was adjusted from Db 45.25 = SDR 1 to Db 100 = SDR 1, representing a devaluation of 54.75'
			)
		]
	},
	{
		record: 'AREAER92-STD-1991-09-01',
		event: {
			currency: 'STD',
			date: '1991-09-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 280.021,
			against: 'USD',
			text: 'Devalued by about 40% to 280.021 dobras to the US dollar, then a crawling peg.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				421,
				'The external value of the dobra was devalued by about 40 percent to Db 280.021 per US$1, and the authorities subsequently began'
			)
		]
	},
	{
		record: 'AREAER87-SVC-1986-01-22',
		event: {
			currency: 'SVC',
			date: '1986-01-22',
			kind: 'devaluation',
			tier: 'A',
			rate: 5,
			against: 'USD',
			text: 'Official rate devalued from 2.5 to 5 colones to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				200,
				'The official exchange rate of the colon was changed from G 2.5 per US$1 to G 5.0 per US$1'
			)
		]
	},
	{
		record: 'AREAER85-THB-1984-11-05',
		event: {
			currency: 'THB',
			date: '1984-11-05',
			kind: 'devaluation',
			tier: 'A',
			rate: 27,
			against: 'USD',
			text: 'Devalued by 14.8%, from 23 to 27 baht to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				483,
				'With effect from November 5, 1984, the exchange rate of the baht was changed from US$1 = B 23 to US$1 = B 27, representing a devaluation of 14.8'
			)
		]
	},
	{
		record: 'AREAER96-TMM-1995-09-19',
		event: {
			currency: 'TMM',
			date: '1995-09-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 200,
			against: 'USD',
			text: 'Official rate devalued from 75 to 200 manats to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1996',
				496,
				'The official exchange rate was devalued to manat 200 per $1 from manat 75 per $1, and the commercial (cash) exchange rate'
			)
		]
	},
	{
		record: 'AREAER86-TTD-1985-12-18',
		event: {
			currency: 'TTD',
			date: '1985-12-18',
			kind: 'devaluation',
			tier: 'A',
			rate: 3.6,
			against: 'USD',
			text: 'Official rate devalued by 33.3%, from 2.40 to 3.60 dollars to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				504,
				'The official exchange rate of the Trinidad and Tobago dollar was adjusted from TT$2.40 per US$1 to TT$3.60 per US$1, representing a devaluation of 33.3'
			)
		]
	},
	{
		record: 'AREAER83-TZS-1982-03-08',
		event: {
			currency: 'TZS',
			date: '1982-03-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 9.28435,
			against: 'USD',
			text: 'Central rate changed from 8.440 to 9.28435 shillings to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				450,
				'The Bank of Tanzania changed the central rate of the shilling against the U.S. dollar from T Sh 8.440 = US$1 to T Sh 9.28435'
			)
		]
	},
	{
		record: 'AREAER84-TZS-1983-06-06',
		event: {
			currency: 'TZS',
			date: '1983-06-06',
			kind: 'devaluation',
			tier: 'A',
			rate: 12.17875,
			against: 'USD',
			text: 'Devalued by 20%, from 9.743 to 12.17875 shillings to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				466,
				'The central rate for the Tanzanian shilling was changed from T Sh 9.743 = US$1 to T Sh 12.17875 = US$1, representing a devaluation of 20'
			)
		]
	},
	{
		record: 'AREAER85-TZS-1984-06-15',
		event: {
			currency: 'TZS',
			date: '1984-06-15',
			kind: 'devaluation',
			tier: 'A',
			rate: 17,
			against: 'USD',
			text: 'Midpoint rate changed from 12.59 to 17.00 shillings to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1985',
				479,
				'The midpoint exchange rate of the Tanzania shilling vis-a-vis the U.S. dollar, the intervention currency, was changed from T Sh 12.59 per US$1 to T Sh 17.00'
			)
		]
	},
	{
		record: 'AREAER82-UGS-1981-06-08',
		event: {
			currency: 'UGS',
			date: '1981-06-08',
			kind: 'float',
			tier: 'A',
			text: 'Fixed link to the SDR ended; allowed to float.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				447,
				'The fixed relationship between the Uganda shilling and the SDR at the rate of U Sh 9.6600 = SDR 1 was discontinued'
			)
		]
	},
	{
		record: 'AREAER89-UGX-1988-07-01',
		event: {
			currency: 'UGX',
			date: '1988-07-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 150,
			against: 'USD',
			text: 'Devalued from 60 to 150 shillings to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				507,
				'The exchange rate for the Uganda shilling was devalued from U Sh 60 = US$1 to USh 150 = US$1.'
			)
		]
	},
	{
		record: 'AREAER96-VEB-1995-12-11',
		event: {
			currency: 'VEB',
			date: '1995-12-11',
			kind: 'devaluation',
			tier: 'A',
			rate: 290,
			against: 'USD',
			text: 'Official rate devalued to 290 bolívares to the US dollar.'
		},
		cites: [b('imf-areaer-1996', 521, 'The official exchange rate was devalued to Bs 290 per $1')]
	},
	{
		record: 'AREAER96-VEB-1996-04-22',
		event: {
			currency: 'VEB',
			date: '1996-04-22',
			kind: 'float',
			tier: 'A',
			text: 'Rates unified under a temporary managed float.'
		},
		cites: [
			b(
				'imf-areaer-1996',
				521,
				'The exchange rate was unified under a temporary managed float exchange system.'
			)
		]
	},
	{
		record: 'AREAER82-VNN-1981-07-06',
		event: {
			currency: 'VNN',
			date: '1981-07-06',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued against the SDR from 3.06459 to 10.37883 dong.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				470,
				'The dong was devalued against the SDR from D 3.06459 per SDR 1 to a new official rate of D 10.37883 per'
			)
		]
	},
	{
		record: 'AREAER86-WST-1985-03-01',
		event: {
			currency: 'WST',
			date: '1985-03-01',
			kind: 'peg',
			tier: 'A',
			text: 'Fixed link to the New Zealand dollar ended; rate set against a basket.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				544,
				'The de facto fixed relationship between the Western Samoa tala and the New Zealand dollar was discontinued, and it was announced that'
			)
		]
	},
	{
		record: 'AREAER86-X-NIR-1985-02-08',
		event: {
			currency: 'X-NIR',
			date: '1985-02-08',
			kind: 'devaluation',
			tier: 'A',
			rate: 28,
			against: 'USD',
			text: 'Official rate devalued from 10 to 28 córdobas to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1986',
				385,
				'The exchange arrangement was modified as follows: (1) The official exchange rate was adjusted from C$10 = US$1 to C$28 = US$1'
			)
		]
	},
	{
		record: 'AREAER87-X-NIR-1986-02-01',
		event: {
			currency: 'X-NIR',
			date: '1986-02-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 70,
			against: 'USD',
			text: 'Official rate devalued from 28 to 70 córdobas to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1987',
				370,
				'The official exchange rate was devalued from C$28 per US$1 to C$70 per US$1'
			)
		]
	},
	{
		record: 'AREAER89-X-SYL-1988-01-01',
		event: {
			currency: 'X-SYL',
			date: '1988-01-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'Official rate devalued from 3.95 to 11.25 pounds to the US dollar (selling).'
		},
		cites: [
			b(
				'imf-areaer-1989',
				471,
				'The official exchange rate was devalued from LS 3.90 (buying) and LS 3.95 (selling) per US$1 to LS 11.20 (buying) and LS 11.25'
			)
		]
	},
	{
		record: 'AREAER83-YUD-1982-10-22',
		event: {
			currency: 'YUD',
			date: '1982-10-22',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 16.7% against the US dollar.'
		},
		cites: [
			b('imf-areaer-1983', 509, 'The dinar was devalued by 16.7 percent against the U.S. dollar')
		]
	},
	{
		record: 'AREAER91-YUN-1991-01-01',
		event: {
			currency: 'YUN',
			date: '1991-01-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 9,
			against: 'DEM',
			text: 'Devalued by 22% to a new fixed peg of 9 dinars to the Deutsche Mark.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				552,
				'It was announced that a 22 percent devaluation of the dinar in foreign currency terms to a new fixed peg of Din 9'
			)
		]
	},
	{
		record: 'AREAER84-ZMK-1983-01-07',
		event: {
			currency: 'ZMK',
			date: '1983-01-07',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 20% against the SDR.'
		},
		cites: [b('imf-areaer-1984', 543, 'The kwacha was devalued by 20 percent against the SDR.')]
	},
	{
		record: 'AREAER89-ZMK-1988-11-09',
		event: {
			currency: 'ZMK',
			date: '1988-11-09',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 25%, and pegged to the SDR in place of the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				554,
				'The kwacha was devalued by 25 percent in foreign currency terms and the exchange arrangement was changed from the U.S. dollar to'
			)
		]
	},
	{
		record: 'AREAER81-ZRZ-1980-02-22',
		event: {
			currency: 'ZRZ',
			date: '1980-02-22',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued from 0.3750 to 0.2625 SDR to the zaire.'
		},
		cites: [
			b('imf-areaer-1981', 461, 'The zaire was devalued from Z 1 = SDR 0.3750 to Z 1 = SDR 0.2625.')
		]
	},
	{
		record: 'AREAER82-ZRZ-1981-06-19',
		event: {
			currency: 'ZRZ',
			date: '1981-06-19',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 40%, from 0.2625 to 0.1575 SDR to the zaire.'
		},
		cites: [
			b(
				'imf-areaer-1982',
				485,
				"The zai're was devalued by 40 per cent from Z 1 = SDR 0.2625 to Z 1 = SDR 0.1575."
			)
		]
	},
	{
		record: 'AREAER84-ZRZ-1983-09-12',
		event: {
			currency: 'ZRZ',
			date: '1983-09-12',
			kind: 'devaluation',
			tier: 'A',
			text: 'Official rate devalued by 77.5%, from 0.15750 to 0.03542 SDR to the zaire.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				536,
				"The official exchange rate of the zai're was changed from Z 1 = SDR 0.15750 to Z 1 = SDR 0.03542, representing a devaluation of 77.5"
			)
		]
	},
	{
		record: 'AREAER95-ZWD-1994-01-01',
		event: {
			currency: 'ZWD',
			date: '1994-01-01',
			kind: 'devaluation',
			tier: 'A',
			text: 'Official rate devalued by 17%, and a dual rate introduced.'
		},
		cites: [
			b(
				'imf-areaer-1995',
				553,
				'The official exchange rate was devalued by 17 percent, and a dual exchange rate regime was introduced comprising a market-determined rate for'
			)
		]
	},
	// Days for events the sources above date only by year.
	{
		record: 'AREAER98-AED-1980',
		replaces: 'AED 1997 peg',
		event: {
			currency: 'AED',
			date: '1980',
			kind: 'peg',
			tier: 'A',
			// Not the rate of the event it replaces.
			rate: undefined,
			against: undefined,
			text: 'The dirham held to the US dollar, from November.'
		},
		cites: [
			b(
				'imf-areaer-1998',
				940,
				'The dirham has maintained a stable relationship with the U.S. dollar, the intervention currency, since November 1980'
			)
		]
	},
	{
		record: 'AREAER83-PKR-1982-01-08',
		replaces: 'PKR 1982 float',
		event: {
			currency: 'PKR',
			date: '1982-01-08',
			kind: 'float',
			tier: 'A',
			text: 'The rupee’s peg to the US dollar replaced by a managed float.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				364,
				'A managed floating exchange rate system was introduced for the rupee, formerly pegged to the U.S. dollar'
			)
		]
	},
	{
		record: 'AREAER83-BEF-1982-02-22',
		replaces: 'BEF 1982 devaluation',
		event: {
			currency: 'BEF',
			date: '1982-02-22',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 8.5% in the European Monetary System.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				9,
				'were realigned on February 22',
				'of the Belgian franc and the Danish krone by 8.5 percent and 3 percent, respectively, against the other EMS currencies'
			)
		]
	},
	{
		record: 'AREAER84-ECS-1983-03-19',
		replaces: 'ECS 1983 devaluation',
		event: {
			currency: 'ECS',
			date: '1983-03-19',
			kind: 'devaluation',
			tier: 'A',
			rate: 42,
			against: 'USD',
			text: 'The official rate set at 42 sucres to the US dollar, then lowered a little every day.'
		},
		cites: [
			b(
				'imf-areaer-1984',
				170,
				'The official exchange rate was established at S/. 42 = US$1 or its equivalent in other currencies. In addition, it was announced that, beginning from March 23, 1983, the rate (in terms of sucre per US$1) would increase by S/. 0.04 per U.S. dollar'
			)
		]
	},
	{
		record: 'AREAER85-THB-1984-11-05-peg',
		replaces: 'THB 1984 peg',
		event: {
			currency: 'THB',
			date: '1984-11-05',
			kind: 'peg',
			tier: 'A',
			// Not the rate of the event it replaces.
			rate: undefined,
			against: undefined,
			text: 'The baht’s peg to the US dollar since 1981 ended; its value set against a basket of currencies.'
		},
		cites: [
			b('imf-areaer-1985', 481, 'its de facto peg to the U.S. dollar since 1981 was discontinued')
		]
	},
	{
		record: 'AREAER89-MXP-1988-03-01',
		replaces: 'MXP 1988 peg',
		event: {
			currency: 'MXP',
			date: '1988-03-01',
			kind: 'peg',
			tier: 'A',
			text: 'The rate to the US dollar fixed for three months, under an anti-inflation pact, then to the end of the year.'
		},
		cites: [
			b(
				'imf-areaer-1989',
				322,
				'The Government undertook to fix the exchange rate for the U.S. dollar for a period of three months, within the context of the anti-inflation pact'
			)
		]
	},
	{
		record: 'AREAER91-HNL-1990-03-13',
		replaces: 'HNL 1990 devaluation',
		event: {
			currency: 'HNL',
			date: '1990-03-13',
			kind: 'devaluation',
			tier: 'A',
			rate: 4,
			against: 'USD',
			text: 'A new interbank rate, set first at 4 lempiras to the US dollar and adjusted from time to time.'
		},
		cites: [
			b(
				'imf-areaer-1991',
				212,
				'A new exchange rate system came into operation',
				'was initially set at L4 = US'
			)
		]
	},
	{
		record: 'AREAER92-ARA-1991-03-19',
		event: {
			currency: 'ARA',
			date: '1991-03-19',
			kind: 'peg',
			tier: 'A',
			text: 'The floating rate replaced by a peg to the US dollar, kept between 9,700 and 10,000 australes.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				22,
				'was replaced by a peg to the U.S. dollar',
				'to narrow the band to A 9,700-A 10,000 per US$1'
			)
		]
	},
	{
		record: 'AREAER92-INR-1991-07-03',
		replaces: 'INR 1991 devaluation',
		event: {
			currency: 'INR',
			date: '1991-07-03',
			kind: 'devaluation',
			tier: 'A',
			rate: 25.95,
			against: 'USD',
			text: 'Devalued in two steps, on 1 and 3 July, from 21.00 to 25.95 rupees to the US dollar.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				231,
				'The exchange rate was adjusted from Rs 21.00 per US$1 to Rs 23.12 per US$1',
				'The exchange rate was further adjusted from Rs 23.12 per US$1 to Rs 25.95 per US$1'
			)
		]
	},
	{
		record: 'AREAER92-HTG-1991-09-16',
		replaces: 'HTG 1989 float',
		event: {
			currency: 'HTG',
			date: '1991-09-16',
			kind: 'float',
			tier: 'A',
			text: 'The exchange rates unified and left to the market.'
		},
		cites: [
			b(
				'imf-areaer-1992',
				204,
				'and all transactions began to be conducted at exchange rates determined by demand and supply conditions in the exchange market'
			)
		]
	},
	{
		record: 'AREAER93-FIM-1992-09-08',
		replaces: 'FIM 1992 float',
		event: {
			currency: 'FIM',
			date: '1992-09-08',
			kind: 'float',
			tier: 'A',
			text: 'The markka’s peg to the ECU ended: it fell by 14.2% against the US dollar in a day.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				178,
				'The peg to the European Currency Unit (ECU) was discontinued',
				'representing a 14.2 percent depreciation'
			)
		]
	},
	{
		record: 'AREAER93-NOK-1992-12-10',
		replaces: 'NOK 1992 float',
		event: {
			currency: 'NOK',
			date: '1992-12-10',
			kind: 'float',
			tier: 'A',
			text: 'The krone’s peg to the ECU abandoned, and its value left to the market.'
		},
		cites: [
			b(
				'imf-areaer-1993',
				380,
				'allowed the external value of the krone to be determined by market forces'
			)
		]
	},
	{
		record: 'AREAER94-NPR-1993-02-12',
		replaces: 'NPR 1994 peg',
		event: {
			currency: 'NPR',
			date: '1993-02-12',
			kind: 'peg',
			tier: 'A',
			rate: 1.6,
			against: 'INR',
			text: 'The Nepalese rupee pegged at 1.60 to the Indian rupee.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				353,
				'and the exchange rate against the Indian rupee was changed to NRs 1.60 per Rs 1'
			)
		]
	},
	{
		record: 'AREAER94-NGN-1993-04-01',
		replaces: 'NGN 1993 peg',
		event: {
			currency: 'NGN',
			date: '1993-04-01',
			kind: 'peg',
			tier: 'A',
			rate: 21.9,
			against: 'USD',
			text: 'Pegged at 21.9 naira to the US dollar.'
		},
		cites: [b('imf-areaer-1994', 371, 'The official exchange rate was pegged to N 21.9 per US$1')]
	},
	{
		record: 'AREAER94-TTD-1993-04-13',
		replaces: 'TTD 1993 float',
		event: {
			currency: 'TTD',
			date: '1993-04-13',
			kind: 'float',
			tier: 'A',
			text: 'The Trinidad and Tobago dollar’s peg to the US dollar ended, and its value left to the market.'
		},
		cites: [
			b(
				'imf-areaer-1994',
				510,
				'was allowed to be determined in the interbank market on the basis of demand and'
			)
		]
	},
	{
		record: 'AREAER97-FIM-1996-10-14',
		replaces: 'FIM 1996 peg',
		event: {
			currency: 'FIM',
			date: '1996-10-14',
			kind: 'peg',
			tier: 'A',
			text: 'The markka joined the European Exchange Rate Mechanism.'
		},
		cites: [b('imf-areaer-1997', 315, 'Finland joined the ERM of the EMS')]
	},
	{
		record: 'AREAER99-MYR-1998-09-02',
		replaces: 'MYR 1998 peg',
		event: {
			currency: 'MYR',
			date: '1998-09-02',
			kind: 'peg',
			tier: 'A',
			rate: 3.8,
			against: 'USD',
			text: 'The ringgit pegged at 3.80 to the US dollar, during the Asian financial crisis.'
		},
		cites: [
			b(
				'imf-areaer-1999',
				532,
				'rate of the ringgit would be pegged against the dollar at RM 3.80 per $1'
			)
		]
	},
	{
		record: 'AR75-ZAR-1975-06-27',
		event: {
			currency: 'ZAR',
			date: '1975-06-27',
			kind: 'peg',
			tier: 'A',
			text: 'The rand pegged to the US dollar again, after a year’s managed float.'
		},
		cites: [
			b(
				'imf-ar-1975',
				23,
				'announced on June 27, 1975 that the rate for the rand would in future be held constant in terms of the U. S. dollar'
			)
		]
	},
	{
		record: 'AR75-IRR-1975',
		replaces: 'IRR 1975 float',
		event: {
			currency: 'IRR',
			date: '1975-02-12',
			kind: 'peg',
			// The Fund, an A, gives only the quarter; the day is Reinhart's.
			tier: 'B',
			text: 'The rial pegged to the IMF’s SDR instead of the US dollar.'
		},
		cites: [
			b(
				'mpra-13191',
				64,
				'On February 12, 1975 the Rial’s links to the US dollar were officially terminated and the currency was linked to the SDR.'
			),
			b('imf-ar-1975', 65, 'January 1-March 31, 1975'),
			b(
				'imf-ar-1975',
				66,
				'pegging the Iranian rial to the U.S. dollar and to maintain the par value of the rial in terms of SDRs'
			)
		]
	},
	{
		record: 'AR53-X-GRC-1953-04-09',
		event: {
			currency: 'X-GRC',
			date: '1953-04-09',
			kind: 'devaluation',
			tier: 'A',
			rate: 30000,
			against: 'USD',
			text: 'Devalued by half, from 15,000 to 30,000 to the US dollar, at a single rate.'
		},
		cites: [
			b(
				'imf-ar-1953',
				71,
				'announced the adjustment of the official exchange rate from Dr 15,000 per U.S. dollar to Dr 30,000 per U.S. dollar'
			)
		]
	},
	{
		record: 'AR54-GRD-1954-05-01',
		event: {
			currency: 'GRD',
			date: '1954-05-01',
			kind: 'peg',
			tier: 'A',
			rate: 30,
			against: 'USD',
			text: 'Set at 30 to the US dollar, in place of 30,000 of the old drachma.'
		},
		cites: [
			b(
				'imf-ar-1954',
				92,
				'On May 1, 1954, Greece changed its U. S. dollar exchange rate from 30,000 drachmas to 30 drachmas per U. S. dollar'
			)
		]
	},
	{
		record: 'AR59-PES-1958',
		event: {
			currency: 'PES',
			date: '1958',
			kind: 'float',
			tier: 'A',
			text: 'The sol left to float in January: it had fallen by some 30% by the end of the year.'
		},
		cites: [
			b(
				'imf-ar-1959',
				58,
				'was unpegged in January 1958, and by the end of the year it had fallen by some 30 per cent'
			)
		]
	},
	{
		record: 'MOF-JPY-1973-02-14',
		replaces: 'JPY 1973 float',
		event: {
			currency: 'JPY',
			date: '1973-02-14',
			kind: 'float',
			tier: 'A',
			text: 'The yen left to float, as the US dollar was devalued by 10%.'
		},
		cites: [
			b(
				'mof-policy-1972',
				71,
				'announced a 10% devaluation of',
				'the shift of the yen to the floating exchange rate system, effective February 14'
			)
		]
	},
	{
		record: 'AREAER83-BWP-1982-05-07',
		event: {
			currency: 'BWP',
			date: '1982-05-07',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10% against its currency basket.'
		},
		cites: [
			b(
				'imf-areaer-1983',
				14,
				'On May 7 the Botswana pula was devalued by 10 percent against the currency'
			)
		]
	},
	// R-100, R-113 (2026-12-24): days and rates from central banks' own histories, laws and releases.
	{
		record: 'R113-SEK-1977-04-04',
		event: {
			currency: 'SEK',
			date: '1977-04-04',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 6% within the European joint float.'
		},
		cites: [
			b('dnb-wp-12', 25, 'On 4 April 1977 Swedish kroner was devalued by 6 per cent'),
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August'
			)
		]
	},
	{
		record: 'R113-SEK-1977-08-29',
		event: {
			currency: 'SEK',
			date: '1977-08-29',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 10%, on leaving the European joint float.'
		},
		cites: [
			b('dnb-wp-12', 25, 'When Sweden left the Snake 29 August 1977 and devalued by 10 per cent'),
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August',
				'with Sweden leaving the',
				'on the latter occasion'
			)
		]
	},
	{
		record: 'R113-DKK-1977-04-04',
		event: {
			currency: 'DKK',
			date: '1977-04-04',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 3% within the European joint float.'
		},
		cites: [
			b(
				'dnb-wp-12',
				25,
				'On 4 April 1977 Swedish kroner was devalued by 6 per cent',
				'Norwegian kroner and Danish kroner were devalued by 3 per cent'
			),
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August'
			)
		]
	},
	{
		record: 'R113-DKK-1977-08-29',
		event: {
			currency: 'DKK',
			date: '1977-08-29',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 5% within the European joint float.'
		},
		cites: [
			b(
				'dnb-wp-12',
				25,
				'When Sweden left the Snake 29 August 1977 and devalued by 10 per cent',
				'Norwegian kroner and Danish kroner were devalued by 5 per cent within the Snake'
			),
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August'
			)
		]
	},
	{
		record: 'R113-NOK-1977-04-04',
		event: {
			currency: 'NOK',
			date: '1977-04-04',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 3% within the European joint float.'
		},
		cites: [
			b(
				'dnb-wp-12',
				25,
				'On 4 April 1977 Swedish kroner was devalued by 6 per cent',
				'Norwegian kroner and Danish kroner were devalued by 3 per cent'
			),
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August'
			)
		]
	},
	{
		record: 'R113-NOK-1977-08-29',
		event: {
			currency: 'NOK',
			date: '1977-08-29',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 5% within the European joint float.'
		},
		cites: [
			b(
				'dnb-wp-12',
				25,
				'When Sweden left the Snake 29 August 1977 and devalued by 10 per cent',
				'Norwegian kroner and Danish kroner were devalued by 5 per cent within the Snake'
			),
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August'
			)
		]
	},
	{
		record: 'R113-NOK-1978-02-13',
		event: {
			currency: 'NOK',
			date: '1978-02-13',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 8% within the European joint float.'
		},
		cites: [
			b('dnb-wp-12', 25, 'Norwegian kroner was further devalued by 8 per cent on 13 February 1978'),
			b('imf-ar-1978', 24, 'and Norway devalued again in February 1978.')
		]
	},
	{
		record: 'R113-NOK-1978-12-12',
		event: {
			currency: 'NOK',
			date: '1978-12-12',
			kind: 'peg',
			tier: 'A',
			text: 'Left the European joint float for a basket of currencies.'
		},
		cites: [b('dnb-wp-12', 25, 'On 12 December 1978 Norway left the Snake')]
	},
	{
		record: 'R113-ATS-1971-05-10',
		event: {
			currency: 'ATS',
			date: '1971-05-10',
			kind: 'revaluation',
			tier: 'A',
			text: 'Revalued by about 5%.'
		},
		cites: [b('dnb-wp-12', 23, 'the Austrian Schilling was revalued by 5 per cent')]
	},
	{
		record: 'R113-DKK-1927-01-01',
		event: {
			currency: 'DKK',
			date: '1927-01-01',
			kind: 'peg',
			tier: 'A',
			text: 'Back on gold at the pre-war parity.'
		},
		cites: [
			b(
				'dnb-wp-12',
				16,
				'With effect from 1 January 1927 the Gold Standard was reintroduced in Denmark.'
			)
		]
	},
	{
		record: 'R113-DKK-1933-01-31',
		event: {
			currency: 'DKK',
			date: '1933-01-31',
			kind: 'devaluation',
			tier: 'A',
			rate: 22.5,
			against: 'GBP',
			text: 'Devalued to 22.50 kroner to the pound.'
		},
		cites: [
			b(
				'dnb-wp-12',
				17,
				'the Danish krone was devalued on 31 January 1933 to 22.50 kroner per pound sterling'
			)
		]
	},
	{
		record: 'R113-DKK-1933-07-07',
		event: {
			currency: 'DKK',
			date: '1933-07-07',
			kind: 'revaluation',
			tier: 'A',
			rate: 22.4,
			against: 'GBP',
			text: 'Revalued slightly, from 22.50 to 22.40 kroner to the pound.'
		},
		cites: [
			b(
				'dnb-wp-12',
				17,
				'On 7 July 1933 the Danish krone was revalued slightly to 22.40 kroner per British pound'
			)
		]
	},
	{
		record: 'R113-DKK-1939-09-01',
		event: {
			currency: 'DKK',
			date: '1939-09-01',
			kind: 'devaluation',
			tier: 'A',
			rate: 5.18,
			against: 'USD',
			text: 'Pegged to the US dollar instead of sterling, and devalued by about 7.5%.'
		},
		cites: [
			b('dnb-wp-12', 18, 'the krone was devalued by around 7.5 per cent to 5.18 kroner per dollar')
		]
	},
	{
		record: 'R113-DKK-1942-01-22',
		event: {
			currency: 'DKK',
			date: '1942-01-22',
			kind: 'revaluation',
			tier: 'A',
			text: 'Revalued by 8%, against the mark and all other currencies.'
		},
		cites: [
			b(
				'dnb-wp-12',
				18,
				'On 22 January 1942 the Danish authorities were able to come through with a revaluation of the krone by 8 per cent'
			)
		]
	},
	{
		record: 'R113-SEK-1939-08-28',
		event: {
			currency: 'SEK',
			date: '1939-08-28',
			kind: 'devaluation',
			tier: 'A',
			text: 'Pegged to the US dollar instead of sterling, 1% lower.'
		},
		cites: [
			b(
				'dnb-wp-12',
				18,
				'On 28 August 1939 the Swedish krona was pegged to the U.S. dollar instead of the British pound'
			)
		]
	},
	{
		record: 'R113-NOK-1939-08-29',
		event: {
			currency: 'NOK',
			date: '1939-08-29',
			kind: 'devaluation',
			tier: 'A',
			text: 'No longer tied to sterling, and 3% lower against the US dollar.'
		},
		cites: [
			b(
				'dnb-wp-12',
				18,
				'the Norwegian krone was simultaneously devalued by 3 per cent vis-à-vis the U.S. dollar'
			)
		]
	},
	{
		record: 'R113-AUD-1974-09-25',
		event: {
			currency: 'AUD',
			date: '1974-09-25',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued by 12%, and its fixed link to the US dollar ended; set daily against a basket of its trading partners’ currencies.'
		},
		cites: [
			doc(
				'rba-statements-1975',
				'The Australian dollar was devalued by 12 per cent. The fixed link to the United States dollar was discontinued'
			),
			b(
				'imf-ar-1975',
				65,
				'noted the circumstances that led Australia to depreciate the Australian dollar in terms of the U.S. dollar, to discontinue the fixed exchange rate relationship between the Australian dollar and the U.S. dollar, and to determine exchange rates daily to maintain the effective value of the Australian dollar.'
			)
		]
	},
	{
		record: 'R113-HKD-1972-07-06',
		event: {
			currency: 'HKD',
			date: '1972-07-06',
			kind: 'peg',
			tier: 'A',
			rate: 5.65,
			against: 'USD',
			text: 'Pegged to the US dollar instead of sterling, which had floated.'
		},
		cites: [b('hkma-brief-4-zh', 7, '1972年7月6日')],
		replaces: 'HKD 1972 peg'
	},
	{
		record: 'R113-HKD-1973-02-14',
		event: {
			currency: 'HKD',
			date: '1973-02-14',
			kind: 'revaluation',
			tier: 'A',
			rate: 5.085,
			against: 'USD',
			text: 'The US dollar was devalued by 10%, and the Hong Kong dollar did not follow: its official rate went from 5.65 to 5.085.'
		},
		cites: [
			b('hkma-brief-4-zh', 7, '1973年2月14日'),
			doc('hk-yearbook-2000', 'US dollar devalued; Hong Kong dollar remains pegged, at new rate')
		],
		replaces: 'HKD 1973 revaluation'
	},
	{
		record: 'R113-HKD-1974-11-25',
		event: {
			currency: 'HKD',
			date: '1974-11-25',
			kind: 'float',
			tier: 'A',
			text: 'Left to float.'
		},
		cites: [b('hkma-brief-4-zh', 7, '1974年11月25日')],
		replaces: 'HKD 1974 float'
	},
	{
		record: 'R113-JPY-1949-04-25',
		event: {
			currency: 'JPY',
			date: '1949-04-25',
			kind: 'peg',
			tier: 'A',
			rate: 360,
			against: 'USD',
			text: 'The yen fixed at 360 to the US dollar, a rate kept until 1971.'
		},
		cites: [
			b(
				'mof-occupation-1-2',
				67,
				'the rate was formalized with a SCAP memorandum dated April 23, 1949. It took effect on April 25.'
			)
		],
		replaces: 'JPY 1949 peg'
	},
	{
		record: 'R113-USD-1934-01-31',
		event: {
			currency: 'USD',
			date: '1934-01-31',
			kind: 'devaluation',
			tier: 'A',
			rate: 35,
			against: 'XAU',
			text: 'The dollar devalued against gold, from $20.67 an ounce to $35: the gold dollar cut to 15 5/21 grains, nine-tenths fine, under the Gold Reserve Act.'
		},
		cites: [
			doc(
				'us-proclamation-2072',
				'fix the weight of the gold dollar to be 15 5/21 grains nine-tenths fine, from and after the date and hour of this Proclamation'
			)
		],
		replaces: 'USD 1934 devaluation'
	},
	{
		record: 'R113-GBP-1925-04-28',
		event: {
			currency: 'GBP',
			date: '1925-04-28',
			kind: 'peg',
			tier: 'A',
			rate: (3 + 17 / 20 + 10.5 / 240) / (11 / 12),
			against: 'XAU',
			text: 'Sterling back on gold at its pre-war parity, £3 17s 10½d an ounce eleven-twelfths fine, as a gold bullion standard.'
		},
		cites: [
			doc(
				'hansard-gold-1925',
				'We thus resume our international position as a gold standard country from the moment of the declaration'
			),
			b(
				'fed-bulletin-1925-06',
				375,
				'bullion at the price of £3 17s. 10½d. per ounce troy of gold of the standard of fineness prescribed for gold coin'
			)
		],
		replaces: 'GBP 1925 peg'
	},
	{
		record: 'R113-NIO-2024-01-01',
		event: {
			currency: 'NIO',
			date: '2024-01-01',
			kind: 'peg',
			tier: 'A',
			rate: 36.6243,
			against: 'USD',
			text: 'The córdoba fixed at 36.6243 to the US dollar: its yearly slide cut to nothing.'
		},
		cites: [b('ni-bcn-2023', 1, 'a partir del 1 de enero de 2024')],
		replaces: 'NIO 2024 peg'
	},
	{
		record: 'R113-VND-2009-11-26',
		event: {
			currency: 'VND',
			date: '2009-11-26',
			kind: 'devaluation',
			tier: 'B',
			rate: 17_961,
			against: 'USD',
			text: 'Devalued by about 5%: the reference rate moved to 17,961 to the US dollar.'
		},
		cites: [
			doc('vn-vgp-2009-11-25', [
				'The SBV fixed the reference rate between Vietnamese dong and US dollar at VND 17,961/US $1',
				'The move will be effective tomorrow.'
			])
		],
		replaces: 'VND 2009 devaluation'
	},
	{
		record: 'R100-X-AUP-1925-04-28',
		event: {
			currency: 'X-AUP',
			date: '1925-04-28',
			kind: 'peg',
			tier: 'B',
			text: 'The Australian pound back on gold, with sterling: the export of gold freed.'
		},
		// B: the British Chancellor's word for what Australia "proposes from to-day".
		cites: [
			doc(
				'hansard-gold-1925',
				'proposes from to-day to abolish the existing restrictions on the free export of gold'
			)
		],
		replaces: 'X-AUP 1925 peg'
	},
	{
		record: 'R100-X-ZAP-1925-07-01',
		event: {
			currency: 'X-ZAP',
			date: '1925-07-01',
			kind: 'peg',
			tier: 'A',
			text: 'The South African pound back on gold: its notes convertible again.'
		},
		cites: [
			doc(
				'sarb-speech-1996',
				'South Africa eventually restored gold convertibility of its currency on 1925-07-01'
			),
			doc(
				'hansard-gold-1925',
				'has given notice of her intention to revert to the old standard as from 1st July'
			)
		],
		replaces: 'X-ZAP 1925 peg'
	},
	{
		record: 'R100-LYD-1973',
		event: { currency: 'LYD', date: '1973', tier: 'A' },
		// The Central Bank gives the month only.
		cites: [
			doc(
				'cbl-exchange-rate-history',
				'In February 1973, the LD was pegged to USD at a fixed exchange rate of USD1 = LD0.29679.'
			)
		],
		replaces: 'LYD 1973 peg'
	},
	{
		record: 'R100-TRL-1958',
		event: {
			currency: 'TRL',
			date: '1958',
			kind: 'devaluation',
			tier: 'B',
			rate: 9,
			against: 'USD',
			text: 'Devalued in practice in August: 9 lira to the US dollar for nearly all imports, and 4.90 to 9 for exports. The official 2.80 stood until 1960.'
		},
		// Krueger has 1 August, CNN Türk's chronicle the 4th, so the year.
		cites: [
			b(
				'krueger-1971',
				14,
				'The TL 2.80 = $1 rate was all but abandoned on August 1, 1958.',
				'received TL 4.90 per dollar',
				'until 1960 when the exchange rate was changed to 9:1 de jure'
			),
			doc('cnnturk-1958', 'İkinci büyük devalüasyon 4 ağustos 1958')
		]
	},
	{
		record: 'R100-ATS-1976-07-13',
		replaces: 'ATS 1976 peg',
		event: {
			currency: 'ATS',
			date: '1976-07-13',
			kind: 'peg',
			tier: 'A',
			text: 'The schilling guided by the Deutsche Mark alone, after a basket of currencies from 1971.'
		},
		cites: [
			b(
				'oenb-workshops-11-intro',
				26,
				'From 13 July 1976, overshooting of the bandwidths',
				'ATS central rates were now oriented solely with respect to the German mark.'
			)
		]
	},
	{
		record: 'R100-SAR-1986-06-01',
		replaces: 'SAR 1986 peg',
		event: {
			currency: 'SAR',
			date: '1986-06-01',
			kind: 'devaluation',
			tier: 'B',
			rate: 3.75,
			against: 'USD',
			text: 'Devalued by 2.7%, from 3.65 to 3.75 to the US dollar.'
		},
		cites: [
			doc(
				'mees-1986-06-09',
				'announced a relatively large realignment of the Saudi Riyal (SR) from SR3.65=$1 to SR3.75=$1 on 1 June'
			)
		]
	},
	{
		record: 'R100-GHC-1978-06-19',
		replaces: 'GHC 1978 float',
		event: {
			currency: 'GHC',
			date: '1978-06-19',
			kind: 'float',
			tier: 'B',
			text: 'The peg to the US dollar abandoned.'
		},
		cites: [
			b(
				'mpra-13191',
				50,
				'June 19, 1978–May 1984',
				'The official peg to the US dollar is abandoned.'
			)
		]
	},
	{
		record: 'R100-GHC-1978-08-25',
		event: {
			currency: 'GHC',
			date: '1978-08-25',
			kind: 'devaluation',
			tier: 'B',
			rate: 2.75,
			against: 'USD',
			text: 'Devalued by nearly 58%, to 2.75 to the US dollar.'
		},
		cites: [
			b('icwa-bhb-5', 15, 'devalued the cedi by nearly 58 percent on August 25,1978.'),
			b('gh-bog-wp-2026-1', 25, '1978', '2.75: US$1.00')
		]
	},
	{
		record: 'R100-GHC-1990-04-27',
		replaces: 'GHC 1990 float',
		event: {
			currency: 'GHC',
			date: '1990-04-27',
			kind: 'float',
			tier: 'B',
			text: 'The foreign-exchange markets unified at a floating rate.'
		},
		cites: [
			b('mpra-13191', 50, 'April 27, 1990–September 1990'),
			b('gh-bog-wp-2026-1', 5, 'unification of the forex exchange markets in April 1990.')
		]
	},
	{
		record: 'R100-ZMK-1971-12-06',
		replaces: 'ZMK 1971 peg',
		event: {
			currency: 'ZMK',
			date: '1971-12-06',
			kind: 'peg',
			tier: 'B',
			text: 'The kwacha pegged to the US dollar instead of sterling.'
		},
		cites: [
			b(
				'mpra-13191',
				145,
				'January 16, 1968–December 6, 1971',
				'Peg to UK pound',
				'Official rate is pegged to the US dollar.'
			)
		]
	},
	{
		record: 'R100-CLP-1979-06-30',
		replaces: 'CLP 1979 peg',
		event: {
			currency: 'CLP',
			date: '1979-06-30',
			kind: 'peg',
			tier: 'B',
			text: 'The peso pegged to the US dollar, until 15 June 1982.'
		},
		cites: [b('mpra-13191', 26, 'June 30, 1979–June 15, 1982', 'Peg to US dollar')]
	}
];
