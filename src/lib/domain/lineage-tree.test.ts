import { describe, expect, it } from 'vitest';
import { lineageFamilies, lineageTimeline } from './lineage-tree.js';
import type { LineageLink } from './types.js';

const link = (from: string, to: string, date: string, extra: Partial<LineageLink> = {}) =>
	({ from, to, date, ratio: 1, tier: 'A', source: 's', citation: 'c', ...extra }) as LineageLink;

describe('lineageFamilies', () => {
	it('keeps unconnected currencies apart, oldest family first', () => {
		const f = lineageFamilies([link('B1', 'B2', '1990'), link('A1', 'A2', '1800')]);
		expect(f.map((x) => x.currencies)).toEqual([
			['A1', 'A2'],
			['B1', 'B2']
		]);
	});
});

describe('lineageTimeline', () => {
	it('groups a merge on one date into one changeover', () => {
		const t = lineageTimeline([
			link('DEM', 'EUR', '1999-01-01'),
			link('FRF', 'EUR', '1999-01-01'),
			link('GRD', 'EUR', '2001-01-01')
		]);
		expect(t.rows.map((r) => [r.event.kind, r.event.from, r.event.to])).toEqual([
			['merge', ['DEM', 'FRF'], ['EUR']],
			['change', ['GRD'], ['EUR']]
		]);
	});

	it('groups a split on one date into one changeover', () => {
		const t = lineageTimeline([link('CSK', 'CZK', '1993-02-08'), link('CSK', 'SKK', '1993-02-08')]);
		expect(t.rows[0]!.event).toMatchObject({ kind: 'split', from: ['CSK'], to: ['CZK', 'SKK'] });
	});

	it('creates a currency before replacing it, though the year alone sorts first', () => {
		const t = lineageTimeline([link('RUR', 'LVR', '1992'), link('SUR', 'RUR', '1992-01-01')]);
		expect(t.rows.map((r) => r.event.to)).toEqual([['RUR'], ['LVR']]);
	});

	it('draws every currency, a chain of changeovers in one straight lane', () => {
		const t = lineageTimeline([
			link('A', 'B', '1900'),
			link('B', 'C', '1950'),
			link('C', 'D', '2000')
		]);
		expect(t.width).toBe(1);
		expect(t.segments.map((s) => [s.currency, s.lane, s.start, s.end, s.before, s.after])).toEqual([
			['A', 0, { row: 0, at: 'from' }, { row: 0, at: 'from' }, true, false],
			['B', 0, { row: 0, at: 'to' }, { row: 1, at: 'from' }, false, false],
			['C', 0, { row: 1, at: 'to' }, { row: 2, at: 'from' }, false, false],
			['D', 0, { row: 2, at: 'to' }, { row: 2, at: 'to' }, false, true]
		]);
	});

	it('branches a split from the old lane to one beside it for each new currency', () => {
		const t = lineageTimeline([
			link('CSK', 'CZK', '1993-02-08', { primarySuccessor: true }),
			link('CSK', 'SKK', '1993-02-08')
		]);
		expect(t.rows[0]!.branches.map((b) => [b.link.to, b.from, b.to])).toEqual([
			['CZK', 0, 0],
			['SKK', 0, 1]
		]);
		expect(t.rows[0]!.dots.map((d) => [d.currency, d.lane, d.at])).toEqual([
			['CSK', 0, 'from'],
			['CZK', 0, 'to'],
			['SKK', 1, 'to']
		]);
	});

	it('puts every family on one timeline in date order, each in lanes of its own', () => {
		const t = lineageTimeline([
			link('A1', 'A2', '1800'),
			link('B1', 'B2', '1850'),
			link('A2', 'A3', '1900'),
			link('B2', 'B3', '1950')
		]);
		expect(t.rows.map((r) => r.event.date)).toEqual(['1800', '1850', '1900', '1950']);
		const lane = (c: string) => t.segments.find((s) => s.currency === c)!.lane;
		expect(lane('A2')).not.toBe(lane('B2'));
	});

	it('frees a lane once its currency is last seen, as predecessor or successor', () => {
		const t = lineageTimeline([
			link('X0', 'X', '1800'),
			link('Y', 'X', '1850'),
			link('Z0', 'Z', '1900'),
			link('Z', 'Z1', '1950')
		]);
		expect(t.segments.find((s) => s.currency === 'Z0')!.lane).toBe(0);
		expect(t.segments.find((s) => s.currency === 'X')!.after).toBe(true);
	});
});
