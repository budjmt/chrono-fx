/**
 * clipper-lib, with some of its parts done faster and to the same answer: whole coasts at a
 * millionth of a degree took the map's build half an hour (map-coast.ts).
 *
 * - Whether two slopes are equal. Our numbers are past what it multiplies as they are, so it made
 *   big integers for every corner. Now only where the products are too close to tell apart.
 * - The heights still to sweep, which it kept as a list and walked from the top to add one: a heap.
 * - The lowest points of the outlines, walked the same way: sorted once, when all are in.
 * - The sweep, which went over all the edges there are some four times at every height: once, as
 *   at most heights one of them ends and none cross.
 * - The lowest point of an outline, looked for again whenever two were joined.
 */
import clipper from 'clipper-lib';

type XY = { X: number; Y: number };
interface Edge {
	Bot: XY;
	/** At the height swept to. */
	Curr: XY;
	Top: XY;
	Delta: XY;
	Dx: number;
	OutIdx: number;
	WindDelta: number;
	NextInLML: Edge | null;
	NextInAEL: Edge | null;
	PrevInAEL: Edge | null;
}
interface Minimum {
	Y: number;
	Next: Minimum | null;
}
interface OutPt {
	Pt: XY;
	Next: OutPt;
	Prev: OutPt;
}
interface OutRec {
	Pts: OutPt | null;
	BottomPt: OutPt | null;
	IsHole: boolean;
	IsOpen: boolean;
	/** Its lowest point, if that is lower than all that the sweep can add. */
	lowest?: OutPt;
}
interface Sweep {
	m_MinimaList: Minimum | null;
	m_CurrentLM: Minimum | null;
	/** Null when empty, as the library checks. */
	m_Scanbeam: number[] | null;
	/** The edges at the height swept to, from the left. */
	m_ActiveEdges: Edge | null;
	/** Horizontal ones, to be done. */
	m_SortedEdges: Edge | null;
	m_Maxima: unknown;
	m_PolyOuts: OutRec[];
	m_Joins: unknown[];
	m_GhostJoins: unknown[];
	ReverseSolution: boolean;
	/** Lowest points as they were added; `m_MinimaList` is made from them. */
	minima?: Minimum[];
	sorted?: boolean;
	/** More heights to stop at, of points left out (`around`, map-coast.ts). */
	heights?: number[];
	/** Whether an edge ends at the height swept to. */
	ends?: boolean;
	swept?: number;
	/** Set to true to learn whether the edges are in order all the way (`ordered`). */
	tidy?: boolean;
	Reset(): void;
	PopScanbeam(y: { v: number }): boolean;
	LocalMinimaPending(): boolean;
	InsertLocalMinimaIntoAEL(y: number): void;
	ProcessHorizontals(): void;
	ProcessIntersections(y: number): boolean;
	ProcessEdgesAtTopOfScanbeam(y: number): void;
	IsMaxima(e: Edge, y: number): boolean;
	GetMaximaPairEx(e: Edge): Edge | null;
	DoMaxima(e: Edge): void;
	UpdateEdgeIntoAEL(e: Edge): Edge;
	AddEdgeToSEL(e: Edge): void;
	AddOutPt(e: Edge, pt: XY): OutPt;
	AddJoin(a: OutPt, b: OutPt, pt: XY): void;
	GetBottomPt(p: OutPt): OutPt;
	Area$1(rec: OutRec): number;
	ReversePolyPtLinks(p: OutPt): void;
	JoinCommonEdges(): void;
	FixupOutPolygon(rec: OutRec): void;
}

/** Whether a × b = c × d, for whole numbers. */
export function equalProducts(a: number, b: number, c: number, d: number): boolean {
	const [p, q] = [a * b, c * d];
	const larger = Math.max(Math.abs(p), Math.abs(q));
	if (larger <= Number.MAX_SAFE_INTEGER) return p === q;
	// Each product is off by at most one part in 2⁵³.
	if (Math.abs(p - q) > larger * 2 ** -51) return false;
	return BigInt(a) * BigInt(b) === BigInt(c) * BigInt(d);
}

/** A number into a heap with the greatest on top. */
export function push(heap: number[], y: number): void {
	let i = heap.length;
	while (i > 0) {
		const up = (i - 1) >> 1;
		if (heap[up]! >= y) break;
		heap[i] = heap[up]!;
		i = up;
	}
	heap[i] = y;
}

/** The greatest out of a heap, which isn't empty. */
export function pop(heap: number[]): number {
	const top = heap[0]!;
	const last = heap.pop()!;
	const n = heap.length;
	if (!n) return top;
	let i = 0;
	for (let down = 1; down < n; down = 2 * i + 1) {
		if (down + 1 < n && heap[down + 1]! > heap[down]!) down++;
		if (heap[down]! <= last) break;
		heap[i] = heap[down]!;
		i = down;
	}
	heap[i] = last;
	return top;
}

/** The library's rounding: halves away from nought. */
const rounded = (a: number) => (a < 0 ? Math.ceil(a - 0.5) : Math.floor(a + 0.5));

/** Where an edge is at a height, before rounding. */
const at = (e: Edge, y: number) => (y === e.Top.Y ? e.Top.X : e.Bot.X + e.Dx * (y - e.Bot.Y));
/** Closer than this, in our whole numbers, rounding may take two edges either way. */
const CLOSE = 1e-3;

/**
 * How far up, from one height to another, no two of the edges can cross, however their places are
 * rounded between: the height itself, or one below that.
 */
function calm(first: Edge | null, from: number, to: number): number {
	let up = to;
	if (!first) return up;
	let [a, x0, x1] = [first, at(first, from), at(first, to)];
	for (let e = first.NextInAEL; e; e = e.NextInAEL) {
		const [n0, n1] = [at(e, from), at(e, to)];
		const [before, after] = [n0 - x0, n1 - x1];
		if (before < CLOSE && after < CLOSE) {
			// One on the other all the way: rounded alike, if they are the same.
			if (e.Dx !== a.Dx || e.Bot.X !== a.Bot.X || e.Bot.Y !== a.Bot.Y || e.Top.Y !== a.Top.Y)
				return from;
		} else if (before < 0) return from;
		else if (after < 0) up = Math.max(up, from + ((to - from) * before) / (before - after) + 1);
		[a, x0, x1] = [e, n0, n1];
	}
	return up;
}

/**
 * Whether the edges are in order at two heights, and so between them: then more heights to stop at
 * would change nothing, as rounding puts none before another.
 */
function ordered(first: Edge | null, from: number, to: number): boolean {
	if (!first) return true;
	let [x0, x1] = [at(first, from), at(first, to)];
	for (let e = first.NextInAEL; e; e = e.NextInAEL) {
		const [n0, n1] = [at(e, from), at(e, to)];
		if (n0 < x0 || n1 < x1 || (n0 - x0 < CLOSE && n1 - x1 < CLOSE)) return false;
		[x0, x1] = [n0, n1];
	}
	return true;
}

/** Whether one point is lower than another, or as low and farther left. */
const lower = (a: XY, b: XY) => a.Y > b.Y || (a.Y === b.Y && a.X < b.X);

const base = (clipper as never as { ClipperBase: Record<string, unknown> }).ClipperBase;
base.SlopesEqual3 = (e: Edge, f: Edge) => equalProducts(e.Delta.Y, f.Delta.X, e.Delta.X, f.Delta.Y);
base.SlopesEqual4 = (a: XY, b: XY, c: XY) =>
	equalProducts(a.Y - b.Y, b.X - c.X, a.X - b.X, b.Y - c.Y);
base.SlopesEqual5 = (a: XY, b: XY, c: XY, d: XY) =>
	equalProducts(a.Y - b.Y, c.X - d.X, a.X - b.X, c.Y - d.Y);

const reset = (base.prototype as { Reset(): void }).Reset;
const library = { ...clipper.Clipper.prototype } as never as {
	ProcessIntersections(y: number): boolean;
	GetLowermostRec(a: OutRec, b: OutRec): OutRec;
	AppendPolygon(a: Edge, b: Edge): void;
};
const faster = {
	InsertScanbeam(this: Sweep, y: number) {
		push((this.m_Scanbeam ??= []), y);
	},
	PopScanbeam(this: Sweep, y: { v: number }): boolean {
		const heap = this.m_Scanbeam;
		if (!heap) {
			y.v = 0;
			return false;
		}
		y.v = pop(heap);
		// Each height counts once.
		while (heap.length && heap[0] === y.v) pop(heap);
		if (!heap.length) this.m_Scanbeam = null;
		return true;
	},
	InsertLocalMinima(this: Sweep, minimum: Minimum) {
		(this.minima ??= []).push(minimum);
		this.sorted = false;
	},
	DisposeLocalMinimaList(this: Sweep) {
		this.minima = undefined;
		this.m_MinimaList = null;
		this.m_CurrentLM = null;
	},
	Reset(this: Sweep) {
		if (this.minima && !this.sorted) {
			// From the top; of those as high as each other, the last added first.
			const list = this.minima.toReversed().sort((a, b) => b.Y - a.Y);
			list.forEach((m, i) => (m.Next = list[i + 1] ?? null));
			this.m_MinimaList = list[0]!;
			this.sorted = true;
		}
		reset.call(this);
	},
	/** Orders the edges as they are at the next height, by where they cross below it: mostly nowhere. */
	ProcessIntersections(this: Sweep, y: number): boolean {
		let last = -Infinity;
		let [crossed, ends] = [false, false];
		for (let e = this.m_ActiveEdges; e; e = e.NextInAEL) {
			let x: number;
			if (e.Top.Y === y) {
				x = e.Top.X;
				ends = true;
			} else x = e.Bot.X + rounded(e.Dx * (y - e.Bot.Y));
			e.Curr.X = x;
			if (x < last) crossed = true;
			last = x;
		}
		this.ends = ends;
		return !crossed || library.ProcessIntersections.call(this, y);
	},
	ProcessEdgesAtTopOfScanbeam(this: Sweep, y: number) {
		if (!this.ends) {
			for (let e = this.m_ActiveEdges; e; e = e.NextInAEL) e.Curr.Y = y;
			return;
		}
		// Those that go on in another edge.
		const bends: Edge[] = [];
		let moved = false;
		for (let e = this.m_ActiveEdges; e;) {
			if (e.Top.Y === y) {
				if (!e.NextInLML) {
					const pair = this.GetMaximaPairEx(e);
					if (!pair || pair.Delta.Y !== 0) {
						const before: Edge | null = e.PrevInAEL;
						this.DoMaxima(e);
						e = before ? before.NextInAEL : this.m_ActiveEdges;
						moved = true;
						continue;
					}
				} else if (e.NextInLML.Delta.Y === 0) {
					e = this.UpdateEdgeIntoAEL(e);
					if (e.OutIdx >= 0) this.AddOutPt(e, e.Bot);
					this.AddEdgeToSEL(e);
					e = e.NextInAEL;
					continue;
				} else bends.push(e);
			}
			e.Curr.Y = y;
			e = e.NextInAEL;
		}
		if (this.m_SortedEdges) {
			moved = true;
			this.ProcessHorizontals();
		}
		this.m_Maxima = null;
		if (!moved) {
			for (const e of bends) bend(this, e);
			return;
		}
		for (let e = this.m_ActiveEdges; e; e = e.NextInAEL)
			if (e.Top.Y === y && e.NextInLML) e = bend(this, e);
	},
	GetLowermostRec(this: Sweep, a: OutRec, b: OutRec): OutRec {
		if (this.swept !== undefined) {
			a.BottomPt ??= bottomOf(this, a);
			b.BottomPt ??= bottomOf(this, b);
		}
		return library.GetLowermostRec.call(this, a, b);
	},
	/** Joins two outlines, into the first edge's. */
	AppendPolygon(this: Sweep, e1: Edge, e2: Edge) {
		const [a, b] = [this.m_PolyOuts[e1.OutIdx]!, this.m_PolyOuts[e2.OutIdx]!];
		let lowest: OutPt | undefined;
		if (a !== b && (a.lowest || b.lowest)) {
			const [p, q] = [bottomOf(this, a), bottomOf(this, b)];
			if (lower(p.Pt, q.Pt)) lowest = a.lowest;
			else if (lower(q.Pt, p.Pt)) lowest = b.lowest;
		}
		library.AppendPolygon.call(this, e1, e2);
		a.lowest = lowest;
	},
	ExecuteInternal(this: Sweep): boolean {
		try {
			this.Reset();
			this.m_SortedEdges = null;
			this.m_Maxima = null;
			const heights = Float64Array.from(this.heights ?? []).sort();
			let left = heights.length;
			const height = { v: 0 };
			if (!this.PopScanbeam(height)) return false;
			// Nothing is there yet at those below the first.
			while (left && heights[left - 1]! >= height.v) left--;
			this.swept = height.v;
			this.InsertLocalMinimaIntoAEL(height.v);
			for (;;) {
				const from = height.v;
				const next = this.m_Scanbeam?.[0] ?? -Infinity;
				if (left && heights[left - 1]! > next) {
					if (!this.m_ActiveEdges && next === -Infinity) break;
					const first = heights[left - 1]!;
					this.ProcessHorizontals();
					this.m_GhostJoins.length = 0;
					// Those that horizontal edges led to count from the next height on, as in the library.
					const real = this.m_Scanbeam?.[0] ?? -Infinity;
					const last = real === -Infinity ? heights[0]! : real;
					const up = real > first ? first : calm(this.m_ActiveEdges, from, last);
					if (up <= real) {
						// Nothing happens at any of them.
						while (left && heights[left - 1]! >= real) left--;
						continue;
					}
					height.v = first;
					while (left && heights[left - 1]! >= up) height.v = heights[--left]!;
					while (left && heights[left - 1]! >= height.v) left--;
				} else {
					if (!this.PopScanbeam(height) && !this.LocalMinimaPending()) break;
					while (left && heights[left - 1]! >= height.v) left--;
					this.ProcessHorizontals();
					this.m_GhostJoins.length = 0;
				}
				if (this.tidy) this.tidy = ordered(this.m_ActiveEdges, from, height.v);
				if (!this.ProcessIntersections(height.v)) return false;
				this.ProcessEdgesAtTopOfScanbeam(height.v);
				this.swept = height.v;
				this.InsertLocalMinimaIntoAEL(height.v);
			}
			this.swept = undefined;
			for (const rec of this.m_PolyOuts)
				if (
					rec.Pts &&
					!rec.IsOpen &&
					(rec.IsHole !== this.ReverseSolution) === this.Area$1(rec) > 0
				)
					this.ReversePolyPtLinks(rec.Pts);
			this.JoinCommonEdges();
			for (const rec of this.m_PolyOuts) if (rec.Pts) this.FixupOutPolygon(rec);
			return true;
		} finally {
			this.m_Joins.length = 0;
			this.m_GhostJoins.length = 0;
		}
	}
};

/** An edge that ends, with the next of its outline in its place. */
function bend(sweep: Sweep, ended: Edge): Edge {
	const op = ended.OutIdx >= 0 ? sweep.AddOutPt(ended, ended.Top) : null;
	const e = sweep.UpdateEdgeIntoAEL(ended);
	if (!op || e.WindDelta === 0) return e;
	// Another that ends at the same point is joined to it afterwards.
	for (const by of [e.PrevInAEL, e.NextInAEL])
		if (
			by &&
			by.OutIdx >= 0 &&
			by.WindDelta !== 0 &&
			by.Curr.X === e.Bot.X &&
			by.Curr.Y === e.Bot.Y &&
			by.Curr.Y === by.Top.Y
		) {
			sweep.AddJoin(op, sweep.AddOutPt(by, e.Bot), e.Top);
			break;
		}
	return e;
}

/** An outline's lowest point, the farthest left of those; remembered once nothing can be as low. */
function bottomOf(sweep: Sweep, rec: OutRec): OutPt {
	if (rec.lowest) return rec.lowest;
	const start = rec.Pts!;
	let [found, twice] = [start, false];
	for (let p = start.Next; p !== start; p = p.Next)
		if (lower(p.Pt, found.Pt)) [found, twice] = [p, false];
		else if (p.Pt.Y === found.Pt.Y && p.Pt.X === found.Pt.X) twice = true;
	// The library tells which, by how the outline goes on from each.
	if (twice) return sweep.GetBottomPt(start);
	if (found.Pt.Y > sweep.swept!) rec.lowest = found;
	return found;
}

// The library copies the methods of the one to the other, where it finds them first.
Object.assign(base.prototype as object, faster);
Object.assign(clipper.Clipper.prototype, faster);

export default clipper;
