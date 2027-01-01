/**
 * What the app remembers about one visitor (U5, U9): favorites, recently used currencies, the
 * last conversion and settings, kept in this browser's localStorage. Storage can be missing or
 * throw (private windows, blocked site data), so every read and write is guarded and the app
 * works the same without it, just without memory.
 */
import { LOWEST_TIER, TIERS } from '#lib/domain/reliability.js';
import type { CurrencyId, Tier } from '#lib/domain/types.js';
import type { AmountStyle } from '#lib/format/currency.js';

export type Extremes = 'names' | 'digits';
export type Theme = 'system' | 'light' | 'dark';

export const MAP_PROJECTIONS = [
	'equal-earth',
	'globe',
	'natural-earth',
	'robinson',
	'winkel-tripel',
	'mollweide',
	'gall-peters',
	'plate-carree',
	'mercator'
] as const;
export type MapProjection = (typeof MAP_PROJECTIONS)[number];

export interface Settings {
	theme: Theme;
	/** BCP 47 locale for number formatting; '' follows the browser (U3). */
	numberLocale: string;
	/** Hide currencies whose data is below this tier from the pickers; the lowest, E, shows all. */
	minTier: Tier;
	/** How amounts are written: as their home did then, or plain decimals. */
	amountStyle: AmountStyle;
	/** Large and small amounts: 1.235 M and 123 Qi, or 1,234,567.89 and 1.23E20. */
	extremes: Extremes;
	/** Show the currency's code after amounts in the result. */
	showCodes: boolean;
	/** How the map is drawn; chosen on the map. */
	mapProjection: MapProjection;
	/** Whether the map's sidebar is open: its settings and its list of currencies. */
	mapSidebar: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
	theme: 'system',
	numberLocale: '',
	minTier: LOWEST_TIER,
	amountStyle: 'currency',
	extremes: 'names',
	showCodes: true,
	mapProjection: 'equal-earth',
	mapSidebar: true
};

export const MAX_RECENTS = 6;
export const STORAGE_KEY = 'tcc:prefs:v1';

/** Marks settings saved since E joined the tiers, so their 'D' is "D or better", not "show all". */
const TIER_SCALE = 'A-E';

type Store = Pick<Storage, 'getItem' | 'setItem'>;

interface Saved {
	favorites: CurrencyId[];
	recents: CurrencyId[];
	/** The last conversion, as URL search params (U4's format). */
	last?: string;
	settings: Settings & { tierScale?: typeof TIER_SCALE };
}

/** Distinct strings from a stored array. */
const strings = (v: unknown): string[] =>
	Array.isArray(v)
		? v.filter((x, i): x is string => typeof x === 'string' && v.indexOf(x) === i)
		: [];

/** Settings read back from storage, keeping only valid values. */
function readSettings(v: unknown): Settings {
	const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>;
	const pick = <T>(x: unknown, ok: readonly T[], d: T): T => (ok.includes(x as T) ? (x as T) : d);
	let numberLocale = typeof o.numberLocale === 'string' ? o.numberLocale : '';
	try {
		if (numberLocale) numberLocale = Intl.getCanonicalLocales(numberLocale)[0] ?? '';
	} catch {
		numberLocale = '';
	}
	return {
		theme: pick(o.theme, ['system', 'light', 'dark'] as const, DEFAULT_SETTINGS.theme),
		numberLocale,
		// Saved before E (tierScale absent), 'D' was the lowest tier and meant "show all".
		minTier:
			o.minTier === 'D' && o.tierScale !== TIER_SCALE
				? LOWEST_TIER
				: pick(o.minTier, TIERS, DEFAULT_SETTINGS.minTier),
		amountStyle: pick(
			o.amountStyle,
			['currency', 'standard'] as const,
			DEFAULT_SETTINGS.amountStyle
		),
		extremes: pick(o.extremes, ['names', 'digits'] as const, DEFAULT_SETTINGS.extremes),
		showCodes: pick(o.showCodes, [true, false], DEFAULT_SETTINGS.showCodes),
		mapProjection: pick(o.mapProjection, MAP_PROJECTIONS, DEFAULT_SETTINGS.mapProjection),
		mapSidebar: pick(o.mapSidebar, [true, false], DEFAULT_SETTINGS.mapSidebar)
	};
}

/** The browser's localStorage, or undefined where it can't be used. */
export function browserStorage(): Store | undefined {
	try {
		return typeof localStorage === 'undefined' ? undefined : localStorage;
	} catch {
		return undefined;
	}
}

export class Preferences {
	favorites = $state.raw<CurrencyId[]>([]);
	recents = $state.raw<CurrencyId[]>([]);
	settings = $state.raw<Settings>(DEFAULT_SETTINGS);
	/** The last conversion's URL params, for a visit without a link. */
	last: string | undefined;

	#store: Store | undefined;

	/** Read what was saved in `store`, and save there from now on. Call once, in the browser. */
	load(store: Store | undefined): this {
		this.#store = store;
		let raw: string | null;
		try {
			raw = this.#store?.getItem(STORAGE_KEY) ?? null;
		} catch {
			return this;
		}
		if (!raw) return this;
		let o: Record<string, unknown>;
		try {
			o = JSON.parse(raw) as Record<string, unknown>;
		} catch {
			return this;
		}
		this.favorites = strings(o.favorites);
		this.recents = strings(o.recents).slice(0, MAX_RECENTS);
		this.last = typeof o.last === 'string' ? o.last : undefined;
		this.settings = readSettings(o.settings);
		return this;
	}

	#save(): void {
		const saved: Saved = {
			favorites: this.favorites,
			recents: this.recents,
			...(this.last === undefined ? {} : { last: this.last }),
			settings: { ...this.settings, tierScale: TIER_SCALE }
		};
		try {
			this.#store?.setItem(STORAGE_KEY, JSON.stringify(saved));
		} catch {
			// Full or blocked: the app carries on without remembering.
		}
	}

	isFavorite(id: CurrencyId): boolean {
		return this.favorites.includes(id);
	}

	/**
	 * Point saved currencies at their entries (an earlier code, AFA, at its currency, AFN), once
	 * the catalog is known. Saves only if anything changed.
	 */
	remap(entry: (id: CurrencyId) => CurrencyId): void {
		const map = (ids: CurrencyId[]) => ids.map(entry).filter((id, i, all) => all.indexOf(id) === i);
		const favorites = map(this.favorites);
		const recents = map(this.recents);
		if (favorites.join() === this.favorites.join() && recents.join() === this.recents.join())
			return;
		this.favorites = favorites;
		this.recents = recents;
		this.#save();
	}

	toggleFavorite(id: CurrencyId): void {
		this.favorites = this.isFavorite(id)
			? this.favorites.filter((f) => f !== id)
			: [...this.favorites, id];
		this.#save();
	}

	/** A currency the user just chose: most recent first. */
	used(id: CurrencyId): void {
		if (this.recents[0] === id) return;
		this.recents = [id, ...this.recents.filter((r) => r !== id)].slice(0, MAX_RECENTS);
		this.#save();
	}

	rememberConversion(params: string): void {
		if (params === this.last) return;
		this.last = params;
		this.#save();
	}

	update(patch: Partial<Settings>): void {
		// Settings in memory are on today's scale: their 'D' is "D or better".
		this.settings = readSettings({ ...this.settings, ...patch, tierScale: TIER_SCALE });
		this.#save();
	}

	/** Forget favorites, recents and the last conversion (settings stay). */
	forgetHistory(): void {
		this.favorites = [];
		this.recents = [];
		this.last = undefined;
		this.#save();
	}
}
