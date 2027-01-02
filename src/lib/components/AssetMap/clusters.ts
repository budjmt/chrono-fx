/**
 * The hoards: what authorities seized, sold or gave back, as a crowd of upright symbols at their
 * country, kept clear of its neighbours' crowds. Every whole symbol is as tall as the next and
 * stands for the same number of coins (the user, 2026-12-31). A shorter one is a part of that, and
 * they overlap, so each kind has an outline of its own at the top and left (the user, 2027-01-01).
 */
import {
	SEIZURE_KINDS,
	symbolsFor,
	type Naming,
	type Quarters,
	type Seizure,
	type SeizureKind
} from '#lib/domain/asset-map.js';

export type MarkKind = SeizureKind | 'named';

export interface Mark {
	kind: MarkKind;
	/** How much of a whole symbol's worth it is, shown by its height. */
	quarters: Quarters;
	event: Seizure | Naming;
	/** Its foot, from the middle of its block, in pixels. */
	x: number;
	y: number;
}

export interface Block {
	/** In the order to draw them: each lies over the one to its left. */
	marks: Mark[];
	/** Half its width and height. */
	halfWidth: number;
	halfHeight: number;
}

/** A symbol's width, and the height of a whole one. */
const WIDTH = 10;
export const WHOLE = 18;
/** From one symbol to the next: of the same event, of another, and of another kind. */
const NEXT = 7;
const NEXT_EVENT = 9;
const NEXT_KIND = 13;
const ROW = WHOLE + 2;

export function blockOf(seizures: readonly Seizure[], named: readonly Naming[]): Block {
	const order = (k: MarkKind) => (k === 'named' ? SEIZURE_KINDS.length : SEIZURE_KINDS.indexOf(k));
	const marks: Mark[] = [
		...seizures
			.toSorted((a, b) => order(a.kind) - order(b.kind) || a.from.localeCompare(b.from))
			.flatMap((event) =>
				symbolsFor(event.asset, event.amount).map((quarters): Mark => ({
					kind: event.kind,
					quarters,
					event,
					x: 0,
					y: 0
				}))
			),
		...named.map((event): Mark => ({ kind: 'named', quarters: 4, event, x: 0, y: 0 }))
	];
	const gap = (last: Mark, m: Mark) =>
		last.kind !== m.kind ? NEXT_KIND : last.event !== m.event ? NEXT_EVENT : NEXT;
	/** From a mark to the last of its kind. */
	const toLastOfKind = (i: number) => {
		let length = 0;
		for (let j = i + 1; marks[j]?.kind === marks[i]!.kind; j++)
			length += gap(marks[j - 1]!, marks[j]!);
		return length;
	};
	/** About twice as wide as it is high. */
	const longest = Math.max(4 * NEXT_KIND, Math.sqrt(marks.length * NEXT * ROW * 2));
	let x = 0;
	let row = 0;
	let widest = 0;
	marks.forEach((m, i) => {
		const last = marks[i - 1];
		if (last) {
			x += gap(last, m);
			// A kind that wouldn't fit in what is left of a row starts the next one.
			if (x > longest || (last.kind !== m.kind && x + toLastOfKind(i) > longest)) {
				x = 0;
				row++;
			}
		}
		[m.x, m.y] = [x, row];
		widest = Math.max(widest, x);
	});
	for (const m of marks) {
		m.x -= widest / 2;
		m.y = (m.y - row / 2) * ROW + WHOLE / 2;
	}
	return {
		marks,
		halfWidth: (widest + WIDTH) / 2 + 2.5,
		halfHeight: ((row + 1) * ROW) / 2 + 1
	};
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

/**
 * A symbol standing on 0, 0. `detail` is cut out of it. One of a quarter still has room for what
 * makes its kind plain, so a height isn't in proportion, and the key shows all four.
 */
export interface Shape {
	path: string;
	detail: string;
}
export const heightOf = (quarters: Quarters) => 4 + 3.5 * quarters;

/** An auction paddle: a round head on a thin handle, unlike the padlock's block. */
const paddle = (h: number) => {
	/** The head of the shortest is smaller, which leaves it a handle. */
	const r = Math.min(4.4, (h - 1.7) / 2);
	const middle = r - h;
	const neck = middle + Math.sqrt(r * r - 1);
	const at = (x: number, y: number) => `${(x * r) / 4.4} ${middle + (y * r) / 4.4}`;
	return {
		path: `M-1 0V${neck}A${r} ${r} 0 1 1 1 ${neck}V0Z`,
		/** A tick: sold. */
		tick: `M${at(-2.6, 0.1)}L${at(-1.7, -0.9)}L${at(-0.7, 0.2)}L${at(1.8, -2.3)}L${at(2.7, -1.3)}L${at(-0.7, 2.1)}Z`
	};
};

/** Each kind's shape at a height, and its colour's name in AssetMap's styles. */
export const SYMBOLS: Record<
	MarkKind,
	{ shape: (height: number) => Shape; colour: string; open?: true }
> = {
	/** A padlock. */
	seized: {
		shape: (h) => {
			const top = 4 - h;
			const hole = top / 2 - (h > 8 ? 0.6 : 0);
			return {
				path:
					`M-4.7 ${top}H-3.4V${3.4 - h}A3.4 3.4 0 0 1 3.4 ${3.4 - h}V${top}H4.7V0H-4.7Z` +
					`M-1.7 ${top}H1.7V${3.4 - h}A1.7 1.7 0 0 0 -1.7 ${3.4 - h}Z`,
				detail:
					`M-1.1 ${hole}a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z` +
					(h > 8 ? `M-0.5 ${hole}H0.5V${hole + 2.6}H-0.5Z` : '')
			};
		},
		colour: '--ev-seized'
	},
	/** A courthouse. */
	forfeited: {
		shape: (h) => ({
			path: `M-5 ${3.6 - h}L0 ${-h}L5 ${3.6 - h}H4V-1.5H5V0H-5V-1.5H-4V${3.6 - h}Z`,
			detail: [-2.3, 0.9].map((x) => `M${x} ${4.4 - h}h1.4V-1.5h-1.4Z`).join('')
		}),
		colour: '--ev-forfeited'
	},
	/** A pile of coins, one for each quarter. */
	held: {
		shape: (h) => ({
			path: `M-4.8 ${2 - h}A4.8 2 0 0 1 4.8 ${2 - h}V-2A4.8 2 0 0 1 -4.8 -2Z`,
			detail: Array.from({ length: Math.round((h - 4) / 3.5) }, (_, i) => {
				const y = 2 - h + 3.5 * i;
				return `M-4.8 ${y}A4.8 2 0 0 0 4.8 ${y}v0.9A4.8 2 0 0 1 -4.8 ${y + 0.9}Z`;
			}).join('')
		}),
		colour: '--ev-held'
	},
	/** An auction paddle, and without its tick until the sale is known. */
	sold: {
		shape: (h) => ({ path: paddle(h).path, detail: paddle(h).tick }),
		colour: '--ev-sold'
	},
	'sale ordered': {
		shape: (h) => ({ path: paddle(h).path, detail: '' }),
		colour: '--ev-sold',
		open: true
	},
	/** An arrow that turns back. */
	returned: {
		shape: (h) => {
			const y = 3.7 - h;
			return {
				path:
					`M4.8 0V${y}A3.7 3.7 0 0 0 -2.6 ${y}H-4.9L-1.5 ${y + 3.6}L1.8 ${y}H-0.3` +
					`A1.4 1.4 0 0 1 2.5 ${y}V0Z`,
				detail: ''
			};
		},
		colour: '--ev-returned'
	},
	/** A flag. */
	named: {
		shape: (h) => ({
			path: `M-4.6 0V${-h}H5L2.8 ${4 - h}L5 ${8 - h}H-3V0Z`,
			detail: ''
		}),
		colour: '--ev-named'
	}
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
