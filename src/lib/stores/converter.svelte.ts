import { isAsset, type AssetPack } from '#lib/domain/assets.js';
import type { ConversionContext } from '#lib/domain/convert.js';
import * as today from '#lib/domain/convert-now.js';
import { engine } from '#lib/stores/engine-later.svelte.js';
import type { HouseholdKit } from '#lib/domain/household.js';
import type { ConverterPast } from './converter-past.js';
import type { Lineage } from '#lib/domain/lineage.js';
import type {
	ConversionMethod,
	ConversionRequest,
	ConversionResult,
	ConversionSideInput,
	CurrencyId,
	History,
	Month,
	Monthly,
	Period,
	RateSnapshot,
	Year
} from '#lib/domain/types.js';
import {
	EARLIEST_YEAR,
	formatYear,
	formatYears,
	parsePeriod,
	periodText,
	yearOf
} from '#lib/domain/period.js';
import {
	compareReliability,
	decimalsForTier,
	isAtLeast,
	keepsMonth,
	keepsPayersPrices,
	roundForTier,
	worstTier
} from '#lib/domain/reliability.js';
import {
	canonicalAmount,
	editableAmount,
	formatAmount,
	parseCanonicalAmount,
	readAmount,
	takesName,
	type ParsedAmount
} from '#lib/format/number.js';
import type { AmountStyle } from '#lib/format/currency.js';
import {
	formatSubunits,
	isExact,
	readSubunits,
	subunitsOf,
	type SubunitSystem
} from '#lib/format/subunits.js';
import type { LinkProblem } from '#lib/format/summary.js';
import { readMultiple, type MultipleReading } from '#lib/format/multiples.js';
import { QUANTITY_MEASURES } from '#lib/domain/quantity.js';
import { displayCode, eraAt, type CurrencyIndex } from '#lib/data/catalog.js';

export type { LinkProblem };

export type Side = 'from' | 'to';

/** At today's rates until the engine is in (`needsEngine`). */
const convert: typeof today.convert = (req, ctx) => (engine.in ?? today).convert(req, ctx);
const convertInverse: typeof today.convertInverse = (amount, req, ctx) =>
	(engine.in ?? today).convertInverse(amount, req, ctx);

/**
 * A method, or one of two ways of picking it for each conversion:
 * - 'accurate': the payer's own prices (itc) wherever they give a fair result (keepsPayersPrices).
 * - 'supported': whichever rests on better-rated data (compareReliability).
 *
 * The third method, through US prices, can't be chosen: both fall back on it when the others fail.
 * The fourth, by weight of metal, can be, where a side is metal money (`metalSide`); the fifth,
 * in wheat, where a side is pinned before 1915 (`wheatEra`); the sixth, in barley (Babylon's
 * prices), where a side is pinned before 1500 (`deep`); the seventh, in days of work, where a side
 * is pinned before 1915 (`labourEra`, as wheat); each where it gives a
 * result. Both automatic choices fall back on British prices, reached with wheat (`gb`, which can't
 * be chosen either), then wheat, then barley, then metal, when no prices can
 * be followed (ancient money); days of work, with far fewer data, only when chosen.
 * So are sheep, cattle and horses (R-166), offered as wheat is, with a price in few places and years.
 * So are bread, rice and electricity (R-149), for one money against itself (`quantityOffered`).
 * Household purchasing power (R-063) compares two places, so it has a control of its own
 * (`setHousehold`) and is only ever chosen.
 */
export type MethodChoice = Exclude<ConversionMethod, 'ref' | 'gb'> | 'accurate' | 'supported';
export const METHOD_CHOICES: readonly MethodChoice[] = [
	'accurate',
	'supported',
	'itc',
	'cti',
	'wheat',
	'barley',
	'labour',
	'sheep',
	'cattle',
	'horses',
	'metal',
	...QUANTITY_MEASURES,
	'household'
];
export const isAutomatic = (m: MethodChoice): m is 'accurate' | 'supported' =>
	m === 'accurate' || m === 'supported';

/** Before 1500 most money has no price index; England's, or wheat, stands in (methods 'gb', 'wheat'). */
const DEEP_BEFORE: Year = 1500;
type Pinned = { from: { pin?: Period }; to: { pin?: Period } };
const isBefore = (sides: Pinned, year: Year) =>
	[sides.from.pin, sides.to.pin].some((p) => p && p.year < year);
const isDeep = (sides: Pinned) => isBefore(sides, DEEP_BEFORE);
/**
 * Wheat prices run every year from 1260, but "In wheat" is offered only for a side pinned before
 * 1915: a fifth method button folds the display options into a menu, which years as common as
 * 1950 shouldn't pay for. Later years are still priced in wheat as the other side.
 */
const WHEAT_BEFORE: Year = 1915;
/**
 * "In days of work" is offered for a side pinned before 1915, as "In wheat" is, and for the same
 * reason: a fifth method button folds the display options into a menu (decided 2026-12-14).
 * England's day wages run on to 2009 (Rogers, R-034 and R-083, Bowley, the Board of Trade,
 * Hansard and the Wages Board's reports), so a link that names the method gives a result for
 * later years too, and the UK's national minimum wage follows from 2010.
 */
const LABOUR_BEFORE: Year = 1915;

export interface ConverterInit {
	from?: CurrencyId;
	to?: CurrencyId;
	/** Amount text as the user would type it in the current locale. */
	amount?: string;
	edited?: Side;
	method?: MethodChoice;
	fromYear?: Year;
	toYear?: Year;
	/** With a year: one of its months. */
	fromMonth?: Month;
	toMonth?: Month;
	/** With a month: one of its days. */
	fromDay?: number;
	toDay?: number;
	/** Where each side's money is spent (ISO 3166), for household purchasing power. */
	fromPlace?: string;
	toPlace?: string;
}

/**
 * The starting state. Links leave out the default method, so changing it changes what links
 * already shared show.
 */
export const DEFAULTS = { from: 'USD', to: 'EUR', amount: '100', method: 'accurate' } as const;

/** URL parameters read back, plus anything in them that was ignored. */
export interface LinkState {
	init: ConverterInit;
	problems: LinkProblem[];
}

/**
 * The lineage of a history, built once for each index: neither changes once loaded. A `$derived`
 * alone is worked out again at every read where no effect uses it, as in the unit tests.
 */
const lineages = new WeakMap<History, WeakMap<CurrencyIndex, Lineage>>();
function lineageOf(history: History, index: CurrencyIndex): Lineage | undefined {
	if (!engine.in) return undefined;
	let byIndex = lineages.get(history);
	if (!byIndex) lineages.set(history, (byIndex = new WeakMap()));
	let lineage = byIndex.get(index);
	if (!lineage) {
		lineage = new engine.in.Lineage(history.lineage, (id) => index.get(id));
		byIndex.set(index, lineage);
	}
	return lineage;
}

/**
 * Converter UI state (F1–F4, F9, U4). The side the user last typed in is the source of truth;
 * the other side is derived and formatted.
 */
export class ConverterState {
	from = $state<CurrencyId>(DEFAULTS.from);
	to = $state<CurrencyId>(DEFAULTS.to);
	/** F2: optional year pin per side; undefined means "now". */
	fromYear = $state<Year>();
	toYear = $state<Year>();
	/**
	 * A month of the pinned year, as chosen or linked. It counts only where months are on offer
	 * (`pin`), so changing the currency can't leave one behind that means nothing.
	 */
	fromMonth = $state<Month>();
	toMonth = $state<Month>();
	/** A day of that month, on the same terms. */
	fromDay = $state<number>();
	toDay = $state<number>();
	/** Raw text of the side the user last edited. */
	text = $state<string>(DEFAULTS.amount);
	edited = $state<Side>('from');
	/** The user's choice; `effectiveMethod` is the one in use. */
	method = $state<MethodChoice>(DEFAULTS.method);
	snapshot = $state.raw<RateSnapshot>();
	/** Loaded on demand (see `needsHistory`). */
	history = $state.raw<History>();
	/** Loaded on demand (see `needsMonthly`). */
	monthly = $state.raw<Monthly>();
	/** Loaded on demand (see `needsAssets`). */
	assets = $state.raw<AssetPack>();
	/** Loaded on demand, once household purchasing power is chosen. */
	household = $state.raw<HouseholdKit>();
	/** Where each side's money is spent, as chosen or linked; see `place`. */
	fromPlace = $state<string>();
	toPlace = $state<string>();
	/** BCP 47 locale for parsing/formatting; undefined = runtime default. */
	locale = $state<string>();
	/** Whether amounts in old sub-units are written in them; they are always read. */
	amountStyle = $state<AmountStyle>('currency');
	/** Whether large and small amounts are written with names (1.235 M, 123 Qi). */
	numberNames = $state(true);

	readonly #index: CurrencyIndex;

	constructor(index: CurrencyIndex, snapshot: RateSnapshot, locale?: string, init?: ConverterInit) {
		this.#index = index;
		this.locale = locale;
		this.snapshot = snapshot;
		if (init) this.apply(init);
	}

	/** Not reactive itself: whether the engine is in, is. */
	#past: ConverterPast | undefined;

	/** Months, days and how each year is rated: undefined until the history's code is in. */
	get past(): ConverterPast | undefined {
		if (!engine.in) return undefined;
		return (this.#past ??= new engine.in.ConverterPast(this, {
			index: this.#index,
			sideAt: (side, pin) => this.#sideAt(side, pin),
			better: (sides, ctx) => this.#better(sides, ctx),
			eraOf: (id, year) => this.#eraOf(id, year),
			placeOf: (side) => this.#placeOf(side),
			context: () => this.#context()
		}));
	}

	lineage: Lineage | undefined = $derived.by(() => {
		const h = this.history;
		return h && lineageOf(h, this.#index);
	});

	/** The current calendar year, per the rates in use. */
	get currentYear(): Year {
		return yearOf(this.snapshot!.date);
	}

	/** Whether the conversion takes more than today's rates. */
	get needsEngine(): boolean {
		return (
			this.needsHistory ||
			this.needsAssets ||
			!(isAutomatic(this.method) || this.method === 'itc' || this.method === 'cti')
		);
	}

	/** Pinned years or historical currencies need the history data. */
	get needsHistory(): boolean {
		const historical = (id: CurrencyId) => this.#index.get(id)?.validTo !== undefined;
		return (
			// Which money a place used, and how it changed.
			this.method === 'household' ||
			this.fromYear !== undefined ||
			this.toYear !== undefined ||
			historical(this.era('from')) ||
			historical(this.era('to'))
		);
	}

	// ── Digital assets (R-148) ─────────────────────────────────────────────────

	/** A side is a digital asset: its prices are in a pack of their own. */
	get needsAssets(): boolean {
		return isAsset(this.from) || isAsset(this.to);
	}

	// ── Months (F11): only for years of high inflation, or of a digital asset ───

	/** A side's pin: its year, and its month where that is on offer; undefined: today. */
	pin(side: Side): Period | undefined {
		return side === 'from' ? this.#fromPin : this.#toPin;
	}
	#fromPin: Period | undefined = $derived(this.#pinOf('from'));
	#toPin: Period | undefined = $derived(this.#pinOf('to'));
	#pinOf(side: Side): Period | undefined {
		const [year, month, day] =
			side === 'from'
				? [this.fromYear, this.fromMonth, this.fromDay]
				: [this.toYear, this.toMonth, this.toDay];
		if (year === undefined) return undefined;
		// Until the history is in, what's on offer isn't known: the month stands, and waits. So does
		// the day, until the months are.
		const known = this.past && this.history && (!this.needsAssets || this.assets);
		if (!month || (known && !this.past?.monthsOn(side).includes(month))) return { year };
		const daysKnown = this.needsAssets ? this.assets : this.monthly;
		return day && (!daysKnown || this.past?.daysOn(side).includes(day))
			? { year, month, day }
			: { year, month };
	}

	/** The code `id` had in `year` (undefined: today): AFN in 1990 is AFA (Currency.eras). */
	#eraOf(id: CurrencyId, year: Year | undefined): CurrencyId {
		const c = this.#index.get(id);
		return c ? eraAt(c, year ?? this.currentYear) : id;
	}

	/**
	 * The code a side converts with: for a currency known by several codes, the one of its year,
	 * so its units are that year's (Afghan afghani pinned to 1990 is AFA, 1000 to today's AFN).
	 */
	era(side: Side): CurrencyId {
		return this.#sideAt(side, this.pin(side)).currency;
	}

	/** The currency a side's money was in `year`, following its lineage (F6). */
	codeIn(side: Side, year: Year): CurrencyId {
		const id = this.#eraOf(side === 'from' ? this.from : this.to, year);
		const used = this.lineage?.resolve(id, { year });
		return used?.ok ? used.id : id;
	}

	/** A side of the conversion as it would be at `pin`, with the code of then. */
	#sideAt(side: Side, pin: Period | undefined, placed = true): ConversionSideInput {
		const id = side === 'from' ? this.from : this.to;
		// A month can fall either side of a changeover in its year (Brazil, July 1994).
		const month =
			pin?.month && this.#index.get(id)?.eras?.find((e) => this.lineage?.inUse(e.id, pin));
		return {
			currency: month ? month.id : this.#eraOf(id, pin?.year),
			...(pin ? { pin } : {}),
			...(placed ? this.#placeOf(side) : {})
		};
	}

	// ── Household purchasing power (R-063) ─────────────────────────────────────

	/** Whether amounts are compared by household purchasing power. */
	get byHousehold(): boolean {
		return this.method === 'household';
	}

	/** Not reactive: what to go back to. */
	#methodBefore: MethodChoice = DEFAULTS.method;

	/** Turn the comparison on, or back to the method in use before it. */
	setHousehold(on: boolean) {
		if (on === this.byHousehold) return;
		if (on) this.#methodBefore = this.method;
		this.method = on ? 'household' : this.#methodBefore;
	}

	/** The places a side's money was in use, in its year. */
	places(side: Side): { code: string; name: string }[] {
		return side === 'from' ? this.#fromPlaces : this.#toPlaces;
	}
	#fromPlaces = $derived(this.#placesOf('from'));
	#toPlaces = $derived(this.#placesOf('to'));
	#placesOf(side: Side) {
		if (!this.byHousehold || !this.household) return [];
		const ctx = this.#context();
		const at = this.#sideAt(side, this.pin(side), false);
		return engine.in ? this.household.placesFor(ctx, at, engine.in.householdWhen(at, ctx)) : [];
	}

	/** A side's place: the one chosen, or the only one there is. Never picked from several. */
	place(side: Side): string | undefined {
		const chosen = side === 'from' ? this.fromPlace : this.toPlace;
		if (chosen) return chosen;
		const all = this.places(side);
		return all.length === 1 ? all[0]!.code : undefined;
	}

	setPlace(side: Side, code: string | undefined) {
		if (side === 'from') this.fromPlace = code;
		else this.toPlace = code;
	}

	#placeOf(side: Side): { place?: string } {
		const place = this.byHousehold ? this.place(side) : undefined;
		return place ? { place } : {};
	}

	/** The year a side's amount is of, compared by household purchasing power. */
	householdYear(side: Side): Year | undefined {
		return (
			engine.in &&
			this.household?.yearFor(
				engine.in.householdWhen(this.#sideAt(side, this.pin(side), false), this.#context())
			)
		);
	}

	/** The usual conversion of the same amount, to set beside it. */
	usual: ConversionResult | undefined = $derived.by(() => {
		if (!this.byHousehold || !this.history) return undefined;
		const unit = this.#automatic({
			from: this.#sideAt('from', this.pin('from'), false),
			to: this.#sideAt('to', this.pin('to'), false)
		});
		if (!unit.ok) return unit;
		const amount = this.edited === 'from' ? this.parsed * unit.factor : this.parsed / unit.factor;
		return { ...unit, amount };
	});

	/** The result for a unit amount, by the chosen method, or the one picked for it. */
	#better(sides: Pick<ConversionRequest, Side>, ctx = this.#context()): ConversionResult {
		return isAutomatic(this.method)
			? this.#automatic(sides, ctx)
			: convert({ ...sides, method: this.method, amount: 1 }, ctx);
	}

	/** The result for a unit amount, by the method picked for it ("most accurate" unless chosen). */
	#automatic(sides: Pick<ConversionRequest, Side>, ctx = this.#context()): ConversionResult {
		const run = (method: ConversionMethod) => convert({ ...sides, method, amount: 1 }, ctx);
		const itc = run('itc');
		// Keeping an asset and selling it are two questions: neither stands in for the other.
		if (isAsset(sides.from.currency) || isAsset(sides.to.currency)) return itc;
		const accurate = this.method !== 'supported';
		// Unless it is rough or worse, when the other method may be better supported.
		if (accurate && itc.ok && !itc.monthLost && isAtLeast(itc.tier, 'C')) return itc;
		const cti = run('cti');
		// A month chosen counts for more than whose prices are used.
		if (keepsMonth(cti, itc)) return cti;
		if (keepsMonth(itc, cti)) return itc;
		if (accurate && keepsPayersPrices(itc, cti)) return itc;
		const r = compareReliability(cti, itc) < 0 ? cti : itc;
		if (r.ok) return r;
		const ref = this.#mayUseReference ? run('ref') : undefined;
		if (ref?.ok) return ref;
		const early = isBefore(sides, WHEAT_BEFORE);
		const gb = early ? run('gb') : undefined;
		if (gb?.ok) return gb;
		const wheat = early ? run('wheat') : undefined;
		if (wheat?.ok) return wheat;
		const barley = isDeep(sides) ? run('barley') : undefined;
		if (barley?.ok) return barley;
		const metal = this.metalSide ? run('metal') : undefined;
		return metal?.ok ? metal : r;
	}

	/** A side pinned before 1500: British or wheat prices are the measure there (methods 'gb', 'wheat'). */
	get deep(): boolean {
		return isDeep({ from: { pin: this.pin('from') }, to: { pin: this.pin('to') } });
	}

	/** A side pinned before 2010: "In days of work" is offered, where it gives a result. */
	get labourEra(): boolean {
		return [this.pin('from'), this.pin('to')].some((p) => p && p.year < LABOUR_BEFORE);
	}

	/** A side pinned before 1915: "In wheat" is offered. */
	get wheatEra(): boolean {
		return isBefore({ from: { pin: this.pin('from') }, to: { pin: this.pin('to') } }, WHEAT_BEFORE);
	}

	/**
	 * Both sides are the money bread, rice and electricity are priced in, and one is pinned: in a year
	 * the prices cover, where they have ended (London's bread, to 1914).
	 */
	get quantityOffered(): boolean {
		const h = this.history;
		return (
			!!h &&
			(this.fromYear !== undefined || this.toYear !== undefined) &&
			QUANTITY_MEASURES.some((m) => {
				const q = engine.in?.quantityPrices(h, m, this.from, this.to);
				return !!q && !!engine.in?.servesYears(q, [this.fromYear, this.toYear]);
			})
		);
	}

	/** One currency across time is about its own prices: another country's would say nothing. */
	get #mayUseReference(): boolean {
		return this.from !== this.to;
	}

	/**
	 * The metal of a side that is metal money (gold, silver, or coins of them such as the
	 * denarius), or money whose history is quoted in a metal in its pinned year (the pound before
	 * 1789, in silver), for the "by weight of metal" method; undefined when both are paper.
	 */
	get metalSide(): CurrencyId | undefined {
		const ctx = this.#context();
		const { metalOf } = engine.in ?? {};
		if (!metalOf) return [this.from, this.to].find((id) => today.METALS.has(id));
		return metalOf(ctx, this.from, this.pin('from')) ?? metalOf(ctx, this.to, this.pin('to'));
	}

	/** A catalog id for `code`: the id itself, or a pre-ISO code as shown ("DER" → "X-DER"). */
	resolve(code: string): CurrencyId | undefined {
		return (this.#index.get(code) ?? this.#index.get(`X-${code}`))?.id;
	}

	/** Apply state; returns any requested currency or year that couldn't be used. */
	apply(init: ConverterInit): LinkProblem[] {
		const problems: LinkProblem[] = [];
		init = { ...init };
		for (const side of ['from', 'to'] as const) {
			const code = init[side];
			if (!code) continue;
			const id = this.resolve(code);
			if (!id) {
				problems.push({ kind: 'unknown-currency', side, code });
				continue;
			}
			// An earlier code (TRL) is its currency's entry (TRY), in that code's own years, so the
			// amount keeps the units the link meant: unpinned, at its last year; pinned outside
			// them, moved to the nearest (and said).
			const c = this.#index.get(id)!;
			this[side] = c.familyOf ?? id;
			const eras = c.familyOf ? this.#index.get(c.familyOf)?.eras : undefined;
			const at = eras?.findIndex((e) => e.id === id) ?? -1;
			if (!eras || at < 0) continue;
			const first = eras[at]!.from;
			const next = eras[at + 1]?.from;
			const last = next === undefined ? undefined : next - 1;
			const key = side === 'from' ? 'fromYear' : 'toYear';
			const asked = init[key];
			if (!(key in init)) {
				if (last !== undefined) init[key] = last;
			} else if (asked !== undefined) {
				const used = Math.min(Math.max(asked, first ?? asked), last ?? asked);
				if (used !== asked) {
					problems.push({
						kind: 'code-year',
						side,
						code: displayCode(id),
						asked,
						years:
							last === undefined
								? `${first === undefined ? '?' : formatYear(first)}–today`
								: formatYears(first, last),
						used
					});
					init[key] = used;
				}
			}
		}
		if (init.amount !== undefined) this.text = init.amount;
		if (init.edited) this.edited = init.edited;
		if (init.method) this.method = init.method;
		// A digital asset has no country whose prices could be compared.
		if (this.needsAssets) this.setHousehold(false);
		if (init.fromPlace) this.fromPlace = init.fromPlace;
		if (init.toPlace) this.toPlace = init.toPlace;
		for (const side of ['from', 'to'] as const) {
			const key = side === 'from' ? 'fromYear' : 'toYear';
			if (!(key in init)) continue;
			const y = this.#validYear(init[key]);
			if (init[key] !== undefined && y === undefined) {
				problems.push({ kind: 'invalid-year', side, text: periodText({ year: init[key] }) });
			}
			this[key] = y;
			const monthKey = side === 'from' ? 'fromMonth' : 'toMonth';
			this[monthKey] = y === undefined || y !== init[key] ? undefined : init[monthKey];
			const dayKey = side === 'from' ? 'fromDay' : 'toDay';
			this[dayKey] = this[monthKey] === undefined ? undefined : init[dayKey];
		}
		return problems;
	}

	/**
	 * Read a link: currencies, pins and method, with the canonical amount turned into text for
	 * this locale. Returns what the link asked for that couldn't be used.
	 */
	applyLink(p: Pick<URLSearchParams, 'get'>): LinkProblem[] {
		const { init, problems } = ConverterState.fromSearchParams(p);
		const asked = this.apply({ ...init, amount: undefined });
		// Once the currency and year are in, so a link's 2.375 in 1950 reads £2 7s 6d.
		if (init.amount !== undefined) this.setAmount(parseCanonicalAmount(init.amount));
		return [...problems, ...asked];
	}

	/** Write `value` in the field last typed in, as it would be typed. */
	setAmount(value: number) {
		const s = this.amountStyle === 'currency' ? this.#subunits(this.edited) : undefined;
		const old = s && isExact(value, s) ? formatSubunits(value, s, this.locale, true) : undefined;
		this.text =
			old && Math.abs(readSubunits(old.text, s!, this.locale) ?? value) - value < 1e-9
				? old.text
				: editableAmount(value, this.locale, this.numberNames);
	}

	/** The sub-units a side's amounts are in, in its year. */
	#subunits(side: Side): SubunitSystem | undefined {
		return subunitsOf(this.#index.get(this.era(side)), this.pin(side)?.year);
	}

	/** Make a change that can leave "7/6" in a currency without shillings: rewritten in decimals. */
	#keepAmount(change: () => void) {
		const value = this.parsed;
		change();
		if (!Number.isNaN(value) && Number.isNaN(this.parsed))
			this.text = editableAmount(value, this.locale, this.numberNames);
	}

	#validYear(y: Year | undefined): Year | undefined {
		return y !== undefined && Number.isInteger(y) && y >= EARLIEST_YEAR && y <= this.currentYear
			? y
			: undefined;
	}

	/** The typed amount as a count of a named multiple ("5 guineas"), at its value that year. */
	get multiple(): MultipleReading | undefined {
		const side = this.edited;
		return readMultiple(
			this.text,
			this.#index.get(this.era(side)),
			this.pin(side)?.year,
			this.locale
		);
	}

	/** The typed amount as read, and whether its decimal separator had to be guessed. */
	get reading(): ParsedAmount {
		const multiple = this.multiple;
		if (multiple) return { value: multiple.value, guessed: false };
		const s = this.#subunits(this.edited);
		const value = s && readSubunits(this.text, s, this.locale);
		return value === undefined ? readAmount(this.text, this.locale) : { value, guessed: false };
	}

	get parsed(): number {
		return this.reading.value;
	}

	#request(method: ConversionMethod): Omit<ConversionRequest, 'amount'> {
		return {
			from: this.#sideAt('from', this.pin('from')),
			to: this.#sideAt('to', this.pin('to')),
			method
		};
	}

	#context(): ConversionContext {
		return {
			snapshot: this.snapshot!,
			history: this.history,
			lineage: this.lineage,
			monthly: this.monthly,
			assets: this.assets,
			household: this.household
		};
	}

	#run(method: ConversionMethod): ConversionResult {
		const base = this.#request(method);
		const ctx = this.#context();
		return this.edited === 'from'
			? convert({ ...base, amount: this.parsed }, ctx)
			: convertInverse(this.parsed, base, ctx);
	}

	/**
	 * Each method's result: cti only when it can differ, or is chosen outright; ref only when
	 * neither of the others gives one, and gb only when that doesn't either, before 1915.
	 */
	#runs = $derived.by(() => {
		const itc = this.#run('itc');
		const cti = this.methodMatters || this.method === 'cti' ? this.#run('cti') : undefined;
		const stuck = this.methodMatters && this.#mayUseReference && !itc.ok && !cti?.ok;
		const ref = stuck ? this.#run('ref') : undefined;
		// By weight of metal: when chosen, as the comparison where a side is metal, or when
		// nothing else gives a result (money older than any price index).
		const none = !itc.ok && !cti?.ok && !ref?.ok;
		const gb = none && this.wheatEra ? this.#run('gb') : undefined;
		const when = (m: ConversionMethod, offered: unknown) =>
			this.method === m || offered ? this.#run(m) : undefined;
		const metal = when('metal', this.metalSide && (this.methodMatters || none));
		// In wheat likewise, where a side is pinned before 1915 (picked by itself only
		// where nothing else gives a result).
		const wheat = when(
			'wheat',
			this.method === 'labour' || (this.wheatEra && (this.methodMatters || none))
		);
		// In barley: Babylon's prices, so only before 1500; picked by itself where wheat has none.
		const barley = when('barley', this.deep);
		// By one product's price: when chosen, or to know whether to offer it; never picked by itself.
		const byProduct = (m: ConversionMethod) => when(m, this.quantityOffered);
		return {
			itc,
			cti,
			ref,
			gb,
			metal,
			wheat,
			barley,
			// When chosen (wheat is then its comparison), or to know whether to offer it; never picked by
			// itself, nor is livestock.
			labour: when('labour', this.labourEra),
			sheep: when('sheep', this.wheatEra),
			cattle: when('cattle', this.wheatEra),
			horses: when('horses', this.wheatEra),
			bread: byProduct('bread'),
			rice: byProduct('rice'),
			electricity: byProduct('electricity'),
			household: this.byHousehold ? this.#run('household') : undefined
		};
	});

	/** Whether either price method gives a result: not for money older than any price index. */
	get pricesReach(): boolean {
		const { itc, cti } = this.#runs;
		return itc.ok || !!cti?.ok;
	}

	/**
	 * Whether a method gives a result here, so the page offers only those that do (or the one
	 * chosen). True where it isn't worked out, which is where the page doesn't offer it.
	 */
	gives(method: Exclude<ConversionMethod, 'ref' | 'gb'>): boolean {
		return this.#runs[method]?.ok ?? true;
	}

	/** The more reliable method here, whichever is chosen (itc on a tie). */
	bestMethod: ConversionMethod = $derived.by(() => {
		const { itc, cti, ref, gb, metal, wheat, barley } = this.#runs;
		if (this.needsAssets) return 'itc';
		if (ref?.ok) return 'ref';
		if (gb?.ok) return 'gb';
		// No prices: what the money would buy in wheat or barley, else what its metal is worth.
		if (!itc.ok && !cti?.ok && wheat?.ok) return 'wheat';
		if (!itc.ok && !cti?.ok && barley?.ok) return 'barley';
		if (!itc.ok && !cti?.ok && metal?.ok) return 'metal';
		if (cti && keepsMonth(cti, itc)) return 'cti';
		if (cti && keepsMonth(itc, cti)) return 'itc';
		return cti && compareReliability(cti, itc) < 0 ? 'cti' : 'itc';
	});

	bestResult: ConversionResult = $derived(this.#runs[this.bestMethod]!);

	/** The method in use: the one chosen, or the one picked for this conversion. */
	effectiveMethod: ConversionMethod = $derived.by(() => {
		if (!isAutomatic(this.method)) return this.method;
		if (this.needsAssets) return 'itc';
		const { itc, cti } = this.#runs;
		// A month chosen counts for more than whose prices are used.
		if (cti && keepsMonth(cti, itc)) return 'cti';
		return this.method === 'accurate' && keepsPayersPrices(itc, cti) ? 'itc' : this.bestMethod;
	});

	/** As rated, no surer than the value of a multiple typed (a guinea in 1694, a market price). */
	result: ConversionResult = $derived.by(() => {
		const r = this.#runs[this.effectiveMethod]!;
		const m = this.multiple;
		return r.ok && m ? { ...r, tier: worstTier([r.tier, m.at.tier]) } : r;
	});

	/**
	 * F9: the same conversion under the other method, for the side-by-side comparison. Only
	 * computed when the method matters, and not for US prices, used when both others fail.
	 */
	alternative: ConversionResult | undefined = $derived.by(() => {
		if (!this.methodMatters || this.effectiveMethod === 'ref' || this.byHousehold) return undefined;
		const { itc, cti, metal, barley } = this.#runs;
		// Barley stands in for wheat where wheat has no price (Babylon).
		const wheat = this.#runs.wheat?.ok ? this.#runs.wheat : barley;
		const prices = cti && compareReliability(cti, itc) < 0 ? cti : itc;
		// Wheat against metal (the denarius: what it bought, and what its silver is worth), else
		// against the better price method; a price method against the other, or, where that has
		// no result, against wheat or metal (gold of 1900). Days of work against wheat: what it
		// was worth to those who earned it, and what it would buy.
		if (this.effectiveMethod === 'labour') return wheat?.ok ? wheat : metal?.ok ? metal : prices;
		if (this.effectiveMethod === 'wheat' || this.effectiveMethod === 'barley')
			return metal?.ok ? metal : prices;
		if (this.effectiveMethod === 'metal') return wheat?.ok ? wheat : prices;
		// British prices against the metal's worth, else the same wheat today.
		if (this.effectiveMethod === 'gb') return metal?.ok ? metal : wheat?.ok ? wheat : prices;
		const other = this.effectiveMethod === 'itc' ? cti : itc;
		if (other?.ok) return other;
		return wheat?.ok ? wheat : metal?.ok ? metal : other;
	});

	/** The method only matters when both the periods and the currencies differ. */
	get methodMatters(): boolean {
		const when = (side: Side) => periodText(this.pin(side) ?? { year: this.currentYear });
		return when('from') !== when('to') && this.from !== this.to;
	}

	/** Amounts for both sides, regardless of which was edited. */
	amounts: { from: number; to: number } | undefined = $derived.by(() => {
		const r = this.result;
		if (!r.ok) return undefined;
		const amount = roundForTier(r.amount, r.tier);
		return this.edited === 'from'
			? { from: this.parsed, to: amount }
			: { from: amount, to: this.parsed };
	});

	display(side: Side): string {
		if (side === this.edited) return this.text;
		const amounts = this.amounts;
		if (!amounts) return '';
		const currency = this.#index.get(this.era(side));
		const s = this.amountStyle === 'currency' ? this.#subunits(side) : undefined;
		const named = this.numberNames && takesName(amounts[side]);
		const old = s && !named && formatSubunits(amounts[side], s, this.locale);
		if (old) return old.text;
		const tier = this.result.ok ? this.result.tier : 'A';
		const decimals = decimalsForTier(amounts[side], tier, currency?.minorUnits ?? 2);
		return formatAmount(amounts[side], decimals, this.locale, { names: this.numberNames });
	}

	input(side: Side, text: string) {
		this.edited = side;
		this.text = text;
	}

	setCurrency(side: Side, id: CurrencyId) {
		const entry = this.#index.get(id)?.familyOf ?? id;
		this.#keepAmount(() => {
			// A place goes with its money: German euros' says nothing of rupees.
			if (entry !== (side === 'from' ? this.from : this.to)) this.setPlace(side, undefined);
			if (side === 'from') this.from = entry;
			else this.to = entry;
			if (this.needsAssets) this.setHousehold(false);
		});
	}

	setYear(side: Side, year: Year | undefined) {
		const y = this.#validYear(year);
		this.#keepAmount(() => {
			// A month belongs to its year.
			if (y !== (side === 'from' ? this.fromYear : this.toYear)) this.setMonth(side, undefined);
			if (side === 'from') this.fromYear = y;
			else this.toYear = y;
		});
	}

	/** Choose a month of the pinned year; undefined: the whole year. */
	setMonth(side: Side, month: Month | undefined) {
		// A day belongs to its month.
		if (month !== (side === 'from' ? this.fromMonth : this.toMonth)) this.setDay(side, undefined);
		if (side === 'from') this.fromMonth = month;
		else this.toMonth = month;
	}

	/** Choose a day of the month; undefined: the whole month. */
	setDay(side: Side, day: number | undefined) {
		if (side === 'from') this.fromDay = day;
		else this.toDay = day;
	}

	/**
	 * F4: exchange currencies and pins. The typed amount stays where it was typed, so the
	 * conversion runs the other way: 100 USD in GBP becomes 100 GBP in USD.
	 */
	swap() {
		this.#keepAmount(() => {
			[this.from, this.to] = [this.to, this.from];
			[this.fromYear, this.toYear] = [this.toYear, this.fromYear];
			[this.fromMonth, this.toMonth] = [this.toMonth, this.fromMonth];
			[this.fromDay, this.toDay] = [this.toDay, this.fromDay];
			[this.fromPlace, this.toPlace] = [this.toPlace, this.fromPlace];
		});
	}

	toSearchParams(): URLSearchParams {
		// A plain, non-reactive value: it is serialized immediately.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const p = new URLSearchParams();
		p.set('from', this.from);
		const [from, to] = [this.pin('from'), this.pin('to')];
		if (from) p.set('fromYear', periodText(from));
		p.set('to', this.to);
		if (to) p.set('toYear', periodText(to));
		// Canonical digits, so a link reads the same in every locale: "1.000" typed in German is
		// 1000, which an English reader would otherwise take as 1.
		const amount = canonicalAmount(this.parsed);
		if (amount) p.set(this.edited === 'from' ? 'amount' : 'toAmount', amount);
		if (this.method !== DEFAULTS.method) p.set('method', this.method);
		// Said even where there is one to choose: another may use that money later.
		for (const side of ['from', 'to'] as const) {
			const place = this.#placeOf(side).place;
			if (place) p.set(`${side}Place`, place);
		}
		return p;
	}

	/** Read URL parameters. The amount stays canonical text; `applyLink` localizes it. */
	static fromSearchParams(p: Pick<URLSearchParams, 'get'>): LinkState {
		const init: ConverterInit = {};
		const problems: LinkProblem[] = [];
		const from = p.get('from')?.toUpperCase();
		const to = p.get('to')?.toUpperCase();
		if (from) init.from = from;
		if (to) init.to = to;
		const toAmount = p.get('toAmount');
		const amount = p.get('amount');
		const text = toAmount ?? amount;
		if (text !== null) {
			if (Number.isNaN(parseCanonicalAmount(text))) {
				problems.push({ kind: 'invalid-amount', text });
			} else {
				init.amount = text;
				init.edited = toAmount !== null ? 'to' : 'from';
			}
		}
		const method = p.get('method');
		// 'best' is what 'supported' was called in older links.
		const choice = METHOD_CHOICES.find((m) => m === (method === 'best' ? 'supported' : method));
		if (choice) init.method = choice;
		for (const key of ['fromPlace', 'toPlace'] as const) {
			const place = p.get(key)?.toUpperCase();
			if (place) init[key] = place;
		}
		for (const key of ['fromYear', 'toYear'] as const) {
			const v = p.get(key);
			if (v === null) continue;
			const pin = parsePeriod(v);
			if (pin) {
				init[key] = pin.year;
				if (pin.month) init[key === 'fromYear' ? 'fromMonth' : 'toMonth'] = pin.month;
				if (pin.day) init[key === 'fromYear' ? 'fromDay' : 'toDay'] = pin.day;
			} else
				problems.push({ kind: 'invalid-year', side: key === 'fromYear' ? 'from' : 'to', text: v });
		}
		return { init, problems };
	}
}
