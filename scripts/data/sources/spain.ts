/**
 * Spain's peseta per US dollar, 1939–1958, under the multiple-rate system (R-002, R-070): the
 * official rate weighted by the basic balance of payments, series 26b of Martínez-Ruiz and
 * Nogues-Marco (2014), appendix A.4, p. 115, after Martínez-Ruiz (2003), cuadro 1.14, p. 59.
 * The official rate (26a) stood at 10.95 from 1941 to 1956 while trade went through several rates,
 * and the black market in Tangier (26c) was up to five times higher; the weighted rate is the
 * nearest thing to the rate trade paid. Each year's note gives all three. From 1959 the rates were
 * unified (26a = 26b = 51.07) and the BIS's and World Bank's figures follow.
 *
 * The Banco de España's workbook "Tipos de cambio de la peseta frente al franco francés, la libra
 * esterlina y el dólar estadounidense (1880-1998)" (CC BY 4.0) carries 26a and 26c, not 26b.
 */
import { book } from '../cite.js';
import type { Tier } from '../../../src/lib/domain/types.js';

/** [official (26a), weighted official (26b), Tangier market (26c, from 1941)], pesetas per dollar. */
const A4: Record<number, [number, number, number | null]> = {
	1939: [11.69, 11.69, null],
	1940: [10.74, 12.098, null],
	1941: [10.95, 11.9546, 24.49],
	1942: [10.95, 11.4148, 14.99],
	1943: [10.95, 10.95, 13.25],
	1944: [10.95, 10.95, 15.21],
	1945: [10.95, 10.95, 21.31],
	1946: [10.95, 11.1048, 25.47],
	1947: [10.95, 11.3057, 33.93],
	1948: [10.95, 11.2788, 34.02],
	1949: [10.95, 14.8863, 40.27],
	1950: [10.95, 19.5762, 52.52],
	1951: [10.95, 27.6345, 51.27],
	1952: [10.95, 30.4775, 48.54],
	1953: [10.95, 32.2484, 43.3],
	1954: [10.95, 33.3505, 42.98],
	1955: [10.95, 34.0474, 43.16],
	1956: [10.95, 35.2795, 45.19],
	1957: [33.92, 41.7499, 53.95],
	1958: [42, 44.7467, 54.99]
};

/** The table's rows as printed (Spanish decimal commas), checked by `pnpm data:citations`. */
export const SPAIN_WEIGHTED_CITES = [
	{
		label: 'SPAIN weighted official rate (series 26b)',
		cite: book('bde-estudios-66', 109, [
			'Tipo de cambio ojcial ponderado',
			'Martínez-Ruiz (2003), cuadro 1.14, p. 59'
		])
	},
	...[
		'1939 4,00 101,5 — 11,6900 11,6900 —',
		'1946 4,00 1.723,6 47.431 10,9500 11,1048 25,4700',
		'1949 4,00 1.674,1 59.785 10,9500 14,8863 40,2700',
		'1950 4,00 1.467,2 67.601 10,9500 19,5762 52,5200',
		'1956 4,25 1.701,6 143.655 10,9500 35,2795 45,1900',
		'1958 5,00 2.755,2 192.182 42,0000 44,7467 54,9900'
	].map((row) => ({
		label: `SPAIN table A.4 ${row.slice(0, 4)}`,
		cite: book('bde-estudios-66', 115, row)
	}))
];

const fmt = (v: number) => v.toLocaleString('en', { maximumFractionDigits: 2 });

export function spainWeightedFx(): { year: number; value: number; tier: Tier; note: string }[] {
	return Object.entries(A4).map(([y, [official, weighted, market]]) => ({
		year: Number(y),
		value: weighted,
		tier: 'B' as Tier,
		note:
			`The official rate weighted by what passed through each of the rates in use (Banco de España). ` +
			`The official rate was ${fmt(official)}` +
			(market === null ? '.' : `; the black market in Tangier, ${fmt(market)}.`)
	}));
}
