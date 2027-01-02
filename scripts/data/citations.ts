/**
 * Every citation behind hand-curated data, gathered in one place, and the check that each quote
 * appears in its source. `pnpm data:citations` fetches any article not cached yet, then checks the
 * citations that are new or changed, or whose source text changed, since they last passed
 * (.cache/citations-checked.json); `pnpm data:citations --all` checks every one. Vitest checks every
 * one against the cache (citations.test.ts, citations-books.test.ts).
 */
import { ASSET_FACTS } from './sources/asset-facts.js';
import {
	checkCitations,
	checkCitationsRemembered,
	fetchMissing,
	wiki,
	type Citation
} from './cite.js';
import {
	CLIO_POUND,
	FX_BASIS,
	CLIO_PRICE_RUNS,
	CPI_DOUBTS,
	EXCHANGE_CONTROLS,
	EXPLAINED_MOVES,
	FX_EXCLUDE,
	FX_PEGS,
	UNIT_RESTATEMENTS
} from './curation.js';
import {
	ALBUS_CITES,
	ZLOTY_GROSZ_CITES,
	GULDEN_PFENNIG_CITES,
	FLORENTINE_LIRA_CITES,
	FLORIN_GOLD_CITE,
	GUILDER_SILVER_CITES,
	POUND_SILVER_CITES,
	PENNSYLVANIA_CITES
} from './sources/allen-unger.js';
import { STATE_SCALE_CITES } from './sources/state-scales.js';
import { DINAR_DIRHAM_CITES } from './sources/mmie.js';
import { ANCIENT_CITES } from './sources/ancient.js';
import { ANCIENT_LINK_QUOTES, LINEAGE_CITES } from './lineage.js';
import { EVENT_CITES } from './currency-events.js';
import { BULLION_CITES, MINT_SILVER_CITES } from './sources/bullion.js';
import { SILVER_CITES } from './sources/us-mint.js';
import { CITED_SUBUNITS } from './subunits.js';
import { LONDON_BREAD_CITES } from './sources/london-bread.js';
import { UN_FILLS } from './sources/un-ama.js';
import { REINHART_FX_CITES } from './sources/reinhart-fx.js';
import { SPAIN_WEIGHTED_CITES } from './sources/spain.js';
import { ISRAEL_FORMAL_CITES } from './sources/israel.js';
import { CC_CITES } from './sources/china-compendium.js';
import { RICE_CITES } from './sources/price-of-rice.js';
import { KP_PRICE_CITES } from './sources/north-korea-prices.js';
import { NORTH_KOREA_RICE_CITES } from './sources/north-korea-rice.js';
import { HELD_MARKET_CITES } from './sources/held-market.js';
import { GW_MARKET_CITES } from './sources/older-inflations.js';
import { MARKET_YEAR_CITES } from './sources/market-years.js';
import { SUZHOU_RICE_CITES } from './sources/suzhou-rice.js';
import { SCOTS_PRICE_CITES } from './sources/scots-prices.js';
import { ISTANBUL_CITES } from './sources/pamuk-istanbul.js';
import { POLAND_FX_CITES } from './sources/poland.js';
import { POLITIKA_CITE } from './sources/hyperinflations.js';
import { MISSING_MONTHS_CITES } from './sources/missing-months.js';
import { PREMIUM_1994 } from './sources/yugoslavia.js';
import { MIDCENTURY_FX_CITES } from './sources/midcentury-fx.js';
import { URUGUAY_FX_CITES } from './sources/uruguay-fx.js';
import { GAP_YEARS_FX_CITES } from './sources/gap-years-fx.js';
import { R014_CITES } from './sources/gap-years-r014.js';
import { R024_CITES } from './sources/gap-years-r024.js';
import { R174_CITES } from './sources/gap-years-r174.js';
import { TAIPEI_CITES } from './sources/taiwan-prices.js';
import { HAITI_CITES } from './sources/haiti-fx.js';
import { TRANSNISTRIA_CITES } from './sources/transnistria.js';
import { SOMALILAND_CITES } from './sources/somaliland.js';
import { SOVIET_CITES } from './sources/soviet.js';
import { PH_OCC_CITES } from './sources/philippines-occupation.js';
import { CH_PRICE_CITES } from './sources/swiss-prices.js';
import { CASTILE_CITES } from './sources/castile-prices.js';
import { VALENCIA_CITES } from './sources/valencia-prices.js';
import { VENICE_CITES } from './sources/venice-prices.js';
import { REDATED_CITES } from './sources/clio-redated.js';
import { TR_PRICE_CITES } from './sources/turkey-prices.js';
import { ES_PRICE_CITES } from './sources/spain-prices.js';
import { NL_PRICE_CITES } from './sources/dutch-prices.js';
import { CAPE_PRICE_CITES } from './sources/cape-prices.js';
import { CENDAS_CITES } from './sources/cendas-basket.js';
import { CORRECTED_PRICE_CITES } from './sources/corrected-prices.js';
import { AUSTRIA_UNIT_CITES } from './sources/oenb-cpi.js';
import { MY_OCC_CITES } from './sources/malaya-occupation.js';
import { MM_OCC_CITES } from './sources/burma-occupation.js';
import { HK_OCC_CITES } from './sources/hongkong-occupation.js';
import { SIBERIA_CITES } from './sources/siberia.js';
import { BIAFRA_CITES } from './sources/biafra.js';
import { FAR_EAST_CITES } from './sources/far-east-roubles.js';
import { LODZ_CITES } from './sources/ghetto-money.js';
import { CIVIL_WAR_CITES } from './sources/civil-war-roubles.js';
import { ID_OCC_CITES } from './sources/java-occupation.js';
import { US_CON_CITES } from './sources/continental-prices.js';
import { DANZIG_CITES } from './sources/danzig.js';
import { CN_OCC_CITES } from './sources/china-occupation.js';
import { MCCUSKER_CITES } from './sources/mccusker-prices.js';
import { CPI_RATES_CITES } from './sources/stale-cpi.js';
import { NOTE_CITES } from './sources/notes.js';
import { COINS_AND_NOTES_CITES } from './sources/coins-and-notes.js';
import { ENDED_PIECES_CITES } from './sources/ended-coins-and-notes.js';
import { BEGINNING_CITES } from './sources/beginnings.js';
import { ENDING_CITES } from './sources/endings.js';
import { CZECH_CITES } from './sources/czech-prices.js';
import { CITY_CITES } from './sources/city-prices.js';
import { CO_COIN_CITES } from './sources/colombia-coin.js';
import { SECOND_PASS_CITES } from './sources/second-pass-prices.js';
import { ROMANIA_CITES } from './sources/state-prices.js';
import { UNUSED_CITES } from './sources/unused.js';
import { OLDER_SOURCES } from './older-currencies.js';
import { HISTORY_CITES } from './sources/histories.js';
import {
	ARTICLES,
	CITED_SYMBOLS,
	SIGNS_SINCE,
	SYMBOLS_BEFORE,
	NOTATIONS,
	FLAG_ERAS,
	FORMER_NAMES,
	PRE_DECIMAL,
	WITHDRAWN_TERRITORIES,
	HISTORICAL_POLITIES,
	ISSUED_BY,
	TERRITORY_NAMES,
	USED_IN
} from './overrides.js';
import { MAP_NAME_CITES } from './map-names.js';
import { LOUIS_1726_COIN, MULTIPLES } from './multiples.js';

export function allCitations(): { label: string; cite: Citation }[] {
	return [
		...Object.entries(ASSET_FACTS).flatMap(([id, facts]) =>
			facts.flatMap((f) => f.cites.map((cite) => ({ label: `ASSET_FACTS.${id} ${f.label}`, cite })))
		),
		...MAP_NAME_CITES,
		...Object.entries(FORMER_NAMES).flatMap(([t, e]) =>
			e.map((x) => ({ label: `FORMER_NAMES.${t} (${x.names.join(', ')})`, cite: x.cite }))
		),
		...Object.entries(WITHDRAWN_TERRITORIES).map(([code, t]) => ({
			label: `WITHDRAWN_TERRITORIES.${code} (${t.name})`,
			cite: t.cite
		})),
		...Object.entries(HISTORICAL_POLITIES).map(([code, t]) => ({
			label: `HISTORICAL_POLITIES.${code} (${t.name})`,
			cite: t.cite
		})),
		...Object.entries(USED_IN).flatMap(([id, list]) =>
			list.map((u) => ({ label: `USED_IN.${id} (${u.territories.join(', ')})`, cite: u.cite }))
		),
		...Object.entries(ISSUED_BY).flatMap(([id, x]) =>
			x.cites.map((cite) => ({ label: `ISSUED_BY.${id}`, cite }))
		),
		...Object.entries(TERRITORY_NAMES).map(([t, n]) => ({
			label: `TERRITORY_NAMES.${t}`,
			cite: n.cite
		})),
		...Object.entries(ARTICLES).map(([id, cite]) => ({ label: `ARTICLES.${id}`, cite })),
		...Object.entries(OLDER_SOURCES).map(([id, cite]) => ({ label: `OLDER.${id}`, cite })),
		...Object.entries(NOTATIONS).map(([id, n]) => ({ label: `NOTATIONS.${id}`, cite: n.cite })),
		...Object.entries(SYMBOLS_BEFORE).flatMap(([id, list]) =>
			list.flatMap((e) => {
				const label = `SYMBOLS_BEFORE.${id} (${e.symbol ?? 'none'} to ${e.until})`;
				return [
					{ label, cite: e.cite },
					...(e.spacing ? [{ label: `${label} spacing`, cite: e.spacing.cite }] : [])
				];
			})
		),
		...Object.entries(SIGNS_SINCE).flatMap(([id, s]) => [
			{ label: `SIGNS_SINCE.${id} (${s.since})`, cite: s.cite },
			...(s.spacing ? [{ label: `SIGNS_SINCE.${id} spacing`, cite: s.spacing.cite }] : [])
		]),
		...Object.entries(CITED_SYMBOLS).flatMap(([id, s]) => [
			{ label: `CITED_SYMBOLS.${id} (${s.symbol})`, cite: s.cite },
			...[s.also ?? []].flat().map((cite, i) => ({
				label: `CITED_SYMBOLS.${id} also${i ? ` ${i + 1}` : ''}`,
				cite
			}))
		]),
		...Object.entries(FLAG_ERAS).flatMap(([id, eras]) =>
			eras.map((e) => ({ label: `FLAG_ERAS.${id} ${e.file}`, cite: e.cite }))
		),
		...Object.entries(PRE_DECIMAL).flatMap(([id, p]) =>
			[p].flat().flatMap((x, i) =>
				[x.cite].flat().map((cite, j) => ({
					label: `PRE_DECIMAL.${id}${i ? `[${i}]` : ''}${j ? ` source ${j + 1}` : ''}`,
					cite
				}))
			)
		),
		{ label: 'MULTIPLES.X-XLT louis d’or 1726 (the coin)', cite: LOUIS_1726_COIN },
		...Object.entries(MULTIPLES).flatMap(([id, list]) =>
			list!.flatMap((m) =>
				m.values.map((v) => ({
					label: `MULTIPLES.${id} ${m.name} ${v.from ?? ''}–${v.to ?? ''}`,
					cite: v.cite
				}))
			)
		),
		...Object.entries(CITED_SUBUNITS).map(([id, s]) => ({
			label: `CITED_SUBUNITS.${id}`,
			cite: s.cite
		})),
		...CPI_DOUBTS.map((x) => ({
			label: `CPI_DOUBTS ${x.economy} ${x.years.join('–')}`,
			cite: x.cite
		})),
		...EXCHANGE_CONTROLS.map((x) => ({
			label: `EXCHANGE_CONTROLS ${x.ids.join('/')} ${x.from}–${x.to}`,
			cite: x.cite
		})),
		...Object.entries(EXPLAINED_MOVES).map(([k, cite]) => ({
			label: `EXPLAINED_MOVES ${k}`,
			cite
		})),
		...CLIO_PRICE_RUNS.flatMap((r) =>
			(r.rebase?.cites ?? []).map((cite) => ({
				label: `CLIO_PRICE_RUNS ${r.economy} ${r.rebase!.year}`,
				cite
			}))
		),
		...SILVER_CITES,
		...BULLION_CITES,
		...MINT_SILVER_CITES,
		...ANCIENT_CITES,
		...LINEAGE_CITES.map(({ label, cite }) => ({ label: `LINEAGE ${label}`, cite })),
		...EVENT_CITES,
		...ANCIENT_LINK_QUOTES.map(([article, quote]) => ({
			label: `LINEAGE (older money) ${article}`,
			cite: wiki(article, quote)
		})),
		...POUND_SILVER_CITES.map((cite, i) => ({ label: `ALLEN-UNGER pound ${i}`, cite })),
		...GUILDER_SILVER_CITES.map((cite, i) => ({ label: `ALLEN-UNGER guilder ${i}`, cite })),
		...ALBUS_CITES.map((cite, i) => ({ label: `ALLEN-UNGER Cologne albus ${i}`, cite })),
		...ZLOTY_GROSZ_CITES.map((cite, i) => ({ label: `ALLEN-UNGER złoty grosz ${i}`, cite })),
		...GULDEN_PFENNIG_CITES.map((cite, i) => ({
			label: `ALLEN-UNGER Frankfurt gulden ${i}`,
			cite
		})),
		...FLORENTINE_LIRA_CITES.map((cite, i) => ({
			label: `ALLEN-UNGER Florentine lira ${i}`,
			cite
		})),
		{ label: 'ALLEN-UNGER florin gold (Florence ratio)', cite: FLORIN_GOLD_CITE },
		...DINAR_DIRHAM_CITES.map((cite, i) => ({ label: `MMIE dinar and dirham ${i}`, cite })),
		...LONDON_BREAD_CITES.map((cite, i) => ({ label: `London bread ${i}`, cite })),
		...REINHART_FX_CITES(),
		...SPAIN_WEIGHTED_CITES,
		...ISRAEL_FORMAL_CITES,
		...CC_CITES,
		...RICE_CITES,
		...SUZHOU_RICE_CITES.map((cite, i) => ({ label: `Suzhou rice ${i}`, cite })),
		...SCOTS_PRICE_CITES,
		...ISTANBUL_CITES,
		...POLAND_FX_CITES,
		...MIDCENTURY_FX_CITES,
		...URUGUAY_FX_CITES,
		...GAP_YEARS_FX_CITES,
		...R014_CITES,
		...R024_CITES,
		...R174_CITES,
		...TAIPEI_CITES.map((cite) => ({ label: 'Taipei’s prices 1939–51', cite })),
		...HAITI_CITES,
		...TRANSNISTRIA_CITES,
		...MISSING_MONTHS_CITES,
		...SOMALILAND_CITES,
		{ label: 'YUM 1994, the black market’s premium', cite: PREMIUM_1994 },
		{ label: 'YUN and YUR, Politika’s black-market mark', cite: POLITIKA_CITE },
		...MCCUSKER_CITES,
		...CPI_RATES_CITES,
		...PH_OCC_CITES,
		...CH_PRICE_CITES,
		...ES_PRICE_CITES,
		...NL_PRICE_CITES,
		...LODZ_CITES.map((cite) => ({ label: 'The Łódź ghetto mark by month', cite })),
		...CAPE_PRICE_CITES.map((cite) => ({ label: 'The Cape’s prices', cite })),
		...CORRECTED_PRICE_CITES.map((cite) => ({
			label: 'Chile’s and Argentina’s corrected prices',
			cite
		})),
		...CENDAS_CITES.map((cite) => ({ label: 'Venezuela’s basket of prices', cite })),
		...AUSTRIA_UNIT_CITES.map((cite) => ({ label: 'Austrian prices: the gulden’s units', cite })),
		...CASTILE_CITES,
		...TR_PRICE_CITES,
		...REDATED_CITES,
		...VALENCIA_CITES,
		...VENICE_CITES,
		...MY_OCC_CITES,
		...MM_OCC_CITES,
		...HK_OCC_CITES,
		...SIBERIA_CITES,
		...CIVIL_WAR_CITES,
		...FAR_EAST_CITES,
		...BIAFRA_CITES,
		...ID_OCC_CITES,
		...US_CON_CITES,
		...KP_PRICE_CITES,
		...DANZIG_CITES,
		...CN_OCC_CITES,
		...HELD_MARKET_CITES,
		...GW_MARKET_CITES,
		...MARKET_YEAR_CITES,
		...PENNSYLVANIA_CITES.map((cite, i) => ({ label: `X-PAC paper money ${i}`, cite })),
		...STATE_SCALE_CITES,
		...NORTH_KOREA_RICE_CITES,
		...SOVIET_CITES.map((cite, i) => ({ label: `SOVIET paper money ${i}`, cite })),
		...CITY_CITES,
		...SECOND_PASS_CITES,
		...CO_COIN_CITES,
		...ROMANIA_CITES,
		...CZECH_CITES,
		...UNUSED_CITES,
		...NOTE_CITES,
		...BEGINNING_CITES,
		...ENDING_CITES,
		...COINS_AND_NOTES_CITES,
		...ENDED_PIECES_CITES,
		...HISTORY_CITES,
		...FX_BASIS.map((x) => ({ label: `FX_BASIS ${x.id} ${x.years.join('–')}`, cite: x.cite })),
		...UN_FILLS.flatMap((x) =>
			(x.cites ?? []).map((cite) => ({
				label: `UN_FILLS ${x.id} ${x.years.join('–')}`,
				cite
			}))
		),
		...CLIO_POUND.flatMap((x) =>
			x.cite ? [{ label: `CLIO_POUND ${x.id} ${x.years.join('–')}`, cite: x.cite }] : []
		),
		...FX_PEGS.flatMap((x) =>
			[x.cite, ...(x.also ?? [])].map((cite) => ({
				label: `FX_PEGS ${x.id} ${x.years.join('–')}`,
				cite
			}))
		),
		...UNIT_RESTATEMENTS.map((x) => ({
			label: `UNIT_RESTATEMENTS ${x.area} ${x.years.join('–')}`,
			cite: x.cite
		})),
		...FX_EXCLUDE.flatMap((x) =>
			x.cite ? [{ label: `FX_EXCLUDE ${x.id} ${x.years.join('–')}`, cite: x.cite }] : []
		)
	];
}

if (import.meta.url === `file://${process.argv[1]}`) {
	const cites = allCitations();
	await fetchMissing(cites.map((c) => c.cite));
	const { problems, skipped } = process.argv.includes('--all')
		? { problems: checkCitations(cites), skipped: 0 }
		: checkCitationsRemembered(cites);
	for (const p of problems) console.error(`✗ ${p}`);
	console.log(
		problems.length
			? `${problems.length} problems`
			: `✓ ${cites.length} citations checked` +
					(skipped ? ` (${skipped} unchanged since they last passed)` : '')
	);
	process.exit(problems.length ? 1 : 0);
}
