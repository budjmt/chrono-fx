/**
 * Build the currency catalog (static/data/core/catalog.json) from Unicode CLDR.
 *
 * CLDR supplemental currencyData lists every ISO 4217 currency (current and
 * historic) per territory with validity dates. Names and symbols come from
 * the ICU data bundled with Node (also CLDR-derived).
 *
 * Run: pnpm data:catalog
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NAME_YEARS, utcStamp, yearOf } from '../../src/lib/domain/period.js';
import { writeDataFile } from './write.js';
import type {
	LineageLink,
	Catalog,
	Currency,
	CurrencyImage,
	ImageCredit,
	Notation,
	Region
} from '../../src/lib/domain/types.js';
import { buildIcons } from './icons.js';
import { DIGITAL_ASSETS } from '../../src/lib/data/assets.js';
import { writeSignFont } from './sign-font.js';
import { LINEAGE, PRE_ISO, VALIDITY_FIXES } from './lineage.js';
import { colourOf } from '../../src/lib/domain/currency-colour.js';
import { lineageColours } from '../../src/lib/domain/lineage-colours.js';
import { ANCIENT } from './sources/ancient.js';
import { METALS } from './sources/bullion.js';
import {
	catalogRetrievalDate,
	infoboxes,
	intros,
	isDisambiguation,
	isoArticles,
	commonsFiles,
	commonsOriginal,
	flagStatements,
	isFreeLicense,
	plainWikitext,
	signImages,
	unitSymbols,
	type Infobox
} from './sources/wikimedia.js';
import {
	ARTICLES,
	CITED_SYMBOLS,
	PICTOGRAPHS,
	FLAG_FILES,
	SIGNS_SINCE,
	SYMBOLS_BEFORE,
	BADGE_SIGNS,
	NOTATIONS,
	formerNames,
	INCLUDE_NON_TENDER,
	OVERRIDES,
	PRE_DECIMAL,
	UNION_CODES,
	UNION_ECONOMIES,
	WITHDRAWN_TERRITORIES,
	HISTORICAL_POLITIES,
	FILED_UNDER,
	USED_IN,
	ISSUED_BY,
	placeToday,
	TERRITORY_NAMES,
	NOT_ALIASES
} from './overrides.js';
import { MULTIPLES, multiplesOf } from './multiples.js';
import { DATA_STARTS } from './data-starts.js';

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');

interface CldrCurrencyEntry {
	_from?: string;
	_to?: string;
	_tender?: 'false';
}

const currencyData = require('cldr-core/supplemental/currencyData.json').supplemental
	.currencyData as {
	region: Record<string, Record<string, CldrCurrencyEntry>[]>;
	fractions: Record<string, { _digits: string }>;
};
const containment = require('cldr-core/supplemental/territoryContainment.json').supplemental
	.territoryContainment as Record<string, { _contains: string[] }>;
const cldrVersion = JSON.parse(
	readFileSync(resolve(root, 'node_modules/cldr-core/package.json'), 'utf8')
).version as string;

const CONTINENTS: Record<string, Region> = {
	'002': 'africa',
	'019': 'americas',
	'142': 'asia',
	'150': 'europe',
	'009': 'oceania'
};

/** Map each territory code to its continent by walking the containment tree. */
function territoryRegions(): Map<string, Region> {
	const out = new Map<string, Region>();
	const visit = (node: string, region: Region, seen: Set<string>) => {
		if (seen.has(node)) return;
		seen.add(node);
		const children = containment[node]?._contains;
		if (!children) {
			if (!out.has(node)) out.set(node, region);
			return;
		}
		for (const child of children) visit(child, region, seen);
	};
	for (const [code, region] of Object.entries(CONTINENTS)) visit(code, region, new Set());
	return out;
}

/**
 * Map each territory code to its UN M49 subregion (CLDR territoryContainment: the regions each
 * continent contains, such as 145 Western Asia, 035 Southeast Asia, 013 Central America).
 */
function territorySubregions(): Map<string, string> {
	const out = new Map<string, string>();
	const visit = (node: string, sub: string) => {
		const children = containment[node]?._contains;
		if (!children) {
			if (!out.has(node)) out.set(node, sub);
			return;
		}
		for (const child of children) visit(child, sub);
	};
	for (const continent of Object.keys(CONTINENTS))
		for (const sub of containment[continent]?._contains ?? [])
			if (/^\d{3}$/.test(sub)) visit(sub, sub);
	return out;
}

/** Subregions under a commoner name than CLDR's: UN M49's "Middle Africa" (the user, 2027-01-02). */
const SUBREGION_NAMES: Record<string, string> = { '017': 'Central Africa' };

/**
 * Each currency's subregion: its primary issuer's (the one its ISO code names), or the one all
 * its issuers share; none for a currency used across subregions (the euro).
 */
export function assignSubregions(currencies: Currency[]): void {
	const subOf = territorySubregions();
	const names = new Intl.DisplayNames(['en'], { type: 'region' });
	const of = (t: string) => subOf.get(t) ?? subOf.get(WITHDRAWN_TERRITORIES[t]?.successor ?? '');
	for (const c of currencies) {
		const primary = c.issuers.find((t) => t === c.id.slice(0, 2));
		const subs = new Set(c.issuers.map(of).filter((s): s is string => !!s));
		// Else the one at least two thirds of its issuers share (the British West Indies dollar's
		// Caribbean, though Guyana is in South America); the euro's are too spread for one.
		const counts = new Map<string, number>();
		for (const s of c.issuers.map(of)) if (s) counts.set(s, (counts.get(s) ?? 0) + 1);
		const [top, n] = [...counts].sort((a, b) => b[1] - a[1])[0] ?? [];
		const code =
			(primary && of(primary)) ||
			(subs.size === 1
				? [...subs][0]
				: n !== undefined && n * 3 >= c.issuers.length * 2
					? top
					: undefined);
		if (code) c.subregion = { code, name: SUBREGION_NAMES[code] ?? names.of(code) ?? code };
	}
}

const territoryInfo = require('cldr-core/supplemental/territoryInfo.json').supplemental
	.territoryInfo as Record<
	string,
	{
		languagePopulation?: Record<string, { _officialStatus?: string; _populationPercent?: string }>;
	}
>;

/**
 * The currency's names in the official languages of its issuer (CLDR territoryInfo + localized
 * currency names, cldr-numbers-full), e.g. JPY → 日本円, 円. Search aliases, so a name typed in
 * the issuer's own language or script finds it.
 */
function localNames(code: string, territory: string | undefined): string[] {
	const langs = officialLanguages(territory ?? '');
	const out = new Set<string>();
	for (const lang of langs) {
		let names: Record<string, string> | undefined;
		try {
			names = require(`cldr-numbers-full/main/${lang}/currencies.json`).main[lang].numbers
				.currencies[code];
		} catch {
			continue; // no CLDR locale data for this language
		}
		for (const [k, v] of Object.entries(names ?? {}))
			if (k.startsWith('displayName') && v !== code) out.add(v);
	}
	return [...out];
}

const yearOfDate = (date?: string) => (date ? yearOf(date) : undefined);

function narrowSymbol(code: string): string | undefined {
	try {
		const parts = new Intl.NumberFormat('en', {
			style: 'currency',
			currency: code,
			currencyDisplay: 'narrowSymbol'
		}).formatToParts(1);
		const sym = parts.find((p) => p.type === 'currency')?.value;
		return sym && sym !== code ? sym : undefined;
	} catch {
		return undefined;
	}
}

/** Marks that only steer text direction or spacing (CLDR ends Arabic symbols with U+200F). */
const cleanSymbol = (s: string) =>
	s
		.replace(/[\u200b-\u200f\u061c\u2066-\u2069]/g, '')
		.replace(/['’]+$/, '')
		.trim();

const graphemes = (s: string) => [...new Intl.Segmenter().segment(s)].length;

/** A currency sign rather than an abbreviation: one or two characters, with a sign in them. */
const isSign = (s: string) => /\p{Sc}/u.test(s) && graphemes(s) <= 2;

/** A short symbol written in a script other than Latin (रु), not letters of the Latin one (Rs). */
const isNativeScript = (s: string) =>
	graphemes(s) <= 2 && /\p{L}/u.test(s) && !/[\p{Script=Latin}\d]/u.test(s);

/**
 * The sign the lead of a currency's Wikipedia article names ("…(sign: ﷼; code: YER)",
 * "symbol: रु"): its first form. Signs too new for fonts are left to Currency.sign.
 */
export function leadSign(extract: string): string | undefined {
	const m = /\b(?:symbol|sign)s?:\s*([^;,()\s]+)/i.exec(extract.slice(0, 800));
	const s = m && cleanSymbol(m[1]!);
	return s && !/[\u20c1-\u20cf]/.test(s) ? s : undefined;
}

/**
 * A better symbol than CLDR's letter abbreviation (ریال, Rs), if the lead of the currency's own
 * Wikipedia article names one: a dedicated sign (﷼, ₨) or a short one in the issuer's own script
 * (रु). (Wikidata's signs only fill a missing symbol: some are doubtful, such as ₡ for the dobra.)
 */
export function preferredSign(
	current: string | undefined,
	lead: string | undefined
): { symbol: string; source: 'wikipedia' } | undefined {
	if (current && isSign(current)) return undefined;
	if (lead && isSign(lead)) return { symbol: lead, source: 'wikipedia' };
	if (lead && isNativeScript(lead) && (!current || /^[\p{Script=Latin}.$]+$/u.test(current)))
		return { symbol: lead, source: 'wikipedia' };
	return undefined;
}

/** Official languages of a territory (CLDR territoryInfo), as locale codes. */
function officialLanguages(territory: string): string[] {
	return Object.entries(territoryInfo[territory]?.languagePopulation ?? {})
		.filter(
			([, l]) => l._officialStatus === 'official' || l._officialStatus === 'de_facto_official'
		)
		.map(([lang]) => lang.replace('_', '-'));
}

/**
 * The symbol CLDR gives the currency in its issuers' official languages (BGN → лв., CHF → Fr.,
 * MKD → ден.), when English has none: a narrow symbol in any of them first, then a full one.
 */
export function localSymbol(code: string, issuers: string[]): string | undefined {
	const found: { narrow?: string; symbol?: string }[] = [];
	for (const territory of issuers)
		for (const lang of officialLanguages(territory))
			for (const locale of [`${lang}-${territory}`, lang]) {
				let entry: Record<string, string> | undefined;
				try {
					entry = require(`cldr-numbers-full/main/${locale}/currencies.json`).main[locale].numbers
						.currencies[code];
				} catch {
					continue; // no CLDR data for this locale
				}
				if (entry) found.push({ narrow: entry['symbol-alt-narrow'], symbol: entry.symbol });
			}
	const usable = (s?: string) => {
		const t = s && cleanSymbol(s);
		return t && t !== code ? t : undefined;
	};
	return (
		found.map((f) => usable(f.narrow)).find((s) => s) ??
		found.map((f) => usable(f.symbol)).find((s) => s)
	);
}

/**
 * A symbol from Wikidata (P5061, unit symbol), when CLDR has none: one shared by every language
 * first, then one in an issuer's official language, then English. Signs too new for fonts to
 * draw (U+20C1 onwards) are skipped.
 */
export function wikidataSymbol(
	code: string,
	issuers: string[],
	symbols: { symbol: string; lang: string }[]
): string | undefined {
	const langs = issuers.flatMap(officialLanguages).map((l) => l.split('-')[0]!);
	const rank = (lang: string) =>
		lang === 'mul' ? 0 : langs.includes(lang) ? 1 : lang === 'en' ? 2 : 3;
	return symbols
		.map((s) => ({ ...s, symbol: cleanSymbol(s.symbol) }))
		.filter((s) => s.symbol && s.symbol !== code && !/[\u20c1-\u20cf]/.test(s.symbol))
		.sort((a, b) => rank(a.lang) - rank(b.lang))[0]?.symbol;
}

/** The `symbol` of a currency's Wikipedia infobox, when it is a single short symbol. */
export function infoboxSymbol(code: string, raw: string | undefined): string | undefined {
	const s = cleanSymbol(plainWikitext(raw ?? ''));
	if (!s || s === code || s.length > 6 || /[,;/]|\bor\b|\s{2}/.test(s)) return undefined;
	if (!/[\p{L}\p{Sc}]/u.test(s)) return undefined; // "?" for unknown
	if (/[\u20c1-\u20cf]/.test(s)) return undefined;
	return s;
}

/** A name without the year range CLDR adds to some ("Afghan Afghani (1927–2002)"). */
const baseName = (name: string) => name.replace(NAME_YEARS, '').trim().toLowerCase();

/** The first year a code was in use for: a changeover after midyear counts from the next. */
function startYear(date: string): number {
	const [y, m] = date.split('-').map(Number);
	return m !== undefined && m >= 7 ? y! + 1 : y!;
}

/**
 * Join codes for one currency into one entry (Currency.eras): a lineage link whose two ends have
 * the same name, apart from CLDR's year range, is a code change, usually a redenomination
 * (AFA → AFN, TRL → TRY). Chains join up (BYB → BYR → BYN). The entry is the latest code; it
 * takes the others' codes and names as search aliases, and drops a year range from its name (or,
 * if another currency has that name, gives the whole chain's: Zimbabwe's dollars of 1980–2009).
 */
export function groupEras(currencies: Currency[], links: LineageLink[]): void {
	const byId = new Map(currencies.map((c) => [c.id, c]));
	const same = (l: LineageLink) => {
		const a = byId.get(l.from);
		const b = byId.get(l.to);
		return !!a && !!b && baseName(a.name) === baseName(b.name);
	};
	// One same-name successor and predecessor each, or the chain is ambiguous.
	const next = new Map<string, LineageLink>();
	const prev = new Map<string, LineageLink>();
	const count = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
	const outs = new Map<string, number>();
	const ins = new Map<string, number>();
	for (const l of links.filter(same)) {
		count(outs, l.from);
		count(ins, l.to);
		next.set(l.from, l);
		prev.set(l.to, l);
	}
	for (const head of currencies) {
		if (next.has(head.id) || !prev.has(head.id)) continue; // not the latest of a chain
		const chain: { id: string; from?: number }[] = [];
		let id: string | undefined = head.id;
		let ok = true;
		while (id) {
			if ((outs.get(id) ?? 0) > 1 || (ins.get(id) ?? 0) > 1) ok = false;
			const link = prev.get(id);
			chain.unshift({
				id,
				...(link
					? { from: startYear(link.date) }
					: byId.get(id)!.validFrom !== undefined
						? { from: byId.get(id)!.validFrom }
						: {})
			});
			id = link?.from;
		}
		if (!ok || chain.length < 2) continue;
		// Two changes that count from the same year: the earlier one keeps the year it happened in
		// (Zimbabwe, August 2008 and February 2009), or its unit would never be used.
		for (let i = chain.length - 2; i > 0; i--)
			if (chain[i]!.from === chain[i + 1]!.from) chain[i]!.from = chain[i]!.from! - 1;
		head.eras = chain;
		const aliases = new Set(head.aliases);
		for (const { id: m } of chain.slice(0, -1)) {
			const member = byId.get(m)!;
			member.familyOf = head.id;
			aliases.add(displayCodeOf(m));
			aliases.add(member.name);
			for (const a of member.aliases) aliases.add(a);
		}
		head.aliases = [...aliases].filter((a) => a !== head.name);
		const members = new Set(chain.map((c) => c.id));
		const name = head.name.replace(NAME_YEARS, '');
		const shared = currencies.some(
			(c) => !members.has(c.id) && baseName(c.name) === baseName(name)
		);
		head.name =
			shared && head.validTo !== undefined
				? `${name} (${chain[0]!.from ?? ''}–${head.validTo})`
				: name;
	}
}

const displayCodeOf = (id: string) => (id.startsWith('X-') ? id.slice(2) : id);

/** Official languages of a territory, the most spoken first (Bolivia: Spanish before Aymara). */
const mainLanguages = (territory: string): string[] => {
	const share = (l: string) =>
		Number(
			territoryInfo[territory]?.languagePopulation?.[l.replace('-', '_')]?._populationPercent ?? 0
		);
	return officialLanguages(territory).sort((a, b) => share(b) - share(a));
};

/**
 * How `territory` writes amounts in currency `code`, from CLDR's data itself: the main language's
 * currency pattern ("¤#,##0.00", "#,##0.00 ¤") and any exception it lists for that currency: a
 * pattern of its own (the lira in Italian) or a sign for its decimal separator (the escudo's "$").
 * Not through Intl.NumberFormat, which for a currency it has no symbol for prints the code and
 * adds a space for the letters, so old and obscure currencies would differ from current ones.
 */
export function territoryNotation(territory: string, code: string): Notation | undefined {
	for (const lang of mainLanguages(territory)) {
		for (const locale of [`${lang}-${territory}`, lang]) {
			let numbers;
			let own: { pattern?: string; decimal?: string } | undefined;
			try {
				numbers = require(`cldr-numbers-full/main/${locale}/numbers.json`).main[locale].numbers;
				own = require(`cldr-numbers-full/main/${locale}/currencies.json`).main[locale].numbers
					.currencies[code];
			} catch {
				continue; // no CLDR data for this locale
			}
			const standard: string = numbers['currencyFormats-numberSystem-latn'].standard;
			// The positive half, without marks that only steer text direction.
			const marked = (own?.pattern ?? standard).split(';')[0]!;
			const pattern = marked.replace(/[\u200e\u200f\u061c]/g, '');
			const sign = pattern.indexOf('¤');
			const digit = pattern.search(/[#0]/);
			if (sign < 0 || digit < 0) continue;
			// A pattern opening with a right-to-left mark (Arabic, Hebrew) runs from the right: the
			// sign written after the number is seen on its left.
			const fromRight = /^[\u200f\u061c]/.test(marked);
			return {
				position: sign < digit !== fromRight ? 'before' : 'after',
				...(/¤\s|\s¤/u.test(pattern) ? { space: true } : {}),
				...(own?.decimal && /\p{Sc}/u.test(own.decimal) ? { decimal: own.decimal } : {})
			};
		}
	}
	return undefined;
}

/**
 * A currency's home notation: its primary issuer's, or the one all its issuers share (the CFA
 * francs). None where they differ (the euro): the reader's locale decides. A vanished country
 * (DD) is read as the one CLDR replaces it with.
 */
export function homeNotation(c: Pick<Currency, 'id' | 'iso' | 'issuers'>): Notation | undefined {
	const primary = c.issuers.find((t) => t === c.id.slice(0, 2));
	const found = (primary ? [primary] : c.issuers)
		.map((t) => territoryNotation(WITHDRAWN_TERRITORIES[t]?.successor ?? t, c.iso ?? c.id))
		.filter((n) => n !== undefined);
	return new Set(found.map((n) => JSON.stringify(n))).size === 1 ? found[0] : undefined;
}

function mostCommon<T>(items: T[]): T | undefined {
	const counts = new Map<T, number>();
	for (const i of items) counts.set(i, (counts.get(i) ?? 0) + 1);
	return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
}

export function buildCatalog(): Catalog {
	const regionOf = territoryRegions();
	const currencyNames = new Intl.DisplayNames(['en'], { type: 'currency' });
	const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

	interface Acc {
		issuers: Set<string>;
		from: number[];
		to: (number | undefined)[];
	}
	const acc = new Map<string, Acc>();

	for (const [territory, entries] of Object.entries(currencyData.region)) {
		for (const entry of entries) {
			for (const [code, info] of Object.entries(entry)) {
				if (info._tender === 'false' && !INCLUDE_NON_TENDER.has(code)) continue;
				if (code === 'XXX') continue;
				const a = acc.get(code) ?? { issuers: new Set(), from: [], to: [] };
				a.issuers.add(territory);
				const f = yearOfDate(info._from);
				if (f !== undefined) a.from.push(f);
				a.to.push(yearOfDate(info._to));
				acc.set(code, a);
			}
		}
	}

	const currencies: Currency[] = [];
	for (const [code, a] of [...acc.entries()].sort(([x], [y]) => x.localeCompare(y))) {
		const o = { ...UNION_ECONOMIES[code], ...OVERRIDES[code] };
		for (const t of (USED_IN[code] ?? []).flatMap((u) => u.territories)) a.issuers.add(t);
		// Last, so that the card's short list has the countries that used it throughout.
		const inPart = new Set((USED_IN[code] ?? []).flatMap((u) => (u.inPart ? u.territories : [])));
		// ISO 4217 codes start with the issuing country's ISO 3166 code (JPY → JP), so use it as
		// the primary issuer when present; it is listed first and determines the region.
		const primary = a.issuers.has(code.slice(0, 2)) ? code.slice(0, 2) : undefined;
		const issuers = [...new Set([...a.issuers, ...(o.moreIssuers ?? [])])].sort((x, y) =>
			x === primary
				? -1
				: y === primary
					? 1
					: Number(inPart.has(x)) - Number(inPart.has(y)) || x.localeCompare(y)
		);
		const stillCurrent = a.to.some((t) => t === undefined);
		// A withdrawn code (DD) lies where CLDR's replacement for it does (DE).
		const regionFor = (t: string) =>
			regionOf.get(t) ?? regionOf.get(WITHDRAWN_TERRITORIES[t]?.successor ?? '');
		const regions = issuers.map(regionFor).filter((r): r is Region => !!r);
		const issuerNames = issuers
			.map((t) => {
				if (WITHDRAWN_TERRITORIES[t]) return WITHDRAWN_TERRITORIES[t].name;
				try {
					return regionNames.of(t);
				} catch {
					return undefined;
				}
			})
			.filter((n): n is string => !!n && !/^[A-Z]{2}$/.test(n));

		const cldrName = currencyNames.of(code) ?? code;
		const name = o.name ?? cldrName;
		const symbol = o.symbol ?? narrowSymbol(code) ?? localSymbol(code, issuers);
		const digits = Number(
			currencyData.fractions[code]?._digits ?? currencyData.fractions.DEFAULT?._digits ?? 2
		);

		const aliases = new Set<string>([
			...issuerNames,
			...issuers.flatMap(formerNames),
			...(o.aliases ?? []),
			...localNames(code, primary ?? issuers[0])
		]);
		for (const n of NOT_ALIASES[code] ?? []) aliases.delete(n);
		if (cldrName !== name) aliases.add(cldrName);

		currencies.push({
			id: code,
			iso: code,
			name,
			aliases: [...aliases],
			...(symbol ? { symbol } : {}),
			minorUnits: digits,
			issuers,
			region:
				o.region ||
				(primary && regionFor(primary)) ||
				(issuers.includes('EU') ? 'europe' : (mostCommon(regions) ?? 'international')),
			...(a.from.length || VALIDITY_FIXES[code]
				? { validFrom: VALIDITY_FIXES[code]?.validFrom ?? Math.min(...a.from) }
				: {}),
			...(stillCurrent
				? {}
				: { validTo: VALIDITY_FIXES[code]?.validTo ?? Math.max(...(a.to as number[])) }),
			kind: o.kind ?? (UNION_CODES.has(code) ? 'union' : 'national'),
			economy: o.economy ?? primary ?? issuers[0],
			...(o.economyProxy ? { economyProxy: true } : {}),
			...(o.goldStandard ? { goldStandard: o.goldStandard } : {})
		});
	}
	// Pre-ISO currencies get the same former-name aliases as ISO ones.
	currencies.push(
		...PRE_ISO.map((c) => ({
			...c,
			issuers: [...new Set([...c.issuers, ...(USED_IN[c.id] ?? []).flatMap((u) => u.territories)])],
			aliases: [...new Set([...c.aliases, ...c.issuers.flatMap(formerNames)])]
		}))
	);
	// Gold and silver, by the troy ounce (sources/bullion.ts).
	currencies.push(...METALS, ...ANCIENT);
	// Earlier states' currencies under the countries they lie within, for the filter (FILED_UNDER).
	for (const c of currencies) if (FILED_UNDER[c.id]) c.issuers = FILED_UNDER[c.id]!;
	for (const c of currencies) {
		if (placeToday(c.id, c.issuers)) c.placeToday = true;
		const by = ISSUED_BY[c.id];
		if (by)
			c.issuedBy = {
				text: by.text,
				sources: by.cites.map((x) => ({ citation: x.citation, url: x.url }))
			};
	}
	// Pre-decimal sub-units, period by period, with the citation the UI shows (overrides.ts).
	for (const c of currencies) {
		const entry = PRE_DECIMAL[c.id];
		if (!entry) continue;
		c.preDecimal = [entry]
			.flat()
			.toSorted((a, b) => (a.from ?? -Infinity) - (b.from ?? -Infinity))
			.map(({ from, until, system, subdivision, cite }) => {
				const [first, ...rest] = [cite].flat();
				return {
					...(from === undefined ? {} : { from }),
					...(until === undefined ? {} : { until }),
					...system,
					subdivision,
					citation: first!.citation,
					url: first!.url,
					...(rest.length ? { also: rest.map((c) => ({ citation: c.citation, url: c.url })) } : {})
				};
			});
	}
	// Guineas, louis d'or and minae, with each value's source and tier (multiples.ts).
	for (const c of currencies) {
		const m = multiplesOf(c.id);
		if (m) c.multiples = m;
	}
	const missing = Object.keys(MULTIPLES).filter((id) => !currencies.some((c) => c.id === id));
	if (missing.length) throw new Error(`MULTIPLES for currencies not in the catalog: ${missing}`);
	currencies.sort((x, y) => x.id.localeCompare(y.id));
	groupEras(currencies, LINEAGE);
	assignSubregions(currencies);
	// Sourced years of introduction for currencies defined with their data's first year (R-091), and of
	// ending for those defined with their data's last (R-079).
	for (const c of currencies) {
		if (c.iso) continue;
		const fix = VALIDITY_FIXES[c.id];
		if (fix?.validFrom !== undefined) c.validFrom = fix.validFrom;
		if (fix?.validTo !== undefined) c.validTo = fix.validTo;
	}
	// Where a start year is only where the figures begin (data-starts.ts), before the colours,
	// whose lines of descent the timeline draws with it.
	for (const c of currencies) if (DATA_STARTS.has(c.id)) c.validFromIsDataStart = true;
	const unknown = [...DATA_STARTS].filter((id) => !currencies.some((c) => c.id === id));
	if (unknown.length) throw new Error(`DATA_STARTS for currencies not in the catalog: ${unknown}`);
	// A line of descent in a family of colours, from the lineage as the timeline draws it.
	const ids = new Set(currencies.map((c) => c.id));
	const colours = lineageColours(
		LINEAGE.filter((l) => ids.has(l.from) && ids.has(l.to)),
		currencies
	);
	for (const c of currencies) {
		const colour = colours.get(c.id);
		if (colour) c.colour = colour;
	}
	// An earlier code of one currency (AFA of AFN) has the currency's colour.
	const byId = new Map(currencies.map((c) => [c.id, c]));
	for (const c of currencies) {
		const family = c.familyOf ? byId.get(c.familyOf) : undefined;
		if (family) c.colour = colourOf(family);
	}

	return {
		version: `cldr-${cldrVersion}`,
		generatedAt: utcStamp().now,
		currencies,
		territoryNames: {
			...withdrawnTerritoryNames(new Set(currencies.flatMap((c) => c.issuers))),
			...polityNames(new Set(currencies.flatMap((c) => c.issuers))),
			...Object.fromEntries(Object.entries(TERRITORY_NAMES).map(([t, n]) => [t, n.name]))
		},
		sources: [
			{
				id: 'cldr',
				name: `Unicode CLDR ${cldrVersion} (currencyData, territoryContainment)`,
				url: 'https://cldr.unicode.org/',
				license: 'Unicode License v3',
				ref: {
					type: 'dataset',
					author: 'Unicode Consortium',
					date: String(yearOf(utcStamp().today)),
					title: 'Unicode Common Locale Data Repository',
					detail: `Version ${cldrVersion}`,
					url: 'https://cldr.unicode.org/'
				}
			},
			{
				id: 'flag-icons',
				name: `flag-icons ${FLAG_ICONS_VERSION} (issuer flags)`,
				url: 'https://github.com/lipis/flag-icons',
				license: 'MIT',
				ref: {
					type: 'software',
					author: 'Lipiridis, P.',
					title: 'flag-icons',
					detail: `Version ${FLAG_ICONS_VERSION}`,
					url: 'https://github.com/lipis/flag-icons'
				}
			}
		]
	};
}

/**
 * Names for the withdrawn ISO 3166 codes the catalog uses (ICU would name their replacements),
 * each checked against CLDR's territory aliases.
 */
function withdrawnTerritoryNames(used: Set<string>): Record<string, string> {
	const aliases = require('cldr-core/supplemental/aliases.json').supplemental.metadata.alias
		.territoryAlias as Record<string, { _reason: string; _replacement: string }>;
	const out: Record<string, string> = {};
	for (const code of [...used].sort()) {
		const alias = aliases[code];
		const ours = WITHDRAWN_TERRITORIES[code];
		if (alias?._reason !== 'deprecated') continue;
		if (!ours)
			throw new Error(`Issuer ${code} is a withdrawn code: name it in WITHDRAWN_TERRITORIES`);
		if (!alias._replacement.split(' ').includes(ours.successor))
			throw new Error(
				`${code}: CLDR replaces it with ${alias._replacement}, not ${ours.successor}`
			);
		out[code] = ours.name;
	}
	return out;
}

/** Names for the app's own issuer codes (X-ROM), each of which must be in HISTORICAL_POLITIES. */
function polityNames(used: Set<string>): Record<string, string> {
	const out: Record<string, string> = {};
	for (const code of [...used].sort()) {
		if (!code.startsWith('X-')) continue;
		const polity = HISTORICAL_POLITIES[code];
		if (!polity)
			throw new Error(`Issuer ${code} is the app's own code: name it in HISTORICAL_POLITIES`);
		out[code] = polity.name;
	}
	return out;
}

/** Flag-icons SVGs the single-file build inlines (pictures.svelte.ts): those with no fallback. */
export const INLINE_FLAGS = resolve(root, 'src/lib/assets/flags');

function writeInlineFlags(codes: string[]) {
	const from = resolve(dirname(require.resolve('flag-icons/package.json')), 'flags/4x3');
	rmSync(INLINE_FLAGS, { recursive: true, force: true });
	mkdirSync(INLINE_FLAGS, { recursive: true });
	for (const code of codes.sort()) {
		const svg = resolve(from, `${code}.svg`);
		if (existsSync(svg)) copyFileSync(svg, resolve(INLINE_FLAGS, `${code}.svg`));
	}
}

const FLAG_ICONS_VERSION = (require('flag-icons/package.json') as { version: string }).version;

/**
 * Each currency's Wikipedia article: a curated one (ARTICLES, cited), else the one Wikidata
 * links to its ISO 4217 code. Disambiguation pages and ambiguous links are left out.
 */
async function resolveArticles(currencies: Currency[]): Promise<Map<string, string>> {
	const byCode = await isoArticles();
	const wanted = new Map<string, string>();
	for (const c of currencies) {
		const curated = ARTICLES[c.id]?.article;
		const linked = [
			...new Set(
				(byCode.get(c.iso ?? c.id) ?? [])
					.map((x) => x.article)
					.filter((a): a is string => !!a && !/digital/i.test(a))
			)
		];
		const article = curated ?? (linked.length === 1 ? linked[0] : undefined);
		if (article) wanted.set(c.id, article);
		else if (linked.length > 1)
			console.warn(`  ${c.id}: several articles (${linked.join('; ')}), none used`);
	}
	const found = await intros([...wanted.values()]);
	const out = new Map<string, string>();
	for (const [id, title] of wanted) {
		const page = found.get(title);
		if (!page) console.warn(`  ${id}: article “${title}” not found`);
		else if (isDisambiguation(page.extract))
			console.warn(`  ${id}: “${title}” is a disambiguation page; add it to ARTICLES`);
		else out.set(id, page.title);
	}
	return out;
}

/** Articles, symbols CLDR lacks, and pictures, which need the network (cached). */
export async function enrichCatalog(catalog: Catalog): Promise<Catalog> {
	const articles = await resolveArticles(catalog.currencies);
	// An infobox speaks for a currency only when its article is about that currency alone (the
	// Angolan kwanza article's symbol and notes are the current kwanza's, not AON's).
	const readers = new Map<string, number>();
	for (const a of articles.values()) readers.set(a, (readers.get(a) ?? 0) + 1);
	const found = await infoboxes([...new Set(articles.values())]);
	const boxes = new Map<string, Infobox>();
	for (const [id, a] of articles) {
		const box = found.get(a);
		if (box && readers.get(a) === 1) boxes.set(id, box);
	}
	const wikidata = await unitSymbols();
	// The lead of an article about the currency alone, for the sign it names.
	const leads = await intros([...new Set(articles.values())]);
	const byCode = new Set(catalog.currencies.map((c) => c.iso ?? c.id));
	const symbolled = catalog.currencies.map((c): Currency => {
		const title = articles.get(c.id);
		const lead =
			title && readers.get(title) === 1 ? leadSign(leads.get(title)?.extract ?? '') : undefined;
		// An older code's own symbol, quoted from the shared article (TL, not ₺, for TRL).
		const cited = CITED_SYMBOLS[c.id];
		// The form it replaces still finds the currency in a search (₫, ₧).
		const aliases =
			cited && c.symbol && c.symbol !== cited.symbol ? [...c.aliases, c.symbol] : c.aliases;
		if (cited?.cite.article)
			return { ...c, aliases, symbol: cited.symbol, symbolSource: 'wikipedia' };
		if (cited) {
			const { citation, url } = cited.cite;
			return {
				...c,
				aliases,
				symbol: cited.symbol,
				symbolSource: 'document',
				symbolCite: { citation, url },
				...(cited.note ? { symbolNote: cited.note } : {}),
				...(cited.also
					? {
							symbolAlso: [cited.also].flat().map((c) => ({ citation: c.citation, url: c.url }))
						}
					: {})
			};
		}
		const pictograph = PICTOGRAPHS[c.id];
		if (pictograph) return { ...c, symbol: pictograph, symbolSource: 'emoji' };
		// A symbol chosen by hand (OVERRIDES: IR£, or an emoji for a commodity) stays.
		const better =
			OVERRIDES[c.id]?.symbol || c.symbolSource === 'emoji'
				? undefined
				: preferredSign(c.symbol, lead);
		if (better) return { ...c, symbol: better.symbol, symbolSource: better.source };
		if (c.symbol) return c;
		const fromWikidata = wikidataSymbol(c.id, c.issuers, wikidata.get(c.iso ?? c.id) ?? []);
		if (fromWikidata) return { ...c, symbol: fromWikidata, symbolSource: 'wikidata' };
		const fromWiki = infoboxSymbol(c.id, boxes.get(c.id)?.symbol);
		// Not another currency's code (the Malian franc's infobox gives MAF, the Moroccan franc's).
		if (fromWiki && byCode.has(fromWiki)) return c;
		if (fromWiki) return { ...c, symbol: fromWiki, symbolSource: 'wikipedia' };
		return c;
	});

	const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
	const nameOf = (t: string) => catalog.territoryNames?.[t] ?? regionNames.of(t) ?? t;
	const { icons, images, credits, sprite } = await buildIcons(
		[...symbolled, ...DIGITAL_ASSETS],
		nameOf,
		boxes
	);
	const { fallbacks, signs } = await flagFallbacksAndSigns(symbolled, images, credits);
	return {
		...catalog,
		currencies: symbolled.map((c) => {
			const icon = icons.get(c.id);
			const gallery = images
				.get(c.id)
				?.map((i) =>
					i.flag && fallbacks.has(i.flag) ? { ...i, fallback: fallbacks.get(i.flag)! } : i
				);
			const wiki = articles.get(c.id);
			// Its home's way of writing it, with cited exceptions.
			const { drawn, cite, ...curated } = NOTATIONS[c.id] ?? { cite: undefined };
			void cite;
			// Not a later country's way, for a currency only filed under it.
			const today = FILED_UNDER[c.id] ? undefined : homeNotation(c);
			// Nor today's space for the £ of an old pound with shillings: Tonga's is the paʻanga's.
			const home =
				today?.space && c.symbol === '£' && c.preDecimal ? { ...today, space: undefined } : today;
			const notation: Notation = { ...home, ...curated };
			const found = signs.get(c.id);
			const since = SIGNS_SINCE[c.id]?.since;
			const spacing = SIGNS_SINCE[c.id]?.spacing;
			const sign = found && {
				...found,
				...(since === undefined ? {} : { since }),
				...(spacing ? { space: spacing.space } : {})
			};
			const before = SYMBOLS_BEFORE[c.id]?.map(({ until, symbol, spacing }) => ({
				until,
				...(symbol ? { symbol } : {}),
				...(symbol && spacing ? { space: spacing.space } : {})
			}));
			return {
				...c,
				...(sign ? { sign } : {}),
				...(before ? { symbolsBefore: before } : {}),
				...(Object.keys(notation).length ? { notation } : {}),
				// A sign in the separator's place is the currency's symbol too, unless it has its own
				// written before (Brazil's "Rs").
				...(notation.decimal && !notation.lead ? { symbol: notation.decimal } : {}),
				...(drawn ? { drawn } : {}),
				...(BADGE_SIGNS[c.id] ? { badge: BADGE_SIGNS[c.id] } : {}),
				...(icon ? { icon } : {}),
				...(gallery ? { images: gallery } : {}),
				...(wiki ? { wiki } : {})
			};
		}),
		sprite,
		imageCredits: credits,
		assets: Object.fromEntries(
			DIGITAL_ASSETS.flatMap(({ id }) => {
				const [icon, gallery] = [icons.get(id), images.get(id)];
				return icon || gallery
					? [[id, { ...(icon ? { icon } : {}), ...(gallery ? { images: gallery } : {}) }]]
					: [];
			})
		),
		sources: [
			...catalog.sources,
			{
				id: 'wikidata',
				name: 'Wikidata (ISO 4217 codes, currency symbols, flags with their dates)',
				url: 'https://www.wikidata.org/',
				license: 'CC0',
				ref: {
					type: 'dataset',
					author: 'Wikidata contributors',
					title: 'Wikidata',
					url: 'https://www.wikidata.org/',
					...(catalogRetrievalDate() ? { retrieved: catalogRetrievalDate() } : {})
				}
			},
			{
				id: 'wikipedia-infobox',
				name: 'English Wikipedia (currency infoboxes: symbols, banknote and coin pictures)',
				url: 'https://en.wikipedia.org/',
				license: 'CC BY-SA 4.0',
				ref: {
					type: 'webpage',
					author: 'Wikipedia contributors',
					title: 'Wikipedia, the free encyclopedia',
					url: 'https://en.wikipedia.org/',
					...(catalogRetrievalDate() ? { retrieved: catalogRetrievalDate() } : {})
				}
			},
			{
				id: 'wikimedia-commons',
				name: 'Wikimedia Commons (coin, note and historical flag images)',
				url: 'https://commons.wikimedia.org/',
				license: 'Per file; credited with each image',
				ref: {
					type: 'webpage',
					author: 'Wikimedia Commons contributors',
					title: 'Wikimedia Commons',
					url: 'https://commons.wikimedia.org/'
				}
			},
			{
				id: 'museum-collections',
				name: 'Collections outside Commons (coin and note pictures that Commons lacks)',
				url: 'https://collections.museumsvictoria.com.au/',
				license: 'Per picture, some for non-commercial use only; credited with each image',
				ref: {
					type: 'webpage',
					author:
						'Museums Victoria; Auckland Museum; the American Numismatic Society (MANTIS); Estonian museums (MuIS); Flickr photographers; collectors on the Internet Archive',
					title: 'Coin and banknote photos',
					url: 'https://collections.museumsvictoria.com.au/'
				}
			}
		]
	};
}

/** Signs no common font has yet: U+20C1 (Saudi riyal) onwards in the Currency Symbols block. */
const UNDRAWABLE = /[\u20c1-\u20cf]/;

/**
 * Drawings on Commons of signs that Wikidata names (P487) but gives no image (P18), by character.
 * Each file's description calls it the official sign; its license is checked like any other.
 */
const SIGN_DRAWINGS: Record<string, string> = {
	// "The official symbol of the United Arab Emirates Dirham." (CC0)
	'\u20c3': 'UAE Dirham Symbol.svg'
};

/**
 * Two things from Commons, credited in `credits` (free licenses only):
 *
 * - for each current flag (flag-icons), the same flag on Commons: Wikidata's flag of the issuer
 *   with no end date, preferred first. Builds that can't load flag-icons files (the single-file
 *   one) show it instead of an enlarged icon.
 * - for each currency whose sign fonts can't draw yet (SAR ⃁, OMR ⃄, MVR ⃂, BYN ⃅; U+20C5 is
 *   accepted by Unicode for a future version, not yet released), the sign as
 *   drawn on Commons, from the picture Wikidata gives the sign (P489 → P18), made into the glyphs
 *   of a small font so the app's text can hold the real character.
 */
async function flagFallbacksAndSigns(
	currencies: Currency[],
	images: Map<string, CurrencyImage[]>,
	credits: ImageCredit[]
): Promise<{ fallbacks: Map<string, number>; signs: Map<string, NonNullable<Currency['sign']>> }> {
	const codes = new Set(
		[...images.values()].flatMap((l) => l.flatMap((i) => (i.flag ? [i.flag] : [])))
	);
	const flagFile = new Map<string, string>();
	const statements = await flagStatements();
	for (const code of codes) {
		const chosen = FLAG_FILES[code];
		if (chosen) {
			flagFile.set(code, chosen);
			continue;
		}
		// The flag in use now: open-ended, not deprecated; when several items carry the code (BY:
		// Belarus and the Byelorussian SSR), the one adopted most recently, preferred rank first.
		const open = statements
			.filter(
				(s) =>
					s.code === code.toUpperCase() &&
					s.end === undefined &&
					s.rank !== 'deprecated' &&
					/\.svg$/i.test(s.file)
			)
			.sort(
				(a, b) =>
					(b.start ?? -Infinity) - (a.start ?? -Infinity) ||
					Number(b.rank === 'preferred') - Number(a.rank === 'preferred')
			);
		if (open[0]) flagFile.set(code, open[0].file);
	}
	const signFiles = new Map<string, { char: string; file: string }>();
	const byCode = await signImages();
	for (const c of currencies) {
		const found = (byCode.get(c.iso ?? c.id) ?? [])
			.map((s) => ({ char: s.char, file: s.file ?? SIGN_DRAWINGS[s.char] }))
			.find((s) => UNDRAWABLE.test(s.char) && s.file && /\.svg$/i.test(s.file));
		if (found) signFiles.set(c.id, { char: found.char, file: found.file! });
	}

	const info = await commonsFiles([
		...flagFile.values(),
		...[...signFiles.values()].map((s) => s.file)
	]);
	const creditFor = (file: string): number | undefined => {
		const f = info.get(file);
		if (!f || !isFreeLicense(f.license)) return undefined;
		const at = credits.findIndex((c) => c.file === f.file);
		if (at >= 0) return at;
		credits.push({
			file: f.file,
			url: f.url,
			license: f.license,
			...(f.licenseUrl ? { licenseUrl: f.licenseUrl } : {})
		});
		return credits.length - 1;
	};
	const fallbacks = new Map<string, number>();
	for (const [code, file] of flagFile) {
		const credit = creditFor(file);
		if (credit !== undefined) fallbacks.set(code, credit);
	}
	// Any left without one (FLAG_FILES covers those known): the single-file build inlines
	// flag-icons' own, so a flag is never the sprite's blur.
	writeInlineFlags([...codes].filter((c) => !fallbacks.has(c)));
	const signs = new Map<string, NonNullable<Currency['sign']>>();
	const drawn = new Map<string, string>();
	for (const [id, s] of signFiles) {
		const credit = creditFor(s.file);
		if (credit === undefined) continue;
		const svg = (await commonsOriginal(s.file)).toString('utf8');
		if (!/<svg[\s>]/.test(svg)) continue;
		signs.set(id, { char: s.char, credit });
		drawn.set(s.char, svg);
	}
	// Their glyphs, so text can hold the real characters (scripts/data/sign-font.ts).
	await writeSignFont([...drawn].map(([char, svg]) => ({ char, svg })));
	console.log(
		`Flag fallbacks: ${fallbacks.size} of ${codes.size}; sign pictures: ${[...signs.keys()].join(', ')}`
	);
	return { fallbacks, signs };
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const catalog = await enrichCatalog(buildCatalog());
	const out = resolve(root, 'static/data/core/catalog.json');
	const { changed } = writeDataFile<Catalog>(out, catalog.version, catalog);
	if (!changed) console.log('Catalog unchanged.');
	const current = catalog.currencies.filter((c) => c.validTo === undefined).length;
	console.log(
		`Wrote ${catalog.currencies.length} currencies (${current} current) → ${out.replace(root + '/', '')}`
	);
}
