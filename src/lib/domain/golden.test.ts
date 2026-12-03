/**
 * Golden tests against the real built datasets (README N3): reference values from official
 * calculators, fixed legal ratios and well-documented historical parities, for both methods.
 * Rebuild the data with `pnpm data` if these fail after a source update.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { convert } from './convert.js';
import { Lineage } from './lineage.js';
import type { Catalog, ConversionMethod, History, RateSnapshot } from './types.js';

const read = <T>(p: string) =>
	JSON.parse(readFileSync(resolve('static/data/core', p), 'utf8')) as T;
const catalog = read<Catalog>('catalog.json');
const history = read<History>('history.json');
const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
const lineage = new Lineage(history.lineage, (id) => byId.get(id));
// Only pinned years are used below, so current rates don't matter.
const snapshot: RateSnapshot = {
	date: '2026-11-29',
	generatedAt: '',
	base: 'USD',
	rates: {},
	sources: []
};
const ctx = { snapshot, history, lineage };

const run = (
	amount: number,
	from: string,
	y1: number,
	to: string,
	y2: number,
	method: ConversionMethod = 'itc'
) =>
	convert(
		{
			amount,
			from: { currency: from, pin: { year: y1 } },
			to: { currency: to, pin: { year: y2 } },
			method
		},
		ctx
	);

const amount = (r: ReturnType<typeof run>) => {
	if (!r.ok) throw new Error(`conversion failed: ${JSON.stringify(r)}`);
	return r.amount;
};

/** Relative closeness. */
const near = (actual: number, expected: number, tolerance: number) =>
	expect(Math.abs(actual / expected - 1)).toBeLessThan(tolerance);

describe('golden: inflation calculators', () => {
	it('US CPI-U 1970 → 2020 (BLS: 38.8 → 258.811)', () => {
		near(amount(run(100, 'USD', 1970, 'USD', 2020)), (100 * 258.811) / 38.8, 0.01);
	});

	it('US CPI-U 1913 → 2020 (BLS: 9.9 → 258.811)', () => {
		near(amount(run(100, 'USD', 1913, 'USD', 2020)), (100 * 258.811) / 9.9, 0.02);
	});
});

describe('golden: coverage', () => {
	it('US prices reach back to the first dollar (1792), rated C before 1913', () => {
		const r = run(100, 'USD', 1792, 'USD', 1900);
		expect(r.ok).toBe(true);
		expect(r.ok && r.tier).toBe('C');
	});

	it('1948–49 use the Federal Reserve table (Banking and Monetary Statistics, 15.24)', () => {
		near(amount(run(1, 'USD', 1948, 'ITL', 1948)), 100 / 0.174, 0.001); // p. 1040
		near(amount(run(1, 'CHF', 1949, 'USD', 1949)), 0.233136, 0.001); // p. 1046
		near(amount(run(1, 'X-AUP', 1949, 'USD', 1949)), 2.938003, 0.001); // p. 1035
	});

	it('1948–49 fill from IMF par values, weighting the 1949 devaluation by days', () => {
		near(amount(run(100, 'X-EAS', 1948, 'USD', 1948)), 20.15, 0.001); // 20.15 cents per shilling
		// Sterling-area pars changed on Sept. 18, 1949: 260 days at 403 cents, 105 at 280. US cents
		// per unit are averaged, then inverted, as in the Federal Reserve's annual averages.
		const perUsd = 100 / (403 * (260 / 365) + 280 * (105 / 365));
		near(amount(run(1, 'USD', 1949, 'X-JMP', 1949)), perUsd, 0.001);
		const r = run(1, 'LBP', 1949, 'USD', 1949);
		expect(r.ok && r.tier).toBe('C'); // multiple rates: the par may have been nominal
	});

	it('Central African currencies follow their pegs after unit fixes', () => {
		near(amount(run(1, 'X-RNP', 1960, 'GBP', 1960)), 1, 0.01); // at par with sterling
		near(amount(run(1, 'X-RHP', 1966, 'GBP', 1966)), 1, 0.01);
		near(amount(run(1, 'X-ZMP', 1966, 'GBP', 1966)), 1, 0.01); // Zambian pound at par
		// Sterling fell in 1967 but the kwacha kept its dollar peg: £1 = 1.714 kwacha by 1970.
		near(amount(run(1, 'ZMK', 1970, 'GBP', 1970)), 0.4167 / 0.7143, 0.01);
		near(amount(run(1, 'TTD', 1970, 'XCD', 1970)), 1, 0.01);
	});

	it('Zimbabwe is deferred from 1980 but Rhodesia is not', () => {
		expect(run(1, 'RHD', 1975, 'USD', 1975).ok).toBe(true);
		expect(run(1, 'ZWD', 1990, 'USD', 1990)).toMatchObject({ ok: false, reason: 'deferred' });
	});

	it('mid-century currencies follow their pegs (IMF, units of the time)', () => {
		near(amount(run(1, 'X-EAS', 1955, 'GBP', 1955)), 1 / 20, 0.01); // 20 shillings to the pound
		near(amount(run(1, 'X-BWID', 1955, 'GBP', 1955)), 1 / 4.8, 0.01); // BWI$4.80 per pound
		near(amount(run(175, 'XOF', 1955, 'USD', 1955)), 1, 0.01); // 1 CFA franc = 2 old French francs
	});

	it('the 1950s use Clio values with their IFS restatement undone (£A 1 ≈ $2.24 in 1952)', () => {
		near(amount(run(1, 'X-AUP', 1952, 'USD', 1952)), 2.24, 0.01);
	});
});

describe('golden: fixed legal ratios', () => {
	it('euro conversion rates apply exactly, under both methods', () => {
		for (const method of ['itc', 'cti'] as const) {
			expect(amount(run(100, 'DEM', 1990, 'EUR', 1990, method))).toBeCloseTo(100 / 1.95583, 8);
			expect(amount(run(1000, 'FRF', 2000, 'EUR', 2000, method))).toBeCloseTo(1000 / 6.55957, 8);
		}
	});

	it('legacy currencies convert into each other through the euro', () => {
		// 1 DEM = 6.55957 / 1.95583 FRF
		expect(amount(run(1, 'DEM', 2000, 'FRF', 2000))).toBeCloseTo(6.55957 / 1.95583, 8);
	});
});

describe('golden: historical exchange rates', () => {
	it('sterling at the gold-standard parity in 1913 (≈ $4.866)', () => {
		near(amount(run(1, 'GBP', 1913, 'USD', 1913)), 4.8665, 0.005);
	});

	it('the yen at the Bretton Woods parity in 1970 (¥360)', () => {
		expect(amount(run(1, 'USD', 1970, 'JPY', 1970))).toBeCloseTo(360, 6);
	});

	it('the Deutsche Mark in 1990 (Bundesbank annual average 1.6157)', () => {
		near(amount(run(1, 'USD', 1990, 'DEM', 1990)), 1.6157, 0.001);
	});

	it('the ECU in 1990 (Eurostat: 1.2734 USD)', () => {
		near(amount(run(1, 'XEU', 1990, 'USD', 1990)), 1.2734, 0.001);
	});

	it('the old French franc in 1938 (Federal Reserve: 2.878 US cents)', () => {
		near(amount(run(1, 'USD', 1938, 'X-FRF-1795', 1938)), 1 / 0.02878, 0.015);
	});
});

describe('golden: cross-era paths', () => {
	it('Argentina 1970 → 2020 follows three redenominations', () => {
		const r = run(100, 'ARL', 1970, 'ARS', 2020);
		expect(
			r.ok &&
				r.steps
					.filter((s) => s.operation === 'redenominate')
					.map((s) => s.operation === 'redenominate' && s.to)
		).toEqual(['ARP', 'ARA', 'ARS']);
	});

	it('a 1930 Reichsmark reaches today’s euro via the Deutsche Mark', () => {
		const r = run(100, 'X-RM', 1930, 'EUR', 2020);
		expect(r.ok).toBe(true);
		const units = r.ok
			? r.steps
					.filter((s) => s.operation === 'redenominate')
					.map((s) => s.operation === 'redenominate' && `${s.from}→${s.to}`)
			: [];
		expect(units).toEqual(['X-RM→DEM', 'DEM→EUR']);
		expect(r.ok && r.tier).toBe('C'); // several ratios applied in 1948
	});

	it('the euro before 1999 resolves to the ECU, with the synthetic index rated C', () => {
		const r = run(100, 'EUR', 1985, 'EUR', 2020);
		expect(r.ok && r.steps[0]).toMatchObject({ operation: 'redenominate', from: 'EUR', to: 'XEU' });
		expect(r.ok && r.tier).toBe('C');
	});

	it('both methods agree whenever both sides share a year', () => {
		const pairs: [string, string, number][] = [
			['GBP', 'USD', 1950],
			['JPY', 'DEM', 1975],
			['ITL', 'FRF', 1990],
			['TRL', 'USD', 2000],
			['INR', 'CNY', 2010]
		];
		for (const [a, b, y] of pairs) {
			const itc = amount(run(100, a, y, b, y, 'itc'));
			const cti = amount(run(100, a, y, b, y, 'cti'));
			expect(itc).toBeCloseTo(cti, 6);
		}
	});
});

describe('golden: D-grade data improved (2026-11-30)', () => {
	it('the 1991 córdoba oro ratio is cited to the Library of Congress study, tier B', () => {
		const l = history.lineage.find((x) => x.from === 'NIC' && x.to === 'NIO')!;
		expect(l.ratio).toBe(5_000_000);
		expect(l.tier).toBe('B');
		expect(l.source).toBe('loc-nicaragua');
		expect(history.lineage.filter((x) => x.tier === 'D')).toEqual([]);
	});

	it('WEO fills price-index gaps, chained so neither side jumps', () => {
		const src = (e: string, y: number) => {
			const s = history.cpi[e]!;
			const seg = s.segments.find((g) => g[0] <= y && y <= g[1])!;
			return history.sources[seg[2]]!.id;
		};
		expect(src('BB', 2020)).toBe('imf-weo');
		expect(src('SR', 2018)).toBe('imf-weo');
		expect(src('DJ', 1995)).toBe('imf-weo');
		// Lesotho's World Bank index changes base between 1996 and 1999 (it resumes 37% lower);
		// the WEO bridges 1997–98 (8.4% and 8.2%), so no break is needed.
		const ls = history.cpi.LS!;
		const lsAt = (y: number) => ls.values[y - ls.start]!;
		expect(ls.breaks).toBeUndefined();
		expect(lsAt(1997) / lsAt(1996)).toBeCloseTo(22.1 / 20.39, 2);
		expect(lsAt(1999) / lsAt(1996)).toBeCloseTo(25.78 / 20.39, 2);
		const bb = history.cpi.BB!;
		const v = (y: number) => bb.values[y - bb.start]!;
		// Printed UN yearbooks fill the last gaps, chained without jumps.
		expect(src('IQ', 1985)).toBe('escwa-sa-1989');
		expect(src('BN', 1979)).toBe('un-syb-1981');
		expect(src('AW', 1982)).toBe('un-syb-1985');
		const iq = history.cpi.IQ!;
		const q = (y: number) => iq.values[y - iq.start]!;
		// ESCWA table VIII-5: 1980 = 100, 1987 = 197.8.
		expect(q(1987) / q(1980)).toBeCloseTo(1.978, 3);
		// Barbados inflation 2019→2022 stays plausible year by year (WEO: 0.6%, 1.5%, 4.4%).
		for (const y of [2020, 2021, 2022]) expect(Math.abs(v(y) / v(y - 1) - 1)).toBeLessThan(0.06);
	});
});

describe('golden: series breaks', () => {
	it('never bridges the World Bank’s base changes in Iraq and Djibouti', () => {
		expect(history.cpi.IQ!.breaks).toEqual([1990]);
		expect(history.cpi.DJ!.breaks).toEqual([1989]);
		expect(run(1000, 'IQD', 1985, 'IQD', 2020).ok).toBe(false);
		expect(run(1000, 'DJF', 1985, 'DJF', 2020).ok).toBe(false);
		// Djibouti 1989 on comes from the IMF's expatriate index, rated C (a proxy).
		const dj = history.cpi.DJ!;
		const seg = dj.segments.find((g) => g[0] <= 1989 && 1989 <= g[1])!;
		expect(history.sources[seg[2]]!.id).toBe('imf-cr-96-44');
		expect(seg[3]).toBe('C');
		// IMF CR 96/44, table 15: 1989 = 100, 1994 = 130.8.
		const d = (y: number) => dj.values[y - dj.start]!;
		expect(d(1994) / d(1989)).toBeCloseTo(1.308, 2);
		// Within one side of a break, conversions work: Iraq 1980 → 1987 (ESCWA: 100 → 197.8).
		near(amount(run(100, 'IQD', 1980, 'IQD', 1987)), 197.8, 0.001);
	});
});

describe('golden: data backlog (2026-11-30)', () => {
	const at = (s: { start: number; values: (number | null)[] }, y: number) => s.values[y - s.start];
	const tierAt = (s: { segments: [number, number, number, string, ...unknown[]][] }, y: number) =>
		s.segments.find((g) => g[0] <= y && y <= g[1])?.[3];

	it('restores Iraq’s and Liberia’s official rates from the sources’ later unit', () => {
		const iq = history.fx.IQD!;
		// CIA World Factbook 1990: 0.3109 dinars per dollar, fixed since 1982 (5% below US$3.3862).
		expect(at(iq, 1985)).toBeCloseTo(0.3109, 4);
		expect(1 / at(iq, 1978)!).toBeCloseTo(3.3862, 3);
		// 1985 is the official rate while the black market ran far above it (Reinhart and Rogoff).
		expect(tierAt(iq, 1985)).toBe('C');
		expect(tierAt(iq, 1990)).toBe('C'); // black market five to six times the official rate
		expect(at(iq, 1971) ?? null).toBeNull();
		// Under sanctions the official rate was nominal: market rates from the Penn World Table.
		expect(at(iq, 1995)).toBe(1674);
		expect(at(iq, 2002)).toBe(1957);
		expect(tierAt(iq, 1998)).toBe('C');
		const lr = history.fx.LRD!;
		expect(at(lr, 1985)).toBe(1);
		expect(tierAt(lr, 1990)).toBe('C');
		expect(at(lr, 1993) ?? null).toBeNull();
		// 1995–97 are market rates (Factbook: L$50 per dollar in October 1995).
		expect(at(lr, 1996)!).toBeGreaterThan(40);
	});

	it('gives older codes of renamed currencies their own era’s symbol, not the current one', () => {
		// Quoted from the shared Wikipedia articles (CITED_SYMBOLS); ₺ dates from 2012, ₼ from 2013.
		expect(byId.get('TRL')!.symbol).toBe('TL');
		expect(byId.get('TRY')!.symbol).toBe('₺');
		expect(byId.get('AZM')!.symbol).toBe('m');
		expect(byId.get('AFA')!.symbol).toBe('Af');
		expect(byId.get('GHC')!.symbol).toBe('₵');
	});

	it('rates official rates C where the parallel premium exceeded 10% (1946–98)', () => {
		// Postwar sterling and the Deutsche Mark, India's controlled rupee: premium over 10% and a
		// dual market flagged by Ilzetzki, Reinhart and Rogoff.
		expect(tierAt(history.fx.GBP!, 1951)).toBe('C');
		expect(tierAt(history.fx.DEM!, 1951)).toBe('C');
		expect(tierAt(history.fx.INR!, 1975)).toBe('C');
		// Argentina's convertibility peso: a premium in the data but no dual market, so not C.
		expect(tierAt(history.fx.ARS!, 1992)).not.toBe('C');
		// Liberia 1996 is already a market rate (not the official 1.00), so no premium note.
		expect(tierAt(history.fx.LRD!, 1996)).not.toBe('C');
		// After the premium data ends (1998) and outside quoted control periods: unchanged.
		expect(tierAt(history.fx.GBP!, 1960)).toBe('A');
	});

	it('takes the Reichsmark’s 1924 and 1941 rates from the Federal Reserve’s 1943 table', () => {
		const rm = history.fx['X-RM']!;
		// Table 173, p. 671: 23.0 cents per trillion paper marks to Oct. 28, 23.8008 after.
		expect(at(rm, 1924)).toBeCloseTo(4.3215, 3);
		expect(at(rm, 1941)).toBeCloseTo(100 / 39.9676, 4);
		expect(tierAt(rm, 1941)).toBe('B');
		// Clio Infra's 1925–40 survive its two bad years being excluded.
		expect(at(rm, 1930)).toBeCloseTo(4.19, 2);
	});

	it('gives the 1979 kip in new kip and the 1948–49 Israeli pound at the sterling peg', () => {
		expect(at(history.fx.LAK!, 1979)).toBeCloseTo(3.675, 3);
		const ilp = history.fx.ILP!;
		expect(at(ilp, 1948)).toBe(at(history.fx.GBP!, 1948));
		expect(tierAt(ilp, 1949)).toBe('B');
	});

	it('replaces Greece 1955–57 and Korea 1952–59 with UN Statistical Yearbook 1961 figures', () => {
		const gr = history.cpi.GR!;
		expect(at(gr, 1956)! / at(gr, 1955)!).toBeCloseTo(126 / 122, 3);
		expect(tierAt(gr, 1956)).toBe('B');
		const kr = history.cpi.KR!;
		expect(at(kr, 1958)! / at(kr, 1957)!).toBeCloseTo(339 / 350, 3);
		expect(at(kr, 1960)! / at(kr, 1959)!).toBeCloseTo(382 / 353, 3);
		expect(tierAt(kr, 1955)).toBe('B');
	});

	it('fills Italy 1929 and Colombia 1938–43 from League of Nations yearbooks', () => {
		const it = history.cpi.IT!;
		// Milan: 530, 545, 530 (1928–30); chained with a 1% drift spread over the gap.
		expect(at(it, 1929)! / at(it, 1928)!).toBeCloseTo(1.023, 2);
		expect(tierAt(it, 1929)).toBe('B');
		const co = history.cpi.CO!;
		// Bogotá: 114.6 → 113.1 in 1941, where Clio Infra is blank.
		expect(at(co, 1941)! / at(co, 1940)!).toBeCloseTo(113.1 / 114.6, 2);
		expect(tierAt(co, 1941)).toBe('B');
	});

	it('re-sources Egypt 1921–38 and Colombia 1924–31 from League of Nations yearbooks', () => {
		const eg = history.cpi.EG!;
		// Cairo, 1914 = 100: 237 in 1920, 148 in 1930 (Clio Infra had 236 and 86).
		expect(at(eg, 1930)! / at(eg, 1914)!).toBeCloseTo(1.48, 1);
		expect(at(eg, 1920)! / at(eg, 1914)!).toBeCloseTo(2.36, 2);
		// 1931 is 91.4 on 1929 = 100 (138 on 1914 = 100), not the 1931/32 yearbook's misprinted 121.
		expect(at(eg, 1931)! / at(eg, 1929)!).toBeCloseTo(0.914, 3);
		// Clio Infra's 1939–44 changes are kept: 1944/1939 ≈ 231/87 within 3%.
		expect(at(eg, 1944)! / at(eg, 1939)! / (231 / 87)).toBeCloseTo(1, 1);
		expect(tierAt(eg, 1925)).toBe('B');
		const co = history.cpi.CO!;
		// 16 towns, 1923 = 100: 76 in 1931 (Clio Infra had 103).
		expect(at(co, 1931)! / at(co, 1923)!).toBeCloseTo(0.76, 3);
		expect(tierAt(co, 1931)).toBe('B');
	});

	it('gives Rhodesia prices before 1980 from the Southern Rhodesia index', () => {
		const zw = history.cpi.ZW!;
		// 6 towns, 1929 = 100: 89.8 in 1938, 111 in 1944.
		expect(at(zw, 1938)! / at(zw, 1929)!).toBeCloseTo(0.898, 3);
		expect(at(zw, 1944)! / at(zw, 1929)!).toBeCloseTo(1.11, 3);
		// Clio Infra's 1972–79 rise is within 3% of the UN Statistical Yearbook 1981's (195/106).
		near(at(zw, 1979)! / at(zw, 1972)!, 195 / 106, 0.03);
		// A 1950 Southern Rhodesian pound reaches 1975 Rhodesian dollars (£1 = $2 in 1970).
		const r = run(1, 'X-SRP', 1950, 'RHD', 1975);
		expect(r.ok).toBe(true);
		near(amount(r), 2 * (at(zw, 1975)! / at(zw, 1950)!), 1e-6);
		// The Zimbabwe dollar's hyperinflation is still deferred.
		expect(at(zw, 1980)).toBeUndefined();
	});

	it('adds the pengő with a Budapest index that stops at the 1946 break', () => {
		const hu = history.cpi.HU!;
		expect(hu.breaks).toContain(1946);
		expect(at(hu, 1938)! / at(hu, 1929)!).toBeCloseTo(0.878, 3);
		expect(at(hu, 1929)! / at(hu, 1925)!).toBeCloseTo(117 / 109, 3);
		expect(run(100, 'X-HUP', 1930, 'X-HUP', 1940).ok).toBe(true);
		expect(run(100, 'X-HUP', 1930, 'USD', 1930).ok).toBe(true);
		// Across the hyperinflation: unavailable rather than a 29-zero guess.
		expect(run(100, 'X-HUP', 1938, 'HUF', 1950).ok).toBe(false);
	});

	it('cites the EUA→ECU changeover to the regulations defining both baskets', () => {
		const l = history.lineage.find((x) => x.from === 'X-EUA' && x.to === 'XEU')!;
		expect(l.ratio).toBe(1);
		expect(l.tier).toBe('A');
		expect(l.source).toBe('eu-3180-78');
	});
});

describe('golden: data invariants', () => {
	it('every lineage link is cited, positive and between known currencies', () => {
		for (const l of history.lineage) {
			expect(l.source && l.citation, `${l.from}→${l.to}`).toBeTruthy();
			expect(l.ratio).toBeGreaterThan(0);
			expect(['A', 'B', 'C', 'D']).toContain(l.tier);
			expect(byId.has(l.from) && byId.has(l.to), `${l.from}→${l.to}`).toBe(true);
		}
	});

	it('every series value is positive and every segment points at a source', () => {
		for (const group of [history.fx, history.cpi])
			for (const [id, s] of Object.entries(group)) {
				for (const v of s.values) if (v !== null) expect(v, id).toBeGreaterThan(0);
				for (const [, , src] of s.segments) expect(history.sources[src], id).toBeDefined();
			}
	});
});
