import { describe, expect, it } from 'vitest';
import { DIGITAL_ASSETS } from '../../src/lib/data/assets.js';
import { seriesFrom, type PriceRow } from './build-assets.js';

const sol = DIGITAL_ASSETS.find((c) => c.id === 'SOL')!;
const row = (day: string, PriceUSD: string | null, asset = 'sol'): PriceRow => ({
	asset,
	time: `${day}T00:00:00.000000000Z`,
	PriceUSD
});
const good = [row('2020-04-10', '0.95'), row('2020-04-11', '0.78'), row('2020-04-12', '0.88')];
const read = (rows: PriceRow[], ...rest: [string?, number[]?, boolean?]) => {
	const [through = '2020-04-12', before, accept] = rest;
	return seriesFrom(
		rows,
		sol,
		through,
		before && { key: 'sol', start: '2020-04-10', values: before },
		accept
	);
};

describe('the digital assets’ builder', () => {
	it('takes a whole run of closed days', () => {
		expect(read(good)).toEqual({
			series: { key: 'sol', start: '2020-04-10', values: [0.95, 0.78, 0.88] },
			corrections: []
		});
		expect(read(good, '2020-04-12', [0.95, 0.78])).toMatchObject({ corrections: [] });
	});

	it('refuses an answer with a fault', () => {
		for (const [name, rows, through] of [
			['nothing', [], undefined],
			['a day missing', [good[0]!, good[2]!], undefined],
			['a day twice', [good[0]!, good[1]!, good[1]!], undefined],
			['out of order', [good[1]!, good[0]!, good[2]!], undefined],
			['another asset', [row('2020-04-10', '0.95', 'btc'), ...good.slice(1)], undefined],
			['a price of zero', [...good.slice(0, 2), row('2020-04-12', '0')], undefined],
			['no price', [...good.slice(0, 2), row('2020-04-12', null)], undefined],
			['not a number', [...good.slice(0, 2), row('2020-04-12', 'NaN')], undefined],
			['a day still open', good, '2020-04-11'],
			['stale', good, '2020-04-13'],
			['another hour', [{ ...good[0]!, time: '2020-04-10T01:00:00Z' }], '2020-04-10']
		] as const)
			expect(read([...rows], through), name).toHaveProperty('faults');
	});

	it('keeps corrections back until they are accepted', () => {
		expect(read(good, '2020-04-12', [0.95, 0.79])).toHaveProperty('faults');
		expect(read(good, '2020-04-12', [0.95, 0.79], true)).toMatchObject({
			series: { values: [0.95, 0.78, 0.88] },
			corrections: ['day 2: 0.79 is now 0.78']
		});
		// Fewer days than committed is a fault, whatever is accepted.
		expect(read(good, '2020-04-12', [0.95, 0.78, 0.88, 0.9], true)).toHaveProperty('faults');
	});
});
