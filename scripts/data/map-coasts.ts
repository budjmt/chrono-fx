/**
 * The states' coasts (map-coast.ts), of which only those near a change are worked out again, across
 * worker threads if there are many: all of them take one thread some six minutes.
 */
import { availableParallelism } from 'node:os';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import type { MultiPolygon, Position } from 'geojson';
import {
	atLake,
	besides,
	besideWater,
	Coasts,
	outlineOf,
	shoresOf,
	waterOf,
	withLakes,
	type Alone,
	type AtLake,
	type Beside,
	type Dated,
	type Outline,
	type Path,
	type Shores
} from './map-coast.js';
import { kept, Results, sha, shapeHash, type Store } from './map-reuse.js';

export const ENTRY = 'scripts/data/map-coasts.ts';

type Shape = Dated['shape'];

/** Paths as numbers alone: how many points each has, then those. */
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

type PackedOutline = Omit<Outline, 'paths'> & { paths: Int32Array };
const packed = (o: Outline): PackedOutline => ({ ...o, paths: pack(o.paths) });
/** Unpacked when first asked for: a worker needs some of them only. */
const lazy = ({ paths, ...o }: PackedOutline): Outline => {
	let own: Path[] | undefined;
	return {
		...o,
		get paths() {
			return (own ??= unpack(paths));
		}
	};
};

type PackedAlone = Omit<Alone, 'paths'> & { paths: Int32Array };

/** What can be worked out on any thread. */
type Task =
	| { land: Shape[] }
	| { alone: number }
	/** What is left of a state's reach by some of those beside it; and if they are the last, its shape. */
	| { of: number; left: Int32Array; alone: PackedAlone; beside: Beside[]; last: boolean }
	| { water: Int32Array; states: PackedOutline[] }
	| { paths: Int32Array; lost: Int32Array; won: Int32Array };
interface Reached {
	over: Int32Array;
	shape: Position[][][];
}
type Done =
	| Shores
	| PackedAlone
	| { left: Int32Array }
	| Reached
	| { lost: Int32Array; won: Int32Array }[]
	| Position[][][]
	| null;

/** The states, and what they reach over as far as that is known. */
interface Known {
	coasts: Coasts;
	over: Map<number, Path[]>;
}

function perform(task: Task, known: Known | undefined): Done {
	if ('land' in task) return shoresOf(task.land);
	if ('of' in task) {
		const { coasts, over } = known!;
		const { of, alone, beside, last } = task;
		const left = coasts.past(unpack(task.left), alone.box!, beside, (i) => over.get(i));
		if (!last) return { left: pack(left) };
		const reach = coasts.reach(of, left, alone);
		return reach ? { over: pack(reach), shape: coasts.with(of, reach).coordinates } : null;
	}
	if ('alone' in task) {
		const alone = known!.coasts.alone(task.alone);
		return { ...alone, paths: pack(alone.paths) };
	}
	if ('water' in task)
		return atLake(unpack(task.water), task.states.map(lazy)).map(({ lost, won }) => ({
			lost: pack(lost),
			won: pack(won)
		}));
	return withLakes(unpack(task.paths), { lost: unpack(task.lost), won: unpack(task.won) })
		.coordinates;
}

type ToWorker =
	| { states: PackedOutline[]; shores: Shores; places: number[] }
	| { reached: number; over: Int32Array }
	| Task;

/** In a worker of `Team`. Not any worker thread: tests run in them too. */
if (!isMainThread && (workerData as { coasts?: true } | null)?.coasts) {
	let known: Known | undefined;
	parentPort!.on('message', (message: ToWorker) => {
		if ('shores' in message)
			known = {
				coasts: new Coasts(message.states.map(lazy), message.shores, message.places),
				over: new Map()
			};
		else if ('reached' in message) known!.over.set(message.reached, unpack(message.over));
		else parentPort!.postMessage(perform(message, known));
	});
}

/** On one thread for this long, in ms: starting workers takes about as much. */
const ALONE = 1500;

/** A task to do in its turn: the one with the lowest number first, and its parts as they are then. */
interface Turn {
	at: number;
	task: () => Task;
	then: (done: Done) => void;
}

/** Does tasks here, and if that takes a while, across workers. */
class Team {
	private workers: { worker: Worker; tasks: ((done: Done) => void)[] }[] = [];
	private queue: Turn[] = [];
	private spent = 0;
	private ground: { states: Outline[]; shores: Shores; places: number[] } | undefined;
	private known: Known | undefined;
	private finish: (() => void) | undefined;
	private fail: ((error: Error) => void) | undefined;

	constructor(
		private alone = ALONE,
		// Eight compete with each other (build-summary.ts).
		private most = 4
	) {}

	/** What the tasks from now on are about. */
	about(states: Outline[], shores: Shores, places: number[]): void {
		this.ground = { states, shores, places };
		this.known = { coasts: new Coasts(states, shores, places), over: new Map() };
	}

	add(at: number, task: () => Task, then: (done: Done) => void): void {
		this.queue.push({ at, task, then });
	}

	/** For the tasks begun from now on. */
	reached(of: number, over: Int32Array): void {
		this.known!.over.set(of, unpack(over));
		for (const { worker } of this.workers)
			worker.postMessage({ reached: of, over } satisfies ToWorker);
	}

	/** Until there are no tasks left, those added meanwhile included. */
	async run(): Promise<void> {
		while (this.queue.length && this.spent < this.alone) {
			const { task, then } = this.next();
			const began = performance.now();
			then(perform(task(), this.known));
			this.spent += performance.now() - began;
		}
		if (!this.queue.length) return;
		if (!this.workers.length) this.start();
		await new Promise<void>((done, fail) => {
			[this.finish, this.fail] = [done, fail];
			this.hand();
		});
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
		const n = Math.max(1, Math.min(availableParallelism(), this.most));
		const states = this.ground?.states.map(packed);
		for (let i = 0; i < n; i++) {
			const worker = new Worker(new URL(import.meta.url), { workerData: { coasts: true } });
			const member = { worker, tasks: [] as ((done: Done) => void)[] };
			worker.on('message', (done: Done) => {
				member.tasks.shift()!(done);
				this.hand();
			});
			worker.on('error', (error) => this.fail?.(error as Error));
			worker.on(
				'exit',
				(code) => code && this.fail?.(new Error(`coast worker exited with ${code}`))
			);
			if (states) {
				worker.postMessage({ ...this.ground!, states } satisfies ToWorker);
				for (const [reached, over] of this.known!.over)
					worker.postMessage({ reached, over: pack(over) } satisfies ToWorker);
			}
			this.workers.push(member);
		}
	}

	private hand(): void {
		// One to do and one to go on with.
		for (const most of [1, 2])
			for (const { worker, tasks } of this.workers)
				while (this.queue.length && tasks.length < most) {
					const { task, then } = this.next();
					tasks.push(then);
					worker.postMessage(task() satisfies ToWorker);
				}
		if (this.workers.every(({ tasks }) => !tasks.length)) this.finish?.();
	}

	async end(): Promise<void> {
		this.fail = undefined;
		await Promise.all(this.workers.map(({ worker }) => worker.terminate()));
	}
}

const listHash = (shapes: Shape[]) => sha(...shapes.map(shapeHash));

/** Today's land, as the coasts of every source ask about it. */
export interface Land {
	hash: string;
	/** Each of its shapes, by hash. */
	each: Map<string, number>;
	shores: Shores;
}
export async function landOf(store: Store, land: Shape[], alone = 0): Promise<Land> {
	const hash = listHash(land);
	const shores = await kept(store, 'shores', [ENTRY], [hash], async () => {
		// Some 20 s: on a worker, so that the rest of the build goes on.
		const team = new Team(alone, 1);
		let found: Shores;
		try {
			team.add(
				0,
				() => ({ land }),
				(done) => (found = done as Shores)
			);
			await team.run();
		} finally {
			await team.end();
		}
		return found!;
	});
	return { hash, each: new Map(land.map((shape, i) => [shapeHash(shape), i])), shores };
}

/**
 * States over today's shore and along its lakes: as `alongLakes(overTheShore(states, land, places),
 * lakes)`. `name` is the source's; `places` are some of the land.
 */
export async function coastsOf<T extends Dated>(
	store: Store,
	name: string,
	states: T[],
	{ hash, each, shores }: Land,
	places: Shape[],
	lakes: Shape[],
	alone?: number
): Promise<T[]> {
	const ground = sha(hash, listHash(places));
	const team = new Team(alone);
	try {
		const outlines = states.map(outlineOf);
		team.about(
			outlines,
			shores,
			places.map((shape) => {
				const at = each.get(shapeHash(shape));
				if (at === undefined) throw new Error('a place that is not of the land');
				return at;
			})
		);

		// ── What each would reach over alone ──
		const before = new Results<[paths: string, box: Alone['box'] | null, barred: number[]]>(
			store,
			`${name}-alone`,
			ENTRY
		);
		const alones: PackedAlone[] = [];
		states.forEach(({ shape }, k) => {
			const key = sha(ground, shapeHash(shape));
			const had = before.get(key);
			if (had) alones[k] = { paths: numbers(had[0]), box: had[1] ?? undefined, barred: had[2] };
			else
				team.add(
					k,
					() => ({ alone: k }),
					(done) => {
						const { paths, box, barred } = (alones[k] = done as PackedAlone);
						before.set(key, [text(paths), box ?? null, barred]);
					}
				);
		});
		await team.run();
		before.save();

		// ── Over the shore: each state after those before it that it may meet ──
		type Kept = { over: string; shape: Position[][][] } | 0;
		const results = new Results<Kept>(store, name, ENTRY);
		const beside = besides(outlines, alones);
		/** Those that wait for what each reaches over. */
		const after = states.map((): number[] => []);
		beside.forEach((list, k) => {
			for (const { at, over } of list) if (over) after[at]!.push(k);
		});
		/** What each reaches over, as a hash. */
		const over: string[] = [];
		const shore: T[] = [...states];
		const known = (b: Beside) => !b.over || over[b.at] !== undefined;
		const begun = alones.map(({ paths }) => ({ left: paths, next: 0, busy: false }));
		const advance = (k: number): void => {
			const list = beside[k]!;
			const state = begun[k]!;
			if (state.busy || over[k] !== undefined) return;
			if (!alones[k]!.box) return done(k, 0);
			// Those that may have been worked out before wait for all they need, to be looked up.
			const all = list.every(known);
			if (!all && (!results.empty || !known(list[state.next]!))) return;
			const key = () =>
				sha(
					ground,
					shapeHash(states[k]!.shape),
					...list.map(
						(b) => `${b.own ? shapeHash(states[b.at]!.shape) : ''} ${b.over ? over[b.at] : ''}`
					)
				);
			const had = all ? results.get(key()) : undefined;
			if (had !== undefined) return done(k, had);
			state.busy = true;
			let last = false;
			team.add(
				k,
				() => {
					const from = state.next;
					while (state.next < list.length && known(list[state.next]!)) state.next++;
					last = state.next === list.length;
					const some = list.slice(from, state.next);
					return { of: k, left: state.left, alone: alones[k]!, beside: some, last };
				},
				(found) => {
					state.busy = false;
					if (!last) {
						state.left = (found as { left: Int32Array }).left;
						todo.push(k);
						return go();
					}
					const reached = found as Reached | null;
					const result = reached ? { over: text(reached.over), shape: reached.shape } : 0;
					results.set(key(), result);
					done(k, result);
					go();
				}
			);
		};
		const done = (k: number, reached: Kept) => {
			over[k] = reached ? sha(reached.over) : '';
			if (reached) {
				const shape: MultiPolygon = { type: 'MultiPolygon', coordinates: reached.shape };
				shore[k] = { ...states[k]!, shape };
				if (after[k]!.length) team.reached(k, numbers(reached.over));
			}
			todo.push(...after[k]!);
		};
		/** To look at again, one after another: thousands can follow from one. */
		const todo = states.map((_, k) => k);
		const go = () => {
			for (let i = 0; i < todo.length; i++) advance(todo[i]!);
			todo.length = 0;
		};
		go();
		await team.run();
		results.save();

		// ── Along the lakes ──
		const all = shore.map(outlineOf);
		const changes = states.map((): AtLake => ({ lost: [], won: [] }));
		const atLakes = new Results<[at: number, lost: string, won: string][]>(
			store,
			`${name}-lakes`,
			ENTRY
		);
		const found: { here: number[]; changed: [at: number, lost: string, won: string][] }[] = [];
		lakes.forEach((lake, l) => {
			const water = waterOf(lake);
			const here = besideWater(all, water);
			const key = sha(
				shapeHash(lake),
				...here.map((i) => `${shapeHash(shore[i]!.shape)} ${shore[i]!.from} ${shore[i]!.to}`)
			);
			const before = atLakes.get(key);
			if (before) found[l] = { here, changed: before };
			else
				team.add(
					l,
					() => ({ water: pack(water), states: here.map((i) => packed(all[i]!)) }),
					(list) => {
						const changed = (list as { lost: Int32Array; won: Int32Array }[]).flatMap(
							({ lost, won }, at): [number, string, string][] =>
								lost.length || won.length ? [[at, text(lost), text(won)]] : []
						);
						atLakes.set(key, changed);
						found[l] = { here, changed };
					}
				);
		});
		await team.run();
		atLakes.save();
		for (const { here, changed } of found)
			for (const [at, lost, won] of changed) {
				changes[here[at]!]!.lost.push(...unpack(numbers(lost)));
				changes[here[at]!]!.won.push(...unpack(numbers(won)));
			}
		const final = new Results<Position[][][]>(store, `${name}-along`, ENTRY);
		const out = [...shore];
		changes.forEach((change, i) => {
			if (!change.lost.length && !change.won.length) return;
			const [lost, won] = [pack(change.lost), pack(change.won)];
			const key = sha(shapeHash(shore[i]!.shape), lost, won);
			const put = (coordinates: Position[][][]) => {
				out[i] = {
					...shore[i]!,
					shape: { type: 'MultiPolygon', coordinates } satisfies MultiPolygon
				};
			};
			const before = final.get(key);
			if (before) put(before);
			else
				team.add(
					i,
					() => ({ paths: pack(all[i]!.paths), lost, won }),
					(shape) => {
						final.set(key, shape as Position[][][]);
						put(shape as Position[][][]);
					}
				);
		});
		await team.run();
		final.save();
		return out;
	} finally {
		await team.end();
	}
}
