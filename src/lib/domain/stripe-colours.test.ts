import { describe, expect, it } from 'vitest';
import { colourOf } from './currency-colour.js';
import { setApart } from './stripe-colours.js';

describe('setApart', () => {
	it('makes the lighter of two like colours lighter, and leaves the darker', () => {
		const [light, dark] = setApart([
			{ hue: 269, shade: -0.07 },
			{ hue: 243, shade: -0.1 }
		]);
		expect(dark).toEqual({ hue: 243, shade: -0.1 });
		expect(light!.hue).toBe(269);
		expect(light!.shade - dark!.shade).toBeCloseTo(0.17);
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

	it('keeps the hryvnia’s and the rouble’s own colours where both are used', () => {
		const both = [
			colourOf({ id: 'UAH', colour: { hue: 269, shade: -0.07 } }),
			colourOf({ id: 'RUB', colour: { hue: 243, shade: -0.1 } })
		];
		expect(setApart(both)).toEqual(both);
	});
});
