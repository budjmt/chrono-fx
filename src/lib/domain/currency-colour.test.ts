import { describe, expect, it } from 'vitest';
import { colourOf, hueFor, lineageColours } from './currency-colour.js';
import type { LineageLink } from './types.js';

const link = (from: string, to: string, date: string) =>
	({ from, to, date, ratio: 1, tier: 'A', source: 's', citation: 'c' }) as LineageLink;

describe('lineageColours', () => {
	it('gives a line of descent a family of colours, alike but each its own', () => {
		const colours = lineageColours(
			[link('A', 'B', '1900'), link('B', 'C', '1950'), link('C', 'D', '2000')],
			[]
		);
		// The first keeps its code's colour; each successor turns the hue a little and steps its shade.
		expect(colours.has('A')).toBe(false);
		const line = ['A', 'B', 'C', 'D'].map((id) => colourOf({ id, colour: colours.get(id) }));
		expect(line.map((c) => (c.hue - hueFor('A') + 360) % 360)).toEqual([0, 14, 28, 42]);
		expect(new Set(line.map((c) => `${c.hue} ${c.shade}`)).size).toBe(4);
	});

	it('starts a new line where a currency branches off rather than takes over', () => {
		const colours = lineageColours(
			[link('CSK', 'CZK', '1993-02-08'), link('CSK', 'SKK', '1993-02-08')],
			[]
		);
		// The Czech koruna takes over the line; the Slovak koruna branches off with its own colour.
		expect(colours.get('CZK')?.hue).toBe((hueFor('CSK') + 14) % 360);
		expect(colours.has('SKK')).toBe(false);
	});
});
