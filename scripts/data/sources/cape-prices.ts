/**
 * Prices at the Cape, 1653–1911 (R-192, 2027-01-01): De Zwart's own basket, in place of Clio Infra's yearly rates.
 *
 * Clio credits its South African run to De Zwart. Against his workbook for 1836–1913, its rates are each year's change
 * divided by the later price, not the earlier (mean difference 1.1 points, against 2.2 for a true rate), and
 * stand under the year before. Chained as rates they understate every rise, threefold over 1836–1911. R-007 had moved
 * them a year later, which mended the dates only.
 *
 * The basket is the cost of subsistence for one person, in grams of silver. De Zwart turned prices in guilders and
 * pounds into silver; here they are turned back, by his own conversions, into the money in use: the rix-dollar
 * of 48 stuivers to 1825, sterling after.
 */
import { book, citeText } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';

type Points = Map<number, { value: number; source: string; tier: Tier; note?: string }>;

const ZWART = (page: number, quote: string | string[]) => book('de-zwart-2013', page, quote);
const WORKED = [
	ZWART(41, 'A guilder consisted of 20 stuivers and a rix-dollar of 48 stuivers'),
	ZWART(53, [
		'Between 1795 and 1815 the pound was worth 111.4 grams of silver',
		'between 1816 and 1913 it was 104.6 grams of silver'
	])
];
const NO_DATA = ZWART(57, 'Between 1806 and 1810 no data was found at all');
export const CAPE_PRICE_CITES = [...WORKED, NO_DATA];

/** Figure A1, p. 57, the heavy line (“interpolation silver”), read from the chart's own points to the gram: 1653–1835. */
const CHART = [
	247, 248, 251, 250, 257, 266, 246, 235, 224, 220, 218, 230, 241, 218, 219, 237, 284, 294, 279,
	285, 273, 265, 245, 224, 225, 231, 246, 261, 274, 280, 297, 285, 291, 274, 275, 275, 304, 243,
	255, 252, 250, 255, 252, 252, 252, 255, 251, 211, 251, 238, 241, 239, 279, 235, 253, 270, 168,
	259, 238, 218, 192, 263, 217, 207, 233, 233, 239, 248, 245, 235, 234, 235, 231, 279, 255, 228,
	208, 227, 227, 227, 227, 219, 227, 211, 227, 197, 233, 228, 230, 231, 213, 192, 171, 196, 191,
	178, 223, 221, 225, 204, 211, 232, 224, 224, 214, 218, 208, 220, 230, 193, 212, 217, 227, 203,
	219, 219, 258, 244, 208, 228, 226, 231, 227, 226, 233, 237, 225, 224, 223, 239, 234, 230, 233,
	277, 397, 230, 378, 245, 244, 244, 252, 257, 264, 252, 237, 357, 368, 379, 391, 364, 374, 364,
	354, 368, 382, 397, 411, 425, 440, 451, 465, 507, 391, 299, 317, 462, 471, 295, 487, 507, 284,
	300, 277, 450, 325, 263, 308, 361, 257, 215, 237, 215, 274
];
/** The workbook's sheet “Bare bones, w wheat”, column “basket”: 1836–1912. Over 1836–1913 the chart is 1.5% above it (median). */
const WORKBOOK = [
	352.3, 375.5, 370.8, 604.1, 520.9, 371.1, 374.0, 326.3, 262.2, 291.7, 341.3, 335.6, 321.3, 316.6,
	320.6, 330.6, 341.5, 404.1, 424.1, 400.6, 452.7, 468.8, 487.9, 499.7, 484.7, 501.5, 642.9, 569.6,
	432.5, 513.8, 509.6, 408.7, 342.7, 326.1, 333.8, 410.6, 425.4, 504.5, 507.8, 512.2, 445.0, 487.1,
	502.7, 450.9, 470.1, 497.5, 496.6, 484.6, 451.1, 434.5, 391.0, 347.8, 337.3, 397.9, 401.1, 398.5,
	383.3, 397.1, 388.0, 387.0, 391.2, 418.7, 385.9, 386.7, 377.9, 425.3, 411.4, 347.5, 330.8, 326.6,
	344.0, 344.1, 384.5, 393.3, 386.2, 386.5, 388.1
];
const CHART_FROM = 1653;
const WORKBOOK_FROM = 1836;
/** The last year of this run; the index after it stands as it was. */
const LAST = 1911;
/** Sterling accounts from 1 January 1826, at 40 rix-dollars to £3 (lineage.ts). */
const STERLING_FROM = 1826;
const RIXDOLLARS_TO_POUND = 40 / 3;

/** Grams of silver to the guilder at the Cape (table A1, p. 53). */
const guilder = (y: number) => (y < 1681 ? 7.84 : y < 1743 ? 7.69 : y < 1769 ? 8.04 : 9.61);
const pound = (y: number) => (y < 1816 ? 111.4 : 104.6);
/** Pounds to the rix-dollar, 1805–1825 (table A2, p. 54). It has 0.200 for 1795 and nothing between. */
const A2 = [
	0.167, 0.2, 0.188, 0.165, 0.167, 0.159, 0.139, 0.136, 0.126, 0.114, 0.113, 0.104, 0.089, 0.088,
	0.093, 0.088, 0.083, 0.072, 0.078, 0.073, 0.075
];
const poundsToRixdollar = (y: number) =>
	y < 1805 ? 0.2 + ((A2[0]! - 0.2) * (y - 1795)) / 10 : A2[y - 1805]!;
const rixdollar = (y: number) => (y < 1795 ? 2.4 * guilder(y) : poundsToRixdollar(y) * pound(y));

/** The basket in the money in use, a rix-dollar counting as its share of the pound it became. */
const cost = (y: number) => {
	const silver = y < WORKBOOK_FROM ? CHART[y - CHART_FROM]! : WORKBOOK[y - WORKBOOK_FROM]!;
	return y < STERLING_FROM ? silver / rixdollar(y) / RIXDOLLARS_TO_POUND : silver / pound(y);
};

const noteFor = (y: number) =>
	[
		'The cost of a subsistence basket at the Cape, more than half of it wheat',
		y < WORKBOOK_FROM ? ', read from a chart (Figure A1, p. 57).' : ', from the author’s workbook.',
		y < STERLING_FROM
			? ` Turned from silver back into rix-dollars. ${WORKED.map(citeText).join(' ')}`
			: '',
		y > 1795 && y < 1805 ? ' The rate for this year is between those of 1795 and 1805.' : '',
		y > 1805 && y < 1811 ? ` No prices were found for these years. ${citeText(NO_DATA)}` : ''
	].join('');

/** Replaces the years to 1911, chained to the index at 1912. */
export function capePrices(base: Points): void {
	const scale = base.get(LAST + 1)!.value / cost(LAST + 1);
	for (const y of [...base.keys()]) if (y <= LAST) base.delete(y);
	for (let y = CHART_FROM; y <= LAST; y++)
		base.set(y, {
			value: cost(y) * scale,
			source: y < WORKBOOK_FROM ? 'de-zwart-2013' : 'gpih-cape',
			tier: y > 1805 && y < 1811 ? 'D' : 'C',
			note: noteFor(y)
		});
}
