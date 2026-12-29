/**
 * The states' coasts (map-coast.ts), of which only those near a change are worked out again, across
 * worker threads if there are many. States of the same years wait for each other only where they are
 * near: most of an empire's are not.
 */
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import type { MultiPolygon, Position } from 'geojson';
import {
	atLake,
	besides,
	besideWater,
	boxed,
	Coasts,
	inlandOf,
	joined,
	massOf,
	outlineOf,
	waterOf,
	wholeOf,
	withLakes,
	type Alone,
	type AtLake,
	type Beside,
	type Box,
	type Dated,
	type Left,
	type Outline,
	type Path,
	type Reach,
	type Tile,
	Recent,
	countOf
} from './map-coast.js';
import { kept, Results, sha, shapeHash, type Store } from './map-reuse.js';

export const ENTRY = 'scripts/data/map-coasts.ts';

type Shape = Dated['shape'];

// ── Paths as numbers alone ───────────────────────────────────────────────

/** How many points each path has, then those. */
export function pack(paths: Path[]): Int32Array {
	const out = new Int32Array(paths.reduce((n, path) => n + 1 + 2 * path.length, 0));
	let at = 0;
	for (const path of paths) {
		out[at++] = path.length;
		for (const { X, Y } of path) {
			out[at++] = X;
			out[at++] = Y;
		}
	}
	return out;
}
export function unpack(packed: Int32Array): Path[] {
	const out: Path[] = [];
	for (let at = 0; at < packed.length;) {
		const path: Path = [];
		for (const end = at + 1 + 2 * packed[at++]!; at < end;)
			path.push({ X: packed[at++]!, Y: packed[at++]! });
		out.push(path);
	}
	return out;
}
const text = (packed: Int32Array) =>
	Buffer.from(packed.buffer, packed.byteOffset, packed.byteLength).toString('base64');
const numbers = (packed: string) => {
	const bytes = Uint8Array.from(Buffer.from(packed, 'base64'));
	return new Int32Array(bytes.buffer);
};

/** The same numbers in memory that all threads read, instead of a copy for each. */
function shared(list: Int32Array[]): Int32Array[] {
	const size = list.reduce((n, { length }) => n + length, 0);
	const all = new Int32Array(new SharedArrayBuffer(size * Int32Array.BYTES_PER_ELEMENT));
	let at = 0;
	return list.map((packed) => {
		all.set(packed, at);
		return all.subarray(at, (at += packed.length));
	});
}

/** Something with paths, as numbers. */
type Packed<T extends { paths: Path[] }> = Omit<T, 'paths'> & { paths: Int32Array };
const packed = <T extends { paths: Path[] }>(o: T): Packed<T> => ({ ...o, paths: pack(o.paths) });
/** Unpacked when first asked for: a worker needs some of them only. */
const lazy = <T extends { paths: Path[] }>({ paths, ...o }: Packed<T>): T => {
	let own: Path[] | undefined;
	return {
		...o,
		get paths() {
			return (own ??= unpack(paths));
		}
	} as unknown as T;
};
/** Unpacked each time: there are thousands, and few are asked for twice. */
const passing = ({ paths, ...o }: Packed<Outline>): Outline => ({
	...o,
	get paths() {
		return unpack(paths);
	}
});
function sharedPaths<T extends { paths: Int32Array }>(list: T[]): T[] {
	const all = shared(list.map(({ paths }) => paths));
	return list.map((o, i) => ({ ...o, paths: all[i]! }));
}

/** Those beside each state, as numbers: which, and what of it. */
const packBeside = (list: Beside[]) =>
	Int32Array.from(list, ({ at, own, over }) => at * 4 + +own + 2 * +over);
const unpackBeside = (list: Int32Array): Beside[] =>
	Array.from(list, (n) => ({ at: n >> 2, own: !!(n & 1), over: !!(n & 2) }));

// ── What is done on any thread ───────────────────────────────────────────

type PackedAlone = Packed<Alone>;
interface PackedShores {
	masses: { box: Box; tiles: Packed<Tile>[] }[];
	inland: Packed<Tile>[];
	each: Packed<Tile>[];
}

/** What all threads are told, of one source of states. */
type Fact = { source: string } & (
	| { states: Packed<Outline>[] }
	| { shores: PackedShores; places: number[] }
	/** Of some states, their rings joined. */
	| { cleaned: (Int32Array | undefined)[] }
	| { alones: PackedAlone[]; beside: Int32Array[] }
	/** What a state reaches over; null for nothing. */
	| { of: number; over: Int32Array | null }
	/** The states over the shore, and the lakes. */
	| { shore: Packed<Outline>[]; waters: Int32Array[] }
);
type Task =
	| { join: Shape[] }
	| { whole: Int32Array[] }
	| { mass: Int32Array; between: [west: number, east: number] }
	| { inland: Int32Array }
	| ({ source: string } & (
			| { clean: number }
			| { alone: number; wide?: Int32Array }
			| { awaited: number[] }
			| { reach: number; left: PackedLeft }
			| { lake: number }
			| { along: number; lost: Int32Array; won: Int32Array }
	  ));
type PackedLeft = Omit<Left, 'left'> & { left: Int32Array };
/** What a state reaches over, and its shape with that. */
interface Reached {
	over: Int32Array;
	shape: Position[][][];
}

/** One thread's knowledge, and what it does with it. */
class Desk {
	private sources = new Map<
		string,
		{
			coasts: Coasts;
			cleaned: (Int32Array | undefined)[];
			alones: PackedAlone[];
			beside: Int32Array[];
			over: Map<number, Int32Array | null>;
			reached: Recent<Path[]>;
			shore: Outline[];
			waters: Int32Array[];
		}
	>();

	tell(fact: Fact): void {
		if ('states' in fact) {
			const cleaned: (Int32Array | undefined)[] = [];
			this.sources.set(fact.source, {
				coasts: new Coasts(fact.states.map(passing), (i) => {
					const before = this.sources.get(fact.source)!.cleaned[i];
					return before && unpack(before);
				}),
				cleaned,
				alones: [],
				beside: [],
				over: new Map(),
				reached: new Recent(countOf),
				shore: [],
				waters: []
			});
			return;
		}
		const source = this.sources.get(fact.source)!;
		if ('shores' in fact) {
			const { masses, inland, each } = fact.shores;
			source.coasts.on(
				{
					masses: masses.map(({ box, tiles }) => ({ box, tiles: tiles.map(lazy<Tile>) })),
					inland: inland.map(lazy<Tile>),
					each: each.map(lazy<Tile>)
				},
				fact.places
			);
		} else if ('cleaned' in fact) source.cleaned = fact.cleaned;
		else if ('alones' in fact) [source.alones, source.beside] = [fact.alones, fact.beside];
		else if ('over' in fact) source.over.set(fact.of, fact.over);
		else [source.shore, source.waters] = [fact.shore.map(passing), fact.waters];
	}

	perform(task: Task): unknown {
		if ('join' in task) return task.join.map((shape) => packed(boxed(joined(shape))));
		if ('whole' in task) {
			const { whole, masses } = wholeOf(task.whole.map(unpack));
			return { whole: pack(whole), masses: masses.map((path) => packed(boxed([path]))) };
		}
		if ('mass' in task) return massOf(unpack(task.mass)[0]!, task.between).map(packed);
		if ('inland' in task) return inlandOf(unpack(task.inland)).map(packed);
		const source = this.sources.get(task.source)!;
		const { coasts } = source;
		if ('clean' in task) {
			const clean = coasts.clean(task.clean);
			return { clean: pack(clean), wide: pack(coasts.wide(task.clean)) };
		}
		if ('alone' in task) return packed(coasts.alone(task.alone, task.wide && unpack(task.wide)));
		if ('awaited' in task) {
			const { alones, beside } = source;
			return task.awaited.map((k) =>
				Int32Array.from(
					coasts.awaited(alones[k]!, unpackBeside(beside[k]!), (i) => alones[i]!.squares)
				)
			);
		}
		if ('reach' in task) return this.reach(source, task.reach, task.left);
		if ('lake' in task) {
			const water = unpack(source.waters[task.lake]!);
			const here = besideWater(source.shore, water);
			return atLake(
				water,
				here.map((i) => source.shore[i]!)
			).flatMap(({ lost, won }, i) =>
				lost.length || won.length ? [{ at: here[i]!, lost: pack(lost), won: pack(won) }] : []
			);
		}
		return withLakes(source.shore[task.along]!.paths, {
			lost: unpack(task.lost),
			won: unpack(task.won)
		}).coordinates;
	}

	/** A state's reach, or what is left of it by those whose own is known. */
	private reach(
		{ coasts, alones, beside, over, reached }: ReturnType<(typeof this.sources)['get']> & object,
		k: number,
		start: PackedLeft
	): PackedLeft | Reached | null {
		const alone = alones[k]!;
		const others = unpackBeside(beside[k]!);
		const { left, ...rest } = coasts.past(
			{ ...start, left: unpack(start.left) },
			alone,
			others,
			(i) => {
				const theirs = over.get(i);
				if (!theirs) return theirs === null ? undefined : null;
				return reached.get(i, () => unpack(theirs));
			},
			(i) => alones[i]!.squares
		);
		if (rest.next < others.length) return { left: pack(left), ...rest };
		const reach: Reach = coasts.reach(k, left, alone);
		return reach ? { over: pack(reach), shape: coasts.with(k, reach).coordinates } : null;
	}
}

/** In a worker of `Team`. Not any worker thread: tests run in them too. */
if (!isMainThread && (workerData as { coasts?: true } | null)?.coasts) {
	const desk = new Desk();
	parentPort!.on('message', (message: { fact: Fact } | { task: Task }) => {
		if ('fact' in message) desk.tell(message.fact);
		else parentPort!.postMessage(desk.perform(message.task));
	});
}

// ── Who does it ──────────────────────────────────────────────────────────

/** On one thread for this long, in ms: starting workers takes about as much. */
const ALONE = 1500;
/** More compete with each other. */
const MOST = 6;

/** A task to do in its turn: the one with the lowest number first, as it is then. */
interface Turn {
	at: number;
	task: () => Task;
	then: (done: never) => void;
}

/** Does tasks on this thread, and if that takes a while, across workers: for all sources at once. */
export class Team {
	private desk = new Desk();
	private facts: Fact[] = [];
	private workers: { worker: Worker; tasks: Turn['then'][]; long: boolean }[] = [];
	private queue: Turn[] = [];
	private spent = 0;
	private fail: ((error: Error) => void)[] = [];

	constructor(private alone = ALONE) {}

	/** For the tasks begun from now on. */
	tell(fact: Fact): void {
		this.facts.push(fact);
		this.desk.tell(fact);
		for (const { worker } of this.workers) worker.postMessage({ fact });
	}

	/** Some tasks to wait for together, and those added meanwhile. */
	group() {
		let open = 0;
		let finish: (() => void) | undefined;
		return {
			add: <T>(at: number, task: () => Task, then: (done: T) => void): void => {
				open++;
				const after = (done: T) => {
					then(done);
					if (!--open) finish?.();
				};
				this.queue.push({ at, task, then: after });
			},
			done: async (): Promise<void> => {
				if (!open) return;
				await new Promise<void>((done, fail) => {
					finish = done;
					this.fail.push(fail);
					this.go();
				});
			}
		};
	}

	private go(): void {
		while (this.queue.length && this.spent < this.alone) {
			const { task, then } = this.next();
			const began = performance.now();
			then(this.desk.perform(task()) as never);
			this.spent += performance.now() - began;
		}
		if (this.queue.length && !this.workers.length) this.start();
		this.hand();
	}

	private next(): Turn {
		let first = 0;
		this.queue.forEach(({ at }, i) => {
			if (at < this.queue[first]!.at) first = i;
		});
		const turn = this.queue[first]!;
		this.queue[first] = this.queue.at(-1)!;
		this.queue.pop();
		return turn;
	}

	private start(): void {
		const n = Math.max(1, Math.min(availableParallelism() - 1, MOST));
		const fail = (error: Error) => this.fail.forEach((f) => f(error));
		for (let i = 0; i < n; i++) {
			const worker = new Worker(new URL(import.meta.url), { workerData: { coasts: true } });
			const member = { worker, tasks: [] as Turn['then'][], long: false };
			worker.on('message', (done: unknown) => {
				member.tasks.shift()!(done as never);
				this.hand();
			});
			worker.on('error', (error) => fail(error as Error));
			worker.on('exit', (code) => code && fail(new Error(`coast worker exited with ${code}`)));
			for (const fact of this.facts) worker.postMessage({ fact });
			this.workers.push(member);
		}
	}

	private hand(): void {
		// One to do and one to go on with, but nothing to wait behind a long one.
		for (const most of [1, 2])
			for (const member of this.workers)
				while (this.queue.length && member.tasks.length < most) {
					if (member.tasks.length && member.long) break;
					const { at, task, then } = this.next();
					member.tasks.push(then);
					member.long = at < 0;
					member.worker.postMessage({ task: task() });
				}
	}

	async end(): Promise<void> {
		this.fail = [];
		await Promise.all(this.workers.map(({ worker }) => worker.terminate()));
	}
}

// ── The coasts ───────────────────────────────────────────────────────────

const listHash = (shapes: Shape[]) => sha(...shapes.map(shapeHash));

/** Today's land, as the coasts of every source ask about it. */
export interface Land {
	hash: string;
	/** Each of its shapes, by hash. */
	each: Map<string, number>;
	shores: PackedShores;
}

/** After so many stops a state goes on only once all, or many, of the next beside it are known. */
const FEW = 3;
const AHEAD = 64;

/** States to a task that takes little for each. */
const BATCH = 100;

/** Degrees of longitude of a landmass to a task. */
const SPAN = 40;

export async function landOf(store: Store, team: Team, land: Shape[]): Promise<Land> {
	const hash = listHash(land);
	type KeptTile = Omit<Tile, 'paths'> & { paths: string };
	type KeptShores = Record<'inland' | 'each', KeptTile[]> & {
		masses: { box: Box; tiles: KeptTile[] }[];
	};
	const asText = (list: Packed<Tile>[]) => list.map((t) => ({ ...t, paths: text(t.paths) }));
	const asNumbers = (list: KeptTile[]) =>
		sharedPaths(list.map((t) => ({ ...t, paths: numbers(t.paths) })));
	const { masses, inland, each } = await kept(
		store,
		'shores',
		[ENTRY],
		[hash],
		async (): Promise<KeptShores> => {
			const work = team.group();
			// First of all: the rest waits for it.
			const first = -1;
			const each: Packed<Tile>[] = [];
			land.forEach((shape, i) =>
				work.add<Packed<Tile>[]>(
					first,
					() => ({ join: [shape] }),
					([tile]) => (each[i] = tile!)
				)
			);
			await work.done();
			let inland: Packed<Tile>[] = [];
			const masses: { box: Box; tiles: Packed<Tile>[][] }[] = [];
			work.add<{ whole: Int32Array; masses: Packed<Tile>[] }>(
				first,
				() => ({ whole: each.map(({ paths }) => paths) }),
				({ whole, masses: found }) => {
					work.add<Packed<Tile>[]>(
						first,
						() => ({ inland: whole }),
						(tiles) => (inland = tiles)
					);
					for (const { box, paths } of found) {
						const mass = { box, tiles: [] as Packed<Tile>[][] };
						masses.push(mass);
						for (let west = -180, i = 0; west < 180; west += SPAN, i++)
							work.add<Packed<Tile>[]>(
								first,
								() => ({ mass: paths, between: [west, west + SPAN] }),
								(tiles) => (mass.tiles[i] = tiles)
							);
					}
				}
			);
			await work.done();
			return {
				masses: masses.map(({ box, tiles }) => ({ box, tiles: asText(tiles.flat()) })),
				inland: asText(inland),
				each: asText(each)
			};
		}
	);
	return {
		hash,
		each: new Map(land.map((shape, i) => [shapeHash(shape), i])),
		shores: {
			masses: masses.map(({ box, tiles }) => ({ box, tiles: asNumbers(tiles) })),
			inland: asNumbers(inland),
			each: asNumbers(each)
		}
	};
}

/**
 * States over today's shore and along its lakes: as `alongLakes(overTheShore(states, land, places),
 * lakes)`. `source` is the name of theirs; `places` are some of the land.
 */
export async function coastsOf<T extends Dated>(
	store: Store,
	team: Team,
	source: string,
	states: T[],
	land: Promise<Land>,
	places: Shape[],
	lakes: Shape[]
): Promise<T[]> {
	const outlines = states.map(outlineOf);
	const work = team.group();
	/** Its turn, among those of every source. */
	const turn = (k: number) => k / states.length;
	team.tell({ source, states: sharedPaths(outlines.map(packed)) });

	// ── What each would reach over if there were no others ──
	type KeptAlone = Omit<Alone, 'paths' | 'squares'> & Record<'paths' | 'own' | 'over', string>;
	const before = new Results<KeptAlone>(store, `${source}-alone`, ENTRY);
	const wide: Int32Array[] = [];
	if (before.empty) {
		// As much of it as needs no land, until that is ready.
		const cleaned: Int32Array[] = [];
		states.forEach((_, k) =>
			work.add<{ clean: Int32Array; wide: Int32Array }>(
				turn(k),
				() => ({ source, clean: k }),
				(done) => ([cleaned[k], wide[k]] = [done.clean, done.wide])
			)
		);
		await work.done();
		team.tell({ source, cleaned: shared(cleaned) });
	}
	const { hash, each, shores } = await land;
	const ground = sha(hash, listHash(places));
	const at = places.map((shape) => {
		const i = each.get(shapeHash(shape));
		if (i === undefined) throw new Error('a place that is not of the land');
		return i;
	});
	team.tell({ source, shores, places: at });
	const alones: PackedAlone[] = [];
	states.forEach(({ shape }, k) => {
		const key = sha(ground, shapeHash(shape));
		const had = before.get(key);
		if (had) {
			const { paths, own, over, ...rest } = had;
			const squares = { own: numbers(own), over: numbers(over) };
			alones[k] = { ...rest, paths: numbers(paths), squares };
		} else
			work.add<PackedAlone>(
				turn(k),
				() => ({ source, alone: k, wide: wide[k] }),
				(done) => {
					delete wide[k];
					alones[k] = done;
					const { paths, squares, ...rest } = done;
					const [own, over] = [text(squares.own), text(squares.over)];
					before.set(key, { ...rest, paths: text(paths), own, over });
				}
			);
	});
	await work.done();
	const saved = [before.save()];

	// ── Over the shore: each state after those before it that it may meet ──
	type Kept = { over: string; shape: Position[][][] } | 0;
	const results = new Results<Kept>(store, source, ENTRY);
	const beside = besides(outlines, alones);
	team.tell({ source, alones: sharedPaths(alones), beside: shared(beside.map(packBeside)) });
	/** Of those, the ones whose reach each has to wait for: only if it was not worked out before. */
	const awaited: Int32Array[] = [];
	if (results.empty)
		for (let from = 0; from < states.length; from += BATCH) {
			const some = alones.slice(from, from + BATCH).map((_, i) => from + i);
			work.add<Int32Array[]>(
				turn(from),
				() => ({ source, awaited: some }),
				(lists) => lists.forEach((list, i) => (awaited[from + i] = list))
			);
		}
	await work.done();
	// First those that the longest row of others waits for, one after another.
	const behind = new Float64Array(states.length);
	for (let k = states.length - 1; k >= 0; k--) {
		behind[k]! += alones[k]!.paths.length * beside[k]!.length;
		for (const at of awaited[k] ?? []) behind[at] = Math.max(behind[at]!, behind[k]!);
	}
	const most = behind.reduce((a, b) => Math.max(a, b), 1);

	/** Those that look at what each reaches over. */
	const after = states.map((): number[] => []);
	beside.forEach((list, k) => {
		for (const b of list) if (b.over) after[b.at]!.push(k);
	});
	/** What each reaches over, as a hash. */
	const over: string[] = [];
	const found: Kept[] = [];
	const shore: T[] = [...states];
	const known = (b: Beside) => !b.over || over[b.at] !== undefined;
	const keyOf = (k: number) =>
		sha(
			ground,
			shapeHash(states[k]!.shape),
			...beside[k]!.map(
				(b) => `${b.own ? shapeHash(states[b.at]!.shape) : ''} ${b.over ? over[b.at] : ''}`
			)
		);
	const begun = alones.map(({ paths }) => ({
		left: { left: paths, settled: false, next: 0 } as PackedLeft,
		busy: false,
		/** How often it has come to one not known yet. */
		stops: 0
	}));
	const done = (k: number, reached: Reached | null) => {
		over[k] = reached ? sha(reached.over) : '';
		if (reached) {
			const shape: MultiPolygon = { type: 'MultiPolygon', coordinates: reached.shape };
			shore[k] = { ...states[k]!, shape };
		}
		if (after[k]!.length) team.tell({ source, of: k, over: reached && reached.over });
		todo.push(...after[k]!);
	};
	const advance = (k: number): void => {
		const state = begun[k]!;
		if (state.busy || over[k] !== undefined) return;
		if (!alones[k]!.box) return done(k, null);
		if (!results.empty) {
			// Those that may have been worked out before wait for all they need, to be looked up.
			if (!beside[k]!.every(known)) return;
			const had = results.get(keyOf(k));
			if (had !== undefined)
				return done(k, had ? { over: numbers(had.over), shape: had.shape } : null);
		}
		if (awaited[k]?.some((at) => over[at] === undefined)) return;
		if (state.stops) {
			// Now one that is far off, but might change the order of its paths. Such can follow another.
			const list = beside[k]!.slice(state.left.next);
			const unknown = list.findIndex((b) => !known(b));
			if (unknown >= 0 && unknown < (state.stops > FEW ? AHEAD : 1)) return;
		}
		state.busy = true;
		work.add<PackedLeft | Reached | null>(
			1 - behind[k]! / most,
			() => ({ source, reach: k, left: state.left }),
			(result) => {
				state.busy = false;
				if (result && 'left' in result) {
					state.left = result;
					state.stops++;
					todo.push(k);
				} else {
					found[k] = result ? { over: text(result.over), shape: result.shape } : 0;
					done(k, result);
				}
				go();
			}
		);
	};
	/** To look at again, one after another: thousands can follow from one. */
	const todo = states.map((_, k) => k);
	const go = () => {
		for (let i = 0; i < todo.length; i++) advance(todo[i]!);
		todo.length = 0;
	};
	go();
	await work.done();
	// Only now is all known that each was made from: some were done before what is far from them.
	found.forEach((result, k) => result !== undefined && results.set(keyOf(k), result));
	saved.push(results.save());

	// ── Along the lakes ──
	const all = shore.map(outlineOf);
	const waters = lakes.map(waterOf);
	team.tell({
		source,
		shore: sharedPaths(all.map(packed)),
		waters: shared(waters.map(pack))
	});
	type Change = [at: number, lost: string, won: string];
	const atLakes = new Results<Change[]>(store, `${source}-lakes`, ENTRY);
	const changed: { here: number[]; changes: Change[] }[] = [];
	lakes.forEach((lake, l) => {
		const here = besideWater(all, waters[l]!);
		const key = sha(
			shapeHash(lake),
			...here.map((i) => `${shapeHash(shore[i]!.shape)} ${shore[i]!.from} ${shore[i]!.to}`)
		);
		const had = atLakes.get(key);
		if (had) changed[l] = { here, changes: had };
		else
			work.add<{ at: number; lost: Int32Array; won: Int32Array }[]>(
				turn(0),
				() => ({ source, lake: l }),
				(list) => {
					const changes = list.map(({ at, lost, won }): Change => [
						here.indexOf(at),
						text(lost),
						text(won)
					]);
					atLakes.set(key, changes);
					changed[l] = { here, changes };
				}
			);
	});
	await work.done();
	saved.push(atLakes.save());
	const changes = new Map<number, AtLake>();
	for (const { here, changes: list } of changed)
		for (const [i, lost, won] of list) {
			const at = here[i]!;
			let change = changes.get(at);
			if (!change) changes.set(at, (change = { lost: [], won: [] }));
			change.lost.push(...unpack(numbers(lost)));
			change.won.push(...unpack(numbers(won)));
		}
	const final = new Results<Position[][][]>(store, `${source}-along`, ENTRY);
	const out = [...shore];
	for (const [k, change] of changes) {
		const [lost, won] = [pack(change.lost), pack(change.won)];
		const key = sha(shapeHash(shore[k]!.shape), lost, won);
		const put = (coordinates: Position[][][]) => {
			const shape: MultiPolygon = { type: 'MultiPolygon', coordinates };
			out[k] = { ...shore[k]!, shape };
		};
		const had = final.get(key);
		if (had) put(had);
		else
			work.add<Position[][][]>(
				turn(k),
				() => ({ source, along: k, lost, won }),
				(shape) => {
					final.set(key, shape);
					put(shape);
				}
			);
	}
	await work.done();
	await Promise.all([...saved, final.save()]);
	return out;
}
