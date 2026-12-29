import { describe, expect, it } from 'vitest';
import type { Shape } from './borders.js';
import { withAround, type Within } from './within.js';

/** A square around the middle, of this size. */
const square = (ref: string, size: number) =>
	({
		ref,
		area: size,
		centre: [0, 0],
		box: [-size, -1, size, 1],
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
		expect(texas).toMatchObject({ who: ['TXD'], ground: 'USD', approximate: true, over: true });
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

	it('adds the part that lies in another area, with what is used there', () => {
		const babylonia = area('h:Babylonia', 1, ['XBS'], true);
		const seleucid = area('h:Seleucid', 5, ['XSE']);
		seleucid.shape = {
			...seleucid.shape,
			box: [0, -1, 9, 1],
			contains: ([x]: [number, number]) => x >= 0
		} as unknown as Shape;
		const [, whole, part, ...more] = withAround([babylonia, seleucid], never);
		expect(whole).toBe(babylonia);
		expect(part).toMatchObject({ who: ['XBS'], ground: 'XSE', part: seleucid.shape, over: true });
		expect(more).toHaveLength(0);
	});

	it('has no line round what only crosses its neighbour a little', () => {
		const ontario = area('r:Ontario', 1, ['CAP'], true);
		const states = area('h:US', 5, ['USD']);
		states.shape = {
			...states.shape,
			box: [0, -1, 9, 1],
			contains: ([x]: [number, number]) => x >= 0.8
		} as unknown as Shape;
		const all = withAround([ontario, area('h:Far', 0.5, ['X']), states], never);
		expect(all.some((a) => a.part === states.shape)).toBe(true);
		expect(all.some((a) => a.over)).toBe(false);
	});

	it('draws a stand-in over what is known where its money would be hidden', () => {
		const england = area('h:England', 5, ['GBP']);
		const ireland = area('t:IE', 1, ['IEO'], true);
		const today = (a: Within<string>) => a.shape.ref.startsWith('t:');
		expect(withAround([ireland, england], today)[1]).toMatchObject({
			who: ['IEO'],
			ground: 'GBP',
			above: true
		});
		// Shown elsewhere
		const ulster = { ...area('r:X-NIR', 1, ['IEO'], true) };
		expect(withAround([ireland, england, ulster], today)).toContain(ireland);
	});

	it('leaves the gaps where the same money is used all around, and says so', () => {
		const some = { ...area('r:A', 1, ['X'], true), blank: true };
		expect(withAround([some, area('h:B', 5, ['X'])], never)[1]).toBe(some);
		expect(withAround([some, area('h:B', 5, ['Y'])], never)[1]).toMatchObject({ ground: 'Y' });
	});

	it('leaves alone what is known all over it, and what lies in a stand-in', () => {
		const known = area('h:A', 1, ['X']);
		expect(withAround([known, area('h:B', 5, ['Y'])], never)[1]).toBe(known);
		const dotted = area('h:A', 1, ['X'], true);
		const today = area('t:B', 5, ['Y'], true);
		expect(withAround([dotted, today], (a) => a === today)[1]).toBe(dotted);
	});
});
