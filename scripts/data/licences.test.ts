import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { History, Monthly } from '../../src/lib/domain/types.js';
import { LICENCE_GROUPS, LICENCES } from './licences.js';

const read = <T>(name: string) =>
	JSON.parse(readFileSync(`static/data/core/${name}.json`, 'utf8')) as T;
const sources = [...read<History>('history').sources, ...read<Monthly>('monthly').sources];

describe('licences', () => {
	it('names each source once', () => {
		const ids = LICENCE_GROUPS.flatMap((g) => g.ids);
		expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
	});

	it('names only sources of the data, whose own entries record no other licence', () => {
		for (const [id, licence] of LICENCES)
			expect(sources.find((s) => s.id === id)?.license, id).toBe(licence);
	});
});
