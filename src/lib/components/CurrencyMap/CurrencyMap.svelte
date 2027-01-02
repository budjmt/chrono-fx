<script lang="ts">
	import { tick, untrack } from 'svelte';
	import Dialog from '#lib/components/primitives/Dialog.svelte';
	import CurrencyIcon from '#lib/components/primitives/CurrencyIcon.svelte';
	import CurrencyPicker from '#lib/components/CurrencyPicker/CurrencyPicker.svelte';
	import { trackScale, yearAt } from '#lib/components/YearPin/scale.js';
	import { byStatusThenName, COMMON, displayCode, type CurrencyIndex } from '#lib/data/catalog.js';
	import { loadPlaces } from '#lib/data/loader.js';
	import { colourOf, type CurrencyColour } from '#lib/domain/currency-colour.js';
	import { DIVIDED, shownIn } from '#lib/domain/leading.js';
	import { dotsOn, setApart } from '#lib/domain/stripe-colours.js';
	import { lasting } from './lasting.js';
	import { notches } from './notches.js';
	import { sizeOf, withAround, type Within } from './within.js';
	import {
		ALSO_PAID_IN,
		areasAt,
		byEntry,
		bordersFor,
		changesOf,
		currenciesAt,
		nameIn,
		onlyWhenChosen,
		shapeName,
		stateNoteAt,
		yearsOf,
		type Area,
		type MapData,
		type ShapeRef
	} from '#lib/domain/map.js';
	import { formatYear, formatYears, parsePeriod } from '#lib/domain/period.js';
	import { placesByEntry, type TimelinePlace } from '#lib/domain/place-timeline.js';
	import type { Currency, CurrencyId, Year } from '#lib/domain/types.js';
	import { territoryName } from '#lib/format/coverage.js';
	import { whenIdle } from '#lib/stores/idle.js';
	import { Layer } from '#lib/stores/layers.svelte.js';
	import type { MapProjection, Preferences } from '#lib/stores/prefs.svelte.js';
	import { prepareMap, readEra, readMap, type Today } from './ahead.js';
	import type { Shape } from './borders.js';
	import type { Label, Painted, Scene } from './draw.js';
	import MapView, { type Left } from './MapView.svelte';
	import PlaceList from './PlaceList.svelte';
	import PlaceTimeline from './PlaceTimeline.svelte';
	import { PROJECTIONS } from './projections.js';

	/**
	 * Where currencies were used, and when (docs/spec.md §4.6): one currency, or all of them, in a
	 * year chosen under the map. The lists beside it say the same in words.
	 */
	let {
		open = $bindable(false),
		id = $bindable(undefined),
		start,
		asked = 0,
		index,
		prefs,
		territoryNames,
		ondetails
	}: {
		open?: boolean;
		/** The currency shown; undefined: all. */
		id?: CurrencyId;
		/** The year to open at, the first time: from then on it is as it was left. */
		start?: Year;
		/** Changes when the currency is asked for again, to bring it into view. */
		asked?: number;
		index: CurrencyIndex;
		prefs: Preferences;
		territoryNames?: Record<string, string>;
		ondetails: (id: CurrencyId) => void;
	} = $props();

	/** The browser's Back closes the map; details opened from it lie over it, with their own steps. */
	const layer = new Layer('map', () => (open = false));
	$effect(() => {
		if (open) untrack(() => void layer.push(() => open));
	});

	const NOW = new Date().getUTCFullYear();

	// ── Data ─────────────────────────────────────────────────────────────────
	let map = $state.raw<MapData>();
	let today = $state.raw<Today>();
	/** The border files read so far, by name. */
	let files = $state.raw<Record<string, Shape[]>>({});
	let failed = $state(false);

	async function load() {
		failed = false;
		try {
			const read = await readMap();
			today ??= read.today;
			map = byEntry(read.map, (id) => index.entry(id));
		} catch {
			failed = true;
		}
	}
	$effect(() => {
		if (open && !untrack(() => map)) void load();
	});

	/** The map, or every place in a timeline or a list: the same year, and currency if one is chosen. */
	let shownAs = $state<'map' | 'timeline' | 'list'>('map');
	const HINTS = {
		map: 'Where currencies were used in one year',
		timeline: 'Every place through the years; bars that overlap were in use together',
		list: 'Every place and its money in one year'
	};
	const TITLES = { map: 'on the map', timeline: 'by place and year', list: 'by place' };
	let allPlaces = $state.raw<TimelinePlace[]>();
	let timelineFailed = $state(false);
	function loadTimeline() {
		timelineFailed = false;
		loadPlaces(fetch).then(
			(d) => (allPlaces = d.places),
			() => (timelineFailed = true)
		);
	}
	function show(as: typeof shownAs) {
		shownAs = as;
		if (as !== 'map' && !allPlaces) loadTimeline();
	}
	/** A row's name: a country's of today, whatever the year. */
	const rowName = (ref: ShapeRef) =>
		ref.startsWith('r:') ? (map?.regions[ref.slice(2)] ?? ref) : place(ref.slice(2));
	function showOnMap(ref: ShapeRef) {
		shownAs = 'map';
		const shapes = byRef.get(ref);
		if (shapes) void tick().then(() => view?.fit(shapes));
	}

	// ── The year ─────────────────────────────────────────────────────────────
	let year = $state<Year>(NOW);
	const currency = $derived(id ? index.entry(id) : undefined);
	const leftOut = (id: CurrencyId) => {
		const c = index.get(id);
		return !!c && onlyWhenChosen(c);
	};
	const account = $derived(currency?.kind === 'account');
	const alsoPaid = $derived(!!currency && ALSO_PAID_IN.has(currency.id));
	const verb = $derived(account && !alsoPaid ? 'used for reckoning' : 'used');
	const note = $derived(currency && map?.notes[currency.id]);
	const chosenUnit = $derived(account ? currency?.id : undefined);
	const timeline = $derived(
		allPlaces && placesByEntry(allPlaces, (c) => index.entry(c), chosenUnit)
	);
	const span = $derived.by((): [Year, Year] => {
		if (!map) return [NOW, NOW];
		if (currency) return yearsOf(map, currency.id, NOW) ?? [NOW, NOW];
		return [Math.min(...Object.values(map.areas).map((a) => a[0]![1])), NOW];
	});
	/** Room on the slider as on the year pickers': more for recent centuries on a long one. */
	const track = $derived(trackScale(span[0], span[1], Array(span[1] - span[0] + 1).fill('A')));
	const TICKS = 10_000;
	const along = (y: Year) =>
		((track[y - span[0]] ?? 0) + (track[y - span[0] + 1] ?? 1)) * (TICKS / 2);
	const position = $derived(along(year));
	const set = (y: Year) => (year = Math.min(span[1], Math.max(span[0], y)));
	let typed = $state<string>();
	function readYear() {
		const y = typed === undefined ? undefined : parsePeriod(typed)?.year;
		if (y !== undefined) set(y);
		typed = undefined;
	}
	/** Years on either side in the second slider, on which each has room for a fingertip's move. */
	const AROUND = 30;
	/** The year in its middle, kept while it is dragged, or it would move away under the finger. */
	let middle = $state<Year>(NOW);
	const close = $derived.by((): [Year, Year] | undefined => {
		// On so short a track the first slider is as good.
		if (span[1] - span[0] <= 3 * AROUND) return undefined;
		const around = (y: Year): [Year, Year] => {
			const from = Math.min(Math.max(span[0], y - AROUND), span[1] - 2 * AROUND);
			return [from, from + 2 * AROUND];
		};
		const kept = around(middle);
		return kept[0] <= year && year <= kept[1] ? kept : around(year);
	});
	/** Held down, a step is taken again and again. */
	let holding: ReturnType<typeof setTimeout> | undefined;
	let held = false;
	function hold(step: () => void) {
		release();
		held = false;
		const again = () => {
			held = true;
			step();
			holding = setTimeout(again, 90);
		};
		holding = setTimeout(again, 450);
	}
	const release = () => clearTimeout(holding);
	/** The click that ends holding is no step of its own. */
	const clicked = (step: () => void) => {
		if (!held) step();
		held = false;
	};
	$effect(() => {
		if (!open) release();
		return release;
	});
	const back = () => previous !== undefined && previous >= span[0] && set(previous);
	const forth = () => next !== undefined && next <= span[1] && set(next);
	const changes = $derived(map && currency ? changesOf(map, currency.id, NOW) : []);
	const previous = $derived(currency ? changes.findLast((y) => y < year) : year - 1);
	const next = $derived(currency ? changes.find((y) => y > year) : year + 1);
	function sliderKeys(e: KeyboardEvent) {
		const by = {
			ArrowLeft: -1,
			ArrowDown: -1,
			ArrowRight: 1,
			ArrowUp: 1,
			PageDown: -10,
			PageUp: 10
		}[e.key];
		if (!by) return;
		e.preventDefault();
		set(year + by);
	}

	/** Where the drawing was left, for when the map is opened again. */
	const left: Left = {};
	let options = $state(false);
	// Opened the first time, or another currency chosen: a year it was used in, with its area in view.
	let view: ReturnType<typeof MapView> | undefined = $state();
	let arrived: string | undefined;
	$effect(() => {
		if (!open || !map) return;
		const key = `${currency?.id}/${start}`;
		if (arrived === key) return;
		const first = arrived === undefined;
		arrived = key;
		untrack(() => {
			const wanted = first && start !== undefined ? start : year;
			set(first && start === undefined && !currency ? NOW : wanted);
		});
	});
	/** Bring a currency into view once its shapes are read. */
	let toFit: string | undefined;
	$effect(() => {
		if (!open) return;
		const key = currency && `${currency.id}/${asked}`;
		if (!key) {
			toFit = undefined;
			return;
		}
		if (toFit === key || !view || !borders || !painted.length) return;
		toFit = key;
		void tick().then(() => view?.fit(painted.map((p) => p.shape)));
	});

	// ── The shapes of the year ───────────────────────────────────────────────
	const era = $derived(map ? bordersFor(map, year) : undefined);
	$effect(() => {
		const e = era;
		if (!open || !e || e.file === 'today' || untrack(() => files[e.file])) return;
		readEra(e).then(
			(shapes) => (files = { ...files, [e.file]: shapes }),
			() => (failed = true)
		);
	});
	/** So near the first or last year of a file of borders, the file beside it is made ready. */
	const NEAR = 20;
	$effect(() => {
		if (!open || !map || !borders) return;
		const now = year;
		const beside = map.borders
			.flatMap((b) => [b.from - 1, (b.to ?? NOW) + 1])
			.find((y) => Math.abs(y - now) <= NEAR && y <= NOW && bordersFor(map!, y) !== era);
		if (beside === undefined) return;
		return whenIdle(() => void prepareMap(projection, beside).catch(() => {}));
	});
	/** Today's own are the borders of the time from 2012. */
	const borders = $derived(
		!era ? undefined : era.file === 'today' ? today?.territories : files[era.file]
	);
	/** States drawn in the borders of another year, as the source has none for this one: that year. */
	const borrowed = $derived.by(
		() =>
			new Map(
				used.flatMap(([, areas]) =>
					areas.flatMap(([ref, , , , as]) => (as === undefined ? [] : [[ref, as] as const]))
				)
			)
	);
	const ofTheYear = $derived((borders ?? []).filter((s) => s.from <= year && year <= s.to));
	const byRef = $derived(
		Map.groupBy(
			[
				...ofTheYear,
				...(borrowed.size ? (borders ?? []) : []).filter((s) => {
					const as = borrowed.get(s.ref);
					return as !== undefined && s.from <= as && as <= s.to;
				}),
				...(today?.territories ?? []),
				...(today?.regions ?? [])
			],
			(s) => s.ref
		)
	);

	// ── After the first drawing ──────────────────────────────────────────────
	/** The list beside the map comes once the map is there, a few rows at a time: it takes longer. */
	const ROWS = 16;
	let rows = $state(0);
	$effect(() => {
		if (!view || rows >= Math.max(used.length, 1)) return;
		const more = () => (rows += ROWS);
		if (rows) return whenIdle(more);
		// After the frame that draws the map.
		const frame = requestAnimationFrame(() => setTimeout(more));
		return () => cancelAnimationFrame(frame);
	});

	const css = ({ hue, shade, chroma = 1 }: CurrencyColour) =>
		`oklch(calc(${theme.l} + ${shade}) calc(${theme.c} * ${chroma}) ${hue})`;
	const colour = (c: Currency) => css(colourOf(c));
	let panel: HTMLElement | undefined = $state();
	/** The theme's lightness and strength of colour, as on the badges. */
	const theme = $derived.by(() => {
		const style = panel && getComputedStyle(panel);
		return {
			l: style?.getPropertyValue('--badge-l') || '0.5',
			c: style?.getPropertyValue('--badge-c') || '0.19'
		};
	});

	/** The currencies of the year with their areas: the chosen one, or all. */
	const used = $derived.by((): [Currency, Area[]][] => {
		if (!map) return [];
		if (currency) return [[currency, areasAt(map, currency.id, year)]];
		return [...currenciesAt(map, year, leftOut)]
			.map(([c, areas]): [Currency | undefined, Area[]] => [index.get(c), areas])
			.filter((x): x is [Currency, Area[]] => !!x[0])
			.sort((a, b) => byStatusThenName(a[0], b[0]));
	});
	/** Who uses each shape. */
	const users = $derived(
		Map.groupBy(
			used.flatMap(([c, areas]) =>
				areas.map(([ref, , , approximate]) => ({ ref, currency: c, approximate: !!approximate }))
			),
			(u) => u.ref
		)
	);
	/** Currencies used all over some area: a part of it where they are used only somewhere has gaps. */
	const allOver = $derived(
		new Set([...users.values()].flat().flatMap((u) => (u.approximate ? [] : [u.currency])))
	);
	/** Parts of countries that had other money than the chosen currency that year. */
	const others = $derived(
		!map || !currency
			? []
			: [...currenciesAt(map, year, leftOut).values()]
					.flat()
					.filter(([ref, , , approximate]) => ref.startsWith('r:') && !approximate)
					.map(([ref]) => ref)
					.filter((ref) => !users.has(ref))
	);
	const reach = $derived(new Map(used.map(([c, areas]) => [c, areas.length])));
	const standsIn = (p: { approximate: boolean; shape: Shape; above?: boolean }) =>
		p.approximate && !p.above && p.shape.ref.startsWith('t:');
	const painted = $derived.by((): Painted[] => {
		const all = [...users].flatMap(([ref, of]): Within<Currency>[] => {
			const { shown, approximate } = shownIn(ref, of, (c) => reach.get(c) ?? 0);
			const blank = approximate && of.some((u) => allOver.has(u.currency));
			const who = shown.map((u) => u.currency);
			return (byRef.get(ref) ?? []).map((shape) => ({ shape, who, approximate, blank }));
		});
		return withAround(all, standsIn).map(
			({ shape, who, ground, approximate, blank, part, above, over }) => {
				const own = who.map(colourOf);
				const colours = ground ? dotsOn(colourOf(ground), own) : setApart(own);
				return {
					shape,
					colours: colours.map(css),
					approximate,
					blank,
					...(ground && { ground: colour(ground) }),
					...(part && { part }),
					...(above && { above }),
					...(over && { over })
				};
			}
		);
	});
	const layered = $derived(
		[
			...painted,
			...others.flatMap((ref) =>
				(byRef.get(ref) ?? []).map((shape): Painted => ({
					shape,
					colours: [],
					approximate: false,
					blank: true
				}))
			)
		]
			// Today's country standing in for an older area goes under what is known better; then the
			// smaller over the larger, so that a colony or an enclave isn't covered.
			.sort((a, b) => +standsIn(b) - +standsIn(a) || sizeOf(b) - sizeOf(a))
	);

	// ── Layers and names ─────────────────────────────────────────────────────
	let layers = $state({ time: true, today: false, disputed: true, names: true });
	const place = (code: string) => territoryName(code, territoryNames);
	/** Today's countries that stand in for an older area say so: 1700 had no United States. */
	const standIns = $derived(new Set(painted.filter((p) => p.approximate).map((p) => p.shape.ref)));
	const nameOf = (ref: ShapeRef) => {
		if (!map) return '';
		const name = shapeName(map, ref, year, place);
		const as = borrowed.get(ref);
		if (as !== undefined) return `${name} (borders of ${formatYear(as)})`;
		return ref.startsWith('t:') && standIns.has(ref) ? `${name} (today)` : name;
	};
	const labels = $derived.by((): Label[] => {
		if (!map || !layers.names) return [];
		const label = (s: Shape, kind: Label['kind']): Label => ({
			text: nameOf(s.ref),
			at: s.centre,
			area: s.area,
			kind
		});
		const bySize = (a: Shape, b: Shape) => b.area - a.area;
		const mine = new Set(painted.map((p) => p.shape));
		// Nor is a name written for one that is covered.
		const known = painted.filter((p) => !p.approximate).map((p) => p.shape);
		const covered = new Set(
			painted
				.filter((p) => standsIn(p) && known.some((s) => s.contains(p.shape.centre)))
				.map((p) => p.shape)
		);
		/** With how many currencies it had, if several. */
		const used = (s: Shape): Label => {
			const count = users.get(s.ref)?.length ?? 0;
			const l = label(s, 'used');
			return count > 1 ? { ...l, text: `${l.text} (${count})` } : l;
		};
		return [
			...[...mine]
				.filter((s) => !covered.has(s))
				.sort(bySize)
				.map(used),
			...map.towns.flatMap(({ at, from, names }): Label[] => {
				const text = year >= from ? nameIn(names, year) : undefined;
				return text ? [{ text, at, kind: 'town' }] : [];
			}),
			...ofTheYear
				.filter((s) => !mine.has(s))
				.sort(bySize)
				.map((s) => label(s, 'state')),
			...(layers.today && era?.file !== 'today' ? [...(today?.territories ?? [])] : [])
				.sort(bySize)
				.map((s) => ({ ...label(s, 'today'), text: place(s.ref.slice(2)) })),
			{ text: 'Arctic sea ice', at: [-165, 79], area: 0.12, kind: 'state' }
		];
	});

	/** What was pointed at last, or chosen. */
	let near = $state.raw<Shape[]>([]);
	let picked = $state.raw<Shape[]>([]);
	/** What was picked is in the lower half, where the names would cover it. */
	let low = $state(false);
	/**
	 * What is there, the most telling first: a disputed area, a state of the year, one in borrowed
	 * borders, and last today's country standing in for an older area, which says least about it.
	 */
	const here = $derived.by(() => {
		const own = new Set(ofTheYear);
		const rank = (s: Shape) =>
			s.ref.startsWith('d:')
				? 0
				: own.has(s) || !(standIns.has(s.ref) || borrowed.has(s.ref))
					? 1
					: borrowed.has(s.ref)
						? 2
						: 3;
		// Last year's shapes are still drawn while this one's are read, and can be tapped.
		return (picked.length ? picked : near)
			.filter((s) => (s.from <= year && year <= s.to) || borrowed.has(s.ref))
			.toSorted((a, b) => rank(a) - rank(b) || a.area - b.area);
	});
	const contested = $derived(here.filter((s) => s.ref.startsWith('d:')));
	$effect(() => {
		void year;
		void currency;
		untrack(() => {
			near = [];
			picked = [];
		});
	});
	// Closed: no pointer is over it any more, but what was tapped stays.
	$effect(() => {
		if (!open) near = [];
	});
	/** The places pointed at, each once. */
	const hereNow = $derived.by(() => {
		const refs = [...new Set(here.map((s) => s.ref))].filter((ref) => !ref.startsWith('d:'));
		// A part of a country with money of its own speaks for itself: not the country around it.
		const part = refs.find(
			(ref) => others.includes(ref) || (ref.startsWith('r:') && !standIns.has(ref))
		);
		return (part ? [part] : refs).map((ref) => ({
			ref,
			name: nameOf(ref),
			users: users.get(ref) ?? [],
			note: map && stateNoteAt(map, ref, year),
			how: standIns.has(ref)
				? ref.startsWith('t:')
					? ' (somewhere within today’s borders)'
					: ' (somewhere within it)'
				: DIVIDED.has(ref) && (users.get(ref)?.length ?? 0) > 1
					? ' (each in a part of it)'
					: ''
		}));
	});

	/** The areas in dispute that year. */
	const disputes = $derived((today?.disputed ?? []).filter((s) => s.from <= year && year <= s.to));
	/** What was drawn last: it stays while another file of borders is read, or the map would go blank. */
	let drawn: Scene | undefined;
	const scene = $derived.by((): Scene => (borders || !drawn ? (drawn = sceneNow()) : drawn));
	const sceneNow = (): Scene => ({
		land: today ? [...today.territories, ...today.unassigned] : [],
		lakes: today?.lakes ?? [],
		ice: (today?.ice ?? []).filter(
			(s) => s.from <= Math.max(year, ICE_FROM) && Math.max(year, ICE_FROM) <= s.to
		),
		iceKnown: year >= ICE_FROM,
		states: ofTheYear.filter((s) => !users.has(s.ref) && s.ref !== 't:AQ'),
		coast: today?.levels,
		painted: layered,
		time: layers.time ? ofTheYear : [],
		today: layers.today && era?.file !== 'today' ? (today?.territories ?? []) : [],
		disputed: layers.disputed && (layers.time || layers.today) ? disputes : [],
		labels,
		chosen: here[0]
	});

	/** The currencies of what was tapped on the map: the list beside it has those alone. */
	const local = $derived.by(() => {
		if (currency || shownAs !== 'map' || !picked.length) return undefined;
		const found = hereNow.filter((p) => p.users.length);
		if (!found.length) return undefined;
		const ids = new Set(found.flatMap((p) => p.users.map((u) => u.currency.id)));
		return { name: found[0]!.name, used: used.filter(([c]) => ids.has(c.id)) };
	});

	/** What is known of a state without coins that was tapped: beside the map, its source can be followed. */
	const told = $derived(
		currency || shownAs !== 'map' || !picked.length || local
			? undefined
			: hereNow.find((p) => p.note)
	);

	const projection = $derived(prefs.settings.mapProjection);
	const sidebar = $derived(prefs.settings.mapSidebar);
	/** The sidebar slides out of the edge, or back into it: what is beside it has its new width at once. */
	let sliding = $state<'out' | 'in'>();
	function fold() {
		const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (sliding === 'in') sliding = undefined;
		else if (sidebar && !calm) sliding = 'in';
		else {
			sliding = calm ? undefined : 'out';
			prefs.update({ mapSidebar: !sidebar });
		}
	}
	/** Only then does the map take its place; also if it was cut short, as the map was closed. */
	function slid(e: AnimationEvent) {
		if (e.target !== e.currentTarget) return;
		if (sliding === 'in') prefs.update({ mapSidebar: false });
		sliding = undefined;
	}
	/** The first year with a record of the sea ice. */
	const ICE_FROM = 1850;
	/** The years a currency was used in a place without a break, whichever file has its borders. */
	function yearsHere(ref: ShapeRef) {
		const runs = map && currency ? (map.areas[currency.id] ?? []) : [];
		const name = map && borrowed.has(ref) ? shapeName(map, ref, year, place) : nameOf(ref);
		const mine = runs.filter((a) => map && shapeName(map, a[0], a[1], place) === name);
		const at = runs.find((a) => a[0] === ref && a[1] <= year && year <= (a[2] ?? Infinity))!;
		let [from, to] = [at[1], at[2]];
		for (const a of mine.toReversed())
			if (a[1] < from && (a[2] ?? Infinity) >= from - 1) from = a[1];
		for (const a of mine) if (to !== null && a[1] <= to + 1 && (a[2] ?? Infinity) > to) to = a[2];
		return { from, to };
	}
	const places = $derived(
		(used[0]?.[1] ?? [])
			.map(([ref, , , approximate]) => ({ ref, name: nameOf(ref), approximate, ...yearsHere(ref) }))
			.sort((a, b) => a.name.localeCompare(b.name, 'en'))
	);
	const title = $derived(`${currency ? currency.name : 'Currencies'} ${TITLES[shownAs]}`);
	const summary = $derived(
		currency
			? `Map of where the ${currency.name} was ${verb} in ${formatYear(year)}: ${places.map((p) => p.name).join(', ') || 'nowhere mapped'}`
			: `Map of the ${used.length} currencies used in ${formatYear(year)}`
	);
	const years = (from: Year, to: Year | null) =>
		to === null ? `${formatYear(from)}–now` : formatYears(from, to);
	const choose = (c: CurrencyId | undefined) => (id = c);
</script>

<!-- A notch for each thousand years, or ten on the second slider (the user, 2026-12-27). -->
{#snippet marks([from, to]: [Year, Year], at: (y: Year) => number)}
	{#each notches(from, to) as y (y)}
		<i class="notch" aria-hidden="true" style:--y={at(y)}></i>
	{/each}
{/snippet}

<Dialog id="map" {title} fill bind:open onclose={() => layer.pop()}>
	{#if failed && !(map && borders)}
		<p class="message" role="alert">
			The map couldn’t be loaded.
			<button type="button" onclick={() => ((files = { ...files }), (failed = false), void load())}>
				Try again
			</button>
		</p>
	{:else if !map || !today}
		<p class="message" role="status">Loading the map…</p>
	{:else}
		<div class="layout" class:folded={!sidebar} data-sliding={sliding} bind:this={panel}>
			<div class="views" role="group" aria-label="View">
				{#each [['map', 'Map'], ['timeline', 'Timeline'], ['list', 'List']] as const as [as, name] (as)}
					<button type="button" aria-pressed={shownAs === as} onclick={() => show(as)}>
						{name}
					</button>
				{/each}
				<span class="hint">{HINTS[shownAs]}</span>
			</div>
			<button
				type="button"
				class="tab"
				title={sidebar ? 'Hide the sidebar' : 'Show the sidebar'}
				aria-expanded={sidebar && sliding !== 'in'}
				aria-controls="map-sidebar"
				onclick={fold}
			>
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path d={sidebar ? 'm7.5 4.5 5.5 5.5-5.5 5.5' : 'M12.5 4.5 7 10l5.5 5.5'} />
				</svg>
				<span>{shownAs === 'map' ? 'Settings and currencies' : 'Currencies'}</span>
			</button>
			{#if shownAs !== 'map'}
				<div class="stage">
					{#if timeline && shownAs === 'list'}
						<PlaceList
							places={timeline}
							{index}
							chosen={currency?.id}
							{year}
							nameOf={rowName}
							{colour}
							onchoose={choose}
							onmap={showOnMap}
						/>
					{:else if timeline}
						<PlaceTimeline
							places={timeline}
							{index}
							chosen={currency?.id}
							{year}
							now={NOW}
							nameOf={rowName}
							{colour}
							onyear={set}
							onchoose={choose}
							onmap={showOnMap}
						/>
					{:else if timelineFailed}
						<p class="message" role="alert">
							The places couldn’t be loaded.
							<button type="button" onclick={loadTimeline}>Try again</button>
						</p>
					{:else}
						<p class="message" role="status">Loading the places…</p>
					{/if}
				</div>
			{/if}
			<!-- Kept while the timeline or the list is shown, so that it is where it was left. -->
			<div class="stage" hidden={shownAs !== 'map'}>
				<MapView
					bind:this={view}
					{left}
					{scene}
					{projection}
					label={summary}
					describedby="map-keys"
					onpoint={(at, shapes, chosen, below = false) => {
						if (chosen) [picked, low] = [shapes, below];
						else near = shapes;
					}}
				/>
				<p id="map-keys" class="visually-hidden">
					Arrow keys move the map, plus and minus zoom, 0 shows the whole world.
				</p>
				<div class="zoom" role="group" aria-label="Zoom">
					<button type="button" title="Zoom in" aria-label="Zoom in" onclick={() => view?.zoomIn()}>
						<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg>
					</button>
					<button
						type="button"
						title="Zoom out"
						aria-label="Zoom out"
						onclick={() => view?.zoomOut()}
					>
						<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12" /></svg>
					</button>
					<button
						type="button"
						title="Whole world"
						aria-label="Whole world"
						onclick={() => view?.reset()}
					>
						<svg viewBox="0 0 20 20" aria-hidden="true">
							<circle cx="10" cy="10" r="7" /><path d="M3 10h14" />
							<ellipse cx="10" cy="10" rx="3" ry="7" />
						</svg>
					</button>
					{#if currency}
						<button
							type="button"
							title="Bring its area into view"
							aria-label="Bring its area into view"
							disabled={!painted.length}
							onclick={() => view?.fit(painted.map((p) => p.shape))}
						>
							<svg viewBox="0 0 20 20" aria-hidden="true">
								<path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" />
							</svg>
						</button>
					{/if}
				</div>
				{#if !borders}<p class="loading" role="status">Loading the borders…</p>{/if}
				{#if here.length}
					<div
						class="here"
						class:kept={picked.length}
						class:top={picked.length && low}
						role="status"
					>
						{#each contested.slice(0, 2) as s (s.ref)}
							<p class="contested">
								<strong>{s.props.name}</strong>: contested {lasting({
									from: s.props.since ?? s.from,
									to: s.props.until ?? (Number.isFinite(s.to) ? s.to : undefined)
								})}
								<small>
									{s.props.named && year < s.props.named ? 'today: ' : ''}{s.props.note ??
										'listed as disputed, without details'}
									<span class="by">({s.props.by ?? 'Natural Earth, 2022'})</span>
								</small>
							</p>
						{/each}
						{#each hereNow.slice(0, 4) as p (p.ref)}
							<p>
								<strong>{p.name}</strong>{#if p.users.length}:
									{p.users.map((u) => u.currency.name).join(', ')}{p.how}{:else if p.note}:
									{p.note.text}
									<small>({p.note.source})</small>{/if}
							</p>
						{/each}
					</div>
				{/if}
			</div>

			<div class="time">
				<button
					type="button"
					class="step"
					disabled={previous === undefined || previous < span[0]}
					title={currency ? 'The change before' : 'The year before'}
					aria-label={currency ? 'The change before' : 'The year before'}
					onclick={() => clicked(back)}
					onpointerdown={(e) => e.button === 0 && hold(back)}
					onpointerup={release}
					onpointerleave={release}
					onpointercancel={release}
					oncontextmenu={(e) => held && e.preventDefault()}
				>
					<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>
				</button>
				<label class="year">
					<span class="visually-hidden">Year</span>
					<input
						type="text"
						value={typed ?? formatYear(year)}
						oninput={(e) => (typed = e.currentTarget.value)}
						onchange={readYear}
						onblur={readYear}
						onkeydown={(e) => e.key === 'Enter' && readYear()}
						autocomplete="off"
					/>
				</label>
				<button
					type="button"
					class="step"
					disabled={next === undefined || next > span[1]}
					title={currency ? 'The next change' : 'The next year'}
					aria-label={currency ? 'The next change' : 'The next year'}
					onclick={() => clicked(forth)}
					onpointerdown={(e) => e.button === 0 && hold(forth)}
					onpointerup={release}
					onpointerleave={release}
					onpointercancel={release}
					oncontextmenu={(e) => held && e.preventDefault()}
				>
					<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg>
				</button>
				<div class="tracks">
					<span class="end">{formatYear(span[0])}</span>
					<div class="track" style:--at={position / TICKS}>
						{@render marks(span, (y) => along(y) / TICKS)}
						<input
							type="range"
							min="0"
							max={TICKS}
							step="1"
							value={position}
							disabled={span[0] === span[1]}
							aria-label="Year on the map"
							aria-valuetext={formatYear(year)}
							oninput={(e) => {
								set(yearAt(track, span[0], +e.currentTarget.value / TICKS));
								middle = year;
							}}
							onkeydown={sliderKeys}
						/>
					</div>
					<span class="end">{formatYear(span[1])}</span>
					{#if close}
						<span class="end">{formatYear(close[0])}</span>
						<div class="track close" style:--at={(year - close[0]) / (close[1] - close[0])}>
							{@render marks(close, (y) => (y - close[0]) / (close[1] - close[0]))}
							<input
								type="range"
								min={close[0]}
								max={close[1]}
								step="1"
								value={year}
								aria-label="Year by year"
								aria-valuetext={formatYear(year)}
								oninput={(e) => set(+e.currentTarget.value)}
								onchange={() => (middle = year)}
								onkeydown={sliderKeys}
							/>
						</div>
						<span class="end">{formatYear(close[1])}</span>
					{/if}
				</div>
			</div>

			<aside
				id="map-sidebar"
				aria-label="Map settings and currencies"
				onanimationend={slid}
				onanimationcancel={slid}
			>
				<details class="options" hidden={shownAs !== 'map'} bind:open={options}>
					<summary>Map and borders</summary>
					<label class="field">
						Projection
						<select
							value={projection}
							onchange={(e) =>
								prefs.update({ mapProjection: e.currentTarget.value as MapProjection })}
						>
							{#each PROJECTIONS as p (p.id)}<option value={p.id}>{p.label}</option>{/each}
						</select>
						<small>{PROJECTIONS.find((p) => p.id === projection)?.hint}</small>
					</label>
					<label>
						<input type="checkbox" bind:checked={layers.time} />
						<i class="edge" aria-hidden="true"></i> Borders in {formatYear(year)}
					</label>
					<label>
						<input type="checkbox" bind:checked={layers.today} disabled={era?.file === 'today'} />
						<i class="edge modern" aria-hidden="true"></i> Today’s borders
					</label>
					<label>
						<input type="checkbox" bind:checked={layers.disputed} disabled={!disputes.length} />
						<i class="edge disputed" aria-hidden="true"></i> Areas in dispute in {formatYear(year)}
					</label>
					<label><input type="checkbox" bind:checked={layers.names} /> Names</label>
				</details>

				<div class="which">
					{#if currency}
						<CurrencyPicker
							id="map-currency"
							label="Currency on the map"
							value={currency.id}
							{index}
							filter={(c) => !!map?.areas[c.id]}
							favorites={prefs.favorites}
							recents={prefs.recents}
							common={COMMON}
							onchange={choose}
						/>
						<div class="links">
							<button type="button" onclick={() => choose(undefined)}>All currencies</button>
							<button type="button" onclick={() => ondetails(currency.id)}>Details</button>
						</div>
					{:else}
						<h3>
							{#if local}{local.name} in {formatYear(year)}{:else}{used.length} currencies in {formatYear(
									year
								)}{/if}
						</h3>
						{#if local}
							<div class="links">
								<button type="button" onclick={() => (picked = [])}>
									All {used.length} currencies
								</button>
							</div>
						{:else if told?.note}
							<p class="hint">
								<strong>{told.name}</strong>: {told.note.text}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a href={told.note.url} target="_blank" rel="noopener noreferrer">
									{told.note.source}
								</a>
							</p>
						{:else}
							<p class="hint">Choose one to see it alone, or a place on the map to see its own.</p>
						{/if}
						{#if year >= 1939 && year <= 1945 && shownAs === 'map'}
							<p class="hint">
								Most occupied countries keep their own borders in this source; Estonia, Latvia and
								Lithuania are in the Soviet Union from 1940.
							</p>
						{/if}
					{/if}
				</div>

				<div class="list">
					{#if currency}
						{#if currency.issuedBy}<p class="hint">Issued by {currency.issuedBy.text}.</p>{/if}
						{#if account}
							<p class="hint">
								A unit of account: for reckoning sums, {alsoPaid
									? 'though people also paid in it'
									: 'not for paying them'}.
								{#if note}
									{note.text}
									<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
									<a href={note.url} target="_blank" rel="noopener noreferrer">{note.source}</a>
								{/if}
							</p>
						{:else if note}
							<p class="hint">
								{note.text}
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a href={note.url} target="_blank" rel="noopener noreferrer">{note.source}</a>
							</p>
						{/if}
						<h3>{account && !alsoPaid ? 'Used for reckoning' : 'Used'} in {formatYear(year)}</h3>
						{#if places.length}
							<ul class="places">
								{#each places as p (p.ref)}
									<li>
										<i
											class="key"
											class:dotted={p.approximate}
											style:--fill={colour(currency)}
											aria-hidden="true"
										></i>
										<span>
											{p.name}
											<small>
												{years(p.from, p.to)}{p.approximate ? '; exact area not mapped' : ''}
											</small>
										</span>
									</li>
								{/each}
							</ul>
						{:else}
							<p class="hint">No area is mapped for this year.</p>
						{/if}
					{:else}
						<ul class="all">
							{#each local?.used ?? used.slice(0, rows) as [c, areas] (c.id)}
								<li>
									<button type="button" onclick={() => choose(c.id)}>
										<CurrencyIcon currency={c} view="inside" size="1.9rem" />
										<i class="key" style:--fill={colour(c)} aria-hidden="true"></i>
										<span>
											{c.name}
											<span class="code">{displayCode(c.id)}</span>
											<small>
												{areas
													.slice(0, 3)
													.map(([ref]) => nameOf(ref))
													.join(', ')}{areas.length > 3 ? ` and ${areas.length - 3} more` : ''}
											</small>
										</span>
									</button>
									<button
										type="button"
										class="about"
										title="Details of {c.name}"
										aria-label="Details of {c.name}"
										onclick={() => ondetails(c.id)}
									>
										<svg viewBox="0 0 20 20" aria-hidden="true">
											<circle cx="10" cy="10" r="7.5" /><path d="M10 9v5M10 6.2v.1" />
										</svg>
									</button>
								</li>
							{/each}
						</ul>
					{/if}
				</div>
			</aside>

			<footer>
				{#if shownAs !== 'map'}
					<span><i class="key" aria-hidden="true"></i> used all over the place, or nearly</span>
					<span>
						<i class="key dotted" aria-hidden="true"></i> in a part of it, or somewhere within it
					</span>
					<span>
						{#if shownAs === 'timeline'}Outlined: in use in {formatYear(year)}.{/if} Rows are today’s
						countries and territories, and some areas named apart; a row says nothing about status.
					</span>
				{:else}
					<span><i class="key" aria-hidden="true"></i> used here</span>
					<span><i class="key dotted" aria-hidden="true"></i> somewhere within these borders</span>
					<span class="outlined">
						<i class="edge disputed" aria-hidden="true"></i> in dispute
					</span>
				{/if}
				{#if !currency && shownAs === 'map'}
					<span><i class="key several" aria-hidden="true"></i> several currencies</span>
					<span><b>(2)</b> how many there</span>
					<span><i class="key unlisted" aria-hidden="true"></i> money not in the app</span>
					<span><i class="key none" aria-hidden="true"></i> no state known</span>
				{/if}
				{#if map && shownAs === 'map'}
					<details class="notes">
						<summary>Sources and notes</summary>
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<div>
							{#snippet from(id: string)}
								{@const it = map!.sources.find((x) => x.id === id)}
								{#if it}<a href={it.url} target="_blank" rel="noopener noreferrer">
										{it.name}
									</a>{/if}
							{/snippet}
							<p>
								Colours show which money was used, not whose land it is, nor where every coin went.
								Dots: somewhere within these borders, on the colour of any money used all over them;
								often today’s, as those of the time aren’t known. Dashes: in dispute that year,
								whatever its colour.
							</p>
							<p>
								Where several currencies were in use, bands show them, or dots of several colours:
								three at most, and the number after a name counts them all. Darker grey is a state
								whose money isn’t in the app’s data, or that had no coins: where that is known, the
								state says so when it is pointed at. The palest land has no state in this source
								either.
							</p>
							<p>
								Borders before 1886: {@render from('cliopatria')} (CC BY 4.0), and for the thirteen colonies
								{@render from('newberry')}; 1886–2011: {@render from('cshapes')} (CC BY-NC-SA 4.0); since,
								and today’s: {@render from('natural-earth')}. Simplified; the older a border, the
								rougher it is. Arctic sea ice: a typical September of each decade from the 1850s ({@render from(
									'sibt1850'
								)}, {@render from('nsidc')}); in earlier years that of the 1850s, paler, as nothing
								is known of theirs.
							</p>
							<p>
								Coasts are today’s in every year. In early years some were different, above all in
								southern Iraq.
							</p>
						</div>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					</details>
				{:else}
					<span class="source">
						Colours show which money was used, not whose land it is, nor where every coin went.
					</span>
				{/if}
			</footer>
		</div>
	{/if}
</Dialog>

<style>
	.message {
		padding: 1.5rem;
	}
	.layout {
		--side: 19.5rem;
		/* The dialog's margin over and under what it has. */
		--above: 1rem;
		flex: 1;
		min-height: 0;
		display: grid;
		grid-template:
			'views tab aside' auto 'stage tab aside' minmax(0, 1fr)
			'time tab aside' auto 'foot tab aside' auto / minmax(0, 1fr)
			auto var(--side);
	}
	/* Without the sidebar, all of the width is the map's. */
	.layout.folded {
		grid-template:
			'views tab' auto 'stage tab' minmax(0, 1fr) 'time tab' auto 'foot tab' auto / minmax(0, 1fr)
			auto;
	}
	.folded aside {
		display: none;
	}
	/* It sticks out of the sidebar, or of the edge of the dialog where that is folded away. */
	.tab {
		grid-area: tab;
		align-self: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.5rem;
		margin-left: 0.6rem;
		padding: 0.7rem 0.15rem;
		border: 1.5px solid var(--rule);
		border-right: 0;
		border-radius: var(--radius-sm) 0 0 var(--radius-sm);
		background: var(--surface-2);
		font-size: 0.875rem;
		cursor: pointer;
	}
	.folded .tab {
		/* Over the dialog's own margin. */
		margin-right: -1rem;
	}
	.tab:hover {
		background: var(--ink);
		color: var(--ink-contrast);
	}
	.tab span {
		writing-mode: vertical-rl;
		rotate: 180deg;
	}
	.tab svg {
		width: 1.1rem;
		height: 1.1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
	}
	[data-sliding='out'] :is(aside, .tab) {
		animation: slide 0.2s ease-out;
	}
	[data-sliding='in'] :is(aside, .tab) {
		animation: slide 0.2s ease-in reverse forwards;
	}
	@keyframes slide {
		from {
			transform: translateX(calc(var(--side) + 1rem));
		}
	}
	.views {
		grid-area: views;
		display: flex;
		/* What it shows goes under the buttons where large text leaves it no room beside them. */
		flex-wrap: wrap;
		align-items: center;
		row-gap: 0.3rem;
		padding-bottom: 0.6rem;
	}
	.views button {
		padding: 0.35rem 0.9rem;
		border: 1.5px solid var(--rule);
		background: var(--surface);
		cursor: pointer;
	}
	.views button + button {
		border-left: 0;
	}
	.views button[aria-pressed='true'] {
		background: var(--ink);
		color: var(--ink-contrast);
	}
	.views button:last-of-type {
		margin-right: 0.8rem;
	}
	.views .hint {
		flex: 1 1 8rem;
		min-width: 0;
	}
	[hidden] {
		display: none;
	}
	.stage {
		grid-area: stage;
		position: relative;
		min-height: 0;
		border: 1.5px solid var(--border);
		overflow: hidden;
	}
	aside {
		grid-area: aside;
		min-height: 0;
		/* The whole of that side, over the dialog's own margin. */
		margin: calc(-1 * var(--above)) -1rem calc(-1 * var(--above)) 0;
		padding: var(--above) 0.8rem 0 0.9rem;
		border-left: 1.5px solid var(--rule);
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}
	h3 {
		margin: 0 0 0.35rem;
		font-size: 1rem;
	}
	.hint,
	small {
		color: var(--text-muted);
		font-size: 0.8125rem;
	}
	.hint {
		margin: 0;
	}
	.list .hint {
		margin-bottom: 0.6rem;
	}
	.links {
		display: flex;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}
	button {
		font: inherit;
		color: inherit;
		/* Two quick taps on “Zoom in” are two steps, not a magnified page. */
		touch-action: manipulation;
	}
	.links button,
	.message button {
		padding: 0.35rem 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		cursor: pointer;
	}
	.links button:hover {
		border-color: var(--rule);
	}
	.list {
		flex: 1;
		min-height: 0;
		overflow: auto;
	}
	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}
	small {
		display: block;
	}
	.code {
		font-family: var(--mono);
		font-size: 0.85rem;
		font-weight: 600;
		white-space: nowrap;
	}
	.places li {
		display: flex;
		gap: 0.55rem;
		padding: 0.3rem 0;
	}
	/* Rows out of view aren't laid out. */
	.all li {
		display: flex;
		align-items: center;
		content-visibility: auto;
		contain-intrinsic-size: auto 3.4rem;
	}
	.all button:first-child {
		flex: 1;
		min-width: 0;
		display: flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.35rem 0.25rem;
		border: 0;
		background: none;
		text-align: left;
		cursor: pointer;
	}
	.all .about {
		flex: none;
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0;
		border: 0;
		background: none;
		color: var(--text-muted);
		cursor: pointer;
	}
	.about svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		/* Or the i's dot, a line of no length to speak of, isn't there. */
		stroke-linecap: round;
	}
	.all button:hover {
		background: var(--surface-2);
	}
	.key {
		flex: none;
		display: inline-block;
		width: 1rem;
		height: 1rem;
		margin-top: 0.15rem;
		border: 1px solid var(--border);
		background: var(--fill, var(--text-muted));
	}
	.key.dotted {
		background:
			radial-gradient(circle at 25% 25%, var(--fill, var(--text-muted)) 1.1px, transparent 1.4px) 0
				0 / 5px 5px,
			radial-gradient(circle at 75% 75%, var(--fill, var(--text-muted)) 1.1px, transparent 1.4px) 0
				0 / 5px 5px,
			color-mix(in srgb, var(--fill, var(--text-muted)) 35%, var(--surface-2));
	}
	.key.unlisted {
		background: color-mix(in srgb, var(--text) 13%, var(--surface-2));
	}
	.key.none {
		background: var(--surface-2);
	}
	.key.several {
		background: linear-gradient(
			45deg,
			var(--tier-c) 43%,
			var(--surface) 43% 57%,
			var(--tier-b) 57%
		);
	}
	.options {
		flex: none;
		border-bottom: 1.5px solid var(--border);
		padding-bottom: 0.6rem;
	}
	.options summary {
		cursor: pointer;
		font-weight: 600;
	}
	.options label {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.45rem;
		padding: 0.25rem 0;
	}
	.options small {
		flex-basis: 100%;
	}
	select,
	.year input {
		font: inherit;
		color: inherit;
		background: var(--surface);
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		padding: 0.3rem 0.45rem;
	}
	.edge {
		display: inline-block;
		vertical-align: middle;
		width: 1.4rem;
		border-top: 1.5px solid var(--text);
	}
	.outlined .edge {
		align-self: center;
	}
	.edge.modern {
		border-top: 1.5px dashed var(--accent);
	}
	.edge.disputed {
		border-top: 2px dashed var(--accent-2);
	}
	.zoom {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		display: grid;
		border: 1.5px solid var(--rule);
		background: var(--surface);
	}
	.zoom button,
	.step {
		display: grid;
		place-items: center;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0;
		border: 0;
		background: none;
		cursor: pointer;
	}
	.zoom button + button {
		border-top: 1px solid var(--border);
	}
	.zoom button:hover:enabled,
	.step:hover:enabled {
		background: var(--surface-2);
	}
	button:disabled {
		opacity: 0.4;
		cursor: default;
	}
	.zoom svg,
	.step svg {
		width: 1.2rem;
		height: 1.2rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
	}
	.here,
	.loading {
		position: absolute;
		left: 0.6rem;
		bottom: 0.6rem;
		max-width: min(24rem, calc(100% - 1.2rem));
		margin: 0;
		padding: 0.45rem 0.7rem;
		border: 1.5px solid var(--border);
		background: var(--surface);
		font-size: 0.875rem;
		pointer-events: none;
	}
	/* Beside the zoom buttons. */
	.here.top {
		top: 0.6rem;
		bottom: auto;
		max-width: min(24rem, calc(100% - 4.4rem));
	}
	.here.kept {
		border-color: var(--rule);
	}
	.here p {
		margin: 0;
	}
	.here .contested + p {
		margin-top: 0.35rem;
	}
	.contested .by {
		color: var(--text-muted);
		white-space: nowrap;
	}
	.contested strong {
		text-decoration: underline 2px dashed var(--accent-2);
		text-underline-offset: 0.2em;
	}
	.time {
		grid-area: time;
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.5rem 0;
	}
	.step {
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
	}
	.year input {
		width: 6.2rem;
		height: 2.4rem;
		text-align: center;
		font-weight: 600;
	}
	/* All the years, and below them the ones around the year chosen. */
	.tracks {
		flex: 1;
		min-width: 0;
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: 0 0.5rem;
	}
	/*
	 * Drawn alike in every browser, or the notches would stand beside their years: a browser's own
	 * thumb has a width of its own, and its middle goes from half of that to as far from the end.
	 */
	.track {
		--thumb: 1rem;
		--fill: var(--accent);
		position: relative;
		min-width: 0;
	}
	.track.close {
		--fill: var(--text-muted);
	}
	.track input {
		position: relative;
		display: block;
		width: 100%;
		height: 1.9rem;
		margin: 0;
		background: none;
		appearance: none;
		touch-action: pan-y;
	}
	.track::before {
		content: '';
		position: absolute;
		inset: calc(50% - 0.25rem) 0 auto;
		box-sizing: border-box;
		height: 0.5rem;
		border: 1px solid var(--rule);
		border-radius: 0.25rem;
		background: linear-gradient(var(--fill) 0 0) 0 /
			calc(var(--thumb) / 2 + var(--at) * (100% - var(--thumb))) no-repeat var(--surface-2);
	}
	.track input::-webkit-slider-runnable-track {
		height: 1.9rem;
		background: none;
	}
	.track input::-moz-range-track {
		height: 1.9rem;
		background: none;
	}
	.track input::-webkit-slider-thumb {
		appearance: none;
		width: var(--thumb);
		height: var(--thumb);
		margin-top: calc((1.9rem - var(--thumb)) / 2);
		border: 0;
		border-radius: 50%;
		background: var(--fill);
	}
	.track input::-moz-range-thumb {
		width: var(--thumb);
		height: var(--thumb);
		border: 0;
		border-radius: 50%;
		background: var(--fill);
	}
	.notch {
		position: absolute;
		top: calc(50% + 0.25rem);
		left: calc(var(--thumb) / 2 + var(--y) * (100% - var(--thumb)));
		height: 0.4rem;
		margin-left: -0.75px;
		/* A border is as wide on every pixel grid; a box this narrow was wider at some years. */
		border-left: 1.5px solid var(--text-muted);
		pointer-events: none;
	}
	@media (forced-colors: active) {
		.track::before,
		.notch,
		.track input::-webkit-slider-thumb {
			forced-color-adjust: none;
		}
		.track,
		.track.close {
			--fill: Highlight;
		}
		.notch {
			border-color: CanvasText;
		}
	}
	.end {
		color: var(--text-muted);
		font-size: 0.8125rem;
		white-space: nowrap;
	}
	footer {
		grid-area: foot;
		display: flex;
		flex-wrap: wrap;
		gap: 0.2rem 1.1rem;
		padding-top: 0.4rem;
		border-top: 1px solid var(--border);
		color: var(--text-muted);
		font-size: 0.8125rem;
	}
	footer > span:not(.source) {
		display: inline-flex;
		gap: 0.4rem;
	}
	/* Over the map, which keeps its size. */
	.notes {
		position: relative;
		margin-left: auto;
	}
	.notes summary {
		cursor: pointer;
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	.notes div {
		position: absolute;
		right: 0;
		bottom: calc(100% + 0.5rem);
		z-index: 1;
		width: min(36rem, calc(100vw - 4rem));
		max-height: 60dvh;
		overflow: auto;
		padding: 0.7rem 0.9rem;
		border: 1.5px solid var(--rule);
		background: var(--surface);
		box-shadow: var(--shadow-pop);
	}
	.notes p {
		margin: 0;
	}
	.notes p + p {
		margin-top: 0.5rem;
	}
	/* A tablet on its side, or a small window: the map before the lists beside it. */
	@media (max-width: 80rem) {
		.layout {
			--side: 15.5rem;
		}
		.tab {
			margin-left: 0.35rem;
		}
		.views {
			padding-bottom: 0.4rem;
		}
		.time {
			padding: 0.2rem 0;
		}
		footer {
			gap: 0.1rem 0.8rem;
			margin-bottom: -0.5rem;
			padding-top: 0.25rem;
		}
	}
	@media (max-height: 30rem) {
		.layout {
			--above: 0.5rem;
		}
	}
	/* A phone, or a tablet held upright: the map first, then the year, then the lists, all scrolling together. */
	@media (max-width: 50rem), (max-width: 70rem) and (orientation: portrait) {
		.layout {
			display: flex;
			flex-direction: column;
			gap: 0.6rem;
			overflow: auto;
		}
		.stage {
			flex: none;
			height: min(64dvh, 100vw);
		}
		.time {
			padding: 0;
		}
		.time {
			flex-wrap: wrap;
			justify-content: center;
		}
		/* A finger has the whole width. */
		.tracks {
			flex-basis: 100%;
		}
		.track input {
			height: 2.4rem;
		}
		/* There is no side here: what it has is under the map, and scrolls with it. */
		.tab {
			display: none;
		}
		aside,
		.folded aside {
			display: flex;
			flex: none;
			margin: 0;
			padding: 0;
			border: 0;
		}
		footer {
			margin: 0;
		}
		.list {
			overflow: visible;
		}
		.notes {
			margin-left: 0;
		}
		.notes[open] {
			flex-basis: 100%;
		}
		.notes div {
			position: static;
			width: auto;
			max-height: none;
			margin-top: 0.4rem;
			box-shadow: none;
		}
	}
</style>
