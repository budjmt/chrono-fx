/**
 * A second search for prices the first pass left open (R-007, R-020; 2026-12-24). Every figure was read
 * from the page image, except the Colombian ones, which are in the text of the bank's own PDF.
 * How each was checked: docs/research/m0-data-sources.md, "A second search for prices".
 */
import { read, type Citation } from '../cite.js';
import type { YearbookCpi } from './un-yearbooks.js';

/**
 * Siam's official yearbooks. The general index is for 18 foods supplied to an institution in Bangkok that fed
 * 500 people, weighted by what it used: 100 in 1915–16, 186, 235 and 128 in 1918–19 to 1920–21 (yearbook of
 * B.E. 2464, p. 294). Years run from April to March. No text layer: read by eye.
 */
const SIAM = 'Department of Commerce and Statistics, Statistical Year Book of the Kingdom of Siam';
export const SIAM_FOOD: Citation = read(
	`${SIAM}, B.E. 2464 (1921–22), table 9, p. 294`,
	'https://seadelt.net/Asset/Source/Document_ID-347_No-01.pdf#page=269',
	['General Index Number', '186', '235', '128']
);
/** White rice, customs values: 8.21 ticals a picul in 1912–13 and 6.50 in 1913–14; white broken rice 5.72 and 4.36. */
export const SIAM_RICE_EXPORTS: Citation = read(
	`${SIAM}, B.E. 2465 (1922–23), chapter IV (amounts, values and average values of rice exports), p. 166`,
	'https://seadelt.net/Asset/Source/Document_ID-348_No-01.pdf#page=173',
	['1912-13', '8.21', '1913-14', '6.50']
);

const GRECO =
	'GRECO, Banco de la República (1999), El desempeño macroeconómico colombiano: series estadísticas (1905–1997), Borradores de Economía 121';
const GRECO_URL = 'https://www.banrep.gov.co/sites/default/files/publicaciones/pdfs/borra121.pdf';
/** Food in Bogotá (Pardo) and in Medellín (López) in 1920 and 1921: down 19% and 26%. */
export const COLOMBIA_1921: Citation = read(`${GRECO}, annex 1a, p. 60`, `${GRECO_URL}#page=60`, [
	'322,90',
	'-19,13',
	'-25,74'
]);
/** Building materials, 1924–38, a different index from the food prices used here: down 21.68% in 1930. */
export const COLOMBIA_1930: Citation = read(
	`${GRECO}, “Precios y tasa de cambio”, p. 48`,
	`${GRECO_URL}#page=48`,
	'-21,68'
);

/**
 * Bulgaria in 1952: state retail prices, 1952 = 100, 93.2 in 1953. The UN's yearbooks, used from 1953,
 * print the same index on 1953 = 100 (89, 84 and 77 for 1954–56 against 88.6, 83.5 and 76.8 here).
 */
export const BULGARIA_1952: YearbookCpi = {
	area: 'BG',
	source: 'nsi-bg-1956',
	where: 'table 15, p. 77 (state retail prices, 1952 = 100)',
	values: { 1952: 100, 1953: 93.2 },
	tier: () => 'C',
	scope: () =>
		'Official prices, in new leva. The currency was reformed on 11 May 1952, and for some goods the average covers only the months after it.'
};

export const SECOND_PASS_CITES: { label: string; cite: Citation }[] = [
	{
		label: 'CPI BG 1952 (statistical yearbook 1956)',
		cite: read(
			'Централно статистическо управление, Статистически годишник на Народна република България 1956, table 15, p. 77',
			'https://www.nsi.bg/file/17457/God1956.pdf#page=89',
			['Индекс на държавните цени на дребно', 'средногодишни цени']
		)
	}
];
