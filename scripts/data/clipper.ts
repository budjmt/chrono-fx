/**
 * clipper-lib, with three of its parts done faster and to the same answer: whole coasts at a
 * millionth of a degree took the map's build half an hour (map-coast.ts).
 *
 * - Whether two slopes are equal. Our numbers are past what it multiplies as they are, so it made
 *   big integers for every corner. Now only where the products are too close to tell apart.
 * - The heights still to sweep, which it kept as a list and walked from the top to add one: a heap.
 * - The lowest points of the outlines, walked the same way: sorted once, when all are in.
 */
import clipper from 'clipper-lib';

type XY = { X: number; Y: number };
type Edge = { Delta: XY };
interface Minimum {
	Y: number;
	Next: Minimum | null;
}
interface Sweep {
	m_MinimaList: Minimum | null;
	m_CurrentLM: Minimum | null;
	/** Null when empty, as the library checks. */
	m_Scanbeam: number[] | null;
	/** Lowest points as they were added; `m_MinimaList` is made from them. */
	minima?: Minimum[];
	sorted?: boolean;
	/** More heights to stop at, of points left out (`around`, map-coast.ts). */
	heights?: number[];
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

const base = (clipper as never as { ClipperBase: Record<string, unknown> }).ClipperBase;
base.SlopesEqual3 = (e: Edge, f: Edge) => equalProducts(e.Delta.Y, f.Delta.X, e.Delta.X, f.Delta.Y);
base.SlopesEqual4 = (a: XY, b: XY, c: XY) =>
	equalProducts(a.Y - b.Y, b.X - c.X, a.X - b.X, b.Y - c.Y);
base.SlopesEqual5 = (a: XY, b: XY, c: XY, d: XY) =>
	equalProducts(a.Y - b.Y, c.X - d.X, a.X - b.X, c.Y - d.Y);

const reset = (base.prototype as { Reset(): void }).Reset;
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
	Reset(this: Sweep & { InsertScanbeam(y: number): void }) {
		if (this.minima && !this.sorted) {
			// From the top; of those as high as each other, the last added first.
			const list = this.minima.toReversed().sort((a, b) => b.Y - a.Y);
			list.forEach((m, i) => (m.Next = list[i + 1] ?? null));
			this.m_MinimaList = list[0]!;
			this.sorted = true;
		}
		reset.call(this);
		if (this.minima && this.heights) for (const y of this.heights) this.InsertScanbeam(y);
	}
};
// The library copies the methods of the one to the other, where it finds them first.
Object.assign(base.prototype as object, faster);
Object.assign(clipper.Clipper.prototype, faster);

export default clipper;
