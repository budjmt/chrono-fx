import { geoDistance, geoRotation } from 'd3-geo';
import { expect, it } from 'vitest';
import { turned, type Turn } from './turn.js';

const middle = ([lambda, phi]: Turn): [number, number] => [-lambda, -phi];
/** What is seen that many radians right of the middle and above it. */
const seen = (turn: Turn, right: number, up: number) =>
	geoRotation(turn).invert!([(right * 180) / Math.PI, (up * 180) / Math.PI]);

it.each([0, 45, 80, 89, -89.9])('moves the ground with the finger at latitude %s', (lat) => {
	for (const [dx, dy] of [
		[30, 0],
		[0, 30],
		[-20, 25]
	] as const) {
		const from: Turn = [-20, -lat, 0];
		const to = turned(from, dx, dy, 1000);
		expect(geoDistance(middle(from), middle(to))).toBeCloseTo(Math.hypot(dx, dy) / 1000, 6);
		// What was in the middle is now where the finger is.
		const under = geoRotation(to)(middle(from)).map((n) => (n * Math.PI * 1000) / 180);
		if (Math.abs(lat) > 72) {
			expect(under[0]).toBeCloseTo(dx, 0);
			expect(under[1]).toBeCloseTo(-dy, 0);
		}
	}
});

it('goes over the pole and down the other side', () => {
	let turn: Turn = [0, -80, 0];
	for (let i = 0; i < 35; i++) turn = turned(turn, 0, 10, 1000);
	// 350 pixels of 1000 to the radian: 20 degrees, 10 of them beyond the pole.
	expect(middle(turn)[1]).toBeCloseTo(79.9, 0);
	expect(Math.abs(middle(turn)[0])).toBeCloseTo(180, 0);
});

it('has north up again away from the poles', () => {
	let turn: Turn = [0, -30, 0];
	for (let i = 0; i < 40; i++) turn = turned(turn, 10, 0, 500);
	expect(Math.abs(turn[2])).toBeLessThan(3);
	turn = [0, -85, 120];
	for (let i = 0; i < 90; i++) {
		// Towards the equator, whichever way that is on the screen.
		const [x, y] = [Math.sin((turn[2] * Math.PI) / 180), -Math.cos((turn[2] * Math.PI) / 180)];
		const [a, b] = [turned(turn, 10 * x, 10 * y, 1000), turned(turn, -10 * x, -10 * y, 1000)];
		turn = Math.abs(a[1]) < Math.abs(b[1]) ? a : b;
	}
	expect(Math.abs(turn[1])).toBeLessThan(45);
	expect(Math.abs(turn[2])).toBeLessThan(3);
	expect(seen(turn, 0, 0.1)[1]).toBeGreaterThan(middle(turn)[1]);
});
