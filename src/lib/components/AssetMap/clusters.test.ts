import { describe, expect, it } from 'vitest';
import type { Seizure } from '#lib/domain/asset-map.js';
import {
	blockOf,
	heightOf,
	keepApart,
	MARK_NAMES,
	SYMBOLS,
	WHOLE,
	type Placed
} from './clusters.js';

const event = (kind: Seizure['kind'], amount: number, from = '2020-01-01'): Seizure => ({
	asset: 'BTC',
	place: 'US',
	kind,
	from,
	amount,
	source: 's',
	url: 'https://example.org',
	tier: 'A'
});

describe('blocks of symbols', () => {
	it('have a symbol for each 10,000 BTC, and start a row for a kind that the last one has no room for', () => {
		const { marks } = blockOf([event('sold', 90_000), event('seized', 110_000)], []);
		expect(marks.map((m) => m.kind)).toEqual([
			...Array<string>(11).fill('seized'),
			...Array<string>(9).fill('sold')
		]);
		const rows = (kind: string) => new Set(marks.filter((m) => m.kind === kind).map((m) => m.y));
		for (const y of rows('sold')) expect(rows('seized').has(y)).toBe(false);
	});

	it('show a part by a shorter symbol, on the same foot', () => {
		const { marks } = blockOf([event('seized', 27_500)], []);
		expect(marks.map((m) => m.quarters)).toEqual([4, 4, 3]);
		expect(new Set(marks.map((m) => m.y)).size).toBe(1);
		expect(heightOf(4)).toBe(WHOLE);
		expect(heightOf(3)).toBeLessThan(WHOLE);
	});

	it('hold all their symbols, which overlap but never hide one another', () => {
		const events = [event('seized', 190_000), event('sold', 3_000), event('sold', 61_000)];
		const { marks, halfWidth, halfHeight } = blockOf(events, []);
		for (const [i, m] of marks.entries()) {
			expect(Math.abs(m.x) + 5).toBeLessThanOrEqual(halfWidth);
			expect(m.y).toBeLessThanOrEqual(halfHeight);
			expect(m.y - WHOLE).toBeGreaterThanOrEqual(-halfHeight);
			const next = marks[i + 1];
			if (next?.y === m.y) expect(next.x - m.x).toBeGreaterThanOrEqual(7);
		}
	});

	it('are parted, and stay on the map', () => {
		const at = (x: number, y: number): Placed => ({
			anchorX: x,
			anchorY: y,
			x,
			y,
			halfWidth: 30,
			halfHeight: 20
		});
		const blocks = [at(100, 100), at(104, 102), at(5, 5), at(110, 98)];
		keepApart(blocks, 400, 200);
		for (const [i, a] of blocks.entries()) {
			expect(a.x).toBeGreaterThanOrEqual(30);
			expect(a.y).toBeGreaterThanOrEqual(20);
			for (const b of blocks.slice(i + 1))
				expect(Math.abs(a.x - b.x) > 59 || Math.abs(a.y - b.y) > 39).toBe(true);
		}
	});

	it('go round the map’s buttons, which stay', () => {
		const at = (x: number, y: number) => ({ anchorX: x, anchorY: y, x, y });
		const block: Placed = { ...at(370, 40), halfWidth: 30, halfHeight: 20 };
		const buttons: Placed = { ...at(375, 50), halfWidth: 25, halfHeight: 50, fixed: true };
		keepApart([block, buttons], 400, 300);
		expect([buttons.x, buttons.y]).toEqual([375, 50]);
		expect(buttons.x - block.x > 54 || block.y - buttons.y > 69).toBe(true);
	});

	it('tell kinds apart by shape as well as colour', () => {
		const looks = Object.values(SYMBOLS).map((s) => `${s.shape(WHOLE).path}${s.open}`);
		expect(new Set(looks).size).toBe(Object.keys(MARK_NAMES).length);
	});
});
