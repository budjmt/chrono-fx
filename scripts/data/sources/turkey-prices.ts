/**
 * Turkey's prices, 1915–1938 (R-151): Clio Infra's yearly rates, put back in their years.
 *
 * Clio Infra gives as 1915 the mean of the rates of 1915 and 1916, and every later rate, to 1963, one year
 * too early. Up to 1914 its years are right. Three things show it:
 * - Pamuk's chart of yearly inflation, 1820–2005, a drawing whose points can be measured to about 0.1 point,
 *   has Clio's rates one year later: within 0.04 points for 1917–1939, and 0.08 to 1964.
 * - The League of Nations' cost of living in Istanbul (January–June 1914 = 100) is 1,381, 1,272, 1,203, 1,172,
 *   1,047 and 1,031 in 1929–34. Clio's rates moved a year give the same six figures from the first.
 * - Clio's rates are ratios of an index with 1918 as 100: 6.53 in 1914, 7.85 in 1915, 13.92 in 1916 and 41.7 in 1917
 *   (derived). The mean of 7.85/6.53 and 13.92/7.85 is its 48.7696179319% for "1915".
 * So 1929 is 13.8 times 1914, as the League has it, where the rates as dated made it 8.2.
 */
import { book, citeText, read } from '../cite.js';

/** Pamuk's index, 1918 = 100, worked out from Clio Infra's rates and checked on his chart. */
export const TR_WAR_INDEX = { 1914: 6.53, 1915: 7.85, 1916: 13.92 } as const;

/** Clio's last rate that is a year early: its 1963 is Pamuk's 1964. */
const CLIO_EARLY_TO = 1963;

const CHART = read(
	'Pamuk, Ş. Türkiye’de Yıllık Enflasyon Oranı, 1820-2005 (yearly inflation in Turkey, a chart), p. 2, on the author’s page at Boğaziçi University, archived by the Internet Archive',
	'https://web.archive.org/web/20240513213951/https://ata.bogazici.edu.tr/sites/ata.boun.edu.tr/files/faculty/sevket.pamuk/database/annual_inflation_1820-2005.pdf',
	'1, 3 ve 5 yıllık ortalamalar, yüzde olarak'
);
const LEAGUE = book('lon-yearbook-1934-35', 232, '1,381 1,272 1,203 1,172 1,047 1,031');
export const TR_PRICE_CITES = [CHART, LEAGUE].map((cite, i) => ({
	label: `CPI TR 1915–1938 ${i}`,
	cite
}));

/** The years whose prices rest on a moved rate, before the BIS index starts in 1938. */
export const TR_MOVED: [number, number] = [1915, 1937];
export const TR_NOTE = `Prices in Istanbul: Clio Infra’s yearly rates, moved one year later. It dates them a year too early from 1916 on, and its 1915 is the average of 1915 and 1916. Pamuk’s chart and the League of Nations’ index for Istanbul show the right years. ${citeText(LEAGUE)}`;

/** Clio Infra's Turkish rates (% a year), each in its own year. */
export function redatedTurkey(clio: Map<number, number>): Map<number, number> {
	const { 1914: a, 1915: b, 1916: c } = TR_WAR_INDEX;
	const [first, second] = [100 * (b / a - 1), 100 * (c / b - 1)];
	// Fail if Clio Infra ever corrects its file: these rates would then be moved twice.
	if (Math.abs(clio.get(1915)! - (first + second) / 2) > 1e-3)
		throw new Error('Clio Infra: Turkey’s 1915 is no longer the mean of two years (R-151)');
	const out = new Map([...clio].filter(([y]) => y <= 1914));
	out.set(1915, first);
	out.set(1916, second);
	for (let y = 1916; y <= CLIO_EARLY_TO; y++) {
		const r = clio.get(y);
		if (r !== undefined) out.set(y + 1, r);
	}
	return out;
}
