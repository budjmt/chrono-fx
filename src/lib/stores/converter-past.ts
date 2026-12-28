/**
 * What a pinned year asks of the converter: the months and days on offer, and how each year is rated.
 * It comes with the history (engine.ts), since nothing on the first page needs it (docs/spec.md N1).
 */
import { isAsset, isPriced } from '#lib/domain/assets.js';
import { dayPointAt } from '#lib/domain/history.js';
import { dailyOf } from '#lib/domain/inflation.js';
import type { ConversionContext } from '#lib/domain/convert.js';
import type {
	ConversionRequest,
	ConversionResult,
	ConversionSideInput,
	CurrencyId,
	InflationEpisode,
	Month,
	Period,
	Tier,
	Year
} from '#lib/domain/types.js';
import { daysIn, monthNumber, periodOf, periodText } from '#lib/domain/period.js';
import type { CurrencyIndex } from '#lib/data/catalog.js';
import type { ConverterState, Side } from './converter.svelte.js';

/** Each year's tier (null: can't be computed), and the result it comes from. */
interface Sweep {
	tiers: (Tier | null)[];
	results: ConversionResult[];
}

/** The converter's own parts that this works with. */
export interface Inside {
	index: CurrencyIndex;
	sideAt(side: Side, pin: Period | undefined): ConversionSideInput;
	better(sides: Pick<ConversionRequest, Side>, ctx?: ConversionContext): ConversionResult;
	eraOf(id: CurrencyId, year: Year | undefined): CurrencyId;
	placeOf(side: Side): { place?: string };
	context(): ConversionContext;
}

export class ConverterPast {
	readonly #conv: ConverterState;
	readonly #in: Inside;

	constructor(conv: ConverterState, inside: Inside) {
		this.#conv = conv;
		this.#in = inside;
	}

	/** Whether some of `when` has prices of the asset a side is, or is converted with. */
	#assetDated(side: Side, when: Period): boolean {
		const ids =
			side === 'from' ? [this.#conv.from, this.#conv.to] : [this.#conv.to, this.#conv.from];
		const s = this.#conv.assets?.assets[ids.find(isAsset) ?? ''];
		return !!s && isPriced(s, when);
	}

	/** The period of high inflation a side's year falls in, in the currency used then. */
	episode(side: Side): InflationEpisode | undefined {
		const year = side === 'from' ? this.#conv.fromYear : this.#conv.toYear;
		return year === undefined ? undefined : this.episodeIn(side, year);
	}

	episodeIn(side: Side, year: Year): InflationEpisode | undefined {
		return this.#episodes(side).find((e) => {
			if (year < e.from || year > e.to) return false;
			const c = this.#in.index.get(this.#conv.codeIn(side, year));
			return (c?.inflationOf ?? c?.economy) === e.economy;
		});
	}

	/** The periods in any economy whose money a side's currency was, for marking its slider. */
	#episodes(side: Side): InflationEpisode[] {
		const id = side === 'from' ? this.#conv.from : this.#conv.to;
		const codes = [id, ...(this.#in.index.get(id)?.eras ?? []).map((e) => e.id)];
		const family = codes.flatMap((c) => [c, ...(this.#conv.lineage?.family(c) ?? [])]);
		const economies = family.map((c) => {
			const found = this.#in.index.get(c);
			return found?.inflationOf ?? found?.economy;
		});
		return (this.#conv.history?.episodes ?? []).filter((e) => economies.includes(e.economy));
	}

	/** The periods of high inflation in a side's own currency, for its slider. */
	episodesOf(side: Side): InflationEpisode[] {
		return this.#episodes(side).filter((e) =>
			Array.from({ length: e.to - e.from + 1 }, (_, i) => e.from + i).some(
				(y) => this.episodeIn(side, y) === e
			)
		);
	}

	/** The months on offer for a side's year: those with monthly data. */
	monthsOn(side: Side): Month[] {
		const year = side === 'from' ? this.#conv.fromYear : this.#conv.toYear;
		return year === undefined ? [] : this.monthsIn(side, year);
	}

	monthsIn(side: Side, year: Year): Month[] {
		if (this.#conv.needsAssets) {
			const all = Array.from({ length: 12 }, (_, i) => (i + 1) as Month);
			const priced = all.filter((month) => this.#assetDated(side, { year, month }));
			if (priced.length) return priced;
		}
		return this.#inflationMonths(side, year);
	}

	/** The months with monthly prices and rates, in a period of high inflation. */
	#inflationMonths(side: Side, year: Year): Month[] {
		const e = this.episodeIn(side, year);
		if (!e?.months) return [];
		const [a, b] = e.months.map((m) => {
			const p = periodOf(m);
			return monthNumber(p.year, p.month!);
		}) as [number, number];
		return Array.from({ length: 12 }, (_, i) => (i + 1) as Month).filter((m) => {
			const n = monthNumber(year, m);
			return a <= n && n <= b;
		});
	}

	/**
	 * A year without a figure of its own can still have its months: Zimbabwe's 2008 ran through too
	 * many prices to average. For years already known to have no yearly figure.
	 */
	monthsOnly(side: Side, year: Year): boolean {
		// Household purchasing power is for whole years: a month would be refused too.
		if (this.#conv.byHousehold) return false;
		return this.monthsIn(side, year).some((month) => {
			const pin = { year, month };
			return !!this.#conv.lineage?.resolve(this.#in.sideAt(side, pin).currency, pin).ok;
		});
	}

	/** The days on offer in a side's month: those the dollar was quoted on. */
	daysOn(side: Side): number[] {
		const [year, month] =
			side === 'from'
				? [this.#conv.fromYear, this.#conv.fromMonth]
				: [this.#conv.toYear, this.#conv.toMonth];
		if (this.#conv.needsAssets && year !== undefined && month) {
			const all = Array.from({ length: daysIn(year, month) }, (_, i) => i + 1);
			const priced = all.filter((day) => this.#assetDated(side, { year, month, day }));
			if (priced.length) return priced;
		}
		const e = this.episode(side);
		if (year === undefined || !month || !e || !this.monthsOn(side).includes(month)) return [];
		const own = this.#conv.monthly?.days?.[this.#conv.codeIn(side, year)];
		return Array.from({ length: daysIn(year, month) }, (_, i) => i + 1).filter((day) => {
			const p = { year, month, day };
			return own ? dayPointAt(own, p) : dailyOf(this.#conv.monthly, e.economy, p);
		});
	}

	/** The months of a side's year with days to choose from, known before the days are loaded. */
	monthsWithDays(side: Side): Month[] {
		// Every month of a digital asset's prices has days, which saying so on each would only repeat.
		if (this.#conv.needsAssets) return [];
		const days = this.episode(side)?.days;
		const year = side === 'from' ? this.#conv.fromYear : this.#conv.toYear;
		if (!days || year === undefined) return [];
		return this.monthsOn(side).filter((month) => {
			const m = periodText({ year, month });
			return days[0] <= m && m <= days[1];
		});
	}

	/** Each day's reliability in a side's month (null: no quotation); undefined: no daily data. */
	dayTiers(side: Side): (Tier | null)[] | undefined {
		const [year, month] =
			side === 'from'
				? [this.#conv.fromYear, this.#conv.fromMonth]
				: [this.#conv.toYear, this.#conv.toMonth];
		const on = this.daysOn(side);
		if (!on.length) return undefined;
		return Array.from({ length: daysIn(year!, month!) }, (_, i) =>
			on.includes(i + 1) ? this.#tierAt(side, { year: year!, month: month!, day: i + 1 }) : null
		);
	}

	/** The result's reliability with one side moved to `pin`. */
	#tierAt(side: Side, pin: Period): Tier | null {
		const other = side === 'from' ? 'to' : 'from';
		const at = this.#conv.pin(other);
		// The other side still waits for its own month: rated against it, every month would have none.
		const waits =
			!!at && !at.month && !this.#yearHasRate(other, at.year) && this.monthsOnly(other, at.year);
		const r = this.#in.better({
			[side]: this.#in.sideAt(side, pin),
			[other]: this.#in.sideAt(other, waits ? undefined : at)
		} as Pick<ConversionRequest, Side>);
		return r.ok ? r.tier : null;
	}

	#yearHasRate(side: Side, year: Year): boolean {
		return this.coverage(side, year, year).tiers[0] !== null;
	}

	/** A pinned year in a period with months: they are offered, and rated. */
	get needsMonthly(): boolean {
		return (['from', 'to'] as const).some((side) => {
			const year = side === 'from' ? this.#conv.fromYear : this.#conv.toYear;
			if (year === undefined) return false;
			// Other money than the dollar needs its own rate of an asset's day.
			const id = side === 'from' ? this.#conv.from : this.#conv.to;
			if (this.#conv.needsAssets && !isAsset(id) && id !== 'USD' && this.#conv.pin(side)?.month)
				return true;
			return this.#inflationMonths(side, year).length > 0;
		});
	}

	/** Each month's reliability for a side's year (null: no data), as `tiersByYear` for years. */
	monthTiers(side: Side): (Tier | null)[] | undefined {
		const year = side === 'from' ? this.#conv.fromYear : this.#conv.toYear;
		if (year === undefined || !(this.#conv.needsAssets ? this.#conv.assets : this.#conv.monthly))
			return undefined;
		const on = this.monthsOn(side);
		return Array.from({ length: 12 }, (_, i) => {
			const month = (i + 1) as Month;
			return on.includes(month) ? this.#tierAt(side, { year, month }) : null;
		});
	}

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
	sweep(side: Side, from: Year, to: Year, opts?: { otherYear: Year | undefined }): Sweep {
		const otherYear = opts
			? opts.otherYear
			: side === 'from'
				? this.#conv.toYear
				: this.#conv.fromYear;
		// Under an automatic choice, each year shows the tier of the method picked for it.
		return this.#kept(this.#sweepKey(side, from, to, otherYear), () => {
			const results: ConversionResult[] = [];
			for (let y = from; y <= to; y++) results.push(this.#inYear(side, y, otherYear));
			return { tiers: results.map((r) => (r.ok ? r.tier : null)), results };
		});
	}

	/** A side in `year`, whatever its own pin, against the other in `otherYear` (undefined: today). */
	#inYear(side: Side, year: Year, otherYear: Year | undefined): ConversionResult {
		const at = (id: CurrencyId, y: Year | undefined) => ({
			currency: this.#in.eraOf(id, y),
			...(y === undefined ? {} : { pin: { year: y } })
		});
		return this.#in.better({
			from: {
				...at(this.#conv.from, side === 'from' ? year : otherYear),
				...this.#in.placeOf('from')
			},
			to: { ...at(this.#conv.to, side === 'to' ? year : otherYear), ...this.#in.placeOf('to') }
		});
	}

	// Built without reading the side's own year, so dragging its slider doesn't recompute.
	#sweepKey(side: Side, from: Year, to: Year, otherYear: Year | undefined): string {
		return [
			side,
			this.#conv.from,
			this.#conv.to,
			otherYear,
			this.#conv.method,
			this.#in.placeOf('from').place,
			this.#in.placeOf('to').place,
			this.#conv.household?.data.version,
			from,
			to,
			this.#conv.history?.version,
			this.#conv.assets?.version,
			this.#conv.snapshot?.date
		].join('|');
	}

	/** A sweep runs one conversion per year (3–5 ms on a desktop), so recent ones are kept. */
	#kept(key: string, run: () => Sweep): Sweep {
		const hit = this.#tierCache.get(key);
		if (hit) return hit;
		const sweep = run();
		this.#tierCache.set(key, sweep);
		if (this.#tierCache.size > 32) this.#tierCache.delete(this.#tierCache.keys().next().value!);
		return sweep;
	}

	/**
	 * A side's years by its own data, whatever year the other side is in (U2): each converted
	 * against the other currency today. One that has ended may have no way to today (the Sicilian
	 * onza), which says nothing of this side's years, so those left without a result are converted
	 * against the last year it has data for. Reads neither side's year, so dragging a slider
	 * doesn't recompute it.
	 */
	coverage(side: Side, from: Year, to: Year): Sweep {
		const today = this.sweep(side, from, to, { otherYear: undefined });
		if (!today.tiers.includes(null)) return today;
		const id = side === 'from' ? this.#conv.from : this.#conv.to;
		const key = ['coverage', this.#sweepKey(side, from, to, undefined)].join('|');
		return this.#kept(key, () => {
			const otherYear = this.#lastYearOf(side === 'from' ? 'to' : 'from');
			if (otherYear === undefined) return today;
			const results = today.results.map((r, i) => {
				const y = from + i;
				// Not the years before its money: most of a track can be those.
				if (r.ok || !this.#conv.lineage?.resolve(this.#in.eraOf(id, y), { year: y }).ok) return r;
				const then = this.#inYear(side, y, otherYear);
				return then.ok ? then : r;
			});
			return { tiers: results.map((r) => (r.ok ? r.tier : null)), results };
		});
	}

	/** The last year of a side's currency that converts to US dollars today; undefined: in use, or none. */
	#lastYearOf(side: Side): Year | undefined {
		const c = this.#in.index.get(side === 'from' ? this.#conv.from : this.#conv.to);
		if (!c || c.validTo === undefined) return undefined;
		const key = [
			c.id,
			this.#conv.method,
			this.#conv.history?.version,
			this.#conv.snapshot?.date
		].join('|');
		if (this.#lastYears.has(key)) return this.#lastYears.get(key);
		const ctx = this.#in.context();
		let year: Year | undefined;
		for (let y = c.validTo; y >= (c.validFrom ?? c.validTo) && year === undefined; y--) {
			const from = { currency: this.#in.eraOf(c.id, y), pin: { year: y } };
			if (this.#in.better({ from, to: { currency: 'USD' } }, ctx).ok) year = y;
		}
		this.#lastYears.set(key, year);
		return year;
	}

	/** Not reactive state. */
	readonly #lastYears = new Map<string, Year | undefined>();

	/** Recent tiersByYear sweeps (insertion order, oldest first evicted). Not reactive state. */
	readonly #tierCache = new Map<string, Sweep>();
}
