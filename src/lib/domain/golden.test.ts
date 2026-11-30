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
		// Lesotho's World Bank index changes base between 1996 and 1999 (it resumes 37% lower), so
		// the years bridging it are dropped and 1999 is a break no price ratio may span.
		expect(history.cpi.LS!.breaks).toContain(1999);
		expect(history.cpi.LS!.values[1997 - history.cpi.LS!.start]).toBeNull();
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
