import { geoDistance } from 'd3-geo';
import { expect, it } from 'vitest';
import { spots } from './spots.js';

const CANADA: [number, number] = [-98, 61];
const key = (at: number[]) => at.map((v) => v.toFixed(6)).join();

it('keeps the dots at the same places as the globe turns', () => {
	const near = (at: [number, number]) => geoDistance(at, [-95, 55]) < 0.2;
	const seen = (front: [number, number], radius: number) =>
		spots(CANADA, 0.45, front, radius, 0.06)
			.filter((s) => near(s.at))
			.map((s) => key([...s.at, s.turn]))
			.sort();
	const whole = seen([-95, 55], Math.PI / 2);
	expect(whole.length).toBeGreaterThan(20);
	expect(seen([-60, 40], Math.PI / 2)).toEqual(whole);
	expect(seen([-130, 70], Math.PI / 2)).toEqual(whole);
	// And only leaves out what is out of view when zoomed in.
	expect(seen([-93, 56], 0.3)).toEqual(whole);
});

it('spaces them evenly, far north too', () => {
	const all = spots(CANADA, 0.45, CANADA, 1, 0.06).map((s) => s.at);
	for (const a of all) {
		const nearest = Math.min(...all.filter((b) => b !== a).map((b) => geoDistance(a, b)));
		expect(nearest).toBeGreaterThan(0.038);
		expect(nearest).toBeLessThan(0.047);
	}
});
