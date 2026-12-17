/**
 * Switzerland's consumer prices before 1914 (R-102), from the Federal Statistical Office's
 * Historical Statistics of Switzerland, table T 5.1.1, "Grosshandels- und Konsumentenpreisindizes
 * 1804–2003" (hs-d-05.02.01; terms of use OPEN-BY, "Open use - Must provide the source"), the
 * consumer price column on 1914 = 100, which follows Föllmi (2001) before 1914 and the official
 * index from 1914. Read from a copy of the office's spreadsheet in the user's cache.
 *
 * Clio Infra's Swiss rates, which the app used before, rise 1.78-fold over 1870–1913, where this
 * index (and the Macrohistory database's) is flat; from 1914 the two agree within 2%.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, read } from '../cite.js';

/** Consumer prices, 1914 = 100, 1804–1913. */
const KPI_1914: number[] = [
	77.35, 77.85, 80.2, 76.26, 73.33, 72.15, 71.98, 78.19, 84.64, 83.46, 83.88, 81.87, 95.62, 120.1,
	83.55, 71.15, 66.7, 65.45, 61.93, 61.6, 61.6, 61.17, 61.84, 64.86, 69.14, 67.63, 68.13, 72.15,
	79.95, 70.48, 70.9, 70.81, 77.43, 68.97, 72.5, 76.93, 73.5, 68.21, 71.31, 72.07, 72.4, 74.08,
	84.64, 87.74, 61.1, 59.67, 67.21, 69.22, 78.02, 96.2, 110.7, 101.06, 97.96, 99.9, 76.34, 85.81,
	104.16, 103.16, 95.2, 100.98, 108.1, 101.23, 105.17, 114.3, 103.83, 94.36, 100.31, 110.11, 132.74,
	141.04, 117.82, 110.95, 120.25, 121.26, 108.44, 102.91, 103, 97.63, 97.88, 93.69, 84.14, 75.42,
	72.32, 73.91, 72.65, 78.27, 83.8, 85.5, 85.1, 83.6, 83.1, 82.6, 82.5, 83.2, 84.3, 83.4, 83, 83.1,
	83.5, 84.1, 84.2, 84.9, 86.8, 91.2, 92.9, 93.6, 95.7, 98.8, 100.8, 99.9
];
const FIRST = 1804;

const TABLE = read(
	'Federal Statistical Office, Historical Statistics of Switzerland, table T 5.1.1, Grosshandels- und Konsumentenpreisindizes 1804–2003 (hs-d-05.02.01)',
	'https://www.bfs.admin.ch/bfs/en/home/services/historical-data/tables.assetdetail.222119.html',
	'1914-1921 retrospektive amtliche Statistik (LIK)'
);

const NOTE = `Consumer prices from the Historical Statistics of Switzerland (Föllmi's index before 1914, on 1914 = 100), joined to the later series at 1914. Clio Infra's Swiss rates, used before, rise 1.78-fold over 1870–1913 where this index is flat (R-102). ${citeText(TABLE)}`;

/** Index on 1914 = 100, to be joined to the economy's 1914 level. */
export const CH_PRICES_BEFORE_1914: { year: Year; index: number; tier: Tier; note: string }[] =
	KPI_1914.map((index, i) => ({ year: FIRST + i, index, tier: 'B', note: NOTE }));

export const CH_PRICE_CITES = [{ label: 'Swiss prices before 1914', cite: TABLE }];
