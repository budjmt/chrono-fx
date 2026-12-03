<script lang="ts">
	import { onMount, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import ConversionSide from '#lib/components/ConversionSide/ConversionSide.svelte';
	import { hueFor } from '#lib/components/primitives/GlyphBadge.svelte';
	import { SPRITE_URL, useSprite } from '#lib/components/primitives/icons.svelte.js';
	import CurrencyPicker from '#lib/components/CurrencyPicker/CurrencyPicker.svelte';
	import Explanation from '#lib/components/Explanation/Explanation.svelte';
	import ButtonGroup from '#lib/components/primitives/ButtonGroup.svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import Emblem from '#lib/components/Brand/Emblem.svelte';
	import Wordmark from '#lib/components/Brand/Wordmark.svelte';
	import PinButton from '#lib/components/YearPin/PinButton.svelte';
	import CurrencyActions from '#lib/components/ConversionSide/CurrencyActions.svelte';
	import InflationPrompt from '#lib/components/YearPin/InflationPrompt.svelte';
	import DayCalendar from '#lib/components/YearPin/DayCalendar.svelte';
	import MonthRow from '#lib/components/YearPin/MonthRow.svelte';
	import PickerDisclosure from '#lib/components/YearPin/PickerDisclosure.svelte';
	import YearPin, {
		type SliderMark,
		type SliderSpan
	} from '#lib/components/YearPin/YearPin.svelte';
	import { repegs } from '#lib/domain/pegs.js';
	import ReliabilityGuide from '#lib/components/References/ReliabilityGuide.svelte';
	import SourcesPanel from '#lib/components/References/SourcesPanel.svelte';
	import { bestTierIn } from '#lib/data/browse.js';
	import {
		COMMON,
		CurrencyIndex,
		displayCode,
		firstYear,
		isValidIn,
		listName
	} from '#lib/data/catalog.js';
	import { coveredRange } from '#lib/domain/coverage.js';
	import {
		formatDate,
		formatPeriod,
		monthName,
		parsePeriod,
		SLIDER_FIRST_YEAR,
		type Period
	} from '#lib/domain/period.js';
	import { compareReliability, stepsAt, TIER_INFO } from '#lib/domain/reliability.js';
	import type { Currency, CurrencyId, RateSnapshot, Tier, Year } from '#lib/domain/types.js';
	import { meetsTier } from '#lib/format/coverage.js';
	import {
		AMOUNT_STYLES,
		hasOwnStyle,
		isIsoCode,
		moneyOf,
		NON_ISO_NOTE,
		subunitNote
	} from '#lib/format/currency.js';
	import { describeFailure } from '#lib/format/failure.js';
	import {
		editableAmount,
		moneyParts,
		formatPercentChange,
		type MoneyParts
	} from '#lib/format/number.js';
	import { comparisonOf, describeLinkProblem, substitutionNotes } from '#lib/format/summary.js';
	import type { Side } from '#lib/stores/converter.svelte.js';
	import { browserStorage, Preferences, type Settings as Prefs } from '#lib/stores/prefs.svelte.js';
	import { AppSession } from '#lib/stores/session.svelte.js';
	import { rangesAt, ratingKey, resultSummary, type WhyContext } from '#lib/format/why.js';
	import WhyList from '#lib/components/primitives/WhyList.svelte';
	import { setCurrencyLinks } from '#lib/components/primitives/currency-links.js';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';
	import { CurrencyNames } from '#lib/format/currency-links.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// The catalog is static for the page's lifetime; rates may refresh after load.
	// svelte-ignore state_referenced_locally
	const index = new CurrencyIndex(data.catalog.currencies);
	// svelte-ignore state_referenced_locally
	const session = new AppSession(index, data.rates);
	const conv = session.conv;
	// svelte-ignore state_referenced_locally
	useSprite(data.catalog.sprite);
	/** Favorites, recents, last conversion and settings, from this browser (U5, U9). */
	const prefs = new Preferences();
	let browserLocale = $state<string>();

	const fromCurrency = $derived(index.get(conv.from));
	const toCurrency = $derived(index.get(conv.to));
	/** The code each side converts with: its year's, for a currency known by several. */
	const fromEra = $derived(index.get(conv.era('from')) ?? fromCurrency);
	const toEra = $derived(index.get(conv.era('to')) ?? toCurrency);
	const empty = $derived(conv.text.trim() === '');
	const pinText = (side: Side) => {
		const p = conv.pin(side);
		return p ? formatPeriod(p) : 'today';
	};
	const invalid = $derived(!empty && Number.isNaN(conv.parsed));

	/**
	 * The price year, after the code so it can't be read as part of the amount ("₹24.04 INR at
	 * 2000 prices", as statistical offices write "USD, 2015 prices"): "at today’s prices" for an
	 * unpinned side when the other is pinned; nothing when neither is.
	 */
	const when = (p?: Period) =>
		p
			? `at ${formatPeriod(p)} prices`
			: conv.fromYear !== undefined || conv.toYear !== undefined
				? 'at today’s prices'
				: '';

	/** "$100.00 USD at 1970 prices": the amount as the locale writes money, the code, the year. */
	const money = (c: Currency, v: number, p?: Period) => ({
		value: moneyParts(v, moneyOf(c, p?.year, prefs.settings.amountStyle), conv.locale),
		drawn: !!c.drawn,
		id: c.id,
		code: displayCode(c.id),
		iso: isIsoCode(c),
		when: when(p)
	});

	const summary = $derived.by(() => {
		const a = conv.amounts;
		if (!a || !fromEra || !toEra) return undefined;
		return {
			from: money(fromEra, a.from, conv.pin('from')),
			to: money(toEra, a.to, conv.pin('to'))
		};
	});

	/** How an amount typed in the other decimal convention was read ("1,5" in English). */
	const readingNote = $derived.by(() => {
		const r = conv.reading;
		if (!r.guessed || Number.isNaN(r.value)) return undefined;
		return `Read “${conv.text.trim()}” as ${editableAmount(r.value, conv.locale)}.`;
	});

	// ── History (M2): loaded on demand ─────────────────────────────────────────
	$effect(() => session.syncHistory());
	$effect(() => session.syncMonthly());
	$effect(() => session.checkLinkMonths());

	/**
	 * Slider coverage per side (U2), from SLIDER_FIRST_YEAR to the current year. Each side is
	 * shaded by its own data alone: its years converted against the other currency today, so
	 * moving one slider never reshades the other. A conversion between two pinned years uses
	 * only data both sweeps cover, so it is rated at least as well as the weaker side.
	 */
	/**
	 * The slider's marks for a side's currency: its changeovers (cited lineage: its own code
	 * changes, what it became, and its main predecessor) and the years its fixed rate was reset
	 * (read from its exchange-rate series, for each of its codes over that code's years).
	 */
	function marksFor(side: Side): SliderMark[] {
		const h = conv.history;
		const entry = side === 'from' ? fromCurrency : toCurrency;
		if (!h || !entry) return [];
		const codes = entry.eras ? entry.eras.map((e) => e.id) : [entry.id];
		const own = new Set(codes);
		const name = (id: CurrencyId) => {
			const c = index.get(id);
			return c && isIsoCode(c) ? displayCode(id) : (c?.name ?? id);
		};
		const num = (n: number) => n.toLocaleString(conv.locale, { maximumSignificantDigits: 6 });
		const short = (n: number) => n.toLocaleString(conv.locale, { maximumSignificantDigits: 4 });
		const marks: SliderMark[] = [];
		const preds = h.lineage.filter((l) => own.has(l.to) && !own.has(l.from));
		for (const l of h.lineage) {
			const internal = own.has(l.from) && own.has(l.to);
			const out = own.has(l.from) && !own.has(l.to);
			// Its main predecessor only (the euro's ECU, not every national currency).
			const into = preds.includes(l) && (l.primary || preds.length === 1);
			if (!internal && !out && !into) continue;
			marks.push({
				year: Number(l.date.slice(0, 4)),
				kind: 'changeover',
				text: `${num(l.ratio)} ${name(l.from)} became 1 ${name(l.to)}`
			});
		}
		codes.forEach((id, i) => {
			const first = entry.eras?.[i]?.from ?? SLIDER_FIRST_YEAR;
			const next = entry.eras?.[i + 1]?.from;
			const last = next === undefined ? conv.currentYear : next - 1;
			for (const p of repegs(h, id, Math.max(first, SLIDER_FIRST_YEAR), last))
				marks.push({
					year: p.year,
					kind: 'repeg',
					// Quoted per unit of the stronger currency: "1 GBP = 4.031 USD → 2.801 USD".
					text:
						p.before >= 1
							? `1 ${name(p.anchor)} = ${short(p.before)} ${name(id)} → ${short(p.after)} ${name(id)}`
							: `1 ${name(id)} = ${short(1 / p.before)} ${name(p.anchor)} → ${short(1 / p.after)} ${name(p.anchor)}`
				});
		});
		// Changes of the symbol in daily use (cited: SYMBOLS_BEFORE, SIGNS_SINCE).
		for (const id of codes) {
			const c = index.get(id);
			if (!c) continue;
			const shown = (sym: string | undefined) => sym ?? 'none';
			const before = c.symbolsBefore ?? [];
			before.forEach((e, i) => {
				const next = before[i + 1]?.symbol ?? c.symbol;
				marks.push({
					year: e.until + 1,
					kind: 'symbol',
					text: `${name(id)} written ${shown(next)}, not ${shown(e.symbol)}`
				});
			});
			if (c.sign?.since !== undefined)
				marks.push({
					year: c.sign.since,
					kind: 'symbol',
					text: `${name(id)} written ${c.sign.char}, not ${shown(c.symbol)}`
				});
		}
		return marks.sort((a, b) => a.year - b.year);
	}
	// ── High inflation (F11) ────────────────────────────────────────────────────
	const economyNameOf = (id: string) => conv.history?.economies[id]?.name ?? id;

	/**
	 * Its periods of high inflation, told: "Prices rose fastest in July 1989: by 197% in a month."
	 * Years with months to choose from are apart from those without.
	 */
	function spansFor(side: Side): SliderSpan[] {
		return conv.episodesOf(side).flatMap((e) => {
			const text = e.peak
				? `high inflation in ${economyNameOf(e.economy)}, fastest in ${formatPeriod(parsePeriod(e.peak.month)!)} (${formatPercentChange(e.peak.rate, conv.locale)} in the month)`
				: `high inflation in ${economyNameOf(e.economy)}`;
			const [a, b] = e.months?.map((m) => parsePeriod(m)!.year) ?? [e.to + 1, e.to];
			return [
				{ from: e.from, to: a! - 1, months: false, text },
				{ from: a!, to: b!, months: true, text },
				{ from: b! + 1, to: e.to, months: false, text }
			].filter((s) => s.from <= s.to);
		});
	}
	const fromSpans = $derived(conv.fromYear !== undefined && conv.history ? spansFor('from') : []);
	const toSpans = $derived(conv.toYear !== undefined && conv.history ? spansFor('to') : []);

	/** What the month row and the prompt below a side's slider show; undefined in calm years. */
	function inflationFor(side: Side) {
		const year = side === 'from' ? conv.fromYear : conv.toYear;
		const e = conv.episode(side);
		if (year === undefined || !e) return undefined;
		const cov = side === 'from' ? fromCoverage : toCoverage;
		const s = e.stableYear;
		const then = s === undefined ? undefined : conv.codeIn(side, s);
		return {
			economy: economyNameOf(e.economy),
			from: e.from,
			to: e.to,
			months: conv.monthsOn(side).length > 0,
			yearTier: cov?.tiers[year - cov.min] ?? null,
			// Only a year this side can be converted in; named when its money was another.
			stable:
				s !== undefined && cov?.tiers[s - cov.min]
					? {
							year: s,
							...(then && then !== conv.codeIn(side, year)
								? { currency: { id: then, name: nameOf(then) } }
								: {})
						}
					: undefined
		};
	}
	const nameOf = (id: CurrencyId) => {
		const c = index.get(id);
		return c ? listName(c) : id;
	};
	// Any currency named on the page opens its details.
	setCurrencyLinks({
		names: new CurrencyNames(index),
		nameOf,
		open: (id) => void browse(conv.edited, id)
	});
	/** What this conversion's own notes are about. */
	const near = $derived([conv.from, conv.to]);
	const fromInflation = $derived(inflationFor('from'));
	const toInflation = $derived(inflationFor('to'));

	const fromMarks = $derived(conv.fromYear !== undefined ? marksFor('from') : []);
	const toMarks = $derived(conv.toYear !== undefined ? marksFor('to') : []);

	function coverage(side: Side) {
		if (!conv.history || !conv.lineage) return undefined;
		const sweep = conv.sweep(side, SLIDER_FIRST_YEAR, conv.currentYear, {
			otherYear: undefined
		});
		const covered = coveredRange(sweep.tiers, SLIDER_FIRST_YEAR);
		const range = covered ?? [conv.currentYear, conv.currentYear];
		// The track covers the currency's whole use (the som from 1993), with years before its
		// data shaded "No data", not only the years with data.
		const entry = side === 'from' ? fromCurrency : toCurrency;
		const first = entry && firstYear(entry);
		const start = Math.max(SLIDER_FIRST_YEAR, Math.min(range[0], first ?? range[0]));
		const tiers = sweep.tiers.slice(start - SLIDER_FIRST_YEAR);
		const results = sweep.results.slice(start - SLIDER_FIRST_YEAR);
		return {
			tiers,
			min: start,
			/** The first year with data, where a year without any is moved to. */
			dataMin: range[0],
			/** Some year has data (otherwise there is nowhere better to move the year to). */
			covered: !!covered,
			/** Which years have `tier`, and why (computed when a legend flyout opens). */
			explain: (tier: Tier | null) =>
				rangesAt(
					tier,
					start,
					tiers,
					results.map((r) => (r.ok && r.tier === tier ? ratingKey(r, why) : undefined))
				)
		};
	}
	// Depend on whether a side is pinned, not on its year, so dragging a slider doesn't recompute
	// every year's conversion (tiersByYear never reads the side's own year).
	const fromPinned = $derived(conv.fromYear !== undefined);
	const toPinned = $derived(conv.toYear !== undefined);
	const fromCoverage = $derived(fromPinned ? coverage('from') : undefined);
	const toCoverage = $derived(toPinned ? coverage('to') : undefined);

	// A new currency (on either side) can leave a pinned year outside the years it has data
	// for: move the year to the nearest covered one rather than leave the slider stranded. Only
	// after a change made here: a year from a link is kept, and explained if it can't be used.
	const moved = { from: false, to: false };
	// The currencies as last seen once the link had been applied (so applying it isn't a change).
	let seen: { from: CurrencyId; to: CurrencyId } | undefined;
	$effect(() => {
		const now = { from: conv.from, to: conv.to };
		if (!session.ready) return;
		if (seen && now.from !== seen.from) moved.from = true;
		if (seen && now.to !== seen.to) moved.to = true;
		seen = now;
	});
	$effect(() => {
		for (const [side, cov] of [
			['from', fromCoverage],
			['to', toCoverage]
		] as const) {
			const year = side === 'from' ? conv.fromYear : conv.toYear;
			if (!moved[side] || !cov) continue;
			moved[side] = false;
			if (!cov.covered || year === undefined) continue;
			const nearest = Math.min(Math.max(year, cov.dataMin), conv.currentYear);
			if (nearest !== year) untrack(() => conv.setYear(side, nearest));
		}
	});

	/**
	 * S3: a pinned side lists currencies in use that year (with "Show all"); an unpinned side
	 * lists everything, grouped current / historical (S2). Historical ones convert through
	 * their successor at the fixed ratio.
	 */
	function scopeFor(year: Year | undefined) {
		// U9: with a minimum tier set, also hide currencies whose data (that year, or at best)
		// falls below it, once the per-currency summary is in.
		const min = prefs.settings.minTier;
		const summary = session.summary;
		const reliable =
			min === 'D' || !summary
				? undefined
				: (c: Currency) => {
						const t = bestTierIn(summary.currencies[c.id], year, year);
						return !!t && meetsTier(t, min);
					};
		const rated = `data rated ${min}${min === 'A' ? '' : ' or better'}`;
		if (year === undefined)
			return reliable ? { label: `currencies with ${rated}`, test: reliable } : undefined;
		return {
			label: `currencies in use in ${year}${reliable ? ` with ${rated}` : ''}`,
			// A currency known by several codes is in use from its first (the lira's TRL in 1990).
			test: (c: Currency) => isValidIn(c, year) && (!reliable || reliable(c))
		};
	}

	$effect(() => {
		if (prefs.settings.minTier !== 'D') void session.loadSummary();
	});

	// ── Browse dialog (S4) and settings (U9) ────────────────────────────────────
	// The dialogs load after the page (when the browser is idle, or on first use), keeping them
	// out of the initial bundle (N1).
	let dialogs = $state<{
		Browser: typeof import('#lib/components/CurrencyBrowser/CurrencyBrowser.svelte').default;
		Settings: typeof import('#lib/components/Settings/Settings.svelte').default;
	}>();
	let dialogsLoading: Promise<void> | undefined;
	function loadDialogs(): Promise<void> {
		dialogsLoading ??= Promise.all([
			import('#lib/components/CurrencyBrowser/CurrencyBrowser.svelte'),
			import('#lib/components/Settings/Settings.svelte')
		]).then(([b, st]) => {
			dialogs = { Browser: b.default, Settings: st.default };
		});
		return dialogsLoading;
	}
	onMount(() => {
		const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1500));
		idle(() => void loadDialogs());
	});

	let browseOpen = $state(false);
	let browseSide = $state<Side>('from');
	/** A currency whose details the browser opens at (the details button beside a picker). */
	let browseDetail = $state<CurrencyId>();
	let settingsOpen = $state(false);

	async function browse(side: Side, detail?: CurrencyId) {
		browseSide = side;
		browseDetail = detail;
		void session.loadSummary();
		await loadDialogs();
		browseOpen = true;
	}

	async function openSettings() {
		await loadDialogs();
		settingsOpen = true;
	}

	function choose(side: Side, id: CurrencyId) {
		conv.setCurrency(side, id);
		prefs.used(id);
	}

	function updateSettings(patch: Partial<Prefs>) {
		prefs.update(patch);
		if (patch.numberLocale !== undefined) {
			// Rewrite the typed amount in the new convention, so it still reads the same.
			const value = conv.parsed;
			conv.locale = patch.numberLocale || browserLocale;
			if (!Number.isNaN(value)) conv.setAmount(value);
		}
		if (patch.amountStyle !== undefined) {
			const value = conv.parsed;
			conv.amountStyle = patch.amountStyle;
			if (!Number.isNaN(value)) conv.setAmount(value);
		}
	}

	// U6: the theme, on the root element (an inline script in app.html applies it before paint).
	$effect(() => {
		const theme = prefs.settings.theme;
		const root = document.documentElement;
		if (theme === 'system') delete root.dataset.theme;
		else root.dataset.theme = theme;
		for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
			meta.dataset.default ??= meta.content;
			meta.content =
				theme === 'system' ? meta.dataset.default : theme === 'dark' ? '#171613' : '#f3f1ea';
		}
	});

	let systemDark = $state(false);
	onMount(() => {
		const q = matchMedia('(prefers-color-scheme: dark)');
		systemDark = q.matches;
		const on = (e: MediaQueryListEvent) => (systemDark = e.matches);
		q.addEventListener('change', on);
		return () => q.removeEventListener('change', on);
	});
	const dark = $derived(
		prefs.settings.theme === 'system' ? systemDark : prefs.settings.theme === 'dark'
	);

	const failure = $derived(
		conv.result.ok
			? undefined
			: describeFailure(conv.result, {
					currencyName: (id) => index.get(id)?.name ?? id,
					economyName: (id) => conv.history?.economies[id]?.name ?? id
				})
	);

	/** F6: say when a side was taken as a predecessor or successor. */
	const substitutions = $derived(
		fromEra && toEra
			? substitutionNotes(conv.result, {
					from: fromEra,
					to: toEra,
					fromWhen: conv.pin('from'),
					toWhen: conv.pin('to'),
					inUse: (id, w) => conv.lineage?.inUse(id, w) ?? true,
					name: (id) => index.get(id)?.name ?? id
				})
			: []
	);

	/**
	 * A side whose year falls under an earlier code of its currency: say which, and when it gave
	 * way ("In 1990 the Afghan Afghani was AFA; in 2002, 1,000 AFA became 1 AFN"), cited.
	 */
	const eraNotes = $derived(
		(['from', 'to'] as const).flatMap((side) => {
			const entry = side === 'from' ? fromCurrency : toCurrency;
			const era = conv.era(side);
			const pin = conv.pin(side);
			if (!entry?.eras || era === entry.id || !pin) return [];
			const next = entry.eras[entry.eras.findIndex((e) => e.id === era) + 1];
			const link = conv.history?.lineage.find((l) => l.from === era && l.to === next?.id);
			if (!next || !link) return [];
			const ratio = link.ratio.toLocaleString(conv.locale);
			// A code of this app's own ("FRF-1795") is named instead; ISO codes are shown.
			const label = (id: CurrencyId) => {
				const c = index.get(id);
				return c && isIsoCode(c) ? displayCode(id) : (c?.name ?? id);
			};
			const on = /^\d{4}-\d{2}-\d{2}$/.test(link.date)
				? `on ${new Intl.DateTimeFormat(conv.locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(link.date))}`
				: `in ${link.date.slice(0, 4)}`;
			return [
				{
					text: `In ${formatPeriod(pin)} the ${entry.name} was ${label(era)}: ${on}, ${ratio} ${label(era)} became 1 ${label(next.id)}.`,
					citation: link.citation,
					url: link.url
				}
			];
		})
	);

	/** Amounts in shillings or annas: how they add up, and changes of code. */
	const unitNotes = $derived(
		[
			fromEra && subunitNote(fromEra, conv.fromYear, conv.amounts?.from, conv.locale),
			toEra && subunitNote(toEra, conv.toYear, conv.amounts?.to, conv.locale),
			...eraNotes
		].filter((n) => !!n)
	);

	const allSources = $derived([
		...(conv.snapshot?.sources ?? []),
		...(conv.history?.sources ?? [])
	]);

	/** For saying why a result or a year has its rating. */
	const why: WhyContext = {
		sourceName: (id) => allSources.find((s) => s.id === id)?.name ?? id,
		economyName: (id) => conv.history?.economies[id]?.name ?? id
	};

	/** F9 side-by-side: the other method's answer for the derived side, and how far off it is. */
	const comparison = $derived.by(() => {
		const c = comparisonOf(conv.result, conv.alternative);
		const cur = conv.edited === 'from' ? toEra : fromEra;
		if (!c || !cur) return undefined;
		// Its price year is the derived side's, as in the result line.
		const pin = conv.pin(conv.edited === 'from' ? 'to' : 'from');
		return {
			amount: money(cur, c.amount, pin),
			diff: formatPercentChange(c.change, conv.locale)
		};
	});

	const linkNotices = $derived(
		session.linkProblems.map((p) =>
			describeLinkProblem(p, {
				from: fromCurrency?.name ?? conv.from,
				to: toCurrency?.name ?? conv.to
			})
		)
	);

	const METHODS = [
		{
			id: 'best',
			label: 'Most reliable',
			hint: 'Whichever method rests on more reliable data for this conversion'
		},
		{
			id: 'itc',
			label: 'Inflate, then convert',
			hint: 'Value in the source’s own economy, then exchanged'
		},
		{
			id: 'cti',
			label: 'Convert, then inflate',
			hint: 'Exchanged at the time, then valued in the target’s economy'
		}
	] as const;

	/** Wherever a year is pinned, so dragging a slider doesn't make it come and go. */
	const methodShown = $derived(
		conv.from !== conv.to && (conv.fromYear !== undefined || conv.toYear !== undefined)
	);
	/** Likewise for currencies that are ever written their own way. */
	const styleShown = $derived(
		[fromCurrency, toCurrency].some((c) => c && hasOwnStyle(c, conv.locale))
	);

	/** Under "Most reliable": why the method in use was picked. */
	const bestReason = $derived.by(() => {
		if (conv.method !== 'best') return undefined;
		const used = conv.result;
		const other = conv.alternative;
		const name = METHODS.find((m) => m.id === conv.effectiveMethod)!.label.toLowerCase();
		if (!other) return undefined;
		if (used.ok && !other.ok) return `Using ${name}: the other method lacks the data.`;
		if (!used.ok || !other.ok) return undefined;
		if (used.tier !== other.tier)
			return `Using ${name}: rated ${used.tier}, against ${other.tier} for the other method.`;
		if (compareReliability(used, other) === 0)
			return `Both methods are equally reliable here (rated ${used.tier}). Using ${name}.`;
		const n = stepsAt(used, used.tier);
		const m = stepsAt(other, other.tier);
		return `Using ${name}: both are rated ${used.tier}, but this one has ${n} ${used.tier}-rated step${n === 1 ? '' : 's'} to the other’s ${m}.`;
	});

	const ratesSource = $derived.by(() => {
		const snap: RateSnapshot | undefined = conv.snapshot;
		if (!snap) return undefined;
		const used = new Set(
			[conv.from, conv.to].map((c) => snap.rates[c]?.source).filter((s) => s && s !== 'definition')
		);
		const names = snap.sources.filter((s) => used.has(s.id)).map((s) => s.name.split(' (')[0]);
		return { names: names.join(' + ') || 'Frankfurter', date: snap.date };
	});

	onMount(() => {
		prefs.load(browserStorage());
		prefs.remap((id) => index.entry(id)?.id ?? id);
		browserLocale = navigator.language;
		const { numberLocale, amountStyle } = prefs.settings;
		conv.amountStyle = amountStyle;
		void session.start(new URLSearchParams(page.url.search), numberLocale || browserLocale, {
			last: prefs.last
		});
		// The link has been read: a marker for tests that must not race hydration.
		document.documentElement.dataset.hydrated = 'true';
		arrived = conv.toSearchParams().toString();
	});

	// Remember the conversion for the next visit (U5); the URL changes only on "Copy link".
	$effect(() => {
		const params = conv.toSearchParams().toString();
		if (session.ready) prefs.rememberConversion(params);
	});

	/**
	 * Back and forward (U4): each history entry keeps the conversion it showed on arrival, in its
	 * state, since the first one's URL may name none. Edits since don't change the entry.
	 */
	let arrived = '';
	$effect(() => {
		const conversion = page.state.conversion;
		if (!session.ready || conversion === undefined || conversion === arrived) return;
		untrack(() => {
			arrived = conversion;
			// As from a link: a year it names is kept even without data.
			seen = undefined;
			session.open(new URLSearchParams(conversion));
		});
	});

	/** U4: put the conversion in the URL, as a new history entry, and copy it. */
	let linkStatus = $state<'idle' | 'copied' | 'shown'>('idle');
	let linkTimer: ReturnType<typeof setTimeout> | undefined;
	async function copyLink() {
		const params = conv.toSearchParams().toString();
		if (params !== new URL(location.href).searchParams.toString()) {
			/* eslint-disable svelte/no-navigation-without-resolve */
			await goto(location.href, {
				shallow: true,
				replace: true,
				state: { conversion: arrived }
			});
			arrived = params;
			// Query-only URL keeps the current path (`/` when hosted, `.../index.html` from disk).
			await goto(`?${params}`, { shallow: true, state: { conversion: params } });
			/* eslint-enable svelte/no-navigation-without-resolve */
		}
		try {
			await navigator.clipboard.writeText(location.href);
			linkStatus = 'copied';
		} catch {
			// No clipboard (file://, or permission refused): the address bar has the link.
			linkStatus = 'shown';
		}
		clearTimeout(linkTimer);
		linkTimer = setTimeout(() => (linkStatus = 'idle'), 2500);
	}

	/**
	 * Whether each side's month and day pickers are open: as last left, also after a year without
	 * them, until the page is loaded again.
	 */
	const pickers = $state({
		from: { months: false, days: false },
		to: { months: false, days: false }
	});
	function swap() {
		conv.swap();
		// The years change sides, and their pickers with them.
		[pickers.from, pickers.to] = [pickers.to, pickers.from];
	}

	function onInput(side: Side) {
		return (text: string) => conv.input(side, text);
	}
</script>

{#snippet highInflation(side: Side, e: ReturnType<typeof inflationFor>)}
	{@const year = side === 'from' ? conv.fromYear : conv.toYear}
	{@const name = side === 'from' ? 'source' : 'target'}
	{#if e && year !== undefined}
		{@const month = conv.pin(side)?.month}
		{#if e.months}
			{@const days = conv.dayTiers(side)}
			<PickerDisclosure
				label="Month"
				value={month ? monthName(month) : 'Whole year'}
				bind:open={pickers[side].months}
			>
				<MonthRow
					id={side}
					side={name}
					{year}
					{month}
					tiers={conv.monthTiers(side)}
					yearTier={e.yearTier}
					onchange={(m) => conv.setMonth(side, m)}
				/>
			</PickerDisclosure>
			{#if month && days}
				{@const day = conv.pin(side)?.day}
				<PickerDisclosure
					label="Day"
					value={day ? String(day) : `All of ${monthName(month)}`}
					bind:open={pickers[side].days}
				>
					<DayCalendar
						id={side}
						side={name}
						{year}
						{month}
						{day}
						tiers={days}
						monthTier={conv.monthTiers(side)?.[month - 1]}
						onchange={(d) => conv.setDay(side, d)}
					/>
				</PickerDisclosure>
			{/if}
			{#if session.monthlyError}<p class="months-error" role="status">
					{session.monthlyError}
					<button type="button" class="retry" onclick={() => session.retryHistory()}>Retry</button>
				</p>{/if}
		{/if}
		{#if month === undefined}
			<InflationPrompt
				economy={e.economy}
				from={e.from}
				to={e.to}
				months={e.months}
				stable={e.stable}
				onstable={(y) => conv.setYear(side, y)}
			/>
		{/if}
	{/if}
{/snippet}

{#snippet moneyText(m: {
	value: MoneyParts;
	id: CurrencyId;
	code: string;
	iso: boolean;
	when: string;
	drawn?: boolean;
})}
	<!-- The symbol in the UI's sans face, as on the badge and in the amount fields; the escudos'
	     cifrão sits in the decimal separator's place (250$50). -->
	<bdi dir={m.value.dir}>
		{#if m.value.fraction !== undefined}{m.value.number}<span
				class="sym"
				class:drawn-sign={m.drawn}
			>
				{m.value.symbol}
			</span>{m.value.fraction}{:else}{#if m.value.symbol && m.value.before}<span
					class="sym"
					class:drawn-sign={m.drawn}
				>
					{m.value.symbol}
				</span>{m.value.gap}{/if}{m.value.number}{#if m.value.symbol && !m.value.before}{m.value
					.gap}<span class="sym" class:drawn-sign={m.drawn}>{m.value.symbol}</span>{/if}{m.value
				.suffix ?? ''}{/if}
	</bdi>&nbsp;<span class="ccy" class:non-iso={!m.iso}>
		<CurrencyLink id={m.id} text={m.code} note={m.iso ? undefined : NON_ISO_NOTE} />
	</span>{#if m.when}&nbsp;<span class="when">{m.when}</span>{/if}
{/snippet}

<svelte:head>
	<title>ChronoFX</title>
	<!-- One small image holds every currency icon; fetch it with the page, not after. -->
	<link rel="preload" as="image" type="image/webp" href={SPRITE_URL} />
</svelte:head>

<main>
	<header>
		<div class="masthead">
			<div class="emblem"><Emblem /></div>
			<h1><span class="visually-hidden">ChronoFX</span><Wordmark /></h1>
			<p class="tagline">Convert money between currencies and across time.</p>
		</div>
		<nav class="tools" aria-label="Tools">
			<button type="button" onclick={() => browse(conv.edited)}>
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<circle cx="10" cy="10" r="7.5" />
					<ellipse cx="10" cy="10" rx="3.2" ry="7.5" />
					<path d="M2.5 10h15" />
				</svg>
				<span>Browse <span class="extra">currencies</span></span>
			</button>
			<button
				type="button"
				onclick={copyLink}
				title="Put this conversion in the address bar and copy it"
			>
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5L9.8 5.2" />
					<path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1.2-1.2" />
				</svg>
				Copy link
			</button>
			<span class="link-status" role="status">
				{linkStatus === 'copied'
					? 'Link copied'
					: linkStatus === 'shown'
						? 'Link is in the address bar'
						: ''}
			</span>
			<button
				type="button"
				class="icon-only"
				aria-label={dark ? 'Use light theme' : 'Use dark theme'}
				title={dark ? 'Use light theme' : 'Use dark theme'}
				onclick={() => updateSettings({ theme: dark ? 'light' : 'dark' })}
			>
				{#if dark}
					<svg viewBox="0 0 20 20" aria-hidden="true">
						<circle cx="10" cy="10" r="3.5" />
						<path
							d="M10 1.5v2.5M10 16v2.5M1.5 10H4M16 10h2.5M4 4l1.8 1.8M14.2 14.2 16 16M4 16l1.8-1.8M14.2 5.8 16 4"
						/>
					</svg>
				{:else}
					<svg viewBox="0 0 20 20" aria-hidden="true">
						<path d="M16.5 12.5A7 7 0 0 1 7.5 3.5a7 7 0 1 0 9 9z" />
					</svg>
				{/if}
			</button>
			<button type="button" class="settings" onclick={openSettings}>
				<svg viewBox="0 0 20 20" aria-hidden="true">
					<path d="M3 5h9M15 5h2M3 10h3M9 10h8M3 15h7M13 15h4" />
					<circle cx="13.5" cy="5" r="1.6" /><circle cx="7.5" cy="10" r="1.6" /><circle
						cx="11.5"
						cy="15"
						r="1.6"
					/>
				</svg>
				<span>Settings</span>
			</button>
		</nav>
	</header>

	{#if dialogs}<dialogs.Browser
			bind:open={browseOpen}
			side={browseSide}
			locale={conv.locale}
			detail={browseOpen ? browseDetail : undefined}
			{index}
			{prefs}
			summary={session.summary}
			summaryError={session.summaryError}
			details={session.details}
			detailsError={session.detailsError}
			history={conv.history}
			territoryNames={data.catalog.territoryNames}
			imageCredits={data.catalog.imageCredits}
			selected={{ from: conv.from, to: conv.to }}
			onchoose={(side, id) => {
				choose(side, id);
				browseOpen = false;
			}}
			onretry={() => session.loadSummary()}
			ondetails={() => {
				void session.loadDetails();
				session.wantHistory = true;
			}}
			onretrydetails={() => session.loadDetails()}
		/>{/if}
	{#if dialogs}<dialogs.Settings
			bind:open={settingsOpen}
			{prefs}
			{browserLocale}
			onupdate={updateSettings}
		/>{/if}

	{#if session.noTemporal}
		<p class="browser-warning" role="alert">
			<strong>Your browser is missing the JavaScript Temporal API.</strong>
			Conversions still work, but live rates and date features are off — showing rates from
			{data.rates.date}. Update your browser to get them.
		</p>
	{/if}

	{#each linkNotices as notice (notice)}
		<p class="notice link-notice" role="status"><CurrencyText text={notice} {near} /></p>
	{/each}

	<svelte:boundary onerror={(e) => console.error(e)}>
		<div class="card">
			<div class="sides">
				<ConversionSide
					id="from"
					heading="From"
					currency={fromEra}
					year={conv.fromYear}
					locale={conv.locale}
					amountStyle={conv.amountStyle}
					when={pinText('from')}
					calculated={conv.edited === 'to'}
					amount={conv.display('from')}
					amountLabel="Amount in {fromCurrency?.name ?? conv.from}"
					invalid={conv.edited === 'from' && invalid}
					oninput={onInput('from')}
				>
					{#snippet picker()}
						<CurrencyPicker
							id="from-picker"
							label="Source currency"
							value={conv.from}
							era={conv.era('from')}
							year={conv.fromYear}
							{index}
							scope={scopeFor(conv.fromYear)}
							favorites={prefs.favorites}
							recents={prefs.recents}
							common={COMMON}
							onchange={(id) => choose('from', id)}
							onbrowse={() => browse('from')}
						/>
					{/snippet}
					{#snippet actions()}
						<CurrencyActions
							name={fromCurrency?.name ?? conv.from}
							favorite={prefs.isFavorite(conv.from)}
							onfavorite={() => prefs.toggleFavorite(conv.from)}
							oninfo={() => browse('from', conv.from)}
						/>
					{/snippet}
					{#snippet pinButton()}
						<PinButton
							side="source"
							pinned={conv.fromYear !== undefined}
							onpin={() => conv.setYear('from', 1990)}
							onunpin={() => conv.setYear('from', undefined)}
						/>
					{/snippet}
					{#snippet pin()}
						<YearPin
							id="from-pin"
							side="source"
							year={conv.fromYear}
							min={fromCoverage?.min ?? 1900}
							max={conv.currentYear}
							tiers={fromCoverage?.tiers}
							explain={fromCoverage?.explain}
							marks={fromMarks}
							spans={fromSpans}
							onchange={(y) => conv.setYear('from', y)}
						/>
						{@render highInflation('from', fromInflation)}
					{/snippet}
				</ConversionSide>

				<div class="direction">
					<span class="arrow" aria-hidden="true">
						<span class="wide">→</span><span class="narrow">↓</span>
					</span>
					<button
						type="button"
						class="swap"
						onclick={swap}
						aria-label="Swap source and target"
						title="Swap source and target"
					>
						<svg viewBox="0 0 24 24" aria-hidden="true">
							<path
								d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
						<span>Swap</span>
					</button>
				</div>

				<ConversionSide
					id="to"
					heading="To"
					currency={toEra}
					year={conv.toYear}
					locale={conv.locale}
					amountStyle={conv.amountStyle}
					when={pinText('to')}
					calculated={conv.edited === 'from'}
					amount={conv.display('to')}
					amountLabel="Amount in {toCurrency?.name ?? conv.to}"
					invalid={conv.edited === 'to' && invalid}
					oninput={onInput('to')}
				>
					{#snippet picker()}
						<CurrencyPicker
							id="to-picker"
							label="Target currency"
							value={conv.to}
							era={conv.era('to')}
							year={conv.toYear}
							{index}
							scope={scopeFor(conv.toYear)}
							favorites={prefs.favorites}
							recents={prefs.recents}
							common={COMMON}
							onchange={(id) => choose('to', id)}
							onbrowse={() => browse('to')}
						/>
					{/snippet}
					{#snippet actions()}
						<CurrencyActions
							name={toCurrency?.name ?? conv.to}
							favorite={prefs.isFavorite(conv.to)}
							onfavorite={() => prefs.toggleFavorite(conv.to)}
							oninfo={() => browse('to', conv.to)}
						/>
					{/snippet}
					{#snippet pinButton()}
						<PinButton
							side="target"
							pinned={conv.toYear !== undefined}
							onpin={() => conv.setYear('to', 1990)}
							onunpin={() => conv.setYear('to', undefined)}
						/>
					{/snippet}
					{#snippet pin()}
						<YearPin
							id="to-pin"
							side="target"
							year={conv.toYear}
							min={toCoverage?.min ?? 1900}
							max={conv.currentYear}
							tiers={toCoverage?.tiers}
							explain={toCoverage?.explain}
							marks={toMarks}
							spans={toSpans}
							onchange={(y) => conv.setYear('to', y)}
						/>
						{@render highInflation('to', toInflation)}
					{/snippet}
				</ConversionSide>
			</div>

			<!-- Shown whenever a year is pinned, so dragging a slider through the other side's year
		     (where the methods agree) doesn't make it vanish and the page jump. -->
			{#if methodShown || styleShown}
				<div class="choices">
					{#if methodShown}
						<ButtonGroup
							name="method"
							legend="Method"
							options={METHODS}
							value={conv.method}
							onchange={(m) => (conv.method = m)}
							disabled={!conv.methodMatters}
							inUse={conv.methodMatters && conv.method === 'best'
								? conv.effectiveMethod
								: undefined}
							suggested={conv.methodMatters && conv.method !== 'best'
								? { id: conv.bestMethod, why: 'most reliable here' }
								: undefined}
							inUseColor={conv.result.ok
								? `var(--tier-${conv.result.tier.toLowerCase()})`
								: undefined}
						>
							{#snippet note()}
								{#if !conv.methodMatters}<p class="best-reason">
										Both sides are in the same {conv.pin('from')?.day
											? 'day'
											: conv.pin('from')?.month
												? 'month'
												: 'year'}, so the methods give the same result.
									</p>{:else if bestReason}<p class="best-reason">{bestReason}</p>{/if}
							{/snippet}
						</ButtonGroup>
					{/if}
					{#if styleShown}
						<ButtonGroup
							name="amount-style-here"
							legend="Amounts"
							options={AMOUNT_STYLES}
							value={conv.amountStyle}
							onchange={(amountStyle) => updateSettings({ amountStyle })}
						/>
					{/if}
				</div>
			{/if}

			<div class="result" aria-live="polite">
				{#if summary}
					{@const tier = conv.result.ok ? conv.result.tier : 'A'}
					<p class="summary">
						<span class="from" style:--hue={fromCurrency ? hueFor(fromCurrency.id) : undefined}>
							{@render moneyText(summary.from)}
						</span>
						<span class="outcome">
							<!-- Conversions are estimates: ≈, in the result's reliability colour. -->
							<span class="approx" style:color="var(--tier-{tier.toLowerCase()})">
								<span aria-hidden="true">≈</span><span class="visually-hidden">approximately</span>
							</span>
							<strong
								class="to tier-{tier}"
								style:--hue={toCurrency ? hueFor(toCurrency.id) : undefined}
							>
								{@render moneyText(summary.to)}
							</strong>
							<TierBadge {tier} compact subject="this result">
								<WhyList
									lead="Set by its weakest steps (see “How this was calculated”):"
									reasons={resultSummary(conv.result, why)}
								/>
							</TierBadge>
						</span>
					</p>
					{#each substitutions as note (note)}<p class="substitution">
							<CurrencyText text={note} {near} />
						</p>{/each}
					{#each unitNotes as note (note.text)}<p class="substitution">
							<CurrencyText text={note.text} {near} />
							{#if note.url}
								<!-- External source, not an app route. -->
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a href={note.url} target="_blank" rel="noopener">({note.citation})</a>
							{:else}({note.citation}){/if}
						</p>{/each}
					{#if readingNote}<p class="substitution">{readingNote}</p>{/if}
					{#if comparison}
						<p class="compare">
							The other method gives {@render moneyText(comparison.amount)} ({comparison.diff}).
						</p>
					{/if}
				{:else if empty}
					<!-- Nothing to convert yet; no error for an amount being typed. -->
				{:else if invalid}
					<p class="summary error">Enter a valid amount.</p>
				{:else if session.blockingError}
					<p class="summary error">
						{session.blockingError}
						<button type="button" class="retry" onclick={() => session.retryHistory()}>
							Retry
						</button>
					</p>
				{:else if failure}
					<p
						class="summary {conv.result.ok || conv.result.reason !== 'history-loading'
							? 'error'
							: 'loading'}"
					>
						<!-- One item of the line's flex box, not one per currency. -->
						<span><CurrencyText text={failure} {near} /></span>
					</p>
				{/if}
			</div>

			{#if conv.result.ok}
				<Explanation
					steps={conv.result.steps}
					tier={conv.result.tier}
					sources={allSources}
					economies={conv.history?.economies}
					caution={TIER_INFO[conv.result.tier].caution}
					locale={conv.locale}
				/>
			{/if}
		</div>
		{#snippet failed(error, reset)}
			<!-- A bug in one conversion shows here, not as a blank page (the app works offline and
		     should fail gracefully). -->
			<div class="card crashed" role="alert">
				<p>
					This conversion couldn’t be shown: {error instanceof Error
						? error.message
						: String(error)}
				</p>
				<button type="button" class="retry" onclick={reset}>Try again</button>
			</div>
		{/snippet}
	</svelte:boundary>

	<footer>
		<h2>Sources</h2>
		{#if ratesSource}
			<p class="rates">
				Rates: {ratesSource.names},
				<time datetime={ratesSource.date} title={ratesSource.date}>
					{formatDate(ratesSource.date, conv.locale)}
				</time>
			</p>
		{/if}
		{#if session.ratesNotice ?? session.staleNotice}<p class="notice" role="status">
				{session.ratesNotice ?? session.staleNotice}
			</p>{/if}
		<p class="muted">
			Reference rates for information only. Each redenomination cites its source in “How this was
			calculated”; citations follow APA (7th ed.).
		</p>
		<ReliabilityGuide />
		<SourcesPanel
			locale={conv.locale}
			sources={[...data.catalog.sources, ...(conv.snapshot?.sources ?? [])]}
			history={conv.history}
			onopen={() => (session.wantHistory = true)}
		/>
	</footer>
</main>

<style>
	.months-error {
		margin: 0.2rem 0 0;
		font-size: 0.8rem;
		color: var(--negative);
	}
	main {
		max-width: 58rem;
		margin: 0 auto;
		padding: max(1.75rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
			max(2.5rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
	}

	/* Masthead: the emblem beside the drawn name, over a double rule. */
	header {
		margin-bottom: 1.5rem;
		padding-bottom: 0.9rem;
		border-bottom: 3px double var(--rule);
	}
	.masthead {
		--emblem: clamp(4rem, 17vw, 7rem);
		--gap: clamp(0.75rem, 3vw, 1.4rem);
		display: grid;
		grid-template-columns: var(--emblem) minmax(0, 1fr);
		column-gap: var(--gap);
		align-items: center;
	}
	/* With room in the margin, the emblem hangs there and the name lines up with the panel. */
	@media (min-width: 75rem) {
		.masthead {
			margin-left: calc(-1 * (var(--emblem) + var(--gap)));
		}
	}
	h1 {
		max-width: 23rem;
		margin: 0;
	}
	.tagline {
		grid-column: 2;
		margin: 0.4rem 0 0;
		font-family: var(--serif);
		font-size: 1.1rem;
		font-style: italic;
		color: var(--text-muted);
	}
	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin-top: 0.9rem;
	}
	.tools button {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		min-height: 2.25rem;
		padding: 0.35rem 0.75rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: inherit;
		font: inherit;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
	}
	.tools button:hover {
		border-color: var(--rule);
	}
	.link-status {
		align-self: center;
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--positive);
	}
	.tools .icon-only {
		width: 2.25rem;
		justify-content: center;
		padding: 0;
		margin-left: auto;
	}
	/* On a phone: one line of tools, and the subtitle on one line under the emblem and name. */
	@media (max-width: 43.99rem) {
		main {
			padding-top: max(1rem, env(safe-area-inset-top));
		}
		header {
			margin-bottom: 1rem;
			padding-bottom: 0.7rem;
		}
		.tools {
			position: relative;
			flex-wrap: nowrap;
			margin-top: 0.7rem;
		}
		.tools button {
			min-height: 2.5rem;
			white-space: nowrap;
		}
		.tools .icon-only {
			width: 2.5rem;
		}
		/* Over the page for its moment, so nothing moves. */
		.link-status {
			position: absolute;
		}
		.link-status:not(:empty) {
			z-index: 5;
			top: calc(100% + 0.3rem);
			left: 0;
			padding: 0.3rem 0.7rem;
			border: 1.5px solid currentColor;
			border-radius: var(--radius-sm);
			background: var(--surface);
		}
	}
	@media (max-width: 35.99rem) {
		.tools .settings {
			width: 2.5rem;
			justify-content: center;
			padding: 0;
		}
		/* Still the button's name for screen readers. */
		.settings span {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
		}
		.tagline {
			grid-column: 1 / -1;
			font-size: clamp(0.84rem, 4.35vw, 1.1rem);
			white-space: nowrap;
		}
	}
	@media (max-width: 24.49rem) {
		.extra {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
		}
	}
	@media (max-width: 22.49rem) {
		.tools {
			gap: 0.4rem;
		}
		.tools button {
			flex: none;
			padding-inline: 0.5rem;
		}
		.tools .icon-only,
		.tools .settings {
			padding: 0;
		}
		main {
			padding-inline: max(0.75rem, env(safe-area-inset-left))
				max(0.75rem, env(safe-area-inset-right));
		}
	}
	.tools svg {
		width: 1.05rem;
		height: 1.05rem;
		flex: none;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
	}

	/* Ledger panel: hard edges, accent top rule, offset block shadow. */
	.card {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		padding: clamp(1rem, 3vw, 1.75rem);
		border: 1.5px solid var(--rule);
		border-top: 6px solid var(--accent);
		border-radius: var(--radius);
		background: var(--surface);
		box-shadow: var(--shadow);
	}
	.sides {
		display: grid;
		grid-template-columns: 1fr;
		column-gap: 1.25rem;
		row-gap: 0.6rem;
	}
	.sides > :global(.side:last-child) {
		margin-top: 0.4rem;
	}
	@media (min-width: 44rem) {
		.sides {
			grid-template-columns: 1fr auto 1fr;
		}
		.sides > :global(.side:first-child) {
			grid-column: 1;
			grid-row: 1 / span 4;
		}
		/* The list is wider than a narrow side: the right-hand one opens leftwards. */
		.sides > :global(.side:last-child .panel:not(.sheet)) {
			left: auto;
			min-width: max(100%, 22rem);
		}
		.sides > :global(.side:last-child) {
			grid-column: 3;
			grid-row: 1 / span 4;
			margin-top: 0;
		}
		.direction {
			/* Between the currencies and amounts, not the pins under them. */
			grid-column: 2;
			grid-row: 1 / span 3;
			align-self: center;
		}
	}
	/* The conversion runs From → To; Swap is a separate, labelled action under the arrow. */
	.direction {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding-block: 0.25rem;
	}
	.arrow {
		font-family: var(--serif);
		font-size: 3.4rem;
		font-weight: 500;
		line-height: 0.8;
		color: var(--accent);
	}
	.arrow .narrow {
		display: none;
	}
	@media (max-width: 43.99rem) {
		.arrow .wide {
			display: none;
		}
		.arrow .narrow {
			display: inline;
		}
		/* One line between the two sides, not two. */
		.direction {
			flex-direction: row;
			gap: 0.9rem;
			padding-block: 0;
		}
		.arrow {
			font-size: 2.1rem;
		}
		.swap {
			min-height: 2.25rem;
		}
	}
	.swap {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.35rem 0.7rem;
		border: 1.5px solid var(--border);
		border-radius: var(--radius);
		background: var(--surface);
		color: var(--text-muted);
		font: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			color 0.15s,
			border-color 0.15s;
	}
	.swap:hover,
	.swap:focus-visible {
		border-color: var(--accent-2);
		color: var(--accent-2);
	}
	.swap svg {
		width: 1.1rem;
		height: 1.1rem;
	}
	@media (max-width: 43.99rem) {
		.swap svg {
			transform: rotate(90deg);
		}
	}

	/* Result line: serif statement with tabular figures, like a ledger entry. */
	.result {
		min-height: 2.75rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--border);
	}
	.summary {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.2rem 0.6rem;
		margin: 0;
		font-family: var(--serif);
		font-size: clamp(1.3rem, 4vw, 1.85rem);
		font-variant-numeric: lining-nums tabular-nums;
		line-height: 1.2;
		overflow-wrap: anywhere;
	}
	/*
	 * The result sits on its own panel so currency colours stay legible in both themes: text
	 * uses each currency's hue at a lightness tuned per theme (--cur-text-l). The underline
	 * takes the result's tier colour and sits below descenders rather than through them.
	 */
	.summary {
		padding: 0.55rem 0.8rem 0.7rem;
		border: 1px solid var(--border);
		border-radius: var(--radius-sm);
		background: var(--result-bg);
	}
	/* Wraps as one, so the ≈ never ends a line. */
	.outcome {
		display: inline-flex;
		align-items: baseline;
		gap: 0.6rem;
		min-width: 0;
	}
	.summary .from {
		color: oklch(var(--cur-text-l) calc(var(--badge-c) * 0.8) var(--hue, 250));
	}
	.summary .to {
		font-weight: 650;
		color: oklch(var(--cur-text-l) var(--badge-c) var(--hue, 250));
		/*
		 * The reliability rule: a border, not text-decoration, so it runs unbroken under the amount,
		 * price year and code, whose sizes and baselines differ.
		 */
		border-bottom: 2px solid var(--tier-a);
		padding-bottom: 0.06em;
	}
	.approx {
		font-weight: 700;
	}
	@media (max-width: 22.49rem) {
		.summary {
			padding-inline: 0.6rem;
			font-size: 1.15rem;
		}
		.outcome {
			gap: 0.4rem;
		}
	}
	.summary .to.tier-B {
		border-bottom-color: var(--tier-b);
	}
	.summary .to.tier-C {
		border-bottom-color: var(--tier-c);
	}
	.summary .to.tier-D {
		border-bottom-color: var(--tier-d);
	}
	/* The currency symbol, in the face the badge and amount fields use. */
	.summary .sym {
		font-family: var(--font);
		font-weight: 600;
		font-size: 0.92em;
	}
	/* The price year: there to read, but quieter than the amount. */
	.summary .when,
	.summary .ccy {
		white-space: nowrap;
	}
	.summary .when {
		font-family: var(--font);
		font-size: 0.5em;
		font-weight: 500;
		color: var(--text-muted);
		vertical-align: 0.2em;
	}
	.ccy {
		font-family: var(--mono);
		font-size: 0.62em;
		font-weight: 600;
		letter-spacing: 0.04em;
		vertical-align: 0.12em;
	}
	/* This app's own code for a pre-ISO currency, not an ISO 4217 one. */
	.ccy.non-iso {
		font-style: italic;
		text-decoration: underline dotted;
		text-underline-offset: 0.2em;
		cursor: help;
	}
	.crashed {
		padding: 1.25rem;
		color: var(--negative);
	}
	.retry {
		margin-left: 0.5rem;
		padding: 0.15rem 0.6rem;
		border: 1.5px solid currentColor;
		border-radius: var(--radius-sm);
		background: transparent;
		color: inherit;
		font: inherit;
		font-weight: 600;
		cursor: pointer;
	}
	.summary :global(.tier) {
		align-self: center;
		font-size: 0.9rem;
	}
	.summary.loading {
		font-family: var(--font);
		font-size: 1rem;
		color: var(--text-muted);
	}
	.reliability {
		align-self: center;
		font-size: 1rem;
	}
	.substitution,
	.compare {
		margin: 0.35rem 0 0;
		font-size: 0.88rem;
		color: var(--text-muted);
	}
	/* The method and the amount style: side by side where there's room. */
	.choices {
		display: flex;
		flex-wrap: wrap;
		gap: 0.8rem 1.75rem;
	}
	.best-reason {
		margin: 0.4rem 0 0;
		font-size: 0.82rem;
		color: var(--text-muted);
	}
	.summary.error {
		font-family: var(--font);
		color: var(--negative);
		font-size: 1rem;
		font-weight: 600;
	}

	/* Footer reads like a reference section. */
	footer {
		margin-top: 2rem;
		padding-top: 0.6rem;
		border-top: 1px solid var(--rule);
		font-family: var(--serif);
		font-size: 0.95rem;
	}
	footer > :global(details) {
		margin-top: 0.6rem;
	}
	footer h2 {
		margin: 0 0 0.35rem;
		font-family: var(--font);
		font-size: 0.72rem;
		font-weight: 600;
		font-stretch: 85%;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--text-muted);
	}
	footer p {
		margin: 0.25rem 0;
	}
	.rates {
		font-variant-numeric: lining-nums tabular-nums;
	}
	.muted {
		color: var(--text-muted);
	}
	.browser-warning {
		margin: 0 0 1.25rem;
		padding: 0.7rem 0.9rem;
		border: 1.5px solid var(--negative);
		border-left-width: 6px;
		border-radius: var(--radius-sm);
		background: var(--surface);
		color: var(--text);
		font-family: var(--serif);
		font-size: 1rem;
	}
	.browser-warning strong {
		display: block;
		font-family: var(--font);
		font-size: 0.95rem;
		color: var(--negative);
	}
	.notice {
		padding: 0.5rem 0.75rem;
		border-left: 4px solid var(--tier-c);
		border-radius: var(--radius-sm);
		background: var(--warn-bg);
		color: var(--warn-text);
		font-family: var(--font);
	}
	.link-notice {
		margin: 0 0 1rem;
	}
</style>
