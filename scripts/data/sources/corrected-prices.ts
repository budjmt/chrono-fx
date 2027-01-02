/**
 * R-192. Two official price indices that later work corrects: Chile's for 1971–1980 and Argentina's for
 * 2007–2015. Both rose too slowly, so older money kept too little of its worth when carried to today.
 */
import { monthAt } from '../../../src/lib/domain/period.js';
import { book } from '../cite.js';
import { mean } from '../monthly.js';
import { run } from './older-inflations.js';

/**
 * Díaz and Wagner (2008), table 4.1, index C, December 1996 = 100, January 1970 to December 1981 (pp. 75–78).
 * December 1970 to December 1980 follow Cortázar and Marshall's correction, and the rest the official index.
 */
export const CHILE_CPI_MONTHS = run(1970, 1, [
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
	Array.from({ length: 12 }, (_, i) => 1970 + i).map((y) => [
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

export const CORRECTED_PRICE_CITES = [
	book('wagner-diaz-2008', 8, [
		'basaría su cálculo de inflación en precios oficiales o legales, hasta agosto de 1973',
		'lleva al INE a subestimar el crecimiento de precios para todo el período 1969-1973'
	]),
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
