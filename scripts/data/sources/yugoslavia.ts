/**
 * Exchange rates for Yugoslavia, which the World Bank, BIS and Clio Infra lack for 1946–1990 (the
 * IMF extract, 1950–1962, has only the registered par: FX_EXCLUDE). Hand-transcribed; prices are in
 * un-yearbooks.ts (OECD, and Panić for 1990–91). The months of 1990–94 are in
 * hyperinflations.ts.
 *
 * 1970–1989: UN National Accounts Main Aggregates, "IMF based exchange rate" (period average) for
 * "Yugoslavia (Former)", https://unstats.un.org/unsd/amaapi/api/file/30. The file is in the 1990
 * convertible dinar, so each value is multiplied by 10,000. Its other series, the "AMA exchange
 * rate", is adjusted for prices from 1983 and isn't used. Checked 2026-12-03 against the National
 * Bank's Deutsche Mark lists (kursna-lista.com), averaged by days in force: within 2% every year
 * except 1973 (5%) and 1981 (4%).
 *
 * 1990: the same UN series (11.3176, against 7 per Deutsche Mark all year: 11.310). 1991–1993:
 * the black market's mark (sources/hyperinflations.ts); the official rate stood still for months.
 *
 * 1961–1969: the legal parity, Stojanović (2008), table 1, p. 202.
 *
 * 1955–1960: the "settlement rate" of 632, on which "most commercial transactions were based"
 * (World Bank 1961, p. 12, which converts GNP at it too), multiplied by a coefficient for each
 * good (308 to 1,896 dinars per dollar in all: World Bank 1958, report EA-84, para. 47). The 300 registered with the IMF covered "only a few minor transactions". Stojanović dates
 * 632 to 1954 without a day, after a year of far higher free rates, so it starts here in 1955.
 *
 * 1994–2000: the new dinar's official peg, averaged by days and multiplied by the Deutsche Mark's
 * average rate. Dates from the National Bank's lists (kursna-lista.com) and, for December 2000,
 * Liganda. The World Bank's 1997–2000 values are year-end rates (5.91, 10.03 and 11.66 are the
 * last lists of 1997, 1998 and 1999), so they are excluded (FX_EXCLUDE).
 */
import { citeText, read } from '../cite.js';
import { YU_RATE_NOTE, yugoslavYear } from './hyperinflations.js';
import type { Tier } from '../../../src/lib/domain/types.js';

/** Dinars of 1966 (YUD) per US dollar, period average: the file's figures × 10,000. */
const UN_AMA: Record<number, number> = {
	1970: 12.5,
	1971: 14.8914,
	1972: 17,
	1973: 16.2417,
	1974: 15.9125,
	1975: 17.3442,
	1976: 18.1776,
	1977: 18.2887,
	1978: 18.6374,
	1979: 18.9732,
	1980: 24.6387,
	1981: 34.9664,
	1982: 50.2759,
	1983: 92.8385,
	1984: 152.822,
	1985: 270.163,
	1986: 379.222,
	1987: 736.998,
	1988: 2522.59,
	1989: 28764.3
};

/** 1965: 750 until 25 July (206 days), then 1,250, averaging cents per dinar as imf-par.ts does. */
const PAR_1965 = 365 / (206 / 750 + 159 / 1250);

/** Deutsche Marks per US dollar, annual average (World Bank; from 1999, 1.95583 per euro). */
const DEM: Record<number, number> = {
	1994: 1.62279,
	1995: 1.43313,
	1996: 1.50477,
	1997: 1.73406,
	1998: 1.75967,
	1999: 1.83508,
	2000: 2.11762
};

/** The black market's premium on the new dinar in 1994 (R-015). */
export const PREMIUM_1994 = read(
	'Bogetić, Ž., Dragutinović, D., & Petrović, P. (2022). Hyperinflation and stabilization in FR Yugoslavia: 1992–1994. Panoeconomicus 69(2), p. 196',
	'https://doi.org/10.2298/PAN2202173B',
	'The black-market exchange rate premium over the 1:1 parity with the new dinar quickly increased to 20-30% above the official parity'
);

/** New dinars per Deutsche Mark: [first day, rate]. December 2000: 58.67 per euro. */
const PEG: [string, number][] = [
	['1994-01-24', 1],
	['1995-11-26', 3.3],
	['1998-04-02', 6],
	['2000-12-06', 58.67 / 1.95583],
	['2001-01-01', NaN]
];

/** The year's average peg, by days in force. */
export function averagePeg(year: number): number {
	const day = (d: string) => Date.parse(d) / 86_400_000;
	const [start, end] = [day(`${year}-01-01`), day(`${year + 1}-01-01`)];
	let sum = 0;
	let days = 0;
	for (let i = 0; i + 1 < PEG.length; i++) {
		const n = Math.min(end, day(PEG[i + 1]![0])) - Math.max(start, day(PEG[i]![0]));
		if (n <= 0) continue;
		sum += n * PEG[i]![1];
		days += n;
	}
	return sum / days;
}

export interface YugoslavRate {
	id: string;
	year: number;
	value: number;
	source: 'un-ama' | 'oenb-dinar' | 'wb-yugoslavia-1961' | 'nby-lists' | 'nielsen-2004' | 'wb-fx';
	tier: Tier;
	note: string;
}

export function yugoslavFx(): YugoslavRate[] {
	const out: YugoslavRate[] = [
		{
			id: 'YUN',
			year: 1990,
			value: 11.3176,
			source: 'un-ama',
			tier: 'B',
			note: 'The official rate, fixed at 7 dinars per Deutsche Mark all year.'
		}
	];
	// Both dinars of a year get the whole year's average, each in its own unit, as the price index
	// is the whole year's too. YUR in 1993 and X-YUG in 1994 follow from the fixed ratios.
	const whole = `${YU_RATE_NOTE} The average of the twelve months`;
	for (const [id, year, unit] of [
		['YUN', 1991, 1],
		['YUN', 1992, 10],
		['YUR', 1992, 1],
		['X-YUO', 1993, 1]
	] as const)
		out.push({
			id,
			year,
			value: yugoslavYear(year) * unit,
			source: 'nielsen-2004',
			tier: year === 1991 ? 'C' : 'D',
			note:
				year === 1991
					? `${whole}.`
					: `${whole}: most of it comes from the last of them, when the dinar was worth least.`
		});
	for (let year = 1955; year <= 1960; year++)
		out.push({
			id: 'X-YUF',
			year,
			value: 632,
			source: 'wb-yugoslavia-1961',
			tier: 'C',
			note: 'The “settlement rate” most trade was based on, adjusted good by good: in 1958 the rates paid ran from about 310 to 1,900 dinars per dollar. The official 300 applied to few transactions.'
		});
	for (let year = 1961; year <= 1965; year++)
		out.push({
			id: 'X-YUF',
			year,
			value: year === 1965 ? PAR_1965 : 750,
			source: 'oenb-dinar',
			tier: 'C',
			note: `The official parity: 750 dinars per dollar from 1 January 1961${year === 1965 ? ', and 1,250 from 26 July 1965 (weighted by days in force)' : ''}. Trade was taxed and subsidised, so the rates exporters and importers really got differed from it.`
		});
	for (let year = 1966; year <= 1969; year++)
		out.push({
			id: 'YUD',
			year,
			value: 12.5,
			source: 'oenb-dinar',
			tier: 'B',
			note: 'The official parity: 12.50 dinars per dollar from 1 January 1966.'
		});
	for (const [y, value] of Object.entries(UN_AMA))
		out.push({
			id: 'YUD',
			year: Number(y),
			value,
			source: 'un-ama',
			tier: 'B',
			note: 'The UN gives this year in the 1990 convertible dinar; multiplied by 10,000 to return to the dinar of the time.'
		});
	for (const [y, dem] of Object.entries(DEM)) {
		const year = Number(y);
		out.push({
			id: 'YUM',
			year,
			value: averagePeg(year) * dem,
			source: 'nby-lists',
			tier: year === 2000 ? 'D' : 'C',
			note:
				year === 2000
					? 'The official rate: 6 dinars per Deutsche Mark until 5 December 2000, then about 30 (weighted by days). A fivefold devaluation shows how far the official rate had been from the market’s.'
					: `The official peg to the Deutsche Mark, weighted by days, at the mark’s average dollar rate. ${year === 1994 ? `In the second half of the year the black market’s mark cost 20–30% more. ${citeText(PREMIUM_1994)}` : 'Dinars were often worth less on the black market.'}`
		});
	}
	// The catalog has both YUM and CSD in use in 2002, and the World Bank's rate goes to CSD alone.
	out.push({
		id: 'YUM',
		year: 2002,
		value: 64.4052,
		source: 'wb-fx',
		tier: 'A',
		note: 'The World Bank’s rate for the Serbian dinar, the same currency under its later code.'
	});
	return out;
}
