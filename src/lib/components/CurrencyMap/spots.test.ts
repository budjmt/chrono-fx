import { geoDistance } from 'd3-geo';
import { expect, it } from 'vitest';
import { bandsAt, dashesAt, gridAt, placeOn, spots, turnOf } from './spots.js';

const CANADA: [number, number] = [-98, 61];
const key = (at: number[]) => at.map((v) => v.toFixed(6)).join();
const GRID = gridAt(230);

it('keeps the dots at the same places as the globe turns', () => {
	const near = (at: [number, number]) => geoDistance(at, [-95, 55]) < 0.2;
	const seen = (front: [number, number], radius: number) =>
		spots(CANADA, 0.45, front, radius, GRID)
			.filter((s) => near(s.at))
			.map((s) => key([...s.at, turnOf(s.i, s.j, 2)]))
			.sort();
	const whole = seen([-95, 55], Math.PI / 2);
	expect(whole.length).toBeGreaterThan(20);
	expect(seen([-60, 40], Math.PI / 2)).toEqual(whole);
	expect(seen([-130, 70], Math.PI / 2)).toEqual(whole);
	// And only leaves out what is out of view when zoomed in.
	expect(seen([-93, 56], 0.3)).toEqual(whole);
});

it('spaces them evenly, far north too', () => {
	const all = spots(CANADA, 0.45, CANADA, 1, GRID).filter((s) => !s.grows);
	expect(all.length).toBeGreaterThan(50);
	for (const a of all) {
		const nearest = Math.min(...all.filter((b) => b !== a).map((b) => geoDistance(a.at, b.at)));
		expect(nearest / GRID.apart).toBeGreaterThan(0.9);
		expect(nearest / GRID.apart).toBeLessThan(1.11);
	}
});

/** Each dot around the middle at a scale, by its place: its colour and its size. */
function dotsAt(scale: number, of: number) {
	const grid = gridAt(scale);
	const all = new Map<string, { turn: number; size: number }>();
	for (let i = -60; i <= 60; i++)
		for (let j = -60; j <= 60; j++) {
			const at = placeOn(grid, i, j);
			if (Math.max(...at.map(Math.abs)) > 0.3) continue;
			const place = at.map((v) => (Math.abs(v) < 1e-9 ? 0 : v));
			all.set(key(place), { turn: turnOf(i, j, of), size: (i + j) & 1 ? grid.grown : 1 });
		}
	return all;
}

it.each([1, 2, 3, 4, 5])('zooms without a jump: dots in %i colours', (of) => {
	let last = dotsAt(200, of);
	for (let scale = 202; scale < 900; scale *= 1.01) {
		const now = dotsAt(scale, of);
		// Those there stay, in their colour and no smaller; new ones start from nothing.
		const wrong = [...last].filter(([at, dot]) => {
			const after = now.get(at);
			return !after || after.turn !== dot.turn || after.size < dot.size - 1e-6;
		});
		const sudden = [...now].filter(([at, { size }]) => size - (last.get(at)?.size ?? 0) > 0.25);
		expect([wrong, sudden]).toEqual([[], []]);
		last = now;
	}
	const turns = [...last.values()].map((d) => d.turn);
	for (let turn = 0; turn < of; turn++)
		expect((turns.filter((t) => t === turn).length * of) / turns.length).toBeCloseTo(1, 0);
});

it.each([2, 3, 5])('zooms without a jump: bands of %i colours', (of) => {
	/** The colour at places along a line across them. */
	const colours = (scale: number) => {
		const { wide, parts } = bandsAt(of, scale);
		return Array.from({ length: 4000 }, (_, k) => {
			const at = k / 2000;
			const band = Math.floor(at / wide);
			const part = parts.find((p) => at - band * wide >= p.from && at - band * wide < p.to);
			return part ? (band + part.turn) % of : -1;
		});
	};
	let last = colours(200);
	for (let scale = 201; scale < 3000; scale *= 1.005) {
		const now = colours(scale);
		expect(now.filter((c, k) => c !== last[k]).length / now.length).toBeLessThan(0.05);
		last = now;
		const widths = bandsAt(of, scale).parts.map((p) => (p.to - p.from) * scale);
		expect(Math.min(...widths)).toBeGreaterThanOrEqual(0);
		expect(Math.max(...widths)).toBeLessThan(13);
	}
});

it('zooms without a jump: dashes', () => {
	const drawn = (scale: number) => {
		const lengths = dashesAt(scale);
		const whole = lengths.reduce((a, b) => a + b);
		return Array.from({ length: 4000 }, (_, k) => {
			let at = (k / 2000) % whole;
			return lengths.findIndex((l) => (at -= l) < 0) % 2 === 0;
		});
	};
	let last = drawn(200);
	for (let scale = 201; scale < 3000; scale *= 1.005) {
		const now = drawn(scale);
		expect(now.filter((on, k) => on !== last[k]).length / now.length).toBeLessThan(0.05);
		last = now;
	}
});
