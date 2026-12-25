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
import { book, citeText, doc, read, wiki } from '../cite.js';
import { monthNumber } from '../../../src/lib/domain/period.js';
import { TROY_OUNCE } from './bullion.js';
import type { CuratedRates } from './older-inflations.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';

/** The Continental's own prices (continental-prices.ts). */
export const US_CON = 'US-CON';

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

/**
 * The scale month by month, January 1777 to May 1781, in Continental dollars per Spanish dollar. The
 * market's own ratios of the two (Bezanson 1951, p. 65, table 3, from merchants' accounts) average 20.5
 * for 1779 and 65.3 for 1780, against the scale's 21.9 and 63.25.
 */
export const CONTINENTAL_MONTHLY_RATES: CuratedRates[] = [
	{
		currency: 'X-USC',
		quotedIn: 'X-XSD',
		source: 'phillips-1866',
		values: new Map(
			Object.entries(PENNSYLVANIA).flatMap(([y, ms]) =>
				ms.map((v, i): [number, number] => [monthNumber(Number(y), i + 1), v])
			)
		),
		tier: 'C',
		note: `Continental dollars for one Spanish dollar, by Pennsylvania’s scale of depreciation (Phillips, Appendix D, p. 207). ${citeText(SCALES)}`
	}
];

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

/**
 * The new emission of 1780 (R-093, the user's choice, 2026-12-17): bills the states issued under
 * Congress's resolution of 18 March 1780, guaranteed by the United States, in place of the old bills
 * at forty to one (Bullock, p. 137). Valued at par in 1780, as issued (D), and in 1781 by
 * Massachusetts's scale of depreciation for them in J. B. Felt, _An Historical Account of
 * Massachusetts Currency_ (1839), p. 196, read from the page image (archive.org
 * `historicalaccoun00feltuoft`, PDF page 198): 1⅞ to one in specie from 27 February 1781, 2¼ from 1
 * May, 3 from 25 May, 4 from 15 June to 1 October. Felt calls the first "much more favorable than the
 * market price", so the scale understates the fall (D).
 */
const NEW_EMISSION_1781: [from: string, perSpecie: number][] = [
	['1781-02-27', 15 / 8],
	['1781-05-01', 9 / 4],
	['1781-05-25', 3],
	['1781-06-15', 4],
	['1781-10-01', 0] // the scale's end
];

const days = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 86_400_000;
/** The scale's mean over its days, 27 February – 1 October 1781 (derived): 3.09. */
const NEW_EMISSION_MEAN = (() => {
	let sum = 0;
	let total = 0;
	for (let i = 0; i + 1 < NEW_EMISSION_1781.length; i++) {
		const [a, v] = NEW_EMISSION_1781[i]!;
		const d = days(a, NEW_EMISSION_1781[i + 1]![0]);
		sum += v * d;
		total += d;
	}
	return sum / total;
})();

const NEW_ISSUE = doc('bullock-1895', [
	'silver and gold were made receivable at a ratio of one dollar in specie to forty in currency',
	'replaced by bills of a new emission'
]);
const STILL_PASSING = doc('bullock-1895', 'but they continued to circulate until after 1790');
const QUINCY = doc(
	'phillips-1866',
	'Our new paper money issued by recommendation of congress no sooner began to circulate, than two dollars of it were'
);
const MASSACHUSETTS = doc('felt-1839', [
	'MASSACHUSETTS SCALE OF DEPRECIATION',
	'One Dollar and seven eighths of a Dollar in New Emission equal to One Dollar in',
	'two and one quarter of the New Emission',
	'four of the New Emission equal to One'
]);
const BELOW_MARKET = doc('felt-1839', [
	'take it at one and seven eighths for one silver dollar',
	'This was an allowance much more favorable than the market price'
]);
const SETTLED = doc('felt-1839', [
	'bills of the new emission, which began to circulate in 1780',
	'The last paper is to be settled for at the rate of four for one of specie'
]);

/** The new emission in Philadelphia, May and August 1781. */
const PHILADELPHIA_1781 = [
	book('bezanson-1951', 56, 'is at present vibrating from 4 to one downwards'),
	book('bezanson-1951', 326, 'exchanged for specie at 2.5 for one')
];

/** Pennsylvania's own bills of 1780–81 in Philadelphia, a near check; read on the page images. */
const webster = (page: string, leaf: number, quote: string) =>
	read(
		`Webster, P. (1791). Political Essays on the Nature and Operation of Money, Public Finances, and Other Subjects. Philadelphia: Joseph Crukshank, p. ${page}`,
		`https://archive.org/details/politicalessays00websgoog/page/n${leaf}`,
		quote
	);
const STATE_BILLS = [
	webster(
		'174, note',
		188,
		'On May 2, 1781, the current exchange of these bills to hard money was 3 for 1'
	),
	webster(
		'179',
		193,
		'The exchange for hard money on the 2d instant was 3 for 1; it is now said to be 4 for 1 at least.'
	),
	webster(
		'183, note',
		197,
		'if paid in specie, or State money, or new Continental (i. e. 40 for 1 money) they should receive it at the former exchange of 75 for 1'
	)
];

export const NEW_EMISSION_SERIES: AncientSeries = {
	id: 'X-USN',
	hub: 'XAG',
	reach: 0,
	anchors: [
		{
			year: 1780,
			span: 0,
			value: SPANISH_DOLLARS_PER_OUNCE,
			tier: 'D',
			source: 'felt-1839',
			note: `New emission bills, 1780: at par with the Spanish dollar, as issued under Congress’s resolution of 18 March 1780, which took the old Continental bills at forty to one (Bullock, p. 137). They fell soon after: by 27 November 1780 Josiah Quincy wrote from Braintree that “two dollars of it were given for one hard one” (Phillips, p. 171), and no scale values them before February 1781. ${citeText(NEW_ISSUE)} ${citeText(QUINCY)} ${citeText(SPANISH_DOLLAR)}`
		},
		{
			year: 1781,
			span: 0,
			value: NEW_EMISSION_MEAN * SPANISH_DOLLARS_PER_OUNCE,
			tier: 'D',
			source: 'felt-1839',
			note: `New emission bills, 1781: ${NEW_EMISSION_MEAN.toFixed(2)} dollars for one Spanish dollar, the mean over its days of Massachusetts’s scale for them, 27 February – 1 October 1781: 1⅞, then 2¼ from 1 May, 3 from 25 May and 4 from 15 June (Felt, p. 196); at the Spanish dollar’s 24.443 g of silver. Felt calls its first rate “much more favorable than the market price”, so the scale understates the fall. The bills went on passing until after 1790 (Bullock, p. 138); Massachusetts settled for them in 1794 at four for one of specie (Felt, p. 211). In Philadelphia, Madison wrote on 5 May 1781 that the new money stood “from 4 to one downwards” against coin, and in August it passed at 2.5 for one (Bezanson, pp. 56 and 326). Pennsylvania’s own bills passed there at 3 to one in coin on 2 May, and at 4 at least a week later. ${citeText(MASSACHUSETTS)} ${citeText(BELOW_MARKET)} ${citeText(STILL_PASSING)} ${citeText(SETTLED)} ${PHILADELPHIA_1781.map(citeText).join(' ')} ${STATE_BILLS.map(citeText).join(' ')} ${citeText(SPANISH_DOLLAR)}`
		}
	]
};

export const CONTINENTAL_CITES = [
	SCALES,
	NO_EARLIER,
	FIRST,
	END,
	FUNDED,
	SPANISH_DOLLAR,
	NEW_ISSUE,
	STILL_PASSING,
	QUINCY,
	MASSACHUSETTS,
	BELOW_MARKET,
	SETTLED,
	...PHILADELPHIA_1781,
	...STATE_BILLS
];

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
		economy: US_CON,
		wiki: 'Early American currency'
	},
	{
		id: 'X-USN',
		name: 'New emission dollar',
		aliases: [
			'new emission',
			'new tenor',
			'bills of the new emission',
			'Continental Congress',
			'American Revolution'
		],
		minorUnits: 2,
		issuers: [],
		region: 'americas',
		// Resolved on 18 March 1780 (Bullock, p. 137); valued to 1781, though the bills went on passing
		// until after 1790 (p. 138).
		validFrom: 1780,
		validTo: 1781,
		kind: 'national',
		metal: 'XAG',
		wiki: 'Early American currency'
	}
];
