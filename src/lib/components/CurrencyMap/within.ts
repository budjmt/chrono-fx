/** What a smaller area drawn over a larger one shows of the money around it. */
import type { Shape } from './borders.js';

/** The most colours in one area. */
const MOST = 3;

export interface Within<T> {
	shape: Shape;
	/** The money shown there. */
	who: T[];
	/** Used somewhere within it: dots. */
	approximate: boolean;
	blank: boolean;
	/** Used all over it, under the dots. */
	ground?: T;
	/** Only what of it lies in this one. */
	part?: Shape;
	/** Drawn over other money: its edge is lost among the dots of that without a line. */
	over?: boolean;
	/** Stands in for an older area, but is drawn over what is known, or it would be seen nowhere. */
	above?: boolean;
}

/** Points looked at across an area, each way, to tell how much of it lies in another. */
const POINTS = 9;
/** By borders this coarse: the full ones took a fifth of a second for a year. */
const COARSE = 1;
/** So much of an area in another, and it lies in it: each source draws the same border its own way. */
const MOSTLY = 0.9;
/** Less of it there is only that. */
const HARDLY = 0.02;
/** So much of it over other money, and it has a line round it: not where neighbours' borders cross a little. */
const EDGED = 0.15;
const points = new WeakMap<Shape, [number, number][]>();
/** Places spread over an area, at least its middle. */
function placesIn(shape: Shape): [number, number][] {
	let found = points.get(shape);
	if (!found) {
		const [west, south, east, north] = shape.box;
		found = [];
		for (let i = 0; i < POINTS; i++)
			for (let j = 0; j < POINTS; j++) {
				const at: [number, number] = [
					west + ((east - west) * (i + 0.5)) / POINTS,
					south + ((north - south) * (j + 0.5)) / POINTS
				];
				if (shape.contains(at, COARSE)) found.push(at);
			}
		if (!found.length) found.push(shape.centre);
		points.set(shape, found);
	}
	return found;
}
const known = new WeakMap<Shape, WeakMap<Shape, boolean[]>>();
/** Which places of one lie in the other; none if they are apart. */
function placesOf(small: Shape, large: Shape): boolean[] {
	let of = known.get(small);
	if (!of) known.set(small, (of = new WeakMap()));
	let found = of.get(large);
	if (!found) {
		const [a, b] = [small.box, large.box];
		const apart = a[0] > b[2] || b[0] > a[2] || a[1] > b[3] || b[1] > a[3];
		found = apart ? [] : placesIn(small).map((at) => large.contains(at, COARSE));
		of.set(large, found);
	}
	return found;
}
/** How much of one lies in the others, from 0 to 1. */
function shareIn(small: Shape, ...large: Shape[]): number {
	const all = large.map((l) => placesOf(small, l)).filter((p) => p.length);
	if (!all.length) return 0;
	return all[0]!.filter((_, i) => all.some((p) => p[i])).length / all[0]!.length;
}

/**
 * The larger is drawn first. One that stands in for an older area is a little larger or smaller than
 * the state over which it is to be seen: today's Nigeria was under the colony.
 */
export const sizeOf = (a: { shape: Shape; above?: boolean }) => a.shape.area * (a.above ? 0.5 : 1);

/**
 * Areas with dots cover the larger ones they lie in, and looked as if the money of those were not used
 * there: Texas in 1846 had its own dollar's dots and nothing of the United States' (the user,
 * 2026-12-27). So one currency used all over the area around is the ground under the dots, and others
 * have dots too. Where only a part lies in the other, as old Babylonia's borders in the Seleucid
 * Empire, that part is added by itself. Not of an area that only stands in for one that isn't known
 * (`standsIn`), nor of the same money's: that it is used only somewhere there is what the dots say.
 * An area that stands in goes under what is known, unless money of its own would be hidden: Ireland's
 * was, under all of England's.
 */
export function withAround<T>(
	areas: readonly Within<T>[],
	standsIn: (a: Within<T>) => boolean
): Within<T>[] {
	const out: Within<T>[] = [];
	const sure = areas.filter((b) => b.who.length && !standsIn(b));
	/** Seen in an area as large, not only in a corner: Northern Ireland, beside the rest of the island. */
	const seen = (c: T, area: number) => sure.some((b) => b.shape.area >= area && b.who.includes(c));
	const hidden = (a: Within<T>) =>
		a.who.some((c) => !seen(c, a.shape.area)) &&
		shareIn(a.shape, ...sure.map((b) => b.shape)) >= MOSTLY;
	const over = (a: Within<T>, b: Within<T>): Within<T> => {
		const ground = !b.approximate && b.who.length === 1 ? b.who[0] : b.ground;
		const others = b.approximate || b.who.length > 1 ? b.who : [];
		const who = [...new Set([...a.who, ...others])].filter((c) => c !== ground).slice(0, MOST);
		// Nothing but what is used all over it anyway.
		if (!who.length) return { ...a, who: [ground!], approximate: false };
		return {
			...a,
			who,
			...(shareIn(a.shape, b.shape) >= EDGED && { over: true }),
			...(ground !== undefined && { ground })
		};
	};
	const all = areas.map((a) =>
		a.approximate && a.who.length && standsIn(a) && hidden(a) ? { ...a, above: true } : a
	);
	for (const a of all.toSorted((a, b) => sizeOf(b) - sizeOf(a))) {
		if (!a.approximate || !a.who.length || (standsIn(a) && !a.above)) {
			out.push(a);
			continue;
		}
		const larger = out.filter(
			(b) =>
				!b.part &&
				b.who.length &&
				!standsIn(b) &&
				b.shape.ref !== a.shape.ref &&
				sizeOf(b) > sizeOf(a) &&
				!(a.blank && a.who.some((c) => b.who.includes(c) || b.ground === c)) &&
				shareIn(a.shape, b.shape) > HARDLY
		);
		const around = larger.findLast((b) => shareIn(a.shape, b.shape) >= MOSTLY);
		out.push(around ? over(a, around) : a);
		// The smaller of them last, which is drawn over the larger.
		for (const b of larger.slice(around ? larger.indexOf(around) + 1 : 0))
			out.push({ ...over(a, b), part: b.shape });
	}
	return out;
}
