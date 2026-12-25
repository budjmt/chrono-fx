/**
 * What a gold peso cost in the notes of the Banco Español de La Habana, 1872–92 (R-030, R-160): used for
 * Cuba's rates (FX_PEGS in curation.ts) and to turn its prices in gold into notes (second-pass-prices.ts).
 * The mean of Roldán's June and December figures for each year (derived).
 */
import { book, read, type Citation } from '../cite.js';
import type { Year } from '../../../src/lib/domain/types.js';

/** The premium of gold over the notes, %: 30 June and 31 December. */
const PREMIUM: readonly (readonly [year: Year, june: number, december: number])[] = [
	[1872, 10.375, 17.75],
	[1873, 35.75, 87.5],
	[1874, 161.5, 109.5],
	[1875, 111.5, 112.75],
	[1876, 117.25, 119.5],
	[1877, 125.5, 123.75],
	[1878, 113.875, 100.25],
	[1879, 111.5, 136.25],
	[1880, 126.125, 106.25],
	[1881, 93.5, 73],
	// Cuadro VI.1 (p. 118) from 1882; 1883 has no figure ("s.d.") and is below. The war notes were all
	// withdrawn at the end of 1892.
	[1882, 69.5, 88.75],
	[1884, 122.5, 137],
	// From 1885 the same column ("Premio oro") gives what 100 gold pesos cost in notes, not the premium:
	// 233, 239 1/2 and so on, here less 100. It goes from 137 to 233 in half a year in which Roldán tells
	// of no such fall, though she reads and plots it as a premium (p. 139). The decree of 30 July 1892
	// exchanged the notes "al tipo de 149%, es decir, 100 pesos oro por cada 249 pesos en billetes" (p. 146),
	// where the column has 247 and 255; 29,631,165 pesos in notes were paid with 12.1 million (p. 147), 245
	// for 100 (derived).
	[1885, 133, 139.5],
	[1886, 123, 130],
	[1887, 134, 140],
	[1888, 134, 136],
	[1889, 136.5, 140],
	[1890, 143, 142],
	[1891, 137, 137],
	[1892, 147, 155]
];

export interface CubaNoteYear {
	year: Year;
	/** Pesos in notes for a gold peso. */
	notes: number;
	note: string;
	cite: Citation;
}

export const CUBA_NOTE_YEARS: CubaNoteYear[] = [
	...PREMIUM.map(([year, june, december]) => {
		const notes = 1 + (june + december) / 200;
		return {
			year,
			notes,
			note:
				year < 1885
					? `The Banco Español de La Habana’s notes: gold stood at a premium of ${june}% in June and ${december}% in December, so a gold peso (about 5.35 to the pound) cost ${notes.toFixed(2)} pesos in notes (the mean; derived).`
					: `The Banco Español de La Habana’s notes: 100 gold pesos (a gold peso was about 5.35 to the pound) cost ${100 + june} pesos in notes in June and ${100 + december} in December, so one cost ${notes.toFixed(2)} (the mean; derived). Roldán’s table (p. 118) calls these figures premiums, but in 1892 the notes were exchanged at 249 for 100.`,
			cite:
				year <= 1881
					? book('roldan-2004', 74, ['CUADRO IV.2', 'Premio oro', '161 1/2'])
					: year < 1885
						? book('roldan-2004', 118, [
								'CUADRO VI.1',
								'CIRCULACIÓN FIDUCIARIA EN CUBA (1881-1900)',
								'122 1/2'
							])
						: book('roldan-2004', 146, 'es decir, 100 pesos oro por cada 249 pesos en bi')
		};
	}),
	// 1883 from Havana's telegraphed quotations of "Spanish gold" in three US newspapers, 18 of them,
	// February to December; the mean of eleven monthly means (R-030's data/cuba-1883.csv; derived). June and
	// December alone, as the other years are reckoned, would give 213.5.
	{
		year: 1883,
		notes: 2.0752,
		note: 'The Banco Español de La Habana’s notes: 100 gold pesos (a gold peso was about 5.35 to the pound) cost about 198 pesos in notes in February, 201 in June and 226 in December, 207.5 on average (the mean of eleven months’ quotations telegraphed from Havana; derived).',
		cite: read(
			'Savannah Morning News, 12 December 1883, p. 3, Library of Congress, Chronicling America',
			'https://www.loc.gov/resource/sn82015137/1883-12-12/ed-1/?sp=3',
			'Havana, Dec. 11.—Spanish gold, 228¼.'
		)
	}
];

/** Pesos in notes for a gold peso, by year. */
export const CUBA_NOTES: Partial<Record<Year, number>> = Object.fromEntries(
	CUBA_NOTE_YEARS.map(({ year, notes }) => [year, notes])
);
