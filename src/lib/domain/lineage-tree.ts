/**
 * The lineage of every currency on one timeline, for the lineage screen: the changeovers in date
 * order, and a lane for each currency from its first changeover to its last, so that splits and
 * merges can be drawn as lines that part and join. Also the families (currencies joined by any
 * chain of links), which a search shows whole.
 */
import type { CurrencyId, LineageLink, Year } from './types.js';
import { yearOf } from './period.js';

/** Changeovers on one date that share a predecessor (a split) or a successor (a merge). */
export interface LineageEvent {
	date: string;
	year: Year;
	links: LineageLink[];
	/** Predecessors and successors, each once, in the order of the links. */
	from: CurrencyId[];
	to: CurrencyId[];
	kind: 'merge' | 'split' | 'change';
}

/**
 * A point in a row: where its predecessors meet it (`from`, above), or where its successors
 * leave it (`to`, below).
 */
export interface RowPoint {
	row: number;
	at: 'from' | 'to';
}

/** A currency in one changeover: a dot on its lane. */
export interface LineageDot extends RowPoint {
	currency: CurrencyId;
	lane: number;
	/** Its first or last changeover here: drawn hollow. */
	first: boolean;
	last: boolean;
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
}

export interface LineageRow {
	event: LineageEvent;
	/** One branch per link, from the predecessor's lane to the successor's. */
	branches: { link: LineageLink; from: number; to: number }[];
	dots: LineageDot[];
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
		kind:
			from.length > 1 && to.length === 1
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

/** Changeovers from links: those on a date that share a predecessor or a successor are one. */
const eventsOf = (links: readonly LineageLink[]) =>
	ordered(groups(links, (l) => [`${l.date} from ${l.from}`, `${l.date} to ${l.to}`]).map(eventOf));

/**
 * Every changeover on one timeline, oldest first. A currency keeps one lane from its first
 * changeover to its last; one that takes over from a predecessor ending there takes its lane, so
 * a line of descent runs straight on. New lanes are taken as near the changeover's others as
 * there is room, so a family stays together.
 */
export function lineageTimeline(links: readonly LineageLink[]): LineageTimeline {
	const events = eventsOf(links);
	const rowsOf = new Map<CurrencyId, number[]>();
	events.forEach((e, r) => {
		for (const c of [...e.from, ...e.to]) rowsOf.set(c, [...(rowsOf.get(c) ?? []), r]);
	});
	const firstRow = (c: CurrencyId) => rowsOf.get(c)![0]!;
	const lastRow = (c: CurrencyId) => rowsOf.get(c)!.at(-1)!;

	const laneOf = new Map<CurrencyId, number>();
	/** Who holds each lane between rows; undefined while free. */
	const holders: (CurrencyId | undefined)[] = [];
	const open = new Map<CurrencyId, LineageSegment>();
	const segments: LineageSegment[] = [];
	const rows: LineageRow[] = [];
	let width = 0;

	events.forEach((e, r) => {
		const used = new Set<number>();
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
		const take = (c: CurrencyId, lane: number, at: 'from' | 'to') => {
			laneOf.set(c, lane);
			used.add(lane);
			hub ??= lane;
			if (lastRow(c) > r) holders[lane] = c;
			const seg: LineageSegment = {
				currency: c,
				lane,
				start: { row: r, at },
				end: { row: r, at },
				before: at === 'from',
				after: false
			};
			open.set(c, seg);
			segments.push(seg);
		};

		for (const c of e.from) {
			if (laneOf.has(c)) used.add(laneOf.get(c)!);
			else take(c, nearest(), 'from');
		}
		for (const c of e.to) if (laneOf.has(c)) used.add(laneOf.get(c)!);
		// A successor new here takes the lane of a predecessor that ends here, the main line first.
		const main = (l: LineageLink) => (l.primary || l.primarySuccessor ? 0 : 1);
		const handed = new Set<CurrencyId>();
		for (const l of e.links.slice().sort((a, b) => main(a) - main(b))) {
			if (laneOf.has(l.to) || handed.has(l.from) || lastRow(l.from) !== r) continue;
			handed.add(l.from);
			take(l.to, laneOf.get(l.from)!, 'to');
		}
		for (const c of e.to) if (!laneOf.has(c)) take(c, nearest(), 'to');

		const at = (c: CurrencyId) => (e.from.includes(c) ? 'from' : 'to');
		const dots: LineageDot[] = unique([...e.from, ...e.to]).map((c) => ({
			currency: c,
			lane: laneOf.get(c)!,
			row: r,
			at: at(c),
			first: firstRow(c) === r,
			last: lastRow(c) === r
		}));
		for (const d of dots) {
			const seg = open.get(d.currency)!;
			seg.end = { row: r, at: d.at };
			if (d.last) {
				seg.after = d.at === 'to';
				open.delete(d.currency);
				if (holders[d.lane] === d.currency) holders[d.lane] = undefined;
			}
			width = Math.max(width, d.lane + 1);
		}
		rows.push({
			event: e,
			branches: e.links.map((link) => ({
				link,
				from: laneOf.get(link.from)!,
				to: laneOf.get(link.to)!
			})),
			dots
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
