import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { CurrencySummary, History } from '../../src/lib/domain/types.js';
import { CODE, KEYED, KeptResults, Reads, codeFiles, type SummaryInputs } from './summary-reuse.js';

const root = resolve(import.meta.dirname, '../..');

describe('CODE', () => {
	it('holds every file the summary’s conversions are in', () => {
		const within = new Set(
			codeFiles('scripts/data/summary-reuse.ts').concat(CODE.flatMap(codeFiles))
		);
		// Writes the result, and has no part in it.
		within.add(resolve(root, 'scripts/data/write.ts'));
		const seen = new Set<string>();
		const follow = (file: string) => {
			if (seen.has(file)) return;
			seen.add(file);
			const imports = readFileSync(file, 'utf8').matchAll(
				/^(?:import|export|\}) .*?from '([^']+)'/gm
			);
			for (const [, from] of imports) {
				const path = from!.startsWith('#lib/')
					? resolve(root, 'src/lib', from!.slice(5))
					: from!.startsWith('.')
						? resolve(dirname(file), from!)
						: undefined;
				if (path) follow(path.replace(/\.js$/, '.ts'));
			}
		};
		follow(resolve(root, 'scripts/data/build-summary.ts'));
		expect(seen.size).toBeGreaterThan(10);
		expect([...seen].filter((f) => !existsSync(f))).toEqual([]);
		expect([...seen].filter((f) => !within.has(f)).map((f) => relative(root, f))).toEqual([]);
	});
});

describe('KeptResults', () => {
	let dir: string;
	beforeEach(() => (dir = mkdtempSync(join(tmpdir(), 'summary-reuse-'))));
	afterEach(() => rmSync(dir, { recursive: true }));

	const inputs = (change: (h: History) => void = () => {}) => {
		const history = {
			lineage: [],
			sources: [{ id: 'one' }, { id: 'two' }],
			notes: ['first', 'second'],
			fx: { FRF: { start: 1950, values: [5], segments: [[1950, 1950, 1, 'A', 1]] } },
			cpi: { FR: { start: 1950, values: [1], segments: [[1950, 1950, 0, 'A']] } }
		} as unknown as History;
		change(history);
		return {
			catalog: { currencies: [] },
			history,
			snapshot: { rates: {} }
		} as unknown as SummaryInputs;
	};
	const result = { prices: [], fx: [] } as unknown as CurrencySummary;
	/** Keep a result read from the franc's rate, the lack of a market one and the list of prices. */
	const keep = () => {
		const reads = new Reads();
		const i = inputs();
		const h = reads.watch('history', i.history, KEYED);
		reads.start('FRF');
		void [h.fx.FRF, h.fx.BEF, Reflect.ownKeys(h.cpi), h.notes];
		new KeptResults(dir, i).add({ FRF: { result, reads: reads.of('FRF') } });
	};
	const kept = (change?: (h: History) => void) => new KeptResults(dir, inputs(change)).get('FRF');

	it('gives a result back while what it was read from is the same', () => {
		expect(kept()).toBeUndefined();
		keep();
		expect(kept()).toEqual(result);
		// A series it didn't read.
		expect(kept((h) => (h.cpi.FR!.values[0] = 2))).toEqual(result);
	});

	it('sees a value changed, a missing series added and one added to a list', () => {
		keep();
		expect(kept((h) => (h.fx.FRF!.values[0] = 6))).toBeUndefined();
		expect(kept((h) => (h.fx.BEF = h.fx.FRF!))).toBeUndefined();
		expect(kept((h) => (h.cpi.BE = h.cpi.FR!))).toBeUndefined();
		expect(kept((h) => h.lineage.push({} as never))).toBeUndefined();
	});

	it('follows a note or source by what it says, not its number', () => {
		keep();
		const moved = (h: History) => {
			h.notes!.unshift('new');
			h.fx.FRF!.segments[0]![4] = 2;
		};
		expect(kept(moved)).toEqual(result);
		expect(kept((h) => (h.notes![1] = 'other'))).toBeUndefined();
		expect(kept((h) => h.sources.reverse())).toBeUndefined();
	});
});
