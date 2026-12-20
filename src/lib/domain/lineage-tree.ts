/**
 * The lineage of every currency on one timeline, for the lineage screen: the changeovers in date
 * order, and a lane for each currency from its first changeover to its last, so that splits and
 * merges can be drawn as lines that part and join, with a point where each line starts and ends.
 * Also the families (currencies joined by any chain of links), which a search shows whole.
 */
import type { CurrencyId, LineageLink, Year } from './types.js';
import { yearOf } from './period.js';

/**
 * Changeovers on one date that share a predecessor (a split) or a successor (a merge); or, with
 * no links, a currency coming into use (`start`) or going out of use (`end`) with none.
 */
export interface LineageEvent {
	date: string;
	year: Year;
	links: LineageLink[];
	/** Predecessors and successors, each once, in the order of the links. */
	from: CurrencyId[];
	to: CurrencyId[];
	/** `beside`: units in use together, none replacing another (LineageLink.alongside). */
	kind: 'merge' | 'split' | 'change' | 'beside' | 'start' | 'end';
	/** A start that is only where the currency's data begins: it was in use before. */
	fromData?: true;
	/** Where a commodity's figures begin (`LineageSpan.commodity`). */
	commodity?: true;
}

/** When a currency was in use, as the catalog gives it. */
export interface LineageSpan {
	id: CurrencyId;
	validFrom?: Year;
	/** Undefined while it is still in use. */
	validTo?: Year;
	/** `validFrom` is where its data begins, not when it came into use. */
	validFromIsDataStart?: boolean;
	/**
	 * A commodity (gold, wheat, a day's work), with no lineage: `validFrom` is where its figures
	 * begin, and its line starts there with a lead-in.
	 */
	commodity?: boolean;
}

/**
 * A point in a row: where its predecessors meet it (`from`, above), or where its successors
 * leave it (`to`, below).
 */
export interface RowPoint {
	row: number;
	at: 'from' | 'to';
}

/**
 * A currency's point in one changeover. `handover` is where one currency's line ends and its
 * successor's starts in the same lane: one point, the successor's, with the predecessor as
 * `previous`. `only` is a currency seen in this changeover alone; `through` one that goes on
 * after it, as a split's predecessor or a merge's successor.
 */
export interface LineagePoint extends RowPoint {
	currency: CurrencyId;
	lane: number;
	role: 'start' | 'end' | 'only' | 'handover' | 'through';
	previous?: CurrencyId;
}

/** A currency's line, from its first changeover to its last, in one lane. */
export interface LineageSegment {
	currency: CurrencyId;
	lane: number;
	start: RowPoint;
	end: RowPoint;
	/** It was in use before its first changeover here (first seen as a predecessor). */
	before: boolean;
	/** It went on after its last (last seen as a successor). */
	after: boolean;
	/** It goes on to the present: no end in its span. Its line runs to the foot of the timeline. */
	present: boolean;
}

export interface LineageRow {
	event: LineageEvent;
	/**
	 * A branch per link, from the predecessor's lane to the successor's; none for a handover, which
	 * runs on in its lane.
	 */
	branches: { link: LineageLink; from: number; to: number }[];
	points: LineagePoint[];
	/**
	 * Rows on one date that share no currency are one group, drawn level: the same index for each.
	 * Their points never share a lane.
	 */
	group: number;
}

export interface LineageTimeline {
	rows: LineageRow[];
	segments: LineageSegment[];
	/** Lanes the widest row needs. */
	width: number;
}

export interface LineageFamily {
	/** Stable key: its first currency by id. */
	id: CurrencyId;
	currencies: CurrencyId[];
	links: LineageLink[];
}

/** A date as a number that sorts as the date does; a missing month or day counts as before any. */
function dateKey(date: string): number {
	const m = /^([+-]?\d{4,6})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(date);
	if (!m) return yearOf(date) * 10_000;
	return Number(m[1]) * 10_000 + Number(m[2] ?? 0) * 100 + Number(m[3] ?? 0);
}

const unique = <T>(xs: T[]): T[] => [...new Set(xs)];

/** Groups items by a union-find over the pairs `join` gives. */
function groups<T>(items: readonly T[], keys: (item: T) => string[]): T[][] {
	const parent = new Map<string, string>();
	const find = (k: string): string => {
		let p = parent.get(k) ?? k;
		if (p !== k) {
			p = find(p);
			parent.set(k, p);
		}
		return p;
	};
	for (const item of items) {
		const [first, ...rest] = keys(item);
		for (const k of rest) {
			const a = find(first!);
			const b = find(k);
			if (a !== b) parent.set(b, a);
		}
	}
	const out = new Map<string, T[]>();
	for (const item of items) {
		const root = find(keys(item)[0]!);
		out.set(root, [...(out.get(root) ?? []), item]);
	}
	return [...out.values()];
}

function eventOf(links: LineageLink[]): LineageEvent {
	const from = unique(links.map((l) => l.from));
	const to = unique(links.map((l) => l.to));
	const date = links[0]!.date;
	return {
		date,
		year: yearOf(date),
		links,
		from,
		to,
		kind: links[0]!.alongside
			? 'beside'
			: from.length > 1 && to.length === 1
				? 'merge'
				: from.length === 1 && to.length > 1
					? 'split'
					: 'change'
	};
}

/**
 * Events in date order. Within a year, one that creates a currency comes before one that replaces
 * it, whatever their dates say: a date given only as the year sorts first, but the Soviet rouble
 * of 1992 was split up after it became the Russian one on 1 January.
 */
function ordered(events: LineageEvent[]): LineageEvent[] {
	const sorted = events.slice().sort((a, b) => dateKey(a.date) - dateKey(b.date));
	const out: LineageEvent[] = [];
	for (let i = 0; i < sorted.length;) {
		let j = i;
		while (j < sorted.length && sorted[j]!.year === sorted[i]!.year) j++;
		const year = sorted.slice(i, j);
		while (year.length) {
			const ready = year.findIndex(
				(e) => !year.some((o) => o !== e && o.to.some((t) => e.from.includes(t)))
			);
			out.push(...year.splice(Math.max(ready, 0), 1));
		}
		i = j;
	}
	return out;
}

/**
 * Changeovers from links: those on a date that share a predecessor or a successor are one. Links
 * between units used side by side are kept apart from those where one replaced the other.
 */
const changeovers = (links: readonly LineageLink[]) =>
	groups(links, (l) => {
		const on = `${l.date}${l.alongside ? ' beside' : ''}`;
		return [`${on} from ${l.from}`, `${on} to ${l.to}`];
	}).map(eventOf);
const eventsOf = (links: readonly LineageLink[]) => ordered(changeovers(links));

/**
 * Years a currency may stay in use after a changeover that replaced it and still be taken to end
 * there: old notes and coins were often exchanged for some years (the mark until 2002).
 */
const GRACE = 3;

/**
 * Currencies that went on after their last changeover as a predecessor, which replaced them in
 * only some places: still in use (the pound after the rupee replaced it in Ceylon), or until a
 * year well after.
 */
function goingOn(links: readonly LineageLink[], spans: readonly LineageSpan[]): Set<CurrencyId> {
	const latest = (pick: (l: LineageLink) => CurrencyId) => {
		const out = new Map<CurrencyId, Year>();
		for (const l of links)
			out.set(pick(l), Math.max(out.get(pick(l)) ?? -Infinity, yearOf(l.date)));
		return out;
	};
	const asFrom = latest((l) => l.from);
	const asTo = latest((l) => l.to);
	const out = new Set<CurrencyId>();
	for (const s of spans) {
		const year = asFrom.get(s.id);
		// Last seen as a predecessor: in a year it was both, it was created before it was replaced.
		if (year === undefined || (asTo.get(s.id) ?? -Infinity) > year) continue;
		if (s.validFrom === undefined) continue;
		if (s.validTo === undefined || s.validTo > year + GRACE) out.add(s.id);
	}
	return out;
}

const yearDate = (y: Year) => `${y < 0 ? '-' : ''}${String(Math.abs(y)).padStart(4, '0')}`;

/**
 * Where a currency comes into use and goes out of use, from the years the catalog gives, where no
 * changeover shows it: a start, unless a changeover created it (it came into use then, or within a
 * few years before); an end, if no successor replaced it or it went on well after the last one.
 * Not where the years contradict its changeovers.
 */
function spanEvents(links: readonly LineageLink[], spans: readonly LineageSpan[]): LineageEvent[] {
	const years = new Map<CurrencyId, Year[]>();
	for (const l of links)
		for (const c of [l.from, l.to]) years.set(c, [...(years.get(c) ?? []), yearOf(l.date)]);
	const predecessors = new Set(links.map((l) => l.from));
	const going = goingOn(links, spans);
	const out: LineageEvent[] = [];
	const lone = (id: CurrencyId, date: string, kind: 'start' | 'end'): LineageEvent => ({
		date,
		year: yearOf(date),
		links: [],
		from: kind === 'end' ? [id] : [],
		to: kind === 'start' ? [id] : [],
		kind
	});
	for (const s of spans) {
		const seen = years.get(s.id) ?? [];
		// Not where a changeover created it: a successor that comes into use there, or within a
		// few years of its own year, starts there.
		const first = Math.min(...seen);
		const created = links.some((l) => l.to === s.id && yearOf(l.date) === first);
		const starts =
			!seen.length || (s.validFrom! <= first && !(created && s.validFrom! >= first - GRACE));
		if (s.validFrom !== undefined && starts)
			out.push({
				...lone(s.id, yearDate(s.validFrom), 'start'),
				...(s.validFromIsDataStart || s.commodity ? { fromData: true as const } : {}),
				...(s.commodity ? { commodity: true as const } : {})
			});
		const ends = !predecessors.has(s.id) || going.has(s.id);
		if (s.validTo !== undefined && ends && seen.every((y) => y <= s.validTo!))
			out.push(lone(s.id, yearDate(s.validTo), 'end'));
	}
	return out;
}

/**
 * Every changeover on one timeline, oldest first. A currency keeps one lane from its first
 * changeover to its last; one that takes over from a predecessor ending there takes its lane, so
 * a line of descent runs straight on. New lanes are taken as near the changeover's others as
 * there is room, so a family stays together.
 *
 * In a row the predecessors are above the successors. A handover is at the predecessors' level,
 * unless other currencies merge into the successor there: then it is at the successors', where
 * their branches join it.
 */
export function lineageTimeline(
	links: readonly LineageLink[],
	spans: readonly LineageSpan[] = []
): LineageTimeline {
	const events = ordered([...changeovers(links), ...spanEvents(links, spans)]);
	const spanOf = new Map(spans.map((s) => [s.id, s]));
	/** Still in use, by its span: a currency with no span may have ended. */
	const inUse = (c: CurrencyId) => spanOf.has(c) && spanOf.get(c)!.validTo === undefined;
	const rowsOf = new Map<CurrencyId, number[]>();
	events.forEach((e, r) => {
		for (const c of [...e.from, ...e.to]) rowsOf.set(c, [...(rowsOf.get(c) ?? []), r]);
	});
	const firstRow = (c: CurrencyId) => rowsOf.get(c)![0]!;
	const lastRow = (c: CurrencyId) => rowsOf.get(c)!.at(-1)!;
	/** Still in use after its last changeover here, as a predecessor that didn't end there. */
	const going = goingOn(links, spans);

	const laneOf = new Map<CurrencyId, number>();
	/** Who holds each lane between rows; undefined while free. */
	const holders: (CurrencyId | undefined)[] = [];
	const open = new Map<CurrencyId, LineageSegment>();
	const segments: LineageSegment[] = [];
	const rows: LineageRow[] = [];
	let width = 0;

	/** Lanes a group has used, and those its currencies leave, kept until the group ends. */
	let groupUsed = new Set<number>();
	let leaving: { lane: number; c: CurrencyId }[] = [];
	let group = -1;
	let groupCurrencies = new Set<CurrencyId>();
	events.forEach((e, r) => {
		const mine = [...e.from, ...e.to];
		const joins =
			r > 0 && e.date === events[r - 1]!.date && !mine.some((c) => groupCurrencies.has(c));
		if (!joins) {
			for (const { lane, c } of leaving) if (holders[lane] === c) holders[lane] = undefined;
			leaving = [];
			groupUsed = new Set();
			groupCurrencies = new Set();
			group++;
		}
		for (const c of mine) groupCurrencies.add(c);
		const used = groupUsed;
		const free = (lane: number) => holders[lane] === undefined && !used.has(lane);
		let hub = [...e.to, ...e.from].map((c) => laneOf.get(c)).find((l) => l !== undefined);
		/** The free lane nearest the changeover's others. */
		const nearest = () => {
			const around = hub ?? 0;
			for (let d = 0; ; d++) {
				if (around - d >= 0 && free(around - d)) return around - d;
				if (free(around + d)) return around + d;
			}
		};
		const take = (c: CurrencyId, lane: number, at: 'from' | 'to', before: boolean) => {
			laneOf.set(c, lane);
			used.add(lane);
			hub ??= lane;
			if (lastRow(c) > r || inUse(c)) holders[lane] = c;
			const seg: LineageSegment = {
				currency: c,
				lane,
				start: { row: r, at },
				end: { row: r, at },
				before,
				after: false,
				present: false
			};
			open.set(c, seg);
			segments.push(seg);
		};

		for (const c of e.from) {
			if (laneOf.has(c)) used.add(laneOf.get(c)!);
			else take(c, nearest(), 'from', true);
		}
		for (const c of e.to) if (laneOf.has(c)) used.add(laneOf.get(c)!);
		// A successor new here takes the lane of a predecessor that ends here, the main line first.
		// In a merge, only its primary predecessor's: none of the others is its line of descent.
		const main = (l: LineageLink) => (l.primary || l.primarySuccessor ? 0 : 1);
		/** Successor → its predecessor in the lane, and where they meet. */
		const handovers = new Map<CurrencyId, { previous: CurrencyId; at: 'from' | 'to' }>();
		const handedOn = new Map<CurrencyId, 'from' | 'to'>();
		for (const l of e.links.slice().sort((a, b) => main(a) - main(b))) {
			if (laneOf.has(l.to) || handedOn.has(l.from) || lastRow(l.from) !== r || going.has(l.from))
				continue;
			const merged = e.links.some((o) => o.to === l.to && o.from !== l.from);
			if (merged && !l.primary) continue;
			const at = merged ? 'to' : 'from';
			handovers.set(l.to, { previous: l.from, at });
			handedOn.set(l.from, at);
			take(l.to, laneOf.get(l.from)!, at, false);
		}
		// A currency coming into use on its own: level with the date, as there are no branches.
		const at = e.kind === 'start' ? 'from' : 'to';
		// One whose data only begins here was in use before: a dashed lead-in, not a start.
		for (const c of e.to) if (!laneOf.has(c)) take(c, nearest(), at, !!e.fromData);

		const points: LineagePoint[] = [];
		for (const c of unique([...e.from, ...e.to])) {
			const lane = laneOf.get(c)!;
			const h = handovers.get(c);
			const at =
				handedOn.get(c) ?? h?.at ?? (e.from.includes(c) || e.kind === 'start' ? 'from' : 'to');
			const first = firstRow(c) === r;
			const last = lastRow(c) === r;
			const seg = open.get(c)!;
			seg.end = { row: r, at };
			if (last) {
				// Still in use: not where it goes out of use, which a later year may show.
				seg.after = e.kind !== 'end' && (!e.from.includes(c) || going.has(c));
				open.delete(c);
				// A line that runs on to the present keeps its lane to the foot of the timeline.
				seg.present = seg.after && inUse(c);
				if (!seg.present) leaving.push({ lane, c });
			}
			width = Math.max(width, lane + 1);
			// A predecessor that hands on its lane is shown by its successor's point.
			if (handedOn.has(c)) continue;
			const role = h
				? 'handover'
				: e.fromData
					? 'through'
					: first && last
						? 'only'
						: first
							? 'start'
							: last
								? 'end'
								: 'through';
			points.push({ currency: c, lane, row: r, at, role, previous: h?.previous });
		}
		rows.push({
			event: e,
			branches: e.links
				.filter((l) => handovers.get(l.to)?.previous !== l.from)
				.map((link) => ({ link, from: laneOf.get(link.from)!, to: laneOf.get(link.to)! })),
			points,
			group
		});
	});
	return { rows, segments, width };
}

/** Every family, in the order of its first changeover. */
export function lineageFamilies(links: readonly LineageLink[]): LineageFamily[] {
	return groups(links, (l) => [l.from, l.to])
		.map((family) => {
			const events = eventsOf(family);
			const currencies = unique(events.flatMap((e) => [...e.from, ...e.to]));
			return {
				id: currencies.slice().sort()[0]!,
				currencies,
				links: events.flatMap((e) => e.links),
				first: dateKey(events[0]!.date)
			};
		})
		.sort((a, b) => a.first - b.first || a.id.localeCompare(b.id))
		.map(({ id, currencies, links }) => ({ id, currencies, links }));
}
