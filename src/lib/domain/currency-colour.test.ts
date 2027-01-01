import { describe, expect, it } from 'vitest';
import catalog from '../../../static/data/core/catalog.json' with { type: 'json' };
import places from '../../../static/data/map/places.json' with { type: 'json' };
import { colourOf, hueFor } from './currency-colour.js';
import { lineageColours } from './lineage-colours.js';
import type { Currency, LineageLink } from './types.js';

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

it('the commodities are in the colours of what they are', () => {
	const gold = colourOf({ id: 'XAU' });
	const silver = colourOf({ id: 'XAG' });
	const wheat = colourOf({ id: 'X-XWT' });
	const barley = colourOf({ id: 'X-XBL' });
	// Silver near grey; gold, wheat and barley warm yellows and browns, gold the strongest.
	expect(silver.chroma).toBeLessThan(0.15);
	for (const c of [gold, wheat, barley]) {
		expect(c.hue).toBeGreaterThan(50);
		expect(c.hue).toBeLessThanOrEqual(100);
	}
	expect(gold.chroma).toBeGreaterThan(wheat.chroma!);
	expect(wheat.chroma).toBeGreaterThan(barley.chroma!);
	// Whatever the catalog carries for them.
	expect(colourOf({ id: 'XAU', colour: { hue: 10, shade: 0 } })).toEqual(gold);
});

it('the Ruanda-Urundi franc’s "f" is not white on blue, like Facebook’s', () => {
	expect(colourOf({ id: 'X-XRU' }).hue).toBe(40);
	// Its line keeps the hue of its code: only its own colour is set by hand.
	expect(hueFor('X-XRU')).toBe(238);
});

describe('the goods that were money in the Americas', () => {
	const colours = new Map(
		(catalog.currencies as unknown as Currency[]).map((c) => [c.id, colourOf(c)])
	);
	/** How far apart two look (OKLab), in the theme where they are the nearer. */
	const apart = (a: string, b: string) => {
		const at = (id: string, l: number, c: number) => {
			const { hue, shade, chroma = 1 } = colours.get(id)!;
			const turn = (hue * Math.PI) / 180;
			return [l + shade, c * chroma * Math.cos(turn), c * chroma * Math.sin(turn)] as const;
		};
		const far = (l: number, c: number) =>
			Math.hypot(...at(a, l, c).map((x, i) => x - at(b, l, c)[i]!));
		return Math.min(far(0.5, 0.19), far(0.46, 0.11) * 1.4); // the dark theme's colours are paler
	};

	it('stand apart from what was in use beside them', () => {
		// They were 0.01 to 0.04 apart, all one violet.
		expect(apart('X-MXC', 'X-MXH')).toBeGreaterThan(0.2);
		expect(apart('X-MXC', 'X-MXQ')).toBeGreaterThan(0.2);
		expect(apart('X-MXH', 'X-MXQ')).toBeGreaterThan(0.1);
	});

	it('are never alike in one country at one time', () => {
		const goods = ['X-MXH', 'X-MXQ', 'X-BRA', 'X-BRP', 'X-BRK', 'X-USS', 'X-USK', 'X-USL', 'X-USH'];
		goods.push(
			'X-USM',
			'X-USY',
			'X-USB',
			'X-MAI',
			'X-MDT',
			'X-VAT',
			'X-BOC',
			'X-COT',
			'X-CLT',
			'X-ECQ',
			'X-COQ',
			'X-PYH'
		);
		const alike: string[] = [];
		for (const { uses } of places.places as unknown as {
			uses: [string, number, number | null][];
		}[])
			for (const [good, from, to] of uses)
				if (goods.includes(good))
					for (const [other, since, until] of uses)
						if (other !== good && since <= (to ?? Infinity) && from <= (until ?? Infinity))
							if (apart(good, other) < 0.05) alike.push(`${good} ${other}`);
		expect([...new Set(alike)]).toEqual([]);
	});

	it('are never alike among the thirteen colonies', () => {
		const pounds = 'NH MA RI CT NY NJ PA DE MD VA NC SC GA'.split(' ').map((s) => `X-${s}C`);
		for (const [i, one] of pounds.entries())
			for (const other of pounds.slice(i + 1))
				expect(apart(one, other), `${one} ${other}`).toBeGreaterThan(0.085);
	});
});
