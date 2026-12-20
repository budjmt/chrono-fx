<script lang="ts">
	import { flushSync, onMount, tick } from 'svelte';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import CurrencyCard from '#lib/components/CurrencyBrowser/CurrencyCard.svelte';
	import { colourOf } from '#lib/domain/currency-colour.js';
	import { displayCode, listName, normalize, type CurrencyIndex } from '#lib/data/catalog.js';
	import {
		lineageFamilies,
		lineageTimeline,
		type LineageEvent,
		type LineagePoint,
		type LineageRow,
		type LineageSegment,
		type LineageSpan,
		type RowPoint
	} from '#lib/domain/lineage-tree.js';
	import { formatDate, formatYear } from '#lib/domain/period.js';
	import { TIER_INFO } from '#lib/domain/reliability.js';
	import type { CurrencyEvent, CurrencyId, LineageLink, Summary } from '#lib/domain/types.js';
	import { territoryName } from '#lib/format/coverage.js';
	import { formatAmount } from '#lib/format/number.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import type { Preferences } from '#lib/stores/prefs.svelte.js';
	import { ratioText } from '#lib/format/ratio.js';

	/**
	 * Every currency's lineage on one timeline, oldest at the top, roughly to scale: a time axis on
	 * the left, with each event's date, broken where a long span is cut short. Each currency has a
	 * line in a colour of its own, from a point where it starts to one where it ends. A dashed end
	 * means it went on: into the present, or back before the year its data begins; a dotted one
	 * that what came after isn't known. Where one currency ends and its
	 * successor takes over its line, the point is the successor's colour; on a narrow screen it is
	 * cut in two, the old currency's half above the new one's. A split fans out in the colours of
	 * the new currencies; a merge gathers in the colour of the one they became.
	 *
	 * Beside each event's points, a box over the lines says what happened in codes: "CSK → CZK +
	 * SKK", the code alone where a currency comes into use, struck through where it goes out of use.
	 * Selecting a point or a box shows the event in full, with its ratios, rating and sources, and
	 * the cards of the point's currencies (both, at a handover). Hovering over a point names it.
	 */
	let {
		open = $bindable(false),
		index,
		links,
		events = [],
		error,
		locale,
		onretry,
		summary,
		summaryError,
		territoryNames,
		prefs,
		selected,
		side,
		onchoose,
		ondetails
	}: {
		open?: boolean;
		index: CurrencyIndex;
		/** The lineage, once the history has loaded. */
		links?: readonly LineageLink[];
		/** Pegs, devaluations and floats, marked on their currency's line. */
		events?: readonly CurrencyEvent[];
		error?: string;
		locale?: string;
		onretry: () => void;
		/** For the cards: coverage per currency. */
		summary?: Summary;
		summaryError?: string;
		territoryNames?: Record<string, string>;
		prefs: Preferences;
		selected: Record<Side, CurrencyId>;
		side: Side;
		onchoose: (side: Side, id: CurrencyId) => void;
		ondetails: (id: CurrencyId) => void;
	} = $props();

	/**
	 * The lineage's families, and a family of its own for each currency in no changeover; the
	 * commodities among them, which have no years, from where their figures begin.
	 */
	const families = $derived.by(() => {
		if (!links) return [];
		const linked = lineageFamilies(links);
		const seen = new Set(linked.flatMap((f) => f.currencies));
		const alone = index.all
			.filter((c) => !seen.has(c.id))
			.map((c) => ({ id: c.id, currencies: [c.id], links: [] }));
		return [...linked, ...alone];
	});
	let query = $state('');

	const nameOf = (id: CurrencyId) => {
		const c = index.get(id);
		return c ? listName(c) : id;
	};
	/** With its years where the catalog gives them: the Russian rouble of 1991 and of 1998. */
	const fullName = (id: CurrencyId) => index.get(id)?.name ?? id;
	/** What a family is searched by: its currencies' codes, names and other names. */
	const haystacks = $derived(
		new Map(
			families.map((f) => [
				f,
				normalize(
					f.currencies
						.flatMap((id) => {
							const c = index.get(id);
							return [displayCode(id), c?.name ?? '', ...(c?.aliases ?? [])];
						})
						.join('\n')
				)
			])
		)
	);
	/** The families a search matches, whole: a currency with all it came from and became. */
	const shown = $derived.by(() => {
		const q = normalize(query.trim());
		return q ? families.filter((f) => haystacks.get(f)!.includes(q)) : families;
	});
	/** One timeline of what is shown, laid out again for a search, which needs fewer lanes. */
	const timeline = $derived(
		lineageTimeline(
			shown.flatMap((f) => f.links),
			shown.flatMap((f) =>
				f.currencies.flatMap((id): LineageSpan[] => {
					const c = index.get(id);
					if (!c) return [];
					if (c.validFrom !== undefined || c.validTo !== undefined) return [c];
					// A commodity: from its first figures, once the summary gives them.
					const from = summary?.currencies[id]?.firstFigures;
					return from === undefined ? [] : [{ id, validFrom: from, commodity: true }];
				})
			)
		)
	);
	const currencyCount = $derived(families.reduce((n, f) => n + f.currencies.length, 0));

	// ── Geometry, in CSS pixels ────────────────────────────────────────────────
	let rem = $state(16);
	/** For the boxes' widths, which place them beside their points. */
	let measureText = $state<(text: string) => number>((t) => t.length * 8);
	onMount(() => {
		rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
		const ctx = document.createElement('canvas').getContext('2d');
		if (ctx) {
			ctx.font = `600 ${0.78 * rem}px ${getComputedStyle(document.body).fontFamily}`;
			measureText = (t) => ctx.measureText(t).width;
		}
	});
	let boxWidth = $state(0);
	const narrow = $derived(boxWidth > 0 && boxWidth < 36 * rem);
	/** The time axis: the dates, then its line. */
	const axisWidth = $derived((narrow ? 5.7 : 6) * rem);
	const axisX = $derived(axisWidth - 0.4 * rem);
	/** Room right of the last lane for the boxes beside its points. */
	const boxRoom = $derived((narrow ? 6 : 10) * rem);
	/** Room left of the first lane for its points, which are wider than a lane and grow. */
	const inset = $derived(0.7 * rem);
	/**
	 * A lane: as wide as there is room for, but never so narrow the lines run together; wider on a
	 * phone, for a finger.
	 */
	const lane = $derived(
		Math.min(
			18,
			Math.max(
				narrow ? 11 : 9,
				(boxWidth - axisWidth - inset - boxRoom) / Math.max(timeline.width, 1)
			)
		)
	);
	const lanesWidth = $derived(
		Math.max(boxWidth - axisWidth, inset + timeline.width * lane + boxRoom)
	);
	const x = (l: number) => inset + (l + 0.5) * lane;
	/** A point's size: no wider than a lane and a little, so that neighbours' points stay apart. */
	const dot = $derived(Math.min(0.8 * rem, lane + 2));
	/**
	 * How far past a point it can be clicked or tapped: never onto the next lane's point, which
	 * would then take a click aimed at this one.
	 */
	const reach = $derived(Math.max(0, Math.min(0.3 * rem, lane - dot)));
	/** From a row's top to its predecessors' points, level with its date and box. */
	const top = $derived(0.8 * rem);
	/** From the predecessors' points down to the successors': more for branches that go further. */
	const drops = $derived(
		timeline.rows.map((r) => {
			if (!r.branches.length && r.points.every((p) => p.at === 'from')) return 0;
			const reach = Math.max(0, ...r.branches.map((b) => Math.abs(b.to - b.from)));
			return reach ? Math.min(2.6 * rem, Math.max(1.1 * rem, reach * lane * 0.3)) : 1.1 * rem;
		})
	);
	/** How far a dashed lead-in or a dotted end runs. */
	const stub = $derived(0.8 * rem);

	/**
	 * Roughly to scale: a row starts 2 pixels a year after the one before, or straight after it
	 * where the years are too close for that. A span longer than `longest` is cut short, with a
	 * break in the axis that says how long it was.
	 */
	const perYear = 2;
	/** A date as a year with its fraction: a level's, or an event's between two levels. */
	const yearOf = (year: number, date: string) => {
		const m = /^\d{4}-(\d{2})-(\d{2})$/.exec(date);
		return m ? year + (Number(m[1]) - 1) / 12 + (Number(m[2]) - 1) / 365 : year;
	};
	const dateYear = (e: { year: number; date: string }) => yearOf(e.year, e.date);
	const longest = $derived(10 * rem);
	/** Rows on one date that share no currency, drawn level: one date, one box. */
	const groups = $derived.by(() => {
		const out: number[][] = [];
		timeline.rows.forEach((row, r) => (out[row.group] ??= []).push(r));
		return out;
	});
	/** A label's height, and the step between labels stacked at one date. */
	const labelStep = $derived(1.45 * rem);
	const layout = $derived.by(() => {
		const tops: number[] = [];
		const breaks: { y: number; years: number }[] = [];
		// A date with several events has room for their labels, stacked.
		const heights = groups.map(
			(g) => top + Math.max(...g.map((r) => drops[r] ?? 0)) + 0.8 * rem + (g.length - 1) * labelStep
		);
		// Room above the first date for a lead-in.
		let at = 2.5 * rem;
		groups.forEach((g, i) => {
			if (i) {
				const before = heights[i - 1]!;
				const years =
					timeline.rows[g[0]!]!.event.year - timeline.rows[groups[i - 1]![0]!]!.event.year;
				const want = years * perYear;
				const step = Math.max(before, Math.min(want, longest));
				if (want > longest && longest > before + rem)
					breaks.push({ y: at + before + (step - before) / 2, years });
				at += step;
			}
			for (const r of g) tops[r] = at;
		});
		// Past the last date, room for the events after it on lines still in use, to scale as far
		// as `longest` allows (the yuan's after 1955, when a search shows its family alone).
		const last = groups.length ? dateYear(timeline.rows[groups.at(-1)![0]!]!.event) : 0;
		const shownIds = new Set(timeline.segments.map((s) => s.currency));
		const latest = Math.max(
			last,
			...events
				.filter((e) => shownIds.has(e.currency))
				.map((e) => yearOf(Number(e.date.slice(0, 4)), e.date))
		);
		const after = {
			from: last,
			years: latest - last,
			span: Math.min((latest - last) * perYear, longest)
		};
		const height = groups.length
			? at + Math.max(heights.at(-1)!, after.span ? top + after.span + rem : 0) + stub
			: 0;
		return { tops, breaks, height, after };
	});
	/** A row's level, and so its group's: drops are the group's deepest, so branches stay apart. */
	const groupDrop = $derived(
		timeline.rows.map((row) => Math.max(...groups[row.group]!.map((r) => drops[r] ?? 0)))
	);
	const y = (p: RowPoint) =>
		(layout.tops[p.row] ?? 0) + top + (p.at === 'to' ? (groupDrop[p.row] ?? 0) : 0);

	/** Each currency's own colour, as on its card and badge: a line of descent's family of them. */
	const colour = (id: CurrencyId) => {
		const c = colourOf(index.get(id) ?? { id });
		return `oklch(calc(var(--badge-l) + ${c.shade}) calc(var(--badge-c) * ${c.chroma ?? 1}) ${c.hue})`;
	};
	/**
	 * Currencies whose line hands over to a successor's: their line stops short of the point, so
	 * that the change shows even where the two colours are alike.
	 */
	const handedOn = $derived(
		new Set(timeline.rows.flatMap((r) => r.points.flatMap((p) => p.previous ?? [])))
	);
	/**
	 * Those handed on by a link shown for reference only, not used to convert: their line's last
	 * stretch into the handover is dashed, as such a link's branch is; dotted, fainter still, where
	 * the successor is only the region's next currency, which no source names as the heir.
	 */
	const handedOnForDisplay = $derived(
		new Map(
			timeline.rows.flatMap((r) =>
				r.points.flatMap((p) => {
					const l = r.event.links.find((l) => l.from === p.previous && l.to === p.currency);
					return l?.informational ? [[l.from, l.regional ? 'dotted' : 'dashed'] as const] : [];
				})
			)
		)
	);
	/** How a link is drawn: solid, dashed for reference only, dotted for a regional successor. */
	const linkStyle = (l: LineageLink) =>
		l.regional ? 'dotted' : l.informational ? 'dashed' : undefined;
	/** The foot of the timeline, where lines still in use turn dashed. */
	const bottom = $derived(layout.height - stub);
	/** The dashed tail of a line still in use: long enough to read as dashes. */
	const tail = $derived(2.5 * rem);
	/**
	 * How far each dashed lead-in runs up: as far as the tail at the foot, but short of where an
	 * earlier line in its lane ends.
	 */
	const leadIns = $derived.by(() => {
		// A local index, rebuilt with the timeline: not state.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const ends = new Map<number, number[]>();
		for (const s of timeline.segments)
			if (!s.present)
				(ends.get(s.lane) ?? ends.set(s.lane, []).get(s.lane)!).push(
					y(s.end) + (s.after ? stub : 0)
				);
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const out = new Map<LineageSegment, number>();
		for (const s of timeline.segments) {
			if (!s.before) continue;
			const from = y(s.start);
			const above = Math.max(0, ...(ends.get(s.lane) ?? []).filter((e) => e < from));
			out.set(s, Math.max(stub, Math.min(tail, from - above - 0.5 * rem)));
		}
		return out;
	});
	const height = $derived(bottom + tail);

	/** The gap above a handover's point. */
	const breakGap = $derived(dot / 2 + 0.3 * rem);

	/**
	 * Arrows on a long line, beside each end, pointing to the other: for a line longer than
	 * `farther`, about half the timeline's height on a laptop, whose other end is likely out of view.
	 * By length on screen, not in years, as the axis is cut short in places and drawn out in others.
	 */
	const farther = $derived(30 * rem);
	/** Every point, by where it is: an arrow keeps clear of them. */
	const allPoints = $derived(
		timeline.rows.flatMap((row) => row.points.map((p) => ({ x: x(p.lane), y: y(p) })))
	);
	/**
	 * Where an arrow goes on its line: `at` from its end, or further along where another point is
	 * too close (two events a row apart in lanes side by side).
	 */
	function clearOf(
		lineX: number,
		start: number,
		step: number,
		limit: number,
		taken: readonly { x: number; y: number }[] = []
	) {
		const reach = dot / 2 + 0.55 * rem;
		/** An arrow's half-size, and a label's half-height, with a little room. */
		const half = 0.6 * rem;
		const label = 0.75 * rem + half;
		const blocked = (at: number) =>
			allPoints.some((q) => Math.abs(q.x - lineX) < reach && Math.abs(q.y - at) < reach) ||
			labels.some(
				(b) =>
					Math.abs(b.y - at) < label && lineX + half > b.left && lineX - half < b.left + b.width
			) ||
			// A mark's click area, and the arrow's own reach past its size.
			marks.some(
				(m) =>
					Math.abs(m.x - lineX) < 0.7 * rem + half &&
					Math.abs(m.y - at) < 0.45 * rem + half + 0.35 * rem
			) ||
			// Another line's arrow, where lanes are narrower than an arrow.
			taken.some((a) => Math.abs(a.x - lineX) < 2 * half && Math.abs(a.y - at) < 2 * half);
		let at = start;
		while (Math.abs(at - limit) > reach && blocked(at)) at += step;
		return at;
	}
	const jumps = $derived.by(() => {
		const taken: { x: number; y: number }[] = [];
		return timeline.segments.flatMap((s) => {
			const from = y(s.start);
			const to = y(s.end) - (handedOn.has(s.currency) ? breakGap : 0);
			if (to - from < farther) return [];
			const at = 1.5 * rem;
			const lineX = x(s.lane);
			const name = label(s.currency);
			const when = (row: number) => dateOf(timeline.rows[row]!.event.date);
			const down = clearOf(lineX, from + at, 0.25 * rem, to, taken);
			taken.push({ x: lineX, y: down });
			const up = clearOf(lineX, to - at, -0.25 * rem, from, taken);
			taken.push({ x: lineX, y: up });
			return [
				{
					s,
					y: down,
					down: true,
					row: s.end.row,
					text: s.present
						? `To ${name}'s last changeover, ${when(s.end.row)}`
						: `To where ${name} ends, ${when(s.end.row)}`
				},
				{
					s,
					y: up,
					down: false,
					row: s.start.row,
					text: `To where ${name} starts, ${when(s.start.row)}`
				}
			];
		});
	});
	let lanesBox = $state<HTMLElement>();
	/**
	 * Brings a currency's point in a row into view, and onto it. It may not be drawn yet, far from
	 * the view: scroll to where it is, then find it.
	 */
	async function jump(currency: CurrencyId, row: number) {
		const p = timeline.rows[row]?.points.find(
			(q) => q.currency === currency || q.previous === currency
		);
		if (!scroller || !p) return;
		const left = axisWidth + x(p.lane) * zoom - scroller.clientWidth / 2;
		const top = y(p) * zoom - scroller.clientHeight / 2;
		await scrollTo(left, top);
		const target = lanesBox?.querySelector<HTMLElement>(
			`[data-row="${row}"][data-cur~="${CSS.escape(currency)}"]`
		);
		if (!target) return;
		target.focus({ preventScroll: true });
		// A ring for a moment, to show where it went: round the point, not the label it is joined to.
		const ring = target.querySelector<HTMLElement>('.mark') ?? target;
		ring.classList.remove('arrived');
		void ring.offsetWidth;
		ring.classList.add('arrived');
		setTimeout(() => ring.classList.remove('arrived'), 1500);
	}
	/** Scrolls smoothly, and waits until it is there and what is there is drawn. */
	function scrollTo(left: number, top: number) {
		const el = scroller!;
		const far =
			Math.abs(el.scrollLeft - Math.max(0, left)) > 1 ||
			Math.abs(el.scrollTop - Math.max(0, top)) > 1;
		el.scrollTo({ left, top, behavior: far ? 'smooth' : 'instant' });
		return new Promise<void>((done) => {
			const finish = () => {
				clearTimeout(timer);
				el.removeEventListener('scrollend', finish);
				onscroll();
				void tick().then(done);
			};
			const timer = setTimeout(finish, far ? 1200 : 0);
			if (far) el.addEventListener('scrollend', finish);
		});
	}

	function branchPath(from: number, to: number, row: number) {
		const y1 = y({ row, at: 'from' });
		const y2 = y({ row, at: 'to' });
		const mid = (y1 + y2) / 2;
		return `M${x(from)} ${y1}C${x(from)} ${mid} ${x(to)} ${mid} ${x(to)} ${y2}`;
	}

	// ── What each event says ───────────────────────────────────────────────────
	const code = (id: CurrencyId) => displayCode(id);
	/** In codes, for its box. */
	function short(e: LineageEvent): string {
		if (e.kind === 'start') return code(e.to[0]!);
		if (e.kind === 'end') return code(e.from[0]!);
		if (e.kind === 'change')
			return e.links.map((l) => `${code(l.from)} → ${code(l.to)}`).join('; ');
		if (e.kind === 'beside') return [...e.from, ...e.to].map(code).join(' & ');
		return `${e.from.map(code).join(' + ')} → ${e.to.map(code).join(' + ')}`;
	}
	const and = (xs: string[]) => new Intl.ListFormat('en', { type: 'conjunction' }).format(xs);
	/** In words, for screen readers. */
	function sentence(e: LineageEvent): string {
		const n = fullName;
		if (e.commodity) return `${n(e.to[0]!)}: its figures begin here; it has no lineage`;
		if (e.kind === 'start' && e.fromData)
			return `${n(e.to[0]!)}: its figures begin here; it was in use before`;
		if (e.kind === 'start') return `${n(e.to[0]!)} comes into use`;
		if (e.kind === 'end') return `${n(e.from[0]!)} goes out of use`;
		if (e.kind === 'split') return `${n(e.from[0]!)} split into ${and(e.to.map(n))}`;
		if (e.kind === 'beside') return `${and([...e.from, ...e.to].map(n))} were in use side by side`;
		if (e.kind === 'merge') return `${and(e.from.map(n))} merged into ${n(e.to[0]!)}`;
		return e.links
			.map((l) =>
				l.regional
					? `${n(l.to)} followed ${n(l.from)} in the region`
					: `${n(l.from)} was replaced by ${n(l.to)}`
			)
			.join('; ');
	}
	/** Each event's box, beside its points: to their right, or left where there is no room. */
	/** A level on the axis: a date, once, however many events share it. */
	const levels = $derived(
		groups.map((g) => ({
			first: g[0]!,
			date: timeline.rows[g[0]!]!.event.date,
			y: y({ row: g[0]!, at: 'from' })
		}))
	);

	/** Where a year falls on the axis: between the two levels around it, in proportion. */
	const yOfYear = (year: number) => {
		const ls = levels;
		if (!ls.length) return 0;
		const at = ls.map((l) => yearOf(timeline.rows[l.first]!.event.year, l.date));
		let i = at.findLastIndex((a) => a <= year);
		if (i < 0) return ls[0]!.y;
		if (i === ls.length - 1) {
			const { years, span } = layout.after;
			return ls[i]!.y + (years ? Math.min(1, (year - at[i]!) / years) * span : 0);
		}
		const span = at[i + 1]! - at[i]!;
		return ls[i]!.y + (span ? (year - at[i]!) / span : 0) * (ls[i + 1]!.y - ls[i]!.y);
	};
	const KIND: Record<CurrencyEvent['kind'], string> = {
		peg: 'pegged',
		devaluation: 'devalued',
		revaluation: 'revalued',
		float: 'floated',
		floor: 'given a floor',
		inconvertible: 'made inconvertible',
		standard: 'changed standard'
	};
	/** A peg, devaluation or float: a notch across its currency's line, at its date. */
	const placed = $derived(
		events.flatMap((e) => {
			const s = timeline.segments.find((s) => s.currency === e.currency);
			if (!s) return [];
			const year = Number(e.date.slice(0, 4));
			const lo = y(s.start);
			const hi = s.present ? height : y(s.end);
			let at = yOfYear(yearOf(year, e.date));
			// Dated by its year only, in the year the currency starts or ends: just inside its line
			// (the won pegged in 1962, the year it came back).
			const yearOnly = e.date.length === 4;
			// Nor before its line where it falls on or just after the currency's first day: a
			// successor's line starts below its date on the axis, by the drop of its branch.
			const start = timeline.rows[s.start.row]!.event;
			if (at < lo && (yearOnly ? start.year === year : yearOf(year, e.date) >= dateYear(start)))
				at = lo + 0.7 * rem;
			else if (at > hi && yearOnly && timeline.rows[s.end.row]!.event.year === year)
				at = hi - 0.7 * rem;
			if (at < lo || at > hi) return [];
			// Off any point it would cover, its own line's or a neighbour's: down its line, or up.
			const lineX = x(s.lane);
			const covers = (a: number) =>
				allPoints.some(
					(q) => Math.abs(q.x - lineX) < 0.4 * rem + dot / 2 && Math.abs(q.y - a) < dot / 2 + 4
				);
			if (covers(at)) {
				const step = 0.25 * rem;
				let down = at;
				let up = at;
				while (covers(down) && down < hi) down += step;
				while (covers(up) && up > lo) up -= step;
				at =
					!covers(down) && down <= hi && (down - at <= at - up || covers(up) || up < lo)
						? down
						: up;
			}
			const text = `${code(e.currency)} ${KIND[e.kind]}, ${dateOf(e.date)}`;
			return [{ e, x: x(s.lane), y: at, text, lo, hi }];
		})
	);
	/**
	 * Marks on one line a notch's height apart at least, so that each can be clicked: pushed down
	 * in date order, then back up from the line's end where that runs past it.
	 */
	const marks = $derived.by(() => {
		const gap = 0.9 * rem;
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const lines = new Map<number, typeof placed>();
		for (const m of placed) (lines.get(m.x) ?? lines.set(m.x, []).get(m.x)!).push(m);
		const out: typeof placed = [];
		for (const line of lines.values()) {
			const ms = line.map((m) => ({ ...m })).sort((a, b) => a.y - b.y);
			for (let i = 1; i < ms.length; i++) ms[i]!.y = Math.max(ms[i]!.y, ms[i - 1]!.y + gap);
			for (let i = ms.length - 1; i >= 0; i--) {
				const below = i < ms.length - 1 ? ms[i + 1]!.y - gap : Infinity;
				ms[i]!.y = Math.min(ms[i]!.y, ms[i]!.hi, below);
			}
			out.push(...ms);
		}
		return out;
	});
	/**
	 * Each event's label, beside its own points: right of them where there's room, else past the
	 * points or labels in the way, or a step up or down, or on the left, whichever moves it least.
	 * One that isn't beside its point has a leader line to it.
	 */
	const labels = $derived.by(() => {
		const h = labelStep;
		const gap = 0.35 * rem;
		type Rect = { l: number; r: number; t: number; b: number };
		// Obstacles in bands by height, to look only near a label.
		const band = 2 * rem;
		// A local index, rebuilt with the labels: not state.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const bands = new Map<number, Rect[]>();
		const add = (q: Rect) => {
			for (let k = Math.floor(q.t / band); k <= Math.floor(q.b / band); k++)
				(bands.get(k) ?? bands.set(k, []).get(k)!).push(q);
		};
		const clash = (q: Rect) => {
			for (let k = Math.floor(q.t / band); k <= Math.floor(q.b / band); k++)
				for (const o of bands.get(k) ?? [])
					if (q.l < o.r && o.l < q.r && q.t < o.b && o.t < q.b) return o;
			return undefined;
		};
		const pad = dot / 2 + 1;
		timeline.rows.forEach((row) =>
			row.points.forEach((p) =>
				add({ l: x(p.lane) - pad, r: x(p.lane) + pad, t: y(p) - pad, b: y(p) + pad })
			)
		);
		// The bars for pegs and devaluations, so that no label hides one.
		for (const m of marks)
			add({ l: m.x - 0.45 * rem, r: m.x + 0.45 * rem, t: m.y - 3, b: m.y + 3 });
		const out: {
			r: number;
			row: LineageRow;
			parts: { text: string; ended: boolean; informational: boolean }[];
			joined?: LineagePoint;
			label: string;
			left: number;
			onRight: boolean;
			width: number;
			y: number;
			leader?: { d: string; colour: string };
		}[] = [];
		for (const g of groups) {
			const rows = g.map((r) => ({ r, row: timeline.rows[r]! }));
			const lanesOf = (row: LineageRow) => row.points.map((p) => p.lane);
			const all = rows.flatMap(({ row }) => lanesOf(row));
			const y0 = y({ row: g[0]!, at: 'from' });
			// Stacked, nearest the labels' side first, so that the leaders never cross.
			const width = (row: LineageRow) => measureText(short(row.event)) + 1.1 * rem;
			const widest = Math.max(...rows.map(({ row }) => width(row)));
			const right = x(Math.max(...all)) + dot / 2 + gap;
			const onRight = right + widest <= lanesWidth || x(Math.min(...all)) - widest < 0;
			const order = rows
				.slice()
				.sort((a, b) =>
					onRight
						? Math.max(...lanesOf(b.row)) - Math.max(...lanesOf(a.row))
						: Math.min(...lanesOf(a.row)) - Math.min(...lanesOf(b.row))
				);
			const anchorOf = (row: LineageRow, side: boolean) =>
				row.points.reduce((a, p) => (side ? (p.lane > a.lane ? p : a) : p.lane < a.lane ? p : a));
			const ownLeft = (anchor: LineagePoint, side: boolean, w: number) =>
				side ? x(anchor.lane) + dot / 2 + gap : x(anchor.lane) - dot / 2 - gap - w;
			// First, each label right beside its own point, on either side, where nothing is there.
			const placed: {
				r: number;
				row: LineageRow;
				left: number;
				at: number;
				anchor: LineagePoint;
			}[] = [];
			const rest = order.filter(({ r, row }) => {
				const w = width(row);
				for (const side of [onRight, !onRight]) {
					const anchor = anchorOf(row, side);
					const left = ownLeft(anchor, side, w);
					const at = y(anchor);
					if (left < 0 || left + w > lanesWidth) continue;
					if (clash({ l: left, r: left + w, t: at - h / 2 + 1, b: at + h / 2 - 1 })) continue;
					add({ l: left, r: left + w, t: at - h / 2, b: at + h / 2 });
					placed.push({ r, row, left, at, anchor });
					return false;
				}
				return true;
			});
			// The rest stacked below, nearest the labels' side first, so that the leaders never cross.
			const first = placed.length ? 1 : 0;
			rest.forEach(({ r, row }, k) => {
				const i = k + first;
				const w = width(row);
				let at = y0 + i * h;
				const anchor = anchorOf(row, onRight);
				// Beside its own points, past anything in the way.
				const own = ownLeft(anchor, onRight, w);
				let left = i
					? onRight
						? Math.max(own, right)
						: Math.min(own, x(Math.min(...all)) - dot / 2 - gap - w)
					: own;
				const box = () => ({ l: left, r: left + w, t: at - h / 2 + 1, b: at + h / 2 - 1 });
				for (let o = clash(box()), n = 0; o && n < 50; o = clash(box()), n++)
					left = onRight ? o.r + gap : o.l - gap - w;
				// Past the lanes' edge it would widen the timeline (the euro's thirteen codes): instead
				// underneath its point, ending there, below the branches that come in to it, and further
				// down past anything in the way.
				if (left < 0 || left + w > lanesWidth) {
					left = Math.max(0, Math.min(lanesWidth - w, x(anchor.lane) + dot / 2 - w));
					at = y(anchor) + h;
					for (let n = 0; clash(box()) && n < 50; n++) at += h;
				}
				add({ l: left, r: left + w, t: at - h / 2, b: at + h / 2 });
				placed.push({ r, row, left, at, anchor });
			});
			placed.forEach(({ r, row, left, at, anchor }) => {
				const e = row.event;
				const w = width(row);
				const side = left >= x(anchor.lane);
				const own = ownLeft(anchor, side, w);
				const beside = at === y(anchor) && left === own;
				// From its point down its own line, then across to the label.
				const edge = side ? left : left + w;
				const sole = soleOf(row);
				out[r] = {
					r,
					row,
					parts: [
						{
							text: short(e),
							ended: e.kind === 'end',
							informational: e.links.length > 0 && e.links.every((l) => l.informational)
						}
					],
					// Its one point and its label as one button, where they sit side by side.
					joined: beside && sole ? sole : undefined,
					label: `${dateOf(e.date)}: ${sentence(e)}`,
					left,
					onRight: side,
					width: w,
					y: at,
					leader: beside
						? undefined
						: {
								d: `M${x(anchor.lane)} ${y(anchor)}V${at}H${edge}`,
								colour: colour(anchor.currency)
							}
				};
			});
		}
		return out;
	});

	// ── Zoom, pan, and what is drawn ───────────────────────────────────────────
	/** The scrolling box, and how much of it shows. */
	let scroller = $state<HTMLElement>();
	let viewHeight = $state(0);
	let scrollTop = $state(0);
	/** The lanes' own width, without the room a wide screen adds to fill it. */
	const contentWidth = $derived(inset + timeline.width * lane + boxRoom);
	/** Zoomed out just far enough to show every lane, never in past life size. */
	const fit = $derived(
		boxWidth ? Math.min(1, Math.max(0.05, (boxWidth - axisWidth) / contentWidth)) : 1
	);
	const MAX_ZOOM = 3;
	/** One press of a zoom button or key: small, so that there are many steps between. */
	const ZOOM_STEP = 1.25;
	const minZoom = $derived(Math.min(fit, 0.5));
	/** The lanes' scale; until the reader zooms, it follows `fit` as the window's size changes. */
	let chosen = $state<number>();
	const zoom = $derived(Math.min(MAX_ZOOM, Math.max(minZoom, chosen ?? fit)));

	function onscroll() {
		if (scroller) scrollTop = scroller.scrollTop;
	}
	/**
	 * Zooms to `z`, keeping still what is under the given point of the screen (the pointer, the
	 * middle of a pinch, or the middle of the view).
	 */
	function zoomAt(z: number, cx?: number, cy?: number) {
		cancelAnimationFrame(gliding);
		setZoom(z, cx, cy);
	}
	function setZoom(z: number, cx?: number, cy?: number) {
		const el = scroller;
		if (!el) return;
		const box = el.getBoundingClientRect();
		const ox = (cx ?? box.left + (box.width + axisWidth) / 2) - box.left;
		const oy = (cy ?? box.top + box.height / 2) - box.top;
		const before = zoom;
		const px = (el.scrollLeft + ox - axisWidth) / before;
		const py = (el.scrollTop + oy) / before;
		flushSync(() => (chosen = Math.min(MAX_ZOOM, Math.max(minZoom, z))));
		el.scrollLeft = px * zoom + axisWidth - ox;
		el.scrollTop = py * zoom - oy;
		onscroll();
	}
	/**
	 * Zooms to `z` over a fifth of a second, easing out, as the picture viewer does: for the
	 * buttons, the keys and a double tap. A pinch or the wheel follows the fingers directly.
	 */
	let gliding = 0;
	function glide(z: number, cx?: number, cy?: number, done?: () => void) {
		cancelAnimationFrame(gliding);
		const from = zoom;
		const to = Math.min(MAX_ZOOM, Math.max(minZoom, z));
		if (matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(to - from) < 1e-3) {
			setZoom(to, cx, cy);
			done?.();
			return;
		}
		const t0 = performance.now();
		const step = (now: number) => {
			const t = Math.min(1, (now - t0) / 200);
			const ease = 1 - (1 - t) ** 3;
			// Evenly in scale, so a zoom in and its zoom out look alike.
			setZoom(from * (to / from) ** ease, cx, cy);
			if (t < 1) gliding = requestAnimationFrame(step);
			else done?.();
		};
		gliding = requestAnimationFrame(step);
	}
	const zoomBy = (f: number) => glide(zoom * f);
	/** Back out to every lane, keeping the middle of the view at the same date. */
	function zoomToFit() {
		const el = scroller;
		if (!el) return;
		const box = el.getBoundingClientRect();
		const cy = box.top + el.clientHeight / 2;
		// The point that stays put on the way: where the left edge ends up at the lanes' start.
		const left = el.scrollLeft;
		const ox = zoom - fit > 1e-3 ? (left / (zoom - fit)) * fit + axisWidth : axisWidth;
		glide(fit, box.left + ox, cy, () => {
			const mid = (el.scrollTop + el.clientHeight / 2) / zoom;
			flushSync(() => (chosen = undefined));
			el.scrollLeft = 0;
			el.scrollTop = mid * zoom - el.clientHeight / 2;
			onscroll();
		});
	}

	/** Ctrl and the wheel, and a touchpad's pinch, which browsers report as such. */
	function onwheel(e: WheelEvent) {
		if (!e.ctrlKey && !e.metaKey) return;
		e.preventDefault();
		const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
		zoomAt(zoom * Math.exp(-Math.max(-0.5, Math.min(0.5, dy * 0.01))), e.clientX, e.clientY);
	}
	// Safari's own pinch, on a Mac's touchpad.
	let gestureFrom = 1;
	function ongesture(e: Event) {
		e.preventDefault();
		const g = e as Event & { scale: number; clientX: number; clientY: number };
		if (e.type === 'gesturestart') gestureFrom = zoom;
		else zoomAt(gestureFrom * g.scale, g.clientX, g.clientY);
	}
	/** Two fingers pinch; one scrolls, as the browser does it. */
	let pinch: { d: number; zoom: number } | undefined;
	const spread = (t: TouchList) =>
		Math.hypot(t[0]!.clientX - t[1]!.clientX, t[0]!.clientY - t[1]!.clientY);
	function ontouch(e: TouchEvent) {
		if (e.touches.length !== 2) {
			pinch = undefined;
			return;
		}
		if (e.type === 'touchstart' || !pinch) {
			pinch = { d: spread(e.touches), zoom };
			return;
		}
		e.preventDefault();
		const [a, b] = [e.touches[0]!, e.touches[1]!];
		zoomAt(
			(pinch.zoom * spread(e.touches)) / pinch.d,
			(a.clientX + b.clientX) / 2,
			(a.clientY + b.clientY) / 2
		);
	}
	/** A mouse drag on the timeline, not on a point or a label, moves it. */
	let drag: { x: number; y: number; left: number; top: number; id: number } | undefined;
	let dragging = $state(false);
	/** Where a press began, and the last tap, for a double tap or click. */
	let press: { x: number; y: number; t: number; id: number } | undefined;
	let lastTap = { t: 0, x: 0, y: 0 };
	function onpointerdown(e: PointerEvent) {
		if (!scroller || (e.target as Element).closest('button, a, input')) return;
		if (e.isPrimary) press = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId };
		if (e.pointerType !== 'mouse' || e.button !== 0) return;
		drag = {
			x: e.clientX,
			y: e.clientY,
			left: scroller.scrollLeft,
			top: scroller.scrollTop,
			id: e.pointerId
		};
	}
	function onpointermove(e: PointerEvent) {
		if (!drag || e.pointerId !== drag.id || !scroller) return;
		const dx = e.clientX - drag.x;
		const dy = e.clientY - drag.y;
		if (!dragging && Math.hypot(dx, dy) < 4) return;
		if (!dragging) {
			dragging = true;
			scroller.setPointerCapture(e.pointerId);
		}
		scroller.scrollLeft = drag.left - dx;
		scroller.scrollTop = drag.top - dy;
	}
	function onpointerup(e: PointerEvent) {
		if (press?.id === e.pointerId) {
			const still = Math.hypot(e.clientX - press.x, e.clientY - press.y) < 10;
			if (e.type === 'pointerup' && still && e.timeStamp - press.t < 350) tap(e);
			press = undefined;
		}
		if (!drag || e.pointerId !== drag.id) return;
		drag = undefined;
		dragging = false;
	}
	/** Two taps or clicks in quick succession: zoom in there, or back out to every line. */
	function tap(e: PointerEvent) {
		const near = Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30;
		if (near && e.timeStamp - lastTap.t < 350) {
			lastTap = { t: 0, x: 0, y: 0 };
			if (zoom > fit + 0.01) zoomToFit();
			else glide(Math.max(1, zoom * 2.5), e.clientX, e.clientY);
		} else lastTap = { t: e.timeStamp, x: e.clientX, y: e.clientY };
	}
	/** + and − zoom, 0 fits, as in the picture viewer; not while typing a search. */
	function onkeydown(e: KeyboardEvent) {
		if (!open || e.ctrlKey || e.metaKey || e.altKey) return;
		if ((e.target as Element | null)?.closest('input, textarea')) return;
		if (e.key === '+' || e.key === '=') zoomBy(ZOOM_STEP);
		else if (e.key === '-') zoomBy(1 / ZOOM_STEP);
		else if (e.key === '0') zoomToFit();
		else return;
		e.preventDefault();
	}
	$effect(() => {
		const el = scroller;
		if (!el) return;
		// Not passive, to stop the page zooming instead.
		el.addEventListener('wheel', onwheel, { passive: false });
		el.addEventListener('gesturestart', ongesture);
		el.addEventListener('gesturechange', ongesture);
		el.addEventListener('touchstart', ontouch, { passive: true });
		el.addEventListener('touchmove', ontouch, { passive: false });
		el.addEventListener('touchend', ontouch);
		return () => {
			el.removeEventListener('wheel', onwheel);
			el.removeEventListener('gesturestart', ongesture);
			el.removeEventListener('gesturechange', ongesture);
			el.removeEventListener('touchstart', ontouch);
			el.removeEventListener('touchmove', ontouch);
			el.removeEventListener('touchend', ontouch);
		};
	});
	// A new search starts from the top, fitted.
	$effect(() => {
		void query;
		chosen = undefined;
		if (scroller) scroller.scrollTop = scrollTop = 0;
	});

	/**
	 * What is drawn: the part of the timeline in view and a view's height either side, in steps of
	 * a view, so that scrolling within a step changes nothing. Drawing all of it, several thousand
	 * elements, is what made the screen slow to open.
	 */
	const span = $derived(Math.max(200, (viewHeight || 900) / zoom / 2));
	const drawFrom = $derived((Math.floor(scrollTop / zoom / span) - 1) * span);
	const drawTo = $derived(drawFrom + 4 * span);
	const within = (a: number, b = a) => b >= drawFrom && a <= drawTo;

	const shownLevels = $derived(levels.filter((l) => within(l.y)));
	const shownBreaks = $derived(layout.breaks.filter((b) => within(b.y)));
	/**
	 * The axis's words stay their size when zoomed out: a date, or a break's years, only where it
	 * has room from the one above. Every tick and break is still drawn.
	 */
	const axisText = $derived.by(() => {
		const room = 1.05 * rem;
		const all = [
			...shownLevels.map((l) => ({ y: l.y * zoom, key: `l${l.first}` })),
			...shownBreaks.map((b) => ({ y: b.y * zoom, key: `b${b.y}` }))
		].sort((a, b) => a.y - b.y);
		// A local set, rebuilt with the view: not state.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const keep = new Set<string>();
		let last = -Infinity;
		for (const t of all)
			if (t.y - last >= room) {
				keep.add(t.key);
				last = t.y;
			}
		return keep;
	});
	const shownSegments = $derived(
		timeline.segments.filter((s) => within(y(s.start) - tail, s.present ? height : y(s.end) + stub))
	);
	const shownBranches = $derived(
		timeline.rows.flatMap((row, r) =>
			within(y({ row: r, at: 'from' }), y({ row: r, at: 'to' }))
				? row.branches.map((b, i) => ({ row, r, b, i }))
				: []
		)
	);
	const shownLabels = $derived(
		labels.filter((lb) => {
			const from = lb.leader ? Math.min(lb.y, ...lb.row.points.map(y)) : lb.y;
			const to = lb.leader ? Math.max(lb.y, ...lb.row.points.map(y)) : lb.y;
			return within(from, to);
		})
	);
	const shownPoints = $derived(
		timeline.rows.flatMap((row, r) =>
			labels[r]!.joined ? [] : row.points.filter((p) => within(y(p))).map((p) => ({ row, r, p }))
		)
	);
	const shownJumps = $derived(jumps.filter((j) => within(j.y)));

	const shownMarks = $derived(marks.filter((m) => within(m.y)));

	// ── Hover and the flyout ───────────────────────────────────────────────────
	/** Room for two cards side by side; less, and a handover's point is cut in two. */
	let pairs = $state(true);
	onMount(() => {
		const wide = matchMedia('(min-width: 46rem)');
		const update = () => (pairs = wide.matches);
		update();
		wide.addEventListener('change', update);
		return () => wide.removeEventListener('change', update);
	});

	let tip = $state<{ text: string; x: number; y: number }>();
	const label = (id: CurrencyId) => `${displayCode(id)} · ${fullName(id)}`;
	const pointLabel = (p: LineagePoint) =>
		p.previous ? `${label(p.previous)} → ${label(p.currency)}` : label(p.currency);
	function showTip(text: string, p: LineagePoint) {
		tip = { text, x: x(p.lane), y: y(p) };
	}

	let pop = $state<HTMLElement>();
	let picked = $state<{
		rows: LineageRow[];
		ids: CurrencyId[];
		anchor: HTMLElement;
		/** A mark's event, shown in place of the rows'. */
		event?: CurrencyEvent;
	}>();
	/** Each card once: an earlier code shares its currency's (AFA → AFN), so a handover may have one. */
	const cards = $derived([
		...new Set((picked?.ids ?? []).map((id) => index.entry(id)).filter((c) => c !== undefined))
	]);
	async function pick(
		rows: LineageRow[],
		ids: CurrencyId[],
		anchor: HTMLElement,
		event?: CurrencyEvent
	) {
		picked = { rows, ids, anchor, event };
		if (!pop) return;
		if (!pop.matches(':popover-open')) pop.showPopover();
		await tick();
		void place();
	}
	/** A point's cards: its currency's, or at a handover both. */
	const idsOf = (p: LineagePoint) => (p.previous ? [p.previous, p.currency] : [p.currency]);
	/**
	 * An event with one point, which its box joins: one target for both, unless the point is cut
	 * in two on a narrow screen.
	 */
	const soleOf = (row: LineageRow) =>
		row.points.length === 1 && (pairs || !row.points[0]!.previous) ? row.points[0] : undefined;
	/** A box: its events, and their currencies' cards where there are one or two. */
	function pickEvents(rows: LineageRow[], anchor: HTMLElement) {
		const ids = [...new Set(rows.flatMap((row) => [...row.event.from, ...row.event.to]))];
		void pick(rows, ids.length <= 2 ? ids : [], anchor);
	}
	/** Room at the timeline's foot while the sheet is open, so that what's near the foot can scroll clear of it. */
	let sheetRoom = $state(0);
	/** A sheet across the part of the page on screen: smaller than the window where it's zoomed in. */
	function fitSheet() {
		const vv = visualViewport;
		if (!pop || !vv) return;
		sheetRoom = 0.62 * vv.height;
		Object.assign(pop.style, {
			left: `${vv.offsetLeft}px`,
			top: '',
			bottom: `${innerHeight - vv.offsetTop - vv.height}px`,
			width: `${vv.width}px`,
			maxHeight: `${0.62 * vv.height}px`
		});
	}
	/**
	 * Beside what was selected, to its right where there is room; kept inside the viewport. On a
	 * narrow screen it is a sheet along the bottom instead, and the timeline scrolls what was
	 * selected into the room above it.
	 */
	async function place() {
		if (!pop || !picked) return;
		const b = picked.anchor.getBoundingClientRect();
		const p = pop.getBoundingClientRect();
		const margin = 8;
		if (!pairs) {
			fitSheet();
			// The room at the foot first, then where the sheet is now.
			await tick();
			const view = scroller?.getBoundingClientRect();
			if (!scroller || !view || !pop) return;
			// Where the sheet's top will be once it has slid up: not its box now, mid-slide.
			const vv = visualViewport;
			const sheetTop = (vv ? vv.offsetTop + vv.height : innerHeight) - pop.offsetHeight;
			const room = Math.min(view.bottom, sheetTop) - view.top;
			const mid = (b.top + b.bottom) / 2 - view.top;
			if (mid < 1.5 * rem || mid > room - 1.5 * rem)
				scroller.scrollBy({ top: mid - room / 2, behavior: 'smooth' });
			return;
		}
		const right = b.right + margin + p.width <= innerWidth - margin;
		const left = right ? b.right + margin : Math.max(margin, b.left - margin - p.width);
		const at = Math.min(b.top - p.height / 3, innerHeight - margin - p.height);
		Object.assign(pop.style, { bottom: '', width: '', maxHeight: '' });
		pop.style.left = `${left}px`;
		pop.style.top = `${Math.max(margin, at)}px`;
	}
	onMount(() => {
		const vv = visualViewport;
		if (!vv) return;
		const again = () => {
			if (!pairs && pop?.matches(':popover-open')) fitSheet();
		};
		vv.addEventListener('resize', again);
		vv.addEventListener('scroll', again);
		return () => {
			vv.removeEventListener('resize', again);
			vv.removeEventListener('scroll', again);
		};
	});
	function closeCard() {
		if (pop?.matches(':popover-open')) pop.hidePopover();
	}

	/** An event's links, grouped where they share a rating and a source, in their order. */
	function sameSource(links: readonly LineageLink[]) {
		// A local index, rebuilt for each flyout: not state.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const by = new Map<string, LineageLink[]>();
		for (const l of links) {
			const key = [
				l.tier,
				l.citation,
				l.url,
				l.note,
				!!l.informational,
				!!l.regional,
				!!l.alongside
			].join('\u0000');
			(by.get(key) ?? by.set(key, []).get(key)!).push(l);
		}
		return [...by.values()];
	}
	const dateOf = (date: string) =>
		/^[+-]?\d{4,6}$/.test(date) ? formatYear(Number(date)) : formatDate(date, locale);
	/** Every digit of an exact ratio, but an exponent where the app shows one (the pengő's 4E29). */
	const num = (n: number) =>
		Math.abs(n) >= 1e15
			? formatAmount(n, 0, locale)
			: n.toLocaleString(locale, { maximumSignificantDigits: 8 });
</script>

{#snippet currency(id: CurrencyId)}<CurrencyLink {id} text={fullName(id)} />{/snippet}
<!-- A box's events in codes, "·" between: struck through where a currency goes out of use. -->
{#snippet parts(
	list: { text: string; ended: boolean; informational: boolean }[]
)}{#each list as part, i (i)}{i ? ' · ' : ''}<span
			class:ended={part.ended}
			class:informational={part.informational}
		>
			{part.text}
		</span>{/each}{/snippet}
<!-- "A, B and C", each a link. -->
{#snippet listed(ids: CurrencyId[])}{#each ids as id, i (id)}{i
			? i === ids.length - 1
				? ids.length > 2
					? ', and '
					: ' and '
				: ', '
			: ''}{@render currency(id)}{/each}{/snippet}

<svelte:window {onkeydown} />

<Dialog
	id="lineage"
	title="Currency lineage"
	note={links ? `${currencyCount} currencies, ${links.length} changeovers` : undefined}
	fill
	bind:open
	onclose={closeCard}
>
	{#snippet header()}
		<label class="search">
			<span class="visually-hidden">Find a currency's family</span>
			<input
				type="search"
				bind:value={query}
				placeholder="Find a currency by code or name"
				autocomplete="off"
				spellcheck="false"
			/>
		</label>
	{/snippet}
	{#if error}
		<p class="status" role="alert">
			{error} <button type="button" class="retry" onclick={onretry}>Try again</button>
		</p>
	{:else if !links}
		<p class="status" role="status">Loading the lineage…</p>
	{:else if !timeline.rows.length}
		<p class="status" role="status">No currency matches.</p>
	{:else}
		<div class="viewport">
			<!-- Scrolls both ways; the lanes are scaled by the zoom, the axis beside them is not. -->
			<div
				class="timeline"
				class:dragging
				style:padding-bottom={picked && !pairs && sheetRoom ? `${sheetRoom}px` : undefined}
				bind:this={scroller}
				bind:clientWidth={boxWidth}
				bind:clientHeight={viewHeight}
				{onscroll}
				{onpointerdown}
				{onpointermove}
				{onpointerup}
				onpointercancel={onpointerup}
				onmousedown={(e) => e.detail > 1 && e.preventDefault()}
				role="presentation"
			>
				<div
					class="canvas"
					style:height="{height * zoom}px"
					style:width="{axisWidth + lanesWidth * zoom}px"
				>
					<!-- The time axis, kept in view while the lanes scroll beside it. -->
					<div class="axis" style:width="{axisWidth}px" aria-hidden="true">
						<svg width={axisWidth} height={height * zoom}>
							<line class="spine" x1={axisX} x2={axisX} y1="0" y2={height * zoom} />
							{#each shownLevels as level (level.first)}
								<line
									class="tick"
									x1={axisX - 4}
									x2={axisX + 4}
									y1={level.y * zoom}
									y2={level.y * zoom}
								/>
							{/each}
							{#each shownBreaks as b (b.y)}
								<!-- Many years cut short: two slanted strokes, as on the sliders. -->
								<g transform="translate({axisX} {b.y * zoom})">
									<path class="cut" d="M-6 1 6 -5v4L-6 5z" />
									<path class="stroke" d="M-6 1 6 -5M-6 5 6 -1" />
								</g>
							{/each}
						</svg>
						{#each shownLevels.filter((l) => axisText.has(`l${l.first}`)) as level (level.first)}
							<time
								datetime={level.date}
								style:top="{level.y * zoom}px"
								style:right="{axisWidth - axisX + 7}px"
							>
								{dateOf(level.date)}
							</time>
						{/each}
						{#each shownBreaks.filter((b) => axisText.has(`b${b.y}`)) as b (b.y)}
							<span class="span" style:top="{b.y * zoom}px" style:right="{axisWidth - axisX + 9}px">
								{b.years.toLocaleString(locale)} years
							</span>
						{/each}
					</div>
					<div class="stage" style:width="{lanesWidth * zoom}px" style:height="{height * zoom}px">
						<div
							class="lanes"
							bind:this={lanesBox}
							style:width="{lanesWidth}px"
							style:height="{height}px"
							style:transform="scale({zoom})"
							style:--dot="{dot}px"
							style:--reach="{reach}px"
							style:--notch="{Math.min(1.4 * rem, lane)}px"
							style:--bar="{Math.min(0.8 * rem, lane - 2)}px"
						>
							<svg class="lines" width={lanesWidth} {height} aria-hidden="true">
								{#each shownSegments as s (s.currency)}
									{@const c = colour(s.currency)}
									{@const short = handedOn.has(s.currency) ? breakGap : 0}
									{#if s.start.row !== s.end.row || s.start.at !== s.end.at}
										{@const end = y(s.end) - short}
										{@const dashFrom = handedOnForDisplay.has(s.currency)
											? Math.max(y(s.start), end - tail)
											: end}
										<line
											x1={x(s.lane)}
											x2={x(s.lane)}
											y1={y(s.start)}
											y2={dashFrom}
											style:stroke={c}
										/>
										{#if dashFrom < end}
											<!-- Handed on by a link shown for reference only: dashed into the handover. -->
											<line
												class={handedOnForDisplay.get(s.currency)}
												x1={x(s.lane)}
												x2={x(s.lane)}
												y1={end}
												y2={dashFrom}
												style:stroke={c}
											/>
										{/if}
									{/if}
									{#if s.before}
										<!-- In use before its data begins: dashed, as a line goes on into the present,
										     from the point up, so that a dash meets it. -->
										<line
											class="dashed"
											x1={x(s.lane)}
											x2={x(s.lane)}
											y1={y(s.start) - (s.start.row === s.end.row ? short : 0)}
											y2={y(s.start) - leadIns.get(s)! - short}
											style:stroke={c}
										/>
									{/if}
									{#if s.present}
										<!-- Still in use: solid to the foot of the timeline, then dashed on into the present. -->
										<line
											x1={x(s.lane)}
											x2={x(s.lane)}
											y1={y(s.end)}
											y2={bottom}
											style:stroke={c}
										/>
										<line
											class="dashed"
											x1={x(s.lane)}
											x2={x(s.lane)}
											y1={bottom}
											y2={bottom + tail}
											style:stroke={c}
										/>
									{:else if s.after}
										<line
											class="dotted"
											x1={x(s.lane)}
											x2={x(s.lane)}
											y1={y(s.end)}
											y2={y(s.end) + stub}
											style:stroke={c}
										/>
									{/if}
								{/each}
								{#each shownBranches as { row, r, b, i } (`${r} ${i}`)}
									<path
										class="branch"
										class:split={row.event.kind === 'split'}
										class:dashed={linkStyle(b.link) === 'dashed'}
										class:dotted={linkStyle(b.link) === 'dotted'}
										d={branchPath(b.from, b.to, r)}
										style:stroke={colour(b.link.to)}
									/>
								{/each}
								{#each shownLabels as lb (lb.r)}
									{#if lb.leader}
										<path class="leader" d={lb.leader.d} style:stroke={lb.leader.colour} />
									{/if}
								{/each}
							</svg>
							<!-- Each event in codes, over the lines beside its points; in full when selected. -->
							<ol class="events">
								{#each shownLabels as box (box.r)}
									{@const sole = box.joined}
									{#if sole}
										<!-- Its one point and its box, as one: the point at one end, where it belongs. -->
										<li
											style:left="{box.onRight ? x(sole.lane) - dot / 2 : box.left}px"
											style:top="{box.y}px"
										>
											<button
												type="button"
												class="event joined"
												class:left={!box.onRight}
												data-row={box.r}
												data-cur="{sole.currency} {sole.previous ?? ''}"
												style:--c={colour(sole.currency)}
												aria-label={box.label}
												onclick={(ev) => pick([box.row], idsOf(sole), ev.currentTarget)}
											>
												<span class="mark" class:through={sole.role === 'through'}></span>
												<span class="box">{@render parts(box.parts)}</span>
											</button>
										</li>
									{:else}
										<li style:left="{box.left}px" style:top="{box.y}px">
											<button
												type="button"
												class="event box"
												aria-label={box.label}
												onclick={(ev) => pickEvents([box.row], ev.currentTarget)}
											>
												{@render parts(box.parts)}
											</button>
										</li>
									{/if}
								{/each}
							</ol>
							<div class="dots">
								{#each shownPoints as { row, r, p } (`${r} ${p.currency}`)}
									{#if p.previous && !pairs}
										<!-- Cut in two: the old currency above, the new one below. -->
										{#each [p.previous, p.currency] as id, half (id)}
											<button
												type="button"
												class="dot half"
												class:lower={half === 1}
												data-row={r}
												data-cur={id}
												style:left="{x(p.lane)}px"
												style:top="{y(p)}px"
												style:--c={colour(id)}
												aria-label="{label(id)}: show its card"
												onpointerenter={() => showTip(label(id), p)}
												onpointerleave={() => (tip = undefined)}
												onfocus={() => showTip(label(id), p)}
												onblur={() => (tip = undefined)}
												onclick={(ev) => pick([row], [id], ev.currentTarget)}
											></button>
										{/each}
									{:else}
										<button
											type="button"
											class="dot"
											class:through={p.role === 'through'}
											data-row={r}
											data-cur="{p.currency} {p.previous ?? ''}"
											style:left="{x(p.lane)}px"
											style:top="{y(p)}px"
											style:--c={colour(p.currency)}
											aria-label="{pointLabel(p)}: show {p.previous ? 'both cards' : 'its card'}"
											onpointerenter={() => showTip(pointLabel(p), p)}
											onpointerleave={() => (tip = undefined)}
											onfocus={() => showTip(pointLabel(p), p)}
											onblur={() => (tip = undefined)}
											onclick={(ev) => pick([row], idsOf(p), ev.currentTarget)}
										></button>
									{/if}
								{/each}
							</div>
							{#each shownMarks as m (`${m.e.currency} ${m.e.date} ${m.e.kind}`)}
								<button
									type="button"
									class="notch"
									style:left="{m.x}px"
									style:top="{m.y}px"
									aria-label="{m.text}: show what happened"
									onpointerenter={() => (tip = { text: m.text, x: m.x, y: m.y })}
									onpointerleave={() => (tip = undefined)}
									onfocus={() => (tip = { text: m.text, x: m.x, y: m.y })}
									onblur={() => (tip = undefined)}
									onclick={(ev) => pick([], [m.e.currency], ev.currentTarget, m.e)}
								></button>
							{/each}
							{#each shownJumps as j (`${j.s.currency} ${j.down}`)}
								<button
									type="button"
									class="jump"
									style:left="{x(j.s.lane)}px"
									style:top="{j.y}px"
									style:--c={colour(j.s.currency)}
									aria-label={j.text}
									title={j.text}
									onclick={() => jump(j.s.currency, j.row)}
								>
									<svg viewBox="0 0 10 10" aria-hidden="true">
										<path d={j.down ? 'M1.5 3 5 6.5 8.5 3' : 'M1.5 7 5 3.5 8.5 7'} />
									</svg>
								</button>
							{/each}
							{#if tip}
								<span class="tip" style:left="{tip.x}px" style:top="{tip.y}px" aria-hidden="true">
									{tip.text}
								</span>
							{/if}
						</div>
					</div>
				</div>
			</div>
			<div class="zoom" role="group" aria-label="Zoom">
				<button
					type="button"
					aria-label="Zoom in"
					title="Zoom in (+)"
					disabled={zoom >= MAX_ZOOM}
					onclick={() => zoomBy(ZOOM_STEP)}
				>
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<circle cx="7" cy="7" r="4.2" /><path d="M10.2 10.2 13.5 13.5M5 7h4M7 5v4" />
					</svg>
				</button>
				<button
					type="button"
					aria-label="Zoom out"
					title="Zoom out (−)"
					disabled={zoom <= minZoom}
					onclick={() => zoomBy(1 / ZOOM_STEP)}
				>
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<circle cx="7" cy="7" r="4.2" /><path d="M10.2 10.2 13.5 13.5M5 7h4" />
					</svg>
				</button>
				<button
					type="button"
					aria-label="Fit every line"
					title="Fit every line (0)"
					disabled={chosen === undefined}
					onclick={zoomToFit}
				>
					<svg viewBox="0 0 16 16" aria-hidden="true">
						<path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" />
					</svg>
				</button>
			</div>
		</div>
	{/if}
	<div
		class="card-pop"
		class:pair={cards.length > 1}
		popover="auto"
		bind:this={pop}
		ontoggle={(ev) => {
			if ((ev as ToggleEvent).newState === 'closed') picked = undefined;
		}}
	>
		{#if picked}
			<div class="pop-head">
				<p class="when">{dateOf(picked.event?.date ?? picked.rows[0]!.event.date)}</p>
				<button type="button" class="close-sheet" aria-label="Close" onclick={closeCard}>
					<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
				</button>
			</div>
			<!-- The events in full. A link opens its currency's details, over the timeline. -->
			<div
				class="about"
				onclickcapture={(ev) => {
					if ((ev.target as Element).closest('.currency-link')) closeCard();
				}}
				role="presentation"
			>
				{#if picked.event}
					{@const e = picked.event}
					<p class="what">{e.text}</p>
					<div class="link">
						{#if e.rate !== undefined && e.against}
							<p>
								<strong>{ratioText(e.rate, code(e.currency), code(e.against), num, e.tier)}</strong>
							</p>
						{/if}
						<p class="rating">
							<TierBadge tier={e.tier} plain />
							{TIER_INFO[e.tier].description}
						</p>
						<p class="source">
							Source:
							{#if e.url}
								<!-- eslint-disable svelte/no-navigation-without-resolve -->
								<a href={e.url} target="_blank" rel="noopener">{e.citation}</a>
								<!-- eslint-enable svelte/no-navigation-without-resolve -->
							{:else}{e.citation}{/if}
						</p>
					</div>
				{/if}
				{#each picked.rows as row, k (k)}
					{@const e = row.event}
					<p class="what">
						{#if e.commodity}
							{@render currency(e.to[0]!)} is valued from this year, where the app's figures for it begin.
							It is a commodity, with no lineage of its own, and was used before.
						{:else if e.kind === 'start' && e.fromData}
							{@render currency(e.to[0]!)} was in use before this year: its figures here begin in it,
							and the year it came into use isn't sourced yet.
						{:else if e.kind === 'start'}
							{@render currency(e.to[0]!)} comes into use.
						{:else if e.kind === 'end'}
							{@render currency(e.from[0]!)} goes out of use.
						{:else if e.kind === 'split'}
							{@render currency(e.from[0]!)} split into {@render listed(e.to)}.
						{:else if e.kind === 'beside'}
							{@render listed([...e.from, ...e.to])} were in use side by side; {e.from.length +
								e.to.length >
							2
								? 'none replaced another'
								: 'neither replaced the other'}.
						{:else if e.kind === 'merge'}
							{@render listed(e.from)} merged into {@render currency(e.to[0]!)}.
						{:else}
							{#each e.links as l, i (i)}{i ? '; ' : ''}{#if l.regional}{@render currency(l.to)} followed
									{@render currency(l.from)} in the region{:else}{@render currency(l.from)} was replaced
									by {@render currency(l.to)}{/if}{/each}.
						{/if}
					</p>
					<!-- Links with one rating and source together: the euro's thirteen are three blocks, not thirteen. -->
					{#each sameSource(e.links) as group, i (i)}
						{@const l = group[0]!}
						<div class="link">
							{#if group.length === 1}
								<p>
									<strong>
										{ratioText(l.ratio, code(l.from), code(l.to), num, l.tier)}
									</strong>{#if l.regional}
										(a regional successor: the next currency in the catalogue for the region. No
										source names it as the heir or gives a rate between the two, so this ratio is
										only an estimate and isn't used to convert){:else if l.alongside}
										(for reference: each converts by its own value){:else if l.informational}
										(for reference: the data doesn't cover these years yet, so it isn't used to
										convert){/if}.
								</p>
							{:else}
								<ul class="ratios">
									{#each group as g (g.from)}
										<li>
											<strong>{ratioText(g.ratio, code(g.from), code(g.to), num, g.tier)}</strong>
										</li>
									{/each}
								</ul>
								{#if l.informational}
									<p>
										For reference: the data doesn't cover these years yet, so they aren't used to
										convert.
									</p>
								{/if}
							{/if}
							<p class="rating">
								<TierBadge tier={l.tier} plain />
								{TIER_INFO[l.tier].description}
							</p>
							<p class="source">
								Source:
								{#if l.url}
									<!-- eslint-disable svelte/no-navigation-without-resolve -->
									<a href={l.url} target="_blank" rel="noopener">{l.citation}</a>
									<!-- eslint-enable svelte/no-navigation-without-resolve -->
								{:else}{l.citation}{/if}{#if l.note}. {l.note}{/if}
							</p>
						</div>
					{/each}
				{/each}
			</div>
			{#if cards.length}
				<div class="cards">
					{#each cards as card, i (card.id)}
						{#if i}<span class="becomes" aria-hidden="true">→</span>{/if}
						<CurrencyCard
							currency={card}
							summary={summary?.currencies[card.id]}
							loading={!summary && !summaryError}
							{territoryNames}
							{nameOf}
							favorite={prefs.isFavorite(card.id)}
							{selected}
							{side}
							onchoose={(s) => {
								closeCard();
								onchoose(s, card.id);
							}}
							onfavorite={() => prefs.toggleFavorite(card.id)}
							ondetails={() => {
								closeCard();
								ondetails(card.id);
							}}
							onjump={(id) => {
								closeCard();
								ondetails(id);
							}}
							onissuer={(t) => {
								closeCard();
								query = territoryName(t, territoryNames);
							}}
						/>
					{/each}
				</div>
			{/if}
		{/if}
	</div>
</Dialog>

<style>
	.search input {
		width: 100%;
		padding: 0.6rem 0.7rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
	}
	.status {
		margin: 0 0 1rem;
		color: var(--text-muted);
		font-size: 0.9rem;
		line-height: 1.45;
	}
	.retry {
		padding: 0.2rem 0.6rem;
		border: 1.5px solid var(--rule);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		cursor: pointer;
	}
	/* Sideways, where the lanes need more room than there is; the axis stays in view. */
	/* The timeline and its zoom buttons, which stay put over it. */
	.viewport {
		position: relative;
		display: flex;
		flex: 1;
		flex-direction: column;
		min-height: 0;
		margin-bottom: 1rem;
	}
	.timeline {
		flex: 1;
		min-height: 0;
		overflow: auto;
		/* The page doesn't zoom: two fingers zoom the timeline. */
		touch-action: pan-x pan-y;
	}
	.timeline.dragging {
		cursor: grabbing;
		user-select: none;
	}
	.canvas {
		display: flex;
		min-width: 100%;
	}
	.stage {
		position: relative;
		flex: none;
	}
	.zoom {
		position: absolute;
		z-index: 6;
		right: 0.75rem;
		bottom: 0.75rem;
		display: flex;
		gap: 0.35rem;
	}
	.zoom button {
		display: grid;
		place-items: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0;
		border: 1.5px solid var(--border);
		border-radius: 50%;
		background: var(--surface);
		color: var(--text);
		cursor: pointer;
	}
	.zoom button:hover:not(:disabled) {
		border-color: var(--accent);
	}
	.zoom button:disabled {
		opacity: 0.45;
		cursor: default;
	}
	.zoom svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.axis {
		position: sticky;
		z-index: 4;
		left: 0;
		flex: none;
		background: var(--surface);
	}
	.axis svg {
		position: absolute;
		inset: 0;
	}
	.spine,
	.tick {
		stroke: var(--text-muted);
		stroke-width: 1.5;
	}
	.axis .cut {
		fill: var(--surface);
	}
	.axis .stroke {
		fill: none;
		stroke: var(--text-muted);
		stroke-width: 1.5;
	}
	.axis time,
	.axis .span {
		position: absolute;
		transform: translateY(-50%);
		font-size: 0.72rem;
		line-height: 1;
		color: var(--text-muted);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	.axis .span {
		font-style: italic;
	}
	.lanes {
		position: absolute;
		top: 0;
		left: 0;
		transform-origin: 0 0;
	}
	.lines {
		position: absolute;
		top: 0;
		left: 0;
	}
	line,
	.branch {
		fill: none;
		stroke-width: 2.5;
		stroke-linecap: round;
	}
	.dotted {
		stroke-dasharray: 0.5 5;
		stroke-width: 3;
	}
	/* Into the present, past the timeline's last changeover; and back before a series' data begins. */
	.dashed {
		stroke-dasharray: 5 4;
	}
	/* A split's branches: wider, in each new currency's colour. */
	.branch.split {
		stroke-width: 3.5;
	}
	/* Over the lines, in a box so that they read clearly. */
	/* From a label set apart to its point. */
	.leader {
		fill: none;
		stroke-width: 1.25;
		opacity: 0.8;
	}
	.events {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.events li {
		position: absolute;
		z-index: 1;
		transform: translateY(-50%);
	}
	.event {
		display: block;
		padding: 0;
		border: 0;
		background: none;
		color: var(--text);
		font: inherit;
		text-align: left;
		cursor: pointer;
	}
	.box {
		display: block;
		padding: 0.1rem 0.4rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		font-size: 0.78rem;
		font-weight: 600;
		line-height: 1.3;
		/* On one line, to stay within its row; a long merge runs on over the lines. */
		white-space: nowrap;
	}
	.event:hover .box,
	.event.box:hover {
		border-color: var(--text-muted);
	}
	.event:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
		border-radius: var(--radius-sm);
	}
	/* Where a currency goes out of use: a heavy strike, in the text's colour. */
	.box .ended {
		text-decoration: line-through;
		text-decoration-thickness: 2.5px;
	}
	.box .informational {
		color: var(--text-muted);
	}
	/* A point and its box: the point first, or last where the box is to its left. */
	.joined {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}
	.joined.left {
		flex-direction: row-reverse;
	}
	.mark {
		transition: transform 0.08s ease-out;
		flex: none;
		width: var(--dot);
		height: var(--dot);
		border: 2px solid var(--surface);
		border-radius: 50%;
		background: var(--c);
		box-shadow: 0 0 0 1.5px var(--c);
	}
	.mark.through {
		width: calc(var(--dot) * 0.7);
		height: calc(var(--dot) * 0.7);
		margin-inline: calc(var(--dot) * 0.15);
		border-width: 1.5px;
	}
	.joined:hover .mark,
	.joined:focus-visible .mark {
		transform: scale(1.35);
	}
	.dots {
		position: absolute;
		inset: 0;
		z-index: 2;
		pointer-events: none;
	}
	/* Where an arrow went: a ring that widens and fades. */
	.lanes :global(.arrived) {
		animation: arrived 1.4s ease-out;
	}
	@keyframes arrived {
		from {
			box-shadow: 0 0 0 0.5rem color-mix(in srgb, var(--focus) 55%, transparent);
		}
		to {
			box-shadow: 0 0 0 1.4rem transparent;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.lanes :global(.arrived) {
			animation: none;
			outline: 2px solid var(--focus);
			outline-offset: 2px;
		}
	}
	/* To a long line's other end: a chevron on the line itself, in its colour, like an arrowhead. */
	.jump {
		position: absolute;
		z-index: 2;
		display: grid;
		place-items: center;
		width: 1rem;
		height: 1rem;
		margin: -0.5rem 0 0 -0.5rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: none;
		cursor: pointer;
	}
	/* A finger's reach. */
	.jump::after {
		content: '';
		position: absolute;
		inset: -0.35rem;
	}
	.jump svg {
		transition:
			transform 0.08s ease-out,
			stroke-width 0.08s ease-out;
		width: 1rem;
		height: 1rem;
		overflow: visible;
		fill: none;
		stroke: var(--c);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	.jump:hover svg {
		stroke-width: 2.6;
		transform: scale(1.25);
	}
	@media (prefers-reduced-motion: reduce) {
		.dot,
		.mark,
		.jump svg {
			transition: none;
		}
	}
	.jump:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	/* No wider than a lane and a little, so that neighbours' points stay apart. */
	.dot {
		transition: transform 0.08s ease-out;
		position: absolute;
		width: var(--dot);
		height: var(--dot);
		margin: calc(var(--dot) / -2) 0 0 calc(var(--dot) / -2);
		padding: 0;
		border: 2px solid var(--surface);
		border-radius: 50%;
		background: var(--c);
		box-shadow: 0 0 0 1.5px var(--c);
		cursor: pointer;
		pointer-events: auto;
	}
	/* A changeover it goes on through: smaller than where a line starts or ends. */
	.dot.through {
		width: calc(var(--dot) * 0.7);
		height: calc(var(--dot) * 0.7);
		margin: calc(var(--dot) * -0.35) 0 0 calc(var(--dot) * -0.35);
		border-width: 1.5px;
	}
	/* Half of a handover's point: the old currency's above, the new one's below. */
	/* Larger than a whole point, for a finger to choose a half. */
	.dot.half {
		width: 1.1rem;
		height: 0.55rem;
		margin: -0.55rem 0 0 -0.55rem;
		border-bottom: 0;
		border-radius: 0.55rem 0.55rem 0 0;
		box-shadow: none;
		outline-offset: 1px;
	}
	.dot.half.lower {
		margin-top: 0;
		border-top: 0;
		border-bottom: 2px solid var(--surface);
		border-radius: 0 0 0.55rem 0.55rem;
	}
	.dot.half::after {
		inset: -0.45rem -0.2rem 0;
		border-radius: 0;
	}
	.dot.half.lower::after {
		inset: 0 -0.2rem -0.45rem;
	}
	.dot.half:hover,
	.dot.half:focus-visible {
		transform: none;
	}
	/* A finger's reach. */
	.dot::after {
		content: '';
		position: absolute;
		inset: calc(-1 * var(--reach));
		border-radius: 50%;
	}
	.dot:hover,
	.dot:focus-visible {
		transform: scale(1.35);
		z-index: 1;
	}
	.dot:focus-visible {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	/* A peg, devaluation or float: a short bar across the line, in the text's colour. */
	/* As wide as its lane at most, so that marks side by side are each to be clicked. */
	.notch {
		position: absolute;
		z-index: 1;
		width: var(--notch);
		height: 0.9rem;
		margin: -0.45rem 0 0 calc(var(--notch) / -2);
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
		pointer-events: auto;
	}
	.notch::before {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: var(--bar);
		height: 3px;
		border-radius: 1.5px;
		background: var(--text);
		box-shadow: 0 0 0 1.5px var(--surface);
		transform: translate(-50%, -50%);
		transition: transform 0.08s ease-out;
	}
	.notch:hover::before,
	.notch:focus-visible::before {
		transform: translate(-50%, -50%) scale(1.35);
	}
	.tip {
		/* To the right of the dot: the lanes start at the left edge, where it would be cut off. */
		position: absolute;
		z-index: 5;
		transform: translate(0.75rem, -50%);
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-sm);
		background: var(--bar);
		color: var(--bar-text);
		font-size: 0.8rem;
		font-weight: 600;
		white-space: nowrap;
		pointer-events: none;
	}
	.about {
		grid-column: 1 / -1;
		display: grid;
		gap: 0.45rem;
		font-size: 0.88rem;
		line-height: 1.45;
	}
	.about p {
		margin: 0;
	}
	.when {
		margin: 0;
		color: var(--text-muted);
		font-size: 0.8rem;
	}
	.what {
		font-weight: 600;
	}
	.link {
		display: grid;
		gap: 0.2rem;
		padding-top: 0.45rem;
		border-top: 1px solid var(--border);
	}
	.rating,
	.source {
		color: var(--text-muted);
		font-size: 0.82rem;
	}
	.cards {
		display: flex;
		gap: 0.4rem;
		align-items: stretch;
	}
	.cards > :global(*) {
		flex: 1;
		min-width: 0;
	}
	.card-pop:popover-open {
		display: grid;
	}
	.card-pop {
		position: fixed;
		inset: auto;
		/* As wide as the flyout, never its widest content: text wraps rather than runs off. */
		grid-template-columns: minmax(0, 1fr);
		gap: 0.7rem;
		margin: 0;
		width: min(24rem, calc(100vw - 16px));
		max-height: calc(100dvh - 16px);
		overflow-y: auto;
		padding: 0.75rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		box-shadow: var(--shadow-pop);
	}
	/* A handover: the old currency's card and the new one's, side by side. */
	.card-pop.pair {
		width: min(46rem, calc(100vw - 16px));
	}
	.close-sheet {
		display: none;
	}
	.ratios {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(10.5rem, 1fr));
		gap: 0.1rem 1rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	/* A narrow screen: a sheet along the bottom, the width of the screen, that scrolls inside. */
	@media (max-width: 45.99rem) {
		.card-pop {
			inset: auto 0 0 0;
			width: 100%;
			max-height: 62dvh;
			padding: 0.9rem 0.9rem calc(0.9rem + env(safe-area-inset-bottom));
			border-width: 1.5px 0 0;
			border-radius: 0.9rem 0.9rem 0 0;
			box-shadow: 0 -0.4rem 1.6rem rgb(0 0 0 / 0.22);
			overscroll-behavior: contain;
		}
		.card-pop.pair {
			width: 100%;
		}
		.card-pop:popover-open {
			animation: sheet-up 0.2s ease-out;
		}
		/* The date and the close button stay at the top as the sheet scrolls. */
		.pop-head {
			position: sticky;
			top: -0.9rem;
			z-index: 1;
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 0.5rem;
			margin: -0.9rem -0.9rem 0;
			padding: 0.6rem 0.9rem 0.5rem;
			border-bottom: 1px solid var(--border);
			background: var(--surface);
		}
		.close-sheet {
			display: grid;
			place-items: center;
			flex: none;
			width: 2.25rem;
			height: 2.25rem;
			padding: 0;
			border: 1.5px solid var(--border);
			border-radius: 50%;
			background: var(--surface);
			color: var(--text);
		}
		.close-sheet svg {
			width: 1rem;
			height: 1rem;
			fill: none;
			stroke: currentColor;
			stroke-width: 2;
			stroke-linecap: round;
		}
		/* Two cards one above the other, each the sheet's width, not squeezed side by side. */
		.cards {
			flex-direction: column;
		}
		.becomes {
			transform: rotate(90deg);
		}
		/* A long name or citation breaks, rather than widen the sheet. */
		.about {
			overflow-wrap: anywhere;
		}
	}
	@keyframes sheet-up {
		from {
			transform: translateY(100%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.card-pop:popover-open {
			animation: none;
		}
	}
	.becomes {
		align-self: center;
		flex: none !important;
		color: var(--text-muted);
		font-size: 1.2rem;
	}
	@media (forced-colors: active) {
		line,
		.branch {
			stroke: CanvasText !important;
		}
		.dot {
			forced-color-adjust: none;
			background: CanvasText;
		}
	}
</style>
