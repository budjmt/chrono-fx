import { convert, convertInverse, type ConversionContext } from '#lib/domain/convert.js';
import { Lineage } from '#lib/domain/lineage.js';
import type {
	ConversionMethod,
	ConversionRequest,
	ConversionResult,
	CurrencyId,
	History,
	RateSnapshot,
	Tier,
	Year
} from '#lib/domain/types.js';
import { EARLIEST_YEAR, yearOf } from '#lib/domain/period.js';
import { compareReliability } from '#lib/domain/reliability.js';
import {
	canonicalAmount,
	editableAmount,
	formatAmount,
	parseCanonicalAmount,
	readAmount,
	type ParsedAmount
} from '#lib/format/number.js';
import type { LinkProblem } from '#lib/format/summary.js';
import { displayCode, eraAt, type CurrencyIndex } from '#lib/data/catalog.js';

export type { LinkProblem };

export type Side = 'from' | 'to';

/** A method, or 'best': whichever gives the more reliable result (compareReliability). */
export type MethodChoice = ConversionMethod | 'best';
export const METHOD_CHOICES: readonly MethodChoice[] = ['best', 'itc', 'cti'];

export interface ConverterInit {
	from?: CurrencyId;
	to?: CurrencyId;
	/** Amount text as the user would type it in the current locale. */
	amount?: string;
	edited?: Side;
	method?: MethodChoice;
	fromYear?: Year;
	toYear?: Year;
}

/**
 * The starting state. Links leave out the default method, so changing it changes what links
 * already shared show.
 */
export const DEFAULTS = { from: 'USD', to: 'EUR', amount: '100', method: 'best' } as const;

/** URL parameters read back, plus anything in them that was ignored. */
export interface LinkState {
	init: ConverterInit;
	problems: LinkProblem[];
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
	/** Raw text of the side the user last edited. */
	text = $state<string>(DEFAULTS.amount);
	edited = $state<Side>('from');
	/** The user's choice; `effectiveMethod` is the one in use. */
	method = $state<MethodChoice>(DEFAULTS.method);
	snapshot = $state.raw<RateSnapshot>();
	/** Loaded on demand (see `needsHistory`). */
	history = $state.raw<History>();
	/** BCP 47 locale for parsing/formatting; undefined = runtime default. */
	locale = $state<string>();

	readonly #index: CurrencyIndex;

	constructor(index: CurrencyIndex, snapshot: RateSnapshot, locale?: string, init?: ConverterInit) {
		this.#index = index;
		this.locale = locale;
		this.snapshot = snapshot;
		if (init) this.apply(init);
	}

	lineage: Lineage | undefined = $derived.by(() => {
		const h = this.history;
		return h ? new Lineage(h.lineage, (id) => this.#index.get(id)) : undefined;
	});

	/** The current calendar year, per the rates in use. */
	get currentYear(): Year {
		return yearOf(this.snapshot!.date);
	}

	/** Pinned years or historical currencies need the history data. */
	get needsHistory(): boolean {
		const historical = (id: CurrencyId) => this.#index.get(id)?.validTo !== undefined;
		return (
			this.fromYear !== undefined ||
			this.toYear !== undefined ||
			historical(this.era('from')) ||
			historical(this.era('to'))
		);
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
		return side === 'from'
			? this.#eraOf(this.from, this.fromYear)
			: this.#eraOf(this.to, this.toYear);
	}

	/** A catalog id for `code`: the id itself, or a pre-ISO code as shown ("RM" → "X-RM"). */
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
						years: `${first ?? '?'}–${last ?? 'today'}`,
						used
					});
					init[key] = used;
				}
			}
		}
		if (init.amount !== undefined) this.text = init.amount;
		if (init.edited) this.edited = init.edited;
		if (init.method) this.method = init.method;
		for (const side of ['from', 'to'] as const) {
			const key = side === 'from' ? 'fromYear' : 'toYear';
			if (!(key in init)) continue;
			const y = this.#validYear(init[key]);
			if (init[key] !== undefined && y === undefined) {
				problems.push({ kind: 'invalid-year', side, text: String(init[key]) });
			}
			this[key] = y;
		}
		return problems;
	}

	/**
	 * Read a link: currencies, pins and method, with the canonical amount turned into text for
	 * this locale. Returns what the link asked for that couldn't be used.
	 */
	applyLink(p: Pick<URLSearchParams, 'get'>): LinkProblem[] {
		const { init, problems } = ConverterState.fromSearchParams(p);
		if (init.amount !== undefined) {
			init.amount = editableAmount(parseCanonicalAmount(init.amount), this.locale);
		}
		return [...problems, ...this.apply(init)];
	}

	#validYear(y: Year | undefined): Year | undefined {
		return y !== undefined && Number.isInteger(y) && y >= EARLIEST_YEAR && y <= this.currentYear
			? y
			: undefined;
	}

	/** The typed amount as read, and whether its decimal separator had to be guessed. */
	get reading(): ParsedAmount {
		return readAmount(this.text, this.locale);
	}

	get parsed(): number {
		return this.reading.value;
	}

	#request(method: ConversionMethod): Omit<ConversionRequest, 'amount'> {
		const pin = (y?: Year) => (y === undefined ? {} : { pin: { year: y } });
		return {
			from: { currency: this.era('from'), ...pin(this.fromYear) },
			to: { currency: this.era('to'), ...pin(this.toYear) },
			method
		};
	}

	#context(): ConversionContext {
		return { snapshot: this.snapshot!, history: this.history, lineage: this.lineage };
	}

	#run(method: ConversionMethod): ConversionResult {
		const base = this.#request(method);
		const ctx = this.#context();
		return this.edited === 'from'
			? convert({ ...base, amount: this.parsed }, ctx)
			: convertInverse(this.parsed, base, ctx);
	}

	/** Both methods' results (cti only when it can differ, or is chosen outright). */
	#runs = $derived.by(() => ({
		itc: this.#run('itc'),
		cti: this.methodMatters || this.method === 'cti' ? this.#run('cti') : undefined
	}));

	/** The method in use: the one chosen, or under 'best' the more reliable (itc on a tie). */
	effectiveMethod: ConversionMethod = $derived.by(() => {
		if (this.method !== 'best') return this.method;
		const { itc, cti } = this.#runs;
		return cti && compareReliability(cti, itc) < 0 ? 'cti' : 'itc';
	});

	result: ConversionResult = $derived(
		this.effectiveMethod === 'cti' ? this.#runs.cti! : this.#runs.itc
	);

	/**
	 * F9: the same conversion under the other method, for the side-by-side comparison. Only
	 * computed when the method matters.
	 */
	alternative: ConversionResult | undefined = $derived.by(() =>
		this.methodMatters
			? this.effectiveMethod === 'itc'
				? this.#runs.cti
				: this.#runs.itc
			: undefined
	);

	/**
	 * U2: the reliability this conversion would have with `side` pinned to each year in
	 * [from, to] (null where it can't be computed), given the other side and the method.
	 * The year slider is shaded from this, so it shows what the conversion actually needs:
	 * CHF 1886 → today needs only Swiss prices, not an 1886 exchange rate.
	 */
	tiersByYear(
		side: Side,
		from: Year,
		to: Year,
		/** The other side's year to assume (undefined: today); without this, its current pin. */
		opts?: { otherYear: Year | undefined }
	): (Tier | null)[] {
		return this.sweep(side, from, to, opts).tiers;
	}

	/** Each year's tier, and the result it comes from (for saying why). */
	sweep(
		side: Side,
		from: Year,
		to: Year,
		opts?: { otherYear: Year | undefined }
	): { tiers: (Tier | null)[]; results: ConversionResult[] } {
		const otherYear = opts ? opts.otherYear : side === 'from' ? this.toYear : this.fromYear;
		// Built without reading this side's own year, so dragging its slider doesn't recompute.
		const other = side === 'from' ? 'to' : 'from';
		// A sweep runs one conversion per year (3–5 ms on a desktop), so keep recent ones.
		const key = [
			side,
			this.from,
			this.to,
			otherYear,
			this.method,
			from,
			to,
			this.history?.version,
			this.snapshot?.date
		].join('|');
		const hit = this.#tierCache.get(key);
		if (hit) return hit;
		const base = {
			[other]: {
				currency: this.#eraOf(other === 'from' ? this.from : this.to, otherYear),
				...(otherYear === undefined ? {} : { pin: { year: otherYear } })
			},
			method: 'itc'
		} as Omit<ConversionRequest, 'amount' | Side>;
		const ctx = this.#context();
		const currency = side === 'from' ? this.from : this.to;
		// Under 'best', each year shows the more reliable method's tier.
		const methods: ConversionMethod[] = this.method === 'best' ? ['itc', 'cti'] : [this.method];
		const out: (Tier | null)[] = [];
		const all: ConversionResult[] = [];
		for (let y = from; y <= to; y++) {
			const results = methods.map((method) =>
				convert(
					{
						...base,
						method,
						amount: 1,
						[side]: { currency: this.#eraOf(currency, y), pin: { year: y } }
					} as ConversionRequest,
					ctx
				)
			);
			const r = results.reduce((a, b) => (compareReliability(b, a) < 0 ? b : a));
			out.push(r.ok ? r.tier : null);
			all.push(r);
		}
		const sweep = { tiers: out, results: all };
		this.#tierCache.set(key, sweep);
		if (this.#tierCache.size > 32) this.#tierCache.delete(this.#tierCache.keys().next().value!);
		return sweep;
	}

	/** Recent tiersByYear sweeps (insertion order, oldest first evicted). Not reactive state. */
	// eslint-disable-next-line svelte/prefer-svelte-reactivity
	readonly #tierCache = new Map<string, { tiers: (Tier | null)[]; results: ConversionResult[] }>();

	/** The method only matters when both the years and the currencies differ. */
	get methodMatters(): boolean {
		const y1 = this.fromYear ?? this.currentYear;
		const y2 = this.toYear ?? this.currentYear;
		return y1 !== y2 && this.from !== this.to;
	}

	/** Amounts for both sides, regardless of which was edited. */
	amounts: { from: number; to: number } | undefined = $derived.by(() => {
		const r = this.result;
		if (!r.ok) return undefined;
		return this.edited === 'from'
			? { from: this.parsed, to: r.amount }
			: { from: r.amount, to: this.parsed };
	});

	display(side: Side): string {
		if (side === this.edited) return this.text;
		const amounts = this.amounts;
		if (!amounts) return '';
		const currency = this.#index.get(this.era(side));
		return formatAmount(amounts[side], currency?.minorUnits ?? 2, this.locale);
	}

	input(side: Side, text: string) {
		this.edited = side;
		this.text = text;
	}

	setCurrency(side: Side, id: CurrencyId) {
		const entry = this.#index.get(id)?.familyOf ?? id;
		if (side === 'from') this.from = entry;
		else this.to = entry;
	}

	setYear(side: Side, year: Year | undefined) {
		const y = this.#validYear(year);
		if (side === 'from') this.fromYear = y;
		else this.toYear = y;
	}

	/** F4: exchange currencies and pins; amounts travel with their currencies. */
	swap() {
		[this.from, this.to] = [this.to, this.from];
		[this.fromYear, this.toYear] = [this.toYear, this.fromYear];
		this.edited = this.edited === 'from' ? 'to' : 'from';
	}

	toSearchParams(): URLSearchParams {
		// A plain, non-reactive value: it is serialized immediately.
		// eslint-disable-next-line svelte/prefer-svelte-reactivity
		const p = new URLSearchParams();
		p.set('from', this.from);
		if (this.fromYear !== undefined) p.set('fromYear', String(this.fromYear));
		p.set('to', this.to);
		if (this.toYear !== undefined) p.set('toYear', String(this.toYear));
		// Canonical digits, so a link reads the same in every locale: "1.000" typed in German is
		// 1000, which an English reader would otherwise take as 1.
		const amount = canonicalAmount(this.parsed);
		if (amount) p.set(this.edited === 'from' ? 'amount' : 'toAmount', amount);
		if (this.method !== DEFAULTS.method) p.set('method', this.method);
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
		if (method === 'itc' || method === 'cti' || method === 'best') init.method = method;
		for (const key of ['fromYear', 'toYear'] as const) {
			const v = p.get(key);
			if (v === null) continue;
			if (/^\d{1,4}$/.test(v)) init[key] = Number(v);
			else
				problems.push({ kind: 'invalid-year', side: key === 'fromYear' ? 'from' : 'to', text: v });
		}
		return { init, problems };
	}
}
