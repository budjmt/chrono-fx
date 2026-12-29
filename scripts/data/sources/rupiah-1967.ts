/**
 * Indonesia, 1967 (R-172): the market rate of the export certificates (Bonus Ekspor, B.E.), rupiah per US
 * dollar on one day in the middle of each month, from the central bank (Bank Negara Indonesia Unit I). Read on
 * the page image. The table has two days in May, the 13th (138) and the 16th (139); the 16th is used.
 *
 * The BIS and the World Bank have 137 for every month from January to July, the rate of July.
 */
import { read } from '../cite.js';

export const WB_RUPIAH_1967 = read(
	'World Bank (1968), Current Economic Position and Prospects of Indonesia, report AS-143a, p. 1 and statistical appendix, table 43',
	'https://documents1.worldbank.org/curated/en/341901468266149276/pdf/multi0page.pdf',
	['the basic rate for foreign trade operations', 'Source: Bank Negara Indonesia Unit I']
);

export const RUPIAH_BE_1967 = [94, 97, 112.5, 105, 139, 137, 137, 143, 147, 150, 163, 198];

export const RUPIAH_BE_NOTE =
	'The market rate of export certificates, the basic rate for foreign trade: the central bank’s figure for one day in the middle of each month.';
