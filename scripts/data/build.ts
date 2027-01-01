/**
 * The whole data build: each step once those it needs have run, side by side where they can, and
 * only where something it read or wrote last time has changed (build-state.ts). The rates are
 * fetched each time.
 *
 * Run: pnpm data (--force runs every step)
 */
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BuildState, hashFiles, readTraces } from './build-state.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

interface Step {
	script: string;
	after: string[];
	/** Reads something that can't be checked (the network). */
	always?: boolean;
}
const STEPS: Record<string, Step> = {
	catalog: { script: 'scripts/data/build-catalog.ts', after: [] },
	history: { script: 'scripts/data/build-history.ts', after: ['catalog'] },
	household: { script: 'scripts/data/build-household.ts', after: ['history'] },
	rates: { script: 'scripts/rates/fetch-rates.ts', after: ['catalog'], always: true },
	// Kept as it is when the source can't be reached or an answer has a fault.
	assets: { script: 'scripts/data/build-assets.ts', after: [], always: true },
	map: { script: 'scripts/data/build-map.ts', after: ['catalog'] },
	assetMap: { script: 'scripts/data/build-asset-map.ts', after: ['map'] },
	summary: { script: 'scripts/data/build-summary.ts', after: ['history', 'rates'] },
	details: { script: 'scripts/data/build-details.ts', after: ['summary'] },
	grades: { script: 'scripts/data/grade-docs.ts', after: ['details'] },
	validate: {
		script: 'scripts/data/validate.ts',
		after: ['summary', 'assets', 'household', 'assetMap']
	}
};

const unknown = process.argv.slice(2).filter((a) => a !== '--force');
if (unknown.length) {
	console.error(
		`✗ Unknown option ${unknown.join(' ')}. Only --force; run a step by itself for others.`
	);
	process.exit(1);
}
const force = process.argv.includes('--force');
const state = new BuildState(root, resolve(root, '.cache/build-state'));

/** What a step depends on besides files: a change to any runs them all again. */
const settings = JSON.stringify({
	node: process.version,
	arch: process.arch,
	// The year is the only part of the date that steps use.
	year: new Date().getUTCFullYear(),
	spriteQuality: process.env.SPRITE_QUALITY,
	code: hashFiles(root, [
		// The packages as installed.
		'node_modules/.pnpm/lock.yaml',
		// Read by Node and tsx themselves, out of the trace's sight.
		'package.json',
		'tsconfig.json',
		'scripts/data/build.ts',
		'scripts/data/build-state.ts',
		'scripts/data/build-trace.mjs'
	])
});

const seconds = (since: number) => `${((performance.now() - since) / 1000).toFixed(1)} s`;

/** Run a step in a process of its own, so that its trace holds all it read and nothing else. */
async function run(name: string, { script, always }: Step): Promise<boolean> {
	state.forget();
	if (!always && !force && state.unchanged(name, settings)) {
		console.log(`· ${name}: unchanged`);
		return true;
	}
	const traces = mkdtempSync(join(tmpdir(), 'chrono-build-'));
	const [since, began] = [Date.now(), performance.now()];
	try {
		let output = '';
		const code = await new Promise<number | null>((done, fail) => {
			const child = spawn(
				process.execPath,
				[
					...['--import', 'tsx'],
					...['--import', pathToFileURL(resolve(root, 'scripts/data/build-trace.mjs')).href],
					resolve(root, script),
					// For what a step keeps itself (summary-reuse.ts).
					...(force ? ['--force'] : [])
				],
				{
					cwd: root,
					env: { ...process.env, BUILD_TRACE_DIR: traces },
					stdio: ['ignore', 'pipe', 'pipe']
				}
			);
			for (const s of [child.stdout, child.stderr])
				s.setEncoding('utf8').on('data', (d: string) => (output += d));
			child.once('error', fail);
			child.once('close', done);
		});
		console.log(`${code === 0 ? '✓' : '✗'} ${name} (${seconds(began)})`);
		if (output.trim()) console.log(output.trimEnd().replace(/^/gm, '    '));
		if (code !== 0) return false;
		if (!always) {
			const changed = state.remember(name, settings, readTraces(traces), since);
			if (changed) console.log(`    ${changed} changed during the build: ${name} will run again`);
		}
		return true;
	} finally {
		rmSync(traces, { recursive: true });
	}
}

const began = performance.now();
const results = new Map<string, Promise<boolean>>();
for (const [name, step] of Object.entries(STEPS))
	results.set(
		name,
		Promise.all(step.after.map((s) => results.get(s)!)).then(
			(ok) => ok.every(Boolean) && run(name, step)
		)
	);
const ok = (await Promise.all(results.values())).every(Boolean);
state.save();
console.log(`${ok ? 'Data built' : '✗ Data not built'} in ${seconds(began)}`);
if (!ok) process.exitCode = 1;
