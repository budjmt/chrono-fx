/**
 * Uruguay's peso, 1945–59: the average rate exporters were paid, pesos to the US dollar.
 *
 * Uruguay had several rates at once. Trade went at the bank's directed rates (buying 1.519 to 1959, selling
 * 1.90 and from September 1955 2.10) and at a "free commercial" one (2.35, from 1956 4.10), or at a mix of the two
 * set for each product. The free market's rate, which the databases have from 1952, "applies only to private
 * invisibles" (IMF, Annual Report 1952, p. 67). García Repetto (2004) averaged the rates exporters got, year by year.
 * That paper isn't online; Zunino (2009) prints the series as a chart (p. 28), a vector drawing, so the
 * line was read from the PDF's coordinates, to about 0.01.
 *
 * Checks: the main exports' rate at the year's end was 1.50 in 1952–54, 1.71, 1.90, 2.16 and 3.46 in 1955–58, and the
 * others' 1.50 to 4.10 (UN, Statistical Yearbook 1962, table 167). The bank bought 80% of its foreign money at the
 * directed rate in 1952, 74% in 1956 and 26% in 1959 (García Repetto 2017, p. 66; derived).
 */
import { book, citeText, type Citation } from '../cite.js';
import type { Tier, Year } from '../../../src/lib/domain/types.js';

const ZUNINO = book('zunino-2009', 28, [
	'Evolución del tipo de cambio promedio para las exportaciones',
	'García Repetto (2004)'
]);

/** The line's height on the chart, whose axis runs from 0 to 4.5. */
const EXPORTS = [
	1.61, 1.59, 1.54, 1.58, 1.56, 1.61, 1.67, 1.66, 1.68, 1.69, 1.71, 2.07, 2.51, 3.1, 4.24
];

/**
 * The free market's rate: yearly averages in the UN's Statistical Yearbook 1955, p. 462 (42.02, 32.26, 41.67, 36.36,
 * 32.89 and 31.18 US cents; none for 1950), then the year's end in its issue for 1962, then Reinhart and Rogoff's averages.
 */
const FREE: Partial<Record<Year, string>> = {
	1948: '2.38 pesos',
	1949: '3.10 pesos',
	1951: '2.40 pesos',
	1952: '2.75 pesos',
	1953: '3.04 pesos',
	1954: '3.21 pesos',
	1955: '3.67 pesos at the end of the year',
	1956: '3.80 pesos at the end of the year',
	1957: '4.16 pesos',
	1958: '7.38 pesos',
	1959: '10.13 pesos'
};

export const URUGUAY_FX: { year: Year; value: number; tier: Tier; note: string }[] = EXPORTS.map(
	(value, i) => {
		const year = 1945 + i;
		const free = FREE[year];
		return {
			year,
			value,
			tier: 'C',
			note: `The average rate exporters were paid, read off a chart to about 0.01. There were several official rates: importers of essentials paid ${year < 1955 ? '1.90' : year === 1955 ? '1.90, and 2.10 from September' : '2.10'}, and others more.${free ? ` On the free market, for private services and transfers only, a dollar cost ${free}.` : ''}${year === 1959 ? ' In December one rate of about 11 pesos replaced them all, with taxes on exports, so much of the rise into 1960 is that change.' : ''} ${citeText(ZUNINO)}`
		};
	}
);

export const URUGUAY_FX_CITES: { label: string; cite: Citation }[] = [
	{ label: 'X-UYN 1945–59 (Zunino)', cite: ZUNINO },
	{
		label: 'X-UYN 1945–59, the rates of trade',
		cite: book(
			'garcia-repetto-2017',
			72,
			'siendo el valor venta de $ 1,90 -1939/1955- y $ 2,1 -1955/1959-'
		)
	},
	{
		label: 'X-UYN 1948–59, the bank’s purchases',
		cite: book('garcia-repetto-2017', 66, ['213.697', '52.176', '25.373', '72.812'])
	},
	{
		label: 'X-UYN 1948–54 (UN)',
		cite: book('un-syb-1955', 462, ['Uruguay (Peso)', '65.83', '32.26'])
	},
	{
		label: 'X-UYN 1952, the free rate',
		cite: book(
			'imf-ar-1952',
			67,
			'The free rate which applies only to private invisibles fluctuated fairly widely'
		)
	},
	{
		label: 'X-UYN 1955, the import rate',
		cite: book('imf-ar-1956', 103, 'Import rates were raised from Ur$1.90 to Ur$2.10')
	},
	{
		label: 'X-UYN 1959, the reform',
		cite: book(
			'imf-ar-1960',
			135,
			'A free market was established in which all exchange transactions are to take place'
		)
	}
];
