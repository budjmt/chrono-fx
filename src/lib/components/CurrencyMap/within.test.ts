import { describe, expect, it } from 'vitest';
import type { Shape } from './borders.js';
import { withAround, type Within } from './within.js';

/** A square around the middle, of this size. */
const square = (ref: string, size: number) =>
	({
		ref,
		area: size,
		centre: [0, 0],
		contains: ([x]: [number, number]) => Math.abs(x) <= size
	}) as unknown as Shape;
const area = (ref: string, size: number, who: string[], approximate = false): Within<string> => ({
	shape: square(ref, size),
	who,
	approximate,
	blank: false
});
const never = () => false;

describe('withAround', () => {
	it('has what is used all over the area around as the ground of its dots', () => {
		const [, texas] = withAround(
			[area('h:Texas', 1, ['TXD'], true), area('h:US', 5, ['USD'])],
			never
		);
		expect(texas).toMatchObject({ who: ['TXD'], ground: 'USD', approximate: true });
	});

	it('has dots of several currencies around too', () => {
		const spain = area('h:Spain', 5, ['ESR', 'XSD']);
		const [, catalonia] = withAround([area('r:Catalonia', 1, ['ESB'], true), spain], never);
		expect(catalonia).toMatchObject({ who: ['ESB', 'ESR', 'XSD'] });
		expect(catalonia).not.toHaveProperty('ground');
	});

	it('is filled where its only money is used all around', () => {
		const [, part] = withAround([area('r:A', 1, ['X'], true), area('h:B', 5, ['X'])], never);
		expect(part).toMatchObject({ who: ['X'], approximate: false });
	});

	it('leaves alone what is known all over it, and what lies in a stand-in', () => {
		const known = area('h:A', 1, ['X']);
		expect(withAround([known, area('h:B', 5, ['Y'])], never)[1]).toBe(known);
		const dotted = area('h:A', 1, ['X'], true);
		const today = area('t:B', 5, ['Y'], true);
		expect(withAround([dotted, today], (a) => a === today)[1]).toBe(dotted);
	});
});
