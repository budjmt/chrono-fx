/**
 * Golden tests against the real built datasets (docs/spec.md N3): reference values from official
 * calculators, fixed legal ratios and well-documented historical parities, for both methods.
 * Rebuild the data with `pnpm data` if these fail after a source update.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { convert } from './convert.js';
import { seriesRange } from './history.js';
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

describe('golden: through US prices', () => {
	it('Cuban pesos of 1930 in Saudi riyals of 2020, where neither has prices for the time between', () => {
		for (const m of ['itc', 'cti'] as const)
			expect(run(1, 'CUP', 1930, 'SAR', 2020, m).ok).toBe(false);
		const r = run(100, 'CUP', 1930, 'SAR', 2020, 'ref');
		// The peso was at par with the dollar; BLS: 16.7 → 258.811; the riyal's 3.75 peg.
		near(amount(r), 100 * (258.811 / 16.7) * 3.75, 0.02);
		expect(r.ok && r.tier).toBe('C');
	});
});

describe('golden: the same quantity of one product (R-149, R-150)', () => {
	it.each([
		// BLS average prices, USD a unit: the mean of twelve months in 1980 and in 2024.
		['rice', 0.511583333, 1.03425, 20.22],
		['bread', 0.50875, 1.970416667, 38.73],
		['electricity', 0.06, 0.175666667, 29.28]
	] as const)('$10 of %s in 1980, in 2024', (measure, then, later, expected) => {
		const r = run(10, 'USD', 1980, 'USD', 2024, measure);
		expect(amount(r)).toBeCloseTo(expected, 2);
		near(amount(r), (10 * later) / then, 1e-8);
		expect(r.ok && r.tier).toBe('C');
		expect(amount(run(amount(r), 'USD', 2024, 'USD', 1980, measure))).toBeCloseTo(10, 9);
	});

	it('leaves the ordinary result as it was', () => {
		expect(amount(run(10, 'USD', 1980, 'USD', 2024))).toBeCloseTo(38.07, 2);
	});

	it.each([
		['rice', 2000],
		['rice', 2001],
		['rice', 2002],
		['rice', 2020],
		['rice', 1979],
		['bread', 2025],
		['electricity', 1978],
		['electricity', 1985]
	] as const)('has no %s price for %i, and fills none in', (measure, year) => {
		const missing = { ok: false, reason: 'no-quantity-price', measure, year };
		expect(run(10, 'USD', year, 'USD', 2024, measure)).toEqual(missing);
		expect(run(10, 'USD', 2024, 'USD', year, measure)).toEqual(missing);
	});

	it('compares dollars with dollars only, never through an exchange rate', () => {
		for (const [from, to] of [
			['EUR', 'USD'],
			['USD', 'GBP'],
			['EUR', 'EUR']
		] as const)
			expect(run(10, from, 2010, to, 2020, 'bread')).toEqual({
				ok: false,
				reason: 'no-quantity-price',
				measure: 'bread'
			});
	});

	it('takes the last complete year for now, and says which', () => {
		const r = convert(
			{
				amount: 10,
				from: { currency: 'USD', pin: { year: 1980 } },
				to: { currency: 'USD' },
				method: 'bread'
			},
			ctx
		);
		expect(amount(r)).toBeCloseTo(38.73, 2);
		expect(r.ok && r.steps).toMatchObject([{ operation: 'reprice', toYear: 2024, latest: 2024 }]);
	});

	it('gives no price for a month', () => {
		const r = convert(
			{
				amount: 10,
				from: { currency: 'USD', pin: { year: 1980, month: 6 } },
				to: { currency: 'USD', pin: { year: 2024 } },
				method: 'bread'
			},
			{ ...ctx, monthly: { version: '', generatedAt: '', sources: [], notes: [], cpi: {}, fx: {} } }
		);
		expect(r.ok).toBe(false);
	});
});

describe('golden: what "in bread" and "in rice" refuse (R-149)', () => {
	it('compares loaves of different weights by the pound', () => {
		// $4 for a two-pound loaf, then $3 for a one-pound loaf: $2 and $3 a pound, so $4 becomes $6, not $3.
		const bread = history.quantities!.find((q) => q.measure === 'bread' && q.currency === 'USD')!;
		const quantities = [{ ...bread, start: 2000, values: [4 / 2, 3 / 1] }];
		const r = convert(
			{
				amount: 4,
				from: { currency: 'USD', pin: { year: 2000 } },
				to: { currency: 'USD', pin: { year: 2001 } },
				method: 'bread'
			},
			{ ...ctx, history: { ...history, quantities } }
		);
		expect(amount(r)).toBeCloseTo(6, 9);
	});

	it('never puts wheat in the place of bread or rice', () => {
		// The World Bank prices wheat in both years; BLS has no bread or rice for 1970.
		expect(run(10, 'USD', 1970, 'USD', 2020, 'wheat').ok).toBe(true);
		for (const m of ['bread', 'rice'] as const)
			expect(run(10, 'USD', 1970, 'USD', 2024, m)).toEqual({
				ok: false,
				reason: 'no-quantity-price',
				measure: m,
				year: 1970
			});
	});

	it('keeps rice sold by volume in its own measure and money', () => {
		for (const [id, unit] of [
			['X-JPM', 'koku'],
			['X-CNL', 'shi (103.5 litres)'],
			['X-KRJ', '120 litres']
		] as const) {
			const q = history.quantities!.filter((s) => s.measure === 'rice' && s.currency === id);
			expect(q.map((s) => s.unit)).toEqual([unit]);
			// Dollars price rice by the pound; no density is on record to join the two.
			expect(run(1, id, q[0]!.start, 'USD', 2024, 'rice')).toEqual({
				ok: false,
				reason: 'no-quantity-price',
				measure: 'rice'
			});
		}
	});
});

describe('golden: bread in London, in pounds (R-149)', () => {
	it('a loaf of 4.9d in 1750 cost 5.8d in 1914 (C), and 1.8d in 1545 (D)', () => {
		const r = run(4.9 / 240, 'GBP', 1750, 'GBP', 1914, 'bread');
		expect(amount(r)).toBeCloseTo(5.8 / 240, 9);
		expect(r.ok && r.tier).toBe('C');
		expect(r.ok && r.steps).toMatchObject([{ place: 'London', unit: 'four-pound loaf' }]);
		const old = run(1.8 / 240, 'GBP', 1545, 'GBP', 1914, 'bread');
		expect(amount(old)).toBeCloseTo(5.8 / 240, 9);
		expect(old.ok && old.tier).toBe('D');
		expect(run(1, 'GBP', 1699, 'GBP', 1914, 'bread')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'GBP', 1700, 'GBP', 1914, 'bread')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('has no price outside 1545–1914, nor in dollars', () => {
		expect(run(1, 'GBP', 1544, 'GBP', 1914, 'bread').ok).toBe(false);
		expect(run(1, 'GBP', 1915, 'GBP', 1914, 'bread').ok).toBe(false);
		expect(run(1, 'GBP', 1900, 'USD', 1980, 'bread').ok).toBe(false);
	});
});

describe('golden: Osaka’s rice in silver monme (R-143)', () => {
	it('two koku of 1818 cost 104.8 monme, and 97.4 in 1819', () => {
		const r = run(104.8, 'X-JPM', 1818, 'X-JPM', 1819, 'rice');
		expect(amount(r)).toBeCloseTo(97.4, 9);
		expect(amount(run(97.4, 'X-JPM', 1819, 'X-JPM', 1818, 'rice'))).toBeCloseTo(104.8, 9);
		expect(r.ok && r.tier).toBe('C');
		expect(r.ok && r.steps).toMatchObject([{ place: 'Osaka', unit: 'koku' }]);
	});

	it('stops before 1868, never stands in for today, and joins no other money', () => {
		expect(run(1, 'X-JPM', 1867, 'X-JPM', 1701, 'rice').ok).toBe(true);
		expect(run(1, 'X-JPM', 1868, 'X-JPM', 1818, 'rice').ok).toBe(false);
		expect(run(1, 'X-JPM', 1700, 'X-JPM', 1818, 'rice').ok).toBe(false);
		expect(run(1, 'X-JPM', 1818, 'USD', 1980, 'rice').ok).toBe(false);
		expect(run(1, 'X-JPM', 1818, 'X-JPM', 1819, 'bread').ok).toBe(false);
		const now = convert(
			{
				amount: 1,
				from: { currency: 'X-JPM', pin: { year: 1818 } },
				to: { currency: 'X-JPM' },
				method: 'rice'
			},
			ctx
		);
		expect(now.ok).toBe(false);
	});
});

describe('golden: units without coins of their own (R-144 to R-147)', () => {
	const OZ = 31.1034768;
	const of = (id: string, y: number, to: string, m: 'cti' | 'itc' = 'cti') =>
		amount(run(1, id, y, to, y, m));

	it('Iceland’s homespun in silver', () => {
		// 48, 45 and 36 ells to an ounce of 27 g; 24 and 30 to a dollar of 25.28 g.
		near(of('X-ISV', 1020, 'XAG'), 27 / 48 / OZ, 1e-4);
		near(of('X-ISV', 1200, 'XAG'), 27 / 45 / OZ, 1e-4);
		near(of('X-ISV', 1281, 'XAG'), 27 / 36 / OZ, 1e-4);
		near(of('X-ISV', 1480, 'XAG'), 27 / 48 / OZ, 1e-4);
		near(of('X-ISV', 1700, 'XAG'), 25.28 / 24 / OZ, 1e-4);
		near(of('X-ISV', 1785, 'XAG'), 25.28 / 30 / OZ, 1e-4);
		expect(run(1, 'X-ISV', 1200, 'XAG', 1200, 'cti')).toMatchObject({ tier: 'C' });
		// 40 ells to an ounce in 1496–1545; then to a daler of 25.98 g in 1556–71 and 1627, and 30 in the 1640s.
		for (const y of [1496, 1545]) near(of('X-ISV', y, 'XAG'), 27 / 40 / OZ, 1e-4);
		for (const y of [1556, 1569]) near(of('X-ISV', y, 'XAG'), 25.98 / 40 / OZ, 1e-4);
		near(of('X-ISV', 1782, 'XAG'), 25.28 / 30 / OZ, 1e-4);
		expect(run(1, 'X-ISV', 1560, 'XAG', 1560, 'cti')).toMatchObject({ tier: 'C' });
		near(of('X-ISV', 1627, 'XAG'), 25.98 / 40 / OZ, 1e-4);
		near(of('X-ISV', 1643, 'XAG'), 25.98 / 30 / OZ, 1e-4);
		// Joined between: the law of 1280 to the contracts of 1474, and on.
		for (const y of [1400, 1488, 1600, 1670])
			expect(run(1, 'X-ISV', y, 'XAG', y, 'cti')).toMatchObject({ tier: 'E' });
	});

	it('the Made Beaver in sterling', () => {
		near(of('X-MBV', 1713, 'GBP'), 5.03 / 20, 1e-4);
		near(of('X-MBV', 1740, 'GBP'), 7.88 / 20, 1e-4);
		near(of('X-MBV', 1763, 'GBP'), 16.34 / 20, 1e-4);
		// The company's sales, then the North West Company's invoices. The sales'
		// 19s, 9s 5d and 22s 1d are taken as a pound's, for skins of 1¼ lb.
		near(of('X-MBV', 1784, 'GBP'), (19 * 1.25) / 20, 1e-4);
		near(of('X-MBV', 1788, 'GBP'), ((9 + 5 / 12) * 1.25) / 20, 1e-4);
		near(of('X-MBV', 1808, 'GBP'), ((22 + 1 / 12) * 1.25) / 20, 1e-4);
		near(of('X-MBV', 1792, 'GBP'), 35628.55 / 38930, 1e-4);
		near(of('X-MBV', 1802, 'GBP'), 62 / 3 / 20, 1e-4);
		// From 1837 a fixed unit of the company's accounts: 2 shillings, in the years between its witnesses too (R-174).
		for (const y of [1849, 1855, 1872, 1883]) near(of('X-MBV', y, 'GBP'), 2 / 20, 1e-4);
		near(of('X-MBV', 1803, 'GBP'), 16.8 / 20, 1e-4);
		// 1804–07: "fine" beaver in London, 21s 7d to 28s 7d, at 1808's proportion of the good grade to it, 22s 1d to 27s 1d.
		const good = ((22 + 1 / 12) * 1.25) / 20 / (27 + 1 / 12);
		near(of('X-MBV', 1804, 'GBP'), (21 + 7 / 12) * good, 1e-4);
		near(of('X-MBV', 1806, 'GBP'), (28 + 7 / 12) * good, 1e-4);
		near(of('X-MBV', 1807, 'GBP'), (27 + 11 / 12) * good, 1e-4);
		near(of('X-MBV', 1818, 'GBP'), 30 / 20, 1e-4);
		near(of('X-MBV', 1820, 'GBP'), 25 / 20, 1e-4);
		// A skin's price to 1836, and the company's unit after.
		for (const y of [1828, 1836]) near(of('X-MBV', y, 'GBP'), (37 + 10 / 12) / 20, 1e-4);
		for (const y of [1837, 1845, 1851]) near(of('X-MBV', y, 'GBP'), 2 / 20, 1e-4);
		for (const y of [1775, 1791, 1812, 1823])
			expect(run(1, 'X-MBV', y, 'GBP', y, 'cti')).toMatchObject({ tier: 'E' });
		for (const y of [1804, 1807, 1855, 1873, 1900])
			expect(run(1, 'X-MBV', y, 'GBP', y, 'cti')).toMatchObject({ tier: 'D' });
		for (const y of [1862, 1868, 1878]) near(of('X-MBV', y, 'GBP'), 2 / 20, 1e-4);
		expect(run(1, 'X-MBV', 1864, 'GBP', 1864, 'cti')).toMatchObject({ tier: 'C' });
		for (const y of [1888, 1889, 1894, 1895, 1896, 1907])
			near(of('X-MBV', y, 'GBP'), 0.5 / 4.8667, 1e-4);
		near(of('X-MBV', 1908, 'GBP'), 1 / 3 / 4.8667, 1e-4);
	});

	it('the coins of Malacca, Pasai and Aceh, by what visitors gave for them (R-175)', () => {
		const tier = (id: string, y: number, hub: string) => {
			const r = run(1, id, y, hub, y, 'cti');
			return r.ok && r.tier;
		};
		// A hundred cash for 11 réis and 4 ceitis; nine dramas to a cruzado of about 395 réis
		near(of('X-MYC', 1511, 'X-PTR'), (11 + 4 / 6) / 100, 1e-4);
		near(of('X-IDS', 1513, 'X-PTR') * 9, 395.06, 1e-4);
		// The real by the cruzado of 71¼ grãos at 23¾ carats, for 390 réis and from 1517 for 400 (R-195)
		const gold = (id: string, y: number) => of(id, y, 'XAU') * 31.1034768;
		near(gold('X-PTR', 1511) * 390, 3.5117, 1e-4);
		near(gold('X-PTR', 1516) * 390, 3.5117, 1e-4);
		near(gold('X-PTR', 1517) * 400, 3.5117, 1e-4);
		expect(tier('X-PTR', 1511, 'XAU')).toBe('B');
		near(gold('X-MYC', 1511) * 100, 0.10505, 1e-3);
		near(gold('X-IDS', 1513), 0.39526, 1e-3);
		expect(tier('X-MYC', 1511, 'XAU')).toBe('C');
		expect(tier('X-IDS', 1513, 'XAU')).toBe('C');
		near(of('X-IDM', 1599, 'X-XSD'), 9.5 / 45, 1e-4);
		near(of('X-IDM', 1602, 'X-XSD'), 1 / 6, 1e-4);
		for (const y of [1613, 1617]) near(of('X-IDM', y, 'X-XSD'), 1 / 5, 1e-4);
		near(of('X-IDM', 1688, 'X-XSD'), 1 / 4.5, 1e-4);
		near(of('X-IDM', 1783, 'X-XSD'), 1 / 4, 1e-4);
		near(of('X-IDM', 1820, 'X-XSD'), 4 / 13, 1e-4);
		expect([1599, 1613, 1688, 1783, 1820].map((y) => tier('X-IDM', y, 'X-XSD'))).toEqual([
			'D',
			'C',
			'C',
			'D',
			'D'
		]);
		// By the coins' own gold (Leyten 2004, R-200): about 0.6 g, at 19, 15 and 17 carats.
		for (const [id, y, carats] of [
			['X-IDS', 1430, 19],
			['X-IDS', 1490, 15],
			['X-IDM', 1535, 17],
			['X-IDM', 1598, 17]
		] as const) {
			near(gold(id, y), (0.6 * carats) / 24, 1e-3);
			expect(tier(id, y, 'XAU')).toBe('C');
		}
		// Estimated between the visits (R-200).
		for (const y of [1650, 1740])
			expect(run(1, 'X-IDM', y, 'X-XSD', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('Cambodia’s silver mas by the king’s order of 1636, and the tical of 1847 (R-175)', () => {
		const tier = (y: number) => {
			const r = run(1, 'X-KHM', y, 'X-XSD', y, 'cti');
			return r.ok && r.tier;
		};
		near(of('X-KHM', 1595, 'X-XSD'), 1 / 8, 1e-4);
		near(of('X-KHM', 1636, 'X-XSD'), 1 / 14, 1e-4);
		// Four sous, 3.6 pence, with the real of eight at 52
		near(of('X-KHM', 1648, 'X-XSD'), 3.6 / 52, 1e-4);
		near(of('X-KHM', 1720, 'X-XSD'), 4 / 54, 1e-4);
		expect([1595, 1636, 1648, 1720].map(tier)).toEqual(['D', 'B', 'C', 'D']);
		// Estimated between the dated rates (R-200).
		for (const y of [1610, 1690])
			expect(run(1, 'X-KHM', y, 'X-XSD', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		for (const y of [1800]) {
			expect(run(1, 'X-KHM', y, 'X-XSD', y, 'cti').ok).toBe(false);
		}
		for (const y of [1847, 1858, 1869]) near(of('X-KHT', y, 'X-THS'), 1, 1e-4);
		expect(run(1, 'X-KHT', 1858, 'X-THS', 1858, 'cti')).toMatchObject({ ok: true, tier: 'D' });
	});

	it('Makassar’s gold mas, and the cloth of Sulu (R-175)', () => {
		near(of('X-IDC', 1648, 'NLG'), 1, 1e-4);
		// Twelve French grains, 0.64 g, can't have held more gold than it passed for by much
		const grams = of('X-IDC', 1648, 'XAU') * 31.1034768;
		expect(grams).toBeGreaterThan(0.5);
		expect(grams).toBeLessThan(0.8);
		near(of('X-PHK', 1762, 'X-XSD'), 1, 1e-4);
		near(of('X-PHK', 1776, 'X-XSD'), 10 / 25, 1e-4);
		// 1648's rate, carried (R-200).
		for (const y of [1649, 1669])
			expect(run(1, 'X-IDC', y, 'NLG', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('dried cod in Newfoundland, by the quintal (R-175)', () => {
		const tier = (y: number) => {
			const r = run(1, 'X-NFC', y, 'GBP', y, 'cti');
			return r.ok && r.tier;
		};
		near(of('X-NFC', 1681, 'GBP'), 11.5 / 20, 1e-4);
		near(of('X-NFC', 1701, 'GBP'), 7.75 / 20, 1e-4);
		near(of('X-NFC', 1709, 'GBP'), 12 / 20, 1e-4);
		near(of('X-NFC', 1712, 'GBP'), 16.5 / 20, 1e-4);
		near(of('X-NFC', 1719, 'GBP'), 13 / 20, 1e-4);
		near(of('X-NFC', 1765, 'GBP'), 11.25 / 20, 1e-4);
		near(of('X-NFC', 1798, 'GBP'), 9 / 20, 1e-4);
		near(of('X-NFC', 1813, 'GBP'), 28 / 20, 1e-4);
		near(of('X-NFC', 1833, 'GBP'), 9.5 / 20, 1e-4);
		near(of('X-NFC', 1834, 'GBP'), 13 / 20, 1e-4);
		near(of('X-NFC', 1836, 'GBP'), 517457 / 860354, 1e-4);
		near(of('X-NFC', 1840, 'GBP'), 576245 / 915795, 1e-4);
		near(of('X-NFC', 1845, 'GBP'), 596990 / 1000233, 1e-4);
		near(of('X-NFC', 1849, 'GBP'), 588728 / 1175167, 1e-4);
		near(of('X-NFC', 1850, 'GBP'), 2558251 / 4.8 / 1089182, 1e-4);
		expect([1835, 1836, 1838, 1840, 1848, 1850].map(tier)).toEqual(['D', 'D', 'E', 'C', 'C', 'C']);
		near(of('X-NFC', 1864, 'GBP'), 19 / 20, 1e-4);
		near(of('X-NFC', 1865, 'GBP'), 4.23 / 4.8, 1e-4);
		near(of('X-NFC', 1901, 'GBP'), 4.19 / 4.8667, 1e-4);
		expect([1681, 1700, 1765, 1813, 1855, 1880].map(tier)).toEqual(['C', 'D', 'C', 'C', 'D', 'C']);
		expect(run(1, 'X-NFC', 1902, 'GBP', 1902, 'cti').ok).toBe(false);
	});

	it('tobacco in Virginia and Maryland, by the pound (R-142)', () => {
		const tier = (id: string, y: number, to: string) => {
			const r = run(1, id, y, to, y, 'cti');
			return r.ok && r.tier;
		};
		// Maryland: Menard's inventories to 1710, then the probate prices; nothing after 1775.
		near(of('X-MDT', 1687, 'GBP'), 0.85 / 240, 1e-4);
		near(of('X-MDT', 1732, 'GBP'), 0.74 / 240, 1e-4);
		near(of('X-MDT', 1770, 'GBP'), 2.06 / 240, 1e-4);
		expect([1670, 1687, 1770].map((y) => tier('X-MDT', y, 'GBP'))).toEqual(['D', 'C', 'C']);
		expect(run(1, 'X-MDT', 1776, 'GBP', 1776, 'cti').ok).toBe(false);
		// Virginia: the Chesapeake's prices, Maryland's, then its own in its own money.
		near(of('X-VAT', 1619, 'GBP'), 27 / 240, 1e-4);
		near(of('X-VAT', 1642, 'GBP'), 4.2 / 240, 1e-4);
		near(of('X-VAT', 1662, 'GBP'), 1.6 / 240, 1e-4);
		for (const y of [1746, 1754, 1755, 1758, 1759]) near(of('X-VAT', y, 'X-VAC'), 2 / 240, 1e-4);
		near(of('X-VAT', 1770, 'X-VAC'), 2.7 / 240, 1e-4);
		near(of('X-VAT', 1783, 'X-VAC'), (38 * 12) / 100 / 240, 1e-4);
		expect([1750, 1757, 1758, 1759, 1762, 1770].map((y) => tier('X-VAT', y, 'X-VAC'))).toEqual(
			['C', 'E', 'D', 'D', 'D', 'D'] // 1757 is joined
		);
		// Its own prices between 1711 and 1738, and in the war's paper (R-136).
		near(of('X-VAT', 1712, 'X-VAC'), 1.1 / 240, 1e-4);
		near(of('X-VAT', 1720, 'X-VAC'), 1.674 / 240, 1e-4);
		near(of('X-VAT', 1720, 'GBP'), 1.5 / 240, 1e-3);
		near(of('X-VAT', 1732, 'X-VAC'), 1.2 / 240, 1e-4);
		near(of('X-VAT', 1736, 'X-VAC'), 1.8 / 240, 1e-4);
		near(of('X-VAT', 1778, 'X-VAC'), 3.5 / 100, 1e-4);
		near(of('X-VAT', 1780, 'X-VAC'), 50 / 100, 1e-4);
		expect([1712, 1716, 1725, 1731, 1780].map((y) => tier('X-VAT', y, 'X-VAC'))).toEqual([
			'D',
			'E',
			'E',
			'D',
			'D'
		]);
		// The 2d printed for 1704 and 1729 isn't used.
		near(of('X-VAT', 1704, 'GBP'), 0.9 / 240, 1e-4);
		// 1781 lies between a price in paper and one in coin.
		for (const y of [1618, 1781, 1789])
			expect(run(1, 'X-VAT', y, 'X-VAC', y, 'cti').ok).toBe(false);
	});

	it('the koku of stipend rice at Edo, in gold ryō (R-143)', () => {
		near(of('X-JPS', 1652, 'X-JPR'), 0.63, 1e-4);
		near(of('X-JPS', 1786, 'X-JPR'), 1.43, 1e-4);
		near(of('X-JPS', 1863, 'X-JPR'), 2.23, 1e-4);
		near(of('X-JPS', 1866, 'X-JPR'), 80 / 35, 1e-4);
		expect(run(1, 'X-JPS', 1786, 'X-JPR', 1786, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-JPS', 1864, 'X-JPR', 1864, 'cti')).toMatchObject({ tier: 'E' });
		expect(run(1, 'X-JPS', 1866, 'X-JPR', 1866, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-JPS', 1651, 'X-JPR', 1651, 'cti').ok).toBe(false);
	});

	it('forty labour notes to the pound, and a quarter less in 1833', () => {
		for (const y of [1832, 1834]) near(of('X-LBN', y, 'GBP'), 1 / 40, 1e-6);
		near(of('X-LBN', 1833, 'GBP'), 4.5 / 240, 1e-4);
		expect(run(1, 'X-LBN', 1835, 'GBP', 1835, 'cti').ok).toBe(false);
	});

	it('the Łódź ghetto mark against the Reichsmark (Dobroszycki, p. 140; Trunk, pp. 123, 143)', () => {
		near(of('X-DER', 1940, 'X-PLE'), 1, 1e-4);
		near(of('X-DER', 1942, 'X-PLE'), 4, 1e-4);
		for (const [y, tier] of [
			[1940, 'D'],
			[1942, 'D']
		] as const)
			expect(run(1, 'X-PLE', y, 'X-DER', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier });
		// 1941 is blank: a forced rate and a secret market's aren't joined.
		for (const y of [1939, 1941, 1943, 1944])
			expect(run(1, 'X-PLE', y, 'X-DER', y, 'cti').ok, `${y}`).toBe(false);
	});

	it('a dollar of US coal scrip at what it sold for in cash, not its face', () => {
		// 25 cents off in 1890; 65 to 85 percent about 1908; 10 percent off in Colorado in 1912; 10 and 20 percent off in 1922; a loss of 15 to 25 percent in 1934.
		for (const [y, usd] of [
			[1890, 0.75],
			[1908, 0.75],
			[1912, 0.9],
			[1922, 0.85],
			[1934, 0.8]
		] as const) {
			near(of('X-UST', y, 'USD'), usd, 1e-4);
			expect(run(1, 'X-UST', y, 'USD', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'D' });
		}
		expect(run(1, 'X-UST', 1920, 'USD', 1920, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		for (const y of [1889, 1935]) expect(run(1, 'X-UST', y, 'USD', y, 'cti').ok).toBe(false);
	});

	it('mackerel and stamps at what they passed for between US prisoners, not the shop’s price', () => {
		// $70 for 100 pouches; three and a half stamps of 35 cents; "roughly $1.00".
		for (const [y, usd] of [
			[2004, 0.7],
			[2005, 0.7],
			[2008, 1],
			[2022, 1.225],
			[2025, 1]
		] as const)
			near(of('X-USR', y, 'USD'), usd, 1e-4);
		// $5 a book of 20; 30, 30 and 35 cents; 25 for $5.
		for (const [y, usd] of [
			[2005, 0.25],
			[2012, 0.3],
			[2020, 0.3],
			[2022, 0.35],
			[2024, 0.2]
		] as const)
			near(of('X-USP', y, 'USD'), usd, 1e-4);
		for (const [id, y, tier] of [
			['X-USR', 2022, 'D'],
			['X-USR', 2012, 'E'],
			['X-USP', 2020, 'D'],
			['X-USP', 2016, 'E']
		] as const)
			expect(run(1, id, y, 'USD', y, 'cti'), `${id} ${y}`).toMatchObject({ ok: true, tier });
		for (const id of ['X-USR', 'X-USP'])
			expect(run(1, id, 2003, 'USD', 2003, 'cti').ok).toBe(false);
	});

	it('a pack of cigarettes at what it passed for in cash in two US prisons (Davidson, p. 119; Kalinich 1980, p. 36, and 1978, p. 83)', () => {
		// $3.50 a carton; $5 for two and a half cartons, or for two.
		for (const [y, usd] of [
			[1966, 0.35],
			[1968, 0.35],
			[1976, 0.225],
			[1977, 0.225]
		] as const) {
			near(of('X-USG', y, 'USD'), usd, 1e-4);
			expect(run(1, 'X-USG', y, 'USD', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'D' });
		}
		// Two prisons' prices aren't joined.
		for (const y of [1965, 1969, 1975, 1978])
			expect(run(1, 'X-USG', y, 'USD', y, 'cti').ok, `${y}`).toBe(false);
	});

	it('cigarettes at Carandiru (Varella, p. 53) and tobacco in Portuguese prisons (Lopes 2025, p. 8)', () => {
		// "cada maço vale 50 centavos", undated: the real came in July 1994, and the book is of 1999.
		for (const y of [1995, 1999]) {
			near(of('X-BRC', y, 'BRL'), 0.5, 1e-4);
			expect(run(1, 'X-BRC', y, 'BRL', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'D' });
		}
		// "roughly €7.00–€8.50" an ounce: the middle.
		near(of('X-PTT', 2023, 'EUR'), 7.75, 1e-4);
		expect(run(1, 'X-PTT', 2023, 'EUR', 2023, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		for (const [id, y, to] of [
			['X-BRC', 1994, 'BRL'],
			['X-BRC', 2000, 'BRL'],
			['X-PTT', 2022, 'EUR'],
			['X-PTT', 2024, 'EUR']
		] as const)
			expect(run(1, id, y, to, y, 'cti').ok, `${id} ${y}`).toBe(false);
	});

	it('a pound of British truck tickets at what it sold for in cash, not its face (Hilton, p. 26)', () => {
		// 15 to 20 percent off in 1829, and about 25 in Scotland in 1869.
		for (const [y, gbp] of [
			[1829, 0.825],
			[1869, 0.75]
		] as const) {
			near(of('X-GBT', y, 'GBP'), gbp, 1e-4);
			expect(run(1, 'X-GBT', y, 'GBP', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'D' });
		}
		// Forty years and two countries part them, so they aren't joined.
		for (const y of [1828, 1830, 1850, 1868, 1870])
			expect(run(1, 'X-GBT', y, 'GBP', y, 'cti').ok, `${y}`).toBe(false);
	});

	it('a vape capsule at the prison shop’s price, a third of a box', () => {
		for (const y of [2017, 2018]) near(of('X-GBV', y, 'GBP'), 3.99 / 3, 1e-4);
		for (const y of [2024, 2025]) near(of('X-GBV', y, 'GBP'), 2.89 / 3, 1e-4);
		// 2026 is a past year once the rates are of 2027.
		const pin = { year: 2026 };
		const later = convert(
			{ amount: 1, from: { currency: 'X-GBV', pin }, to: { currency: 'GBP', pin }, method: 'cti' },
			{ ...ctx, snapshot: { ...snapshot, date: '2027-01-02' } }
		);
		near(amount(later), 2.89 / 3, 1e-4);
		expect(run(1, 'X-GBV', 2024, 'GBP', 2024, 'cti')).toMatchObject({ tier: 'D' });
		// What one bought in 2024: 1.75 litres of milk at £1.19, or half a kilo of sugar at £1.35.
		const traded = history.fx['X-GBV']!.anchors!.find((a) => a.year === 2024)!;
		near(traded.low!, 1 / (1.75 * 1.19), 1e-3);
		near(traded.high!, 2 / 1.35, 1e-3);
		expect(run(1, 'X-GBV', 2021, 'GBP', 2021, 'cti')).toMatchObject({ tier: 'E' });
		expect(run(1, 'X-GBV', 2016, 'GBP', 2016, 'cti').ok).toBe(false);
	});

	it('Ethiopia’s salt bars at Gondar, in Maria Theresa thalers', () => {
		const bars = { 1769: 8, 1814: 15, 1818: 8, 1830: 18.5, 1833: 25, 1836: 20, 1841: 32.5 };
		const later = { 1862: 30, 1874: 9.5, 1879: 10, 1881: 20, 1900: 5.5, 1929: 6 };
		for (const [y, n] of Object.entries({ ...bars, ...later }))
			near(of('X-ETS', Number(y), 'X-ATT'), 1 / n, 1e-6);
		expect(run(1, 'X-ETS', 1833, 'X-ATT', 1833, 'cti')).toMatchObject({ tier: 'C' });
		// Joined in 1830–43 and 1873–79 only.
		for (const y of [1831, 1838, 1876])
			expect(run(1, 'X-ETS', y, 'X-ATT', y, 'cti')).toMatchObject({ tier: 'E' });
		// Estimated between 1900 and 1929 (R-174).
		expect(run(1, 'X-ETS', 1915, 'X-ATT', 1915, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		// 1770's rate, carried to 1799 (R-200).
		expect(run(1, 'X-ETS', 1771, 'X-ATT', 1771, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		// Round Gondar: Almeida, 1624–33, 27.5 bars to the pataca; Poncet, 1699–1700, ten to three livres (R-200).
		near(of('X-ETS', 1630, 'X-XSD'), 1 / 27.5, 1e-2);
		near(of('X-ETS', 1700, 'X-XLT'), 0.3, 3e-2);
		for (const [y, tier] of [
			[1524, 'E'],
			[1600, 'E'],
			[1630, 'C'],
			[1650, 'E'],
			[1700, 'C'],
			[1730, 'E']
		] as const)
			expect(run(1, 'X-ETS', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier });
		// Vienna's pound in silver, by Luschin: 1203, 1302 and 1328; (R-200).
		for (const [id, y, grams, tier] of [
			['X-ATP', 1203, 245.453, 'D'],
			['X-ATP', 1302, 140.003, 'C'],
			['X-ATP', 1316, 140.003, 'C'],
			['X-ATP', 1328, 124.447, 'C'],
			// Hungary's pennies, by Hóman: Stephen I, Géza II, Béla IV, Ladislaus IV, and Charles I's order of 1323.
			['X-HUA', 1030, 0.72, 'C'],
			['X-HUA', 1100, 0.3991, 'C'],
			['X-HUA', 1160, 0.144, 'C'],
			['X-HUA', 1250, 0.4773, 'C'],
			['X-HUA', 1285, 0.4092, 'C'],
			['X-HUA', 1324, 0.8525, 'C']
		] as const) {
			near(of(id, y, 'XAG') * 31.1034768, grams, 1e-3);
			expect(run(1, id, y, 'XAG', y, 'cti'), `${id} ${y}`).toMatchObject({ ok: true, tier });
		}
		for (let y = 1194; y < 1354; y++)
			near(of('X-ATP', y + 1, 'XAG') / of('X-ATP', y, 'XAG'), 1, 0.05);
		// No step between the travellers: their rates were for different places.
		for (let y = 1528; y < 1769; y++)
			near(of('X-ETS', y + 1, 'XAG') / of('X-ETS', y, 'XAG'), 1, 0.05);
		for (const y of [1816, 1825, 1850, 1868, 1880, 1890])
			expect(run(1, 'X-ETS', y, 'X-ATT', y, 'cti').ok).toBe(false);
	});

	it('Nigeria’s manillas to the shilling', () => {
		const rates = { 1900: 9.6, 1901: 16, 1905: 16, 1912: 12, 1920: 6.5, 1925: 5.5, 1929: 12.5 };
		// Naanen's table (1993, p. 431).
		const later = { 1903: 11.6, 1931: 17, 1932: 13.5, 1933: 15, 1934: 20, 1935: 11.5, 1936: 6.5 };
		const last = { 1939: 13.5, 1941: 12, 1943: 8, 1944: 7.5, 1946: 5, 1948: 4.75, 1949: 4 };
		for (const [y, n] of Object.entries({ ...rates, ...later, ...last }))
			near(of('X-NGM', Number(y), 'GBP'), 1 / (20 * n), 1e-6);
		for (const [y, tier] of [
			[1900, 'C'],
			[1918, 'D'],
			[1934, 'C'],
			[1941, 'C'],
			[1949, 'B']
		] as const)
			expect(run(1, 'X-NGM', y, 'GBP', y, 'cti')).toMatchObject({ tier });
		for (const y of [1899, 1950]) expect(run(1, 'X-NGM', y, 'GBP', y, 'cti').ok).toBe(false);
	});

	it('Uganda’s cowries to the rupee, 1893–1905 (R-166, R-174)', () => {
		const rates = { 1893: 300, 1894: 200, 1895: 200, 1896: 800, 1897: 800, 1900: 800, 1901: 950 };
		for (const [y, n] of Object.entries({ ...rates, 1902: 1000, 1904: 1000, 1905: 1000 }))
			near(of('X-UGC', Number(y), 'INR'), 1 / n, 1e-6);
		for (const [y, tier] of [
			[1893, 'C'],
			[1896, 'D'],
			[1905, 'C']
		] as const)
			expect(run(1, 'X-UGC', y, 'INR', y, 'cti')).toMatchObject({ tier });
		// Between two rates a line joins them.
		for (const y of [1898, 1899, 1903])
			expect(run(1, 'X-UGC', y, 'INR', y, 'cti')).toMatchObject({ tier: 'E' });
		for (const y of [1850, 1892, 1906]) expect(run(1, 'X-UGC', y, 'INR', y, 'cti').ok).toBe(false);
	});

	it('guinée cloth by the piece in francs, 1824–1900 (R-166, R-174)', () => {
		const values = { 1842: 15, 1843: 1900 / 106, 1847: 2600 / 185, 1848: 13, 1849: 12.12 };
		// 1863: the 1,065 francs of Mage's account over its 60 pieces, not the 27.75 it prints for one.
		const later = { 1850: 16.5, 1851: 732109 / 52463, 1855: 13, 1863: 17.75, 1864: 22.5, 1881: 10 };
		const tariffs = { 1884: 12, 1887: 9.9, 1888: 9.9, 1891: 7, 1893: 7.5, 1895: 7.5 };
		const last = { 1896: 7.2719, 1897: 6.3804, 1898: 6.3999, 1899: 7.25, 1900: 7.25 };
		for (const [y, francs] of Object.entries({ ...values, ...later, ...tariffs, ...last })) {
			near(of('X-SNG', Number(y), 'X-FRR'), francs, 1e-5);
			expect(run(1, 'X-SNG', Number(y), 'X-FRR', Number(y), 'cti')).toMatchObject({
				tier: 'D'
			});
		}
		// Between two values a line joins them.
		near(of('X-SNG', 1824, 'X-FRR'), Math.sqrt(320), 1e-5);
		for (const y of [1824, 1835, 1841, 1854, 1870, 1885, 1894])
			expect(run(1, 'X-SNG', y, 'X-FRR', y, 'cti')).toMatchObject({ tier: 'E' });
		for (const y of [1820, 1901]) expect(run(1, 'X-SNG', y, 'X-FRR', y, 'cti').ok).toBe(false);
	});

	it('the transferable rouble at the Soviet rouble’s official rate, then the Comecon bank’s', () => {
		near(of('X-TRR', 1964, 'USD'), 1 / 0.9, 1e-4);
		for (const y of [1972, 1974, 1978, 1984]) near(of('X-TRR', y, 'SUR'), 1, 1e-6);
		expect(run(1, 'X-TRR', 1973, 'USD', 1973, 'cti')).toMatchObject({ tier: 'D' });
		// The means of the bank's month-end rates (A Study of the Soviet Economy, table III.4.5).
		const bank = {
			1985: 0.8093,
			1986: 0.7046,
			1987: 0.642,
			1988: 0.6323,
			1989: 0.6597,
			1990: 0.6295
		};
		for (const [y, rate] of Object.entries(bank))
			near(of('X-TRR', Number(y), 'USD'), 1 / rate, 2e-4);
		expect(run(1, 'X-TRR', 1988, 'USD', 1988, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-TRR', 1990, 'USD', 1990, 'cti')).toMatchObject({ tier: 'C' });
	});
});

describe('golden: Hungary’s tax pengő (R-141)', () => {
	const METHODS = ['itc', 'cti', 'ref'] as const;

	it('became the forint at 200 million to one', () => {
		const r = run(2e8, 'X-HUT', 1946, 'HUF', 1946);
		expect(amount(r)).toBeCloseTo(1, 12);
		expect(r.ok && r.tier).toBe('A');
		expect(amount(run(1, 'HUF', 1946, 'X-HUT', 1946))).toBeCloseTo(2e8, 3);
	});

	it('goes on as the forint it became', () => {
		near(
			amount(run(2e8, 'X-HUT', 1946, 'HUF', 2020, 'cti')),
			amount(run(1, 'HUF', 1946, 'HUF', 2020)),
			1e-9
		);
	});

	it('has no fixed rate to the pengő, against which it was set every day', () => {
		for (const m of METHODS) {
			expect(run(1, 'X-HUT', 1946, 'X-HUP', 1946, m).ok).toBe(false);
			expect(run(1, 'X-HUP', 1946, 'X-HUT', 1946, m).ok).toBe(false);
		}
	});

	it('has no rate for 1946 as a year', () => {
		expect(history.fx['X-HUT']).toBeUndefined();
		for (const m of METHODS) expect(run(1, 'X-HUT', 1946, 'USD', 1946, m).ok).toBe(false);
	});

	it('leaves the pengő as the forint’s own predecessor', () => {
		expect(lineage.next('HUF', 'back')?.from).toBe('X-HUP');
		expect(amount(run(4e29, 'X-HUP', 1946, 'HUF', 1946))).toBeCloseTo(1, 12);
	});
});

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
		const r = run(1, 'CRC', 1949, 'USD', 1949);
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

	it('mid-century currencies follow their pegs (IMF, units of the time)', () => {
		near(amount(run(1, 'X-EAS', 1955, 'GBP', 1955)), 1 / 20, 0.01); // 20 shillings to the pound
		near(amount(run(1, 'X-XWD', 1955, 'GBP', 1955)), 1 / 4.8, 0.01); // BWI$4.80 per pound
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
	it('Ceylon’s rupee, Gibraltar’s pound and Macau’s pataca at par before their own rates', () => {
		near(amount(run(1, 'LKR', 1880, 'INR', 1880)), 1, 0.001);
		near(amount(run(1, 'GIP', 1910, 'GBP', 1910)), 1, 0.001);
		near(amount(run(1, 'X-NIG', 1900, 'NLG', 1900)), 1, 0.001);
		near(amount(run(1, 'X-RUE', 1862, 'X-FIR', 1862)), 4, 0.001);
		near(amount(run(1, 'DKK', 1920, 'ISJ', 1920)), 1, 0.001);
		near(amount(run(1, 'X-FRR', 1850, 'X-GRR', 1850)), 1 / 0.9, 0.001);
		near(amount(run(1, 'GBP', 1850, 'X-EGQ', 1850)), 97.5, 0.001);
		near(amount(run(1, 'GBP', 1910, 'THB', 1910)), 13, 0.001);
		near(amount(run(1, 'INR', 1935, 'AFA', 1935)), 4, 0.001);
		near(amount(run(1, 'X-ESE', 1866, 'X-FRR', 1866)), 2.5, 0.001);
		near(amount(run(1, 'GBP', 1887, 'EGP', 1887)), 0.975, 0.001);
		near(amount(run(1, 'USD', 1928, 'HNL', 1928)), 2, 0.001);
		near(amount(run(1, 'AFA', 1930, 'XAG', 1930, 'cti')) * 31.1034768, 9, 1e-5);
		near(amount(run(1, 'MOP', 1925, 'HKD', 1925)), 1, 0.001);
	});

	it('Portuguese India’s rupia at par with the Mughal rupee before 1835', () => {
		near(amount(run(1, 'X-INP', 1700, 'X-INM', 1700, 'cti')), 1, 1e-9);
		expect(run(1, 'X-INP', 1700, 'X-INM', 1700, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('Nepal’s mohar by its silver to 1834, then 2.4 and 2.56 to the Indian rupee', () => {
		const g = (y: number) => amount(run(1, 'X-NPM', y, 'XAG', y, 'cti')) * 31.1034768;
		near(g(1640), 5.4 * 0.95, 1e-5);
		near(g(1700), 5.4 * 0.95, 1e-5);
		expect(run(1, 'X-NPM', 1700, 'XAG', 1700, 'cti')).toMatchObject({ tier: 'B' });
		near(g(1750), 5.275 * 0.5, 1e-5);
		near(g(1810), 5.4 * 0.768, 1e-5);
		near(amount(run(1, 'INR', 1870, 'X-NPM', 1870)), 2.4, 0.001); // Rhodes (1989)
		near(amount(run(1, 'INR', 1900, 'X-NPM', 1900)), 2.56, 0.001); // Nepal Rastra Bank (2007)
		near(amount(run(1, 'INR', 1932, 'NPR', 1932)), 1.28, 0.001);
	});

	it('Bolivia’s sol: the real to 1829, then the moneda feble (Mitre 1986)', () => {
		const g = (y: number) => amount(run(1, 'X-BOS', y, 'XAG', y, 'cti')) * 31.1034768;
		near(g(1828), 24.443 / 8, 1e-5);
		near(g(1850), ((24.443 / 8) * (8 / 12)) / (130 / 144), 1e-5);
		expect(run(1, 'X-BOS', 1850, 'XAG', 1850, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('the franc of 1795 by its 4.5 g of silver against the dollar’s 24.057 g', () => {
		const r = run(1, 'USD', 1797, 'X-FRR', 1797);
		near(amount(r), 24.057 / 4.5, 1e-4);
		expect(r).toMatchObject({ tier: 'C' });
	});

	it('Georgia 1735–1764 at sterling par (McCusker)', () => {
		// Between two of McCusker's rates, the middle of them (R-136): Virginia's are equal; New Jersey's 66.83 and 77.97 g.
		near(amount(run(1, 'X-VAC', 1700, 'XAG', 1700, 'cti')) * 31.1034768, 101.257, 1e-3);
		near(amount(run(1, 'X-NJC', 1710, 'XAG', 1710, 'cti')) * 31.1034768, 72.183, 1e-3);
		expect(run(1, 'X-VAC', 1700, 'XAG', 1700, 'cti')).toMatchObject({ tier: 'D' });
		// North Carolina's first bills: proclamation money, 40% less, the middle of £222 and £250, £250 per £100 sterling.
		for (const [y, perHundred] of [
			[1712, 400 / 3],
			[1713, 2000 / 9],
			[1718, 235.7],
			[1721, 250]
		] as const) {
			near(amount(run(1, 'X-NCC', y, 'XAG', y, 'cti')) * 31.1034768, 11135.81 / perHundred, 1e-3);
			expect(run(1, 'X-NCC', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ tier: 'D' });
		}
		near(amount(run(1, 'X-GAC', 1737, 'XAG', 1737, 'cti')) * 31.1034768, 111.3581, 1e-3);
		expect(run(1, 'X-GAC', 1737, 'XAG', 1737, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-GAC', 1750, 'XAG', 1750, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('the Danish West Indian rigsdaler at 4/5 of the Danish rigsdaler', () => {
		near(
			amount(run(1, 'GBP', 1780, 'X-VIR', 1780)) / amount(run(1, 'GBP', 1780, 'X-DKC', 1780)),
			1.25,
			1e-3
		);
		// Sømod: 100 West Indian rigsdaler were 64 specie of 25.28 g, and 64 dollars in 1849 (R-136).
		near(amount(run(1, 'X-VIR', 1836, 'XAG', 1836, 'cti')) * 31.1034768, 0.64 * 25.28, 1e-3);
		near(amount(run(1, 'USD', 1849, 'X-VIR', 1849)), 100 / 64, 1e-3);
		expect(run(1, 'X-VIR', 1836, 'USD', 1836)).toMatchObject({ tier: 'C' });
	});

	it('the smaller American currencies’ missing years (R-136)', () => {
		const onza = (27 * 0.875) / 7.32238;
		const perPound = (id: string, year: number) => amount(run(1, 'GBP', year, id, year, 'cti'));
		const silver = (id: string, year: number) =>
			amount(run(1, id, year, 'XAG', year, 'cti')) * 31.1034768;
		near(perPound('X-ARE', 1830), (8 * 17.44) / onza, 1e-3);
		near(perPound('X-ARE', 1862), (8 * 21.1) / onza, 1e-3); // Rosario, table 1
		near(perPound('X-ARE', 1881), (8 * 21.86) / onza, 1e-3);
		expect(run(1, 'GBP', 1862, 'X-ARE', 1862, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'GBP', 1852, 'X-ARE', 1852, 'cti')).toMatchObject({ tier: 'D' });
		near(perPound('X-HTA', 1826), (1.25 * 16) / onza, 1e-3); // Mackenzie: 25%
		near(perPound('X-HTA', 1837), (2.5 * 16) / onza, 1e-3);
		near(perPound('X-HTA', 1825), 16 / onza, 1e-3);
		near(perPound('X-HTA', 1839), 37 / onza, 1e-3); // Candler: the mean of 1838 and 1839
		expect(run(1, 'GBP', 1839, 'X-HTA', 1839, 'cti')).toMatchObject({ tier: 'C' });
		near(perPound('X-HTA', 1841), 46 / onza, 1e-3);
		for (const [year, perDollar, tier] of [
			[1815, 1, 'D'], // Bassett: at par under Pétion
			[1819, 1, 'C'], // Ardouin: at par with Spain's money
			[1830, 1.7678, 'D'],
			[1840, 41.255 / 16, 'D'],
			[1842, 44 / 16, 'D'], // Ardouin 40, Péan 48
			[1845, 4.2426, 'D'],
			[1851, 11.29, 'D'],
			[1861, 15.811, 'D']
		] as const) {
			near(perPound('X-HTA', year), (perDollar * 16) / onza, 1e-3);
			expect(run(1, 'GBP', year, 'X-HTA', year, 'cti'), `${year}`).toMatchObject({ tier });
		}
		// 1866 and the civil war, the mean of the months in haiti-war.ts: from 30 to the dollar to 4,000.
		for (const [year, perDollar, tier] of [
			[1866, 312.5197 / 16, 'C'], // eleven months' letters, mostly bills on Europe, in gourdes to the doubloon
			[1867, 31.5937, 'C'],
			[1868, 63.1239, 'D'],
			[1869, 1138.6806, 'D']
		] as const) {
			near(perPound('X-HTA', year), (perDollar * 16) / onza, 1e-3);
			expect(run(1, 'GBP', year, 'X-HTA', year, 'cti'), `${year}`).toMatchObject({ tier });
		}
		near(amount(run(1, 'USD', 1846, 'X-DOR', 1846, 'cti')), 3.5, 1e-3);
		near(amount(run(1, 'USD', 1847, 'X-DOR', 1847, 'cti')), 10, 1e-3);
		near(amount(run(1, 'USD', 1860, 'X-DOR', 1860, 'cti')), 182.57, 1e-3);
		expect(run(1, 'USD', 1860, 'X-DOR', 1860, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-FRR', 1857, 'X-GPF', 1857, 'cti')), 1.1125, 1e-4);
		near(perPound('BOL', 1917), 240 / 20.5, 1e-3); // Schurz, p. 248: 19 to 22 pence
		expect(run(1, 'GBP', 1917, 'BOL', 1917, 'cti')).toMatchObject({ tier: 'C' });
		near(perPound('X-DOR', 1844), 50 / onza, 1e-3);
		near(silver('X-COR', 1830), 18.11 / 8, 1e-3); // the law of 1826
		near(silver('X-CLS', 1829), 24.431, 1e-3);
		near(silver('X-PRP', 1825), (24.443 * 8) / 9, 1e-3);
		near(silver('BOL', 1863), 22.465, 1e-3); // the law of 29 June 1863
		near(amount(run(1, 'X-FRR', 1854, 'X-MQF', 1854, 'cti')), 1.055, 1e-4);
		near(amount(run(1, 'X-FRR', 1855, 'X-GPF', 1855, 'cti')), 1.07, 1e-4);
		near(amount(run(1, 'X-FRR', 1940, 'X-GPF', 1940, 'cti')), 1.0075, 1e-4);
	});

	it('Cuba’s Spanish gold peso, 1899–1914, and the states’ pounds after the war (R-136)', () => {
		const cup = (y: number) => run(1, 'USD', y, 'CUP', y, 'cti');
		near(amount(cup(1907)), 23.22 / 21.13, 1e-3); // the Cuba Review: 91 cents
		expect(cup(1907)).toMatchObject({ tier: 'C' });
		near(amount(cup(1899)), 1.0989, 1e-3);
		near(amount(cup(1914)), 1.0989, 1e-3);
		near(amount(cup(1915)), 1, 1e-6);
		const grams = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		for (const [id, year, dollar, tier] of [
			['X-NYC', 1790, 8, 'C'],
			['X-NCC', 1790, 8, 'D'],
			['X-NJC', 1785, 7.5, 'D'],
			['X-PAC', 1792, 7.5, 'C'],
			['X-DEC', 1792, 7.5, 'C'],
			['X-MDC', 1786, 7.5, 'C'],
			['X-VAC', 1793, 6, 'C'],
			['X-SCC', 1790, 14 / 3, 'D'],
			['X-GAC', 1784, 5, 'D']
		] as const) {
			near(grams(id, year), (111.3581 * 4.5) / dollar, 1e-3);
			expect(run(1, id, year, 'XAG', year, 'cti'), id).toMatchObject({ tier });
		}
	});

	it('twelve states’ paper pounds in the Revolutionary War, by their own scales (R-136)', () => {
		const grams = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		const hard = (dollar: number) => (111.3581 * 4.5) / dollar;
		for (const [id, year, dollar, paper, tier] of [
			['X-NJC', 1777, 7.5, 32 / 12, 'D'], // the act of 6 January 1781
			['X-NJC', 1779, 7.5, 260 / 12, 'C'],
			['X-PAC', 1779, 7.5, 262.5 / 12, 'C'], // Phillips (1866), p. 207
			['X-DEC', 1779, 7.5, 262 / 12, 'C'], // p. 208
			['X-MDC', 1780, 7.5, 802 / 12, 'D'],
			['X-NJC', 1781, 7.5, 2, 'D'], // the states' own new bills
			['X-MDC', 1781, 7.5, 26 / 7.5, 'D'],
			['X-VAC', 1777, 6, 31.5 / 12, 'C'], // the act of November 1781
			['X-VAC', 1781, 6, 4745 / 12, 'D'],
			['X-NCC', 1778, 8, 50.75 / 12, 'C'], // the act of 1783
			['X-NCC', 1782, 8, 800, 'D'],
			['X-NCC', 1783, 8, 1, 'D'],
			['X-SCC', 1778, 32.5, 43.445 / 12, 'C'], // the ordinance of 1783
			['X-SCC', 1780, 32.5, 230.005 / 5, 'D'],
			['X-GAC', 1779, 5, 412.134 / 12, 'C'], // the act of 1783, Georgia’s own bills
			['X-MAC', 1777, 6, 20.03 / 12, 'C'], // the state's law (Felt, p. 196)
			['X-MAC', 1780, 6, 685.92 / 12, 'C'],
			['X-NHC', 1777, 6, 19.89 / 12, 'C'], // Belknap, p. 169
			['X-NHC', 1780, 6, 642.92 / 12, 'C'],
			['X-RIC', 1777, 6, 20.03 / 12, 'D'],
			['X-RIC', 1785, 6, 1, 'C'],
			// The paper of 1786 (Potter and Rider, p. 130), by months: 9, 12, 15, 18, 20, 22 for 6s.
			['X-RIC', 1786, 6, 96 / 36, 'D'],
			['X-RIC', 1789, 6, 525 / 42, 'D'],
			['X-RIC', 1790, 6, 1, 'C'],
			['X-CTC', 1780, 6, 459.99 / 12, 'D'], // Congress's table (Bronson, p. 135)
			['X-MAC', 1776, 6, 1, 'C'],
			['X-MAC', 1781, 6, 1, 'C'],
			['X-NJC', 1776, 7.5, 1, 'D'],
			['X-GAC', 1783, 5, 1, 'D'],
			['X-SCC', 1783, 14 / 3, 1, 'D']
		] as const) {
			near(grams(id, year), hard(dollar) / paper, 1e-3);
			expect(run(1, id, year, 'XAG', year, 'cti'), id).toMatchObject({ tier });
		}
		// Where the state's scale ends, or follows only Continental money, the pound has no value.
		for (const [id, year] of [
			['X-SCC', 1782],
			['X-SCC', 1781],
			['X-GAC', 1781]
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti').ok, id).toBe(false);
	});

	it('the Halifax rating before sterling’s yearly rates begin (R-136)', () => {
		for (const [id, year, perPound] of [
			['X-NSC', 1760, 10 / 9],
			['X-NSC', 1790, 10 / 9],
			['X-PEC', 1786, 10 / 9],
			['X-BZC', 1785, 20 / 13]
		] as const) {
			near(amount(run(1, 'GBP', year, id, year, 'cti')), perPound, 2e-3);
			expect(run(1, 'GBP', year, id, year, 'cti'), id).toMatchObject({ tier: 'C' });
		}
		near(amount(run(1, 'GBP', 1800, 'X-NSC', 1800, 'cti')), 10 / 9, 1e-3);
	});

	it('the Ceylon rix-dollar under the Dutch (Codrington)', () => {
		near(amount(run(1, 'GBP', 1792, 'X-LKR', 1792)), 240 / 27.4, 1e-3);
		near(amount(run(1, 'GBP', 1796, 'X-LKR', 1796)), 240 / 22, 1e-3);
	});

	it('the Gold Coast ackie of gold dust at 4s 6d (Chalmers)', () => {
		near(amount(run(1, 'GBP', 1885, 'X-GHA', 1885)), 40 / 9, 1e-3);
		expect(run(1, 'GBP', 1885, 'X-GHA', 1885)).toMatchObject({ tier: 'B' });
		near(amount(run(1, 'GBP', 1850, 'X-GHA', 1850)), 40 / 9, 1e-3);
	});

	it('the Puerto Rican peso on New York, 1890–1895 (Kemmerer)', () => {
		near(amount(run(1, 'X-PRP', 1895, 'USD', 1895)), 0.611, 1e-3);
		expect(run(1, 'X-PRP', 1895, 'USD', 1895)).toMatchObject({ tier: 'B' });
		near(amount(run(1, 'X-PRP', 1890, 'USD', 1890)), 0.823, 1e-3);
	});

	it('the Spanish-Filipino peso on London, 1877–1903 (Foreman, Kemmerer), and by its silver before 1877 (R-104)', () => {
		near(amount(run(1, 'X-PHF', 1878, 'GBP', 1878)), 48.5 / 240, 1e-3);
		near(amount(run(1, 'X-PHF', 1887, 'GBP', 1887)), 41.75 / 240, 1e-3);
		expect(run(1, 'X-PHF', 1887, 'GBP', 1887)).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'X-PHF', 1890, 'GBP', 1890)), 41.7 / 240, 1e-3);
		near(amount(run(1, 'X-PHF', 1897, 'GBP', 1897)), 25.1 / 240, 1e-3);
		near(amount(run(1, 'X-PHF', 1903, 'GBP', 1903)), 20.6 / 240, 1e-3);
		expect(run(1, 'X-PHF', 1897, 'GBP', 1897)).toMatchObject({ tier: 'B' });
		near(amount(run(1, 'X-PHF', 1870, 'XAG', 1870, 'cti')) * 31.1034768, 27.07 * 0.903, 1e-3);
	});

	it('the French Indian rupee at par with the Indian rupee', () => {
		near(amount(run(1, 'X-INF', 1900, 'INR', 1900)), 1, 1e-4);
	});

	it('the Trinidad and Tobago dollar of 1935 at 4s 2d', () => {
		near(amount(run(1, 'GBP', 1940, 'X-TTD', 1940)), 4.8, 1e-4);
		expect(run(1, 'GBP', 1940, 'X-TTD', 1940)).toMatchObject({ tier: 'B' });
	});

	it('the Demerara guilder against sterling (Chalmers)', () => {
		near(amount(run(1, 'GBP', 1831, 'X-GYG', 1831)), 15, 1e-3);
		near(amount(run(1, 'GBP', 1833, 'X-GYG', 1833)), 18, 1e-3);
		// The years Chalmers leaves out (R-136): the colony's newspaper, Martin, and estimates between rates
		for (const [year, guilders, tier] of [
			[1810, 13.9, 'D'],
			[1812, 12.86, 'D'],
			[1813, 12.5, 'C'],
			[1814, 12.25, 'D'],
			[1815, 12, 'C'],
			[1818, 13, 'D'],
			[1823, 14, 'D'],
			[1829, 14.625, 'C'], // 14½ to 14¾; once misread as 14⅓
			[1832, 16.5, 'D'],
			[1834, 14, 'C'], // the low of 13 came with the compensation payments, from August 1835
			[1835, 13.5, 'D'],
			[1836, 13.75, 'C']
		] as const) {
			const r = run(1, 'GBP', year, 'X-GYG', year);
			near(amount(r), guilders, 1e-3);
			expect(r.ok && r.tier, String(year)).toBe(tier);
		}
		expect(run(1, 'GBP', 1831, 'X-GYG', 1831)).toMatchObject({ tier: 'C' });
	});

	it('the Madras star pagoda by its gold, 1806–1817', () => {
		near(amount(run(1, 'X-INH', 1810, 'XAU', 1810, 'cti')) * 31.1034768, 42.048 * 0.06479891, 1e-4);
		expect(run(1, 'X-INH', 1810, 'XAU', 1810, 'cti')).toMatchObject({ tier: 'B' });
	});

	it('the Cape and Ceylon rix-dollars against sterling (Chalmers)', () => {
		near(amount(run(1, 'GBP', 1808, 'X-ZAR', 1808)), 20 / 3.5, 1e-3);
		near(amount(run(1, 'GBP', 1830, 'X-ZAR', 1830)), 40 / 3, 1e-3);
		near(amount(run(1, 'GBP', 1803, 'X-LKR', 1803)), 9.375, 1e-3);
		expect(run(1, 'GBP', 1830, 'X-ZAR', 1830)).toMatchObject({ tier: 'B' });
	});

	it('the German New Guinean mark at the German mark', () => {
		near(amount(run(1, 'X-PGM', 1900, 'X-DEG', 1900)), 1, 1e-6);
		expect(run(1, 'X-PGM', 1900, 'X-DEG', 1900)).toMatchObject({ tier: 'B' });
	});

	it('the baht in 1902 at 21.75 to the pound', () => {
		near(amount(run(1, 'GBP', 1902, 'THB', 1902)), 21.75, 1e-3);
	});

	it('the Danish West Indian daler at the US dollar before 1904; the Angolan real at the Portuguese', () => {
		near(amount(run(1, 'X-VID', 1880, 'USD', 1880)), 1, 1e-4);
		expect(run(1, 'X-VID', 1880, 'USD', 1880)).toMatchObject({ tier: 'D' });
		near(amount(run(6400, 'X-AOM', 1780, 'XAU', 1780, 'cti')) * 31.1034768, 13.145, 1e-3);
	});

	it('the Afghan rupee’s last coins, 1919–1922, at 9/1.1 g of silver', () => {
		near(amount(run(1, 'X-AFR', 1920, 'XAG', 1920, 'cti')) * 31.1034768, 9 / 1.1, 1e-3);
	});

	it('the Portuguese real 1457–1687 by its gold coins, and the Kongo’s nzimbu by it (R-197)', () => {
		const at = (id: string, y: number) => run(1, id, y, 'XAU', y, 'cti');
		const grams = (id: string, y: number) => amount(at(id, y)) * 31.1034768;
		// The cruzado of 71¼ grãos at 23¾ carats; then réis to the mark of 229.5 g
		const table: [year: number, gramsPerReal: number, tier: string][] = [
			[1457, 3.5117 / 253, 'B'],
			[1460, 3.5117 / 253, 'B'],
			[1465, 3.5117 / 289.5, 'D'],
			[1473, 3.5117 / 324, 'B'],
			[1489, 3.5117 / 324, 'B'],
			[1490, 3.5117 / 380, 'B'],
			[1496, 3.5117 / 390, 'B'],
			[1538, 3.5117 / 400, 'B'],
			[1539, 3.3453 / 400, 'B'],
			[1555, (229.5 * 22.125) / 24 / 30000, 'B'],
			[1608, (229.5 * 22.125) / 24 / 30000, 'B'],
			[1622, (229.5 * 22.125) / 24 / 30000, 'C'],
			[1642, 210.375 / 56250, 'C'],
			[1651, 210.375 / 65625, 'C'],
			[1665, 210.375 / 75000, 'C'],
			[1670, 210.375 / 82500, 'C'],
			[1680, 210.375 / 85333.33, 'C'],
			// His coin of 1688 and the moidore agree: 21⅓ to the mark, at 4,800 réis
			[1688, 210.375 / 102400, 'C']
		];
		for (const [y, g, tier] of table) {
			near(grams('X-PTR', y), g, 1e-3);
			expect(at('X-PTR', y)).toMatchObject({ tier });
		}
		expect(at('X-PTR', 1456).ok).toBe(false);
		// 20,000 shells to 33⅓, 50, 5, 2½ and 2¾ cruzados of 400 réis
		for (const [y, cruzados, g] of [
			[1540, 100 / 3, 3.3453 / 400],
			[1553, 50, 3.3453 / 400],
			[1622, 5, (229.5 * 22.125) / 24 / 30000],
			[1651, 2.5, 210.375 / 65625],
			[1680, 2.75, 210.375 / 85333.33]
		] as const) {
			near(grams('X-AOZ', y) * 20_000, cruzados * 400 * g, 1e-3);
			expect(at('X-AOZ', y)).toMatchObject({ tier: 'D' });
		}
	});

	it('the Portuguese real 1688–1721 by the moidore’s gold', () => {
		near(amount(run(4800, 'X-PTR', 1700, 'XAU', 1700, 'cti')) * 31.1034768, 9.86, 1e-3);
		expect(run(1, 'X-PTR', 1700, 'XAU', 1700, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('Bermuda 1707–1737 on gold, at the Proclamation rate of 6s', () => {
		near(amount(run(1, 'GBP', 1720, 'X-BMC', 1720)), 6 / 4.5, 1e-3);
		expect(run(1, 'GBP', 1720, 'X-BMC', 1720)).toMatchObject({ tier: 'D' });
	});

	it('Barbados and Bermuda before the exchange tables, by the piece of eight (Chalmers)', () => {
		// Currency per pound sterling: the island's rating of the piece of eight over its 4s 6d.
		const r = (id: string, y: number) => amount(run(1, 'GBP', y, id, y));
		near(r('X-BBC', 1675), 5 / 4.5, 1e-4);
		near(r('X-BBC', 1660), (4 + 8 / 12) / 4.5, 1e-4);
		near(r('X-BMC', 1660), 5 / 4.5, 1e-4);
		near(r('X-BMC', 1675), (5 + 4 / 12) / 4.5, 1e-4);
		expect(run(1, 'GBP', 1675, 'X-BMC', 1675)).toMatchObject({ tier: 'C' });
		expect(run(1, 'GBP', 1695, 'X-BMC', 1695)).toMatchObject({ tier: 'D' });
	});

	it('New Jersey in 1681 and from 1686 by the Jerseys’ ratings of English coin', () => {
		const g = (y: number) => amount(run(1, 'X-NJC', y, 'XAG', y, 'cti')) * 31.1034768;
		near(g(1681), 111.3581 / 1.5, 1e-3);
		near(g(1690), 111.3581 * (5 / (7 + 1 / 12)), 1e-3);
		expect(run(1, 'X-NJC', 1686, 'XAG', 1686, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('Virginia, New York and Maryland before McCusker, by the piece of eight', () => {
		const g = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		near(g('X-VAC', 1650), (20 / 6) * 25.561, 1e-3);
		near(g('X-VAC', 1670), (20 / 5) * 25.561, 1e-3);
		near(g('X-NYC', 1675), (20 / 6) * 25.561, 1e-3);
		expect(run(1, 'X-NYC', 1675, 'XAG', 1675, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-MDC', 1680, 'XAG', 1680, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('Grenada and the Virgin Islands by the 8s 3d dollar', () => {
		near(amount(run(1, 'GBP', 1765, 'X-GDC', 1765)), 8.25 / 4.5, 1e-4);
		near(amount(run(1, 'GBP', 1820, 'X-VGC', 1820)), 132 / 64, 1e-4);
		expect(run(1, 'GBP', 1820, 'X-VGC', 1820)).toMatchObject({ tier: 'D' });
	});

	it('the Latvian ruble in 1919 at 2 papiermarks; the Greek phoenix at the drachma of 1832', () => {
		near(amount(run(1, 'X-LVU', 1919, 'X-DEP', 1919)), 2, 1e-4);
		near(amount(run(1, 'X-GRP', 1830, 'X-FRR', 1830)), 0.9, 1e-4);
		expect(run(1, 'X-GRP', 1830, 'X-FRR', 1830)).toMatchObject({ tier: 'D' });
		// A sixth of the Spanish dollar, not of the kuruş: about 2 kuruş at the changeover.
		const kurus = history.lineage.find((l) => l.from === 'X-OTK' && l.to === 'X-GRP');
		expect(kurus).toMatchObject({ tier: 'C' });
		near(kurus!.ratio, 12.2892 / 6, 1e-6);
	});

	it('Colombia’s peso of 8 reales, 1819–1846, at the silver of the small coin in use (R-136)', () => {
		const g = (y: number) => run(1, 'COP', y, 'XAG', y, 'cti');
		near(amount(g(1820)) * 31.1034768, 17.171, 1e-3);
		expect(g(1820)).toMatchObject({ tier: 'C' });
		for (const y of [1830, 1840]) {
			near(amount(g(y)) * 31.1034768, 18.106, 1e-3);
			expect(g(y)).toMatchObject({ tier: 'D' });
		}
	});

	it('Peru’s silver sol, and the paper one that fell to 26 of it (R-136)', () => {
		near(amount(run(240, 'PES', 1876, 'GBP', 1876)), 27.67 * 1.37, 1e-3);
		near(amount(run(240, 'PES', 1890, 'GBP', 1890)), 36.7, 1e-3);
		near(amount(run(240, 'X-PEB', 1885, 'GBP', 1885)), 2.01, 1e-3);
		near(amount(run(1, 'PES', 1886, 'X-PEB', 1886)), 26.13, 1e-3);
		expect(run(1, 'PES', 1881, 'GBP', 1881)).toMatchObject({ tier: 'C' });
		expect(run(1, 'PES', 1890, 'GBP', 1890)).toMatchObject({ tier: 'B' });
	});

	it('colonial units at par: Bermuda, Curaçao, British Columbia, New Guinea, the Solomons (R-136)', () => {
		near(amount(run(1, 'X-BMP', 1900, 'GBP', 1900)), 1, 1e-4);
		near(amount(run(1, 'X-CWG', 1900, 'NLG', 1900)), 1, 1e-4);
		near(amount(run(1, 'X-BCD', 1868, 'CAD', 1868)), 1, 1e-4);
		near(amount(run(1, 'X-PGP', 1950, 'X-AUP', 1950)), 1, 1e-4);
		near(amount(run(1, 'X-SBP', 1920, 'GBP', 1920)), 1, 1e-4);
		near(amount(run(1, 'X-SBP', 1950, 'X-AUP', 1950)), 1, 1e-4);
		expect(run(1, 'X-SBP', 1932, 'X-AUP', 1932)).toMatchObject({ tier: 'C' });
	});

	it('British Honduras’s dollar, and the islands’ dollar of account (R-136)', () => {
		near(amount(run(5, 'X-BZH', 1860, 'GBP', 1860)), 1, 1e-4);
		near(amount(run(1, 'X-BZH', 1890, 'X-GTP', 1890)), 1, 1e-4);
		near(amount(run(4.8, 'X-XWA', 1900, 'GBP', 1900)), 1, 1e-4);
	});

	it('index units of account: the UF, the UDI, the UI, the UP, the SDR and the URV (R-136)', () => {
		near(amount(run(1, 'CLF', 2020, 'CLP', 2020)), 28678.8, 1);
		near(amount(run(1, 'MXV', 2025, 'MXN', 2025)), 8.495, 0.01);
		near(amount(run(1, 'UYI', 2025, 'UYU', 2025)), 6.333, 0.01);
		near(amount(run(1, 'UYW', 2025, 'UYU', 2025)), 1.689, 0.01);
		near(amount(run(1, 'XDR', 2025, 'USD', 2025)), 1 / 0.740956, 0.001);
		near(amount(run(1, 'X-BRU', 1994, 'USD', 1994)), 1, 1e-4);
		near(amount(run(1, 'ECV', 1996, 'ECS', 1996)), 20001.3, 1);
		expect(run(1, 'ECV', 1996, 'ECS', 1996)).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'COU', 2025, 'COP', 2025)), 389.635, 0.01);
		near(amount(run(1, 'X-COA', 1999, 'COP', 1999)), 15577.04, 0.1);
		expect(run(1, 'CLF', 2020, 'CLP', 2020)).toMatchObject({ tier: 'A' });
	});

	it('Nicaragua’s córdoba, 1930–45, and the silver pesos before Young’s rates (R-136)', () => {
		near(amount(run(1, 'USD', 1932, 'X-NIR', 1932)), 1, 1e-4);
		near(amount(run(1, 'USD', 1937, 'X-NIR', 1937)), 1.8125, 1e-3);
		near(amount(run(1, 'USD', 1941, 'X-NIR', 1941)), 5, 1e-4);
		near(amount(run(4.7, 'X-UYN', 1880, 'GBP', 1880)), 1, 1e-4);
		for (const [id, y] of [
			['X-GTP', 1865],
			['X-SVO', 1880],
			['CRC', 1898]
		] as const)
			expect(run(1, id, y, 'USD', y).ok).toBe(true);
	});

	it('Colombia’s paper, silver and gold pesos, and Paraguay’s paper peso (R-136)', () => {
		near(amount(run(1, 'USD', 1902, 'X-COB', 1902)), 74.748, 1e-3);
		near(amount(run(1, 'USD', 1890, 'COP', 1890)), 1.474, 1e-3);
		near(amount(run(1, 'USD', 1855, 'COP', 1855)), 1.023, 1e-3);
		// Silver, not the gold par, from 1876.
		near(amount(run(1, 'USD', 1884, 'COP', 1884)), 1.145, 1e-3);
		near(amount(run(1, 'GBP', 1877, 'COP', 1877)), 5.193, 1e-3);
		near(amount(run(1, 'USD', 1916, 'COP', 1916)), 1.047, 1e-3);
		// 1864: 1.070 to the gold dollar, not to the greenback.
		near(amount(run(1, 'GBP', 1864, 'COP', 1864)), 5.207, 1e-3);
		near(amount(run(1, 'ARM', 1913, 'X-PYP', 1913)), 6.82, 1e-3);
		near(amount(run(1, 'GBP', 1873, 'X-PYP', 1873)), 5.044, 1e-3);
		near(amount(run(1, 'ARM', 1942, 'X-PYP', 1942)), 77, 1e-3);
		near(amount(run(1, 'USD', 1921, 'X-PYP', 1921)), 48.158, 1e-3);
		near(amount(run(1, 'USD', 1922, 'X-PYP', 1922)), 51.225, 1e-3);
		near(amount(run(1, 'ARM', 1920, 'X-PYP', 1920)), 10.971, 1e-3);
		near(amount(run(1, 'GBP', 1877, 'X-PYP', 1877)), 5, 1e-3);
		near(amount(run(1, 'GBP', 1860, 'X-PYP', 1860)), 7.073, 1e-3);
		near(amount(run(1, 'GBP', 1861, 'X-PYP', 1861)), 6.726, 1e-3);
		near(amount(run(1, 'GBP', 1864, 'X-PYP', 1864)), 8.407, 1e-3);
		near(amount(run(1, 'GBP', 1889, 'X-PYP', 1889)), 6.658, 1e-3);
		// Haiti's paper: St John's 25 and 40 to the pound, and 12½ to the dollar in 1863.
		near(amount(run(1, 'GBP', 1848, 'X-HTA', 1848)), 25, 1e-6);
		near(amount(run(1, 'GBP', 1863, 'X-HTA', 1863)), 61.99, 1e-3);
		near(amount(run(1, 'GBP', 1871, 'X-HTB', 1871)), 1487.7, 1e-3);
		near(amount(run(1, 'USD', 1916, 'PES', 1916)), 2.181, 1e-3);
		near(amount(run(1, 'USD', 1917, 'ECS', 1917)), 2.44, 1e-6);
		near(amount(run(1, 'GBP', 1918, 'VEB', 1918)), 20.25, 1e-6);
		near(amount(run(1, 'USD', 1915, 'VEB', 1915)), 5.3129, 1e-4); // the US consular reports
		near(amount(run(1, 'USD', 1917, 'VEB', 1917)), 5.14, 1e-6);
		expect(run(1, 'USD', 1916, 'VEB', 1916, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'GBP', 1863, 'X-HTA', 1863)).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'GBP', 1867, 'X-PYP', 1867)), 20.177, 1e-3);
		near(amount(run(1, 'GBP', 1890, 'X-PYP', 1890)), 9.301, 1e-3);
		expect(run(1, 'GBP', 1867, 'X-PYP', 1867)).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-HNP', 1875, 'USD', 1875)).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'USD', 1944, 'PYG', 1944)), 3.09, 1e-3);
		expect(run(1, 'CRC', 1917, 'USD', 1917)).toMatchObject({ tier: 'D' });
		expect(run(1, 'COP', 1850, 'GBP', 1850).ok).toBe(true);
	});

	it('Saint Pierre’s franc, British Honduras’s Jamaica currency (R-136)', () => {
		near(amount(run(1, 'X-PMF', 1920, 'X-FRR', 1920)), 1, 1e-4);
		near(amount(run(1, 'X-PMF', 1955, 'XAF', 1955)), 1, 1e-4);
		near(amount(run(5, 'X-BZC', 1840, 'GBP', 1840)), 3, 1e-4);
		expect(run(1, 'X-XSD', 1824, 'USD', 1824).ok).toBe(true);
	});

	it('Peru’s inca: 48 pence, then 10 paper soles (R-136)', () => {
		near(amount(run(5, 'X-PEI', 1880, 'GBP', 1880)), 1, 1e-4);
		near(amount(run(1, 'X-PEI', 1881, 'X-PEB', 1881)), 10, 1e-4);
		expect(run(1, 'X-PEI', 1880, 'GBP', 1880)).toMatchObject({ tier: 'C' });
	});

	it('the pesos of Venezuela, the pound of Newfoundland and the libra of Peru (R-136)', () => {
		near(amount(run(1, 'USD', 1840, 'X-VEP', 1840)), 1.25, 1e-4);
		near(amount(run(1, 'USD', 1856, 'X-VEP', 1856)), 1.34375, 1e-4);
		near(amount(run(1, 'GBP', 1867, 'X-VEP', 1867)), 6.5, 1e-4);
		// £100 sterling was £120 currency (25 Vict. c. 10), not £100.
		near(amount(run(100, 'GBP', 1860, 'X-NFP', 1860)), 120, 1e-4);
		near(amount(run(1, 'X-PEL', 1910, 'PES', 1910)), 10, 1e-4);
		near(amount(run(1, 'GBP', 1910, 'X-PEL', 1910)), 1, 1e-4);
	});

	it('the Dominican paper of 1865–70 and silver peso of 1877–1905 (R-136)', () => {
		for (const [y, rate, tier] of [
			[1866, Math.sqrt(1_250_000 / 175_000), 'D'], // between face value and 1867
			[1867, 1_250_000 / 175_000, 'C'],
			[1868, 400, 'C'], // a fall of more than tenfold, as nobody took it any longer (R-007)
			[1870, 400, 'C']
		] as const) {
			near(amount(run(1, 'MXP', y, 'X-DOT', y)), rate, 1e-4);
			expect(run(1, 'MXP', y, 'X-DOT', y), `${y}`).toMatchObject({ tier });
		}
		near(amount(run(1, 'MXP', 1890, 'X-DOS', 1890)), 1, 1e-4);
		for (const [y, rate, tier] of [
			[1897, 7.09 / 3, 'C'],
			[1898, 3, 'C'],
			[1904, 5, 'C'],
			[1905, 5, 'B']
		] as const) {
			near(amount(run(1, 'USD', y, 'X-DOS', y)), rate, 1e-4);
			expect(run(1, 'USD', y, 'X-DOS', y), `${y}`).toMatchObject({ tier });
		}
	});

	it('the first Dominican peso, falling from 3½ to 250 to the silver peso (R-136)', () => {
		for (const [y, rate, tier] of [
			[1845, 3.5, 'D'], // between 3.1 and the customs' 4
			[1849, 10, 'D'],
			[1850, 20, 'D'],
			[1852, 40, 'C'],
			[1855, 50, 'C'],
			[1856, 68.75, 'C'],
			[1858, 400 / 3, 'C'],
			[1861, 250, 'B']
		] as const) {
			near(amount(run(1, 'USD', y, 'X-DOR', y)), rate, 1e-4);
			expect(run(1, 'USD', y, 'X-DOR', y), `${y}`).toMatchObject({ tier });
		}
	});

	it('the pesos of Peru, Central America and Curaçao by their silver; Peru’s on London (R-136)', () => {
		const g = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		near(g('X-PEP', 1830), 24.433, 1e-3);
		near(g('X-PEP', 1862), 18, 1e-3);
		near(g('X-XCA', 1830), 24.095, 1e-3);
		near(g('X-XCA', 1848), 22.858, 1e-3);
		near(g('X-CWP', 1805), 16.289, 1e-3);
		near(g('X-CWP', 1820), 13.031, 1e-3);
		near(amount(run(1, 'GBP', 1840, 'X-PEP', 1840)), 240 / 46, 1e-3);
		near(amount(run(1, 'GBP', 1861, 'X-PEP', 1861)), 240 / 37, 1e-3);
		// The consuls' values in US cents, and 1840's rate carried to 1853.
		near(amount(run(1, 'X-PEP', 1854, 'USD', 1854)), 0.9, 1e-4);
		near(amount(run(1, 'X-PEP', 1856, 'USD', 1856)), 0.825, 1e-4);
		expect(run(1, 'X-PEP', 1854, 'USD', 1854)).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'GBP', 1850, 'X-PEP', 1850)), 240 / 46, 1e-3);
		expect(run(1, 'X-PEP', 1850, 'GBP', 1850)).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-PEP', 1830, 'XAG', 1830, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-XCA', 1855, 'XAG', 1855, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('the Sarawak dollar before 1898 at the Mexican dollar', () => {
		const r = run(1, 'MXP', 1880, 'X-SKD', 1880);
		near(amount(r), 1, 1e-6);
		expect(r).toMatchObject({ tier: 'C' });
	});

	it('Morocco’s mithqal of ten ounces from 1853 to 1879, in francs (R-177)', () => {
		for (const [y, units, tier] of [
			[1853, 0.38, 'D'], // 19 ounces to five francs, by tariff
			[1860, 0.495, 'C'],
			[1862, 0.5, 'C'],
			[1871, 0.65, 'B'], // 32½
			[1873, 0.7, 'C'],
			[1877, 1.1557, 'C'],
			[1879, 1.05, 'C']
		] as const) {
			const result = run(1, 'X-FRR', y, 'X-MAM', y, 'cti');
			near(amount(result), units, 2e-3);
			expect(result, String(y)).toMatchObject({ tier });
		}
		// The falus is the 240th part of it from 1853, and the 960th before.
		for (const [y, n] of [
			[1845, 960],
			[1865, 240],
			[1878, 240]
		] as const)
			near(amount(run(1, 'X-MAM', y, 'X-MAF', y, 'cti')), n, 2e-3);
	});

	it('Morocco’s copper falus, each rate in the falus of its time (R-177)', () => {
		const at = (hub: string, y: number) => run(1, hub, y, 'X-MAF', y, 'cti');
		const table: [string, number, number, string][] = [
			['X-XSD', 1780, 770.4, 'D'], // 24 to a blanquil of 3 sols 4 deniers, the dollar at 107 sols
			['X-XSD', 1800, 960, 'D'],
			['X-XSD', 1821, 1296, 'C'], // 54 blanquils of 24
			['X-FRR', 1860, 118.8, 'C'], // 24½ to 25 ounces of 24 in trade
			['X-FRR', 1862, 120, 'C'], // 20 centimes to the ounce, at Fez
			['X-FRR', 1871, 156, 'B'], // 32½ ounces, by decree
			['X-FRR', 1873, 168, 'C'], // 35 ounces of 24 to five francs
			['X-FRR', 1877, 277.4, 'C'], // 53 ounces at Fez, 63 at Marrakesh
			['X-FRR', 1879, 252, 'B'],
			['X-FRR', 1882, 480, 'C'],
			['X-MAR', 1883, 2400, 'C'],
			['X-MAR', 1893, 3360, 'C'],
			['X-MAR', 1902, 3360, 'C']
		];
		for (const [hub, y, units, tier] of table) {
			near(amount(at(hub, y)), units, 2e-3);
			expect(at(hub, y), String(y)).toMatchObject({ tier });
		}
		// By weight of silver, 12 to the penny in 1721 and 19.2 in 1789–90.
		near(amount(at('XAG', 1721)), (2880 * 31.1034768) / 111.37, 2e-3);
		near(amount(at('XAG', 1790)), (4608 * 31.1034768) / 111.37, 2e-3);
		// The falus of 1853 is the old quarte, four of the falus of 1852.
		const drop = amount(at('XAG', 1852)) / amount(at('XAG', 1853));
		expect(drop).toBeGreaterThan(3.8);
		expect(drop).toBeLessThan(4.1);
		for (let y = 1767; y <= 1902; y++) expect(at('XAG', y).ok, String(y)).toBe(true);
		// 1806–20 and 1822–36 lie on a line between two rates (R-174).
		for (const y of [1815, 1830]) expect(at('XAG', y)).toMatchObject({ tier: 'E' });
	});

	it('Costa Rica’s cacao peso, from contracts priced in cacao and in silver (R-136)', () => {
		const at = (y: number) => run(1, 'X-XSD', y, 'X-CRM', y, 'cti');
		const table: [number, number, string][] = [
			[1699, 1, 'D'],
			[1709, 1, 'D'],
			[1715, 25 / 21, 'D'],
			[1721, 1.52, 'C'],
			[1722, 1.62019, 'D'],
			[1723, 200 / 96, 'C'],
			[1725, 2, 'C'],
			[1732, 400 / 240, 'C'],
			[1735, 1.25, 'D'],
			[1750, 500 / 300, 'C'],
			[1755, 1.49995, 'C'],
			[1758, 2, 'C'],
			[1765, 703 / 450, 'C'],
			[1781, 25 / 16, 'C'],
			[1784, 1.5, 'C'],
			[1800, 1.5, 'D'], // carried between two deeds at the same rate (R-174)
			[1815, 1.5, 'D'],
			[1817, 1.5, 'C']
		];
		for (const [y, units, tier] of table) {
			near(amount(at(y)), units, 1e-3);
			expect(at(y), String(y)).toMatchObject({ tier });
		}
		for (const y of [1704, 1745, 1792]) expect(at(y), String(y)).toMatchObject({ tier: 'E' });
	});

	it('Chile’s peso of 8 reales before 1827, and Guatemala’s peso at 5 francs in 1870', () => {
		near(amount(run(1, 'X-CLS', 1820, 'XAG', 1820, 'cti')) * 31.1034768, 24.443, 1e-3);
		near(amount(run(1, 'X-GTP', 1870, 'X-FRR', 1870)), 5, 1e-4);
	});

	it('the Manchukuo yuan and the tögrög by their first silver; the Nepalese rupee in 1939', () => {
		const g = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		near(g('X-CNM', 1933), 23.91, 1e-3);
		near(g('MNT', 1926), 18, 1e-3);
		near(amount(run(1, 'INR', 1939, 'NPR', 1939)), 1.48, 1e-4);
	});

	it('the Swiss franc before 1850 as the Helvetic franc of 6⅔ g of silver', () => {
		const g = (y: number) => amount(run(1, 'CHF', y, 'XAG', y, 'cti')) * 31.1034768;
		near(g(1800), 20 / 3, 1e-4);
		expect(run(1, 'CHF', 1800, 'XAG', 1800, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'CHF', 1830, 'XAG', 1830, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('the boliviano of 1864 as five francs’ silver until 1908', () => {
		near(amount(run(1, 'BOL', 1890, 'XAG', 1890, 'cti')) * 31.1034768, 22.5, 1e-5);
		expect(run(1, 'BOL', 1890, 'XAG', 1890, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('Puerto Rico’s peso before 1884: the Spanish dollar’s silver, less 1⁄9 for the cut coin of 1831–1857 (R-104)', () => {
		const silver = (year: number) => amount(run(1, 'X-PRP', year, 'XAG', year, 'cti')) * 31.1034768;
		near(silver(1816), 24.443, 1e-5);
		near(silver(1822), (24.443 * 8) / 9, 1e-5);
		near(silver(1828), 24.443 / 1.065, 1e-5);
		near(silver(1850), (24.443 * 8) / 9, 1e-5);
		near(silver(1870), 24.443, 1e-5);
		expect(run(1, 'X-PRP', 1850, 'XAG', 1850, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-PRP', 1870, 'XAG', 1870, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('Puerto Rico’s peso at a Mexican peso’s silver in 1879–89 (R-174)', () => {
		for (const y of [1879, 1885, 1889]) {
			const silver = amount(run(1, 'X-PRP', y, 'XAG', y, 'cti')) * 31.1034768;
			near(silver, 24.44, 1e-4);
			expect(run(1, 'X-PRP', y, 'XAG', y, 'cti')).toMatchObject({ tier: 'D' });
		}
		// The telegraph company took a Mexican peso at 75 cents in June 1889.
		near(amount(run(1, 'X-PRP', 1889, 'USD', 1889)), 0.737, 1e-2);
	});

	it('Puerto Rico’s peso at 1.05 to the US gold dollar in 1878 (R-104)', () => {
		near(amount(run(1, 'XAU', 1878, 'X-PRP', 1878, 'cti')), 1.05 * 20.671834, 1e-4);
	});

	it('the Azorean real at 1.25 to the Portuguese real, 1,250 to the escudo (R-104)', () => {
		near(amount(run(300, 'X-PTI', 1850, 'X-PTR', 1850, 'cti')), 240, 1e-4);
		near(amount(run(1250, 'X-PTI', 1925, 'PTE', 1925, 'cti')), 1, 1e-4);
		expect(run(300, 'X-PTI', 1850, 'X-PTR', 1850, 'cti')).toMatchObject({ tier: 'C' });
		// Beside Portugal’s own line, not in it: the real stays the escudo’s main predecessor.
		expect(history.lineage.find((l) => l.from === 'X-PTR' && l.to === 'PTE')?.primary).toBe(true);
		// Six escudos to the rupee, as Goa's gazette of February 1962 converts them (R-081).
		expect(history.lineage.find((l) => l.from === 'X-INE')).toMatchObject({
			to: 'INR',
			ratio: 6,
			tier: 'B',
			source: 'lineage-goa-gazette-1962'
		});
		near(
			amount(run(1250, 'X-PTI', 1900, 'EUR', 2020)),
			amount(run(1000, 'X-PTR', 1900, 'EUR', 2020)),
			1e-3
		);
	});

	it('Guadeloupe’s and Martinique’s francs by the premium on bills on Paris (R-104)', () => {
		const perFranc = (id: string, year: number) => amount(run(1, 'X-FRR', year, id, year, 'cti'));
		near(perFranc('X-GPF', 1902), 1.12, 1e-4);
		// 10% to 9 February 1897, 15% to 29 March, 30% after.
		near(perFranc('X-GPF', 1897), 1 + (40 * 0.1 + 48 * 0.15 + 277 * 0.3) / 365, 1e-4);
		near(perFranc('X-GPF', 1886), 1 + (120 * 0.03 + 125 * 0.02 + 120 * 0.03) / 365, 1e-4);
		near(perFranc('X-GPF', 1911), 1.0025, 1e-4);
		near(perFranc('X-GPF', 1860), 1.02, 1e-4);
		near(perFranc('X-MQF', 1860), 1.02, 1e-4);
		near(perFranc('X-REF', 1882), 1.025, 1e-4);
		near(perFranc('X-MQF', 1859), 1.15, 1e-4);
		near(perFranc('X-MQF', 1897), 1.115, 1e-4);
		// 1% to June 1901, then 2½ and 1½% without dates.
		near(perFranc('X-MQF', 1901), 1 + (181 * 0.01 + 184 * 0.02) / 365, 1e-5);
		near(perFranc('X-MQF', 1904), 1.015, 1e-4);
		// ¼%, ½% from 18 September 1914, par from 9 April 1915.
		near(perFranc('X-MQF', 1914), 1 + (260 * 0.0025 + 105 * 0.005) / 365, 1e-5);
		near(perFranc('X-MQF', 1905), 1 + (80 * 0.015 + 285 * 0.0025) / 365, 1e-5);
		// Réunion: 13–17¾% in 1905–06 and 4¼–17¾% in 1906–07.
		near(perFranc('X-REF', 1906), 1 + (181 * 0.15375 + 184 * 0.11) / 365, 1e-4);
		near(perFranc('X-REF', 1947), 1 / 1.7, 1e-4);
		near(amount(run(1, 'FRF', 1970, 'X-REF', 1970, 'cti')), 50, 1e-2);
		near(perFranc('X-MQF', 1922), 1 + (181 * 0.00125 + 184 * 0.005) / 365, 1e-5);
		// 1% to 27 February 1936, then 2%.
		near(perFranc('X-MQF', 1936), 1 + (58 * 0.01 + 308 * 0.02) / 366, 1e-5);
		// From 1938 by the governor's charge on money orders: 1%, 0.75% from 30 June 1938, 0.5% from April 1941.
		near(perFranc('X-MQF', 1938), 1 + (180 * 0.01 + 185 * 0.0075) / 365, 1e-5);
		near(perFranc('X-MQF', 1941), 1 + (90 * 0.0075 + 275 * 0.005) / 365, 1e-5);
		expect(run(1, 'X-MQF', 1939, 'X-FRR', 1939, 'cti')).toMatchObject({ tier: 'C' });
		// 1943's own entry is C; a conversion shows D, the franc's dollar rate for 1941–44.
		near(perFranc('X-MQF', 1943), 1.005, 1e-5);
		near(perFranc('X-GPF', 1932), 1.0075, 1e-5);
		near(perFranc('X-REF', 1935), 1.01, 1e-5);
		// After the banks' treaties of 1860, and Réunion's quotations of 1874–75 and 1879.
		for (const [id, y, value, tier] of [
			['X-MQF', 1856, 1.07, 'C'],
			['X-MQF', 1861, 1.01, 'C'],
			['X-MQF', 1870, 1.01, 'D'],
			['X-GPF', 1861, 1.01, 'C'],
			['X-GPF', 1870, 1.01, 'D'],
			['X-REF', 1874, 1.075, 'C'],
			['X-REF', 1875, 1.085, 'C'],
			['X-REF', 1879, 1.1, 'D']
		] as const) {
			near(perFranc(id, y), value, 1e-4);
			expect(run(1, id, y, 'X-FRR', y, 'cti'), `${id} ${y}`).toMatchObject({ tier });
		}
		// Between 7% and the crisis of 1858 (R-136); Réunion's 1876 has nothing.
		near(perFranc('X-MQF', 1857), 1.1175, 1e-4);
		expect(run(1, 'X-MQF', 1857, 'X-FRR', 1857, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-REF', 1876, 'X-FRR', 1876, 'cti')).toMatchObject({ tier: 'D' }); // R-174, an estimate
		expect(run(1, 'X-REF', 1935, 'X-FRR', 1935, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-GPF', 1902, 'X-FRR', 1902, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-GPF', 1897, 'X-FRR', 1897, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('the Madras pagoda’s gold by the mint’s table of 1692 (R-104)', () => {
		const grains = (year: number) =>
			(amount(run(1, 'X-INH', year, 'XAU', year, 'cti')) * 31.1034768) / 0.06479891;
		near(grains(1692), 52.85 * 0.8625, 1e-3);
		near(grains(1680), 46, 1e-3);
		expect(run(1, 'X-INH', 1692, 'XAU', 1692, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-INH', 1650, 'XAU', 1650, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('the star pagoda’s gold from 1741, as a guess before 1800 (R-104)', () => {
		near(amount(run(1, 'X-INH', 1760, 'XAU', 1760, 'cti')) * 31.1034768, 42.048 * 0.06479891, 1e-4);
		expect(run(1, 'X-INH', 1760, 'XAU', 1760, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('legal pars fill the years before yearly rates begin', () => {
		const cases: [string, number, string, number][] = [
			['CHF', 1851, 'X-FRR', 1],
			['X-GRR', 1870, 'X-FRR', 1],
			['COP', 1873, 'X-FRR', 5],
			['VEB', 1880, 'X-FRR', 1],
			['BGO', 1885, 'X-FRR', 1],
			['HTG', 1882, 'X-FRR', 5],
			['X-TON', 1930, 'GBP', 1]
		];
		for (const [from, year, to, expected] of cases) {
			const r = run(1, from, year, to, year);
			near(amount(r), expected, 0.001);
			expect(r.ok && r.tier).toBe('C'); // the franc's own values are C in these years
		}
	});

	it('Salvador, Honduras, Nicaragua and Costa Rica from Young (1925)', () => {
		const sv = run(100, 'USD', 1910, 'X-SVO', 1910);
		near(amount(sv), Math.sqrt(303 * 260), 0.01);
		expect(sv.ok && sv.tier).toBe('C');
		const hn = run(1, 'X-HNP', 1916, 'USD', 1916);
		near(amount(hn), 0.386, 0.001);
		expect(hn.ok && hn.tier).toBe('B');
		near(amount(run(100, 'USD', 1915, 'X-NIR', 1915)), 109, 0.01);
		near(amount(run(1, 'USD', 1905, 'CRC', 1905)), 2.15, 0.001);
		near(amount(run(100, 'USD', 1909, 'X-NIP', 1909)), 913, 0.001);
		near(amount(run(1, 'USD', 1919, 'SVC', 1919)), Math.sqrt(2.15 * 1.83), 0.001);
	});

	it('the Guatemalan peso from Young (1925), before the League of Nations’ rates', () => {
		const r = run(1, 'USD', 1890, 'X-GTP', 1890);
		near(amount(r), 1.39, 0.001); // the year’s average, p. 39
		expect(r.ok && r.tier).toBe('B');
		const s = run(1, 'USD', 1914, 'X-GTP', 1914);
		near(amount(s), Math.sqrt(45 * 20.2), 0.001); // between 20.20 and 45.00
		expect(s.ok && s.tier).toBe('C');
	});

	it('the Mauritian dollar at two rupees (Chalmers), 1820–1876', () => {
		const r = run(1, 'X-MUD', 1850, 'INR', 1850);
		near(amount(r), 2, 0.001);
		expect(r.ok && r.tier).toBe('C');
		near(amount(run(1, 'X-MUD', 1830, 'X-INM', 1830)), 2, 0.001);
	});

	it('Cologne’s albus from Metz to 1815, held through the French years', () => {
		// 1800: 0.176 g of silver; the Prussian thaler of 16.704 g is about 95 albus.
		const r = run(95, 'X-DEA', 1800, 'X-DET', 1800);
		near(amount(r), (95 * 0.176) / 16.704, 0.005);
		expect(r.ok && r.tier).toBe('D');
	});

	it('the livre of Saint-Domingue: the colonial par, and the Gazette’s rates (McCusker)', () => {
		const r = run(150, 'X-HTL', 1750, 'X-XLT', 1750);
		near(amount(r), 100, 0.001);
		expect(r.ok && r.tier).toBe('C');
		// The par carried on past the livre tournois, against the franc (R-136: from 1796, not 1801)
		const f = run(151.875, 'X-HTL', 1798, 'X-FRR', 1798);
		near(amount(f), 100, 0.01);
		expect(f.ok && f.tier).toBe('D');
		const s = run(157.78, 'X-HTL', 1766, 'X-XLT', 1766);
		near(amount(s), 100, 0.001);
		// The Gazette's rate is B, but the path runs through the livre tournois's market rate (C).
		expect(s.ok && s.tier).toBe('C');
	});

	it('the Romanian leu at par with the franc before its yearly rates (1867–1881)', () => {
		const r = run(1, 'X-ROE', 1870, 'X-FRR', 1870);
		near(amount(r), 1, 0.001);
		expect(r.ok && r.tier).toBe('C');
	});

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
		near(amount(run(1, 'USD', 1938, 'X-FRR', 1938)), 1 / 0.02878, 0.015);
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
		const r = run(100, 'X-DER', 1930, 'EUR', 2020);
		expect(r.ok).toBe(true);
		const units = r.ok
			? r.steps
					.filter((s) => s.operation === 'redenominate')
					.map((s) => s.operation === 'redenominate' && `${s.from}→${s.to}`)
			: [];
		expect(units).toEqual(['X-DER→DEM', 'DEM→EUR']);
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
		// Links that convert; one only shown (older money's rough equivalences) may be D.
		expect(history.lineage.filter((x) => x.tier === 'D' && !x.informational)).toEqual([]);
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
		expect(at(iq, 1971)).toBeCloseTo(0.3537, 4); // the UN's, in the dinar of the time
		// Under sanctions the official rate was nominal: market rates from the Penn World Table.
		expect(at(iq, 1995)).toBe(1674);
		expect(at(iq, 2002)).toBe(1957);
		expect(tierAt(iq, 1998)).toBe('C');
		const lr = history.fx.LRD!;
		expect(at(lr, 1985)).toBe(1);
		expect(tierAt(lr, 1985)).toBe('C');
		// 1986–97 are market rates (Factbook: L$50 per dollar in October 1995).
		expect(at(lr, 1996)!).toBeGreaterThan(40);
	});

	it('links the loti to the rand and the Yugoslav dinar to the Serbian dinar, at par', () => {
		const link = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to);
		expect(link('ZAR', 'LSL')).toMatchObject({ ratio: 1, date: '1980-01-22' });
		// ISO 4217 Amendment 119: CSD replaces Yugoslavia's entry, same numeric code (891).
		expect(link('YUM', 'CSD')).toMatchObject({ ratio: 1, date: '2003-02', source: 'iso4217' });
	});

	it('links every Yugoslav and Bosnian dinar, converting along Serbia’s line', () => {
		const ratios = Object.fromEntries(
			history.lineage
				.filter((l) => ['YUD', 'YUN', 'YUR', 'X-YUO', 'X-YUG', 'BAD', 'BAN'].includes(l.from))
				.map((l) => [`${l.from}→${l.to}`, l.informational && l.ratio])
		);
		expect(ratios).toEqual({
			'YUD→YUN': undefined,
			'YUN→SIT': 1,
			'YUN→HRD': 1,
			'YUN→MKN': 1,
			'YUN→YUR': undefined,
			'YUN→BAD': 10,
			'YUR→X-YUO': undefined,
			'X-YUO→X-YUG': undefined,
			'X-YUG→YUM': undefined,
			'BAD→BAN': undefined,
			'BAN→BAM': undefined
		});
		expect(history.lineage.find((l) => l.from === 'YUD' && l.to === 'YUN')?.ratio).toBe(10_000);
		// The decree in Službeni list RBiH 16/94, quoted by the Constitutional Court: from 15 July, not August.
		expect(history.lineage.find((l) => l.from === 'BAD' && l.to === 'BAN')).toMatchObject({
			date: '1994-07-15',
			ratio: 10_000,
			tier: 'A'
		});
		// 1.2 × 10²³ convertible dinars of 1990 to the new one of 1994, and prices across all four.
		const yu = history.cpi.YU!;
		near(at(yu, 1992)! / at(yu, 1991)!, 95.4, 0.001);
		near(at(yu, 1993)! / at(yu, 1992)!, 1.145e12, 0.001);
		near(amount(run(1.2e23, 'YUN', 1991, 'YUM', 1994)), at(yu, 1994)! / at(yu, 1991)!, 0.001);
	});

	it('converts the new dinar of 1994 to today, at average official rates', () => {
		// Pegged at 3.30 to the mark all through 1996 and 1997 (1.50477 and 1.73406 per dollar).
		near(amount(run(1, 'DEM', 1996, 'YUM', 1996)), 3.3, 0.001);
		near(amount(run(1, 'DEM', 1997, 'YUM', 1997)), 3.3, 0.001);
		// 329 days at 1.00 and 36 at 3.30.
		near(amount(run(1, 'DEM', 1995, 'YUM', 1995)), (329 + 36 * 3.3) / 365, 0.001);
		// The same dinar as today's: only prices move. World Bank, 2010 = 100.
		const prices = history.cpi.RS!;
		near(amount(run(1, 'YUM', 1998, 'RSD', 2020)), at(prices, 2020)! / at(prices, 1998)!, 0.001);
		// Crossing 1992–93 in dinars is an order of magnitude; the other method goes round it.
		expect(run(1, 'RSD', 2020, 'USD', 1985, 'itc')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'RSD', 2020, 'USD', 1985, 'cti')).toMatchObject({ ok: true, tier: 'A' });
	});

	it('converts the convertible dinar of 1990 and 1991', () => {
		// Fixed at 7 to the mark in 1990; the black market's in 1991 (officially 9, then 13).
		near(amount(run(1, 'DEM', 1990, 'YUN', 1990)), 7, 0.002);
		near(amount(run(1, 'DEM', 1991, 'YUN', 1991)), 24.3, 0.03);
		const yu = history.cpi.YU!;
		// Official annual average: +117.8%. The step from 1989 is an estimate.
		near(at(yu, 1991)! / at(yu, 1990)!, 2.178, 0.002);
		near(at(yu, 1990)! / at(yu, 1989)!, 7.06, 0.001);
		const r = run(10_000, 'YUD', 1989, 'YUN', 1990, 'itc');
		near(amount(r), 7.06, 0.001);
		expect(r.ok && r.tier).toBe('D');
	});

	it('converts the Yugoslav dinar from 1955 to 1989', () => {
		// Legal parities: 750, then 1,250 from July 1965, then 12.50 new dinars (100 old).
		near(amount(run(750, 'X-YUF', 1962, 'USD', 1962)), 1, 0.001);
		near(amount(run(12.5, 'YUD', 1968, 'USD', 1968)), 1, 0.001);
		// The National Bank's Deutsche Mark lists averaged 13.65 dinars in 1980 and 93.2 in 1985.
		near(amount(run(1, 'DEM', 1980, 'YUD', 1980)), 13.65, 0.02);
		near(amount(run(1, 'DEM', 1985, 'YUD', 1985)), 93.2, 0.02);
		// Cost of living 1969 = 100: 67 in 1965, 617 in 1980, across the 100:1 redenomination.
		near(amount(run(100, 'X-YUF', 1965, 'YUD', 1980)), 617 / 67, 0.001);
		// Before 1955 the IMF has only a par few transactions used; from March 1954 the settlement rate,
		// and in 1952–53 what foreign trade worked out at (R-174).
		near(at(history.fx['X-YUF']!, 1954)!, (672 * 257 + 632 * 31) / 288, 1e-5);
		near(at(history.fx['X-YUF']!, 1952)!, (585 + 440) / 2, 1e-5);
		near(at(history.fx['X-YUF']!, 1953)!, (650 + 501) / 2, 1e-5);
		expect([1947, 1952, 1953, 1954].map((y) => tierAt(history.fx['X-YUF']!, y))).toEqual([
			'D',
			'D',
			'D',
			'C'
		]);
		// What foreign trade worked out at, exports and imports averaged; the registered 50 was a fiction.
		for (const [y, v] of [
			[1946, 300.5],
			[1947, 315],
			[1948, 329],
			[1949, 323],
			[1950, 341.5],
			[1951, 340]
		] as const) {
			near(at(history.fx['X-YUF']!, y)!, v, 1e-5);
			expect(tierAt(history.fx['X-YUF']!, y)).toBe('D');
		}
		near(amount(run(632, 'X-YUF', 1957, 'USD', 1957)), 1, 0.001);
		// The 1965 survey (1960 = 100) has 83 for 1956 and 140 for 1964.
		near(amount(run(100, 'X-YUF', 1956, 'X-YUF', 1964)), 100 * (140 / 83), 0.001);
		// The years prices more than doubled are only order-of-magnitude.
		const years = [1985, 1987, 1988, 1989];
		expect(years.map((y) => tierAt(history.fx.YUD!, y))).toEqual(['B', 'D', 'D', 'D']);
	});

	it('opens Bosnia from its first dinar, with wartime prices rated D', () => {
		near(amount(run(100, 'BAN', 1996, 'DEM', 1996)), 1, 0.001);
		near(amount(run(100, 'BAN', 1997, 'BAM', 1997, 'itc')), 1, 0.001);
		near(amount(run(1.95583, 'BAM', 2010, 'EUR', 2010)), 1, 0.005);
		// World Bank prices: 100 in 2010, 135.4 in 2025.
		near(amount(run(100, 'BAM', 2010, 'BAM', 2025)), 135.41, 0.001);
		// IMF report 96/104, table 15: prices up 440-fold in 1993, 8.8-fold in 1994, down 12% in 1995.
		const ba = history.cpi.BA!;
		near(at(ba, 1993)! / at(ba, 1992)!, 441.69, 0.001);
		near(at(ba, 1995)! / at(ba, 1993)!, 8.8 * 0.88, 0.001);
		expect([1992, 1993, 1994].map((y) => tierAt(ba, y))).toEqual(['D', 'D', 'D']);
		// 10,000 old dinars to a new one.
		near(amount(run(10_000, 'BAD', 1993, 'BAN', 1995)), 8.8 * 0.88, 0.001);
		// 1994, before the July reform (an estimate, the official rate of June) and after it.
		near(amount(run(650_000, 'BAD', 1994, 'DEM', 1994)), 1, 0.001);
		expect(history.fx.BAD!.segments[0]![3]).toBe('D'); // between newspapers' 500,000 and 2 million
		near(amount(run(100, 'BAN', 1994, 'DEM', 1994)), 1, 0.001);
		// 1992 and 1993: the market's rate, estimated between dated ones (official: 350–750 and 892–35,000).
		near(amount(run(2_400, 'BAD', 1992, 'DEM', 1992)), 1, 0.001);
		near(amount(run(80_000, 'BAD', 1993, 'DEM', 1993)), 1, 0.001);
		expect([1992, 1993, 1994].map((y) => tierAt(history.fx.BAD!, y))).toEqual(['D', 'D', 'D']);
	});

	it('gives Guinea-Bissau its own rates, not the CFA franc’s', () => {
		const gwp = history.fx.GWP!;
		// World Bank report 3529-GUB (1982), para. 2.26, and the CIA Factbooks of 1995 and 1999.
		near(at(gwp, 1994)!, 12892, 0.001); // 1976–92 are the parallel market’s (R-028)
		// 1987–90 at the parallel market's rate, 23.1% over the official 2,185.46 in 1990 (World Bank 1992, p. 21).
		near(at(gwp, 1990)!, 2185.46 * 1.231, 0.001);
		near(at(gwp, 1988)!, 1351.6, 0.001);
		expect(tierAt(gwp, 1987)).toBe('D');
		near(at(gwp, 1996)!, 26373, 0.001);
		const gwe = history.fx.GWE!;
		for (const y of [1950, 1954, 1958, 1970]) near(at(gwe, y)!, at(history.fx.PTE!, y)!, 0.01);
		near(amount(run(100, 'GWP', 1990, 'GWP', 1996)), (100 * 45.759) / 4.58073, 0.001);
		// Prices, 1976 = 100: 98.0 in 1975, 221.0 in 1980 (World Bank 1982, p. iv); nothing covers 1953–74.
		const gw = history.cpi.GW!;
		near(at(gw, 1980)! / at(gw, 1975)!, 221 / 98, 0.001);
		expect(tierAt(gw, 1977)).toBe('D');
		expect(gw.breaks).toContain(1975);
	});

	it('carries Germany’s gold mark and Papiermark across the hyperinflation', () => {
		expect(history.lineage.find((l) => l.from === 'X-DEP' && l.to === 'X-DER')?.ratio).toBe(1e12);
		// The gold parity was 4.198; 1914 is split between the two marks in August.
		expect(at(history.fx['X-DEG']!, 1913)).toBeCloseTo(4.2, 1);
		expect(at(history.fx['X-DEG']!, 1914)).toBeCloseTo(4.2, 1);
		expect(at(history.fx['X-DEP']!, 1914)).toBeCloseTo(4.37, 2);
		// The official average of 1923's months, an order of magnitude only.
		near(at(history.fx['X-DEP']!, 1923)!, 534_914e6, 1e-5);
		expect(run(1e12, 'X-DEP', 1923, 'EUR', 2020)).toMatchObject({ ok: true, tier: 'D' });
		// Official comparison: 1913/14 = 100, 1924 = 130.8.
		expect(history.cpi.DE!.breaks).toBeUndefined();
		near(amount(run(100, 'X-DEG', 1913, 'X-DER', 1924)), 130.8, 0.001);
		// The Bundesbank's euros of 2025 per mark: 6.6 (1913), 0.84 (1999, per Deutsche Mark). Its 8.5 for 1900
		// follows food prices alone; eight groups of goods were 85.0 per cent of 1913's (R-192). Compared in 1999 because the app then follows euro-area prices, not Germany's.
		near(amount(run(1, 'X-DEG', 1913, 'EUR', 1999)), 6.6 / 0.84 / 1.95583, 0.04);
		near(amount(run(1, 'X-DEG', 1900, 'EUR', 1999)), 6.6 / 0.8503 / 0.84 / 1.95583, 0.04);
		// Cost of living 13.37 times 1913/14 in 1921 (Clio Infra's rates had given 50 times).
		near(amount(run(100, 'X-DEG', 1913, 'X-DEP', 1921)), 1337, 0.001);
		const years = [1919, 1920, 1921, 1922];
		expect(years.map((y) => tierAt(history.cpi.DE!, y))).toEqual(['C', 'D', 'B', 'D']);
	});

	it('links four Asian currencies to their predecessors (Wikipedia ratios)', () => {
		const ratio = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to)?.ratio;
		expect(ratio('X-TWL', 'TWD')).toBe(40000);
		expect(ratio('X-CNR', 'CNY')).toBe(10000);
		expect(ratio('X-IDP', 'IDR')).toBe(1000);
		expect(ratio('X-XMB', 'MYR')).toBe(1);
		expect(ratio('X-XMB', 'SGD')).toBe(1);
		// The Malaya and British Borneo dollar carries Malaysia's rates to 1966 (3.06 per dollar),
		// and the Malaysian dollar starts with the currency, in 1967, not with Malaysia (1963).
		const mb = history.fx['X-XMB']!;
		expect(at(mb, 1964)).toBeCloseTo(3.06, 2);
		expect(byId.get('MYR')!.validFrom).toBe(1967);
		expect(history.fx.MYR!.start).toBe(1967);
		// A 1960 Malaya dollar reaches today's ringgit through the 1967 link.
		expect(run(100, 'X-XMB', 1960, 'MYR', 2020).ok).toBe(true);
	});

	it('gives older codes of renamed currencies their own era’s symbol, not the current one', () => {
		// ₺ dates from 2012, ₼ from 2013 and ₵ from 2007; documents of the time wrote the old ones
		// as TL, m. and ¢ (CITED_SYMBOLS).
		expect(byId.get('TRL')!.symbol).toBe('TL');
		expect(byId.get('TRY')!.symbol).toBe('₺');
		expect(byId.get('AZM')!.symbol).toBe('m.');
		expect(byId.get('AFA')!.symbol).toBe('Af');
		expect(byId.get('GHC')!.symbol).toBe('¢');
	});

	it('rates official rates C where the parallel premium exceeded 10% (1946–98)', () => {
		// Postwar sterling and the Deutsche Mark, India's controlled rupee: premium over 10% and a
		// dual market flagged by Ilzetzki, Reinhart and Rogoff.
		expect(tierAt(history.fx.GBP!, 1951)).toBe('C');
		expect(tierAt(history.fx.DEM!, 1951)).toBe('C');
		expect(tierAt(history.fx.INR!, 1975)).toBe('C');
		// Argentina's convertibility peso: a premium in the data but no dual market, so not C.
		expect(tierAt(history.fx.ARS!, 1992)).not.toBe('C');
		// Liberia 1996 is already a market rate (not the official 1.00), so no premium note; it is C
		// for its undocumented basis instead (R-016).
		const lrd = history.fx.LRD!;
		const seg = lrd.segments.find(([from, to]) => from <= 1996 && 1996 <= to)!;
		expect(history.notes?.[seg[4]!]).not.toMatch(/parallel market/);
		// After the premium data ends (1998) and outside quoted control periods: unchanged.
		expect(tierAt(history.fx.GBP!, 1960)).toBe('A');
	});

	it('takes the Reichsmark’s 1924 rate from the Federal Reserve’s 1943 table', () => {
		const rm = history.fx['X-DER']!;
		// Table 173, p. 671: 23.0 cents per trillion paper marks to Oct. 28, 23.8008 after.
		expect(at(rm, 1924)).toBeCloseTo(4.3215, 3);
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

	it('carries Zimbabwe from its first dollar to the ZiG', () => {
		expect(run(1, 'RHD', 1975, 'USD', 1975).ok).toBe(true);
		// Z$1 was about US$1.55 in 1980 and US$0.41 in 1990, in dollars of the time.
		near(amount(run(1, 'ZWD', 1990, 'USD', 1990)), 1 / 2.45452, 0.001);
		// The Rhodesian dollar became the Zimbabwean one at par; only prices move.
		const zw = history.cpi.ZW!;
		near(amount(run(1, 'RHD', 1975, 'ZWD', 1985)), at(zw, 1985)! / at(zw, 1975)!, 1e-6);
		// The parallel market from 2001: 723 in 2002 (IMF Country Report 05/359, p. 25, read off a chart; 1,034
		// before R-025), where the official rate was 55.
		near(amount(run(1, 'USD', 2002, 'ZWD', 2002)), 723, 0.01);
		// 2006: 1,000 to 1.
		near(amount(run(1, 'ZWD', 2006, 'X-ZWN', 2006)), 0.001, 1e-9);
		near(at(history.fx.ZWD!, 2006)! / at(history.fx['X-ZWN']!, 2006)!, 1000, 1e-5);
		// 2008 has months only: prices rose more in some of them than in most countries' centuries.
		expect(run(1, 'ZWR', 2008, 'USD', 2008)).toMatchObject({
			ok: false,
			reason: 'no-history-rate'
		});
		expect(at(zw, 2008) ?? undefined).toBeUndefined();
		// What banks paid for the last notes, then US dollars.
		near(amount(run(250, 'X-ZWF', 2009, 'USD', 2009)), 1, 1e-6);
		near(amount(run(1, 'X-USD-ZW', 2012, 'USD', 2012)), 1, 1e-9);
		near(amount(run(1, 'USD', 2020, 'ZWL', 2020)), 51.329, 0.001);
		near(amount(run(2498.7242, 'ZWL', 2024, 'ZWG', 2024)), 1, 1e-6);
		// Prices join across the old dollar's end. In US dollars of 2011, 1996's rose 39%.
		const joined = run(10.0137, 'ZWD', 1996, 'USD', 2011, 'itc');
		near(amount(joined), 1.386, 0.001);
		expect(joined).toMatchObject({ ok: true, tier: 'D' });
		// Through American prices it comes to about the same.
		const other = amount(run(100, 'ZWD', 1990, 'USD', 2012, 'cti'));
		near(amount(run(100, 'ZWD', 1990, 'USD', 2012, 'itc')), other, 0.25);
		expect(zw.breaks).toBeUndefined();
	});

	it('gives rates where the databases’ own were missing or in another unit', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		// In another unit: belgas of 5 francs, piastres, tenths of a lev, and prices of a pound.
		near(perDollar('BEF', 1930), 35.8, 0.01);
		near(perDollar('EGP', 1930), 0.2, 0.02);
		near(perDollar('BGO', 1930), 138.7, 0.06);
		near(perDollar('VEB', 1928), 5.2, 0.02);
		near(perDollar('SVC', 1928), 2.02, 0.02);
		near(perDollar('GTQ', 1934), 1, 1e-9);
		near(perDollar('COP', 1932), 1.05, 0.005);
		// Missing: the state's own countries from the UN, others from fixed rates.
		near(perDollar('SUR', 1980), 0.66, 0.001);
		near(perDollar('CSK', 1980), 14.265, 0.001);
		near(perDollar('HTG', 1980), 5, 1e-6);
		near(perDollar('MGF', 1990) / perDollar('MGA', 1990), 5, 1e-5);
		near(perDollar('TWD', 1970), 40, 1e-6);
		near(amount(run(1, 'FKP', 1990, 'GBP', 1990)), 1, 1e-9);
		// Nominal: what was paid, not the official 42,000 and 1,507.5.
		expect(perDollar('IRR', 2023)).toBeGreaterThan(300_000);
		expect(perDollar('LBP', 2022)).toBeGreaterThan(20_000);
	});

	it('fills 1921–44 from the League of Nations’ yearbooks', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		// US cents as printed for 1940 (1942/44, p. 207), and parity × percentage / the dollar's.
		near(perDollar('PES', 1940), 100 / 16.79, 1e-5);
		near(perDollar('CRC', 1944), 100 / 17.77, 0.001);
		near(perDollar('THB', 1935), 100 / 44.91, 0.001);
		near(perDollar('IRR', 1938), 100 / 6.075, 0.001);
		near(perDollar('SVC', 1935), 2.5, 0.003);
		// 22.15 króna to a pound of US$4.89.
		near(perDollar('ISJ', 1938), 22.15 / 4.889, 0.003);
		// An occupation rate: the Norwegian krone at 0.57 Reichsmarks.
		near(amount(run(1, 'NOK', 1942, 'X-DER', 1942)), 0.57, 1e-5);
		expect(tierAt(history.fx.NLG!, 1942)).toBe('D');
		// The paper peso was 0.44 of the gold one the database has.
		near(perDollar('ARM', 1928), 2.35, 0.005);
		near(perDollar('PES', 1920), 2.07, 0.005);
		// Unchanged between 1944 and 1948, when no one printed it.
		near(perDollar('CRC', 1946), 5.63, 0.005);
		expect(tierAt(history.fx.CRC!, 1946)).toBe('C');
	});

	it('has the rupiah of 1962–67 at the rates trade paid, not the official rate (R-172)', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		near(perDollar('X-IDP', 1961), 45, 0.01);
		// Pitt, table 5.10: old rupiah to 1965, then new.
		near(perDollar('X-IDP', 1962), 136.5, 1e-5);
		near(perDollar('X-IDP', 1963), 320.55, 1e-5);
		near(perDollar('X-IDP', 1964), 788.35, 1e-5);
		near(perDollar('X-IDP', 1965), 2683, 1e-5);
		near(perDollar('IDR', 1965), 2.683, 1e-5);
		near(perDollar('IDR', 1966), 36, 1e-5);
		// The central bank's certificate rate, the mean of twelve months.
		near(perDollar('IDR', 1967), 1622.5 / 12, 1e-5);
		for (const year of [1962, 1963, 1964, 1965])
			expect(tierAt(history.fx['X-IDP']!, year)).toBe('D');
		expect(tierAt(history.fx.IDR!, 1966)).toBe('D');
	});

	it('fills 1942–66 from Reinhart and Rogoff, where no other source has a rate', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		near(perDollar('X-CNR', 1953), 23_430, 1e-5);
		near(perDollar('CNY', 1956), 2.46, 1e-5);
		near(perDollar('X-IDP', 1955), 11.4, 1e-5);
		// 16 times as much on the parallel market.
		expect(tierAt(history.fx['X-IDP']!, 1962)).toBe('D');
		near(perDollar('JPY', 1949), 337.5, 1e-5);
		// The black market's, not the official 15, 44 and 160 (R-174).
		for (const [y, yen] of [
			[1946, 180.5],
			[1947, 215.25],
			[1948, 282.5]
		] as const) {
			near(perDollar('JPY', y), yen, 1e-5);
			expect(tierAt(history.fx.JPY!, y)).toBe('D');
		}
		near(perDollar('PES', 1947), 6.535, 0.001);
		near(perDollar('SEK', 1943), 4.2, 1e-5);
		expect(tierAt(history.fx.SEK!, 1943)).toBe('C');
		// The free market's, which is what we have from 1950, not the official 9.95 and 5,000.
		near(perDollar('THB', 1948), 19.975, 1e-5);
		near(perDollar('X-GRC', 1949), 14_066.7, 1e-5);
		// The colonial guilder's rate isn't the Republic's rupiah's, nor the new mark's the old one's.
		const has = (id: string, year: number) => {
			const f = history.fx[id]!;
			return (f.values[year - f.start] ?? null) !== null;
		};
		near(perDollar('X-IDP', 1949) / perDollar('X-NIG', 1949), 62.7, 5e-3);
		// Reichsmarks on the black market, not the new mark's 3.33 (R-174).
		near(perDollar('X-DER', 1948), 220, 1e-5);
		expect(has('X-HUP', 1946)).toBe(false);
	});

	it('follows the lev’s pegs to the Reichsmark and the dollar, 1942–51', () => {
		const perDollar = (year: number) => amount(run(1, 'USD', year, 'BGO', year));
		near(perDollar(1943), 32.75 * 2.5, 1e-5);
		near(perDollar(1946), 286.5, 1e-5);
		near(perDollar(1950), 286.5, 1e-5);
		expect(tierAt(history.fx.BGO!, 1943)).toBe('D');
	});

	it('has the Eastern bloc’s official rates from the German yearbooks', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		// 14.706 US cents, not 1962's 1.17 new leva carried back.
		near(perDollar('BGM', 1954), 6.8, 1e-5);
		near(perDollar('BGM', 1961), 6.8, 1e-5);
		near(perDollar('BGL', 1963), 1.17, 1e-5);
		near(perDollar('CSK', 1960), 100 / 13.889, 1e-3);
		near(perDollar('ROL', 1953), 100 / 8.929, 1e-3);
		near(perDollar('HUF', 1947), 100 / 8.518, 1e-3);
		near(perDollar('ALK', 1955), 50, 1e-5);
		near(perDollar('ALL', 1968), 5, 1e-5);
		near(perDollar('MNT', 1960), 4, 1e-5);
		expect(tierAt(history.fx.BGM!, 1955)).toBe('C');
	});

	it('has Brazil’s rates from its central bank, not the World Bank’s 19% too high', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		// Banco Central do Brasil, SGS 3694; the CIA World Factbook 1990 has 2.83392, 0.26238,
		// 0.03923 and 0.01366 thousand for 1989–86.
		near(perDollar('BRN', 1989), 2.83, 1e-4);
		near(perDollar('BRC', 1988), 265.572, 1e-4);
		near(perDollar('BRC', 1986), 13.655, 1e-4);
		near(perDollar('BRB', 1985), 6222.284, 1e-4);
		// The fixed rate of 1966 (West Germany's yearbook: 2,210 at the end of the year).
		near(perDollar('BRZ', 1966), 2220, 1e-4);
		near(perDollar('BRR', 1993), 90.23, 1e-4);
		near(perDollar('BRL', 1994), 0.6453, 1e-4);
	});

	it('has yearly averages where the databases have year-end, rounded or inverted rates', () => {
		const perDollar = (id: string, year: number) => amount(run(1, 'USD', year, id, year));
		near(perDollar('CAD', 1945), 1.1, 1e-3); // the BIS has 0.91, US dollars per Canadian
		near(perDollar('CAD', 1950), 1.089, 1e-3);
		near(perDollar('MXP', 1954), 100 / 9.0515, 1e-3); // 8.65 until April, then 12.50
		near(perDollar('TRL', 1955), 2.8, 1e-3); // the BIS rounds to 3
		near(perDollar('TRL', 1959), 9.015, 1e-3);
		near(perDollar('VEB', 1954), 3.35, 1e-3);
		near(perDollar('ECS', 1950), 13.62, 1e-3);
		near(perDollar('X-CSR', 1951), 50, 1e-3);
		near(perDollar('DJF', 1955), 214.392, 1e-3);
	});

	it('keeps Mali’s franc at par with the CFA franc until its devaluation of May 1967', () => {
		const perCfa = (year: number) => amount(run(1, 'XOF', year, 'MLF', year));
		near(perCfa(1965), 1, 0.005);
		near(perCfa(1967), 1.66, 0.005);
		near(perCfa(1970), 2, 0.005);
	});

	it('rates C an official rate in an older unit, and one between the official and the parallel', () => {
		expect(tierAt(history.fx.BRB!, 1977)).toBe('C');
		expect(tierAt(history.fx.CLE!, 1965)).toBe('C');
		expect(tierAt(history.fx.PYG!, 1954)).toBe('C');
		// Thailand's is the free market's.
		expect(tierAt(history.fx.THB!, 1953)).toBe('A');
		// As controlled as Czechoslovakia's.
		for (const id of ['PLZ', 'HUF', 'ROL']) expect(tierAt(history.fx[id]!, 1962)).toBe('C');
		// Poland's 3.32 of the 1970s is its 1950 gold parity at $42.22 an ounce; 1979 has 33.20.
		expect(tierAt(history.fx.PLZ!, 1975)).toBe('C');
		expect(tierAt(history.fx.HUF!, 1987)).toBe('C');
		// Nepal's 1952 peg, where the market's rate was a quarter higher.
		expect(tierAt(history.fx.NPR!, 1952)).toBe('C');
	});

	it('counts Syria’s pound of 2026 as 100 old ones', () => {
		near(amount(run(1, 'USD', 1980, 'X-SYL', 1980)), 3.925, 1e-6);
		near(amount(run(1, 'USD', 2018, 'X-SYL', 2018)), 436.5, 1e-6);
		// The World Bank's estimate, where the official 11.225 was nominal.
		near(amount(run(1, 'USD', 2000, 'X-SYL', 2000)), 47.77, 1e-6);
		near(amount(run(1, 'USD', 2025, 'X-SYL', 2025)), 11_108.4, 1e-5);
		// SYP pinned before 2026 is the new pound, carried back.
		near(amount(run(1, 'USD', 2018, 'SYP', 2018)), 4.365, 1e-6);
	});

	it('rates an index that stopped years ago D when it stands in for today', () => {
		const rate = { perUsd: 1, date: '2026-11-29', source: 'definition', tier: 'A' as const };
		const today = { ...ctx, snapshot: { ...snapshot, rates: { USD: rate, YER: rate, CAD: rate } } };
		const now = (id: string, year: number) =>
			convert(
				{
					amount: 100,
					from: { currency: id, pin: { year } },
					to: { currency: 'USD' },
					method: 'itc'
				},
				today
			);
		// Yemen's index ends in 2014, before the war.
		expect(now('YER', 2010)).toMatchObject({ ok: true, tier: 'D' });
		// Also from its last year, where no change is known at all.
		expect(now('YER', 2014)).toMatchObject({ ok: true, tier: 'D' });
		expect(now('CAD', 2010)).toMatchObject({ ok: true, tier: 'A' });
	});

	it('has prices for Taiwan', () => {
		const tw = history.cpi.TW!;
		// The statistics office's index from 1959 (R-023), the national accounts' deflator before.
		near(at(tw, 1981)! / at(tw, 1980)!, 54.7 / 47.02, 0.001);
		near(at(tw, 1974)! / at(tw, 1973)!, 29.48 / 19.99, 0.001);
		expect(tierAt(tw, 1974)).toBe('B');
		expect(tierAt(tw, 1958)).toBe('C');
	});

	it('converts all of Venezuela’s bolívares, in the unit of each', () => {
		near(amount(run(1, 'USD', 1975, 'VEB', 1975)), 4.3, 0.005);
		near(amount(run(1, 'USD', 2009, 'VEF', 2009)), 2.147, 0.001);
		// The black market's average (Harvard Growth Lab 2016, table B5.1, p. 30).
		near(amount(run(1, 'USD', 2012, 'VEF', 2012)), 10.82, 1e-4);
		near(amount(run(1, 'USD', 2015, 'VEF', 2015)), 517.85, 1e-4);
		// The parallel market's averages from xjp.cl's daily archive (R-025): the nominal official rate of 2017
		// was 9.975, the World Bank's factor 3,003, and the BIS has 315,576 for 2020 and 6.68 for 2022.
		near(amount(run(1, 'USD', 2016, 'VEF', 2016)), 1355.99, 1e-4);
		near(amount(run(1, 'USD', 2017, 'VEF', 2017)), 23_544.5, 1e-4);
		near(amount(run(1, 'USD', 2020, 'X-VEL', 2020)), 332_509, 1e-4);
		near(amount(run(1, 'USD', 2022, 'VES', 2022)), 7.22039, 1e-4);
		// 10^14 bolívares of 2007 make one of 2021 (1,000 × 100,000 × 1,000,000).
		const ve = history.cpi.VE!;
		near(amount(run(1e14, 'VEB', 2007, 'VES', 2022, 'itc')), at(ve, 2022)! / at(ve, 2007)!, 1e-4);
		expect(tierAt(ve, 2018)).toBe('D');
		// Official inflation for 2019 (IMF World Economic Outlook, yearly average).
		near(at(ve, 2019)! / at(ve, 2018)!, 35210006.07 / 175997.017, 0.001);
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
		// Clio Infra carries it on to 2007.
		near(at(zw, 2007)! / at(zw, 2006)!, 245.1, 0.001);
	});

	it('carries the pengő across the 1946 hyperinflation on the official comparison', () => {
		const hu = history.cpi.HU!;
		expect(hu.breaks).toBeUndefined();
		expect(at(hu, 1938)! / at(hu, 1929)!).toBeCloseTo(0.878, 3);
		expect(at(hu, 1929)! / at(hu, 1925)!).toBeCloseTo(117 / 109, 3);
		expect(tierAt(hu, 1938)).toBe('B');
		expect(run(100, 'X-HUP', 1930, 'X-HUP', 1940).ok).toBe(true);
		expect(run(100, 'X-HUP', 1930, 'USD', 1930).ok).toBe(true);
		// Opening forint prices were 3.7 times 1938's in pengő (Marton 2012, table 2).
		const r = run(100, 'X-HUP', 1938, 'HUF', 1946);
		near(amount(r), 370, 0.001);
		expect(r.ok && r.tier).toBe('C');
		// 1946 = 100: 151 in 1949 and 262 in 1952 (Marton 2012, table 3, p. 381).
		near(at(hu, 1949)! / at(hu, 1946)!, 1.51, 1e-4);
		near(at(hu, 1952)! / at(hu, 1946)!, 2.62, 1e-4);
		near(at(hu, 1946)! / at(hu, 1938)!, 3.7 * 4e29, 1e-4);
		// 1956 is 93.0 on 1952 = 100 (Clio Infra had 105); 1972 is 107.8 on 1968 = 100.
		near(at(hu, 1956)! / at(hu, 1952)!, 0.93, 0.001);
		near(at(hu, 1972)! / at(hu, 1968)!, 1.078, 0.001);
		// 1945 is inside the hyperinflation: nothing is interpolated.
		expect(run(100, 'X-HUP', 1945, 'HUF', 1950).ok).toBe(false);
	});

	it('has the pound’s rates before 1914 near their gold parities', () => {
		for (const [id, year, perPound] of [
			['SEK', 1890, 18.16],
			['DKK', 1890, 18.16],
			['X-FIR', 1900, 25.22],
			['BEF', 1890, 25.22],
			['CAD', 1890, 4.8667],
			['EGP', 1905, 0.975],
			['INR', 1899, 15],
			// 5.04 gold pesos, at 0.44 to the paper one.
			['ARM', 1910, 5.04 / 0.44]
		] as const)
			// Bills were quoted up to about 1% away from parity.
			near(amount(run(1, 'GBP', year, id, year)), perPound, 0.015);
	});

	it('has the old money of Austria-Hungary, Portugal, Russia and Norway near its parities', () => {
		for (const [id, year, perPound] of [
			['X-AHK', 1905, 24.02],
			['X-AHK', 1898, 24.02],
			['X-RUE', 1905, 9.46],
			['NOK', 1890, 18.16],
			['X-ATC', 1928, 34.585]
		] as const)
			near(amount(run(1, 'GBP', year, id, year)), perPound, 0.015);
		// 4$500 to the pound from 1854; London quoted three-month bills, which cost less than cash.
		near(amount(run(1, 'GBP', 1870, 'X-PTR', 1870)), 4500, 0.03);
		// Units across the changeovers: 1 gulden = 2 kronen, 1,000 réis = 1 escudo, 10,000 kronen = 1 schilling.
		near(at(history.fx['X-AHK']!, 1893)! / at(history.fx['X-AHG']!, 1891)!, 2, 0.08);
		near(at(history.fx['X-PTR']!, 1910)! / at(history.fx.PTE!, 1912)!, 1000, 0.03);
		near(at(history.fx['X-ATK']!, 1924)! / at(history.fx['X-ATC']!, 1926)!, 10_000, 0.01);
		// Portugal's prices carry the real on; a ruble of 1900 has nothing of its own to follow.
		expect(run(1000, 'X-PTR', 1900, 'EUR', 2020).ok).toBe(true);
		expect(run(1, 'X-RUE', 1900, 'USD', 2020).ok).toBe(false);
		expect(run(1, 'X-RUE', 1900, 'USD', 2020, 'cti').ok).toBe(true);
		// R-099: Russia's prices 1885–1912 from Gregory's Table A.1 (Podtiagin, 1913 = 100), B, on
		// Arnold's base, so a rouble of 1900 reaches 1913 and the war years.
		near(amount(run(1, 'X-RUE', 1885, 'X-RUE', 1913)), 100 / 75.4, 1e-6);
		near(amount(run(1, 'X-RUE', 1910, 'X-RUE', 1915)), 130 / 94.4, 1e-6);
		expect(tierAt(history.cpi.RU!, 1911)).toBe('B');
		// The forint's predecessor in 1913 is the common krone.
		near(amount(run(1, 'USD', 1913, 'X-AHK', 1913)), 4.94, 0.01);
		expect(tierAt(history.fx['X-ATK']!, 1922)).toBe('D');
	});

	it('joins the older currencies at their cited rates', () => {
		for (const [from, y1, to, y2, per] of [
			['X-DET', 1872, 'X-DEG', 1874, 1 / 3],
			['X-DKR', 1874, 'DKK', 1875, 1 / 2],
			['X-SER', 1872, 'SEK', 1874, 1],
			['X-BRS', 1940, 'BRZ', 1944, 1000],
			['X-RSN', 1913, 'X-YUA', 1920, 1],
			['X-GBP-AU', 1909, 'X-AUP', 1911, 1]
		] as const) {
			const link = history.lineage.find((l) => l.from === from && l.to === to);
			expect(link?.ratio, `${from}→${to}`).toBeCloseTo(per, 9);
			expect(at(history.fx[from]!, y1), `${from} ${y1}`).toBeGreaterThan(0);
			expect(at(history.fx[to]!, y2), `${to} ${y2}`).toBeGreaterThan(0);
		}
	});

	it('has the older currencies near their parities', () => {
		for (const [id, year, perPound] of [
			['X-GRR', 1912, 25.22],
			['X-ROE', 1905, 25.22],
			['BGO', 1905, 25.22],
			['X-OTL', 1905, 1.1],
			['X-DET', 1870, 6.8],
			['PES', 1910, 10],
			['ECS', 1905, 10],
			// Paper at 2.2727 to a gold peso, 5.04 of which were a pound.
			['ARM', 1905, 11.45]
		] as const)
			near(amount(run(1, 'GBP', year, id, year)), perPound, 0.03);
		for (const [id, year, perDollar] of [
			['X-CSO', 1928, 33.75],
			['X-PLL', 1930, 8.91],
			['X-LTS', 1928, 10],
			['X-YUA', 1928, 56.8],
			['X-NIR', 1965, 7.05],
			['X-CLS', 1950, 55.4], // what importers paid on average; the official rate was 31 (R-174)
			// Paper pesos at the height of the crisis: 287% more than gold ones.
			['ARM', 1891, 4.01]
		] as const)
			near(at(history.fx[id]!, year)!, perDollar, 0.02);
	});

	it('names the city or region whose prices stand in for the country (R-055)', () => {
		expect(history.places?.CN).toEqual([
			{ from: 1739, to: 1798, place: 'Hanyang', kind: 'city', measure: 'one-good', good: 'rice' },
			// R-007: one year, where Clio Infra's figure is wrong.
			{ from: 1912, to: 1912, place: 'Beijing', kind: 'city', measure: 'basket' }
		]);
		// A livre of 1600 in euros of 2020 by prices: Paris's to 1797, France's own after.
		const r = run(1, 'X-XLT', 1600, 'EUR', 2020, 'itc');
		const step = r.ok
			? r.steps.find((s) => s.operation === 'inflate' && s.economy === 'FR')
			: undefined;
		expect(step && step.operation === 'inflate' && step.places).toEqual([
			{ from: 1600, to: 1797, place: 'Paris', kind: 'city', measure: 'basket' }
		]);
	});

	it('gives the pound Scots Scotland’s prices, weighted by an average diet (R-192)', () => {
		const sct = history.cpi['GB-SCT']!;
		const at = (y: number) => sct.values[y - sct.start]!;
		// Gibson and Smout's tables, 1703 to 1704, which have the same series: oatmeal in Fife and Edinburgh,
		// bread in Glasgow, malt in three counties, St Leonard's beef and butter, Glasgow's candles.
		const change = (...pairs: [number, number][]) =>
			pairs.reduce((t, [from, to]) => t + Math.log(to / from), 0) / pairs.length;
		const expected =
			14 * change([1040, 840], [1500, 1440]) +
			5 * change([17.16, 18.07]) +
			38 * change([880, 960], [1200, 1240], [1440, 1440]) +
			10 * change([5472, 4476]) +
			4 * change([60, 45]) +
			8 * change([680, 584]);
		// Clothing (21 of the 100) has no price in either year.
		near(at(1704) / at(1703), Math.exp(expected / 79), 1e-4);
		// Bread, ale and candles rose about 2 to 2½ times from 1556–62 to 1584–90; bear alone 4½.
		const over = (from: number, to: number) => {
			let sum = 0;
			for (let y = from; y <= to; y++) sum += Math.log(at(y));
			return Math.exp(sum / (to - from + 1));
		};
		expect(over(1584, 1590) / over(1556, 1562)).toBeGreaterThan(2);
		expect(over(1584, 1590) / over(1556, 1562)).toBeLessThan(3);
		expect(history.economies['GB-SCT']).toEqual({ name: 'Scotland' });
		const r = run(100, 'X-GBS', 1672, 'X-GBS', 1700, 'itc');
		near(amount(r), (100 * at(1700)) / at(1672), 1e-5);
		expect(r.ok && r.tier).toBe('C');
		const step = r.ok ? r.steps.find((s) => s.operation === 'inflate') : undefined;
		expect(step && step.operation === 'inflate' && step.places).toEqual([
			{
				from: 1672,
				to: 1700,
				place: 'Edinburgh, Glasgow, Aberdeen, Fife and St Andrews',
				kind: 'region',
				measure: 'basket'
			}
		]);
		// 1565 has oatmeal only.
		expect(run(100, 'X-GBS', 1565, 'X-GBS', 1700, 'itc')).toMatchObject({ tier: 'D' });
		// Into sterling at the Union and on, within twice of British prices (bear: a ninth in 1585).
		for (const year of [1550, 1575, 1595, 1640, 1690]) {
			const own = amount(run(100, 'X-GBS', year, 'GBP', 2020, 'itc'));
			const british = amount(run(100, 'X-GBS', year, 'GBP', 2020, 'cti'));
			expect(own / british).toBeGreaterThan(0.5);
			expect(own / british).toBeLessThan(1.1);
		}
	});

	it('uses market rates before 1800 in the exchange-rate methods, the metal by weight (R-054)', () => {
		// 1750: London on Amsterdam 10.4559 bank guilders, plus McCusker's agio of 4.53%.
		const itc = run(100, 'NLG', 1750, 'GBP', 1750, 'itc');
		near(amount(itc), 100 / (10.4558762024 * 1.0453), 1e-3);
		expect(itc.ok && itc.tier).toBe('C');
		near(amount(run(100, 'NLG', 1750, 'GBP', 1750, 'metal')), 8.62985, 1e-4);
		// No agio for 1600: the metal stands in, at C.
		near(amount(run(100, 'NLG', 1600, 'GBP', 1600, 'itc')), 9.92436, 1e-4);
		// The livre: London on Paris, 22.82 livres to the pound; John Law's years keep the metal.
		near(amount(run(100, 'X-XLT', 1750, 'GBP', 1750, 'cti')), 100 / 22.8206298494, 1e-3);
		const law = run(100, 'X-XLT', 1720, 'GBP', 1720, 'itc');
		const metal = run(100, 'X-XLT', 1720, 'GBP', 1720, 'metal');
		near(amount(law), amount(metal), 1e-6);
	});

	it('rates a metal parity C in the market methods, even through the dollar (R-054)', () => {
		// The ducat reaches the dollar through gold's price in 1795, the pound directly.
		const r = run(100, 'X-XVD', 1795, 'GBP', 1795, 'itc');
		expect(r.ok && r.tier).toBe('C');
		// By weight of metal it stays as its sources rate it; an ounce of gold's price is a market one.
		expect(run(100, 'X-XVD', 1795, 'GBP', 1795, 'metal')).toMatchObject({ ok: true });
		const gold = run(1, 'XAU', 1795, 'USD', 1795, 'itc');
		expect(gold.ok && gold.tier).not.toBe('C');
	});

	it('gives Argentina 1881–84 and Cuba 1859–71 their gold parities (R-030)', () => {
		// The gold peso of 1881, 1.451613 g, against the dollar's 1.504632 g: B once the paper was
		// convertible at par (mid-1883 to January 1885), C before.
		near(at(history.fx.ARM!, 1883)!, 1.504632 / 1.451613, 1e-5);
		const tier = (y: number) => history.fx.ARM!.segments.find((g) => g[0] <= y && y <= g[1])?.[3];
		expect(tier(1883)).toBe('B');
		expect(tier(1881)).toBe('C');
		// Cuba's peso of 1.369 g of gold (Roldán de Montaud 2004, p. 24): 5.35 to the pound, C.
		near(amount(run(1, 'GBP', 1860, 'CUP', 1860)), 5.347, 0.001);
		expect(run(1, 'GBP', 1860, 'CUP', 1860)).toMatchObject({ tier: 'C' });
		// From 1872 the Banco Español's notes: gold at a mean premium of 135.5% in 1874 (Roldán,
		// Cuadro IV.2; R-030, 2026-12-14).
		near(amount(run(1, 'GBP', 1874, 'CUP', 1874)), 5.347 * 2.355, 0.01);
		expect(run(1, 'GBP', 1874, 'CUP', 1874)).toMatchObject({ tier: 'C' });
		// To 1892 by Cuadro VI.1 (p. 118), but 1883 by Havana's telegraphed quotations: 207.5 in notes for
		// 100 gold pesos (R-030, 2026-12-24).
		// From 1885 its column is the price of 100 gold pesos in notes, not the premium: 243 and 242 in 1890.
		near(amount(run(1, 'GBP', 1884, 'CUP', 1884)), 5.347 * 2.2975, 0.01);
		near(amount(run(1, 'GBP', 1885, 'CUP', 1885)), 5.347 * 2.3625, 0.01);
		near(amount(run(1, 'GBP', 1890, 'CUP', 1890)), 5.347 * 2.425, 0.01); // was 3.425
		// The decree of July 1892 took the notes in at 249 for 100.
		near(amount(run(1, 'GBP', 1892, 'CUP', 1892)) / 5.347, 2.49, 0.03);
		near(amount(run(1, 'GBP', 1883, 'CUP', 1883)), 11.096, 0.001);
		expect(run(1, 'GBP', 1883, 'CUP', 1883)).toMatchObject({ tier: 'C' });
		// 1893–95 by its gold again, once the war notes were withdrawn, and 1896–98 too, D, as wholesale
		// trade reckoned in gold. 1899–1914 are tested with R-136, below 1.10 to the US dollar.
		near(amount(run(1, 'GBP', 1894, 'CUP', 1894)), 5.347, 0.001);
		for (const year of [1896, 1898]) {
			near(amount(run(1, 'GBP', year, 'CUP', year)), 5.347, 0.001);
			expect(run(1, 'GBP', year, 'CUP', year)).toMatchObject({ tier: 'D' });
		}
	});

	it('values the two korunas of 1939–1945 at their pegs to the Reichsmark (R-095)', () => {
		// The Protectorate's at 10 throughout; Slovakia's at 11.62 (R-125: the central bank's
		// history, p. 121; Wikipedia's 10 until October 1940 was only considered).
		near(amount(run(100, 'X-CZB', 1942, 'X-DER', 1942, 'cti')), 10, 1e-6);
		expect(run(100, 'X-CZB', 1941, 'USD', 1941, 'cti')).toMatchObject({ tier: 'C' });
		near(amount(run(100, 'X-SKS', 1942, 'X-DER', 1942, 'cti')), 100 / 11.62, 1e-6);
		near(amount(run(100, 'X-SKS', 1940, 'X-DER', 1940, 'cti')), 100 / 11.62, 1e-6);
		near(amount(run(100, 'X-SKS', 1939, 'X-DER', 1939, 'cti')), 100 / 11.62, 1e-6);
		near(amount(run(100, 'X-CZB', 1942, 'USD', 1942, 'cti')), 100 / 25, 1e-4);
		// The Reichsmark's own rate for 1942–1944 is D, and the pegs take it.
		expect(run(100, 'X-SKS', 1942, 'USD', 1942, 'cti')).toMatchObject({ tier: 'D' });
		// Shown between Czechoslovakia's two korunas, at par, never converted through.
		for (const [from, to] of [
			['X-CSO', 'X-CZB'],
			['X-CZB', 'X-CSR'],
			['X-CSO', 'X-SKS'],
			['X-SKS', 'X-CSR']
		])
			expect(history.lineage.find((l) => l.from === from && l.to === to)).toMatchObject({
				ratio: 1,
				informational: true
			});
		// The Croatian kuna at its official 20 to the Reichsmark; at par with the dinar it replaced, and
		// 40 to the dinar of 1945, both shown only.
		near(amount(run(100, 'X-HRN', 1942, 'X-DER', 1942, 'cti')), 5, 1e-6);
		expect(run(100, 'X-HRN', 1941, 'USD', 1941, 'cti')).toMatchObject({ tier: 'C' });
		expect(history.lineage.find((l) => l.from === 'X-YUA' && l.to === 'X-HRN')).toMatchObject({
			ratio: 1,
			informational: true
		});
		expect(history.lineage.find((l) => l.from === 'X-HRN' && l.to === 'X-YUF')).toMatchObject({
			ratio: 40,
			informational: true
		});
		// The Serbian dinar at the occupation's 20 to the Reichsmark (Lemkin 1944, p. 592); at par with
		// the dinar it replaced and 20 to the dinar of 1944, both shown only.
		near(amount(run(100, 'X-RSO', 1942, 'X-DER', 1942, 'cti')), 5, 1e-6);
		for (const [from, to, ratio] of [
			['X-YUA', 'X-RSO', 1],
			['X-RSO', 'X-YUF', 20],
			['X-YUA', 'ITL', 100 / 30],
			['X-YUA', 'X-HUP', 10],
			['X-YUA', 'X-DER', 20]
		] as const)
			expect(history.lineage.find((l) => l.from === from && l.to === to)).toMatchObject({
				ratio,
				informational: true
			});
		// The League of Nations, 1941/42, p. 186: the Serbian dinar's peg is B, and the yuans of Japan's
		// client governments in China are tied to the yen.
		expect(run(100, 'X-RSO', 1941, 'USD', 1941, 'cti')).toMatchObject({ tier: 'B' });
		// The karbovanets of occupied Ukraine at 10 to the Reichsmark (League of Nations, 1941/42,
		// pp. 186–187); at par with the Soviet rouble it replaced, shown only.
		near(amount(run(100, 'X-UAO', 1943, 'X-DER', 1943, 'cti')), 10, 1e-6);
		// D, as the Reichsmark's own dollar rate is in 1942–1944.
		expect(run(100, 'X-UAO', 1943, 'USD', 1943, 'cti')).toMatchObject({ tier: 'D' });
		expect(history.lineage.find((l) => l.from === 'X-SUB' && l.to === 'X-UAO')).toMatchObject({
			ratio: 1,
			informational: true
		});
		near(amount(run(100, 'X-CNM', 1937, 'JPY', 1937, 'cti')), 100, 1e-6);
		near(amount(run(100, 'X-CNF', 1939, 'JPY', 1939, 'cti')), 100, 1e-6);
		near(amount(run(100, 'X-CNJ', 1940, 'JPY', 1940, 'cti')), 100, 1e-6);
		near(amount(run(100, 'X-CNN', 1941, 'JPY', 1941, 'cti')), 25, 1e-4);
		expect(history.lineage.find((l) => l.from === 'X-YUA' && l.to === 'BGO')).toMatchObject({
			ratio: 1 / 1.6,
			informational: true
		});
		// Burma's rupee keeps its pre-war rate, as an estimate, while the Japanese rupee circulated.
		near(at(history.fx['X-MMR']!, 1943)!, at(history.fx.INR!, 1943)!, 1e-6);
		expect(tierAt(history.fx['X-MMR']!, 1943)).toBe('D');
		expect(at(history.fx['X-MMR']!, 1941)).toBeGreaterThan(3);
		expect(at(history.fx['X-MMR']!, 1945)).toBeGreaterThan(3);
	});

	it('values Soviet paper money by its price in gold, 1918–1924 (R-096)', () => {
		const rue = history.fx['X-RUE']!;
		const tier = (id: string, y: number) =>
			history.fx[id]!.segments.find((g) => g[0] <= y && y <= g[1])?.[3];
		// Arnold, Table 14: 1,633 and 4,083 paper roubles for a gold rouble in 1920's two halves,
		// times the pre-war par of 1.9434 gold roubles to the dollar.
		near(at(rue, 1920)!, ((1633 + 4083) / 2) * 1.9434, 1e-4);
		// Years of high inflation are D; their months carry the detail (R-098).
		expect(tier('X-RUE', 1920)).toBe('D');
		expect(tier('X-RUE', 1921)).toBe('D');
		// 1923: Table 26's official dollar, log-linear by day; the same in the 1923 rouble.
		near(at(rue, 1923)!, 793.52e6, 1e-4);
		near(amount(run(1, 'USD', 1923, 'X-SUC', 1923, 'cti')), 793.52, 1e-4);
		// 1922 with Yurovsky's April and July (R-098): 7.50 million old roubles, 750 of 1922.
		near(at(history.fx['X-SUA']!, 1922)!, 749.531, 1e-4);
		expect(tier('X-SUC', 1923)).toBe('D');
		// The chervonets: $4.76 in 1923 against a gold par of $5.15.
		near(at(history.fx['X-SUD']!, 1923)!, 0.21003, 1e-4);
		// The redenominations convert; 1924 comes from the Soviet rouble through them.
		const link = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to);
		expect(link('X-RUE', 'X-SUA')).toMatchObject({ ratio: 10_000 });
		expect(link('X-RUE', 'X-SUA')?.informational).toBeUndefined();
		expect(link('X-SUA', 'X-SUC')).toMatchObject({ ratio: 100 });
		expect(link('X-SUC', 'X-SUB')).toMatchObject({ ratio: 50_000 });
		expect(link('X-SUD', 'X-SUB')).toMatchObject({ ratio: 0.1 });
		expect(link('X-RUE', 'X-SUB')).toMatchObject({ ratio: 5e10, informational: true });
		const sub1924 = at(history.fx['X-SUB']!, 1924)!;
		near(at(history.fx['X-SUC']!, 1924)!, sub1924 * 50_000, 1e-5);
		near(at(rue, 1924)!, sub1924 * 5e10, 1e-5);
	});

	it('values assignats and mandats by the Seine’s table of depreciation (R-094)', () => {
		// Each year's mean of 100 / (coin for 100 paper livres), against the coin livre's silver.
		near(amount(run(1, 'X-XLT', 1793, 'X-FRA', 1793, 'cti')), 2.4709, 1e-4);
		expect(run(1, 'X-XLT', 1793, 'X-FRA', 1793, 'cti')).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'X-XLT', 1795, 'X-FRA', 1795, 'cti')), 46.0916, 1e-3);
		// 1790 at par, D; 1796 to 8 June, D.
		near(amount(run(1, 'X-XLT', 1790, 'X-FRA', 1790, 'cti')), 1, 1e-6);
		expect(run(1, 'X-XLT', 1790, 'X-FRA', 1790, 'cti')).toMatchObject({ tier: 'D' });
		// The mandat, 21 March – 18 July 1796: its mean against the assignat's to 8 June.
		near(amount(run(1, 'X-FRM', 1796, 'X-FRA', 1796, 'cti')), 290.1651 / 10.0182, 1e-3);
		expect(run(1, 'X-FRM', 1796, 'X-FRA', 1796, 'cti')).toMatchObject({ tier: 'D' });
		// The law's 30 to 1 is shown, never converted through.
		expect(history.lineage.find((l) => l.from === 'X-FRA' && l.to === 'X-FRM')).toMatchObject({
			ratio: 30,
			informational: true
		});
		// On in time through the coin livre in its own year, then French prices: no prices of their own.
		const r = run(100, 'X-FRA', 1793, 'FRF', 1960, 'cti');
		const coin = run(100 / 2.4709, 'X-XLT', 1793, 'FRF', 1960, 'cti');
		near(amount(r), amount(coin), 1e-4);
		expect(r.ok && r.steps[0]).toMatchObject({ operation: 'fx', to: 'X-XLT' });
		expect(run(100, 'X-FRA', 1793, 'FRF', 1960, 'itc')).toMatchObject({
			ok: false,
			reason: 'no-price-index'
		});
	});

	it('values Continental currency by Pennsylvania’s scale of depreciation (R-093)', () => {
		// Phillips (1866), p. 207: 1779's months average 21.875 Continental dollars to the Spanish
		// dollar, 1780's 63.25; both valued in the same silver, so the ratio is the scale's.
		near(amount(run(1, 'X-XSD', 1779, 'X-USC', 1779, 'cti')), 21.875, 1e-3);
		expect(run(1, 'X-XSD', 1779, 'X-USC', 1779, 'cti')).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'X-XSD', 1780, 'X-USC', 1780, 'cti')), 63.25, 1e-3);
		// At par before any scale, D; 1781 is five months, D; nothing after May 1781.
		near(amount(run(1, 'X-XSD', 1776, 'X-USC', 1776, 'cti')), 1, 1e-4);
		expect(run(1, 'X-XSD', 1776, 'X-USC', 1776, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-XSD', 1781, 'X-USC', 1781, 'cti')), 132, 0.01);
		expect(run(1, 'X-XSD', 1782, 'X-USC', 1782, 'cti').ok).toBe(false);
		// The 1790 funding at one cent on the dollar is shown, never converted through: it was the
		// holders' price for dead bills, not their value in use.
		expect(history.lineage.find((l) => l.from === 'X-USC' && l.to === 'USD')).toMatchObject({
			ratio: 100,
			informational: true
		});
	});

	it('carries Continental dollars to today through the Spanish dollar and US prices (R-093)', () => {
		// 100 of 1779 are 100 / 21.875 Spanish dollars, which are the US dollar's start; US prices
		// (Clio Infra, C) carry them on. The Spanish dollar has none of its own: US prices stand in.
		const r = run(100, 'X-USC', 1779, 'USD', 2020, 'cti');
		const cpi = history.cpi.US!;
		const p = (y: number) => cpi.values[y - cpi.start]!;
		near(amount(r), (100 / 21.875) * (p(2020) / p(1779)), 1e-3);
		expect(r.ok && r.tier).toBe('C');
		const inflate = r.ok ? r.steps.find((s) => s.operation === 'inflate') : undefined;
		expect(inflate).toMatchObject({ economy: 'US', standIn: 'X-XSD', fromYear: 1779 });
		// Back the other way too, by the target's own route.
		expect(run(100, 'USD', 2020, 'X-USC', 1779, 'itc').ok).toBe(true);
		// Before US prices (1700, McCusker), no route to today.
		expect(run(100, 'X-XSD', 1699, 'USD', 2020, 'cti').ok).toBe(false);
	});

	it('values the Japanese military peso of the Philippines by the Ballantyne scale (R-095)', () => {
		// At par with the peso through 1942 (2 to the dollar); 1944's months average 26.33 to the peso.
		const phj = history.fx['X-PHJ']!;
		near(at(phj, 1942)!, 2, 1e-9);
		near(at(phj, 1944)!, (2 * (4 + 5 + 6 + 9 + 12 + 15 + 20 + 25 + 30 + 40 + 60 + 90)) / 12, 1e-5);
		expect(history.cpi['PH-OCC']).toBeDefined();
	});

	it('takes Switzerland’s prices before 1914 from the Federal Statistical Office (R-102)', () => {
		// Föllmi's consumer prices on 1914 = 100: flat over 1870–1913, where Clio Infra rose 1.78-fold.
		const ch = history.cpi.CH!;
		const v = (y: number) => ch.values[y - ch.start]!;
		expect(ch.start).toBe(1804);
		near(v(1870) / v(1914), 1.0031, 1e-5);
		near(v(1850) / v(1914), 0.6721, 1e-5);
		near(v(1913) / v(1870), 99.9 / 100.31, 1e-5);
	});

	it('rebuilds Chile’s early BIS prices from its yearly rates, not its rounded levels (R-102)', () => {
		// BIS prints 5E-07 for 1929 and 6E-07 for 1933; its rates give 1933 at 129.6% of 1929, as the
		// League of Nations' Santiago index does (Statistical Year-Book 1938/39, Table 122).
		const cl = history.cpi.CL!;
		const v = (y: number) => cl.values[y - cl.start]!;
		near(v(1933) / v(1929), 1.296, 2e-3);
		near(v(1938) / v(1929), 1.691, 2e-3);
	});

	it('corrects Chile’s prices for 1962–1980 and Argentina’s for 2007–2015 (R-192)', () => {
		const at = (e: string, y: number) => history.cpi[e]!.values[y - history.cpi[e]!.start]!;
		const seg = (e: string, y: number) =>
			history.cpi[e]!.segments.find(([a, b]) => a <= y && y <= b)!;
		// Table 4.1, the means of the months: 0.000842892 in 1970, 0.0131633 in 1973 and 8.92756 in 1981.
		near(at('CL', 1981) / at('CL', 1970), 8.92756 / 0.000842892, 1e-3);
		near(at('CL', 1973) / at('CL', 1972), 0.0131633 / 0.00224042, 1e-3);
		// The 1960s: 6.76955e-05 in 1961, 0.000139608 in 1964 and 0.000484542 in 1968.
		near(at('CL', 1968) / at('CL', 1964), 0.000484542 / 0.000139608, 1e-3);
		near(at('CL', 1981) / at('CL', 1961), 8.92756 / 6.76955e-5, 1e-3);
		expect([1961, 1962, 1970, 1973, 1979, 1981].map((y) => seg('CL', y)[3]).join('')).toBe(
			'ABBDBA'
		);
		// San Luis: 122.49 in 2006 and 1231.42 in 2016, on 2003 = 100.
		near(at('AR', 2016) / at('AR', 2006), 1231.42 / 122.49, 1e-4);
		expect([2006, 2007, 2015, 2016].map((y) => seg('AR', y)[3])).toEqual(['A', 'B', 'B', 'A']);
	});

	it('takes Germany’s prices before 1913 from Metz and Pfister (R-192)', () => {
		const s = history.cpi.DE!;
		const at = (y: number) => s.values[y - s.start]!;
		// Metz, 1834 = 100: 128.26 in 1843, 95.65 in 1849.
		near(at(1843) / at(1834), 1.2826, 1e-4);
		near(at(1849) / at(1834), 0.9565, 1e-4);
		// Eight groups of goods at 1913's weights: 65.08 in 1850, 81.28 in 1870, 84.57 in 1881 and 85.03 in 1900 (1913 = 100).
		near(at(1870) / at(1850), 1.24885, 1e-3);
		near(at(1881) / at(1870), 1.04047, 1e-3);
		near(at(1900) / at(1913), 0.85029, 1e-3);
		near(at(1913) / at(1881), 1.18249, 1e-3);
		// Pfister, grams of silver a basket: 666.0 in 1800, 513.4 in 1825; equal steps between 1820's 638.0 and it.
		near(at(1825) / at(1800), 513.4 / 666.0, 1e-4);
		near(at(1823) / at(1820), (513.4 / 638.0) ** 0.6, 1e-4);
		expect([1825, 1850, 1881, 1912].map((y) => tierAt(s, y))).toEqual(['D', 'C', 'C', 'C']);
	});

	it('takes Germany’s prices of 1500–1799 from Pfister, in silver, and allows for each coin’s own (R-192)', () => {
		const s = history.cpi.DE!;
		const at = (y: number) => s.values[y - s.start]!;
		expect(s.start).toBe(1500);
		expect(history.silverPrices).toEqual({ DE: [1500, 1799] });
		// Grams of silver a basket: 212.6 in 1500, 409.3 in 1600, 437.6 in 1700, 542.0 in 1795 and 666.0 in 1800.
		near(at(1600) / at(1500), 409.3 / 212.6, 1e-4);
		near(at(1700) / at(1600), 437.6 / 409.3, 1e-4);
		near(at(1800) / at(1795), 666.0 / 542.0, 1e-4);
		// 1620 and 1760, which Pfister says are probably wrong, lie between their neighbours.
		near(at(1620), Math.sqrt(at(1615) * at(1625)), 1e-4);
		near(at(1760), Math.sqrt(at(1755) * at(1765)), 1e-4);
		expect([1500, 1620, 1799].map((y) => tierAt(s, y))).toEqual(['D', 'D', 'D']);
		// The Reichsthaler kept its silver; the Lübeck mark lost about half between 1550 and 1800.
		const silver = (id: string, y: number) => amount(run(1, 'XAG', y, id, y));
		near(
			amount(run(100, 'X-DEI', 1600, 'X-DEI', 1700)),
			(((100 * 437.6) / 409.3) * silver('X-DEI', 1700)) / silver('X-DEI', 1600),
			1e-4
		);
		near(silver('X-DEI', 1700) / silver('X-DEI', 1600), 1, 0.02);
		const mark = run(1, 'X-DEL', 1550, 'X-DEL', 1800);
		near(amount(mark), ((666.0 / 262.6) * silver('X-DEL', 1800)) / silver('X-DEL', 1550), 1e-4);
		expect(silver('X-DEL', 1800) / silver('X-DEL', 1550)).toBeGreaterThan(1.9);
		expect(mark.ok && mark.steps.flatMap((x) => ('notes' in x && x.notes) || [])).toContainEqual(
			expect.stringContaining('the silver in the coins changed too')
		);
		// From 1800 the prices are in the money of the time: nothing is added.
		near(amount(run(1, 'X-DET', 1800, 'X-DET', 1850)), at(1850) / at(1800), 1e-9);
		// Carried into today's money through each coin's own successor.
		for (const id of ['X-DEI', 'X-DEN', 'X-DET', 'X-DEH', 'X-DEL', 'X-DES', 'X-DEB'])
			expect(run(1, id, id === 'X-DEI' ? 1740 : 1780, 'EUR', 2020), id).toMatchObject({
				ok: true,
				tier: 'D'
			});
		expect(run(1, 'X-DEF', 1650, 'EUR', 2020)).toMatchObject({ ok: true, tier: 'D' });
		// No source gives a changeover for these two: still by British prices.
		for (const id of ['X-DEA', 'X-XRG']) expect(run(1, id, 1600, 'EUR', 2020).ok, id).toBe(false);
	});

	it('takes Chile’s prices before 1928 from Díaz and Wagner (R-192)', () => {
		const cl = history.cpi.CL!;
		const v = (y: number) => cl.values[y - cl.start]!;
		// Table 2.2.1, index C: 171 in 1850, 371 in 1880, 1475 in 1913 and 2891 in 1928.
		near(v(1880) / v(1850), 371 / 171, 1e-4);
		near(v(1928) / v(1880), 2891 / 371, 1e-4);
		near(v(1928) / v(1913), 2891 / 1475, 1e-4);
		const seg = (y: number) => cl.segments.find(([a, b]) => a <= y && y <= b)!;
		expect([1811, 1899, 1900, 1927].map((y) => seg(y)[3]).join('')).toBe('CCBB');
	});

	it('takes Venezuela’s prices for 2014–2017 from Cendas-FVM’s basket (R-192)', () => {
		const ve = history.cpi.VE!;
		const v = (y: number) => ve.values[y - ve.start]!;
		const seg = (y: number) => ve.segments.find(([a, b]) => a <= y && y <= b)!;
		expect([2010, 2011, 2013, 2014, 2015, 2017].map((y) => seg(y)[3]).join('')).toBe('AAACDD');
		expect([2015, 2016, 2017, 2018].map((y) => seg(y)[5]![0]).join('')).toBe('CCCB');
		// The means of the basket's months: 12,294 bolívares in 2013, 22,186 in 2014, 70,381 in 2015.
		near(v(2014) / v(2013), 22186 / 12294, 2e-3);
		near(v(2015) / v(2014), 70381 / 22186, 2e-3);
		// The official index before and after: 152.656 in 2012, 214.695 in 2013; 654.7 times from 2017 to 2018.
		near(v(2013) / v(2012), 214.695 / 152.656, 1e-4);
		near(v(2018) / v(2017), 654.74, 1e-4);
		expect(run(1000, 'VEF', 2010, 'VEF', 2012)).toMatchObject({ tier: 'A' });
		expect(run(1000, 'VEF', 2010, 'VES', 2024)).toMatchObject({ tier: 'C' });
	});

	it('takes Spain’s prices for 1830–1953 from Maluquer de Motes (R-103)', () => {
		// Cuadro A1.4 on 1913 = 100: 85.55 in 1870; 1950 from Cuadro A1.7 (2,212 on 1935 = 416).
		const es = history.cpi.ES!;
		const v = (y: number) => es.values[y - es.start]!;
		near(v(1870) / v(1913), 0.8555, 1e-5);
		near(v(1950) / v(1913), (2212 * 175.43) / 416 / 100, 1e-5);
	});

	it('takes the Netherlands’ prices for 1800–1899 from van Riel (R-185)', () => {
		// "Adaptive manual worker", 1913 = 100: 137.1 in 1800, 87.3 in 1850 and 78.8 in 1900, the join.
		const nl = history.cpi.NL!;
		const v = (y: number) => nl.values[y - nl.start]!;
		near(v(1800) / v(1900), 137.1 / 78.8, 1e-4);
		near(v(1812) / v(1900), 141.6 / 78.8, 1e-4);
		near(v(1850) / v(1900), 87.3 / 78.8, 1e-4);
		near(v(1863) / v(1862), 93 / 100.5, 1e-4); // Clio Infra has a rise of 44%
		for (const [year, tier] of [
			[1794, 'C'],
			[1799, 'C'],
			[1800, 'B'],
			[1899, 'B']
		] as const)
			expect(tierAt(nl, year)).toBe(tier);
	});

	it('carries Dutch prices across 1795–1799 by van Zanden’s index (R-185)', () => {
		const nl = history.cpi.NL!;
		const v = (y: number) => nl.values[y - nl.start]!;
		const mean = (from: number, to: number) => {
			let sum = 0;
			for (let y = from; y <= to; y++) sum += Math.log(v(y));
			return Math.exp(sum / (to - from + 1));
		};
		// His index: 101.244 in 1795 and 85.293 in 1799; means of 96.566 over 1800–1807 and 60.76 over 1750–1794.
		near(v(1795) / v(1799), 101.244 / 85.293, 1e-4);
		near(v(1799) / mean(1800, 1807), 85.293 / 96.566, 1e-4);
		near(mean(1750, 1794) / mean(1800, 1807), 60.76 / 96.566, 1e-4);
		// The yearly course before 1795 is still Clio Infra's.
		near(v(1709) / v(1708), 1.4, 0.01);
	});

	it('takes Spain’s prices for 1501–1800 from New Castile’s, in vellón (R-152)', () => {
		const es = history.cpi.ES!;
		const v = (y: number) => es.values[y - es.start]!;
		expect(es.start).toBe(1501);
		// Reher and Ballesteros, pp. 131–134: 117.7 in 1800 and 134.4 in 1801; 95.9 in 1790.
		near(v(1801) / v(1800), 134.4 / 117.7, 1e-3);
		near(v(1790) / v(1800), 95.9 / 117.7, 1e-4);
		// Before the premium on silver there is one money: 100.0 in 1599, 16.7 in 1501.
		near(v(1599) / v(1501), 100 / 16.7, 1e-4);
		// In vellón the deflation of 1680 shows: silver prices fell 31% in 1681, those in vellón 44%.
		near(v(1681) / v(1680), (76.6 / 111.6) * (0.05068 / 0.06265), 1e-3);
		near(v(1800) / v(1501), (117.7 / 16.7) * (0.094 / 0.03631), 1e-3);
		const seg = (y: number) => es.segments.find(([from, to]) => from <= y && y <= to)!;
		expect([1550, 1551, 1800].map((y) => seg(y)[3])).toEqual(['D', 'C', 'C']);
		expect(history.places?.ES).toEqual([
			{ from: 1501, to: 1800, place: 'New Castile', kind: 'region', measure: 'basket' }
		]);
	});

	it('gives the peso its own prices in 1943–1944, not the military notes’ (R-101)', () => {
		// Manila's index over the Ballantyne scale, month by month: 1943's mean is 261.5 on 1941.
		const ph = history.cpi.PH!;
		const v = (y: number) => ph.values[y - ph.start]!;
		near(v(1943) / v(1941), 2.615, 1e-3);
		near(v(1944) / v(1941), 4.326, 1e-3);
	});

	it('values the occupation dollar of Malaya by the sliding scale of 1948–1949 (R-095)', () => {
		// At par with the Malayan dollar (60 to 7 pounds) in 1942; Singapore's prices for 1943, the
		// mean of Kratoska's twelve months.
		const myj = history.fx['X-MYJ']!;
		near(at(myj, 1942)! / at(history.fx.GBP!, 1942)!, 60 / 7, 1e-5);
		const prices = [
			319.3, 328.0, 321.6, 329.2, 346.1, 420.1, 466.1, 527.2, 556.5, 603.7, 660.3, 762.1
		];
		const cpi = history.cpi['MY-OCC']!;
		near(cpi.values[1943 - cpi.start]!, prices.reduce((a, b) => a + b) / 12, 1e-5);
	});

	it('values the occupation rupee of Burma at par in 1942, then by Rangoon’s prices (R-095)', () => {
		// 1s 6d: 40/3 to the pound, C. Prices: the Bank of Japan's Table 57 (1947), December 1941 =
		// 100, quarterly, months between filled log-linearly; 1943 is the mean of its twelve months.
		const mmj = history.fx['X-MMJ']!;
		near(at(mmj, 1942)! / at(history.fx.GBP!, 1942)!, 40 / 3, 1e-5);
		expect(mmj.start).toBe(1942);
		const pts: [number, number][] = [
			[-1, 100],
			[14, 705],
			[17, 900],
			[20, 1253],
			[23, 1718],
			[26, 2629]
		];
		const value = (n: number) => {
			const i = pts.findIndex(([m]) => m >= n);
			const [a, va] = pts[i - 1]!;
			const [b, vb] = pts[i]!;
			return n === b ? vb : va * (vb / va) ** ((n - a) / (b - a));
		};
		const months1943 = Array.from({ length: 12 }, (_, k) => value(12 + k));
		const cpi = history.cpi['MM-OCC']!;
		near(cpi.values[1943 - cpi.start]!, months1943.reduce((a, b) => a + b) / 12, 1e-5);
		expect(cpi.start).toBe(1942);
	});

	it('values the new emission of 1780 at par, then by Massachusetts’s scale (R-093)', () => {
		// 1780 at par, D; 1781 the scale's mean over its days, 27 February – 1 October (Felt, p. 196):
		// 63 days at 1⅞, 24 at 2¼, 21 at 3, 108 at 4.
		near(amount(run(1, 'X-XSD', 1780, 'X-USN', 1780, 'cti')), 1, 1e-4);
		expect(run(1, 'X-XSD', 1780, 'X-USN', 1780, 'cti')).toMatchObject({ tier: 'D' });
		const mean = (63 * 1.875 + 24 * 2.25 + 21 * 3 + 108 * 4) / 216;
		near(amount(run(1, 'X-XSD', 1781, 'X-USN', 1781, 'cti')), mean, 1e-4);
		expect(run(1, 'X-XSD', 1781, 'X-USN', 1781, 'cti')).toMatchObject({ tier: 'D' });
		expect(history.lineage.find((l) => l.from === 'X-USC' && l.to === 'X-USN')).toMatchObject({
			ratio: 40,
			informational: true
		});
	});

	it('values Hong Kong’s military yen by the ordinance of 1948 (R-095)', () => {
		// HK$800 for 1,000 yen through 1942, at 16 Hong Kong dollars to the pound: 20 yen to the pound.
		const hkj = history.fx['X-HKJ']!;
		expect(at(hkj, 1941) ?? null).toBeNull();
		near(at(hkj, 1942)! / at(history.fx.GBP!, 1942)!, 20, 1e-5);
		expect(run(100, 'X-HKJ', 1942, 'USD', 1942, 'cti')).toMatchObject({ tier: 'C' });
		// 1944's twelve months.
		const hk = [260, 200, 160, 120, 120, 90, 80, 60, 48, 40, 32, 24];
		near(
			at(hkj, 1944)! / at(history.fx.GBP!, 1944)!,
			hk.map((v) => (1000 / v) * 16).reduce((a, b) => a + b) / 12,
			1e-5
		);
		expect(run(100, 'X-HKJ', 1944, 'USD', 1944, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('values the Siberian rouble through the yen by Pogrebetsky’s Vladivostok means (R-096)', () => {
		// 1919: April–December's mean, 526.11 / 9 roubles to the yen (p. 30).
		const rus = history.fx['X-RUS']!;
		near(at(rus, 1919)! / at(history.fx.JPY!, 1919)!, 526.11 / 9, 1e-5);
		expect(run(100, 'X-RUS', 1919, 'USD', 1919, 'cti')).toMatchObject({ tier: 'D' });
		expect(at(rus, 1918) ?? null).toBeNull();
	});

	it('values the Fijian pound and the New Hebrides franc through their devaluations (R-129)', () => {
		const of = (id: string, y: number) => at(history.fx[id]!, y)!;
		const tier = (id: string, y: number, t: string) =>
			expect(run(100, id, y, 'USD', y, 'cti'), `${id} ${y}`).toMatchObject({ ok: true, tier: t });
		// Fiji: with the Australian pound in 1930, then £F111 to £100 but for ten weeks of 1933.
		near(of('X-FJP', 1929) / of('GBP', 1929), 1, 1e-4);
		near(of('X-FJP', 1930) / of('X-AUP', 1930), 1, 1e-4);
		tier('X-FJP', 1930, 'C');
		for (const y of [1931, 1932, 1934, 1940, 1945, 1948])
			near(of('X-FJP', y) / of('GBP', y), 1.11, 1e-4);
		tier('X-FJP', 1932, 'B');
		near(of('X-FJP', 1933) / of('GBP', 1933), 1.1357, 1e-4);
		tier('X-FJP', 1933, 'C');
		// The New Hebrides: the Free French franc, and the CFP franc's 49.6 to the dollar.
		for (const y of [1941, 1943]) near(of('X-NHF', y) / of('GBP', y), 176.625, 1e-4);
		for (const y of [1944, 1945]) near(of('X-NHF', y) / of('GBP', y), 200, 1e-4);
		near(of('X-NHF', 1945), of('XPF', 1946), 2e-3);
		// Tonga: a nominal par, then fixed to the Australian pound under the act of 1935.
		near(of('X-TON', 1930) / of('GBP', 1930), 1, 1e-4);
		tier('X-TON', 1930, 'C');
		near(of('X-TON', 1932) / of('GBP', 1932), 1, 1e-4);
		tier('X-TON', 1932, 'D');
		near(of('X-TON', 1936) / of('GBP', 1936), 1.25, 1e-4);
		tier('X-TON', 1936, 'C');
		near(of('X-TON', 1940) / of('GBP', 1940), 1.25, 1e-4);
		// New South Wales currency: one plus the premium on sterling, then dollars of 5s for 4s 4d.
		for (const [y, rate] of [
			[1809, 1.25],
			[1811, 1.2],
			[1812, 1.3375],
			[1813, 1.4375],
			[1814, 1.25],
			[1815, 1.4375],
			[1823, 1.25],
			[1824, 1.1504],
			[1825, 1.1462],
			[1827, 60 / 52]
		] as const)
			near(of('X-AUC', y) / of('GBP', y), rate, 1e-4);
		tier('X-AUC', 1809, 'D');
		tier('X-AUC', 1812, 'C');
		tier('X-AUC', 1823, 'D');
		// Sterling at its usual premium of 20% in the years without a figure (R-174).
		for (const y of [1805, 1810]) near(of('X-AUC', y) / of('GBP', y), 1.2, 1e-4);
		expect(history.lineage.find((l) => l.from === 'X-AUC' && l.to === 'X-GBP-AU')).toMatchObject({
			ratio: 60 / 52,
			date: '1829-08-15',
			tier: 'C'
		});
		tier('X-NHF', 1941, 'C');
	});

	it('values the missing American currencies (R-129)', () => {
		const of = (id: string, y: number) => at(history.fx[id]!, y)!;
		const one = (from: string, y: number, to: string) => amount(run(1, from, y, to, y, 'cti'));
		const tier = (id: string, y: number, t: string) =>
			expect(run(100, id, y, 'USD', y, 'cti'), `${id} ${y}`).toMatchObject({ ok: true, tier: t });
		const link = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to)!;

		// Nova Scotia: the sovereign at 25 shillings, then at five dollars.
		near(of('X-NSC', 1800) / of('GBP', 1800), 10 / 9, 1e-4);
		near(of('X-NSC', 1850) / of('GBP', 1850), 1.25, 1e-4);
		near(of('X-NSD', 1865) / of('GBP', 1865), 5, 1e-4);
		expect(link('X-NSC', 'X-NSD')).toMatchObject({ ratio: 0.25, tier: 'A' });
		expect(link('X-NSD', 'CAD')).toMatchObject({ ratio: 75 / 73, date: '1871-07-01' });
		// Prince Edward Island: not Wikipedia's 4.866 dollars, which is the pound sterling.
		near(of('X-PEC', 1850) / of('GBP', 1850), 1.5, 1e-4);
		near(of('X-PEC', 1825) / of('GBP', 1825), 1.1556, 1e-3);
		tier('X-PEC', 1825, 'D');
		near(of('X-PEC', 1828) / of('GBP', 1828), 4 / 3, 1e-4);
		near(of('X-PEC', 1830) / of('GBP', 1830), 1.32, 1e-4);
		tier('X-PEC', 1830, 'C');
		near(of('X-PEC', 1833) / of('GBP', 1833), 1.325, 1e-4);
		near(of('X-PEC', 1834) / of('GBP', 1834), 1.44, 1e-4);
		near(of('X-PEC', 1835) / of('GBP', 1835), 1.45, 1e-4);
		near(of('X-PEC', 1837) / of('GBP', 1837), 13 / 9, 1e-4);
		near(of('X-PEC', 1845) / of('GBP', 1845), 1.5, 1e-4);
		near(1 / link('X-PEC', 'CAD').ratio, 3.24, 1e-6);

		// New France: four livres of the country to three of France, then par, then six to the dollar.
		near(one('X-CAL', 1700, 'X-XLT'), 0.75, 1e-3);
		near(one('X-CAL', 1740, 'X-XLT'), 1, 1e-3);
		near(1 / one('X-CAL', 1780, 'X-XSD'), 6, 1e-3);
		near(of('X-CAL', 1830), 6, 1e-6);
		near(1 / one('X-CAL', 1762, 'X-XSD'), 6, 1e-3); // the governor's tariff of October 1760
		// 24 to the Halifax pound, near the market rate of the Canadian pound.
		near(one('X-CAP', 1830, 'X-CAL'), 24, 0.1);

		// Buenos Aires: the exchange's yearly price of the gold onza (Agote 1887), 122.5 to the pound from 1867.
		const onza = (y: number) => (of('X-ARC', y) / of('GBP', y)) * 3.22638;
		near(onza(1830), 118, 1e-3);
		near(onza(1840), 374.06, 1e-3);
		near(onza(1841), 308.1, 1e-3); // the months' mean: the printed 353 doesn't fit them
		near(onza(1863), 427, 1e-3);
		near(of('X-ARC', 1878) / of('GBP', 1878), 31.97 * 4.9, 1e-3);
		near(of('X-ARC', 1880) / of('GBP', 1880), 30.17 * 4.9, 1e-3); // not Clio Infra's 1.04, in gold pesos
		tier('X-ARC', 1855, 'B');
		near(of('X-ARC', 1870) / of('GBP', 1870), 122.5, 1e-4);
		for (let y = 1826; y <= 1881; y++) expect(of('X-ARC', y), `X-ARC ${y}`).toBeGreaterThan(0);
		expect(link('X-ARC', 'ARM')).toMatchObject({ ratio: 25, date: '1881-11-04' });

		// Suriname: 55 stuivers to the Spanish dollar, then the cards' fall.
		near(1 / one('X-SRC', 1780, 'X-XSD'), 2.75, 1e-3);
		tier('X-SRC', 1799, 'C');
		near(of('X-SRC', 1811) / of('GBP', 1811), 48, 1e-4);
		near(of('X-SRC', 1826) / of('NLG', 1826), 3.1, 1e-4);
		near(of('X-SRC', 1806) / of('GBP', 1806), 24, 1e-4);
		tier('X-SRC', 1806, 'D'); // the year is a later scholar's reading
		near(of('X-SRC', 1807) / of('GBP', 1807), 24, 1e-4);
		near(of('X-SRC', 1813) / of('GBP', 1813), 25, 1e-4);
		near(of('X-SRC', 1824) / of('NLG', 1824), 3, 1e-4);
		near(of('X-SRC', 1795) / of('NLG', 1795), 1.2, 1e-4);
		tier('X-SRC', 1795, 'D');
		near(of('X-SRC', 1800) / of('GBP', 1800), 12.6, 1e-4);
		near(of('X-SRC', 1816) / of('NLG', 1816), 1.58, 1e-4); // the year's, not 1.25 at the handover
		near(of('X-SRC', 1821) / of('NLG', 1821), 2.5, 1e-4); // not Wolbers's 1.82
		near(of('X-SRC', 1823) / of('NLG', 1823), 2.8, 1e-4);
		tier('X-SRC', 1823, 'C'); // B to the Dutch guilder, whose own rate is C
		// Estimates on an even fall between the dated rates (R-136).
		near(of('X-SRC', 1804) / of('GBP', 1804), Math.sqrt(12.6 * 24), 1e-4);
		near(of('X-SRC', 1809) / of('GBP', 1809), Math.sqrt(24 * 48), 1e-4);
		near(of('X-SRC', 1815) / of('NLG', 1815), Math.sqrt(1.5), 1e-4);
		for (const y of [1803, 1804, 1805, 1808, 1809, 1810, 1815]) tier('X-SRC', y, 'D');

		// Texas: the notes' price in cents, then taken for taxes at par in the Union.
		near(of('X-TXD', 1839), 1 / 0.375, 1e-4);
		near(of('X-TXD', 1844), 1 / 0.755, 1e-4);
		near(of('X-TXD', 1846), 1, 1e-6);
		near(one('X-TXD', 1839, 'USD'), 0.375, 1e-4);
		tier('X-TXD', 1842, 'D');
		near(one('X-TXD', 1840, 'USD'), 0.1889, 1e-3);
		expect(link('X-TXD', 'USD')).toMatchObject({ ratio: 1, informational: true });
	});

	it('values the missing Asian and African currencies (R-119)', () => {
		const of = (id: string, y: number) => at(history.fx[id]!, y)!;
		const usd = (id: string, y: number) => run(100, id, y, 'USD', y, 'cti');
		near(of('X-INO', 1909) / of('INR', 1909), 7 / 6, 1e-4); // 115 to 116 for 100 in 1909
		near(of('X-INO', 1949) / of('INR', 1949), 1.16625, 2e-3); // 116-8-0 to 116-12-0, from another source
		expect(usd('X-INO', 1909)).toMatchObject({ tier: 'C' });
		// The Indian rupee isn't Hyderabad's under a new name: its own rate goes on before 1959.
		near(of('INR', 1949), 3.6093, 1e-3);
		// The rate swung between 106 and 129 in 1899–1903: the middle, at tier D (R-174).
		expect(usd('X-INO', 1902)).toMatchObject({ tier: 'D' });
		near(of('X-KRJ', 1895) / of('JPY', 1895), 5, 1e-4);
		near(of('X-KRJ', 1905) / of('JPY', 1905), 10.175, 1e-4);
		// Nickel coin in Seoul, from a chart of its market rate (R-174).
		for (const [y, yang] of [
			[1897, 5],
			[1898, 5.1],
			[1899, 5.9],
			[1900, 6.45],
			[1901, 6.96],
			[1902, 8.92],
			[1903, 9.81],
			[1904, 10.2]
		] as const) {
			near(of('X-KRJ', y) / of('JPY', y), yang, 1e-4);
			expect(tierAt(history.fx['X-KRJ']!, y)).toBe(y === 1897 ? 'C' : 'D');
		}
		near(of('X-KRW', 1907), of('JPY', 1907), 1e-5);
		near(of('INR', 1896) / of('X-TZS', 1896), 2.125, 1e-4); // 2 rupees 2 annas
		near(of('X-TZZ', 1920), of('INR', 1920), 1e-5);
		near(of('X-KER', 1913), of('INR', 1913), 1e-5);
		near(of('X-XTB', 1906) / of('INR', 1906), 3, 1e-4);
		// Menelik's dollar by its silver: “about 2s.” in 1913, within 6%.
		const grams = amount(run(1, 'X-ETM', 1913, 'XAG', 1913, 'cti')) * 31.1034768;
		near(grams, 23.442625, 1e-4);
		near(amount(run(1, 'X-ETM', 1913, 'GBP', 1913, 'cti')), 0.1, 0.06);
	});

	it('values the srang by the tangka, and by the rate it was called in at (R-166)', () => {
		const of = (id: string, y: number) => at(history.fx[id]!, y)!;
		near(of('X-XTS', 1910) / of('INR', 1910), 0.525, 1e-4); // 3½ tangkas to the rupee, 6⅔ to the srang
		near(of('X-XTS', 1959) / of('CNY', 1959), 50, 1e-4);
		// Evenly between 3.75 to the rupee in 1937 and 8.04 in 1947 (R-174).
		near(of('X-XTS', 1942) / of('INR', 1942), Math.sqrt(3.75 * 8.04), 1e-3);
		expect(run(1, 'X-XTS', 1910, 'INR', 1910, 'cti')).toMatchObject({ tier: 'C' });
		expect(history.lineage.some((l) => l.from === 'X-XTB' && l.to === 'CNY')).toBe(false);
	});

	it('values Vietnam’s quan and the tengas of Bukhara, Khiva and Kokand (R-124)', () => {
		const of = (id: string, y: number) => at(history.fx[id]!, y)!;
		const usd = (id: string, y: number) => run(100, id, y, 'USD', y, 'cti');
		// Strings to the piastre: they fell and rose, and the years between have no value.
		near(of('X-VNQ', 1865), of('X-FRR', 1865), 1e-5);
		near(of('X-VNQ', 1894) / of('X-ICP', 1894), 8, 1e-4);
		near(of('X-VNQ', 1934) / of('X-ICP', 1934), 6.5, 1e-4);
		expect(usd('X-VNQ', 1839)).toMatchObject({ tier: 'D' });
		expect(usd('X-VNQ', 1894)).toMatchObject({ tier: 'C' });
		near(of('X-VNQ', 1896) / of('X-ICP', 1896), 8, 1e-4);
		expect(usd('X-VNQ', 1896)).toMatchObject({ tier: 'C' });
		// Annam's run, joined where the two regions agreed. Tonkin's string rose to 2 to the piastre.
		for (const [y, strings, tier] of [
			[1895, 8, 'D'],
			[1898, 8, 'D'],
			[1899, 8, 'C'],
			[1900, 8, 'D'],
			[1901, 7.5, 'D'],
			[1903, 7, 'D'],
			[1908, 7, 'D'],
			[1910, 7, 'C'],
			[1911, 7, 'D'],
			[1912, 8, 'D'],
			[1913, 7, 'D'],
			[1920, 7, 'D'],
			[1924, 6, 'D'], // between Huế and Hà Tĩnh
			[1925, 6.5, 'D'],
			[1931, 6.5, 'D'],
			[1932, 6.5, 'C'], // around Huế
			[1939, 4.5, 'D']
		] as const) {
			near(of('X-VNQ', y) / of('X-ICP', y), strings, 1e-4);
			expect(usd('X-VNQ', y), `quan ${y}`).toMatchObject({ tier });
		}
		// Cochinchina in francs, then strings to the dollar or piastre; one region at a time.
		for (const [y, id, strings, tier] of [
			[1850, 'X-FRR', 1, 'D'],
			[1855, 'X-FRR', 1 / 1.1, 'D'],
			[1858, 'X-FRR', 1 / 1.2, 'D'],
			[1860, 'X-FRR', 1, 'D'],
			[1861, 'MXP', 4.5, 'C'],
			[1862, 'MXP', 5, 'C'],
			[1870, 'X-FRR', 1 / 0.95, 'D'],
			[1871, 'X-FRR', 1 / 0.9, 'C'],
			[1876, 'MXP', 6.5, 'D'],
			[1880, 'MXP', 7, 'D'],
			[1881, 'MXP', 400 / 60, 'C'],
			[1882, 'MXP', 7.15, 'D'],
			[1884, 'MXP', 7.3, 'D'],
			[1888, 'MXP', 6.9, 'D'],
			[1892, 'X-ICP', 7.5, 'D'],
			[1936, 'X-ICP', 6, 'D']
		] as const) {
			near(of('X-VNQ', y) / of(id, y), strings, 1e-4);
			expect(usd('X-VNQ', y), `quan ${y}`).toMatchObject({ tier });
		}
		// One region from 1896, so no year's rate is more than a third from the last's.
		for (let y = 1896; y <= 1939; y++) {
			const step = of('X-VNQ', y) / of('X-ICP', y) / (of('X-VNQ', y - 1) / of('X-ICP', y - 1));
			expect(Math.max(step, 1 / step), `quan ${y}`).toBeLessThan(1.34);
		}
		// Kopeks to the tenga. Bukhara's fell to a fixed 15; Khiva's stayed at 20.
		const kopeks = (id: string, y: number) => (100 * of('X-RUE', y)) / of(id, y);
		near(kopeks('X-UZB', 1841), 19.52, 1e-3);
		near(kopeks('X-UZB', 1872), 20, 1e-4);
		near(kopeks('X-UZB', 1895), 15, 1e-4);
		near(kopeks('X-UZB', 1910), 15, 1e-4);
		expect(usd('X-UZB', 1910)).toMatchObject({ tier: 'B' });
		near(kopeks('X-UZV', 1858), 20, 0.03); // from 7 pence, another source
		near(kopeks('X-UZV', 1873), 20, 1e-4);
		near(kopeks('X-UZV', 1910), 20, 1e-4);
		near(amount(run(1, 'X-UZV', 1819, 'XAG', 1819, 'cti')) * 31.1034768, 2.571, 1e-3);
		near(kopeks('X-UZQ', 1866), 20, 1e-4);
		near(kopeks('X-UZQ', 1874), 20, 1e-4);
		// Fixed by Russia (B), but the ruble's own rate that year is C.
		expect(usd('X-UZQ', 1874)).toMatchObject({ tier: 'C' });
		// The gaps filled from travellers, Becker and the khanate's notes.
		near((240 * of('GBP', 1840)) / of('X-UZV', 1840), 6, 1e-4); // pence
		near(of('X-FRR', 1863) / of('X-UZV', 1863), 0.75, 1e-4); // francs
		near(kopeks('X-UZV', 1870), 350 / 16, 1e-4);
		near(kopeks('X-UZV', 1882), 20, 1e-4);
		// Pochekaev: the fall of 1893; then estimates between the market's rates.
		for (const [y, k] of [
			[1891, 17.28],
			[1893, 14],
			[1888, 18],
			[1896, 14],
			[1898, 16],
			[1899, 18]
		] as const) {
			near(kopeks('X-UZV', y), k, 1e-4);
			expect(usd('X-UZV', y), `Khiva ${y}`).toMatchObject({ tier: 'D' });
		}
		near(kopeks('X-UZB', 1893), 18, 1e-4);
		near(kopeks('X-UZV', 1902), 19.5, 1e-4);
		near(kopeks('X-UZV', 1918), 20, 1e-4);
		near(kopeks('X-UZV', 1920), 20, 1e-4);
		expect(usd('X-UZV', 1920)).toMatchObject({ tier: 'D' });
		near(kopeks('X-UZB', 1916), 15, 1e-4);
		near(kopeks('X-UZB', 1896), 16, 1e-4);
		near(of('X-UZB', 1918) / of('X-RUE', 1918), 6.67, 1e-3); // Salimbek: 100 rubles, 667 tenga
		expect(usd('X-UZB', 1918)).toMatchObject({ tier: 'C' });
		for (const [id, y] of [
			['X-UZB', 1834],
			['X-UZB', 1897],
			['X-UZV', 1878],
			['X-UZB', 1893],
			['X-UZV', 1915]
		] as const)
			expect(usd(id, y), `${id} ${y}`).toMatchObject({ tier: 'D' });
		// Nebolsin's coins of about 1850, and the years between equal or close rates.
		for (const [id, y, k, tier] of [
			['X-UZB', 1845, 20, 'D'],
			['X-UZB', 1850, 20, 'C'],
			['X-UZB', 1862, 20, 'D'],
			['X-UZQ', 1850, 20, 'C'],
			['X-UZQ', 1860, 20, 'D'],
			['X-UZV', 1843, 20, 'D'], // the white tenga, after the black one's 12½
			['X-UZV', 1849, 20, 'D'],
			['X-UZV', 1850, 346.5 / 16, 'C'],
			['X-UZV', 1855, 21, 'D'],
			['X-UZV', 1860, 20, 'D'],
			['X-UZV', 1866, 20, 'D'],
			['X-UZV', 1871, 21, 'D'],
			['X-UZV', 1885, 19, 'D'],
			// The Turkestan Collection: market rates, in paper rubles.
			['X-UZB', 1877, 21, 'C'],
			['X-UZB', 1878, 29, 'C'],
			['X-UZB', 1879, 29.5, 'C'],
			['X-UZB', 1882, 27, 'D'],
			['X-UZB', 1884, 25, 'C'],
			['X-UZB', 1885, 23, 'C'],
			['X-UZB', 1887, 1200 / 49, 'C'],
			['X-UZB', 1889, 22, 'D'],
			['X-UZV', 1894, 14.5, 'C'],
			['X-UZV', 1895, 40 / 3, 'C'],
			['X-UZV', 1897, 100 / 6.875, 'C'],
			['X-UZV', 1901, 19.5, 'C'],
			['X-UZQ', 1841, 1282 / 73.5, 'C'],
			['X-UZQ', 1845, 19, 'D']
		] as const) {
			near(kopeks(id, y), k, 1e-4);
			expect(usd(id, y), `${id} ${y}`).toMatchObject({ tier });
		}
		// The emir's paper in the middle of 1919: 4% of a coin of 2.88 g.
		near(amount(run(1, 'X-UZB', 1919, 'XAG', 1919, 'cti')) * 31.1034768, 2.88 * 0.04, 1e-3);
		expect(usd('X-UZB', 1919)).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-UZB', 1920, 'XAG', 1920, 'cti')) * 31.1034768, 2.88 * 0.01, 1e-3);
		expect(usd('X-UZB', 1920)).toMatchObject({ tier: 'D' });
		// Before the dollar's rates: the coin's silver.
		for (const y of [1785, 1788, 1790])
			near(amount(run(1, 'X-UZB', y, 'XAG', y, 'cti')) * 31.1034768, 3.36 * 0.96, 1e-3);
		// White at Saigon, Crawfurd's assayed ingot and Meyendorff at Bukhara; grams of silver to the coin.
		for (const [id, y, grams, tier] of [
			['X-VNQ', 1819, 12.02, 'C'],
			['X-VNQ', 1821, 24.04 / 1.9, 'D'],
			['X-VNQ', 1822, 13.392, 'C'],
			// Izzet Ullah in 1813: 21 tenga to the tilla at Bukhara, 150 of plated copper at Kokand.
			['X-UZB', 1789, 3.36 * 0.96, 'D'],
			['X-UZB', 1812, 3.36 * 0.96, 'D'],
			['X-UZB', 1813, 3.42, 'D'],
			['X-UZQ', 1813, (3.42 * 21) / 150, 'D'],
			['X-UZQ', 1814, (3.42 * 21) / 150, 'D'],
			['X-UZQ', 1819, (3.42 * 21) / 150, 'D'], // still the plated coin
			['X-UZQ', 1820, 3.35, 'D'],
			['X-UZQ', 1828, 3.35, 'D'],
			['X-UZQ', 1829, 3.14, 'D'],
			['X-UZQ', 1840, 3.14, 'D'],
			['X-UZB', 1827, 3.5, 'D'],
			['X-UZB', 1838, 3.56, 'D']
		] as const) {
			near(amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768, grams, 1e-3);
			expect(usd(id, y), `${id} ${y}`).toMatchObject({ tier });
		}
		near(of('X-FRR', 1820) / of('X-UZB', 1820), 0.76, 1e-4); // francs
		expect(usd('X-UZB', 1820)).toMatchObject({ tier: 'C' });
		// Strings to the Spanish dollar of 24.04 g: Bissachère, Roberts, Itier and Gutzlaff, with estimates between.
		for (const [y, strings, tier] of [
			[1812, 2, 'D'],
			[1830, 2, 'D'],
			[1833, 2.2, 'D'],
			[1836, 2.7, 'D'],
			[1842, 3.1, 'D'],
			[1845, 3, 'C'],
			[1847, 2.9, 'D'],
			[1849, 2.811, 'C']
		] as const) {
			near(24.04 / (amount(run(1, 'X-VNQ', y, 'XAG', y, 'cti')) * 31.1034768), strings, 1e-3);
			expect(usd('X-VNQ', y), `quan ${y}`).toMatchObject({ tier });
		}
		// Basiner at Khiva: 8 black tenga to the silver ruble.
		near(kopeks('X-UZV', 1841), 13.5, 1e-4);
		near(kopeks('X-UZV', 1842), 12.5, 1e-4);
		expect(usd('X-UZV', 1842)).toMatchObject({ tier: 'C' });
		for (const [y, tier] of [
			[1830, 'D'],
			[1838, 'C']
		] as const) {
			near(amount(run(1, 'X-UZV', y, 'XAG', y, 'cti')) * 31.1034768, 2.571, 1e-3);
			expect(usd('X-UZV', y), `Khiva ${y}`).toMatchObject({ tier });
		}
	});

	it('follows local prices in Indochina 1910–42 and at Katta-Kurgan 1862–71 (R-124)', () => {
		const vn = history.cpi.VN!;
		// Saigon's 1942 is 1.59 times its 1929 (League of Nations), 1931 0.93 times.
		near(at(vn, 1942)! / at(vn, 1931)!, 159 / 93, 1e-4);
		near(at(vn, 1925)! / at(vn, 1914)!, 1.59, 1e-4);
		near(at(vn, 1922)! / at(vn, 1910)!, 138 / 99, 1e-4);
		expect(run(100, 'X-ICP', 1925, 'X-ICP', 1934)).toMatchObject({ ok: true, tier: 'C' });
		// Indochina's prices are in piastres: the quan is converted first, never inflated on its own.
		expect(run(100, 'X-VNQ', 1933, 'X-VNQ', 1934)).toMatchObject({ ok: false });
		expect(run(100, 'X-VNQ', 1933, 'X-ICP', 1940, 'cti')).toMatchObject({ ok: true });
		const uz = history.cpi.UZ!;
		near(
			at(uz, 1871)! / at(uz, 1862)!,
			((8 / 1.6) * (4 / 1.4) * (11.2 / 7) * (2.8 / 2.2) * (7.2 / 3.3)) ** (1 / 5),
			1e-4
		);
		expect(run(100, 'X-UZB', 1862, 'X-UZB', 1871)).toMatchObject({ ok: true, tier: 'D' });
		expect(run(100, 'X-UZB', 1871, 'UZS', 2020)).toMatchObject({ ok: false });
	});

	it('takes the Saudi riyal back to 1928 by dated rates (R-119)', () => {
		const sar = history.fx.SAR!;
		near(at(sar, 1928)! / at(history.fx.GBP!, 1928)!, 10, 1e-4);
		near(at(sar, 1943)!, 1 / 0.3, 1e-4);
		expect(run(100, 'SAR', 1943, 'USD', 1943, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(100, 'SAR', 1928, 'USD', 1928, 'cti')).toMatchObject({ tier: 'C' });
		near(at(sar, 1952)!, 3.75, 1e-9); // unchanged
	});

	it('fills years without a rate, 1903–51, from dated reports (R-174)', () => {
		const table: [string, string, number, number, string][] = [
			['THB', 'GBP', 1903, 18.67, 'C'],
			['THB', 'GBP', 1904, 18.025, 'C'],
			['THB', 'GBP', 1905, 17.239, 'D'],
			['THB', 'GBP', 1906, 15.338, 'C'],
			['THB', 'GBP', 1907, 13.914, 'C'],
			['SAR', 'USD', 1931, 2.893, 'D'],
			['SAR', 'USD', 1932, 3.699, 'C'],
			['SAR', 'USD', 1933, 3.598, 'C'], // 22 to the gold pound, not the pound sterling
			['SAR', 'USD', 1934, 2.852, 'C'],
			['SAR', 'USD', 1937, 2.427, 'C'],
			['SAR', 'USD', 1939, 3.216, 'C'],
			['SAR', 'USD', 1942, 3.713, 'C'],
			['SAR', 'USD', 1945, 3.077, 'D'],
			['SAR', 'USD', 1946, 3.769, 'B'],
			['SAR', 'USD', 1951, 3.704, 'B'],
			['X-IRQ', 'GBP', 1913, 54.375, 'C'],
			['X-IRQ', 'GBP', 1916, 43.5, 'C'],
			['X-IRQ', 'GBP', 1918, 27.75, 'C'],
			['X-IRQ', 'GBP', 1920, 29.91, 'C'],
			['X-OTL', 'USD', 1915, 0.2274, 'C'],
			['X-OTL', 'USD', 1917, 0.8291, 'D'],
			['X-OTL', 'GBP', 1919, 3.65, 'C'],
			['X-OTL', 'GBP', 1920, 4.333, 'C'],
			['X-BCF', 'GBP', 1916, 25.5, 'B'],
			['X-INO', 'INR', 1955, 7 / 6, 'C'],
			['X-INL', 'INR', 1947, 28.5 / 28, 'B'],
			['X-INL', 'INR', 1949, 28.5 / 28, 'C'],
			// The second pass. The Statesman's Year-Book of 1896, p. 814: 33½, 34, 33, 35, 38 and 50 krans.
			['X-IRQ', 'GBP', 1840, 20, 'D'],
			['X-IRQ', 'GBP', 1886, 33.5, 'C'],
			['X-IRQ', 'GBP', 1889, 33.25, 'C'],
			['X-IRQ', 'GBP', 1893, 47, 'C'],
			['X-IRQ', 'GBP', 1895, 51.5, 'C'],
			['X-OTL', 'GBP', 1872, 1.1009, 'D'],
			['X-INO', 'INR', 1870, 1.16906, 'C'], // 116-14-6 to 100
			['X-INO', 'INR', 1876, 1.14807, 'C'], // 114-12-11
			['X-INO', 'INR', 1893, 1.22, 'D'],
			['X-INO', 'INR', 1902, 1.16936, 'D'], // between 106 and 129
			['X-RSN', 'X-FRR', 1870, 1, 'C'],
			['X-REF', 'X-FRR', 1865, 1.052, 'D'],
			['X-REF', 'X-FRR', 1940, 1.005, 'D'],
			['NPR', 'INR', 1935, 1.37346, 'D'],
			// The third pass. Kabuli rupees by the Indian: 8 annas, then 7 annas 9 pies.
			['X-AFR', 'INR', 1899, 2, 'C'],
			['X-AFR', 'INR', 1908, 2, 'C'],
			['X-AFR', 'INR', 1911, 16 / 7.75, 'C'],
			['X-AFR', 'INR', 1916, 16 / 7.75, 'D'],
			['X-XTB', 'INR', 1900, 3, 'D'],
			['X-XTB', 'INR', 1909, 3.5, 'C'],
			['X-XTB', 'INR', 1919, 3, 'C'],
			['X-XTB', 'INR', 1923, 5, 'C'],
			['X-XTB', 'INR', 1932, 24, 'C'],
			['X-XTB', 'INR', 1937, 25, 'C'],
			['X-XTS', 'INR', 1937, 3.75, 'C'], // 25 ÷ 6⅔
			['X-XTS', 'XAG', 1947, 50 / 3.33 / (24.44 / 31.1034768), 'D'],
			['X-VNO', 'USD', 1956, 2940, 'D'],
			['X-VNH', 'USD', 1970, 2.94118, 'D'],
			['X-VNH', 'USD', 1976, 2.79, 'C'],
			['X-VNH', 'USD', 1977, 2.54, 'C'],
			['X-VNH', 'USD', 1978, 2.17, 'D'],
			['X-VNL', 'USD', 1978, 1.736, 'D'],
			// Koris to the rupee, the middle of 416–450, 259–315 and 234½–265 to 100.
			['X-INB', 'INR', 1890, 3.79, 'D'],
			['X-INB', 'INR', 1908, 4.33, 'D'],
			['X-INB', 'INR', 1914, 2.87, 'D'],
			['X-INB', 'INR', 1917, 2.4975, 'D'],
			// The fourth pass. The State Bank's rouble: the mean of the first of each month.
			['X-SUB', 'USD', 1931, 1.9434, 'D'],
			['X-SUB', 'USD', 1933, 1.60914, 'D'],
			['X-SUB', 'USD', 1936, 5.0537, 'D'], // from April
			['X-SUB', 'USD', 1946, 5.3, 'D'],
			['X-SUL', 'USD', 1949, 5.3, 'D'],
			['MNT', 'X-SUB', 1929, 1, 'D'],
			['MNT', 'X-SUB', 1932, 1, 'E'],
			['MNT', 'X-SUB', 1935, 1, 'D'],
			// Yuan on the open market in Chungking.
			['X-CNU', 'USD', 1942, 31.777, 'D'],
			['X-CNU', 'USD', 1943, 69.167, 'D'],
			['X-CNU', 'USD', 1944, 256.71, 'D'],
			['X-CNU', 'USD', 1945, 1589.55, 'D'], // 542, 3,000, 800 and 1,350, joined up
			['X-CNU', 'USD', 1946, 2614.5, 'D'], // prices more than doubled
			['X-CNU', 'USD', 1948, 1_084_014, 'E'],
			// Athens: 130,870 and 486,053 drachmas to the sovereign.
			['X-GRR', 'XAU', 1941, 9876.1 / 0.23542, 'D'],
			['X-GRC', 'XAU', 1945, 25_348 / 0.23542, 'D'],
			// The fifth pass. Shanghai's free market, by the Swiss franc and by gold.
			['X-CNN', 'USD', 1942, ((7.955 + 8.5733) / 2) * 4.3, 'D'],
			['X-CNN', 'USD', 1943, 129.706, 'D'],
			['X-CNN', 'USD', 1944, (433 * 357_196.75) / 136_586, 'D'],
			// Reichsmarks on the black market: ten times the workbook's 23.58, 20.71 and 22.
			['X-DER', 'USD', 1945, 200, 'D'],
			['X-DER', 'USD', 1946, 235.833, 'D'],
			['X-DER', 'USD', 1947, 207.083, 'D'],
			['X-DER', 'USD', 1948, 220, 'D'],
			['X-GRR', 'XAU', 1942, 130_870 / 0.23542, 'D'],
			['X-GRR', 'XAU', 1943, 486_053.3 / 0.23542, 'D'],
			['THB', 'GBP', 1945, 60, 'D'],
			['THB', 'USD', 1946, 24.875, 'D'],
			['THB', 'USD', 1947, 24, 'C'],
			['HKD', 'GBP', 1945, 16, 'C'],
			['PHP', 'USD', 1945, 2, 'C'],
			['X-ICP', 'X-FRR', 1941, 0.1, 'D'],
			['X-ICP', 'X-FRR', 1945, 0.1, 'D'],
			['X-CNM', 'JPY', 1935, 1, 'D'],
			['X-CNJ', 'JPY', 1937, 1, 'D'],
			['X-VNL', 'USD', 1975, 1.51, 'D'],
			['X-VNL', 'USD', 1977, 1.8252, 'D'],
			['X-VNO', 'USD', 1955, 1757, 'D'],
			['X-VNO', 'X-ICP', 1953, 44.8, 'D'],
			['X-INO', 'INR', 1860, 1.16906, 'D'],
			['X-OTL', 'GBP', 1858, 1.2011, 'D'],
			['X-XTS', 'INR', 1953, 14.486, 'D'],
			['X-XTB', 'INR', 1938, 26.98, 'D'],
			['X-INB', 'INR', 1895, 4.5677, 'D'],
			['X-INB', 'INR', 1930, 2.8533, 'E'],
			['X-INB', 'INR', 1944, 733.4375 / 225, 'D'], // the market rate, in a society’s accounts at Mundra
			['X-INB', 'INR', 1947, 3.1271, 'E'],
			['X-INB', 'INR', 1948, 3, 'D'],
			['X-INB', 'INR', 1949, 3, 'B'], // the Government of India’s exchange
			['X-LRL', 'USD', 1885, 2, 'D'], // Büttikofer: half its face
			['X-LRL', 'USD', 1891, 2, 'E']
		];
		for (const [id, to, y, units, tier] of table) {
			const r = run(1, id, y, to, y, 'cti');
			expect(r, `${id} ${y}`).toMatchObject({ ok: true, tier });
			expect(1 / amount(r) / units, `${id} ${y}`).toBeCloseTo(1, 3);
		}
		// The drachma's last ten months: an order of magnitude, against the gold ounce.
		const drachma = 1 / amount(run(1, 'X-GRR', 1944, 'XAU', 1944, 'cti'));
		expect(drachma).toBeGreaterThan(1e9);
		expect(drachma).toBeLessThan(2e9);
		const nanking = 1 / amount(run(1, 'X-CNN', 1945, 'USD', 1945, 'cti'));
		expect(nanking).toBeGreaterThan(40_000);
		expect(nanking).toBeLessThan(93_000);
		expect(run(1, 'X-CNN', 1945, 'USD', 1945, 'cti')).toMatchObject({ tier: 'E' });
		// No market rate for these has been found: they follow money or prices that are known.
		for (const [id, y, to, units, tier] of [
			['X-CNJ', 1943, 'X-CNF', 1, 'E'],
			['X-VNQ', 1944, 'X-ICP', 3.5, 'E'],
			// Replaced at par on 1 November 1945; not the black market's rate for the mark.
			['X-CZB', 1945, 'USD', 50, 'D'],
			['X-SKS', 1945, 'USD', 50, 'D']
		] as const) {
			near(1 / amount(run(1, id, y, to, y, 'cti')), units, 1e-3);
			expect(run(1, id, y, 'USD', y, 'cti'), `${id} ${y}`).toMatchObject({ tier });
		}
		// 3.3 rupees a dollar in 1942, by Rangoon's prices since (45,666 from 257) against American ones.
		const burma = 1 / amount(run(1, 'X-MMJ', 1945, 'USD', 1945, 'cti'));
		expect(burma).toBeGreaterThan(500);
		expect(burma).toBeLessThan(560);
	});

	it('has market or trading rates where the official one was hardly used, 1945–52 (R-174)', () => {
		const perDollar = (id: string, y: number) => at(history.fx[id]!, y)!;
		// Paris: 130 to 250 francs in 1945, then the workbook's monthly average (3.11667 and 2.6 new francs).
		near(perDollar('X-FRR', 1945), 190, 1e-5);
		near(perDollar('X-FRR', 1946), 311.667, 1e-5);
		near(perDollar('X-FRR', 1947), 260, 1e-5);
		// Rome: 305, 267, 305 and 307 lire.
		near(perDollar('ITL', 1945), 296, 1e-5);
		// The official 3.80 rupiah and 7.60 for the certificate.
		near(perDollar('X-IDP', 1951), 3.8 + 7.6, 1e-5);
		near(perDollar('X-IDP', 1950), 10.13, 1e-3);
		for (const [id, y] of [
			['X-FRR', 1945],
			['X-FRR', 1947],
			['ITL', 1945]
		] as const)
			expect(tierAt(history.fx[id]!, y), `${id} ${y}`).toBe('D');
		// Money that moved freely to France keeps its fixed value in francs.
		for (const id of ['XOF', 'DJF'])
			near(amount(run(1, id, 1947, 'X-FRR', 1947, 'cti')), 1.7, 1e-4);
		near(amount(run(1, 'X-DZR', 1946, 'X-FRR', 1946, 'cti')), 1, 1e-4);
		// Syria and Lebanon's pound had its own market.
		near(perDollar('X-LSP', 1947), 119.107 / 54.35, 1e-4);
	});

	it('rates no official rate A or B where a dollar cost over half as much again (R-174)', () => {
		for (const [id, year] of [
			['X-GNR', 1971],
			['IQD', 1987],
			['RHD', 1977],
			['HTG', 1994],
			['NLG', 1947],
			['DKK', 1948],
			['X-FIR', 1948],
			['ATS', 1946]
		] as const)
			expect(tierAt(history.fx[id]!, year), `${id} ${year}`).toBe('C');
		// A small one, with no second study behind it, still doesn't count.
		expect(tierAt(history.fx.ARS!, 1993)).toBe('A');
	});

	it('has the black market’s rate where the official one was closed to most people (R-174)', () => {
		for (const [id, from, values] of [
			['GHC', 1977, [9.201, 8.955, 15.563, 16.701, 26.25, 61.667]],
			['GNS', 1981, [73.079, 98.333, 128.083, 283.417, 310.667]],
			['UGS', 1975, [53.333, 72.583, 51.9, 78.583, 68.083, 75.667]],
			['UGS', 1986, [4583.33, 17479.2]],
			['UGX', 1987, [174.792, 470.833, 598.583]]
		] as const)
			values.forEach((v, i) => {
				near(at(history.fx[id]!, from + i)!, v, 1e-6);
				expect(tierAt(history.fx[id]!, from + i), `${id} ${from + i}`).toBe('D');
			});
		// 1983: the black market to April, then the legal rates for every payment.
		near(at(history.fx.GHC!, 1983)!, 41.827, 1e-4);
		expect(tierAt(history.fx.GHC!, 1983)).toBe('D');
		near(at(history.fx.GHC!, 1984)!, 35.967, 1e-3);
		// The years beside them keep the official rate.
		near(at(history.fx.GHC!, 1976)!, 1.149, 0.001);
		near(at(history.fx.UGS!, 1974)!, 7.136, 0.001);
	});

	it('has the rates trade was done at in Bolivia and Korea, 1946–56 (R-174)', () => {
		for (const [id, from, tier, values] of [
			['BOL', 1950, 'C', [80.4, 76.8, 85.3]],
			['BOL', 1953, null, [581.667, 1497.083, 3001.167, 7739.667]],
			['KRO', 1946, 'D', [120, 380, 1100, 3250, 5100, 7500, 10500, 27500]],
			['KRH', 1953, 'D', [275, 575, 780]]
		] as const)
			values.forEach((v, i) => {
				near(at(history.fx[id]!, from + i)!, v, 1e-5);
				if (tier) expect(tierAt(history.fx[id]!, from + i), `${id} ${from + i}`).toBe(tier);
			});
		// Austria's trade and aid were still reckoned at 10.
		near(at(history.fx.ATS!, 1947)!, 10, 1e-9);
	});

	it('has the second legal rate where most private dealings used it (R-174)', () => {
		for (const [id, from, tier, values] of [
			['EGP', 1985, 'C', [1.301, 1.3503, 1.5183, 2.2233, 2.5171, 2.7072]],
			['NGN', 1995, 'C', [81.0228, 81.2528, 81.6494, 83.8072]],
			['GTQ', 1985, 'D', [2.42]],
			['GTQ', 1986, 'C', [2.85991]],
			['SVC', 1985, 'D', [4.35]],
			['HTG', 1990, 'D', [7.6175, 7.91]]
		] as const)
			values.forEach((v, i) => {
				near(at(history.fx[id]!, from + i)!, v, 1e-6);
				expect(tierAt(history.fx[id]!, from + i), `${id} ${from + i}`).toBe(tier);
			});
	});

	it('has the price of notes in Switzerland for six currencies, 1941–44 (R-174)', () => {
		// Read off the BIS's graph: a point either way moves the smallest of them by a quarter or so.
		for (const [id, values] of [
			['X-FRR', [141, 161, 198, 213]],
			['X-DER', [8.62, 9.77, 22.1, 34.6]],
			['BEF', [70.9, 81.7, 90.5, 111]],
			['NLG', [5.22, 5.77, 7.87, 13.3]],
			['ITL', [40.2, 49.6, 156, 346]],
			['X-HUP', [8.06, 6.78, 21.4, 22.2]]
		] as const)
			values.forEach((v, i) => {
				near(at(history.fx[id]!, 1941 + i)!, v, 1e-6);
				expect(tierAt(history.fx[id]!, 1941 + i), `${id} ${1941 + i}`).toBe('D');
			});
		// Money fixed to one of them keeps its dollar rate, and its fixed rate between the two.
		for (const [id, base, year, perBase, perDollar] of [
			['X-CZB', 'X-DER', 1943, 10, 25],
			['X-PLG', 'X-DER', 1944, 2, 5],
			['BGO', 'X-DER', 1944, 32.75, 81.875],
			['DKK', 'X-DER', 1942, 1 / 0.522, 2.5 / 0.522],
			['X-TNF', 'X-FRR', 1942, 1, 50],
			['X-ICP', 'X-FRR', 1941, 0.1, 5]
		] as const) {
			near(amount(run(1, base, year, id, year, 'cti')), perBase, 1e-4);
			near(amount(run(1, id, year, base, year, 'cti')), 1 / perBase, 1e-4);
			near(at(history.fx[id]!, year)!, perDollar, 1e-4);
		}
		// Such a link is no year of the series.
		expect(seriesRange(history.fx['X-CZB'])![0]).toBe(1939);
	});

	it('estimates the yen of 1943–45 by black-market food prices, and Korea’s and Taiwan’s with it to 1944 (R-174)', () => {
		const jpy = history.fx.JPY!;
		// Late 1943: 160 yen in March 1946, over what five foods cost then against February 1946.
		const then = [13.994, 4.725, 9.341, 10.001, 32.953];
		const later = [221.132, 136.124, 282.195, 200.682, 1221.883];
		const fall = then.reduce((p, x, i) => p * (x / later[i]!), 1) ** (1 / 5);
		near(at(jpy, 1943)!, 160 * fall, 1e-5);
		near(at(jpy, 1944)!, 17.457, 1e-4);
		near(at(jpy, 1945)!, 70.413, 1e-4);
		for (const y of [1943, 1944, 1945])
			expect(run(1, 'JPY', y, 'USD', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		for (const id of ['X-TWY', 'X-KRY']) {
			for (const y of [1943, 1944, 1945]) near(at(history.fx[id]!, y)!, at(jpy, y)!, 1e-5);
		}
	});

	it('estimates the money of the lands Japan held, 1942–44 (R-174)', () => {
		const rate = (id: string, y: number) => at(history.fx[id]!, y)!;
		// The old money at its pre-war rate: 2 pesos; 16, 60/7 and 7.60 to the pound; the Indian rupee.
		for (const y of [1942, 1943, 1944]) {
			near(rate('PHP', y), 2, 1e-6);
			for (const [id, per] of [
				['HKD', 16],
				['X-MYD', 60 / 7],
				['X-SKD', 60 / 7],
				['X-MYN', 60 / 7],
				['X-NIG', 7.6]
			] as const) {
				near(rate(id, y) / at(history.fx.GBP!, y)!, per, 1e-4);
				expect(tierAt(history.fx[id]!, y), `${id} ${y}`).toBe('D');
			}
		}
		// 1942: the yen's rate of 1941, and money officially equal to it.
		for (const id of ['JPY', 'X-KRY', 'X-TWY', 'X-CNM', 'X-CNF', 'X-CNJ']) {
			near(rate(id, 1942), rate('JPY', 1941), 1e-5);
			expect(tierAt(history.fx[id]!, 1942), id).toBe('D');
		}
		// Three months at 0.32639 g of gold, nine at one yen; and 98.125 yen to 100 piastres.
		near(rate('THB', 1942), (3 * (31.1034768 / 35 / 0.32639) + 9 * 4.26621) / 12, 1e-5);
		near(rate('X-ICP', 1942), 4.26621 / 0.98125, 1e-5);
		// 1943–44: an earlier rate, moved by local prices against American ones.
		const us = history.cpi.US!;
		for (const [id, economy, base] of [
			['THB', 'TH', 1941],
			['X-ICP', 'VN', 1941],
			['X-CNM', 'CN-MC', 1941],
			['X-CNF', 'CN-NC', 1941],
			['X-MMJ', 'MM-OCC', 1942],
			['X-IDJ', 'ID-OCC', 1942]
		] as const)
			for (const y of [1943, 1944]) {
				const own = history.cpi[economy]!;
				const rise = at(own, y)! / at(own, base)! / (at(us, y)! / at(us, base)!);
				near(rate(id, y), rate(id, base) * rise, 2e-5);
				expect(run(1, id, y, 'USD', y, 'cti'), `${id} ${y}`).toMatchObject({ ok: true, tier: 'E' });
			}
		// Between themselves they keep the rates governments had fixed.
		for (const [id, to, units] of [
			['THB', 'JPY', 1],
			['X-ICP', 'JPY', 0.976],
			['X-ICP', 'X-FRR', 10],
			['X-CNM', 'JPY', 1],
			['X-CNF', 'JPY', 1]
		] as const)
			near(amount(run(1, id, 1944, to, 1944, 'cti')), units, 1e-4);
	});

	it('joins Korea’s prices of 1910–39 to today’s, and carries Taiwan’s back to 1939 (R-174)', () => {
		const kr = history.cpi.KR!;
		expect(kr.breaks ?? []).toEqual([]);
		// Seoul, 1936 = 1 (Kim and Park): 1.491 in 1941, 14.57 in 1945, 16,997 in 1952.
		near(at(kr, 1941)! / at(kr, 1936)!, 1.491, 1e-4);
		near(at(kr, 1945)! / at(kr, 1936)!, 14.57, 1e-4);
		near(at(kr, 1952)! / at(kr, 1936)!, 16997, 1e-4);
		expect([1910, 1941, 1945, 1950].map((y) => tierAt(kr, y))).toEqual(['C', 'C', 'D', 'C']);
		expect(run(100, 'X-KRY', 1930, 'KRW', 2020)).toMatchObject({ ok: true });
		// Taipei, June 1937 = 100: the means of Wu's months.
		const tw = history.cpi.TW!;
		const y1943 = [
			150.3, 150.1, 151.3, 158.1, 158, 159.2, 158.8, 159.1, 159.4, 158.8, 162.7, 168.2
		];
		near(at(tw, 1943)! / at(tw, 1939)!, y1943.reduce((a, b) => a + b) / 12 / 120, 1e-4);
		// 1950 too: its average is more than double 1949's.
		expect([1939, 1944, 1945, 1949, 1950].map((y) => tierAt(tw, y))).toEqual([
			'C',
			'C',
			'D',
			'D',
			'D'
		]);
		expect(run(100, 'X-TWY', 1943, 'TWD', 2020)).toMatchObject({ ok: true });
	});

	it('values the Danzig gulden by the League’s rates, with its own prices (R-120)', () => {
		const pld = history.fx['X-PLD']!;
		near(at(pld, 1924)!, 5.6667, 1e-4); // the mean of twelve months
		near(at(pld, 1926)! / at(history.fx.GBP!, 1926)!, 25, 1e-5); // the law’s 25 to the pound
		near(at(pld, 1938)!, 59.1 / (0.1947 * 57.2), 1e-5); // 1942/44, p. 210
		// At par with the złoty from 2 May 1935, from another source.
		for (const y of [1936, 1937, 1938]) near(at(pld, y)!, at(history.fx['X-PLL']!, y)!, 5e-3);
		expect(run(100, 'X-PLD', 1938, 'USD', 1938, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(100, 'X-PLD', 1926, 'USD', 1926, 'cti')).toMatchObject({ tier: 'C' });
		const prices = history.cpi['PL-DZ']!;
		near(at(prices, 1938)! / at(prices, 1929)!, (97.2 / 76.2) * (108 / 142), 1e-4);
	});

	it('values the Sicilian onza by its silver, and the Montenegrin perper by the krone (R-122)', () => {
		const OZ = 31.1034768;
		const onza = run(1, 'X-ITO', 1800, 'XAG', 1800, 'cti');
		near(amount(onza) * OZ, 57.789, 1e-4); // not the 61.9 g of Liganda's ducat
		expect(onza).toMatchObject({ tier: 'B' });
		// One standard from Charles of Bourbon's coins of 1735.
		near(amount(run(1, 'X-ITO', 1735, 'XAG', 1735, 'cti')) * OZ, 57.789, 1e-4);
		near(amount(run(1, 'X-ITO', 1819, 'X-ITN', 1819, 'cti')), 3.0226, 1e-3); // 3 by law
		for (const y of [1821, 1839]) near(amount(run(1, 'X-ITO', y, 'X-ITN', y, 'cti')), 3, 1e-5);
		// R-139: from 1531. 1607–1696 are estimated between their neighbours (R-200).
		for (const y of [1607, 1650, 1696])
			expect(run(1, 'X-ITO', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'E' });
		for (const y of [1530, 1840])
			expect(run(1, 'X-ITO', y, 'XAG', y, 'cti').ok, `${y}`).toBe(false);
		const onzaG = (y: number) => amount(run(1, 'X-ITO', y, 'XAG', y, 'cti')) * OZ;
		for (const [y, grams] of [
			[1531, 81.2154],
			[1544, 81.2154],
			[1550, 74.9396],
			[1600, 81.2154],
			[1697, 62.4124],
			[1734, 62.4124]
		] as const)
			near(onzaG(y), grams, 1e-3);
		expect(run(1, 'X-ITO', 1540, 'XAG', 1540, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-ITO', 1600, 'XAG', 1600, 'cti')).toMatchObject({ tier: 'C' });
		for (const [y, kronen] of [
			[1906, 100],
			[1913, 100],
			[1914, 100],
			[1916, 50], // paper
			[1917, 50]
		] as const) {
			const r = run(100, 'X-MEP', y, 'X-AHK', y, 'cti');
			near(amount(r), kronen, 1e-5);
			expect(r).toMatchObject({ tier: 'C' });
		}
		near(at(history.fx['X-MEP']!, 1917)!, 17.2726, 1e-4);
		// The occupation's rate to the end of the war (the user's decision of 2027-01-01, R-174).
		const last = run(100, 'X-MEP', 1918, 'X-AHK', 1918, 'cti');
		near(amount(last), 50, 1e-5);
		expect(last).toMatchObject({ tier: 'D' });
		// Midway from gold par to the 30–31½ of paper a 20-franc coin cost when Serbia fell (R-174).
		near(at(history.fx['X-MEP']!, 1915)!, 6.271, 1e-3);
		expect(run(1, 'X-MEP', 1915, 'USD', 1915, 'cti')).toMatchObject({ tier: 'D' });
		// Shown, not used to convert.
		for (const [from, to] of [
			['X-ITO', 'X-ITN'],
			['X-MEP', 'X-YUA']
		])
			expect(history.lineage.find((l) => l.from === from && l.to === to)).toMatchObject({
				informational: true
			});
	});

	it('gives single years and short-lived money a rate (R-174, 2027-01-02)', () => {
		for (const [id, year, perDollar, tier] of [
			['X-CNG', 1948, 18.54, 'E'],
			['X-CNG', 1949, 39_140, 'E'],
			['X-CNR', 1948, 25.23, 'E'],
			['ATS', 1945, 10, 'D'],
			['X-YUF', 1945, 300.5, 'D'],
			['X-HRN', 1945, 12_020, 'E'],
			['X-PLB', 1944, 5.3, 'D'],
			['X-PLG', 1945, 5, 'D'],
			['X-CNE', 1945, 158.95, 'D'],
			['X-CNJ', 1945, 3973.75, 'E'],
			['X-IDJ', 1945, 62.82, 'E'],
			['X-IDJ', 1946, 44.496, 'D'],
			['X-CNM', 1945, 158.96, 'E'],
			['X-CNF', 1945, 7947.8, 'E'],
			['X-NGB', 1968, 0.35714, 'D'],
			['X-NGB', 1969, 2.5254, 'E'],
			['X-AZR', 1918, 27.208, 'D'],
			['X-AZR', 1923, 45.67e6, 'D'],
			['X-AMS', 1923, 36.92e6, 'D'],
			['X-GEA', 1919, 90.715, 'D'],
			['X-GEA', 1922, 335_300, 'E'],
			['X-XTR', 1923, 5.761e6, 'E'],
			['X-XTR', 1924, 2.4699e10, 'D'],
			['X-ROE', 1947, 203_089.5, 'D']
		] as const) {
			const r = run(1, 'USD', year, id, year, 'cti');
			near(amount(r), perDollar, 1e-3);
			expect(r, `${id} ${year}`).toMatchObject({ tier });
		}
		// The People's Bank's official rates, from 80 to 18,000 in the year.
		const yuan = amount(run(1, 'USD', 1949, 'X-CNR', 1949, 'cti'));
		expect(yuan).toBeGreaterThan(3_000);
		expect(yuan).toBeLessThan(5_000);
		for (const [id, year, perPound] of [
			['X-ZAT', 1866, 2],
			['X-ZAT', 1867, 2.582],
			['X-AUC', 1805, 1.2],
			['X-VCC', 1798, 2.25],
			['X-LKR', 1798, 10.113]
		] as const)
			near(amount(run(1, 'GBP', year, id, year, 'cti')), perPound, 1e-3);
		near(amount(run(1, 'ITL', 1920, 'X-ITJ', 1920, 'cti')), 6.3, 1e-3);
		near(amount(run(1, 'ITL', 1923, 'X-ITJ', 1923, 'cti')), 3.101, 1e-3);
	});

	it('values Italy’s older money and the Maltese scudo by their silver (R-120)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		near(of('X-ITR', 1780), 24.52982, 1e-4);
		near(of('X-ITR', 1850) / of('X-ITS', 1850), 5.375, 2e-3); // the legal rate of 1866
		near(of('X-ITV', 1840) / of('X-ITS', 1840), 0.87, 5e-3); // 100 = 87 Italian lire
		near(of('X-AHG', 1780) / of('X-ITV', 1840), 3, 2e-3); // three lire to the convention gulden
		near(of('X-ITH', 1868), 4.5, 1e-4);
		near(of('X-ITK', 1810), 4.5, 1e-4); // the Napoleonic lira, the franc's silver
		near(of('X-ITE', 1848), 4.5, 1e-4); // Venice and Lombardy in 1848–49
		near(of('X-ITT', 1860), 4.5, 1e-4); // Tuscany's provisional lira
		near(of('X-ITV', 1840) / of('X-ITK', 1820), 0.87, 5e-3);
		near(of('X-MTS', 1790), 9.89378, 1e-4);
		near(of('X-MTS', 1820), 9.1004, 1e-4);
		expect(run(1, 'X-ITK', 1815, 'XAG', 1815, 'cti')).toMatchObject({ tier: 'C' });
		for (const id of ['X-ITR', 'X-ITS', 'X-ITV'])
			expect(run(1, id, 1840, 'XAG', 1840, 'cti')).toMatchObject({ tier: 'C' });
		// No silver is sourced for the scudo before 1753.
		expect(run(1, 'X-ITR', 1740, 'XAG', 1740, 'cti').ok).toBe(false);
	});

	it('values the four further currencies from before 1800 (R-138)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		for (const [y, grams] of [
			[1498, 3.195],
			[1550, 3.196],
			[1642, 1.449],
			[1679, 0.965],
			[1683, 2.13],
			[1790, 1.198],
			[1805, 1.222],
			[1850, 1.19]
		] as const) {
			near(of('X-ESR', y), grams, 1e-3);
			expect(run(1, 'X-ESR', y, 'XAG', y, 'cti')).toMatchObject({ tier: 'C' });
		}
		near(of('X-XSD', 1750) / of('X-ESR', 1750), 20, 0.01); // twenty to the dollar from 1737
		near(of('X-PLK', 1380), 1.7, 1e-3);
		near(of('X-PLK', 1420), 1.136, 1e-3);
		near(of('X-PLO', 1497) / of('X-PLK', 1496), 30, 0.03);
		near(of('X-ITD', 1780), 5.311, 1e-3);
		near(of('X-ITS', 1816) / of('X-ITD', 1815), 0.842, 0.01); // the rating of 1816
		expect(run(1, 'X-ITD', 1780, 'XAG', 1780, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-ITD', 1800, 'XAG', 1800, 'cti')).toMatchObject({ tier: 'C' });
		// Roman Egypt's drachma follows the denarius, not its own coin's silver.
		for (const y of [30, 120, 168, 238, 296])
			near(amount(run(4, 'X-EGR', y, 'X-XRD', y, 'cti')), 1, 1e-6);
		expect(run(1, 'X-EGR', 10, 'XAG', 10, 'cti').ok).toBe(false);
		// Others in use side by side are marked so too; a currency replaced in one place only is not.
		const beside = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to)?.alongside;
		expect(beside('X-XFF', 'X-XVD')).toBe(true);
		expect(beside('X-XSD', 'X-CAP')).toBe(true);
		expect(beside('INR', 'X-KER')).toBeUndefined();
		// Where no source names an heir, the region's next currency stands in (the florin's lira).
		const florin = history.lineage.find((l) => l.from === 'X-XFF' && l.to === 'X-XFL');
		expect(florin).toMatchObject({ informational: true, regional: true, tier: 'D' });
		// Twenty reales to the dollar from 1737: two units in use together, neither replacing the other.
		expect(history.lineage.find((l) => l.from === 'X-XSD' && l.to === 'X-ESR')).toMatchObject({
			ratio: 0.05,
			informational: true,
			alongside: true
		});
	});

	it('values the Bremen thaler and the Genevan florin (R-139)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number, metal = 'XAG') =>
			amount(run(1, id, y, metal, y, 'cti')) * OZ;
		near(of('X-DEB', 1800, 'XAU'), 1.1988, 1e-3); // Kelly's 18½ grains
		near(of('X-DEB', 1865, 'XAU'), 1.1905, 1e-3); // the Coinage Act of 1871
		expect(run(1, 'X-DEB', 1800, 'XAU', 1800, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-DEB', 1865, 'XAU', 1865, 'cti')).toMatchObject({ tier: 'A' });
		const toMark = history.lineage.find((l) => l.from === 'X-DEB' && l.to === 'X-DEG');
		expect(toMark).toMatchObject({ tier: 'A' });
		expect(toMark?.informational).toBeUndefined(); // it converts since R-192
		near(of('X-CHG', 1780), 2.138, 1e-3); // Kelly's écu of 10½ florins
		near(of('X-CHG', 1830), 2.079, 1e-3); // the law of 1816
		expect(run(1, 'X-CHG', 1780, 'XAG', 1780, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-CHG', 1830, 'XAG', 1830, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-CHG', 1805, 'XAG', 1805, 'cti')).toMatchObject({ tier: 'D' }); // French years: its old silver (R-174)
	});

	it('values the Burmese kyat by its silver (R-139)', () => {
		const OZ = 31.1034768;
		const of = (y: number) => amount(run(1, 'X-MMS', y, 'XAG', y, 'cti')) * OZ;
		near(of(1760), 13.5157, 1e-3);
		near(of(1830), 13.5157, 1e-3);
		near(of(1870), 10.6918, 1e-3); // the rupee's 165 grains
		expect(run(1, 'X-MMS', 1760, 'XAG', 1760, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-MMS', 1830, 'XAG', 1830, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-MMS', 1751, 'XAG', 1751, 'cti').ok).toBe(false);
		expect(history.lineage.find((l) => l.from === 'X-MMS' && l.to === 'X-MMR')).toMatchObject({
			ratio: 1,
			informational: true
		});
	});

	it('values the Swedish mark and the Portuguese libra (R-139)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		near(of('X-SEM', 1290), 50.6, 1e-3);
		near(of('X-SEM', 1430), 21.6, 1e-3);
		near(of('X-SEM', 1523), 3.6, 1e-3);
		near(of('X-SEM', 1533), 9.0, 1e-3);
		expect(run(1, 'X-SEM', 1290, 'XAG', 1290, 'cti')).toMatchObject({ tier: 'D' }); // italic in the table
		expect(run(1, 'X-SEM', 1430, 'XAG', 1430, 'cti')).toMatchObject({ tier: 'C' });
		near(of('X-SED', 1534) / of('X-SEM', 1533), 3.94, 0.02); // the daler of 4 marks, by the two series
		near(of('X-PTL', 1300), 15.84, 1e-3);
		near(of('X-PTL', 1367), 11.08, 1e-3);
		near(of('X-PTL', 1375), 8.9, 1e-3);
		near(of('X-PTL', 1384), 4.78, 1e-3);
		near(of('X-PTL', 1410), 0.159 / 1.75, 1e-3);
		near(of('X-PTL', 1390), 1.0023, 1e-3); // between 1384's 4.78 and 1397's 0.162, geometrically
		expect(run(1, 'X-PTL', 1300, 'XAG', 1300, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-PTL', 1375, 'XAG', 1375, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-PTL', 1390, 'XAG', 1390, 'cti')).toMatchObject({ tier: 'E' });
	});

	it('values the tram, the Trebizond asper and the Bengal tanka (R-139)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		near(of('X-AMT', 1250), 2.726, 1e-3);
		expect(run(1, 'X-AMT', 1250, 'XAG', 1250, 'cti')).toMatchObject({ tier: 'C' });
		near(of('X-AMT', 1280), 2.0445, 1e-3);
		near(of('X-AMT', 1320), 1.653, 1e-3); // Pegolotti's 91 to a mark of 225.6 g, 8/12 fine
		expect(run(1, 'X-AMT', 1357, 'XAG', 1357, 'cti')).toMatchObject({ ok: true, tier: 'E' }); // between 1350 and 1365 (R-200)
		near(of('X-XTA', 1260), 2.7877, 1e-3);
		expect(run(1, 'X-XTA', 1260, 'XAG', 1260, 'cti')).toMatchObject({ tier: 'C' });
		near(of('X-XTA', 1314), 1.4803, 1e-3);
		near(of('X-XTA', 1440), 0.3496, 1e-3);
		expect(run(1, 'X-XTA', 1400, 'XAG', 1400, 'cti')).toMatchObject({ ok: true, tier: 'E' }); // between 1349 and 1429 (R-200)
		near(of('X-BDT', 1350), 10.6383, 1e-3);
		expect(run(1, 'X-BDT', 1350, 'XAG', 1350, 'cti')).toMatchObject({ tier: 'C' });
		near(of('X-BDT', 1400), 10.5307, 1e-3);
		near(of('X-BDT', 1500), 10.5845, 1e-3);
		expect(run(1, 'X-BDT', 1500, 'XAG', 1500, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('values the Song huizi in cash (R-139)', () => {
		const cash = (y: number) => amount(run(1, 'X-CNH', y, 'X-CNW', y, 'cti'));
		near(cash(1170), 1000, 1e-6); // at its face, a short string of 770 coins
		near(cash(1195), (1000 * 620) / 770, 1e-3); // 805.2
		near(cash(1210), (1000 * 350) / 770, 1e-3); // 454.5, between 300 and 400 coins
		expect(run(1, 'X-CNH', 1195, 'X-CNW', 1195, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(150, 'X-CNH', 1276, 'X-CNZ', 1276, 'cti')), 1, 1e-6); // the redemption of 1276
		expect(run(1, 'X-CNH', 1250, 'X-CNW', 1250, 'cti')).toMatchObject({ ok: true, tier: 'E' }); // between 1234 and 1264 (R-200)
	});

	it('values the Ming baochao in silver (R-139)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		near(of('X-CNP', 1380), 37.3, 1e-3); // a string, an ounce of silver at issue
		near(of('X-CNP', 1400), 37.3 * 0.07153, 1e-3); // 2.668 g, the official price of 1397
		near(of('X-CNP', 1440), 37.3 * 0.0009, 1e-3); // 0.0336 g, the market of 1436
		near(of('X-CNP', 1500), 37.3 * 0.001333, 1e-3); // 0.0497 g, about one cash a string
		expect(run(1, 'X-CNP', 1440, 'XAG', 1440, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-CNP', 1500, 'XAG', 1500, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-CNP', 1510, 'XAG', 1510, 'cti').ok).toBe(false);
	});

	it('values the military lira of Tripolitania at 480 to the pound (R-155)', () => {
		const at = (y: number, to: string) => run(480, 'X-LYM', y, to, y, 'cti');
		for (const y of [1943, 1948, 1952]) {
			// 1952 has the Libyan pound's dollar rate, 0.3% from sterling's average, which is C that year.
			near(amount(at(y, 'GBP')), 1, y === 1952 ? 3e-3 : 1e-6);
			expect(at(y, 'GBP')).toMatchObject({ tier: y === 1952 ? 'C' : 'B' });
		}
		near(amount(at(1952, 'X-LYP')), 1, 1e-6);
		// Italy's own lira had fallen to about 1,750 to the pound.
		expect(amount(at(1950, 'ITL'))).toBeGreaterThan(1500);
		expect(at(1942, 'GBP').ok).toBe(false);
		const link = (from: string, to: string) =>
			history.lineage.find((x) => x.from === from && x.to === to)!;
		expect(link('X-LYM', 'X-LYP')).toMatchObject({ ratio: 480, date: '1952-03-24', tier: 'A' });
		expect(link('X-LYM', 'X-LYP').informational).toBeUndefined();
		expect(link('ITL', 'X-LYM')).toMatchObject({ ratio: 1, informational: true });
	});

	it('values the rouble used in Transnistria, with prices of its own (R-162)', () => {
		const table: [string, number, number, string][] = [
			['X-MDK', 1994, 1945.2, 'D'], // December alone
			['X-MDK', 1996, 410_083, 'C'],
			['X-MDK', 1998, 1_090_000, 'D'], // the rate of trade; officially about 746,000
			['X-MDK', 1999, 3_336_096, 'D'], // the auctions; officially 1,131,000
			['X-MDK', 2000, 4_593_000, 'D'], // prices more than doubled
			['X-MDR', 2001, 5.7225, 'A'],
			['X-MDR', 2007, 8.3981, 'A'],
			['X-MDR', 2016, 11.259, 'C'], // held down
			['X-MDR', 2025, 16.1, 'A']
		];
		for (const [id, y, perUsd, tier] of table) {
			const r = run(1, 'USD', y, id, y, 'cti');
			near(amount(r), perUsd, 1e-4);
			expect(r, `${id} ${y}`).toMatchObject({ tier });
		}
		const link = (from: string, to: string) =>
			history.lineage.find((x) => x.from === from && x.to === to)!;
		expect(link('X-MDK', 'X-MDR')).toMatchObject({ ratio: 1e6, date: '2001-01-01', tier: 'A' });
		expect(link('RUR', 'X-MDK')).toMatchObject({ ratio: 100, informational: true });
		// The statistical service's own index, not Moldova's: 1997 to 2025.
		const c = history.cpi['MD-SN']!;
		expect(history.economies['MD-SN']).toEqual({ name: 'Transnistria' });
		expect([c.start, c.start + c.values.length - 1]).toEqual([1997, 2025]);
		// 2024's mean month is 103.2908% of December 2023, 2025's 109.1658% of December 2024 (105.35).
		near(amount(run(1, 'X-MDR', 2024, 'X-MDR', 2025, 'itc')), (1.0535 * 109.1658) / 103.2908, 1e-4);
		expect(run(1, 'X-MDK', 1995, 'X-MDR', 2010, 'itc').ok).toBe(false);
	});

	it('values the shilling used in Somaliland, with prices of its own (R-165)', () => {
		const table: [number, number, string][] = [
			[1994, 50, 'D'], // the rate at its introduction
			[1995, 62.5, 'D'], // the official rate: 50, and 80 from August
			[1996, 1689.3, 'D'], // from 501 in January to 4,000 in October
			[1998, 3774.9, 'C'],
			[2001, 6150, 'D'], // December alone
			[2003, 7513.4, 'C'],
			[2010, 6389, 'B'],
			[2015, 7451.5, 'B'], // the middle of 7,357 and 7,546
			[2017, 9045, 'C'], // the World Food Programme's survey, three markets
			[2020, 8487.2, 'C'],
			[2025, 10_364, 'B']
		];
		for (const [y, perUsd, tier] of table) {
			const r = run(1, 'USD', y, 'X-SOH', y, 'cti');
			near(amount(r), perUsd, 1e-4);
			expect(r, String(y)).toMatchObject({ tier });
		}
		expect(history.lineage.find((x) => x.from === 'SOS' && x.to === 'X-SOH')).toMatchObject({
			ratio: 100,
			date: '1994-10-18',
			informational: true
		});
		expect(history.economies['SO-SL']).toEqual({ name: 'Somaliland' });
		near(
			amount(run(1, 'X-SOH', 2020, 'X-SOH', 2025, 'itc')),
			1.038 * 1.083 * 1.092 * 1.094 * 1.086,
			1e-4
		);
		expect(run(1, 'X-SOH', 2012, 'X-SOH', 2025, 'itc').ok).toBe(false);
	});

	it('values the currencies the collectors’ catalogues had and the app lacked (R-171)', () => {
		const at = (id: string, y: number, to: string) => run(1, id, y, to, y, 'cti');
		const table: [string, number, string, number, string][] = [
			['X-YEM', 1940, 'X-ATT', 1, 'C'], // the same silver as the thaler
			['X-DZB', 1825, 'X-FRR', 1 / 1.85, 'B'],
			['X-DZB', 1840, 'X-FRR', 1 / 1.8, 'C'], // in trade; 1.86 by the tariff
			['X-CNW', 1807, 'XAG', 979 * (31.1034768 / 37.301), 'C'], // a village store's books, cash to the tael
			['X-CNW', 1799, 'XAG', 1040 * (31.1034768 / 37.301), 'D'], // not one quotation from Jiangsu
			['X-CNW', 1804, 'XAG', 930 * (31.1034768 / 37.301), 'D'], // Lin's series, off a chart
			['X-CNW', 1839, 'XAG', 1670 * (31.1034768 / 37.301), 'D'],
			['X-CNW', 1857, 'XAG', 1690 * (31.1034768 / 37.301), 'E'], // the sources disagree
			['X-CNW', 1863, 'XAG', 1140 * (31.1034768 / 37.301), 'D'],
			['X-CNW', 1838, 'XAG', 1553 * (31.1034768 / 37.301), 'C'],
			['X-CNW', 1852, 'XAG', 2018 * (31.1034768 / 37.301), 'C'],
			['X-CNW', 1909, 'XAG', (1000 / 0.7599) * (31.1034768 / 24.2607), 'D'], // the Shanghai trams' loss on copper fares
			['X-TNR', 1850, 'XAG', 31.1034768 / 2.7873, 'D'],
			['X-ZAT', 1873, 'GBP', 1, 'D'],
			['X-SDM', 1891, 'XAG', 31.1034768 / 15.97, 'D'], // the old dollar at 25 piastres, not 20
			['X-SDM', 1894, 'X-ATT', 5, 'D'],
			['X-SDM', 1895, 'X-ATT', 5, 'B'],
			['X-SDM', 1897, 'X-ATT', 5, 'D'],
			['X-CNC', 1930, 'USD', 2.5, 'A'],
			['X-CNC', 1936, 'USD', 1 / 0.67149, 'B'],
			['X-CNC', 1940, 'X-CNU', 755_214 / 2_044_365, 'C'],
			['X-CNC', 1947, 'X-CNU', 1 / 20, 'B'],
			['X-CNE', 1946, 'USD', 415, 'D'],
			['X-CNE', 1947, 'X-CNU', 1 / 11.5, 'C'],
			['X-JPB', 1946, 'JPY', 1, 'C'],
			['X-JPB', 1948, 'USD', 50, 'C'],
			['X-JPB', 1949, 'USD', 140, 'C'], // the black market; officially 50
			['X-JPB', 1955, 'USD', 120, 'A'],
			['X-MUL', 1740, 'X-XSD', 3.6, 'B'],
			['X-MUL', 1764, 'X-XSD', 22.95, 'B'], // the Company's paper
			['X-MUL', 1770, 'X-XSD', 5.3, 'B'],
			['X-MUL', 1785, 'X-XSD', 10, 'B'],
			['X-MUL', 1796, 'X-XSD', 1000, 'D'], // the Revolution's paper
			['X-MUL', 1800, 'X-XSD', 10, 'D'], // in coin; its paper was nearly worthless
			['X-MUL', 1810, 'X-XSD', 10, 'B'],
			['X-XTU', 1936, 'X-SUB', 1, 'B'],
			['X-XTU', 1944, 'X-SUB', 1 / 3.5, 'B'],
			['X-IDK', 1963, 'USD', 3.06, 'A'],
			['X-AZR', 1920, 'GBP', 965, 'E'], // January and February, on the Baku exchange
			['X-AZR', 1922, 'USD', 4.7e6, 'D'],
			['X-AMR', 1919, 'USD', 900 / (7.7423 / 1.50463), 'D'],
			['X-AMR', 1920, 'USD', 2000, 'E'],
			['X-AMS', 1922, 'USD', 13.9e6, 'C'],
			['X-IDB', 1964, 'USD', 3.62, 'B'],
			['X-IDB', 1966, 'USD', 3.5 * 3.62, 'D'], // the black market's peak
			['X-IDB', 1967, 'USD', 14.9583, 'D'],
			['X-IDB', 1970, 'USD', 23.6592, 'C'],
			['X-IDB', 1972, 'USD', 415 / 18.9, 'A'] /* by the rupiah */,
			['X-VNT', 1946, 'X-ICP', 1, 'B'],
			['X-VNT', 1948, 'X-ICP', 1.75, 'D'],
			['X-VNT', 1950, 'X-ICP', 30, 'D'],
			['X-VNT', 1951, 'X-ICP', 275, 'D'],
			['X-VNO', 1951, 'X-ICP', 22.5, 'C'],
			['X-VNO', 1954, 'X-ICP', 30, 'B'],
			['YER', 1964, 'USD', 1.4, 'D'],
			['YER', 1968, 'USD', 100 / 32.5, 'B'],
			['YER', 1980, 'USD', 4.5625, 'B'],
			['YER', 1989, 'USD', 9.76, 'B']
		];
		for (const [id, y, to, units, tier] of table) {
			near(1 / amount(at(id, y, to)), units, 2e-4);
			expect(at(id, y, to), `${id} ${y}`).toMatchObject({ tier });
		}
		// No figure, and nothing joined across the gap.
		for (const [id, y, to] of [
			['X-MUL', 1779, 'X-XSD'],
			['X-MUL', 1792, 'X-XSD']
		] as const)
			expect(at(id, y, to), `${id} ${y}`).toMatchObject({ ok: true, tier: 'E' }); // between two rates (R-200)
		const link = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to);
		for (const [from, to, date, ratio, tier] of [
			['X-CNM', 'X-CNE', '1945-12', 1, 'B'],
			['X-CNE', 'X-CNG', '1948-08-19', 300_000, 'A'],
			['X-CNC', 'X-CNG', '1948-08-19', 150_000, 'B'],
			['X-JPB', 'USD', '1958-09-16', 120, 'A'],
			['X-DZB', 'X-DZR', '1851', 1 / 1.86, 'B'],
			['X-XTU', 'X-SUB', '1945-01-01', 1 / 3.5, 'B'],
			['X-IDK', 'X-IDP', '1964-07-01', 1 / 164.17, 'C'],
			['X-VNT', 'X-VNO', '1951-05-12', 10, 'A'],
			['X-IDB', 'IDR', '1971-02-18', 1 / 18.9, 'A'],
			['YDD', 'YER', '1990-05-22', 1 / 26, 'A']
		] as const) {
			expect(link(from, to), `${from} → ${to}`).toMatchObject({ date, tier });
			near(link(from, to)!.ratio, ratio, 1e-6);
			expect(link(from, to)!.informational, `${from} → ${to}`).toBeUndefined();
		}
		// Shown, but each rouble converts by its own rate.
		for (const [from, to, ratio] of [
			['X-AZR', 'X-XTR', 100],
			['X-AMS', 'X-XTR', 150],
			['X-AMR', 'X-AMS', 15]
		] as const)
			expect(link(from, to), `${from} → ${to}`).toMatchObject({ ratio, informational: true });
		// North Yemen's prices before the union: Sana'a, then the northern towns.
		const ye = history.cpi.YE!;
		const cpi = (y: number) => ye.values[y - ye.start]!;
		near(cpi(1976) / cpi(1972), 2.61, 1e-3);
		near(cpi(1984) / cpi(1981), 179 / 147, 1e-3);
		near(cpi(1990) / cpi(1985), 2.879, 1e-3);
	});

	it('values four more, and fills years of the won, the kip and Yugoslavia’s money (R-024)', () => {
		const at = (id: string, y: number, to: string) => run(1, id, y, to, y, 'cti');
		const table: [string, number, string, number, string][] = [
			['X-YUL', 1945, 'ITL', 1, 'C'],
			['X-YUL', 1948, 'ITL', 0.5, 'B'],
			['X-INS', 1850, 'INR', 1.15, 'D'], // 13 annas 11 pies of silver (R-207)
			['X-INS', 1883, 'INR', 1.16, 'C'], // 112 to 120 for 100 British
			['X-INS', 1890, 'INR', 1.165, 'D'],
			['X-INS', 1900, 'INR', 1.3, 'B'],
			['X-INJ', 1898, 'INR', 100 / 59, 'C'],
			['X-XRP', 1331, 'X-XVD', 2, 'C'], // 24 dinars, 12 to the perpera
			['X-XRP', 1486, 'X-XVD', 39.6667 / 12, 'C'],
			['X-XRP', 1750, 'X-XVD', 182 / 12, 'C'],
			['X-KPA', 1948, 'USD', 140, 'D'],
			['X-KPA', 1951, 'USD', 110, 'E'], // between 1949 and 1954 (R-174)
			['X-KPA', 1955, 'USD', 120, 'D'],
			['X-LRK', 1975, 'USD', 713.425, 'C'],
			['X-YUK', 1919, 'USD', 59.198, 'D'],
			['X-RSN', 1919, 'USD', 14.708, 'D']
		];
		for (const [id, y, to, units, tier] of table) {
			near(1 / amount(at(id, y, to)), units, 1e-4);
			expect(at(id, y, to), `${id} ${y}`).toMatchObject({ tier });
		}
		expect(at('X-XRP', 1510, 'XAU')).toMatchObject({ ok: true, tier: 'E' }); // between two standards (R-200)
	});

	it('values seven currencies by the money each was reckoned in (R-024)', () => {
		const at = (id: string, y: number, to: string) => run(1, id, y, to, y, 'cti');
		const table: [string, number, string, number, string][] = [
			['X-CDK', 1961, 'USD', 50, 'C'],
			['X-CDK', 1962, 'USD', 50, 'C'],
			['X-INB', 1820, 'X-INM', 4, 'D'], // Walter Hamilton's average (R-207)
			['X-INB', 1837, 'INR', 3.797, 'D'], // 3¾ koris and a dokra
			['X-INB', 1838, 'INR', 3.7935, 'E'], // an estimate between 1837 and 1879, the user's choice 2027-01-02
			['X-INB', 1878, 'INR', 3.7935, 'E'],
			['X-INB', 1880, 'INR', 3.79, 'C'], // 379 koris to 100 rupees
			['X-INB', 1902, 'INR', 5.505, 'D'], // 525 to 576 for a bill of 100 rupees
			['X-INB', 1907, 'INR', 4.365, 'D'], // 413 to 460
			['X-INL', 1906, 'INR', 28.5 / 28, 'B'], // 28½ chuckrams against 28
			['X-INL', 1944, 'INR', 28.5 / 28, 'B'],
			['X-ITA', 1830, 'X-FRR', 1, 'B'],
			['X-ITC', 1858, 'X-FRR', 1, 'B'],
			['X-YUK', 1920, 'X-YUA', 4, 'B'],
			['X-YUK', 1922, 'X-YUA', 4, 'B'],
			['X-ITJ', 1919, 'ITL', 1 / 0.21, 'D'], // the black market; officially 2.5
			['X-ITJ', 1921, 'ITL', 100 / 12, 'D'], // 12 lire for 100
			['X-ITJ', 1922, 'ITL', 100 / 26, 'D'],
			['X-ITJ', 1924, 'ITL', 2.5, 'B']
		];
		for (const [id, y, to, units, tier] of table) {
			near(1 / amount(at(id, y, to)), units, 1e-4);
			expect(at(id, y, to)).toMatchObject({ tier });
		}
		// Years without a figure are midway between their neighbours (R-174).
		for (const y of [1920, 1923]) expect(at('X-ITJ', y, 'ITL')).toMatchObject({ tier: 'D' });
	});

	it('values the yang, the Kabul rupee and others through the 19th century (R-174)', () => {
		const at = (id: string, y: number, to: string) => run(1, id, y, to, y, 'cti');
		const table: [string, number, string, number, string][] = [
			['X-KRJ', 1820, 'X-FRR', 500 / 1280, 'D'], // 1839's rate, and silver's price in 1776–84
			['X-KRJ', 1839, 'X-FRR', 500 / 1280, 'D'], // 500 taels about 1,280 francs
			['X-KRJ', 1860, 'X-FRR', 0.5, 'D'], // 100 coins at two francs, the missionaries' letters
			['X-KRJ', 1867, 'MXP', 11, 'E'], // 1,100 cash to the Mexican dollar
			['X-KRJ', 1875, 'MXP', Math.sqrt(11 * 6.5), 'E'],
			['X-KRJ', 1877, 'JPY', 6.5, 'D'], // 650 coins a little under a yen
			['X-KRJ', 1880, 'JPY', 3.333, 'D'], // 333.3 coins to the paper yen
			['X-KRJ', 1881, 'JPY', 100 / 29.44, 'C'], // 1,000 coins for 2.944 yen
			['X-KRJ', 1882, 'JPY', 100 / 31.27, 'C'],
			['X-KRJ', 1883, 'JPY', 3.738, 'C'], // the mean of Pusan's daily rates
			['X-KRJ', 1884, 'JPY', 5.329, 'C'],
			['X-KRJ', 1885, 'JPY', 100 / 18, 'D'],
			['X-KRJ', 1889, 'JPY', 100 / 14, 'D'],
			['X-KRJ', 1891, 'JPY', Math.sqrt((100 / 22) * 5.7), 'D'],
			['X-KRJ', 1892, 'JPY', 6.4975, 'C'], // 3,220 to 3,300 at five to the coin
			['X-KRJ', 1893, 'JPY', 6.4, 'D'],
			['X-AFR', 1845, 'INR', 1.5, 'D'], // two-thirds of an Indian rupee
			['X-AFR', 1870, 'INR', Math.sqrt(1.5 * 1.2), 'D'],
			['X-AFR', 1880, 'INR', 1.2, 'C'], // 13 annas 4 pies
			['X-AFR', 1890, 'INR', Math.sqrt(1.2 * (4 / 3)), 'D'],
			['X-XTB', 1879, 'INR', 16 / 6, 'C'], // six annas
			['X-MLC', 1853, 'MXP', 3000, 'D'], // Barth at Timbuktu
			['X-MLC', 1880, 'MXP', 4500, 'D'], // Lenz at Timbuktu
			['X-MLC', 1890, 'X-FRR', 400, 'D'], // Jaime at Koulikoro: 2 francs for 800
			['X-MLC', 1884, 'X-FRR', 600, 'D'], // Pietri at Ségou: 3,000 for five francs
			['X-MLC', 1898, 'X-FRR', 800, 'D'], // Baillaud: 4,000 shells for five francs
			['X-NGC', 1898, 'GBP', 80_000, 'E'],
			['X-INW', 1850, 'INR', 6600, 'D'],
			['X-INW', 1858, 'INR', 6500, 'D'], // Simmonds: 6,000 to 7,000
			['X-MLC', 1865, 'X-FRR', 800 / 3, 'D'], // Mage at Ségou: 3 francs for 800
			['X-MLC', 1881, 'X-FRR', 640, 'D'], // Gallieni: 2,400 to 4,000 for five francs
			['X-MLC', 1895, 'X-FRR', 600, 'D'], // Dubois: 1,500 for 2 francs 50
			['X-MLC', 1896, 'X-FRR', 800, 'D'], // Hourst: 3,000 to 5,000 for five francs
			['X-NGC', 1845, 'MXP', 2000, 'D'], // Duncan: a head for a dollar
			['X-NGC', 1850, 'MXP', 2500, 'D'], // Forbes: 2,400 to 2,600
			['X-IDM', 1810, 'X-XSD', Math.sqrt(4 * 3.25), 'D'],
			['X-USL', 1807, 'X-XSD', 3, 'D'],
			['X-ZAT', 1869, 'GBP', 1 / 0.275, 'D']
		];
		for (const [id, y, to, units, tier] of table) {
			near(1 / amount(at(id, y, to)), units, 1e-3);
			expect(at(id, y, to), `${id} ${y}`).toMatchObject({ tier });
		}
		const grams = (id: string, y: number, metal: string) =>
			amount(run(1, id, y, metal, y, 'cti')) * 31.1034768;
		// Album's silver standards, in nokhod of 0.192 g (R-174).
		for (const [y, nokhod] of [
			[1788, 600],
			[1791, 528],
			[1798, 480],
			[1810, 432],
			[1820, 384]
		] as const) {
			near(grams('X-IRT', y, 'XAG'), nokhod * 0.192, 1e-4);
			expect(at('X-IRT', y, 'XAG')).toMatchObject({ tier: y < 1797 ? 'D' : 'C' });
		}
		// The gold point of 1786 and the silver ones after it aren't joined, so no year may fall between.
		for (let y = 1768; y <= 1824; y++) expect(at('X-IRT', y, 'USD').ok, `X-IRT ${y}`).toBe(true);
		near(grams('X-XTB', 1850, 'XAG'), (6 / 16) * 165 * 0.0648, 1e-4);
		for (const [id, y] of [
			['X-MAF', 1815],
			['X-MAF', 1830]
		] as const)
			expect(at(id, y, 'XAG'), `${id} ${y}`).toMatchObject({ ok: true, tier: 'E' });
	});

	it('values the currencies R-139 left without a figure (R-140)', () => {
		const OZ = 31.1034768;
		const at = (id: string, y: number, to = 'XAG') => run(1, id, y, to, y, 'cti');
		const of = (id: string, y: number) => amount(at(id, y)) * OZ;
		const table: [string, number, number, string][] = [
			['X-MAM', 1700, 32.591, 'D'], // 7½ ounces to the dollar
			['X-MAM', 1721, 37.123, 'D'], // three to the pound sterling
			['X-MAM', 1767, 27.159, 'D'],
			['X-MAM', 1780, 30.46, 'D'],
			['X-MAM', 1790, 23.202, 'C'],
			['X-MAM', 1808, 19.554, 'C'], // eight-tenths of the dollar's 24.443 g
			['X-MAM', 1822, 18.106, 'C'],
			['X-MAM', 1837, 15.277, 'C'],
			['X-MAM', 1845, 15.277, 'C'],
			['X-MAM', 1852, 12.222, 'B'],
			['X-DKM', 1231, 70.16, 'D'], // three marks of pennies to 210.5 g
			['X-DKM', 1282, 42.09, 'D'],
			['X-DKM', 1320, 21.05, 'D'],
			['X-DKM', 1424, 30.4, 'D'],
			['X-DKM', 1513, 12.0, 'C'],
			['X-DKM', 1524, 9.15, 'C'],
			['X-DKM', 1535, 3.595, 'D'],
			['X-CHZ', 1425, 29.96, 'D'],
			['X-CHZ', 1780, 10.44, 'C'],
			['X-CHZ', 1821, 10.627, 'B'],
			['X-CHZ', 1851, 10.5, 'A'],
			['X-XGH', 1325, 1.4155, 'D'],
			['X-XGH', 1405, 0.8925, 'D'],
			['X-XIK', 1300, 12.528, 'D'],
			['X-XIK', 1345, 4.098, 'D'],
			['X-RSM', 1280, 2.01, 'C'],
			['X-RSM', 1343, 1.1317, 'C']
		];
		for (const [id, y, grams, tier] of table) {
			near(of(id, y), grams, 1e-3);
			expect(at(id, y)).toMatchObject({ tier });
		}
		near(amount(at('X-LRL', 1850, 'USD')), 1, 1e-6);
		near(1 / amount(at('X-LRL', 1876, 'USD')), 1.4555, 1e-3); // 85,000 dollars for £12,000
		near(1 / amount(at('X-LRL', 1893, 'USD')), 4, 1e-6);
		expect(at('X-LRL', 1878, 'USD')).toMatchObject({ tier: 'D' });
		near(1 / amount(at('X-ZAT', 1868, 'GBP')), 3.3333, 1e-3);
		near(1 / amount(at('X-ZAT', 1871, 'GBP')), 4, 1e-6);
		near(1 / amount(at('X-AOZ', 1692, 'X-PTR')), 25, 1e-6); // 20,000 shells to 800 réis
		near(1 / amount(at('X-AOZ', 1782, 'X-PTR')), 20, 1e-6);
		near(1 / amount(at('X-CNQ', 1147, 'X-CNW')), 1 / 400, 1e-6);
		expect(at('X-CNQ', 1147, 'X-CNW')).toMatchObject({ tier: 'D' });
		expect(at('X-CNQ', 1210, 'X-CNW')).toMatchObject({ tier: 'E' });
		near(1 / amount(at('X-AFR', 1836, 'GBP')), 14.375, 1e-6);
		near(1 / amount(at('X-AFR', 1898, 'GBP')), 20, 1e-6);
		// Years without a figure are estimated between the ones known (R-200).
		for (const [id, y] of [
			['X-MAM', 1745], // no rate between 1721 and 1767
			['X-AOZ', 1600], // no rate between 1553 and 1622
			['X-DKM', 1380],
			['X-DKM', 1538],
			['X-CHZ', 1600],
			['X-XGH', 1380],
			['X-CNQ', 1180],
			['X-RSM', 1300]
		] as const)
			expect(at(id, y, 'XAG'), `${id} ${y}`).toMatchObject({ ok: true, tier: 'E' });
	});

	it('values the older currencies whose fineness was found later (R-137)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number, metal = 'XAG') =>
			amount(run(1, id, y, metal, y, 'cti')) * OZ;
		near(of('X-XGA', -479), 12.068, 1e-3);
		near(of('X-XGA', -349), 12.068, 1e-3); // struck again from 404 BCE (R-207)
		near(of('X-XGK', -399), 7.99, 1e-3);
		near(of('X-XGK', -399) / of('X-XAR', -399), 2, 0.1); // passed as two Attic drachmas
		near(of('X-XTY', 30), 13.603, 1e-3);
		near(of('X-XAK', 1200, 'XAU'), 2.277, 1e-3);
		near(of('X-XCB', 1250, 'XAU'), 2.332, 1e-3);
		for (const [y, grams, tier] of [
			[600, 1.137, 'C'],
			[640, 0.758, 'D'],
			[660, 1.099, 'C'],
			[695, 0.455, 'D']
		] as const) {
			near(of('X-XVT', y, 'XAU'), grams, 1e-3);
			expect(run(1, 'X-XVT', y, 'XAU', y, 'cti')).toMatchObject({ tier });
		}
		// Falling between 609 and 636, not a step.
		expect(of('X-XVT', 622, 'XAU')).toBeGreaterThan(0.8);
		expect(of('X-XVT', 622, 'XAU')).toBeLessThan(1.1);
	});

	it('values the currencies from before 1800 by their metal (R-130)', () => {
		const OZ = 31.1034768;
		const of = (id: string, y: number, metal = 'XAG') =>
			amount(run(1, id, y, metal, y, 'cti')) * OZ;
		near(2 * of('X-CNZ', 1265), 37.3, 1e-3); // two guan to the liang
		near(10 * of('X-CNZ', 1290), 37.3, 1e-3); // ten, from 1287
		near(of('X-DEI', 1600), 25.984, 1e-3);
		near(of('X-DEI', 1745) / of('X-ATT', 1745), 0.991, 5e-3); // the same coin
		near(of('X-DEL', 1403), 45.681, 1e-3);
		near(of('X-DEL', 1620), (25.984 * 16) / 52, 1e-3); // the thaler at 52 schillings
		near(of('X-DEL', 1622), 25.746 / 3, 1e-3); // at three marks
		near(of('X-DEL', 1670), 233.856 / 31.5, 1e-3); // the Zinna standard
		near(of('X-NLL', 1606) / of('NLG', 1606), 1.9, 2e-2); // the tariff's 38 stuivers
		near(60 * of('X-CZG', 1400), 105.6, 1e-3);
		near(of('X-CZG', 1425), 1.504, 1e-3); // 6% worse than before
		near(of('X-CZG', 1469), 1.67, 1e-3); // King George's ordinance
		near(of('X-CZG', 1483), 1.44, 1e-3); // 8 loth against 7
		near(of('X-PLT', 1409), 66.387, 1e-3);
		near(of('X-XAM', 1100, 'XAU'), 3.687, 1e-3);
		near(of('X-INY', 1550, 'XAU'), 2.887, 1e-3);
		// 52.4 grains from the start, at the later fineness; then the old pagoda at 8s 4d, the Spanish dollar at 5s (R-200).
		near(of('X-INY', 1400, 'XAU'), 2.865, 1e-3);
		expect(run(1, 'X-INY', 1400, 'XAU', 1400, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-INY', 1632, 'X-XSD', 1632, 'cti')), 5 / 3, 1e-3);
		for (const [id, y, tier] of [
			['X-CNZ', 1265, 'C'],
			['X-DEI', 1600, 'B'],
			['X-DEL', 1403, 'C'],
			['X-DEL', 1620, 'D'],
			['X-CZG', 1400, 'C'],
			['X-CZG', 1410, 'D'],
			['X-CZG', 1469, 'C'],
			['X-PLT', 1409, 'C']
		] as const)
			expect(run(1, id, y, 'XAG', y, 'cti')).toMatchObject({ tier });
		// No standard is sourced for these years: estimates from those beside them (R-200).
		for (const [id, y] of [
			['X-CZG', 1450],
			['X-INY', 1600]
		] as const)
			expect(run(1, id, y, 'XAG', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('carries the occupation yuans of North and Central China back by Beijing’s and Shanghai’s prices (R-095)', () => {
		// The Bank of Japan's Table 56 (1947) and Wong's Table 6 (1936 = 100): Beijing from August 1939,
		// 1940's mean; 1942's mean in Shanghai.
		const nc = history.cpi['CN-NC']!;
		const cc = history.cpi['CN-CC']!;
		expect(nc.start).toBe(1939);
		const beijing1940 = [284, 357, 381, 405, 452, 429, 398, 403, 407, 410, 404, 409];
		near(nc.values[1940 - nc.start]!, beijing1940.reduce((a, b) => a + b) / 12, 1e-5);
		// Manchukuo: Hsinking's prices (June 1937 = 100), 1938's mean.
		const mc = history.cpi['CN-MC']!;
		expect(mc.start).toBe(1937);
		const hsinking1938 = [100, 103, 104, 107, 116, 129, 135, 133, 130, 129, 125, 125];
		near(mc.values[1938 - mc.start]!, hsinking1938.reduce((a, b) => a + b) / 12, 1e-5);
		// From 1945 the Bank's figures are gold prices: left out in both.
		expect(nc.values[1945 - nc.start] ?? null).toBeNull();
		const shanghai = [1682, 1730, 1782, 1978, 2384, 2575, 2895, 2909, 2935, 3043, 3726, 3899];
		near(cc.values[1942 - cc.start]!, shanghai.reduce((a, b) => a + b) / 12, 1e-5);
		// Shanghai's 1945, on another base, is left out.
		expect(cc.values[1945 - cc.start] ?? null).toBeNull();
		// A yuan of 1943 goes back to 1941 by Beijing's prices and converts at 1941's rate.
		const back = (nc.values[1941 - nc.start]! / nc.values[1943 - nc.start]!) * 100;
		near(
			amount(run(100, 'X-CNF', 1943, 'USD', 1941)),
			back / at(history.fx['X-CNF']!, 1941)!,
			1e-6
		);
	});

	it('takes US prices before 1774 from McCusker’s composite index', () => {
		// Table A-2, col. 6 (1860 = 100): 130 in 1700, 76 in 1720, 97 in 1774, where Clio Infra joins.
		const cpi = history.cpi.US!;
		const p = (y: number) => cpi.values[y - cpi.start]!;
		expect(cpi.start).toBe(1700);
		near(p(1700) / p(1774), 130 / 97, 1e-5);
		near(p(1720) / p(1774), 76 / 97, 1e-5);
		expect(tierAt(cpi, 1719)).toBe('D');
		expect(tierAt(cpi, 1720)).toBe('C');
	});

	it('values the Confederate dollar by its price of gold, in greenbacks (R-092)', () => {
		// Schwab (1901), p. 167: 1863's months average 9.008 Confederate dollars for a gold dollar;
		// at $20.671834 an ounce and the year's gold in greenbacks, 6.12 to the paper dollar.
		const xcd = history.fx['X-XCD']!;
		const gold = (y: number) => at(history.fx.XAU!, y)! * 20.671834;
		near(at(xcd, 1863)!, (108.1 / 12) * gold(1863), 1e-4);
		near(at(xcd, 1864)!, (282 / 12) * gold(1864), 1e-4);
		near(amount(run(1, 'USD', 1863, 'X-XCD', 1863)), 6.12, 0.005);
		// Years of high inflation are D; their months carry the detail (golden-months).
		const tier = (y: number) => xcd.segments.find((g) => g[0] <= y && y <= g[1])?.[3];
		expect([1861, 1862, 1863, 1864, 1865].map(tier)).toEqual(['C', 'D', 'D', 'D', 'C']);
		// Lerner's index (January–March 1861 = 100), the mean of each year's months.
		const csa = history.cpi['US-CSA']!;
		near(at(csa, 1863)!, 17_428 / 12, 1e-4);
		near(at(csa, 1864)! / at(csa, 1861)!, 3992 / (1448 / 12), 1e-4);
		// 1865, January to March: each month's gold price in Confederate notes over its price in
		// greenbacks (Mitchell 1908, p. 6), averaged.
		near(at(xcd, 1865)!, (53 / 2.162 + 58 / 2.055 + 61 / 1.738) / 3, 1e-4);
		// 1865: the mean of January to April (Historical Statistics of the United States, Eh128), C.
		near(at(csa, 1865)!, (5824 + 6427 + 8336 + 9211) / 4, 1e-4);
		// Its prices stop in 1865: carried to today through the dollar's.
		expect(run(100, 'X-XCD', 1864, 'USD', 2020, 'cti').ok).toBe(true);
		expect(run(100, 'X-XCD', 1864, 'USD', 2020, 'itc').ok).toBe(false);
		// Within the war, Confederate prices: 100 of 1862 bought what 374.1 did in 1863.
		near(amount(run(100, 'X-XCD', 1862, 'X-XCD', 1863, 'itc')), (100 * 17_428) / 4658, 1e-4);
		expect(at(xcd, 1866) ?? null).toBeNull();
	});

	it('meets the market where a silver rate takes over', () => {
		// Two sources, a year apart: the coin's silver, then the rate in London.
		near(at(history.fx.MXP!, 1898)! / at(history.fx.MXP!, 1899)!, 1, 0.06);
		near(at(history.fx.MXP!, 1885)! / at(history.fx.MXP!, 1886)!, 0.9, 0.05);
	});

	it('follows Austrian prices from 1800 to today', () => {
		const s = history.cpi.AT!;
		// Hubmann, Jobst and Maier (2020), table 6: 1914 = 100, 1925 = 1,504,300, 1937 = 100.9 on 1925.
		// In gulden: 16.8 crowns to 100 paper ones, 84 to 100 of Wiener Währung, 200 from 1858 (R-192).
		near(at(s, 1914)! / at(s, 1800)!, (100 / 5.7) * (16.8 / 200), 0.001);
		near(at(s, 1914)! / at(s, 1830)!, (100 / 54.1) * (84 / 200), 0.001);
		expect([1810, 1811, 1812, 1857].map((y) => tierAt(s, y))).toEqual(['C', 'D', 'C', 'B']);
		near(at(s, 1914)! / at(s, 1858)!, 100 / 82.8, 0.001);
		// 1811 is D for its own dates; an amount that only passes through it keeps C.
		expect(s.segments.find(([from]) => from === 1811)![5]![0]).toBe('C');
		expect(run(1, 'X-AHG', 1811, 'USD', 2019)).toMatchObject({ tier: 'D' });
		for (const [y, c, to] of [
			[1805, 'USD', 2019],
			[1809, 'EUR', 2018],
			[1805, 'X-AHG', 1830]
		] as const)
			expect(run(1, 'X-AHG', y, c, to), `${y} ${c}`).toMatchObject({ tier: 'C' });
		// Their table 9: bread at 4.3 kreuzer of convention money in 1830 is €1.55 of 2018 (here €1.49, as prices from 1999 are the euro area's).
		near(amount(run((4.3 / 60) * 2.5, 'X-AHG', 1830, 'EUR', 2018)), 1.55, 0.05);
		// A gulden's own prices and British ones no longer disagree 19 times over in 1804.
		for (const y of [1804, 1830, 1854]) {
			const own = amount(run(1, 'X-AHG', y, 'USD', 2019));
			expect(own / amount(run(1, 'X-AHG', y, 'USD', 2019, 'gb'))).toBeLessThan(3);
		}
		near(at(s, 1925)! / at(s, 1914)!, 15_043, 0.001);
		near(at(s, 2018)! / at(s, 1925)!, 76.355, 0.03);
		expect(s.breaks).toBeUndefined();
		// 2 kronen a gulden, 10,000 a schilling, 1.5 of those one of 1945.
		near(
			amount(run(1, 'X-AHG', 1880, 'ATS', 1995)),
			((2 / 10_000 / 1.5) * at(s, 1995)!) / at(s, 1880)!,
			0.001
		);
	});

	it('keeps older runs of prices apart from later ones', () => {
		for (const [e, from, to, later] of [
			['RO', 1921, 1947, 1950],
			['RU', 1853, 1923, 1953],
			['CU', 1903, 1957, 1970]
		] as const) {
			const s = history.cpi[e]!;
			expect(at(s, from)).toBeGreaterThan(0);
			expect(at(s, to)).toBeGreaterThan(0);
			expect(s.breaks).toContain(later);
		}
	});

	it('joins Greek prices across 1944, at C (Bank of Greece, SEEMHN 2014; R-029)', () => {
		const gr = history.cpi.GR!;
		expect(gr.breaks).toBeUndefined();
		near(at(gr, 1945)! / at(gr, 1938)!, 18.957 * 50e9, 1e-4);
		// 1941 to 1943 on 1939 = 100.2; 1944 has months only.
		near(at(gr, 1943)! / at(gr, 1939)!, 28613.4 / 100.2, 1e-4);
		near(at(gr, 1941)! / at(gr, 1939)!, 309.3 / 100.2, 1e-4);
		expect(at(gr, 1944) ?? undefined).toBeUndefined();
		// The check: the UN's Athens index has 101 in 1938 and 17,586 in 1947.
		near(at(gr, 1947)! / at(gr, 1938)! / 50e9, 17586 / 101, 0.05);
		expect(run(100, 'X-GRR', 1938, 'GRD', 1960)).toMatchObject({ ok: true, tier: 'C' });
	});

	it('gives the years of 1921–23 and 1947 from their months (R-029)', () => {
		near(amount(run(1, 'USD', 1921, 'X-ATK', 1921)), 1010, 0.005);
		near(amount(run(1, 'USD', 1947, 'X-CNU', 1947)), 49_667, 0.001);
		// Hungary and Poland: the mean of the Federal Reserve's twelve monthly averages (January 1928, pp. 57–59).
		for (const [id, y, value] of [
			['X-HUK', 1922, 1435.8],
			['X-HUK', 1923, 10_687],
			['X-HUK', 1924, 69_686],
			['X-PLM', 1921, 2023],
			['X-PLM', 1922, 7248.8]
		] as const)
			near(amount(run(1, 'USD', y, id, y)), value, 0.001);
		// Poland's wholesale prices rose 157-fold from 1922 to 1923.
		const pl = history.cpi.PL!;
		near(at(pl, 1923)! / at(pl, 1922)!, 157.34, 0.001);
		near(at(pl, 1923)! / at(pl, 1924)!, 0.088249, 0.001);
		expect(tierAt(pl, 1923)).toBe('D');
	});

	it('takes Guinea-Bissau’s parallel rate for 1976–92 and says where it ends (R-028)', () => {
		for (const [y, value, tier] of [
			// The Ministry of Economy's averages (Guimarães 1992, tables 18 and 19).
			[1976, 66.02, 'D'], // estimated: the official 30.2 with the gap of 1977
			[1977, 73.6, 'D'],
			[1980, 73.9, 'D'],
			[1983, 120, 'C'],
			[1984, 250, 'D'],
			[1985, 400, 'D'],
			[1986, 550, 'C'],
			[1987, 943.98, 'D'],
			[1990, 2690.3, 'C'],
			[1991, 4463.5, 'C'],
			[1992, 7495.56, 'C'],
			[1993, 10_081.9, 'B']
		] as const) {
			const r = run(1, 'USD', y, 'GWP', y);
			near(amount(r), value, 0.001);
			expect(r).toMatchObject({ tier });
		}
		for (const [y, text] of [
			[1976, 'An estimate, as no market rate was found for 1976'],
			[1980, 'five times the official rate in 1980'],
			[1993, 'The official rate again']
		] as const)
			expect(JSON.stringify(run(1, 'USD', y, 'GWP', y))).toContain(text);
	});

	it('keeps 1862–78 in paper dollars on both sides of a cross rate', () => {
		// Neither the guilder nor the franc left its parity with the pound; only the dollar fell.
		for (const year of [1864, 1865, 1870, 1875]) {
			near(amount(run(1, 'GBP', year, 'NLG', year)), 12.1, 0.03);
			near(amount(run(1, 'GBP', year, 'X-FRR', year)), 25.22, 0.015);
			near(amount(run(1, 'GBP', year, 'CHF', year)), 25.22, 0.015);
		}
		// Officer’s rate for 1865 (Bank of England, A millennium of macroeconomic data, A33) is $7.69.
		near(amount(run(1, 'GBP', 1865, 'USD', 1865)), 7.69, 0.03);
	});

	it('reads Spain’s pesos and pence per peso as pesetas per pound', () => {
		// Read off the chart in Banco de España, Estudios de Historia Económica 47, p. 44.
		for (const [year, perPound] of [
			[1880, 25],
			[1898, 39.2],
			[1899, 31.4],
			[1901, 34.8],
			[1914, 26.1]
		] as const)
			near(amount(run(1, 'GBP', year, 'ESP', year)), perPound, 0.04);
	});

	it('explains or rates the extreme moves of the tenth pass (2026-12-05)', () => {
		// Poland 1927: Clio's −36% was the Warsaw index's rebasing (1.719 new zlotys to the old).
		const pl = history.cpi.PL!;
		near(at(pl, 1927)! / at(pl, 1926)!, 1.103, 0.01);
		expect(tierAt(pl, 1927)).toBe('C');
		// Mexico 1914–16: the Revolution's paper money, rated D; 1917 the coin again, at about 2.
		const mx = history.fx.MXP!;
		for (const y of [1914, 1915, 1916]) expect(tierAt(mx, y)).toBe('D');
		expect(tierAt(mx, 1917)).toBe('B');
		near(at(mx, 1917)!, 2, 0.1);
		// Guinea 1986: the syli's end and the franc's devaluation, explained; no longer D.
		expect(tierAt(history.fx.GNS!, 1986)).toBe('C');
		const gn = history.lineage.find((x) => x.from === 'GNS' && x.to === 'GNF')!;
		expect(gn.date).toBe('1986-01-06');
		expect(gn.source).toBe('lineage-imf-areaer-1987');
		// Albania 1932–33: confirmed by the official wholesale index.
		for (const y of [1932, 1933]) expect(tierAt(history.cpi.AL!, y)).toBe('C');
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
			expect(['A', 'B', 'C', 'D', 'E']).toContain(l.tier);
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

describe('golden: gold and silver by the troy ounce (M5)', () => {
	it('prices an ounce at the statutory and market prices of its year', () => {
		near(amount(run(1, 'XAU', 1900, 'USD', 1900, 'cti')), 20.67, 0.001);
		near(amount(run(1, 'XAU', 1950, 'USD', 1950, 'cti')), 35, 0.001);
		// Through the pound in the greenback years: gold traded at a premium in paper dollars.
		near(amount(run(1, 'XAU', 1865, 'USD', 1865, 'cti')), 31.8, 0.05);
		// Sterling's own: £3 17s 10½d a standard ounce, so about £4.25 a fine one.
		near(amount(run(1, 'XAU', 1850, 'GBP', 1850, 'cti')), 4.2477, 0.001);
		// Silver in 1900: about 62 cents (US Mint).
		near(amount(run(1, 'XAG', 1900, 'USD', 1900, 'cti')), 0.62, 0.02);
	});

	it('moves an ounce through time only as money, since metal has no price index', () => {
		// Sold in 1900 for $20.67, which has followed US prices since.
		const sold = run(1, 'XAU', 1900, 'USD', 2020, 'cti');
		expect(sold.ok).toBe(true);
		expect(run(1, 'XAU', 1900, 'USD', 2020, 'itc').ok).toBe(false);
		// Dollars of 1900 brought to 2020 prices, then bought gold at the 2020 price.
		const bought = run(20.67, 'USD', 1900, 'XAU', 2020, 'itc');
		expect(bought.ok).toBe(true);
		expect(amount(bought)).toBeLessThan(1); // gold outpaced US prices
	});

	it('takes the dollar of before 1792 by its silver, and sterling’s paper price of gold', () => {
		// Before 1792 the US dollar is the Spanish dollar it was defined by: its silver, not a
		// market price of silver in dollars (R-093).
		near(amount(run(1, 'XAG', 1780, 'USD', 1780, 'cti')), 31.1034768 / 24.443, 1e-4);
		// Sterling inconvertible, 1797–1820: gold's paper price since R-066.
		expect(run(1, 'XAU', 1810, 'GBP', 1810, 'cti').ok).toBe(true);
	});
});

describe('golden: by weight of metal (M5)', () => {
	it('keeps the ounce: what the same gold is worth later, at that later price', () => {
		// An ounce kept from 1900 to 2020 is an ounce, at the 2020 price (about $1,770).
		const kept = run(1, 'XAU', 1900, 'USD', 2020, 'metal');
		const price2020 = amount(run(1, 'XAU', 2020, 'USD', 2020, 'cti'));
		near(amount(kept), price2020, 1e-9);
		expect(price2020).toBeGreaterThan(1500);
		expect(kept.ok && kept.steps.some((s) => s.operation === 'hold')).toBe(true);
		// Dollars of 1900 bought gold at $20.67, kept to 2020, and sold.
		near(amount(run(20.67, 'USD', 1900, 'USD', 2020, 'metal')), price2020, 0.01 * price2020);
	});

	it('goes by gold for paper money, by silver for silver money', () => {
		const r = run(1, 'USD', 1900, 'USD', 2020, 'metal');
		expect(r.ok && r.steps.find((s) => s.operation === 'hold')).toMatchObject({ good: 'XAU' });
		const s = run(1, 'X-XRD', 50, 'USD', 2020, 'metal');
		expect(s.ok && s.steps.find((x) => x.operation === 'hold')).toMatchObject({ good: 'XAG' });
	});

	it('values a denarius by its silver, through no dollar of its own time', () => {
		const silver2020 = amount(run(1, 'XAG', 2020, 'USD', 2020, 'cti'));
		// 3.75 g of silver in 50 CE: 3.75 / 31.1 of an ounce at the 2020 price.
		const d = run(1, 'X-XRD', 50, 'USD', 2020, 'metal');
		near(amount(d), (silver2020 * 3.75) / 31.1034768, 1e-4);
		expect(d.ok && d.tier).toBe('C');
		const step = d.ok ? d.steps[0] : undefined;
		expect(step).toMatchObject({ operation: 'fx', from: 'X-XRD', to: 'XAG' });
		// Its first coins, 211 BCE: 4.5 g.
		near(amount(run(1, 'X-XRD', -210, 'XAG', -210, 'cti')), 4.5 / 31.1034768, 1e-4);
	});

	it('follows the assayed fineness reign by reign, Nero to Trajan', () => {
		const grams = (year: number) => amount(run(1, 'X-XRD', year, 'XAG', year, 'cti')) * 31.1034768;
		// 80% under Vespasian, pure under Domitian 82–84, 90% from 85, 80% again in 100.
		near(grams(75), 3.4 * 0.8, 1e-4);
		expect(grams(83)).toBeGreaterThan(grams(75));
		near(grams(90), 3.45 * 0.9, 1e-4);
		// Augustus to Nero by issue (2015, p. 701); 5–13, which it doesn't list, stays at 3.7 g.
		for (const [y, g] of [
			[1, 3.8],
			[9, 3.7],
			[30, 3.75],
			[55, 3.65],
			[66, 2.76],
			[68, 3.105],
			[83, 3.55],
			[97, 2.97]
		] as const)
			near(grams(y), g, 1e-4);
		expect(grams(100)).toBeLessThan(grams(90));
		const d = run(1, 'X-XRD', 75, 'USD', 2020, 'metal');
		expect(d.ok && d.tier).toBe('B');
	});

	it('follows the antoninianus from Philip to Gallienus, halved, at D (R-049)', () => {
		const d = run(1, 'X-XRD', 250, 'USD', 2020, 'metal');
		expect(d.ok && d.tier).toBe('D');
		// Pannekeet, Table 7, silver a coin; Philip is the mean of four groups in his Table 3.
		for (const [year, silver] of [
			[246, (1.79 + 1.57 + 1.74 + 1.6) / 4],
			[250, 1.43],
			[252, 1.17],
			[254, 1.28],
			[256, 0.95],
			[258, 0.6],
			[262, 0.46],
			[264, 0.32],
			[266, 0.17]
		] as const)
			near(amount(run(1, 'X-XRD', year, 'XAG', year, 'cti')) * 31.1034768, silver / 2, 1e-4);
		// Joined to 238 (E).
		expect(((r) => r.ok && r.tier)(run(1, 'X-XRD', 241, 'XAG', 241, 'cti'))).toBe('E');
	});

	it('follows the collapse and Aurelian’s reform through the coins worth 2 denarii', () => {
		const grams = (year: number) => amount(run(1, 'X-XRD', year, 'XAG', year, 'cti')) * 31.1034768;
		const tier = (year: number) => {
			const r = run(1, 'X-XRD', year, 'XAG', year, 'cti');
			return r.ok ? r.tier : undefined;
		};
		// 238: about 2.2 g of silver in an antoninianus of 2 denarii (C).
		near(grams(238), 1.1, 1e-3);
		expect(tier(238)).toBe('C');
		// 268: less than 0.1 g a coin, an upper bound (D).
		near(grams(268), 0.05, 1e-3);
		expect(tier(268)).toBe('D');
		// 274: the aurelianus, 4.03 g at 5%, at 2 denarii; 294: traded at 4 (C).
		near(grams(274), (4.03 * 0.05) / 2, 1e-3);
		near(grams(294), (4.03 * 0.05) / 4, 1e-3);
		expect([tier(274), tier(294)]).toEqual(['C', 'C']);
		// The reform raised the denarius's silver; the market wore it down again.
		expect(grams(274)).toBeGreaterThan(grams(268));
		expect(grams(294)).toBeLessThan(grams(274));
	});

	it('passes through the Edict on Maximum Prices: 6,000 denarii a pound of silver', () => {
		// A pound of 328.9 g (Wikipedia, "Ancient Roman units of measurement").
		near(amount(run(6000, 'X-XRD', 301, 'XAG', 301, 'cti')) * 31.1034768, 328.9, 1e-3);
		expect(run(1, 'X-XRD', 301, 'XAG', 301, 'cti')).toMatchObject({ ok: true, tier: 'B' });
		// Caracalla's antoninianus of 215: 5.11 g of about 50% silver, for 2 denarii.
		near(amount(run(1, 'X-XRD', 215, 'XAG', 215, 'cti')) * 31.1034768, 1.2775, 1e-3);
	});

	it('goes on to 388 as a unit of account, from the price of gold in talents (D)', () => {
		const gold = (year: number) => amount(run(1, 'XAU', year, 'X-XRD', year, 'cti'));
		// A talent of 6,000 drachmas, 4 to the denarius: 1,500 denarii. A Roman pound of gold
		// (328.9 g) in 333 cost 7,200 T (P. Vindob. G 25840) and 7,680 T (PSI 14.1423).
		const pound333 = Math.sqrt(7200 * 7680) * 1500;
		near(gold(333) * (328.9 / 31.1034768), pound333, 1e-3 * pound333);
		expect(run(1, 'X-XRD', 333, 'XAG', 333, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		// 339: 13,200 T a pound, so a solidus of 1/72 pound was 275,000 denarii, as Harper has it.
		near((gold(339) * (328.9 / 31.1034768)) / 72, 275000, 275);
		// The inflation: from 1,000 denarii a solidus's gold in 301 to tens of millions by 388.
		expect(gold(388) / gold(301)).toBeGreaterThan(10000);
		expect(run(1, 'X-XRD', 389, 'XAG', 389, 'cti').ok).toBe(false);
	});

	it('has no other method for it: no price index reaches back so far', () => {
		expect(run(1, 'X-XRD', 50, 'USD', 2020, 'itc').ok).toBe(false);
		expect(run(1, 'X-XRD', 50, 'USD', 2020, 'cti').ok).toBe(false);
		expect(run(1, 'X-XRD', 50, 'USD', 2020, 'ref').ok).toBe(false);
		// Nor any year outside its life.
		expect(run(1, 'X-XRD', 400, 'USD', 2020, 'metal').ok).toBe(false);
	});
});

describe('golden: in wheat (M5)', () => {
	const KG_PER_HL = (27.2155 / ((2150.42 * 2.54 ** 3) / 1000)) * 100;

	it('prices a hectolitre of wheat by the World Bank’s tonne, and in Roman Egypt in silver', () => {
		near(KG_PER_HL, 77.23, 0.01);
		// 2020: US HRW averaged about $232 a tonne, so about $18 a hectolitre.
		const hl2020 = amount(run(1, 'X-XWT', 2020, 'USD', 2020, 'cti'));
		expect(hl2020).toBeGreaterThan(14);
		expect(hl2020).toBeLessThan(22);
		// 25–49 CE: Harper's median, 16.95 g of silver a hectolitre.
		near(amount(run(1, 'X-XWT', 37, 'XAG', 37, 'cti')) * 31.1034768, 16.95, 0.01);
	});

	it('says what a denarius bought in wheat, and what that wheat costs today', () => {
		// 40 CE, within the 25–49 point: 3.75 g of silver buys 3.75 / 16.95 of a hectolitre.
		const d = run(1, 'X-XRD', 40, 'USD', 2020, 'wheat');
		expect(d.ok).toBe(true);
		const hl2020 = amount(run(1, 'X-XWT', 2020, 'USD', 2020, 'cti'));
		near(amount(d), (3.75 / 16.95) * hl2020, 0.01);
		expect(d.ok && d.steps.find((s) => s.operation === 'hold')).toMatchObject({
			good: 'X-XWT',
			tier: 'C'
		});
		// Wheat stands for all prices: C at best.
		expect(d.ok && d.tier).toBe('C');
	});

	describe('through British prices, from wheat (R-179)', () => {
		/** Pounds of 1270 for a hectolitre of wheat, the long way: the geometric mean of 1260–1280. */
		const pounds = () => {
			let logs = 0;
			for (let y = 1260; y <= 1280; y++)
				logs += Math.log(
					amount(run(1, 'X-XWT', y, 'GBP', y, 'cti')) * amount(run(1, 'GBP', y, 'GBP', 1270))
				);
			return Math.exp(logs / 21);
		};

		/** Wheat's price in silver averaged within 25 years, over that year's own, the long way. */
		const average = (year: number) => {
			const counts = { A: 4, B: 4, C: 3, D: 2, E: 1 };
			let [sum, weights, own] = [0, 0, NaN];
			for (let y = year - 25; y <= year + 25; y++) {
				const r = run(1, 'X-XWT', y, 'XAG', y, 'cti');
				if (!r.ok) continue;
				const weight = counts[r.tier] * (1 - Math.abs(y - year) / 26);
				if (y === year) own = Math.log(amount(r));
				sum += weight * Math.log(amount(r));
				weights += weight;
			}
			return Math.exp(sum / weights - own);
		};

		it('doesn’t jump with one harvest or one doubtful price (R-198)', () => {
			// An ounce of silver bought seven times as much in 1177 as in 1176 before.
			const value = (id: string, y: number) => amount(run(1, id, y, 'USD', 2019, 'gb'));
			for (let y = -549; y <= 1209; y++) {
				const [a, b] = [y - 1, y].map((z) => run(1, 'XAG', z, 'USD', 2019, 'gb'));
				// Barley stands in for wheat in 419–416 BCE.
				if (!a!.ok || !b!.ok || (y >= -418 && y <= -414)) continue;
				expect(Math.abs(Math.log(b!.amount / a!.amount)), `${y}`).toBeLessThan(Math.log(1.3));
			}
			// England's pound was valued by Constantinople's wheat to 1176: $414 in 1170, $2,415 in 1180.
			near(value('GBP', 1170), 3140, 10);
			near(value('GBP', 1180), 2736, 10);
		});

		it('keeps a denarius’s wheat to 1270, then follows British prices', () => {
			const r = run(1, 'X-XRD', 40, 'USD', 2020, 'gb');
			const wheat = amount(run(1, 'X-XRD', 40, 'X-XWT', 40, 'cti'));
			// At wheat's average price around the year, not that year's alone (R-198).
			const near40 = average(40);
			near(amount(r), (wheat / near40) * pounds() * amount(run(1, 'GBP', 1270, 'USD', 2020)), 1e-9);
			expect(r.ok && r.steps[0]).toMatchObject({
				rate: wheat / near40,
				around: { from: 15, to: 65, alone: wheat }
			});
			// “In wheat” keeps the year's own.
			const own = run(1, 'X-XRD', 40, 'USD', 2020, 'wheat');
			expect(own.ok && own.steps[0]).toMatchObject({ rate: wheat });
			// Several times the same wheat's price in 2020.
			expect(amount(r) / amount(run(1, 'X-XRD', 40, 'USD', 2020, 'wheat'))).toBeGreaterThan(4);
			expect(r.ok && r.tier).toBe('D');
			expect(r.ok && r.steps.map((s) => s.operation)).toEqual([
				'fx',
				'hold',
				'fx',
				'inflate',
				'fx'
			]);
			expect(r.ok && r.steps[2]).toMatchObject({ average: { from: 1260, to: 1280 } });
			expect(r.ok && r.steps[3]).toMatchObject({ economy: 'GB', reference: true });
			// One note for the 21 harvests, and the pound's own.
			const sold = r.ok ? r.steps[2]! : undefined;
			expect(sold?.operation === 'fx' && sold.notes!.length).toBeLessThan(5);
		});

		it('goes in barley where no wheat price survives, and agrees with wheat beside it', () => {
			// 2600–2101 BCE, 616–615 BCE and 419–416 BCE: silver has a price of barley and none of wheat.
			for (const year of [-2599, -2101, -615, -614, -418, -415]) {
				expect(run(1, 'XAG', year, 'X-XWT', year, 'cti').ok).toBe(false);
				const r = run(1, 'XAG', year, 'USD', 2020, 'gb');
				expect(r.ok && r.tier).toBe('E');
				expect(r.ok && r.steps).toContainEqual(
					expect.objectContaining({ operation: 'hold', good: 'X-XBL', handover: true })
				);
			}
			// England's wheat cost 1.36 times its barley over the same 19 years (1.08–1.92).
			const r = run(1, 'X-XBS', -2101, 'USD', 2020, 'gb');
			const sold = r.ok
				? r.steps.find((s) => s.operation === 'fx' && s.from === 'X-XBL')
				: undefined;
			const rate = sold?.operation === 'fx' ? sold.rate : NaN;
			near(pounds() / rate, 1.37, 0.02);
			// So a shekel isn't worth several times as much on the other side of 2100 BCE.
			const next = amount(run(1, 'X-XBS', -2099, 'USD', 2020, 'gb'));
			near(amount(r) / next, 1.47, 0.02);
		});

		it('leaves “In barley” to the Near East', () => {
			expect(run(1, 'GBP', 1270, 'USD', 2019, 'barley').ok).toBe(false);
		});

		it('comes back to the same amount', () => {
			for (const [id, year] of [
				['XAG', -2200],
				['X-XRD', 40],
				['XAG', 40],
				['XAU', 1100],
				['XAG', 1300],
				['X-XWT', 40]
			] as const) {
				const there = amount(run(1, id, year, 'USD', 2020, 'gb'));
				near(amount(run(there, 'USD', 2020, id, year, 'gb')), 1, 1e-9);
			}
		});

		it('needs no wheat from 1209, when England’s index begins', () => {
			const r = run(1, 'XAG', 1300, 'USD', 2020, 'gb');
			near(
				amount(r),
				amount(run(1, 'XAG', 1300, 'GBP', 1300, 'cti')) * amount(run(1, 'GBP', 1300, 'USD', 2020)),
				1e-9
			);
			expect(r.ok && r.steps.some((s) => s.operation === 'hold')).toBe(false);
			// A pound of 1300 is its own prices, not a stand-in.
			const pound = run(1, 'GBP', 1300, 'USD', 2020, 'gb');
			near(amount(pound), amount(run(1, 'GBP', 1300, 'USD', 2020)), 1e-9);
			expect(pound.ok && pound.steps.some((s) => 'reference' in s && s.reference)).toBe(false);
		});

		it('has no index to hand over to between two ancient years', () => {
			expect(run(1, 'X-XRD', 40, 'XAG', 1100, 'gb').ok).toBe(false);
			expect(run(1, 'X-XRD', 40, 'XAG', 1240, 'gb').ok).toBe(false);
		});

		it('is nearer than holding metal to other countries’ own prices (1695–1785)', () => {
			// Portugal, the Ottoman Empire and France, each against its own index.
			for (const id of ['X-PTR', 'X-OTK', 'X-XLT'])
				for (const year of [1705, 1745, 1785]) {
					const own = amount(run(1, id, year, 'USD', 2020));
					const miss = (m: 'gb' | 'metal') =>
						Math.abs(Math.log(amount(run(1, id, year, 'USD', 2020, m)) / own));
					expect(miss('gb')).toBeLessThan(miss('metal'));
				}
		});
	});

	it('prices today’s wheat at its latest year, since no live rate quotes it', () => {
		const now = convert(
			{
				amount: 1,
				from: { currency: 'X-XRD', pin: { year: 40 } },
				to: { currency: 'USD' },
				method: 'wheat'
			},
			ctx
		);
		expect(now.ok).toBe(true);
		const sold = now.ok ? now.steps.findLast((s) => s.operation === 'fx') : undefined;
		expect(sold).toMatchObject({ from: 'X-XWT', to: 'USD' });
		expect(sold && sold.operation === 'fx' && sold.period !== 'current').toBe(true);
	});

	it('has wheat between Byzantium’s 1073 and England’s 1208, in silver from 1074 (R-198)', () => {
		// England from 1157. 1170: 40 seams for 59s. and 30 for 44s. 10d., a median of 17.82d. (D).
		const grams = (y: number) => 31.1034768 / amount(run(1, 'XAG', y, 'X-XWT', y, 'cti'));
		near(grams(1170), (17.8167 * 1.350587) / 2.819129, 0.01);
		expect(run(1, 'XAG', 1170, 'X-XWT', 1170, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		// 1157: 245 seams for £20 7s. 8d. and 180½ for £23 11s. 5d.: 20.0d. and 31.3d.
		near(grams(1157), (((4892 / 245 + 5657 / 180.5) / 2) * 1.350587) / 2.819129, 0.01);
		// The switch from Constantinople's side to England's no longer shows: it was sevenfold.
		for (let y = 1074; y <= 1157; y++)
			expect(Math.abs(Math.log(grams(y) / grams(y - 1)))).toBeLessThan(0.05);
		// The Pipe Rolls of 1177–1185: the Pipe Rolls' purchases (D), joined to Clark's 1208 (E).
		expect(run(1, 'XAG', 1179, 'X-XWT', 1179, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'XAG', 1200, 'X-XWT', 1200, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		// 1100 is joined in silver, from Miletos's 1073 to England's 1157; gold reaches it through Goitein's ratio (E).
		expect(run(1, 'XAG', 1100, 'X-XWT', 1100, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'XAU', 1100, 'X-XWT', 1100, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		// England from 1208 (Clark's file), C, and joined between its years, E.
		expect(run(1, 'XAG', 1230, 'X-XWT', 1230, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'XAG', 1209, 'X-XWT', 1209, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: in days of work (M5)', () => {
	// Eight hours at the UK's adult minimum in force on 1 July 2020 (GOV.UK: £8.72), in dollars.
	const POUND_2020 = amount(run(1, 'GBP', 2020, 'USD', 2020, 'cti'));
	const DAY_2020 = 8 * 8.72 * POUND_2020;

	it('pays today’s day at eight hours of the UK’s adult minimum wage', () => {
		// Six significant figures, as the data is stored.
		near(amount(run(1, 'X-XWG', 2020, 'GBP', 2020, 'cti')), 8 * 8.72, 1e-5);
		near(amount(run(1, 'X-XWG', 2010, 'GBP', 2010, 'cti')), 8 * 5.8, 1e-5);
		near(amount(run(1, 'X-XWG', 2025, 'GBP', 2025, 'cti')), 8 * 12.21, 1e-5);
		near(amount(run(1, 'X-XWG', 2020, 'USD', 2020, 'cti')), DAY_2020, 1e-5);
	});

	it('says how many days of work a denarius paid for, at today’s wage', () => {
		// 92 CE: a coin of 3.45 g at 90% silver (Butcher and Ponting); one wage of
		// 75–99 CE, 3.42 obols a day at 0.12 g an obol (Harper, Table 2), so D.
		const silver = 3.45 * 0.9;
		const wage = 3.42 * (3.36 / 28);
		const d = run(1, 'X-XRD', 92, 'USD', 2020, 'labour');
		near(amount(d), (silver / wage) * DAY_2020, 0.01);
		expect(d.ok && d.steps.find((s) => s.operation === 'hold')).toMatchObject({
			good: 'X-XWG',
			tier: 'C'
		});
		expect(d.ok && d.tier).toBe('D');
	});

	it('pays a Roman labourer a few litres of wheat a day, as Scheidel and Harper find', () => {
		// Scheidel (2008, Table 3) and Harper's real wages: about 4.8 l of wheat a day in the
		// 2nd century. Here a day's wage in silver, bought in wheat at Harper's silver prices.
		for (const year of [112, 137]) {
			const hl = amount(run(1, 'X-XWG', year, 'X-XWT', year, 'cti'));
			expect(hl).toBeGreaterThan(0.03);
			expect(hl).toBeLessThan(0.08);
		}
	});

	it('pays a labourer 2 drachmas, half a denarius, a day in Egypt in 215–259 (West, D)', () => {
		// West p. 297: a bricklayer's assistant in 215 and labourers in 258/59, 2 drachmae a day.
		const d = run(1, 'X-XRD', 250, 'USD', 2020, 'labour');
		expect(d.ok && d.tier).toBe('D');
		near(amount(run(1, 'X-XRD', 250, 'X-XWG', 250, 'cti')), 2, 1e-5);
		// West p. 304: 8 obols in 178/79, 3.5 days a denarius.
		near(amount(run(1, 'X-XRD', 179, 'X-XWG', 179, 'cti')), 3.5, 1e-5);
		// Joined to it and to the Edict (in denarii), E.
		expect(((r) => r.ok && r.tier)(run(1, 'X-XRD', 200, 'USD', 2020, 'labour'))).toBe('E');
		expect(((r) => r.ok && r.tier)(run(1, 'X-XRD', 280, 'USD', 2020, 'labour'))).toBe('E');
	});

	it('pays a farm labourer 25 denarii a day in 301, with his keep (the Edict, D)', () => {
		// Kropff p. 17: "Farm labourer, with maintenance For a day 25".
		near(amount(run(25, 'X-XRD', 301, 'X-XWG', 301, 'cti')), 1, 1e-4);
		const d = run(25, 'X-XRD', 301, 'USD', 2020, 'labour');
		near(amount(d), DAY_2020, 1e-3 * DAY_2020);
		expect(d.ok && d.tier).toBe('D');
		// 1.37 g of silver bought about 5.5 litres of wheat at Egypt's prices around 301, near
		// the 4.8 l of the 2nd century (Scheidel), and that besides the labourer's meals.
		const hl = amount(run(1, 'X-XWG', 301, 'X-XWT', 301, 'cti'));
		expect(hl).toBeGreaterThan(0.04);
		expect(hl).toBeLessThan(0.07);
	});
});

describe('golden: the Edict’s wheat against Egypt’s papyri (M5)', () => {
	it('puts its ceiling for wheat near what Egypt paid around 301', () => {
		// The Edict: 100 denarii for a kastrensis modius of 17.51 litres (Kropff pp. 5, 10), at its
		// 6,000 denarii a pound (328.9 g) of silver: about 31 g of silver a hectolitre. A maximum,
		// so at or above Harper's papyri of 300–324.
		const edict = ((100 / 17.51) * 100 * 328.9) / 6000;
		const egypt = 31.1034768 / amount(run(1, 'XAG', 312, 'X-XWT', 312, 'cti'));
		expect(edict).toBeGreaterThan(egypt * 0.9);
		expect(edict).toBeLessThan(egypt * 2);
	});
});

describe('golden: the solidus (M5)', () => {
	const OZ = 31.1034768;

	it('is about 4.48 g of gold for seven centuries, then debased by the carat', () => {
		near(amount(run(1, 'X-XRS', 500, 'XAU', 500, 'cti')) * OZ, 4.48, 1e-4);
		// R-050: Morrisson's assays. 4.20 g of gold from the 680s (p. 928).
		near(amount(run(1, 'X-XRS', 800, 'XAU', 800, 'cti')) * OZ, 4.2, 1e-4);
		// Michael IV, 90.0% (p. 931): a point now, not filled between others.
		const m4 = run(1, 'X-XRS', 1037, 'XAU', 1037, 'cti');
		near(amount(m4) * OZ, 4.05, 1e-4);
		expect(m4.ok && m4.tier).toBe('C');
		// Theodora to Isaac I, about 74% (DOC 3, Table 3).
		near(amount(run(1, 'X-XRS', 1057, 'XAU', 1057, 'cti')) * OZ, 3.33, 1e-4);
		// Nikephoros III: 35.8% of a 4.5 g coin.
		near(amount(run(1, 'X-XRS', 1080, 'XAU', 1080, 'cti')) * OZ, 4.5 * 0.358, 1e-4);
		// Alexios I before his reform: 10.6% gold by assay (Morrisson p. 931). None after 1092.
		near(amount(run(1, 'X-XRS', 1090, 'XAU', 1090, 'cti')) * OZ, 4.5 * 0.106, 1e-4);
		expect(run(1, 'X-XRS', 1093, 'XAU', 1093, 'cti').ok).toBe(false);
	});

	it('weighs Merovingian gold by reign, falling after 640 (R-050)', () => {
		// 3.67 g at 95% in the emperors' names (Blet-Lemarquand et al. 2010, p. 179; Table 1).
		const early = run(1, 'X-XMS', 600, 'XAU', 600, 'cti');
		near(amount(early) * OZ, 3.67 * 0.95, 1e-4);
		expect(early.ok && early.tier).toBe('C');
		// About 38.5% by the Séviac hoard, D.
		const late = run(1, 'X-XMS', 670, 'XAU', 670, 'cti');
		near(amount(late) * OZ, 3.67 * 0.385, 1e-4);
		expect(late.ok && late.tier).toBe('D');
		expect(run(1, 'X-XMS', 700, 'XAU', 700, 'cti').ok).toBe(false);
	});

	it('gives the hyperpyron by its weight and assays, and the stavraton by its silver (R-050)', () => {
		// After Andronikos II: 3.6 g at 47% (DOC 5, p. 43; Morrisson and Cheynet, Table 2).
		near(amount(run(1, 'X-XBH', 1320, 'XAU', 1320, 'cti')) * OZ, 3.6 * 0.47, 1e-4);
		// Manuel II's stavraton: 7.2 g at 92.8% silver (DOC 5, pp. 214, 230).
		const st = run(1, 'X-XBT', 1400, 'XAG', 1400, 'cti');
		near(amount(st) * OZ, 7.2 * 0.928, 1e-4);
		expect(st.ok && st.tier).toBe('C');
		// Constantine XI's: 6.50 g on average at 93% (p. 238).
		const last = run(1, 'X-XBT', 1451, 'XAG', 1451, 'cti');
		near(amount(last) * OZ, 6.5 * 0.93, 1e-4);
		expect(last).toMatchObject({ tier: 'C' });
		// The wage in hyperpyra, 1092–1300: 25 days to the coin, D.
		const w = run(1, 'X-XBH', 1200, 'X-XWG', 1200, 'cti');
		near(amount(w), 25, 1e-6);
		expect(w.ok && w.tier).toBe('D');
	});

	it('buys about 2 hectolitres of wheat in Constantinople, 800–1070 (Morrisson–Cheynet, C)', () => {
		// "1⁄12 nomisma per modios" (p. 830) of 17.084 litres (p. 817), in the coin itself: no
		// gold:silver ratio is known for these centuries, and none is needed.
		const r = run(1, 'X-XRS', 900, 'X-XWT', 900, 'cti');
		near(amount(r), (12 * 17.084) / 100, 1e-4);
		expect(r.ok && r.tier).toBe('C');
		// 1071–1072: the usual price carried on, E.
		const late = run(1, 'X-XRS', 1072, 'X-XWT', 1072, 'cti');
		near(amount(late), (12 * 17.084) / 100, 1e-4);
		expect(late.ok && late.tier).toBe('E');
		// After Michael VII's crisis, joined in silver to England's 1157 (E); and Egypt's
		// 675–698 is the period's normal range (D, R-090).
		expect(run(1, 'X-XRS', 1075, 'X-XWT', 1075, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'X-XRS', 690, 'X-XWT', 690, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		// The coin's later debasement carries through: the same 12 modioi in a coin of less gold.
		const d = run(1, 'X-XRS', 900, 'USD', 2020, 'wheat');
		expect(d.ok && d.tier).toBe('C');
	});

	it('pays 25 days of modest work a coin, 550–1092 (Morrisson–Cheynet, D)', () => {
		// "10 nomismata a year" (p. 869) over their "250 working days" (p. 867).
		const r = run(1, 'X-XRS', 900, 'X-XWG', 900, 'cti');
		near(amount(r), 25, 1e-6);
		expect(r.ok && r.tier).toBe('D');
		// A day's wage buys about 8 litres of wheat: near Roman Egypt's 5 l, as a check.
		const litres = amount(run(1, 'X-XWG', 900, 'X-XWT', 900, 'cti')) * 100;
		expect(litres).toBeGreaterThan(5);
		expect(litres).toBeLessThan(12);
		const d = run(1, 'X-XRS', 900, 'USD', 2020, 'labour');
		expect(d.ok).toBe(true);
	});

	it('meets silver at 1:14.4 in late antiquity, and 1:12 in 301', () => {
		// Gold coin to silver ounces, through gold's price in silver.
		near(amount(run(1, 'X-XRS', 500, 'XAG', 500, 'cti')) * OZ, 4.48 * 14.4, 1e-4);
		near(amount(run(1, 'XAU', 301, 'XAG', 301, 'cti')), 12, 1e-4);
	});

	it('buys wheat in the 6th century as Harper’s prices in gold say', () => {
		// 4.48 g of gold at 14.4 is 64.5 g of silver; wheat in grams of silver from Harper.
		const hl = amount(run(1, 'X-XRS', 500, 'X-XWT', 500, 'cti'));
		const gPerHl = amount(run(1, 'X-XWT', 500, 'XAG', 500, 'cti')) * OZ;
		near(hl, (4.48 * 14.4) / gPerHl, 1e-4);
		const d = run(1, 'X-XRS', 500, 'USD', 2020, 'wheat');
		expect(d.ok).toBe(true);
		expect(d.ok && d.tier).toMatch(/^[CDE]$/);
	});

	it('goes by weight of gold to today', () => {
		const kept = run(1, 'X-XRS', 500, 'USD', 2020, 'metal');
		const ounce2020 = amount(run(1, 'XAU', 2020, 'USD', 2020, 'cti'));
		near(amount(kept), (4.48 / OZ) * ounce2020, 1e-3);
		expect(kept.ok && kept.steps.find((s) => s.operation === 'hold')).toMatchObject({
			good: 'XAU'
		});
	});
});

describe('golden: the Frankish denier (M5)', () => {
	const OZ = 31.1034768;
	const grams = (year: number) => amount(run(1, 'X-XFD', year, 'XAG', year, 'cti')) * OZ;

	it('follows its silver through the Carolingian reforms (Devroey 2015)', () => {
		near(grams(760), 1.24 * 0.92, 1e-4); // Pepin III
		near(grams(800), 1.7 * 0.928, 1e-4); // Charlemagne's heavy denier, 793/4
		near(grams(850), 1.7 * 0.666, 1e-4); // Charles the Bald before Pîtres
		near(grams(870), 1.7 * 0.942, 1e-4); // after Pîtres, 864
		expect(run(1, 'X-XFD', 800, 'XAG', 800, 'cti')).toMatchObject({ ok: true, tier: 'B' });
		const merovingian = run(1, 'X-XFD', 700, 'XAG', 700, 'cti');
		expect(merovingian).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'X-XFD', 878, 'XAG', 878, 'cti').ok).toBe(false);
	});

	it('changes standard in the year its source gives, not the year before (R-064)', () => {
		near(grams(793), 1.3 * 0.881, 1e-4); // Charlemagne before his reform
		near(grams(794), 1.7 * 0.928, 1e-4); // the heavy denier, 793/4
		near(grams(813), 1.7 * 0.928, 1e-4); // still Charlemagne's
		near(grams(814), 1.7 * 0.923, 1e-4); // Louis the Pious
		near(grams(817), 1.7 * 0.923, 1e-4);
		near(grams(818), 1.8 * 0.933, 1e-4); // his reform of 818–822 (R-045)
		near(grams(821), 1.8 * 0.933, 1e-4);
		expect(run(1, 'X-XFD', 819, 'XAG', 819, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		near(grams(822), 1.7 * 0.838, 1e-4); // class III
		near(grams(863), 1.7 * 0.666, 1e-4); // before Pîtres
		near(grams(864), 1.7 * 0.942, 1e-4); // after Pîtres
		expect(run(1, 'X-XFD', 863, 'XAG', 863, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'X-XFD', 864, 'XAG', 864, 'cti')).toMatchObject({ ok: true, tier: 'B' });
	});

	it('buys 10 to 14 litres of wheat in 794 at Frankfurt’s ceiling (D)', () => {
		// 4 deniers a modius of 40 to 55 litres (Devroey pp. 205, 207).
		const r = run(1, 'X-XFD', 794, 'X-XWT', 794, 'cti');
		near(amount(r), Math.sqrt(0.1 * 0.1375), 1e-4);
		expect(r.ok && r.tier).toBe('D');
		// About 15 g of silver a hectolitre: below Egypt's 25–40 g of the 6th–7th centuries.
		const gPerHl = (1.7 * 0.928) / amount(r);
		expect(gPerHl).toBeGreaterThan(10);
		expect(gPerHl).toBeLessThan(20);
		expect(run(1, 'X-XFD', 794, 'USD', 2020, 'wheat').ok).toBe(true);
		// From 800 wheat is Byzantium's, in gold coins: a denier reaches it through the caliphate's
		// gold:silver ratio (Ashtor), joined between 819 and 870, E.
		expect(run(1, 'X-XFD', 830, 'X-XWT', 830, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('goes by weight of silver to today', () => {
		const kept = run(1, 'X-XFD', 800, 'USD', 2020, 'metal');
		const ounce2020 = amount(run(1, 'XAG', 2020, 'USD', 2020, 'cti'));
		near(amount(kept), ((1.7 * 0.928) / OZ) * ounce2020, 1e-3);
	});
});

describe('golden: the English penny before 1209 (M5)', () => {
	const OZ = 31.1034768;
	const grams = (year: number) => amount(run(1, 'X-XEP', year, 'XAG', year, 'cti')) * OZ;

	it('holds 1.22 g of silver in 797–839 (Lyon 1969, MacKay 2015; R-044)', () => {
		for (const year of [797, 820, 839]) near(grams(year), 1.36 * 0.9, 1e-3);
		expect(run(1, 'X-XEP', 820, 'XAG', 820, 'cti')).toMatchObject({ tier: 'D' });
		// 840–845: Lyon's 1.30 g at the 80–90% of Æthelwulf's first coins (Naismith 2017, p. 153).
		for (const year of [840, 845]) near(grams(year), 1.3 * 0.85, 1e-3);
		expect(run(1, 'X-XEP', 843, 'XAG', 843, 'cti')).toMatchObject({ tier: 'D' });
		// 846–851, from two coins of Berhtwulf at 75% and 76.1% and Lyon's 1.30 g.
		for (const year of [846, 851]) near(grams(year), 1.3 * 0.7555, 1e-3);
		expect(run(1, 'X-XEP', 850, 'XAG', 850, 'cti')).toMatchObject({ tier: 'D' });
		// Then down to Burgred's debased penny.
		expect(grams(846)).toBeLessThan(1.22);
		expect(grams(846)).toBeGreaterThan(0.9);
	});

	it('loses most of its silver in the 870s, and gets it back (MacKay 2015, 2019)', () => {
		near(grams(860), 1.375 * 0.65, 1e-3); // Burgred: 1.30–1.45 g at 60–70%
		near(grams(873), 1.075 * 0.2, 1e-3); // Alfred's Lunettes: about 20%
		expect(grams(890) / grams(873)).toBeGreaterThan(6); // the heavier penny of c. 880
		expect(run(1, 'X-XEP', 873, 'XAG', 873, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		// Where the silver content is unmeasured, D, with the range from 60% to fine silver.
		expect(run(1, 'X-XEP', 930, 'XAG', 930, 'cti')).toMatchObject({ ok: true, tier: 'D' });
	});

	it('holds about 1.48 g of silver after Edgar’s reform, at D (R-044, 2026-12-10)', () => {
		// Winchester's median 1.55 g (Lyon 2012, p. 17); 95.07–96.09% silver (Metcalf and Northover).
		for (const y of [973, 975]) near(grams(y), 1.55 * ((0.9507 + 0.9609) / 2), 1e-4);
		expect(run(1, 'X-XEP', 974, 'XAG', 974, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		// The neighbouring standards are unchanged.
		// Edward the Elder and Æthelstan: the Forum hoard's 1.55 g (Metcalf 1992, p. 90), at 90% and 85–90%.
		for (const y of [899, 924]) near(grams(y), 1.55 * 0.9, 1e-4);
		for (const y of [925, 939]) near(grams(y), 1.55 * 0.875, 1e-4);
		// Until 2026-12-24 this compared 990, when 990–1019 took Æthelred's heaviest issues throughout.
		// 990 is now Second Hand, a light issue; Crux and Long Cross (991–1002) are the heavy ones.
		expect(grams(995)).toBeGreaterThan(grams(975));
		expect(grams(990)).toBeLessThan(grams(975));
	});

	it('holds 1.32 g of silver under Eadmund and about 1.2 g under Eadred and Eadwig, at D (R-044, 2026-12-25)', () => {
		// Eadmund: the Forum hoard's weight standard, 1.55 g (Metcalf 1992, p. 90), at 85%. Eadred and Eadwig: our medians of the
		// British Museum's coins, 21.5 and 20.3 grains, at 85–90% and 85–95% (Wikipedia, after Naismith 2014).
		for (const [from, to, weight, silver] of [
			[940, 945, 1.55, 0.85],
			[946, 955, 1.393, 0.875],
			[956, 959, 1.315, 0.9]
		] as const)
			for (const y of [from, to]) {
				near(grams(y), weight * silver, 1e-4);
				expect(run(1, 'X-XEP', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'D' });
			}
		// Eadgar before his reform stays interpolated: his coins vary too widely, and by region.
		for (const y of [960, 966, 972])
			expect(run(1, 'X-XEP', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'E' });
	});

	it('follows each type’s weight and assays, 976–1152, at D (R-044, 2026-12-24)', () => {
		// Weights: Lyon 2012 (Winchester's medians), Lyon 2006, Nightingale 2008. Silver: the medians of
		// Metcalf and Northover's assays (BNJ 56), then the one assayed penny of William I.
		const william = 5264 / 5760;
		for (const [from, to, weight, silver] of [
			[976, 978, 1.47, 0.939],
			[979, 984, (1.48 + 1.63) / 2, 0.946],
			[985, 990, 1.4, 0.912],
			[991, 1002, (1.65 + 1.74) / 2, 0.936],
			[1003, 1008, 1.44, 0.938],
			[1009, 1016, 1.34, 0.938],
			[1017, 1051, 1.17, 0.938],
			[1052, 1052, 1.67, 0.94],
			[1053, 1065, 1.33, 0.919],
			[1088, 1100, 1.38, william],
			[1101, 1124, (1.29 + 1.36) / 2, william],
			[1125, 1135, 1.4, william],
			[1136, 1152, 1.38, william]
		] as const)
			for (const y of [from, to]) {
				near(grams(y), weight * silver, 1e-4);
				expect(run(1, 'X-XEP', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'D' });
			}
	});

	it('agrees with the Exchequer’s £6 for a mark of gold in 1130 (check only, R-032)', () => {
		// Pipe Roll 31 Henry I, ed. Hunter 1833, p. 109: 1,440 pence for a mark, taken as 233.3 g.
		const paid = (1440 * grams(1130)) / 233.3;
		const app = amount(run(1, 'XAU', 1130, 'XAG', 1130, 'cti'));
		expect(paid).toBeGreaterThan(7.8);
		expect(paid).toBeLessThan(8);
		expect(Math.abs(app / paid - 1)).toBeLessThan(0.15);
	});

	it('meets the pound sterling’s silver at 1209 within a few percent', () => {
		// Short Cross: 1.42 g of sterling (Allen 2005); the pound's 1209 from Allen–Unger.
		near(grams(1200), 1.42 * 0.925, 1e-3);
		const pound = amount(run(1, 'GBP', 1209, 'XAG', 1209, 'cti')) * OZ;
		expect(Math.abs(grams(1208) * 240 - pound) / pound).toBeLessThan(0.05);
		// From 1209 a penny is 1/240 of the pound (the lineage link).
		near(amount(run(1, 'X-XEP', 1209, 'XAG', 1209, 'cti')) * OZ, pound / 240, 1e-6);
	});

	it('pays a serjeant’s day in the 1160s (Round 1895, D)', () => {
		const r = run(1, 'X-XEP', 1164, 'X-XWG', 1164, 'cti');
		near(amount(r), 1, 1e-6);
		expect(r.ok && r.tier).toBe('D');
		expect(run(1, 'X-XEP', 1164, 'USD', 2020, 'labour').ok).toBe(true);
		expect(run(1, 'X-XEP', 1164, 'USD', 2020, 'metal').ok).toBe(true);
	});
});

describe('golden: the livre tournois, 1258–1513 (M5)', () => {
	const OZ = 31.1034768;
	const grams = (year: number) => amount(run(1, 'X-XLT', year, 'XAG', year, 'cti')) * OZ;

	it('starts at Saint Louis’s 80 g of silver, near Wikipedia’s figure for 1266', () => {
		// Wailly's Table IV: 17.8487 francs of 4.5 g; Wikipedia: the gros tournois of 4.044 g fine
		// was a sou, so a livre of 20 sous is 80.88 g (at legal rather than tolerance fineness).
		near(grams(1266), 17.8487 * 4.5, 0.01);
		expect(Math.abs(grams(1266) / 80.88 - 1)).toBeLessThan(0.01);
		expect(run(1, 'X-XLT', 1266, 'XAG', 1266, 'cti')).toMatchObject({ ok: true, tier: 'B' });
	});

	it('falls through Philip IV’s debasement, the 1350s and the civil war of 1417–1422', () => {
		expect(grams(1305)).toBeLessThan(grams(1290) / 2.5);
		expect(grams(1420)).toBeLessThan(10);
		expect(run(1, 'X-XLT', 1420, 'XAG', 1420, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		near(grams(1500), (17.8487 * 4.5 * (11 + 487 / 715)) / (45 + 261 / 455), 0.01);
	});

	it('meets Louis XV’s écu of 1726 and the franc germinal of 1795', () => {
		// Wikipedia, "French franc": the 6-livre écu of 1726 held 27.03 g of fine silver (at legal
		// fineness; Wailly's pied is at tolerance), and the franc of 4.5 g was 1.0125 livres.
		expect(Math.abs(grams(1730) / (27.03 / 6) - 1)).toBeLessThan(0.015);
		expect(Math.abs(grams(1795) / (4.5 / 1.0125) - 1)).toBeLessThan(0.005);
		expect(run(1, 'X-XLT', 1720, 'XAG', 1720, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'X-XLT', 1785, 'XAG', 1785, 'cti')).toMatchObject({ ok: true, tier: 'B' });
		expect(run(1, 'X-XLT', 1795, 'XAG', 1795, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		// After 1795 the livre goes through the franc, which is valued against the dollar (C).
		expect(run(1, 'X-XLT', 1796, 'XAG', 1796, 'cti')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('becomes the franc at 1 livre 3 deniers', () => {
		const r = run(81, 'X-XLT', 1795, 'X-FRR', 1795, 'cti');
		expect(r.ok).toBe(true);
		near(amount(r), 80, 0.005);
	});

	it('goes by weight of silver to today', () => {
		expect(run(1, 'X-XLT', 1400, 'USD', 2020, 'metal').ok).toBe(true);
		expect(run(1, 'X-XLT', 1780, 'USD', 2020, 'metal').ok).toBe(true);
	});
});

describe('golden: the Athenian drachma and the Babylonian shekel (M5)', () => {
	const OZ = 31.1034768;

	it('weighs the drachma at the Attic 4.31 g, and the shekel at 8.4 g', () => {
		near(amount(run(1, 'X-XAR', -300, 'XAG', -300, 'cti')) * OZ, 4.31, 1e-4);
		near(amount(run(1, 'X-XBS', -1000, 'XAG', -1000, 'cti')) * OZ, 8.4, 1e-4);
		// From the Wappenmünzen of 546 BCE, at half their 8.45 g didrachm; none before.
		expect(run(1, 'X-XAR', -546, 'XAG', -546, 'cti').ok).toBe(false);
		near(amount(run(1, 'X-XAR', -530, 'XAG', -530, 'cti')) * OZ, 4.225, 1e-4);
		expect(run(1, 'X-XBS', -1000, 'XAG', -1000, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('buys 9.4 litres of wheat a drachma about 400 BCE (R-052)', () => {
		// 5½ drachmas a medimnos of 51.84 litres, the middle of Rathbone and von Reden's 5 to 6.
		const r = run(1, 'X-XAR', -404, 'X-XWT', -404, 'cti');
		near(amount(r), 51.84 / 5.5 / 100, 1e-4);
		expect(r).toMatchObject({ tier: 'D' });
		// In silver, about 46 g a hectolitre, within their 41 to 49 g for Athens (Table 8.2).
		const grams = 31.1034768 / amount(run(1, 'XAG', -404, 'X-XWT', -404, 'cti'));
		expect(grams).toBeGreaterThan(41);
		expect(grams).toBeLessThan(49);
	});

	it('pays a labourer a third of a drachma a day, and Hammurabi’s 30 days a shekel', () => {
		near(amount(run(1, 'X-XAR', -440, 'X-XWG', -440, 'cti')), 3, 1e-9);
		near(amount(run(1, 'X-XBS', -1799, 'X-XWG', -1799, 'cti')), 30, 1e-9);
		// Law 273: 6 and 5 grains of 180 a day, 30 to 36 days a shekel.
		const days = amount(run(1, 'X-XBS', -1799, 'X-XWG', -1799, 'cti'));
		expect(days).toBeGreaterThanOrEqual(180 / 6);
		expect(days).toBeLessThanOrEqual(180 / 5);
	});

	it('converts to today by silver, wheat and work', () => {
		for (const [id, year, method] of [
			['X-XAR', -300, 'metal'],
			['X-XAR', -404, 'wheat'],
			['X-XAR', -440, 'labour'],
			['X-XBS', -500, 'metal'],
			['X-XBS', -1799, 'labour']
		] as const)
			expect(run(1, id, year, 'USD', 2020, method).ok, `${id} ${year} ${method}`).toBe(true);
	});
});

describe('golden: the Dutch guilder in silver, 1450–1791 (M5)', () => {
	const OZ = 31.1034768;
	const grams = (year: number) => amount(run(1, 'NLG', year, 'XAG', year, 'cti')) * OZ;

	it('matches Wikipedia’s gulden of 1434, Karolusgulden of 1541 and gulden of 1680', () => {
		expect(Math.abs(grams(1450) / 32.6 - 1)).toBeLessThan(0.01);
		expect(Math.abs(grams(1541) / 19.07 - 1)).toBeLessThan(0.01);
		expect(Math.abs(grams(1700) / (10.61 * 0.91) - 1)).toBeLessThan(0.01);
		expect(run(1, 'NLG', 1460, 'XAG', 1460, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'NLG', 1600, 'XAG', 1600, 'cti')).toMatchObject({ tier: 'B' });
		// 1435–1449: estimated between the 1434 gulden and 1450.
		expect(run(1, 'NLG', 1449, 'XAG', 1449, 'cti')).toMatchObject({ tier: 'E' });
	});

	it('meets its first dollar rate (1792) within 3%, and the pound at about 11 guilders', () => {
		const silver1791 = grams(1791);
		const dollar1792 = amount(run(1, 'NLG', 1792, 'USD', 1792, 'cti'));
		// The dollar of 1792: 371.25 grains, 24.06 g of silver.
		expect(Math.abs(silver1791 / (dollar1792 * 24.06) - 1)).toBeLessThan(0.03);
		const perPound = 1 / amount(run(1, 'NLG', 1700, 'GBP', 1700, 'cti'));
		expect(perPound).toBeGreaterThan(10);
		expect(perPound).toBeLessThan(13);
	});
});

describe('golden: the Venetian ducat and the Spanish dollar (M5)', () => {
	const OZ = 31.1034768;

	it('holds 3.526 g of gold a ducat, 1284–1797', () => {
		near(amount(run(1, 'X-XVD', 1500, 'XAU', 1500, 'cti')) * OZ, 3.545 * 0.9947, 1e-4);
		expect(run(1, 'X-XVD', 1500, 'XAU', 1500, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-XVD', 1800, 'XAU', 1800, 'cti').ok).toBe(false);
		expect(run(1, 'X-XVD', 1500, 'USD', 2020, 'metal').ok).toBe(true);
	});

	it('weighs the ryō by its koban, recoinage by recoinage (R-038)', () => {
		const grams = (year: number) => amount(run(1, 'X-JPR', year, 'XAU', year, 'cti')) * OZ;
		const koban = (monme: number, pct: number) => (monme * 3.75 * pct) / 100;
		near(grams(1650), (koban(4.76, 84.3) + koban(4.76, 86.8)) / 2, 1e-3);
		near(grams(1700), koban(4.76, 57.4), 1e-3);
		near(grams(1712), koban(2.5, 84.3), 1e-3);
		near(grams(1720), koban(4.76, 86.8), 1e-3);
		near(grams(1800), koban(3.5, 65.7), 1e-3);
		near(grams(1830), koban(3.5, 56.4), 1e-3);
		near(grams(1850), koban(3, 56.8), 1e-3);
		near(grams(1859), koban(2.4, 56.8), 1e-3);
		near(grams(1865), koban(0.88, 56.8), 1e-3);
		expect(run(1, 'X-JPR', 1700, 'XAU', 1700, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-JPR', 1600, 'XAU', 1600, 'cti').ok).toBe(false);
		expect(run(1, 'X-JPR', 1850, 'USD', 2020, 'metal').ok).toBe(true);
	});

	it('links the ryō to the yen one-for-one for reading only, as the 1871 act did (R-038)', () => {
		const l = history.lineage.find((x) => x.from === 'X-JPR' && x.to === 'JPY')!;
		expect(l).toMatchObject({ ratio: 1, date: '1871-06-27', informational: true });
		// Converted by gold: a Man’en koban's 1.87 g against the yen's 1.5 g.
		const r = run(1, 'X-JPR', 1870, 'XAU', 1870, 'cti');
		near(amount(r) * OZ, (0.88 * 3.75 * 56.8) / 100, 1e-3);
	});

	it('weighs the silver monme by its chōgin, issue by issue (R-038)', () => {
		const grams = (year: number) => amount(run(1, 'X-JPM', year, 'XAG', year, 'cti')) * OZ;
		const silver = (pct: number) => (3.75 * pct) / 100;
		near(grams(1650), silver(80), 1e-3);
		near(grams(1700), silver(64), 1e-3);
		near(grams(1708), silver(50), 1e-3);
		near(grams(1710), silver(32), 1e-3);
		near(grams(1712), silver(20), 1e-3);
		near(grams(1720), silver(80), 1e-3);
		near(grams(1800), silver(46), 1e-3);
		near(grams(1830), silver(36), 1e-3);
		near(grams(1850), silver(26), 1e-3);
		near(grams(1865), silver(13.5), 1e-3);
		expect(run(1, 'X-JPM', 1700, 'XAG', 1700, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-JPM', 1870, 'XAG', 1870, 'cti').ok).toBe(false);
	});

	it('puts the ryō near its official 60 monme of 1700, through gold and silver (R-038)', () => {
		const monme = amount(run(1, 'X-JPR', 1700, 'X-JPM', 1700, 'cti'));
		expect(monme).toBeGreaterThan(50);
		expect(monme).toBeLessThan(75);
	});

	it('weighs the akçe by its silver, 1327–1687, after Pamuk (R-041)', () => {
		const grams = (year: number) => amount(run(1, 'X-OTA', year, 'XAG', year, 'cti')) * OZ;
		near(grams(1327), 1.15, 1e-3);
		near(grams(1400), 1.2, 1e-3);
		near(grams(1450), 1.06, 1e-3);
		near(grams(1500), 0.73, 1e-3);
		near(grams(1590), 0.38, 1e-3);
		near(grams(1610), 0.32, 1e-3);
		near(grams(1624), 0.13, 1e-3);
		near(grams(1687), 0.23, 1e-3);
		expect(run(1, 'X-OTA', 1327, 'XAG', 1327, 'cti')).toMatchObject({ tier: 'C' });
		// Mint records for 1600, 1618, 1624 and 1640: B; 1624's low is "about" 0.13 g: D.
		expect(run(1, 'X-OTA', 1610, 'XAG', 1610, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-OTA', 1624, 'XAG', 1624, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-OTA', 1623, 'XAG', 1623, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'X-OTA', 1326, 'XAG', 1326, 'cti').ok).toBe(false);
		expect(run(1000, 'X-OTA', 1500, 'USD', 2020, 'metal').ok).toBe(true);
	});

	it('puts Turkey’s prices of 1915–37 in their own years, as the League of Nations has them (R-151)', () => {
		const tr = history.cpi.TR!;
		const at = (y: number) => tr.values[y - tr.start]!;
		// Istanbul's cost of living, January–June 1914 = 100 (Statistical Year-Book 1934/35, p. 232).
		for (const [y, index] of [
			[1929, 1381],
			[1930, 1272],
			[1931, 1203],
			[1932, 1172],
			[1933, 1047],
			[1934, 1031]
		] as const)
			near(at(y) / at(1914), index / 100, 2e-3);
		// Clio Infra's rates, a year later than it dates them: 1917 +199.57%, 1918 +139.81%, 1919 −13.07%.
		near(at(1917) / at(1916), 2.99569, 1e-4);
		near(at(1918) / at(1917), 2.39808, 1e-4);
		near(at(1919) / at(1918), 0.8693, 1e-4);
		near(at(1918) / at(1914), 100 / 6.53, 1e-3);
		near(at(1915) / at(1914), 7.85 / 6.53, 1e-4);
		const seg = (y: number) => tr.segments.find(([from, to]) => from <= y && y <= to)!;
		expect([1915, 1916, 1917, 1918, 1919].map((y) => seg(y)[3])).toEqual(['B', 'C', 'D', 'D', 'B']);
		expect(history.notes![seg(1918)[4]!]).toContain('18.0 times');
		expect(history.places?.TR?.at(-1)).toEqual({
			from: 1915,
			to: 1937,
			place: 'Istanbul',
			kind: 'city',
			measure: 'basket'
		});
	});

	it('prices the akçe and the kuruş by Istanbul’s index, 1469–1800, after Pamuk (R-041)', () => {
		const tr = history.cpi.TR!;
		const at = (y: number) => tr.values[y - tr.start];
		expect(tr.start).toBe(1469);
		// Printed: 2.36 in 1585, 4.79 in 1600, 7.68 in 1687, 7.94 in 1700, 23.81 in 1799, 24.83 in 1801.
		const akce = run(100, 'X-OTA', 1585, 'X-OTA', 1600, 'itc');
		near(amount(akce), (100 * 4.79) / 2.36, 1e-4);
		expect(akce).toMatchObject({ ok: true, tier: 'C' });
		near(amount(run(100, 'X-OTA', 1600, 'X-OTA', 1687, 'itc')), (100 * 7.68) / 4.79, 1e-4);
		near(at(1801)! / at(1799)!, 24.83 / 23.81, 1e-4);
		// Across the join, in kuruş: 210.72 in 1900, by Clio Infra's rates within 0.5%.
		near(
			amount(run(100, 'X-OTK', 1700, 'X-OTK', 1840, 'itc')),
			(100 * at(1840)!) / at(1700)!,
			1e-6
		);
		near(at(1900)! / at(1700)!, 210.72 / 7.94, 5e-3);
		// Table 1.3 alone has 1543; 1800 is filled between its neighbours; 1500 has no figure.
		near(at(1543)! / at(1469)!, 1.5, 1e-4);
		near(at(1800)! / at(1799)!, (24.83 / 23.81) ** 0.5, 1e-4);
		expect(run(1, 'X-OTA', 1599, 'X-OTA', 1608, 'itc')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'X-OTA', 1500, 'X-OTA', 1600, 'itc').ok).toBe(false);
		expect(history.places?.TR).toEqual([
			{ from: 1469, to: 1474, place: 'Istanbul', kind: 'city', measure: 'basket' },
			{ from: 1489, to: 1490, place: 'Istanbul', kind: 'city', measure: 'basket' },
			{ from: 1527, to: 1528, place: 'Istanbul', kind: 'city', measure: 'basket' },
			{ from: 1543, to: 1543, place: 'Istanbul', kind: 'city', measure: 'basket' },
			{ from: 1555, to: 1800, place: 'Istanbul', kind: 'city', measure: 'basket' },
			{ from: 1915, to: 1937, place: 'Istanbul', kind: 'city', measure: 'basket' }
		]);
	});

	it('keeps the akçe’s results by metal and through US prices as they were without prices (R-041)', () => {
		// Every result by metal, and the reason there is none through US prices, from before R-041's prices.
		const pinned: [number, number, 'B' | 'C'][] = [
			[1450, 70.00563752, 'C'],
			[1500, 48.21142806, 'C'],
			[1600, 21.13376785, 'B'],
			[1650, 20.47330338, 'B'],
			[1687, 15.18984583, 'C']
		];
		for (const [year, dollars, tier] of pinned) {
			const metal = run(100, 'X-OTA', year, 'USD', 2020, 'metal');
			near(amount(metal), dollars, 1e-6);
			expect(metal).toMatchObject({ ok: true, tier });
			expect(run(100, 'X-OTA', year, 'USD', 2020, 'ref')).toMatchObject({
				ok: false,
				reason: 'no-history-rate'
			});
		}
		near(amount(run(100, 'USD', 2020, 'X-OTA', 1600, 'metal')), 473.176391, 1e-6);
	});

	it('weighs the kuruş by its silver after Pamuk, and links it to the akçe for reading (R-041)', () => {
		const grams = (year: number) => amount(run(1, 'X-OTK', year, 'XAG', year, 'cti')) * OZ;
		near(grams(1700), 15.8, 1e-3);
		near(grams(1750), 14.5, 1e-3);
		near(grams(1790), 6.9, 1e-3);
		expect(run(1, 'X-OTK', 1750, 'XAG', 1750, 'cti')).toMatchObject({ tier: 'B' });
		// The kuruş of 1690 held less silver than 120 of the last akçe coins (27.6 g): the
		// link is for reading only.
		const akce = amount(run(120, 'X-OTA', 1687, 'XAG', 1687, 'cti')) * OZ;
		near(akce, 120 * 0.23, 1e-3);
		const l = history.lineage.find((x) => x.from === 'X-OTA' && x.to === 'X-OTK')!;
		expect(l).toMatchObject({ ratio: 120, date: '1688', informational: true });
	});

	it('weighs the Maria Theresa thaler by its silver: 25.98 g in 1741, 23.39 g from 1750 (R-043)', () => {
		const grams = (year: number) => amount(run(1, 'X-ATT', year, 'XAG', year, 'cti')) * OZ;
		near(grams(1745), 25.98, 1e-3);
		near(grams(1780), 23.39, 1e-3);
		near(grams(1935), 23.39, 1e-3);
		expect(run(1, 'X-ATT', 1935, 'XAG', 1935, 'cti')).toMatchObject({ tier: 'B' });
		// Ethiopia took thalers at par only for sums in its laws, so nothing converts through the
		// thaler's links: they are shown only (R-024, the user's decision of 2026-12-16).
		const links = history.lineage.filter((x) => x.from === 'X-ATT');
		expect(links.length).toBeGreaterThan(0);
		expect(links.every((x) => x.informational)).toBe(true);
	});

	it('values the Qing silver tael by its 37.301 g, with rice in Hanyang for its prices (R-024)', () => {
		near(amount(run(1, 'X-CNL', 1800, 'XAG', 1800, 'cti')) * OZ, 37.301, 1e-6);
		expect(run(1, 'X-CNL', 1800, 'XAG', 1800, 'cti')).toMatchObject({ tier: 'C' });
		// Rice 1.1 taels a shi in 1740, 1.67 in 1788.
		const r = run(100, 'X-CNL', 1740, 'X-CNL', 1788);
		near(amount(r), (100 * 1.67) / 1.1, 1e-6);
		expect(r).toMatchObject({ tier: 'D' });
		// To 1798, through the blank years 1789–91, filled between their neighbours.
		near(amount(run(100, 'X-CNL', 1740, 'X-CNL', 1798)), (100 * 1.56) / 1.1, 1e-6);
		// Nothing links 1798 to 1857.
		expect(run(100, 'X-CNL', 1798, 'X-CNT', 1860).ok).toBe(false);
	});

	it('moves China’s prices from 1950 by the official consumer price index (R-019)', () => {
		// The Compendium's index: 125.2 in 1958, 149.6 in 1961, 139.0 in 1965 (1950 = 100).
		const r = run(100, 'CNY', 1958, 'CNY', 1965);
		near(amount(r), (100 * 139.0) / 125.2, 1e-5);
		expect(r).toMatchObject({ tier: 'A' });
		near(amount(run(100, 'CNY', 1961, 'CNY', 1964)), (100 * 140.7) / 149.6, 1e-5);
		// Joined to BIS at 1978: one run from 1950 to today.
		expect(run(100, 'CNY', 1950, 'CNY', 2000).ok).toBe(true);
	});

	it('values Han and Tang cash by the gold a catty of it fetched, from Peng (R-043)', () => {
		const OZ = 31.1034768;
		const gold = (cash: number, year: number) =>
			amount(run(cash, 'X-CNW', year, 'XAU', year, 'cti')) * OZ;
		// Western Han: 10,000 cash to the catty of 245 g.
		near(gold(10_000, -49), 245, 1e-6);
		expect(run(1, 'X-CNW', -49, 'XAU', -49, 'cti')).toMatchObject({ tier: 'D' });
		// High Tang: 100,000 to the catty of 16 × 37.3 g.
		near(gold(100_000, 734), 596.8, 1e-6);
		// Between them, the arithmetics' prices and Ge Hong's (R-200): 6,250 a catty in the Nine
		// Chapters, then 6,250 an ounce of 16 g, and 300,000 for 32 ounces early in the 4th century.
		near(gold(6250, 150), 245, 1e-4);
		near(gold(6250, 290), 16, 1e-4);
		near(gold(300_000, 330), 512, 1e-4);
		near(gold(6250, 500), 16, 1e-4);
		near(gold(100_000, 620), 596.8, 1e-4);
		expect(run(1, 'X-CNW', 330, 'XAU', 330, 'cti')).toMatchObject({ tier: 'D' });
		for (const year of [150, 230, 290, 380, 500, 620])
			expect(run(1, 'X-CNW', year, 'XAU', year, 'cti'), `${year}`).toMatchObject({ tier: 'E' });
		// At Turfan in 692 a Persian drachm was 32 cash.
		near(amount(run(32, 'X-CNW', 692, 'XAG', 692, 'cti')) * OZ, 3.652, 1e-4);
		expect(run(1, 'X-CNW', 692, 'XAG', 692, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-CNW', 660, 'XAG', 660, 'cti')).toMatchObject({ tier: 'E' });
		// In the Tang's years silver comes through the caliphate's gold:silver ratio (Ashtor, 698–983).
		expect(run(1, 'X-CNW', 850, 'XAG', 850, 'cti').ok).toBe(true);
	});

	it('values Chinese cash by the silver it fetched, Song to Qing, from Peng (R-043)', () => {
		// Cash to the tael of 37.301 g, from the silver in 1,000 cash.
		const perTael = (year: number) =>
			(37.301 / (amount(run(1000, 'X-CNW', year, 'XAG', year, 'cti')) * OZ)) * 1000;
		const tier = (year: number) => run(1, 'X-CNW', year, 'XAG', year, 'cti');
		// Song, by Peng's half-centuries: 3,000–3,300 in the late twelfth century.
		near(perTael(1170), 3150, 1e-3);
		expect(tier(1170)).toMatchObject({ tier: 'D' });
		// The Yuan used paper: no value.
		expect(tier(1300).ok).toBe(false);
		// Ming: a string of standard coins fetched 1 ounce in 1368, 2 in 1589.
		near(perTael(1368), 1000, 1e-3);
		near(perTael(1589), 500, 1e-3);
		// von Glahn's standard coin: 700 from 1506 to 1553, 1529 included (not Peng's 300 market price).
		near(perTael(1529), 700, 1e-3);
		near(perTael(1541), 575, 1e-3);
		// Qing, by place: 800 in the provinces and 700 in Jiangsu in 1740, so 750.
		near(perTael(1740), 750, 1e-3);
		// Capital coins count two to a standard coin: 1828's 2,600 and 2,550 are 1,300 and 1,275.
		near(perTael(1828), 1300, 1e-3);
		// Yunnan's alone, 1766, is left out; the year is joined from 1760's and 1775's.
		expect(perTael(1766)).toBeGreaterThan(880);
		expect(perTael(1766)).toBeLessThan(955);
		expect(tier(1766)).toMatchObject({ tier: 'E' });
		// The yearly table from 1870.
		near(perTael(1896), 1364, 1e-3);
		expect(tier(1896)).toMatchObject({ tier: 'C' });
	});

	it('weighs the Umayyad dinar by its gold, 697–750: 4.25 g at 98% (R-024)', () => {
		const gold = (year: number) => amount(run(1, 'X-XUD', year, 'XAU', year, 'cti')) * 31.1034768;
		near(gold(700), 4.25 * 0.98, 1e-5);
		near(gold(750), 4.25 * 0.98, 1e-5);
		expect(run(1, 'X-XUD', 700, 'XAU', 700, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-XUD', 690, 'XAU', 690, 'cti').ok).toBe(false);
	});

	it('values Mesoamerican cacao at the 1555 official rate (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-MXC', y, 'XAG', y, 'cti');
		near(amount(silver(1557)) * OZ, 25.561 / 8 / 140, 1e-5);
		expect(silver(1557)).toMatchObject({ tier: 'C' });
		expect(silver(1500).ok).toBe(false);
		near(amount(silver(1803)) * OZ, 24.443 / 8 / 144, 1e-5);
		near(amount(silver(1610)) * OZ, 25.561 / 8 / 50, 1e-5);
		expect(silver(1610)).toMatchObject({ tier: 'C' });
		near(amount(silver(1545)) * OZ, 25.561 / 8 / Math.sqrt(200 * 180), 1e-5);
		expect(silver(1545)).toMatchObject({ tier: 'D' });
		near(amount(silver(1625)) * OZ, 25.561 / 8 / 130, 1e-5);
		near(amount(silver(1697)) * OZ, 25.561 / 8 / Math.sqrt(4800), 1e-5);
		expect(silver(1697)).toMatchObject({ tier: 'C' });
		expect(silver(1803)).toMatchObject({ tier: 'C' });
	});

	it('values corn, skins, shells, pearls, sugar and cloth as money (R-136)', () => {
		const tier = (id: string, y: number, t: string) =>
			expect(history.fx[id]!.anchors!.find((a) => Math.abs(a.year - y) <= a.span)?.tier).toBe(t);
		const value = (id: string, hub: string, y: number) => amount(run(1, id, y, hub, y, 'cti'));
		near(value('X-MAI', 'GBP', 1633), 6 / 20, 1e-5); // six shillings a bushel
		near(value('X-MAI', 'X-XSD', 1642), 2.5 / 5, 1e-5);
		near(value('X-MAI', 'X-XSD', 1645), 32 / 60, 1e-5); // 1645’s rate, kept in 1646
		near(value('X-MAI', 'X-XSD', 1646), 32 / 60, 1e-5);
		near(value('X-MAI', 'X-XSD', 1647), 36 / 60, 1e-5);
		near(value('X-MAI', 'X-MAC', 1662), 3 / 20, 1e-5);
		near(value('X-MAI', 'X-MAC', 1673), (3 * 0.75) / 20, 1e-5);
		near(value('X-MAI', 'X-MAC', 1678), 1.5 / 20, 1e-5); // half for coin
		near(value('X-MAI', 'X-MAC', 1675), (3.5 * 0.75) / 20, 1e-5); // a quarter off for coin
		near(value('X-MAI', 'X-MAC', 1683), 2 / 20, 1e-5); // a third off
		near(value('X-USK', 'X-XSD', 1779), 1, 1e-5); // a buck, a dollar
		for (const y of [1759, 1762, 1770, 1788, 1806]) near(value('X-USK', 'X-XSD', y), 1, 1e-5); // 7s 6d in 1762
		tier('X-USK', 1806, 'C'); // the trading house's own list
		near(value('X-USK', 'X-XSD', 1809), 0.47 / ((403 + 1649 * 0.625) / 2052), 1e-5); // 47 cents, bucks and does
		near(value('X-USK', 'X-XSD', 1811), 0.5 / ((403 + 1649 * 0.625) / 2052), 1e-5);
		near(value('X-USS', 'X-SCC', 1716), 5 / 20, 1e-5); // five shillings a pound
		near(value('X-USS', 'X-SCC', 1718), 1, 1e-5); // a pound of skins, a pound of money
		near(value('X-USS', 'X-SCC', 1732), 14.75 / 20, 1e-5); // the Gazette's lists
		near(value('X-USS', 'X-SCC', 1736), 1, 1e-5);
		near(value('X-USS', 'X-SCC', 1741), 16.5 / 20, 1e-5);
		near(value('X-USS', 'X-SCC', 1733), 16.708333 / 20, 1e-5);
		near(value('X-USS', 'X-SCC', 1751), 11.875 / 20, 1e-5);
		near(value('X-USS', 'X-SCC', 1757), 15.375 / 20, 1e-5);
		near(value('X-USS', 'X-SCC', 1762), 1527.4375 / 1834, 1e-5); // the auction, not the store's 10s
		near(value('X-USM', 'X-XSD', 1823), 1 / 20, 1e-5); // 2½ hand-widths to the real
		near(value('X-USH', 'X-XSD', 1791), 1 / 2, 1e-5); // 100 chalks, or $50
		for (const y of [1796, 1797]) near(value('X-USH', 'X-XSD', y), 1 / 4, 1e-5);
		near(value('X-USF', 'X-XSD', 1785), 20 / 6, 1e-5); // six shillings to the dollar
		near(value('X-BRK', 'X-PTR', 1724), 1550, 1e-5);
		near(value('X-BRK', 'X-PTR', 1730), 4000, 1e-5); // Alden's yearly prices from here
		near(value('X-BRK', 'X-PTR', 1733), 4800, 1e-5);
		near(value('X-BRK', 'X-PTR', 1740), 3000, 1e-5);
		tier('X-BRK', 1740, 'C');
		near(value('X-BRK', 'X-PTR', 1744), 1500, 1e-5);
		near(value('X-BRK', 'X-PTR', 1747), 800, 1e-5);
		near(value('X-BRK', 'X-PTR', 1750), 1000, 1e-5);
		near(value('X-USL', 'X-XSD', 1799), 0.4 / 1.25, 1e-5); // 40 cents in barter, 32 in silver
		near(value('X-USL', 'X-XSD', 1805), 1 / 3, 1e-5);
		near(value('X-USY', 'USD', 1850), 45, 1e-5);
		near(value('X-VER', 'X-XSD', 1595), 1 / 88, 1e-5);
		near(value('X-BRA', 'X-XSD', 1641), 4, 1e-5); // four pesos
		near(value('X-BRP', 'X-PTR', 1688), 200, 1e-5);
		near(value('X-BRP', 'X-PTR', 1724), 200, 1e-5);
		near(value('X-BRP', 'X-PTR', 1741), 90, 1e-5);
	});

	it('values the goods that were money in the Americas (R-136)', () => {
		const value = (id: string, hub: string, y: number) => amount(run(1, id, y, hub, y, 'cti'));
		// Beans to the real, from pesos a load of 24,000 (Borah and Cook 1958)
		const beans = (y: number) => 25.561 / 8 / (value('X-MXC', 'XAG', y) * 31.1034768);
		near(beans(1528), 500, 1e-4);
		near(beans(1536), 24_000 / (6.6 * 8), 1e-4);
		near(beans(1540), 500, 1e-4);
		near(value('X-MXQ', 'X-MXC', 1500), 100, 1e-5); // the Florentine Codex's best small cloak
		near(value('X-MXQ', 'X-MXC', 1554), 240, 1e-5);
		near(value('X-MXH', 'X-XSD', 1548), 5 / 4 / 8, 1e-5); // four axes for 5 reales
		near(value('X-BOC', 'X-XSD', 1589), 10.86, 1e-5);
		near(value('X-BOC', 'X-XSD', 1636), 4.77, 1e-5);
		near(value('X-PYH', 'X-XSD', 1618), 6 / 8, 1e-5);
		// Three to the silver peso in 1621 (Garavaglia) and 1639 (Ruiz de Montoya, f. 2), joined between
		for (const [y, tier] of [
			[1621, 'D'],
			[1630, 'E'],
			[1639, 'C']
		] as const) {
			near(value('X-PYH', 'X-XSD', y), 1 / 3, 1e-5);
			expect(run(1, 'X-PYH', y, 'X-XSD', y, 'cti')).toMatchObject({ ok: true, tier });
		}
		expect(run(1, 'X-PYH', 1700, 'X-XSD', 1700, 'cti')).toMatchObject({ ok: true, tier: 'E' }); // R-200
		near(value('X-PYH', 'X-XSD', 1789), 2 / 8, 1e-5);
		near(value('X-CLT', 'X-XSD', 1783), 1.25 / 8, 1e-5);
		near(value('X-CLT', 'X-CLS', 1842), 1 / 32, 1e-5);
		// Gold pesos of 4.6 g and 22 carats, by the dozen
		near(value('X-COT', 'XAU', 1587) * 31.1034768, ((11.828 / 12) * 4.6 * 22) / 24, 1e-5);
		near(value('X-BBS', 'X-BBC', 1668), 200 / 240, 1e-5); // twopence a pound
		near(value('X-AGS', 'X-XSD', 1690), 12.5 / 6, 1e-5);
		near(value('X-USB', 'USD', 1877), 1 / 80, 1e-5);
		near(value('X-USB', 'USD', 1897), 1 / 120, 1e-5);
	});

	it('values the Quijos’ strings of bone beads in silver and in work (R-136)', () => {
		const at = (y: number) => run(1, 'X-ECQ', y, 'X-XSD', y, 'cti');
		near(amount(at(1595)), 1 / 8, 1e-5); // one tomín, a real
		expect(at(1595)).toMatchObject({ ok: true, tier: 'D' });
		near(amount(at(1580)), 1 / 8, 1e-5); // carried back
		expect(at(1580)).toMatchObject({ ok: true, tier: 'E' });
		// What a tomín could be at Quito: good gold, or the low gold of its markets.
		const point = history.fx['X-ECQ']!.anchors!.find((a) => a.year === 1595)!;
		near(point.low!, (8 * 34 * 8) / 556, 1e-5);
		near(point.high!, 80 / 9, 1e-5);
		// A day's work each, by Ortegón's report of 1577 and not by Mexico's or Potosí's pay.
		const work = (y: number) => run(3, 'X-ECQ', y, 'X-XWG', y, 'cti');
		for (const y of [1577, 1595, 1604]) near(amount(work(y)), 3, 1e-5);
		expect(work(1577)).toMatchObject({ ok: true, tier: 'D' });
		expect(work(1595)).toMatchObject({ ok: true, tier: 'E' }); // carried on
		// About 1595 a string was a week's pay for carrying firewood and fodder: six days at most.
		const forced = history.fx['X-XWG']!.anchors!.find(
			(a) => a.hub === 'X-ECQ' && a.year === 1599.5
		)!;
		near(forced.high!, 6, 1e-5);
		// Strings were still given towards a loan to the king in 1604: carried on.
		near(amount(at(1604)), 1 / 8, 1e-5);
		expect(at(1604)).toMatchObject({ ok: true, tier: 'E' });
		// No record speaks of earlier or later years.
		expect(run(1, 'X-ECQ', 1560, 'X-XSD', 1560, 'cti').ok).toBe(false);
		expect(run(1, 'X-ECQ', 1620, 'X-XSD', 1620, 'cti').ok).toBe(false);
	});

	it('values the Pastos’ fathoms of bone beads in gold (R-136)', () => {
		const run1 = (y: number) => run(1, 'X-COQ', y, 'XAU', y, 'cti');
		// Two tomines, a quarter of a gold peso of 4.6 g, by the price list of 1570, at 19¾ carats
		for (const y of [1558, 1570, 1571, 1616])
			near(amount(run1(y)) * 31.1034768, ((4.6 / 4) * 19.75) / 24, 1e-5);
		expect(run1(1570)).toMatchObject({ ok: true, tier: 'D' });
		for (const y of [1558, 1571, 1616]) expect(run1(y)).toMatchObject({ ok: true, tier: 'E' });
		// From good gold of 22½ carats to the poorest of Quito's markets, 11.
		const point = history.fx['X-COQ']!.anchors!.find((a) => a.year === 1570)!;
		near(point.low! / point.value, 19.75 / 22.5, 1e-5);
		near(point.high! / point.value, 19.75 / 11, 1e-5);
		for (const y of [1550, 1620]) expect(run1(y).ok).toBe(false);
		// Six to eight gold pesos a year, 24 to 32 fathoms, over 250 to 360 days: 10.8 days a fathom.
		const days = run(1, 'X-COQ', 1570, 'X-XWG', 1570, 'cti');
		near(amount(days), Math.sqrt((360 / 24) * (250 / 32)), 1e-5);
		expect(days).toMatchObject({ ok: true, tier: 'E' });
	});

	it('counts days of work in the wages of Mexico, 1486–1815 (R-136)', () => {
		const days = (n: number, id: string, y: number) => amount(run(n, id, y, 'X-XWG', y, 'cti'));
		near(days(100, 'X-MXC', 1500), 5, 1e-5); // 20 beans a day
		near(days(1, 'X-MXQ', 1500), 5, 1e-5);
		near(days(1, 'X-XSD', 1580), (8 * 34) / 25.5, 1e-5);
		near(days(1, 'X-XSD', 1610), (8 * 34) / 51, 1e-5);
		near(days(3, 'X-XSD', 1790), 8, 1e-5); // 3 reales a day
		near(days(1, 'X-MXQ', 1554), 240 / 40, 1e-5);
		near(days(1, 'X-BOC', 1589), (10.86 * 8) / 3.5, 1e-5); // Potosí's own pay
		// Goods priced in silver come to the same days as the silver.
		for (const [id, y] of [
			['X-MXH', 1548],
			['X-PYH', 1789],
			['X-CLT', 1790],
			['X-CRM', 1750]
		] as const)
			near(days(1, id, y), amount(run(1, id, y, 'X-XSD', y, 'cti')) * days(1, 'X-XSD', y), 1e-5);
		// Before any price in silver, work is the one way to today's money.
		expect(run(1, 'X-MXQ', 1500, 'USD', 2020, 'labour')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'X-MXC', 1500, 'XAG', 1500, 'cti').ok).toBe(false);
	});

	it('values cacao in the eighteenth century by its price, then by the count (R-136)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-MXC', y, 'XAG', y, 'cti');
		const beans = (y: number) =>
			(y < 1728 ? 25.561 : y < 1772 ? 24.809 : 24.443) / 8 / (amount(silver(y)) * OZ);
		for (const [y, reales] of [
			[1718, 3.5],
			[1724, 2 + 2 / 9], // the cheapest
			[1727, 2 + 8 / 9],
			[1729, 3.75], // the dearest
			[1735, 3.5] // Tabasco's cacao
		] as const) {
			near(beans(y), 320 / reales, 1e-4); // 80 beans to the half real at 2 reales a pound
			expect(silver(y)).toMatchObject({ tier: 'D' });
		}
		for (const y of [1763, 1768]) {
			near(beans(y), 160, 1e-4); // 80 to the half real, 20 to the tlaco
			expect(silver(y)).toMatchObject({ tier: 'C' });
		}
		near(beans(1777), 128, 1e-4); // 16 to a quarter of the half real
		expect(silver(1777)).toMatchObject({ tier: 'C' });
		expect(silver(1740)).toMatchObject({ tier: 'E' });
	});

	it('values cacao by Tabasco’s price at Veracruz, 1701–1821 (R-136, R-174)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-MXC', y, 'XAG', y, 'cti');
		const real = (y: number) => (y < 1728 ? 25.561 : y < 1772 ? 24.809 : 24.443) / 8;
		const beans = (y: number) => real(y) / (amount(silver(y)) * OZ);
		const fanega = (50 * 24_000) / 27;
		for (const [y, pesos, count] of [
			[1701, 30, 24_000], // by the carga of 24,000 beans
			[1745, 17, 24_000],
			[1784, 40, fanega], // by the fanega of 50 kg, a carga being 27 kg
			[1793, 32, fanega],
			[1799, 26, fanega],
			[1802, 45, fanega], // Lerdo's trade balances: 313,002 pesos for 6,952 fanegas
			[1805, 74, fanega], // the dearest
			[1818, 60, fanega],
			[1819, 55, fanega], // 80,025 pesos for 1,455 fanegas
			[1820, 63.5, fanega] // between 55 and 1823's 72
		] as const) {
			near(beans(y), count / (pesos * 8), 1e-4);
			expect(silver(y)).toMatchObject({ tier: 'D' });
		}
		// Far below Mexico City's prices, so an order of magnitude.
		for (const [y, pesos, count] of [
			[1748, 12.5, 24_000], // 12 to 13
			[1757, 9, 24_000], // the cheapest
			[1812, 32, fanega]
		] as const) {
			near(beans(y), count / (pesos * 8), 1e-4);
			expect(silver(y)).toMatchObject({ tier: 'E' });
		}
		// The tax valuation of 1741: 7 and 8 pesos an arroba of 11.5 kg.
		near(beans(1741), (11.5 * 24_000) / 27 / 60, 1e-4);
		expect(silver(1741)).toMatchObject({ tier: 'E' });
		// The range's top is Mexico City's price: 4 reales a pound in 1793, 12 in 1812.
		const top = (y: number) =>
			(real(y) * history.fx['X-MXC']!.anchors!.find((x) => x.year === y)!.low!) / OZ;
		near(top(1793), 320 / 4, 1e-4);
		near(top(1812), 320 / 12, 1e-4);
		// The counts stand where there is one, though 1803 and 1804 have prices too.
		near(beans(1803), 144, 1e-4);
		near(beans(1765), 160, 1e-4);
	});

	it('values the New Kingdom copper deben in silver, 100 to 1 and later 60 to 1 (R-034)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-EGB', y, 'XAG', y, 'cti');
		near(amount(silver(-1300)) * OZ, 91 / 100, 1e-5);
		expect(silver(-1300)).toMatchObject({ tier: 'D' });
		near(amount(silver(-1080)) * OZ, 91 / 60, 1e-5);
		near(amount(silver(-1800)) * OZ, 28 / 100, 1e-5); // the Middle Kingdom's deben, E
		expect(silver(-1800)).toMatchObject({ tier: 'E' });
		near(amount(silver(-2650)) * OZ, 28 / 100, 1e-5); // the Old Kingdom's, E
		expect(silver(-2700).ok).toBe(false);
		// The gold deben, 13.6 g, at Egypt's 2 to 3.33 of silver to gold, E.
		const gold = run(1, 'X-EGG', -2000, 'XAG', -2000, 'cti');
		near(amount(gold) * OZ, 13.6 * Math.sqrt(2 * 3.33), 1e-5);
		expect(gold).toMatchObject({ tier: 'E' });
		expect(run(1, 'X-EGG', -1549, 'XAG', -1549, 'cti').ok).toBe(false);
		expect(silver(-1068).ok).toBe(false);
		// About a tenth of a shekel, so about 3 days of work at Babylon's 30 days a shekel.
		near(amount(run(1, 'X-EGB', -1300, 'X-XBS', -1300, 'cti')), 0.91 / 8.4, 1e-5);
	});

	it('pays a tomb-builder 11 deben a month, and the shekel by Mesopotamia still (R-087)', () => {
		// 4 sacks of emmer and 1½ of barley (Vymazalová, p. 7) at 2 deben each, over 30 days.
		for (const y of [-1500, -1300, -1080]) {
			const d = run(1, 'X-EGB', y, 'X-XWG', y, 'cti');
			near(amount(d), 30 / 11, 1e-5);
			expect(d).toMatchObject({ ok: true, tier: 'E' });
			near(amount(run(11, 'X-XWG', y, 'X-EGB', y, 'cti')), 121 / 30, 1e-5);
			// Other money keeps the shekel a month, or the point it already had.
			near(amount(run(1, 'X-XBS', y, 'X-XWG', y, 'cti')), 30, 1e-9);
		}
		expect(run(1, 'X-EGB', -1300, 'USD', 2020, 'labour').ok).toBe(true);
		// Before the New Kingdom the deben still reaches wages through silver.
		near(
			amount(run(1, 'X-EGB', -1700, 'X-XWG', -1700, 'cti')),
			amount(run(1, 'X-EGB', -1700, 'XAG', -1700, 'cti')) *
				amount(run(1, 'XAG', -1700, 'X-XWG', -1700, 'cti')),
			1e-9
		);
	});

	it('weighs the Carthaginian shekel by its electrum’s gold (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-TNC', y, 'XAU', y, 'cti');
		near(amount(gold(-335)) * OZ, 9.4 * 0.95, 1e-5);
		expect(gold(-335)).toMatchObject({ tier: 'C' });
		near(amount(gold(-270)) * OZ, 7.2 * 0.45, 1e-5);
	});

	it('values the gulden by its silver, coin to 1796 and paper to 1857 (R-024)', () => {
		const OZ = 31.1034768;
		const g = run(1, 'X-AHG', 1780, 'XAG', 1780, 'cti');
		near(amount(g) * OZ, 11.6928, 1e-4);
		expect(g).toMatchObject({ tier: 'B' });
		// The paper gulden, from Pribram: the Bancozettel in 1810, Wiener Währung in 1830.
		near(amount(run(1, 'X-AHG', 1810, 'XAG', 1810, 'cti')) * OZ, 2.3766, 1e-3);
		near(amount(run(1, 'X-AHG', 1830, 'XAG', 1830, 'cti')) * OZ, 4.6776, 1e-3);
		expect(run(1, 'X-AHG', 1830, 'XAG', 1830, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('values the Flemish pound by Munro’s groot, and the leu by the Organic Regulation (R-024)', () => {
		const OZ = 31.1034768;
		// 1434–1465: the groot of 0.8144 g, 40 to the guilder of 32.6 g.
		const p = run(1, 'X-BEG', 1450, 'XAG', 1450, 'cti');
		near(amount(p) * OZ, 240 * 0.8144, 1e-4);
		expect(p).toMatchObject({ tier: 'B' });
		near(amount(run(1, 'X-BEG', 1300, 'XAG', 1300, 'cti')) * OZ, 240 * 3.7944, 1e-4);
		// The Brabant groot, a third of the 1.63 g stuiver from 1435.
		near(amount(run(3, 'X-BEB', 1450, 'XAG', 1450, 'cti')) * OZ, 1.62, 1e-3);
		const leu = run(1, 'X-ROW', 1850, 'XAU', 1850, 'cti');
		near(amount(leu) * OZ, 3.442 / 31.5, 1e-4);
		expect(leu).toMatchObject({ tier: 'C' });
	});

	it('values the Swedish daler of account by Edvinsson’s riksdaler in marks (R-024)', () => {
		const OZ = 31.1034768;
		// A daler is 4 marks: the riksdaler's silver times 4, over its rate in marks that year.
		near(amount(run(1, 'X-SED', 1550, 'XAG', 1550, 'cti')) * OZ, (25.6 * 4) / 3.875, 1e-4);
		near(amount(run(1, 'X-SED', 1760, 'XAG', 1760, 'cti')) * OZ, (25.6973 * 4) / 64.067, 1e-4);
	});

	it('values the South German gulden, the Two Sicilies ducat and the Brazilian real by their standards (R-024)', () => {
		const OZ = 31.1034768;
		near(amount(run(1, 'X-DES', 1700, 'XAG', 1700, 'cti')) * OZ, 12.992, 1e-4);
		near(amount(run(1, 'X-DES', 1780, 'XAG', 1780, 'cti')) * OZ, 9.744, 1e-4);
		near(amount(run(1, 'X-DES', 1840, 'XAG', 1840, 'cti')) * OZ, 9.545, 1e-4);
		near(amount(run(1, 'X-ITN', 1830, 'XAG', 1830, 'cti')) * OZ, 22.943 * 0.83333, 1e-4);
		// R-131: the mint's standards of 1784 and 1794; the second is the law of 1818's.
		const ducat = (y: number) => run(1, 'X-ITN', y, 'XAG', y, 'cti');
		// R-132: one standard to 1783, with no change in 1759.
		for (const y of [1734, 1758, 1759, 1783]) near(amount(ducat(y)) * OZ, 19.221, 1e-4);
		expect(ducat(1750)).toMatchObject({ tier: 'B' });
		for (const y of [1784, 1794]) near(amount(ducat(y)) * OZ, 18.957, 1e-4);
		for (const y of [1795, 1805, 1817]) near(amount(ducat(y)) * OZ, 19.119, 1e-4);
		expect(ducat(1790)).toMatchObject({ tier: 'B' });
		expect(ducat(1805)).toMatchObject({ tier: 'B' });
		// R-139: Galiani's carlino and ducat before 1734.
		for (const [y, grams] of [
			[1442, 33.2825],
			[1509, 33.2825],
			[1520, 32.8741],
			[1550, 28.7903],
			[1600, 27.4019],
			[1685, 25.9317],
			[1689, 23.5743],
			[1700, 19.6453],
			[1733, 19.6453]
		] as const)
			near(amount(ducat(y)) * OZ, grams, 1e-3);
		expect(ducat(1500)).toMatchObject({ tier: 'C' });
		expect(ducat(1650)).toMatchObject({ tier: 'D' });
		expect(ducat(1700)).toMatchObject({ tier: 'B' });
		expect(ducat(1441).ok).toBe(false);
		const br = run(7040, 'X-BRS', 1780, 'XAU', 1780, 'cti');
		near(amount(br) * OZ, 13.145, 1e-4);
		expect(br).toMatchObject({ tier: 'B' });
	});

	it('values the Portuguese real by the gold peça, 1722–1800 (R-024)', () => {
		const r = run(6400, 'X-PTR', 1760, 'XAU', 1760, 'cti');
		near(amount(r) * 31.1034768, 13.145, 1e-4);
		expect(r).toMatchObject({ tier: 'B' });
	});

	it('values four European units by Allen–Unger’s silver (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (id: string, y: number) => run(1, id, y, 'XAG', y, 'cti');
		near(amount(silver('X-ATP', 1354)) * OZ, 100.8912, 1e-3);
		near(amount(silver('X-ATP', 1753)) * OZ, 11.7084, 1e-3);
		near(amount(silver('X-DKM', 1674)) * OZ, 0.2555 * 16, 1e-3);
		near(amount(silver('X-ITG', 1746)) * OZ, 4.17, 1e-3);
		near(amount(silver('X-ITM', 1806)) * OZ, 3.5, 1e-3);
		// Feliu's sueldos, 20 to the lliura.
		near(amount(silver('X-ESB', 1800)) * OZ, 0.6389 * 20, 1e-3);
		near(amount(silver('X-ESV', 1600)) * OZ, 1.592 * 20, 1e-3);
		// Before Feliu, Hamilton's diner, 240 to the lliura (R-024).
		near(amount(silver('X-ESV', 1400)) * OZ, 0.1813 * 240, 1e-3);
		near(amount(silver('X-ESV', 1495)) * OZ, 0.1674 * 240, 1e-3);
		expect(silver('X-ESV', 1400)).toMatchObject({ tier: 'C' });
		near(amount(silver('X-ESY', 1700)) * OZ, 0.8995 * 20, 1e-3);
		// Popa's leu, in gold.
		const leu = run(1, 'X-ROW', 1800, 'XAU', 1800, 'cti');
		near(amount(leu) * OZ, 0.5893, 1e-3);
		expect(leu).toMatchObject({ tier: 'C' });
		expect(silver('X-ITG', 1746)).toMatchObject({ tier: 'C' });
	});

	it('values New England’s pounds by the price of silver in their bills (R-024, R-136)', () => {
		const OZ = 31.1034768;
		const S = 111.3581;
		const silver = (id: string, y: number) => run(1, id, y, 'XAG', y, 'cti');
		near(amount(silver('X-MAC', 1690)) * OZ, (S * 3) / 4, 1e-3);
		near(amount(silver('X-MAC', 1760)) * OZ, (S * 3) / 4, 1e-3);
		// Shillings an ounce of coined silver, 925 fine.
		for (const [id, year, shillings, tier] of [
			['X-MAC', 1703, 7, 'C'], // Winslow's book (Davis, p. 368)
			['X-MAC', 1725, 15.5, 'C'],
			['X-MAC', 1734, 25.7, 'C'],
			['X-MAC', 1740, 28.5, 'C'], // Felt, p. 135
			['X-MAC', 1747, 55, 'C'], // Hutchinson (Davis, p. 370)
			['X-MAC', 1748, 56, 'D'],
			['X-MAC', 1749, 60, 'C'],
			['X-CTC', 1725, 15.5, 'D'],
			['X-CTC', 1754, 58 + 8 / 12, 'D'],
			['X-RIC', 1710, 8, 'D'],
			['X-NHC', 1718, 11, 'C'], // Belknap, p. 168
			['X-NHC', 1727, 16, 'D'],
			['X-NHC', 1734, 25.5, 'C'],
			['X-NHC', 1746, 43, 'C'],
			['X-NHC', 1750, 155.5 / 3, 'C']
		] as const) {
			near(amount(silver(id, year)), (0.925 * 20) / shillings, 1e-3);
			expect(silver(id, year), `${id} ${year}`).toMatchObject({ tier });
		}
		// Shillings to the Spanish dollar.
		for (const [id, year, shillings, tier] of [
			['X-RIC', 1751, 56, 'C'], // the table of June 1763 (Potter and Rider, p. 100)
			['X-RIC', 1762, 140, 'C'],
			['X-NHC', 1751, 51.5, 'C'],
			['X-NHC', 1756, 90, 'C'],
			['X-NHC', 1763, 130, 'D'],
			['X-NHC', 1765, 6, 'C']
		] as const) {
			near(amount(silver(id, year)) * OZ, (S * 4.5) / shillings, 1e-3);
			expect(silver(id, year), `${id} ${year}`).toMatchObject({ tier });
		}
		near(amount(silver('X-DEC', 1750)) * OZ, amount(silver('X-PAC', 1750)) * OZ, 1e-6);
		expect(silver('X-DEC', 1750)).toMatchObject({ tier: 'D' });
	});

	it('values three colonial pounds by McCusker’s rates on London (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (id: string, y: number) => run(1, id, y, 'XAG', y, 'cti');
		near(amount(silver('X-NYC', 1733)) * OZ, 67.50495665, 1e-4);
		near(amount(silver('X-PAC', 1736)) * OZ, 67.21166937, 1e-4);
		near(amount(silver('X-VAC', 1767)) * OZ, 88.75153663, 1e-4);
		expect(silver('X-NYC', 1733)).toMatchObject({ tier: 'C' });
	});

	it('keeps Pennsylvania’s pound in coin, and says what its paper passed at (R-170)', () => {
		const f = history.fx['X-PAC']!;
		const at = (y: number) => f.anchors!.find((a) => a.year === y)!;
		// The exchange on London of 1787 averages 175.8, near the par of 166.7, while the paper fell to 1.75 for one.
		near(at(1787).value, 0.491029, 1e-5);
		expect(history.notes![at(1787).note!]).toContain('1.10 to 1.75 for one in coin');
		expect(history.notes![at(1784).note!]).not.toContain('paper');
	});

	it('values wampum at eight white beads to the stuiver (R-024)', () => {
		const OZ = 31.1034768;
		near(amount(run(1, 'X-USW', 1650, 'XAG', 1650, 'cti')) * OZ, 9.8 / 160, 1e-5);
		expect(run(1, 'X-USW', 1650, 'XAG', 1650, 'cti')).toMatchObject({ tier: 'C' });
		// The guilder converts by its market rate to sterling in 1650, 3.5% from its silver.
		near(amount(run(160, 'X-USW', 1650, 'NLG', 1650, 'cti')), 1, 0.05);
	});

	it('quotes the West Indies’ currencies against sterling from McCusker (R-076)', () => {
		const per = (id: string, y: number) => 1 / amount(run(1, id, y, 'GBP', y, 'cti'));
		// Table 4.2: £140 Jamaica currency to £100 sterling in 1753 (four months); Table 4.1:
		// Barbados, £136.43 in 1749 (eight months).
		near(per('X-JMC', 1753), 1.4, 1e-6);
		expect(run(1, 'X-JMC', 1753, 'GBP', 1753, 'cti')).toMatchObject({ tier: 'C' });
		near(per('X-BBC', 1749), 1.3643, 1e-6);
		// Table 4.5: Nevis, £172.50 in 1765 (five months); Table 4.7: Bermuda, one quotation in 1745.
		near(per('X-KNN', 1765), 1.725, 1e-6);
		near(per('X-BMC', 1745), 1.47, 1e-6);
		expect(run(1, 'X-BMC', 1745, 'GBP', 1745, 'cti')).toMatchObject({ tier: 'D' });
		// After 1775, Chalmers' doubloon pars: £5 6s 8d currency to 64s sterling in Jamaica, the
		// 1839 Act's £166 13s 4d to £100; £5 5s by custom from 1788 (D); Barbados 90s from 1791.
		near(per('X-JMC', 1820), 5 / 3, 1e-5);
		expect(run(1, 'X-JMC', 1820, 'GBP', 1820, 'cti')).toMatchObject({ tier: 'C' });
		near(per('X-JMC', 1795), 105 / 64, 1e-5);
		expect(run(1, 'X-JMC', 1795, 'GBP', 1795, 'cti')).toMatchObject({ tier: 'D' });
		near(per('X-BBC', 1795), 90 / 64, 1e-5);
		near(per('X-BBC', 1830), 100 / 64, 1e-5);
		// The Leewards from 1799: the doubloon at £7 4s, 2.25 to the pound, the Acts' £225 to £100.
		near(per('X-AGC', 1820), 2.25, 1e-5);
		near(per('X-KNN', 1850), 2.25, 1e-5);
		expect(run(1, 'X-KNC', 1820, 'GBP', 1820, 'cti')).toMatchObject({ tier: 'C' });
		// Grenada: 9s dollar from 1798 (2.25), the shilling at 2s 6d from 1827 (2.5). Bermuda: the
		// 1787 Act's 3d a grain, £161.55 to £100; the quarter-dollar shilling after 1825, 5/3.
		near(per('X-GDC', 1804), 2.25, 1e-5);
		near(per('X-GDC', 1835), 2.5, 1e-5);
		near(per('X-BMC', 1798), 1.6155, 1e-5);
		near(per('X-BMC', 1835), 5 / 3, 1e-5);
		// Montserrat with the Leewards (2.25); Dominica's £8 doubloon of 1840 (2.5); the Virgin
		// Islands' £6 8s of 1839 (2.0): each its Act's conversion rate.
		near(per('X-MSC', 1850), 2.25, 1e-5);
		for (const y of [1825, 1841]) near(per('X-DMC', y), 2.5, 1e-5);
		// Kelly still has Dominica's dollar at 9s in 1821, so £7 4s to the doubloon (R-174).
		for (const y of [1818, 1821]) near(per('X-DMC', y), 2.25, 1e-3);
		near(per('X-VGC', 1845), 2, 1e-5);
	});

	it('quotes the islands’ exchange from 1776 to 1793 (R-076)', () => {
		const per = (id: string, y: number) => 1 / amount(run(1, id, y, 'GBP', y, 'cti'));
		const cases: [string, number, number, string][] = [
			['X-JMC', 1776, 1.4, 'D'],
			['X-JMC', 1787, 1.4, 'D'],
			['X-JMC', 1788, 1.4, 'C'],
			['X-JMC', 1793, 1.4, 'C'],
			['X-BBC', 1780, 1.4, 'D'],
			['X-AGC', 1786, 1.7, 'D'],
			['X-AGC', 1789, 1.75, 'C'],
			['X-AGC', 1790, 15068 / 8610, 'C'],
			['X-AGC', 1791, 1.75, 'C'],
			['X-KNN', 1790, 1.7375, 'D'],
			['X-KNC', 1790, 1.7375, 'D'],
			['X-GDC', 1787, 1.725, 'D'],
			['X-DMC', 1791, 1.8, 'C']
		];
		for (const [id, y, value, tier] of cases) {
			near(per(id, y), value, 1e-5);
			expect(run(1, id, y, 'GBP', y, 'cti'), `${id} ${y}`).toMatchObject({ tier });
		}
		// The doubloon's par is back from 1794.
		near(per('X-JMC', 1794), 105 / 64, 1e-5);
	});

	it('converts Continental money by its own prices, 1775–1780 (R-093)', () => {
		near(amount(run(1, 'X-USC', 1775, 'X-USC', 1780)), 10544.1 / 78, 1e-6);
		// The years in which prices more than doubled show at D (spec §6.4), 1776 too: from January to December.
		expect(run(1, 'X-USC', 1775, 'X-USC', 1778)).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-USC', 1776, 'X-USC', 1779)).toMatchObject({ tier: 'D' });
		// Not joined to the United States' later prices; 1781 is left out.
		const pts = history.cpi['US-CON']!;
		expect([pts.start, pts.values.length]).toEqual([1775, 6]);
	});

	it('has North Korea’s market prices in two runs, kept apart at the 2009 reform (R-021)', () => {
		near(amount(run(1, 'X-KPL', 2006, 'X-KPL', 2009)), 1.559 * 1.556 * 1.265, 1e-4);
		near(amount(run(1, 'KPW', 2024, 'KPW', 2025)), 1.631, 1e-4);
		near(amount(run(1, 'KPW', 2010, 'KPW', 2025)), 16.4469, 1e-4);
		expect(run(1, 'KPW', 2012, 'KPW', 2024)).toMatchObject({ tier: 'C' });
		// No change is printed for 2010.
		expect(run(1, 'X-KPL', 2009, 'KPW', 2010).ok).toBe(false);
	});

	it('values the money of Ukraine and the anti-Bolshevik governments, 1918–1920 (R-096)', () => {
		const rate = (id: string, to: string, y: number) => amount(run(1, to, y, id, y, 'cti'));
		const cases: [string, string, number, number, string][] = [
			['X-UAN', 'X-DEP', 1918, 0.75, 'C'],
			['X-RUN', 'GBP', 1918, 40, 'B'],
			['X-RUN', 'GBP', 1919, 40, 'B'],
			['X-RUV', 'GBP', 1919, 700, 'E'],
			['X-RUV', 'GBP', 1920, 26_400, 'E'],
			['X-XTR', 'GBP', 1919, 400, 'D'],
			['X-GEA', 'GBP', 1920, 1150, 'D'],
			['X-GEA', 'GBP', 1921, 800_000, 'E'],
			// Georgia's coupon: the National Bank's rates for the year (R-174).
			['GEK', 'USD', 1993, 17_469.7, 'D'],
			['GEK', 'USD', 1994, 1_073_327, 'D']
		];
		for (const [id, to, y, value, tier] of cases) {
			near(rate(id, to, y), value, 1e-4);
			expect(run(1, id, y, to, y, 'cti'), `${id} ${y}`).toMatchObject({ tier });
		}
		// 65 to the gold rouble of 0.774234 g.
		near(rate('X-UAN', 'XAU', 1919), (65 * 31.1034768) / 0.774234, 1e-4);
		// 430 to it, the credit office's average for 6 June to 1 November 1920.
		near(rate('X-RUP', 'XAU', 1920), (430 * 31.1034768) / 0.774234, 1e-4);
		expect(run(1, 'X-RUP', 1920, 'JPY', 1920, 'cti')).toMatchObject({ tier: 'D' });
		// 1920: the State Bank's rate for Polish marks (R-174).
		near(rate('X-UAN', 'X-PLM', 1920), 5, 1e-6);
		expect(run(1, 'X-UAN', 1920, 'GBP', 1920, 'cti')).toMatchObject({ tier: 'E' });
		expect(history.fx['X-RUV']!.anchors!.find((a) => a.year === 1920)).toMatchObject({
			low: 5000,
			high: 100_000
		});
	});

	it('values the Biafran pound after the war, and roughly during it (Symes 1997; R-097, R-174)', () => {
		// Fifty to the Nigerian pound of $2.80.
		near(amount(run(1, 'USD', 1970, 'X-NGB', 1970, 'cti')), 50 / 2.8, 1e-4);
		near(amount(run(1, 'X-NGP', 1970, 'X-NGB', 1970, 'cti')), 50, 1e-3);
		expect(run(1, 'X-NGB', 1970, 'USD', 1970, 'cti')).toMatchObject({ tier: 'E' });
		// Par in 1968, when it replaced Nigeria's notes; 1969 is midway to January 1970's fifty.
		near(amount(run(1, 'X-NGP', 1968, 'X-NGB', 1968, 'cti')), 1, 1e-3);
		near(amount(run(1, 'X-NGP', 1969, 'X-NGB', 1969, 'cti')), Math.sqrt(50), 1e-3);
	});

	it('occupied Java’s prices and its guilder of 1942 (R-095)', () => {
		const pts = history.cpi['ID-OCC']!;
		expect(pts.start).toBe(1942);
		[123.4, 179.1, 768.9, 2189.6].forEach((v, i) => near(pts.values[i]!, v, 1e-3));
		near(amount(run(1, 'USD', 1942, 'X-IDJ', 1942, 'cti')), 1.885, 1e-5);
		// The Indies guilder's peg of 7.60 to the pound, before and after the occupation (R-174).
		for (const y of [1941, 1945]) {
			near(amount(run(1, 'GBP', y, 'X-NIG', y, 'cti')), 7.6, 1e-4);
			expect(run(1, 'GBP', y, 'X-NIG', y, 'cti')).toMatchObject({ tier: 'C' });
		}
		// Carried through the occupation between them as an estimate.
		for (const y of [1942, 1943, 1944])
			expect(run(1, 'GBP', y, 'X-NIG', y, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'X-IDJ', 1942, 'X-IDJ', 1945)).toMatchObject({ tier: 'D' });
	});

	it('takes the paper pound’s discount off the islands’ coin pars, 1799–1815 (R-076)', () => {
		const per = (id: string, y: number) => 1 / amount(run(1, id, y, 'GBP', y, 'cti'));
		// Canada's exchange over its Halifax par of 10/9 is the discount; the same for each island.
		const paper = per('X-CAP', 1812) / (10 / 9);
		near(paper, 0.781, 1e-3);
		for (const [id, par] of [
			['X-JMC', 5 / 3],
			['X-BBC', 90 / 64],
			['X-AGC', 2.25],
			['X-GDC', 2.25],
			['X-BMC', 1.6155],
			['X-VGC', 132 / 64]
		] as const) {
			near(per(id, 1812), par * paper, 1e-5);
			expect(run(1, id, 1812, 'GBP', 1812, 'cti')).toMatchObject({ tier: 'D' });
		}
		// A Jamaica pound was three dollars by law (6s 8d each); it was $2.17 at the gold par.
		near(amount(run(1, 'X-JMC', 1812, 'USD', 1812, 'cti')), 2.78, 0.01);
		// Canada shows no discount in 1804 or from 1816: the pars stand.
		near(per('X-JMC', 1804), 5 / 3, 1e-5);
		near(per('X-JMC', 1816), 5 / 3, 1e-5);
		// Quoted: £154 in February 1810, 20 per cent on £140 in 1823, the mean of 1836's months.
		near(per('X-JMC', 1810), 1.54, 1e-5);
		near(per('X-JMC', 1823), 1.68, 1e-5);
		near(per('X-JMC', 1836), 1.6103, 1e-4);
		for (const y of [1810, 1823, 1836])
			expect(run(1, 'X-JMC', y, 'GBP', y, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('values four more West Indian pounds from Chalmers and Martin (R-076)', () => {
		const per = (id: string, y: number) => 1 / amount(run(1, id, y, 'GBP', y, 'cti'));
		const tier = (id: string, y: number) => run(1, id, y, 'GBP', y, 'cti');
		const paper = per('X-CAP', 1812) / (10 / 9);
		// St Vincent: the doubloon at £7 4s, £8 from 1818; £235 to £100 in 1836.
		near(per('X-VCC', 1804), 2.25, 1e-5);
		near(per('X-VCC', 1812), 2.25 * paper, 1e-5);
		near(per('X-VCC', 1825), 2.5, 1e-5);
		near(per('X-VCC', 1836), 2.35, 1e-5);
		// St Lucia: 146 livres 5 sous in 1817, £8 by 1823; £227 in 1836.
		near(per('X-LCC', 1820), 146.25 / 64, 1e-5);
		near(per('X-LCC', 1830), 2.5, 1e-5);
		near(per('X-LCC', 1836), 2.27, 1e-5);
		// Trinidad: £7 4s in 1804, £8 from 1811; in 1805 the middle of £185 to £210.
		near(per('X-TTC', 1804), 2.25, 1e-5);
		near(per('X-TTC', 1805), 1.975, 1e-5);
		near(per('X-TTC', 1812), 2.5 * paper, 1e-5);
		near(per('X-TTC', 1830), 2.5, 1e-5);
		// The Bahamas: the dollar at 5s in 1700; gold by weight in 1750; the doubloon at £6 4s in 1788.
		near(per('X-BSC', 1700), 5 / 4.5, 1e-5);
		for (const y of [1722, 1728]) near(per('X-BSC', y), 367 / (5 * (65.225 + 8.175)), 1e-5);
		for (const y of [1745, 1760]) near(per('X-BSC', y), 1.7335, 1e-4);
		near(per('X-BSC', 1830), 124 / 64, 1e-5);
		for (const [id, y] of [
			['X-VCC', 1836],
			['X-LCC', 1820],
			['X-TTC', 1830],
			['X-BSC', 1830]
		] as const)
			expect(tier(id, y)).toMatchObject({ tier: 'C' });
		for (const [id, y] of [
			['X-VCC', 1812],
			['X-TTC', 1805],
			['X-BSC', 1700]
		] as const)
			expect(tier(id, y)).toMatchObject({ tier: 'D' });
	});

	it('values early medieval North India’s coins by Deyell’s silver (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		near(silver('X-INV', 800), 1.83, 1e-4);
		near(silver('X-INV', 870), 1.38, 1e-4);
		expect(run(1, 'X-INV', 950, 'XAG', 950, 'cti')).toMatchObject({ tier: 'D' });
		near(silver('X-INC', 1160), 2.02, 1e-4);
		near(silver('X-IND', 1150), 0.55, 1e-4);
		near(silver('X-AFS', 800), 2.3, 1e-4);
	});

	it('values Navarre’s penny and Pisa’s lira by Allen–Unger’s silver (R-024)', () => {
		const OZ = 31.1034768;
		// The Prussian thaler by Graumann's standard, 1750–1820, with the war years 1757–1763 by their own standards (R-200).
		near(amount(run(1, 'X-DET', 1750, 'XAG', 1750, 'cti')) * OZ, 16.704, 1e-4);
		near(amount(run(1, 'X-DET', 1800, 'XAG', 1800, 'cti')) * OZ, 16.704, 1e-4);
		expect(run(1, 'X-DET', 1760, 'XAG', 1760, 'cti')).toMatchObject({ tier: 'C' });
		// The tical before 1856, from Crawfurd's assay of 1822: about 13.8 g of silver, D, from 1782.
		near(amount(run(1, 'X-THS', 1822, 'XAG', 1822, 'cti')) * OZ, 13.834, 1e-3);
		expect(run(1, 'X-THS', 1822, 'XAG', 1822, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-THS', 1800, 'XAG', 1800, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-THS', 1700, 'XAG', 1700, 'cti').ok).toBe(false);
		// The silver ruble before 1839 and the paper assignat (Russian Wikipedia's table).
		near(amount(run(1, 'X-RUE', 1705, 'XAG', 1705, 'cti')) * OZ, 25.5, 1e-4);
		near(
			amount(run(1, 'X-RUE', 1718, 'XAG', 1718, 'cti')) * OZ,
			(409.51241 / 14.4) * (70 / 96),
			1e-4
		);
		near(amount(run(1, 'X-RUE', 1800, 'XAG', 1800, 'cti')) * OZ, 18, 1e-4);
		expect(run(1, 'X-RUE', 1800, 'XAG', 1800, 'cti')).toMatchObject({ tier: 'B' });
		near(amount(run(1, 'X-RUA', 1775, 'XAG', 1775, 'cti')) * OZ, 18, 1e-4);
		near(amount(run(1, 'X-RUA', 1815, 'XAG', 1815, 'cti')) * OZ, 1800 / 421, 1e-4);
		near(amount(run(1, 'X-RUA', 1840, 'XAG', 1840, 'cti')) * OZ, 1800 / 350, 1e-4);
		// Frankfurt's pfennig, as Metz measures it, D, to 1689 (R-091: the pfennig itself).
		near(amount(run(1, 'X-DEF', 1349, 'XAG', 1349, 'cti')) * OZ, 0.216, 1e-3);
		near(amount(run(1, 'X-DEF', 1689, 'XAG', 1689, 'cti')) * OZ, 0.054, 1e-3);
		expect(run(1, 'X-DEF', 1500, 'XAG', 1500, 'cti')).toMatchObject({ tier: 'D' });
		// Navarre's penny (Hamilton) and Pisa's lira (Malanima), by the same route.
		const of = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
		near(of('X-ESN', 1351), 0.2884, 1e-2);
		near(of('X-ESN', 1451), 0.03788, 1e-2);
		near(of('X-ITP', 1300), 35, 1e-3);
		near(of('X-ITP', 1350), 16.2, 1e-3);
		expect(run(1, 'X-ITP', 1350, 'XAG', 1350, 'cti')).toMatchObject({ tier: 'C' });
		// Cologne's albus of account (Allen–Unger after Ebeling and Irsigler), D: the Raderalbus
		// from the reform of 1511, the source's value for the two years listed twice.
		near(of('X-DEA', 1399), 1.743, 1e-3);
		near(of('X-DEA', 1500), 0.65, 1e-3);
		near(of('X-DEA', 1511), 1.032, 1e-3);
		near(of('X-DEA', 1566), 0.499, 1e-3);
		expect(run(1, 'X-DEA', 1400, 'XAG', 1400, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('values cowries in gold at the Niger Bend and on the Guinea coast (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (id: string, y: number) => amount(run(1, id, y, 'XAU', y, 'cti')) * OZ;
		// Table 9.2: 20,000 to the ounce at the Niger Bend in 1780, 32,000 on the coast.
		near(gold('X-MLC', 1780), OZ / 20_000, 1e-4);
		near(gold('X-NGC', 1780), OZ / 32_000, 1e-4);
		expect(run(1, 'X-NGC', 1780, 'XAU', 1780, 'cti')).toMatchObject({ tier: 'D' });
		// Park at Sansanding, 1805: 3,000 for 12s 6d of gold, within 2% of Table 9.2's rate.
		near(gold('X-MLC', 1805), OZ / 20_000, 1e-4);
		near((7.32238 * 0.625) / 3000 / (OZ / 20_000), 1, 0.02);
		// Travellers: 200 to the franc in 1828, 500 in 1847 (R-174).
		near(gold('X-MLC', 1828), 0.29032254 / 200, 1e-4);
		near(gold('X-MLC', 1847), 0.29032254 / 500, 1e-4);
		// Burton, 1861: 18s a bag of 20,000. Bouche, 1874: 1 franc 25 a head of 2,000.
		near(gold('X-NGC', 1861), (7.32238 * 0.9) / 20_000, 1e-4);
		near(gold('X-NGC', 1874), (0.29032254 * 1.25) / 2000, 1e-4);
		// The dollar rates of 1826–52 stand alone, so the years after them are still joined in gold (R-174).
		for (const y of [1854, 1857, 1871, 1880, 1888])
			expect(run(1, 'X-NGC', y, 'XAU', y, 'cti')).toMatchObject({ tier: 'E' });
		// Table 9.4: Lagos, 1s for 2,000 cowries in 1876, at the sovereign's gold.
		near(gold('X-NGC', 1876), (7.32238 * 12) / 240 / 2000, 1e-4);
	});

	it('values the Abbasid dinar by Ehrenkreutz’s fineness, and the dirham by its weight (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-XAD', y, 'XAU', y, 'cti');
		near(amount(gold(780)) * OZ, 4.25 * 0.96, 1e-4);
		expect(gold(780)).toMatchObject({ tier: 'C' });
		near(amount(gold(820)) * OZ, 4.25 * 0.94, 1e-4);
		expect(gold(820)).toMatchObject({ tier: 'D' });
		near(amount(gold(900)) * OZ, 4.25 * 0.96, 1e-4);
		near(amount(gold(1240)) * OZ, 4.25 * 0.925, 1e-4);
		near(amount(gold(1010)) * OZ, 4.25 * 0.64, 1e-4);
		expect(gold(1010)).toMatchObject({ tier: 'D' });
		// Under the Seljuks (R-194): good gold again. Medians of 11 and 12 coins, then two of Baghdad.
		near(amount(gold(1060)) * OZ, 4.25 * 0.96, 1e-4);
		near(amount(gold(1080)) * OZ, 4.25 * 0.92, 1e-4);
		near(amount(gold(1100)) * OZ, (4.25 * (0.96 + 0.9)) / 2, 1e-4);
		expect(gold(1100)).toMatchObject({ tier: 'D' });
		// No assay for 1102–1213: al-Nasir's standard carried back to 1201, and 1102–1200 joined.
		near(amount(gold(1205)) * OZ, 4.25 * 0.925, 1e-4);
		expect(gold(1205)).toMatchObject({ tier: 'E' });
		near(amount(gold(1150)) * OZ, 4.25 * Math.sqrt(0.93 * 0.925), 1e-3);
		expect(gold(1150)).toMatchObject({ tier: 'E' });
		near(amount(run(1, 'X-XAH', 900, 'XAG', 900, 'cti')) * OZ, 2.975, 1e-4);
	});

	it('weighs Egypt’s gold dinar as a mithqal, and the Mamluk ashrafi by Bacharach (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-EGA', y, 'XAU', y, 'cti');
		near(amount(gold(1450)) * OZ, 3.41, 1e-4);
		expect(gold(1450)).toMatchObject({ tier: 'C' });
		near(amount(gold(1480)) * OZ, 3.37, 1e-4);
		expect(gold(1510)).toMatchObject({ tier: 'D' });
		const mithqal = run(1, 'X-EGM', 1300, 'XAU', 1300, 'cti');
		near(amount(mithqal) * OZ, 4.25, 1e-4);
		expect(mithqal).toMatchObject({ tier: 'C' });
	});

	it('values the Iranian tūmān by gold coins rated in dinars (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-IRT', y, 'XAU', y, 'cti');
		near(amount(gold(1718)) * OZ, (3.498 * 10000) / 1800, 1e-4);
		near(amount(gold(1770)) * OZ, 11.016, 1e-4);
		expect(gold(1770)).toMatchObject({ tier: 'C' });
		expect(gold(1740)).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-IRT', 1600, 'XAU', 1600, 'cti')).toMatchObject({ tier: 'C' }); // Album's silver (R-200)
		// In silver from 1629 (R-174): 50 ʿabbāsī at Hanway's and Poole's weights in grains.
		const silver = (y: number) => run(1, 'X-IRT', y, 'XAG', y, 'cti');
		for (const [y, grains, tier] of [
			[1635, 120, 'D'],
			[1677, 114, 'C']
		] as const) {
			near(amount(silver(y)) * OZ, 50 * grains * 0.0648, 1e-3);
			expect(silver(y)).toMatchObject({ tier });
		}
		// Album's dated standards, in nokhod of 0.192 g (R-200). Hanway's weights, 84 and 72 grains an ʿabbāsī, are within 2%.
		for (const [y, nokhod] of [
			[1700, 1925],
			[1714, 1800],
			[1717, 1400],
			[1725, 1400],
			[1745, 1200],
			[1767, 1200]
		] as const) {
			near(amount(silver(y)) * OZ, nokhod * 0.192, 1e-3);
			expect(silver(y)).toMatchObject({ tier: 'C' });
		}
		near(50 * 84 * 0.0648, 1400 * 0.192, 0.02);
		near(50 * 72 * 0.0648, 1200 * 0.192, 0.02);
		// Fryer's tūmān of £3 6s 8d in the 1670s, from the other side.
		near(amount(run(1, 'X-IRT', 1677, 'GBP', 1677, 'cti')), 10 / 3, 0.02);
	});

	it('values the Durrani rupee and the early Scots penny by their standards (R-174)', () => {
		const silver = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		near(silver('X-AFR', 1780), 178 * 0.0648, 1e-3);
		near(silver('X-AFR', 1825), 165 * 0.0648, 1e-3);
		expect(run(1, 'X-AFR', 1780, 'XAG', 1780, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-GBS', 1190, 'X-XEP', 1190, 'cti')), 240, 1e-6);
		expect(run(1, 'X-GBS', 1190, 'XAG', 1190, 'cti')).toMatchObject({ tier: 'D' });
		// No Scots coin before about 1136.
		expect(run(1, 'X-GBS', 1130, 'XAG', 1130, 'cti').ok).toBe(false);
	});

	it('weighs the Hungarian gold florin and ducat (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-HUD', y, 'XAU', y, 'cti');
		near(amount(gold(1400)) * OZ, 3.5 * 0.986, 1e-4);
		expect(gold(1400)).toMatchObject({ tier: 'D' });
		near(amount(gold(1600)) * OZ, 3.53133 * 0.986, 1e-4);
		expect(gold(1600)).toMatchObject({ tier: 'C' });
	});

	it('values cowries at Mali by Ibn Battuta’s rate (R-024)', () => {
		const OZ = 31.1034768;
		const gold = run(1150, 'X-MLC', 1352, 'XAU', 1352, 'cti');
		near(amount(gold) * OZ, 4.25, 1e-4);
		expect(gold).toMatchObject({ tier: 'D' });
		// Leo Africanus's 400 to the ducat is doubted: Ibn Battuta's rate stands until about 1526 (R-200).
		near(amount(run(1150, 'X-MLC', 1520, 'XAU', 1520, 'cti')) * OZ, 4.25, 1e-4);
		for (const y of [1324, 1351, 1400, 1430, 1500, 1520, 1560])
			expect(run(1, 'X-MLC', y, 'XAU', y, 'cti'), `${y}`).toMatchObject({ ok: true, tier: 'E' });
		// 3,000 to the mithqal, 20,000 to the ounce, from the 1590s (Hogendorn and Johnson).
		for (const y of [1595, 1620, 1690]) {
			const r = run(20_000, 'X-MLC', y, 'XAU', y, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r, `${y}`).toMatchObject({ ok: true, tier: 'D' });
		}
	});

	it('values cowries before 1700 on the Guinea coast and before 1299 in Bengal (R-200)', () => {
		near(amount(run(8000, 'X-NGC', 1520, 'XAU', 1520, 'cti')), 1, 1e-4);
		near(amount(run(15_680, 'X-NGC', 1640, 'XAU', 1640, 'cti')), 1, 1e-4);
		expect(run(1, 'X-NGC', 1575, 'XAU', 1575, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'X-NGC', 1510, 'XAU', 1510, 'cti').ok).toBe(false);
		// 4 kahans 14 pan to the sicca rupee at Dacca in June 1783, and 4 kahans 9½ pan in 1785.
		for (const [year, shells] of [
			[1783, 6240],
			[1785, 5880]
		] as const) {
			const sold = run(shells, 'X-INW', year, 'XAG', year, 'cti');
			near(amount(sold) * 31.1034768, 175.923 * 0.06479891, 1e-4);
			expect(sold).toMatchObject({ ok: true, tier: 'C' });
		}
		// 1,280 to the silver purāṇa (Bhāskara, 1150).
		const r = run(1280, 'X-INW', 1150, 'XAG', 1150, 'cti');
		near(amount(r) * 31.1034768, 3.3, 1e-4);
		expect(r).toMatchObject({ ok: true, tier: 'E' });
	});

	it('takes the Pisan lira back to its first years and Gujarat’s coin to 843 (R-200)', () => {
		const silver = (id: string, y: number) => run(1, id, y, 'XAG', y, 'cti');
		near(amount(silver('X-ITP', 1230)) * 31.1034768, 35, 1e-3);
		expect(silver('X-ITP', 1230)).toMatchObject({ tier: 'D' });
		expect(silver('X-ITP', 1160)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(silver('X-INC', 850)) * 31.1034768, 3.27, 1e-3);
	});

	it('weighs the Fatimid dinar as a fine mithqal (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-EGF', y, 'XAU', y, 'cti');
		near(amount(gold(1000)) * OZ, 4.25, 1e-5);
		expect(gold(1000)).toMatchObject({ tier: 'D' });
	});

	it('weighs the Aksumite gold coin (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-ETA', y, 'XAU', y, 'cti');
		near(amount(gold(300)) * OZ, 2.725 * 0.9, 1e-5);
		near(amount(gold(450)) * OZ, 1.7 * 0.9, 1e-5);
		expect(gold(450)).toMatchObject({ tier: 'D' });
	});

	it('weighs the Kushan dinara by its gold, reign by reign (R-024, R-128)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-INK', y, 'XAU', y, 'cti');
		for (const [year, grams, tier] of [
			[110, 7.95 * 0.989, 'C'], // Vima Kadphises, 98.9% (Blet-Lemarquand, in Tandon 2023, p. 143)
			[140, 7.95 * 0.982, 'C'], // Kanishka I
			[229, 7.95 * 0.96, 'C'], // Vasudeva I, by density (Bracey, table 2)
			[230, 7.85 * 0.88, 'C'], // Kanishka II, where the debasement starts
			[320, 7.57 * 0.79, 'D'], // Shaka, early
			[350, 7.4 * 0.45, 'D'], // Kipunadha, early
			[370, 7.15 * 0.09, 'E'] // Kipunadha, late: hardly any gold
		] as const) {
			near(amount(gold(year)) * OZ, grams, 1e-5);
			expect(gold(year)).toMatchObject({ tier });
		}
	});

	it('weighs the Ptolemaic drachm by its silver (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-EGD', y, 'XAG', y, 'cti');
		near(amount(silver(-250)) * OZ, 3.55, 1e-5);
		expect(silver(-250)).toMatchObject({ tier: 'C' });
		near(amount(silver(-40)) * OZ, 14.2 / 12, 1e-5);
		expect(silver(-40)).toMatchObject({ tier: 'D' });
		expect(silver(-100)).toMatchObject({ tier: 'E' });
	});

	it('weighs the Gupta dinar by its gold (R-024)', () => {
		const OZ = 31.1034768;
		const gold = (y: number) => run(1, 'X-ING', y, 'XAU', y, 'cti');
		near(amount(gold(330)) * OZ, 7.2, 1e-5);
		expect(gold(330)).toMatchObject({ tier: 'C' });
		near(amount(gold(460)) * OZ, 9.2 * 0.775, 1e-5);
		expect(gold(400)).toMatchObject({ tier: 'E' });
	});

	it('weighs the Delhi Sultanate tanka by its tola of silver (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-INT', y, 'XAG', y, 'cti');
		near(amount(silver(1250)) * OZ, 11.2, 1e-5);
		expect(silver(1250)).toMatchObject({ tier: 'C' });
		expect(silver(1400)).toMatchObject({ tier: 'D' });
		expect(silver(1331)).toMatchObject({ tier: 'E' });
	});

	it('weighs the Castilian maravedí by Shaw’s table (R-024)', () => {
		const OZ = 31.1034768;
		const G = 0.06479891;
		const silver = (y: number) => run(1, 'X-ESM', y, 'XAG', y, 'cti');
		near(amount(silver(1312)) * OZ, 25.85 * G, 1e-5);
		expect(silver(1312)).toMatchObject({ tier: 'C' });
		near(amount(silver(1406)) * OZ, 3.35 * G, 1e-5);
		near(amount(silver(1480)) * OZ, 1.49 * G, 1e-5);
		expect(silver(1480)).toMatchObject({ tier: 'C' });
		expect(silver(1350)).toMatchObject({ tier: 'E' });
	});

	it('weighs the Muscovite ruble by its kopeks’ silver (R-024)', () => {
		const OZ = 31.1034768;
		const silver = (y: number) => run(1, 'X-RUM', y, 'XAG', y, 'cti');
		near(amount(silver(1550)) * OZ, 65.28, 1e-5);
		expect(silver(1550)).toMatchObject({ tier: 'C' });
		near(amount(silver(1620)) * OZ, 45.12, 1e-5);
		near(amount(silver(1690)) * OZ, 40.32, 1e-5);
		expect(silver(1690)).toMatchObject({ tier: 'D' });
		expect(silver(1610)).toMatchObject({ tier: 'E' });
		near(amount(silver(1400)) * OZ, 172.8, 1e-5);
		near(amount(silver(1500)) * OZ, 80, 1e-5);
		expect(silver(1500)).toMatchObject({ tier: 'D' });
		expect(silver(1450)).toMatchObject({ tier: 'E' });
		near(amount(run(1, 'X-RUG', 1200, 'XAG', 1200, 'cti')) * OZ, 204, 1e-5);
		// The grivna of kuna beside it: 25 kuny of 2 g, 50 g (D); in the twelfth century 50 of 1 g (E).
		near(amount(run(1, 'X-RUK', 1050, 'XAG', 1050, 'cti')) * OZ, 50, 1e-5);
		expect(run(1, 'X-RUK', 1050, 'XAG', 1050, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-RUK', 1150, 'XAG', 1150, 'cti')).toMatchObject({ tier: 'E' });
	});

	it('weighs the Persian daric and the Sasanian drachm by their metal (R-024)', () => {
		const OZ = 31.1034768;
		near(amount(run(1, 'X-XPD', -400, 'XAU', -400, 'cti')) * OZ, 8.4 * 0.9583, 1e-5);
		expect(run(1, 'X-XPD', -400, 'XAU', -400, 'cti')).toMatchObject({ tier: 'C' });
		// Weight by reign (Alram, Schindel) times the share of silver (Gordus's figure 5; Bacharach and Gordus; R-184).
		for (const [year, grams, tier] of [
			[224, 3.75 * 0.887, 'D'],
			[235, 4.2 * 0.906, 'C'],
			[260, 4.25 * 0.941, 'D'],
			[300, 4.25 * 0.88, 'C'],
			[350, 4.25 * 0.945, 'C'],
			[420, 4.25 * 0.92, 'C'],
			[470, 4.15 * 0.96, 'C'],
			[500, 4.15 * 0.925, 'C'],
			[550, 4.15 * 0.915, 'C'],
			[595, 4.15 * 0.95, 'C'],
			[610, 4.15 * 0.9, 'D'],
			[625, 4.15 * 0.95, 'C'],
			[640, 4.15 * 0.88, 'D']
		] as const) {
			const silver = run(1, 'X-XSN', year, 'XAG', year, 'cti');
			near(amount(silver) * OZ, grams, 1e-5);
			expect(silver, `X-XSN ${year}`).toMatchObject({ tier });
		}
	});

	// The peg is applied through the franc's dollar rate from the source covering each year (Fed, IMF,
	// BIS, World Bank), not the franc's own chosen series, so within 1%.
	it('pegs the Madagascar–Comores CFA franc to the French franc (R-024)', () => {
		near(amount(run(50, 'X-MGC', 1965, 'FRF', 1965, 'cti')), 1, 0.01);
		near(amount(run(1, 'X-MGC', 1955, 'X-FRR', 1955, 'cti')), 2, 0.02);
	});

	it('holds the Lithuanian auksinas at par with the papiermark (R-024)', () => {
		near(amount(run(1, 'X-LTA', 1920, 'X-DEP', 1920, 'cti')), 1, 1e-6);
	});

	it('values the Tunisian rial by its silver standard of 1855 (R-024)', () => {
		near(amount(run(1, 'X-TNR', 1870, 'XAG', 1870, 'cti')), 2.7873 / 31.1034768, 1e-5);
		expect(run(1, 'X-TNR', 1870, 'XAG', 1870, 'cti')).toMatchObject({ tier: 'B' });
	});

	it('pegs the Tunisian rial at 60 centimes and the Moroccan rial at 5 francs to 1891 (R-024, R-014)', () => {
		near(amount(run(1, 'X-TNR', 1888, 'X-FRR', 1888, 'cti')), 0.6, 1e-5);
		near(amount(run(1, 'X-MAR', 1890, 'X-FRR', 1890, 'cti')), 5, 1e-5);
		// Then by its silver: five Spanish pesetas, and from 1904 the market in Tangier.
		near(amount(run(1, 'X-MAR', 1900, 'ESP', 1900, 'cti')), 5, 1e-5);
		near(amount(run(1, 'X-MAR', 1906, 'X-FRR', 1906, 'cti')), 500 / 160, 1e-5);
		near(amount(run(1, 'X-MAR', 1913, 'X-FRR', 1913, 'cti')), 500 / 122.5, 1e-5);
	});

	it('values the East African florin at two shillings sterling (R-024)', () => {
		near(amount(run(1, 'X-EAF', 1920, 'GBP', 1920, 'cti')), 0.1, 1e-9);
	});

	it('holds the Burmese rupee at par with the Indian, and joins the mohar to the Nepalese rupee (R-024)', () => {
		near(amount(run(1, 'X-MMR', 1900, 'INR', 1900, 'cti')), 1, 1e-9);
		expect(run(1, 'X-MMR', 1900, 'INR', 1900, 'cti')).toMatchObject({ tier: 'B' });
	});

	it('values Bengal’s cowries through the rupee: 2,400 to Muhammad Shah’s rupee in 1740 (R-089)', () => {
		const r = run(2400, 'X-INW', 1740, 'XAG', 1740, 'cti');
		expect(r.ok).toBe(true);
		near(amount(r), (170 * 0.06479891) / 31.1034768, 1e-6);
		expect(r).toMatchObject({ tier: 'C' });
	});

	it('values Bengal’s cowries by Cuttack’s market in 1805–18 (R-174)', () => {
		const sicca = (175.923 * 0.06479891) / 31.1034768;
		// Toynbee (1873), p. 56: kahans of 1,280, pan of 80 and gandas of 4, to the sicca rupee.
		for (const [y, kahan, pan, ganda, tier] of [
			[1806, 3, 14, 10, 'C'],
			[1808, 4, 0, 18, 'C'],
			[1809, 4, 6, 0, 'C'],
			[1810, 5, 0, 0, 'C'],
			[1811, 5, 12, 0, 'C'],
			[1812, 6, 8, 0, 'C'],
			[1815, 7, 0, 0, 'D'],
			[1818, 6, 0, 0, 'D'],
			[1834, 5, 0, 0, 'D'] // Prinsep: 5 pun of 80 to the anna
		] as const) {
			const r = run(kahan * 1280 + pan * 80 + ganda * 4, 'X-INW', y, 'XAG', y, 'cti');
			near(amount(r), sicca, 5e-6);
			expect(r, String(y)).toMatchObject({ tier });
		}
	});

	it('values Bengal’s cowries through its sultans’ tanka: 11,520 in 1349, 8,960 in 1512 (R-175)', () => {
		const tanka = (166 * 0.06479891) / 31.1034768;
		const early = run(11520, 'X-INW', 1349, 'XAG', 1349, 'cti');
		near(amount(early), tanka * 0.989, 5e-6);
		expect(early).toMatchObject({ tier: 'C' });
		const late = run(8960, 'X-INW', 1513, 'XAG', 1513, 'cti');
		near(amount(late), tanka * 0.984, 5e-6);
		expect(late).toMatchObject({ tier: 'D' });
	});

	it('values the Irish milch cow at an ounce of 432 grains troy, then ¾ ounce in 1106 (R-089)', () => {
		near(amount(run(1, 'X-IEB', 700, 'XAG', 700, 'cti')), (432 * 0.06479891) / 31.1034768, 1e-5);
		near(
			amount(run(1, 'X-IEB', 1106, 'XAG', 1106, 'cti')),
			(0.75 * 432 * 0.06479891) / 31.1034768,
			1e-5
		);
	});

	it('prices cattle in Babylonia, Delos and Roman Egypt, and not between (R-187)', () => {
		near(amount(run(1, 'X-XCT', -1660, 'X-XBS', -1660, 'cti')), 7.9, 1e-5);
		near(amount(run(1, 'X-XCT', -549, 'X-XBS', -549, 'cti')), 9, 1e-5);
		near(amount(run(1, 'X-XCT', -179, 'XAG', -179, 'cti')) * 31.1034768, 95 * 4.31, 1e-5);
		near(amount(run(1, 'X-XCT', 126, 'X-EGR', 126, 'cti')), 87, 1e-5);
		for (const year of [-1660, -549, -179, 126])
			expect(run(1, 'X-XCT', year, 'XAG', year, 'cti')).toMatchObject({ tier: 'D' });
		for (const year of [-1690, -700, -200, 50, 200])
			expect(run(1, 'X-XCT', year, 'XAG', year, 'cti').ok, `${year}`).toBe(false);
	});

	it('values the Irish cow by its prices from 1210 to 1483 (R-187)', () => {
		const pence = (year: number, to = 'GBP') => {
			const r = run(1, 'X-IEB', year, to, year, 'cti');
			return { d: amount(r) * 240, tier: r.ok && r.tier };
		};
		for (const [year, d, tier] of [
			[1210, 40, 'C'], // “272 cows sold for £45. 6s. 8d.”
			[1212, 40, 'C'],
			[1260, 40, 'D'], // Ulster: “the price of each cow being 40d.”
			[1276, 60, 'C'],
			[1294, 60, 'C'],
			[1295, 60, 'C'],
			[1314, 60, 'C'],
			[1318, 80, 'D'],
			[1337, 72, 'D'], // nine tenths of an ox at 80 pence
			[1356, 80, 'D'], // the Ormond deeds: “twenty cows, each worth a half mark”
			[1403, 80, 'D'],
			[1428, 60, 'D'], // “sixty cows each worth 5s.”
			[1452, 80, 'D'] // “228 kine, the price of every cow 6s. 8d.”
		] as const) {
			near(pence(year).d, d, 1e-4);
			expect(pence(year).tier, `${year}`).toBe(tier);
		}
		// The wills state it in Irish money, whose silver fell between 1460 and 1475.
		for (const year of [1460, 1471, 1483]) near(pence(year, 'X-IEO').d, 60, 1e-5);
		near(pence(1460).d, 48 * Math.sqrt(0.7192 / 0.899), 1e-3);
	});

	it('fills the Irish cow between its known values in silver, rated E (R-187)', () => {
		const grams = (year: number) => {
			const r = run(1, 'X-IEB', year, 'XAG', year, 'cti');
			expect(r, `${year}`).toMatchObject({ ok: true, tier: 'E' });
			return amount(r) * 31.1034768;
		};
		// 1161: an ox at three ounces, and a cow at nine tenths of it.
		const ounce = 432 * 0.06479891;
		near(grams(1161), 2.7 * ounce, 1e-5);
		// In equal steps, in ratio, from the annals' ¾ ounce of 1106 and on to King John's 54 g of 1210.
		near(grams(1133), 0.75 * ounce * (2.7 / 0.75) ** (27 / 55), 1e-4);
		near(grams(1186), 2.7 * ounce * ((40 * 1.3506) / (2.7 * ounce)) ** (25 / 49), 1e-4);
		for (const year of [
			1107, 1209, 1213, 1237, 1259, 1262, 1275, 1316, 1330, 1344, 1380, 1415, 1440, 1459, 1484, 1500
		]) {
			expect(grams(year)).toBeGreaterThan(20);
			expect(grams(year)).toBeLessThan(107);
		}
	});

	it('values the early Greek ox at Solon’s five drachmas, E, in 594 BCE and 50 years before (R-089, R-187)', () => {
		const r = run(1, 'X-XOX', -593, 'XAG', -593, 'cti');
		near(amount(r), (5 * 4.31) / 31.1034768, 1e-5);
		expect(r).toMatchObject({ tier: 'E' });
		for (const year of [-594, -643])
			near(amount(run(1, 'X-XOX', year, 'XAG', year, 'cti')), amount(r), 1e-6);
		for (const year of [-749, -644, -592])
			expect(run(1, 'X-XOX', year, 'XAG', year, 'cti').ok, `${year}`).toBe(false);
	});

	it('prices cattle at Athens by its inscriptions, and not between them (R-089)', () => {
		for (const [year, drachmas] of [
			[-439, 45], // Thorikos, 40 to 50
			[-399, 45],
			[-376, 8419 / 109], // 109 head for the festival on Delos
			[-349, 8419 / 109]
		] as const)
			near(amount(run(1, 'X-XCT', year, 'XAG', year, 'cti')) * 31.1034768, drachmas * 4.31, 1e-5);
		// Not the 400 drachmas of Eleusis's shortage in 329/8 BCE.
		for (const year of [-500, -440, -390, -328])
			expect(run(1, 'X-XCT', year, 'XAG', year, 'cti').ok, `${year}`).toBe(false);
	});

	it('values the cow of each law by its own law (R-181)', () => {
		const OZ = 31.1034768;
		const ox = run(1, 'X-XRB', -449, 'XAG', -449, 'cti');
		near(amount(ox) * OZ, (100 * 322.8) / 120, 1e-5);
		expect(ox).toMatchObject({ tier: 'E' });
		near(amount(run(1, 'X-GBB', 1100, 'X-XEP', 1100, 'cti')), 60, 1e-5);
		near(amount(run(1, 'X-GBB', 1250, 'GBP', 1250, 'cti')), 0.25, 1e-5);
		near(amount(run(1, 'X-GBK', 1200, 'X-XEP', 1200, 'cti')), 48, 1e-5);
		near(amount(run(1, 'X-GBK', 1250, 'X-GBS', 1250, 'cti')), 0.2, 1e-5);
		// Iceland's was fixed in the early 14th century; before, the assemblies set it (72 to 198 ells).
		near(amount(run(1, 'X-ISG', 1200, 'X-ISV', 1200, 'cti')), 120, 1e-5);
		expect(run(1, 'X-ISG', 1200, 'X-ISV', 1200, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-ISG', 1450, 'X-ISV', 1450, 'cti')), 120, 1e-5);
		expect(run(1, 'X-ISG', 1450, 'X-ISV', 1450, 'cti')).toMatchObject({ tier: 'C' });
		// India's from a Buddhist birth story: 24 kahāpaṇas of 3.3 g for two oxen (R-187). None for the Vedas.
		const go = run(1, 'X-INX', -250, 'XAG', -250, 'cti');
		near(amount(go) * OZ, 12 * 3.3, 1e-5);
		expect(go).toMatchObject({ tier: 'E' });
		// Carried 50 years at each end, and no further (R-187).
		for (const year of [-349, 450])
			near(amount(run(1, 'X-INX', year, 'XAG', year, 'cti')) * OZ, 39.6, 1e-5);
		for (const year of [-900, -350, 451, 600])
			expect(run(1, 'X-INX', year, 'XAG', year, 'cti').ok, `${year}`).toBe(false);
		// Fifty coins in a Jain story of the later 7th century, as rūpakas of 29 grains; carried back to 601 (R-187).
		for (const year of [601, 676, 700]) {
			const cow = run(1, 'X-INX', year, 'XAG', year, 'cti');
			near(amount(cow) * OZ, 50 * 29 * 0.06479891, 1e-5);
			expect(cow).toMatchObject({ tier: 'E' });
		}
		// The Vendidad's commentary: 12 stērs of 4 drachms.
		near(amount(run(1, 'X-IRO', 600, 'X-XSN', 600, 'cti')), 48, 1e-5);
		expect(run(1, 'X-IRO', 600, 'X-XSN', 600, 'cti')).toMatchObject({ tier: 'D' });
		const carried = run(1, 'X-IRO', 451, 'X-XSN', 451, 'cti');
		near(amount(carried), 48, 1e-5);
		expect(carried).toMatchObject({ tier: 'E' });
		for (const year of [300, 450])
			expect(run(1, 'X-IRO', year, 'X-XSN', year, 'cti').ok, `${year}`).toBe(false);
		// The Saxon solidus of 797, a year-old ox or 12 pence; a grown one counted for two.
		near(amount(run(1, 'X-DEY', 800, 'X-XFD', 800, 'cti')), 12, 1e-5);
		near(amount(run(2, 'X-DEY', 800, 'X-XCT', 800, 'cattle')), 1, 1e-6);
		// Among the Ripuarian Franks an ox was only priced, in solidi: under Cattle, not a unit.
		near(amount(run(1, 'X-XCT', 650, 'X-XMS', 650, 'cti')), 2, 1e-5);
		for (const id of ['X-GBB', 'X-GBK'])
			expect(run(1, id, 1200, 'XAG', 1200, 'cti'), id).toMatchObject({ tier: 'D' });
	});

	it('keeps an animal that was money as one head of its kind, with a price or without (R-181)', () => {
		for (const [id, year] of [
			['X-XOX', -749],
			['X-XOX', -593],
			['X-XRB', -440],
			['X-IEB', 1300],
			['X-GBB', 1000],
			['X-GBK', 1300],
			['X-ISG', 1450],
			['X-INX', -900],
			['X-INX', 700],
			['X-IRO', 300]
		] as const) {
			near(amount(run(1, id, year, 'X-XCT', year, 'cattle')), 1, 1e-6);
			// To a dollar of 2025, at what a head costs there; E, as it counts animals and not their worth.
			const r = run(1, id, year, 'USD', 2025, 'cattle');
			near(amount(r), 1847, 1e-3);
			expect(r, id).toMatchObject({ tier: 'E' });
			expect(JSON.stringify(r), id).toContain('This counts animals, not worth');
			expect(JSON.stringify(r), id).toContain('gave about 398 kg of meat in 2025');
		}
		near(amount(run(1, 'X-XKS', 1750, 'X-XOV', 1750, 'sheep')), 1, 1e-6);
		// Other money still buys cattle at its price of the year: an English penny of 924–939, 1/25.
		near(amount(run(25, 'X-XEP', 930, 'X-XCT', 930, 'cti')), 1, 1e-5);
	});

	it('takes a Kyrgyz sheep at a silver rouble in 1856–57, from Valikhanov (R-180)', () => {
		for (const year of [1856, 1857]) {
			const r = run(1, 'X-KGK', year, 'X-RUE', year, 'cti');
			expect(r).toMatchObject({ ok: true, tier: 'D' });
			near(amount(r), 1, 0.15);
			near(amount(run(1, 'X-KGK', year, 'X-XOV', year, 'sheep')), 1, 1e-6);
		}
		// Neither the years before nor those after have a price, and the Kazakhs’ sheep doesn’t stand in.
		for (const year of [1850, 1865])
			expect(run(1, 'X-KGK', year, 'XAG', year, 'cti')).toMatchObject({ ok: false });
	});

	it('values the Yunnan cowrie in silver from Peng: 80 to a string of 0.12 ounce at the start of Yuan (R-024)', () => {
		const r = run(80, 'X-CNB', 1275, 'XAG', 1275, 'cti');
		expect(r.ok).toBe(true);
		near(amount(r), (0.12 * 37.301) / 31.1034768, 1e-6); // 4.476 g of silver, in troy ounces
		expect(r).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-CNB', 1700, 'XAG', 1700, 'cti').ok).toBe(false);
	});

	it('pegs the Ecuadorian peso at 5 francs, and joins the Central American pesos to their successors (R-024)', () => {
		near(amount(run(1, 'X-ECP', 1870, 'X-FRR', 1870, 'cti')), 5, 1e-9);
		expect(run(1, 'X-ECP', 1870, 'X-FRR', 1870, 'cti')).toMatchObject({ tier: 'C' });
		// The Costa Rican peso by its silver (Young 1925): 22.5 g, D before 1886.
		near(amount(run(1, 'X-CRP', 1880, 'XAG', 1880, 'cti')) * 31.1034768, 22.5, 1e-5);
		expect(run(1, 'X-CRP', 1880, 'XAG', 1880, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('weighs the Lydian stater, siglos, Seleucid and Parthian drachms and kārṣāpaṇa by their metal (R-024)', () => {
		const OZ = 31.1034768;
		const g = (id: string, year: number, metal: 'XAU' | 'XAG') =>
			amount(run(1, id, year, metal, year, 'cti')) * OZ;
		near(g('X-XLY', -600, 'XAU'), 14.1 * 0.5 + (14.1 * 0.5) / 13.3, 1e-5);
		expect(run(1, 'X-XLY', -600, 'XAU', -600, 'cti')).toMatchObject({ tier: 'E' });
		near(g('X-XLY', -530, 'XAU'), 8.1, 1e-5);
		// Croesus's silver (R-182): 10.7 g, and about ten to his gold stater, by the metals' prices.
		near(g('X-XLS', -530, 'XAG'), 10.7, 1e-5);
		expect(run(1, 'X-XLS', -530, 'XAG', -530, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-XLY', -530, 'X-XLS', -530, 'cti')), 10, 0.05);
		expect(run(1, 'X-XLS', -551, 'XAG', -551, 'cti').ok).toBe(false);
		// The Persian governors' stater at Tarsus (R-182): each one's median weight, at 94% silver.
		near(g('X-XCI', -385, 'XAG'), 10.22 * 0.94, 1e-5);
		near(g('X-XCI', -375, 'XAG'), 10.64 * 0.94, 1e-5);
		near(g('X-XCI', -365, 'XAG'), 10.5 * 0.94, 1e-5);
		near(g('X-XCI', -350, 'XAG'), 10.75 * 0.94, 1e-5);
		// A coin of Pharnabazus's kind and one of Mazaeus's were assayed in 1874.
		expect(run(1, 'X-XCI', -365, 'XAG', -365, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-XCI', -375, 'XAG', -375, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-XCI', -350, 'XAG', -350, 'cti')).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'X-XCI', -350, 'X-XPS', -350, 'cti')), 2, 0.05);
		for (const year of [-386, -332])
			expect(run(1, 'X-XCI', year, 'XAG', year, 'cti').ok).toBe(false);
		// Lycia and Caria (R-182): Lycia's stater by an estimate, Caunus's stater by its small coins' silver, and the dynasts' tetradrachm by an estimate.
		for (const [id, year, grams, tier] of [
			['X-XLC', -500, 9.1 * 0.98, 'D'],
			['X-XLC', -440, 9.5 * 0.98, 'D'],
			['X-XLC', -410, 8.4 * 0.98, 'D'],
			['X-XLC', -370, 9.75 * 0.98, 'D'],
			['X-XKN', -450, 11.6 * 0.9885, 'C'],
			['X-XHE', -385, 14.5 * 0.96, 'D'],
			['X-XHE', -355, 15.2 * 0.96, 'D'],
			['X-XHE', -334, 15 * 0.96, 'D']
		] as const) {
			near(g(id, year, 'XAG'), grams, 1e-5);
			expect(run(1, id, year, 'XAG', year, 'cti'), `${id} ${year}`).toMatchObject({ tier });
		}
		expect(run(1, 'X-XLC', -355, 'XAG', -355, 'cti').ok).toBe(false);
		expect(run(1, 'X-XKN', -380, 'XAG', -380, 'cti').ok).toBe(false);
		expect(run(1, 'X-XHE', -331, 'XAG', -331, 'cti').ok).toBe(false);
		// Tyre and Sidon under Persia (R-184): debased, then lighter and nearly pure.
		near(g('X-XTP', -440, 'XAG'), 13.6 * 0.985, 1e-5);
		// 98–99% silver until about 395 BCE (Nunn's review of Elayi and others 2008).
		near(g('X-XTP', -400, 'XAG'), 13.4 * 0.985, 1e-5);
		near(g('X-XTP', -380, 'XAG'), 13.3 * 0.725, 1e-5);
		near(g('X-XTP', -340, 'XAG'), 8.6 * 0.99, 1e-5);
		near(g('X-XSI', -430, 'XAG'), 28 * 0.965, 1e-5);
		near(g('X-XSI', -368, 'XAG'), 27.6 * 0.93, 1e-5);
		near(g('X-XSI', -366, 'XAG'), 27.6 * 0.742, 1e-5);
		near(g('X-XSI', -340, 'XAG'), 25.7 * 0.99, 1e-5);
		for (const [id, year, tier] of [
			['X-XTP', -440, 'C'],
			['X-XTP', -400, 'C'],
			['X-XTP', -380, 'D'],
			['X-XTP', -340, 'C'],
			['X-XSI', -368, 'D'],
			['X-XSI', -366, 'D'],
			['X-XSI', -340, 'C']
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti'), `${id} ${year}`).toMatchObject({ tier });
		// A double shekel of Sidon was three of Tyre's lighter shekels; the later Tyrian shekel is another coin.
		near(amount(run(1, 'X-XSI', -340, 'X-XTP', -340, 'cti')), 3, 0.01);
		expect(run(1, 'X-XTP', -200, 'XAG', -200, 'cti').ok).toBe(false);
		// Byblos raised its shekel twice and went back; Arwad kept to the Persian weight.
		for (const [id, year, grams, tier] of [
			['X-XBY', -440, 9.42 * 0.98, 'D'],
			['X-XBY', -425, 13.66 * 0.98, 'D'],
			['X-XBY', -410, 14.21 * 0.945, 'D'],
			['X-XBY', -350, 13.18 * 0.99, 'C'],
			['X-XAW', -430, 10.48 * 0.985, 'D'],
			['X-XAW', -370, 10.48 * 0.965, 'C'],
			['X-XAW', -335, 10.07 * 0.989, 'C']
		] as const) {
			near(g(id, year, 'XAG'), grams, 1e-5);
			expect(run(1, id, year, 'XAG', year, 'cti'), `${id} ${year}`).toMatchObject({ tier });
		}
		for (const [id, year] of [
			['X-XBY', -450],
			['X-XBY', -331],
			['X-XAW', -440],
			['X-XAW', -331]
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti').ok, `${id} ${year}`).toBe(false);
		near(g('X-XPS', -450, 'XAG'), 5.5 * 0.975, 1e-5);
		expect(run(1, 'X-XPS', -450, 'XAG', -450, 'cti')).toMatchObject({ tier: 'C' });
		// Less silver early in the 4th century, and better again by its middle (Petac and others 2011).
		near(g('X-XPS', -380, 'XAG'), 5.5 * 0.901, 1e-5);
		near(g('X-XPS', -350, 'XAG'), 5.5 * 0.925, 1e-5);
		for (const year of [-380, -350])
			expect(run(1, 'X-XPS', year, 'XAG', year, 'cti')).toMatchObject({ tier: 'D' });
		near(g('X-XSE', -250, 'XAG'), 4.31, 1e-5);
		// The Parthian drachm's silver by reign (R-184), from coins measured one by one.
		for (const [year, grams, tier] of [
			[-246, 4.1 * 0.946, 'D'],
			[-150, 3.73, 'C'],
			[-130, 3.12, 'C'],
			[-100, 3.45, 'C'],
			[-60, 2.99, 'C'],
			// Orodes II: 144 coins of one hoard, each measured (Caley 1955, Table XLIII).
			[-50, 2.4, 'C'],
			[-20, 2.69, 'C'],
			[0, 2.89, 'C'],
			[45, 2.81, 'C'],
			[90, 2.44, 'C'],
			[150, 2.62, 'C'],
			[224, 2.33, 'D']
		] as const) {
			near(g('X-XPA', year, 'XAG'), grams, 1e-5);
			expect(run(1, 'X-XPA', year, 'XAG', year, 'cti'), `X-XPA ${year}`).toMatchObject({ tier });
		}
		near(g('X-INA', -250, 'XAG'), 3.3, 1e-5);
		expect(run(1, 'X-INA', -250, 'XAG', -250, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('weighs the Umayyad dirham by its silver: 6% copper until 717–721, then fine (R-024)', () => {
		const silver = (year: number) => amount(run(1, 'X-XDH', year, 'XAG', year, 'cti')) * 31.1034768;
		near(silver(700), 2.97 * 0.94, 1e-5);
		near(silver(740), 2.97, 1e-5);
		expect(run(1, 'X-XDH', 740, 'XAG', 740, 'cti')).toMatchObject({ tier: 'D' });
	});

	it('weighs the Mughal rupee by its silver, 1540–1835, and links it to the Company’s rupee (R-042)', () => {
		const grams = (year: number) => amount(run(1, 'X-INM', year, 'XAG', year, 'cti')) * OZ;
		// 178 grains (11.54 g) at 98.8%, the average of ten assays of 1569–1661.
		near(grams(1600), 11.54 * 0.988, 1e-3);
		expect(run(1, 'X-INM', 1600, 'XAG', 1600, 'cti')).toMatchObject({ tier: 'C' });
		// Sher Shah's, before any assay: the same, rated lower.
		near(grams(1545), 11.54 * 0.988, 1e-3);
		expect(run(1, 'X-INM', 1545, 'XAG', 1545, 'cti')).toMatchObject({ tier: 'D' });
		// Prinsep's assays of the emperors' rupees: Aurangzeb's 175.5 grains pure, Muhammad Shah's
		// 170.0, Ahmad Shah's 172.8 (D); then interpolated to Bombay's 1800 rupee (E).
		const G = 0.06479891;
		near(grams(1700), 175.5 * G, 1e-5);
		near(grams(1730), 170 * G, 1e-5);
		expect(run(1, 'X-INM', 1730, 'XAG', 1730, 'cti')).toMatchObject({ tier: 'C' });
		near(grams(1750), 172.8 * G, 1e-5);
		expect(run(1, 'X-INM', 1750, 'XAG', 1750, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-INM', 1780, 'XAG', 1780, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(grams(1780)).toBeLessThan(172.8 * G);
		expect(grams(1780)).toBeGreaterThan(164.74 * G);
		// The Company's rupees from 1800 (Thurston): Bombay's 164.74 grains pure, then Madras's 166½ too.
		near(grams(1805), 164.74 * 0.06479891, 1e-6);
		near(grams(1820), ((164.74 + 166.5) / 2) * 0.06479891, 1e-6);
		expect(run(1, 'X-INM', 1820, 'XAG', 1820, 'cti')).toMatchObject({ tier: 'C' });
		const l = history.lineage.find((x) => x.from === 'X-INM' && x.to === 'INR')!;
		expect(l).toMatchObject({ date: '1835-09-01', informational: true });
	});

	it('weighs the Thai baht by its silver to 1902, and joins it to THB (R-024)', () => {
		const grams = (year: number) => amount(run(1, 'X-THS', year, 'XAG', year, 'cti')) * OZ;
		near(grams(1860), 15.16, 1e-5);
		near(grams(1890), 15, 1e-5);
		expect(run(1, 'X-THS', 1890, 'XAG', 1890, 'cti')).toMatchObject({ tier: 'C' });
		// Nothing just before 1782: Crawfurd's assay (1822) is held back to Bangkok's founding only.
		expect(run(1, 'X-THS', 1781, 'XAG', 1781, 'cti').ok).toBe(false);
		expect(history.lineage.find((x) => x.from === 'X-THS' && x.to === 'THB')).toMatchObject({
			date: '1902-11-27',
			ratio: 1
		});
	});

	it('weighs the Hamburg mark banco by the bank’s silver, and joins it to the gold mark at 1½ (R-024)', () => {
		const grams = (year: number) => amount(run(1, 'X-DEH', year, 'XAG', year, 'cti')) * OZ;
		// From 1770: a Cologne mark of 233.856 g bought at 27⅝ marks banco, sold at 27¾.
		near(grams(1800), (233.856 / 27.625 + 233.856 / 27.75) / 2, 1e-6);
		expect(run(1, 'X-DEH', 1800, 'XAG', 1800, 'cti')).toMatchObject({ tier: 'B' });
		// Before: a third of the 25.4 g rijksdaalder.
		near(grams(1700), 25.4 / 3, 1e-6);
		expect(run(1, 'X-DEH', 1700, 'XAG', 1700, 'cti')).toMatchObject({ tier: 'C' });
		const l = history.lineage.find((x) => x.from === 'X-DEH' && x.to === 'X-DEG')!;
		expect(l).toMatchObject({ date: '1875' });
		near(l.ratio, 2 / 3, 1e-9);
		expect(history.lineage.find((x) => x.from === 'X-DET' && x.to === 'X-DEG')).toMatchObject({
			primary: true
		});
	});

	it('converts the pound Scots at 12 to sterling from 1603, by proclamations 1357–1598, 4 under James III (R-040)', () => {
		const scots = (year: number) => 1 / amount(run(1, 'X-GBS', year, 'GBP', year, 'cti'));
		// Before 1355 the Scottish sterlings equalled England's (Cochran-Patrick, pp. lv, xc).
		near(scots(1250), 1, 1e-6);
		expect(run(1, 'X-GBS', 1250, 'GBP', 1250, 'cti')).toMatchObject({ tier: 'C' });
		near(scots(1603), 12, 1e-4);
		near(scots(1707), 12, 1e-4);
		// Cochran-Patrick: the angel (10s sterling) at 40s in 1561, £4 8s in 1591, £5 3s 4d and £5 5s
		// in 1598; the pound sterling at £7 6s 8d about 1582 (C).
		near(scots(1561), 4, 1e-4);
		near(scots(1582), 22 / 3, 1e-4);
		near(scots(1591), 8.8, 1e-4);
		near(scots(1598), (31 / 3 + 10.5) / 2, 1e-4);
		expect(run(1, 'X-GBS', 1591, 'GBP', 1591, 'cti')).toMatchObject({ tier: 'C' });
		near(scots(1470), 4, 1e-4);
		// The angel (6s 8d sterling, 7s 6d from 1526, 10s from 1550) at 23s Scots in 1475, 28s in 1521,
		// 30s in 1524, 28s about 1539 and 36s in 1555 (Cochran-Patrick, R-040, 2026-12-24).
		for (const [year, rate, tier] of [
			[1475, 3.45, 'D'],
			[1476, 4, 'D'],
			[1521, 4.2, 'C'],
			[1524, 4.5, 'C'],
			[1539, 28 / 7.5, 'D'],
			[1555, 3.6, 'C']
		] as const) {
			near(scots(year), rate, 1e-4);
			expect(run(1, 'X-GBS', year, 'GBP', year, 'cti')).toMatchObject({ tier });
		}
		expect(run(1, 'X-GBS', 1650, 'GBP', 1650, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'X-GBS', 1470, 'GBP', 1470, 'cti')).toMatchObject({ tier: 'D' });
		// Between the points, interpolated (E): 1586 lies between 1582's 7.33 and 1591's 8.8.
		expect(run(1, 'X-GBS', 1586, 'GBP', 1586, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(scots(1586)).toBeGreaterThan(22 / 3);
		expect(scots(1586)).toBeLessThan(8.8);
		// Before James III, from the acts and English proclamations: par 1357–66, 4/3 in 1373–92,
		// 2 in 1398–1423 and 1451, about 3.3 in 1456 (R-040).
		near(scots(1360), 1, 1e-4);
		near(scots(1380), 4 / 3, 1e-4);
		near(scots(1400), 2, 1e-4);
		near(scots(1451), 2, 1e-4);
		near(scots(1456), 3.3, 1e-4);
		expect(run(1, 'X-GBS', 1400, 'GBP', 1400, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-GBS', 1456, 'GBP', 1456, 'cti')).toMatchObject({ tier: 'D' });
		// 1350 is now at par too, from Cochran-Patrick's introduction (before 1355).
		near(scots(1350), 1, 1e-4);
		// A pound Scots of 1720 is 1s 8d sterling, through the Union's link.
		near(amount(run(12, 'X-GBS', 1720, 'GBP', 1720, 'cti')), 1, 1e-4);
		// The pound's own line is still the penny's (the primary link).
		near(amount(run(1, 'GBP', 1100, 'X-XEP', 1100, 'cti')), 240, 1e-4);
	});

	it('converts the Irish pound of 1701–1825 at Clio Infra’s Dublin exchange on London, and links it in 1826 (R-072)', () => {
		// Near the legal par of 13 to 12 until 1797, then up to 1.152 while notes were inconvertible.
		for (const [year, perPound] of [
			[1701, 1.14877],
			[1760, 1.08213],
			[1804, 1.15207],
			[1825, 1.09493]
		] as const) {
			const r = run(perPound, 'X-IEO', year, 'GBP', year, 'cti');
			near(amount(r), 1, 1e-3);
			expect(r).toMatchObject({ tier: 'C' });
		}
		// Across time, through Britain's prices (a stand-in) and the 1826 link.
		expect(run(100, 'X-IEO', 1800, 'GBP', 1900, 'itc').ok).toBe(true);
		const l = history.lineage.find((x) => x.from === 'X-IEO' && x.to === 'GBP')!;
		expect(l.ratio).toBeCloseTo(13 / 12);
		expect(l.date).toBe('1826');
	});

	it('converts the Irish pound of 1460–1700 at what English coins passed for, then at the exchange (R-072)', () => {
		for (const [year, perPound, tier] of [
			[1460, 1.25, 'C'],
			[1475, 1.25, 'C'],
			[1487, 1.5, 'C'],
			[1561, 4 / 3, 'C'],
			[1580, 4 / 3, 'D'],
			[1622, 4 / 3, 'C'],
			[1639, 1, 'C'],
			[1671, 1.14995, 'C'],
			[1689, 13 / 12, 'C'],
			[1695, 14 / 12, 'D'],
			[1700, 1.20934, 'C']
		] as const) {
			const r = run(perPound, 'X-IEO', year, 'GBP', year, 'cti');
			near(amount(r), 1, 1e-3);
			expect(r).toMatchObject({ tier });
		}
		// The light and base coins between: 1467–70, Henry VIII's to Mary's, 1601–03 (R-200).
		for (const y of [1468, 1550, 1602]) expect(run(1, 'X-IEO', y, 'GBP', y, 'cti').ok).toBe(true);
		// Simon's general statements between the dated rates (R-174).
		for (const [y, perPound, tier] of [
			[1465, 1.25, 'D'],
			[1472, 1.25, 'E'],
			[1480, 1.5, 'D'],
			[1500, 1.5, 'D'],
			[1530, 4 / 3, 'E']
		] as const) {
			const r = run(perPound, 'X-IEO', y, 'GBP', y, 'cti');
			near(amount(r), 1, 1e-5);
			expect(r).toMatchObject({ tier });
		}
		expect(run(1, 'X-IEO', 1650, 'GBP', 1650, 'cti')).toMatchObject({ tier: 'E' });
	});

	it('converts the mon at Edo’s market rate to the ryō, 1733 and 1736–1867, not through its 1871 link', () => {
		const l = history.lineage.find((x) => x.from === 'X-JPC' && x.to === 'JPY')!;
		expect(l).toMatchObject({ ratio: 10_000, date: '1871-06-27', informational: true });
		// Shimbo 1976, Table 1, column E: mon to the ryō in Edo (C).
		for (const [year, mon] of [
			[1733, 5020],
			[1736, 2840],
			[1759, 4400],
			[1761, 4143],
			[1805, 6710],
			[1867, 8298]
		] as const) {
			const r = run(mon, 'X-JPC', year, 'X-JPR', year, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r).toMatchObject({ tier: 'C' });
		}
		// Column C, Osaka's, where Edo has none (D).
		for (const [year, mon] of [
			[1851, 6577],
			[1856, 6715],
			[1865, 6502],
			[1866, 8167]
		] as const) {
			const r = run(mon, 'X-JPC', year, 'X-JPR', year, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r).toMatchObject({ tier: 'D' });
		}
		expect(history.fx['X-JPC']!.anchors).toHaveLength(298);
	});

	it('takes the mon at Edo’s rate from 1694 and by Osaka’s silver prices from 1626 (R-038)', () => {
		// Coin Walk's year table, the middle of lowest and highest: C from 1719, where it joins Shimbo's.
		for (const [year, mon, tier] of [
			[1694, 4800, 'D'],
			[1700, 3710, 'D'],
			[1719, 4999, 'C'],
			[1732, 5222.5, 'C'],
			[1734, 5060, 'C'],
			[1735, 4687.5, 'C']
		] as const) {
			const r = run(mon, 'X-JPC', year, 'X-JPR', year, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r).toMatchObject({ tier });
		}
		// 1714–18 are quoted in the light ryō of 1710: 2.5 monme at 84.3%, against 4.76 at 86.8%.
		const light = (2.5 * 84.3) / (4.76 * 86.8);
		for (const [year, mon] of [
			[1710, 2000],
			[1714, 3060],
			[1717, 2817],
			[1718, 2658.5]
		] as const) {
			const r = run(mon, 'X-JPC', year, 'X-JPR', year, 'cti');
			near(amount(r), year < 1714 ? 1 : light, 1e-4);
			expect(r).toMatchObject({ tier: 'D' });
		}
		// Silver monme to the ryō over monme to 1,000 mon; 60 where the ryō's price isn't recorded.
		for (const [year, mon] of [
			[1626, 3582],
			[1605, 5911],
			[1608, 5339],
			[1609, 3865],
			[1612, 3400],
			[1613, 3221],
			[1618, 4013],
			[1622, 3874.5],
			[1628, 3548.5],
			[1639, 3750],
			[1704, 3958],
			[1713, 3565],
			[1635, 2400],
			[1645, 5204],
			[1650, 3944],
			[1663, 3733],
			[1684, 4286],
			[1693, 4800]
		] as const) {
			const r = run(mon, 'X-JPC', year, 'X-JPR', year, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r).toMatchObject({ tier: 'D' });
		}
		// Years without a quotation are estimated from those beside them (R-200).
		for (const year of [1601, 1604, 1607, 1619, 1664, 1682, 1690, 1703, 1711, 1716])
			expect(run(1000, 'X-JPC', year, 'XAU', year, 'cti'), `${year}`).toMatchObject({
				ok: true,
				tier: 'E'
			});
	});

	it('values the mon before the koban by a weight of unparted gold (R-038)', () => {
		// 4.5 monme (4.4 from 1550) of 3.75 g at 88%, 82% from 1588: Kamiki's Table 4 (D to 1543, then E), and his
		// level of 3,000 in the years between (E).
		for (const [year, mon, monme, tier] of [
			[1336, 3000, 4.5, 'E'],
			[1400, 3000, 4.5, 'E'],
			[1432, 2750, 4.5, 'D'],
			[1452, 3000, 4.5, 'D'],
			[1500, 3000, 4.5, 'E'],
			[1537, 3130, 4.5, 'D'],
			[1543, 2580, 4.5, 'D'],
			[1569, 1400, 4.4, 'E'],
			[1572, 2000, 4.4, 'E'],
			[1593, 3450, 4.4, 'E'],
			[1598, 10_000, 4.4, 'E']
		] as const) {
			const r = run(mon, 'X-JPC', year, 'XAU', year, 'cti');
			near(amount(r) * OZ, monme * 3.75 * (year < 1588 ? 0.88 : 0.82), 1e-3);
			expect(r).toMatchObject({ tier });
		}
		// Estimated across the fall of the 1540s, and to the koban (R-200).
		for (const year of [1545, 1560, 1580, 1596, 1601])
			expect(run(1000, 'X-JPC', year, 'XAU', year, 'cti'), `${year}`).toMatchObject({
				ok: true,
				tier: 'E'
			});
	});

	it('takes the mon at Tokyo’s market rate in 1868–70, then at 10,000 to the yen, as a unit of account (R-038)', () => {
		// The middle of the highest and lowest of a few days' quotations (Table 373): D.
		for (const [year, mon] of [
			[1868, 10_200],
			[1869, 10_866],
			[1870, 10_494]
		] as const) {
			const r = run(mon, 'X-JPC', year, 'X-JPR', year, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r).toMatchObject({ tier: 'D' });
		}
		for (const year of [1871, 1880, 1891]) {
			const r = run(10_000, 'X-JPC', year, 'JPY', year, 'cti');
			near(amount(r), 1, 1e-5);
			expect(r).toMatchObject({ tier: 'C' });
		}
		// So it moves with the yen's prices, and reaches the present.
		near(
			amount(run(10_000, 'X-JPC', 1880, 'JPY', 2020, 'cti')),
			amount(run(1, 'JPY', 1880, 'JPY', 2020, 'itc')),
			1e-4
		);
		// Coins parted from the unit: a copper coin of 1 mon was 10, so a thousandth of a yen.
		const coins = byId.get('X-JPC')!.multiples!;
		const at = (name: string) => coins.find((c) => c.name === name)!.values.map((v) => v.value);
		expect(at('copper 1-mon coin')).toEqual([12, 10]);
		expect(at('brass 4-mon coin')).toEqual([24, 20]);
		expect(at('Bunkyū 4-mon coin')).toEqual([16, 15]);
		expect(at('Tenpō 100-mon coin')).toEqual([96, 80]);
	});

	it('takes Japan’s occupation pound for Oceania at par with the Australian pound, an estimate after 1942', () => {
		const r = run(1, 'X-XOP', 1942, 'X-AUP', 1942, 'cti');
		near(amount(r), 1, 1e-9);
		expect(r).toMatchObject({ tier: 'C' });
		near(amount(run(1, 'X-XOP', 1942, 'USD', 1942, 'cti')), 3.228, 1e-4);
		// Guam, Palau, Micronesia and the Northern Marianas used the yen, whatever Wikipedia says.
		expect(byId.get('X-XOP')!.issuers).toEqual(['PG', 'SB', 'KI', 'NR']);
		// No source says what the notes were worth later: the decreed par, at E (R-174).
		for (const year of [1943, 1944, 1945])
			expect(run(1, 'X-XOP', year, 'X-AUP', year, 'cti'), `${year}`).toMatchObject({ tier: 'E' });
		expect(history.lineage.find((x) => x.to === 'X-XOP')).toMatchObject({
			from: 'X-AUP',
			ratio: 1,
			tier: 'B',
			informational: true
		});
	});

	it('prices gold in paper pounds while sterling was inconvertible, 1797–1820 (R-066)', () => {
		const pounds = (year: number) => amount(run(1, 'XAU', year, 'GBP', year, 'cti'));
		// Standard gold (11/12 fine) in shillings an ounce: Tooke's 1797, Cannan's August 1813 peak.
		near(pounds(1797), (77.5 / 20) * (12 / 11), 1e-3);
		near(pounds(1813), (110 / 20) * (12 / 11), 1e-3);
		near(pounds(1820), (77.875 / 20) * (12 / 11), 1e-3);
		expect(run(1, 'XAU', 1797, 'GBP', 1797, 'cti')).toMatchObject({ tier: 'B' });
		expect(run(1, 'XAU', 1813, 'GBP', 1813, 'cti')).toMatchObject({ tier: 'D' });
		// Silver follows at the year's ratio, so gold against silver is Soetbeer's.
		near(amount(run(1, 'XAU', 1800, 'XAG', 1800, 'cti')), 15.68, 1e-3);
		near(amount(run(1, 'XAU', 1815, 'XAG', 1815, 'cti')), 15.26, 1e-3);
		for (let y = 1797; y <= 1820; y++)
			expect(run(1, 'X-JPR', y, 'X-JPM', y, 'cti').ok, `${y}`).toBe(true);
	});

	it('moves the monme through time by the Mitsui house’s prices (R-067, R-068)', () => {
		// Kyoto's goods only, without rice, before 1818: rated D.
		const kyoto = run(100, 'X-JPM', 1800, 'X-JPM', 1817, 'itc');
		near(amount(kyoto), 91.943, 1e-4);
		expect(kyoto).toMatchObject({ tier: 'D' });
		near(amount(run(100, 'X-JPM', 1741, 'X-JPM', 1762, 'itc')), 89.52, 1e-4);
		// From 1818 rice, Osaka and Edo join: C. Rice alone (Clio Infra's) rose to 231.2.
		const basket = run(100, 'X-JPM', 1820, 'X-JPM', 1850, 'itc');
		near(amount(basket), 159.287, 1e-4);
		expect(basket).toMatchObject({ tier: 'C' });
		// No prices for 1763–1790: nothing converts across the gap.
		expect(run(100, 'X-JPM', 1750, 'X-JPM', 1800, 'itc').ok).toBe(false);
		// The yen's own conversions are unchanged.
		near(amount(run(1, 'JPY', 1900, 'JPY', 2020, 'itc')), 3993.9, 1e-4); // Listed under Japan, so the browse dialog's country filter finds them.
		for (const id of ['X-JPR', 'X-JPM', 'X-JPC'])
			expect(catalog.currencies.find((c) => c.id === id)?.issuers).toEqual(['JP']);
	});

	it('weighs the Spanish dollar at each reform', () => {
		const grams = (year: number) => amount(run(1, 'X-XSD', year, 'XAG', year, 'cti')) * OZ;
		near(grams(1600), 25.561, 1e-4);
		near(grams(1750), 24.809, 1e-4);
		near(grams(1800), 24.443, 1e-4);
	});

	it('is worth about four shillings and sixpence in 1750, by their silver', () => {
		const pounds = amount(run(1, 'X-XSD', 1750, 'GBP', 1750, 'cti'));
		expect(Math.abs(pounds / (54 / 240) - 1)).toBeLessThan(0.02);
	});
});

describe('golden: gold against silver, 1344–1788 (M5)', () => {
	const ratio = (year: number) => amount(run(1, 'XAU', year, 'XAG', year, 'cti'));

	it('follows Florence’s yearly ratio, Soetbeer’s averages and his yearly figures', () => {
		near(ratio(1355), 11.34, 0.001); // Zanetti's 69 soldi (R-105)
		near(ratio(1412), 12.5, 0.01);
		near(ratio(1510), 10.75, 1e-4);
		near(ratio(1630), 14, 1e-4);
		near(ratio(1717), 15.13, 1e-4);
		near(ratio(1760), 14.14, 1e-4);
		expect(run(1, 'XAU', 1717, 'XAG', 1717, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'XAU', 1355, 'XAG', 1355, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('ships a ratio for 651–1146 since R-032 (Ashtor, Goitein), joined where it has none (E)', () => {
		expect(run(1, 'XAU', 1000, 'XAG', 1000, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('prices gold in pounds near Newton’s £3 17s 10½d an ounce of 22-carat gold (1717)', () => {
		near(
			amount(run(1, 'XAU', 1717, 'GBP', 1717, 'cti')),
			(3 + 17 / 20 + 10.5 / 240) * (12 / 11),
			0.01
		);
	});

	it('fills 1790, which the yearly rates leave empty, from the pound’s silver and Soetbeer', () => {
		near(amount(run(1, 'XAU', 1790, 'GBP', 1790, 'cti')), 4.2, 0.01);
		near(amount(run(1, 'GBP', 1790, 'X-XLT', 1790, 'cti')), 25, 0.02);
		// The metal method still values a pound of 1790 by gold, like 1789 and 1791.
		const metal = (y: number) => amount(run(1, 'GBP', y, 'USD', 2020, 'metal'));
		near(metal(1790), metal(1791), 0.02);
		// Gold in 1797–1820 is its paper price (R-066).
		near(amount(run(1, 'XAU', 1800, 'GBP', 1800, 'cti')), (85 / 20) * (12 / 11), 1e-3);
	});

	it('values the pound by gold from 1717, with a note saying why, and by silver before', () => {
		const metal = (y: number) => run(1, 'GBP', y, 'USD', 2020, 'metal');
		const hold = (y: number) => {
			const r = metal(y);
			return r.ok ? r.steps.find((s) => s.operation === 'hold') : undefined;
		};
		expect(hold(1716)).toMatchObject({ good: 'XAG' });
		expect(hold(1716)).not.toHaveProperty('note');
		expect(hold(1750)).toMatchObject({ good: 'XAU', note: expect.stringContaining('1717') });
		// No jump where the data changes from silver to gold (1788 to 1789).
		near(amount(metal(1788)), amount(metal(1789)), 0.05);
		// 1931 on: paper, so the comparison metal is the target's or gold, without the note.
		expect(hold(1950)).not.toHaveProperty('note');
	});

	it('values a ducat of 1500 at about 4s 4d, and one of 1750 at about 9s 2d', () => {
		near(amount(run(1, 'X-XVD', 1500, 'GBP', 1500, 'cti')), 52 / 240, 0.02);
		near(amount(run(1, 'X-XVD', 1750, 'GBP', 1750, 'cti')), 110 / 240, 0.02);
	});
});

describe('golden: old money for the map (R-166)', () => {
	it('has the Crimean akçe by the Ottoman one', () => {
		const at = (y: number) => run(1, 'X-OTA', y, 'X-UAC', y, 'cti');
		near(amount(at(1485)), 2, 1e-6);
		near(amount(at(1570)), 9.5, 1e-6);
		expect(at(1485)).toMatchObject({ tier: 'D' });
		expect(at(1545)).toMatchObject({ tier: 'E' });
		expect(at(1650)).toMatchObject({ tier: 'D' }); // the coins' own silver (R-200)
	});

	it.each([
		['X-XIS', -40, 'XAG', 9.6],
		['X-XWS', 200, 'XAG', 1.914],
		['X-XTT', 1400, 'XAG', 6.2],
		['X-XTT', 1410, 'XAG', 5.65],
		['X-XTT', 1450, 'XAG', 5.15],
		['X-XTT', 1500, 'XAG', 4.78],
		['X-XSH', 1508, 'XAG', 5.15],
		['X-XSH', 1590, 'XAG', 4.5],
		['X-XSH', 1690, 'XAG', 1.14],
		['X-XKH', 935, 'XAU', 2.4],
		['X-XYU', 15, 'XAG', 12.9],
		['X-XMD', 1294, 'XAG', 1.68],
		['X-XEK', 1066, 'XAU', 0.094979],
		['X-XBD', 1571, 'XAG', 287],
		['X-XSB', 1585, 'XAG', 16.3],
		['X-CNO', -212, 'XAU', 0.026584],
		['X-CNO', -195, 'XAU', 0.0245],
		['X-AFB', -210, 'XAG', 4.0325],
		['X-PKJ', 1040, 'XAG', 0.576],
		['X-PKJ', 1100, 'XAG', 0.096],
		['X-INU', 1050, 'XAU', 3.24583],
		['X-INU', 1250, 'XAU', 3.24583],
		['X-INU', 1300, 'XAU', 3.0875],
		['X-KRC', 1150, 'XAG', 6.4],
		['X-KRC', 1356, 'XAG', 5],
		['X-MMP', 700, 'XAG', 7.65],
		['X-XAL', -320, 'XAG', 4.31],
		['X-YER', 1300, 'XAG', 1.85],
		['X-JPK', 721, 'XAG', 0.373],
		['X-JPK', 722, 'XAG', 0.1865],
		['X-MMA', 1650, 'XAG', 9.4],
		['X-YES', -250, 'XAG', 4.7575],
		['X-YES', -100, 'XAG', 5.4835],
		['X-YEH', 110, 'XAG', 2.2],
		['X-XIG', -100, 'XAG', 2.45],
		['X-INZ', 650, 'XAG', 1.879168],
		['X-XKS', 1827, 'XAG', 31],
		['X-KGK', 1856, 'XAG', 18],
		['X-KGK', 1857, 'XAG', 18],
		['X-XYP', 1728, 'XAG', 0.355], // 105 pul to the tael, the market of 1760; the official 50 would give 0.75
		['X-XZD', 1723, 'XAG', 2.07], // 10 kopecks at 20.74 g a ruble; tier D
		['X-XDF', 1807, 'XAG', 6.06],
		['X-XBR', 135, 'XAG', 5.5],
		['X-XCO', 994, 'XAG', 1.97],
		['X-XNB', 55, 'XAG', 1.7],
		['X-XMK', -345, 'XAG', 14.2],
		['X-NVD', 1450, 'XAG', 0.73],
		['X-XGZ', 1513, 'XAU', 1.0536],
		['X-XGZ', 1569, 'XAU', 1.77],
		['X-XKB', 1322, 'XAG', 8],
		['X-XBA', 1260, 'XAG', 2125],
		['X-XHF', 1240, 'XAU', 4.78],
		['X-XHF', 1450, 'XAU', 4.75],
		['X-NOP', 1047, 'XAG', 0.81],
		['X-NOP', 1066, 'XAG', 0.27],
		['X-DEO', 1000, 'XAG', 1.375],
		['X-XMA', 850, 'XAG', 2.4]
	] as const)('has the metal in %s in %i', (id, year, metal, grams) => {
		const r = run(1, id, year, metal, year, 'cti');
		// These rest on a price that has to be guessed at or was paid elsewhere, or on a fineness that does
		const guessed =
			[
				'X-XKS',
				'X-XBR',
				'X-XSB',
				'X-PKJ',
				'X-INU',
				'X-INZ',
				'X-YEH',
				'X-YER',
				'X-JPK',
				'X-XEK'
			].includes(id) ||
			(id === 'X-KRC' && year < 1331);
		// Devagiri's coins of the 13th century were assayed (Pheru)
		const tier = guessed && !(id === 'X-INU' && year === 1250) ? 'E' : 'D';
		expect(r).toMatchObject({ ok: true, tier });
		near(amount(r) * 31.1034768, grams, 1e-4);
	});
	it('has England’s gold shilling at 0.72 g of gold, and 0.26 g after 655', () => {
		const gold = (year: number) => run(1, 'X-XEE', year, 'XAU', year, 'cti');
		expect(gold(640)).toMatchObject({ ok: true, tier: 'D' });
		near(amount(gold(640)) * 31.1034768, 0.715, 1e-4);
		expect(gold(670)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(gold(670)) * 31.1034768, 0.26, 1e-4);
	});
	it('has Japan’s coins at the price of rice at Nara, 729–772', () => {
		for (const [year, cash] of [
			[729, 20],
			[751, 50],
			[760, 45],
			[762, 60],
			[772, 65]
		] as const) {
			const r = run(1, 'X-XRI', year, 'X-JPK', year, 'cti');
			near(amount(r), (cash * 3 * 83.15) / 20, 1e-4);
			expect(r).toMatchObject({ ok: true, tier: 'D' });
		}
	});
	it('has an early penny at 1.12 g of silver about 700, and half that as its silver fell', () => {
		const silver = (year: number) => run(1, 'X-XSC', year, 'XAG', year, 'cti');
		expect(silver(700)).toMatchObject({ ok: true, tier: 'D' });
		near(amount(silver(700)) * 31.1034768, 1.116, 1e-4);
		expect(silver(730)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(silver(730)) * 31.1034768, 0.57375, 1e-4);
		expect(silver(780)).toMatchObject({ ok: true, tier: 'E' }); // carried on (R-200)
	});
	it('values Kashmir’s dinnāra by its copper coin, then at Abu’l-Fazl’s rate (R-175)', () => {
		const silver = (year: number) => run(100_000, 'X-INR', year, 'XAG', year, 'cti');
		for (const year of [855, 1100, 1343, 1344, 1586])
			expect(silver(year)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(silver(1100)) * 31.1034768, 235.868, 1e-4);
		near(amount(silver(1450)) * 31.1034768, 285.038, 1e-4);
		// His 25 rupees to the lakh
		near(amount(run(100_000, 'X-INR', 1586, 'X-INM', 1586, 'cti')), 25, 0.05);
		expect(silver(854).ok).toBe(false);
	});
	it('values Malacca’s block of tin at half a mace of silver (R-175)', () => {
		const silver = (year: number) => run(100, 'X-MYT', year, 'XAG', year, 'cti');
		for (const year of [1402, 1455]) expect(silver(year)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(silver(1420)) * 31.1034768, 186.5, 1e-4);
		expect(silver(1401).ok).toBe(false);
	});
	it('values Assyria’s mina of copper at about a shekel of silver (R-175)', () => {
		const silver = (year: number) => run(28, 'X-XAS', year, 'XAG', year, 'cti');
		for (const year of [-802, -724, -608])
			expect(silver(year)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(silver(-724)) * 31.1034768, 233.33, 1e-4);
		expect(silver(-803).ok).toBe(false);
	});
	it('values the eastern Karakhanids’ dirham only while Balasaghun’s silvered coin is dated (R-175)', () => {
		const gold = (year: number) => run(47, 'X-XEK', year, 'XAU', year, 'cti');
		for (const year of [1062, 1068]) expect(gold(year)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(gold(1066)) * 31.1034768, 4.464, 1e-4);
		for (const year of [1061, 1069, 1096, 1135]) expect(gold(year).ok).toBe(false);
	});
	it('converts nothing to or from the Western Zhou’s cowries, whose worth isn’t known (R-178)', () => {
		for (const method of ['itc', 'cti', 'metal', 'wheat'] as const) {
			const failure = { ok: false, reason: 'no-value', currency: 'X-CNS' };
			expect(run(80, 'X-CNS', -919, 'USD', 2020, method)).toMatchObject(failure);
			expect(run(80, 'USD', 2020, 'X-CNS', -919, method)).toMatchObject(failure);
		}
		expect(run(80, 'X-CNS', -919, 'X-CNS', -919, 'itc')).toMatchObject({ ok: true, factor: 1 });
		// And the seven of R-175
		for (const [id, year] of [
			['X-CNV', -300],
			['X-CND', -300],
			['X-CNI', 1070],
			['X-XAN', -1100],
			['X-XAB', -800],
			['X-GBY', 840],
			['X-YED', 100]
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti')).toMatchObject({
				ok: false,
				reason: 'no-value',
				currency: id
			});
	});

	it('has Japan’s coin at 2 kg of rice in 711, and 1/150 of that by about 850', () => {
		const coins = (year: number) => run(1, 'X-XRI', year, 'X-JPK', year, 'cti');
		near(amount(coins(711)), 41.575, 1e-4);
		near(amount(coins(850)), 6236.25, 1e-4);
		expect(coins(711)).toMatchObject({ ok: true, tier: 'E' });
		expect(coins(780)).toMatchObject({ ok: true, tier: 'E' }); // between 772 and 845 (R-200)
	});
	it('has 5,200 of Siam’s cowries to the tical in 1690', () => {
		const r = run(1, 'X-THS', 1690, 'X-THC', 1690, 'cti');
		near(amount(r), 5200, 1e-4);
		expect(r).toMatchObject({ ok: true, tier: 'D' });
	});
	it('has the tical at 0.6 of a real of eight and 5,200 cowries in 1638 (R-196)', () => {
		const at = (id: string, hub: string, y = 1638) => run(1, id, y, hub, y, 'cti');
		near(amount(at('X-THS', 'X-XSD')), 0.6, 1e-4);
		near(amount(at('X-THS', 'X-THC')), 5200, 1e-4);
		near(amount(at('X-THS', 'XAG')) * 31.1034768, 0.6 * 25.561, 1e-3);
		near(amount(at('X-THC', 'XAG')) * 5200 * 31.1034768, 0.6 * 25.561, 1e-3);
		for (const [id, hub] of [
			['X-THS', 'X-XSD'],
			['X-THS', 'XAG'],
			['X-THC', 'XAG']
		] as const)
			expect(at(id, hub)).toMatchObject({ tier: 'C' });
		for (const y of [1637, 1639, 1660]) expect(at('X-THS', 'XAG', y).ok).toBe(false);
	});
	it('weighs the tical of 1688–1690 by half a French ounce of crown silver, for the cowrie (R-196)', () => {
		const grams = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * 31.1034768;
		near(grams('X-THS', 1690), 14.022, 1e-4);
		near(grams('X-THS', 1688), 14.022, 1e-4);
		near(grams('X-THC', 1690) * 5200, 14.022, 1e-4);
		expect(run(1, 'X-THS', 1690, 'XAG', 1690, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-THC', 1690, 'XAG', 1690, 'cti')).toMatchObject({ tier: 'D' });
		// Never joined to Crawfurd's assay, held from 1782
		for (const y of [1687, 1691, 1735, 1781])
			expect(run(1, 'X-THS', y, 'XAG', y, 'cti').ok).toBe(false);
	});
	it('has 6¼ of Wadai’s cotton strips to the thaler in 1873', () => {
		const r = run(1, 'X-ATT', 1873, 'X-TDT', 1873, 'cti');
		near(amount(r), 6.25, 1e-4);
		expect(r).toMatchObject({ ok: true, tier: 'D' });
	});
	it('has 40 of Bornu’s cotton strips to the Spanish dollar in 1823–24 (R-174)', () => {
		for (const y of [1823, 1824]) {
			const r = run(1, 'X-XSD', y, 'X-NGK', y, 'cti');
			near(amount(r), 40, 1e-4);
			expect(r).toMatchObject({ ok: true, tier: 'D' });
		}
		expect(run(1, 'X-XSD', 1835, 'X-NGK', 1835, 'cti').ok).toBe(false);
	});
	it('has 270 of Bornu’s cotton strips to the thaler in 1851', () => {
		const r = run(1, 'X-ATT', 1851, 'X-NGK', 1851, 'cti');
		near(amount(r), 270, 1e-4);
		expect(r).toMatchObject({ ok: true, tier: 'D' });
	});
	it('has 7,200 nummi to the solidus', () => {
		const r = run(1, 'X-XRS', 450, 'X-XRN', 450, 'cti');
		near(amount(r), 7200, 1e-5);
		expect(r).toMatchObject({ ok: true, tier: 'D' });
	});
	it('has no value for years far from a weight, and an estimate near one (R-200)', () => {
		for (const [id, year] of [
			['X-INC', 900],
			['X-XIS', 10],
			['X-INW', 1320],
			['X-INW', 1430],
			['X-INW', 1580],
			['X-XGZ', 1540],
			['X-XYP', 1640],
			['X-XHF', 1570],
			['X-XSH', 1660],
			['X-XCO', 920],
			['X-XMK', -380],
			['X-XHF', 1300]
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti'), `${id} ${year}`).toMatchObject({
				ok: true,
				tier: 'E'
			});
		for (const [id, year] of [
			['X-XGZ', 1650],
			['X-XYU', -50],
			['X-XMA', 1100]
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti').ok).toBe(false);
	});
});

describe('golden: rice and silk (R-166)', () => {
	it('prices silk in the coins of the Tang, only in the years with a price', () => {
		for (const [year, coins] of [
			[317, 3000],
			[330, 4000],
			[421, 1500],
			[440, 900],
			[467, 1000],
			[484, 300],
			[495, 200],
			[529, 300],
			[692, 320],
			[725, 210],
			[773, 4000],
			[838, 667],
			[970, 950],
			[1000, 1000],
			[1016, 800],
			[1078, 1450],
			[1101, 1450],
			[1128, 2000],
			[1135, 5405],
			[1145, 7360]
		] as const)
			near(amount(run(1, 'X-XSK', year, 'X-CNW', year, 'cti')), coins, 1e-5);
		expect(run(1, 'X-XSK', 760, 'X-CNW', 760, 'cti')).toMatchObject({ ok: true, tier: 'E' }); // between two prices (R-200)
	});
	it('prices rice by the hectolitre from 1960', () => {
		// 497 dollars a tonne on average in 2020, and 83.15 kg a hectolitre: about 41 dollars.
		const r = run(1, 'X-XRI', 2020, 'USD', 2020, 'cti');
		expect(r).toMatchObject({ ok: true, tier: 'B' });
		near(amount(r), 41.3, 0.02);
	});
});

describe('golden: in sheep, cattle and horses (R-166)', () => {
	const OUNCE = 31.1034768;
	it('has the US averages of the yearbook’s page', () => {
		for (const [id, year, dollars] of [
			['X-XOV', 1867, 2.4],
			['X-XOV', 1882, 2.35],
			['X-XOV', 1932, 3.44],
			['X-XOV', 1970, 24.7],
			['X-XOV', 2005, 130],
			['X-XOV', 2025, 250],
			['X-XCT', 1867, 19.13],
			['X-XCT', 1932, 26.39],
			['X-XCT', 1946, 76.2],
			['X-XCT', 1970, 180],
			['X-XCT', 1985, 402],
			['X-XCT', 2016, 1410],
			['X-XCT', 2025, 1847]
		] as const)
			near(amount(run(1, id, year, 'USD', year, 'cti')), dollars, 1e-4);
	});
	it('links two old moneys, no better than D', () => {
		// 55 dirhams bought a horse near Azov about 1333, and one cost 7.7 taels, 287 g, in 1571.
		const r = run(55, 'X-XGH', 1333, 'XAG', 1571, 'horses');
		expect(r).toMatchObject({ ok: true, tier: 'D' });
		near(amount(r), 287 / OUNCE, 1e-3);
		// A drachma bought a sheep in Solon's laws; 250 dollars did in 2025.
		near(amount(run(4.31 / OUNCE, 'XAG', -593, 'USD', 2025, 'sheep')), 250, 1e-3);
		// 20 pence bought one in England in the 1330s.
		near(amount(run(20 / 240, 'GBP', 1335, 'USD', 2025, 'sheep')), 250, 1e-3);
	});
	it('has a sheep at 250 coins on the Han frontier, sixteen to a horse (E)', () => {
		expect(run(250, 'X-CNW', -40, 'X-XOV', -40, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		near(amount(run(4000, 'X-CNW', -40, 'X-XOV', -40, 'cti')), 16, 1e-3);
		near(amount(run(250, 'X-CNW', -40, 'USD', 2025, 'sheep')), 250, 1e-3);
		// No price among the Xianbei or the Türks: drawn on the map, without a value
		expect(run(1, 'X-XOV', 150, 'X-CNW', 150, 'cti').ok).toBe(false);
	});
	it('reads each money’s own price where two places have one', () => {
		// Russia's of 1882, beside America's; Delhi's, beside England's; the Balkans' of 1555, likewise
		near(amount(run(35, 'X-RUE', 1882, 'USD', 2025, 'sheep')), 2500, 1e-3);
		near(amount(run(23.5, 'USD', 1882, 'USD', 2025, 'sheep')), 2500, 1e-3);
		near(amount(run(2.2, 'X-INT', 1310, 'USD', 2025, 'sheep')), 2500, 1e-3);
		near(amount(run(25, 'X-OTA', 1555, 'USD', 2025, 'sheep')), 250, 1e-3);
		near(amount(run(7.35, 'X-INT', 1310, 'X-RUE', 1882, 'cattle')), 49 * 2.1, 1e-3);
	});
	it('invents nothing between its prices, and gives no horse a price of today', () => {
		expect(run(1, 'USD', 1900, 'USD', 1990, 'sheep').ok).toBe(false);
		expect(run(1, 'X-XGH', 1320, 'XAG', 1571, 'horses').ok).toBe(false);
		expect(run(1, 'X-XGH', 1333, 'USD', 2025, 'horses').ok).toBe(false);
	});
});

describe('golden: barley in Babylon (M5)', () => {
	it('prices a year at the median of its months, from van der Spek’s file', () => {
		// 203 BCE (−202): 3.72 and 3.75 g of silver a hectolitre; 572 BCE (−571): 10.62 g.
		near(amount(run(1, 'X-XBS', -202, 'X-XBL', -202, 'cti')), 8.4 / 3.735, 1e-4);
		near(amount(run(1, 'X-XBS', -571, 'X-XBL', -571, 'cti')), 8.4 / 10.62, 1e-4);
	});

	it('rates the diaries’ years B and estimates the years between them, E', () => {
		const OZ = 31.1034768;
		const barley = (year: number) => run(OZ, 'XAG', year, 'X-XBL', year, 'cti');
		expect(barley(-202)).toMatchObject({ ok: true, tier: 'B' });
		expect(barley(-571)).toMatchObject({ ok: true, tier: 'C' });
		expect(barley(-200)).toMatchObject({ ok: true, tier: 'E' });
		// Before 1595 BCE, the Ur III norm: 300 litres a shekel of 8.33 g, E (D under Ur III).
		expect(barley(-1700)).toMatchObject({ ok: true, tier: 'E' });
		near(amount(barley(-1700)), (OZ * OZ * 3) / 8.33, 1e-4); // OZ troy ounces of silver
		expect(barley(-2050)).toMatchObject({ ok: true, tier: 'D' });
		expect(barley(-2600).ok).toBe(false);
	});

	it('has Samsu-iluna’s cheap years and 733 BCE at their own prices, not the norm’s (D, R-051)', () => {
		const grams = (year: number) => 31.1034768 / amount(run(1, 'XAG', year, 'X-XBL', year, 'cti'));
		// Farber (2021): a median of 0.465 shekels a gur of 300 litres in 1749–1739 BCE, 0.42 in 1729–1727.
		near(grams(-1743), (0.465 * 8.33) / 3, 1e-4);
		near(grams(-1727), (0.42 * 8.33) / 3, 1e-4);
		// 1735–1730 BCE, dear years on one tablet, keep the norm.
		near(grams(-1732), 8.33 / 3, 1e-4);
		// Kleber (2016), p. 58: 108 litres a shekel.
		near(grams(-732), 8.33 / 1.08, 1e-4);
		for (const y of [-1743, -1727, -732])
			expect(run(1, 'XAG', y, 'X-XBL', y, 'cti')).toMatchObject({ ok: true, tier: 'D' });
	});

	it('goes to today in barley, from the shekel and the drachma', () => {
		const r = run(1, 'X-XBS', -202, 'USD', 2019, 'barley');
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'X-XAR', -202, 'USD', 2019, 'barley').ok).toBe(true);
		// Barley has no price in Rome's years.
		expect(run(1, 'X-XRD', 50, 'USD', 2019, 'barley').ok).toBe(false);
	});
});

describe('golden: silver 1912–1959 and gold:silver before 1837 (M5)', () => {
	it('prices silver at the Mint’s New York averages, 1912–1959', () => {
		// Annual Report of the Director of the Mint, 1950, p. 72 (1912–1949); 1961, p. 37.
		for (const [year, price] of [
			[1912, 0.62006],
			[1932, 0.28204],
			[1945, 0.51928],
			[1959, 0.91293]
		] as const) {
			const r = run(1, 'XAG', year, 'USD', year, 'cti');
			near(amount(r), price, 1e-4);
			expect(r.ok && r.tier).toBe('B');
		}
	});

	it('works silver out from the pound’s gold and the year’s ratio, rated C', () => {
		// 1830: Soetbeer's 15.82 ounces of silver to one of gold.
		const ratio = amount(run(1, 'XAU', 1830, 'XAG', 1830, 'cti'));
		near(ratio, 15.82, 1e-4);
		const r = run(1, 'XAG', 1830, 'USD', 1830, 'cti');
		expect(r.ok && r.tier).toBe('C');
		// While sterling was paper (1797–1820), from gold's paper price (R-066); none before the
		// pound's dollar rate (1789).
		near(amount(run(1, 'XAU', 1810, 'XAG', 1810, 'cti')), 15.77, 1e-4);
		expect(history.fx.XAG!.values[1780 - history.fx.XAG!.start] ?? null).toBeNull();
	});
});

describe('golden: the pound sterling by silver, 1209–1788 (M5)', () => {
	const OZ = 31.1034768;
	const grams = (year: number) => amount(run(1, 'GBP', year, 'XAG', year, 'cti')) * OZ;

	it('holds 240 sterling pennies of silver, then the debasements', () => {
		// 240 × 1.349 g (Henry II's penny, Wikipedia); 111.36 g from 1601 (Wikipedia).
		near(grams(1300), 319.64, 1e-3);
		near(grams(1250), 324.14, 1e-3);
		near(grams(1551), 25.92, 1e-3); // the Great Debasement's lowest
		near(grams(1700), 111.36, 1e-3);
		expect(run(1, 'GBP', 1250, 'XAG', 1250, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 1300, 'XAG', 1300, 'cti')).toMatchObject({ ok: true, tier: 'B' });
	});

	it('converts a medieval pound by weight of silver to today', () => {
		const r = run(1, 'GBP', 1300, 'USD', 2020, 'metal');
		const ounce2020 = amount(run(1, 'XAG', 2020, 'USD', 2020, 'cti'));
		near(amount(r), (319.64 / OZ) * ounce2020, 1e-3);
	});

	it('starts with its data in 1209, and is 240 pennies before', () => {
		near(
			amount(run(1, 'GBP', 1208, 'XAG', 1208, 'cti')),
			240 * amount(run(1, 'X-XEP', 1208, 'XAG', 1208, 'cti')),
			1e-6
		);
	});
});

describe('golden: wheat in medieval England (M5)', () => {
	const HL_PER_OZ = (year: number) => amount(run(1, 'XAG', year, 'X-XWT', year, 'cti'));

	it('prices wheat every harvest year 1260–1500 from Rogers', () => {
		// 1260: 57 pence a quarter (Rogers via Allen–Unger), 27.3 g of silver a hectolitre.
		near(31.1034768 / HL_PER_OZ(1260), 27.3, 5e-3);
		expect(run(1, 'XAG', 1400, 'X-XWT', 1400, 'cti')).toMatchObject({ ok: true, tier: 'B' });
		// Between Egypt's last price (c. 700) and England's first, silver buys Byzantium's wheat
		// through the caliphate's and the Geniza's gold:silver (R-032).
		expect(run(1, 'XAG', 1000, 'X-XWT', 1000, 'cti').ok).toBe(true);
	});

	it('continues with Mitchell’s averages to 1914', () => {
		// 1750 itself is a cheap year; around it, about 32s. a quarter at 0.464 g a penny and
		// 2.82 hl a quarter is about 63 g a hectolitre, and Mitchell's 1745–1764 average is 66 g.
		near(31.1034768 / HL_PER_OZ(1750), 54.5, 5e-3);
		const mean = (a: number, b: number) =>
			Array.from({ length: b - a + 1 }, (_, i) => 31.1034768 / HL_PER_OZ(a + i)).reduce(
				(x, y) => x + y
			) /
			(b - a + 1);
		near(mean(1745, 1764), 66, 0.05);
		// 1914: 34s. 11d. a quarter, at 1914's silver (a penny about 1.15 g): about 165 g.
		near(31.1034768 / HL_PER_OZ(1914), 164.1, 5e-3);
	});

	it('buys and sells a medieval pound’s wheat', () => {
		const r = run(1, 'GBP', 1300, 'USD', 2020, 'wheat');
		expect(r.ok).toBe(true);
		// Rogers's 1261–1400 average of 70.75 d. a quarter puts a pound at about 3.4 quarters
		// (about 9.6 hl); any year's pound buys between 1 and 30 hl.
		const hl = amount(run(1, 'GBP', 1300, 'X-XWT', 1300, 'cti'));
		expect(hl).toBeGreaterThan(1);
		expect(hl).toBeLessThan(30);
	});
});

describe('golden: wheat before Rogers, 1236–1259, from Clark (M5)', () => {
	const G_PER_HL = (year: number) => 31.1034768 / amount(run(1, 'XAG', year, 'X-XWT', year, 'cti'));

	it('prices wheat from Clark’s series, his shillings as shillings, a year earlier, raised 7%', () => {
		// Clark's 1258 (his accounting year to Michaelmas 1258) is harvest year 1257: 0.8465 s. a
		// bushel, which Allen–Unger standardise as pence to 0.03244 g a litre; ×12 ×1.0706 ×100.
		near(G_PER_HL(1257), 0.0324444 * 12 * 1.0706 * 100, 5e-3);
		expect(run(1, 'XAG', 1257, 'X-XWT', 1257, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		// 1236 is Clark's first; 1237–1243 are joined to 1244 (E); 1259 (his 1260) meets Rogers.
		expect(run(1, 'XAG', 1236, 'X-XWT', 1236, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'XAG', 1240, 'X-XWT', 1240, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		near(G_PER_HL(1259), 0.0172835 * 12 * 1.0706 * 100, 5e-3);
		// Clark's 1236 (harvest 1235) and before come from his own file (no licence stated; cited as
		// facts): 0.37845 s. a bushel at Allen–Unger's 1.3506 g a penny, ×12 ×1.0706 ×100 / 35.239.
		expect(run(1, 'XAG', 1235, 'X-XWT', 1235, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		near(G_PER_HL(1235), ((0.3784544 * 1.3505869) / 35.239) * 12 * 1.0706 * 100, 5e-3);
		// 1207 is joined back to the Pipe Rolls' 1185 (E).
		expect(run(1, 'XAG', 1207, 'X-XWT', 1207, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('averages within a few per cent of Rogers’s first decade', () => {
		const mean = (years: number[]) =>
			Math.exp(years.reduce((a, y) => a + Math.log(G_PER_HL(y)), 0) / years.length);
		// 1244–1257 (Clark) against 1260–1269 (Rogers): wheat at 15–40 g of silver a hectolitre.
		const clark = mean([1244, 1245, 1246, 1247, 1248, 1250, 1251, 1252, 1253, 1254, 1256, 1257]);
		const rogers = mean([1260, 1261, 1262, 1263, 1264, 1265, 1266, 1267, 1268, 1269]);
		expect(clark).toBeGreaterThan(15);
		expect(clark).toBeLessThan(40);
		expect(clark / rogers).toBeGreaterThan(0.6);
		expect(clark / rogers).toBeLessThan(1.4);
	});

	it('buys and sells a pound of 1250 in wheat', () => {
		const r = run(1, 'GBP', 1250, 'USD', 2020, 'wheat');
		expect(r.ok).toBe(true);
		const hl = amount(run(1, 'GBP', 1250, 'X-XWT', 1250, 'cti'));
		expect(hl).toBeGreaterThan(5);
		expect(hl).toBeLessThan(30);
	});
});

describe('golden: wheat in Mesopotamia before 1595 BCE (R-088, R-090)', () => {
	const wheat = (year: number) => run(1, 'XAG', year, 'X-XWT', year, 'cti');
	const grams = (year: number) => 31.1034768 / amount(wheat(year));

	it('has one account’s price in 2032 BCE, 253.52 litres a shekel (E)', () => {
		near(grams(-2031), 833 / 253.52, 1e-4);
		expect(wheat(-2031)).toMatchObject({ ok: true, tier: 'E' });
	});

	it('takes 2100–2004 BCE from barley at twice it, as the accounts of the time count wheat (E)', () => {
		for (const y of [-2099, -2050, -2030, -2003]) near(grams(y), (2 * 8.33) / 3, 1e-4);
		const a = history.fx['X-XWT']!.anchors!.find((x) => x.year === -2051)!;
		// The range: 1.65 to 2.5 times barley's own, 240 to 360 litres a shekel. It holds the Nippur
		// list's 120 litres of wheat a shekel, which is 2.5 times the norm.
		near(31.1034768 / a.low!, (2.5 * 833) / 240, 1e-4);
		near(31.1034768 / a.high!, (1.65 * 833) / 360, 1e-4);
		near((2.5 * 833) / 300, 833 / 120, 1e-9);
	});

	it('takes the later years from barley, at 1.65 times it (E)', () => {
		near(grams(-2002), (1.65 * 8.33) / 3, 1e-4);
		near(grams(-1743), (1.65 * 0.465 * 8.33) / 3, 1e-4);
		near(grams(-1600), (1.65 * 8.33) / 3, 1e-4);
		near(grams(-732), (1.65 * 8.33) / 1.08, 1e-4);
		for (const y of [-2099, -1743, -1600, -732])
			expect(wheat(y)).toMatchObject({ ok: true, tier: 'E' });
		expect(wheat(-2100).ok).toBe(false);
	});
});

describe('golden: the notes’ figures', () => {
	it('are rounded: no long decimal tail reaches a shown note', () => {
		// Quotations aside; scales and fixed ratios are given to seven significant figures.
		const own = history.notes!.map((n) => n.replace(/“[^”]*”/g, ''));
		expect(own.filter((n) => /\d\.\d{9,}/.test(n))).toEqual([]);
	});
});

describe('golden: Harper’s solidus-era wheat, in gold (M5, R-088)', () => {
	it('undoes his 14.4:1 conversion from 375, so gold buys wheat to 698', () => {
		const anchors = history.fx['X-XWT']!.anchors!;
		expect(anchors.find((a) => a.year === 662)!.hub).toBe('XAU');
		expect(anchors.find((a) => a.year === 387)!.hub).toBe('XAU');
		expect(anchors.find((a) => a.year === 337)?.hub).toBeUndefined();
		// 625–649 has no price of his, and takes the period's normal range (D, R-090).
		expect(run(1, 'X-XRS', 637, 'X-XWT', 637, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		const r = anchors.find((a) => a.year === 662)!;
		// 12.4 g of silver a hectolitre at 14.4:1, in gold.
		near(31.1034768 / r.value, 12.4 / 14.4, 0.02);
		for (const y of [400, 500, 600]) {
			expect(run(1, 'X-XRS', y, 'X-XWT', y, 'cti').ok).toBe(true);
			expect(run(1, 'XAG', y, 'X-XWT', y, 'cti').ok).toBe(true);
		}
		// After 650 silver's price in gold is only joined, E…
		expect(run(1, 'X-XRS', 660, 'X-XWT', 660, 'cti').ok).toBe(true);
		// …until the caliphate's ratio (Ashtor, from 698): 651–697 joined to it, E.
		expect(run(1, 'XAG', 660, 'X-XWT', 660, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: wheat in England from the Pipe Rolls, 1177–1185 (M5, R-088)', () => {
	it('prices 1177 at the median of three purchases, 14.4 pence a seam (D)', () => {
		// £29 19s 1d for 500 seams; a seam of 8 Winchester bushels, 1.3506 g of silver a penny.
		const point = history.fx['X-XWT']!.anchors!.find((a) => a.year === 1177)!;
		const gPerHl = 31.1034768 / point.value;
		near(gPerHl, ((7189 / 500) * 1.3505869) / ((8 * 35.2391) / 100), 1e-2);
		expect(point.tier).toBe('D');
	});
});

describe('golden: wheat in Umayyad Egypt, from Ashtor (M5, R-088)', () => {
	// Ashtor (1976) p. 93: fractions of a dinar an irdabb, read as the papyri's 38.8-litre artaba
	// (the user's decision), with Ashtor's 109.6875 kg irdabb as the range's high end.
	it('buys 10 artabas, 3.88 hectolitres, with a dinar in 715 (D, by Bell’s artabas)', () => {
		const r = run(1, 'X-XUD', 715, 'X-XWT', 715, 'cti');
		near(amount(r), 10 * 0.388, 1e-3);
		expect(r.ok && r.tier).toBe('D');
		const anchors = history.fx['X-XWT']!.anchors!;
		expect(anchors.find((a) => a.year === 715)!.high).toBeUndefined();
		// The century's average keeps Ashtor's irdabb as its range's other end.
		const point = anchors.find((a) => a.year === 749.5)!;
		expect(point.high! / point.low!).toBeGreaterThan(3.5);
		expect(point.high! / point.low!).toBeLessThan(3.8);
	});

	it('buys 20 artabas in 699, as Bell gives the papyrus, with Ashtor’s 8 as the low end (E)', () => {
		const r = run(1, 'X-XUD', 699, 'X-XWT', 699, 'cti');
		near(amount(r), 20 * 0.388, 1e-3);
		expect(r.ok && r.tier).toBe('E');
		const point = history.fx['X-XWT']!.anchors!.find((a) => a.year === 699)!;
		near(point.value / point.low!, 20 / 8, 1e-3);
	});

	it('covers the rest of the eighth century at 1/10 dinar, and joins 675–698 to Harper in gold', () => {
		near(amount(run(1, 'X-XAD', 770, 'X-XWT', 770, 'cti')), 3.88, 0.1);
		expect(run(1, 'X-XAD', 799, 'X-XWT', 799, 'cti').ok).toBe(true);
		expect(run(1, 'X-XRS', 690, 'X-XWT', 690, 'cti').ok).toBe(true);
	});
});

describe('golden: wheat from Byzantium’s 1073 to England’s 1157 (R-198)', () => {
	const near1 = (id: string, y: number) => run(1, id, y, 'X-XWT', y, 'cti');

	it('takes the hyperpyron’s wheat from England, not from Crete in 1176 or Constantinople in 1170', () => {
		// The user's decision of 2027-01-02: both were four to eight times as dear as England's.
		const points = history.fx['X-XWT']!.anchors!.filter((a) => a.year > 1073 && a.year < 1300);
		expect(points.every((a) => a.hub === undefined || a.hub === 'XAG')).toBe(true);
		expect(near1('X-XBH', 1170)).toMatchObject({ ok: true, tier: 'E' });
		expect(amount(near1('X-XBH', 1170))).toBeGreaterThan((12 * 17.084) / 100);
	});

	it('carries Miletos’s 1073 on to 1074 in silver, and joins it to 1157 (E)', () => {
		// 12 modioi a nomisma, which is the same in silver the year after, at the ratio for 1074.
		near(amount(near1('XAG', 1074)), amount(near1('XAG', 1073)), 0.01);
		for (const y of [1074, 1100, 1156])
			expect(near1('XAG', y)).toMatchObject({ ok: true, tier: 'E' });
		near(
			amount(near1('XAG', 1115)),
			Math.sqrt(amount(near1('XAG', 1073)) * amount(near1('XAG', 1157))),
			0.02
		);
	});

	it('takes the median of each roll’s purchases, 1165–1176 (D)', () => {
		const pence = (y: number) => ((31.1034768 / amount(near1('XAG', y))) * 2.819129) / 1.350587;
		// 1165: 1,000 seams for £45 16s. 8d. in two counties, 849 for £35 7s. 6d., 509 for £19 1s. 8d.
		near(pence(1165), (11 + 8490 / 849) / 2, 2e-3);
		// 1174: ten purchases; the middle two are 60 and 54 seams.
		near(pence(1174), (1272 / 60 + 1728 / 54) / 2, 2e-3);
		near(pence(1176), 48, 2e-3);
		for (let y = 1165; y <= 1181; y++) expect(near1('XAG', y)).toMatchObject({ tier: 'D' });
	});

	it('leaves out Dyrrachion’s ceiling of 1227: England is the region, joined 1226–1230 (E)', () => {
		expect(history.fx['X-XWT']!.anchors!.some((a) => a.year === 1227)).toBe(false);
		expect(near1('XAG', 1228)).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: grain in New Kingdom Egypt, in deben (M5)', () => {
	it('values a khar of 76.88 litres at 2 deben of copper: 38.44 litres a deben (E)', () => {
		// Eyre (1999) p. 54 n. 114, from Janssen; the khar from Morfini (2019).
		const r = run(1, 'X-EGB', -1300, 'X-XWT', -1300, 'cti');
		near(amount(r), 0.7688 / 2, 1e-4);
		expect(r.ok && r.tier).toBe('E');
		// About 2.4 g of silver a hectolitre at 1:100, near Babylonia's barley, far below
		// Athens's 17 g: copper-standard grain was cheap in silver.
		const gPerHl = (amount(run(1, 'X-EGB', -1300, 'XAG', -1300, 'cti')) * 31.1034768) / amount(r);
		near(gPerHl, 0.91 / 0.3844, 1e-3);
		expect(run(1, 'X-EGB', -1300, 'USD', 2020, 'wheat').ok).toBe(true);
		// From this price in the deben's New Kingdom years only: in 1601 BCE wheat is Mesopotamia's.
		const before = history.fx['X-XWT']!.anchors!.filter((a) => Math.abs(-1600 - a.year) <= a.span);
		expect(before.map((a) => a.region)).toEqual(['Mesopotamia']);
	});
});

describe('golden: wheat in Athens, about 335 BCE, from Demosthenes (R-088)', () => {
	it('prices a drachma at 5 a medimnos of 51.84 litres, D, joined back to 404 BCE (E)', () => {
		const r = run(1, 'X-XAR', -334, 'X-XWT', -334, 'cti');
		near(amount(r), 0.5184 / 5, 1e-4);
		expect(r).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-XAR', -370, 'X-XWT', -370, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: dated wheat prices in Constantinople, 867–965 (R-088)', () => {
	it('gives 960 its 8 modioi a nomisma (D), and the usual 12 the year after (C)', () => {
		const r = run(1, 'X-XRS', 960, 'X-XWT', 960, 'cti');
		near(amount(r), (8 * 17.084) / 100, 1e-6);
		expect(r).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-XRS', 963, 'X-XWT', 963, 'cti')).toMatchObject({ tier: 'D' });
		// Miletos 1073 (D), on its own: the engine joins centre-ordered neighbours, and 963's is 108 years back.
		const miletos = run(1, 'X-XRS', 1073, 'X-XWT', 1073, 'cti');
		near(amount(miletos), (12 * 17.084) / 100, 1e-6);
		expect(miletos).toMatchObject({ tier: 'D' });
		// 1071–1072: the usual price carried on (E).
		expect(run(1, 'X-XRS', 1072, 'X-XWT', 1072, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		const usual = run(1, 'X-XRS', 1000, 'X-XWT', 1000, 'cti');
		near(amount(usual), (12 * 17.084) / 100, 1e-6);
		expect(usual).toMatchObject({ tier: 'C' });
	});
});

describe('golden: grain in Athens under Solon, from Plutarch (R-088)', () => {
	it('values a medimnos at a drachma, E, 614–574 BCE only', () => {
		// A drachma's weight of silver (4.31 g) for a medimnos of 51.84 litres.
		const r = run(1, 'XAG', -593, 'X-XWT', -593, 'cti');
		near(amount(r), (31.1034768 / 4.31) * 0.5184, 1e-4);
		expect(r).toMatchObject({ tier: 'E' });
		// 616 BCE: between Jursa's barley of 617 BCE (as wheat) and Solon's years, not joined.
		expect(run(1, 'XAG', -615, 'X-XWT', -615, 'cti').ok).toBe(false);
	});
});

describe('golden: wheat and emmer in Babylonia and Persia, standing alone (R-088)', () => {
	const hl = (shekels: number, litres: number) => 31.1034768 / ((shekels * 8.4) / (litres / 100));
	it('values wheat about 964 BCE at 3–4 shekels a kurru of 180 litres, D', () => {
		const r = run(1, 'XAG', -963, 'X-XWT', -963, 'cti');
		near(amount(r), hl(3.5, 180), 1e-4);
		expect(r).toMatchObject({ tier: 'D' });
	});
	it('prices emmer in 571 BCE at 138 qa for 2 shekels, E', () => {
		const r = run(1, 'XAG', -570, 'X-XWT', -570, 'cti');
		near(amount(r), hl(2, 138), 1e-4);
		expect(r).toMatchObject({ tier: 'E' });
	});
	it('values Persepolis tarmu, 509–494 BCE, at 0.4 shekel a BAR, E', () => {
		const r = run(1, 'XAG', -500, 'X-XWT', -500, 'cti');
		near(amount(r), hl(0.4, 10), 1e-4);
		expect(r).toMatchObject({ tier: 'E' });
	});
	it('keeps its own years: the stone of about 964 BCE beats the barley norm around it', () => {
		near(amount(run(1, 'XAG', -960, 'X-XWT', -960, 'cti')), hl(3.5, 180), 1e-4);
	});
});

describe('golden: Babylonian barley from Jursa, and wheat from it for 573–416 BCE (R-088)', () => {
	// Shekels a kurru (180 litres) of 8.33 g, as hectolitres an ounce.
	const hl = (shekels: number) => 31.1034768 / ((shekels * 8.33) / 1.8);
	it('prices barley in 617 BCE at 2.5 shekels a kurru, C', () => {
		const r = run(1, 'XAG', -616, 'X-XBL', -616, 'cti');
		near(amount(r), hl(2.5), 1e-4);
		expect(r).toMatchObject({ tier: 'C' });
	});
	it('values barley about 964 BCE at 2–2.23 shekels a kurru, D', () => {
		const r = run(1, 'XAG', -963, 'X-XBL', -963, 'cti');
		near(amount(r), hl(2.115), 1e-4);
		expect(r).toMatchObject({ tier: 'D' });
	});
	it('prices barley 1595–723 BCE at the Kassite and post-Kassite norm of 2 shekels a kurru, E', () => {
		const r = run(1, 'XAG', -850, 'X-XBL', -850, 'cti');
		near(amount(r), hl(2), 1e-4);
		expect(r).toMatchObject({ tier: 'E' });
		// About 1034 BCE: RA 77, a valuation, D.
		expect(run(1, 'XAG', -1033, 'X-XBL', -1033, 'cti')).toMatchObject({ tier: 'D' });
		// About 1100–1083 BCE: BBSt 7, 1.99 shekels, D.
		near(amount(run(1, 'XAG', -1090, 'X-XBL', -1090, 'cti')), hl(1.99), 1e-4);
		// The norm reaches back to the fall of Babylon (1595 BCE); before it, Ur III's.
		near(amount(run(1, 'XAG', -1594, 'X-XBL', -1594, 'cti')), hl(2), 1e-4);
		near(amount(run(1, 'XAG', -1596, 'X-XBL', -1596, 'cti')), 31.1034768 / (8.33 / 3), 1e-4);
	});
	it('prices barley at Nineveh, late 8th century BCE, at 100 litres a shekel, E', () => {
		near(amount(run(1, 'XAG', -719, 'X-XBL', -719, 'cti')), hl(1.8), 1e-4);
		// 699–618 BCE: joined to Jursa's 617 BCE, E.
		expect(run(1, 'XAG', -650, 'X-XBL', -650, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
	it('takes wheat 1069–618 BCE from that barley at 1.65 times, E', () => {
		near(amount(run(1, 'XAG', -850, 'X-XWT', -850, 'cti')), hl(2) / 1.65, 1e-4);
		for (const y of [-1060, -957, -700, -650])
			expect(run(1, 'XAG', y, 'X-XWT', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
	it('takes wheat 1595–1551 BCE from the Kassite norm, and leaves 1550–1070 BCE to Egypt', () => {
		near(amount(run(1, 'XAG', -1579, 'X-XWT', -1579, 'cti')), hl(2) / 1.65, 1e-4);
		// Egypt's one notional value for the New Kingdom, the same in 1550 and 1300 BCE.
		near(
			amount(run(1, 'XAG', -1299, 'X-XWT', -1299, 'cti')),
			amount(run(1, 'XAG', -1549, 'X-XWT', -1549, 'cti')),
			1e-9
		);
	});
	it('converts the shekel of 1700 BCE in barley, and in wheat taken from it (E)', () => {
		expect(run(1, 'X-XBS', -1699, 'USD', 2019, 'barley').ok).toBe(true);
		for (const y of [-1699, -1596])
			expect(run(1, 'XAG', y, 'X-XWT', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
	it('takes wheat in 573 BCE as 1.65 times barley’s 1.3 shekels, E', () => {
		const r = run(1, 'XAG', -572, 'X-XWT', -572, 'cti');
		near(amount(r), hl(1.3) / 1.65, 1e-4);
		expect(r).toMatchObject({ tier: 'E' });
	});
	it('joins those years among themselves, across the standalone points', () => {
		for (const y of [-560, -530, -510, -492, -450])
			expect(run(1, 'XAG', y, 'X-XWT', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		// The direct prices keep their years: emmer in 571 BCE, tarmu in 509–494 BCE.
		near(amount(run(1, 'XAG', -570, 'X-XWT', -570, 'cti')), 31.1034768 / ((2 * 8.4) / 1.38), 1e-4);
	});
	it('joins them neither to Solon’s Athens nor to the Attic prices', () => {
		for (const y of [-418, -415]) expect(run(1, 'XAG', y, 'X-XWT', y, 'cti').ok).toBe(false);
	});
});

describe('golden: wheat in Ptolemaic Egypt, 271–61 BCE, from the papyri (R-088)', () => {
	const G = (dr: number) => (dr * 3.56) / 0.4;
	it('prices silver from the papyri at 3.56 g a drachma and 40 litres an artaba, D', () => {
		// 270 BCE (-269), P.Hib. I 110: 4 drachmas 5 obols.
		const r = run(1, 'XAG', -269, 'X-XWT', -269, 'cti');
		near(amount(r), 31.1034768 / G(4 + 5 / 6), 1e-4);
		expect(r).toMatchObject({ tier: 'D' });
		// 254–249 BCE: the median of 1⅙, 3, 5⅓ and 3 drachmas.
		near(amount(run(1, 'XAG', -250, 'X-XWT', -250, 'cti')), 31.1034768 / G(3), 1e-4);
		// 195–187 BCE: bronze at 60 to 1, the median of 180, 155 and 180.
		near(amount(run(1, 'XAG', -190, 'X-XWT', -190, 'cti')), 31.1034768 / G(3), 1e-4);
		// 118 BCE (-117): 1,200 bronze dr. at 600 to 1.
		near(amount(run(1, 'XAG', -117, 'X-XWT', -117, 'cti')), 31.1034768 / G(2), 1e-4);
		// 112 BCE (-111): 1,200, P.Tebt. V 1151.
		near(amount(run(1, 'XAG', -111, 'X-XWT', -111, 'cti')), 31.1034768 / G(2), 1e-4);
		// 99 BCE (-98): 1,680.
		near(amount(run(1, 'XAG', -98, 'X-XWT', -98, 'cti')), 31.1034768 / G(2.8), 1e-4);
	});

	it('is the one region from Athens to Harper’s Roman Egypt, joined between its points (E)', () => {
		for (const y of [-300, -230, -163, -140, -85, -40, -1])
			expect(run(1, 'XAG', y, 'X-XWT', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('has nine more papyri in years that were joins (R-090)', () => {
		// 256 BCE, P.Mich. I 28: 7 artabas to a gold piece of 20 drachmas, D.
		const r = run(1, 'XAG', -255, 'X-XWT', -255, 'cti');
		near(amount(r), 31.1034768 / G(20 / 7), 1e-4);
		expect(r).toMatchObject({ tier: 'D' });
		for (const [y, dr] of [
			[-208, 3], // P.Heid. VI 383: 6 bronze drachmas at 2
			[-183, 350 / 120], // P.Trier I 5 and 6: 350 and 375 at 120
			[-144, 700 / 240], // P.Tebt. III 743
			[-130, 400 / 240], // SB VI 9420
			[-96, 3.75], // P.Tebt. I 120, 121 and 109, at their own silver rates
			[-60, 3.75]
		] as const) {
			const e = run(1, 'XAG', y, 'X-XWT', y, 'cti');
			near(amount(e), 31.1034768 / G(dr), 1e-4);
			expect(e).toMatchObject({ tier: 'E' });
		}
	});
});

describe('golden: Harper’s late prices by the years of their papyri (R-186)', () => {
	it('takes “7C” prices for 600–624 too, and leaves out the clothing rate of 609', () => {
		const at = (year: number) => history.fx['X-XWT']!.anchors!.find((a) => a.year === year)!;
		const grams = (v: number) => (31.1034768 / v) * 14.4;
		// Six papyri of the 7th century and one of 582–602, 7.84 to 16.7 g: the median is 12.37.
		near(grams(at(612).value), 12.37, 1e-3);
		near(grams(at(612).high!), 7.84, 1e-3); // not CPR X 1's 5.8
		near(grams(at(612).low!), 16.7, 1e-3);
		near(at(662).value, at(612).value, 1e-6);
		// C needs three prices dated within 50 years.
		for (const [year, tier] of [
			[412, 'D'],
			[512, 'C'],
			[587, 'C'],
			[612, 'D'],
			[662, 'D']
		] as const)
			expect(at(year).tier).toBe(tier);
	});
});

describe('golden: wheat in Egypt where Harper has no price, 475–698 CE (R-090)', () => {
	it('takes the middle of the normal range in artabas a solidus (D)', () => {
		for (const [y, artabas] of [
			[475, 10],
			[499, 10],
			[640, 11],
			[698, 11]
		] as const) {
			const r = run(1, 'XAU', y, 'X-XWT', y, 'cti');
			near(amount(r), (artabas * 0.388 * 31.1034768) / 4.51, 1e-4);
			expect(r).toMatchObject({ ok: true, tier: 'D' });
		}
	});
});

describe('golden: wheat in Egypt, 1–24 CE (M5)', () => {
	it('carries Harper’s 8.1 drachmai an artaba back to the first quarter-century (D)', () => {
		// 8.1 / 4 × 3.36 g over 0.388 hl: 17.5 g of silver a hectolitre (Harper pp. 814–815).
		const r = run(1, 'X-XWT', 12, 'XAG', 12, 'cti');
		near(amount(r) * 31.1034768, ((8.1 / 4) * 3.36) / 0.388, 1e-4);
		expect(r.ok && r.tier).toBe('D');
		// 1 BCE: joined from Egypt's 61 BCE (E).
		expect(run(1, 'X-XWT', 0, 'XAG', 0, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: wheat 1915–1959 from US farm prices (M5)', () => {
	const HL_PER_USD = (year: number) => amount(run(1, 'USD', year, 'X-XWT', year, 'cti'));
	const BUSHEL_HL = (2150.42 * 2.54 ** 3) / 100000;
	const geomean = (xs: number[]) => Math.exp(xs.reduce((a, x) => a + Math.log(x), 0) / xs.length);
	const years = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
	/** ERS Wheat Data, Table 1: the all-wheat farm price, dollars a bushel. */
	const FARM: Record<number, number> = {
		1900: 0.621,
		1901: 0.631,
		1902: 0.63,
		1903: 0.693,
		1904: 0.926,
		1905: 0.747,
		1906: 0.66,
		1907: 0.866,
		1908: 0.967,
		1909: 0.986,
		1910: 0.906,
		1911: 0.865,
		1912: 0.798,
		1913: 0.789,
		1914: 0.971,
		1915: 0.956,
		1932: 0.375,
		1945: 1.49,
		1959: 1.76,
		1960: 1.74,
		1961: 1.83,
		1962: 2.04,
		1963: 1.85,
		1964: 1.37,
		1965: 1.35,
		1966: 1.63,
		1967: 1.39,
		1968: 1.24,
		1969: 1.25,
		1970: 1.33,
		1971: 1.34,
		1972: 1.76,
		1973: 3.95,
		1974: 4.09
	};

	it('prices each year at the farm price, raised 11.8% to market prices (C)', () => {
		for (const y of [1915, 1932, 1945, 1959]) {
			near(HL_PER_USD(y), BUSHEL_HL / FARM[y]! / 1.118, 1e-4);
			expect(run(1, 'USD', y, 'X-XWT', y, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		}
		expect(run(1, 'USD', 1930, 'USD', 2020, 'wheat').ok).toBe(true);
	});

	it('is 11.8% cheaper at the farm than England’s wheat before and the World Bank’s after', () => {
		// The farm price against each neighbour: hectolitres a dollar bought at the farm, over
		// those the neighbour's price bought. Its geometric mean over both overlaps is the 1.118.
		const farm = (y: number) => BUSHEL_HL / FARM[y]!;
		const before = years(1900, 1914).map((y) => farm(y) / HL_PER_USD(y));
		const after = years(1960, 1974).map((y) => farm(y) / HL_PER_USD(y));
		near(geomean(before), 1.134, 0.01);
		near(geomean(after), 1.102, 0.01);
		near(geomean([...before, ...after]), 1.118, 0.005);
	});
});

describe('golden: English prices 1209–1499 (M5)', () => {
	// Gregory Clark's cost-of-living index (Bank of England, A millennium of macroeconomic data,
	// A47 column BG; used only to check): decade averages against 1490–1509.
	const CLARK: Record<number, number> = {
		1210: 0.622,
		1230: 0.726,
		1250: 0.765,
		1270: 0.989,
		1290: 0.988,
		1310: 1.187,
		1330: 0.936,
		1350: 1.114,
		1370: 1.158,
		1390: 0.992,
		1410: 1.056,
		1430: 1.078,
		1450: 0.968,
		1470: 0.989
	};
	const cpi = history.cpi.GB!;
	const at = (y: number) => cpi.values[y - cpi.start]!;
	const logMean = (from: number, n: number) =>
		Array.from({ length: n }, (_, i) => Math.log(at(from + i))).reduce((a, b) => a + b) / n;
	const base = logMean(1490, 20);

	it('starts in 1209 and follows Clark’s index by decade', () => {
		expect(cpi.start).toBe(1209);
		for (const [decade, clark] of Object.entries(CLARK)) {
			const ours = Math.exp(logMean(Number(decade), 10) - base);
			const off = ours / clark - 1;
			// Within 8% from 1330; before, it runs low (no meat, ale or rent), never by more than 30%.
			if (Number(decade) >= 1330) expect(Math.abs(off), `${decade}s`).toBeLessThan(0.08);
			else {
				expect(off, `${decade}s`).toBeGreaterThan(-0.3);
				expect(off, `${decade}s`).toBeLessThan(0.05);
			}
		}
	});

	it('inflates a medieval pound, rated by its years', () => {
		expect(run(1, 'GBP', 1400, 'GBP', 1499)).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 1300, 'GBP', 1499)).toMatchObject({ ok: true, tier: 'D' });
		// 1210 has no prices: it lies between its neighbours.
		expect(run(1, 'GBP', 1210, 'GBP', 1499)).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'GBP', 1208, 'GBP', 1499).ok).toBe(false);
	});
});

describe('golden: M5 exit, the spec’s reference conversions', () => {
	// The Bank of England's preferred CPI (A millennium of macroeconomic data, A47 column D; used
	// only to check, as its licence allows): £1 of each year in pounds of 2016. The app's index is
	// built from other sources (Allen–Unger, Clio Infra, BIS, the ONS's 2022 revision of its
	// 1950–1987 estimates), so the tolerance is 15%: a published estimate, not the same index.
	const BOE_2016: Record<number, number> = {
		1300: 666.48,
		1400: 660.43,
		1500: 729.97,
		1600: 182.99,
		1700: 129.94,
		1750: 157.3,
		1800: 59.7,
		1900: 89.03
	};

	it('inflates a pound of 1700 (and other years) to 2016 within 15% of the Bank’s index', () => {
		// The Bank's table has prices rise 11.83-fold over 1948–87. The ONS has since revised 1950–87, which
		// the app follows, so the Bank's figures are put on the revised rise before they are compared (R-158).
		const BOE_1948_87 = 11.83;
		const at = (y: number) => history.cpi.GB!.values[y - history.cpi.GB!.start]!;
		const revision = BOE_1948_87 / (at(1987) / at(1948));
		near(revision, 1.082, 0.002);
		for (const [year, boe] of Object.entries(BOE_2016)) {
			const ours = amount(run(1, 'GBP', Number(year), 'GBP', 2016));
			expect(Math.abs((ours * revision) / boe - 1), `${year}`).toBeLessThan(0.15);
		}
		near(amount(run(1, 'GBP', 1700, 'GBP', 2016)), BOE_2016[1700]!, 0.1);
		// Allen's index by Clio Infra's rates, C to 1770 (R-164; the user, 2026-12-25).
		expect(run(1, 'GBP', 1700, 'GBP', 2016)).toMatchObject({ tier: 'C' });
		expect(run(1, 'GBP', 1800, 'GBP', 2016)).toMatchObject({ tier: 'B' });
	});

	it('converts a guilder of 1600 into pounds by their silver, between Wikipedia’s 1583 and 1618 values', () => {
		// "The Dutch Republic's Rijksdaalder of 25.40 g fine silver … was valued at 42 stuivers
		// (2.1 G) in 1583, and repeatedly raised in value until it reached 50 stuivers (2.5 G) in
		// 1618 – hence, 10.16 g silver in a gulden." (Wikipedia, "Dutch guilder").
		const OZ = 31.1034768;
		const grams = (y: number) => amount(run(1, 'NLG', y, 'XAG', y, 'cti')) * OZ;
		near(grams(1583), 25.4 / 2.1, 0.03);
		near(grams(1618), 10.16, 0.03);
		// The pound of 1601: 111.36 g of silver (Wikipedia, "Pound sterling").
		const perPound = amount(run(1, 'GBP', 1600, 'NLG', 1600, 'cti'));
		expect(perPound).toBeGreaterThan(111.36 / (25.4 / 2.1));
		expect(perPound).toBeLessThan(111.36 / 10.16);
		// spec §4.2 (R-031, R-054): through silver stands in for a market rate, so C; by weight of
		// metal it is what was asked for, B.
		expect(run(1, 'NLG', 1600, 'GBP', 1600, 'cti')).toMatchObject({ tier: 'C' });
		expect(run(1, 'NLG', 1600, 'GBP', 1600, 'metal')).toMatchObject({ tier: 'B' });
	});

	it('gives the guilder of 1600 the published silver ratio, within 3% (R-031)', () => {
		// 11.17 g of silver in the guilder and 115.08 g in the pound. The app's sources share some
		// lineage with these, so this guards against regressions rather than proving the figures.
		const forward = amount(run(1, 'NLG', 1600, 'GBP', 1600, 'cti'));
		near(forward, 11.17 / 115.08, 0.03);
		near(amount(run(1, 'GBP', 1600, 'NLG', 1600, 'cti')) * forward, 1, 1e-9);
	});
});

describe('golden: the UK’s prices follow the ONS from 1950, and Clio Infra for 1771–1870', () => {
	const cpi = history.cpi.GB!;
	const at = (y: number) => cpi.values[y - cpi.start]!;

	it('rises by the ONS CPI’s annual averages (D7BT: 1989 52.2, 1990 55.9; 2015 = 100)', () => {
		near(at(1990) / at(1989), 55.9 / 52.2, 1e-3);
	});

	it('rises 1.54-fold over 1770–1870, as Clio’s rates and Feinstein’s index do', () => {
		near(at(1870) / at(1770), 1.536, 0.01);
	});
});

describe('golden: older money’s lineage (M5)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((l) => l.from === from && l.to === to);

	it('the penny becomes the pound at 240 to one, so a pound of 1100 is pennies', () => {
		expect(link('X-XEP', 'GBP')).toMatchObject({ ratio: 240, tier: 'B' });
		expect(link('X-XEP', 'GBP')).not.toHaveProperty('informational');
		near(
			amount(run(1, 'GBP', 1100, 'USD', 2020, 'metal')),
			240 * amount(run(1, 'X-XEP', 1100, 'USD', 2020, 'metal')),
			1e-6
		);
	});

	it('the Spanish dollar becomes the Mexican peso at par, so a peso of 1800 is weighed in silver', () => {
		expect(link('X-XSD', 'MXP')).toMatchObject({ ratio: 1, tier: 'B' });
		near(
			amount(run(1, 'MXP', 1800, 'USD', 2020, 'metal')),
			amount(run(1, 'X-XSD', 1800, 'USD', 2020, 'metal')),
			1e-6
		);
	});

	it('shows, but never converts through, the looser ties', () => {
		for (const [from, to] of [
			['X-XRD', 'X-XRS'],
			['X-XAR', 'X-XRD'],
			['X-XFD', 'X-XEP']
		])
			expect(link(from!, to!), `${from} → ${to}`).toMatchObject({ informational: true });
	});

	it('makes the US dollar before 1792 the Spanish dollar, priced in US prices, nothing more (R-093)', () => {
		expect(link('X-XSD', 'USD')).toMatchObject({ ratio: 1, primary: true, pricesForward: true });
		// The Spanish dollar keeps its silver after 1792: no yearly dollar rate from the link.
		expect(history.fx['X-XSD']!.values).toEqual([]);
		const grams = (y: number) => amount(run(1, 'X-XSD', y, 'XAG', y, 'cti')) * 31.1034768;
		near(grams(1800), 24.443, 1e-3);
		near(grams(1815), 24.443, 1e-3);
		// A US dollar of 1750 is a Spanish dollar: the same in pounds.
		near(
			amount(run(1, 'USD', 1750, 'GBP', 1750, 'cti')),
			amount(run(1, 'X-XSD', 1750, 'GBP', 1750, 'cti')),
			1e-9
		);
		// After it ended, its heir is the Mexican peso (about 2 to the dollar in 1900), not the US
		// dollar at par.
		near(
			amount(run(1, 'X-XSD', 1900, 'USD', 1900, 'cti')),
			amount(run(1, 'MXP', 1900, 'USD', 1900, 'cti')),
			1e-9
		);
		expect(amount(run(1, 'X-XSD', 1900, 'USD', 1900, 'cti'))).toBeLessThan(0.6);
	});
});

describe('golden: the hyperpyron and the Venetian lira (M5)', () => {
	const OZ = 31.1034768;

	it('weighs the hyperpyron’s gold by its weight and assays, reign by reign (R-050)', () => {
		const grams = (y: number) => amount(run(1, 'X-XBH', y, 'XAU', y, 'cti')) * OZ;
		near(grams(1100), 4.35 * 0.82, 1e-4);
		near(grams(1270), 4.1 * 0.65, 1e-4);
		near(grams(1300), 3.6 * 0.56, 1e-4);
		expect(run(1, 'X-XBH', 1360, 'XAU', 1360, 'cti').ok).toBe(false);
	});

	it('values the Venetian lira by its silver, near its stated tariffs', () => {
		// The zecchino passed for 22 lire after 1750, and the lira for 0.5116 Italian lire
		// (= francs, at par) in 1848 (Wikipedia, "Venetian lira").
		near(amount(run(1, 'X-XVD', 1780, 'X-XVL', 1780, 'cti')), 22, 0.03);
		near(amount(run(1, 'X-XVL', 1840, 'X-FRR', 1840, 'cti')), 0.5116, 0.04);
		near(amount(run(1, 'X-XVL', 1578, 'XAG', 1578, 'cti')) * OZ, 30.1 / 7, 1e-4);
	});

	it('gives the ducat in Venetian lire by Papadopoli’s dated values, 1328–1471 (R-077)', () => {
		const lire = (year: number) => amount(run(1, 'X-XVD', year, 'X-XVL', year, 'cti'));
		near(lire(1335), 3.2, 1e-4);
		expect(run(1, 'X-XVD', 1335, 'X-XVL', 1335, 'cti')).toMatchObject({ tier: 'B' });
		near(lire(1390), 3.975, 1e-4);
		near(lire(1420), 5, 1e-4);
		near(lire(1435), 5.2, 1e-4);
		near(lire(1460), 5.7, 1e-4);
		// 1285–1327 between the ducat's 2.4 of 1284 and 3.2 of 1328 (E).
		expect(run(1, 'X-XVD', 1300, 'X-XVL', 1300, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(lire(1300)).toBeGreaterThan(2.4);
		expect(lire(1300)).toBeLessThan(3.2);
	});

	it('links them to what came before and after, shown only', () => {
		for (const [from, to] of [
			['X-XRS', 'X-XBH'],
			['X-XVD', 'X-XVL'],
			['X-XVL', 'X-ITE'] // the Republic of San Marco's lira of 1848
		])
			expect(
				history.lineage.find((l) => l.from === from && l.to === to),
				`${from} → ${to}`
			).toMatchObject({ informational: true });
	});
});

describe('golden: the florin, and Venice’s lira back to 1200 (M5)', () => {
	const OZ = 31.1034768;
	const silver = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;

	it('weighs the florin at 3.499 g of gold, at par with the ducat it was copied by', () => {
		near(amount(run(1, 'X-XFF', 1400, 'XAU', 1400, 'cti')) * OZ, 3.499, 1e-4);
		near(amount(run(1, 'X-XFF', 1400, 'X-XVD', 1400, 'cti')), 3.499 / (3.545 * 0.9947), 1e-4);
		expect(run(1, 'X-XFF', 1540, 'XAU', 1540, 'cti').ok).toBe(false);
	});

	it('follows the grosso of 2.1 g: 26 piccoli in 1200, 32 in 1284, 48 in 1350', () => {
		near(silver('X-XVL', 1200), (240 * 2.1) / 26, 1e-4);
		near(silver('X-XVL', 1284), (240 * 2.1) / 32, 1e-4);
		near(silver('X-XVL', 1350), (240 * 2.1) / 48, 1e-4);
		near(amount(run(1, 'X-XVD', 1472, 'X-XVL', 1472, 'cti')), 6.2, 1e-4);
	});

	it('values the new ducat near its 2.4 lire of 1284, at Florence’s ratio', () => {
		near(amount(run(1, 'X-XVD', 1284, 'X-XVL', 1284, 'cti')), 2.4, 0.02);
	});
});

describe('golden: the Rhenish gulden (M5)', () => {
	const OZ = 31.1034768;
	const gold = (y: number) => amount(run(1, 'X-XRG', y, 'XAU', y, 'cti')) * OZ;

	it('follows the ordinances’ steps, 1354–1626, with no year empty', () => {
		near(gold(1354), 3.469, 1e-4);
		// The same as English Wikipedia's 3.54 g at 98% ("Florin").
		near(gold(1354), 3.54 * 0.98, 0.001);
		near(gold(1390), 3.396, 1e-4);
		near(gold(1418), 2.952, 1e-4);
		// 1420–1490 at 19 carats, 2.80–2.723 g; English Wikipedia's 1419 (2.76 g) falls between.
		near(gold(1450), 2.764, 1e-3);
		near(gold(1450), 3.51 * 0.79, 0.01);
		near(gold(1500), 2.527, 1e-4);
		near(gold(1600), 2.5, 1e-4);
		near(3.24 * 0.77, 2.5, 0.003);
		near(amount(run(1, 'X-XRG', 1354, 'X-XFF', 1354, 'cti')), 1, 0.01);
		for (let y = 1354; y <= 1626; y++)
			expect(run(1, 'X-XRG', y, 'XAU', y, 'cti'), `${y}`).toMatchObject({ ok: true });
		expect(run(1, 'X-XRG', 1450, 'XAU', 1450, 'cti')).toMatchObject({ tier: 'C' });
	});
});

describe('golden: Florence’s gold:silver ratio, its lira and the Tuscan fiorino (M5)', () => {
	const OZ = 31.1034768;
	const ratio = (y: number) => amount(run(1, 'XAU', y, 'XAG', y, 'cti'));

	it('takes gold against silver each year 1252–1290, 1324–1349 and 1375–1499 from the florin’s price in Florence', () => {
		// Within 1% of Venice's ducat at 18 grossi of 2.1 g (Wikipedia, "Venetian lira").
		near(ratio(1284), (18 * 2.1) / (3.545 * 0.9947), 0.015);
		// The late 1320s' dear gold, and the glut of the 1340s.
		expect(ratio(1330)).toBeGreaterThan(14);
		expect(ratio(1348)).toBeLessThan(10.5);
		expect(run(1, 'XAU', 1348, 'XAG', 1348, 'cti')).toMatchObject({ tier: 'C' });
		// It meets Soetbeer's 10.75 for 1501–1520 within 4%.
		near(ratio(1499), 10.75, 0.04);
	});

	it('takes gold against silver 1291–1323 from the florin in English, French and Venetian coin (R-077)', () => {
		const pence = (y: number) => amount(run(1, 'X-XFF', y, 'GBP', y, 'itc')) * 240;
		near(pence(1292), 30, 0.005); // bought at 2s 6d
		near(pence(1314), 37.5, 0.005); // Clement V's loan, 3s 1½d
		// 24 Venetian grossi of 2.1 g, 1309–1323 (the decree of 1328 made it the law).
		for (const y of [1309, 1317, 1323]) near(ratio(y), (24 * 2.1) / 3.499, 0.005);
		near(ratio(1302), (12 * 3.93) / 3.499, 0.005);
		const tier = (y: number) => run(1, 'X-XFF', y, 'GBP', y, 'itc');
		for (const y of [1292, 1309, 1314, 1317, 1322]) expect(tier(y)).toMatchObject({ tier: 'C' });
		expect(tier(1302)).toMatchObject({ tier: 'D' });
		for (const y of [1291, 1305, 1320]) expect(tier(y)).toMatchObject({ tier: 'E' });
		// 1324 on is Florence's still, and the florin keeps its par with the ducat.
		near(pence(1325), 36.1, 0.005);
		near(amount(run(1, 'X-XFF', 1309, 'X-XVD', 1309, 'itc')), 0.992, 0.002);
	});

	it('takes the florin in Florentine soldi from Zanetti, 1320–1336 and 1350–1374 (R-105)', () => {
		const soldi = (y: number) => amount(run(1, 'X-XFF', y, 'X-XFL', y, 'itc')) * 20;
		near(soldi(1322), 65 + 7 / 12, 0.005);
		near(soldi(1331), 60, 0.005);
		near(soldi(1353), 68, 0.005);
		near(soldi(1355), 69, 0.005);
		near(ratio(1353), 11.17, 0.005);
		near(ratio(1370), 10.83, 0.005);
		for (const y of [1322, 1331])
			expect(run(1, 'X-XFL', y, 'XAG', y, 'cti')).toMatchObject({ tier: 'C' });
		for (const y of [1353, 1370])
			expect(run(1, 'X-XFF', y, 'GBP', y, 'itc')).toMatchObject({ tier: 'C' });
		// Joined between the points: the lira in 1325, the ratio in 1360.
		expect(run(1, 'X-XFL', 1325, 'XAG', 1325, 'cti')).toMatchObject({ tier: 'E' });
		expect(run(1, 'X-XFF', 1360, 'GBP', 1360, 'itc')).toMatchObject({ tier: 'E' });
	});

	it('rates the livre tournois C from the mutations of 1349 to 1360 (R-110)', () => {
		const tier = (y: number) => run(1, 'X-XLT', y, 'XAG', y, 'cti');
		for (const y of [1349, 1350, 1351, 1355, 1360]) expect(tier(y)).toMatchObject({ tier: 'C' });
		for (const y of [1348, 1361]) expect(tier(y)).toMatchObject({ tier: 'B' });
		// Wailly's standard of December 1360, pied 24: 38.7 g of silver a livre.
		near(amount(tier(1362)) * OZ, 38.69, 0.01);
	});

	it('puts the florin at par with the Florentine lira in 1252, and the lira at 3.8 g by 1803', () => {
		near(amount(run(1, 'X-XFF', 1252, 'X-XFL', 1252, 'cti')), 1, 0.08);
		near(amount(run(1, 'X-XFL', 1803, 'XAG', 1803, 'cti')) * OZ, 3.78, 0.01);
	});

	it('makes the fiorino 1⅔ Tuscan lire and 1.4 Italian lire (francs), both by silver', () => {
		near(amount(run(1, 'X-XTF', 1826, 'X-XFL', 1826, 'cti')), 5 / 3, 0.01);
		near(amount(run(1, 'X-XTF', 1859, 'X-FRR', 1859, 'cti')), 1.4, 0.02);
		for (const [from, to] of [
			['X-XFL', 'X-XTF'],
			['X-XTF', 'X-ITT'], // Tuscany's provisional lira of 1859
			['X-ITT', 'X-ITS']
		])
			expect(
				history.lineage.find((l) => l.from === from && l.to === to),
				`${from} → ${to}`
			).toMatchObject({ informational: true });
	});

	it('fills the Venetian lira 1473–1577 from Buscemi and Ridolfi’s table, near the checked points (R-153)', () => {
		const silver = (y: number) => amount(run(1, 'X-XVL', y, 'XAG', y, 'cti')) * OZ;
		near(silver(1480), 6.18, 0.001);
		near(silver(1530), 5.151, 0.001);
		// The ducat at 6.2 lire by 1472 (Wikipedia), and still about that in 1500.
		near(amount(run(1, 'X-XVD', 1500, 'X-XVL', 1500, 'cti')), 6.2, 0.03);
		// 1328–1471 are Papadopoli's ducat values instead (R-077): 1370 is the rating of 1328, so
		// no longer estimated (its silver now goes through the ducat and the gold:silver ratio).
		const r = run(1, 'X-XVL', 1370, 'XAG', 1370, 'cti');
		expect(r.ok && r.tier).not.toBe('E');
	});
});

describe('golden: more gaps filled (M5)', () => {
	const OZ = 31.1034768;
	const ratio = (y: number) => amount(run(1, 'XAU', y, 'XAG', y, 'cti'));

	it('takes gold against silver from the crusaders’ exchanges: 10.3 in 1147, 11.9 in 1190', () => {
		near(ratio(1147), 10.3, 1e-4);
		near(ratio(1190), 11.9, 1e-4);
		expect(run(1, 'XAU', 1147, 'XAG', 1147, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'XAU', 1170, 'XAG', 1170, 'cti')).toMatchObject({ tier: 'E' });
		// So a penny meets gold, and a hyperpyron silver, from 1147.
		expect(run(1, 'X-XEP', 1150, 'XAU', 1150, 'cti').ok).toBe(true);
		expect(run(1, 'X-XBH', 1200, 'X-XEP', 1200, 'cti').ok).toBe(true);
	});

	it('fills the Venetian lira 1579–1749 from Buscemi and Ridolfi’s table (R-153)', () => {
		const silver = (y: number) => amount(run(1, 'X-XVL', y, 'XAG', y, 'cti')) * OZ;
		near(silver(1601), 4.292, 0.001);
		near(silver(1665), 3.242, 0.001);
		near(silver(1666), 3.1295, 0.001);
		near(silver(1745), 2.416, 0.001);
		near(silver(1590), 4.292, 0.001);
		expect(run(1, 'X-XVL', 1590, 'XAG', 1590, 'cti')).toMatchObject({ tier: 'C' });
		// The zecchino passed for 14 lire in 1623–24 and 17 in 1688 (Lazari); by Malanima’s silver it came to 23 in 1688.
		const zecchino = (y: number) => amount(run(1, 'X-XVD', y, 'X-XVL', y, 'cti'));
		near(zecchino(1624), 14, 0.1);
		near(zecchino(1688), 17, 0.05);
	});

	it('starts the guilder at its 1434 gulden of 32.6 g of silver', () => {
		near(amount(run(1, 'NLG', 1434, 'XAG', 1434, 'cti')) * OZ, 32.6, 1e-4);
		expect(run(1, 'NLG', 1440, 'XAG', 1440, 'cti')).toMatchObject({ tier: 'E' });
	});
});

describe('golden: the Persian daric’s ratio, and the Confessor’s heavy penny (M5)', () => {
	const OZ = 31.1034768;

	it('takes gold at about 13 times silver c. 500–330 BCE, from the daric at 20 sigloi', () => {
		near(amount(run(1, 'XAU', -400, 'XAG', -400, 'cti')), (20 * 5.5) / 8.4, 1e-4);
		expect(run(1, 'XAU', -400, 'XAG', -400, 'cti')).toMatchObject({ tier: 'D' });
		near(amount(run(1, 'X-XAR', -400, 'XAU', -400, 'cti')) * OZ, 4.31 / ((20 * 5.5) / 8.4), 0.01);
		// 200–47 BCE since R-033: the treaty, Sulla and Caesar's gold, joined (E).
		expect(run(1, 'XAU', -130, 'XAG', -130, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('weighs the heavy Expanding Cross penny of c. 1052 at 1.65–1.69 g', () => {
		const g = amount(run(1, 'X-XEP', 1052, 'XAG', 1052, 'cti')) * OZ;
		expect(g).toBeGreaterThan(1.4);
		expect(g).toBeLessThan(1.69);
	});
});

describe('check only: the Islamic world’s gold:silver ratio, 698–1065 (M5)', () => {
	// Western University's data may not be re-used without permission, so it isn't shipped; where
	// its files are cached it checks the ratios the app does ship, either side of the gap.
	const have = existsSync(
		resolve(import.meta.dirname, '../../../.cache/sources/mmie-ashtor-iraq.xlsx')
	);
	it.skipIf(!have)(
		'stays between Harper’s 14.4 (to 650) and the crusaders’ 10.3 (1147)',
		async () => {
			const { islamicGoldRatios } = await import('../../../scripts/data/sources/mmie.js');
			const points = await islamicGoldRatios();
			expect(points).toHaveLength(6);
			for (const p of points) {
				expect(1 / p.value, `${p.year}`).toBeGreaterThan(10);
				expect(1 / p.value, `${p.year}`).toBeLessThan(14.4);
			}
		}
	);
});

describe('golden: gold against silver in Rome, from the aureus (M5)', () => {
	const ratio = (y: number) => amount(run(1, 'XAU', y, 'XAG', y, 'cti'));

	it('takes the treasury’s 1:12, then 25 denarii to the aureus, to 99 CE', () => {
		near(ratio(-250), 12, 1e-4);
		// Augustus: 25 × 3.7 g against an aureus of about 7.9 g.
		near(ratio(0), (25 * 3.7) / 7.9, 1e-3);
		expect(ratio(80)).toBeGreaterThan(9);
		expect(ratio(80)).toBeLessThan(11);
		for (const y of [-250, 0, 80])
			expect(run(1, 'XAU', y, 'XAG', y, 'cti'), `${y}`).toMatchObject({ tier: 'D' });
		// 100–300 since R-033: the tariff at the denarius's full silver weight, E, not a market price.
		expect(run(1, 'XAU', 150, 'XAG', 150, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: a labourer’s day in England, 1342–1350 (M5)', () => {
	it('is 1½ pence in summer, the Statute of Labourers’ wage of 1346 (D)', () => {
		near(amount(run(1, 'GBP', 1346, 'X-XWG', 1346, 'cti')), 160, 1e-9);
		expect(run(1, 'GBP', 1346, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		// About 1.8 g of silver, which bought about 5 litres of wheat: near Rome's 4.8.
		const litres = amount(run(1, 'X-XWG', 1346, 'X-XWT', 1346, 'cti')) * 100;
		expect(litres).toBeGreaterThan(4);
		expect(litres).toBeLessThan(7);
	});
});

describe('golden: a labourer’s day in England, 1401–2009 (R-034, R-083)', () => {
	const days = (year: number) => amount(run(1, 'GBP', year, 'X-XWG', year, 'cti'));

	it('is a mason’s labourer’s 3¾ to 4¼ pence in the fifteenth century (C)', () => {
		// Vol. IV Table II p. 524: 3¾d in 1401–10 and 1491–1500, 4¼d in 1441–50.
		near(days(1401), 64, 1e-9);
		near(days(1410), 64, 1e-9); // the decade's last year stays in it
		near(days(1445), 240 / 4.25, 1e-5); // stored to six figures
		near(days(1500), 64, 1e-9);
		expect(run(1, 'GBP', 1450, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('doubles in the price revolution: 8 pence by 1571–1582, the 1580s’ 4s a week', () => {
		near(days(1571), 30, 1e-9);
		near(days(1582), 30, 1e-9);
		near(days(1583), 30, 1e-9);
		// 1653–62: 6s 0d a week, 12 pence a day.
		near(days(1660), 20, 1e-9);
	});

	it('is D in the 1690s, London-weighted, to 1702', () => {
		// 9s 2¼d a week: 110.25 pence, 18.375 a day.
		near(days(1700), 240 / 18.375, 1e-5);
		near(days(1702), 240 / 18.375, 1e-5); // the tie with 1703–12's point goes to the earlier
		expect(run(1, 'GBP', 1700, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
	});

	it('goes on to 1793 from vol. VII’s entries, D (R-083)', () => {
		// Medians outside London: 13d in 1703–12, 12d in 1713–22, 14d from 1733 to 1772, 16d after.
		near(days(1703), 240 / 13, 1e-5);
		near(days(1720), 20, 1e-9);
		near(days(1750), 240 / 14, 1e-5);
		near(days(1772), 240 / 14, 1e-5);
		near(days(1780), 15, 1e-9);
		near(days(1793), 15, 1e-9);
		expect(run(1, 'GBP', 1750, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		// 1723–1732 has too few entries: between 12d and 14d, rated E.
		expect(run(1, 'GBP', 1727, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('is a farm labourer’s day, year by year, from 1800 to 1893 (R-174)', () => {
		// Bowley's 9s 0d in 1795: 18 pence a day.
		near(days(1795), 1440 / 108, 1e-5);
		// Clark 2007, Table A2: 17.62d in 1800, 25.44d in 1813, 19.62d in 1824, 20.50d in 1849.
		near(days(1800), 240 / 17.62, 1e-5);
		near(days(1813), 240 / 25.44, 1e-5);
		near(days(1824), 240 / 19.62, 1e-5);
		near(days(1849), 240 / 20.5, 1e-5);
		// Board of Trade, 12th Abstract, p. 69: 9s 3½d in 1850, 13s 8d in 1877, 13s 3½d in 1893.
		near(days(1850), 1440 / 111.5, 1e-5);
		near(days(1877), 1440 / 164, 1e-5);
		near(days(1893), 1440 / 159.5, 1e-5);
		// Within 6% of Bowley's averages for the years of the inquiries.
		for (const [y, week] of [
			[1824, 114],
			[1832, 123],
			[1837, 123],
			[1851, 115],
			[1860, 139],
			[1869, 149],
			[1880, 165],
			[1892, 160]
		] as const)
			near(days(y) / (1440 / week), 1, 0.07);
		expect(run(1, 'GBP', 1851, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		// Before a second source agrees with Clark: D. From Rogers' 1793 to 1795: interpolated, E.
		expect(run(1, 'GBP', 1810, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'GBP', 1794, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'E' });
		for (const y of [1845, 1866, 1875, 1888])
			expect(run(1, 'GBP', y, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('follows the Board of Trade’s farm-wage index from 1894 to 1913, chained to Bowley (C)', () => {
		const base = (93.8 + 93.1) / 2;
		near(days(1900), 1440 / ((160 * 100) / base), 1e-5);
		near(days(1913), 1440 / ((160 * 109) / base), 1e-5);
		expect(run(1, 'GBP', 1905, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('takes Bowley’s wartime farm wages, 1915–1920 (C)', () => {
		near(days(1918), 1440 / 381, 1e-5); // 31s 9d, August 1918
		near(days(1920), 1440 / 513, 1e-5); // 42s 9d, May 1920
		expect(run(1, 'GBP', 1917, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 1916, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('takes farm workers’ minimum wages from Hansard, 1921–1981 (C)', () => {
		near(days(1921), 1440 / 559, 1e-5); // 46s 7d a week
		near(days(1937), 1440 / 397, 1e-5);
		// R-174: the Ministry's estimates of wages paid, and the wartime national minimum.
		near(days(1922), 1440 / 372, 1e-5); // 31s
		near(days(1923), 1440 / 336, 1e-5); // 28s
		near(days(1941), 1440 / 576, 1e-5); // 48s
		near(days(1942), 1440 / 720, 1e-5); // 60s
		near(days(1944), 1440 / 780, 1e-5); // 65s
		expect(run(1, 'GBP', 1942, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 1929, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'GBP', 1933, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'E' });
		near(days(1965), 240 / ((202 * 12 * 8) / 45), 1e-5); // £10 2s for 45 hours
		near(days(1969), 240 / 504, 1e-5); // £11 11s for 44 hours: eight hours, 42s
		near(days(1981), 240 / 3072, 1e-5); // £64.00 for 40 hours: £12.80 a day
		expect(run(1, 'GBP', 1937, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 1963, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'E' });
	});

	it('takes the farm minimum from ministers’ tables, the Commons Library and members, 1982–2007 (C, D)', () => {
		near(days(1983), 1 / ((75.4 * 8) / 40), 1e-5); // £75.40 for 40 hours, June 1983
		expect(run(1, 'GBP', 1984, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		near(days(1998), 1 / ((166.08 * 8) / 39), 1e-5); // the Board's report, from 7 June 1998
		expect(run(1, 'GBP', 1998, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		near(days(2007), 1 / (5.74 * 8), 1e-5);
		expect(run(1, 'GBP', 2000, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 2007, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 1990, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		// R-084: the Library's research papers 95/7 and 97/133.
		near(days(1995), 1 / ((145.09 * 8) / 39), 1e-5); // £145.09 for 39 hours
		near(days(1997), 1 / (4.12 * 8), 1e-5);
		expect(run(1, 'GBP', 1995, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('takes the Wages Board’s reports for 1953–1961 and 2009 (C)', () => {
		near(days(1952), 240 / ((108 * 12 * 8) / 47), 1e-5); // 108s, in force to 17 August
		near(days(1955), 240 / ((127 * 12 * 8) / 47), 1e-5);
		near(days(1961), 240 / ((169 * 12 * 8) / 46), 1e-5);
		near(days(2009), 1 / (6.26 * 8), 1e-5);
		expect(run(1, 'GBP', 1958, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1, 'GBP', 2008, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('takes the Board’s own tables (FOI) for 1966–2008 (C; R-084)', () => {
		near(days(1962), 240 / ((169 * 12 * 8) / 46), 1e-5); // still 169s in September 1962
		near(days(1967), 240 / ((216 * 12 * 8) / 44), 1e-5); // 216s from 6 February 1967
		near(days(1972), 1 / ((16.2 * 8) / 42), 1e-5);
		near(days(1990), 1 / ((122.1 * 8) / 40), 1e-5); // from 3 June 1990
		near(days(1991), 1 / ((129.43 * 8) / 39), 1e-5); // the 39-hour week from 1991
		near(days(2000), 1 / ((178.41 * 8) / 39), 1e-5); // £4.57 an hour
		near(days(2003), 1 / ((191.49 * 8) / 39), 1e-5); // the October 2002 award, in force in July
		expect(run(1, 'GBP', 1967, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('takes Curtler’s 2 pence for 1261–1341 and a denarius about 27 BCE (D)', () => {
		near(days(1261), 120, 1e-5);
		near(days(1341), 120, 1e-5);
		expect(run(1, 'GBP', 1320, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'X-XRD', -26, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		near(amount(run(1, 'X-XAR', -399, 'X-XWG', -399, 'cti')), 1, 1e-5); // a drachma a day
		near(amount(run(1, 'X-XBS', -620, 'X-XWG', -620, 'cti')), 30, 1e-5); // a shekel a month, Assur
		near(amount(run(1, 'X-XBS', -556, 'X-XWG', -556, 'cti')), 30, 1e-5); // Jursa, a guard's shekel a month
		// 1625–632 BCE: the kurru-or-shekel convention, E.
		const conv = run(1, 'X-XBS', -1100, 'X-XWG', -1100, 'cti');
		near(amount(conv), 30, 1e-5);
		expect(conv.ok && conv.tier).toBe('E');
		near(amount(run(1, 'X-XRS', 450, 'X-XWG', 450, 'cti')), 24, 1e-5); // Banaji, a keration a day
		near(amount(run(1, 'X-XRD', 314, 'X-XWG', 314, 'cti')), 4 / Math.sqrt(400 * 650), 1e-6); // 314
		near(amount(run(1, 'X-XBS', -1664, 'X-XWG', -1664, 'cti')), 360 / 10.67, 1e-3); // Ammi-ditana, Farber
		near(amount(run(1, 'X-XBS', -520, 'X-XWG', -520, 'cti')), 24, 1e-5); // Persepolis, E
		near(amount(run(1, 'X-XBS', -2050, 'X-XWG', -2050, 'cti')), Math.sqrt(60 * 90), 1e-3); // Ur III
		near(amount(run(1, 'X-XBS', -2500, 'X-XWG', -2500, 'cti')), Math.sqrt(60 * 90), 1e-3); // Fara, E
		// Before silver money, a day's ration of barley: about 100 days a hectolitre, E.
		near(amount(run(1, 'X-XBL', -3000, 'X-XWG', -3000, 'cti')), 100 / Math.sqrt(0.78 * 1.21), 1e-3);
		expect(run(1, 'X-XBL', -3299, 'USD', 2020, 'labour').ok).toBe(true);
		// Barley in silver at the Ur III norm: 300 litres a shekel of 8.33 g (the catalog's is 8.4 g).
		near(amount(run(1, 'X-XBL', -2050, 'X-XBS', -2050, 'cti')), 8.33 / 8.4 / 3, 1e-5);
		expect(run(1, 'X-XBS', -2599, 'USD', 2020, 'labour').ok).toBe(true);
		expect(run(1, 'X-XBS', -2600, 'USD', 2020, 'labour').ok).toBe(false);
		near(amount(run(1, 'X-XBS', -1950, 'X-XWG', -1950, 'cti')), 30, 1e-5); // Eshnunna, E
		expect(run(1, 'X-XBS', -2099, 'USD', 2020, 'labour').ok).toBe(true);
		near(amount(run(1, 'X-XPD', -474, 'X-XWG', -474, 'cti')), 30, 1e-5); // a daric a month, Persia
		near(amount(run(1, 'X-XAR', -249, 'X-XWG', -249, 'cti')), 1, 1e-5); // Delos, Pakkanen's estimate
		near(amount(run(1, 'X-XAR', -332, 'X-XWG', -332, 'cti')), 1 / 1.5, 1e-5); // Athens, 1½ drachmas
		near(amount(run(1, 'X-XRD', 237, 'X-XWG', 237, 'cti')), 2, 1e-5); // Egypt, 2 drachmas a day
		near(amount(run(1, 'X-XRD', -149, 'X-XWG', -149, 'cti')), 3, 1e-5); // Polybius' two obols
	});

	it('takes Curtler’s labourer, 3 pence, for 1351–1400 (D; R-085)', () => {
		// Curtler (1909) p. 348, "Labourer per day without food".
		near(days(1351), 80, 1e-5);
		near(days(1375), 80, 1e-5);
		near(days(1399), 80, 1e-5);
		near(days(1400), 240 / 3.75, 1e-5); // Rogers' 1401–10 is nearer
		expect(run(1, 'GBP', 1375, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1, 'GBP', 1350, 'USD', 2025, 'labour')).toMatchObject({ ok: true, tier: 'D' });
	});
});

describe('golden: exchange controls after 1998 (R-004, 2026-12-09)', () => {
	type Series = {
		start: number;
		values: (number | null)[];
		segments: [number, number, number, string, number?][];
	};
	const fx = (id: string) => history.fx[id] as unknown as Series;
	const at = (s: Series, y: number) => s.values[y - s.start];
	const segAt = (s: Series, y: number) => s.segments.find((g) => g[0] <= y && y <= g[1])!;
	const noteAt = (s: Series, y: number) => {
		const n = segAt(s, y)[4];
		return n === undefined ? undefined : history.notes?.[n];
	};

	it('Uzbekistan: C where the IMF’s chart shows the black market well above, A where they meet', () => {
		const uz = fx('UZS');
		for (const y of [1998, 2002, 2009, 2016, 2017]) expect(segAt(uz, y)[3], `${y}`).toBe('C');
		for (const y of [1997, 2003, 2008, 2018]) expect(segAt(uz, y)[3], `${y}`).toBe('A');
		expect(noteAt(uz, 2010)).toMatch(/Country Report No\. 18\/117/);
	});

	it('Turkmenistan 2017–25 and Libya 2014–21 at the market’s rate (R-008)', () => {
		const ly = fx('LYD');
		for (let y = 2014; y <= 2021; y++) {
			expect(segAt(ly, y)[3], `${y}`).toBe('C');
			expect(noteAt(ly, y), `${y}`).toMatch(/^What a dollar cost on .*market/);
		}
		for (const y of [2013, 2022]) expect(segAt(ly, y)[3], `${y}`).toBe('A');
		const tm = fx('TMT');
		for (const y of [2017, 2018, 2020, 2021]) expect(segAt(tm, y)[3], `${y}`).toBe('D');
		for (const y of [2019, 2022, 2025]) expect(segAt(tm, y)[3], `${y}`).toBe('C');
		expect(segAt(tm, 2016)[3]).toBe('A');
		near(at(tm, 2017)!, 6.6, 1e-6);
		expect(noteAt(tm, 2017)).toMatch(/in September 2017.*The official rate was 3\.5\.$/);
	});

	it('keeps the official averages (WDI) and rates them C, citing the IMF or World Bank', () => {
		// WDI PA.NUS.FCRF, release of 2026-11-11, local units per US dollar.
		const official: [string, number, number][] = [
			['NGN', 2016, 253.492],
			['NGN', 2023, 645.194],
			['ARS', 2020, 70.5392],
			['ARS', 2021, 94.9907],
			['ETB', 2016, 21.7315]
		];
		for (const [id, y, v] of official) near(at(fx(id), y)!, v, 1e-6);
		const spans: [string, number, number][] = [
			['NGN', 2016, 2023],
			['ARS', 2020, 2021],
			['ETB', 2016, 2016]
		];
		for (const [id, from, to] of spans)
			for (let y = from; y <= to; y++) {
				expect(segAt(fx(id), y)[3], `${id} ${y}`).toBe('C');
				expect(noteAt(fx(id), y), `${id} ${y}`).toMatch(
					/^Official rate under exchange controls.*(International Monetary Fund|World Bank)/
				);
			}
	});

	it('leaves the years either side alone', () => {
		// Argentina's controls began on 1 September 2019; South Sudan's rates converged in
		// August 2021 and its premium averaged under 5% to the end of 2023.
		for (const [id, y] of [
			['NGN', 2015],
			['ARS', 2019],
			['SSP', 2022],
			['SSP', 2023],
			['ETB', 2015]
		] as const) {
			expect(segAt(fx(id), y)[3], `${id} ${y}`).toBe('A');
			expect(noteAt(fx(id), y), `${id} ${y}`).toBeUndefined();
		}
	});
});

describe('golden: Trajan’s denarius (R-047, 2026-12-09)', () => {
	it('falls from 90% to 80% silver in 100 CE, as assayed', () => {
		const ninetyNine = run(100, 'X-XRD', 99, 'XAG', 99, 'cti');
		const hundred = run(100, 'X-XRD', 100, 'XAG', 100, 'cti');
		expect(Math.abs(amount(ninetyNine) - 9.83813)).toBeLessThan(1e-4);
		expect(Math.abs(amount(hundred) - 8.745)).toBeLessThan(1e-4);
		expect(hundred).toMatchObject({ ok: true, tier: 'B' });
	});

	it('follows Hadrian to Caracalla by the assays of 2012 (2026-12-24)', () => {
		const grams = (year: number) => amount(run(1, 'X-XRD', year, 'XAG', year, 'cti')) * 31.1034768;
		const tier = (year: number) => {
			const r = run(1, 'X-XRD', year, 'XAG', year, 'cti');
			return r.ok ? r.tier : undefined;
		};
		// Weight × fineness (Butcher and Ponting 2012, tables 1 to 5 and p. 77).
		for (const [year, weight, fineness, t] of [
			[110, 3.4, 0.8, 'B'],
			[120, 3.4, 0.737, 'C'],
			[130, 3.4, 0.789, 'C'],
			[150, 3.4, 0.777, 'C'],
			[155, 3.4, 0.74, 'C'],
			[158, 3.4, 0.71, 'C'],
			[162, 3.4, 0.697, 'C'],
			[165, 3.4, 0.772, 'C'],
			[170, 3.4, 0.726, 'C'],
			[183, 3.2, 0.691, 'D'],
			[190, 3.07, 0.672, 'C'],
			[193, 3.14, 0.69, 'D'],
			[194, 3.22, 0.46, 'D'],
			[200, 3.22, 0.46, 'D'],
			[213, 3.23, 0.46, 'D']
		] as const) {
			near(grams(year), weight * fineness, 1e-4);
			expect(tier(year), String(year)).toBe(t);
		}
		// Above the antoninianus's 1.28 g a denarius in 215.
		expect(grams(213)).toBeGreaterThan(grams(215));
	});
});

describe('golden: the Shanghai tael from 1857 (R-039, 2026-12-09)', () => {
	it('starts in 1857, at C, with the date of its unit cited', () => {
		const s = history.fx['X-CNT']!;
		const at = (y: number) => s.values[y - s.start];
		expect(at(1857)).toBeCloseTo(0.605155, 6);
		expect(at(1858)).toBeCloseTo(0.670773, 6);
		expect(at(1856) ?? null).toBeNull();
		const seg = s.segments.find(([from, to]) => from <= 1857 && 1857 <= to)!;
		expect(seg[3]).toBe('C');
		expect(history.notes?.[seg[4]!]).toMatch(/reckoned from 1857.*上海通志/);
	});

	it('is 5s. 11½d. on average in 1868, with 1867 between its neighbours (R-174)', () => {
		const rate = (id: string, y: number) => history.fx[id]!.values[y - history.fx[id]!.start]!;
		const taels = (y: number) => rate('X-CNT', y) / rate('GBP', y);
		const tierOf = (y: number) =>
			history.fx['X-CNT']!.segments.find(([from, to]) => from <= y && y <= to)![3];
		near(240 / taels(1868), 71.5, 1e-4);
		near(taels(1867), Math.sqrt(taels(1866) * taels(1868)), 1e-4);
		expect([tierOf(1867), tierOf(1868)]).toEqual(['D', 'C']);
	});
});

describe('golden: the Bahraini dinar in 1965 (R-062, 2026-12-09)', () => {
	it('is a tenth of the Gulf rupee’s rate, at B', () => {
		const s = history.fx['BHD']!;
		expect(s.start).toBe(1965);
		expect(s.values[0]).toBeCloseTo(0.476191, 5);
		const seg = s.segments.find(([from, to]) => from <= 1965 && 1965 <= to)!;
		expect(seg[3]).toBe('B');
		expect(history.notes?.[seg[4]!]).toMatch(/10 rupees to the dinar on 16 October 1965/);
	});
});

describe('golden: what kind of rate the UN gives for Czechoslovakia and North Korea (R-010, 2026-12-09)', () => {
	const noteAt = (id: string, y: number) => {
		const s = history.fx[id]!;
		const seg = s.segments.find(([from, to]) => from <= y && y <= to)!;
		return { value: s.values[y - s.start], tier: seg[3], note: history.notes?.[seg[4]!] ?? '' };
	};
	it('calls Czechoslovakia’s 1970–89 figures the commercial rate', () => {
		for (const [y, v] of [
			[1970, 27],
			[1985, 17.14]
		] as const) {
			const p = noteAt('CSK', y);
			expect(p.value).toBeCloseTo(v, 4);
			expect(p.tier).toBe('C');
			expect(p.note).toMatch(/^The commercial rate.*World Bank/);
		}
		expect(noteAt('CSK', 1990).note).toMatch(/^A single rate from 8 January/);
	});
	it('calls North Korea’s 1970 figure the noncommercial rate', () => {
		const p = noteAt('X-KPL', 1970);
		expect(p.value).toBeCloseTo(2.57, 4);
		expect(p.note).toMatch(/noncommercial rate.*Nautilus/);
		expect(noteAt('X-KPL', 1971).note).toMatch(/^The official rate/);
	});
});

describe('golden: Albania and Bulgaria after the war (R-014, 2026-12-09)', () => {
	it('gives the lek its July 1947 rate in 1947–48, and none in 1946', () => {
		for (const y of [1947, 1948, 1949]) {
			const r = run(1000, 'ALK', y, 'USD', y, 'cti');
			expect(amount(r)).toBeCloseTo(20, 6);
			expect(r).toMatchObject({ ok: true, tier: 'C' });
		}
		expect(history.fx['ALK']!.values[1946 - history.fx['ALK']!.start] ?? null).toBeNull();
	});
	it('cites the BIS for the lev’s 286.50 in 1946–47', () => {
		const s = history.fx['BGO']!;
		for (const y of [1946, 1947]) {
			const seg = s.segments.find(([from, to]) => from <= y && y <= to)!;
			expect(s.values[y - s.start]).toBe(286.5);
			expect(history.notes?.[seg[4]!]).toMatch(
				/end of December 1945 and of March 1947.*Federal Reserve Bulletin/
			);
		}
	});
});

describe('golden: Spain’s weighted official rate, 1939–58 (R-002, R-070, 2026-12-11)', () => {
	const at = (y: number) => {
		const s = history.fx['ESP']!;
		const seg = s.segments.find(([from, to]) => from <= y && y <= to)!;
		return {
			value: s.values[y - s.start],
			source: history.sources[seg[2]]!.id,
			tier: seg[3],
			note: history.notes?.[seg[4]!] ?? ''
		};
	};
	it('takes series 26b, at B, with the official and Tangier rates in the note', () => {
		for (const [y, v] of [
			[1939, 11.69],
			[1946, 11.1048],
			[1949, 14.8863],
			[1950, 19.5762],
			[1956, 35.2795],
			[1958, 44.7467]
		] as const) {
			const p = at(y);
			expect(p.value, `${y}`).toBe(v);
			expect(p.source).toBe('bde-weighted-fx');
			expect(p.tier).toBe('B');
		}
		expect(at(1950).note).toMatch(/official rate was 10\.95; the black market in Tangier, 52\.52/);
		expect(at(1959).source).toBe('bis-fx');
		expect(at(1960).value).toBe(60);
	});
	it('carries Andorra’s peseta with it', () => {
		const s = history.fx['ADP']!;
		expect(s.values[1949 - s.start]).toBe(14.8863);
	});
});

describe('golden: Taiwan’s multiple rates, 1950–57 (R-011, 2026-12-09)', () => {
	it('takes the rate trade paid, averaged over the year: C from 1951 to 1959, B in 1960', () => {
		// Changed 2026-12-24: 1953 was the December rate (18.78, $53.25), and 1957–60 the
		// government's own rates from the Penn World Table (24.78, $40.36; 36.38, $27.49).
		for (const [y, usd, tier] of [
			// D for both: prices more than doubled, by Taipei's index (R-174).
			[1949, 200, 'D'], // new: 5.00 from June
			[1950, 110.957, 'D'], // was the December rate, 10.30
			[1951, 63.8978, 'C'], // unchanged
			[1953, 59.904, 'C'],
			[1957, 32.4109, 'C'],
			[1958, 28.5054, 'C'],
			[1959, 25.3389, 'C'],
			[1960, 25.1726, 'B'],
			[1961, 25, 'B'] // unchanged
		] as const) {
			const r = run(1000, 'TWD', y, 'USD', y, 'cti');
			near(amount(r), usd, 1e-5);
			expect(r).toMatchObject({ ok: true, tier });
		}
	});
});

describe('golden: gaps of the 1940s, and Yugoslavia’s prices 1952–55 (R-014, R-015, 2026-12-24)', () => {
	const at = (id: string, y: number) => {
		const s = history.fx[id]!;
		const seg = s.segments.find(([from, to]) => from <= y && y <= to);
		return {
			value: s.values[y - s.start] ?? null,
			tier: seg?.[3],
			note: history.notes?.[seg?.[4] ?? -1] ?? ''
		};
	};
	it('has Mauritius at the Indian rupee to 1933, then at 1s 6d sterling', () => {
		near(at('MUR', 1931).value!, at('INR', 1931).value!, 1e-5);
		near(at('MUR', 1935).value!, 2.72038, 1e-4);
		near(at('MUR', 1947).value!, 3.30969, 1e-4);
		// 1939–45 is inferred, and the note says so.
		expect(at('MUR', 1942)).toMatchObject({ tier: 'C' });
		expect(at('MUR', 1942).note).toMatch(/1939 to 1945 the rate is inferred/);
		expect(at('MUR', 1948).value).toBeCloseTo(3.30852, 5); // unchanged
	});
	it('has the old Taiwan dollar at the Taipei market’s rate, D', () => {
		for (const [y, v] of [
			[1946, 139.429],
			[1947, 1040.56],
			[1948, 9554.17],
			[1949, 114500]
		] as const) {
			near(at('X-TWL', y).value!, v, 1e-5);
			expect(at('X-TWL', y).tier).toBe('D');
		}
		near(at('X-TWY', 1946).value!, at('X-TWL', 1946).value!, 1e-6); // one for one (R-174)
	});
	it('fills single years for Hungary, Ceylon, Uruguay and the British dollars', () => {
		for (const [id, y, v, tier] of [
			['LKR', 1948, 3.30907, 'B'],
			['BZD', 1949, 1, 'B'],
			['X-XWA', 1949, 1.30179, 'B']
		] as const) {
			near(at(id, y).value!, v, 1e-5);
			expect(at(id, y).tier, `${id} ${y}`).toBe(tier);
		}
	});
	it('fills years between the wars and around them that no database has (R-014)', () => {
		for (const [id, y, v, tier] of [
			['CAD', 1905, 1, 'B'],
			['BOL', 1906, 2.47369, 'C'],
			['BOL', 1915, 3.16113, 'C'],
			['ECS', 1917, 2.44, 'C'],
			['BEF', 1916, 6.9, 'D'],
			['X-LUR', 1916, 6.9, 'D'],
			['INR', 1915, 3.15372, 'B'],
			['NOK', 1914, 3.8, 'B'],
			['NOK', 1945, 4.76, 'B'],
			['X-CSO', 1920, 68.4217, 'C'],
			['X-CSO', 1939, 29.1954, 'B'],
			['X-ATK', 1920, 249.317, 'D'],
			['X-ATC', 1925, 7.11177, 'B'],
			['X-YUA', 1941, 44.6488, 'C'],
			['X-LVU', 1922, 253.441, 'B'],
			['X-LVT', 1923, 5.145, 'B'],
			['X-LTS', 1924, 10.0783, 'B'],
			['XAF', 1945, 70.0629, 'C'],
			['X-GTP', 1925, 60, 'B'],
			['X-HUK', 1926, 71510, 'C'],
			['X-ROU', 1947, 151.5, 'D']
		] as const) {
			near(at(id, y).value!, v, 1e-5);
			expect(at(id, y).tier, `${id} ${y}`).toBe(tier);
		}
		// The old drachma's last days say nothing about its year: an order of magnitude only (R-174).
		expect(at('X-GRR', 1944).tier).toBe('E');
	});
	it('fills more of them from Zurich, Riga and fixed rates (R-014, second pass)', () => {
		for (const [id, y, v, tier] of [
			['X-AHK', 1918, 10.316, 'C'],
			['X-HUK', 1919, 56.35, 'D'],
			['X-HUK', 1920, 281.73, 'D'],
			['X-EEM', 1918, 8.3677, 'D'],
			['X-RSN', 1920, 33.6871, 'C'],
			['ISJ', 1922, 5.77185, 'D'],
			['ISJ', 1923, 6.42034, 'C'],
			['ISJ', 1924, 7.04057, 'C'],
			['ISJ', 1925, 5.22546, 'C'],
			['X-LVU', 1920, 115.987, 'D'],
			['X-LVU', 1921, 349.4, 'D'],
			['X-LTS', 1922, 10, 'C'],
			['X-ROE', 1917, 8.2448, 'D'], // 70 centimes in France; the occupiers’ forced rate gave 8.75
			['X-ROE', 1918, 8.5853, 'D'],
			['X-ROE', 1943, 191.99, 'D'],
			['X-MAR', 1918, 1.12385, 'D'],
			['X-MAR', 1919, 1.46177, 'D'],
			['X-ALF', 1926, 5.18262, 'C'],
			['X-LUR', 1941, 25, 'D']
		] as const) {
			near(at(id, y).value!, v, 1e-3);
			expect(at(id, y).tier, `${id} ${y}`).toBe(tier);
		}
		// Colombia's silver peso by its metal (0.900 fine, 25 g), after the last published rate.
		for (const [y, v] of [
			[1900, 2.22575],
			[1901, 2.31273],
			[1902, 2.6112],
			[1903, 2.5454],
			[1904, 2.38795]
		] as const) {
			near(at('COP', y).value!, v, 1e-3);
			expect(at('COP', y).tier, `COP ${y}`).toBe('D');
		}
		// With the premium, as in the years on either side.
		near(at('X-ROE', 1941).value!, 201.265, 1e-5);
	});
	it('Serbia, Romania and Morocco in the First World War, and Liberia’s last paper (R-014)', () => {
		for (const [id, y, v, tier] of [
			['X-RSN', 1914, 5.17063, 'D'], // at par, to July
			['X-RSN', 1915, 6.4783, 'D'], // October: coin at 25% over notes
			['X-RSN', 1916, 7.1596, 'D'], // the bank's own 72 drachmas for 100
			['X-RSN', 1917, 6.2114, 'C'], // 8.15 drachmas for 10 in Greece
			['X-RSN', 1918, 6.3059, 'C'],
			['X-ROE', 1915, 6.2654, 'C'], // 29.8 lei to the pound, not the official 25.25
			['X-ROE', 1916, 6.3367, 'D'],
			['X-MAR', 1914, 1.34436, 'C'], // 130 pesetas hassani for 100 francs
			['X-MAR', 1915, 1.48263, 'C'],
			['X-MAR', 1916, 1.4833, 'C'],
			['X-MAR', 1917, 1.35832, 'C'],
			['X-MAR', 1920, 1.39024, 'D'], // bought back at ten francs the rial
			['ISJ', 1920, 6.29327, 'C'],
			['ISJ', 1921, 6.4503, 'D'] // an estimate; the banks' par with Denmark gave 5.69 (R-169)
		] as const) {
			near(at(id, y).value!, v, 1e-3);
			expect(at(id, y).tier, `${id} ${y}`).toBe(tier);
		}
		for (const [y, v] of [
			[1903, 2],
			[1906, 1.81818]
		] as const) {
			const r = run(1, 'X-LRL', y, 'USD', y, 'cti');
			near(1 / amount(r), v, 1e-4);
			expect(r).toMatchObject({ tier: 'D' });
		}
	});
	it('the Baltic currencies in 1940, as New York quoted them (R-014, 2026-12-25)', () => {
		for (const [id, cents] of [
			['X-LTS', 16.69], // was 5.52 to the dollar, now 5.99
			['X-LVT', 18.52],
			['X-EER', 23.98]
		] as const) {
			near(at(id, 1940).value!, 100 / cents, 1e-5);
			expect(at(id, 1940).tier, id).toBe('B');
		}
		// 1941 to March: the rouble's official 5.30, at each one's fixed rate; the rouble has none itself.
		for (const [id, v] of [
			['X-LTS', 5.3 / 0.9],
			['X-LVT', 5.3],
			['X-EER', 4.24]
		] as const) {
			near(at(id, 1941).value!, v, 1e-5);
			expect(at(id, 1941).tier, id).toBe('D');
		}
	});
	it('the Estonian mark, 1918–27, from Tallinn (R-014, 2026-12-25)', () => {
		for (const [y, v, tier] of [
			[1918, 8.3677, 'D'],
			// Twelve months of the free pound over New York's (Eesti Majandus, 1921, no. 1, p. 2).
			[1919, 43.263, 'D'],
			[1920, 218.18, 'D'], // was 190.8, from Norway's percentages
			// An index, in marks by the first four months of 1922.
			[1921, 351.507, 'C'],
			[1922, 340, 'B'],
			[1923, 345, 'B'],
			[1924, 389, 'B'],
			[1927, 372, 'B']
		] as const) {
			near(at('X-EEM', y).value!, v, 1e-3);
			expect(at('X-EEM', y).tier, `X-EEM ${y}`).toBe(tier);
		}
	});
	it('dates Bulgaria’s 250% premium and keeps its 1945 rate', () => {
		expect(at('BGO', 1945)).toMatchObject({ value: 82.4, tier: 'D' });
		expect(at('BGO', 1945).note).toMatch(/From 14 December .* premium of 250%/);
	});
	it('says how far the black market was from the new dinar’s peg in 1994', () => {
		expect(at('YUM', 1994).note).toMatch(/20–30% more/);
		expect(at('YUM', 1995).note).toMatch(/often worth less/);
	});
	it('takes Yugoslavia’s prices back to 1952 at C, 1951 left out', () => {
		const s = history.cpi['YU']!;
		expect(s.start).toBe(1952);
		const v = (y: number) => s.values[y - s.start]!;
		near(v(1953) / v(1956), 78 / 92, 1e-4);
		near(v(1955) / v(1956), 86 / 92, 1e-4);
		near(v(1952) / v(1953), 0.95, 1e-4);
		near(v(1956), 29.6429, 1e-5); // unchanged
		expect(s.segments[0]![3]).toBe('C');
	});
});

describe('golden: France 1946–49 and Israel 1952–55 (R-011, 2026-12-11)', () => {
	const at = (id: string, y: number) => {
		const s = history.fx[id]!;
		const seg = s.segments.find(([from, to]) => from <= y && y <= to)!;
		return {
			value: s.values[y - s.start],
			source: history.sources[seg[2]]!.id,
			tier: seg[3],
			note: history.notes?.[seg[4]!] ?? ''
		};
	};
	it('takes the Fed’s free franc for 1948–49 at B, with the official rate in the note', () => {
		// 1947 at the black market's rate since R-174; the official one was 119.
		expect(at('X-FRR', 1947)).toMatchObject({ source: 'reinhart-parallel', tier: 'D' });
		near(at('X-FRR', 1948).value!, 100 / 0.324, 1e-6);
		near(at('X-FRR', 1949).value!, 100 / 0.3017, 1e-6);
		expect(at('X-FRR', 1949)).toMatchObject({ source: 'fed-bms-1941-1970', tier: 'B' });
		expect(at('X-FRR', 1949).note).toMatch(/official rate averaged 0\.4671 cents/);
	});
	it('weights Israel’s exporter’s and importer’s formal rates by trade, at B', () => {
		for (const [y, v] of [
			[1952, 0.694972],
			[1953, 0.888317],
			[1954, 1.54261],
			[1955, 1.8]
		] as const) {
			expect(at('ILP', y)).toMatchObject({ value: v, source: 'michaely-fx', tier: 'B' });
		}
		expect(at('ILP', 1953).note).toMatch(/importer's rate \(0\.83\) and the exporter's \(1\.163\)/);
		expect(at('ILP', 1956).source).toBe('imf-fx');
	});
});

describe('golden: Poland’s and Hungary’s controlled rates (R-003, 2026-12-10)', () => {
	const at = (id: string, y: number) => {
		const s = history.fx[id]!;
		const seg = s.segments.find(([from, to]) => from <= y && y <= to)!;
		return { value: s.values[y - s.start], tier: seg[3], note: history.notes?.[seg[4]!] ?? '' };
	};
	it('rates Poland 1979–84 C (1982 D) with the World Bank’s black-market comparison', () => {
		expect(at('PLZ', 1979)).toMatchObject({ value: 33.2, tier: 'C' });
		expect(at('PLZ', 1984)).toMatchObject({ value: 113.24, tier: 'C' });
		expect(at('PLZ', 1982).tier).toBe('D');
		expect(at('PLZ', 1983).note).toMatch(/about four times the official rate/);
	});
	it('rates Hungary 1968–90 C, and 1991 A', () => {
		expect(at('HUF', 1968)).toMatchObject({ value: 60, tier: 'C' });
		expect(at('HUF', 1975).note).toMatch(/commercial and tourist rates were unified/);
		expect(at('HUF', 1983).note).toMatch(/Black market for U.S. dollars/);
		expect(at('HUF', 1990).tier).toBe('C');
		expect(at('HUF', 1991).tier).toBe('A');
	});
});

describe('golden: Liberia’s dollar, 1985–97 (R-016, 2026-12-10)', () => {
	it('rates the parity C from 1985, the war years’ market rate C and 1997’s B', () => {
		expect(run(1000, 'LRD', 1985, 'USD', 1985, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		expect(run(1000, 'LRD', 1984, 'USD', 1984, 'cti')).toMatchObject({ ok: true, tier: 'A' });
		for (const [y, usd, tier] of [
			[1995, 20.0649, 'C'],
			[1996, 21.3504, 'C'],
			[1997, 1000 / 50.57, 'B']
		] as const) {
			const r = run(1000, 'LRD', y, 'USD', y, 'cti');
			expect(amount(r)).toBeCloseTo(usd, 3);
			expect(r.ok && r.tier).toBe(tier);
		}
	});

	it('uses the market rate from 1986 to 1994, not the nominal parity (2026-12-24)', () => {
		for (const [y, perUsd, tier] of [
			[1986, 1.4, 'C'],
			[1987, 1.5, 'C'],
			[1988, 2.1, 'C'],
			[1989, 2.4, 'C'],
			[1990, 5, 'D'],
			[1991, 8, 'C'],
			[1992, 6.5, 'C'],
			[1993, 36, 'D'],
			[1994, 47, 'D']
		] as const) {
			const r = run(1000, 'LRD', y, 'USD', y, 'cti');
			near(amount(r), 1000 / perUsd, 1e-4);
			expect(r.ok && r.tier).toBe(tier);
		}
	});
});

describe('golden: Taiwan’s official consumer prices (R-023, 2026-12-10)', () => {
	it('uses the statistics office’s index from 1959: B to 1980, A after', () => {
		const t = (a: number, b: number) => run(100, 'TWD', a, 'TWD', b, 'itc');
		near(amount(t(1959, 2025)), 1036.9, 1e-4);
		expect(t(1959, 2025)).toMatchObject({ ok: true, tier: 'B' });
		near(amount(t(1980, 1981)), 116.33, 1e-4);
		expect(t(1981, 2025)).toMatchObject({ ok: true, tier: 'A' });
		// The national-accounts deflator before 1959 keeps its year-on-year changes.
		near(amount(t(1951, 1958)), 200.23, 1e-4);
		expect(t(1951, 1958)).toMatchObject({ ok: true, tier: 'C' });
	});
});

describe('golden: Italy 1895–1902 and the koruna in 1946 (R-020, 2026-12-10)', () => {
	const tierAt = (s: { segments: [number, number, number, string, ...unknown[]][] }, y: number) =>
		s.segments.find((g) => g[0] <= y && y <= g[1])?.[3];

	it('bridges Clio Infra’s gap with Istat’s index, keeping the ratios either side', () => {
		const l = (a: number, b: number) => run(100, 'ITL', a, 'ITL', b);
		near(amount(l(1893, 1895)), 98.8885, 1e-5);
		near(amount(l(1902, 1904)), 103.4089, 1e-5);
		near(amount(l(1895, 1902)), (100 * 0.877) / 0.892, 1e-5);
		near(amount(l(1902, 1895)), (100 * 0.892) / 0.877, 1e-5);
		near(amount(l(1896, 1901)), 99.4369, 1e-5);
		expect(l(1890, 1910)).toMatchObject({ ok: true, tier: 'C' });
	});

	it('settles the falls a second series confirms, and starts Bulgaria’s state prices in 1952 (R-007, R-020)', () => {
		const at = (e: string, y: number) => {
			const c = history.cpi[e]!;
			return { value: c.values[y - c.start], tier: tierAt(c, y) };
		};
		const ratio = (e: string, a: number, b: number) => at(e, b).value! / at(e, a).value!;
		// Siam's yearbooks: export rice down 21% in 1913; Bangkok's food at 235 in 1919 and 128 in 1920.
		near(ratio('TH', 1912, 1913), 0.758, 0.005);
		expect(at('TH', 1913).tier).toBe('C');
		near(ratio('TH', 1915, 1920), 1.28, 0.05);
		expect(at('TH', 1919).tier).toBe('D');
		expect(at('TH', 1920).tier).toBe('C');
		expect(at('TH', 1931).tier).toBe('C'); // rice in London, below
		// The Banco de la República's paper: down 19% and 26% in 1921, and 21.7% in 1930.
		expect(at('CO', 1921).tier).toBe('C');
		expect(at('CO', 1930).tier).toBe('B');
		expect(at('CO', 1902).tier).toBe('D');
		// Bulgaria's yearbook for 1956, p. 77: 93.2 in 1953, 1952 = 100.
		near(ratio('BG', 1952, 1953), 0.932, 1e-5);
		// D, as the join to earlier prices is an estimate.
		expect(at('BG', 1952).tier).toBe('D');
		// 1948–51 are filled from a chart (R-020, 2026-12-24).
		expect(at('BG', 1951)).toMatchObject({ tier: 'D' });
		// Joined to 1939 by 80 goods' prices in the same yearbook (pp. 78–79): 12.78 times, in old leva.
		expect(history.cpi.BG!.breaks).toBeUndefined();
		near(ratio('BG', 1939, 1952), 12.78, 1e-4);
		expect(run(100, 'BGO', 1939, 'BGN', 2020)).toMatchObject({ ok: true, tier: 'D' });
	});

	it('gives Greece Mitrofanis’s price index before 1914 (R-007)', () => {
		const gr = history.cpi.GR!;
		const v = (y: number) => gr.values[y - gr.start]!;
		// Dertilis, table 6.1: 1914 = 100.
		for (const [y, index] of [
			[1833, 61],
			[1855, 71],
			[1856, 73],
			[1882, 85],
			[1883, 84],
			[1901, 100],
			[1902, 99],
			[1909, 93],
			[1910, 89],
			[1913, 104]
		] as const)
			near(v(y) / v(1914), index / 100, 1e-5);
		expect(tierAt(gr, 1902)).toBe('C');
	});

	it('gives the koruna its official 50 to the dollar in 1946, at C', () => {
		const r = run(1000, 'X-CSR', 1946, 'USD', 1946, 'cti');
		near(amount(r), 20, 1e-9);
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		// Restored on 1 November 1945, at the rate fixed on 21 October (BIS, 16th report, p. 38).
		const first = run(1000, 'X-CSR', 1945, 'USD', 1945, 'cti');
		near(amount(first), 20, 1e-9);
		expect(first).toMatchObject({ ok: true, tier: 'C' });
		near(amount(run(1000, 'X-CSR', 1947, 'USD', 1947, 'cti')), 20, 1e-9);
	});
});

describe('golden: changeover dates from the laws and central banks (R-005, 2026-12-10)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((l) => l.from === from && l.to === to)!;

	it('dates and rates the seven checked changeovers', () => {
		for (const [from, to, date, tier] of [
			['AON', 'AOR', '1995-07-01', 'A'],
			['ALK', 'ALL', '1965-08-16', 'A'],
			['X-DZF', 'DZD', '1964-04-10', 'A'],
			['MLF', 'XOF', '1984-06-01', 'A'],
			['X-BSP', 'BSD', '1966-05-25', 'A'],
			['GHC', 'GHS', '2007-07-01', 'A'],
			['X-GHD', 'GHC', '1967-02-23', 'A']
		] as const)
			expect(link(from, to)).toMatchObject({ date, tier });
		expect(link('X-GHD', 'GHC').note).toMatch(/17 February 1967/);
	});

	it('keeps the ratios', () => {
		near(amount(run(100, 'ALK', 1965, 'ALL', 1965)), 10, 1e-9);
		near(amount(run(100, 'X-DZF', 1964, 'DZD', 1964)), 100, 1e-9);
	});

	it('dates and rates changeovers from laws, central banks and the IMF (R-006)', () => {
		for (const [from, to, date, ratio, tier] of [
			['CSK', 'CZK', '1993-02-08', 1, 'A'],
			['CSK', 'SKK', '1993-02-08', 1, 'A'],
			['ARA', 'ARS', '1992-01-01', 10_000, 'A'],
			['X-BRS', 'BRZ', '1942-11-01', 1000, 'A'],
			['X-PLM', 'X-PLL', '1924-04-29', 1_800_000, 'A'],
			['GWE', 'GWP', '1976-02-28', 1, 'A'],
			['BRZ', 'BRB', '1967-02-13', 1000, 'A'],
			['X-MWP', 'MWK', '1971-02-15', 0.5, 'A'],
			['MGF', 'MGA', '2005-01-01', 5, 'A'],
			['UGS', 'UGX', '1987-05-15', 100, 'A'],
			['X-LYP', 'LYD', '1971-09-01', 1, 'A'],
			['X-CNR', 'CNY', '1955-03-01', 10_000, 'A'],
			['X-SUB', 'X-SUL', '1947-12-16', 10, 'C']
		] as const)
			expect(link(from, to)).toMatchObject({ date, ratio, tier });
		// The decree gives only the day; the central bank's history of the forint gives the ratio.
		expect(link('X-HUP', 'HUF')).toMatchObject({ ratio: 4e29, date: '1946-08-01', tier: 'A' });
	});

	it('dates the guaraní from the day its decree-law took effect, not its signing (R-113)', () => {
		expect(link('X-PYP', 'PYG')).toMatchObject({
			date: '1943-11-07',
			ratio: 100,
			tier: 'A',
			source: 'lineage-py-regimen-1943'
		});
	});

	it('takes changeovers from the laws themselves (R-113, second to fourth packets)', () => {
		for (const [from, to, date, ratio, source] of [
			['X-AHK', 'X-CSO', '1919-04-12', 1, 'cs-187-1919'],
			['X-HUK', 'X-HUP', '1927-01-01', 12_500, 'hu-1925-xxxv'],
			['X-LUR', 'LUF', '1944-10-14', 0.8, 'lu-memorial-1944-7'],
			['X-CSO', 'X-CSR', '1945-11-01', 1, 'cs-91-1945'],
			['X-CZB', 'X-CSR', '1945-11-01', 1, 'cs-91-1945'],
			['X-SKS', 'X-CSR', '1945-11-01', 1, 'cs-91-1945'],
			['RUR', 'EEK', '1992-06', 10, 'ee-valuutakomitee-2014'],
			['RUR', 'AZM', '1992-08-15', 10, 'az-48-1992'],
			['RUR', 'KZT', '1993-11-15', 500, 'kz-komissiya-1993'],
			['RUR', 'UZS', '1994-07-01', 1000, 'uz-up-870-1994'],
			['CUC', 'CUP', '2021-01-01', 1 / 24, 'cu-goc-2020-ex73'],
			['X-SYL', 'SYP', '2026-01-01', 100, 'sy-293-2025'],
			['X-FIR', 'FIM', '1963-01-01', 100, 'fi-sp-vuosikirja-1963'],
			['YUN', 'HRD', '1991-12-23', 1, 'hr-odluka-71-1991'],
			['MKN', 'MKD', '1993-05-10', 100, 'mk-nbrm-1993'],
			['SRG', 'SRD', '2004-01-01', 1000, 'sr-sb-2003-89'],
			['VEB', 'VEF', '2008-01-01', 1000, 've-bcv-aviso-2007'],
			['ROL', 'RON', '2005-07-01', 10_000, 'ro-348-2004']
		] as const) {
			expect(link(from, to)).toMatchObject({
				date,
				ratio,
				tier: 'A',
				source: `lineage-${source}`
			});
		}
	});

	it('reaches the euro from the guilder directly, not through the Belgian franc (R-113)', () => {
		// The BIS gives 1953–59 in euros. A display-only link once led there at 18.88 guilders, for 32.7
		// to the dollar; the par value was 3.80.
		const at = (s: { start: number; values: (number | null)[] }, y: number) =>
			s.values[y - s.start];
		for (let y = 1953; y <= 1959; y++) {
			near(at(history.fx['NLG']!, y)!, 3.8, 0.01);
			near(at(history.fx['BEF']!, y)!, 50, 0.01);
		}
	});

	it('takes changeovers from the IMF’s reports of the time (R-113, 2026-12-18)', () => {
		for (const [from, to, date, ratio, tier] of [
			['RUR', 'TMM', '1993-11-01', 500, 'A'],
			['RUR', 'AMD', '1993-11-22', 200, 'A'],
			['X-LAL', 'LAK', '1979-12-10', 100, 'A'],
			['AOK', 'AON', '1990-09-25', 1, 'A'],
			['ETB', 'ERN', '1997-11-08', 1, 'A'],
			['ZAR', 'NAD', '1993-09-15', 1, 'A'],
			['ZAR', 'LSL', '1980-01-22', 1, 'A'],
			['X-GHD', 'GHC', '1967-02-23', 1.2, 'A'],
			['X-JMP', 'JMD', '1969-09-08', 0.5, 'A'],
			['X-ZMP', 'ZMK', '1968-01-16', 0.5, 'A'],
			['GBP', 'BMD', '1970-02-06', 100 / 240, 'A'],
			['X-XMB', 'MYR', '1967-06-12', 1, 'A'],
			['X-XMB', 'SGD', '1967-06-12', 1, 'A'],
			['X-XMB', 'BND', '1967-06-12', 1, 'A'],
			['MVP', 'MVR', '1981-07-01', 1, 'A'],
			['X-DZR', 'X-DZF', '1960-01-01', 100, 'A'],
			['X-NIR', 'NIC', '1988-02-15', 1000, 'A'],
			['X-XWD', 'XCD', '1965-10-06', 1, 'A'],
			['X-XWD', 'GYD', '1965-11-15', 1, 'A'],
			['X-NZP', 'NZD', '1967-07-10', 0.5, 'A'],
			['X-BSP', 'BSD', '1966-05-25', 0.35, 'A'],
			['X-EAS', 'YDD', '1965-04-01', 20, 'B'],
			['X-GUR', 'BHD', '1965-10-16', 10, 'B'],
			['X-PAP', 'JOD', '1950-07-01', 1, 'B'],
			['RUR', 'LVR', '1992', 1, 'A'],
			['RUR', 'BYB', '1994', 10, 'B']
		] as const) {
			expect(link(from, to)).toMatchObject({ date, ratio, tier });
			// Where the report gives only the day, it stands beside the source of the ratio.
			const imf = [link(from, to).source, ...(link(from, to).seeAlso ?? []).map((r) => r.title)];
			expect(imf.join(' ')).toMatch(/imf-a|International Monetary Fund/);
		}
	});

	it('takes changeovers from laws and central banks’ own histories (R-113, fifth to seventh packets)', () => {
		for (const [from, to, date, ratio, source] of [
			['AUD', 'PGK', '1975-04-19', 1, 'rba-ar-1975-png'],
			['ZAR', 'BWP', '1976-08-23', 1, 'bw-bob-currency'],
			['XOF', 'X-GNR', '1960-03-01', 1, 'gn-bcrg-revue-2022'],
			['X-GNR', 'GNS', '1972-10-02', 10, 'gn-bcrg-revue-2022'],
			['X-FJP', 'FJD', '1969-01-13', 0.5, 'fj-rbf-50-years'],
			['X-FRR', 'XPF', '1945-12-25', 2.4, 'fr-ieom-cfp-2014'],
			['USD', 'DOP', '1947-10-13', 1, 'do-ley-monetaria-1528'],
			['ZWD', 'X-ZWN', '2006-08-01', 1000, 'zw-si-199-2006'],
			['X-ZWN', 'ZWR', '2008-08-01', 1e10, 'zw-si-109-2008'],
			['X-AOE', 'AOK', '1977-01-08', 1, 'ao-lei-71a-1976'],
			['X-DEP', 'X-DER', '1924-10-11', 1e12, 'bundesbank-historical-amounts'],
			['MZE', 'MZM', '1980-06-16', 1, 'mz-lei-3-1980'],
			['X-PTR', 'PTE', '1911-05-22', 1000, 'pt-dg-122-1911'],
			['X-AHG', 'X-AHK', '1892-08-11', 0.5, 'at-krone-1892'],
			['X-NOR', 'NOK', '1875-04-17', 0.25, 'no-nb-smu'],
			['X-NIP', 'X-NIR', '1912-03-20', 12.5, 'ni-conversion-1912'],
			['X-ATK', 'X-ATC', '1925-01-01', 10_000, 'at-schilling-1924'],
			['X-AOM', 'X-AOP', '1914-01-01', 1000, 'pt-dg-219-1913'],
			['X-CVR', 'CVE', '1914-01-01', 1000, 'pt-dg-219-1913'],
			['X-GWR', 'GWE', '1914-01-01', 1000, 'pt-dg-219-1913'],
			['X-MZR', 'MZE', '1914-01-01', 1000, 'pt-dg-219-1913'],
			['X-STR', 'X-STE', '1914-01-01', 1000, 'pt-dg-219-1913']
		] as const)
			expect(link(from, to)).toMatchObject({ date, ratio, tier: 'A', source: `lineage-${source}` });
		// The Central Bank of Iraq's 13.33 rupees, not Wikipedia's 11.
		near(link('INR', 'IQD').ratio, 40 / 3, 1e-9);
		expect(link('INR', 'IQD')).toMatchObject({ tier: 'B', source: 'lineage-iq-cbi-history' });
		// Guyana's dollar followed the West Indian dollar, not the East Caribbean one.
		expect(history.lineage.some((x) => x.from === 'XCD' && x.to === 'GYD')).toBe(false);
	});

	it('settles the remaining links: the cruzado from its decree, the others as their sources date them', () => {
		for (const [from, to, date, tier] of [
			['BRB', 'BRC', '1986-02-28', 'A'],
			['ZRZ', 'ZRN', '1993-10-22', 'A'],
			['GQE', 'XAF', '1985-01-01', 'A'],
			['X-SRP', 'X-RNP', '1956', 'B'],
			['MTP', 'MTL', '1972-05-16', 'B'],
			['SDD', 'SDG', '2007-01-10', 'A'],
			['SDP', 'SDD', '1992-03', 'B']
		] as const)
			expect(link(from, to)).toMatchObject({ date, tier });
		expect(link('BRB', 'BRC').source).toBe('lineage-br-dl-2283-1986');
		expect(link('ZRZ', 'ZRN').note).toMatch(/Amendment 67/);
		expect(link('GQE', 'XAF').source).toBe('lineage-imf-areaer-1986');
		near(amount(run(1000, 'BRB', 1986, 'BRC', 1986)), 1, 1e-9);
	});
});

describe('golden: Gibraltar’s retail prices (R-021, 2026-12-10)', () => {
	it('converts Gibraltar pounds over time with the Index of Retail Prices, at B', () => {
		const g = (a: number, b: number) => run(100, 'GIP', a, 'GIP', b);
		near(amount(g(2024, 2025)), 102.82, 1e-4);
		near(amount(g(1974, 2025)), 1013.3, 1e-4);
		expect(g(1974, 2025)).toMatchObject({ ok: true, tier: 'B' });
		expect(run(100, 'GIP', 1973, 'GIP', 2025).ok).toBe(false);
		// The pound's parity with sterling is unchanged.
		near(amount(run(100, 'GIP', 2025, 'GBP', 2025, 'cti')), 100, 1e-9);
	});
});

describe('golden: Bermuda’s own prices, and France’s for Monaco (R-174, 2027-01-01)', () => {
	const level = (e: string, y: number) => history.cpi[e]!.values[y - history.cpi[e]!.start]!;
	const tierAt = (e: string, y: number) =>
		history.cpi[e]!.segments.find(([from, to]) => from <= y && y <= to)![3];
	it('has Bermuda’s consumer price index from 1961, at B', () => {
		for (const [from, to, change] of [
			// January 1961 = 100, by the quarter: 101.8, 102.3, 102, 103.4 in 1963 and 109.2 to 110.2 in 1967.
			[1961, 1963, 102.375 / 100.275],
			[1963, 1967, 109.925 / 102.375],
			[1967, 1969, 128.625 / 109.925],
			[1971, 1972, 120 / 109],
			[1972, 1981, 257.5 / 116.4],
			[1982, 1991, 185.3 / 120.6],
			[1993, 2002, 136.2 / 109.9],
			[2002, 2005, 116 / 105.3],
			[2006, 2015, 100 / 79.6]
		] as const)
			near(level('BM', to) / level('BM', from), change, 0.002);
		// The means of the months follow the yearly changes the department prints.
		for (const [y, percent] of [
			[2016, 1.5],
			[2017, 1.9],
			[2018, 1.4],
			[2019, 1.0],
			[2020, 0],
			[2021, 1.5],
			[2022, 4.0],
			[2023, 3.3],
			[2024, 1.9],
			[2025, 2.0]
		] as const)
			expect(Math.abs((level('BM', y) / level('BM', y - 1) - 1) * 100 - percent)).toBeLessThan(
				0.12
			);
		for (const y of [1961, 1972, 1990, 2005, 2025]) expect(tierAt('BM', y)).toBe('B');
		// No index was kept in 1960, which ended at the index's 100: the deflator puts the year just below.
		expect(tierAt('BM', 1960)).toBe('C');
		near(level('BM', 1960) / level('BM', 1961), 0.9907, 0.0005);
	});

	it('takes Bermuda back to 1939 by its wartime index and American prices, at D', () => {
		near(level('BM', 1947) / level('BM', 1939), (187.06 + 197.1) / 200, 1e-4);
		near(level('BM', 1946) / level('BM', 1939), (158.39 + 187.06) / 200, 1e-4);
		near(level('BM', 1955) / level('BM', 1960), level('US', 1955) / level('US', 1960), 1e-4);
		near(level('BM', 1947) / level('BM', 1960), level('US', 1947) / level('US', 1960), 1e-4);
		for (const y of [1939, 1946, 1947, 1948, 1959]) expect(tierAt('BM', y)).toBe('D');
		// No figures were found for the war years between.
		expect(level('BM', 1942)).toBeNull();
	});

	it('moves Monaco’s prices as France’s, at C', () => {
		for (const y of [1960, 1965, 1970, 1990, 2004, 2025]) {
			near(level('MC', y) / level('MC', 2010), level('FR', y) / level('FR', 2010), 1e-6);
			expect(tierAt('MC', y)).toBe('C');
		}
	});
});

describe('golden: South Vietnam’s piastre and the royal Lao kip (R-024, 2026-12-10)', () => {
	it('converts at the official rates, at C', () => {
		const p = run(1180, 'X-SVP', 1967, 'USD', 1967, 'cti');
		near(amount(p), 10, 1e-9);
		expect(p).toMatchObject({ ok: true, tier: 'C' });
		const k = run(2400, 'X-LRK', 1966, 'USD', 1966, 'cti');
		near(amount(k), 10, 1e-9);
		expect(k).toMatchObject({ ok: true, tier: 'C' });
		near(amount(run(350, 'X-SVP', 1958, 'USD', 1958, 'cti')), 10, 1e-9);
	});

	it('gives the kip’s years of change by days (R-024, 2026-12-24)', () => {
		const kip = (y: number) => run(1, 'USD', y, 'X-LRK', y, 'cti');
		near(amount(kip(1958)), (282 * 35 + 83 * 80) / 365, 1e-6); // 45.23
		near(amount(kip(1972)), (100 * 240 + 266 * 605) / 366, 1e-6); // 505.3
		near(amount(kip(1973)), 605, 1e-6);
		near(amount(kip(1976)), 1200, 1e-6); // the first half-year
		expect(kip(1973)).toMatchObject({ tier: 'C' });
		near(amount(kip(1975)), (89 * 600 + 276 * 750) / 365, 1e-6); // 713.4
		expect(kip(1975)).toMatchObject({ tier: 'C' });
	});

	it('values North Vietnam’s two đồng and the first won of 1958 (R-024, 2026-12-24)', () => {
		const rate = (id: string, y: number) => run(1, 'USD', y, id, y, 'cti');
		near(amount(rate('X-VNO', 1958)), 2941.18, 1e-4); // 1,000 to 1.36 roubles, at 4 to the dollar
		near(amount(rate('X-VNH', 1965)), 2.944, 1e-3); // 100 to 30.60 roubles, at 1.11 dollars each
		near(amount(rate('X-KPA', 1958)), 120.12, 1e-4); // 100 to 3.33 roubles
		for (const [id, y] of [
			['X-VNO', 1958],
			['X-VNH', 1965],
			['X-KPA', 1958]
		] as const)
			expect(rate(id, y)).toMatchObject({ ok: true, tier: 'C' });
		expect(rate('X-VNO', 1955)).toMatchObject({ ok: true, tier: 'D' }); // R-174
		expect(rate('X-VNH', 1972)).toMatchObject({ ok: true, tier: 'D' }); // R-174
		// Not on the South's prices.
		expect(run(1, 'X-VNH', 1960, 'X-VNH', 1965).ok).toBe(false);
		const vn = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to)?.ratio;
		expect([vn('X-VNO', 'X-VNH'), vn('X-VNH', 'VNN'), vn('X-VNL', 'VNN')]).toEqual([1000, 1, 0.8]);
	});
});

describe('golden: the remaining Asian gaps and the afghani (R-013, R-106, 2026-12-17)', () => {
	const rate = (id: string, y: number) => {
		const r = run(1, 'USD', y, id, y, 'cti');
		return { value: amount(r), tier: r.ok ? r.tier : undefined };
	};

	it('the Indochinese piastre of 1917–30, from the colony’s yearbooks', () => {
		near(rate('X-ICP', 1926).value, 1.84, 1e-5);
		near(rate('X-ICP', 1920).value, 5.18 / 4.19, 1e-5);
		expect([rate('X-ICP', 1926).tier, rate('X-ICP', 1920).tier]).toEqual(['A', 'B']);
	});

	it('Nepal’s market rate against the Indian rupee, with estimates for its three missing years', () => {
		const r = run(1, 'INR', 1946, 'NPR', 1946);
		near(amount(r), 0.71, 1e-5);
		expect(r).toMatchObject({ tier: 'C' });
		for (const y of [1935, 1936, 1940])
			expect(run(1, 'INR', y, 'NPR', y, 'cti'), String(y)).toMatchObject({ tier: 'D' }); // R-174
	});

	it('the afghani at the official rates the IMF printed, not its dataset’s', () => {
		for (const [y, v] of [
			[1952, 16.8],
			[1977, 45],
			[1984, 50.6]
		] as const)
			near(rate('AFA', y).value, v, 1e-4);
	});

	it('the pataca at par with the Hong Kong dollar, 1936–41 and 1946–49 (R-107)', () => {
		for (const y of [1937, 1948]) {
			const r = run(1, 'MOP', y, 'HKD', y);
			near(amount(r), 1, 0.001);
			expect(r).toMatchObject({ tier: 'C' });
		}
		near(rate('MOP', 1937).value, 20.3 / 6.2, 0.02); // the UN's trade values, 3.274
		expect(rate('MOP', 1943).tier).toBe('D');
	});

	it("the Hong Kong dollar from its silver in 1912–15 and 1919–20, and Egypt's tariff in 1891–92", () => {
		// US Mint, report for 1921, p. 138: 371¼ grains of silver were worth $0.42780 in 1914.
		near(rate('HKD', 1914).value, 24.0566 / (0.4278 * 24.44), 1e-4);
		expect(rate('HKD', 1914).tier).toBe('C');
		near(rate('HKD', 1920).value, 24.0566 / (0.78844 * 24.44), 1e-4);
		expect(rate('HKD', 1920).tier).toBe('D');
		near(rate('MOP', 1914).value, rate('HKD', 1914).value, 1e-4);
		near(amount(run(1, 'GBP', 1891, 'EGP', 1891)), 0.975, 0.001);
	});

	it('the riel of 1974 over the whole year, not to August (R-107)', () => {
		near(rate('X-KHL', 1974).value, 689.2, 1e-4);
		expect(rate('X-KHL', 1974).tier).toBe('C');
	});

	it('Macau’s retail prices stand alone, 1939–1952 (R-112)', () => {
		const r = run(100, 'MOP', 1939, 'MOP', 1947);
		near(amount(r), 551, 1e-4);
		expect(r).toMatchObject({ tier: 'D' }); // prices more than doubled in 1941
		expect(run(100, 'MOP', 1939, 'MOP', 1944)).toMatchObject({ ok: true, tier: 'D' });
		expect(run(100, 'MOP', 1949, 'MOP', 1952)).toMatchObject({ ok: true, tier: 'C' });
		expect(run(100, 'MOP', 1952, 'MOP', 1990).ok).toBe(false); // no index for 1953–1987
	});

	it('prices in Portugal’s African colonies, 1939–1978 (R-114)', () => {
		for (const [id, from, to, value, tier] of [
			['CVE', 1939, 1953, 213, 'C'],
			['CVE', 1970, 1977, 303, 'B'],
			['CVE', 1978, 1980, 126.061, 'D'], // 1979 is an estimate
			['MZE', 1939, 1953, 205, 'C'],
			['MZE', 1970, 1976, 172, 'B'],
			['GWE', 1939, 1952, 254, 'C'],
			['X-STE', 1946, 1953, (100 * 167) / 195, 'C'],
			['X-STE', 1940, 1953, (100 * 167) / 107, 'D'], // nothing for 1941–1943
			['X-AOE', 1958, 1961, 101, 'B'],
			['X-AOE', 1958, 1962, 107, 'C']
		] as const) {
			const r = run(100, id, from, id, to);
			near(amount(r), value, 1e-4);
			expect(r, `${id} ${from}–${to}`).toMatchObject({ ok: true, tier });
		}
		expect(run(100, 'CVE', 1939, 'CVE', 2020)).toMatchObject({ ok: true, tier: 'D' });
		expect(run(100, 'MZE', 1976, 'MZM', 1985).ok).toBe(false); // 1977–79 have only an assumed 2% a year
		expect(history.places?.AO).toEqual([
			{ from: 1939, to: 1962, place: 'Luanda', kind: 'city', measure: 'basket' }
		]);
	});

	it('years the IMF’s months cover only in part, over the whole year (R-111)', () => {
		for (const [id, year, value, tier] of [
			['VNN', 1985, 12.06, 'C'], // was 186: months of the new dong
			['VND', 1985, 15, 'C'],
			['UAK', 1992, 241.1, 'D'], // was 631, December's
			['MNT', 1990, 4.31, 'C'],
			['RUR', 1992, 222.1, 'D'],
			['SUR', 1992, 222.1, 'D'],
			['IQD', 2003, 1936, 'B'], // the Central Bank of Iraq's average
			['MDL', 1994, 3.9633, 'D'],
			['STD', 1991, 201.82, 'B'],
			['TWD', 1983, 40.06, 'B']
		] as const) {
			near(rate(id, year).value, value, 1e-4);
			expect(rate(id, year).tier, `${id} ${year}`).toBe(tier);
		}
		// The means of the bank's quarterly market rates confirm the Penn World Table's.
		near(rate('IQD', 2001).value, (1797 + 1898 + 1989 + 2031) / 4, 1e-3);
		near(rate('IQD', 2002).value, (1961 + 1850 + 1930 + 2085) / 4, 1e-3);
		expect(rate('IQD', 2002).tier).toBe('B');
		expect(rate('IQD', 2000).tier).toBe('C');
	});

	it('Bulgaria’s official rate of 1990 is C: most trade paid auction rates (R-111)', () => {
		near(rate('BGL', 1990).value, 2.19053, 1e-4);
		expect(rate('BGL', 1990).tier).toBe('C');
	});

	it('Macau, the two Vietnams and Mongolia', () => {
		near(rate('MOP', 1960).value, 5.75, 1e-3);
		near(rate('X-SVP', 1964).value, 60, 1e-5);
		near(rate('X-SVP', 1971).value, 275, 1e-5);
		near(rate('X-VNL', 1976).value, 1.85, 1e-5);
		near(rate('VNN', 1981).value, 5.755, 1e-3);
		near(rate('MNT', 1946).value, 4.033, 1e-3);
		expect(rate('X-SVP', 1971).tier).toBe('D');
	});

	it('a rough rate for the Republic of Indonesia’s rupiah in 1948, none for Cambodia without money', () => {
		expect(run(1, 'X-IDP', 1948, 'USD', 1948, 'cti')).toMatchObject({ tier: 'E' });
		expect(run(1, 'KHR', 1977, 'USD', 1977, 'cti').ok).toBe(false);
	});
});

describe('golden: the ruble’s 1991 auction rate and the krone before 1875 (R-062, 2026-12-10)', () => {
	it('uses the mean of the 1991 auction rates, at D', () => {
		const r = run(5901.25, 'SUR', 1991, 'USD', 1991, 'cti');
		near(amount(r), 100, 1e-6);
		expect(r).toMatchObject({ ok: true, tier: 'D' });
	});

	it('gives the krone of 1873–74 twice the rigsdaler’s rate, at C', () => {
		for (const y of [1873, 1874]) {
			const k = run(200, 'DKK', y, 'X-DKR', y, 'cti');
			// Six significant figures each way.
			near(amount(k), 100, 1e-5);
			expect(k).toMatchObject({ ok: true, tier: 'C' });
		}
	});
});

describe('golden: prices in Colombia 1931–1937 and Thailand 1938–1960 (R-017)', () => {
	it('follows the Banco de la República’s food prices between the two Colombian indices', () => {
		for (const [from, to, value] of [
			[1931, 1932, 81.4286],
			[1932, 1933, 101.754], // Clio Infra has 138
			[1931, 1937, 130]
		] as const) {
			const r = run(100, 'COP', from, 'COP', to);
			near(amount(r), value, 1e-4);
			expect(r).toMatchObject({ ok: true, tier: 'C' });
		}
		near(amount(run(100, 'COP', 1924, 'COP', 1931)), 76, 1e-5);
	});

	it('follows one Bangkok index from 1938 to the World Bank’s series', () => {
		for (const [from, to, value, tier] of [
			[1941, 1942, 135.115, 'C'],
			[1942, 1943, 127.119, 'D'], // 225 (the UN) against Ingram's 265
			[1944, 1945, 191.915, 'D'], // prices more than doubled in 1944
			[1948, 1960, 159.011, 'B']
		] as const) {
			const r = run(100, 'THB', from, 'THB', to);
			near(amount(r), value, 1e-4);
			expect(r, `${from}–${to}`).toMatchObject({ ok: true, tier });
		}
		// The rice and cloth prices before it are joined at 1938.
		expect(run(100, 'THB', 1925, 'THB', 2020).ok).toBe(true);
	});
});

describe('golden: the Polish złoty of 1944–1950 (R-024, 2026-12-10)', () => {
	it('becomes the new złoty at 100 to 3, the ratio for prices and wages, at C', () => {
		const r = run(100, 'X-PLB', 1950, 'PLZ', 1950);
		near(amount(r), 3, 1e-9);
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		expect(history.lineage.find((l) => l.from === 'X-PLB')).toMatchObject({
			to: 'PLZ',
			date: '1950-10-30',
			tier: 'C'
		});
	});

	it('carries prices across the reform with Poland’s index', () => {
		expect(run(100, 'X-PLB', 1947, 'PLZ', 1955).ok).toBe(true);
		// Par with the Soviet rouble in 1944 and Warsaw's open market in 1945 (R-174), then its own official rates
		// (sources/poland.ts), not the new złoty's 4 carried back.
		expect(history.fx['X-PLB']!.start).toBe(1944);
	});
});

describe('golden: the Falklands and Saint Helena from the ILO yearbooks (R-021, 2026-12-10)', () => {
	const cpiSource = (e: string, y: number) => {
		const s = history.cpi[e]!;
		const seg = s.segments.find(([a, b]) => y >= a && y <= b)!;
		return { source: history.sources[seg[2]]!.id, tier: seg[3] };
	};

	it('Saint Helena 1985 → 2005: 146.3 (1981 = 100) chained to 115.8 (2000 = 100), at B', () => {
		// 1985 to 1988 (1994 edition), 1988 to 1997 (1998), 1997 to 2001 (2006), 2001 to 2005 (2009).
		const chained = (149.5 / 146.3) * (137.4 / 92.7) * (103.5 / 95.4) * (115.8 / 103.5);
		const r = run(100, 'SHP', 1985, 'SHP', 2005);
		near(amount(r), 100 * chained, 1e-6);
		expect(r).toMatchObject({ ok: true, tier: 'B' });
		expect(cpiSource('SH', 1985)).toEqual({ source: 'ilo-ylb', tier: 'B' });
	});

	it('Saint Helena 2008 → 2011 from the UN yearbook, printed on the same base as the ILO’s', () => {
		near(amount(run(100, 'SHP', 2008, 'SHP', 2011)), (100 * 164.1) / 136.5, 1e-5);
		expect(cpiSource('SH', 2011)).toEqual({ source: 'un-syb-2011', tier: 'B' });
		// 2012–23 from the government's own quarters, joined at 2011; 2024 changed to a consumer price index.
		near(
			amount(run(100, 'SHP', 2008, 'SHP', 2023)),
			(100 * 164.1 * 95.9175) / (136.5 * 67.8131),
			1e-5
		);
		expect(cpiSource('SH', 2023)).toEqual({ source: 'sh-inflation', tier: 'B' });
		expect(run(100, 'SHP', 2008, 'SHP', 2024).ok).toBe(false);
	});

	it('the Falklands within each run, but not across 1989, which no edition prints', () => {
		near(amount(run(100, 'FKP', 1975, 'FKP', 1985)), (100 * 260.1 * 150.9) / (147.2 * 100), 1e-6);
		near(amount(run(100, 'FKP', 1992, 'FKP', 2002)), (100 * 141.7) / 111.7, 1e-6);
		expect(run(100, 'FKP', 1985, 'FKP', 1995).ok).toBe(false);
		expect(history.cpi.FK!.breaks).toEqual([1990]);
		expect(cpiSource('FK', 1995)).toEqual({ source: 'ilo-ylb', tier: 'B' });
		// 2003 from the UN yearbook, chained at 2002.
		near(amount(run(100, 'FKP', 2002, 'FKP', 2003)), (100 * 103.2) / 102.0, 1e-6);
		expect(cpiSource('FK', 2003)).toEqual({ source: 'un-syb-2008', tier: 'B' });
	});
});

describe('golden: prices for the livre tournois, from Paris (R-046, 2026-12-11)', () => {
	it('moves livres through time by Paris’s prices, joined to Clio Infra’s France in 1798', () => {
		// Three figures moved on 2026-12-24, when d'Avenel's beef and wine came in (they were left out as
		// francs, but are livres). 115.152 to 116.634: 1750 gained his beef price (index −0.5%), and the
		// refitted levels raised 1780 by 0.8%. 220.764 to 253.826: 1600 gained the Hôtel-Dieu's wine at
		// 13 écus a muid (+12.2%), and 1550 a cheap one (−2.4%). 978.403 to 966.659: 1700 has no row of
		// his, but the refitted levels raised it by 1.2%.
		// Most goods priced from 1727: C. Before, often grain and wine alone: D.
		const late = run(100, 'X-XLT', 1750, 'X-XLT', 1780, 'itc');
		near(amount(late), 116.634, 1e-3);
		expect(late).toMatchObject({ ok: true, tier: 'C' });
		const early = run(100, 'X-XLT', 1550, 'X-XLT', 1600, 'itc');
		near(amount(early), 253.826, 1e-3);
		expect(early).toMatchObject({ ok: true, tier: 'D' });
		// Across the assignats' years, filled between 1790 and 1797: D.
		const across = run(100, 'X-XLT', 1700, 'USD', 2020, 'itc');
		near(amount(across), 966.659, 1e-3);
		expect(across).toMatchObject({ ok: true, tier: 'D' });
		// By its silver, as before.
		near(amount(run(100, 'X-XLT', 1700, 'USD', 2020, 'metal')), 479.753, 1e-3);
		const s = history.cpi.FR!;
		expect(s.start).toBe(1500);
		const seg = s.segments.find(([from, to]) => from <= 1793 && 1793 <= to)!;
		expect([history.sources[seg[2]]!.id, seg[3]]).toEqual(['allen-unger-paris', 'D']);
		expect(history.notes?.[seg[4]!]).toMatch(/assignats/);
	});
	it('keeps 1708 and 1709 at D, as the beef price changes source between them (R-046, 2026-12-24)', () => {
		for (const y of [1708, 1709]) {
			const seg = history.cpi.FR!.segments.find(([from, to]) => from <= y && y <= to)!;
			expect(seg[3]).toBe('D');
			expect(history.notes?.[seg[4]!]).toMatch(/beef price comes from one source in 1708/);
		}
	});
});

describe('golden: the yen before 1897 (R-030, 2026-12-11)', () => {
	const at = (s: { start: number; values: (number | null)[] }, y: number) => s.values[y - s.start];
	const seg = (y: number) => {
		const s = history.fx.JPY!;
		const g = s.segments.find(([from, to]) => from <= y && y <= to)!;
		return [history.sources[g[2]]!.id, g[3]];
	};
	it('fills 1872, which Clio Infra lacks, from the silver yen of 24.26 g, in paper dollars', () => {
		near(at(history.fx.JPY!, 1872)!, 0.869164, 1e-5);
		expect(seg(1872)).toEqual(['us-mint-1912', 'C']);
		// Clio Infra on either side, as before.
		expect(seg(1871)).toEqual(['clio-gbp', 'C']);
		expect(seg(1873)).toEqual(['clio-gbp', 'C']);
	});

	it('is paper money in 1877–85: Clio’s silver yen times what a silver yen cost in paper', () => {
		for (const [y, silver, price, source] of [
			[1877, 0.98352, 1.033, 'shindo-1954'],
			[1881, 1.1109, 1.696, 'shindo-1954'],
			[1882, 1.0991, 1.57, 'droppers-1898'],
			[1885, 1.1786, 1.058, 'droppers-1898']
		] as const) {
			near(at(history.fx.JPY!, y)!, silver * price, 1e-5);
			expect(seg(y)).toEqual([source, 'C']);
		}
		// Silver on either side; notes were exchanged at par from January 1886.
		near(at(history.fx.JPY!, 1876)!, 0.930024, 1e-5);
		near(at(history.fx.JPY!, 1886)!, 1.2671, 1e-5);
	});
});

describe('golden: the Egyptian piastre before the pound (R-024, 2026-12-11)', () => {
	it('converts at Clio Infra’s rate to the pound, times 100, and links to the pound in 1885', () => {
		// 1880: 0.965 pounds of 100 piastres to the pound sterling.
		const r = run(96.5, 'X-EGQ', 1880, 'GBP', 1880, 'cti');
		near(amount(r), 1, 1e-3);
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		const l = history.lineage.find((x) => x.from === 'X-EGQ' && x.to === 'EGP')!;
		expect(l).toMatchObject({ ratio: 100, date: '1885' });
		// Before Clio's rates (1869), the tariff's 97.5 piastres to the sovereign.
		near(amount(run(97.5, 'X-EGQ', 1860, 'GBP', 1860, 'cti')), 1, 1e-3);
		// And in the two years Clio skips.
		for (const y of [1882, 1883])
			expect(run(97.5, 'X-EGQ', y, 'GBP', y, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		near(amount(run(97.5, 'X-EGQ', 1883, 'GBP', 1883, 'cti')), 1, 1e-3);
	});
});

describe('golden: the Canadian pound, Halifax currency (R-024, 2026-12-11)', () => {
	it('converts at Clio Infra’s yearly rate to sterling and links to the dollar in 1858 at $4', () => {
		for (const [year, perPound] of [
			[1770, 1.0776],
			[1812, 0.8682],
			[1850, 1.2377]
		] as const) {
			const r = run(perPound, 'X-CAP', year, 'GBP', year, 'cti');
			near(amount(r), 1, 1e-3);
			expect(r).toMatchObject({ ok: true, tier: 'C' });
		}
		// 1794 is missing in Clio Infra: interpolated, E.
		expect(run(1, 'X-CAP', 1794, 'GBP', 1794, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		const l = history.lineage.find((x) => x.from === 'X-CAP' && x.to === 'CAD')!;
		expect(l).toMatchObject({ ratio: 0.25, date: '1858' });
		// R-024, 2026-12-25: 1760–61 at the Halifax par (McCullough 1983, pp. 83 and 85), and nothing before.
		for (const year of [1760, 1761]) {
			const r = run(10 / 9, 'X-CAP', year, 'GBP', year, 'cti');
			near(amount(r), 1, 1e-3);
			expect(r).toMatchObject({ ok: true, tier: 'C' });
		}
		expect(run(1, 'X-CAP', 1759, 'GBP', 1759, 'cti').ok).toBe(false);
	});
});

describe('golden: Denmark’s rigsdaler courant and Sweden’s riksdaler before 1789 (R-024, 2026-12-11)', () => {
	it('converts the rigsdaler courant at Clio Infra’s yearly rate to sterling, and links it in 1813 at 6', () => {
		for (const [year, perPound] of [
			[1750, 4.841],
			[1789, 6.76]
		] as const) {
			const r = run(perPound, 'X-DKC', year, 'GBP', year, 'cti');
			near(amount(r), 1, 1e-3);
			expect(r).toMatchObject({ ok: true, tier: 'C' });
		}
		const l = history.lineage.find((x) => x.from === 'X-DKC' && x.to === 'X-DKR')!;
		expect(l).toMatchObject({ ratio: 6, date: '1813' });
	});
	it('gives the Swedish riksdaler a rate in 1777–1788, in riksgälds from 1789', () => {
		const r = run(4.09, 'X-SER', 1780, 'GBP', 1780, 'cti');
		near(amount(r), 1, 1e-3);
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		for (const [year, perPound, tier] of [
			[1789, (4.6909 * 55.711) / 52.014, 'C'], // Edvinsson's banco, by his rates on Hamburg
			[1795, (4.0263 * 53.274) / 47.746, 'C'],
			[1797, 4.8834, 'B'],
			[1802, 6.4131, 'B'],
			[1803, 6.7727, 'B'], // Clio Infra's 8.52 is left out
			[1811, 9.6458, 'C'],
			[1825, 17.545, 'B']
		] as const) {
			const s = run(perPound, 'X-SER', year, 'GBP', year, 'cti');
			near(amount(s), 1, 1e-3);
			// 1811 and 1825 go by way of the pound's dollar rate, and take its tier if that is lower.
			expect(s, String(year)).toMatchObject({ ok: true });
			if (year < 1803) expect(s).toMatchObject({ tier });
		}
	});
	it('gives Denmark’s notes their price in 1808–18 and in the years Clio Infra leaves out (R-024)', () => {
		for (const [id, year, perPound] of [
			['X-DKC', 1808, 6.592],
			['X-DKC', 1812, 37.474],
			['X-DKR', 1813, 26.578],
			['X-DKR', 1816, 30.127],
			['X-DKR', 1818, 12.216],
			['X-DKR', 1830, 9.551],
			['X-DKR', 1847, 8.843]
		] as const) {
			const r = run(perPound, id, year, 'GBP', year, 'cti');
			near(amount(r), 1, 1e-3);
			expect(r).toMatchObject({ ok: true, tier: year === 1813 ? 'D' : 'C' });
		}
		// The West Indian rigsdaler doesn't follow the falling notes: it keeps its silver (R-136).
		for (const year of [1808, 1812, 1816])
			near(amount(run(1, 'X-VIR', year, 'XAG', year, 'cti')) * 31.1034768, 0.64 * 25.28, 1e-3);
	});
});

describe('golden: the old Polish złoty by its silver (R-024, 2026-12-11)', () => {
	it('has 2.784 g in the Duchy of Warsaw and about 2.7 g in Congress Poland, 30 grosz before', () => {
		const s = history.fx['X-PLO']!;
		const per = (y: number) => s.anchors!.find((a) => Math.abs(y - a.year) <= a.span)!.value;
		near(per(1810), 31.1035 / 2.784, 1e-3);
		near(per(1830), 31.1035 / 2.7, 1e-3);
		expect(run(100, 'X-PLO', 1830, 'GBP', 1830, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		// Before 1807, 30 of Jacks's grosz (Allen–Unger): Poznań's 0.77 g, Lwów's 0.101 g, C;
		// 1772–1806 bridged, E (R-024, 2026-12-15).
		near(per(1550), 31.1035 / (0.77 * 30), 1e-3);
		near(per(1730), 31.1035 / (0.101 * 30), 1e-3);
		expect(run(100, 'X-PLO', 1550, 'GBP', 1550, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		// The last king's coins: 80, 83½ and 84½ to the Cologne mark, then 84 under Prussia (R-200).
		for (const [year, count] of [
			[1772, 80],
			[1786, 80],
			[1790, 83.5],
			[1795, 84.5],
			[1798, 84]
		] as const) {
			const r = run(1, 'X-PLO', year, 'XAG', year, 'cti');
			expect(r, `${year}`).toMatchObject({ ok: true, tier: 'C' });
			near(amount(r) * 31.1034768, 233.856 / count, 1e-4);
		}
		// 84 to the Cologne mark in Prussian Warsaw (R-174).
		expect(run(100, 'X-PLO', 1800, 'GBP', 1800, 'cti')).toMatchObject({ ok: true, tier: 'C' });
		near(amount(run(1, 'X-PLO', 1803, 'XAG', 1803, 'cti')) * 31.1034768, 233.856 / 84, 1e-4);
		const l = history.lineage.find((x) => x.from === 'X-PLO' && x.to === 'X-RUE')!;
		expect(l.ratio).toBeCloseTo(1 / 0.15);
		expect(l.date).toBe('1842');
	});
});

describe('golden: Poland’s chain through the wars (R-024, 2026-12-11)', () => {
	it('links the marka to the Papiermark and the occupation złoty on both sides, without converting through them', () => {
		const link = (from: string, to: string) =>
			history.lineage.find((x) => x.from === from && x.to === to)!;
		expect(link('X-DEP', 'X-PLM')).toMatchObject({ ratio: 1, date: '1917', informational: true });
		expect(link('X-PLL', 'X-PLG')).toMatchObject({
			ratio: 1,
			date: '1940-04-08',
			informational: true
		});
		expect(link('X-PLG', 'X-PLB')).toMatchObject({
			ratio: 1,
			date: '1945-01-10',
			tier: 'A',
			informational: true
		});
	});
	it('gives the occupation złoty 2 to the Reichsmark, 1940–1944', () => {
		const r = run(2, 'X-PLG', 1942, 'X-DER', 1942, 'cti');
		near(amount(r), 1, 1e-6);
		expect(r).toMatchObject({ ok: true });
	});
});

describe('golden: the rouble’s successors and Poland’s official złoty (R-024, 2026-12-11)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((x) => x.from === from && x.to === to)!;
	it('links each republic’s first currency to the rouble', () => {
		for (const [to, ratio] of [
			['UAK', 1],
			['LVR', 1],
			['EEK', 10],
			['AZM', 10],
			['LTT', 1],
			['MDC', 1],
			['GEK', 1],
			['TMM', 500],
			['BYB', 10],
			['UZS', 1000],
			['TJR', 100]
		] as const)
			expect(link('RUR', to), to).toMatchObject({
				ratio,
				tier: ['LTT', 'TMM', 'EEK', 'AZM', 'UZS', 'UAK', 'LVR', 'GEK'].includes(to) ? 'A' : 'B'
			});
	});
	it('ends the imperial rouble in the markka and the Soviet rouble of 1924', () => {
		expect(link('X-RUE', 'X-FIR')).toMatchObject({
			ratio: 0.25,
			date: '1860',
			informational: true
		});
		expect(link('X-RUE', 'X-SUB')).toMatchObject({
			ratio: 5e10,
			date: '1924-03-07',
			informational: true
		});
		expect(link('X-LVT', 'X-SUB')).toMatchObject({ ratio: 1, informational: true });
		expect(link('X-SUB', 'X-PLB')).toMatchObject({ ratio: 1, informational: true });
	});
	it('gives the old złoty its official rate: 100 in 1946, 400 from September 1947', () => {
		const at = (y: number) => {
			const s = history.fx['X-PLB']!;
			return s.values[y - s.start];
		};
		expect([at(1946), at(1947), at(1948), at(1950)]).toEqual([100, 200, 400, 400]);
		const r = run(400, 'X-PLB', 1949, 'USD', 1949, 'cti');
		near(amount(r), 1, 1e-9);
		expect(r).toMatchObject({ ok: true, tier: 'C' });
	});
});

describe('golden: changeovers from the Bundesbank’s metadata (R-024, 2026-12-12)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((x) => x.from === from && x.to === to)!;
	it('carries South Vietnam’s piastre, the royal kip and the fabi to their successors', () => {
		expect(link('X-SVP', 'X-VNL')).toMatchObject({ ratio: 500, date: '1975-09-22' });
		expect(link('X-VNL', 'VNN')).toMatchObject({ ratio: 0.8, date: '1978-05-03' });
		expect(link('X-LRK', 'X-LAL')).toMatchObject({ ratio: 20, informational: true });
		expect(link('X-LAL', 'LAK')).toMatchObject({ ratio: 100, date: '1979-12-10' });
		expect(link('X-CNU', 'X-CNG')).toMatchObject({ ratio: 3e6 });
		expect(link('X-CNG', 'X-CNR')).toMatchObject({ ratio: 100_000 });
		expect(link('X-ROU', 'ROL')).toMatchObject({ ratio: 20, tier: 'C' });
		expect(link('X-ICP', 'X-SVP')).toMatchObject({ ratio: 1, primarySuccessor: true });
		expect(link('X-BCF', 'ZRZ')).toMatchObject({ primarySuccessor: true });
	});
	it('gives the colonial escudos at par with Portugal’s, and six to the rupee in Goa (R-082)', () => {
		near(amount(run(100, 'X-STE', 1950, 'PTE', 1950, 'cti')), 100, 1e-4);
		near(amount(run(100, 'X-AOP', 1920, 'PTE', 1920, 'cti')), 100, 1e-4);
		// The angolar's link: 1.25 escudos of 1914–28 to it.
		expect(history.lineage.find((l) => l.from === 'X-AOP' && l.to === 'X-AOG')?.ratio).toBe(1.25);
		near(amount(run(600, 'X-INE', 1960, 'INR', 1960, 'cti')), 100, 1);
		// Angola's réis before its escudo: Portugal's réis to 1910, 1,000 to the escudo after.
		near(amount(run(1000, 'X-AOM', 1900, 'X-PTR', 1900, 'cti')), 1000, 1e-2);
		near(amount(run(1000, 'X-AOM', 1912, 'PTE', 1912, 'cti')), 1, 1e-4);
		expect(history.lineage.find((l) => l.from === 'X-AOM' && l.to === 'X-AOP')?.ratio).toBe(1000);
		// Mozambique's too, rated C: its article cites no sources (R-082).
		expect(history.lineage.find((l) => l.from === 'X-MZR' && l.to === 'MZE')?.ratio).toBe(1000);
		// Cape Verde's and Guinea's réis likewise (R-082).
		near(amount(run(1000, 'X-CVR', 1912, 'PTE', 1912, 'cti')), 1, 1e-4);
		expect(history.lineage.find((l) => l.from === 'X-GWR' && l.to === 'GWE')?.ratio).toBe(1000);
		// São Tomé's réis the same way, to its escudo in 1914.
		near(amount(run(1000, 'X-STR', 1912, 'PTE', 1912, 'cti')), 1, 1e-4);
		expect(history.lineage.find((l) => l.from === 'X-STR' && l.to === 'X-STE')?.ratio).toBe(1000);
		// The rupia before it, at par with the rupee from 1835, and 6 escudos to the rupia in 1959.
		near(amount(run(100, 'X-INP', 1900, 'INR', 1900, 'cti')), 100, 1e-4);
		expect(history.lineage.find((l) => l.from === 'X-INP' && l.to === 'X-INE')?.ratio).toBeCloseTo(
			1 / 6,
			9
		);
	});

	it('keeps one Indochinese piastre to 1954, and its three successors from 1955 (R-080)', () => {
		expect(link('X-ICP', 'X-KHL')).toMatchObject({ ratio: 1, date: '1955-01-01' });
		const rate = (id: string, y: number) => {
			const s = history.fx[id]!;
			const seg = s.segments.find(([a, b]) => a <= y && y <= b)!;
			return { value: s.values[y - s.start], tier: seg[3] };
		};
		expect(rate('X-ICP', 1954)).toEqual({ value: 35, tier: 'A' });
		expect(rate('X-ICP', 1953).value).toBeCloseTo(29.87, 2);
		expect(rate('X-LRK', 1955)).toEqual({ value: 35, tier: 'C' });
		expect(rate('X-SVP', 1955)).toEqual({ value: 35, tier: 'C' });
	});
	it('marks new currencies taken at par or a round ratio from one still in use', () => {
		for (const [from, to, ratio] of [
			['INR', 'BTN', 1],
			['EGP', 'SDP', 1],
			['XOF', 'MRO', 5],
			['X-EAS', 'SOS', 1]
		] as const)
			expect(link(from, to), to).toMatchObject({ ratio, tier: 'B' });
		// Mali left the CFA franc in 1962 and came back in 1984: a loop, which the build and the
		// engine both stop at.
		expect(link('XOF', 'MLF')).toMatchObject({ ratio: 1, date: '1962-07-01' });
		expect(link('MLF', 'XOF')).toMatchObject({ date: '1984-06-01' });
		// Mali has no price index before 1984, so this stops there rather than going round.
		expect(run(100, 'MLF', 1970, 'XOF', 2000)).toMatchObject({
			ok: false,
			reason: 'no-price-index',
			economy: 'ML'
		});
		expect(run(100, 'XOF', 1960, 'XOF', 2000).ok).toBe(true);
	});
});

describe('golden: the abolition of the tael (R-024, 2026-12-12)', () => {
	it('turns 0.715 Shanghai taels into a yuan from 6 April 1933', () => {
		expect(history.lineage.find((x) => x.from === 'X-CNT' && x.to === 'X-CNU')).toMatchObject({
			ratio: 0.715,
			date: '1933-04-06',
			tier: 'A'
		});
	});
});

describe('golden: changeovers from Wikipedia (R-024, 2026-12-12)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((x) => x.from === from && x.to === to)!;
	it('links the Reichsmark to both German marks, West Germany’s as the main line', () => {
		expect(link('X-DER', 'DEM')).toMatchObject({ ratio: 1, primary: true });
		expect(link('X-DER', 'DDM')).toMatchObject({ ratio: 1, date: '1948-06-24' });
		expect(run(100, 'X-DER', 1938, 'DEM', 1960).ok).toBe(true);
	});
	it('adds Czechoslovakia 1919, Kuwait 1961, South Arabia 1965, Ceylon 1872 and others', () => {
		expect(link('X-AHK', 'X-CSO')).toMatchObject({ ratio: 1, date: '1919-04-12' });
		expect(link('X-GUR', 'KWD').ratio).toBeCloseTo(13.3333, 4);
		expect(link('X-EAS', 'YDD')).toMatchObject({ ratio: 20 });
		expect(link('GBP', 'LKR')).toMatchObject({ ratio: 0.1125 });
		// The law's 480 is for the Military Authority's lira, so the link is shown and not converted (R-113).
		expect(link('ITL', 'X-LYP')).toMatchObject({ ratio: 480, informational: true });
		// 6$25 to the pataca from 2 January 1960 (Decreto 41 428, art. 6; Portaria 17 464), not 5.6 in 1959 (R-128).
		expect(link('MOP', 'TPE')).toMatchObject({
			ratio: 0.16,
			date: '1960-01-02',
			tier: 'A',
			informational: true
		});
		expect(link('USD', 'LRD')).toMatchObject({ ratio: 1, date: '1943' });
	});
});

describe('golden: main successor and main predecessor are set apart (2026-12-12)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((x) => x.from === from && x.to === to)!;
	it('takes the peseta and the lira forward to the euro, not to the currencies that split from them', () => {
		expect(link('ESP', 'EUR')).toMatchObject({ primarySuccessor: true });
		expect(link('ESP', 'EUR').primary).toBeUndefined();
		expect(link('ESP', 'X-GQP').informational).toBeUndefined();
		const r = run(100, 'ESP', 1980, 'EUR', 2020);
		expect(r.ok && r.steps.some((s) => s.operation === 'redenominate' && s.to === 'EUR')).toBe(
			true
		);
		expect(run(100, 'ITL', 1950, 'EUR', 2020).ok).toBe(true);
	});
	it('still takes the euro back through the ECU', () => {
		expect(link('XEU', 'EUR')).toMatchObject({ primary: true });
		const r = run(100, 'EUR', 1985, 'EUR', 2020);
		expect(r.ok && r.steps[0]).toMatchObject({ operation: 'redenominate', from: 'EUR', to: 'XEU' });
	});
	it('marks the Reichsmark → Deutsche Mark link as the main line both ways', () => {
		expect(link('X-DER', 'DEM')).toMatchObject({ primary: true, primarySuccessor: true });
	});
});

describe('golden: gold in silver in the caliphate, from Ashtor (R-032)', () => {
	const ratio = (y: number) => 1 / amount(run(1, 'XAG', y, 'XAU', y, 'cti'));
	it('takes his own 1:8.5 and 1:8.4 for the Umayyads and early Abbasids, D', () => {
		near(ratio(720), 8.5, 1e-3);
		near(ratio(770), 8.4, 1e-3);
		expect(run(1, 'XAG', 720, 'XAU', 720, 'cti')).toMatchObject({ tier: 'D' });
	});
	it('takes later ratios from the revenues stated in both coins, D', () => {
		near(ratio(800), (20 * 2.97) / 4.08, 5e-3); // 20 dirhams a dinar, the ratio to a tenth
		near(ratio(870), (24.8 * 2.97) / 4.08, 5e-3);
		near(ratio(970), (14.75 * 2.97) / 3.95, 5e-3);
	});
	it('gives silver money days of work from 765 on', () => {
		for (const y of [765, 900, 1000, 1100, 1147])
			expect(run(1, 'GBP', y, 'USD', 2019, 'labour').ok).toBe(true);
	});
	it('takes 1005–1145 from the Geniza’s prices of full silver (Goitein), E', () => {
		near(ratio(1020), ((17 - 1 / 6) * 2.97) / 4.25, 5e-3); // Qayrawan
		near(ratio(1053), (17.25 * 2.97) / 4.25, 5e-3); // Fustat (sec. 89), in place of Tunisia's 8.0
		near(ratio(1120), (100 / 8.5) * (2.97 / 4.25), 5e-3); // Alexandria
		expect(run(1, 'XAG', 1020, 'XAU', 1020, 'cti')).toMatchObject({ tier: 'E' });
		// 984–1004 joined between Ashtor's 983 and Qayrawan, E.
		expect(run(1, 'XAG', 995, 'XAU', 995, 'cti')).toMatchObject({ ok: true, tier: 'E' });
	});
});

describe('golden: gold in silver before the daric and in Rome’s gaps (R-033)', () => {
	const ratio = (y: number) => amount(run(1, 'XAU', y, 'XAG', y, 'cti'));

	it('takes 680–500 BCE from Babylonia and Anatolia (Ross and Bettenay)', () => {
		near(ratio(-624), 11.7, 1e-3); // Ephesus, D
		near(ratio(-559), 12, 1e-3); // Croesus
		near(ratio(-520), 13, 1e-3); // darics and sigloi
		expect(run(1, 'XAU', -679, 'XAG', -679, 'cti')).toMatchObject({ tier: 'E' }); // naltar, 15
		// The Lydian stater now has days of work.
		expect(run(1, 'X-XLY', -600, 'USD', 2019, 'labour').ok).toBe(true);
	});

	it('closes 200–47 BCE with Polybius, Sulla and Suetonius, E', () => {
		near(ratio(-185), 10, 1e-3);
		near(ratio(-53), (750 * 3.7) / 328.9, 5e-3); // Caesar's Gallic gold
		expect(run(1, 'XAU', -130, 'XAG', -130, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'X-CNW', -60, 'USD', 2019, 'labour').ok).toBe(true);
	});

	it('takes Mesopotamia’s best gold before 680 BCE, with Ur III’s purchase at 10 (D)', () => {
		expect(run(1, 'XAU', -2057, 'XAG', -2057, 'cti')).toMatchObject({ ok: true, tier: 'D' });
		near(ratio(-2057), 10, 1e-3);
		near(ratio(-1336), 9, 1e-3);
		near(ratio(-997), 12, 1e-3);
		// Gelb's Akkad-dynasty sales and Kleber's late Kassite and post-Kassite red gold.
		near(ratio(-2200), 7.5, 1e-3);
		near(ratio(-1180), 8, 1e-3);
		near(ratio(-1050), 12, 1e-3);
		expect(run(1, 'XAU', -2130, 'XAG', -2130, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'XAU', -1130, 'XAG', -1130, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		// Bridges, E, where no gold price survives: 1756–1451 and 942–681 BCE.
		near(ratio(-1600), 9, 1e-3);
		near(ratio(-800), 12, 1e-3);
		expect(run(1, 'XAU', -800, 'XAG', -800, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		expect(run(1, 'XAU', -2000, 'USD', 2019, 'labour').ok).toBe(true);
	});

	it('takes 100–295 CE from the Roman tariff rate, E', () => {
		expect(run(1, 'XAU', 150, 'XAG', 150, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		near(ratio(150), 11.7, 1e-3);
		expect(run(1, 'X-INK', 150, 'USD', 2019, 'labour').ok).toBe(true);
		expect(run(1, 'X-ETA', 280, 'USD', 2019, 'labour').ok).toBe(true);
	});
});

describe('golden: prices for 2025 where the databases end in 2024 (R-183)', () => {
	it('South Sudan, Gambia, Somalia and Cuba', () => {
		near(amount(run(100, 'SSP', 2024, 'SSP', 2025)), 207.1, 0.001);
		near(amount(run(100, 'GMD', 2024, 'GMD', 2025)), 107.82, 0.001);
		near(amount(run(100, 'SOS', 2024, 'SOS', 2025)), 103.7, 0.001);
		near(amount(run(100, 'CUP', 2024, 'CUP', 2025)), 117.1, 0.001);
		const s = run(100, 'SSP', 2024, 'SSP', 2025);
		expect(s.ok && s.tier).toBe('D');
	});
	it('Cuba before 2021 by the same, from older yearbooks', () => {
		// Household spending at current prices over the same at 1997 prices, in million pesos.
		const at = (current: number, fixed: number) => current / fixed;
		for (const [y, r] of [
			[1997, 1],
			[2005, at(22560, 19453)],
			[2009, at(29858, 23234)],
			[2013, at(41878, 27593)],
			[2020, at(54345, 30364)]
		] as const)
			near(amount(run(1, 'CUP', 1996, 'CUP', y)), r / at(14897, 15153), 0.001);
		const r = run(1, 'CUP', 1997, 'CUP', 2019);
		expect(r).toMatchObject({ ok: true, tier: 'C' }); // 1.70; the GDP deflator had 1.82
	});
	it('Cuba from 2021 by what households buy, not the GDP deflator', () => {
		near(amount(run(1, 'CUP', 2020, 'CUP', 2024)), 985863 / 31125 / (54345 / 30364), 0.001); // was 10.1
		near(amount(run(1, 'CUP', 2020, 'CUP', 2021)), 5.42, 0.001); // +442%, as Vidal and Luis have it
	});
});

describe('golden: 2026 before the databases have it (R-183)', () => {
	// This file's own date is in 2026, when 2026 is "now".
	const in2027 = { ...ctx, snapshot: { ...snapshot, date: '2027-01-01' } };
	const pin = { year: 2026 };
	const rate = (id: string) =>
		convert(
			{ amount: 1, from: { currency: 'USD', pin }, to: { currency: id, pin }, method: 'cti' },
			in2027
		);
	const perUsd = (id: string) => amount(rate(id));
	it('rates from central banks’ daily ones', () => {
		for (const [id, value, grade] of [
			['EUR', 0.872722, 'A'],
			['GBP', 0.747565, 'A'],
			['MXN', 17.8131, 'A'],
			['BYN', 2.92187, 'A'], // its own bank's
			['IQD', 1352.5, 'A'],
			['AFN', 65.0673, 'B'],
			['IRR', 1477350, 'C']
		] as const) {
			near(perUsd(id), value, 1e-4);
			expect(rate(id), id).toMatchObject({ tier: grade });
		}
		near(perUsd('GIP'), perUsd('GBP'), 1e-9);
	});
	it('the market’s rates for Cuba, North Korea and Venezuela', () => {
		near(perUsd('CUP'), 604.117, 1e-4);
		near(perUsd('KPW'), 60560.4, 1e-4);
		near(perUsd('VES'), 805.233, 1e-4);
	});
	it('none where the year’s months aren’t all out', () => {
		for (const id of ['MWK', 'SSP', 'YER', 'X-MDR'])
			expect(rate(id), id).toMatchObject({ ok: false, reason: 'no-history-rate' });
	});
	it('prices in eight countries', () => {
		for (const [id, value, grade] of [
			['KRW', 102.74, 'A'],
			['UGX', (100 * 142.54) / 136.6, 'A'],
			['PEN', 103.96, 'A'],
			['KES', 106.198, 'B'],
			['ZMW', 106.846, 'B'],
			['SSP', (100 * 242.44) / 207.1, 'D']
		] as const) {
			const r = run(100, id, 2025, id, 2026);
			near(amount(r), value, 1e-4);
			expect(r.ok && r.tier, id).toBe(grade);
		}
		// The euro's two, by country.
		const rise = (e: string) => {
			const { start, values } = history.cpi[e]!;
			return values[2026 - start]! / values[2025 - start]!;
		};
		near(rise('SI'), 1.031, 1e-4);
		near(rise('BE'), 1.03617, 1e-4);
	});
});

describe('golden: prices integrated on 2026-12-17 (R-009, R-020, R-022, R-078)', () => {
	const tierAt = (s: { segments: [number, number, number, string, ...unknown[]][] }, y: number) =>
		s.segments.find(([from, to]) => from <= y && y <= to)?.[3];
	it('prices where the World Bank and the WEO disagreed (R-022)', () => {
		near(amount(run(1000, 'MNT', 1994, 'MNT', 1995)), 1000 * (3939.75 / 2513.083), 0.001); // was 1000.4
		near(amount(run(1000, 'MNT', 1994, 'MNT', 2025)), 31675, 0.001); // was 20213
		near(amount(run(1, 'AMD', 1993, 'AMD', 1994)), 64389.77 / 1277.667, 0.001); // was 34.7
		near(amount(run(1000, 'KHR', 1994, 'KHR', 1995)), 1000 * (5121 / 4785.75), 0.001); // was 992
		near(amount(run(1000, 'STD', 1996, 'STD', 1997)), 1690.5, 0.001); // was 1358
		near(amount(run(100, 'MZM', 1986, 'MZM', 1987)), 100 * (718.6 / 260.6), 0.001); // was 191
		near(amount(run(1000, 'LAK', 1985, 'LAK', 1986)), 1350, 0.001); // was unavailable
		const r = run(1000, 'MNT', 1994, 'MNT', 2025);
		expect(r.ok && r.tier).toBe('B');
		// Neither index is shown right, so this stays unavailable.
		expect(run(1000, 'YER', 2014, 'YER', 2025).ok).toBe(false);
	});

	it('takes South Africa’s official inflation for 2004–2008 (R-001)', () => {
		const c = history.cpi.ZA!;
		const rate = (y: number) => 100 * (c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1);
		// Statistics South Africa, P0141, table B2; the World Bank has -0.7, 2.1, 3.2, 6.2 and 9.9.
		for (const [y, r] of [
			[2004, 1.4],
			[2005, 3.4],
			[2006, 4.7],
			[2007, 7.1],
			[2008, 11.5]
		] as const) {
			expect(rate(y)).toBeCloseTo(r, 2);
			expect(tierAt(c, y)).toBe('A');
		}
		// The years on either side keep the World Bank's growth.
		expect(rate(2003)).toBeCloseTo(5.68, 2);
		expect(rate(2009)).toBeCloseTo(7.24, 2);
		near(amount(run(100, 'ZAR', 2003, 'ZAR', 2008)), 131.1, 1e-3); // was 122.1
	});

	it('takes official inflation for Sri Lanka 2024–2025, Malawi 2018 and Ghana 2018 (R-115)', () => {
		const rate = (e: string, y: number) => {
			const c = history.cpi[e]!;
			return 100 * (c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1);
		};
		// Central Bank of Sri Lanka 2025, p. 2; World Bank 2020, p. 37; World Bank 2019, p. 6.
		for (const [e, y, r] of [
			['LK', 2024, 1.6], // was -0.4
			['LK', 2025, 0.2], // was -4.8
			['MW', 2018, 9.2], // was 12.4
			['GH', 2018, 9.8] // was 7.8
		] as const) {
			expect(rate(e, y)).toBeCloseTo(r, 2);
			expect(tierAt(history.cpi[e]!, y)).toBe('B');
		}
		// The years on either side keep the World Bank's growth.
		expect(rate('LK', 2023)).toBeCloseTo(16.54, 2);
		expect(rate('MW', 2019)).toBeCloseTo(9.37, 2);
		expect(rate('GH', 2019)).toBeCloseTo(7.14, 2);
		near(amount(run(1000, 'LKR', 2023, 'LKR', 2025)), 1018, 1e-3); // was 948
	});

	it('corrects prices in Libya, Ethiopia, DR Congo and Burma from the IMF’s months (R-115)', () => {
		const rate = (e: string, y: number) => {
			const c = history.cpi[e]!;
			return 100 * (c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1);
		};
		// The means of the IMF's months; Libya's with the jump of January 1978 to March 1979 taken out.
		for (const [e, y, r, tier] of [
			['LY', 1965, 6.46, 'C'], // was 11.4
			['MM', 1961, 3.16, 'A'], // was -0.1
			['LY', 1978, 6.5, 'C'], // was 29.4
			['LY', 1979, 8.2, 'C'], // was -6.0
			['ET', 1996, -5.07, 'A'], // was -8.5
			['ET', 1997, -1.29, 'A'], // was 2.4
			['CD', 1986, 46.73, 'C'], // was 44.4
			['CD', 1987, 90.37, 'C'], // was 78.7
			['CD', 1988, 58.03, 'C'], // was 71.1
			['CD', 1996, 658.83, 'D'], // was 492.4
			['CD', 1997, 133.06, 'D'] // was 198.5
		] as const) {
			expect(rate(e, y)).toBeCloseTo(r, 1);
			expect(tierAt(history.cpi[e]!, y)).toBe(tier);
		}
		// The years on either side keep the World Bank's growth.
		expect(rate('LY', 1977)).toBeCloseTo(6.3, 1);
		expect(rate('LY', 1980)).toBeCloseTo(9.7, 1);
		expect(rate('ET', 1998)).toBeCloseTo(0.9, 1);
		expect(rate('CD', 1998)).toBeCloseTo(29.1, 1);
		// The sources disagree on Haiti, and Kuwait's war years average a few months.
		for (const [e, from, to] of [
			['HT', 1993, 1997],
			['KW', 1990, 1991]
		] as const) {
			for (let y = from; y <= to; y++) expect(tierAt(history.cpi[e]!, y)).toBe('C');
			expect(tierAt(history.cpi[e]!, from - 1)).toBe('A');
			expect(tierAt(history.cpi[e]!, to + 1)).toBe('A');
		}
	});

	it('takes official prices for Poland, its central bank’s for Sierra Leone, and the UN’s for Syria, Nepal and Guinea (R-115)', () => {
		const rate = (e: string, y: number) => {
			const c = history.cpi[e]!;
			return 100 * (c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1);
		};
		for (const [e, y, r, tier] of [
			// Statistics Poland: 109.6, 101.4, 100.8 and so on, the year before = 100.
			['PL', 1951, 9.6, 'A'],
			['PL', 1969, 1.4, 'A'], // was 4.7
			['PL', 1985, 15.1, 'A'], // was 11.5
			['PL', 1989, 251.1, 'D'], // was 244.5
			['PL', 1990, 585.8, 'D'], // was 567.9
			['PL', 1992, 43, 'A'], // was 46.1
			['PL', 2025, 3.6, 'A'],
			// The Bank of Sierra Leone's own.
			['SL', 2008, 14.84, 'A'], // was 8.2
			['SL', 2010, 17.76, 'A'], // was 7.2
			['SL', 2014, 7.15, 'A'], // was 4.6
			['SL', 2015, 8.08, 'B'], // was 6.7
			// UN yearbooks: issue 31, p. 748; issue 53, pp. 333 and 330.
			['SY', 1975, 16.44, 'B'], // was 11.5
			['SY', 1976, 14.71, 'B'], // was 11.4
			['NP', 2007, 5.96, 'B'], // was 2.3
			['GN', 2007, 22.84, 'B'], // was 18.2
			['GN', 2008, 18.36, 'B'] // was 23.1
		] as const) {
			expect(rate(e, y), `${e} ${y}`).toBeCloseTo(r, 1);
			expect(tierAt(history.cpi[e]!, y), `${e} ${y}`).toBe(tier);
		}
		// The years on either side keep their growth.
		expect(rate('PL', 1949)).toBeCloseTo(4.5, 1);
		expect(rate('SL', 2007)).toBeCloseTo(11.6, 1);
		expect(rate('SL', 2016)).toBeCloseTo(10.9, 1);
		expect(rate('SY', 1978)).toBeCloseTo(4.8, 1);
		expect(rate('NP', 2009)).toBeCloseTo(11.1, 1);
		for (let y = 1986; y <= 1989; y++) expect(tierAt(history.cpi.SD!, y)).toBe('C');
	});

	it('takes the UN yearbooks’ prices where Clio Infra’s are wrong, 1946–1964 (R-135)', () => {
		const value = (e: string, y: number) => history.cpi[e]!.values[y - history.cpi[e]!.start];
		const ratio = (e: string, a: number, b: number) => value(e, b)! / value(e, a)!;
		for (const [e, a, b, r] of [
			['BO', 1959, 1960, 134 / 120], // was 2.98
			['HT', 1948, 1951, 101 / 99], // was 0.69
			['HT', 1948, 1953, 100 / 99], // was 0.48
			['UY', 1950, 1953, 100 / 72], // was 1.25
			['UY', 1953, 1959, 140 / 57], // was 1.87
			['UY', 1958, 1959, 1.4], // was 1.17
			['NG', 1957, 1959, 1.04], // was 0.95
			['HN', 1950, 1953, 100 / 91], // was 1.13
			['HN', 1953, 1959, 101 / 90], // was 1.18
			['IR', 1952, 1953, 100 / 94], // was 1.21
			['IR', 1953, 1954, 85 / 72], // was 1.03
			['GH', 1961, 1962, 96 / 88], // was 0.99
			['GH', 1962, 1963, 100 / 96], // was 1.17
			['VE', 1945, 1951, 100 / 68], // was 1.34
			['VE', 1963, 1964, 1.02], // was 1.10
			['MU', 1958, 1960, 1.01] // was not joined; 1957–60 before R-156
		] as const)
			expect(ratio(e, a, b) / r, `${e} ${a}–${b}`).toBeCloseTo(1, 3);
		for (const y of [1949, 1950]) expect(value('HT', y)).toBeNull();
		expect(tierAt(history.cpi.HT!, 1952)).toBe('B');
		expect(tierAt(history.cpi.BO!, 1960)).toBe('A');
		expect(tierAt(history.cpi.MU!, 1960)).toBe('B');
		// Years outside the runs keep Clio Infra's growth.
		expect(ratio('HT', 1953, 1954)).toBeCloseTo(1.045, 2);
		expect(ratio('UY', 1948, 1949)).toBeCloseTo(1.045, 2);
		expect(ratio('VE', 1951, 1952)).toBeCloseTo(0.989, 2);
	});

	it('puts Clio Infra’s misdated years right (R-156)', () => {
		const value = (e: string, y: number) => history.cpi[e]!.values[y - history.cpi[e]!.start];
		const rate = (e: string, y: number) => 100 * (value(e, y)! / value(e, y - 1)! - 1);
		// Each beside the UN's own change for that year, from whole numbers.
		for (const [e, y, r, un] of [
			['NI', 1947, 8.07, 69 / 63],
			['NI', 1950, 19.63, 74 / 62], // was −5.6
			['NI', 1951, 19.66, 88 / 74],
			['NI', 1952, 1.43, 89 / 88], // was 19.7
			['MU', 1950, 6.06, 83 / 79],
			['MU', 1951, 8.57, 90 / 83],
			['MU', 1952, 7.89, 98 / 90], // was 2.4
			['DO', 1943, 25, 63 / 51], // was 20
			['DO', 1945, 4.02, 76 / 73], // was 16
			['DO', 1948, 1.05, 96 / 95], // was 12.4
			['EC', 1954, 3.06, 101 / 98], // was 6.2
			['EC', 1956, -4.85, 98 / 103],
			['AU', 1912, 11.32, 59 / 53], // was 0
			['AU', 1921, -12.62, 90 / 103] // was 1.8
		] as const) {
			expect(Math.abs(rate(e, y) - r), `${e} ${y}`).toBeLessThan(0.02);
			expect(Math.abs(r - 100 * (un - 1)), `${e} ${y}, UN or ABS`).toBeLessThan(1.7);
		}
		expect(rate('ZM', 1944)).toBeCloseTo(2.86, 1); // was 1943’s
		expect(history.cpi.ZM!.start).toBe(1943);
		// Ireland’s 1921 rested on 1923’s fall; the BIS index starts in 1922.
		expect(history.cpi.IE!.start).toBe(1922);
		// Mauritius's run is one with the later years.
		for (let y = 1946; y <= 1963; y++) expect(value('MU', y), `MU ${y}`).toBeGreaterThan(0);
		expect(history.places?.EC).toEqual([
			{ from: 1952, to: 1959, place: 'Quito', kind: 'city', measure: 'basket' }
		]);
	});

	it('gives Uruguay the rate its exporters were paid, 1945–59, not the free market’s', () => {
		const s = history.fx['X-UYN']!;
		const at = (year: number) => s.values[year - s.start];
		for (const [year, value] of [
			[1945, 1.61],
			[1949, 1.56],
			[1952, 1.66], // was 2.75, the free rate
			[1955, 1.71], // was 3.67
			[1958, 3.1], // was 7.38
			[1959, 4.24] // was 10.13
		] as const) {
			near(at(year)!, value, 1e-5);
			const g = s.segments.find(([from, to]) => year >= from && year <= to)!;
			expect(g[3]).toBe('C');
			expect(history.notes![g[4]!]).toMatch(/exporters were paid, read off a chart/);
		}
		// Prices and the dollar rise in step from 1948 to 1959: 2.81 times by prices, 2.68 by the rate.
		const byPrices = amount(run(1, 'X-UYN', 1948, 'X-UYN', 1959, 'itc'));
		const byDollars = amount(run(1, 'USD', 1948, 'USD', 1959, 'itc'));
		near(at(1959)! / at(1948)!, byPrices / byDollars, 0.1);
	});

	it('prices Australia 1851–1900 by the Bureau’s index for Sydney (R-159)', () => {
		const c = history.cpi.AU!;
		const at = (y: number) => c.values[y - c.start]!;
		near(at(1851) / at(1850), 56 / 53, 1e-4); // was a fall of 11.6%: the sum of six foods
		near(at(1880) / at(1900), 45 / 43, 1e-4); // was 1.37
		near(at(1901) / at(1900), 47 / 43, 1e-4);
		expect([1880, 1900, 1901].map((y) => tierAt(c, y))).toEqual(['C', 'C', 'B']);
		expect(history.places?.AU).toEqual([
			{ from: 1818, to: 1850, place: 'New South Wales', kind: 'region', measure: 'basket' },
			{ from: 1851, to: 1900, place: 'Sydney', kind: 'city', measure: 'basket' }
		]);
	});

	it('prices New South Wales 1818–1850 by Butlin’s index, its first years mended (R-161)', () => {
		const c = history.cpi.AU!;
		const at = (y: number) => c.values[y - c.start]!;
		near(at(1839) / at(1850), 341.45 / 98.77, 1e-4); // was 3.28: the sum of nine foods in mixed units
		near(at(1828) / at(1850), 276.57 / 98.77, 1e-4); // was 2.47
		// Printed, 1825 is 53% above 1824, because flour has no price in 1824.
		near(at(1825) / at(1824), 226.47 / 180.3, 1e-4);
		expect([1818, 1850, 1851].map((y) => tierAt(c, y))).toEqual(['D', 'D', 'C']);
	});

	it('names England’s harvest years by the year they end in, by one index from 1500 to 1870 (R-158, R-164)', () => {
		const c = history.cpi.GB!;
		const at = (y: number) => c.values[y - c.start]!;
		const rate = (y: number) => 100 * (at(y) / at(y - 1) - 1);
		near(rate(1660), -2.07, 0.01); // was −0.08
		near(rate(1661), -0.08, 0.05); // was 16.97, the rise to 1661/2
		near(rate(1662), 16.97, 1e-3); // Allen's 1661; Schumpeter's five goods have 3.7
		near(rate(1760), -5.04, 0.01); // Allen's 1759, the last harvest year
		near(rate(1761), -5.65, 0.01); // his 1761: calendar years from here
		near(rate(1595), 41.14, 1e-3); // the harvest of 1594
		expect(at(1500) / at(1499)).toBeGreaterThan(0.8);
		// Clark's index (used only to check) has the 1650s and 1660s level, within 2%; we had the 1660s 18% dearer.
		const mean = (from: number) =>
			Math.exp(
				Array.from({ length: 10 }, (_, i) => Math.log(at(from + i))).reduce((a, b) => a + b) / 10
			);
		expect(Math.abs(mean(1661) / mean(1651) - 1)).toBeLessThan(0.08);
		// Schumpeter's index falls 19% from the 1660s to the 1710s; Clark's not at all, Phelps Brown and Hopkins's 2%.
		expect(Math.abs(mean(1711) / mean(1661) - 1)).toBeLessThan(0.05);
		near(amount(run(1, 'GBP', 1600, 'GBP', 1900)), 2.03, 0.01); // 1.88 by Schumpeter's index
		near(amount(run(1, 'GBP', 1662, 'GBP', 1900)), 1.16, 0.01); // 1.21 by Schumpeter's
		expect([1660, 1661, 1696, 1770, 1771].map((y) => tierAt(c, y))).toEqual([
			'C',
			'C',
			'C',
			'C',
			'B'
		]);
	});

	it('gives the Valencian lliura Valencia’s prices, 1413–1785 (R-157)', () => {
		const c = history.cpi['ES-VC']!;
		expect(history.economies['ES-VC']).toEqual({ name: 'Kingdom of Valencia' });
		expect([c.start, c.start + c.values.length - 1]).toEqual([1413, 1785]);
		// The workbook's 5.012 diners a day in 1504 and 21.088 in 1764.
		const r = run(1, 'X-ESV', 1504, 'X-ESV', 1764, 'itc');
		near(amount(r), 21.088 / 5.012, 1e-4);
		expect(r).toMatchObject({ tier: 'C' });
		expect(run(1, 'X-ESV', 1420, 'X-ESV', 1504, 'itc')).toMatchObject({ tier: 'D' });
		// Joined to nothing, so the last years have no prices.
		expect(run(1, 'X-ESV', 1700, 'X-ESV', 1795, 'itc').ok).toBe(false);
	});

	it('gives the Venetian lira and ducat Venice’s prices, 1391–1789 (R-153)', () => {
		const c = history.cpi['IT-VE']!;
		expect(history.economies['IT-VE']).toEqual({ name: 'Venice' });
		expect([c.start, c.start + c.values.length - 1]).toEqual([1391, 1789]);
		const lire = (from: number, to: number) => run(100, 'X-XVL', from, 'X-XVL', to, 'itc');
		// The workbook’s silver a year over its grams to the lira: 978.0 / 6.646, 2050.3 / 4.292, 1516.5 / 2.416.
		near(amount(lire(1450, 1600)), (100 * (2050.3 / 4.292)) / (978 / 6.646), 1e-3);
		near(amount(lire(1450, 1750)), (100 * (1516.5 / 2.416)) / (978 / 6.646), 1e-3);
		expect(lire(1600, 1750)).toMatchObject({ tier: 'C' });
		expect(lire(1450, 1600)).toMatchObject({ tier: 'D' });
		// The famine of 1590–92 and the plague years of 1629–31.
		expect(amount(lire(1588, 1591))).toBeGreaterThan(150);
		expect(amount(lire(1627, 1629))).toBeGreaterThan(150);
		// Almost nothing has a price in 1430–49, a gap too long to compare across; and nothing carries Venice past 1789.
		expect(lire(1440, 1600).ok).toBe(false);
		expect(lire(1420, 1600).ok).toBe(false);
		expect(lire(1400, 1420)).toMatchObject({ ok: true, tier: 'D' });
		expect(lire(1700, 1795).ok).toBe(false);
		// The gold ducat at 5.7 lire in 1450, 6.35 in 1500 and 22 from 1716. Its value in lire isn’t known in 1600, and
		// years so far apart aren’t compared across the gap.
		const ducats = (from: number, to: number) => run(100, 'X-XVD', from, 'X-XVD', to, 'itc');
		near(amount(ducats(1450, 1500)), (amount(lire(1450, 1500)) * 5.7) / 6.35, 1e-3);
		near(amount(ducats(1720, 1780)), amount(lire(1720, 1780)), 1e-3);
		expect(ducats(1450, 1600).ok).toBe(false);
		expect(ducats(1450, 1750).ok).toBe(false);
		// Lire of another time still work, through the lira’s prices.
		near(
			amount(run(1, 'X-XVD', 1450, 'X-XVL', 1600, 'cti')),
			(5.7 * amount(lire(1450, 1600))) / 100,
			1e-3
		);
	});

	it('settles the falls in Siam, Venezuela, East Germany and Cuba (R-007)', () => {
		const at = (e: string, y: number) => {
			const c = history.cpi[e]!;
			const seg = c.segments.find(([from, to]) => from <= y && y <= to)!;
			return {
				change: c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1,
				tier: seg[3],
				note: seg[4] === undefined ? '' : history.notes![seg[4]]!
			};
		};
		// Each beside the second series: rice in London, De Corso's deflator, a worker's household.
		for (const [e, y, ours, other] of [
			['TH', 1931, -0.42, 21.94 / 34.75 - 1],
			['VE', 1921, -0.252, 1179 / 9222 / (1532 / 9475) - 1],
			['DD', 1951, -0.212, 499.17 / 632.54 - 1]
		] as const) {
			const m = at(e, y);
			near(m.change, ours, 0.01);
			expect(Math.abs(m.change - other), `${e} ${y}`).toBeLessThan(0.06);
			expect(m.tier).toBe('C');
			expect(m.note).not.toContain('no cited event');
		}
		// Cuba's index is one run from 1903, with 1935–36; nothing confirms 1932.
		near(amount(run(1, 'CUP', 1904, 'CUP', 1957, 'itc')), 207.3 / 76.7, 1e-4);
		near(amount(run(1, 'CUP', 1934, 'CUP', 1936, 'itc')), 75.4 / 75, 1e-4);
		near(at('CU', 1932).change, 70 / 90.3 - 1, 1e-4);
		// Cuba's customs figures: dried cod down 31% and onions 23% (2026-12-25).
		expect(at('CU', 1932).tier).toBe('C');
	});

	it('gives Cuba’s prices of 1872–97 in the money of the time (R-160)', () => {
		// Santamaría's index in gold pesos: 132.6, 131.2, 92, 86.9, 89.2 and 85.3 in 1872, 1874, 1890, 1892, 1893
		// and 1897. A gold peso cost 1.14, 2.355, 2.425 and 2.51 pesos in notes in the first four.
		const rise = (a: number, b: number) => amount(run(1, 'CUP', a, 'CUP', b, 'itc'));
		near(rise(1872, 1874), (131.2 * 2.355) / (132.6 * 1.140625), 1e-4);
		near(rise(1874, 1890), (92 * 2.425) / (131.2 * 2.355), 1e-4);
		expect(run(1, 'CUP', 1874, 'CUP', 1890, 'itc')).toMatchObject({ tier: 'C' });
		// The notes gave way to the gold peso, at 249 for 100.
		near(rise(1892, 1893), 89.2 / (86.9 * 2.51), 1e-4);
		near(rise(1893, 1897), 85.3 / 89.2, 1e-4);
		expect(run(1, 'CUP', 1893, 'CUP', 1897, 'itc')).toMatchObject({ tier: 'D' });
		// Prices and rates are in the same money: in pounds they fall as they do in gold.
		const pounds = (y: number) => 1 / amount(run(1, 'GBP', y, 'CUP', y));
		near(rise(1874, 1893) * (pounds(1893) / pounds(1874)), 89.2 / 131.2, 1e-3);
		// Nothing joins them to the food prices from 1903.
		expect(run(1, 'CUP', 1890, 'CUP', 1930, 'itc').ok).toBe(false);
		expect(history.cpi.CU!.breaks).toEqual([1903, 1970]);
	});

	it('gives Colombia’s paper peso prices in paper, 1886–1905 (R-007)', () => {
		expect(history.economies['CO-PAP']).toEqual({ name: 'Colombia in paper pesos' });
		// Pardo's index: 65.58 in 1886, 103.25 in 1898, 1,672 in 1902.
		const early = run(1, 'X-COB', 1886, 'X-COB', 1898, 'itc');
		near(amount(early), 103.25 / 65.58, 1e-4);
		expect(early).toMatchObject({ tier: 'C' });
		const war = run(1, 'X-COB', 1899, 'X-COB', 1902, 'itc');
		near(amount(war), 1672 / 101.3, 1e-4); // was 0.8, on the coin's prices
		expect(war).toMatchObject({ tier: 'D' });
	});

	it('gives Colombia’s coin peso Pardo’s prices at the coin’s rate, 1886–1904 (R-007)', () => {
		const c = history.cpi.CO!;
		const at = (y: number) => c.values[y - c.start]!;
		// 103.25 in paper at 3.005 / 2.215 paper pesos to the silver one; the peso of 1905 is gold, at 100.04.
		near(at(1886) / at(1898), 65.58 / (1.438 / 1.187) / (103.25 / (3.005 / 2.215)), 1e-4);
		near(at(1898) / at(1905), 103.25 / (3.005 / 2.215) / (6020.13 / (104.741 / 1.047)), 1e-4);
		// 1,672 in paper at 28.6 to the silver peso, against 400 at 12.2: up 77%, where Clio Infra has −29%.
		near(at(1902) / at(1901), 1.775, 0.005);
		expect([1886, 1898, 1899, 1904, 1905].map((y) => tierAt(c, y))).toEqual([
			'C',
			'C',
			'D',
			'D',
			'C'
		]);
		// Clio Infra's 53.56% for 1881 is 1882's.
		near(at(1882) / at(1881), 1.5356, 1e-3);
	});

	it('takes official inflation for Nicaragua 1961–1999 and Uganda 1992–1993 (R-115)', () => {
		const rate = (e: string, y: number) => {
			const c = history.cpi[e]!;
			return 100 * (c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1);
		};
		for (const [e, y, r, tier] of [
			['NI', 1961, 0.3, 'A'],
			['NI', 1968, 6.1, 'A'], // was 26.9
			['NI', 1979, 48.18, 'A'], // was 75.7
			['NI', 1987, 911.22, 'D'], // was 13,109.5
			['NI', 1988, 14315.78, 'D'], // was 4,775.2
			['NI', 1989, 4708.99, 'D'], // was 7,428.7
			['NI', 1990, 7485.24, 'D'], // was 3,004.1
			['NI', 1991, 2945.02, 'D'], // was 116.6
			['NI', 1998, 13.05, 'A'], // was 18.5
			['NI', 1999, 11.21, 'A'], // was 7.2
			['UG', 1992, 54.7, 'A'], // was 30.8
			['UG', 1993, 5.2, 'A'] // was 0.2
		] as const) {
			expect(rate(e, y) / r, `${e} ${y}`).toBeCloseTo(1, 2);
			expect(tierAt(history.cpi[e]!, y), `${e} ${y}`).toBe(tier);
		}
		// The years on either side keep their growth.
		expect(rate('NI', 1960)).toBeCloseTo(-2, 1); // was −3, Clio Infra’s 1959 (R-156)
		expect(rate('NI', 2000)).toBeCloseTo(7.07, 1);
		expect(rate('UG', 1991)).toBeCloseTo(28.1, 1);
		expect(rate('UG', 1994)).toBeCloseTo(10, 1);
	});

	it('takes official inflation for Guinea 2014–2015, St Lucia 2020–2025, Mali 2018–2019 and Zimbabwe 2022 (R-115)', () => {
		const rate = (e: string, y: number) => {
			const c = history.cpi[e]!;
			return 100 * (c.values[y - c.start]! / c.values[y - 1 - c.start]! - 1);
		};
		for (const [e, y, r, tier] of [
			['GN', 2014, 9.7, 'A'], // was 6.2
			['GN', 2015, 8.2, 'A'], // was 11.8
			['LC', 2020, 0.1, 'A'], // was -1.8
			['LC', 2021, 3.8, 'A'], // was 2.4
			['LC', 2022, 9.7, 'A'],
			['LC', 2023, 3.9, 'A'],
			['LC', 2024, -0.8, 'A'],
			['LC', 2025, 0.7, 'A'], // was 2.0
			['ML', 2018, 1.9, 'B'], // was 0.3
			['ML', 2019, -3, 'B'], // was -1.7
			['ZW', 2022, 193.4, 'D'] // was 104.7
		] as const) {
			expect(rate(e, y), `${e} ${y}`).toBeCloseTo(r, 1);
			expect(tierAt(history.cpi[e]!, y), `${e} ${y}`).toBe(tier);
		}
		// The years on either side keep their growth.
		expect(rate('GN', 2016)).toBeCloseTo(8.17, 1);
		expect(rate('LC', 2019)).toBeCloseTo(0.54, 1);
		expect(rate('ML', 2020)).toBeCloseTo(0.44, 1);
		expect(rate('ZW', 2021)).toBeCloseTo(98.55, 1);
		expect(rate('ZW', 2023)).toBeCloseTo(667.36, 1);
	});

	it('has the official prices of the USSR, Bulgaria and Romania, as C (R-020)', () => {
		const c = (e: string, y: number) => {
			const s = history.cpi[e]!;
			return s.values[y - s.start]!;
		};
		// UN Statistical Yearbooks, joined: 1980 = 100 is 112 in 1989 for the USSR.
		for (const [e, a, b, ratio] of [
			['RU', 1980, 1989, 1.12],
			['RU', 1970, 1980, 1.03],
			['RU', 1953, 1989, 1.0979],
			['BG', 1979, 1980, 123 / 108],
			['BG', 1953, 1958, 96 / 124],
			['RO', 1961, 1963, 100 / 99],
			['RO', 1963, 1970, 100 / 97]
		] as const)
			expect(c(e, b) / c(e, a), `${e} ${a}–${b}`).toBeCloseTo(ratio, 2);
		for (const [e, y] of [
			['RU', 1953],
			['RU', 1988],
			['BG', 1953],
			['BG', 1979],
			['RO', 1961],
			['RO', 1969]
		] as const)
			expect(tierAt(history.cpi[e]!, y), `${e} ${y}`).toBe('C');
		// 1961's new rouble was worth ten old ones, and prices carried on.
		const r = run(100, 'SUR', 1970, 'SUR', 1989);
		expect(amount(r)).toBeCloseTo(115.36, 1);
		// Nothing is carried across the years without prices.
		expect(run(100, 'X-SUB', 1924, 'SUR', 1970).ok).toBe(false);
	});

	it('has Romanian prices 1950–60, worked out, as D (R-020)', () => {
		const s = history.cpi.RO!;
		const c = (y: number) => s.values[y - s.start]!;
		for (const [y, v] of [
			[1950, 0.7781],
			[1951, 0.8053],
			[1952, 0.8139], // 1951 × (370 / 365) / 1.003: pay over real wages
			[1953, 0.7759],
			[1954, 0.7827],
			[1955, 0.9001],
			[1956, 0.8731],
			[1957, 0.9438],
			[1958, 0.957],
			[1959, 0.998],
			[1960, 0.98]
		] as const) {
			expect(c(y) / c(1962), `${y}`).toBeCloseTo(v, 3);
			expect(tierAt(s, y), `${y}`).toBe('D');
		}
		// The reform of January 1952 divided pay and prices alike by 20.
		expect(amount(run(1000, 'X-ROU', 1950, 'ROL', 1954))).toBeCloseTo(
			(1000 / 20) * (c(1954) / c(1950)),
			2
		);
		// Nothing covers 1948–49, or joins 1947 to 1950.
		expect(run(100, 'X-ROE', 1946, 'ROL', 1954).ok).toBe(false);
		for (const y of [1948, 1949]) expect(c(y) ?? null).toBeNull();
	});

	it('has East German prices 1950–80 and 1985–90, as C (R-021)', () => {
		const s = history.cpi.DD!;
		const c = (y: number) => s.values[y - s.start];
		// The UN's list prices, then the Federal Statistical Office's index, both 1980 = 100.
		for (const [y, v] of [
			[1970, 101.01],
			[1980, 100],
			[1985, 107.1],
			[1989, 112.3],
			[1990, 110.489] // 98.4% of 1989: May to December
		] as const) {
			expect(c(y), `${y}`).toBeCloseTo(v, 2);
			expect(tierAt(s, y)).toBe('C');
		}
		for (const y of [1981, 1982, 1983, 1984]) expect(c(y) ?? null).toBeNull();
		const r = run(100, 'DDM', 1980, 'EUR', 2025);
		expect(amount(r)).toBeCloseTo(122.27, 1);
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		// 1957 yearbook, p. 479: 146 in 1950 and 91 in 1955, on 1953 = 100.
		near(c(1950)! / c(1955)!, 146 / 91, 1e-5);
		expect(run(100, 'DDM', 1949, 'EUR', 2025).ok).toBe(false);
	});

	it('has the schilling’s trade rate for 1950, and 1949 as C (R-011)', () => {
		const r = run(2136, 'ATS', 1950, 'USD', 1950, 'cti');
		expect(amount(r)).toBeCloseTo(100, 6); // was 106.8
		expect(r).toMatchObject({ ok: true, tier: 'C' });
		expect(run(100, 'ATS', 1949, 'USD', 1949, 'cti')).toMatchObject({ ok: true, tier: 'C' });
	});

	it('reads the IMF outlook’s fiscal years, as C (R-115)', () => {
		for (const [e, y] of [
			['BD', 1980],
			['BD', 1985],
			['AF', 2002],
			['AF', 2025]
		] as const)
			expect(tierAt(history.cpi[e]!, y)).toBe('C');
		expect(tierAt(history.cpi.BD!, 1986)).toBe('A');
		// No year that wasn't over when the outlook was published.
		const weo = history.sources.findIndex((s) => s.id === 'imf-weo');
		expect(weo).toBeGreaterThan(-1);
		for (const c of Object.values(history.cpi))
			for (const [, to, source] of c.segments)
				if (source === weo) expect(to).toBeLessThanOrEqual(2025);
	});

	it('carries on indices that stopped (R-009)', () => {
		const rise = (e: string, a: number, b: number) => {
			const c = history.cpi[e]!;
			return c.values[b - c.start]! / c.values[a - c.start]!;
		};
		near(rise('CW', 2019, 2025), 104.7 / 84.8, 2e-3); // Curaçao's statistics office
		near(rise('KY', 2016, 2024), 134.2 / 99.1, 2e-3); // the Cayman Islands' statistics office
		near(rise('NC', 2016, 2025), 107.0698 / 96.5355, 1e-3); // ISEE
		near(rise('MM', 2020, 2021), 171.646 / 161.57, 1e-3); // Burma's statistics office
		near(rise('ER', 2019, 2025), 1.39134, 1e-3);
		near(rise('SY', 2019, 2025), 24138.64 / 896.16, 1e-3);
		// R-108: the bureau's own index from 2011, not the IMF's, which joined two bases without rescaling.
		near(rise('SY', 2010, 2012), 1.4507, 1e-3);
		near(rise('SY', 2012, 2013), 264.54 / 145.07, 1e-3); // was 1.40
		near(rise('SY', 2013, 2014), 324.17 / 264.54, 1e-3); // was 1.11
		near(rise('SY', 2010, 2019), 8.9616, 1e-3); // was 6.15
		for (const [e, y, tier] of [
			['CW', 2025, 'A'],
			['KY', 2025, 'B'],
			['MM', 2021, 'A'],
			['MM', 2023, 'B'],
			['MM', 2025, 'C'],
			['ER', 2021, 'C'],
			['ER', 2025, 'D'],
			['SY', 2012, 'B'],
			['SY', 2013, 'B'],
			['SY', 2019, 'B'],
			['SY', 2021, 'D'],
			['SY', 2022, 'C'],
			['SY', 2024, 'D'],
			['SY', 2025, 'C']
		] as const)
			expect([e, y, tierAt(history.cpi[e]!, y)]).toEqual([e, y, tier]);
	});

	it('fills wartime prices in eastern Europe, and takes Bulgaria’s 1952 reform at 25 to 1 (R-020)', () => {
		near(amount(run(1000, 'BGO', 1940, 'BGO', 1944)), 3104, 5e-3);
		near(amount(run(1000, 'X-ROE', 1940, 'X-ROE', 1943)), 2855, 5e-3);
		near(amount(run(98, 'X-PLL', 1938, 'X-PLL', 1939)), 97, 1e-3);
		expect(history.lineage.find((l) => l.from === 'BGO' && l.to === 'BGM')).toMatchObject({
			ratio: 25,
			tier: 'C'
		});
	});

	it('joins China’s prices across 1942–49, at D (R-078)', () => {
		expect(run(100, 'X-CNU', 1937, 'X-CNR', 1950)).toMatchObject({ ok: true, tier: 'D' });
		near(amount(run(100, 'X-CNU', 1937, 'X-CNR', 1950)), 1_913_590, 1e-3);
		near(amount(run(100, 'X-CNU', 1937, 'X-CNU', 1947)), (100 * 3_786_835) / 103, 1e-3);
		near(amount(run(100, 'X-CNU', 1937, 'X-CNU', 1941)), (100 * 1294) / 103, 1e-3);
		// No yearly figure for the years whose average says nothing.
		const c = history.cpi.CN!;
		for (const y of [1948, 1949]) expect(c.values[y - c.start] ?? null).toBeNull();
	});
});

describe('golden: prices integrated on 2026-12-18 (R-109)', () => {
	it('prices across hidden changes of base and part-year averages (R-109)', () => {
		near(amount(run(100, 'CDF', 2008, 'CDF', 2009)), 146.1, 0.001); // was 102.8
		near(amount(run(100, 'CDF', 2009, 'CDF', 2010)), 123.5, 0.001); // was 107.1
		near(amount(run(100, 'ROL', 1989, 'ROL', 1990)), 105.1, 0.001); // was 227.9
		near(amount(run(100, 'ROL', 1990, 'ROL', 1991)), 261.1, 0.001); // was 330.6
		near(amount(run(100, 'LSL', 2008, 'LSL', 2009)), 107.3, 0.001); // was 83.1
		near(amount(run(1000, 'DJF', 2012, 'DJF', 2013)), 1010.6, 0.001); // was 874.4
		near(amount(run(100, 'BZD', 2004, 'BZD', 2005)), 103.7, 0.001); // was 98.9
		near(amount(run(1000, 'IQD', 2006, 'IQD', 2007)), 1308, 0.001); // was 899
		near(amount(run(100, 'KES', 2007, 'KES', 2008)), 115.1, 0.001); // was 126.2
		near(amount(run(100, 'NGN', 1983, 'NGN', 1984)), (100 * 94.8) / 67.9, 0.001); // was 117.8
		near(amount(run(100, 'GHC', 2000, 'GHC', 2001)), 132.9, 0.001); // was 141.5
		near(amount(run(100, 'MVR', 2003, 'MVR', 2004)), 106.3, 0.001); // was 98.3
		near(amount(run(100, 'GEL', 2002, 'GEL', 2003)), 104.8, 0.001); // was 100.8
		near(amount(run(1000, 'RWF', 1994, 'RWF', 1995)), 1560, 0.001); // was 1410
		near(amount(run(1000, 'ALL', 2001, 'ALL', 2002)), 1055, 0.001); // was 1078
		const r = run(100, 'LSL', 2008, 'LSL', 2025);
		expect(r.ok && r.tier).toBe('B');
	});
});

describe('golden: Hungary 1914–24 and Poland across the war (R-020, 2026-12-19)', () => {
	const at = (e: string, y: number) => {
		const c = history.cpi[e]!;
		return c.values[y - c.start] ?? null;
	};

	it('has Budapest’s prices through the korona’s inflation, at D', () => {
		near(amount(run(1000, 'X-HUK', 1924, 'X-HUK', 1925)), 1222.4, 1e-3); // was 939
		near(amount(run(1000, 'X-HUK', 1922, 'X-HUK', 1923)), 15_913, 1e-3);
		near(amount(run(100, 'X-HUK', 1920, 'X-HUK', 1921)), 143.46, 1e-3);
		expect(run(1000, 'X-HUK', 1923, 'HUF', 2025)).toMatchObject({ ok: true, tier: 'D' });
		expect(run(1000, 'X-HUK', 1925, 'X-HUK', 1926)).toMatchObject({ ok: true, tier: 'B' });
		near(at('HU', 1918)! / at('HU', 1914)!, 554.1 / 107.8, 1e-4);
	});

	it('joins Poland’s prices across the war, at D, with Kraków’s for 1940–44 (R-193)', () => {
		near(at('PL', 1945)! / at('PL', 1938)!, 7597 / 98, 1e-4);
		expect(history.cpi.PL!.breaks).toBeUndefined();
		expect(history.cpi.PL!.segments.find((s) => s[0] === 1945)?.[3]).toBe('D');
		[5.35, 11.26, 24.68, 42.4, 58.79].forEach((times, i) => {
			near(at('PL', 1940 + i)! / at('PL', 1939)!, times, 2e-3);
			const seg = history.cpi.PL!.segments.find(([a, b]) => 1940 + i >= a && 1940 + i <= b);
			expect(seg?.[3]).toBe('D');
		});
	});

	it('fills Bulgaria’s prices of 1948–51 from a chart, between 1947 and 1952 (R-020, 2026-12-24)', () => {
		const share = (y: number) =>
			Math.log(at('BG', y)! / at('BG', 1947)!) / Math.log(at('BG', 1952)! / at('BG', 1947)!);
		// The chart reads 424, 465, 484, 592, 720 and 740.
		for (const [y, index] of [
			[1948, 465],
			[1949, 484],
			[1950, 592],
			[1951, 720]
		] as const)
			near(share(y), Math.log(index / 424) / Math.log(740 / 424), 1e-4);
	});
});

describe('golden: prices from yearbooks and national offices (2026-12-24)', () => {
	const at = (e: string, y: number) => {
		const s = history.cpi[e]!;
		return s.values[y - s.start] ?? null;
	};
	const tier = (e: string, y: number) =>
		history.cpi[e]!.segments.find(([a, b]) => y >= a && y <= b)?.[3];
	const place = (e: string, y: number) =>
		history.places?.[e]?.find((p) => y >= p.from && y <= p.to)?.place;

	it('has Manila’s fall in prices after the war as real, and starts at 1935 (R-007)', () => {
		near(at('PH', 1937)! / at('PH', 1938)!, 88.8 / 92.1, 1e-5);
		for (const y of [1935, 1946, 1947]) expect(tier('PH', y), `${y}`).toBe('B');
	});

	it('has no halving of China’s prices in 1912 (R-007)', () => {
		near(at('CN', 1912)! / at('CN', 1911)!, 388.387 / 369.172, 1e-5);
		expect([tier('CN', 1912), place('CN', 1912)]).toEqual(['D', 'Beijing']);
		expect(tier('CN', 1913)).toBe('C');
	});

	it('takes the Cape’s prices from De Zwart’s own basket, in the money in use (R-192)', () => {
		const s = history.cpi.ZA!;
		expect(s.start).toBe(1653);
		// In sterling the basket's silver moves as its price does: 604.1 g in 1839, 520.9 in 1840.
		near(at('ZA', 1840)! / at('ZA', 1839)!, 520.9 / 604.1, 1e-3);
		// 1823 is in rix-dollars of £0.078 and 1830 in pounds, 40 rix-dollars to £3.
		near(at('ZA', 1830)! / at('ZA', 1823)!, (361 / 284) * 0.078 * (40 / 3), 1e-3);
		expect([1805, 1806, 1810, 1811, 1903].map((y) => tier('ZA', y))).toEqual([
			'C',
			'D',
			'D',
			'C',
			'C'
		]);
		expect(s.segments.some(([a, , n]) => a < 1912 && history.sources[n]!.id === 'clio-cpi')).toBe(
			false
		);
		// Within three times of British prices, where the rix-dollar was 21 to 210 times under.
		for (const [c, y] of [
			['X-ZAR', 1788],
			['X-ZAR', 1804],
			['X-ZAR', 1818],
			['X-ZAR', 1823],
			['X-GBP-ZA', 1830],
			['X-GBP-ZA', 1870]
		] as const) {
			const usd = (m: 'itc' | 'gb') => amount(run(1, c, y, 'USD', 2019, m));
			const share = usd('itc') / usd('gb');
			expect(share, `${c} ${y}`).toBeGreaterThan(1 / 3);
			expect(share, `${c} ${y}`).toBeLessThan(3);
		}
	});

	it('takes Iran, Burma and Belgium back before the war (R-018)', () => {
		near(at('IR', 1948)! / at('IR', 1937)!, 7.75, 1e-4);
		near(at('MM', 1948)! / at('MM', 1931)!, 360 / 112, 1e-4);
		near(at('BE', 1938)! / at('BE', 1920)!, 761 / 455, 1e-4);
		// 1936–38 is 727.33 on April 1914; 1947 is 342.9 on 1936–38, and 1949 380.6.
		near(amount(run(100, 'BEF', 1914, 'BEF', 1947)), 2494.03, 1e-4);
		near(amount(run(100, 'BEF', 1939, 'BEF', 1949)), (100 * 380.6) / 105.8, 1e-3);
		// The Leuven institute has 1945 level with 1946, and 1947 at 3.25 times 1939, against 3.24 here.
		near(at('BE', 1945)! / at('BE', 1946)!, 1, 1e-5);
		near(at('BE', 1947)! / at('BE', 1939)!, 286 / 88, 0.005);
		expect(at('BE', 1917)).toBeNull();
		expect([tier('IR', 1940), tier('MM', 1935), tier('BE', 1914), tier('BE', 1930)]).toEqual([
			'B',
			'C',
			'C',
			'B'
		]);
	});

	it('carries Saigon to 1973, and no further (R-018)', () => {
		near(at('VN', 1948)! / at('VN', 1942)!, 3935 / 191, 1e-4);
		// 45, 55 or 56 and 100 in 1948, 1949 and 1953: the 14th issue's 35 for 1949 is 1948's.
		near(at('VN', 1953)! / at('VN', 1949)!, 100 / 56, 0.02);
		near(at('VN', 1973)! / at('VN', 1970)!, 2.14, 1e-4);
		near(at('VN', 1970)! / at('VN', 1961)!, 590 / 90, 1e-3);
		expect([place('VN', 1945), place('VN', 1970)]).toEqual(['Saigon', 'Saigon']);
		expect(run(100, 'X-SVP', 1960, 'X-SVP', 1970)).toMatchObject({ ok: true, tier: 'C' });
		// The đồng of 1978, the North's, gets nothing from it.
		expect(run(100, 'X-SVP', 1970, 'VND', 2020).ok).toBe(false);
		expect(run(100, 'VNN', 1979, 'VNN', 1984).ok).toBe(false);
	});

	it('has Jakarta’s prices for 1948–59 at D (R-018)', () => {
		near(at('ID', 1960)! / at('ID', 1953)!, 169 / 39, 1e-4);
		expect([tier('ID', 1950), place('ID', 1957), at('ID', 1949)]).toEqual(['D', 'Jakarta', null]);
	});

	it('has Czechoslovakia’s prices from 1953, and Prague’s before 1949 (R-154)', () => {
		near(at('CZ', 1990)! / at('CZ', 1989)!, 124 / 113, 1e-4);
		near(at('CZ', 1989)! / at('CZ', 1980)!, 1.13, 1e-4);
		near(at('CZ', 1954)! / at('CZ', 1953)!, 0.97, 1e-4);
		near(at('CZ', 1980)! / at('CZ', 1965)!, 112 / 91, 1e-4);
		near(amount(run(100, 'X-CSO', 1929, 'X-CSO', 1938)), (100 * 105) / 106, 1e-4);
		near(at('CZ', 1948)! / at('CZ', 1937)!, 3.22, 1e-4);
		expect([at('CZ', 1949), at('CZ', 1952)]).toEqual([null, null]);
		expect(run(100, 'X-CSR', 1948, 'CSK', 1960).ok).toBe(false);
		expect(run(100, 'CSK', 1970, 'CZK', 2020)).toMatchObject({ ok: true, tier: 'C' });
		expect([tier('CZ', 1940), place('CZ', 1940), place('CZ', 1960)]).toEqual([
			'C',
			'Prague',
			undefined
		]);
	});

	it('has Aden’s prices for South Yemen, apart from Yemen’s (R-021)', () => {
		near(amount(run(100, 'YDD', 1970, 'YDD', 1989)), (100 * 366) / 105, 1e-4);
		near(amount(run(100, 'YDD', 1965, 'YDD', 1967)), (100 * 109) / 104, 1e-4);
		near(at('YD', 1985)! / at('YD', 1984)!, 353 / (264 * 1.278), 1e-4);
		expect(run(100, 'YDD', 1967, 'YDD', 1970).ok).toBe(false);
		expect(run(100, 'YDD', 1980, 'YER', 2010).ok).toBe(false);
		expect(tier('YD', 1980)).toBe('C');
		expect(place('YD', 1980)).toBe('Aden');
		// The north's: Sana'a from 1972, then its towns (R-171).
		expect(history.cpi.YE!.start).toBe(1972);
		expect(place('YE', 1980)).toBe('Sana’a');
	});
});

describe('golden: currencies named in other currencies’ articles (2026-12-21)', () => {
	const OZ = 31.1034768;
	const grams = (id: string, y: number) => amount(run(1, id, y, 'XAG', y, 'cti')) * OZ;
	const rate = (id: string, to: string, y: number) => amount(run(1, to, y, id, y, 'cti'));

	it('values the silver ones by their silver', () => {
		near(grams('X-SAH', 1920), 24.055 * 0.917, 1e-4); // the mejidie's weight, .917
		near(grams('X-INQ', 1810), 166.477 * 0.06479891, 1e-4); // Chalmers, 166.477 grains
		near(grams('X-CNK', 1900), 37.8, 1e-4);
		near(grams('X-SAN', 1926), 24.055 * 0.917, 1e-4); // the Hejaz riyal's silver
		near(grams('X-ITU', 1840), 4.72 * 0.666, 1e-4); // 4.72 g at 666 thousandths
		expect(run(1, 'X-ITU', 1840, 'XAG', 1840, 'cti')).toMatchObject({ ok: true });
		expect(run(1, 'X-CNK', 1900, 'XAG', 1900, 'cti')).toMatchObject({ tier: 'C' });
	});

	it('puts the others at their fixed rates', () => {
		near(grams('X-COR', 1825), 17.17 / 8, 1e-3); // an eighth of the Colombian peso's silver
		near(rate('X-PLF', 'X-DEP', 1920), 1, 1e-4);
		near(rate('X-ITQ', 'X-FRR', 1812), 1, 1e-4);
		near(rate('X-SOL', 'ITL', 1930), 1, 1e-4);
		near(rate('X-CRR', 'X-XCA', 1845), 8, 1e-4);
		near(rate('X-TTS', 'X-XSD', 1805), 1, 1e-4);
		near(rate('X-TTB', 'X-XSD', 1805), 1, 1e-4);
		near(rate('X-XTR', 'X-RUE', 1918), 1, 1e-4);
		near(rate('X-XLP', 'X-XLT', 1400), 0.8, 1e-4);
	});

	it('values Honduras’s copper money by what it passed for in silver (R-136)', () => {
		const silver = 415 * 0.06479891 * 0.85; // the Central American dollar of 1847–58
		for (const [y, copper, tier] of [
			[1853, 12, 'D'], // Squier
			[1854, 14, 'C'], // Scherzer
			[1855, 16, 'D'], // Wells
			[1858, 20, 'D'], // Squier again
			[1862, 64, 'D'] // Heritage
		] as const) {
			near(grams('X-HNR', y), silver / 8 / copper, 1e-3);
			expect(run(1, 'X-HNR', y, 'XAG', y, 'cti')).toMatchObject({ tier });
		}
		near(grams('X-HNR', 1845), (415 * 0.06479891 * 0.887) / 24, 1e-3); // Dunlop: a third
		near(grams('X-HNP', 1862), silver / 64, 1e-3);
		const { value, low } = history.fx['X-HNP']!.anchors!.find((x) => x.year === 1862)!;
		near(value / low!, 64 / 20, 1e-3); // Squier's 20 in 1858 is the other end
		near(grams('X-HNP', 1862), 8 * grams('X-HNR', 1862), 1e-3);
		// No rate was found for 1863–65: E, between the copper's last one and the metal in the coin.
		const metal = (27.8 / 8 / 453.59237) * 0.175 * 371.25 * 0.06479891;
		for (const y of [1863, 1864, 1865]) {
			near(grams('X-HNP', y), Math.sqrt((silver / 64) * metal), 1e-3);
			expect(run(1, 'X-HNP', y, 'XAG', y, 'cti')).toMatchObject({ tier: 'E' });
		}
		const copper = history.fx['X-HNP']!.anchors!.find((x) => x.year <= 1864 && x.year > 1862)!;
		near(OZ / copper.high!, metal, 1e-3);
		near(OZ / copper.low!, silver / 64, 1e-3);
		for (const [y, tier] of [
			[1866, 'C'],
			[1868, 'C'],
			[1869, 'D']
		] as const) {
			near(grams('X-HNP', y), silver, 1e-3); // the Guatemalan peso
			near(grams('X-HNP', y), grams('X-GTP', y), 1e-3);
			expect(run(1, 'X-HNP', y, 'XAG', y, 'cti')).toMatchObject({ tier });
		}
	});

	it('says that Italian Somaliland’s own silver was struck but not issued (R-167)', () => {
		const lira = history.fx['X-SOL']!;
		for (const seg of lira.segments) {
			const note = history.notes![seg[4]!]!;
			if (seg[0] < 1941) expect(note).toContain('not been necessary to put them into circulation');
			expect(note).not.toMatch(/circulat(ing|ed) (beside|alongside)/);
		}
	});

	it('rates Italian Somaliland’s lira at the British occupation’s 480 to the pound in 1941 (R-203)', () => {
		// Rennell of Rodd (1948): set in March 1941; Italy’s 71.25 was “fictitious”.
		const pound = run(1, 'GBP', 1941, 'X-SOL', 1941);
		expect(pound).toMatchObject({ tier: 'B' });
		near(amount(pound), 480, 1e-3);
		const shilling = history.lineage.find((l) => l.from === 'X-SOL' && l.to === 'X-EAS')!;
		expect(shilling).toMatchObject({ ratio: 24, tier: 'B', informational: true });
	});

	it('takes Liberia from its dollar to sterling, and from sterling to the US dollar (R-203)', () => {
		const link = (from: string, to: string) =>
			history.lineage.find((l) => l.from === from && l.to === to);
		expect(link('X-LRL', 'GBP')).toBeDefined();
		// Gardner (2014): the British coins were bought in at $4 to the pound in 1942–43.
		expect(link('GBP', 'LRD')).toMatchObject({ date: '1943-06-30', ratio: 0.25, tier: 'B' });
	});

	it('links them to what came before and after', () => {
		for (const [from, to] of [
			['X-SOR', 'X-SOL'],
			['X-SAH', 'X-SAN'],
			['X-SAN', 'SAR'],
			['X-COR', 'COP'],
			['X-ITU', 'X-XTF'],
			['X-CRR', 'X-CRP'],
			['X-HNR', 'X-HNP'],
			['X-IDJ', 'X-NIG'],
			['X-NIG', 'X-IDJ'],
			['X-XLP', 'X-XLT']
		])
			expect(
				history.lineage.some((l) => l.from === from && l.to === to),
				`${from} → ${to}`
			).toBe(true);
	});

	it('values the VOC’s guilder by the coins it was counted in (2026-12-25)', () => {
		for (const [y, g, tier] of [
			[1620, 10.708, 'C'], // rijksdaalder at 48 stuivers
			[1645, 8.567, 'C'], // at 60
			[1700, 8.567, 'D'], // “heavy”; “light” was 6.85 g
			[1770, 7.627, 'D'], // the rupee at 30 stuivers
			[1810, 6.943, 'D']
		] as const) {
			near(grams('X-IDG', y), g, 1e-3);
			expect(run(1, 'X-IDG', y, 'XAG', y, 'cti')).toMatchObject({ tier });
		}
		// Between two standards (R-200).
		for (const y of [1652, 1744])
			expect(run(1, 'X-IDG', y, 'XAG', y, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		near(rate('X-IDG', 'X-IDV', 1770), 1.5, 1e-3); // 30 stuivers to the rupee
		expect(history.lineage.find((l) => l.from === 'X-IDG' && l.to === 'X-NIG')?.ratio).toBe(1.5);
	});

	it('starts the Cypriot pound in 1879 and the Djibouti franc in 1909 (2026-12-25)', () => {
		for (const y of [1879, 1900, 1913]) near(rate('CYP', 'GBP', y), 1, 1e-4);
		for (const y of [1909, 1930, 1944]) near(rate('DJF', 'X-FRR', y), 1, 1e-4);
		// Not at par after 1945: 1.70 French francs (R-174), then the IMF's 126 and 214.392 to the dollar.
		near(rate('DJF', 'X-FRR', 1947), 1 / 1.7, 1e-3);
		near(rate('DJF', 'USD', 1948), 126, 1e-3);
		near(rate('DJF', 'USD', 1949), 214.392, 1e-3);
	});

	it('uses Kabul’s free market from 1985, and fills gold in 1933 and Liberia in 2025 (R-174)', () => {
		for (const [y, v, tier] of [
			[1985, 136.88, 'D'], // was the official 50.6, as to 1993
			[1986, 148.44, 'D'],
			[1988, 219.565, 'D'],
			[1990, 553.75, 'D'],
			[1991, 850, 'D'],
			[1992, 1202.5, 'D'],
			[1993, 1459.5, 'D'],
			[1994, 3646.92, 'D'], // had none
			[1995, 6800, 'D'], // was the official 1,000
			[1996, 14_150, 'C'],
			[1998, 35_831.25, 'C'], // was the official 3,000
			[2001, 64_636.6, 'C']
		] as const) {
			near(rate('AFA', 'USD', y), v, 1e-4);
			expect(run(1, 'USD', y, 'AFA', y, 'cti')).toMatchObject({ tier });
		}
		near(1 / rate('XAU', 'USD', 1933), 25.56, 1e-4); // $20.67 to the spring, about $34 in December
		expect(run(1, 'XAU', 1933, 'USD', 1933, 'cti')).toMatchObject({ tier: 'C' });
		near(rate('LRD', 'USD', 2025), 192.94, 1e-5);
		expect(run(1, 'USD', 2025, 'LRD', 2025, 'cti')).toMatchObject({ tier: 'A' });
	});

	it('uses Kabul’s legal bazaar, and what Philippine exporters got (R-174)', () => {
		for (const [y, v, tier] of [
			[1953, 35.25, 'D'],
			[1955, 43.5, 'D'], // was the official 16.80
			[1956, 54.1667, 'D'],
			[1960, 41.5167, 'C'], // was the official 20
			[1965, 73.4833, 'C'], // was the official 45
			[1971, 87.6775, 'C'],
			[1976, 49.5325, 'C']
		] as const) {
			near(rate('AFA', 'USD', y), v, 1e-4);
			expect(run(1, 'USD', y, 'AFA', y, 'cti')).toMatchObject({ tier });
		}
		near(rate('PHP', 'USD', 1961), 2.75, 1e-4); // was the official 2.02
		near(rate('X-SVP', 'USD', 1963), 60, 1e-4);
	});

	it('uses what people paid for dollars in Chile, Bolivia and Suriname (R-174)', () => {
		near(rate('X-CLS', 'USD', 1945), 37.18, 1e-4);
		near(rate('X-CLS', 'USD', 1952), 71, 1e-4); // was the official 31
		near(rate('X-CLS', 'USD', 1959), 1056, 1e-4);
		expect(run(1, 'USD', 1952, 'X-CLS', 1952, 'cti')).toMatchObject({ tier: 'C' });
		near(rate('BOP', 'USD', 1982), 164.76, 1e-3);
		near(rate('BOP', 'USD', 1983), 802.5, 1e-4); // was the official 231.6
		near(rate('BOP', 'USD', 1984), 9898.1, 1e-4);
		near(rate('BOP', 'USD', 1985), 727_967, 1e-4);
		near(rate('SRG', 'USD', 1993), 42.16, 1e-3); // was the official 1.785
		near(rate('SRG', 'USD', 1994), 197.1, 1e-3); // the World Bank's 222 has a hundredfold slip
		for (const [id, year] of [
			['BOP', 1983],
			['SRG', 1993]
		] as const)
			expect(run(1, 'USD', year, id, year, 'cti')).toMatchObject({ tier: 'D' });
		// Libya's "parallel" months of 1955 are a straight line between two points.
		const libya = history.fx['X-LYP']!.segments.find((s) => s[0] <= 1955 && s[1] >= 1955)!;
		expect(history.notes![libya[4] as number] ?? '').not.toMatch(/parallel market/);
	});

	it('uses the second legal rates of 1968–78, and the black market in Guinea (R-174)', () => {
		near(rate('EGP', 'USD', 1975), 0.391304, 1e-5); // official: nearly all trade was still done at it
		expect(
			history.notes![
				history.fx.EGP!.segments.find((s) => s[0] <= 1975 && s[1] >= 1975)![4] as number
			]
		).toContain('about 0.597');
		near(rate('EGP', 'USD', 1976), 0.67091, 1e-4); // four rates, by days
		near(rate('EGP', 'USD', 1977), 0.707, 1e-4);
		near(rate('EGP', 'USD', 1979), 0.7, 1e-4); // one rate again
		near(rate('LKR', 'USD', 1968), 7.668, 1e-3);
		near(rate('LKR', 'USD', 1975), 11.63, 1e-4); // was the official 7.007
		near(rate('LKR', 'USD', 1977), 13.395, 1e-3);
		near(rate('JMD', 'USD', 1977), 1.1476, 1e-3); // was the basic 0.909
		near(rate('JMD', 'USD', 1978), 1.5229, 1e-3);
		near(rate('GNS', 'USD', 1975), 57.083, 1e-4); // was the official 20.7
		near(rate('GNS', 'USD', 1979), 30.583, 1e-4);
		for (const [id, year, tier] of [
			['EGP', 1975, 'C'],
			['LKR', 1972, 'C'],
			['JMD', 1977, 'C'],
			['GNS', 1976, 'E'],
			['GNS', 1980, 'D']
		] as const)
			expect(run(1, 'USD', year, id, year, 'cti'), `${id} ${year}`).toMatchObject({ tier });
	});

	it('adds the Java rupee and the Genevan franc by their silver (2026-12-25)', () => {
		near(grams('X-IDV', 1760), 11.44, 1e-3);
		near(grams('X-IDV', 1803), 13.15 * 0.792, 1e-3); // 10.41 g
		near(grams('X-CHR', 1845), 4.5, 1e-3); // 200 francs to the kilogram at .900
		near(rate('X-CHR', 'X-FRR', 1845), 1, 0.02); // equal by law; the French franc goes by market rates
		expect(run(1, 'X-IDV', 1760, 'XAG', 1760, 'cti')).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-IDV', 1803, 'XAG', 1803, 'cti')).toMatchObject({ tier: 'C' });
		for (const [from, to] of [
			['X-INM', 'X-IDV'],
			['X-IDV', 'X-NIG'],
			['X-CHG', 'X-CHR'],
			['X-CHR', 'CHF']
		])
			expect(
				history.lineage.some((l) => l.from === from && l.to === to),
				`${from} → ${to}`
			).toBe(true);
		expect(history.lineage.some((l) => l.from === 'X-CHG' && l.to === 'CHF')).toBe(false);
	});

	it('adds the peso fuerte, the Guinean peseta and the Ruanda-Urundi franc (2026-12-25)', () => {
		near(rate('X-ARC', 'X-ARF', 1870), 25, 1e-4); // the bank's fixed rate of 1867–75
		near(rate('X-ARF', 'GBP', 1870), 4.9, 1e-4);
		near(rate('X-ARF', 'GBP', 1840), 16 / 3.22638, 1e-4); // a sixteenth of the onza
		expect(run(1, 'X-ARF', 1840, 'GBP', 1840, 'cti')).toMatchObject({ tier: 'C' });
		near(rate('X-GQP', 'ESP', 1971), 1, 1e-4);
		near(rate('X-XRU', 'USD', 1961), 50, 1e-4);
		// The ekwele was a peseta, then half of one; it was 857 to the dollar here in 1975, not 57.
		near(rate('GQE', 'ESP', 1975), 1, 1e-4);
		near(rate('GQE', 'ESP', 1980), 560 / 366, 1e-4);
		near(rate('GQE', 'ESP', 1983), 2, 1e-4);
		expect(run(1, 'GQE', 1978, 'ESP', 1978, 'cti')).toMatchObject({ tier: 'D' });
		for (const [from, to, date] of [
			['X-ARF', 'ARM', '1881'],
			['ESP', 'X-GQP', '1969-10-12'],
			['X-GQP', 'GQE', '1975-09-29'],
			['X-BCF', 'X-XRU', '1960-09-02'],
			['X-XRU', 'RWF', '1964-04-24'],
			['X-XRU', 'BIF', '1964-05-19']
		])
			expect(history.lineage.find((l) => l.from === from && l.to === to)).toMatchObject({
				ratio: 1,
				date
			});
	});

	it('adds Lucca’s, Argentina’s, El Salvador’s, North Borneo’s and the North German (2026-12-24)', () => {
		near(rate('X-ITB', 'X-XFL', 1795), 1.1, 1e-4); // Kelly: Florence's lira at 22 soldi
		near(rate('X-ITF', 'X-FRR', 1806), 1, 1e-4);
		near(grams('X-ARE', 1820), 24.443 / 8, 1e-4); // an eighth of the Spanish dollar
		near(rate('X-SVR', 'X-XCA', 1835), 8, 1e-4);
		near(rate('X-MYN', 'X-SSD', 1910), 1, 1e-4);
		near(rate('X-MNZ', 'X-CNU', 1922), 1, 1e-4);
		expect(run(1, 'X-MNZ', 1922, 'X-CNU', 1922, 'cti')).toMatchObject({ tier: 'D' });
		expect(history.lineage.find((l) => l.from === 'X-MNZ' && l.to === 'MNT')).toMatchObject({
			ratio: 1,
			date: '1925-12-09'
		});
		near(rate('X-MYN', 'X-MYD', 1950), 1, 1e-4);
		near(grams('X-DEN', 1700), 19.488, 1e-4); // Leipzig, 12 to the Cologne mark
		near(grams('X-DEN', 1780), 17.5392, 1e-4); // the Convention, 13⅓
		expect(run(1, 'X-DEN', 1740, 'XAG', 1740, 'cti')).toMatchObject({ tier: 'D' });
		// The last rate for deposits and debts, 30 December 1923 (Liganda).
		expect(history.lineage.find((l) => l.from === 'X-PLF' && l.to === 'X-PLD')).toMatchObject({
			ratio: 750e9,
			date: '1923-12-30',
			tier: 'B'
		});
	});
});

describe('golden: links from laws and central banks (R-113, 2026-12-24)', () => {
	const link = (from: string, to: string) =>
		history.lineage.find((x) => x.from === from && x.to === to)!;

	it('rates the links whose law or central bank gives the day and the ratio at A', () => {
		for (const [from, to, date, ratio] of [
			['X-SUL', 'SUR', '1961-01-01', 10],
			['X-ROE', 'X-ROU', '1947-08-16', 20_000],
			['BGM', 'BGL', '1962-01-01', 10],
			['GEK', 'GEL', '1995-10-02', 1e6],
			['RUR', 'GEK', '1993-04-05', 1],
			['X-SUC', 'X-SUB', '1924-03-10', 50_000],
			['RUR', 'UAK', '1992-01-10', 1],
			['MCF', 'EUR', '1999-01-01', 6.55957],
			['X-REF', 'FRF', '1975-01-01', 50],
			['X-UYN', 'UYP', '1975-07-01', 1000],
			['XCD', 'BBD', '1973-12-03', 1],
			['X-BMP', 'BMD', '1970-02-06', 100 / 240],
			['GBP', 'X-XWD', '1951-08-01', 1 / 4.8],
			['X-INP', 'X-INE', '1959-01-01', 1 / 6],
			['XOF', 'MLF', '1962-07-01', 1],
			['X-GHN', 'X-GHD', '1965-07-19', 1 / 2.4],
			['X-TNF', 'TND', '1958-11-01', 1000],
			['X-XWP', 'X-GHN', '1958-07-14', 1],
			['ZWL', 'ZWG', '2024-04-05', 2498.7242],
			['X-USD-ZW', 'ZWL', '2019-02-22', 1],
			['X-AOP', 'X-AOG', '1928-08-01', 1.25],
			['X-EAS', 'ETB', '1945-07-23', 2],
			['ZAR', 'SZL', '1974-09-06', 1],
			['X-EAS', 'TZS', '1966-06-14', 1],
			['X-CNU', 'X-CNG', '1948-08-19', 3e6],
			['X-TWL', 'TWD', '1949-06-15', 40_000],
			['ILP', 'ILR', '1980-02-24', 10]
		] as const) {
			expect(link(from, to), `${from} → ${to}`).toMatchObject({ date, tier: 'A' });
			expect(link(from, to).ratio, `${from} → ${to}`).toBeCloseTo(ratio, 6);
		}
	});

	it('gives Oman’s rial 13⅓ Gulf rupees, by its decree of 1970, not 21', () => {
		expect(link('X-GUR', 'X-OMS')).toMatchObject({ date: '1970-05-07', tier: 'A' });
		expect(link('X-GUR', 'X-OMS').ratio).toBeCloseTo(40 / 3, 6);
		near(amount(run(1000, 'X-GUR', 1970, 'X-OMS', 1970, 'cti')), 75, 1e-3);
	});

	it('keeps the Gulf rupee at 13⅓ to the pound to 1970, through sterling’s devaluation', () => {
		for (const year of [1965, 1967, 1968, 1969, 1970])
			near(amount(run(1, 'GBP', year, 'X-GUR', year)), 40 / 3, 1e-3);
		near(amount(run(1, 'USD', 1969, 'X-GUR', 1969)), 5.5556, 0.005);
	});

	it('takes the Gulf money of 1965 into each country’s own, not at Oman’s later rate', () => {
		// Bahrain's prices stand in, 17.9657 to 20.0364; Qatar and the Trucial States left at par in 1966.
		const prices = 20.0364 / 17.9657;
		for (const method of ['itc', 'cti'] as const) {
			for (const id of ['X-QDR', 'QAR', 'AED'])
				near(amount(run(100, id, 1965, id, 1970, method)), 100 * prices, 1e-4);
			near(amount(run(100, 'X-GUR', 1965, 'X-QDR', 1970, method)), 100 * prices, 1e-4);
			near(amount(run(100, 'X-GUR', 1965, 'BHD', 1970, method)), 10 * prices, 1e-4);
			// Oman kept the rupee to May 1970: 13⅓ to the rial.
			for (const id of ['X-OMS', 'OMR'])
				near(amount(run(100, id, 1965, id, 1970, method)), 100 * prices, 1e-4);
		}
		near(amount(run(100, 'QAR', 1965, 'USD', 1970)), (100 * prices) / 4.7619, 1e-4);
		near(amount(run(100, 'OMR', 1965, 'USD', 1970)), (100 * prices * 40) / 3 / 5.55556, 1e-4);
		// In 1969 an Omani's rupee was worth less than Qatar's riyal and a tenth of a Bahraini dinar.
		near(amount(run(100, 'X-GUR', 1969, 'X-QDR', 1969)), 85.714, 1e-4);
		near(amount(run(100, 'X-GUR', 1969, 'BHD', 1969)), 8.5714, 1e-4);
	});

	it('starts the West Indian dollar in August 1951, after the colonies’ own at the same 4s 2d', () => {
		expect(history.fx['X-XWD']!.start).toBe(1951);
		for (const id of ['X-TTD', 'X-GYB', 'X-XWA']) {
			expect(link(id, 'X-XWD')).toMatchObject({ date: '1951-08-01', ratio: 1 });
			for (const year of [1948, 1949, 1950, 1951])
				near(amount(run(4.8, id, year, 'GBP', year)), 1, 0.005);
		}
		// Before 1951 the dollar walks back to Trinidad’s, one for one.
		near(amount(run(4.8, 'X-XWD', 1940, 'GBP', 1940)), 1, 1e-4);
	});

	it('ends the Azores’ real on 1 July 1932, at 1,250 to the escudo', () => {
		expect(link('X-PTI', 'PTE')).toMatchObject({ date: '1932-07-01', ratio: 1250, tier: 'A' });
		near(amount(run(1250, 'X-PTI', 1932, 'PTE', 1932, 'cti')), 1, 1e-4);
	});

	it('ends Saint Pierre’s franc in 1972, the Portuguese Indian escudo in May 1962', () => {
		expect(link('X-PMF', 'FRF')).toMatchObject({ date: '1973-01-01', ratio: 50, tier: 'B' });
		near(amount(run(50, 'X-PMF', 1970, 'FRF', 1970, 'cti')), 1, 0.01);
		expect(link('X-INE', 'INR')).toMatchObject({ date: '1962-05-15', tier: 'B' });
		expect(link('X-MGC', 'KMF')).toMatchObject({ date: '1976', tier: 'B' });
		near(amount(run(6, 'X-INE', 1961, 'INR', 1961, 'cti')), 1, 0.01);
	});
});

describe('golden: rice in Suzhou, in Qing taels (R-051)', () => {
	it('a shi of second-grade rice cost 1.37 taels in 1746 and 2.63 in 1786 (C)', () => {
		const r = run(1.37, 'X-CNL', 1746, 'X-CNL', 1786, 'rice');
		expect(amount(r)).toBeCloseTo(2.63, 9);
		expect(r.ok && r.tier).toBe('C');
		expect(r.ok && r.steps).toMatchObject([
			{ place: 'Suzhou', product: 'second-grade rice', unit: 'shi (103.5 litres)' }
		]);
	});

	it('keeps Wang’s 2.96 taels for 1834, which his moving average confirms', () => {
		expect(amount(run(2.96, 'X-CNL', 1834, 'X-CNL', 1835, 'rice'))).toBeCloseTo(2.37, 9);
	});

	it('has no price in a year Wang extrapolated, nor outside 1696–1856', () => {
		for (const y of [
			1695, 1697, 1699, 1700, 1702, 1703, 1704, 1705, 1729, 1730, 1732, 1822, 1824, 1857
		])
			expect(run(1, 'X-CNL', y, 'X-CNL', 1746, 'rice').ok).toBe(false);
		for (const y of [1696, 1856]) expect(run(1, 'X-CNL', y, 'X-CNL', 1746, 'rice').ok).toBe(true);
	});
});

describe('golden: rice in Korea, in yang (R-051, R-149)', () => {
	it('120 litres of unhulled rice cost 1.42 yang in 1745 and 5.07 in 1891 (C)', () => {
		const r = run(1.42, 'X-KRJ', 1745, 'X-KRJ', 1891, 'rice');
		expect(amount(r)).toBeCloseTo(5.07, 2);
		expect(r.ok && r.tier).toBe('C');
	});

	it('has no price in a year with one season, nor once nickel coins came in', () => {
		for (const y of [1746, 1892, 1900])
			expect(run(1, 'X-KRJ', y, 'X-KRJ', 1745, 'rice').ok).toBe(false);
	});
});

describe('golden: North Korea’s markets (R-008, R-021)', () => {
	it('takes the market’s rate from 2003, and the old won before the reform of 2009', () => {
		// 3,824 old won in October 2009; about 1,260 new ones on average in 2010.
		for (const [id, year, perUsd, tier] of [
			['X-KPL', 2003, 778.5, 'D'],
			['X-KPL', 2009, 3824, 'D'],
			['KPW', 2010, 1260, 'D'],
			['KPW', 2014, 7990, 'C'],
			['KPW', 2023, 8325, 'C'],
			['KPW', 2025, 28355, 'C']
		] as const) {
			const r = run(perUsd, id, year, 'USD', year, 'cti');
			near(amount(r), 1, 1e-4);
			expect(r.ok && r.tier).toBe(tier);
		}
	});

	it('says what the official rate was, and that the older won is another one', () => {
		const note = (y: number, s = history.fx.KPW!) =>
			history.notes![s.segments.find(([from, to]) => from <= y && y <= to)![4]!]!;
		expect(note(2009, history.fx['X-KPL']!)).toMatch(
			/official rate was 139.*100 of them became one new won/
		);
		expect(note(2025)).toMatch(/AsiaPress.*Daily NK’s reports give 28,966/);
	});

	it('has the price of rice from 2010, apart from the general index', () => {
		const r = run(5595, 'KPW', 2023, 'KPW', 2025, 'rice');
		expect(amount(r)).toBeCloseTo(15361, 6);
		expect(r.ok && r.tier).toBe('C');
		const first = run(790, 'KPW', 2010, 'KPW', 2011, 'rice');
		expect(first.ok && first.tier).toBe('D');
		// 2009's prices are in the old won.
		expect(run(1, 'X-KPL', 2009, 'KPW', 2011, 'rice').ok).toBe(false);
	});

	it('gives the won of 1959–2009 an entry of its own, 100 to the one after it', () => {
		expect(history.lineage).toContainEqual(
			expect.objectContaining({ from: 'X-KPL', to: 'KPW', date: '2009-11-30', ratio: 100 })
		);
		expect(history.fx.KPW!.start).toBe(2009);
	});
});

describe('golden: Haiti’s paper gourde, 1885–1919 (2026-12-25)', () => {
	it('takes the premium on American gold on top of the dollar', () => {
		for (const [year, gourdes, tier] of [
			[1885, 1.4504, 'D'], // R-136: between 65% and 27½%
			[1884, 1.0347, 'D'],
			[1886, 1.4058, 'D'],
			[1888, 1.3503, 'D'],
			[1890, 1.1875, 'C'],
			[1895, 1.2, 'C'],
			[1896, 1.39, 'C'],
			[1897, 1.72, 'C'],
			[1898, 2.48, 'C'],
			[1899, 2.7225, 'C'],
			[1900, 2.12, 'C'],
			[1901, 2.2375, 'C'],
			[1902, 2.38, 'C'],
			[1903, 2.586, 'C'], // 53 of Le Nouvelliste’s quotations
			[1904, 5, 'C'],
			[1905, 6.225, 'C'],
			[1908, 7.42, 'C'],
			[1911, 4.4529, 'C'],
			[1912, 4.5, 'D'],
			[1913, 4.25, 'C'],
			[1914, 4.8, 'D'],
			[1915, 6.786, 'C'],
			[1916, 5.11, 'C'],
			[1917, 5, 'C'],
			[1918, 4.5, 'D'],
			[1919, 5, 'B']
		] as const) {
			const r = run(1, 'USD', year, 'HTG', year, 'cti');
			near(amount(r), gourdes, 1e-4);
			expect(r.ok && r.tier, String(year)).toBe(tier);
		}
	});
});

describe('golden: years the converter said had no rate (R-174, 2027-01-01)', () => {
	it('uses the Christiania exchange’s own rates for the speciedaler, 1819–74', () => {
		for (const [year, daler] of [
			[1819, 6.124], // from April
			[1822, 8.9855],
			[1825, 4.9459],
			[1842, 4.4806],
			[1874, 4.5323]
		] as const) {
			const r = run(1, 'GBP', year, 'X-NOR', year, 'cti');
			near(amount(r), daler, 1e-4);
			expect(r.ok && r.tier, String(year)).toMatch(/[BC]/);
		}
		// Before quotations began, the coin's silver.
		near(amount(run(1, 'X-NOR', 1817, 'XAG', 1817, 'cti')) * 31.1034768, 25.28, 1e-4);
	});

	it('fills the first and last years of moneys fixed to another', () => {
		const pars: [string, number, string, number][] = [
			['GBP', 1949, 'X-PAP', 1],
			['GBP', 1927, 'X-PAP', 1],
			['X-FRR', 1959, 'FRF', 0.01],
			['CSK', 1992, 'SKK', 1],
			['X-DEG', 1873, 'X-DET', 1 / 3],
			['GBP', 1871, 'X-NSD', 5],
			['GBP', 1871, 'X-PEC', 1.5],
			['SEK', 1873, 'X-SER', 1],
			['PTE', 1976, 'TPE', 1],
			['MXP', 1886, 'X-ICP', 1],
			['NLG', 1830, 'X-NIG', 1],
			['GBP', 1820, 'X-AUC', 1],
			['X-DEP', 1918, 'X-PLM', 1]
		];
		for (const [from, year, to, ratio] of pars)
			near(amount(run(1, from, year, to, year, 'cti')), ratio, 1e-4);
	});

	it('gives the new money of 1991–93, 1946–47 and 2009 what was paid for it', () => {
		for (const [id, year, rate] of [
			['HRD', 1991, 86.185],
			['MKN', 1992, 646.52],
			['MDC', 1993, 1254.55],
			['MDL', 1993, 3.7],
			['TMM', 1993, 2],
			['KPW', 2009, 38.24],
			['X-PLB', 1945, 270]
		] as const) {
			const r = run(1, 'USD', year, id, year, 'cti');
			near(amount(r), rate, 2e-3);
			expect(r.ok && r.tier, `${id} ${year}`).toBe('D');
		}
		// The Republic's rupiah at a Jakarta money-changer's, in guilders.
		near(amount(run(1, 'X-IDP', 1946, 'NLG', 1946, 'cti')), 1.7056, 1e-3);
		near(amount(run(1, 'X-IDP', 1947, 'NLG', 1947, 'cti')), 0.58522, 1e-3);
	});

	// R-200: gaps before 1800, in grams of silver a unit.
	it('values the coins of 1000–1800 that had no standard, by their silver', () => {
		const standards: [string, number, number, string][] = [
			['X-IRT', 1510, 1843.2, 'C'],
			['X-IRT', 1535, 1228.8, 'C'],
			['X-IRT', 1552, 921.6, 'C'],
			['X-IRT', 1560, 576, 'C'],
			['X-IRT', 1600, 384, 'C'],
			['X-PLO', 1610, 18.85, 'C'],
			['X-PLO', 1625, 9.145, 'C'],
			['X-PLO', 1650, 8.408, 'C'],
			['X-PLO', 1675, 4.204, 'C'],
			['X-PLO', 1690, 3.604, 'C'],
			['X-ESM', 1260, 23.4, 'C'],
			['X-ESM', 1270, 15.3, 'C'],
			['X-ESM', 1280, 3.3, 'D'],
			['X-ITG', 1150, 87.92, 'C'],
			['X-ITG', 1245, 63.24, 'C'],
			['X-ITM', 1030, 172.8, 'D'],
			['X-ITM', 1170, 120, 'D'],
			['X-XVL', 1045, 55.86, 'C'],
			['X-XVL', 1185, 23.46, 'C'],
			['X-ESB', 1176, 86.77, 'C'],
			['X-ESB', 1230, 53.28, 'C'],
			['X-ESB', 1350, 62.37, 'C'],
			['X-ESV', 1300, 62.37, 'C'],
			['X-ESY', 1350, 53.69, 'C'],
			['X-ESY', 1400, 35.79, 'C'],
			['X-DET', 1759, 11.841, 'C'],
			['X-DET', 1762, 7.795, 'D'],
			['X-IEO', 1468, 80.91, 'C'],
			['X-IEO', 1556, 46.66, 'C'],
			['X-DKM', 1386, 32.81, 'D'],
			['X-NOP', 1280, 0.2923, 'D'],
			['X-KRJ', 1679, 9.375, 'D'],
			['X-KRJ', 1752, 18.75, 'C'],
			['X-KRJ', 1769, 14.42, 'C'],
			['X-KRJ', 1776, 13.96, 'D'],
			['X-KRJ', 1784, 9.764, 'D'],
			['X-CHZ', 1750, 10.63, 'D'],
			// Navarre's pennies: 1.15 g, 1.1 g and 1.05 g by reign, a third silver; 216 to the mark in 1264.
			['X-ESN', 1140, 0.3833, 'D'],
			['X-ESN', 1170, 0.3667, 'D'],
			['X-ESN', 1200, 0.35, 'E'],
			['X-ESN', 1240, 0.2008, 'E'],
			['X-ESN', 1244, 0.3765, 'D'],
			['X-ESN', 1264, 0.3393, 'C'],
			// Serbia's dinar by ruler, average weight times silver.
			['X-RSM', 1350, 1.2707, 'D'],
			['X-RSM', 1380, 0.6975, 'E'],
			['X-RSM', 1395, 0.4341, 'D'],
			['X-RSM', 1404, 0.3564, 'E'],
			['X-RSM', 1415, 0.9547, 'D'],
			['X-RSM', 1430, 0.7408, 'D'],
			['X-RSM', 1445, 0.8612, 'D'],
			['X-RSM', 1458, 0.6394, 'E'],
			// The German pfennig: Cologne's of 1.4 g at 92%, then the middle of the known ones.
			['X-DEO', 1110, 1.288, 'E'],
			['X-DEO', 1180, 1.0227, 'E'],
			['X-DEO', 1225, 0.9025, 'E'],
			['X-DEO', 1275, 0.66, 'E'],
			['X-DEO', 1350, 0.3363, 'E'],
			['X-DEO', 1395, 0.2565, 'E'],
			// Frankfurt's, after Cologne's and then at half of it.
			['X-DEF', 1200, 1.288, 'E'],
			['X-DEF', 1270, 0.644, 'E'],
			// Norway's penny: 0.44 g of silver, then 2 and 3 counted marks to the weighed mark.
			['X-NOP', 1080, 0.27, 'E'],
			['X-NOP', 1100, 0.44, 'D'],
			['X-NOP', 1150, 0.4385, 'E'],
			['X-NOP', 1240, 0.2924, 'D'],
			// Barcelona's penny of 1.2 g, 240 to the lliura.
			['X-ESB', 935, 288, 'E'],
			['X-ESB', 995, 288, 'E'],
			['X-CNW', 880, 0.0373, 'D'],
			['X-UAC', 1620, 0.33, 'D'],
			['X-UAC', 1783, 5.6 / 120, 'E'], // a 120th of the last khans' kuruş (R-207)
			['X-XTB', 1780, 4.05, 'E']
		];
		for (const [id, year, grams, tier] of standards) {
			const r = run(1, id, year, 'XAG', year, 'cti');
			near(amount(r) * 31.1034768, grams, 2e-3);
			expect(r.ok && r.tier, `${id} ${year}`).toBe(tier);
		}
		near(amount(run(1, 'X-PTR', 1770, 'X-PTI', 1770, 'cti')), 1.25, 1e-3);
		near(amount(run(1, 'GBP', 1602, 'X-IEO', 1602, 'cti')), 3, 1e-3);
	});

	it('carries a known value a little way, at tier E, and no further', () => {
		for (const [id, year] of [
			['X-XLT', 1203],
			['X-ITP', 1180],
			['X-DEO', 1090],
			['X-KRJ', 1760]
		] as const) {
			const r = run(1, id, year, 'XAG', year, 'cti');
			expect(r.ok && r.tier, `${id} ${year}`).toBe('E');
		}
		expect(run(1, 'X-XAH', 1100, 'XAG', 1100, 'cti').ok).toBe(false);
	});
});

describe('first and last years (R-207)', () => {
	it.each([
		['X-XPD', -499, -329], // the tablet of 500–499 BCE, not the earliest possible date of about 515
		['X-XPS', -499, -329],
		['X-XMK', -479, -335], // Head: no coins of Alexander I before 480 BCE
		['X-XGA', -579, -319], // Milbank: silver ended by 320 BCE or a little later
		['X-UAC', 1441, 1783], // Album: Şahin Giray's akçe of 1777–83
		['X-XCO', 772, 1031],
		['X-XAM', 1058, 1147],
		['X-INB', 1617, 1949], // Codrington: the kori with Jahangir's name
		['X-INS', 1793, 1901], // the regent Manaji Rao's rupees, 1789–93
		['X-NPM', 1640, 1931] // Rhodes: the mohar's weight from 1640
	] as const)('%s runs from %i to %i', (id, from, to) => {
		expect(byId.get(id)).toMatchObject({ validFrom: from, validTo: to });
		expect(byId.get(id)?.validFromIsDataStart).toBeUndefined();
	});

	// R-208's reading: the first sums found in two islands' pounds, and the first mention of Pisa's money.
	it.each([
		['X-VCC', 1767, 1839, true],
		['X-DMC', 1778, 1841, true],
		['X-ITP', 1151, 1406, undefined]
	] as const)('%s runs from %i to %i', (id, from, to, dataStart) => {
		expect(byId.get(id)).toMatchObject({ validFrom: from, validTo: to });
		expect(byId.get(id)?.validFromIsDataStart).toBe(dataStart);
	});

	it('values the three currencies in their new first years', () => {
		const pound = (id: string, y: number) => 1 / amount(run(1, id, y, 'GBP', y, 'cti'));
		// Four johannes of 36s sterling for £13 4s currency: 66 / 36, which is the dollar's 8s 3d over 4s 6d.
		for (const y of [1767, 1787, 1797]) near(pound('X-VCC', y), 66 / 36, 1e-5);
		near(pound('X-VCC', 1798), 2.25, 1e-3);
		// Atwood: 85 per cent under the French, 80 in 1791.
		for (const y of [1778, 1783]) near(pound('X-DMC', y), 1.85, 1e-5);
		near(pound('X-DMC', 1791), 1.8, 1e-5);
		for (const [id, y] of [
			['X-VCC', 1767],
			['X-DMC', 1778]
		] as const)
			expect(run(1, id, y, 'GBP', y, 'cti'), id).toMatchObject({ tier: 'D' });
		expect(run(1, 'X-DMC', 1787, 'GBP', 1787, 'cti')).toMatchObject({ ok: true, tier: 'E' });
		// Pisa's lira held twice the silver before about 1165.
		for (const [y, grams] of [
			[1151, 70],
			[1164, 70],
			[1170, 49.5],
			[1180, 35],
			[1201, 35]
		] as const) {
			const r = run(1, 'X-ITP', y, 'XAG', y, 'cti');
			near(amount(r) * 31.1034768, grams, 1e-3);
			expect(r, `${y}`).toMatchObject({ tier: 'E' });
		}
	});

	it('gives no value for years that no source supports', () => {
		for (const [id, year] of [
			['X-XMK', -470], // the first analysed coins are later
			['X-XGA', -415], // Athens held the island, and no coins were struck
			['X-INB', 1700],
			['X-INB', 1830], // between the rates of 1820 and 1837
			['X-INS', 1820]
		] as const)
			expect(run(1, id, year, 'XAG', year, 'cti').ok, `${id} ${year}`).toBe(false);
		expect(run(1, 'X-XGA', -350, 'XAG', -350, 'cti')).toMatchObject({ ok: true, tier: 'D' });
	});
});
