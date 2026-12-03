/**
 * Currency lineage graph (README §4.2, F6): which currency was in use when, and the fixed
 * ratios between predecessors and successors.
 */
import { yearOf, type When } from './period.js';
import type { Currency, CurrencyId, LineageLink, Step, Year } from './types.js';

export type { When };

export const linkYear = (l: LineageLink): Year => yearOf(l.date);

export function inUseAt(c: Currency, when: When): boolean {
	if (when === 'now') return c.validTo === undefined;
	return (c.validFrom ?? -Infinity) <= when && when <= (c.validTo ?? Infinity);
}

/** Redenomination step converting an amount in `link.from` into `link.to`, or back. */
export function redenominate(link: LineageLink, direction: 'forward' | 'back'): Step {
	return direction === 'forward'
		? {
				operation: 'redenominate',
				from: link.from,
				to: link.to,
				rate: 1 / link.ratio,
				link,
				tier: link.tier
			}
		: {
				operation: 'redenominate',
				from: link.to,
				to: link.from,
				rate: link.ratio,
				link,
				tier: link.tier
			};
}

/** Invert unit steps (amount in B → amount in A), e.g. to express a result in a legacy unit. */
export function invertSteps(steps: Step[]): Step[] {
	return steps
		.slice()
		.reverse()
		.map((s) =>
			s.operation === 'redenominate' ? { ...s, from: s.to, to: s.from, rate: 1 / s.rate } : s
		);
}

export class Lineage {
	readonly #succ = new Map<CurrencyId, LineageLink[]>();
	readonly #pred = new Map<CurrencyId, LineageLink[]>();

	constructor(
		readonly links: readonly LineageLink[],
		readonly currency: (id: CurrencyId) => Currency | undefined
	) {
		// Informational links are for reading, not converting (LineageLink.informational).
		for (const l of links) {
			if (l.informational) continue;
			this.#succ.set(l.from, [...(this.#succ.get(l.from) ?? []), l]);
			this.#pred.set(l.to, [...(this.#pred.get(l.to) ?? []), l]);
		}
	}

	successors(id: CurrencyId): readonly LineageLink[] {
		return this.#succ.get(id) ?? [];
	}

	predecessors(id: CurrencyId): readonly LineageLink[] {
		return this.#pred.get(id) ?? [];
	}

	/**
	 * The link to follow from `id` in a direction. Several candidates (EUR's predecessors, or
	 * Czechoslovakia's successors) are disambiguated by `prefer` (the other side's own lineage,
	 * D9), then by the `primary` flag. Returns undefined when the choice is ambiguous.
	 */
	next(id: CurrencyId, direction: 'forward' | 'back', prefer?: ReadonlySet<CurrencyId>) {
		const links = direction === 'forward' ? this.successors(id) : this.predecessors(id);
		const end = (l: LineageLink) => (direction === 'forward' ? l.to : l.from);
		if (links.length <= 1) return links[0];
		if (prefer) {
			// Only decisive when exactly one candidate leads into the preferred lineage (EUR's own
			// family contains every euro predecessor, which settles nothing).
			const hits = links.filter((l) => this.#reaches(end(l), prefer, direction));
			if (hits.length === 1) return hits[0];
		}
		return links.find((l) => l.primary);
	}

	/**
	 * Fixed-ratio path between two currencies that share a descendant they had both turned into
	 * by `year` (DEM and FRF via EUR from 1999), so legacy units convert exactly rather than
	 * through rounded market tables.
	 */
	fixedPath(a: CurrencyId, b: CurrencyId, year: Year | 'now'): Step[] | undefined {
		const chain = (id: CurrencyId) => {
			const out: { id: CurrencyId; steps: Step[] }[] = [{ id, steps: [] }];
			for (let cur = id, steps: Step[] = []; ;) {
				const link = this.next(cur, 'forward');
				if (!link || (year !== 'now' && linkYear(link) > year)) return out;
				// Only a currency that ended is a fixed denomination of its successor; the EC
				// dollar and the Guyanese dollar it became floated apart afterwards.
				if (this.currency(cur)?.validTo === undefined) return out;
				steps = [...steps, redenominate(link, 'forward')];
				cur = link.to;
				if (out.some((x) => x.id === cur)) return out;
				out.push({ id: cur, steps });
			}
		};
		const fromA = chain(a);
		for (const { id, steps } of chain(b)) {
			const meet = fromA.find((x) => x.id === id);
			if (meet) return [...meet.steps, ...invertSteps(steps)];
		}
		return undefined;
	}

	/** Whether walking from `id` in `direction` meets any currency in `targets`. */
	#reaches(id: CurrencyId, targets: ReadonlySet<CurrencyId>, direction: 'forward' | 'back') {
		const seen = new Set<CurrencyId>();
		const stack = [id];
		while (stack.length) {
			const cur = stack.pop()!;
			if (targets.has(cur)) return true;
			if (seen.has(cur)) continue;
			seen.add(cur);
			const links = direction === 'forward' ? this.successors(cur) : this.predecessors(cur);
			for (const l of links) stack.push(direction === 'forward' ? l.to : l.from);
		}
		return false;
	}

	/** The currencies `id` descends from or turns into (including itself). */
	family(id: CurrencyId): Set<CurrencyId> {
		const out = new Set<CurrencyId>([id]);
		for (const direction of ['forward', 'back'] as const) {
			const stack = [id];
			while (stack.length) {
				const cur = stack.pop()!;
				const links = direction === 'forward' ? this.successors(cur) : this.predecessors(cur);
				for (const l of links) {
					const n = direction === 'forward' ? l.to : l.from;
					if (!out.has(n)) {
						out.add(n);
						stack.push(n);
					}
				}
			}
		}
		return out;
	}

	/**
	 * Resolve `id` to the currency in use at `when`, following the lineage (F6). The steps
	 * convert an amount in `id` into the result, at the fixed ratios.
	 */
	resolve(
		id: CurrencyId,
		when: When,
		prefer?: ReadonlySet<CurrencyId>
	): { ok: true; id: CurrencyId; steps: Step[] } | { ok: false; id: CurrencyId } {
		const steps: Step[] = [];
		let cur = id;
		const seen = new Set<CurrencyId>();
		for (;;) {
			const c = this.currency(cur);
			if (!c) return { ok: false, id: cur };
			if (inUseAt(c, when)) return { ok: true, id: cur, steps };
			if (seen.has(cur)) return { ok: false, id };
			seen.add(cur);
			const direction =
				when === 'now' || (c.validTo !== undefined && when > c.validTo) ? 'forward' : 'back';
			const link = this.next(cur, direction, prefer);
			if (!link) return { ok: false, id };
			steps.push(redenominate(link, direction));
			cur = direction === 'forward' ? link.to : link.from;
		}
	}
}
