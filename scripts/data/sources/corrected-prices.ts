/**
 * R-192. Price indices that later work corrects: Germany's before 1881, and the official ones of Chile for
 * 1962–1980 and Argentina for 2007–2015. The official two rose too slowly, so older money kept too little of its worth when carried to today.
 */
import { monthAt } from '../../../src/lib/domain/period.js';
import { book, doc } from '../cite.js';
import { mean } from '../monthly.js';
import { run } from './older-inflations.js';

/**
 * Díaz and Wagner (2008), table 4.1, index C, December 1996 = 100, January 1961 to December 1981 (pp. 73–78).
 * 1962 to 1968 follow García and Freyhoffer's correction, December 1970 to December 1980 Cortázar and Marshall's,
 * and the rest the official index.
 */
export const CHILE_CPI_MONTHS = run(1961, 1, [
	...[
		6.51517e-5, 6.54207e-5, 6.59049e-5, 6.62212e-5, 6.67054e-5, 6.69203e-5, 6.77745e-5, 6.85276e-5,
		6.94354e-5, 7.00747e-5, 7.00273e-5, 7.01819e-5
	],
	...[
		7.06979e-5, 7.06634e-5, 7.04208e-5, 6.98652e-5, 6.9821e-5, 7.01278e-5, 7.01263e-5, 7.0412e-5,
		7.1675e-5, 7.55344e-5, 7.95095e-5, 8.00569e-5
	],
	...[
		8.22245e-5, 8.65451e-5, 8.8749e-5, 9.05046e-5, 9.32657e-5, 9.4283e-5, 9.61169e-5, 9.83917e-5,
		0.000102283, 0.0001031798, 0.000106912, 0.0001095242
	],
	...[
		0.0001114213, 0.0001227505, 0.0001289732, 0.0001330009, 0.0001348118, 0.0001382825,
		0.0001419656, 0.0001460373, 0.0001501339, 0.0001556936, 0.0001544815, 0.0001577476
	],
	...[
		0.0001615398, 0.0001667821, 0.0001747882, 0.0001889316, 0.0001944609, 0.0001968739,
		0.0002002912, 0.0002071356, 0.000211368, 0.0002178175, 0.00022396, 0.0002274247
	],
	...[
		0.0002366148, 0.0002467853, 0.0002560192, 0.0002631897, 0.0002695353, 0.000278634, 0.0002885784,
		0.0002970071, 0.0003115631, 0.0003150203, 0.0003148916, 0.0003137442
	],
	...[
		0.0003241347, 0.0003343687, 0.0003419524, 0.0003505744, 0.000360167, 0.0003703353, 0.0003805934,
		0.0003828455, 0.0003954041, 0.0004005679, 0.0004029226, 0.0004052063
	],
	...[
		0.0004285887, 0.0004405379, 0.0004476947, 0.000459175, 0.0004701685, 0.0004846529, 0.0004984858,
		0.0005048776, 0.0005114501, 0.0005188841, 0.0005259058, 0.0005240849
	],
	...[
		0.0005497995, 0.0005795158, 0.0005975673, 0.0006159594, 0.0006322227, 0.000646953, 0.0006546165,
		0.0006647493, 0.0006678143, 0.0006701983, 0.0006758183, 0.0006778619
	],
	...[
		0.0007239267, 0.0007606256, 0.0007875322, 0.0008064347, 0.0008235495, 0.0008397276,
		0.0008559909, 0.0008777037, 0.000901119, 0.0009087826, 0.0009146578, 0.0009146578
	],
	...[
		0.0009227063, 0.0009301072, 0.0009435676, 0.0009704421, 0.001002682, 0.001028215, 0.001033581,
		0.001049077, 0.001065173, 0.001090707, 0.001129052, 0.001172718
	],
	...[
		0.001231185, 0.001334659, 0.001389795, 0.001502705, 0.001594106, 0.001649196, 0.001754705,
		0.002251999, 0.002875663, 0.003422034, 0.003713722, 0.004165315
	],
	...[
		0.004640452, 0.004878345, 0.005219757, 0.006029554, 0.007374342, 0.008977838, 0.01049733,
		0.01212433, 0.01416064, 0.02656587, 0.02807931, 0.02941129
	],
	...[
		0.03367406, 0.04137705, 0.04712033, 0.05182933, 0.05711898, 0.07011092, 0.07814589, 0.08707331,
		0.09763045, 0.115695, 0.1265492, 0.1379967
	],
	...[
		0.1577058, 0.1838489, 0.2155331, 0.2620687, 0.3084538, 0.3642979, 0.4007234, 0.4377314,
		0.4837113, 0.5248209, 0.5748095, 0.6117725
	],
	...[
		0.686739, 0.7680415, 0.8864959, 0.9858017, 1.072181, 1.194478, 1.368543, 1.43417, 1.537219,
		1.662586, 1.710803, 1.831192
	],
	...[
		1.960597, 2.083976, 2.267136, 2.440377, 2.542757, 2.639602, 2.787379, 2.89099, 3.000728,
		3.151101, 3.226707, 3.371938
	],
	...[
		3.429305, 3.534357, 3.636901, 3.781742, 3.858793, 3.949447, 4.106286, 4.234292, 4.38845,
		4.451352, 4.494255, 4.625558
	],
	...[
		4.728708, 4.805492, 4.940558, 5.068686, 5.196352, 5.326793, 5.519216, 5.780097, 6.00675,
		6.152917, 6.284746, 6.4249
	],
	...[
		6.561817, 6.681618, 6.878205, 7.052588, 7.21587, 7.353712, 7.502655, 7.667787, 7.83107,
		8.060035, 8.271885, 8.43193
	],
	...[
		8.569309, 8.595674, 8.664595, 8.77052, 8.886622, 8.894948, 8.949992, 9.059155, 9.142878,
		9.172019, 9.188671, 9.236314
	]
]);

/** The mean of each year's twelve months. */
export const CHILE_CPI: Record<number, number> = Object.fromEntries(
	Array.from({ length: 21 }, (_, i) => 1961 + i).map((y) => [
		y,
		mean([...CHILE_CPI_MONTHS].filter(([m]) => monthAt(m).year === y).map(([, v]) => v))
	])
);

/** San Luis province, all items, 2003 = 100: the mean of the year's twelve months (derived). */
export const SAN_LUIS_CPI: Record<number, number> = {
	2006: 122.49,
	2007: 142.19,
	2008: 176.1,
	2009: 202.25,
	2010: 254.53,
	2011: 315.24,
	2012: 390.01,
	2013: 490.73,
	2014: 700.21,
	2015: 886.25,
	2016: 1231.42
};

/**
 * Chile, 1810–1928: table 2.2.1, IPC-C (1996 = 100), in ten-billionths. To 1880 from Riveros's index of
 * the prices convents and a school paid, every five years, with the years between from wholesale
 * prices; 1880–1913 from Matus's collected prices; then the statistics office's (pp. 17–20).
 */
export const CHILE_EARLY_CPI: Record<number, number> = Object.fromEntries(
	[
		242, 220, 238, 242, 237, 217, 214, 269, 300, 287, 268, 255, 255, 274, 271, 286, 245, 237, 221,
		216, 213, 215, 206, 203, 203, 203, 218, 205, 201, 221, 222, 212, 197, 190, 199, 203, 200, 215,
		179, 167, 171, 160, 179, 198, 219, 233, 237, 241, 223, 217, 229, 216, 210, 216, 209, 219, 220,
		236, 237, 238, 229, 247, 292, 273, 254, 268, 278, 255, 279, 312, 371, 392, 421, 376, 486, 479,
		479, 525, 582, 588, 567, 628, 620, 648, 824, 738, 631, 670, 724, 780, 881, 908, 860, 850, 844,
		952, 1097, 1166, 1282, 1414, 1350, 1349, 1389, 1475, 1593, 1770, 1726, 1741, 1785, 2109, 2478,
		2493, 2552, 2596, 2744, 2980, 2921, 2891, 2891
	].map((v, i) => [1810 + i, v])
);

/** Metz's consumer price index for Germany, 1834–1859 (1834 = 100), series x0655. */
const METZ: Record<number, number> = Object.fromEntries(
	[
		100.0, 100.0, 106.52, 104.35, 115.22, 117.39, 106.52, 102.17, 108.7, 128.26, 123.91, 123.91,
		136.96, 132.61, 102.17, 95.65, 97.83, 113.04, 134.78, 123.91, 152.17, 163.04, 136.96, 136.96,
		121.74, 126.09
	].map((v, i) => [1834 + i, v])
);

/**
 * Prices of eight groups of goods in Germany, 1850–1881 and then 1913 (Rahlf 2015, table 14.4, series x0645–x0652; 2010 =
 * 100), each with what people consumed of it in 1913, in billions of euros (table 10.4). Food includes drink and tobacco. Table
 * 10.4 has household goods, heating and lighting as one figure, halved here; domestic servants have no price and
 * are left out.
 */
// prettier-ignore
const GERMAN_GROUPS: [number, number[]][] = [
	// food
	[10.05, [7.53, 8.46, 10.01, 11.01, 12.81, 13.12, 13.07, 11.31, 10.33, 10, 10.85, 11.4, 11.21, 10.54, 10.08, 10.19, 10.65, 11.47, 13.17, 11.8, 11.73, 12.84, 13.63, 14.47, 14.54, 12.78, 13.74, 14, 13.09, 12.5, 13.22, 13.58, 16.34]],
	// rent
	[3.15, [7.25, 7.31, 7.26, 7.38, 7.46, 7.58, 7.72, 7.84, 7.87, 7.89, 7.88, 7.81, 7.78, 7.84, 7.91, 8.02, 8.18, 8.33, 8.43, 8.49, 8.51, 8.51, 8.54, 8.57, 8.64, 8.75, 8.77, 8.73, 8.66, 8.59, 8.51, 8.41, 9.88]],
	// heating and lighting
	[0.76, [4.7, 4.53, 4.37, 4.37, 4.79, 6.72, 7.56, 7.22, 7.22, 6.21, 5.54, 4.45, 4.11, 3.78, 4.11, 4.28, 4.28, 4.45, 4.37, 4.45, 5.04, 6.89, 7.89, 10.33, 10.92, 5.37, 4.53, 3.69, 3.44, 3.27, 4.53, 3.78, 8.4]],
	// household goods
	[0.76, [10.19, 10.19, 10.44, 10.69, 11.93, 11.93, 10.94, 11.19, 12.68, 13.43, 13.43, 14.17, 14.92, 15.66, 16.91, 17.16, 15.66, 14.67, 13.67, 13.43, 13.43, 12.68, 14.92, 19.39, 19.39, 19.64, 16.66, 13.67, 15.17, 15.17, 14.67, 12.68, 24.86]],
	// clothing
	[2.72, [18.34, 17.82, 17.89, 17.49, 17.12, 19.53, 18.93, 19.03, 17.89, 16.2, 18.28, 18.43, 21.02, 20.85, 21.55, 18.64, 18.13, 18.79, 17.77, 18.53, 18.33, 16.57, 20.62, 20.52, 20.05, 21.24, 20.18, 18.84, 18.99, 17.34, 18.68, 15.93, 16.72]],
	// health and hygiene
	[0.67, [8.24, 8.3, 8.29, 8.39, 8.44, 8.47, 8.44, 8.48, 8.51, 8.08, 8.62, 8.69, 8.72, 8.74, 8.71, 8.73, 8.91, 9.12, 9.28, 9.28, 9.27, 9.27, 9.48, 9.68, 9.88, 10.21, 10.5, 10.51, 10.45, 10.47, 10.57, 10.59, 12.03]],
	// education and leisure
	[0.27, [9.13, 9.28, 9.35, 9.49, 9.37, 9.73, 9.85, 9.95, 10.04, 10.13, 10.2, 9.94, 10.05, 9.95, 10.06, 10.32, 10.57, 10.63, 10.72, 10.94, 10.91, 10.9, 10.94, 10.96, 10.99, 11.24, 11.27, 11.18, 11.1, 11.02, 10.89, 10.73, 12.66]],
	// transport
	[0.62, [18.05, 18.2, 18.13, 18.55, 18.35, 18.55, 18.76, 18.83, 18.89, 17.96, 18.67, 18.25, 18.28, 17.45, 17.07, 17.44, 17.28, 17, 16.64, 16.26, 15.79, 15.77, 16.23, 15.38, 16.2, 16.67, 16.23, 16.23, 16.22, 15.77, 15.38, 15.39, 10.67]],
];

/** Germany, 1850–1881, as a share of 1913's prices (derived): the eight groups, weighted by what was consumed in 1913. */
const GERMANY_BROAD: Record<number, number> = Object.fromEntries(
	Array.from({ length: 32 }, (_, i) => [
		1850 + i,
		GERMAN_GROUPS.reduce((t, [w, p]) => t + (w * p[i]!) / p.at(-1)!, 0) /
			GERMAN_GROUPS.reduce((t, [w]) => t + w, 0)
	])
);

/** Metz's index to 1849, set to that level by the average ratio of the ten years 1850–1859: food was very cheap in 1850. */
const METZ_SCALE = Math.exp(
	mean(Array.from({ length: 10 }, (_, i) => Math.log(GERMANY_BROAD[1850 + i]! / METZ[1850 + i]!)))
);
export const GERMANY_CPI: Record<number, number> = {
	...Object.fromEntries(
		Array.from({ length: 16 }, (_, i) => [1834 + i, METZ[1834 + i]! * METZ_SCALE])
	),
	...GERMANY_BROAD
};

/** Pfister's price of a basket in grams of silver, adjusted for changing diets: means of five years centred on each. */
const PFISTER: [number, number][] = [
	[1800, 666.0],
	[1805, 847.3],
	[1810, 706.3],
	[1815, 788.9],
	[1820, 638.0],
	[1825, 513.4],
	[1830, 572.5],
	[1835, 509.1]
];
/** His later means (1850's is of 1848–50), which Metz's index overlaps. */
const PFISTER_SHARED: [number, number, number][] = [
	[509.1, 1834, 1837],
	[570.0, 1838, 1842],
	[645.8, 1843, 1847],
	[526.1, 1848, 1850]
];

/**
 * Germany, 1800–1834, on Metz's scale (derived): Pfister's means, with equal yearly steps between them, set to Metz's level
 * by the average ratio of the four means both have. 1834 is Metz's own.
 */
export const GERMANY_EARLY_CPI: Record<number, number> = (() => {
	const scale = Math.exp(
		mean(
			PFISTER_SHARED.map(([silver, from, to]) =>
				Math.log(mean(Array.from({ length: to - from + 1 }, (_, i) => METZ[from + i]!)) / silver)
			)
		)
	);
	const out: Record<number, number> = {};
	for (const [i, [from, a]] of PFISTER.slice(0, -1).entries()) {
		const [to, b] = PFISTER[i + 1]!;
		for (let y = from; y < to; y++) out[y] = scale * a * (b / a) ** ((y - from) / (to - from));
	}
	return { ...out, 1834: METZ[1834]! };
})();

export const CORRECTED_PRICE_CITES = [
	book('pfister-2010', 38, [
		'1800 666.0 666.0',
		'1805 852.5 847.3',
		'1810 715.1 706.3',
		'1815 803.6 788.9',
		'1820 654.0 638.0',
		'1825 529.6 513.4',
		'1830 594.1 572.5',
		'1835 531.6 509.1',
		'1840 599.0 570.0',
		'1845 682.8 645.8',
		'1850 559.7 526.1',
		'All series refer to five year means centred on the indicated year'
	]),
	doc('rahlf-2015', [
		'10. Work, Income, and Standard of Living (Toni Pierenkemper)',
		'14. Prices (Rainer Metz)',
		'German Confederation/Custom Union/German Reich (1834-1945)'
	]),
	book('wagner-diaz-2008', 17, [
		'La fuente principal es Riveros (1987), un índice de precios al consumidor, disponible para intervalos de 5 años',
		'precios registrados en los libros de cuentas de varios conventos'
	]),
	book(
		'wagner-diaz-2008',
		20,
		'Para la construcción de la serie IPC 1810-2005, en el tramo 1880-1913'
	),
	book('wagner-diaz-2008', 62, 'IPC 1810-2006: TRES VARIANTES'),
	book('wagner-diaz-2008', 8, [
		'basaría su cálculo de inflación en precios oficiales o legales, hasta agosto de 1973',
		'lleva al INE a subestimar el crecimiento de precios para todo el período 1969-1973'
	]),
	book(
		'wagner-diaz-2008',
		29,
		'nuestra impresión es que IPC-C es el índice de precios al consumidor más apropiado'
	),
	book(
		'wagner-diaz-2008',
		12,
		'1970-1978 Basado en las variaciones del IPC de Cortázar y Marshall (1980)'
	),
	book('indec-2016', 1, [
		'El sector responsable del cálculo del IPC fue desmantelado',
		'hemos seleccionado al IPC de la Dirección Provincial de Estadística y Censos de la provincia de San Luis'
	])
];
