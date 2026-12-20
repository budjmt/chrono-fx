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

	it('keeps units used side by side apart from a changeover on the same date', () => {
		const t = lineageTimeline([
			link('A', 'C', '1754'),
			link('B', 'C', '1754'),
			link('T', 'C', '1754', { informational: true, alongside: true })
		]);
		expect(t.rows.map((r) => [r.event.kind, r.event.from, r.event.to])).toEqual([
			['merge', ['A', 'B'], ['C']],
			['beside', ['T'], ['C']]
		]);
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
			['B', 0, { row: 0, at: 'from' }, { row: 1, at: 'from' }, false, false],
			['C', 0, { row: 1, at: 'from' }, { row: 2, at: 'from' }, false, false],
			['D', 0, { row: 2, at: 'from' }, { row: 2, at: 'from' }, false, true]
		]);
		// One point where each currency ends and the next begins, the newer one's; no branch.
		expect(t.rows.map((r) => r.points.map((p) => [p.currency, p.previous, p.role]))).toEqual([
			[['B', 'A', 'handover']],
			[['C', 'B', 'handover']],
			[['D', 'C', 'handover']]
		]);
		expect(t.rows.every((r) => !r.branches.length)).toBe(true);
	});

	it('hands a merge’s lane over where the others join it, at the successors’ level', () => {
		const t = lineageTimeline([
			link('DEM', 'EUR', '1999-01-01', { primary: true }),
			link('FRF', 'EUR', '1999-01-01')
		]);
		const row = t.rows[0]!;
		expect(row.points.map((p) => [p.currency, p.lane, p.at, p.role, p.previous])).toEqual([
			['FRF', 1, 'from', 'only', undefined],
			['EUR', 0, 'to', 'handover', 'DEM']
		]);
		expect(row.branches.map((b) => [b.link.from, b.from, b.to])).toEqual([['FRF', 1, 0]]);
		const dem = t.segments.find((s) => s.currency === 'DEM')!;
		expect([dem.start, dem.end]).toEqual([
			{ row: 0, at: 'from' },
			{ row: 0, at: 'to' }
		]);
	});

	it('branches a split from the old lane to one beside it for each new currency', () => {
		const t = lineageTimeline([
			link('CSK', 'CZK', '1993-02-08', { primarySuccessor: true }),
			link('CSK', 'SKK', '1993-02-08')
		]);
		expect(t.rows[0]!.branches.map((b) => [b.link.to, b.from, b.to])).toEqual([['SKK', 0, 1]]);
		expect(t.rows[0]!.points.map((p) => [p.currency, p.lane, p.at, p.role])).toEqual([
			['CZK', 0, 'from', 'handover'],
			['SKK', 1, 'to', 'only']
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

	it('starts and ends each currency in its years where no changeover does', () => {
		const t = lineageTimeline(
			[link('A', 'B', '1900')],
			[
				{ id: 'A', validFrom: 1850, validTo: 1900 },
				{ id: 'B', validFrom: 1900, validTo: 1950 },
				{ id: 'L', validFrom: 1920, validTo: 1940 },
				{ id: 'N', validFrom: 1930 }
			]
		);
		expect(
			t.rows.map((r) => [r.event.date, r.event.kind, [...r.event.from, ...r.event.to]])
		).toEqual([
			['1850', 'start', ['A']],
			['1900', 'change', ['A', 'B']],
			['1920', 'start', ['L']],
			['1930', 'start', ['N']],
			['1940', 'end', ['L']],
			['1950', 'end', ['B']]
		]);
		const seg = (c: string) => t.segments.find((s) => s.currency === c)!;
		// B starts where A became it; L runs from its start to its end; N is still in use.
		expect([seg('A').before, seg('L').before, seg('L').after, seg('N').after]).toEqual([
			false,
			false,
			false,
			true
		]);
		expect(seg('L').end).toEqual({ row: 4, at: 'from' });
		expect(t.rows[0]!.points).toMatchObject([{ currency: 'A', role: 'start', at: 'from' }]);
		expect(t.rows[1]!.points).toMatchObject([{ currency: 'B', role: 'handover', previous: 'A' }]);
		expect(t.rows[5]!.points).toMatchObject([{ currency: 'B', role: 'end' }]);
	});

	it('keeps a line going after a changeover that replaced it in only some places', () => {
		const t = lineageTimeline(
			[link('GBP', 'LKR', '1872'), link('AON', 'AOR', '1995')],
			[
				{ id: 'GBP', validFrom: 1158 },
				{ id: 'AON', validFrom: 1990, validTo: 2000 }
			]
		);
		const seg = (c: string) => t.segments.find((s) => s.currency === c)!;
		// No handover: the rupee branches off, the pound goes on.
		expect(seg('LKR').lane).not.toBe(seg('GBP').lane);
		expect(seg('GBP').after).toBe(true);
		// The kwanza went on after its changeover, but ends in 2000: no dotted end.
		expect(seg('AON').after).toBe(false);
		expect(seg('AON').end.row).toBe(4);
		expect(t.rows.map((r) => [r.event.date, r.event.kind])).toEqual([
			['1158', 'start'],
			['1872', 'change'],
			['1990', 'start'],
			['1995', 'change'],
			['2000', 'end']
		]);
		expect(t.rows[1]!.branches.map((b) => b.link.to)).toEqual(['LKR']);
	});

	it('starts a currency that already existed when it took over from another in its own year', () => {
		const t = lineageTimeline(
			[link('ECS', 'USD', '2000'), link('X', 'Y', '1990')],
			[
				{ id: 'USD', validFrom: 1792 },
				{ id: 'Y', validFrom: 1989 }
			]
		);
		expect(t.rows.map((r) => [r.event.date, r.event.kind])).toEqual([
			['1792', 'start'],
			['1990', 'change'],
			['2000', 'change']
		]);
	});
});

describe('changeovers on one date', () => {
	it('groups those that share no currency, in lanes apart', () => {
		const t = lineageTimeline(
			[link('A', 'B', '1900'), link('C', 'D', '1900'), link('B', 'E', '1900')],
			[]
		);
		// A → B and C → D share no currency: one group. B → E follows on from A → B: the next.
		expect(t.rows.map((r) => r.group)).toEqual([0, 0, 1]);
		const lanes = t.rows.filter((r) => r.group === 0).flatMap((r) => r.points.map((p) => p.lane));
		expect(new Set(lanes).size).toBe(lanes.length);
	});
});

describe('currencies still in use', () => {
	it('run on to the foot of the timeline, keeping their lane', () => {
		const t = lineageTimeline(
			[link('A', 'B', '1900'), link('C', 'D', '1950')],
			[
				{ id: 'B', validFrom: 1900 },
				{ id: 'X', validFrom: 1920, validTo: 1930 }
			]
		);
		const seg = (c: string) => t.segments.find((s) => s.currency === c)!;
		expect(seg('B').present).toBe(true);
		// D has no span to say it's still in use: it ends with a dotted stub, as before.
		expect(seg('D').present).toBe(false);
		// Nothing later takes B's lane.
		const later = t.segments.filter((s) => s.start.row > seg('B').end.row);
		expect(later.every((s) => s.lane !== seg('B').lane)).toBe(true);
	});
});

describe('a start that is only where the figures begin', () => {
	it('leads in dotted, as a currency in use before', () => {
		const t = lineageTimeline(
			[],
			[
				{ id: 'L', validFrom: 1252, validTo: 1500, validFromIsDataStart: true },
				{ id: 'F', validFrom: 1252, validTo: 1500 }
			]
		);
		const seg = (c: string) => t.segments.find((s) => s.currency === c)!;
		expect(seg('L').before).toBe(true);
		expect(seg('F').before).toBe(false);
		const start = t.rows.find((r) => r.event.kind === 'start' && r.event.to[0] === 'L')!;
		expect(start.event.fromData).toBe(true);
		expect(start.points[0]!.role).toBe('through');
	});
});

describe('a commodity', () => {
	it('starts where its figures begin, dotted, and runs on to the present', () => {
		const t = lineageTimeline(
			[link('A', 'B', '1800')],
			[
				{ id: 'A', validFrom: 1700, validTo: 1800 },
				{ id: 'B', validFrom: 1800 },
				{ id: 'XAU', validFrom: -2449, commodity: true }
			]
		);
		expect(t.rows[0]!.event).toMatchObject({
			year: -2449,
			to: ['XAU'],
			fromData: true,
			commodity: true
		});
		const seg = t.segments.find((s) => s.currency === 'XAU')!;
		expect(seg.before).toBe(true);
		expect(seg.present).toBe(true);
	});
});

it('a merge runs on in its primary predecessor’s lane, or in one of its own', () => {
	const lane = (t: ReturnType<typeof lineageTimeline>, c: string) =>
		t.segments.find((s) => s.currency === c)!.lane;
	const withPrimary = lineageTimeline([
		link('AAA', 'EUR', '1999-01-01'),
		link('BBB', 'EUR', '1999-01-01'),
		link('XEU', 'EUR', '1999-01-01', { primary: true })
	]);
	expect(lane(withPrimary, 'EUR')).toBe(lane(withPrimary, 'XEU'));
	const none = lineageTimeline([
		link('AAA', 'NEW', '1999-01-01'),
		link('BBB', 'NEW', '1999-01-01')
	]);
	expect(lane(none, 'NEW')).not.toBe(lane(none, 'AAA'));
	expect(lane(none, 'NEW')).not.toBe(lane(none, 'BBB'));
});
