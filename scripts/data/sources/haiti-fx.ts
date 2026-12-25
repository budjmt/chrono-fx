/**
 * Haiti's paper gourde, 1895–1913, from the premium on American gold. Until 2026-12-25 the app had the
 * legal par of 5 francs for these years.
 *
 * The US Mint asked every country for the year's "premium on gold". Its answers mean what they say: a
 * dollar cost 1 + premium/100 gourdes, not premium/100. The report of 1906 puts 1,312,344 gourdes burned
 * in 1905 at "about $223,000", 5.9 to the dollar, where the premium is 522½%; 1,904,480 burned by August
 * 1906 at $342,800, 5.6 to the dollar, more than that year's highest figure (522) would be as a price; and
 * the gourde that August at "about 19 cents", 5.3 to the dollar, where the year's average premium is 433%.
 * The Statesman's Year-Book of 1913 differs: "at present about 1s. 4d.", 3 to the dollar.
 */
import { citeText, doc, type Citation } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';
import type { GapYearRate } from './gap-years-fx.js';

export const FIVE_GOURDES: Citation = doc(
	'frus-1919-v2-314',
	'at the rate of five gourdes for one dollar, or, if he so desires, to accept in exchange at par the new bank notes'
);

const BURNED = doc('mint-haiti-1905', '1,312,344 gourdes, about $223,000 American gold');

const MINT: [year: number, premium: number, quote: string][] = [
	[1904, 400, 'Highest, 610; lowest, 135; average, 400 per cent'],
	[1905, 522.5, 'Highest premium was 595 per cent ; lowest, 450 per cent; average, 522'],
	[1906, 433, 'with an average premium of 433 per cent'],
	[1907, 407, 'with an average premium of 407 per cent'],
	[1908, 642, 'with an average premium of 642 per cent'],
	[1909, 525, 'Premium on gold during 1909: Highest, 610; lowest, 375'],
	[1910, 429, 'Average 429'],
	[1911, 345.29, 'Average 345.29'],
	[1913, 325, 'average premium, 325 per cent']
];

const rate = (premium: number) => 1 + premium / 100;
const row = (
	year: number,
	value: number,
	source: string,
	tier: Tier,
	note: string
): GapYearRate => ({
	id: 'HTG',
	year,
	value,
	source,
	tier,
	note
});

const SEVENTEEN = doc(
	'syb-1896',
	'of which the annual average may be 17 per cent, premium on the American dollar'
);
const LAW_1913 = doc(
	'mint-haiti-1912',
	'at the rate of four and a half gourdes for one dollar gold'
);

export const HAITI_FX: GapYearRate[] = [
	row(
		1895,
		rate(17),
		'syb-1896-haiti',
		'D',
		`1.17 paper gourdes to the dollar (derived): a dollar was at a premium of about 17% on the year’s average. The yearbook of 1896 doesn’t say which year. ${citeText(SEVENTEEN)}`
	),
	...MINT.map(([year, premium, quote]) =>
		row(
			year,
			rate(premium),
			'us-mint-haiti',
			'C',
			`${rate(premium).toFixed(2)} paper gourdes to the dollar (derived): American gold was at an average premium of ${premium}% in the year. The legal par, 5 francs, was about 1.04 to the dollar. ${citeText(doc(`mint-haiti-${year}` as Parameters<typeof doc>[0], quote))}`
		)
	),
	row(
		1912,
		4.5,
		'us-mint-haiti',
		'D',
		`4.5 paper gourdes to the dollar, the rate at which Haiti’s money law of 1913 withdrew them. No average for 1912 was found; those of 1911 and 1913 are 4.45 and 4.25. ${citeText(LAW_1913)}`
	)
];

export const HAITI_CITES: { label: string; cite: Citation }[] = [
	{ label: 'HTG 1895', cite: SEVENTEEN },
	{ label: 'HTG 1905, the gourdes burned', cite: BURNED },
	{ label: 'HTG 1912', cite: LAW_1913 },
	{ label: 'HTG 1919', cite: FIVE_GOURDES },
	...MINT.map(([year, , quote]) => ({
		label: `HTG ${year}`,
		cite: doc(`mint-haiti-${year}` as Parameters<typeof doc>[0], quote)
	}))
];
