/**
 * Currency events from official sources, research task R-100: the IMF's annual reports and press
 * releases (tier A where they state the date and rate), the Federal Reserve's Banking and Monetary
 * Statistics and the League of Nations' statistical year-book (tier B). Each record's id is its row in
 * docs/research/investigations/R-100-currency-events/findings.json. An entry with `replaces` corrects or
 * re-cites a Wikipedia event in currency-events.ts: its fields win, the rest (and its quote) are kept.
 */
import { book, wiki, type BookId, type Citation } from './cite.js';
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
		record: 'IMF57-GRD',
		event: {
			currency: 'GRD',
			date: '1954',
			kind: 'peg',
			tier: 'B',
			rate: 30.0,
			against: 'USD',
			text: 'Par value set.'
		},
		cites: [
			b(
				'imf-ar-1957',
				128,
				'Although Greece and Italy have no par value, they have maintained unitary fixed rates—Italy since 1949 at approximately 625 lire per U.S. dollar, and Greece since 1954 at 30 drachmas per U.S. dollar.'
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
		record: 'IMF58-PES',
		event: { currency: 'PES', date: '1958', kind: 'float', tier: 'B', text: 'Left to float.' },
		cites: [
			b(
				'imf-ar-1958',
				133,
				'In Peru, the free exchange rate for the sol in the certificate market, which had been maintained at S/. 19 per U.S. dollar since late 1954, was allowed to fall in January 1958.'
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
		event: { currency: 'NOK', date: '1931-09-29', tier: 'B' },
		cites: [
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
		record: 'IMF75-ZAR-1974',
		event: {
			currency: 'ZAR',
			date: '1974',
			kind: 'float',
			tier: 'A',
			text: 'The rand no longer pegged to the US dollar: a managed float, from mid-1974.'
		},
		cites: [
			b(
				'imf-ar-1975',
				65,
				'noted the circumstances that led South Africa to cease pegging the rand to the U.S. dollar and to adopt an exchange rate policy of independent managed floating'
			)
		]
	},
	{
		record: 'IMF75-AUD-1974',
		event: {
			currency: 'AUD',
			date: '1974',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued against the US dollar in September, and its fixed rate to it ended; set daily against a basket of its trading partners’ currencies.'
		},
		cites: [
			b(
				'imf-ar-1975',
				65,
				'noted the circumstances that led Australia to depreciate the Australian dollar in terms of the U.S. dollar, to discontinue the fixed exchange rate relationship between the Australian dollar and the U.S. dollar, and to determine exchange rates daily to maintain the effective value of the Australian dollar.'
			),
			wiki(
				'Australian dollar',
				"In September 1974, Australia managed the dollar's exchange rate against a basket of currencies (called the trade weighted index (TWI))"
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
		record: 'IMF78-SEK-1977',
		event: {
			currency: 'SEK',
			date: '1977',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued twice, in April and August; it left the European joint float in August.'
		},
		cites: [
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August, with Sweden leaving the',
				'on the latter occasion'
			)
		]
	},
	{
		record: 'IMF78-DKK-1977',
		event: {
			currency: 'DKK',
			date: '1977',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued twice within the European joint float, in April and August.'
		},
		cites: [
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August'
			)
		]
	},
	{
		record: 'IMF78-NOK-1977',
		event: {
			currency: 'NOK',
			date: '1977',
			kind: 'devaluation',
			tier: 'A',
			text: 'Devalued twice within the European joint float, in April and August, and again in February 1978.'
		},
		cites: [
			b(
				'imf-ar-1978',
				24,
				'Sweden, Denmark, and Norway devalued twice during 1977, in April and in August',
				'and Norway devalued again in February 1978.'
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
	}
];
