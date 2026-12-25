import { describe, expect, it } from 'vitest';
import { setApart } from './stripe-colours.js';

describe('setApart', () => {
	it('makes the lighter of two like colours lighter, and leaves the darker', () => {
		const [hryvnia, rouble] = setApart([
			{ hue: 269, shade: -0.07 },
			{ hue: 243, shade: -0.1 }
		]);
		expect(rouble).toEqual({ hue: 243, shade: -0.1 });
		expect(hryvnia!.hue).toBe(269);
		expect(hryvnia!.shade - rouble!.shade).toBeCloseTo(0.17);
	});

	it('sees hues either side of red as near', () => {
		const [a, b] = setApart([
			{ hue: 355, shade: 0 },
			{ hue: 5, shade: 0 }
		]);
		expect(Math.abs(a!.shade - b!.shade)).toBeCloseTo(0.17);
	});

	it('leaves colours alone that are told apart already', () => {
		const euroAndLev = [
			{ hue: 60, shade: 0 },
			{ hue: 220, shade: 0 }
		];
		expect(setApart(euroAndLev)).toEqual(euroAndLev);
	});
});
