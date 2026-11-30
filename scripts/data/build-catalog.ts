/**
 * Build the currency catalog (static/data/core/catalog.json) from Unicode CLDR.
 *
 * CLDR supplemental currencyData lists every ISO 4217 currency (current and
 * historic) per territory with validity dates. Names and symbols come from
 * the ICU data bundled with Node (also CLDR-derived).
 *
 * Run: pnpm data:catalog
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { utcStamp, yearOf } from '../../src/lib/domain/period.js';
import { writeDataFile } from './write.js';
import type { Catalog, Currency, Region } from '../../src/lib/domain/types.js';
import { PRE_ISO, VALIDITY_FIXES } from './lineage.js';
import {
	formerNames,
	INCLUDE_NON_TENDER,
	OVERRIDES,
	PRE_DECIMAL,
	UNION_CODES,
	UNION_ECONOMIES
} from './overrides.js';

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

const territoryInfo = require('cldr-core/supplemental/territoryInfo.json').supplemental
	.territoryInfo as Record<
	string,
	{ languagePopulation?: Record<string, { _officialStatus?: string }> }
>;

/**
 * The currency's names in the official languages of its issuer (CLDR territoryInfo + localized
 * currency names, cldr-numbers-full), e.g. JPY → 日本円, 円. Search aliases, so a name typed in
 * the issuer's own language or script finds it.
 */
function localNames(code: string, territory: string | undefined): string[] {
	const langs = Object.entries(territoryInfo[territory ?? '']?.languagePopulation ?? {})
		.filter(
			([, l]) => l._officialStatus === 'official' || l._officialStatus === 'de_facto_official'
		)
		.map(([lang]) => lang.replace('_', '-'));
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
		// ISO 4217 codes start with the issuing country's ISO 3166 code (JPY → JP), so use it as
		// the primary issuer when present; it is listed first and determines the region.
		const primary = a.issuers.has(code.slice(0, 2)) ? code.slice(0, 2) : undefined;
		const issuers = [...a.issuers].sort((x, y) =>
			x === primary ? -1 : y === primary ? 1 : x.localeCompare(y)
		);
		const stillCurrent = a.to.some((t) => t === undefined);
		const regions = issuers.map((t) => regionOf.get(t)).filter((r): r is Region => !!r);
		const issuerNames = issuers
			.map((t) => {
				try {
					return regionNames.of(t);
				} catch {
					return undefined;
				}
			})
			.filter((n): n is string => !!n && !/^[A-Z]{2}$/.test(n));

		const cldrName = currencyNames.of(code) ?? code;
		const name = o.name ?? cldrName;
		const symbol = o.symbol ?? narrowSymbol(code);
		const digits = Number(
			currencyData.fractions[code]?._digits ?? currencyData.fractions.DEFAULT?._digits ?? 2
		);

		const aliases = new Set<string>([
			...issuerNames,
			...issuers.flatMap(formerNames),
			...(o.aliases ?? []),
			...localNames(code, primary ?? issuers[0])
		]);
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
				(primary && regionOf.get(primary)) ||
				(issuers.includes('EU') ? 'europe' : (mostCommon(regions) ?? 'international')),
			...(a.from.length || VALIDITY_FIXES[code]
				? { validFrom: VALIDITY_FIXES[code]?.validFrom ?? Math.min(...a.from) }
				: {}),
			...(stillCurrent ? {} : { validTo: Math.max(...(a.to as number[])) }),
			kind: o.kind ?? (UNION_CODES.has(code) ? 'union' : 'national'),
			economy: o.economy ?? primary ?? issuers[0],
			...(o.economyProxy ? { economyProxy: true } : {})
		});
	}
	// Pre-ISO currencies get the same former-name aliases as ISO ones.
	currencies.push(
		...PRE_ISO.map((c) => ({
			...c,
			aliases: [...new Set([...c.aliases, ...c.issuers.flatMap(formerNames)])]
		}))
	);
	// Pre-decimal pounds, with the citation the UI shows (overrides.ts).
	for (const c of currencies) {
		const p = PRE_DECIMAL[c.id];
		if (p)
			c.preDecimal = {
				...(p.until === undefined ? {} : { until: p.until }),
				subdivision: p.subdivision,
				citation: p.cite.citation,
				url: p.cite.url
			};
	}
	currencies.sort((x, y) => x.id.localeCompare(y.id));

	return {
		version: `cldr-${cldrVersion}`,
		generatedAt: utcStamp().now,
		currencies,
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
			}
		]
	};
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const catalog = buildCatalog();
	const out = resolve(root, 'static/data/core/catalog.json');
	const { changed } = writeDataFile<Catalog>(out, catalog.version, catalog);
	if (!changed) console.log('Catalog unchanged.');
	const current = catalog.currencies.filter((c) => c.validTo === undefined).length;
	console.log(
		`Wrote ${catalog.currencies.length} currencies (${current} current) → ${out.replace(root + '/', '')}`
	);
}
