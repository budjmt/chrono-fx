import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { codeOf, kept, Results, shapeHash, type Store } from './map-reuse.js';

const ENTRY = 'scripts/data/map-edges.ts';
let store: Store;
beforeEach(() => {
	store = { dir: mkdtempSync(join(tmpdir(), 'kept-')) };
});
afterEach(() => rmSync(store.dir, { recursive: true }));

describe('kept', () => {
	it('works a result out once for the same inputs, code and name', async () => {
		const work = vi.fn(() => [1.1, { a: 'b' }]);
		const first = await kept(store, 'a', [ENTRY], ['x'], work);
		expect(await kept(store, 'a', [ENTRY], ['x'], work)).toEqual(first);
		expect(work).toHaveBeenCalledTimes(1);
		await kept(store, 'a', [ENTRY], ['y'], work);
		await kept(store, 'b', [ENTRY], ['x'], work);
		await kept(store, 'a', ['scripts/data/map-ice.ts'], ['x'], work);
		expect(work).toHaveBeenCalledTimes(4);
		await kept({ ...store, fresh: true }, 'a', [ENTRY], ['x'], work);
		expect(work).toHaveBeenCalledTimes(5);
	});

	it('keeps the latest few of a name, and those of one that begins the same', async () => {
		await kept(store, 'a-b', [ENTRY], [], () => 0);
		for (let i = 0; i < 12; i++) await kept(store, 'a', [ENTRY], [`${i}`], () => i);
		expect(readdirSync(store.dir)).toHaveLength(5);
	});
});

describe('Results', () => {
	it('has what was saved, but nothing of other code, nor when all is to be fresh', async () => {
		const first = new Results<number>(store, 'r', ENTRY);
		expect(first.empty).toBe(true);
		first.set('a', 0);
		await first.save();
		const again = new Results<number>(store, 'r', ENTRY);
		expect(again.empty).toBe(false);
		expect(again.get('a')).toBe(0);
		expect(again.get('b')).toBeUndefined();
		expect(new Results(store, 'r', 'scripts/data/map-ice.ts').empty).toBe(true);
		expect(new Results({ ...store, fresh: true }, 'r', ENTRY).empty).toBe(true);
	});

	it('drops most of what is no longer asked for', async () => {
		const first = new Results<number>(store, 'r', ENTRY);
		for (let i = 0; i < 100; i++) first.set(`${i}`, i);
		await first.save();
		const next = new Results<number>(store, 'r', ENTRY);
		next.get('0');
		next.set('new', 1);
		await next.save();
		const last = new Results<number>(store, 'r', ENTRY);
		expect(['0', 'new'].map((key) => last.get(key))).toEqual([0, 1]);
		expect(
			Array.from({ length: 100 }, (_, i) => last.get(`${i}`)).filter(Number.isFinite)
		).toHaveLength(2);
	});
});

it('tells shapes apart by their points and by how those make rings', () => {
	const ring = [
		[0, 0],
		[1, 0],
		[1, 1],
		[0, 0]
	];
	const one = { type: 'Polygon' as const, coordinates: [ring, ring] };
	expect(shapeHash(structuredClone(one))).toBe(shapeHash(one));
	expect(shapeHash({ type: 'MultiPolygon', coordinates: [[ring, ring]] })).not.toBe(shapeHash(one));
	expect(shapeHash({ type: 'MultiPolygon', coordinates: [[ring], [ring]] })).not.toBe(
		shapeHash({ type: 'MultiPolygon', coordinates: [[ring, ring]] })
	);
});

it('finds the files that a script is made of', () => {
	const { files, packages } = codeOf('scripts/data/map-coasts.ts');
	const names = files.map((f) => f.split('/').at(-1));
	expect(names).toEqual(
		expect.arrayContaining(['map-coasts.ts', 'map-coast.ts', 'clipper.ts', 'map-reuse.ts'])
	);
	expect(packages.some((p) => /^clipper-lib \d/.test(p))).toBe(true);
	// Types alone change no result.
	expect(names).not.toContain('types.ts');
});
