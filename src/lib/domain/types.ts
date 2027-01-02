/**
 * Core domain types. See docs/spec.md §6.1.
 * Everything in `lib/domain` is pure and framework-free.
 */

/** ISO 4217 code where available, else a namespaced id such as "X-XLT" (the livre tournois). */
export type CurrencyId = string;
export type Year = number;
export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
/** A year, one of its months, or a day of one (in the few months that have daily rates). */
export type Period = { year: Year; month?: Month; day?: number };

/**
 * Reliability tier, A (official/exact) → D (rough), then E: not a figure at all, only an order of
 * magnitude (a weight of metal and a few prices, for deep history). See docs/spec.md §6.3.
 */
export type Tier = 'A' | 'B' | 'C' | 'D' | 'E';

export type Region = 'africa' | 'americas' | 'asia' | 'europe' | 'oceania' | 'international';

/**
 * `private`: issued by a company or a society, not a state (the Made Beaver, the labour note), or a
 * good that people made their own money, beside the state's (prisoners' vape capsules).
 * `camp`: what the people held in a ghetto or a camp were made to use (the Łódź ghetto's receipts).
 */
export type CurrencyKind =
	'national' | 'union' | 'colonial' | 'private' | 'camp' | 'account' | 'other' | 'digital';

export type SourceId = string;

/**
 * Whose price index applies: ISO 3166 alpha-2, "EA" for the (synthetic) euro area, or the app's own
 * code for a polity that no longer exists (X-ROM).
 */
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
	type:
		| 'dataset'
		| 'webpage'
		| 'encyclopedia'
		| 'report'
		| 'legislation'
		| 'software'
		| 'book'
		| 'article'
		| 'chapter';
	/** Organisation, or "Surname, I." for people; omitted for unsigned encyclopedia entries. */
	author?: string;
	/** "YYYY" or "YYYY-MM-DD"; omitted = n.d. */
	date?: string;
	title: string;
	/** Version, edition, series code or report number, shown in parentheses after the title. */
	detail?: string;
	/** Website, database or encyclopedia the item is part of; the journal of an article; the book of a chapter. */
	container?: string;
	/** An article's volume and issue, "76(3)". */
	volume?: string;
	/** An article's or chapter's pages, "803–839". */
	pages?: string;
	/** A chapter's book's editors, as printed: "N. Holmes", "A. Bowman & A. Wilson". */
	editor?: string;
	publisher?: string;
	url?: string;
	/** Retrieval date (YYYY-MM-DD) for content that changes over time. */
	retrieved?: string;
	/** Full legal citation for legislation (APA follows legal citation style). */
	legal?: string;
}

/** A unit a currency was divided into before it was decimal: the shilling, the anna, the sou. */
export interface Subunit {
	/** In lower case, as typed: "shilling". */
	name: string;
	plural: string;
	/** After the number, without a space: "7s". */
	sign: string;
	/** Also accepted when typed. */
	also?: readonly string[];
	/** How many make up the unit before it. */
	per: number;
}

/** How a currency was divided before it was decimal: its units, largest first (format/subunits.ts). */
export interface SubunitSystem {
	/** The main unit, in words. */
	main: string;
	units: readonly Subunit[];
	/** The smallest unit also came in halves and quarters (farthings). */
	quarters?: boolean;
	/** "7/6" is the last two units (7s 6d), not the main one and the first (Rs 5/4). */
	pairIsMinor?: boolean;
	/** Written before an amount, and skipped when typed (in lower case): "l.", "rs". */
	prefixes?: readonly string[];
}

/**
 * A currency's sub-units from `from` to `until`, inclusive (undefined: from its first year, or to
 * its last), with the subdivision as its source states it.
 */
export interface SubunitPeriod extends SubunitSystem {
	from?: Year;
	until?: Year;
	subdivision: string;
	citation: string;
	url: string;
	/** Further sources for the same subdivision, after the first. */
	also?: { citation: string; url: string }[];
}

/**
 * A named amount of a currency, typed as "5 guineas": a coin or unit of account whose worth in the
 * currency was fixed by law, or floated with the market, from one period to the next. It may be
 * less than one unit (the sestertius, a quarter of a denarius).
 */
export interface NamedMultiple {
	/** As written: "guinea", "louis d'or". */
	name: string;
	plural: string;
	/** Other spellings and abbreviations read when typed, in lower case ("gn", "gns"). */
	also?: string[];
	/** Its worth by period, in order and not overlapping; a year with none doesn't read it. */
	values: MultipleValue[];
}

export interface MultipleValue {
	/** Years, inclusive; undefined: from the currency's start, or to its end. */
	from?: Year;
	to?: Year;
	/** Units of the currency it was worth (a guinea of 21 shillings: 1.05 pounds). */
	value: number;
	/** How sure the value is: a legal rate, or the market's, as its source supports. */
	tier: Tier;
	/** What the value was, briefly: "fixed by royal proclamation", "market price". */
	basis: string;
	citation: string;
	url: string;
}

/**
 * How a currency's amounts are written: as its home country writes them (CLDR's pattern for its
 * main language), with cited exceptions. The number's own digits and separators are the reader's.
 */
export interface Notation {
	/**
	 * The side the symbol is seen on, whatever the direction of the text: before is left, after is
	 * right. Absent for a currency without one home (the euro).
	 */
	position?: 'before' | 'after';
	/** A space between; false: none, even for letters ("Ks.100"). Absent: only where letters need it. */
	space?: boolean;
	/** A sign standing in the decimal separator's place: the escudos' "250$50". */
	decimal?: string;
	/**
	 * The units `decimal` comes after, where not the hundredths: 1000 for réis, whose 60,500 were
	 * written 60$500 (thousands, the sign, then the réis).
	 */
	decimalScale?: number;
	/** Written before an amount with `decimal`: the "Rs" of Brazil's "Rs 1$712". */
	lead?: string;
	/** The symbol for amounts other than one (the kyat's "Ks."). */
	plural?: string;
	/** Written after a whole amount ("/-"). */
	wholeSuffix?: string;
}

export interface Currency {
	id: CurrencyId;
	iso?: string;
	isoNumeric?: string;
	name: string;
	/** Extra search terms: issuer names, alternative names, symbols. */
	aliases: string[];
	symbol?: string;
	/**
	 * Where the symbol comes from when not Unicode CLDR: Wikidata's unit symbol (P5061) or the
	 * currency's Wikipedia infobox (`wiki`), or a document that writes amounts with it (`symbolCite`);
	 * `emoji`: a pictograph this app chose for a unit with no sign of its own (wheat's 🌾).
	 */
	symbolSource?: 'wikidata' | 'wikipedia' | 'document' | 'emoji';
	symbolCite?: { citation: string; url: string };
	/** Further sources for the symbol, shown beside `symbolCite`. */
	symbolAlso?: { citation: string; url: string }[];
	/** For readers: why the symbol is written this way, e.g. where it differs from Wikipedia's. */
	symbolNote?: string;
	/**
	 * A sign too new for common fonts (U+20C1 onwards: the Saudi riyal's ⃁), drawn by the app's
	 * own font from its picture on Commons (`credit`), which Wikidata links to the sign.
	 */
	sign?: {
		char: string;
		credit: number;
		/** The first year it was in use; before it, `symbol` (ر.س. for the riyal before 2025). */
		since?: Year;
		/** Its own space rule beside amounts, where it differs from `notation` (the dirham's ⃃ 5). */
		space?: boolean;
	};
	/**
	 * Symbols in daily use before the current one, oldest first, each until its last year: the
	 * lira's YTL to 2008 and TL to 2011, before ₺. No `symbol`: none was in common use.
	 */
	/** `space`: that symbol's own space rule beside amounts, where it differs from `notation`. */
	symbolsBefore?: { until: Year; symbol?: string; space?: boolean }[];
	/** How amounts are written; what's absent follows the reader's locale. */
	notation?: Notation;
	/**
	 * Set when `symbol` is ordinary characters that the app's own font draws as this currency's
	 * sign, because Unicode has no separate character for it ($ with two strokes, the old
	 * shekel's sign for "IS"): what is drawn, for the details. The text stays ordinary, so it
	 * copies and searches as people write it.
	 */
	drawn?: string;
	/**
	 * What the badge shows where `symbol` is a word too long for it: the currency's short sign, which
	 * amounts don't use. `drawn`: by the app's own font.
	 */
	badge?: { text: string; drawn?: true };
	/**
	 * One currency under several codes over time, kept as one entry: a code change that kept the
	 * name, usually a redenomination (AFA → AFN, 1000:1). On the entry, which is the latest code:
	 * every code in order, each from the year it was in use for (`from`; the first, from the
	 * currency's start). A side pinned to a year converts with that year's code and units.
	 */
	eras?: { id: CurrencyId; from?: Year }[];
	/** On an earlier code of such a currency: the entry it belongs to (AFA → AFN). */
	familyOf?: CurrencyId;
	/**
	 * Its colour, where it takes over a line of descent from another currency: like its
	 * predecessor's, a little turned and shaded (currency-colour.ts). Otherwise its code's own.
	 */
	colour?: { hue: number; shade: number };
	/**
	 * `validFrom` is the first year of its figures, not when it came into use, which isn't sourced
	 * yet (scripts/data/data-starts.ts). It was in use before.
	 */
	validFromIsDataStart?: true;
	/**
	 * Its UN M49 subregion (CLDR territoryContainment), finer than `region`: 145 Western Asia,
	 * 035 Southeast Asia, 013 Central America. Absent for one used across subregions (the euro).
	 */
	subregion?: { code: string; name: string };
	/** Decimals for modern decimal display. */
	minorUnits: number;
	/** ISO 3166 alpha-2 codes (including historical ones such as "DD", "SU"). */
	issuers: string[];
	/** Its one country in `issuers` is where it was used, by today's map: another state issued it. */
	placeToday?: true;
	/** Who issued it, where that was not the country in `issuers` (Danzig, an occupation's bank). */
	issuedBy?: { text: string; sources: { citation: string; url: string }[] };
	region: Region;
	validFrom?: Year;
	/** Undefined means the currency is still current. */
	validTo?: Year;
	kind: CurrencyKind;
	/** Which price index applies (docs/spec.md §4.2). */
	economy?: EconomyId;
	/**
	 * The economy whose period of high inflation it can be dated by month in, where that economy's prices
	 * are in other money (Hungary's tax pengő, beside the pengő).
	 */
	inflationOf?: EconomyId;
	/**
	 * The metal its coins were, for the "by weight of metal" method (convert.ts): silver for the
	 * denarius. Gold and silver themselves (XAU, XAG) are their own.
	 */
	metal?: 'XAU' | 'XAG';
	/**
	 * Known to have been money, but not what it was worth in any other: nothing converts to or from it
	 * (the Zhou cowrie, R-178). Goes once a rate is found.
	 */
	unvalued?: true;
	/**
	 * Years its paper or token money was, in practice, gold: "by weight of metal" values it by
	 * gold then, whatever its history is quoted in (the pound, 1717–1931, while its data before
	 * 1789 is in silver). With the note shown for it.
	 */
	goldStandard?: { from: Year; to: Year; note: string };
	/** The economy is a stand-in (e.g. the largest member of a currency union). */
	economyProxy?: boolean;
	/**
	 * How the currency was divided into other than hundredths, period by period, earliest first
	 * (format/subunits.ts): "£1 = 20 shillings = 240 pence" until 1970.
	 */
	preDecimal?: SubunitPeriod[];
	/**
	 * Named amounts of the currency that prices were also given in (format/multiples.ts): the
	 * guinea of 21 shillings, the louis d'or in livres, the mina of 100 drachmae.
	 */
	multiples?: NamedMultiple[];
	/** Primary icon (I1): a coin, note or flag drawn from the catalog's icon sprite. */
	icon?: CurrencyIcon;
	/** Every picture of the currency for the gallery, the primary icon's first (I4). */
	images?: CurrencyImage[];
	/**
	 * With several codes over time (`eras`): the pictures of all of them, the latest code's first.
	 * Put together once the pictures are loaded (loader.ts); the catalog has each code's own.
	 */
	gallery?: CurrencyImage[];
	/** English Wikipedia article about the currency (for its history and the detail view). */
	wiki?: string;
	/** A digital asset: its prices are in a pack of their own (AssetPack in assets.ts; R-148). */
	asset?: {
		/** What the price source calls it ("btc"), apart from the app's own code. */
		key: string;
		/** The name the source gives it, checked at each build. */
		sourceName: string;
		/** The day of its first price (YYYY-MM-DD). It may have existed before. */
		pricesFrom: string;
	};
}

/**
 * A currency's primary icon (docs/spec.md I1, D10), one cell of the catalog's sprite. Shown with the
 * generated glyph badge, and always next to the code and name (I2).
 */
export interface CurrencyIcon {
	/**
	 * `flag`: the issuer's current flag; `era-flag`: the issuer's flag in the currency's last
	 * year (Wikidata, dated); `coin` / `note`: a bespoke image (Wikimedia Commons); `object`: a
	 * picture of a unit that was never a coin or a note (a Babylonian shekel weight, an ear of wheat,
	 * a gold bar).
	 */
	kind: 'flag' | 'era-flag' | 'coin' | 'note' | 'object';
	/** Cell in the sprite, row by row. */
	cell: number;
	/** Dominant colour (#rrggbb), shown while the sprite loads. */
	color: string;
	/** Alt text: "Flag of Japan", "Flag of East Germany, 1959–1990", "1 schilling coin, 1959". */
	alt: string;
	/** Index into `Catalog.imageCredits` (I4); flag-icons flags are credited as a source. */
	credit?: number;
	/** For a current flag: its flag-icons file name ("jp"), for the full-size view. */
	flag?: string;
}

/** A picture in a currency's gallery, shown full size (I4). */
export interface CurrencyImage {
	kind: CurrencyIcon['kind'];
	alt: string;
	/** Index into `Catalog.imageCredits`: a Wikimedia Commons file. */
	credit?: number;
	/** A current flag's flag-icons file name ("jp"). */
	flag?: string;
	/**
	 * For a current flag: the same flag on Commons (Wikidata's current flag of the issuer), an
	 * index into `Catalog.imageCredits`, for builds that can't load flag-icons files.
	 */
	fallback?: number;
	/** Found in the currency's Wikipedia infobox, rather than chosen for this app. */
	infobox?: boolean;
	/** An era flag's years, when a cited source (not Wikidata) dates them. */
	dated?: { citation: string; url: string };
	/** The same note's or coin's other side, shown beside this one rather than as a picture of its own. */
	other?: {
		/** Index into `Catalog.imageCredits`. */
		credit: number;
		/** What it shows, where there is more to say than that it is the other side. */
		alt?: string;
	};
}

/** Author and license of a Wikimedia Commons file shown as an icon (I4). */
export interface ImageCredit {
	file: string;
	/** The file's description page (on Commons, or in the collection it comes from). */
	url: string;
	license: string;
	licenseUrl?: string;
	/**
	 * Who made it, for a picture from outside Commons or under Commons's "Attribution" license (other
	 * Commons credits link to the file's page).
	 */
	author?: string;
	/** The collection it comes from, when that isn't Wikimedia Commons. */
	via?: string;
	/** The stored copy shown in its place (static/pictures), for a picture from outside Commons. */
	local?: string;
}

/** Predecessor → successor (docs/spec.md §6.1). Cited per link (§6.3). */
export interface LineageLink {
	from: CurrencyId;
	to: CurrencyId;
	/** Changeover date: YYYY-MM-DD, or YYYY when the source gives only the year. */
	date: string;
	/** Units of `from` per 1 unit of `to` (DEM → EUR = 1.95583). */
	ratio: number;
	/** Default predecessor when `to` has several (§4.2 "merge predecessors"): EUR's is XEU. */
	primary?: boolean;
	/**
	 * Default successor when `from` has several: the line a conversion forward follows (ESP's is
	 * EUR, not Equatorial Guinea's GQE, which split from it in 1975). Set apart from `primary`, so a
	 * link can be one without the other.
	 */
	primarySuccessor?: boolean;
	/**
	 * Shown (cards, details, slider) but not used to convert: a changeover inside a period the
	 * data doesn't cover yet (Venezuela's redenominations in hyperinflation).
	 */
	informational?: true;
	/**
	 * With `informational`: a regional successor, the next currency in the catalogue for the
	 * region, which no source names as the heir; mostly no source gives a rate between the two either.
	 * Drawn fainter than a changeover the sources record (the Egyptian debens to the Ptolemaic
	 * drachm).
	 */
	regional?: true;
	/**
	 * With `informational`: two units in use side by side, not one replacing the other: rated in each
	 * other (the Spanish dollar at 20 reales de vellón, 1737), or one coin modelled on another that
	 * went on (the florin and the ducat). Shown in the lineage view and the
	 * sources, but in neither's "Replaced" or "Became".
	 */
	alongside?: true;
	/**
	 * Converts, but makes no yearly rates for `from` out of `to`'s (build-history.ts), and a `from`
	 * with no price index of its own is valued with `to`'s prices on a path through it: the Spanish
	 * dollar into the US dollar it defined, so money of the colonies reaches US prices before 1792
	 * (R-093). `from` keeps its own value (its silver) in the years both were in use.
	 */
	pricesForward?: true;
	/**
	 * The ratio is the last day's only: until then `from` moved every day against the other currency
	 * `to` replaced. So it converts into `to`, but never through `to` into that other one: the tax
	 * pengő and the pengő, whose rate went from 1 to 2 × 10²¹ in seven months (R-141).
	 */
	lastDayOnly?: true;
	/**
	 * Some of the old money's countries left it at this link, while it stayed in use in another and
	 * later lost value there: the Gulf rupee, which Qatar left at par in 1966 and Oman kept to 1970
	 * (R-113). Money that goes on into `to` passes at the ratio on this date, and `from` is no
	 * denomination of `to` in the years after. With `informational`: `from` stayed in use beside `to`
	 * for a while, so the link's month isn't its last (the Continental bills, 1780–81).
	 */
	leftEarly?: boolean;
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
export type SeriesSegment = [
	from: Year,
	to: Year,
	source: number,
	tier: Tier,
	note?: number,
	/**
	 * For years rated D only because prices more than doubled in them: their rating and note
	 * otherwise. A yearly average says little about any date in such a year, but an index that
	 * only passes through it is as good as its source.
	 */
	inside?: [tier: Tier, note?: number]
];

/**
 * One value known about a time rather than a year: "wheat at 8 drachmas an artaba, c. 150 CE"
 * is `{ year: 150, span: 25, value: 8 }`. Ancient and medieval data comes as these, not series.
 */
export interface SeriesAnchor {
	year: Year;
	/** It holds this many years either side ("c. 150, ±25"); 0: that year only. */
	span: number;
	value: number;
	/** Where the sources give a range: "between 8 and 25". */
	low?: number;
	high?: number;
	tier: Tier;
	/** Index into `History.sources`. */
	source: number;
	/** Index into `History.notes`. */
	note?: number;
	/**
	 * What this point is quoted in, where it differs from the series' `hub`: Byzantine wheat
	 * prices are in gold coins (`X-XRS`), Egypt's in silver. Points in different hubs are
	 * never joined.
	 */
	hub?: CurrencyId;
	/**
	 * A point that stands alone: it covers its own span but is never joined to its neighbours (a
	 * price from another region than the points either side, e.g. Babylonia between Athenian ones).
	 * It is no one's neighbour either: the points either side of it may still join.
	 */
	alone?: true;
	/**
	 * The region a run of points stands for, where it differs from the points around it: points
	 * are joined only to neighbours of the same region (none counts as one region), so a run of
	 * Babylonian prices joins up among itself but not to the Athenian ones either side.
	 */
	region?: string;
	/**
	 * A point read only when converting to or from its own hub, where it comes first: Egypt's wage in
	 * its deben, in years whose wages for all other money are Mesopotamia's (R-087). Never joined.
	 */
	ownHub?: true;
	/**
	 * With `ownHub`, the currencies the point serves instead of its hub alone, all quoted in the hub:
	 * Mexico's wage in Spanish dollars also serves goods priced in them, and Potosí's only its coca (R-136).
	 */
	ownFor?: CurrencyId[];
}

/** Annual values starting at `start`; `null` marks a gap. */
export interface AnnualSeries {
	start: Year;
	values: (number | null)[];
	segments: SeriesSegment[];
	/**
	 * Points before the yearly values, oldest first (history.ts `anchorAt`). A year within a
	 * point's span takes it; one between two points no more than `reach` years apart is
	 * interpolated between them, rated E. Further apart, there is no value: nothing is invented
	 * across centuries.
	 */
	anchors?: SeriesAnchor[];
	/** Years apart two anchors may be and still be joined. Absent: never joined. */
	reach?: number;
	/**
	 * What the anchors are units of this currency per: absent, one US dollar; else a currency
	 * that has a series itself (an ounce of silver, `XAG`, for the denarius, which predates the
	 * dollar by two thousand years). Yearly values are always per dollar, so one series can be
	 * quoted in silver in antiquity and in dollars today (wheat). fx.ts follows hubs until both
	 * sides meet.
	 */
	hub?: CurrencyId;
	/**
	 * Years whose value is not chained to the years before (e.g. a source's two runs on
	 * different bases, with missing years between). No ratio or interpolation may span one.
	 */
	breaks?: Year[];
}

/** Historical data (docs/spec.md §5.3 "core"), loaded on demand when a year is pinned. */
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
	/** Plain-language descriptions of data adjustments, referenced by series segments. */
	notes?: string[];
	/** Pegs, devaluations and floats: changes in a currency's value that made no new currency. */
	events?: CurrencyEvent[];
	/** Periods of high inflation, for which a month can be chosen where there is monthly data. */
	episodes?: InflationEpisode[];
	/**
	 * Where an economy's prices were measured, when it was one city or region and not the country
	 * (R-055): Paris for France, 1500–1797. Absent years are the country's own.
	 */
	places?: Record<EconomyId, PricePlace[]>;
	/**
	 * Years an economy's prices are counted in silver, not in the money of the time (Germany before 1800,
	 * whose coins differed and lost silver at different rates): a coin's own silver is then allowed for.
	 */
	silverPrices?: Record<EconomyId, [from: Year, to: Year]>;
	/**
	 * Market exchange rates for years whose `fx` values come from the coins' metal (the guilder
	 * before 1776), as anchors in their hub (units per pound sterling), read only by the methods
	 * that follow exchange rates (R-054). "By weight of metal" keeps the metal.
	 */
	market?: Record<CurrencyId, AnnualSeries>;
	/** Average prices of single products, read only by the methods named after them (R-149). */
	quantities?: QuantityPrices[];
}

/** A product whose average price compares two amounts: what it cost then, and later (R-149). */
export type QuantityMeasure = 'bread' | 'rice' | 'electricity';

/**
 * Yearly average prices of one product in one place. Price levels, not an index or an exchange
 * rate: only amounts of `currency` compare, and only between years that both have a price.
 */
export interface QuantityPrices {
	measure: QuantityMeasure;
	/** The money it is priced in. */
	currency: CurrencyId;
	/** Where the prices are from: "US city average". */
	place: string;
	/** What is priced: "white pan bread". */
	product: string;
	/** What one price buys: "pound". */
	unit: string;
	start: Year;
	/** `null`: no complete year of prices. Never interpolated. */
	values: (number | null)[];
	source: SourceId;
	/** What a yearly price is and isn't, in a sentence or two. */
	basis: string;
	/** Decimals its source gives. */
	digits: number;
	/** Years up to this one are rougher: a comparison with one is rated D rather than C. */
	roughTo?: Year;
	/** Still published: its last year stands in for now. Absent: both sides need a year. */
	current?: true;
}

/** A change in how a currency was valued that made no new currency (History.events). */
export interface CurrencyEvent {
	currency: CurrencyId;
	/** YYYY-MM-DD, or YYYY when the source gives only the year. */
	date: string;
	/**
	 * `standard`: a metal dropped or added with no new parity set (the United States in 1873). A move to
	 * gold that set a parity is a `peg`, as a return to gold is (R-116).
	 */
	kind: 'peg' | 'devaluation' | 'revaluation' | 'float' | 'floor' | 'inconvertible' | 'standard';
	/** The rate set: units of `currency` per 1 `against` (sterling in 1949: 1 / 2.80 per USD). */
	rate?: number;
	against?: CurrencyId;
	/** What happened, in a sentence. */
	text: string;
	tier: Tier;
	source: SourceId;
	citation: string;
	url?: string;
}

/** One place standing in for an economy's prices over some years (History.places). */
export interface PricePlace {
	from: Year;
	to: Year;
	place: string;
	kind: 'city' | 'region';
	/** A basket of goods, or one good's price alone. */
	measure: 'basket' | 'one-good';
	/** With one good: which ("rice"). */
	good?: string;
}

/** Tiered run of months within a monthly series, as months from its start. */
export type MonthlySegment = [from: number, to: number, source: number, tier: Tier, note?: number];

/** Monthly values from `start` ("1919-01"); `null` marks a gap. */
export interface MonthlySeries {
	start: string;
	/** What rates are quoted in, if not US dollars: the Continental's are per Spanish dollar. */
	hub?: CurrencyId;
	values: (number | null)[];
	segments: MonthlySegment[];
}

/** As `MonthlySeries`, by day from `start` ("1922-07-01"). */
export interface DailySeries {
	economy: EconomyId;
	start: string;
	values: (number | null)[];
	segments: MonthlySegment[];
}

/** What a price index measures, when it isn't consumer prices. */
export type PriceMeasure = 'consumer' | 'wholesale' | 'exchange-rate';

/** Monthly data for periods of high inflation, loaded when a year in one is pinned. */
export interface Monthly {
	version: string;
	generatedAt: string;
	sources: Source[];
	notes: string[];
	/**
	 * Price indices per economy, on the scale of the yearly ones (`History.cpi`): a year's months
	 * average to its yearly value, so a month compares with any year directly.
	 */
	cpi: Record<EconomyId, MonthlySeries & { measures?: PriceMeasure }>;
	/** Units of the currency per 1 USD, in the currency in use that month. */
	fx: Record<CurrencyId, MonthlySeries>;
	/** The same by day, for the worst of some hyperinflations. */
	days?: Record<CurrencyId, DailySeries>;
}

/** A run of years in which prices kept more than doubling (docs/spec.md §6.4). */
export interface InflationEpisode {
	economy: EconomyId;
	from: Year;
	to: Year;
	/** The last year before it with steady prices and dependable data, if there is one. */
	stableYear?: Year;
	/** The month prices rose fastest, and by how much (1 = doubled). */
	peak?: { month: string; rate: number };
	/** First and last month with monthly data. */
	months?: [from: string, to: string];
	/** Its months are exchange rates only, and nothing is said of prices (Estonia, 1919–24; the Far Eastern Republic). */
	ratesOnly?: true;
	/** First and last month with daily exchange rates. */
	days?: [from: string, to: string];
}

/** Years `from`–`to` (inclusive) with data at `tier`. */
export type CoverageSpan = [from: Year, to: Year, tier: Tier];

/** What the browse cards show about one currency (scripts/data/build-summary.ts). */
export interface CurrencySummary {
	/** Years an amount can be valued today, and how reliably. */
	prices: CoverageSpan[];
	/** Years with an exchange rate against the US dollar, and how reliably. */
	fx: CoverageSpan[];
	/**
	 * Its own years that neither covers (all of them for one of before 1500): those an amount can
	 * be valued today by each method that does it, by weight of metal, in wheat, in barley or in
	 * days of work, and how reliably.
	 */
	goods?: Partial<Record<GoodsMethod, CoverageSpan[]>>;
	predecessors?: CurrencyId[];
	/** What it became; none for a currency still in use. */
	successors?: CurrencyId[];
	/**
	 * For a currency still in use, the ones that took its place in part of where it was used:
	 * sterling's Ceylon rupee (1872), the Australian dollar's kina (1975).
	 */
	splits?: CurrencyId[];
	/**
	 * For a commodity, which has no years of use (gold, wheat, a day's work): the first year it
	 * converts to anything, where its figures begin. The lineage screen starts its line there.
	 */
	firstFigures?: Year;
}

/** What a currency is divided into: 100 cents (¢). */
export interface CurrencySubunit {
	name: string;
	plural?: string;
	/** As written after an amount: ¢, p, gr. */
	symbol?: string;
	/** How many make up the main unit. */
	per: number;
	/** When, if not for as long as the currency: "1952–1960", "to 1857". */
	years?: string;
	/** No longer used (too small, or withdrawn), or only ever on paper. */
	use?: 'past' | 'never';
}

/**
 * Coins or banknotes of one standing, as the infobox lists them: "$1, $5, $10", or "rarely
 * used: $2", or "discontinued, but still legal tender: $500, $1,000".
 */
export interface DenominationGroup {
	/**
	 * In common use, rarely used, withdrawn (no longer issued, or demonetised), current: in use,
	 * where the source doesn't say how commonly; or commemorative, whether collected or spent.
	 */
	use: 'common' | 'rare' | 'past' | 'current' | 'commemorative';
	/** How the article puts it, when more than `use`: "Discontinued, but still legal tender". */
	note?: string;
	/** Of a currency that has ended: when these were used, "1959–1970"; absent if not known. */
	years?: string;
	/** As written: "$1", "25¢ (quarter)", "1,000 som". */
	items: string[];
}

/** A currency's coins and banknotes (scripts/data/denominations.ts). */
export interface CurrencyDenominations {
	banknotes?: DenominationGroup[];
	coins?: DenominationGroup[];
	/** Wikipedia articles about them: "Banknotes of the United States dollar". */
	banknoteArticle?: string;
	coinArticle?: string;
	/**
	 * Where a list comes from when not from the infobox, with the day it was read
	 * (scripts/data/sources/coins-and-notes.ts). `commemorative`: of its commemoratives only.
	 */
	sources?: {
		of: 'banknotes' | 'coins';
		citation: string;
		url: string;
		read: string;
		commemorative?: true;
	}[];
}

/** Longer context for the detail view (scripts/data/build-details.ts). */
export interface Details {
	version: string;
	generatedAt: string;
	/** License of the article text (Wikipedia's). */
	license: { name: string; url: string };
	/** When the articles were retrieved (YYYY-MM-DD). */
	retrieved: string;
	/** By Wikipedia article title (Currency.wiki): the lead section's paragraphs. */
	articles: Record<string, { lead: string[] }>;
	/**
	 * For a currency whose page scored low (docs/doc-scoring.md): a further section of its
	 * article, the one about it or its country if there is one, else its history.
	 */
	extra?: Record<CurrencyId, { section: string; paragraphs: string[] }>;
	/**
	 * What each currency is divided into, largest first; without a citation, as the infobox of its
	 * article says (scripts/data/subunits.ts). Pre-decimal units are in `Currency.preDecimal`.
	 */
	subunits?: Record<
		CurrencyId,
		{ units: CurrencySubunit[]; source?: { citation: string; url: string } }
	>;
	/** Coins and banknotes, current and past, as the infobox of its article or `sources` list them. */
	denominations?: Record<CurrencyId, CurrencyDenominations>;
	/** Series found and cited but kept out of conversions, with the reason (scripts/data/sources/unused.ts). */
	unused?: Record<CurrencyId, UnusedSeries[]>;
	/** Notes on a currency's data that no single rate carries, such as why years have none (scripts/data/sources/notes.ts). */
	notes?: Record<CurrencyId, CurrencyNote[]>;
	/**
	 * For a currency that ended with no successor, why: cited, shown where a successor would be
	 * (scripts/data/sources/endings.ts).
	 */
	endings?: Record<CurrencyId, CurrencyNote>;
	/**
	 * For a currency with no predecessor, why: cited, shown where a predecessor would be
	 * (scripts/data/sources/beginnings.ts).
	 */
	beginnings?: Record<CurrencyId, CurrencyNote>;
	/**
	 * Passages quoted from sources, for a currency whose Wikipedia article is missing, about
	 * something else or short on it (scripts/data/sources/histories.ts). Shown before the article, unless
	 * `articleFirst`.
	 */
	histories?: Record<CurrencyId, CurrencyHistory>;
	/** What a digital asset is, line by line (scripts/data/sources/asset-facts.ts). */
	facts?: Record<CurrencyId, CurrencyFact[]>;
}

/**
 * A currency's history in its sources' own words: quotations, each one or more passages from one
 * work, with that work's citation.
 */
export interface CurrencyHistory {
	/** The article introduces this very currency, so it comes before the quotations. */
	articleFirst?: true;
	quotes: {
		/** The source's words, a passage each; parts of one passage are joined by "[…]". */
		paragraphs: string[];
		/** BCP 47 language, when not English. */
		lang?: string;
		source: { citation: string; url: string };
		/** What the passage is about, in the app's words, where it could be misread without. */
		context?: string;
	}[];
}

/** A cited note on a currency's data. */
export interface CurrencyNote {
	text: string;
	sources: { citation: string; url: string }[];
}

/** One line of a digital asset's page: "Limit", "21 million bitcoins". */
export interface CurrencyFact {
	label: string;
	text: string;
	sources: { citation: string; url: string }[];
}

/** A series found and cited but not used in conversions. */
export interface UnusedSeries {
	/** What it is, e.g. "Official rate of the National Bank of Yugoslavia, by day". */
	title: string;
	/** Why it isn't used. */
	why: string;
	/** What the values count, e.g. "dinars per Deutsche Mark". */
	unit: string;
	source: { citation: string; url: string; license: string };
	/** Dates (YYYY-MM-DD) and values, as published. */
	points: [date: string, value: number][];
}

export interface Summary {
	version: string;
	generatedAt: string;
	currencies: Record<CurrencyId, CurrencySummary>;
}

export interface Catalog {
	version: string;
	generatedAt: string;
	currencies: Currency[];
	/**
	 * English names for withdrawn ISO 3166 issuer codes (DD: East Germany), which Intl would
	 * name after their replacements. Other codes are named with Intl.DisplayNames.
	 */
	territoryNames?: Record<string, string>;
	/** Layout of the icon sprite (src/lib/assets/icons.webp): cell size in pixels, cells per row. */
	sprite?: {
		cell: [width: number, height: number];
		columns: number;
		count: number;
		/** Pixels around each cell repeating its edge, so scaled drawing doesn't bleed. */
		gutter?: number;
	};
	imageCredits?: ImageCredit[];
	/** The digital assets' pictures: they are listed apart from the currencies (src/lib/data/assets.ts). */
	assets?: Record<CurrencyId, Pick<Currency, 'icon' | 'images'>>;
	sources: Source[];
}

/** The part of the catalog that loads after the page (src/lib/data/catalog-parts.server.ts). */
export interface CatalogPictures {
	/** The catalog's. */
	version: string;
	images: Record<CurrencyId, CurrencyImage[]>;
	imageCredits: ImageCredit[];
	/** What each sign rests on, which only a currency's own page shows. */
	signs: Record<CurrencyId, SignSources>;
}

export type SignSources = Pick<Currency, 'symbolCite' | 'symbolAlso' | 'symbolNote'>;

/** One currency's current rate, expressed as units per 1 USD. */
export interface CurrentRate {
	perUsd: number;
	/** Date of the underlying observation (YYYY-MM-DD). */
	date: string;
	source: SourceId;
	tier: Tier;
	/** Why the rate is worse than its source's others. */
	note?: string;
}

export interface RateSnapshot {
	/** Date the snapshot was produced (YYYY-MM-DD). */
	date: string;
	generatedAt: string;
	base: 'USD';
	rates: Record<CurrencyId, CurrentRate>;
	/** Monthly market rates, bundled at build only; preferred to live official ones while recent. */
	market?: Record<CurrencyId, CurrentRate>;
	sources: Source[];
}

/** What an asset's price is: one day's close, the last one known, or the average of a period's. */
export interface AssetQuote {
	kind: 'close' | 'last-close' | 'average';
	/** For an average: how many daily closes it is of (every day of the period). */
	days?: number;
	/** For the last close: how many days older than the other rates it is, when more than a week. */
	stale?: number;
}

/** A single step in a calculation path (docs/spec.md §4.2, F5). */
/**
 * One run of data a step rests on (a series segment, or a current rate), so the UI can say why
 * the step has its rating: which source, which years, which adjustment.
 */
export interface StepBasis {
	series: 'fx' | 'cpi';
	/** The currency (fx) or economy (cpi). */
	key: string;
	/** Years used, inclusive; absent for a current rate. */
	from?: Year;
	to?: Year;
	/** The month or day used, when it is a monthly or daily value ("1923-06", "1923-11-15"). */
	month?: string;
	source: SourceId;
	tier: Tier;
	note?: string;
}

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
			/** Currencies without a rate for the month asked for, taken at their yearly average. */
			yearly?: CurrencyId[];
			/** Currencies without a rate for the day asked for, taken at their month's average. */
			wholeMonth?: CurrencyId[];
			/** The rate is the average over these years, in the prices of `period` (handover.ts). */
			average?: { from: Year; to: Year };
			/**
			 * The rate is at the average price of the grain in these years around `period`, by which it
			 * carries an amount through time (handover.ts, R-198); `alone` is the year's own rate.
			 */
			around?: { from: Year; to: Year; alone: number };
			/** How the underlying data was adjusted (unit conversions, derivations). */
			notes?: string[];
			basis?: StepBasis[];
			/** Set for a digital asset's price: what kind it is (R-148). */
			quote?: AssetQuote;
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
			/** Set when that end is a month, not the year's average. */
			fromMonth?: Month;
			toMonth?: Month;
			/** With a month: a day of it, its prices estimated from the dollar's rate. */
			fromDay?: number;
			toDay?: number;
			/** What the monthly index measures, when not consumer prices. */
			measures?: PriceMeasure;
			/** Price-level ratio toYear / fromYear. */
			factor: number;
			sources: SourceId[];
			/** Years filled by interpolation (F7, flagged tier D). */
			interpolated: Year[];
			/** How the price data was adjusted (splices, assumptions). */
			notes?: string[];
			/** `toYear` is the latest year with data, standing in for "now". */
			latest?: boolean;
			/** Years between `toYear` (or `fromYear`) and now, when too many for it to stand in for now. */
			stale?: number;
			proxy?: boolean;
			/**
			 * A currency with no price index of its own, valued here with this economy's prices on
			 * its way into the currency it defined (LineageLink.pricesForward).
			 */
			standIn?: CurrencyId;
			/** Neither side's economy: the reference one's prices stand in for them. */
			reference?: boolean;
			/** Years of the step whose prices are one city's or region's (History.places). */
			places?: PricePlace[];
			basis?: StepBasis[];
			tier: Tier;
	  }
	| {
			/**
			 * Keep an amount of a good from one time to another: an ounce of metal stays an ounce
			 * (method 'metal'; exact in metal, it shows the metal's price then and now, not prices
			 * in general), a hectolitre of wheat a hectolitre (method 'wheat'; wheat standing for
			 * all prices, so rated C at best), or a day's unskilled work a day (method 'labour';
			 * one wage standing for all incomes, C at best).
			 */
			operation: 'hold';
			good: CurrencyId;
			fromYear: Year;
			toYear: Year;
			tier: Tier;
			/** Kept only until England's price index takes over, or from then back (method 'gb'). */
			handover?: boolean;
			/** Why this metal, where it isn't what the data is quoted in (Currency.goldStandard). */
			note?: string;
			/** For a digital asset, the periods it is held between; absent end: today (R-148). */
			held?: { from?: Period; to?: Period };
	  }
	| {
			/** The same quantity of one product, at its average price in each year (R-149). */
			operation: 'reprice';
			measure: QuantityMeasure;
			currency: CurrencyId;
			place: string;
			product: string;
			unit: string;
			fromYear: Year;
			toYear: Year;
			/** Price of one unit in each year. */
			fromPrice: number;
			toPrice: number;
			/** toPrice / fromPrice. */
			factor: number;
			/** The last complete year of prices, where it stands in for now. */
			latest?: Year;
			basis: string;
			digits: number;
			sources: SourceId[];
			tier: Tier;
	  }
	| {
			/** What buys the same household goods and services in another place, that year (R-063). */
			operation: 'household';
			from: CurrencyId;
			to: CurrencyId;
			/** Where each side's money is spent. */
			fromPlace: string;
			toPlace: string;
			year: Year;
			/** Each side's money per international dollar of household spending. */
			fromFactor: number;
			toFactor: number;
			/** toFactor / fromFactor. */
			factor: number;
			/** The latest year of factors, standing in for now. */
			latest?: boolean;
			/** The sides are in different years, joined by consumer prices. */
			acrossYears?: boolean;
			/** How each factor came about, and what was done to it. */
			basis: { place: string; text: string; tier: Tier }[];
			sources: SourceId[];
			tier: Tier;
	  }
	| {
			operation: 'identity';
			currency: CurrencyId;
			tier: Tier;
	  };

/**
 * Inflate then convert, convert then inflate, or through the reference economy's prices
 * (REFERENCE in convert.ts), for when neither side's own can be followed (docs/spec.md §4.2).
 * Or through British prices, where even those don't reach: for money before 1500, with wheat
 * before England's price index begins (handover.ts, R-179).
 * Or by weight of metal: bought as gold or silver then, kept, and sold (M5's bullion bridge).
 * Or in wheat, or in days of unskilled work, the same way (M5).
 * Or by household purchasing power, between two places (household.ts, R-063).
 */
export type ConversionMethod =
	| 'itc'
	| 'cti'
	| 'ref'
	| 'gb'
	| 'metal'
	| 'wheat'
	| 'barley'
	| 'labour'
	| 'sheep'
	| 'cattle'
	| 'horses'
	| 'household'
	| QuantityMeasure;

/** The methods that value an amount by a good rather than by prices or exchange rates. */
export type GoodsMethod = Extract<ConversionMethod, 'metal' | 'wheat' | 'barley' | 'labour'>;

export interface ConversionSideInput {
	currency: CurrencyId;
	/** Undefined means "now". */
	pin?: Period;
	/** Where the money is spent (an ISO 3166 code), for method 'household' only. */
	place?: string;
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
	/** It was money, but its worth in any other isn't known (Currency.unvalued). */
	| { reason: 'no-value'; currency: CurrencyId }
	| { reason: 'historical-unavailable' }
	| { reason: 'history-loading' }
	| { reason: 'not-in-use'; currency: CurrencyId; year: Year; month?: Month; day?: number }
	| { reason: 'no-history-rate'; currency: CurrencyId; year: Year; month?: Month; day?: number }
	| { reason: 'no-price-index'; economy: EconomyId; from: Year; to: Year; missing: Year[] }
	/** Without a year: the two sides aren't both the money the product is priced in. */
	| { reason: 'no-quantity-price'; measure: QuantityMeasure; year?: Year }
	/** No price of a digital asset then; `first` and `last`: the days its prices run between. */
	| {
			reason: 'no-asset-price';
			currency: CurrencyId;
			year: Year;
			month?: Month;
			day?: number;
			first: string;
			last: string;
	  }
	/** A method that says nothing of a digital asset (wheat, a weight of metal). */
	| { reason: 'asset-method'; currency: CurrencyId }
	/** Household purchasing power (R-063): why there is no comparison. */
	| {
			reason: 'no-household';
			why: 'place' | 'unknown-place' | 'no-place' | 'month' | 'money' | 'factor' | 'path';
			side: 'from' | 'to';
			currency: CurrencyId;
			/** The place's name, or its code where it isn't known. */
			place?: string;
			year?: Year;
			/** The money in use there then ('money'). */
			used?: CurrencyId;
			/** Why the factor was left out ('factor'). */
			detail?: string;
	  }
	| { reason: 'invalid-amount' };

export type ConversionResult =
	| {
			ok: true;
			amount: number;
			/** Effective multiplier: result = input × factor. */
			factor: number;
			steps: Step[];
			tier: Tier;
			/** A pinned month went by its whole year: no monthly prices there, and no rate taken in it. */
			monthLost?: boolean;
			/** The year just ended, whose own figures aren't out: the latest rates and prices stand in. */
			latestFor?: Year;
	  }
	| ({ ok: false } & ConversionFailure);
