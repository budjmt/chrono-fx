/**
 * Continental currency, 1775–1781 (R-093): the bills of credit of the Continental Congress, in
 * Spanish milled dollars, valued by Pennsylvania's scale of depreciation "for the Settlements with
 * Individuals" (the user's choice, 2026-12-15), month by month from January 1777 to May 1781, in
 * H. Phillips, _Continental Paper Money: Historical Sketches of American Paper Currency, Second
 * Series_ (1866), Appendix D, p. 207, read from the page image (archive.org
 * `continentalpaper00phil`, PDF page 209). The scale was set by law at the seat of Congress; the
 * Philadelphia merchants' books (p. 218) agree where both are given (October 1780: 72 against
 * 75–80). Bullock (1895), p. 132, warns that such scales may understate the depreciation.
 *
 * Each year's point is the mean of its months (derived), in Continental dollars per Spanish dollar,
 * times the Spanish dollar of 1772 to the ounce of silver (24.443 g, as the app's `X-XSD`).
 * 1775–76 at par, D (the user's choice): the tables "recognize no depreciation before January,
 * 1777. But it had begun by the middle of 1776" (Bullock, p. 133). Transcription and arithmetic:
 * docs/research/investigations/R-093-continental-currency/.
 */
import type { Currency, Tier } from '../../../src/lib/domain/types.js';
import { citeText, doc, wiki } from '../cite.js';
import { TROY_OUNCE } from './bullion.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';

/** Fine silver in the Spanish dollar of 1772, grams. */
const SPANISH_DOLLAR_GRAMS = 24.443;
const SPANISH_DOLLARS_PER_OUNCE = TROY_OUNCE / SPANISH_DOLLAR_GRAMS;

/** Pennsylvania's scale, Continental dollars for one of specie, January to December. */
const PENNSYLVANIA: Record<number, number[]> = {
	1777: [1.5, 1.5, 2, 2.5, 2.5, 2.5, 3, 3, 3, 3, 3, 4],
	1778: [4, 5, 5, 6, 5, 4, 4, 5, 5, 5, 6, 6],
	1779: [8, 10, 10.5, 17, 24, 20, 19, 20, 24, 30, 38.5, 41.5],
	1780: [40.5, 47.5, 61.5, 61.5, 59, 61.5, 64.5, 70, 72, 72, 74, 75],
	1781: [75, 75, 125, 160, 225]
};

const SCALES = doc('phillips-1866', [
	'Scales of Depreciation for the Settlements with Individuals',
	'PENNSYLVANIA'
]);
const NO_EARLIER = doc(
	'bullock-1895',
	'But it had begun by the middle of 1776; perhaps, even a little earlier.'
);
const FIRST = doc('phillips-1866', [
	'for the defence of America, not to exceed two millions',
	'of Spanish milled dollars'
]);
const END = doc('phillips-1866', 'Thus fell, ended and died, the continental currency');
const FUNDED = doc('bullock-1895', [
	'Under the funding act of August 4, 1790,',
	'was funded at the rate of one cent on the dollar'
]);
const SPANISH_DOLLAR = wiki(
	'Spanish dollar',
	'In 1772: $8.50 to a mark, 130⁄144 or 0.9028 fine (24.443 g fine silver = 0,78554 oz t); but true fineness 1772–1821 believed to be only 0.89.'
);

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;

const NOTES: Record<number, { tier: Tier; note: string }> = {
	1777: { tier: 'C', note: '' },
	1778: { tier: 'C', note: '' },
	1779: { tier: 'C', note: '' },
	1780: {
		tier: 'C',
		note: 'On 18 March 1780 Congress provided for redeeming the bills at a fortieth of their face value, through a tax payable in them, and for a new emission of at most a twentieth of their face value (Bullock, p. 137); the old bills went on passing at the market’s rate, which the scale follows.'
	},
	1781: {
		tier: 'D',
		note: `January to May only: in May the bills stopped passing (“${END.quote as string}”, Phillips p. 183). In 1790 Congress funded what was left “at the rate of one cent on the dollar” (Bullock, p. 138). ${citeText(END)} ${citeText(FUNDED)}`
	}
};

const yearly: AncientAnchor[] = Object.entries(PENNSYLVANIA).map(([y, months]) => {
	const year = Number(y);
	const perSpecie = mean(months);
	const { tier, note } = NOTES[year]!;
	return {
		year,
		span: 0,
		value: perSpecie * SPANISH_DOLLARS_PER_OUNCE,
		tier,
		source: 'phillips-1866',
		note: `Continental currency, ${year}: ${perSpecie.toFixed(2)} dollars for one Spanish dollar, the mean of ${months.length} months of Pennsylvania’s scale of depreciation (Phillips, Appendix D, p. 207); at the Spanish dollar’s 24.443 g of silver. ${note ? `${note} ` : ''}${citeText(SCALES)} ${citeText(SPANISH_DOLLAR)}`
	};
});

const PAR: AncientAnchor = {
	year: 1775.5,
	span: 0.5,
	value: SPANISH_DOLLARS_PER_OUNCE,
	tier: 'D',
	source: 'phillips-1866',
	note: `Continental currency, 1775–1776: at par with the Spanish dollar it promised, 24.443 g of silver. No scale recognizes depreciation before January 1777, but it had begun by the middle of 1776 (Bullock, p. 133). ${citeText(FIRST)} ${citeText(NO_EARLIER)} ${citeText(SPANISH_DOLLAR)}`
};

export const CONTINENTAL_SERIES: AncientSeries = {
	id: 'X-USC',
	hub: 'XAG',
	reach: 0,
	anchors: [PAR, ...yearly]
};

export const CONTINENTAL_CITES = [SCALES, NO_EARLIER, FIRST, END, FUNDED, SPANISH_DOLLAR];

export const CONTINENTAL: Currency[] = [
	{
		id: 'X-USC',
		name: 'Continental currency',
		aliases: [
			'Continental dollar',
			'Continentals',
			'bills of credit',
			'Continental Congress',
			'American Revolution',
			'United Colonies'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// From the first emission, resolved on 22 June 1775 (Phillips, p. 25), to May 1781, when the
		// bills stopped passing (p. 183).
		validFrom: 1775,
		validTo: 1781,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Early American currency'
	}
];
