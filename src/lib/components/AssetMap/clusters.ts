/**
 * The marks of what authorities seized, sold or gave back: one symbol for so many coins, all of a
 * size (the user, 2026-12-31), in a block at their country, kept clear of its neighbours' blocks.
 */
import {
	SEIZURE_KINDS,
	symbolsFor,
	type Naming,
	type Seizure,
	type SeizureKind
} from '#lib/domain/asset-map.js';

export type MarkKind = SeizureKind | 'named';

export interface Mark {
	kind: MarkKind;
	/** Fewer coins than half of what a symbol stands for. */
	less: boolean;
	event: Seizure | Naming;
	/** From the middle of its block, in pixels. */
	x: number;
	y: number;
}

export interface Block {
	marks: Mark[];
	/** Half its width and height. */
	halfWidth: number;
	halfHeight: number;
}

/** From one symbol's middle to the next. */
export const STEP = 11;
/** More symbols than this and each kind starts a row of its own. */
const SMALL_BLOCK = 9;

export function blockOf(seizures: readonly Seizure[], named: readonly Naming[]): Block {
	const order = (k: MarkKind) => (k === 'named' ? SEIZURE_KINDS.length : SEIZURE_KINDS.indexOf(k));
	const marks: Mark[] = [];
	const add = (kind: MarkKind, event: Seizure | Naming, count: number, less: boolean) => {
		for (let i = 0; i < count; i++) marks.push({ kind, event, less, x: 0, y: 0 });
	};
	for (const s of seizures.toSorted(
		(a, b) => order(a.kind) - order(b.kind) || a.from.localeCompare(b.from)
	)) {
		const { count, less } = symbolsFor(s.asset, s.amount);
		add(s.kind, s, count, less);
	}
	for (const n of named) add('named', n, 1, false);

	const columns = marks.length < 4 ? marks.length : Math.ceil(Math.sqrt(marks.length * 1.5));
	let column = 0;
	let row = 0;
	const cells = marks.map((m, i) => {
		const newKind = marks.length > SMALL_BLOCK && i > 0 && marks[i - 1]!.kind !== m.kind;
		if (column === columns || newKind) {
			column = 0;
			row++;
		}
		return [column++, row] as const;
	});
	const rows = row + 1;
	marks.forEach((m, i) => {
		m.x = (cells[i]![0] - (columns - 1) / 2) * STEP;
		m.y = (cells[i]![1] - (rows - 1) / 2) * STEP;
	});
	return { marks, halfWidth: (columns * STEP) / 2 + 2, halfHeight: (rows * STEP) / 2 + 2 };
}

export interface Placed {
	/** Where its country is, in pixels. */
	anchorX: number;
	anchorY: number;
	/** Half the room it takes, its name included. */
	halfWidth: number;
	halfHeight: number;
	x: number;
	y: number;
	/** It stays where it is, and the others go round it: the map's buttons. */
	fixed?: true;
}

const ROUNDS = 400;
/** The last rounds only part them, and pull none back to its country. */
const PARTING = 40;

/** Moves blocks apart, each staying as near its country as the others and the edges allow. */
export function keepApart(blocks: Placed[], width: number, height: number): void {
	const within = (v: number, half: number, size: number) =>
		size < 2 * half ? size / 2 : Math.max(half, Math.min(size - half, v));
	for (let round = 0; round < ROUNDS; round++) {
		if (round < ROUNDS - PARTING)
			for (const b of blocks) {
				if (b.fixed) continue;
				b.x += (b.anchorX - b.x) * 0.03;
				b.y += (b.anchorY - b.y) * 0.03;
			}
		for (const [i, a] of blocks.entries())
			for (const b of blocks.slice(i + 1)) {
				const overX = a.halfWidth + b.halfWidth - Math.abs(a.x - b.x);
				const overY = a.halfHeight + b.halfHeight - Math.abs(a.y - b.y);
				if (overX <= 0 || overY <= 0) continue;
				/** How much of the way each goes: half, or all of it beside one that stays. */
				const [ofA, ofB] = a.fixed ? [0, 1] : b.fixed ? [1, 0] : [0.5, 0.5];
				if (overX < overY) {
					const by = (a.anchorX < b.anchorX ? -1 : 1) * Math.min(overX, 6);
					a.x += by * ofA;
					b.x -= by * ofB;
				} else {
					const by = (a.anchorY < b.anchorY ? -1 : 1) * Math.min(overY, 6);
					a.y += by * ofA;
					b.y -= by * ofB;
				}
			}
		for (const b of blocks) {
			if (b.fixed) continue;
			b.x = within(b.x, b.halfWidth, width);
			b.y = within(b.y, b.halfHeight, height);
		}
	}
}

const ring = (n: number, radius: (i: number) => number) =>
	Array.from({ length: n }, (_, i) => {
		const angle = (i * 2 * Math.PI) / n - Math.PI / 2;
		return [Math.cos(angle) * radius(i), Math.sin(angle) * radius(i)] as const;
	});
const closed = (points: readonly (readonly [number, number])[]) =>
	`M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`;

/** Each kind's shape, about 8 pixels across, and its colour's name in AssetMap's styles. */
export const SYMBOLS: Record<MarkKind, { path: string; colour: string; open?: true }> = {
	seized: {
		path: 'M-3.7 0A3.7 3.7 0 1 1 3.7 0A3.7 3.7 0 1 1 -3.7 0Z',
		colour: '--ev-seized'
	},
	forfeited: {
		path: closed([
			[0, -4.6],
			[4.6, 0],
			[0, 4.6],
			[-4.6, 0]
		]),
		colour: '--ev-forfeited'
	},
	held: {
		path: closed([
			[-3.3, -3.3],
			[3.3, -3.3],
			[3.3, 3.3],
			[-3.3, 3.3]
		]),
		colour: '--ev-held'
	},
	sold: {
		path: closed([
			[0, -4.4],
			[4.4, 3.2],
			[-4.4, 3.2]
		]),
		colour: '--ev-sold'
	},
	'sale ordered': {
		path: closed([
			[0, -4.4],
			[4.4, 3.2],
			[-4.4, 3.2]
		]),
		colour: '--ev-sold',
		open: true
	},
	returned: {
		path: closed([
			[0, 4.4],
			[4.4, -3.2],
			[-4.4, -3.2]
		]),
		colour: '--ev-returned'
	},
	named: { path: closed(ring(10, (i) => (i % 2 ? 2 : 4.8))), colour: '--ev-named' }
};

export const MARK_NAMES: Record<MarkKind, string> = {
	seized: 'Seized or secured',
	forfeited: 'Made state property by a court',
	held: 'Held on that date',
	sold: 'Sold',
	'sale ordered': 'Sale ordered, not confirmed',
	returned: 'Returned to victims',
	named: 'Named by a regulator'
};
