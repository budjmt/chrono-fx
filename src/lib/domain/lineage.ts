/**
 * Currency lineage graph (docs/spec.md §4.2, F6): which currency was in use when, and the fixed
 * ratios between predecessors and successors.
 */
import { monthNumber, yearOf, type When } from './period.js';
import type { Currency, CurrencyId, LineageLink, Step, Year } from './types.js';

export type { When };

/** Years by date: conversions ask for the same few hundred links' over and over. */
const years = new Map<string, Year>();
export function linkYear(l: LineageLink): Year {
	let y = years.get(l.date);
	if (y === undefined) years.set(l.date, (y = yearOf(l.date)));
	return y;
}

/**
 * The first month (as a `monthNumber`) that belongs to the currency a link leads to: the month of
 * the changeover, or the one after for a changeover in its second half. Undefined when the link
 * gives only a year. Years follow the same rule one level up.
 */
export function linkMonth(l: LineageLink): number | undefined {
	const m = /^([+-]?\d{4,6})-(\d{2})(?:-(\d{2}))?$/.exec(l.date);
	if (!m) return undefined;
	return monthNumber(Number(m[1]), Number(m[2])) + (Number(m[3] ?? 1) > 15 ? 1 : 0);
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
	/** First and last month in use (as `monthNumber`s), where a dated changeover gives them. */
	readonly #first = new Map<CurrencyId, number>();
	readonly #last = new Map<CurrencyId, number>();
	/** Families already worked out: the links don't change. */
	readonly #families = new Map<CurrencyId, ReadonlySet<CurrencyId>>();

	constructor(
		readonly links: readonly LineageLink[],
		readonly currency: (id: CurrencyId) => Currency | undefined
	) {
		for (const l of links) this.#meetAt(l);
		// Informational links are for reading, not converting (LineageLink.informational).
		for (const l of links) {
			if (l.informational) continue;
			this.#succ.set(l.from, [...(this.#succ.get(l.from) ?? []), l]);
			this.#pred.set(l.to, [...(this.#pred.get(l.to) ?? []), l]);
		}
	}

	/**
	 * Take the month two currencies met from their changeover, where it happened at about the
	 * years the catalog gives (not the mark, which stayed in use beside the euro until 2002).
	 */
	#meetAt(l: LineageLink): void {
		const at = linkMonth(l);
		if (at === undefined) return;
		const meets = (y: Year | undefined) => y !== undefined && Math.abs(y - linkYear(l)) <= 1;
		// Not where it stayed in use after the link: the Continental bills after the new emission of 1780.
		if (!l.leftEarly && meets(this.currency(l.from)?.validTo)) this.#last.set(l.from, at - 1);
		// Of several predecessors, the first to end: its users needed the new currency then.
		if (meets(this.currency(l.to)?.validFrom))
			this.#first.set(l.to, Math.min(this.#first.get(l.to) ?? at, at));
	}

	/** Whether `when` falls before (-1), during (0) or after (1) a currency's use. */
	place(id: CurrencyId, when: When): -1 | 0 | 1 {
		const c = this.currency(id);
		if (!c) return 0;
		if (when === 'now') return c.validTo === undefined ? 0 : 1;
		if (when.month) {
			const m = monthNumber(when.year, when.month);
			const { validFrom, validTo } = c;
			if (m < (this.#first.get(id) ?? (validFrom ? monthNumber(validFrom, 1) : -Infinity)))
				return -1;
			return m > (this.#last.get(id) ?? (validTo ? monthNumber(validTo, 12) : Infinity)) ? 1 : 0;
		}
		if ((c.validFrom ?? -Infinity) > when.year) return -1;
		return when.year > (c.validTo ?? Infinity) ? 1 : 0;
	}

	inUse(id: CurrencyId, when: When): boolean {
		return this.place(id, when) === 0;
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
	 * D9), then by the `primarySuccessor` flag going forward, the `primary` flag going back. Returns
	 * undefined when the choice is ambiguous. Going forward, a link that carries prices only
	 * (LineageLink.pricesForward) is a candidate only for a walk through prices (`prices`): a
	 * Spanish dollar of 1850 is not a US dollar, though one of 1779 reaches US prices.
	 */
	next(
		id: CurrencyId,
		direction: 'forward' | 'back',
		prefer?: ReadonlySet<CurrencyId>,
		prices = false
	) {
		const links =
			direction === 'forward'
				? this.successors(id).filter((l) => prices || !l.pricesForward)
				: this.predecessors(id);
		const end = (l: LineageLink) => (direction === 'forward' ? l.to : l.from);
		if (links.length <= 1) return links[0];
		if (prefer) {
			// Only decisive when exactly one candidate leads into the preferred lineage (EUR's own
			// family contains every euro predecessor, which settles nothing).
			const hits = links.filter((l) => this.#reaches(end(l), prefer, direction));
			if (hits.length === 1) return hits[0];
		}
		return links.find((l) => (direction === 'forward' ? l.primarySuccessor : l.primary));
	}

	/**
	 * Fixed-ratio path between two currencies that share a descendant they had both turned into
	 * by `when` (DEM and FRF via EUR from 1999), so legacy units convert exactly rather than
	 * through rounded market tables.
	 */
	fixedPath(a: CurrencyId, b: CurrencyId, when: When): Step[] | undefined {
		const later = (l: LineageLink) => {
			if (when === 'now') return false;
			const at = when.month ? linkMonth(l) : undefined;
			return at === undefined ? linkYear(l) > when.year : at > monthNumber(when.year, when.month!);
		};
		const chain = (id: CurrencyId) => {
			const out: { id: CurrencyId; steps: Step[] }[] = [{ id, steps: [] }];
			for (let cur = id, steps: Step[] = []; ;) {
				const link = this.next(cur, 'forward');
				if (!link || later(link)) return out;
				if (link.leftEarly && this.inUse(cur, when)) return out;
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
			if (!meet) continue;
			const lastDay = (s: Step) => s.operation === 'redenominate' && !!s.link.lastDayOnly;
			// Two that met only in what replaced both, one of them at its last day's rate.
			if (meet.steps.length && steps.length && [...meet.steps, ...steps].some(lastDay))
				return undefined;
			return [...meet.steps, ...invertSteps(steps)];
		}
		return undefined;
	}

	/**
	 * The unit steps by which money of `old` passed into `id`'s line between two years, where its
	 * country left `old` while others kept it (LineageLink.leftEarly). Undefined where it didn't.
	 */
	passedOn(
		old: CurrencyId,
		id: CurrencyId,
		from: Year,
		to: When
	): { id: CurrencyId; steps: Step[] } | undefined {
		const at = this.resolve(id, to);
		if (!at.ok) return undefined;
		const links: LineageLink[] = [];
		for (let cur = at.id; cur !== old;) {
			const link = this.next(cur, 'back');
			if (!link || links.includes(link)) return undefined;
			links.unshift(link);
			cur = link.from;
		}
		const left = links[0];
		if (!left?.leftEarly || linkYear(left) < from) return undefined;
		return { id: at.id, steps: links.map((l) => redenominate(l, 'forward')) };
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
	family(id: CurrencyId): ReadonlySet<CurrencyId> {
		const known = this.#families.get(id);
		if (known) return known;
		const out = new Set<CurrencyId>([id]);
		for (const direction of ['forward', 'back'] as const) {
			const stack = [id];
			while (stack.length) {
				const cur = stack.pop()!;
				const links = direction === 'forward' ? this.successors(cur) : this.predecessors(cur);
				for (const l of links) {
					// The two dollars share prices, not a family (D9 would send the Spanish dollar's
					// heirs into the US dollar).
					if (l.pricesForward) continue;
					const n = direction === 'forward' ? l.to : l.from;
					if (!out.has(n)) {
						out.add(n);
						stack.push(n);
					}
				}
			}
		}
		this.#families.set(id, out);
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
			const place = this.place(cur, when);
			if (place === 0) return { ok: true, id: cur, steps };
			if (seen.has(cur)) return { ok: false, id };
			seen.add(cur);
			const direction = place > 0 ? 'forward' : 'back';
			const link = this.next(cur, direction, prefer);
			if (!link) return { ok: false, id };
			steps.push(redenominate(link, direction));
			cur = direction === 'forward' ? link.to : link.from;
		}
	}
}
