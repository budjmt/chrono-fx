import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CODE, kept } from './map-reuse.js';

describe('kept', () => {
	let dir: string;
	beforeEach(() => (dir = mkdtempSync(join(tmpdir(), 'map-reuse-'))));
	afterEach(() => rmSync(dir, { recursive: true }));

	it('works a result out once, while what it comes from is the same', () => {
		const work = vi.fn(() => ({ at: [0.1 + 0.2, -179.999999] }));
		const first = kept(dir, [[1, 2], 'land'], work);
		expect(kept(dir, [[1, 2], 'land'], work)).toEqual(first);
		expect(work).toHaveBeenCalledTimes(1);
		kept(dir, [[1, 3], 'land'], work);
		kept(dir, [[1], [2], 'land'], work);
		expect(work).toHaveBeenCalledTimes(3);
		kept(dir, [[1, 2], 'land'], work, true);
		expect(work).toHaveBeenCalledTimes(4);
	});

	it('keeps the last few', () => {
		for (let i = 0; i < 12; i++) kept(dir, [i], () => i);
		expect(readdirSync(dir)).toHaveLength(8);
	});

	it('counts all the code that the coasts come from', () => {
		for (const file of CODE)
			for (const [, from] of readFileSync(file, 'utf8').matchAll(
				/^import (?!type\b)[^;]*? from '(\.[^']+)'/gm
			))
				expect(CODE).toContain(join('scripts/data', from!.replace(/\.js$/, '.ts')));
	});
});
