import { mkdirSync, mkdtempSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { BuildState, type Trace, type Use } from './build-state.js';

describe('BuildState', () => {
	let root: string;
	const file = (path: string, text: string, time = 1_700_000_000) => {
		writeFileSync(join(root, path), text);
		utimesSync(join(root, path), time, time);
	};
	const trace = (uses: Record<string, Use[]>): Trace =>
		new Map(Object.entries(uses).map(([p, u]) => [join(root, p), new Set(u)]));
	/** As a later build would find it. */
	const unchanged = (settings = 's') =>
		new BuildState(root, join(root, 'state')).unchanged('step', settings);
	const remember = (uses: Record<string, Use[]>, since = Date.now()) => {
		const state = new BuildState(root, join(root, 'state'));
		const changed = state.remember('step', 's', trace(uses), since);
		state.save();
		return changed;
	};

	beforeEach(() => {
		root = mkdtempSync(join(tmpdir(), 'build-state-'));
		mkdirSync(join(root, 'static/data'), { recursive: true });
		mkdirSync(join(root, 'sources'));
		file('static/data/index.json', '{"files":{"a.json":{"version":"1"},"b.json":{"version":"1"}}}');
		file('static/data/a.json', 'out');
		file('in.ts', 'one');
	});
	afterEach(() => rmSync(root, { recursive: true }));

	it('runs a step it has no record of, or under other settings', () => {
		expect(unchanged()).toBe(false);
		remember({ 'in.ts': ['content'] });
		expect(unchanged()).toBe(true);
		expect(unchanged('other')).toBe(false);
	});

	it('sees a file read change, even at the same size, and change back', () => {
		remember({ 'in.ts': ['content'] });
		file('in.ts', 'two', 1_700_000_001);
		expect(unchanged()).toBe(false);
		file('in.ts', 'one', 1_700_000_002);
		expect(unchanged()).toBe(true);
		rmSync(join(root, 'in.ts'));
		expect(unchanged()).toBe(false);
	});

	it('sees output changed or removed, and its entry in the manifest', () => {
		remember({
			'static/data/a.json': ['written'],
			'static/data/index.json': ['content', 'written']
		});
		expect(unchanged()).toBe(true);
		file('static/data/index.json', '{"files":{"a.json":{"version":"1"},"b.json":{"version":"2"}}}');
		expect(unchanged()).toBe(true); // another step's file
		file('static/data/index.json', '{"files":{"a.json":{"version":"2"}}}');
		expect(unchanged()).toBe(false);
		file('static/data/index.json', '{"files":{"a.json":{"version":"1"}}}');
		file('static/data/a.json', 'tampered');
		expect(unchanged()).toBe(false);
	});

	it('sees a file appear that was looked for, or in a folder listed', () => {
		remember({ 'new.ts': ['exists'], sources: ['list'] });
		expect(unchanged()).toBe(true);
		file('sources/x', '');
		expect(unchanged()).toBe(false);
		rmSync(join(root, 'sources/x'));
		expect(unchanged()).toBe(true);
		file('new.ts', '');
		expect(unchanged()).toBe(false);
	});

	it('sees the day of a file whose date was asked for', () => {
		remember({ 'in.ts': ['stat'] });
		file('in.ts', 'one', 1_700_000_000 + 86_400);
		expect(unchanged()).toBe(false);
	});

	it('keeps no record when a file read changed meanwhile, unless the step wrote it', () => {
		const since = 1_699_999_999_000;
		expect(remember({ 'in.ts': ['content'] }, since)).toBe('in.ts');
		expect(unchanged()).toBe(false);
		expect(remember({ 'in.ts': ['content', 'written'] }, since)).toBeUndefined();
		expect(unchanged()).toBe(true);
	});

	it('leaves the time the rates were fetched out of account', () => {
		mkdirSync(join(root, 'static/data/rates'));
		const rates = 'static/data/rates/latest.json';
		file(rates, '{"generatedAt":"1","rates":{"EUR":1}}');
		remember({ [rates]: ['content'] });
		file(rates, '{"generatedAt":"2","rates":{"EUR":1}}');
		expect(unchanged()).toBe(true);
		file(rates, '{"generatedAt":"2","rates":{"EUR":2}}');
		expect(unchanged()).toBe(false);
	});
});
