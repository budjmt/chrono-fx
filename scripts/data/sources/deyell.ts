/**
 * Early medieval North India's coins by their silver (R-024, 2026-12-15), from Deyell, Living
 * Without Silver (1990), read by the Chrome worker from the user's borrowed Internet Archive copy.
 * Net silver per coin by period, from modern assays (Prakash and Singh, MacDowall) where Deyell has
 * them, C; from Thakkura Pheru's assays at the Delhi mint (Dravya Parīkṣā, 1318), C where Deyell
 * matches them to a king's reign, D otherwise. Until now the catalogue had nothing in India between
 * the Gupta dinar (to 550) and the Delhi Sultanate's tanka (from 1210).
 */
import type { Currency } from '../../../src/lib/domain/types.js';
import { read, type Citation } from '../cite.js';
import type { Standard } from './ancient.js';

const deyell = (page: string, quote: string | string[]): Citation =>
	read(
		`Deyell, J. S. (1990). Living Without Silver: The Monetary History of Early Medieval North India. Delhi: Oxford University Press, ${page}`,
		'https://archive.org/details/livingwithoutsil0000deye',
		quote
	);
const SOURCE = 'deyell-1990';

/** The Gurjara-Pratihara dramma of Kannauj: weight about 3.8 g, its silver halved in two centuries. */
const PRATIHARA = deyell('pp. 26–31', [
	'The temporal trend is shown below:',
	'Pure silver content'
]);
export const PRATIHARA_STANDARDS: Standard[] = [
	{
		years: [750, 835],
		grams: 1.83,
		tier: 'C',
		how: 'The vigrahapāla dramma, c. 750/780 to 836: 3.81 g at 48.16% silver (the mean of 18 coins assayed by Prakash and Singh), 1.83 g of silver.',
		cites: [PRATIHARA],
		source: SOURCE
	},
	{
		years: [836, 912],
		grams: 1.38,
		low: 3.79 * 0.2772,
		high: 3.79 * 0.4698,
		tier: 'C',
		how: 'The ādivarāha dramma, c. 836 to 913: 3.79 g at 36.38% silver (12 coins; 27.72–46.98%), 1.38 g; the Delhi mint found 1.16 g in 1318.',
		cites: [PRATIHARA],
		source: SOURCE
	},
	{
		years: [913, 1000],
		grams: 0.88,
		tier: 'D',
		how: 'The vināyakapāla dramma, c. 913 to 933 or later (to about 1000): 3.78 g (95 coins), with 0.88 g of silver by the Delhi mint’s assay before 1318; no modern assay.',
		cites: [PRATIHARA],
		source: SOURCE
	}
];

/** The Shahis of Kabul and Gandhara: bull-and-horseman coins of about 3.15 g. */
const SHAHI = deyell('pp. 50–54', ['Spalapati', 'Samanta']);
export const SHAHI_STANDARDS: Standard[] = [
	{
		years: [750, 849],
		grams: 2.3,
		tier: 'C',
		how: 'The Turk Shahis’ Spalapati coins, c. 750–850: 3.38 g at 68% silver, 2.3 g (Deyell’s category A).',
		cites: [SHAHI],
		source: SOURCE
	},
	{
		years: [850, 1001],
		grams: 1.94,
		low: 0.85,
		high: 1.97,
		tier: 'D',
		how: 'The Hindu Shahis’ Samanta coins, c. 850–1002: 3.06 g at 63.3% silver (71 coins weighed, 8 assayed by MacDowall), 1.94 g; the billon issues of the series held only 0.85 g.',
		cites: [SHAHI],
		source: SOURCE
	}
];

/** The gadhaiyā dramma of the Chaulukyas of Gujarat, valued by Pheru's net silver (Table 4). */
const GUJARAT = deyell('p. 122, Table 4', [
	'Correspondence of the Gujarat coinage according to the Dravya-Parīkshā',
	'with the established political chronology of the Gujarat Rajput regimes'
]);
const gujarat = (
	years: [number, number],
	grams: number,
	tier: Standard['tier'],
	how: string
): Standard => ({
	years,
	grams,
	tier,
	how: `${how} (Pheru’s net silver, Deyell Table 4).`,
	cites: [GUJARAT],
	source: SOURCE
});
export const GUJARAT_STANDARDS: Standard[] = [
	gujarat([940, 1009], 3.27, 'D', 'The Gojigga, not matched to a king, c. 940–1010: 3.27 g'),
	gujarat(
		[1010, 1063],
		2.8,
		'C',
		'Durlabharaja’s Dauraha and Bhimadeva I’s Bhimaha, 1010–1064: 2.78–2.87 g, about 2.80 g'
	),
	gujarat(
		[1064, 1143],
		1.94,
		'C',
		'Karnadeva I’s Karada, 1064–1094, and the issues to 1144: 1.94 g'
	),
	gujarat(
		[1144, 1243],
		2.02,
		'C',
		'Kumarapala’s, Ajayapala’s and Bhimadeva II’s coins, 1144–1241: 2.02 g in a coin of 4.41 g'
	),
	gujarat([1244, 1261], 1.83, 'C', 'Visaladeva’s Visalapuri, 1244–1262: 1.83 g'),
	gujarat(
		[1262, 1299],
		1.38,
		'D',
		'Arjunadeva’s Ajjuna, 1262–1275: 1.38 g, held to the Khalji conquest (1299)'
	)
];

/** Delhi's billon of the Tomaras, Chauhans and Ghurids, the coin the Sultanate's jital followed. */
const DELHI = deyell(
	'pp. 163, 179, 200, Table 11',
	'Mean weights for the bull-and-horseman coins of Rajput issue, expressed in grams, for each hoard.'
);
export const DELHI_STANDARDS: Standard[] = [
	{
		years: [1100, 1191],
		grams: 0.55,
		low: 0.3,
		high: 0.6,
		tier: 'C',
		how: 'The Tomara and Chauhan bull-and-horseman billon of the 12th century: 3.38 g (437 coins), with 0.55 g of silver by modern assay (0.59 g by Pheru’s).',
		cites: [DELHI],
		source: SOURCE
	},
	{
		years: [1192, 1210],
		grams: 0.5,
		low: 0.3,
		high: 0.6,
		tier: 'C',
		how: 'Muhammad bin Sam’s billon, struck 1192–1210: 3.49 g (320 coins), 0.5 g of silver (10 assayed; 0.30–0.60 g).',
		cites: [DELHI],
		source: SOURCE
	}
];

const coin = (
	id: string,
	name: string,
	aliases: string[],
	issuers: string[],
	validFrom: number,
	validTo: number
): Currency => ({
	id,
	name,
	aliases,
	minorUnits: 2,
	issuers,
	region: 'asia',
	validFrom,
	validTo,
	kind: 'national',
	metal: 'XAG'
});
export const DEYELL_CURRENCIES: Currency[] = [
	coin(
		'X-INV',
		'Gurjara-Pratihara dramma',
		[
			'dramma',
			'drachma',
			'ādivarāha',
			'adivaraha',
			'vigrahapāla',
			'Pratihara',
			'Kannauj',
			'Gurjara-Pratihara'
		],
		[],
		750,
		1000
	),
	coin(
		'X-AFS',
		'Shahi bull-and-horseman coin',
		[
			'Shahi',
			'Hindu Shahi',
			'Turk Shahi',
			'Kabul Shahi',
			'Samanta Deva',
			'Spalapati',
			'bull and horseman',
			'Gandhara'
		],
		[],
		750,
		1001
	),
	coin(
		'X-INC',
		'Gujarat gadhaiyā dramma',
		[
			'gadhaiya',
			'gadhaiyā paisā',
			'dramma',
			'Chaulukya',
			'Solanki',
			'Anhilwada',
			'Gujarat',
			'Rashtrakuta'
		],
		[],
		// Named at Kanheri from 843; no value before Pheru's first, about 940.
		843,
		1299
	),
	coin(
		'X-IND',
		'Delhi billon (Dehliwal)',
		['Dehliwal', 'dehliwala', 'jital', 'Tomara', 'Chauhan', 'Prithviraj', 'Ghurid', 'Delhi'],
		[],
		1100,
		1210
	)
];
