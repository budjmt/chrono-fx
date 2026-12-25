/**
 * Yearly averages of what a dollar cost on the market, for the currencies whose current rate is a
 * market rate, so that the last years and today are on one basis (R-008). Each run starts at the
 * year after market and official rates were last close:
 *
 * - The World Food Programme's "Exchange rate (unofficial)", retail: the plain average of the year's
 *   monthly figures, from the markets that `src/lib/data/rates/wfp.ts` reads. Read 2026-12-24.
 * - Malawi's exchange bureaux before 2023: the median selling price for cash, read off the
 *   coordinates of figure 1.27 of the World Bank's Malawi Economic Monitor of December 2022 (p. 34).
 *   The official rate read the same way averages 809 for 2021, against 805.9 published.
 * - Cuba 2023–25: the informal market's yearly average as ECLAC gives it.
 * - Cuba 2021–22: no published average was found, so the mean of the rates at the year's start and end:
 *   40 (Vidal and Luis 2024), 72 and 170 (Luis 2023). elTOQUE's daily line, in
 *   de Miranda's article (Cuban Horizon, Columbia Law School), runs from 40 on 31 December 2020 to 67 on
 *   25 October 2021. In 2022 the rate came near 200 before it fell back (Luis 2023).
 */
import type { CurrencyId, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, doc } from '../cite.js';

export const MARKET_YEAR_SOURCES = [
	'wfp-market-years',
	'wb-mem-2022',
	'cepal-cub-informal',
	'luis-2023'
];

/** The figures quoted, and what the charts are where they are read off a line. */
export const MARKET_YEAR_CITES = [
	book('cepal-bp-2023-cub', 2, [
		'La cotización promedio para el año (enero-noviembre) en el mercado informal se situó en 212 pesos cubanos por dólar.'
	]),
	book(
		'cepal-ee-2025-cub',
		3,
		'cuya cotización promedio para el año 2024 se estimó en 325 pesos cubanos por dólar'
	),
	// The date of the second official rate, too.
	book('cepal-bp-2025-cub', 2, [
		'Desde agosto de 2022, Cuba mantiene un régimen cambiario dual (fijo): 24 pesos cubanos por dólar para el sector estatal y 120 pesos cubanos por dólar para el sector no estatal y los hogares',
		'El mercado informal registró una cotización promedio de 375 pesos cubanos por dólar entre enero y noviembre.'
	]),
	doc(
		'vidal-luis-2024',
		'set the unified official exchange rate at 24 pesos per dollar, the dollar traded at 40 in the informal market'
	),
	doc('luis-2023', [
		'the CUP depreciated in the parallel market ending 2021 at CUP 72 = US$ 1',
		'The parallel market closed 2022 at CUP 170 = US$1'
	])
].map((cite, i) => ({ label: `Market years ${i}`, cite }));

const n = (x: number) =>
	x.toLocaleString('en', { maximumFractionDigits: x < 100 ? 2 : 0, useGrouping: true });

/** The official figure for the note, and whose it is where it isn't the official average. */
type Other = [value: number, whose?: 'un' | 'wb'];
const official = ([value, whose]: Other) =>
	whose === 'un'
		? `The UN’s rate for its own operations was ${n(value)}.`
		: whose === 'wb'
			? `The World Bank’s own estimate, nearer the official rate, was ${n(value)}.`
			: `The official rate was ${n(value)}.`;

const survey = (where: string, value: number, other: Other, months = 'twelve') => ({
	value,
	source: 'wfp-market-years',
	note: `What a dollar cost on the market ${where}: the average of ${months} monthly figures of the World Food Programme’s survey. ${official(other)}`
});
const bureaux = (value: number, other: Other, months = 'twelve') => ({
	value,
	source: 'wb-mem-2022',
	note: `What a dollar cost in cash at Malawi’s exchange bureaux: the average of ${months} months, read off a World Bank chart to about 5 kwacha. ${official(other)}`
});

/** Cuba's fixed rates: one from January 2021, two from August 2022. */
const informal = (year: Year, value: number, source: string, how: string, tier: Tier = 'C') => ({
	value,
	source,
	tier,
	note: `What a dollar cost on Cuba’s informal market, ${how}. ${
		year === 2021
			? 'The official rate was 24.'
			: year === 2022
				? 'The official rate was 24, and from August also 120 for the public.'
				: 'The official rates were 24 for the state and 120 for the public.'
	}`
});
const eclac = (year: Year, value: number, months = '') =>
	informal(
		year,
		value,
		'cepal-cub-informal',
		`the average the UN’s regional commission (ECLAC) gives for the year${months}`
	);
const ends = (year: Year, from: number, to: number) =>
	informal(
		year,
		(from + to) / 2,
		'luis-2023',
		`halfway between about ${from} pesos at the start of the year and ${to} at its end, for want of an average`,
		'D'
	);

const LILONGWE = 'in Lilongwe';
const TRIPOLI = 'in Tripoli';
const KHARTOUM = 'in Khartoum';
const SOUTH_SUDAN = 'in South Sudan (the median of the markets surveyed)';

const YEARS: Record<
	CurrencyId,
	Record<Year, { value: number; source: string; note: string; tier?: Tier }>
> = {
	// 2019: 791 at the bureaux, 6% over the official 745.5. The survey starts in January 2023.
	MWK: {
		2020: bureaux(833.5, [749.5]),
		2021: bureaux(918.9, [805.9]),
		2022: bureaux(1264.8, [949.0], 'January to November’s eleven'),
		2023: survey(LILONGWE, 1744.25, [1161.09]),
		2024: survey(LILONGWE, 2966.667, [1736.51, 'un']),
		2025: survey(LILONGWE, 4058.333, [1750.8, 'wb'])
	},
	// 2022: 532 on the market, 534.5 officially. 2023: 943 and 930.
	SSP: {
		2024: survey(SOUTH_SUDAN, 3182.87, [2163.1]),
		2025: survey(SOUTH_SUDAN, 5769.142, [3657.33, 'wb'])
	},
	// 2022: 5.07 on the market, 4.81 officially. 2015–21 differ too, and keep their notes.
	LYD: {
		2023: survey(TRIPOLI, 5.3575, [4.81]),
		2024: survey(TRIPOLI, 6.84, [4.83]),
		2025: survey(TRIPOLI, 7.3833, [5.3])
	},
	// From 2021, when one official rate of 24 replaced the companies' 1 and the exchange offices' 24, which
	// people had paid until the offices ran out of dollars.
	CUP: {
		2021: ends(2021, 40, 72),
		2022: ends(2022, 72, 170),
		2023: eclac(2023, 212, ' to November'),
		2024: eclac(2024, 325),
		2025: eclac(2025, 375, ' to November')
	},
	// 2022: 565 on the market, 547 officially.
	SDG: {
		2023: survey(KHARTOUM, 723.333, [623.33, 'un']),
		2024: survey(KHARTOUM, 1947.5, [1481.75, 'un']),
		2025: survey(KHARTOUM, 2940.25, [2213.07, 'wb'], 'eight (none for June to September)')
	}
};

export const MARKET_YEARS: {
	id: CurrencyId;
	year: Year;
	value: number;
	source: string;
	tier: Tier;
	area: string;
	note: string;
}[] = Object.entries(YEARS).flatMap(([id, years]) =>
	Object.entries(years).map(([year, r]) => ({
		id,
		year: Number(year),
		...r,
		tier: r.tier ?? 'C',
		area: 'market-years'
	}))
);
