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
}

const inside = new WeakMap<Shape, WeakMap<Shape, boolean>>();
function lies(small: Shape, large: Shape): boolean {
	let known = inside.get(small);
	if (!known) inside.set(small, (known = new WeakMap()));
	let is = known.get(large);
	if (is === undefined) known.set(large, (is = large.contains(small.centre)));
	return is;
}

/**
 * Areas with dots cover the larger ones they lie in, and looked as if the money of those were not used
 * there: Texas in 1846 had its own dollar's dots and nothing of the United States' (the user,
 * 2026-12-27). So one currency used all over the area around is the ground under the dots, and others
 * have dots too. Not of an area that only stands in for one that isn't known (`standsIn`).
 */
export function withAround<T>(
	areas: readonly Within<T>[],
	standsIn: (a: Within<T>) => boolean
): Within<T>[] {
	const out: Within<T>[] = [];
	for (const a of areas.toSorted((a, b) => b.shape.area - a.shape.area)) {
		const around =
			a.approximate && !a.blank && !standsIn(a)
				? out.findLast(
						(b) =>
							b.who.length &&
							!standsIn(b) &&
							b.shape.ref !== a.shape.ref &&
							b.shape.area > a.shape.area &&
							lies(a.shape, b.shape)
					)
				: undefined;
		if (!around) {
			out.push(a);
			continue;
		}
		const ground = !around.approximate && around.who.length === 1 ? around.who[0] : around.ground;
		const others = around.approximate || around.who.length > 1 ? around.who : [];
		const who = [...new Set([...a.who, ...others])].filter((c) => c !== ground).slice(0, MOST);
		// Nothing but what is used all over it anyway.
		if (!who.length) out.push({ ...a, who: [ground!], approximate: false });
		else out.push({ ...a, who, ...(ground !== undefined && { ground }) });
	}
	return out;
}
