/**
 * Rice on North Korea's markets, 2010–25, in won for a kilogram, for “In rice” with the won (R-021): the
 * mean of the reports from Pyongyang, Sinuiju and Hyesan that Daily NK publishes, as the Korea Development
 * Institute uses them. It is the price of rice, not a general price index; the Institute says that one can't
 * be built from what is known (Review of the North Korean Economy, January 2026).
 *
 * 2010–22 are read off the solid line of figure 3-4 (Lee, Nam and Choi 2024, p. 107), month by month, and
 * averaged; 2023–25 are printed (Nam 2026, table 2, p. 37). The readings average 5,047 won for 2014–19,
 * against 5,029 printed (p. 116); 5,592 for 2023, against 5,595; and 5,584 for 2022, against the 5,567 that
 * the printed rise to 2023 gives. 2010 lies near the axis and is good to about a tenth.
 *
 * It starts after the reform of 30 November 2009: earlier prices are in the old won, 100 to one new one.
 */
import type { QuantityPrices } from '../../../src/lib/domain/types.js';
import { book } from '../cite.js';

export const NORTH_KOREA_RICE: QuantityPrices = {
	measure: 'rice',
	currency: 'KPW',
	place: 'Pyongyang, Sinuiju and Hyesan',
	product: 'market rice',
	unit: 'kilogram',
	start: 2010,
	values: [
		...[790, 2400, 4590, 5770, 4990, 5200, 5200, 5330, 4900, 4660, 4630, 4580, 5580],
		...[5595, 6273, 15361]
	],
	source: 'kdi-2024-06',
	basis:
		'The mean of monthly reports from markets in three cities, not of official prices. The years to 2022 are read off a chart; 2023 to 2025 are printed in the Korea Development Institute’s Review of the North Korean Economy (January 2026). Reports from other towns averaged 13,023 won in 2025, 15% less.',
	digits: 0,
	roughTo: 2010
};

export const NORTH_KOREA_RICE_CITES = [
	{
		label: 'KPW rice 2010–22',
		cite: book('kdi-2024-06', 107, [
			'북한 시장 및 중국 시장 쌀 가격 추이(2009. 8~2024. 8)',
			'북한 시장 쌀 가격은 Daily'
		])
	},
	{ label: 'KPW rice, the check', cite: book('kdi-2024-06', 116, '5,029') },
	{
		label: 'KPW rice 2023–25',
		cite: book('kdi-review-2026-01', 37, ['5,595', '6,273', '15,361', '13,023'])
	}
];
