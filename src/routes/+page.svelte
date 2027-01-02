<script lang="ts">
	import { isQuantity } from '#lib/domain/quantity.js';
	import { onMount, tick, untrack } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import ConversionSide from '#lib/components/ConversionSide/ConversionSide.svelte';
	import { colourOf } from '#lib/domain/currency-colour.js';
	import {
		FIRST_ICONS_URL,
		loadSprite,
		spriteSettled,
		useSprite
	} from '#lib/components/primitives/icons.svelte.js';
	import CurrencyPicker from '#lib/components/CurrencyPicker/CurrencyPicker.svelte';
	import CalculationPanel from '#lib/components/Explanation/CalculationPanel.svelte';
	import HouseholdChoice from '#lib/components/Household/HouseholdChoice.svelte';
	import ButtonGroup from '#lib/components/primitives/ButtonGroup.svelte';
	import OverflowRow from '#lib/components/primitives/OverflowRow.svelte';
	import TierBadge from '#lib/components/primitives/TierBadge.svelte';
	import Emblem from '#lib/components/Brand/Emblem.svelte';
	import Wordmark from '#lib/components/Brand/Wordmark.svelte';
	import PinButton from '#lib/components/YearPin/PinButton.svelte';
	import CurrencyActions from '#lib/components/ConversionSide/CurrencyActions.svelte';
	import { isOneToOne } from '#lib/domain/convert-now.js';
	import { engine } from '#lib/stores/engine-later.svelte.js';
	import ReferencesLater from '#lib/components/References/ReferencesLater.svelte';
	import { ASSET_LICENCE, ASSET_SOURCE, DIGITAL_ASSETS, withAssets } from '#lib/data/assets.js';
	import { isAsset } from '#lib/domain/assets.js';
	import { BUNDLED_DATA, loadPictures } from '#lib/data/loader.js';
	import { bestTierIn } from '#lib/data/browse.js';
	import { COMMON, CurrencyIndex, displayCode, isValidIn, listName } from '#lib/data/catalog.js';
	import { formatDate, formatPeriod, formatYear, type Period } from '#lib/domain/period.js';
	import {
		decimalsForTier,
		LOWEST_TIER,
		roundForTier,
		TIER_INFO,
		worstTier
	} from '#lib/domain/reliability.js';
	import type {
		ConversionMethod,
		ConversionResult,
		Currency,
		CurrencyId,
		ImageCredit,
		Tier,
		Year
	} from '#lib/domain/types.js';
	import { meetsTier } from '#lib/format/coverage.js';
	import {
		AMOUNT_STYLES,
		EXTREMES,
		hasOwnStyle,
		isIsoCode,
		moneyOf,
		codeNote,
		subunitNote,
		symbolLang
	} from '#lib/format/currency.js';
	import { failureLater } from '#lib/format/failure-later.svelte.js';
	import { multipleNote, multipleYears, unvaluedMultiple } from '#lib/format/multiples.js';
	import {
		editableAmount,
		moneyParts,
		nameNote,
		takesName,
		formatPercentChange,
		type MoneyParts
	} from '#lib/format/number.js';
	import { comparisonOf, latestNote, substitutionNotes } from '#lib/format/summary.js';
	import { isAutomatic, type Side } from '#lib/stores/converter.svelte.js';
	import { inTurn } from '#lib/stores/layers.svelte.js';
	import { browserStorage, Preferences, type Settings as Prefs } from '#lib/stores/prefs.svelte.js';
	import { update } from '#lib/offline/update.svelte.js';
	import UpdateNotice from '#lib/offline/UpdateNotice.svelte';
	import { AppSession } from '#lib/stores/session.svelte.js';
	import { usedSources } from '#lib/format/used-sources.js';
	import { sourceNotes } from '#lib/data/source-notes.svelte.js';
	import type { WhyContext } from '#lib/format/why.js';
	import { whyLater } from '#lib/format/why-later.svelte.js';
	import WhyList from '#lib/components/primitives/WhyList.svelte';
	import { setCurrencyLinks } from '#lib/components/primitives/currency-links.js';
	import CurrencyLink from '#lib/components/primitives/CurrencyLink.svelte';
	import CurrencyText from '#lib/components/primitives/CurrencyText.svelte';
	import { glossaryParts } from '#lib/components/primitives/glossary.svelte.js';
	import type { CurrencyNames } from '#lib/format/currency-links.js';
	import { idle } from '#lib/stores/idle.js';
	import { currencyMap, mapScript, showMap } from '#lib/stores/currency-map.svelte.js';
	import { lightbox, pictureList } from '#lib/stores/lightbox.svelte.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	/** The page of every source and licence, on the site: the single-file build has only this page. */
	const ATTRIBUTIONS = BUNDLED_DATA ? `${__LIVE_SITE__}/about/sources` : resolve('/about/sources');

	// The catalog is static for the page's lifetime; rates may refresh after load.
	// svelte-ignore state_referenced_locally
	const index = new CurrencyIndex([...data.catalog.currencies, ...DIGITAL_ASSETS]);
	// svelte-ignore state_referenced_locally
	const session = new AppSession(index, data.rates);
	const conv = session.conv;
	// svelte-ignore state_referenced_locally
	useSprite(data.catalog.sprite, index, () => conversionShown());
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

	/** The year whose price stands in for today's, by one product's price (R-149). */
	const pricedIn = $derived.by(() => {
		const step = conv.result.ok ? conv.result.steps[0] : undefined;
		return step?.operation === 'reprice' ? step.latest : undefined;
	});

	/**
	 * The price year, after the code so it can't be read as part of the amount ("₹24.04 INR at
	 * 2000 prices", as statistical offices write "USD, 2015 prices"): "at today’s prices" for an
	 * unpinned side when the other is pinned; nothing when neither is.
	 */
	const when = (p?: Period, later = false, asset = false, side?: Side) => {
		if (side && conv.byHousehold && conv.result.ok && household)
			return household.whenIn(conv, side);
		const pinned = conv.fromYear !== undefined || conv.toYear !== undefined;
		// By weight of metal, the amount is the metal's worth, not a price level: "1 denarius in
		// 50 CE ≈ $5.38 at today’s price of silver".
		const good =
			conv.effectiveMethod === 'wheat'
				? 'price of wheat'
				: conv.effectiveMethod === 'barley'
					? 'price of barley'
					: conv.effectiveMethod === 'metal'
						? `price of ${metalName}`
						: conv.effectiveMethod === 'labour'
							? 'wage for a day’s work'
							: isQuantity(conv.effectiveMethod)
								? `price of ${conv.effectiveMethod}`
								: '';
		if (asset) return p ? `${p.day ? 'on' : 'in'} ${formatPeriod(p)}` : pinned ? 'today' : '';
		if (conv.result.ok && good && pinned) {
			// Prices of one product name the year used, which isn't this one.
			const q = p ?? (pricedIn === undefined ? undefined : { year: pricedIn });
			const at = q ? `the ${formatPeriod(q)}` : 'today’s';
			return later ? `at ${at} ${good}` : q ? `in ${formatPeriod(q)}` : 'today';
		}
		return p ? `at ${formatPeriod(p)} prices` : pinned ? 'at today’s prices' : '';
	};
	/** Another country's prices stand in for both sides' (methods 'ref' and 'gb'). */
	const elsewhere = (m: ConversionMethod): m is 'ref' | 'gb' => m === 'ref' || m === 'gb';
	/** Whether `side` is the later of the two (the one the metal is sold in). */
	const isLater = (side: Side) => {
		const year = (s: Side) => conv.pin(s)?.year ?? conv.currentYear;
		const other = side === 'from' ? 'to' : 'from';
		return year(side) > year(other) || (year(side) === year(other) && side === 'to');
	};

	/** Letters that hang below the line, beside figures that stand on it (ر.س). */
	const ARABIC = /\p{Script=Arabic}/u;

	/**
	 * "$100.00 USD at 1970 prices": the amount as the locale writes money, the code, the year. A
	 * result rated E ("about $40") without decimals it doesn't have (decimalsForTier).
	 */
	const money = (
		c: Currency,
		v: number,
		p?: Period,
		tier: Tier = 'A',
		later = false,
		side?: Side
	) => {
		const { amountStyle, extremes, showCodes } = prefs.settings;
		const names = extremes === 'names';
		const m = moneyOf(c, p?.year, amountStyle);
		const minorUnits = decimalsForTier(v, tier, m.minorUnits);
		const value = moneyParts(v, { ...m, minorUnits, names }, conv.locale);
		return {
			value,
			drawn: !!c.drawn,
			id: c.id,
			// Without a symbol, nothing else would say what the number is.
			code: showCodes || !value.symbol ? displayCode(c.id) : undefined,
			iso: isIsoCode(c),
			note: codeNote(c),
			when: when(p, later, !!c.asset, side)
		};
	};

	const summary = $derived.by(() => {
		const a = conv.amounts;
		if (!a || !fromEra || !toEra) return undefined;
		const tier = conv.result.ok ? conv.result.tier : 'A';
		// Only the side worked out is rounded; the side typed is as typed.
		return {
			from: money(
				fromEra,
				a.from,
				conv.pin('from'),
				conv.edited === 'from' ? 'A' : tier,
				isLater('from'),
				'from'
			),
			to: money(toEra, a.to, conv.pin('to'), conv.edited === 'to' ? 'A' : tier, isLater('to'), 'to')
		};
	});

	/** Amounts large or small enough that how to write them is a choice. */
	const extreme = $derived(
		conv.amounts ? [conv.amounts.from, conv.amounts.to].filter(takesName) : []
	);
	/** What "QaQa" stands for, where an amount uses it. */
	const nameNotes = $derived(
		prefs.settings.extremes === 'names'
			? [...new Set(extreme.flatMap((v) => nameNote(v, 2, conv.locale) ?? []))]
			: []
	);

	/** How an amount typed in the other decimal convention was read ("1,5" in English). */
	const readingNote = $derived.by(() => {
		const r = conv.reading;
		if (!r.guessed || Number.isNaN(r.value)) return undefined;
		return `Read “${conv.text.trim()}” as ${editableAmount(r.value, conv.locale)}.`;
	});

	/** "5 guineas" typed for a year no source gives the guinea a value in. */
	const unvaluedNote = $derived.by(() => {
		const side = conv.edited;
		const year = side === 'from' ? conv.fromYear : conv.toYear;
		const m = unvaluedMultiple(conv.text, side === 'from' ? fromEra : toEra, year);
		if (!m) return undefined;
		return `No value for the ${m.name} in ${year === undefined ? 'this year' : formatYear(year)}: sources give one for ${multipleYears(m)}.`;
	});

	// ── History (M2): loaded on demand ─────────────────────────────────────────
	$effect(() => session.syncHistory());
	$effect(() => session.syncEngine());
	$effect(() => session.syncMonthly());
	$effect(() => session.syncAssets());
	$effect(() => session.syncHousehold());
	$effect(() => session.checkLinkMonths());

	// Depend on whether a side is pinned, not on its year, so dragging a slider doesn't recompute
	// every year's conversion (tiersByYear never reads the side's own year).
	const fromPinned = $derived(conv.fromYear !== undefined);
	const toPinned = $derived(conv.toYear !== undefined);

	/** The places and wording of household purchasing power, loaded once that is chosen (R-063). */
	let household = $state.raw<typeof import('#lib/components/Household/index.js')>();
	$effect(() => {
		if (conv.byHousehold && !household)
			void import('#lib/components/Household/index.js').then((m) => (household = m));
	});
	/** What a pinned year shows, loaded after the page (N1), or at once where one is pinned. */
	let pins = $state.raw<typeof import('#lib/components/YearPin/index.js')>();
	const loadPins = async () => {
		pins ??= await import('#lib/components/YearPin/index.js');
	};
	/** For saying why a result or a year has its rating. */
	const why: WhyContext = {
		sourceName: (id) => allSources.find((s) => s.id === id)?.name ?? id,
		economyName: (id) => conv.history?.economies[id]?.name ?? id
	};
	const fromCoverage = $derived(
		fromPinned ? pins?.sideCoverage('from', conv, index, why) : undefined
	);
	const toCoverage = $derived(toPinned ? pins?.sideCoverage('to', conv, index, why) : undefined);
	const fromSpans = $derived((fromPinned && pins?.spansFor('from', conv)) || []);
	const toSpans = $derived((toPinned && pins?.spansFor('to', conv)) || []);

	/** A side's month or day, and its reliability, once its months are in. */
	function withinYear(side: Side) {
		const pin = conv.pin(side);
		if (!pin?.month) return undefined;
		const tiers = pin.day ? conv.past?.dayTiers(side) : conv.past?.monthTiers(side);
		const tier = tiers?.[(pin.day ?? pin.month) - 1];
		return tier === undefined ? undefined : { text: formatPeriod(pin), tier };
	}
	const nameOf = (id: CurrencyId) => {
		const c = index.get(id);
		return c ? listName(c) : id;
	};
	// Any currency named on the page opens its details.
	let names = $state.raw<CurrencyNames>();
	const loadNames = async () => {
		const { CurrencyNames } = await import('#lib/format/currency-links.js');
		names ??= new CurrencyNames(index, () => conv.history?.lineage ?? []);
	};
	setCurrencyLinks({
		get names() {
			return names;
		},
		nameOf,
		open: (id) => void browse(conv.edited, id)
	});
	/** What this conversion's own notes are about. */
	const near = $derived([conv.from, conv.to]);
	const fromInflation = $derived(pins?.inflationFor('from', conv, index, fromCoverage));
	const toInflation = $derived(pins?.inflationFor('to', conv, index, toCoverage));

	/** The year a side is first pinned to: 1990, or the last whole one where that has no price. */
	const pinStart = (side: Side): Year =>
		conv.needsAssets
			? ((side === 'from' ? conv.toYear : conv.fromYear) ?? conv.currentYear - 1)
			: 1990;
	const fromMarks = $derived((fromPinned && pins?.marksFor('from', conv, index)) || []);
	const toMarks = $derived((toPinned && pins?.marksFor('to', conv, index)) || []);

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
	const coverageSummary = $derived(
		session.summary && withAssets(session.summary, conv.currentYear)
	);
	function scopeFor(year: Year | undefined) {
		// U9: with a minimum tier set, also hide currencies whose data (that year, or at best)
		// falls below it, once the per-currency summary is in.
		const min = prefs.settings.minTier;
		const summary = coverageSummary;
		const reliable =
			min === LOWEST_TIER || !summary
				? undefined
				: (c: Currency) => {
						const t = bestTierIn(summary.currencies[c.id], year, year);
						return !!t && meetsTier(t, min);
					};
		const rated = `data rated ${min}${min === 'A' ? '' : ' or better'}`;
		if (year === undefined)
			return reliable ? { label: `currencies with ${rated}`, test: reliable } : undefined;
		return {
			label: `currencies in use in ${formatYear(year)}${reliable ? ` with ${rated}` : ''}`,
			// A currency known by several codes is in use from its first (the lira's TRL in 1990).
			test: (c: Currency) => isValidIn(c, year) && (!reliable || reliable(c))
		};
	}

	$effect(() => {
		if (prefs.settings.minTier !== LOWEST_TIER) void session.loadSummary();
	});

	// ── Browse dialog (S4) and settings (U9) ────────────────────────────────────
	// The dialogs load after the page (when the browser is idle, or on first use), keeping them
	// out of the initial bundle (N1).
	const DIALOGS = {
		Browser: async () => {
			// It asks what comes with the pins why a coverage line is rated as it is.
			await loadPins();
			return (await import('#lib/components/CurrencyBrowser/CurrencyBrowser.svelte')).default;
		},
		Settings: async () => (await import('#lib/components/Settings/Settings.svelte')).default,
		Gallery: async () =>
			(await import('#lib/components/CurrencyBrowser/IconGallery.svelte')).default,
		Lineage: async () => (await import('#lib/components/Lineage/LineageTimeline.svelte')).default
	};
	/** The map comes after all the rest, being larger, unless it is asked for sooner. */
	let CurrencyMap =
		$state.raw<(typeof import('#lib/components/CurrencyMap/CurrencyMap.svelte'))['default']>();
	mapScript.load = async () => {
		// Its borders at the same time, rather than once it is there.
		void import('#lib/components/CurrencyMap/ahead.js').then(
			(a) => a.fetchMap(conv.fromYear),
			() => {}
		);
		CurrencyMap ??= (await import('#lib/components/CurrencyMap/CurrencyMap.svelte')).default;
	};
	/** Its script, borders and first outlines, so that it opens at once. */
	const prepareMap = async () => {
		await mapScript.load();
		await (
			await import('#lib/components/CurrencyMap/ahead.js')
		).prepareMap(prefs.settings.mapProjection, conv.fromYear);
	};
	/** When it is pointed at. Without a connection, opening it says so. */
	const mapSoon = () => void prepareMap().catch(() => {});
	/** The conversion on screen comes first: until its history is in, for 10 seconds at most. */
	const conversionShown = async () => {
		const waiting = () =>
			!session.ready ||
			((conv.needsHistory ? !conv.history : conv.needsEngine && !engine.in) &&
				!session.historyError);
		for (let i = 0; i < 40 && waiting(); i++) await new Promise((done) => setTimeout(done, 250));
	};
	const savesData = () =>
		(navigator as { connection?: { saveData?: boolean } }).connection?.saveData === true;
	let dialogs = $state.raw<{
		[K in keyof typeof DIALOGS]?: Awaited<ReturnType<(typeof DIALOGS)[K]>>;
	}>({});
	const loadDialog = async (name: keyof typeof DIALOGS) => {
		const dialog = await DIALOGS[name]();
		if (!dialogs[name]) dialogs = { ...dialogs, [name]: dialog };
	};
	/** The pictures' credits, with the lists of pictures (put into the catalog). */
	let imageCredits = $state.raw<ImageCredit[]>([]);
	/** Again when next asked for, if it fails: the dialogs open without. */
	const loadPictureList = () =>
		loadPictures(fetch, data.catalog).then(
			(credits) => void (imageCredits = credits),
			() => {}
		);
	pictureList.load = loadPictureList;
	async function loadDialogs(): Promise<void> {
		const names = Object.keys(DIALOGS) as (keyof typeof DIALOGS)[];
		await Promise.all([...names.map(loadDialog), loadPictureList()]);
	}

	$effect(() => {
		if (fromPinned || toPinned) void loadPins();
	});
	// One at a time, each when the browser is idle again: together they held up a tap (N1).
	onMount(() => {
		let gone = false;
		const steps: (() => Promise<unknown>)[] = [
			loadPins,
			() => engine.load(),
			// At least 420 KB: not for someone who asked their browser to save data.
			async () => {
				if (savesData()) return;
				await conversionShown();
				await prepareMap();
			},
			// The other currencies' icons, 2.5 MB: likewise.
			async () => {
				if (!savesData()) await loadSprite();
			},
			() => sourceNotes.load(),
			() => failureLater.load(),
			() => whyLater.load(),
			loadNames,
			() => glossaryParts.load(),
			// Their scripts only: made when first opened.
			...Object.values(DIALOGS),
			loadPictureList
		];
		void (async () => {
			for (const step of steps) {
				await idle();
				if (gone) return;
				// One that fails (no connection) is tried again when it is needed.
				await step().catch(() => {});
			}
		})();
		return () => (gone = true);
	});
	// Any currency's icon opens its pictures large, maybe before the dialogs have loaded.
	$effect(() => {
		if (lightbox.open) void loadDialogs();
	});

	/** `detail`: a currency whose details it opens at (the details button beside a picker). */
	const browserAt = (id: string) => ({
		id,
		open: false,
		side: 'from' as Side,
		detail: undefined as CurrencyId | undefined
	});
	const browser = $state(browserAt('browser'));
	/** Another over the map, which stays as it is underneath. */
	const overMap = $state(browserAt('details'));
	let settingsOpen = $state(false);
	let lineageOpen = $state(false);

	/** To the converter, from the top down: each takes its own steps off the browser's Back. */
	async function closeAll() {
		for (const shown of [overMap, currencyMap, browser]) {
			shown.open = false;
			await tick();
		}
	}
	// "Show on the map", in details over the map.
	$effect(() => {
		if (currencyMap.asked) untrack(() => (overMap.open = false));
	});
	async function browse(side: Side, detail?: CurrencyId, on = browser) {
		on.side = side;
		on.detail = detail;
		void session.loadSummary();
		await loadDialogs();
		on.open = true;
	}

	/** Every currency's lineage, which needs the history. */
	async function openLineage() {
		session.wantHistory = true;
		// For the currencies' cards.
		void session.loadSummary();
		await loadDialogs();
		lineageOpen = true;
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
		if (patch.amountStyle !== undefined || patch.extremes !== undefined) {
			const value = conv.parsed;
			conv.amountStyle = prefs.settings.amountStyle;
			conv.numberNames = prefs.settings.extremes === 'names';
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

	// The digits amounts are written in ("latn", "khmr"): the riel's sign is sized to suit (app.css).
	$effect(() => {
		document.documentElement.dataset.digits = new Intl.NumberFormat(
			conv.locale
		).resolvedOptions().numberingSystem;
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

	/** A side pinned to a whole year that only its months have figures for. */
	function wantsMonth(side: Side): Year | undefined {
		const pin = conv.pin(side);
		const cov = side === 'from' ? fromCoverage : toCoverage;
		return pin && !pin.month && cov?.shown[pin.year - cov.min] === 'months' ? pin.year : undefined;
	}
	const monthWanted = $derived(
		(['from', 'to'] as const).flatMap((side) => {
			const year = wantsMonth(side);
			return year === undefined ? [] : [{ year, name: nameOf(conv.codeIn(side, year)) }];
		})[0]
	);
	/** A digital asset has a price for each day, but the other money no rate as fine (R-148). */
	const assetDayWithoutRate = $derived.by(() => {
		const r = conv.result;
		if (!conv.needsAssets || r.ok || r.reason !== 'no-history-rate' || !r.month) return undefined;
		return `${nameOf(r.currency)} has no exchange rate here for ${formatPeriod(r)} itself. Choose the whole year, or US dollars.`;
	});
	const failure = $derived(
		conv.result.ok
			? undefined
			: monthWanted
				? `There is no figure for the whole of ${formatYear(monthWanted.year)} for ${monthWanted.name}, only for its months. Choose a month of ${formatYear(monthWanted.year)}.`
				: (assetDayWithoutRate ??
					failureLater.describe(conv.result, {
						currencyName: (id) => index.get(id)?.name ?? id,
						economyName: (id) => conv.history?.economies[id]?.name ?? id,
						household: household?.describeHousehold
					}))
	);

	/** F6: say when a side was taken as a predecessor or successor. */
	const substitutions = $derived([
		...(latestNote(conv.result) ? [latestNote(conv.result)!] : []),
		...(fromEra && toEra
			? substitutionNotes(conv.result, {
					from: fromEra,
					to: toEra,
					fromWhen: conv.pin('from'),
					toWhen: conv.pin('to'),
					inUse: (id, w) => conv.lineage?.inUse(id, w) ?? true,
					name: (id) => index.get(id)?.name ?? id
				})
			: [])
	]);

	/** Amounts in shillings or annas: how they add up, and changes of code. */
	const unitNotes = $derived<{ text: string; citation: string; url?: string; drawn?: string }[]>(
		[
			...(pins?.forcedNotes(conv) ?? []),
			conv.multiple &&
				(conv.edited === 'from' ? fromEra : toEra) &&
				multipleNote(
					conv.multiple,
					moneyOf(
						conv.edited === 'from' ? fromEra! : toEra!,
						conv.edited === 'from' ? conv.fromYear : conv.toYear
					),
					conv.edited === 'from' ? conv.fromYear : conv.toYear,
					conv.locale
				),
			fromEra && subunitNote(fromEra, conv.fromYear, conv.amounts?.from, conv.locale),
			toEra && subunitNote(toEra, conv.toYear, conv.amounts?.to, conv.locale),
			...(pins?.eraNotes(conv, index) ?? [])
		].filter((n) => !!n)
	);

	const allSources = $derived([
		...(conv.snapshot?.sources ?? []),
		ASSET_SOURCE,
		...(conv.history?.sources ?? []),
		...(conv.household ? [conv.household.data.source] : [])
	]);

	/** F9: the range the two methods give for the derived side, and how far off the other one is. */
	const comparison = $derived.by(() => {
		const c = comparisonOf(conv.result, conv.alternative);
		const cur = conv.edited === 'from' ? toEra : fromEra;
		if (!c || !cur || !conv.result.ok) return undefined;
		const [low, high] = [conv.result.amount, c.amount].sort((a, b) => a - b) as [number, number];
		// Its price year is the derived side's, as in the result line.
		const pin = conv.pin(conv.edited === 'from' ? 'to' : 'from');
		// Rounded as the rougher of the two is (an order of magnitude to two figures).
		const tier = worstTier([
			conv.result.tier,
			...(conv.alternative?.ok ? [conv.alternative.tier] : [])
		]);
		return {
			// The price year is said once, after the second amount.
			low: { ...money(cur, roundForTier(low, tier), pin, tier), when: '' },
			high: money(cur, roundForTier(high, tier), pin, tier),
			other: money(cur, roundForTier(c.amount, tier), pin, tier),
			diff: formatPercentChange(c.change, conv.locale)
		};
	});

	const linkNotices = $derived(
		session.linkProblems.flatMap((problem) => {
			const text = failureLater.linkProblem(problem, {
				from: fromCurrency?.name ?? conv.from,
				to: toCurrency?.name ?? conv.to
			});
			return text ? [{ problem, text }] : [];
		})
	);

	/** "gold" or "silver": the metal of a side that is metal money (conv.metalSide). */
	const metalName = $derived(conv.metalSide === 'XAG' ? 'silver' : 'gold');

	const CODES = [
		{ id: 'show', label: 'Show', hint: '$100.00 USD' },
		{ id: 'hide', label: 'Hide', hint: '$100.00' }
	] as const;

	const tierColor = (r: ConversionResult | undefined) =>
		r?.ok ? `var(--tier-${r.tier.toLowerCase()})` : undefined;

	/**
	 * Whether there is a method to choose: the price methods differ, or one product's price is another
	 * (dollars across time, R-149). A product already chosen can always be left again.
	 */
	const methodOpen = $derived(
		conv.methodMatters ||
			isQuantity(conv.method) ||
			(conv.quantityOffered &&
				(conv.fromYear ?? conv.currentYear) !== (conv.toYear ?? conv.currentYear))
	);

	/** Wherever a year is pinned, so dragging a slider doesn't make it come and go. */
	const methodShown = $derived(
		!!pins &&
			(conv.quantityOffered ||
				isQuantity(conv.method) ||
				(conv.from !== conv.to && (conv.fromYear !== undefined || conv.toYear !== undefined)))
	);
	/** Likewise for currencies that are ever written their own way. */
	const styleShown = $derived(
		[fromCurrency, toCurrency].some((c) => c && hasOwnStyle(c, conv.locale))
	);

	/** The sources behind the result shown, not every source there is (F8). */
	const used = $derived(conv.result.ok ? usedSources(conv.result.steps, allSources) : []);

	/** No year can be rated until both places are known. */
	const placeWanted = $derived(
		conv.byHousehold && !!conv.household && !(conv.place('from') && conv.place('to'))
	);
	/** Already the address's hash, the link wouldn't open a list since closed. */
	function openSource(id: string) {
		const list = document.getElementById(`source-${id}`)?.closest('details');
		if (list) list.open = true;
	}

	onMount(() => {
		prefs.load(browserStorage());
		prefs.remap((id) => index.entry(id)?.id ?? id);
		browserLocale = navigator.language;
		const { numberLocale, amountStyle, extremes } = prefs.settings;
		conv.amountStyle = amountStyle;
		conv.numberNames = extremes === 'names';
		void session.start(new URLSearchParams(page.url.search), numberLocale || browserLocale, {
			last: prefs.last,
			store: browserStorage()
		});
		// Offline use (U7), and today's rates once a lost connection is back.
		update.start(resolve('/'), conversionShown().then(spriteSettled));
		const online = () => {
			if (session.offline) void session.refreshRates(browserStorage());
		};
		window.addEventListener('online', online);
		// The link has been read: a marker for tests that must not race hydration.
		document.documentElement.dataset.hydrated = 'true';
		arrived = conv.toSearchParams().toString();
		return () => window.removeEventListener('online', online);
	});

	/**
	 * The prerendered page shows the default conversion. Where another is coming, app.html hides it
	 * until that one is in, with its data (or it takes long enough to say so).
	 */
	const reveal = () => delete document.documentElement.dataset.pending;
	/** The single-file build has its data with it, so it is worth the wait for a complete page. */
	const REVEAL_AFTER = BUNDLED_DATA ? 5000 : 600;
	$effect(() => {
		const r = conv.result;
		const waiting = !r.ok && r.reason === 'history-loading' && !session.blockingError;
		const pinsIn = pins || !(fromPinned || toPinned);
		if (session.ready && !waiting && pinsIn) reveal();
	});
	onMount(() => {
		const timer = setTimeout(reveal, REVEAL_AFTER);
		return () => clearTimeout(timer);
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
		// After any popup's own history steps, which would otherwise undo the new entry.
		await inTurn(async () => {
			if (params === new URL(location.href).searchParams.toString()) return;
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
		});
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

{#snippet moneyText(m: {
	value: MoneyParts;
	id: CurrencyId;
	code: string | undefined;
	iso: boolean;
	note: string | undefined;
	when: string;
	drawn?: boolean;
})}
	<!-- The symbol in the UI's sans face, as on the badge and in the amount fields; the escudos'
	     cifrão sits in the decimal separator's place (250$50), and the réis' after the thousands
	     (60$500), with Brazil's "Rs" before. -->
	<bdi dir={m.value.dir}>
		{#if m.value.fraction !== undefined}{#if m.value.lead}<span class="sym">
					{m.value.lead}
				</span>&nbsp;{/if}{m.value.number}<span
				class="sym"
				class:drawn-sign={m.drawn}
				lang={symbolLang(m)}
				class:arabic={ARABIC.test(m.value.symbol)}
			>
				{m.value.symbol}
			</span>{m.value.fraction}{:else}{#if m.value.symbol && m.value.before}<span
					class="sym"
					class:drawn-sign={m.drawn}
					lang={symbolLang(m)}
					class:arabic={ARABIC.test(m.value.symbol)}
				>
					{m.value.symbol}
				</span>{m.value.gap}{/if}{m.value.number}{#if m.value.symbol && !m.value.before}{m.value
					.gap}<span
					class="sym"
					class:drawn-sign={m.drawn}
					lang={symbolLang(m)}
					class:arabic={ARABIC.test(m.value.symbol)}
				>
					{m.value.symbol}
				</span>{/if}{m.value.suffix ?? ''}{/if}
	</bdi>{#if m.code}&nbsp;<span class="ccy" class:non-iso={!m.iso}>
			<CurrencyLink id={m.id} text={m.code} note={m.note} />
		</span>{/if}<!-- A space that may break: the price year goes to the next line rather than the
	     figures being split. -->{m.when &&
		' '}{#if m.when}<span class="when">{m.when}</span>{/if}
{/snippet}

<svelte:head>
	<title>ChronoFX</title>
	<!-- The bundled rates' date, for app.html: newer live rates saved by an earlier visit hide the
	     page until the app shows them. -->
	<meta name="rates-date" content={data.rates.date} />
	<!-- One small image holds the most common currencies' icons; fetch it with the page, not after.
	     (Not in the single-file build, where it is already in the page.) -->
	{#if !FIRST_ICONS_URL.startsWith('data:')}
		<link rel="preload" as="image" type="image/webp" href={FIRST_ICONS_URL} />
	{/if}
</svelte:head>

<main>
	<header>
		<div class="masthead">
			<div class="emblem"><Emblem /></div>
			<h1><span class="visually-hidden">ChronoFX</span><Wordmark /></h1>
			<p class="tagline">Convert money between currencies and across time.</p>
		</div>
	</header>
	<!-- Under the masthead's rule, over the converter. -->
	<nav class="tools" aria-label="Tools">
		<button type="button" title="Browse currencies" onclick={() => browse(conv.edited)}>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<circle cx="10" cy="10" r="7.5" />
				<ellipse cx="10" cy="10" rx="3.2" ry="7.5" />
				<path d="M2.5 10h15" />
			</svg>
			<span>Browse <span class="extra">currencies</span></span>
		</button>
		<button
			type="button"
			class="lineage"
			aria-label="Currency lineage"
			title="Currency lineage: how currencies split and merged"
			onclick={openLineage}
		>
			<!-- A family tree. -->
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<circle cx="10" cy="4" r="2" />
				<circle cx="4.5" cy="16" r="2" />
				<circle cx="15.5" cy="16" r="2" />
				<path d="M10 6v4.5M4.5 10.5h11M4.5 10.5V14M15.5 10.5V14" />
			</svg>
			<span>Lineage</span>
		</button>
		<button
			type="button"
			class="map"
			aria-label="Map of currencies"
			title="Map: where and when currencies were used"
			onpointerenter={mapSoon}
			onfocus={mapSoon}
			onclick={() => showMap(undefined, conv.fromYear)}
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path d="M2.5 5 7.5 3l5 2 5-2v12l-5 2-5-2-5 2zM7.5 3v12M12.5 5v12" />
			</svg>
			<span>Map</span>
		</button>
		<button
			type="button"
			class="copy"
			onclick={copyLink}
			title="Put this conversion in the address bar and copy it"
		>
			<svg viewBox="0 0 20 20" aria-hidden="true">
				<path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5L9.8 5.2" />
				<path d="M11.5 8.5a3.5 3.5 0 0 0-5 0L4 11a3.5 3.5 0 0 0 5 5l1.2-1.2" />
			</svg>
			<span>Copy link</span>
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

	{#if dialogs.Browser}{#each CurrencyMap ? [browser, overMap] : [browser] as b (b.id)}<dialogs.Browser
				id={b.id}
				over={b === overMap}
				bind:open={b.open}
				side={b.side}
				locale={conv.locale}
				detail={b.open ? b.detail : undefined}
				{index}
				{prefs}
				summary={coverageSummary}
				summaryError={session.summaryError}
				details={session.details}
				detailsError={session.detailsError}
				assets={conv.assets}
				assetsError={session.assetsError}
				history={conv.history}
				territoryNames={data.catalog.territoryNames}
				{imageCredits}
				selected={{ from: conv.from, to: conv.to }}
				onchoose={(side, id) => {
					choose(side, id);
					void closeAll();
				}}
				onretry={() => session.loadSummary()}
				ondetails={(id) => {
					void session.loadDetails();
					if (isAsset(id)) void session.loadAssets();
					session.wantHistory = true;
				}}
				onretrydetails={(id) => {
					void session.loadDetails();
					if (isAsset(id)) void session.loadAssets();
				}}
				coverageWhy={pins?.coverageWhyOf(session, why)}
			/>{/each}{/if}
	{#if dialogs.Gallery && lightbox.currency}<dialogs.Gallery
			bind:open={lightbox.open}
			bind:index={lightbox.index}
			currency={lightbox.currency}
			credits={imageCredits}
		/>{/if}
	{#if dialogs.Lineage}<dialogs.Lineage
			bind:open={lineageOpen}
			{index}
			links={conv.history?.lineage}
			events={conv.history?.events}
			error={session.historyError}
			locale={conv.locale}
			onretry={() => session.retryHistory()}
			summary={session.summary}
			summaryError={session.summaryError}
			territoryNames={data.catalog.territoryNames}
			{prefs}
			selected={{ from: conv.from, to: conv.to }}
			side={conv.edited}
			onchoose={(side, id) => {
				choose(side, id);
				lineageOpen = false;
			}}
			ondetails={(id) => void browse(conv.edited, id)}
		/>{/if}
	{#if CurrencyMap}<CurrencyMap
			bind:open={currencyMap.open}
			bind:id={currencyMap.id}
			start={currencyMap.year}
			asked={currencyMap.asked}
			{index}
			{prefs}
			territoryNames={data.catalog.territoryNames}
			ondetails={(id) => void browse(conv.edited, id, overMap)}
		/>{/if}
	{#if dialogs.Settings}<dialogs.Settings
			bind:open={settingsOpen}
			{prefs}
			{browserLocale}
			onupdate={updateSettings}
		/>{/if}

	<UpdateNotice />
	{#if session.noTemporal}
		<p class="browser-warning" role="alert">
			<strong>Your browser is missing the JavaScript Temporal API.</strong>
			Conversions still work, but live rates and date features are off — showing rates from
			{data.rates.date}. Update your browser to get them.
		</p>
	{/if}

	{#each linkNotices as { problem, text } (problem)}
		<div class="notice link-notice">
			<p role="status"><CurrencyText {text} {near} /></p>
			<button
				type="button"
				aria-label="Close this notice"
				title="Close"
				onclick={() => session.dismissProblem(problem)}
			>
				<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" /></svg>
			</button>
		</div>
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
							onpin={() => conv.setYear('from', pinStart('from'))}
							onunpin={() => conv.setYear('from', undefined)}
						/>
					{/snippet}
					{#snippet pin()}
						{#if pins}<pins.YearPin
								id="from-pin"
								side="source"
								year={conv.fromYear}
								min={fromCoverage?.min ?? 1900}
								max={conv.currentYear}
								tiers={placeWanted ? undefined : fromCoverage?.shown}
								waiting={placeWanted}
								used={pins.usedTier('from', conv)}
								latestFor={fromCoverage?.latestFor}
								within={withinYear('from')}
								explain={fromCoverage?.explain}
								marks={fromMarks}
								spans={fromSpans}
								onchange={(y) => conv.setYear('from', y)}
							/>{/if}
						{#if pins}<pins.HighInflation
								side="from"
								{session}
								inflation={fromInflation}
								dated={pins.datedFor('from', conv, fromCoverage)}
								bind:open={pickers.from}
							/>{/if}
					{/snippet}
				</ConversionSide>

				<div class="direction">
					<span class="arrow" aria-hidden="true">
						<span class="wide">→</span>
						<!-- Drawn, not a character: fonts place ↓ above the middle of its line. -->
						<svg class="narrow" viewBox="0 0 20 28">
							<path d="M8.8 1h2.4v19.5l6.3-4.2 1 1.4L10 27l-8.5-9.3 1-1.4 6.3 4.2z" />
						</svg>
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
							onpin={() => conv.setYear('to', pinStart('to'))}
							onunpin={() => conv.setYear('to', undefined)}
						/>
					{/snippet}
					{#snippet pin()}
						{#if pins}<pins.YearPin
								id="to-pin"
								side="target"
								year={conv.toYear}
								min={toCoverage?.min ?? 1900}
								max={conv.currentYear}
								tiers={placeWanted ? undefined : toCoverage?.shown}
								waiting={placeWanted}
								used={pins.usedTier('to', conv)}
								latestFor={toCoverage?.latestFor}
								within={withinYear('to')}
								explain={toCoverage?.explain}
								marks={toMarks}
								spans={toSpans}
								onchange={(y) => conv.setYear('to', y)}
							/>{/if}
						{#if pins}<pins.HighInflation
								side="to"
								{session}
								inflation={toInflation}
								dated={pins.datedFor('to', conv, toCoverage)}
								bind:open={pickers.to}
							/>{/if}
					{/snippet}
				</ConversionSide>
			</div>

			<!-- The result straight under the amounts, the first thing to see; the choices that shape it
			     follow. -->
			<div class="result" aria-live="polite">
				{#if summary}
					{@const tier = conv.result.ok ? conv.result.tier : 'A'}
					{@const exact = isOneToOne(conv.result)}
					<p class="summary">
						<span
							class="from"
							style:--hue={fromCurrency ? colourOf(fromCurrency).hue : undefined}
							style:--chroma={fromCurrency ? (colourOf(fromCurrency).chroma ?? 1) : undefined}
						>
							{@render moneyText(summary.from)}
						</span>
						<span class="outcome">
							<!-- Conversions are estimates: ≈, in the result's reliability colour. Not so for the
							     same money on both sides. An order of magnitude (E) says so in words: "about". -->
							<span
								class="approx"
								class:word={tier === 'E'}
								style:color="var(--tier-{tier.toLowerCase()})"
							>
								{#if tier === 'E' && !exact}about{:else}<span aria-hidden="true">
										{exact ? '=' : '≈'}
									</span><span class="visually-hidden">
										{exact ? 'equals' : 'approximately'}
									</span>{/if}
							</span>
							<strong
								class="to tier-{tier}"
								style:--hue={toCurrency ? colourOf(toCurrency).hue : undefined}
								style:--chroma={toCurrency ? (colourOf(toCurrency).chroma ?? 1) : undefined}
							>
								<span class="ruled">{@render moneyText(summary.to)}</span>
							</strong>
							<TierBadge {tier} compact subject="this result">
								<WhyList
									lead="Set by its weakest steps (see “How this was calculated”):"
									reasons={whyLater.resultSummary(conv.result, why)}
								/>
							</TierBadge>
						</span>
					</p>
					{#each substitutions as note (note)}<p class="substitution">
							<CurrencyText text={note} {near} />
						</p>{/each}
					{#each unitNotes as note (note.text)}<p class="substitution">
							{#each note.drawn ? note.text.split(note.drawn) : [note.text] as part, i (i)}{#if i}<span
										class="drawn-sign"
									>
										{note.drawn}
									</span>{/if}<CurrencyText text={part} {near} />{/each}
							{#if note.url}
								<!-- External source, not an app route. -->
								<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
								<a href={note.url} target="_blank" rel="noopener">({note.citation})</a>
							{:else}({note.citation}){/if}
						</p>{/each}
					{#each nameNotes as note (note)}<p class="substitution">{note}</p>{/each}
					{#if readingNote}<p class="substitution">{readingNote}</p>{/if}
					{#if session.offline && (conv.fromYear === undefined || conv.toYear === undefined)}
						<p class="substitution">{session.ratesNotice}</p>
					{/if}
					{#if comparison}
						<p class="compare">
							{#if conv.needsAssets}
								To another question, “{pins?.methodLabel(
									conv,
									conv.effectiveMethod === 'itc' ? 'cti' : 'itc'
								)}”, the answer is {@render moneyText(comparison.other)} ({comparison.diff}).
							{:else}
								Depending on the method, {@render moneyText(comparison.low)} to
								{@render moneyText(comparison.high)} (the other method gives {comparison.diff}).
							{/if}
						</p>
					{/if}
				{:else if empty}
					<!-- Nothing to convert yet; no error for an amount being typed. -->
				{:else if invalid}
					<p class="summary error">{unvaluedNote ?? 'Enter a valid amount.'}</p>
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

			{#snippet methodChoice()}
				<ButtonGroup
					name="method"
					legend="Method"
					options={pins?.methodOptions(conv) ?? []}
					value={conv.method}
					onchange={(m) => (conv.method = m)}
					disabled={!methodOpen}
					inUse={conv.methodMatters && isAutomatic(conv.method) && !elsewhere(conv.effectiveMethod)
						? conv.effectiveMethod
						: undefined}
					suggested={conv.methodMatters && !isAutomatic(conv.method) && !conv.needsAssets
						? {
								// Going through US or British prices isn't a choice of its own, but what "Most accurate" does.
								id: elsewhere(conv.bestMethod) ? 'accurate' : conv.bestMethod,
								why: elsewhere(conv.bestMethod) ? 'has a result here' : 'most supported here',
								color: tierColor(conv.bestResult)
							}
						: undefined}
					inUseColor={tierColor(conv.result)}
				/>
			{/snippet}
			<!-- The method is shown whenever a year is pinned, so dragging a slider through the other side's
			     year (where the methods agree) doesn't make it vanish and the page jump. -->
			<div class="choices">
				<OverflowRow
					label="Display"
					first={methodShown && !conv.byHousehold ? methodChoice : undefined}
				>
					{#snippet rest(prefix)}
						{#if styleShown}
							<ButtonGroup
								name="{prefix}amount-style-here"
								legend="Amounts"
								options={AMOUNT_STYLES}
								value={conv.amountStyle}
								onchange={(amountStyle) => updateSettings({ amountStyle })}
							/>
						{/if}
						{#if extreme.length}
							<ButtonGroup
								name="{prefix}extremes-here"
								legend={extreme.some((v) => v > 1) ? 'Large numbers' : 'Small numbers'}
								options={EXTREMES}
								value={prefs.settings.extremes}
								onchange={(extremes) => updateSettings({ extremes })}
							/>
						{/if}
						<ButtonGroup
							name="{prefix}codes-here"
							legend="Currency codes"
							options={CODES}
							value={prefs.settings.showCodes ? 'show' : 'hide'}
							onchange={(v) => updateSettings({ showCodes: v === 'show' })}
						/>
					{/snippet}
				</OverflowRow>
				{#if methodShown && !conv.byHousehold}
					<!-- Below them all: in the method's own group, a long reason would widen it. -->
					{#if !methodOpen}<p class="best-reason">
							Both sides are in the same {conv.pin('from')?.day
								? 'day'
								: conv.pin('from')?.month
									? 'month'
									: 'year'}, so the methods give the same result.
						</p>{:else}{@const reason = pins?.bestReason(conv)}{#if reason}<p class="best-reason">
								{reason}
							</p>{/if}{/if}
				{/if}
				{#if !conv.needsAssets}
					<HouseholdChoice on={conv.byHousehold} onchange={(on) => conv.setHousehold(on)}>
						{#if household}<household.HouseholdPlaces
								{conv}
								names={nameOf}
								money={(side, v, p, tier) =>
									money((side === 'from' ? fromEra : toEra)!, v, p, tier)}
								{moneyText}
							/>{/if}
					</HouseholdChoice>
				{/if}
			</div>

			{#if conv.result.ok}
				<CalculationPanel
					steps={conv.result.steps}
					tier={conv.result.tier}
					sources={allSources}
					economies={conv.history?.economies}
					caution={TIER_INFO[conv.result.tier].caution}
					locale={conv.locale}
					numberNames={conv.numberNames}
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
		{#each used as u (u.label)}
			<!-- On one line: no space before a comma. -->
			<!-- prettier-ignore -->
			<p class="rates">
				{u.label}: {#each u.parts as p, i (i)}{#if i};&nbsp;{/if}{#each p.names as n, k (n.id)}{#if k}&nbsp;+&nbsp;{/if}{#if sourceNotes.lists(n.id)}<a href="#source-{n.id}" onclick={() => openSource(n.id)}>{n.name}</a>{:else}{n.name}{/if}{/each}{#if p.when}, {p.when}{/if}{#if p.date}, <time datetime={p.date} title={p.date}>{formatDate(p.date, conv.locale)}</time>{/if}{/each}
			</p>
		{/each}
		{#if session.ratesNotice ?? session.staleNotice}<p class="notice" role="status">
				{session.ratesNotice ?? session.staleNotice}
			</p>{/if}
		<p class="muted">
			The sources of the result above, for information only. “How this was calculated” cites each
			step’s in full, in APA style (7th ed.).
		</p>
		{#if conv.needsAssets}
			<p class="muted">
				Digital asset prices: Coin Metrics, licensed
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
				<a href={ASSET_LICENCE.url} target="_blank" rel="noopener noreferrer">
					{ASSET_LICENCE.name}
				</a>, for non-commercial use only. Averages and cross rates are ChronoFX’s own.
			</p>
		{/if}
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<p class="muted">
			Every source, with its licence:
			<a href={ATTRIBUTIONS} data-sveltekit-reload>attributions and methodology</a>.
		</p>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
		<ReferencesLater
			locale={conv.locale}
			sources={[
				...data.catalog.sources,
				...(conv.snapshot?.sources ?? []),
				ASSET_SOURCE,
				...(conv.household ? [conv.household.data.source] : [])
			]}
			history={conv.history}
			onopen={() => {
				session.wantHistory = true;
				void session.loadHousehold();
			}}
		/>
	</footer>
</main>

<style>
	main {
		max-width: 58rem;
		margin: 0 auto;
		padding: max(1.75rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
			max(2.5rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
	}

	/* Masthead: the emblem beside the drawn name, over a double rule. */
	header {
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
	/* Under the rule, over the panel. */
	.tools {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		margin: 0.9rem 0 1.25rem;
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
			padding-bottom: 0.7rem;
		}
		/* Larger text wraps the last buttons to a second line, never past the rule's end. */
		.tools {
			position: relative;
			margin: 0.7rem 0 1rem;
		}
		.tools button {
			flex: none;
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
		.tagline {
			grid-column: 1 / -1;
			font-size: clamp(0.84rem, 4.35vw, 1.1rem);
			white-space: nowrap;
		}
	}
	/*
	 * The tools give up their labels in turn as room runs out: first Lineage's and Map's, then
	 * Settings's and Copy link's (icons of their own), then "currencies" from Browse.
	 */
	@media (max-width: 42.99rem) {
		.tools .lineage,
		.tools .map {
			width: 2.5rem;
			justify-content: center;
			padding: 0;
		}
		/* Still the button's name for screen readers. */
		.lineage span,
		.map span {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
		}
	}
	@media (max-width: 35.99rem) {
		.tools .settings,
		.tools .copy {
			width: 2.5rem;
			justify-content: center;
			padding: 0;
		}
		.settings span,
		.copy span {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
		}
	}
	/* A little closer, so "Browse currencies" still fits a 440-pixel phone. */
	@media (max-width: 27.99rem) {
		.tools {
			gap: 0.4rem;
		}
		.tools button {
			padding-inline: 0.6rem;
		}
	}
	@media (max-width: 27.49rem) {
		.extra {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
		}
	}
	@media (max-width: 22.49rem) {
		.tools button {
			padding-inline: 0.5rem;
		}
		.tools .icon-only,
		.tools .lineage,
		.tools .map,
		.tools .settings,
		.tools .copy {
			padding: 0;
		}
		main {
			padding-inline: max(0.75rem, env(safe-area-inset-left))
				max(0.75rem, env(safe-area-inset-right));
		}
	}
	@media (max-width: 20.49rem) {
		.tools button {
			width: 2.5rem;
			justify-content: center;
			padding: 0;
		}
		.tools button > span {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip: rect(0 0 0 0);
			white-space: nowrap;
		}
	}
	/*
	 * Tablets, and phones on their side: the screen is short for its width, and the converter and
	 * its result should show without scrolling. The masthead shrinks.
	 */
	@media (min-width: 44rem) and (max-height: 68rem) {
		main {
			padding-top: max(1rem, env(safe-area-inset-top));
		}
		header {
			padding-bottom: 0.6rem;
		}
		.masthead {
			--emblem: 3.6rem;
			--gap: 0.8rem;
		}
		h1 {
			width: 14rem;
		}
		.tagline {
			margin-top: 0.15rem;
			font-size: 0.95rem;
		}
		.tools {
			margin: 0.6rem 0 1rem;
		}
	}
	/* A phone on its side: a few hundred pixels tall, so only what the converter needs. */
	@media (min-width: 44rem) and (max-height: 30rem) {
		main {
			padding-top: max(0.6rem, env(safe-area-inset-top));
		}
		header {
			padding-bottom: 0.4rem;
		}
		.tools {
			margin: 0.5rem 0 0.75rem;
		}
		.masthead {
			--emblem: 2.6rem;
			--gap: 0.6rem;
			/* The subtitle beside the name, not under it: a line less. */
			grid-template-columns: var(--emblem) auto auto;
		}
		h1 {
			width: 10.5rem;
		}
		.tagline {
			grid-column: 3;
			max-width: 12rem;
			margin: 0;
			font-size: 0.82rem;
			line-height: 1.25;
		}
		main .card {
			padding-block: 0.9rem;
		}
		.tools button {
			min-height: 2.5rem;
		}
		.tools .icon-only {
			width: 2.5rem;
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
			display: block;
			width: 1.25rem;
			height: 1.75rem;
			fill: currentColor;
		}
		/* One line between the two sides, not two: the arrow in the middle, Swap at the end. */
		.direction {
			display: grid;
			grid-template-columns: 1fr auto 1fr;
			padding-block: 0;
		}
		.arrow {
			grid-column: 2;
		}
		.swap {
			grid-column: 3;
			justify-self: end;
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
		font-size: clamp(1.5rem, 5vw, 2.4rem);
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
		padding: 0.6rem 0.9rem 0.8rem;
		border: 1.5px solid var(--border);
		border-left: 5px solid var(--accent);
		border-radius: var(--radius-sm);
		background: var(--result-bg);
	}
	/* Wraps as one, so the ≈ or = never ends a line. */
	.outcome {
		display: inline-flex;
		align-items: baseline;
		gap: 0.6rem;
		min-width: 0;
	}
	/* What was given, quieter and smaller than what it comes to. */
	.summary .from {
		font-size: 0.72em;
		color: oklch(var(--cur-text-l) calc(var(--badge-c) * 0.8 * var(--chroma, 1)) var(--hue, 250));
	}
	.summary .to {
		--line: var(--tier-a);
		font-weight: 700;
		color: oklch(var(--cur-text-l) calc(var(--badge-c) * var(--chroma, 1)) var(--hue, 250));
	}
	/*
	 * The reliability rule: a border, not text-decoration, so it runs unbroken under the amount,
	 * price year and code, whose sizes and baselines differ. On an inline box, so a result that
	 * wraps has it under each of its lines.
	 */
	.summary .ruled {
		border-bottom: 3px solid var(--line);
		padding-bottom: 0.04em;
		-webkit-box-decoration-break: clone;
		box-decoration-break: clone;
	}
	.approx {
		font-weight: 700;
	}
	@media (max-width: 22.49rem) {
		.summary {
			padding-inline: 0.6rem;
			font-size: 1.35rem;
		}
		.outcome {
			gap: 0.4rem;
		}
	}
	.summary .to.tier-B {
		--line: var(--tier-b);
	}
	.summary .to.tier-C {
		--line: var(--tier-c);
	}
	.summary .to.tier-D {
		--line: var(--tier-d);
	}
	/* Dashed, as E's badge: a size, not a figure. */
	.summary .to.tier-E {
		--line: var(--tier-e);
	}
	.summary .to.tier-E .ruled {
		border-bottom-style: dashed;
	}
	.approx.word {
		font-size: 0.6em;
		font-weight: 600;
		letter-spacing: 0.02em;
	}
	/* The currency symbol, in the face the badge and amount fields use. */
	.summary .sym {
		font-family: var(--font);
		font-weight: 600;
		font-size: 0.92em;
	}
	/* Arabic abbreviations are mostly below the line: raised to stand level with the figures. */
	.sym.arabic {
		position: relative;
		top: -0.09em;
	}
	/* The price year: there to read, but quieter than the amount. */
	.summary .when,
	.summary .ccy {
		white-space: nowrap;
	}
	.summary .when {
		font-family: var(--font);
		/* Legible beside the smaller amount too. */
		font-size: max(0.5em, 0.8rem);
		font-weight: 500;
		color: var(--text-muted);
		vertical-align: 0.2em;
	}
	.ccy {
		font-family: var(--mono);
		font-size: max(0.62em, 0.85rem);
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
		display: flex;
		align-items: flex-start;
		gap: 0.5rem;
		margin: 0 0 1rem;
	}
	.link-notice p {
		flex: 1;
		margin: 0;
	}
	.link-notice button {
		display: grid;
		flex: none;
		place-items: center;
		width: 1.75rem;
		height: 1.75rem;
		margin: -0.15rem -0.3rem -0.15rem 0;
		padding: 0;
		border: 0;
		border-radius: var(--radius-sm);
		background: none;
		color: inherit;
		cursor: pointer;
	}
	.link-notice button:hover {
		background: color-mix(in srgb, currentColor 12%, transparent);
	}
	.link-notice svg {
		width: 1rem;
		height: 1rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.8;
		stroke-linecap: round;
	}
</style>
