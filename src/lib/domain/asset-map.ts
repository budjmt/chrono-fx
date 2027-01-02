/**
 * Where a digital asset was allowed, and what authorities seized, sold or gave back (R-176,
 * docs/spec.md §4.6). A file of its own, read when the map is opened (scripts/data/build-asset-map.ts).
 *
 * A status is what a source says, never filled in: a year that no source covers is “not known”, and
 * “no ban found” isn't “legal”.
 */
import { monthName } from './period.js';
import type { CurrencyId, Month, Tier, Year } from './types.js';

/** The strictest first, as they are listed. */
export const STATUSES = [
	'hold',
	'use',
	'restricted',
	'unclear',
	'tender',
	'legal',
	'nofound',
	'unknown'
] as const;
export type AssetStatus = (typeof STATUSES)[number];

/** What each means, in a few words. The names are those of the tables. */
export const STATUS_INFO: Record<AssetStatus, { name: string; means: string }> = {
	hold: { name: 'Banned, even to hold', means: 'owning it is forbidden too' },
	use: { name: 'Banned to use or trade', means: 'owning it isn’t named' },
	restricted: { name: 'Restricted', means: 'something narrower is forbidden' },
	unclear: { name: 'Unclear', means: 'the authorities contradicted each other' },
	tender: { name: 'Legal tender', means: 'by law' },
	legal: {
		name: 'Legal',
		means: 'a rule allows dealing in it; paying with it may still be barred'
	},
	nofound: { name: 'No ban found', means: 'not the same as legal' },
	unknown: { name: 'Not known', means: 'no source read' }
};

/** A country's code, as on the currencies' map, or a union's in `AssetMapData.unions`. */
export type PlaceCode = string;

interface Sourced {
	source: string;
	url: string;
	tier: Tier;
}

export interface AssetRule extends Sourced {
	place: PlaceCode;
	status: AssetStatus;
	/** What it forbids or allows, in a sentence or more. */
	what: string;
	from: string;
	/** Its last day, or the last its source vouches for; none: in force when last read. */
	to?: string;
	/** Only these; otherwise all of them. */
	assets?: CurrencyId[];
	/** About this very asset, as rules for one stablecoin are: it comes before the general ones. */
	own?: true;
}

/** In the order they are drawn. */
export const SEIZURE_KINDS = [
	'seized',
	'forfeited',
	'held',
	'sold',
	'sale ordered',
	'returned'
] as const;
export type SeizureKind = (typeof SEIZURE_KINDS)[number];

export interface Seizure extends Sourced {
	asset: CurrencyId;
	place: PlaceCode;
	/** The part of the country whose authorities they were: Saxony. */
	part?: string;
	kind: SeizureKind;
	from: string;
	to?: string;
	amount: number;
	approximate?: true;
	/** What it is known by: Silk Road. */
	case?: string;
	/** How it stands: whether the claim is decided. */
	standing?: string;
}

/** A regulator that names the asset. */
export interface Naming extends Sourced {
	asset: CurrencyId;
	place: PlaceCode;
	/** None: on its list when that was read, since when isn't known. */
	from?: string;
	what: string;
}

/** A place in dispute that isn't in its administrator's own shape. */
export interface DisputedPlace {
	name: string;
	/** Who administers and who claims it. */
	note: string;
	/** The same before `from`, where that was different. */
	before?: string;
	/** Its outline, as in `shapes`. */
	path: string;
	/** Whose rules are shown, from when; none: it administers itself. */
	by?: PlaceCode;
	from?: string;
	/**
	 * Who holds the rest, where the line between the parts isn't on the map. Before `from` it held all
	 * of it, and its rule is shown.
	 */
	rest?: PlaceCode;
	/** Too small to be named in the list. */
	small?: true;
}

export interface AssetMapData {
	version: string;
	generatedAt: string;
	/** The last day its sources were read for. */
	through: string;
	rules: AssetRule[];
	seizures: Seizure[];
	named: Naming[];
	unions: Record<PlaceCode, { name: string; members: PlaceCode[] }>;
	disputed: DisputedPlace[];
	width: number;
	height: number;
	/** Each country's outline on that page, and where a mark for it goes. */
	shapes: Record<PlaceCode, [path: string, x: number, y: number]>;
	/** Land with no country's colour. */
	rest: string;
}

/** Borders are shown as on 1 July, and so are rules. */
export const midYear = (year: Year) => `${year}-07-01`;
const endOfYear = (year: Year) => `${year}-12-31`;

const covers = (r: { from: string; to?: string }, day: string) =>
	r.from <= day && day <= (r.to ?? '9999');

/** The union a country is in, if the map has one. */
export const unionOf = (data: AssetMapData, place: PlaceCode) =>
	Object.keys(data.unions).find((u) => data.unions[u]!.members.includes(place));

/**
 * The rule for an asset in a country on a day: first one about that asset, the country's before its
 * union's; then the country's own, then its union's.
 */
export function ruleAt(
	data: AssetMapData,
	asset: CurrencyId,
	place: PlaceCode,
	day: string
): AssetRule | undefined {
	const union = unionOf(data, place);
	const find = (p: PlaceCode | undefined, own: boolean) =>
		p === undefined
			? undefined
			: data.rules.find(
					(r) =>
						r.place === p &&
						!!r.own === own &&
						(!r.assets || r.assets.includes(asset)) &&
						covers(r, day)
				);
	return find(place, true) ?? find(union, true) ?? find(place, false) ?? find(union, false);
}

/** Who administers a place in dispute on a day: two, where each holds a part; none: itself. */
export const holdersOf = ({ by, from, rest }: DisputedPlace, day: string): PlaceCode[] =>
	(!from || from <= day ? [by, rest] : [rest]).filter((p) => p !== undefined);

/** The rules shown in a place in dispute: of whoever administers it that day. */
export const disputedRules = (
	data: AssetMapData,
	asset: CurrencyId,
	place: DisputedPlace,
	day: string
): { by: PlaceCode; rule?: AssetRule }[] =>
	holdersOf(place, day).map((by) => {
		const rule = ruleAt(data, asset, by, day);
		return { by, ...(rule && { rule }) };
	});

/** The pairs of statuses in places that two administer under different rules. */
export function bandsIn(
	data: AssetMapData,
	asset: CurrencyId,
	day: string
): [AssetStatus, AssetStatus][] {
	const pairs = new Map<string, [AssetStatus, AssetStatus]>();
	for (const d of data.disputed) {
		const [a, b] = disputedRules(data, asset, d, day).map((h) => h.rule?.status ?? 'unknown');
		if (a && b && a !== b) pairs.set(`${a}-${b}`, [a, b]);
	}
	return [...pairs.values()];
}

export interface PlaceStatus {
	/** The country, or the union whose members have no rule of their own. */
	place: PlaceCode;
	rule?: AssetRule;
	/** What it changed to after 1 July of the year shown. */
	later?: AssetRule;
	/** Places in dispute that show the same rule. */
	also: DisputedPlace[];
}

/** Every country with a rule that year, or one that began later in it, by status. */
export function statusesIn(
	data: AssetMapData,
	asset: CurrencyId,
	year: Year
): Map<AssetStatus, PlaceStatus[]> {
	const day = midYear(year);
	const found = new Map<PlaceCode, PlaceStatus>();
	for (const code of Object.keys(data.shapes)) {
		const rule = ruleAt(data, asset, code, day);
		const last = ruleAt(data, asset, code, endOfYear(year));
		const later = last && last !== rule && last.from > day ? last : undefined;
		if (!rule && !later) continue;
		const place = (rule ?? later)!.place;
		if (!found.has(place))
			found.set(place, { place, ...(rule && { rule }), ...(later && { later }), also: [] });
	}
	for (const d of data.disputed) {
		// Before it was in dispute it is the country itself, and needs no mention.
		if (d.small || (d.from && d.from > day)) continue;
		for (const { rule } of disputedRules(data, asset, d, day)) {
			const shown = rule && [...found.values()].find((p) => p.rule === rule);
			shown?.also.push(d);
		}
	}
	return Map.groupBy(found.values(), (p) => p.rule?.status ?? 'unknown');
}

/** What was recorded of an asset to the end of a year, by country. */
export function seizedBy(data: AssetMapData, asset: CurrencyId, year: Year) {
	const upTo = (r: { from?: string }) => !r.from || r.from <= endOfYear(year);
	const seizures = data.seizures.filter((s) => s.asset === asset && upTo(s));
	// On a list whose first day isn't known: only in the year it was read and later.
	const named = data.named.filter(
		(n) => n.asset === asset && upTo(n) && (n.from || year >= NAMED_UNDATED)
	);
	return {
		seizures: Map.groupBy(seizures, (s) => s.place),
		named: Map.groupBy(named, (n) => n.place)
	};
}
/** When the one list without dates, Thailand's, was read. */
export const NAMED_UNDATED = 2025;

/** How many coins one symbol stands for: the same in every country and year of an asset. */
export const UNIT: Record<CurrencyId, number> = {
	BTC: 10_000,
	ETH: 50_000,
	DOGE: 500_000_000,
	LTC: 100_000,
	XRP: 25_000_000,
	SOL: 100,
	USDC: 100_000,
	USDT: 25_000_000
};

/** How much of a symbol's worth one stands for, in quarters: a whole one is 4. */
export type Quarters = 1 | 2 | 3 | 4;

/** The symbols for an amount, to the nearest quarter: whole ones, then a shorter one for the rest. */
export function symbolsFor(asset: CurrencyId, amount: number): Quarters[] {
	const quarters = Math.max(1, Math.round((4 * amount) / UNIT[asset]!));
	const rest = (quarters % 4) as 0 | Quarters;
	return [...Array<Quarters>(Math.floor(quarters / 4)).fill(4), ...(rest ? [rest] : [])];
}

/** The first year an asset has on the map: one it had prices in by 1 July. */
export const firstMapYear = (pricesFrom: string): Year => {
	const year = Number(pricesFrom.slice(0, 4));
	return pricesFrom <= midYear(year) ? year : year + 1;
};

/** “June 2014”, or with its day. */
export function dayText(iso: string, withDay = true): string {
	const [y, m, d] = iso.split('-').map(Number) as [number, Month?, number?];
	return [withDay ? d : undefined, m && monthName(m), y].filter((x) => x !== undefined).join(' ');
}

/** The days between which something was done: “June 2014 to December 2014”. */
export function spanText(from: string, to?: string): string {
	if (!to || to === from) return dayText(from);
	return from.slice(0, 7) === to.slice(0, 7)
		? dayText(from, false)
		: `${dayText(from)} to ${dayText(to)}`;
}
