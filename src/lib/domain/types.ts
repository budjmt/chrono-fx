/**
 * Core domain types. See README §6.1.
 * Everything in `lib/domain` is pure and framework-free.
 */

/** ISO 4217 code where available, else a namespaced id such as "X-LIVRE-TOURNOIS". */
export type CurrencyId = string;
export type Year = number;
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type Period = { year: Year; month?: Month };

/** Reliability tier, A (official/exact) → D (rough). See README §6.3. */
export type Tier = 'A' | 'B' | 'C' | 'D';

export type Region = 'africa' | 'americas' | 'asia' | 'europe' | 'oceania' | 'international';

export type CurrencyKind = 'national' | 'union' | 'colonial' | 'account' | 'other';

export type SourceId = string;

/** Whose price index applies: ISO 3166 alpha-2, or "EA" for the (synthetic) euro area. */
export type EconomyId = string;

export interface Source {
	id: SourceId;
	name: string;
	url: string;
	license?: string;
	/** Structured reference, formatted in APA 7th edition (src/lib/format/citation.ts). */
	ref?: Reference;
}

/**
 * A bibliographic reference, kept structured so the citation style lives in one formatter.
 * Formatted per APA 7th edition, which has explicit forms for data sets, web pages,
 * encyclopedia entries, software, reports and (via legal style) legislation.
 */
export interface Reference {
	type: 'dataset' | 'webpage' | 'encyclopedia' | 'report' | 'legislation' | 'software' | 'book';
	/** Organisation, or "Surname, I." for people; omitted for unsigned encyclopedia entries. */
	author?: string;
	/** "YYYY" or "YYYY-MM-DD"; omitted = n.d. */
	date?: string;
	title: string;
	/** Version, edition, series code or report number, shown in parentheses after the title. */
	detail?: string;
	/** Website, database or encyclopedia the item is part of. */
	container?: string;
	publisher?: string;
	url?: string;
	/** Retrieval date (YYYY-MM-DD) for content that changes over time. */
	retrieved?: string;
	/** Full legal citation for legislation (APA follows legal citation style). */
	legal?: string;
}

export interface Denomination {
	name: string;
	symbol?: string;
	perParent: number;
}

export interface Currency {
	id: CurrencyId;
	iso?: string;
	isoNumeric?: string;
	name: string;
	/** Extra search terms: issuer names, alternative names, symbols. */
	aliases: string[];
	symbol?: string;
	/** Decimals for modern decimal display. */
	minorUnits: number;
	denominations?: Denomination[];
	/** ISO 3166 alpha-2 codes (including historical ones such as "DD", "SU"). */
	issuers: string[];
	region: Region;
	validFrom?: Year;
	/** Undefined means the currency is still current. */
	validTo?: Year;
	kind: CurrencyKind;
	/** Which price index applies (README §4.2). */
	economy?: EconomyId;
	/** The economy is a stand-in (e.g. the largest member of a currency union). */
	economyProxy?: boolean;
	/**
	 * The currency was divided into shillings (`subdivision`, as its source states it) up to and
	 * including `until` (undefined: throughout its life). Amounts are shown in decimal pounds, so
	 * the UI says so and cites the source.
	 */
	preDecimal?: { until?: Year; subdivision: string; citation: string; url: string };
}

/** Predecessor → successor (README §6.1). Cited per link (§6.3). */
export interface LineageLink {
	from: CurrencyId;
	to: CurrencyId;
	/** Changeover date: YYYY-MM-DD, or YYYY when the source gives only the year. */
	date: string;
	/** Units of `from` per 1 unit of `to` (DEM → EUR = 1.95583). */
	ratio: number;
	/** Default predecessor when `to` has several (§4.2 "merge predecessors"). */
	primary?: boolean;
	/** Reflects the citation's authority (see scripts/data/lineage.ts). */
	tier: Tier;
	source: SourceId;
	/** The specific instrument or reference, e.g. "ISO 4217 Amendment No. 127 (2005-06-01)". */
	citation: string;
	url?: string;
	note?: string;
	/** Structured reference for the citation (APA 7). */
	ref?: Reference;
	/** Further instruments the ratio rests on (cited alongside `ref`). */
	seeAlso?: Reference[];
}

/**
 * Tiered run of years within an annual series, pointing into `History.sources`, plus an
 * optional index into `History.notes` describing how the values were adjusted.
 */
export type SeriesSegment = [from: Year, to: Year, source: number, tier: Tier, note?: number];

/** Annual values starting at `start`; `null` marks a gap. */
export interface AnnualSeries {
	start: Year;
	values: (number | null)[];
	segments: SeriesSegment[];
	/**
	 * Years whose value is not chained to the years before (e.g. a source's two runs on
	 * different bases, with missing years between). No ratio or interpolation may span one.
	 */
	breaks?: Year[];
}

/** Historical data (README §5.3 "core"), loaded on demand when a year is pinned. */
export interface History {
	version: string;
	generatedAt: string;
	sources: Source[];
	economies: Record<EconomyId, { name: string }>;
	lineage: LineageLink[];
	/** Units of the currency per 1 USD, annual average, in the currency valid that year. */
	fx: Record<CurrencyId, AnnualSeries>;
	/** Consumer price index (any base) per economy. */
	cpi: Record<EconomyId, AnnualSeries>;
	/** Economies (and why) whose history is deliberately not offered yet. */
	deferred: Record<EconomyId, string>;
	/** First year each deferral applies; absent means the economy's whole history. */
	deferredFrom?: Record<EconomyId, Year>;
	/** Plain-language descriptions of data adjustments, referenced by series segments. */
	notes?: string[];
}

export interface Catalog {
	version: string;
	generatedAt: string;
	currencies: Currency[];
	sources: Source[];
}

/** One currency's current rate, expressed as units per 1 USD. */
export interface CurrentRate {
	perUsd: number;
	/** Date of the underlying observation (YYYY-MM-DD). */
	date: string;
	source: SourceId;
	tier: Tier;
}

export interface RateSnapshot {
	/** Date the snapshot was produced (YYYY-MM-DD). */
	date: string;
	generatedAt: string;
	base: 'USD';
	rates: Record<CurrencyId, CurrentRate>;
	sources: Source[];
}

/** A single step in a calculation path (README §4.2, F5). */
export type Step =
	| {
			operation: 'fx';
			from: CurrencyId;
			to: CurrencyId;
			/** Units of `to` per 1 unit of `from`. */
			rate: number;
			via?: CurrencyId;
			period: Period | 'current';
			date?: string;
			sources: SourceId[];
			/** How the underlying data was adjusted (unit conversions, derivations). */
			notes?: string[];
			tier: Tier;
	  }
	| {
			/** Fixed-ratio change of unit along the lineage (F6). */
			operation: 'redenominate';
			from: CurrencyId;
			to: CurrencyId;
			/** Units of `to` per 1 unit of `from`. */
			rate: number;
			link: LineageLink;
			tier: Tier;
	  }
	| {
			/** Move value through time with a price index (§4.2). */
			operation: 'inflate';
			/** The currency the amount is held in while inflating. */
			currency: CurrencyId;
			economy: EconomyId;
			fromYear: Year;
			toYear: Year;
			/** Price-level ratio toYear / fromYear. */
			factor: number;
			sources: SourceId[];
			/** Years filled by interpolation (F7, flagged tier D). */
			interpolated: Year[];
			/** How the price data was adjusted (splices, assumptions). */
			notes?: string[];
			/** `toYear` is the latest year with data, standing in for "now". */
			latest?: boolean;
			proxy?: boolean;
			tier: Tier;
	  }
	| {
			operation: 'identity';
			currency: CurrencyId;
			tier: Tier;
	  };

export type ConversionMethod = 'itc' | 'cti';

export interface ConversionSideInput {
	currency: CurrencyId;
	/** Undefined means "now". */
	pin?: Period;
}

export interface ConversionRequest {
	amount: number;
	from: ConversionSideInput;
	to: ConversionSideInput;
	method: ConversionMethod;
}

export type ConversionFailure =
	| { reason: 'unknown-currency'; currency: CurrencyId }
	| { reason: 'no-rate'; currency: CurrencyId }
	| { reason: 'historical-unavailable' }
	| { reason: 'history-loading' }
	| { reason: 'not-in-use'; currency: CurrencyId; year: Year }
	| { reason: 'no-history-rate'; currency: CurrencyId; year: Year }
	| { reason: 'no-price-index'; economy: EconomyId; from: Year; to: Year; missing: Year[] }
	| { reason: 'deferred'; currency: CurrencyId; message: string }
	| { reason: 'invalid-amount' };

export type ConversionResult =
	| {
			ok: true;
			amount: number;
			/** Effective multiplier: result = input × factor. */
			factor: number;
			steps: Step[];
			tier: Tier;
	  }
	| ({ ok: false } & ConversionFailure);
