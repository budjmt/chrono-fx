/**
 * Which currencies' summaries (build-summary.ts) need working out again. Each result is kept with the
 * series it was worked out from: noted as the conversions read them, not listed by hand. While those
 * series, and what every currency shares (the code, the catalog, the lineage), are the same, so is it.
 */
import { createHash } from 'node:crypto';
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	renameSync,
	rmSync,
	statSync,
	writeFileSync
} from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { yearOf } from '../../src/lib/domain/period.js';
import type {
	AnnualSeries,
	Catalog,
	CurrencySummary,
	History,
	RateSnapshot
} from '../../src/lib/domain/types.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

/** A result, and what it was worked out from ("history.cpi.FR"). */
export interface Worked {
	result: CurrencySummary;
	reads: string[];
}

export interface SummaryInputs {
	catalog: Catalog;
	history: History;
	snapshot: RateSnapshot;
}

/**
 * What the summary is built from, without what it can't depend on, so that a new picture or the day's
 * rates don't have it all worked out again: how currencies look, and the rates' values and days. (It
 * says where there are figures and how reliable they are, not what they come to.)
 */
export function summaryInputs(read: <T>(path: string) => T): SummaryInputs {
	const { currencies } = read<Catalog>('static/data/core/catalog.json');
	const history = read<History>('static/data/core/history.json');
	const snapshot = read<RateSnapshot>('static/data/rates/latest.json');
	const year = `${yearOf(snapshot.date)}-01-01`;
	return {
		catalog: {
			currencies: currencies.map(
				({ icon, images, wiki, sign, symbolsBefore, notation, drawn, ...c }) => {
					void [icon, images, wiki, sign, symbolsBefore, notation, drawn];
					return c;
				}
			)
		} as unknown as Catalog,
		history,
		snapshot: {
			...snapshot,
			generatedAt: '',
			date: year,
			rates: Object.fromEntries(
				Object.entries(snapshot.rates).map(([id, r]) => [id, { ...r, perUsd: 1, date: year }])
			)
		}
	};
}

/** The parts of the history told apart by their keys; a read of any other counts as of all of it. */
export const KEYED = ['fx', 'cpi', 'market', 'places'];

/** Notes what is read from the objects it watches, for one currency at a time. */
export class Reads {
	private by = new Map<string, Set<string>>();
	private current = new Set<string>();

	start(id: string): void {
		this.by.set(id, (this.current = new Set()));
	}

	of(id: string): string[] {
		return [...this.by.get(id)!].sort();
	}

	/** `target` as it is, with each property read noted under `name`; those `keyed`, key by key. */
	watch<T extends object>(name: string, target: T, keyed: readonly string[] = []): T {
		const inner = new Map<string, object>();
		const note = (key: string | symbol) => this.current.add(`${name}.${String(key)}`);
		return new Proxy(target, {
			get: (t, key) => {
				const value = Reflect.get(t, key) as unknown;
				if (typeof key === 'string' && keyed.includes(key) && value && typeof value === 'object') {
					let w = inner.get(key);
					if (!w) inner.set(key, (w = this.watch(`${name}.${key}`, value)));
					return w;
				}
				note(key);
				return value;
			},
			has: (t, key) => (note(key), Reflect.has(t, key)),
			getOwnPropertyDescriptor: (t, key) => (note(key), Reflect.getOwnPropertyDescriptor(t, key)),
			// Listed: any key added or taken away counts.
			ownKeys: (t) => (note('*'), Reflect.ownKeys(t))
		});
	}
}

const sha = (text: string | Buffer) => createHash('sha256').update(text).digest('hex').slice(0, 24);

/** The folders the conversions' code is in: summary-reuse.test.ts checks that it has no more. */
export const CODE = ['src/lib/domain', 'src/lib/data', 'scripts/data/build-summary.ts'];

export function codeFiles(of: string): string[] {
	const path = resolve(root, of);
	if (!statSync(path).isDirectory()) return /(?<!\.test)\.ts$/.test(path) ? [path] : [];
	return readdirSync(path)
		.sort()
		.flatMap((f) => codeFiles(`${of}/${f}`));
}

/** Files of results kept, each for other code, catalog or lineage: worktrees share them. */
const KEEP = 6;

export class KeptResults {
	private path: string;
	private kept: Record<string, { result: CurrencySummary; reads: Record<string, string> }> = {};
	private hashes = new Map<string, string>();
	private notes: string[];

	constructor(
		private dir: string,
		private inputs: SummaryInputs,
		fresh = false
	) {
		const { catalog, history } = inputs;
		this.notes = (history.notes ?? []).map((n) => sha(n));
		const shared = [
			process.version,
			...[...CODE, 'scripts/data/summary-reuse.ts']
				.flatMap(codeFiles)
				.map((f) => sha(readFileSync(f))),
			JSON.stringify(catalog),
			JSON.stringify(history.lineage)
		];
		this.path = resolve(dir, `${sha(shared.join('\n'))}.json`);
		if (!fresh && existsSync(this.path))
			this.kept = JSON.parse(readFileSync(this.path, 'utf8')) as typeof this.kept;
	}

	/** A currency's result, if what it was worked out from is the same now. */
	get(id: string): CurrencySummary | undefined {
		const k = this.kept[id];
		return k && Object.entries(k.reads).every(([key, was]) => this.hash(key) === was)
			? k.result
			: undefined;
	}

	add(worked: Record<string, Worked>): void {
		for (const [id, { result, reads }] of Object.entries(worked))
			this.kept[id] = {
				result,
				reads: Object.fromEntries(reads.map((key) => [key, this.hash(key)]))
			};
		mkdirSync(this.dir, { recursive: true });
		writeFileSync(`${this.path}.${process.pid}`, JSON.stringify(this.kept));
		renameSync(`${this.path}.${process.pid}`, this.path);
		const files = readdirSync(this.dir)
			.filter((f) => f.endsWith('.json'))
			.map((f) => resolve(this.dir, f))
			.map((f) => [statSync(f, { throwIfNoEntry: false })?.mtimeMs ?? 0, f] as const)
			.sort(([a], [b]) => b - a);
		for (const [, f] of files.slice(KEEP)) rmSync(f, { force: true });
	}

	/** What a read found ("history.cpi.FR"), as a hash. */
	private hash(key: string): string {
		let h = this.hashes.get(key);
		if (h === undefined) this.hashes.set(key, (h = this.work(key)));
		return h;
	}

	private work(key: string): string {
		const { history } = this.inputs;
		// Read by a series' own numbers, which its hash holds resolved.
		if (key === 'history.sources' || key === 'history.notes') return '';
		const [of, part, ...rest] = key.split('.') as [keyof SummaryInputs, string, ...string[]];
		let value: unknown = (this.inputs[of] as unknown as Record<string, unknown>)[part];
		if (rest.length) {
			const all = value as Record<string, unknown> | undefined;
			const id = rest.join('.');
			if (id === '*') return sha(JSON.stringify(Object.keys(all ?? {})));
			value = all?.[id];
			// Sources and notes are numbered by place in their lists: one added moves the rest.
			if (value && of === 'history' && part !== 'places') {
				const s = value as AnnualSeries;
				const numbered = (source: number, note?: number) => [
					history.sources[source]?.id,
					note === undefined ? undefined : this.notes[note]
				];
				value = {
					...s,
					segments: s.segments.map(([from, to, source, tier, note, ...more]) => [
						...[from, to, tier, ...numbered(source, note)],
						...(more as unknown[])
					]),
					anchors: s.anchors?.map(({ source, note, ...a }) => [a, ...numbered(source, note)])
				};
			}
		}
		return value === undefined ? 'none' : sha(JSON.stringify(value));
	}
}
