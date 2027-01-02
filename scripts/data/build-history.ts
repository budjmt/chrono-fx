/**
 * Build static/data/core/history.json: annual FX and CPI series plus the cited lineage
 * (docs/spec.md §5.3, §6; sources and their quirks: docs/research/m0-data-sources.md).
 *
 * FX values are stored as units per 1 USD *in the currency actually in use that year*, so
 * the app never has to undo a source's restatement. Each source reports in a different unit:
 *   - World Bank: restates the past in the country's latest *national* currency, but keeps
 *     contemporary units across a switch to a union or foreign currency (euro, dollarization).
 *   - BIS: restates in the reporting currency it names (euro members in EUR, even pre-1999).
 *   - Clio Infra: contemporary units before 1950; IMF IFS restated (as of ~2013) from 1950.
 * The pipeline converts each observation along the cited lineage, then cross-checks sources
 * against each other and reports disagreements.
 *
 * Run: pnpm data:history  (add --refresh to re-download sources)
 */
import { livestockRatios } from './sources/livestock.js';
import { riceRatios } from './sources/rice-silk.js';
import { QUANTITY_PRICES } from './sources/bls-average-prices.js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { monthAt, monthNumber, periodOf, periodText, yearOf } from '../../src/lib/domain/period.js';
import { writeDataFile } from './write.js';
import { CURRENCY_EVENTS, EVENT_SOURCES } from './currency-events.js';
import { LICENCES } from './licences.js';
import { Lineage } from '../../src/lib/domain/lineage.js';

import { worstTier } from '../../src/lib/domain/reliability.js';
import type {
	AnnualSeries,
	Catalog,
	Currency,
	CurrencyId,
	EconomyId,
	History,
	InflationEpisode,
	LineageLink,
	Monthly,
	PricePlace,
	SeriesAnchor,
	SeriesSegment,
	Source,
	SourceId,
	Tier,
	Year
} from '../../src/lib/domain/types.js';
import {
	EXTRA_PERIODS,
	LEFT_OUT,
	NO_PRICES,
	LINEAGE,
	LINEAGE_SOURCES,
	PRE_ISO,
	VALIDITY_FIXES
} from './lineage.js';
import {
	bisCpi,
	bisCpiMonthly,
	bisFx,
	bisFxMonthly,
	clioFx,
	clioInflation,
	clioPoundFx,
	eurostatEcu,
	eurostatHicp,
	imfCpiMonthly,
	imfFx,
	imfFxMonthly,
	imfWeoCpi,
	SOURCES,
	worldBank,
	type MonthObs,
	type Obs
} from './sources/index.js';
import {
	CALM_INFLATION,
	doubtCpi,
	downgrade,
	exchangeControl,
	parallelPremium,
	PREMIUM_ALONE,
	PREMIUM_THRESHOLD,
	CLIO_POUND,
	MARKET_POUND,
	FX_COLLAPSES,
	CLIO_UNITS,
	DEC_NOT_RECENT,
	DEC_RECENT,
	DEC_YEARS,
	CPI_MONTH_FIXES,
	FX_EXCLUDE,
	FX_MONTH_FIXES,
	WEO_TAIL,
	FX_PEGS,
	FX_BASIS,
	HIGH_INFLATION_NOTE,
	repairCpi,
	CLIO_PRICE_RUNS,
	splitCpi,
	UNEXPLAINED_NOTE,
	UNIT_RESTATEMENTS,
	unexplainedMoves
} from './curation.js';
import {
	episodesOf,
	highYears,
	mean,
	monthsOf,
	peakOf,
	rateJumps,
	rateMonth,
	scalePrices,
	dailySeries,
	toMonthlySeries,
	unitFactor,
	type MonthlyPrices,
	type MonthPoint,
	type Months
} from './monthly.js';
import { citeText } from './cite.js';
import { FED_WEAKER, fed1943Fx, fed1943Gaps, fedFx } from './sources/fed-bms.js';
import { ISTAT_FILL, ISTAT_FOI, ISTAT_NOTE } from './sources/istat.js';
import {
	MCCUSKER_FROM,
	MCCUSKER_JOIN,
	mccuskerAt,
	mccuskerNote,
	mccuskerTier
} from './sources/mccusker-prices.js';
import { CC_CPI, CC_JOIN, CC_NOTE } from './sources/china-compendium.js';
import { hanyangRice, riceNote } from './sources/price-of-rice.js';
import { ISTANBUL_JOIN, istanbulNote, istanbulPrices } from './sources/pamuk-istanbul.js';
import {
	SCOTLAND_AT_UNION,
	SCOTS_EARLY_JOIN,
	SCOTS_UNION_JOIN,
	BRITAIN_FOR_SCOTLAND,
	scotsNote,
	scotsPrices,
	SCOTS_PRICES
} from './sources/scots-prices.js';
import { DGBAS_CPI, DGBAS_URBAN_NOTE, DGBAS_URBAN_TO } from './sources/dgbas.js';
import { TAIWAN_DEFLATOR, pwtFx, pwtTaiwanFx, pwtTier } from './sources/pwt.js';
import { TAIPEI_PRICES } from './sources/taiwan-prices.js';
import { ISK_PER_POUND, LON_CROSS, lonFx } from './sources/lon-fx.js';
import { youngFx } from './sources/young.js';
import { HONG_KONG_FX, SILVER_FX } from './sources/us-mint.js';
import {
	englishBarley,
	ENGLISH_PRICES_C_FROM,
	englishPrices,
	JAPAN_RICE_FROM,
	KYOTO_FROM,
	japanPrices,
	PARIS_BEEF_BREAK,
	PARIS_C_GROUPS,
	PARIS_FRANCS_FROM,
	PARIS_GROUP_COUNT,
	PARIS_LIVRES_TO,
	parisPrices,
	vellonMaravedi,
	guilderSilver,
	poundSilver
} from './sources/allen-unger.js';
import { ONS_FROM, onsCpi } from './sources/ons.js';
import {
	ancientSeries,
	barleyRatios,
	NEW_FRANCE,
	SAINT_DOMINGUE,
	scotsPerSterling,
	wageRatios,
	wheatRatios
} from './sources/ancient.js';
import { bullionRatios } from './sources/bullion.js';
import { LONDON_BREAD } from './sources/london-bread.js';
import { DOJIMA_RICE } from './sources/crop-units.js';
import { SUZHOU_RICE } from './sources/suzhou-rice.js';
import { NORTH_KOREA_RICE } from './sources/north-korea-rice.js';
import { YONGAM_RICE } from './sources/yongam-rice.js';
import { ARGENTINA_FX } from './sources/williams.js';
import { CONFEDERATE_FX, CSA_PRICES } from './sources/schwab.js';
import {
	PH_OCC,
	PH_OCC_FX,
	PH_OCC_PRICES,
	PH_PESO_PRICES
} from './sources/philippines-occupation.js';
import { MY_OCC, MY_OCC_FX, MY_OCC_PRICES } from './sources/malaya-occupation.js';
import { MM_OCC, MM_OCC_FX, MM_OCC_PRICES } from './sources/burma-occupation.js';
import { HK_OCC_FX } from './sources/hongkong-occupation.js';
import { SIBERIA_FX } from './sources/siberia.js';
import { CIVIL_WAR_FX } from './sources/civil-war-roubles.js';
import { ID_OCC, ID_OCC_FX, ID_OCC_PRICES } from './sources/java-occupation.js';
import { US_CON_PRICES } from './sources/continental-prices.js';
import { US_CON } from './sources/phillips.js';
import { KP_PRICES } from './sources/north-korea-prices.js';
import { DANZIG_FX } from './sources/danzig.js';
import {
	CN_CC,
	CN_CC_PRICES,
	CN_MC,
	CN_MC_PRICES,
	CN_NC,
	CN_NC_PRICES
} from './sources/china-occupation.js';
import { SEEMHN_FX } from './sources/seemhn.js';
import { germanYearbookFx } from './sources/german-yearbooks.js';
import { reinhartFx } from './sources/reinhart-fx.js';
import { unAmaFx } from './sources/un-ama.js';
import { bcbFx } from './sources/bcb-fx.js';
import { FRANKFURTER_YEARS } from './sources/frankfurter-years.js';
import { spainWeightedFx } from './sources/spain.js';
import { israelFormalFx } from './sources/israel.js';
import { polandOfficialFx } from './sources/poland.js';
import { BERLIN_DOLLAR, BERLIN_DOLLAR_GOLD_1914 } from './sources/germany.js';
import { DAILY_RATES } from './sources/daily.js';
import { CN_RETAIL, CN_RETAIL_NOTE } from './sources/china-inflation.js';
import { checkPriceYears, suspectPriceYears } from './price-check.js';
import {
	CLIO_REPLACED,
	CPI_RATES,
	CPI_TAILS,
	ZW_MONTHS,
	type ClioReplaced
} from './sources/stale-cpi.js';
import { isMarketRate } from './market-basis.js';
import { MARKET_YEARS } from './sources/market-years.js';
import { withBasketLevel } from './sources/cendas-basket.js';
import { HYPERINFLATIONS, zwParallelYears } from './sources/hyperinflations.js';
import { VE_PARALLEL_FX } from './sources/venezuela-parallel.js';
import { INFLATION_FX, PL_OF_1924, PL_YEAR_NOTE } from './sources/older-inflations.js';
import { RU_PRICES, RU_PRICES_1885, SOVIET_FX } from './sources/soviet.js';
import { CH_PRICES_BEFORE_1914 } from './sources/swiss-prices.js';
import { CASTILE_TO, castilePrices } from './sources/castile-prices.js';
import { ES_PRICES } from './sources/spain-prices.js';
import { NL_BEFORE_NOTE, NL_BRIDGE, NL_JOIN, NL_PRICES } from './sources/dutch-prices.js';
import { VALENCIA, VALENCIA_PRICES } from './sources/valencia-prices.js';
import {
	VENICE,
	VENICE_DUCATS,
	VENICE_DUCAT_PRICES,
	VENICE_PRICES
} from './sources/venice-prices.js';
import {
	CO_PAPER,
	CO_PAPER_PRICES,
	CUBA_PRICES,
	CUBA_PRICES_BEFORE_1898
} from './sources/second-pass-prices.js';
import { CO_1905_NOTE, CO_COIN_PRICES, CO_COIN_TO } from './sources/colombia-coin.js';
import { CLIO_MOVED, GB_LONDON, IE_DROPPED, movedYears, redated } from './sources/clio-redated.js';
import { redatedTurkey, TR_MOVED, TR_NOTE } from './sources/turkey-prices.js';
import { yugoslavFx } from './sources/yugoslavia.js';
import { MIDCENTURY_FX } from './sources/midcentury-fx.js';
import { URUGUAY_FX } from './sources/uruguay-fx.js';
import { GAP_YEARS_CROSS, GAP_YEARS_FX } from './sources/gap-years-fx.js';
import { R014_CROSS } from './sources/gap-years-r014.js';
import { R024_CROSS, R024_FX } from './sources/gap-years-r024.js';
import {
	BERMUDA_1946,
	BERMUDA_1947,
	BERMUDA_NO_INDEX,
	BERMUDA_WARTIME,
	MONACO_GDP,
	MONACO_INDICES,
	MONACO_WAGES,
	R174_CROSS,
	R174_FROM_PRICES,
	R174_TIED_TO_PRICES,
	R174_LINKS,
	R174_OWN,
	R174_YEN_PAR,
	R174_NOTES,
	R174_REPLACE,
	R174_LATE
} from './sources/gap-years-r174.js';
import { HAITI_FX } from './sources/haiti-fx.js';
import { MD_SN, TRANSNISTRIA_FX, TRANSNISTRIA_PRICES } from './sources/transnistria.js';
import { SO_SL, SOMALILAND_FX, SOMALILAND_PRICES } from './sources/somaliland.js';
import { GERMANY_IN_SILVER } from './sources/corrected-prices.js';
import {
	CPI_BREAKS,
	CPI_JOINS,
	EXPAT,
	YEARBOOK_CPI,
	type YearbookCpi
} from './sources/un-yearbooks.js';
import { AUSTRIA_HIGH_YEAR } from './sources/oenb-cpi.js';
import { capePrices } from './sources/cape-prices.js';
import { china1912 } from './sources/city-prices.js';
import { polandOccupied } from './sources/krakow-prices.js';
import { bulgaria1948, greeceBefore1914 } from './sources/second-pass-prices.js';
import { imfPars } from './sources/imf-par.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = resolve(root, 'static/data/core/history.json');
const OUT_MONTHLY = resolve(root, 'static/data/core/monthly.json');

const catalog = JSON.parse(
	readFileSync(resolve(root, 'static/data/core/catalog.json'), 'utf8')
) as Catalog;
const byId = new Map(catalog.currencies.map((c) => [c.id, c]));
const successors = new Map<CurrencyId, LineageLink[]>();
for (const l of LINEAGE) successors.set(l.from, [...(successors.get(l.from) ?? []), l]);

const linkYear = (l: LineageLink) => yearOf(l.date);
const EURO_AREA = new Set(['XC', 'XM', 'EA', 'EU']);
const within = (r: [number, number] | undefined, year: number) =>
	!!r && year >= r[0] && year <= r[1];
/** Whether the databases' exchange rates for `area` in `year` can't be used. */
const leftOut = (area: string, year: number) => within(LEFT_OUT[area], year);
/** The same for prices. */
const noPrices = (area: string, year: number) => within(NO_PRICES[area], year);

/** Round to 6 significant digits to keep the file small. */
const sig = (v: number) => Number(v.toPrecision(6));

// ── Adjustment notes (shown in the explanation, F5) ──────────────────────────

const SHORT: Record<string, string> = {
	'wb-fx': 'The World Bank',
	'bis-fx': 'The BIS',
	'imf-fx': 'The IMF',
	'clio-fx': 'Clio Infra',
	'clio-gbp': 'Clio Infra',
	'cbl-2009': 'the Central Bank of Lesotho',
	'cbn-2002': 'the Central Bank of Nigeria',
	'wb-rou-1991': 'the World Bank’s 1991 report',
	'imf-cpi': 'the IMF (monthly index)',
	'fed-bms-1941-1970': 'The Federal Reserve',
	'bde-weighted-fx': 'Martínez-Ruiz and Nogues-Marco (Banco de España)',
	'michaely-fx': 'Michaely (Falk Institute)',
	'fed-bms-1914-1941': 'The Federal Reserve',
	'pwt-xr': 'the Penn World Table',
	'lin-2013': 'Lin (2013)',
	'norges-bank-fx': 'Norges Bank',
	'norges-bank-cpi': 'Norges Bank',
	'skig-1947': 'the Bank of Chosun (1947)',
	'bancaditalia-1945': 'the Bank of Italy (1946)',
	'batson-1974': 'Batson (1974)',
	'skrabo-2010': 'Škrabo (2010)',
	'cribb-1981': 'Cribb (1981)',
	'mk-nbrm-1993': 'Macedonia’s central bank',
	'ch-stj-1918-20': 'the Swiss statistical yearbook',
	'karnups-lv': 'Karnups',
	'haiti-letters-1868': 'letters from Port-au-Prince',
	'eesti-majandus-1921': 'Eesti Majandus (1921)',
	'ee-statistika-1922': 'Estonia’s statistical office (1922)',
	'ee-statistika-1928': 'Estonia’s statistical office (1928)',
	'hagstofa-1984': 'Statistics Iceland (1984)',
	'hagstofa-sog18006': 'Statistics Iceland’s historical series',
	'lon-course-1946': 'the League of Nations (1946)',
	'bcb-historia-monetaria': 'the Central Bank of Bolivia',
	'frb-1919-21': 'the Federal Reserve Bulletin',
	'edvinsson-2010-ch5': 'Edvinsson (Sveriges Riksbank)',
	'lobell-2010-ch6': 'Lobell (Sveriges Riksbank)',
	'abildgren-2017': 'Abildgren',
	'prb-fx': 'the Transnistrian Republican Bank',
	'sl-early-fx': 'reports of the time',
	'sl-figures-fx': 'Somaliland’s planning ministry',
	'so-fews-fx': 'FSNAU and FEWS NET',
	'sl-fews-fx': 'FSNAU and FEWS NET',
	'sl-wfp-fx': 'the World Food Programme',
	'sl-door-fx': 'the DOOR Center (2026)',
	'wb-transnistria-1998': 'the World Bank (1998)',
	'simon-1810': 'Simon (1810)',
	'mccullough-1983': 'McCullough (1983)',
	'cia-north-korea-1957': 'the CIA',
	'siam-press-rates': 'reports of the time',
	'fo406-jedda': 'the British Legation in Jedda',
	'mej-1947-riyal': 'the Middle East Journal (1947)',
	'us-legation-jidda': 'the American Legation in Jidda',
	'young-1953-riyal': 'Young (1953)',
	'spalding-1924': 'Spalding (1924)',
	'bertsch-1996': 'Bertsch (1996)',
	'sakharet-1957': 'Sakharet (1957)',
	'tarling-1987': 'Tarling (1987)',
	'ziemke-1975': 'the US Army’s history (1975)',
	'imes-2018-e-17': 'a Bank of Japan study (2018)',
	'time-1945-franc': 'Time (1945)',
	'southard-1946': 'Southard (1946)',
	'bis-ar-notes-1944': 'the Bank for International Settlements (1944)',
	'gatt-w7-16': 'the General Agreement on Tariffs and Trade (1952)',
	'us-mint-gold-1933': 'the US Mint (1935)',
	'km-nickel-coin': 'the National Institute of Korean History',
	'bis-ar-1943': 'the Bank for International Settlements (1943)',
	'jeon-2019': 'Kim and Park (2007)',
	'wu-1992': 'Wu (1992)',
	'nch-retrospect-1868': 'the North-China Herald (1873)',
	'kemmerer-pr-silver': 'Kemmerer (1916)',
	'oenb-ws13-2007': 'Stojanović (2008)',
	'cia-factbook-1991': 'the CIA World Factbook (1991)',
	'cia-factbook-1995': 'the CIA World Factbook',
	'imf-kabul-bazaar': 'the IMF',
	'maletta-2002': 'Maletta (2002)',
	'cbl-ar-2025': 'the Central Bank of Liberia',
	'cbn-afem': 'the Central Bank of Nigeria',
	'us-treasury-rates': 'the US Treasury',
	'banguat-tc': 'the Bank of Guatemala',
	'martner-1962': 'Martner (1962)',
	'irwin-korea-2025': 'Irwin (2025)',
	'bsi-dinar-history': 'the Bank of Slovenia',
	'gosbank-usd': 'the State Bank of the USSR',
	'frus-china-1944': 'US diplomatic papers',
	'syb-1896': 'The Statesman’s Year-Book (1896)',
	'fo-persia-1896': 'British consular reports (1896)',
	'near-east-weekly': 'The Near East (1919–20)',
	'pamuk-2005': 'Pamuk (2005)',
	'bnb-1952': 'the National Bank of Belgium',
	'us-mint-haiti': 'the US Mint',
	'dalton-1855': 'Dalton (1855)',
	'demerary-gazette': 'the Demerary Royal Gazette',
	nouvelliste: 'Le Nouvelliste',
	'nc-colonial-records': 'the colonial records of North Carolina',
	'nj-gazette-1781': 'the New Jersey Gazette',
	'behrens-1923': 'Behrens (1923)',
	'hening-4': 'Hening’s laws of Virginia',
	'cartago-protocolos': 'the notaries of Cartago',
	'quiroz-2014': 'Quiroz (2014)',
	'covarrubias-2000': 'Covarrubias (2000)',
	'ruiz-abreu-1994': 'Ruiz Abreu (1994)',
	'mino-2013': 'Miño Grijalva (2013)',
	'zepeda-2024': 'a Honduran decree of 1866',
	'board-of-trade-journal': 'the Board of Trade’s journal',
	'nelson-letters': 'William Nelson’s letters',
	'csp-bahamas': 'the Calendar of State Papers',
	'davis-1901': 'Davis (1901)',
	'belknap-1813': 'Belknap (1813)',
	'potter-rider-1880': 'Potter and Rider (1880)',
	'bronson-1865': 'Bronson (1865)',
	'deleage-1887': 'Deléage (1887)',
	'marcelin-1892': 'Marcelin (1892)',
	'us-consuls-haiti': 'the US consuls in Haiti',
	'us-state-haiti-1914': 'the US minister in Haiti',
	'us-senate-haiti-1922': 'the US Senate’s inquiry',
	'un-syb-1955-fx': 'the UN Statistical Yearbook 1955',
	'zunino-2009': 'Zunino (2009)',
	'pitt-1981': 'Pitt (1981)',
	'wb-as143a': 'the World Bank’s 1968 report',
	'dgbas-cpi': 'Taiwan’s statistics office',
	'istat-foi': 'Istat',
	'abs-retail-prices': 'the Australian Bureau of Statistics',
	'butlin-1986': 'Butlin, Ginswick and Statham',
	'nbs-compendium': 'the China Compendium of Statistics',
	'cheung-2008': 'Cheung',
	'gibson-smout-1995': 'Gibson and Smout',
	'pamuk-istanbul': 'Pamuk',
	'gi-irp': 'Gibraltar’s statistics office',
	'un-ama': 'The UN',
	'bcb-fx': 'Brazil’s central bank',
	'reinhart-parallel': 'Reinhart and Rogoff',
	'stjb-1955': 'West Germany’s yearbook',
	'stjb-1967': 'West Germany’s yearbook',
	'stjb-ddr-1957': 'East Germany’s yearbook',
	'stjb-ddr-1970': 'East Germany’s yearbook',
	'young-1925': 'Young (1925)',
	'lon-fx-1929': 'The League of Nations',
	'lon-fx-1938-39': 'The League of Nations',
	'lon-fx-1941-42': 'The League of Nations',
	'lon-fx-1942-44': 'The League of Nations',
	'us-mint-1912': 'The US Mint',
	'us-mint-1921': 'The US Mint',
	'williams-1920': 'Williams (1920)',
	'schwab-1901': 'Schwab (1901)',
	'burdekin-weidenmier-2002': 'Lerner (1955)',
	'hsus-2006': 'Lerner (1955)',
	seemhn: 'the south-east European central banks’ data volume',
	'oenb-cpi': 'the Austrian central bank',
	'diaz-wagner-cpi': 'Díaz and Wagner',
	'rahlf-2015': 'Metz',
	'pfister-2010': 'Pfister',
	'san-luis-ipc': 'San Luis province',
	'cendas-basket': 'Cendas-FVM',
	'oenb-dinar': 'The Austrian central bank study',
	'wb-yugoslavia-1961': 'The World Bank’s 1961 report',
	'nby-lists': 'The National Bank of Yugoslavia',
	'oecd-yugoslavia': 'the OECD Economic Surveys of Yugoslavia',
	'reichsamt-1925': 'the Statistisches Reichsamt',
	'destatis-1972': 'the Federal Statistical Office',
	'panic-2023': 'the Yugoslav statistical office (Panić 2023)',
	'hanke-kwok-2009': 'Hanke and Kwok (2009)',
	'botos-2015': 'Benő Gál’s index (Botos 2015)',
	'nicb-1927': 'Benő Gál’s index (National Industrial Conference Board 1927)',
	'botos-2016': 'Varga’s price index (Botos 2016)',
	'nielsen-2004': 'Nielsen (2004)',
	'imf-cr-05-359': 'The IMF',
	'wb-gnb-1982': 'the World Bank’s report of 1982',
	'guimaraes-1992': 'Guimarães (1992)',
	'wb-gnb-1992': 'The World Bank',
	'cesa-64-2002': 'CEsA',
	'shindo-1954': 'Shindo (1954)',
	'droppers-1898': 'Droppers (1898)',
	'growthlab-2016': 'Harvard’s Growth Lab',
	'xjp-ve': 'xjp.cl',
	'wfp-market-years': 'the World Food Programme',
	'wb-mem-2022': 'The World Bank',
	'ebrd-tr-2018-tkm': 'The EBRD',
	'ebrd-tr-2019-tkm': 'The EBRD',
	'ebrd-tr-2020-tkm': 'The EBRD',
	'ebrd-tr-2021-tkm': 'The EBRD',
	'ebrd-tr-2022-tkm': 'The EBRD',
	'hronikatm-2026-11': 'Chronicles of Turkmenistan',
	'afdb-eri-2025': 'The African Development Bank',
	'wb-mmr-2025-12': 'The World Bank',
	'wb-mmr-2026-12': 'The World Bank',
	'masaoud-almhjobe-2021': 'Masaoud and Almhjobe (2021)',
	'imf-cr-17-73': 'The IMF',
	'imf-cr-22-266': 'The IMF',
	'imf-cr-25-189': 'The IMF',
	'imf-cr-26-150': 'The IMF',
	'kdi-2024-06': 'the Korea Development Institute',
	'kdi-review-2026-01': 'the Korea Development Institute',
	'asiapress-2026': 'AsiaPress',
	'bcc-2026': 'The Central Bank of Cuba',
	'frankfurter-years': 'Frankfurter',
	'bok-2026-32': 'the Bank of Korea',
	'bezanson-1951': 'Bezanson (1951)',
	'cepal-cub-informal': 'ECLAC',
	'luis-2023': 'Luis (2023)',
	'lon-memorandum-1926-pl': 'Poland’s statistical office',
	'shanghai-prices-1958': 'the compilation of Shanghai prices of 1958',
	'danyi-2022': 'Danyi (2022)',
	'marton-2012': 'the Hungarian Statistical Office (Marton 2012)',
	'bundesbank-ppe': 'the Bundesbank',
	'imf-par': 'The IMF par value',
	'eurostat-ecu': 'Eurostat',
	'wb-dec-fx': 'The World Bank',
	'wb-cpi': 'World Bank',
	'wb-deflator': 'World Bank',
	'bis-cpi': 'BIS',
	'ons-cpi': 'the ONS',
	'statssa-cpi': 'Statistics South Africa',
	'cbsl-2025': 'the Central Bank of Sri Lanka',
	'wb-mwi-2020': 'the World Bank’s 2020 report',
	'wb-gha-2019': 'the World Bank’s 2019 report',
	'gus-cpi': 'Statistics Poland',
	'gus-cpi-months': 'Statistics Poland',
	'hanke-gg-2020': 'Hanke, Krus and Gawlik',
	'ins-gn-2015': 'Guinea’s statistics office',
	'cso-lc': 'the Central Statistical Office of Saint Lucia',
	'bceao-prix-2019': 'the BCEAO',
	'un-syb-53': 'the UN Statistical Yearbook, 53rd issue',
	'un-syb-1955': 'the UN Statistical Yearbook 1955',
	'un-syb-1962': 'the UN Statistical Yearbook 1962',
	'un-syb-1970': 'the UN Statistical Yearbook 1970',
	'bsl-2023': 'the Bank of Sierra Leone',
	'bcn-50-anios': 'the Banco Central de Nicaragua',
	'wb-uga-1995': 'Ugandan statistics department',
	'un-state-prices': 'the UN Statistical Yearbook',
	'destatis-ddr': 'the Federal Statistical Office',
	'clio-cpi': 'Clio Infra',
	'reher-ballesteros-1993': 'Reher and Ballesteros',
	'allen-valencia': 'Allen’s workbook for Valencia',
	'buscemi-ridolfi-2026': 'Buscemi and Ridolfi (2026)',
	'santamaria-2000': 'Santamaría García (2000)',
	'meisel-1994': 'Meisel (1994)',
	'allen-unger-prices': 'Allen–Unger',
	'allen-unger-japan': 'Allen–Unger (Mitsui Bunko)',
	'imf-weo': 'the IMF World Economic Outlook',
	'escwa-sa-1989': 'the ESCWA Statistical Abstract 1978–1987',
	'un-syb-1981': 'the UN Statistical Yearbook 1981',
	'un-syb-1985': 'the UN Statistical Yearbook 1985/86',
	'ilo-ylb': 'the ILO Year Book of Labour Statistics',
	'ine-ultramar-1953': 'Portugal’s overseas statistical yearbook for 1953',
	'banrep-revista': 'the Revista del Banco de la República',
	'ibrd-thailand-1950': 'the World Bank’s 1950 report on Thailand',
	'th-syb-1945-55': 'Thailand’s Statistical Yearbook for 1945–1955',
	'un-syb-2008': 'the UN Statistical Yearbook, 52nd issue',
	'un-syb-2011': 'the UN Statistical Yearbook, 56th issue',
	'bm-cpi': 'Bermuda’s Department of Statistics',
	'bm-reports': 'the British government’s reports on Bermuda',
	'imf-areaer-1984': 'the IMF’s 1984 report on exchange restrictions',
	'sh-inflation': 'the Saint Helena Government’s Statistics Office',
	'un-syb-1961': 'the UN Statistical Yearbook 1961',
	'un-syb-1964': 'the UN Statistical Yearbook 1964',
	'un-syb-1968': 'the UN Statistical Yearbook 1968',
	'un-syb-1974': 'the UN Statistical Yearbook 1974',
	'un-syb-1979': 'the UN Statistical Yearbook 1979/80',
	'un-syb-1948': 'the UN Statistical Yearbook 1948',
	'un-city-prices': 'the UN Statistical Yearbook',
	'statbel-1980': 'Belgium’s statistics office',
	'un-wes-romania': 'UN surveys and yearbooks, and Romanian pay',
	'nsi-bg-1956': 'Bulgaria’s statistical yearbook for 1956',
	'ires-leuven-1952': 'the Leuven Institute for Economic Research',
	'bcs-manila-1954': 'the Philippine Bureau of the Census and Statistics',
	'destatis-ydr-1970': 'the Federal Statistical Office’s report on Southern Yemen (1970)',
	'wb-ydr-1976': 'the World Bank’s report of 1976',
	'wb-ydr-agriculture': 'the World Bank’s memorandum on farming in South Yemen',
	'escwa-sa-1987': 'the ESCWA Statistical Abstract (1987)',
	'wb-yemen-1992': 'the World Bank’s report of 1992',
	'wb-yar-1978': 'the World Bank’s report of 1978',
	'wb-yar-1989': 'the World Bank’s report of 1989',
	'faostat-cp': 'FAOSTAT',
	'sy-psc-2026': 'Syria’s statistics commission',
	'wb-mpo-er': 'the World Bank’s Macro Poverty Outlook',
	'gbos-cpi-2025': 'the Gambia Bureau of Statistics',
	'snbs-cpi-2025': 'Somalia’s National Bureau of Statistics',
	'reach-jmmi-ssd': 'REACH',
	'onei-hogares-2024': 'Cuba’s statistics office',
	'onei-series-1996': 'Cuba’s statistics office',
	'onei-hogares-2008': 'Cuba’s statistics office',
	'mods-cpi-2026': 'South Korea’s statistics ministry',
	'surs-cpi-2026': 'Slovenia’s statistics office',
	'ubos-cpi-2026': 'the Uganda Bureau of Statistics',
	'statbel-cpi-2026': 'Belgium’s statistics office',
	'knbs-cpi-2026': 'the Kenya National Bureau of Statistics',
	'inei-cpi-2026': 'Peru’s statistics office',
	'zamstats-cpi-2026': 'the Zambia Statistics Agency',
	'onei-ipc-2025': 'Cuba’s statistics office',
	'china-handbook-1950': 'the China Handbook 1950',
	'lon-syb-1931-32': 'the League of Nations Statistical Year-Book 1931/32',
	'lon-syb-1934-35': 'the League of Nations Statistical Year-Book 1934/35',
	'lon-syb-1938-39': 'the League of Nations Statistical Year-Book 1938/39',
	'lon-syb-1942-44': 'the League of Nations Statistical Year-Book 1942/44',
	'asi-cost-of-living': 'the Annuaire statistique de l’Indochine',
	'schuyler-1876': 'Schuyler, Turkistan (1876)',
	'imf-cr-96-44': 'the IMF Djibouti Statistical Annex (1996)',
	'imf-cr-96-104': 'the IMF report on Bosnia (1996)',
	'wb-arm-1996': 'Armenia’s statistics office',
	'wb-kgz-1995': 'Kyrgyzstan’s State Statistical Agency',
	'wb-khm-1999': 'the National Bank of Cambodia',
	'wb-mng-1997': 'Mongolia’s State Statistical Office',
	'wb-moz-1990': 'the Government of Mozambique',
	'eurostat-hicp': 'Eurostat',
	'ea-synthetic': 'the synthetic index'
};
const code = (id: CurrencyId) => id.replace(/^X-/, '');
const sevenDigits = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 7 });
const num = (v: number) => sevenDigits.format(v);

function unitNote(source: string, unit: CurrencyId, now: CurrencyId, f: number) {
	return `${SHORT[source] ?? source} reports this year in ${code(unit)}; converted to ${code(now)}, the currency in use then, at the lineage ratio 1 ${code(unit)} = ${num(f)} ${code(now)}.`;
}

// ── Which currency was in use where ──────────────────────────────────────────

/**
 * Per-territory currency periods. The catalog's validity is global (EUR from 1999 anywhere),
 * but Cyprus only adopted it in 2008, so this reads CLDR's per-territory dates directly.
 */
interface Period {
	id: CurrencyId;
	from: number;
	to: number;
}
const periods = new Map<string, Period[]>();
{
	const require = createRequire(import.meta.url);
	const region = require('cldr-core/supplemental/currencyData.json').supplemental.currencyData
		.region as Record<string, Record<string, { _from?: string; _to?: string; _tender?: string }>[]>;
	for (const [area, entries] of Object.entries(region)) {
		const list: Period[] = [];
		for (const e of entries)
			for (const [id, info] of Object.entries(e)) {
				if (info._tender === 'false' || !byId.has(id)) continue;
				list.push({
					id,
					from: info._from ? yearOf(info._from) : -Infinity,
					to: info._to ? yearOf(info._to) : Infinity
				});
			}
		periods.set(area, list);
	}
	for (const p of EXTRA_PERIODS)
		periods.set(p.area, [
			...(periods.get(p.area) ?? []),
			{ id: p.id, from: p.from, to: p.to ?? Infinity }
		]);
	// The catalog's validity fixes override CLDR's territory dates (MYR from 1967, not 1963). One that
	// starts a currency earlier stops at the end of what the territory used before: the CFA franc
	// dates from 1945, but Guinea-Bissau had its own currency until 1997.
	for (const list of periods.values())
		for (const p of list) {
			const v = VALIDITY_FIXES[p.id];
			if (v?.validFrom !== undefined)
				p.from = Math.max(
					v.validFrom,
					...list.filter((x) => x.id !== p.id && x.from < p.from && x.to <= p.from).map((x) => x.to)
				);
			if (v?.validTo !== undefined) p.to = v.validTo;
		}
	// Money of a part of today's country, beside the country's own: Newfoundland's dollar, the Azores'
	// real, Hyderabad's rupee (India), Zanzibar's ryal and rupee (Tanzania) and Vietnam's strings of
	// cash, beside the piastre; the other colonies of British North America, Texas, and New South Wales.
	const local = new Set([
		'X-HUT', // Hungary's tax pengő, beside the pengő
		'X-NFD',
		'X-NFP',
		'X-BCD',
		'X-BZC',
		'X-PEL', // Peru's gold pound, beside the sol
		'X-PEB', // and its paper sol
		'X-COB', // Colombia's paper peso, beside the coin
		'X-PEI', // and the inca of 1880–82
		'X-CRM', // Costa Rica's cacao, beside silver
		'X-MAF', // Morocco's copper, beside silver
		'X-MXQ',
		'X-MXH',
		'X-BOC',
		'X-PYH',
		'X-CLT',
		'X-COT',
		'X-BBS',
		'X-AGS',
		'X-USB',
		'X-ECQ',
		'X-COQ',
		'X-MAI',
		'X-USK',
		'X-USL',
		'X-USY',
		'X-VER',
		'X-BRA',
		'X-BRP',
		'X-USH',
		'X-USS',
		'X-USM',
		'X-USF',
		'X-BRK',
		'X-PTI',
		'X-INO',
		'X-INB', // Kutch and Travancore, beside India's rupee (R-024)
		'X-INL',
		'X-INS', // Baroda and Kashmir, the same (R-024)
		'X-INJ',
		'X-YUL', // the zone round Trieste that Yugoslavia held
		'X-XRP', // Ragusa, before Croatia's figures
		'X-ITA', // Parma and Modena, before Italy
		'X-ITC',
		'X-ITJ', // the city of Fiume
		'X-YUK', // the former Austrian lands, beside Serbia's dinar
		'X-CDK', // Katanga, beside the Congo
		'X-CHR', // Geneva, beside the other cantons' money
		'X-ARF', // the peso fuerte, beside Buenos Aires's paper
		'X-NGB', // Biafra, beside Nigeria's pound (R-097)
		'X-MDK', // Transnistria, beside Moldova's leu (R-162)
		'X-MDR',
		'X-SOH', // Somaliland, beside the Somali shilling (R-165)
		'X-LYM', // Tripolitania, without the rest of Libya (R-155)
		'X-CNC', // China's customs unit, beside its yuan (R-171)
		'X-CNE', // the north-east's yuan, the same
		'X-JPB', // Okinawa, beside Japan's yen
		'X-MUL', // the Isles of France and Bourbon
		'X-XTU', // Tuva, beside the Soviet rouble
		'X-IDK', // the Riau Islands, beside Indonesia's rupiah
		'X-AZR', // before the Soviet rouble, with no prices
		'X-AMR',
		'X-AMS',
		'X-IDB', // West New Guinea, the same
		'X-VNT', // beside the piastre, in the areas the Việt Minh held
		'X-TZS',
		'X-TZZ',
		'X-VNQ',
		'X-NSC',
		'X-NSD',
		'X-PEC',
		'X-AUC',
		'X-CAL',
		'X-TXD'
	]);
	for (const c of PRE_ISO)
		for (const area of local.has(c.id) ? [] : c.issuers)
			periods.set(area, [
				...(periods.get(area) ?? []),
				{ id: c.id, from: c.validFrom ?? -Infinity, to: c.validTo ?? Infinity }
			]);
}

/** Foreign money legal beside a territory's own since long ago, and so listed as its newest. */
const SIDE_MONEY: Record<string, CurrencyId> = { HT: 'USD' };

/** The currency a territory used in `year`: the newest one in use then (DE 2000 → EUR). */
function currencyOf(area: string, year: number): Currency | undefined {
	let best: Period | undefined;
	for (const p of periods.get(area) ?? []) {
		if (p.from > year || year > p.to) continue;
		const kind = byId.get(p.id)?.kind;
		// Never a territory's own money: units of account, what a company or a society issued, and a camp's.
		if (kind === 'account' || kind === 'private' || kind === 'camp' || SIDE_MONEY[area] === p.id)
			continue;
		if (!best || p.from > best.from) best = p;
	}
	return best && byId.get(best.id);
}

/**
 * The factors from a currency to each later unit of its own chain of redenominations: old units
 * per unit of each successor in turn, the links' ratios multiplied along the chain. The chain
 * stops at a currency still in use, whose links only mark where others began (AUD → PGK), and at
 * one already passed, since a country may come back to a currency (Mali to the CFA franc).
 */
function chainFactors(id: CurrencyId): number[] {
	const out: number[] = [];
	const seen = new Set<CurrencyId>([id]);
	for (let cur = id, F = 1; ;) {
		if (byId.get(cur)?.validTo === undefined) break;
		const links = successors.get(cur) ?? [];
		const l = links.length > 1 ? (links.find((x) => x.primarySuccessor) ?? links[0]) : links[0];
		if (!l || seen.has(l.to)) break;
		seen.add(l.to);
		F *= l.ratio;
		out.push(F);
		cur = l.to;
	}
	return out;
}

/**
 * Units of `from` per unit of `to`, if `to` is reachable by following successors. Links that convert
 * are tried first. An informational one is followed only when there is no other way, as for a source
 * that gives Cambodia's old riel under the new one's code; otherwise a guilder would reach the euro
 * by way of the Belgian franc.
 */
function factorTo(from: CurrencyId, to: CurrencyId): number | undefined {
	if (from === to) return 1;
	for (const informational of [false, true]) {
		const stack: [CurrencyId, number][] = [[from, 1]];
		const seen = new Set<CurrencyId>();
		while (stack.length) {
			const [id, f] = stack.pop()!;
			if (id === to) return f;
			if (seen.has(id)) continue;
			seen.add(id);
			for (const l of successors.get(id) ?? []) {
				if (informational || !l.informational) stack.push([l.to, f * l.ratio]);
			}
		}
	}
	return undefined;
}

const nationalOf = (area: string) => (l: LineageLink) => {
	const to = byId.get(l.to);
	return !!to && to.kind === 'national' && to.economy === area;
};

// ── FX ────────────────────────────────────────────────────────────────────────

interface Candidate {
	value: number;
	source: string;
	tier: Tier;
	priority: number;
	area: string;
	note?: string;
}

const fxCandidates = new Map<CurrencyId, Map<number, Candidate[]>>();
const skipped = new Map<string, number>();
const skip = (why: string) => skipped.set(why, (skipped.get(why) ?? 0) + 1);

function addFx(id: CurrencyId, year: number, c: Candidate) {
	if (!Number.isFinite(c.value) || c.value <= 0) return skip('non-positive');
	const years = fxCandidates.get(id) ?? new Map<number, Candidate[]>();
	years.set(year, [...(years.get(year) ?? []), c]);
	fxCandidates.set(id, years);
}

/** Euro-area aggregates: EUR from 1999, the ECU before, the EUA before that. */
function euroAreaCurrency(year: number): CurrencyId | undefined {
	if (year >= 1999) return 'EUR';
	if (year >= 1979) return 'XEU';
	if (year >= 1975) return 'X-EUA';
	return undefined;
}

/** Does a source restate earlier years across this changeover (by default)? */
type Rebases = (area: string, l: LineageLink, o?: Obs) => boolean;

interface Transition {
	year: number;
	link: LineageLink;
	rebased: boolean;
}

/** Gaps filled because the rate was the same before and after: how long, when, and how close. */
const STEADY_GAP = 4;
const STEADY_YEARS = [1935, 1971] as const;
const STEADY_MOVE = 1.02;
/** Economies whose prices are the World Bank's GDP deflator, as no database here has a consumer index. Cuba's from 1997 are in CPI_TAILS. */
const DEFLATOR_ONLY = new Set<EconomyId>(['CU']);
/** Those with the deflator only for the years before their own index starts, chained to it. */
const DEFLATOR_BEFORE = new Set<EconomyId>(['BM']);
/**
 * Monaco publishes no consumer index. Its statistics office lists France's among the French indices used
 * in the Principality, and takes inflation out of its GDP with France's price index (R-174).
 */
const MONACO_FROM = 1960;
const MONACO_NOTE = `France’s consumer prices, standing in for Monaco’s. No index of Monaco’s own was found: its statistics office lists France’s among the French indices used in the Principality, and takes inflation out of its GDP with French prices. ${[MONACO_INDICES, MONACO_GDP].map(citeText).join(' ')}`;
/** The years before Monaco's own GDP, which is the evidence above: its franc was France's, and its lowest wages too. */
const MONACO_EARLY = 1970;
const MONACO_EARLY_NOTE = `France’s consumer prices, standing in for Monaco’s. No index of Monaco’s own was found. Its franc was worth France’s, and its minimum wages could not be below those of the French region next to it. ${citeText(MONACO_WAGES)}`;
const BERMUDA_AMERICAN_NOTE = `American consumer prices, standing in for Bermuda’s: no index was kept from 1948 to 1960, and most of its imports were American. In 1962–67 the two rose within 0.7 points of each other each year. ${citeText(BERMUDA_NO_INDEX)}`;
const BERMUDA_WARTIME_NOTE = `Bermuda’s wartime cost-of-living index: 100 in June 1939, then 158.39, 187.06 and 197.1 in the Decembers of 1945–47. 1946 and 1947 are averages of two Decembers (derived). It is joined to the index of 1961 by American prices. ${[BERMUDA_1946, BERMUDA_1947].map(citeText).join(' ')}`;
/** Not where the gap is Japan’s occupation, which brought its own money. */
const OCCUPIED = new Set(['HKD', 'PHP', 'X-ICP', 'X-MYD', 'X-MMR', 'X-NIG']);
const steady: string[] = [];

const detections: string[] = [];

/**
 * Work out, per source and country, which unit each year is reported in. Starts from the
 * source's documented convention, then checks every redenomination with a ratio of 10 or more
 * against the data: a series that runs on smoothly was restated; one that drops by roughly the
 * ratio is in contemporary units.
 */
function planUnits(
	source: string,
	area: string,
	raw: Map<number, number>,
	rebases: Rebases,
	sample: Obs | undefined,
	detect: boolean
) {
	const years = [...raw.keys()].sort((a, b) => a - b);
	const transitions: Transition[] = [];
	let prev = currencyOf(area, years[0]!);
	for (let y = years[0]! + 1; y <= 2030; y++) {
		const cur = currencyOf(area, y);
		if (cur && prev && cur.id !== prev.id) {
			const link = (successors.get(prev.id) ?? []).find((l) => l.to === cur.id);
			if (link) {
				let rebased = rebases(area, link, sample);
				const near = (from: number, step: number) => {
					for (let k = 0; k < 6; k++) {
						const v = raw.get(from + k * step);
						if (v) return v;
					}
				};
				const before = near(y - 1, -1);
				const after = near(y + 1, 1);
				const big = Math.abs(Math.log(link.ratio)) >= Math.log(10);
				if (detect && big && before && after) {
					const jump = Math.log(after / before);
					const detected = Math.abs(jump) < Math.abs(jump + Math.log(link.ratio));
					if (detected !== rebased)
						detections.push(
							`${source} ${area} ${link.from}→${link.to} ${y}: ${detected ? 'restated' : 'contemporary'} (rule said ${rebased ? 'restated' : 'contemporary'})`
						);
					rebased = detected;
				}
				transitions.push({ year: y, link, rebased });
			}
		}
		if (cur) prev = cur;
	}
	/** Reporting unit for `year`: walk forward through every later changeover the source restated. */
	return (year: number, now: Currency): CurrencyId => {
		let id = now.id;
		for (const t of transitions) {
			if (t.year <= year || t.link.from !== id) continue;
			if (!t.rebased) break;
			id = t.link.to;
		}
		return id;
	};
}

/**
 * The unit a source actually reports in, where its label or usual convention is wrong. Found
 * by cross-checking sources (they differed by an exact lineage factor). Keyed by source, area.
 */
const UNIT_FIXES: Record<string, Record<string, CurrencyId>> = {
	// BIS labels Sierra Leone's series SLL, but the values match SLE (as WB's do).
	// Its label SYP is the pound of before 2026, which had the same code.
	'bis-fx': { SL: 'SLE', SY: 'X-SYL' },
	// WB's Turkmenistan series (1996–2001) is in TMM, not restated into TMT like most.
	// Its Venezuelan series stops in 2017, still in VEF.
	'wb-fx': { TM: 'TMM', VE: 'VEF' },
	// WB's conversion factors for Syria are in the pound of 2026 since its file of December 2026.
	'wb-dec-fx': { SY: 'SYP' }
};

/**
 * Whole-area unit conventions shared by every source (they all derive from IMF IFS), found by
 * comparing them with the known pegs. `scale` is how many units of `unit` one reported unit is.
 */
const AREA_UNITS: {
	area: string;
	from?: number;
	until: number;
	unit: CurrencyId;
	/** A number, or the source's figure for `year` should equal `value` (a cited peg). */
	scale: number | { year: number; value: number };
	note: string;
}[] = [
	{
		area: 'ZW',
		until: 1979,
		unit: 'RHD',
		scale: 1000,
		note: 'All sources restate pre-1980 Rhodesian rates in the 2006 Zimbabwe dollar, which removed three zeros (ISO 4217 Amendment No. 133, 2006): multiplied by 1,000 to get Rhodesian dollars, then converted to the currency in use at the lineage ratio.'
	},
	{
		area: 'ZW',
		from: 1980,
		until: 2007,
		unit: 'X-ZWN',
		scale: 1,
		note: 'All sources give Zimbabwe’s rates up to 2007 in the second dollar, which removed three zeros in August 2006; converted to the currency in use at the lineage ratio.'
	},
	{
		area: 'ZM',
		until: 1971,
		unit: 'ZMK',
		scale: 1,
		note: 'All sources give Zambia’s rates up to 1971 in kwacha (2 per pound) and only restate later years into the 2013 kwacha; converted to the currency in use at the lineage ratio.'
	},
	// Curated restatements, each with its citation (curation.ts).
	...UNIT_RESTATEMENTS.map((r) => ({
		area: r.area,
		from: r.years[0],
		until: r.years[1],
		unit: r.unit,
		scale: r.scale,
		note: `${r.note} ${citeText(r.cite)}`
	}))
];
const unitsByArea = Map.groupBy(AREA_UNITS, (u) => u.area);
const areaUnit = (area: string, year: number) =>
	unitsByArea.get(area)?.find((u) => year >= (u.from ?? -Infinity) && year <= u.until);

/** What one `id` is worth in each currency of its economy at a fixed ratio to it. */
const unitsOf = (id: CurrencyId): number[] =>
	catalog.currencies
		.filter((c) => c.economy === byId.get(id)?.economy)
		.flatMap((c) => {
			const there = factorTo(c.id, id);
			const back = factorTo(id, c.id);
			return there ?? (back && 1 / back) ?? [];
		});

function ingestFx(
	obs: Obs[],
	source: string,
	priority: number,
	tierOf: (o: Obs) => Tier,
	rebases: Rebases,
	{ detect = true, areaUnits = true }: { detect?: boolean; areaUnits?: boolean } = {}
) {
	const areas = new Map<string, Obs[]>();
	for (const o of obs) areas.set(o.area, [...(areas.get(o.area) ?? []), o]);
	for (const [area, list] of areas) {
		if (EURO_AREA.has(area)) {
			for (const o of list) {
				const id = euroAreaCurrency(o.year);
				if (id) addFx(id, o.year, { value: o.value, source, tier: tierOf(o), priority, area });
			}
			continue;
		}
		const plan = planUnits(
			source,
			area,
			new Map(list.map((o) => [o.year, o.value])),
			rebases,
			list[0],
			detect
		);
		const fixed = UNIT_FIXES[source]?.[area];
		for (const o of list) {
			if (leftOut(area, o.year)) continue;
			const now = currencyOf(area, o.year);
			if (!now) {
				skip(`${source}: no catalog currency in use`);
				continue;
			}
			// A currency's rate comes from its home economy (any member, for a union): Liberia's
			// figures say nothing about the US dollar.
			// Members that later left a union (Mauritania, 1973) restate their past in the new
			// currency, so only members still using the union currency can vouch for its rate.
			// A defunct union (East African shilling) is vouched for by members whose current
			// currency descends from it, since the source restates along that lineage.
			const latest = currencyOf(area, 2030)?.id;
			const stillUses =
				latest === now.id ||
				(now.validTo !== undefined && !!latest && factorTo(now.id, latest) !== undefined);
			if (now.id === 'USD' || (now.kind === 'union' ? !stillUses : now.economy !== area)) {
				skip(`${source}: area uses another economy's currency`);
				continue;
			}
			// A source can also keep reporting in an *older* unit it names (BIS: SVC after 2001,
			// MRO after 2018).
			// A source in the units of the time (Penn World Table) skips the IFS-derived area units.
			const au = areaUnits ? areaUnit(area, o.year) : undefined;
			if (au) {
				const sc = au.scale;
				const anchor = typeof sc === 'number' ? undefined : list.find((x) => x.year === sc.year);
				const scale = typeof sc === 'number' ? sc : anchor && sc.value / anchor.value;
				if (scale === undefined) {
					skip(`${source}: no ${area} figure for the unit anchor year`);
					continue;
				}
				const back = factorTo(au.unit, now.id);
				const g = factorTo(now.id, au.unit) ?? (back === undefined ? undefined : 1 / back);
				if (g === undefined) {
					skip(`${source}: no lineage path ${now.id}→${au.unit}`);
					continue;
				}
				addFx(now.id, o.year, {
					value: o.value * scale * g,
					source,
					tier: tierOf(o),
					priority,
					area,
					note: au.note
				});
				continue;
			}
			const label = fixed ?? o.unit;
			const older = label && label !== now.id ? factorTo(label, now.id) : undefined;
			const unit = fixed ?? (older !== undefined ? label! : plan(o.year, now));
			const f = older !== undefined ? 1 / older : factorTo(now.id, unit);
			if (f === undefined) {
				skip(`${source}: no lineage path ${now.id}→${unit}`);
				continue;
			}
			const note = o.note ?? (f !== 1 ? unitNote(source, unit, now.id, f) : undefined);
			addFx(now.id, o.year, {
				value: o.value * f,
				source,
				tier: tierOf(o),
				priority,
				area,
				...(note ? { note } : {})
			});
		}
	}
}

/**
 * IMF IFS, 1950–1956. Like the World Bank, it mostly restates the past into the country's
 * latest national currency (France 1950 in new francs, Mexico in MXN), but some countries keep
 * the units of the time until 1956 (Ghana). The 1956→1957 step decides: no jump means restated
 * throughout; a jump matching the lineage factor means units of the time before 1957; anything
 * else (Turkey, whose restatement is split across 1957–58) drops the pre-1957 values.
 */
function imfToUnitsOfTheTime(obs: Obs[], rule: Rebases): Obs[] {
	const out: Obs[] = [];
	const areas = new Map<string, Obs[]>();
	for (const o of obs) areas.set(o.area, [...(areas.get(o.area) ?? []), o]);
	for (const [area, list] of areas) {
		if (areaUnit(area, 1956)) {
			// Handled uniformly for all sources in ingestFx.
			out.push(...list.filter((o) => o.year <= 1956));
			continue;
		}
		const raw = new Map(list.map((o) => [o.year, o.value]));
		const plan = planUnits('imf-fx', area, raw, rule, list[0], true);
		// Calibrate against the World Bank/BIS values (already normalised) in the first year from
		// 1957 they share with the IMF: the factor must be 1 or a lineage factor, within 5%.
		let calibration: { year: number; id: CurrencyId; c: number } | undefined;
		for (let y = 1957; y <= 1965 && !calibration; y++) {
			const cur = currencyOf(area, y);
			const ref =
				cur &&
				fxCandidates
					.get(cur.id)
					?.get(y)
					?.find((x) => x.area === area);
			const v = raw.get(y);
			if (!cur || !ref || !v) continue;
			const c = ref.value / v;
			const candidates = [1, ...chainFactors(cur.id)];
			if (candidates.some((F) => Math.abs(Math.log(c / F)) < Math.log(1.05)))
				calibration = { year: y, id: cur.id, c };
		}
		/** Units of the currency in use in `year` per raw IMF unit, from the calibration. */
		const calibrated = (year: number): number | undefined => {
			const now = currencyOf(area, year);
			if (!calibration || !now) return undefined;
			const f = factorTo(now.id, calibration.id);
			return f === undefined ? undefined : calibration.c * f;
		};
		let pre: 'restated' | 'contemporary' | 'drop' = 'restated';
		const v56 = raw.get(1956);
		const v57 = raw.get(1957);
		const c56 = currencyOf(area, 1956);
		if (v56 && v57 && c56) {
			const F = calibrated(1956) ?? factorTo(c56.id, plan(1956, c56));
			if (F !== undefined && F !== 1) {
				const r = v56 / v57;
				if (Math.abs(Math.log(r)) < Math.log(1.25)) pre = 'restated';
				else if (Math.abs(Math.log(r / F)) < Math.log(1.25)) pre = 'contemporary';
				else pre = 'drop';
				imfDecisions.push(
					`${area}: before 1957 ${pre} (1956/1957 = ${r.toPrecision(3)}, lineage ×${F.toPrecision(3)})`
				);
			}
		}
		for (const o of list) {
			if (o.year > 1956) continue;
			const now = currencyOf(area, o.year);
			if (!now || pre === 'drop') continue;
			if (pre === 'contemporary') {
				out.push(o);
				continue;
			}
			const cal = calibrated(o.year);
			if (cal !== undefined) {
				const near1 = Math.abs(Math.log(cal)) < Math.log(1.05);
				out.push({
					...o,
					value: o.value * (near1 ? 1 : cal),
					...(near1
						? {}
						: {
								note: `The IMF restates this year in a later unit; multiplied by ${num(cal)} to return to ${code(now.id)}, calibrated against World Bank/BIS values for ${calibration!.year}.`
							})
				});
				continue;
			}
			const unit = plan(o.year, now);
			const f = factorTo(now.id, unit);
			if (f === undefined) continue;
			out.push({
				...o,
				value: o.value * f,
				...(f !== 1 ? { note: unitNote('imf-fx', unit, now.id, f) } : {})
			});
		}
	}
	return out;
}
const imfDecisions: string[] = [];

// ── CPI ───────────────────────────────────────────────────────────────────────

interface Point {
	value: number;
	source: string;
	tier: Tier;
	note?: string;
	/** Its rating and note but for high inflation (SeriesSegment `inside`). */
	inside?: { tier: Tier; note?: string };
}
type Points = Map<number, Point>;

/**
 * Splice `extra` onto `base`: rescale each contiguous run of `extra` to match `base` where they
 * overlap, then fill the years `base` lacks. Runs with no overlap are dropped.
 */
function splice(
	base: Points,
	extra: Map<number, number>,
	source: string,
	tier: (y: number) => Tier
) {
	const years = [...extra.keys()].sort((a, b) => a - b);
	const runs: number[][] = [];
	for (const y of years) {
		const run = runs.at(-1);
		if (run && run.at(-1) === y - 1) run.push(y);
		else runs.push([y]);
	}
	for (const run of runs) {
		const overlap = run.filter((y) => base.has(y));
		if (!overlap.length) continue;
		// Anchor on the overlapping year closest to the gap being filled.
		const missing = run.filter((y) => !base.has(y));
		if (!missing.length) continue;
		const anchor = overlap.reduce((a, b) =>
			Math.abs(b - missing[0]!) < Math.abs(a - missing[0]!) ? b : a
		);
		const scale = base.get(anchor)!.value / extra.get(anchor)!;
		const baseSource = SHORT[base.get(anchor)!.source] ?? base.get(anchor)!.source;
		const note =
			Math.abs(Math.log(scale)) < 0.0005
				? undefined
				: `${SHORT[source] ?? source} index rescaled to match ${baseSource} in ${anchor} (×${num(scale)}).`;
		for (const y of missing)
			base.set(y, {
				value: extra.get(y)! * scale,
				source,
				tier: tier(y),
				...(note ? { note } : {})
			});
	}
}

/**
 * Fill gaps inside `base` from `extra`. Where `extra` spans the whole gap, it is chained to
 * `base` at both ends (the scale moves log-linearly across the gap, so neither side jumps), but
 * only if the two indices agree within 10% across it; otherwise one is likely broken there. Where
 * `extra` starts or ends inside the gap, the part it covers is chained at the one end it reaches.
 */
function fillGaps(
	base: Points,
	extra: Map<number, number>,
	source: string,
	tier: (y: number) => Tier,
	extraNote: (y: number) => string | undefined = () => undefined,
	replaced = false,
	/** Years `extra` leaves empty on purpose. */
	empty: readonly number[] = []
) {
	const years = [...base.keys()].sort((a, b) => a - b);
	const name = SHORT[source] ?? source;
	for (let i = 1; i < years.length; i++) {
		const lo = years[i - 1]!;
		const hi = years[i]!;
		if (hi - lo < 2) continue;
		const has = (y: number) => !!extra.get(y);
		const span = (a: number, b: number) => (a === b ? `${a}` : `${a}–${b}`);
		const baseName = (y: number) => SHORT[base.get(y)!.source] ?? base.get(y)!.source;
		const set = (y: number, scale: number, note: string) => {
			if (!has(y)) return;
			const more = extraNote(y);
			const text = (more ? `${note} ${more}` : note).replace(/^./, (c) => c.toUpperCase());
			base.set(y, { value: extra.get(y)! * scale, source, tier: tier(y), note: text });
		};
		const sOf = (y: number) => Math.log(base.get(y)!.value / extra.get(y)!);
		let a = lo + 1;
		let b = hi - 1;
		while (a <= b && !has(a)) a++;
		while (b >= a && !has(b)) b--;
		if (a > b) continue;
		if ([...Array(b - a + 1).keys()].some((k) => !has(a + k) && !empty.includes(a + k))) continue;
		if (a === lo + 1 && b === hi - 1 && has(lo) && has(hi)) {
			const drift = Math.exp(sOf(hi) - sOf(lo)) - 1;
			if (Math.abs(drift) > 0.1) continue;
			const note = `${replaced ? `${span(a, b)} ${a === b ? 'uses' : 'use'}` : `${baseName(lo)} has no data for ${span(a, b)}; filled with`} ${name}'s index, chained to ${baseName(lo)} at ${lo} and ${hi}${Math.abs(drift) > 0.005 ? ` (the two differ by ${(drift * 100).toFixed(1)}% across the gap, spread evenly)` : ''}.`;
			for (let y = a; y <= b; y++)
				set(y, Math.exp(sOf(lo) + ((sOf(hi) - sOf(lo)) * (y - lo)) / (hi - lo)), note);
		} else if (b === hi - 1 && has(hi)) {
			const note = `${baseName(hi)} has no data for ${span(lo + 1, hi - 1)}; ${span(a, b)} filled with ${name}'s index, chained to ${baseName(hi)} at ${hi}.`;
			for (let y = a; y <= b; y++) set(y, Math.exp(sOf(hi)), note);
		} else if (a === lo + 1 && has(lo)) {
			const note = `${baseName(lo)} has no data for ${span(lo + 1, hi - 1)}; ${span(a, b)} filled with ${name}'s index, chained to ${baseName(lo)} at ${lo}.`;
			for (let y = a; y <= b; y++) set(y, Math.exp(sOf(lo)), note);
		}
	}
}

/**
 * Undo the unit changes inside Clio Infra's exchange-rate series. Per its working paper
 * (Bosch 2014), values come from Denzel / Währungen der Welt in the units of the time until
 * 1951 and from IMF IFS from 1952. IFS restates into a later national unit, from 1952 for some
 * countries (France, Finland ×100) and from 1957, when its electronic annual series begin, for
 * others (Ghana ×10⁴, Mexico ×10³). A year-on-year drop matching a cumulative lineage factor
 * switches the unit from that year on; an unexplained drop of 10× or more from 1952 ends the
 * series for that country (e.g. Bolivia 1956). Earlier values are documented as units of the
 * time, so large moves there (interwar hyperinflations) are kept.
 */
function clioUnitBreaks(obs: Obs[]): Obs[] {
	const out: Obs[] = [];
	const areas = new Map<string, Obs[]>();
	for (const o of obs) areas.set(o.area, [...(areas.get(o.area) ?? []), o]);
	for (const [area, list] of areas) {
		list.sort((a, b) => a.year - b.year);
		let f = 1;
		let prev: Obs | undefined;
		for (const o of list) {
			// Before 1952 values are documented as units of the time, so big moves are real
			// (interwar hyperinflations); only the IFS era is checked for restatements.
			// Compare with the previous value even across a short gap (Brazil has none for 1951).
			const gapYears = prev ? o.year - prev.year : 0;
			if (prev && gapYears <= 3 && o.year >= 1952) {
				const r = prev.value / o.value;
				// At the two source switches (1952, 1957) rates were mostly pegged, so any lineage
				// factor is tested, tightly: this catches small ones like £A 1 = A$2.
				const sourceSwitch = prev.year < 1952 || (prev.year < 1957 && o.year >= 1957);
				const tolerance = Math.log(1.05);
				const bigTolerance = Math.log(1.3) * gapYears;
				const factorsFrom = (id: CurrencyId | undefined) => (id ? chainFactors(id) : []);
				const small = sourceSwitch
					? factorsFrom(currencyOf(area, o.year)?.id).find(
							(F) => F !== f && Math.abs(Math.log(r) - Math.log(F / f)) < tolerance
						)
					: undefined;
				if (small !== undefined) {
					clioBreaks.push(`${area} ${o.year}: unit ×${(small / f).toPrecision(3)}`);
					f = small;
				} else if (r >= 9.5 || r <= 1 / 9.5) {
					const hit = factorsFrom(currencyOf(area, o.year)?.id).find(
						(F) => Math.abs(Math.log(r) - Math.log(F / f)) < bigTolerance
					);
					if (hit === undefined) {
						clioBreaks.push(`${area} ${o.year}: unexplained ×${r.toPrecision(3)}, series stopped`);
						break;
					}
					clioBreaks.push(`${area} ${o.year}: unit ×${(hit / f).toPrecision(3)}`);
					f = hit;
				}
			}
			out.push({
				...o,
				value: o.value * f,
				...(f !== 1
					? {
							note: `Clio Infra takes this year from IMF data restated in a later unit (the drop from the year before matches the lineage); multiplied by ${num(f)} to return to the units of the time.`
						}
					: {})
			});
			prev = o;
		}
	}
	return out;
}
const clioBreaks: string[] = [];

/** Clio's series in another unit than the rest (CLIO_UNITS), as units per dollar. */
function clioUnits(obs: Obs[]): Obs[] {
	const sterling = new Map(obs.flatMap((o) => (o.area === 'GB' ? [[o.year, o.value]] : [])));
	return obs.flatMap((o) => {
		const u = CLIO_UNITS.find((x) => x.area === o.area && within(x.years, o.year));
		if (!u) return [o];
		const f = u.times === 'per pound' ? sterling.get(o.year) : u.times;
		return f ? [{ ...o, value: o.value * f, note: u.note }] : [];
	});
}

/**
 * Extend an index with annual inflation rates (%, year-on-year): each rate links a year to the
 * one before, so the index grows outward from whatever years it already has, backwards and
 * forwards, and fills internal gaps, without needing an overlapping run.
 */
function extendWithRates(
	base: Points,
	rates: Map<number, number>,
	source: string,
	tier: (y: number) => Tier,
	note: (y: number) => string
) {
	const years = [...rates.keys()].sort((a, b) => a - b);
	for (let changed = true; changed;) {
		changed = false;
		for (const y of years) {
			const r = 1 + rates.get(y)! / 100;
			if (!(r > 0)) continue;
			const prev = base.get(y - 1);
			const cur = base.get(y);
			if (prev && !cur) {
				base.set(y, { value: prev.value * r, source, tier: tier(y), note: note(y) });
				changed = true;
			} else if (cur && !prev) {
				base.set(y - 1, { value: cur.value / r, source, tier: tier(y - 1), note: note(y - 1) });
				changed = true;
			}
		}
	}
}

/** Clio Infra's rates with the printed indices' in their place; years an index skips take an even share (`blank`). */
function withPrinted(clio: Map<number, number> | undefined, runs: ClioReplaced[]) {
	const rates = new Map(clio);
	const blank = new Set<number>();
	for (const { index } of runs) {
		const years = Object.keys(index).map(Number);
		for (let i = 1; i < years.length; i++) {
			const [a, b] = [years[i - 1]!, years[i]!];
			const rate = 100 * ((index[b]! / index[a]!) ** (1 / (b - a)) - 1);
			for (let y = a + 1; y <= b; y++) {
				rates.set(y, rate);
				if (y < b) blank.add(y);
			}
		}
	}
	return { rates, blank };
}

const byArea = (obs: Obs[]) => {
	const m = new Map<string, Map<number, number>>();
	for (const o of obs) {
		const s = m.get(o.area) ?? new Map<number, number>();
		s.set(o.year, o.value);
		m.set(o.area, s);
	}
	return m;
};

// ── Output helpers ───────────────────────────────────────────────────────────

/** A list in which each entry is kept once, with its place in it. */
function indexed<T>(make: (key: string) => T) {
	const list: T[] = [];
	const places = new Map<string, number>();
	const at = (key: string): number => {
		let i = places.get(key);
		if (i === undefined) {
			i = list.push(make(key)) - 1;
			places.set(key, i);
		}
		return i;
	};
	return { list, at };
}
const sourceOf = (id: string): Source => {
	const s =
		SOURCES[id] ??
		LINEAGE_SOURCES.find((x) => x.id === id) ??
		EVENT_SOURCES.find((x) => x.id === id);
	if (!s) throw new Error(`Unknown source ${id}`);
	const license = s.license ?? LICENCES.get(id);
	return license ? { ...s, license } : s;
};
const { list: usedSources, at: srcIdx } = indexed(sourceOf);
const { list: notes, at: noteIdx } = indexed((n) => n);
/** monthly.json has lists of its own, since it loads apart from history.json. */
const monthlySources = indexed(sourceOf);
const monthlyNotes = indexed((n) => n);

function toSeries(points: Points): AnnualSeries | undefined {
	const years = [...points.keys()].sort((a, b) => a - b);
	if (!years.length) return undefined;
	const start = years[0]!;
	const end = years.at(-1)!;
	const values: (number | null)[] = [];
	const segments: SeriesSegment[] = [];
	for (let y = start; y <= end; y++) {
		const p = points.get(y);
		values.push(p ? sig(p.value) : null);
		if (!p) continue;
		const s = srcIdx(p.source);
		const n = p.note === undefined ? undefined : noteIdx(p.note);
		const last = segments.at(-1);
		const inside: SeriesSegment[5] =
			p.inside &&
			(p.inside.note === undefined ? [p.inside.tier] : [p.inside.tier, noteIdx(p.inside.note)]);
		if (
			last &&
			last[1] === y - 1 &&
			last[2] === s &&
			last[3] === p.tier &&
			last[4] === n &&
			last[5]?.[0] === inside?.[0] &&
			last[5]?.[1] === inside?.[1]
		)
			last[1] = y;
		else if (inside) segments.push([y, y, s, p.tier, n, inside]);
		else segments.push(n === undefined ? [y, y, s, p.tier] : [y, y, s, p.tier, n]);
	}
	return { start, values, segments };
}

// ── Months of high inflation ──────────────────────────────────────────────────

const monthsByArea = (obs: MonthObs[]) => {
	const out = new Map<string, Months>();
	for (const o of obs) {
		const m = out.get(o.area) ?? new Map<number, number>();
		m.set(o.month, o.value);
		out.set(o.area, m);
	}
	return out;
};

const monthOf = (s: string) => {
	const p = periodOf(s);
	return monthNumber(p.year, p.month!);
};

/**
 * Correct the months known to be wrong (FX_MONTH_FIXES), and each yearly rate averaged from them
 * by the same proportion.
 */
function fixMonths(monthly: MonthObs[], yearly: Obs[][], bis: MonthObs[]) {
	const years = new Set(
		FX_MONTH_FIXES.map((x) => `${x.area}:${monthAt(monthOf(x.months[0])).year}`)
	);
	const fixOf = (o: MonthObs) =>
		FX_MONTH_FIXES.find(
			(x) => x.area === o.area && monthOf(x.months[0]) <= o.month && o.month <= monthOf(x.months[1])
		);
	const fixed = (obs: MonthObs[]) =>
		obs.flatMap((o) => {
			const f = fixOf(o);
			if (!f) return [o];
			return f.factor === undefined ? [] : [{ ...o, value: o.value * f.factor }];
		});
	for (const key of years) {
		const [area, y] = [key.slice(0, 2), Number(key.slice(3))];
		const raw = bis.filter((o) => o.area === area && monthAt(o.month).year === y);
		const wrong = mean(raw.map((o) => o.value));
		const right = mean(fixed(raw).map((o) => o.value));
		const note = FX_MONTH_FIXES.filter(
			(x) => x.area === area && monthAt(monthOf(x.months[0])).year === y
		)
			.map((x) => x.why)
			.join(' ');
		for (const list of yearly)
			for (const o of list)
				if (o.area === area && o.year === y) {
					// In the months' unit, their average; in another, moved in proportion.
					o.value = Math.abs(o.value / wrong - 1) < 0.05 ? right : (o.value * right) / wrong;
					o.note = note;
				}
	}
	return fixed(monthly);
}

/** The IMF's months in Zimbabwe dollars to January 2023, in place of its mixed ones, which are left out. */
function zimbabweDollarMonths(values: Map<number, number>) {
	const from = monthOf(ZW_MONTHS.from);
	const scale = values.get(from)! / ZW_MONTHS.first;
	for (const m of [...values.keys()]) if (m > from) values.delete(m);
	let v = ZW_MONTHS.first;
	const index = [...ZW_MONTHS.rates.map((r) => (v *= 1 + r / 100)), ...ZW_MONTHS.last];
	index.forEach((x, i) => values.set(from + 1 + i, x * scale));
}

/** Each economy's monthly price indices, the one to prefer first. */
function monthlyPriceSources(bis: MonthObs[], imf: MonthObs[]) {
	const out = new Map<EconomyId, MonthlyPrices[]>();
	const add = (e: EconomyId, p: MonthlyPrices) => out.set(e, [...(out.get(e) ?? []), p]);
	for (const [e, values] of monthsByArea(bis))
		add(e, {
			source: 'bis-cpi',
			values,
			tier: (y) => (y >= 1960 ? 'A' : 'B'),
			wrong: new Set(CPI_MONTH_FIXES[e]?.map(monthOf))
		});
	for (const [e, values] of monthsByArea(imf)) {
		const zw = e === 'ZW';
		if (zw) zimbabweDollarMonths(values);
		add(e, {
			source: 'imf-cpi',
			values,
			tier: (y) => (zw && y >= 2022 ? 'B' : 'A'),
			wrong: new Set(CPI_MONTH_FIXES[e]?.map(monthOf)),
			...(zw ? { note: (y: number) => (y >= 2022 ? ZW_MONTHS.note : undefined) } : {})
		});
	}
	out.set('VE', out.get('VE')!.map(withBasketLevel));
	for (const h of HYPERINFLATIONS) if (h.prices) add(h.economy, h.prices);
	return out;
}

/**
 * Monthly prices and exchange rates for every period of high inflation with data, rated by how
 * fast prices moved that month. Adds each period's months and peak to `episodes`.
 */
function buildMonthly(
	episodes: InflationEpisode[],
	cpiPoints: ReadonlyMap<EconomyId, Points>,
	fxPoints: ReadonlyMap<CurrencyId, Points>,
	prices: ReadonlyMap<EconomyId, MonthlyPrices[]>,
	bis: MonthObs[],
	imf: MonthObs[]
) {
	const lineage = new Lineage(LINEAGE, (id) => byId.get(id));
	const report: string[] = [];
	const cpi: Monthly['cpi'] = {};
	const cpiOut = new Map<EconomyId, { points: Map<number, MonthPoint>; used: MonthlyPrices }>();
	const fxOut = new Map<CurrencyId, Map<number, MonthPoint>>();
	const rates = [
		{ source: 'bis-fx', areas: monthsByArea(bis) },
		{ source: 'imf-fx', areas: monthsByArea(imf) }
	];
	for (const ep of episodes) {
		const e = ep.economy;
		if (!cpiPoints.has(e)) {
			// No price index at all, only a paper money's rates while it collapsed (R-096).
			const curated = HYPERINFLATIONS.filter((h) => h.economy === e).flatMap((h) => h.rates ?? []);
			const ms = curated.flatMap((r) => [...r.values.keys()]).sort((a, b) => a - b);
			ep.ratesOnly = true;
			ep.months = [monthText(ms[0]!), monthText(ms.at(-1)!)];
			for (const { currency, source, values, hub, tier, note, market } of curated) {
				const out = fxOut.get(currency) ?? new Map<number, MonthPoint>();
				for (const [m, printed] of values) {
					const y = monthAt(m).year;
					const perDollar = hub ? fxPoints.get(hub)?.get(y)?.value : 1;
					if (perDollar === undefined) throw new Error(`${currency} ${y}: no rate for ${hub}`);
					out.set(m, {
						value: printed * perDollar,
						source,
						tier,
						...(note ? { note } : {}),
						...(market ? { market } : {})
					});
				}
				fxOut.set(currency, out);
			}
			report.push(`${e} ${ep.from}–${ep.to}: exchange rates only, ${ms.length} months`);
			continue;
		}
		const curated = HYPERINFLATIONS.filter((h) => h.economy === e).flatMap((h) => h.rates ?? []);
		const scaled = scalePrices(ep, cpiPoints.get(e)!, prices.get(e) ?? []);
		if (scaled) {
			report.push(scaled.report);
			const all = cpiOut.get(e) ?? { points: new Map(), used: scaled.used };
			for (const [m, p] of scaled.points) all.points.set(m, p);
			cpiOut.set(e, all);
		} else if (
			curated.some((r) =>
				[...r.values.keys()].some((m) => ep.from <= monthAt(m).year && monthAt(m).year <= ep.to)
			)
		) {
			// Estonia, 1919: monthly rates, and no monthly prices at all.
			report.push(`${e} ${ep.from}–${ep.to}: exchange rates only`);
			ep.ratesOnly = true;
		}
		const priced = scaled?.points ?? new Map<number, MonthPoint>();
		// Months with a rate only: still right by "convert, then inflate", which is picked for them (keepsMonth).
		const rateOnly = curated
			.flatMap((r) => [...r.values.keys()])
			.filter((m) => {
				const y = monthAt(m).year;
				return y >= ep.from && y <= ep.to;
			});
		const peak = peakOf(priced);
		if (peak) ep.peak = peak;

		const rise = (m: number) => {
			const [now, before] = [priced.get(m), priced.get(m - 1)];
			return now && before ? now.value / before.value : 1;
		};
		for (const { currency, source, values, hub, tier, note, market } of curated) {
			const out = fxOut.get(currency) ?? new Map<number, MonthPoint>();
			for (const [m, printed] of values) {
				const y = monthAt(m).year;
				const perDollar = hub ? fxPoints.get(hub)?.get(y)?.value : 1;
				if (perDollar === undefined) throw new Error(`${currency} ${y}: no rate for ${hub}`);
				const value = printed * perDollar;
				if (y >= ep.from && y <= ep.to)
					out.set(
						m,
						rateMonth(
							{ value, source, tier, ...(note ? { note } : {}), ...(market ? { market } : {}) },
							rise(m)
						)
					);
			}
			fxOut.set(currency, out);
		}

		const databaseMonths: number[] = [];
		for (let y = ep.from; y <= ep.to; y++) {
			// The yearly rate, in the currency that year's average is in.
			const own = catalog.currencies.filter((c) => c.economy === e && c.kind === 'national');
			const main = currencyOf(e, y);
			const yearly = main && fxPoints.get(main.id)?.get(y);
			if (!main || main.economy !== e || !yearly) continue;
			// Rates of our own replace a database's in the years they cover.
			if (curated.some((r) => r.currency === main.id && monthsOf(y).some((m) => r.values.has(m))))
				continue;
			const chain = [1, ...chainFactors(main.id)];
			const hit = rates
				.map((r) => {
					const values = r.areas.get(e);
					const raw = monthsOf(y).flatMap((m) => (values?.has(m) ? [values.get(m)!] : []));
					const f = raw.length ? unitFactor(raw, yearly.value, chain) : undefined;
					return f === undefined ? undefined : { source: r.source, values: values!, f };
				})
				.find((x) => x);
			if (!hit) {
				report.push(`  ${main.id} ${y}: no monthly exchange rate that fits the yearly one`);
				continue;
			}
			for (const m of monthsOf(y)) {
				const v = hit.values.get(m);
				const when = monthAt(m);
				if (v === undefined) continue;
				for (const c of own) {
					if (!lineage.inUse(c.id, when)) continue;
					const there = factorTo(c.id, main.id);
					const back = factorTo(main.id, c.id);
					const g = there ?? (back === undefined ? undefined : 1 / back);
					if (g === undefined) continue;
					const control =
						exchangeControl(c.id, y) ?? parallelPremium(e, y, yearly.value, unitsOf(main.id));
					const point: MonthPoint = {
						value: v * hit.f * g,
						source: hit.source,
						tier: control ? 'C' : y >= 1960 || hit.source === 'imf-fx' ? 'A' : 'B',
						...(control ? { note: control } : {})
					};
					const out = fxOut.get(c.id) ?? new Map<number, MonthPoint>();
					out.set(m, rateMonth(point, rise(m)));
					fxOut.set(c.id, out);
					databaseMonths.push(m);
				}
			}
		}
		// A database's rates are months on their own where nothing else has any (Lebanon, 1987–88).
		if (!scaled && !rateOnly.length) {
			if (!databaseMonths.length) continue;
			report.push(`${e} ${ep.from}–${ep.to}: exchange rates only, from the databases`);
			ep.ratesOnly = true;
		}
		const ms = [...priced.keys(), ...rateOnly, ...databaseMonths].sort((a, b) => a - b);
		ep.months = [monthText(ms[0]!), monthText(ms.at(-1)!)];
	}
	for (const [e, { points, used }] of cpiOut) {
		const s = toMonthlySeries(points, monthlySources.at, monthlyNotes.at);
		if (s) cpi[e] = used.measures ? { ...s, measures: used.measures } : s;
	}
	const fx: Monthly['fx'] = {};
	for (const [id, points] of fxOut) {
		rateJumps(points);
		const s = toMonthlySeries(points, monthlySources.at, monthlyNotes.at);
		const hub = HYPERINFLATIONS.flatMap((h) => h.rates ?? []).find(
			(r) => r.currency === id
		)?.quotedIn;
		if (s) fx[id] = hub ? { ...s, hub } : s;
	}
	const days = dailySeries(DAILY_RATES, monthlySources.at, monthlyNotes.at);
	for (const r of DAILY_RATES) {
		const dates = [...r.values.keys()].sort();
		const [first, last] = [dates[0]!, dates.at(-1)!].map((d) => d.slice(0, 7)) as [string, string];
		const ep = episodes.find(
			(e) => e.economy === r.economy && e.from <= yearOf(first) && yearOf(last) <= e.to
		);
		if (!ep) throw new Error(`Daily rates of ${r.currency}: outside any period of high inflation`);
		ep.days = ep.days
			? [first < ep.days[0] ? first : ep.days[0], last > ep.days[1] ? last : ep.days[1]]
			: [first, last];
	}
	const data: Omit<Monthly, 'version' | 'generatedAt'> = {
		sources: monthlySources.list,
		notes: monthlyNotes.list,
		cpi,
		fx,
		days
	};
	return { data, report };
}
const monthText = (n: number) => periodText(monthAt(n));

/** Economies that aren't countries, named here. */
const OWN_NAMES: Record<string, string> = {
	EA: 'Euro area',
	'GB-SCT': 'Scotland',
	'US-CSA': 'Confederate States',
	'ES-VC': 'Kingdom of Valencia',
	'IT-VE': 'Venice',
	'IT-VED': 'Venice in gold ducats',
	'CO-PAP': 'Colombia in paper pesos',
	'PH-OCC': 'Japanese-occupied Philippines',
	'MY-OCC': 'Japanese-occupied Malaya',
	'MM-OCC': 'Japanese-occupied Burma',
	'CN-NC': 'Japanese-occupied North China',
	'CN-MC': 'Manchukuo',
	'CN-CC': 'Japanese-occupied Central China',
	'RU-SIB': 'Siberia under the Omsk government',
	'UA-UNR': 'Ukrainian People’s Republic',
	'RU-NO': 'North Russia, 1918–1919',
	'RU-SO': 'South Russia, 1919–1920',
	'RU-PR': 'Primorye, 1920',
	'NG-BIA': 'Biafra, 1968–1970',
	'RU-ZB': 'Transbaikalia, 1920',
	'RU-DV': 'the Far Eastern Republic, 1920–1921',
	'GE-DR': 'Georgia, 1919–1923',
	'US-CON': 'Revolutionary Philadelphia',
	'ID-OCC': 'Japanese-occupied Java',
	'PL-DZ': 'Free City of Danzig',
	'PL-LDG': 'the Łódź ghetto',
	'MD-SN': 'Transnistria',
	'SO-SL': 'Somaliland'
};

const WEO_ONLY =
	'The only index we have for this country. Early years can be the IMF staff’s estimates, which it doesn’t mark.';
const WEO_FISCAL = 'The IMF’s years here can be fiscal years, standing in for calendar years.';
/** The IMF's outlook must move with the series it extends to within this (log) in each shared year. */
const WEO_FIT = 0.05;

/**
 * Carry an index past either end with the IMF World Economic Outlook's, if the two moved together in
 * the years they share nearest that end (up to three).
 */
function extendWithWeo(
	e: EconomyId,
	base: Points,
	weo: ReadonlyMap<number, number>,
	fiscal: boolean
) {
	const ends = [Math.min(...base.keys()), Math.max(...base.keys())];
	for (const [i, end] of ends.entries()) {
		const step = i ? 1 : -1;
		const at = base.get(end)!;
		if (!weo.has(end) || !weo.has(end + step)) continue;
		const gaps = [0, 1, 2].flatMap((k) => {
			const [a, b] = [end - k * step, end - (k + 1) * step];
			const [p, q, r, s] = [base.get(a)?.value, base.get(b)?.value, weo.get(a), weo.get(b)];
			return p && q && r && s ? [Math.abs(Math.log(p / q) - Math.log(r / s))] : [];
		});
		if (!gaps.length || Math.max(...gaps) > WEO_FIT) continue;
		const scale = at.value / weo.get(end)!;
		const note = `${SHORT[at.source] ?? at.source} ${i ? 'stops' : 'starts'} in ${end}; extended with ${SHORT['imf-weo']}’s index, which moves with it in the years they share.${i ? '' : ' Early years can be the IMF staff’s estimates, which it doesn’t mark.'}${fiscal ? ` ${WEO_FISCAL}` : ''}`;
		for (let y = end + step; weo.has(y) && !base.has(y); y += step)
			base.set(y, {
				value: weo.get(y)! * scale,
				source: 'imf-weo',
				tier: i && !fiscal ? 'B' : 'C',
				note
			});
		weoExtended.push(`${e} ${i ? 'after' : 'before'} ${end}`);
	}
}
const weoExtended: string[] = [];

/** Add one of CLIO_PRICE_RUNS to `base`; returns the break to declare after it. */
function addPriceRun(
	base: Points,
	clio: ReadonlyMap<number, number> | undefined,
	run: (typeof CLIO_PRICE_RUNS)[number]
): number[] {
	const [from, to] = run.years;
	const name = `${run.economy} ${from}–${to}`;
	const next = Math.min(...[...base.keys()].filter((y) => y > to));
	if (!clio || !Number.isFinite(next) || [...base.keys()].some((y) => y >= from && y <= to))
		throw new Error(`Price run ${name}: no rates, nothing after it, or it overlaps the index`);
	if (run.joined && next !== to + 1) throw new Error(`Price run ${name} doesn't reach the index`);
	const last = run.joined ? next : to;
	const blanks: number[] = [];
	const index = new Map([[last, run.joined ? base.get(next)!.value : 100]]);
	for (let y = last; y > from; y--) {
		const r = clio.get(y);
		if (r === undefined) {
			if (!clio.has(y - 1) || !(clio.has(y + 1) || y === last))
				throw new Error(`Price run ${name}: no rate for ${y}`);
			blanks.push(y);
		}
		const rebase = run.rebase?.year === y ? run.rebase.factor : 1;
		index.set(y - 1, index.get(y)! / ((1 + (r ?? 0) / 100) * rebase));
	}
	if (run.rebase && !clio.has(run.rebase.year))
		throw new Error(`Price run ${name}: no rate to rebase in ${run.rebase.year}`);
	const note = [
		run.joined
			? `Extended year by year with Clio Infra's annual inflation rates from ${next}.`
			: `Built from Clio Infra's annual inflation rates for ${from}–${to}.${CPI_JOINS[run.economy]?.at === next ? '' : ' No source links these prices to later ones, so they can only be compared with each other.'}`,
		run.why,
		run.rebase?.why,
		blanks.length
			? `Clio Infra is blank for ${blanks.reverse().join(', ')}; taken as 0% inflation.`
			: undefined
	]
		.filter(Boolean)
		.join(' ');
	for (const [y, value] of index)
		if (y <= to) base.set(y, { value, source: 'clio-cpi', tier: 'C', note });
	return run.joined ? [] : [next];
}

/**
 * England's prices 1209 to Clio Infra's start, from Allen–Unger's goods (englishPrices): scaled
 * to the existing series by the geometric mean of their ratio over the years both cover; years
 * with no price at all (before 1245) are filled geometrically between their neighbours.
 */
function chainMedievalGB(base: Points, medieval: Map<number, number>) {
	const at = Math.min(...base.keys());
	const both = [...medieval.keys()].filter((y) => y >= at && base.has(y));
	if (both.length < 10)
		throw new Error(`English prices: only ${both.length} years overlap at ${at}`);
	const scale = Math.exp(
		both.reduce((s, y) => s + Math.log(base.get(y)!.value / medieval.get(y)!), 0) / both.length
	);
	const first = Math.min(...medieval.keys());
	const how = `Prices of grain, dairy, herring, drink, fuel, cloth, salt and iron in pence (Gregory Clark’s series, in Allen and Unger’s Global Commodity Prices), as an index weighted by group, chained to Clio Infra over ${both[0]}–${both.at(-1)}. Meat, ale and rent aren’t in it`;
	const note = (y: number, filled: boolean) =>
		`${how}${y < ENGLISH_PRICES_C_FROM ? `; before ${ENGLISH_PRICES_C_FROM} it runs below Gregory Clark’s own index, by 11–17% a decade from 1250 and by 2–27% before` : ''}.${filled ? ' No prices survive for this year; it lies between its neighbours.' : ''}`;
	for (let y = first; y < at; y++) {
		let value = medieval.get(y);
		const filled = value === undefined;
		if (filled) {
			const lo = Math.max(...[...medieval.keys()].filter((k) => k < y));
			const hi = Math.min(...[...medieval.keys()].filter((k) => k > y));
			const t = (y - lo) / (hi - lo);
			value = Math.exp((1 - t) * Math.log(medieval.get(lo)!) + t * Math.log(medieval.get(hi)!));
		}
		base.set(y, {
			value: value! * scale,
			source: 'allen-unger-prices',
			tier: filled || y < ENGLISH_PRICES_C_FROM ? 'D' : 'C',
			note: note(y, filled)
		});
	}
}

/**
 * Japan before the yen (R-067, R-068): the Mitsui house's prices (japanPrices) replace Clio Infra's
 * there, which before 1871 are Osaka's white rice alone (they match it year for year). Scaled to the
 * series at 1871, its last year. The gap 1763–1790 has no prices and stays a gap (CPI_BREAKS).
 */
function japanBeforeYen(base: Points, japan: Map<number, number>) {
	const at = 1871;
	const join = base.get(at);
	if (!join || !japan.has(at)) throw new Error(`Japan's prices: nothing to join at ${at}`);
	for (const y of [...base.keys()]) if (y < at) base.delete(y);
	const scale = join.value / japan.get(at)!;
	const how =
		'Prices of rice, wheat, miso, salt, soy sauce, vinegar, sake, tea, fuel, candles and tobacco in silver monme, as the Mitsui house’s branches recorded them (Mitsui Bunko, by way of Allen and Unger’s Global Commodity Prices), as an index weighted by group, rice most';
	for (const [y, value] of japan)
		if (y >= KYOTO_FROM && y < at)
			base.set(y, {
				value: value * scale,
				source: 'allen-unger-japan',
				tier: y < JAPAN_RICE_FROM ? 'D' : 'C',
				note:
					y < JAPAN_RICE_FROM
						? `${how}. Before ${JAPAN_RICE_FROM} only Kyoto’s goods survive here, without rice, the main staple, so this is rough.`
						: `${how}, in Kyoto, Osaka and Edo. Rice is Osaka’s.`
			});
}

/**
 * France before Clio Infra's start (R-046): Paris's prices in livres tournois (parisPrices), scaled to
 * the series by the geometric mean of their ratio over the years both cover (1798–1870, within 13% a
 * decade). 1791–1796, the assignats' years, lie between 1790 and 1797, rated D.
 */
function parisBeforeClio(base: Points, paris: Map<number, { value: number; groups: number }>) {
	const at = Math.min(...base.keys());
	const both = [...paris.keys()].filter((y) => y >= at && base.has(y));
	if (both.length < 30)
		throw new Error(`Paris's prices: only ${both.length} years overlap at ${at}`);
	const scale = Math.exp(
		both.reduce((s, y) => s + Math.log(base.get(y)!.value / paris.get(y)!.value), 0) / both.length
	);
	const how = `Prices in Paris of grain, bread, butter, beef, wine, fuel, salt, sugar and other goods, in livres tournois to ${PARIS_LIVRES_TO} and francs from ${PARIS_FRANCS_FROM} (Hoffman, Baulant and Meuvret, d’Avenel, Hauser, Labrousse, Lachiver and others, in Allen and Unger’s Global Commodity Prices), as an index weighted by group, grain most, chained to Clio Infra over ${both[0]}–${both.at(-1)}. Paris stands for France`;
	for (const [y, p] of paris)
		if (y < at)
			base.set(y, {
				value: p.value * scale,
				source: 'allen-unger-paris',
				tier: p.groups >= PARIS_C_GROUPS && !PARIS_BEEF_BREAK.includes(y) ? 'C' : 'D',
				note: PARIS_BEEF_BREAK.includes(y)
					? `${how}. The beef price comes from one source in ${PARIS_BEEF_BREAK[0]} (2s 6d a pound) and another in ${PARIS_BEEF_BREAK[1]} (6s), so part of the change between them isn’t real.`
					: p.groups >= PARIS_C_GROUPS
						? `${how}.`
						: `${how}. Only ${p.groups} of the ${PARIS_GROUP_COUNT} groups of goods have a price this year (mostly grain and wine), so this is rough.`
			});
	// The assignats' years: the coin livre's level, between 1790 and 1797, as England's empty years are.
	const [lo, hi] = [PARIS_LIVRES_TO, PARIS_FRANCS_FROM];
	const [a, b] = [base.get(lo)!.value, base.get(hi)!.value];
	for (let y = lo + 1; y < hi; y++) {
		const t = (y - lo) / (hi - lo);
		base.set(y, {
			value: Math.exp((1 - t) * Math.log(a) + t * Math.log(b)),
			source: 'allen-unger-paris',
			tier: 'D',
			note: `${how}. Prices in ${lo + 1}–${hi - 1} were paid in assignats, paper that lost most of its value, and aren’t used; this year lies between ${lo} and ${hi}, in livres of coin.`
		});
	}
}

/** Bridge a break with its estimate (CPI_JOINS): the earlier run moves, the later one's first year says so. */
function joinRuns(e: EconomyId, base: Points) {
	const join = CPI_JOINS[e];
	if (!join) return;
	const [a, b] = join.years.map((y) => base.get(y)?.value);
	const first = base.get(join.at);
	if (!a || !b || !first) throw new Error(`CPI ${e}: nothing to join at ${join.at}`);
	const scale = b / join.ratio / a;
	for (const [y, p] of base) if (y < join.at) base.set(y, { ...p, value: p.value * scale });
	downgrade(first, join.tier ?? 'D', join.note);
}

// ── Main ─────────────────────────────────────────────────────────────────────

/**
 * Where the price series measured only one city or region (R-055, the user's choice of
 * 2026-12-13), by source and year: read from the segments, so the places follow the data.
 */
const portugueseAfrica = (_y: Year, e: EconomyId): Omit<PricePlace, 'from' | 'to'> | undefined => {
	const place = {
		AO: 'Luanda',
		CV: 'Praia',
		GW: 'Bissau',
		MZ: 'Lourenço Marques (now Maputo)',
		ST: 'the city of São Tomé'
	}[e as string];
	return place ? { place, kind: 'city', measure: 'basket' } : undefined;
};
/** The cities of the UN indices in CLIO_REPLACED; Iran's covers seven towns. */
const unCapital = (_y: Year, e: EconomyId): Omit<PricePlace, 'from' | 'to'> | undefined => {
	const place = {
		DO: 'Santo Domingo',
		EC: 'Quito',
		GH: 'Accra',
		HN: 'Tegucigalpa',
		HT: 'Port-au-Prince',
		NG: 'Lagos',
		UY: 'Montevideo',
		VE: 'Caracas'
	}[e as string];
	return place ? { place, kind: 'city', measure: 'basket' } : undefined;
};

/** Aden stands in for South Yemen (R-021). */
const aden = (): Omit<PricePlace, 'from' | 'to'> => ({
	place: 'Aden',
	kind: 'city',
	measure: 'basket'
});

const PLACE_OF: Record<
	SourceId,
	(year: Year, economy: EconomyId) => Omit<PricePlace, 'from' | 'to'> | undefined
> = {
	'allen-unger-prices': () => ({ place: 'England', kind: 'region', measure: 'basket' }),
	'allen-unger-paris': () => ({ place: 'Paris', kind: 'city', measure: 'basket' }),
	// The Mitsui index is Kyoto's to 1817, then the mean of Kyoto, Osaka and Edo (R-067).
	'allen-unger-japan': (y) => ({
		place: y < 1818 ? 'Kyoto' : 'Kyoto, Osaka and Edo',
		kind: 'city',
		measure: 'basket'
	}),
	'cheung-2008': () => ({ place: 'Hanyang', kind: 'city', measure: 'one-good', good: 'rice' }),
	'burdekin-weidenmier-2002': () => ({
		place: 'the eastern Confederacy',
		kind: 'region',
		measure: 'basket'
	}),
	'hsus-2006': () => ({ place: 'the eastern Confederacy', kind: 'region', measure: 'basket' }),
	'pamuk-istanbul': () => ({ place: 'Istanbul', kind: 'city', measure: 'basket' }),
	'gibson-smout-1995': () => ({
		place: 'Edinburgh, Glasgow, Aberdeen, Fife and St Andrews',
		kind: 'region',
		measure: 'basket'
	}),
	// The capitals of Portugal's African colonies (R-114).
	'ine-ultramar-1953': portugueseAfrica,
	'un-syb-1961': portugueseAfrica,
	'un-syb-1964': portugueseAfrica,
	'un-syb-1968': portugueseAfrica,
	'un-syb-1974': portugueseAfrica,
	'un-syb-1979': portugueseAfrica,
	// R-135.
	'un-syb-1955': unCapital,
	'un-syb-1962': unCapital,
	'un-syb-1970': unCapital,
	// R-124.
	'asi-cost-of-living': (y) => ({
		place: y < 1926 ? 'Hanoi' : 'Saigon',
		kind: 'city',
		measure: 'basket'
	}),
	'lon-syb-1942-44': (_y, e) =>
		e === 'VN' ? { place: 'Saigon', kind: 'city', measure: 'basket' } : undefined,
	// R-018, R-020, R-021.
	'un-city-prices': (_y, e) => ({
		place: e === 'ID' ? 'Jakarta' : 'Saigon',
		kind: 'city',
		measure: 'basket'
	}),
	'un-syb-1948': (_y, e) =>
		e === 'CZ'
			? { place: 'Prague', kind: 'city', measure: 'basket' }
			: e === 'VN' || e === 'MM'
				? { place: e === 'VN' ? 'Saigon' : 'Rangoon', kind: 'city', measure: 'basket' }
				: undefined,
	'abs-retail-prices': (y) =>
		y <= 1900 ? { place: 'Sydney', kind: 'city', measure: 'basket' } : undefined,
	'butlin-1986': () => ({ place: 'New South Wales', kind: 'region', measure: 'basket' }),
	'bcs-manila-1954': () => ({ place: 'Manila', kind: 'city', measure: 'basket' }),
	'jeon-2019': () => ({ place: 'Seoul', kind: 'city', measure: 'basket' }),
	'wu-1992': () => ({ place: 'Taipei', kind: 'city', measure: 'basket' }),
	'hanke-gg-2020': () => ({ place: 'Kraków', kind: 'city', measure: 'basket' }),
	'allen-china-2011': () => ({ place: 'Beijing', kind: 'city', measure: 'basket' }),
	'destatis-ydr-1970': aden,
	'wb-ydr-1976': aden,
	'wb-ydr-agriculture': aden,
	'escwa-sa-1987': aden,
	'wb-yemen-1992': (_y, e) =>
		e === 'YE' ? { place: 'northern Yemeni towns', kind: 'region', measure: 'basket' } : aden(),
	'wb-yar-1978': () => ({ place: 'Sana’a', kind: 'city', measure: 'basket' }),
	'wb-yar-1989': () => ({ place: 'Sana’a', kind: 'city', measure: 'basket' }),
	'schuyler-1876': () => ({ place: 'Katta-Kurgan', kind: 'city', measure: 'basket' }),
	// Britain's index inside Scotland's series (R-040).
	'reher-ballesteros-1993': () => ({ place: 'New Castile', kind: 'region', measure: 'basket' }),
	'clio-cpi': (y, e) =>
		e === 'GB-SCT'
			? { place: 'Britain', kind: 'region', measure: 'basket' }
			: e === 'TR' && y >= TR_MOVED[0] && y <= TR_MOVED[1]
				? { place: 'Istanbul', kind: 'city', measure: 'basket' }
				: undefined
};

function placesOf(cpi: History['cpi'], sources: Source[]): History['places'] {
	const out: NonNullable<History['places']> = {};
	for (const [economy, s] of Object.entries(cpi)) {
		const runs: PricePlace[] = [];
		for (const [from, to, source] of s.segments) {
			const of = PLACE_OF[sources[source]!.id];
			if (!of) continue;
			for (let y = from; y <= to; y++) {
				if (s.values[y - s.start] == null) continue;
				const p = of(y, economy);
				if (!p) continue;
				const last = runs.at(-1);
				if (last && last.place === p.place && last.measure === p.measure && last.to === y - 1)
					last.to = y;
				else runs.push({ from: y, to: y, ...p });
			}
		}
		if (runs.length) out[economy] = runs;
	}
	return out;
}

async function main() {
	console.log('Loading sources…');
	const [bCpiM, bFxM, iCpiM, iFxM] = await Promise.all([
		bisCpiMonthly(),
		bisFxMonthly(),
		imfCpiMonthly(),
		imfFxMonthly()
	]);
	const [wbFx, wbDec, wbCpi, wbGdp, bFx, bCpi, cFx, cInfl, ecu, hicp, iFx, weo, wbDeflator] =
		await Promise.all([
			worldBank('PA.NUS.FCRF'),
			worldBank('PA.NUS.ATLS'),
			worldBank('FP.CPI.TOTL'),
			worldBank('NY.GDP.MKTP.CD'),
			bisFx(),
			bisCpi(),
			clioFx(),
			clioInflation(),
			eurostatEcu(),
			eurostatHicp(),
			imfFx(),
			imfWeoCpi(),
			worldBank('NY.GDP.DEFL.ZS')
		]);

	const bisMonths = fixMonths(bFxM, [wbFx, bFx], bFxM);
	const imfMonths = fixMonths(iFxM, [], bFxM);

	// FX, in priority order (lower wins). Each source's documented convention is the default
	// for planUnits(), which then checks it against the data.
	ingestFx(
		ecu,
		'eurostat-ecu',
		0,
		() => 'A',
		() => false
	);
	// World Bank: restated into the latest national currency, not across a union/dollarization.
	// (It does restate into the CFA franc when a country joins it: Mali 1984, Guinea-Bissau 1997.)
	// Nor for a changeover after its newest year (Syria 2026).
	const wbNewest = Math.max(...wbFx.map((o) => o.year));
	const published: Rebases = (_, l) => Number(l.date.slice(0, 4)) <= wbNewest;
	const wbRule: Rebases = (area, l) =>
		published(area, l) && (nationalOf(area)(l) || ['XOF', 'XAF'].includes(l.to));
	ingestFx(wbFx, 'wb-fx', 1, () => 'A', wbRule);
	// BIS: restated up to the reporting currency it names.
	// Its label is trusted over smoothness checks (a smooth series only shows one unit is used
	// throughout; the label says which).
	// docs/spec.md §6.3 rates BIS exchange rates A from 1960; earlier ones are back data (B).
	// The label says VEF for Venezuela throughout, but from 2018 the values are in the unit of the time.
	ingestFx(
		bFx.map((o) =>
			o.area === 'VE' && o.year >= 2018 ? { ...o, unit: currencyOf('VE', o.year)!.id } : o
		),
		'bis-fx',
		2,
		(o) => (o.year >= 1960 ? 'A' : 'B'),
		(area, l, o) => {
			const label = UNIT_FIXES['bis-fx']?.[area] ?? o?.unit;
			return !!label && factorTo(l.to, label) !== undefined;
		},
		{ detect: false }
	);
	// IMF IFS for 1950–1956 (about 160 economies), returned to units of the time.
	ingestFx(
		imfToUnitsOfTheTime(iFx, wbRule),
		'imf-fx',
		3,
		() => 'A',
		() => false,
		{
			detect: false
		}
	);
	// Federal Reserve table 15.24 for 1946–1949, in units of the time (hand-transcribed and
	// checked against the scans). It outranks BIS and the IMF for these years: in devaluation
	// years (1949) their per-dollar averages and the Fed's cents-per-unit averages differ by a few
	// percent, and mixing the two conventions skews cross rates (GBP→AUP in 1949).
	ingestFx(
		fedFx(),
		'fed-bms-1941-1970',
		1.5,
		(o) => (FED_WEAKER.has(`${o.area}:${o.year}`) ? 'B' : 'A'),
		() => false,
		{ detect: false }
	);
	// Federal Reserve table 173 (1943) for the two Reichsmark years Clio Infra gets wrong (FX_EXCLUDE).
	// Rated B: 1924 joins paper-mark and reichsmark quotations,
	// and 1941 covers only the first half of the year.
	ingestFx(
		fed1943Fx(),
		'fed-bms-1914-1941',
		1.5,
		() => 'B',
		() => false,
		{ detect: false }
	);
	ingestFx(
		fed1943Gaps(),
		'fed-bms-1914-1941',
		1.5,
		() => 'A',
		() => false,
		{ detect: false, areaUnits: false }
	);
	// The World Bank's alternative conversion factors, where the official average is nominal, covers
	// part of the year or mixes two units (the others' values are excluded, FX_EXCLUDE). In the
	// latest unit throughout. Rated C: how each was estimated isn't published.
	ingestFx(
		wbDec
			.filter((o) => DEC_YEARS[o.area]?.includes(o.year))
			.map((o) => ({
				...o,
				unit: currencyOf(o.area, wbNewest)!.id,
				note: 'The World Bank’s own estimate of the rate in use, instead of the official average (nominal, for part of the year only, or in two units). How it is made isn’t published.'
			})),
		'wb-dec-fx',
		0.5,
		() => 'C',
		published,
		{ detect: false, areaUnits: false }
	);
	// Penn World Table market rates where the official rate was nominal (Iraq 1991–2002; the
	// official sources' values are excluded there, FX_EXCLUDE). Rated C: partly estimated.
	ingestFx(
		pwtFx(),
		'pwt-xr',
		1.5,
		(o) => pwtTier(o.year),
		() => false,
		{ detect: false, areaUnits: false }
	);
	ingestFx(
		pwtTaiwanFx(),
		'pwt-xr',
		5,
		() => 'B',
		() => false,
		{ detect: false, areaUnits: false }
	);
	// The League of Nations, for years the others leave out or get wrong (sources/lon-fx.ts).
	for (const o of lonFx())
		addFx(o.id, o.year, {
			value: o.value,
			source: o.source,
			tier: o.tier,
			priority: 1.5,
			area: 'lon',
			note: o.note
		});
	// Young's Central American rates, for years the others leave out (sources/young.ts).
	for (const o of youngFx())
		addFx(o.id, o.year, {
			value: o.value,
			source: 'young-1925',
			tier: o.tier,
			priority: 1.5,
			area: 'young',
			note: o.note
		});
	// The UN, for years the others leave out (sources/un-ama.ts).
	for (const o of await unAmaFx()) {
		const f = o.unit ? factorTo(o.id, o.unit) : 1;
		if (!f) throw new Error(`UN exchange rates: no lineage path ${o.id}→${o.unit}`);
		addFx(o.id, o.year, {
			value: o.value * f,
			source: 'un-ama',
			tier: o.tier,
			priority: 4.5,
			area: 'un-ama',
			note: o.cites ? `${o.note} ${o.cites.map(citeText).join(' ')}` : o.note
		});
	}
	// Spain's weighted official rate under the multiple-rate system, 1939–1958 (sources/spain.ts).
	for (const { year, ...r } of spainWeightedFx())
		addFx('ESP', year, { ...r, source: 'bde-weighted-fx', priority: 0.9, area: 'ES' });
	// Israel's formal rates weighted by transactions, 1952–1955 (sources/israel.ts).
	for (const { year, ...r } of israelFormalFx())
		addFx('ILP', year, { ...r, source: 'michaely-fx', priority: 0.9, area: 'IL' });
	// Poland's official rates of 1946–1950, for the old złoty (sources/poland.ts).
	for (const { year, ...r } of polandOfficialFx())
		addFx('X-PLB', year, { ...r, source: 'pl-official-fx', priority: 0.9, area: 'PL' });
	// Brazil's central bank, where the IMF's series is 19% too high (sources/bcb-fx.ts).
	for (const { id, year, value } of await bcbFx())
		addFx(id, year, { value, source: 'bcb-fx', tier: 'A', priority: 0.9, area: 'bcb' });
	// The Eastern bloc's official rates, which the databases lack or get wrong (sources/german-yearbooks.ts).
	for (const { id, year, ...r } of germanYearbookFx())
		addFx(id, year, { ...r, priority: 0.9, area: 'stjb' });
	// Single years of the 1940s and 1950s, Taiwan's above all (sources/midcentury-fx.ts).
	for (const { id, year, ...r } of MIDCENTURY_FX)
		addFx(id, year, { ...r, priority: 0.9, area: 'midcentury' });
	// Uruguay 1945–59: the rate of trade, not the free market's (sources/uruguay-fx.ts).
	for (const { year, ...r } of URUGUAY_FX)
		addFx('X-UYN', year, { ...r, source: 'zunino-2009', priority: 0.9, area: 'UY' });
	// Years of 1914–45 that no database covers (sources/gap-years-fx.ts).
	for (const { id, year, ...r } of [
		...GAP_YEARS_FX,
		...R024_FX,
		...HAITI_FX,
		...TRANSNISTRIA_FX,
		...SOMALILAND_FX
	])
		addFx(id, year, { ...r, priority: 0.9, area: 'gap-years' });
	// Reinhart and Rogoff, only for years no other source has (sources/reinhart-fx.ts).
	for (const o of reinhartFx())
		addFx(o.id, o.year, {
			value: o.value,
			source: 'reinhart-parallel',
			tier: o.tier,
			priority: 7,
			area: 'reinhart',
			note: o.note
		});
	// A year just ended, from daily rates, until the databases have it (sources/frankfurter-years.ts, R-183).
	for (const { id, year, ...r } of FRANKFURTER_YEARS)
		addFx(id, year, { ...r, source: 'frankfurter-years', priority: 4.8, area: 'frankfurter' });
	// The alternative factors also reach further than any official average, for a few countries.
	ingestFx(
		wbDec
			.filter((o) => o.year >= DEC_RECENT && !DEC_NOT_RECENT.has(o.area))
			.map((o) => ({
				...o,
				unit: currencyOf(o.area, wbNewest)?.id,
				note: 'The official average isn’t published yet: this is the World Bank’s own estimate of the year’s rate.'
			})),
		'wb-dec-fx',
		5,
		() => 'C',
		published,
		{ detect: false, areaUnits: false }
	);
	// Clio up to 1956, with its IFS unit breaks undone (see clioUnitBreaks). From 1957 the
	// World Bank and BIS cover the same IFS data directly.
	ingestFx(
		clioUnitBreaks(clioUnits(cFx.filter((o) => o.year < 1957))),
		'clio-fx',
		4,
		(o) => (o.year >= 1900 ? 'B' : 'C'),
		() => false,
		{ detect: false }
	);

	// IMF par values for 1948–49, lowest priority: they fill currencies no market-rate source
	// covers, and elsewhere only serve as a cross-check.
	for (const p of imfPars())
		if (byId.has(p.id))
			addFx(p.id, p.year, {
				value: p.value,
				source: 'imf-par',
				tier: p.tier,
				priority: 6,
				area: 'imf-par',
				note: p.note
			});

	// Yugoslavia, which the databases lack from 1961 (sources/yugoslavia.ts).
	for (const { id, year, ...r } of yugoslavFx())
		addFx(id, year, { ...r, priority: 1.5, area: id === 'YUM' ? 'RS' : 'YU' });

	// Zimbabwe's parallel market (sources/hyperinflations.ts), where the official rate was nominal.
	for (const { id, year, value, source, note } of zwParallelYears())
		addFx(id, year, {
			value,
			source,
			tier: 'D',
			priority: 0.5,
			area: 'ZW',
			note
		});
	// Austria 1921, Hungary 1922–24, Poland 1922, China 1947, and what a dollar cost in Guinea-Bissau 1987–90
	// and Venezuela 2011–25.
	for (const { id, year, ...r } of [...INFLATION_FX, ...VE_PARALLEL_FX])
		addFx(id, year, { ...r, priority: 0.4 });
	// The market's yearly averages, where people paid more than the official rate (sources/market-years.ts).
	for (const { id, year, ...r } of MARKET_YEARS) addFx(id, year, { ...r, priority: 0.4 });

	// The gold mark's last months, so that 1914 isn't taken from the Papiermark's.
	addFx('X-DEG', 1914, {
		value: BERLIN_DOLLAR_GOLD_1914,
		source: 'reichsamt-1925',
		tier: 'B',
		priority: 1.5,
		area: 'DE',
		note: 'The average price of a dollar in Berlin from January to July.'
	});
	// The Papiermark's Berlin rate, the average price of a dollar (sources/germany.ts).
	for (const [y, value] of Object.entries(BERLIN_DOLLAR))
		addFx('X-DEP', Number(y), {
			value,
			source: 'reichsamt-1925',
			tier: 'B',
			priority: 1.5,
			area: 'DE',
			note:
				y === '1914'
					? 'The average price of a dollar in Berlin from August to December.'
					: 'The average price of a dollar in Berlin, from monthly averages.'
		});

	// Soviet Russia's paper money, 1918–1923, by its price in gold (sources/soviet.ts, R-096).
	for (const { id, year, value, tier, note } of SOVIET_FX)
		addFx(id, year, { value, source: 'arnold-1937', tier, priority: 1.5, area: 'RU', note });

	// Curated exclusions: values wrong in the source. Applied before the Clio check below, so
	// a known-bad Clio year doesn't count against Clio's other years.
	const excluded: string[] = [];
	for (const x of FX_EXCLUDE) {
		let n = 0;
		for (let y = x.years[0]; y <= x.years[1]; y++) {
			const cands = fxCandidates.get(x.id)?.get(y);
			if (!cands) continue;
			for (let i = cands.length - 1; i >= 0; i--) {
				if (x.source !== '*' && cands[i]!.source !== x.source) continue;
				if (x.keep && cands[i]!.source === x.keep) continue;
				cands.splice(i, 1);
				n++;
			}
		}
		if (n) excluded.push(`${x.id} ${x.years.join('–')} ${x.source} (${n} values): ${x.why}`);
	}
	// Drop a currency's Clio values if, where they overlap, they systematically disagree with a
	// higher-priority source by more than 2× (a unit Clio uses that we can't identify). Judged
	// separately for Clio's two eras: before 1952 (units of the time) and from 1952 (IMF-derived,
	// where a series with no earlier value can't have its restatement detected).
	const droppedClio: string[] = [];
	for (const [id, years] of fxCandidates) {
		for (const [lo, hi] of [
			[-Infinity, 1951],
			[1952, Infinity]
		] as const) {
			const ratios: number[] = [];
			for (const [y, cands] of years) {
				if (y < lo || y > hi) continue;
				const clio = cands.find((c) => c.source === 'clio-fx');
				const other = cands
					.filter((c) => c.source !== 'clio-fx')
					.sort((a, b) => a.priority - b.priority)[0];
				if (clio && other) ratios.push(Math.log(clio.value / other.value));
			}
			if (!ratios.length) continue;
			const median = ratios.sort((a, b) => a - b)[Math.floor(ratios.length / 2)]!;
			if (Math.abs(median) <= Math.log(2)) continue;
			droppedClio.push(
				`${id} ${lo < 0 ? 'before 1952' : 'from 1952'} (×${Math.exp(median).toPrecision(3)})`
			);
			for (const [y, cands] of years) {
				if (y < lo || y > hi) continue;
				const i = cands.findIndex((c) => c.source === 'clio-fx');
				if (i >= 0) cands.splice(i, 1);
			}
		}
	}
	for (const years of fxCandidates.values())
		for (const [y, c] of years) if (!c.length) years.delete(y);

	const fx: Record<CurrencyId, AnnualSeries> = {};
	const disagreements: string[] = [];
	const fxPoints = new Map<CurrencyId, Points>();
	for (const [id, years] of fxCandidates) {
		const points: Points = new Map();
		for (const [year, cands] of years) {
			const cur = byId.get(id);
			// Prefer the currency's own economy among union members, then source priority.
			cands.sort(
				(a, b) =>
					a.priority - b.priority ||
					Number(b.area === cur?.economy) - Number(a.area === cur?.economy)
			);
			const best = cands[0]!;
			for (const c of cands.slice(1)) {
				if (c.source === best.source) continue;
				const diff = Math.abs(c.value / best.value - 1);
				if (diff > 0.05)
					disagreements.push(
						`${id} ${year}: ${best.source} ${sig(best.value)} vs ${c.source} ${sig(c.value)} (${(diff * 100).toFixed(0)}%)`
					);
			}
			const point = {
				value: best.value,
				source: best.source,
				tier: best.tier,
				...(best.note ? { note: best.note } : {})
			};
			// A quoted control period, else (1946–98) a parallel premium over 10% on an official rate.
			const economy = byId.get(id)?.economy;
			const issuer = economy && /^[A-Z]{2}$/.test(economy) ? economy : undefined;
			const official =
				['wb-fx', 'bis-fx', 'imf-fx', 'imf-par', 'bcb-fx'].includes(best.source) ||
				(best.source === 'clio-fx' && year >= 1950);
			// The Federal Reserve's are quotations in New York, some of them free ones (the franc of 1948–49),
			// and Clio Infra's before 1950 are mixed: only a wide gap counts against these.
			const quotation =
				year >= 1946 && ['clio-fx', 'fed-bms-1941-1970'].includes(best.source) && !official;
			// Not on a market rate, or an estimate of one.
			const quoted = isMarketRate(id, year, best.source) ? undefined : exchangeControl(id, year);
			const premium =
				!quoted && issuer && (official || quotation)
					? parallelPremium(
							issuer,
							year,
							best.value,
							unitsOf(id),
							quotation ? PREMIUM_ALONE : PREMIUM_THRESHOLD
						)
					: undefined;
			// The datasets behind a premium rating appear among the sources, like those of values.
			if (premium) for (const s of ['reinhart-parallel', 'irr-unified']) srcIdx(s);
			const control = quoted ?? premium;
			if (control) downgrade(point, 'C', control);
			const collapse = FX_COLLAPSES.find((x) => x.id === id && within(x.years, year));
			if (collapse) downgrade(point, 'D', collapse.note);
			const basis = FX_BASIS.find((x) => x.id === id && within(x.years, year));
			if (basis) downgrade(point, basis.tier, `${basis.note} ${citeText(basis.cite)}.`);
			points.set(year, point);
		}
		fxPoints.set(id, points);
	}
	fxPoints.set(
		'USD',
		new Map(
			Array.from({ length: 2030 - 1790 }, (_, i) => [
				1790 + i,
				{ value: 1, source: 'definition', tier: 'A' as Tier }
			])
		)
	);

	// Legacy denominations after a fixed-ratio changeover (DEM 1999–2002 = EUR × 1.95583).
	for (const l of LINEAGE) {
		const from = byId.get(l.from);
		const to = fxPoints.get(l.to);
		// A link shown but not converted through makes no denomination of the one money in the
		// other; nor does one that carries prices only (the Spanish dollar to the US dollar, which
		// it outlived: it keeps its silver, R-093).
		if (l.informational || l.pricesForward) continue;
		if (!from || !to || leftOut(from.issuers[0] ?? '', linkYear(l))) continue;
		// The new money's first rate is for the months after these two had collapsed and ended. The
		// Polish złoty's link is the prices' 100:3, but its notes went at 100:1 (R-024). The old Taiwan
		// dollar's rate for 1946 is June to December's, after the Taiwanese yen (R-011). Kuwait left the
		// Gulf rupee in 1961 and kept its dinar's gold value in 1967, when Oman's rupee fell with sterling (R-113).
		// The Lithuanian auksinas was 175 to the litas in October 1922 only, and 850 by December (R-014).
		if (
			['X-DER', 'X-GRR', 'X-HUP', 'X-LTA', 'X-PLB', 'X-TWY'].includes(l.from) ||
			l.lastDayOnly ||
			l.leftEarly
		)
			continue;
		const pts = fxPoints.get(l.from) ?? new Map();
		for (let y = linkYear(l); y <= (from.validTo ?? linkYear(l)); y++) {
			const t = to.get(y);
			if (t && !pts.has(y))
				pts.set(y, {
					value: t.value * l.ratio,
					source: t.source,
					tier: worstTier([t.tier, l.tier]),
					note: `Derived from the ${code(l.to)} rate at the fixed ratio 1 ${code(l.to)} = ${num(l.ratio)} ${code(l.from)} (${code(l.from)} was then a denomination of ${code(l.to)}).`
				});
		}
		if (pts.size) fxPoints.set(l.from, pts);
	}

	// Clio Infra's rates to the pound, where there is none to the dollar.
	const clioPound = await clioPoundFx();
	for (const p of CLIO_POUND) {
		const pts = fxPoints.get(p.id) ?? new Map();
		for (let y = p.years[0]; y <= p.years[1]; y++) {
			const v = clioPound.get(p.area)?.get(y);
			const gbp = fxPoints.get('GBP')!.get(y);
			if (!v || !gbp || pts.has(y)) continue;
			pts.set(y, {
				value: gbp.value * (p.rate?.(v) ?? v),
				source: 'clio-gbp',
				tier: worstTier([gbp.tier, y >= 1900 ? 'B' : 'C']),
				note: `From the rate to the pound sterling, and the pound’s to the dollar.${p.note ? ` ${p.note}` : ''}${p.cite ? ` ${citeText(p.cite)}.` : ''}${y >= 1862 && y <= 1878 ? ' These are paper dollars, which weren’t exchanged for gold from 1862 to 1878.' : ''}`
			});
		}
		if (pts.size) fxPoints.set(p.id, pts);
	}

	// Market rates before 1800, beside the metal (R-054): read only by the exchange-rate methods.
	const market: NonNullable<History['market']> = {};
	// Units per pound, as anchors in the pound: before 1789 the pound has no rate to the dollar.
	for (const p of MARKET_POUND) {
		const anchors: SeriesAnchor[] = [];
		for (const [from, to] of p.years)
			for (let y = from; y <= to; y++) {
				const v = clioPound.get(p.area)?.get(y);
				const r = v === undefined ? undefined : p.rate(v, y);
				if (r === undefined) continue;
				anchors.push({
					year: y,
					span: 0,
					value: sig(r),
					tier: 'C',
					source: srcIdx('clio-gbp'),
					note: noteIdx(`A market rate, to the pound sterling: ${p.note(y)}`)
				});
			}
		if (anchors.length)
			market[p.id] = { start: anchors[0]!.year, values: [], segments: [], anchors, hub: 'GBP' };
	}
	// Currencies pegged to one with a market rate take the same rate times the peg, so the two stay at
	// their par under every method (the livres of Saint-Domingue and New France to the livre tournois, R-024, R-129).
	for (const [id, base, rows] of [
		['X-HTL', 'X-XLT', SAINT_DOMINGUE],
		['X-CAL', 'X-XLT', NEW_FRANCE]
	] as const) {
		const b = market[base];
		if (!b) continue;
		const anchors: SeriesAnchor[] = [];
		for (const r of rows)
			for (let y = r.years[0]; y <= r.years[1]; y++) {
				const a = b.anchors!.find((x) => x.year === y);
				if (!a) continue;
				anchors.push({
					year: y,
					span: 0,
					value: sig(a.value * r.units),
					tier: worstTier([a.tier, r.tier]),
					source: a.source,
					note: noteIdx(
						`${r.note} ${citeText(r.cite)} The livre tournois at its market rate, London’s rate on Paris (Denzel, via Clio Infra).`
					)
				});
			}
		if (anchors.length)
			market[id] = { start: anchors[0]!.year, values: [], segments: [], anchors, hub: b.hub };
	}

	// England's barley about 1270, where the Near East's hands over to its prices (handover.ts, R-179).
	const barley = (await englishBarley()).map(({ source, note, value, ...b }): SeriesAnchor => ({
		...b,
		span: 0,
		value: sig(value),
		source: srcIdx(source),
		note: noteIdx(note)
	}));
	market['X-XBL'] = {
		start: barley[0]!.year,
		values: [],
		segments: [],
		anchors: barley,
		hub: 'GBP'
	};

	const wheat = await wheatRatios();
	// Today's day of work, through the same last year as wheat's prices.
	const wages = wageRatios(Math.max(...wheat.map((w) => w.year)));
	const bullion = [
		...(await bullionRatios()),
		...wheat,
		...(await barleyRatios()),
		...(await riceRatios()),
		...livestockRatios(),
		...wages
	];
	// CONFEDERATE_FX last: it is quoted in gold, whose own rates come from `bullion`.
	for (const p of [
		...LON_CROSS,
		...GAP_YEARS_CROSS,
		...R024_CROSS,
		...SEEMHN_FX,
		...R014_CROSS, // after SEEMHN_FX, which has the drachma
		...ARGENTINA_FX,
		...SILVER_FX,
		...HONG_KONG_FX,
		...bullion,
		...CONFEDERATE_FX,
		...PH_OCC_FX,
		...MY_OCC_FX,
		...MM_OCC_FX,
		...HK_OCC_FX,
		...SIBERIA_FX,
		...CIVIL_WAR_FX,
		...ID_OCC_FX,
		...DANZIG_FX,
		...R174_CROSS // after `bullion`: the riyal's rates are in gold
	]) {
		const pts = fxPoints.get(p.id) ?? new Map();
		const to = p.to === 'USD' ? { value: 1, tier: 'A' as Tier } : fxPoints.get(p.to)?.get(p.year);
		if (!to || pts.has(p.year)) continue;
		pts.set(p.year, {
			value: to.value * p.ratio,
			source: p.source,
			tier: worstTier([to.tier, p.tier ?? 'B']),
			note: p.note
		});
		fxPoints.set(p.id, pts);
	}

	// Before the pegs, so that money fixed to one of these follows it.
	for (const p of R174_REPLACE) {
		const pts = fxPoints.get(p.id);
		if (!pts?.has(p.year)) throw new Error(`${p.id} ${p.year}: no rate to replace`);
		pts.set(p.year, { value: p.ratio, source: p.source, tier: p.tier!, note: p.note });
	}

	for (const p of ISK_PER_POUND) {
		const pts = fxPoints.get('ISJ')!;
		for (let y = p.years[0]; y <= p.years[1]; y++) {
			const gbp = fxPoints.get('GBP')!.get(y);
			if (gbp && !pts.has(y))
				pts.set(y, {
					value: gbp.value * p.rate,
					source: 'lon-fx-1941-42',
					tier: worstTier([gbp.tier, 'B']),
					note: p.note
				});
		}
	}

	// Cited pegs, for years no source covers (curation.ts).
	const fillPegs = () => {
		for (const p of FX_PEGS) {
			const to = fxPoints.get(p.to);
			const pts = fxPoints.get(p.id) ?? new Map();
			for (let y = p.years[0]; y <= p.years[1]; y++) {
				const t = to?.get(y);
				if (!t || pts.has(y)) continue;
				pts.set(y, {
					value: t.value * p.ratio,
					source: t.source,
					tier: worstTier([t.tier, p.tier ?? 'B']),
					note: [p.note, ...[p.cite, ...(p.also ?? [])].map(citeText)].join(' ')
				});
			}
			if (pts.size) fxPoints.set(p.id, pts);
		}
	};
	fillPegs();

	// Short gaps with the same rate on both sides: currencies were mostly held fixed then.
	for (const [id, pts] of fxPoints) {
		const years = [...pts.keys()].sort((a, b) => a - b);
		years.forEach((b, i) => {
			const a = years[i - 1];
			if (a === undefined || b - a < 2 || b - a - 1 > STEADY_GAP) return;
			if (a < STEADY_YEARS[0] || b > STEADY_YEARS[1]) return;
			if (OCCUPIED.has(id) && a < 1945) return;
			const [p, q] = [pts.get(a)!, pts.get(b)!];
			if (Math.abs(Math.log(p.value / q.value)) > Math.log(STEADY_MOVE)) return;
			steady.push(`${id} ${a + 1}-${b - 1}: ${num(p.value)} → ${num(q.value)}`);
			for (let y = a + 1; y < b; y++)
				pts.set(y, {
					value: p.value,
					source: p.source,
					tier: worstTier([p.tier, q.tier, 'C']),
					note: `No source has a rate for this year. It is taken as unchanged, because ${a}’s and ${b}’s are the same (within 2%) and official rates were mostly fixed then.`
				});
		});
	}
	// Again, for currencies fixed to one the gaps were just filled in.
	fillPegs();
	// After the pegs: the yen of 1943–45 and the mark of 1945, not the money tied to them by decree.
	for (const p of R174_LATE) {
		const pts = fxPoints.get(p.id)!;
		if (pts.has(p.year)) throw new Error(`${p.id} ${p.year} has a rate already`);
		pts.set(p.year, { value: p.ratio, source: p.source, tier: p.tier!, note: p.note });
	}

	// Also after them: notes in Switzerland, 1941–44. Money fixed to one of these keeps its dollar rate, and
	// its fixed rate is kept for converting between the two (SeriesAnchor.ownHub).
	const links = new Map<CurrencyId, (SeriesAnchor & { hub: CurrencyId })[]>();
	for (const [id, base] of Object.entries(R174_LINKS))
		for (let year = 1941; year <= 1944; year++) {
			if (R174_OWN.some((x) => x.id === id && x.hub === base && year >= x.years[0])) continue;
			const p = fxPoints.get(id)?.get(year);
			const b = fxPoints.get(base)!.get(year)!;
			if (!p) continue;
			links.set(id, [
				...(links.get(id) ?? []),
				{
					year,
					span: 0,
					value: sig(p.value / b.value),
					tier: p.tier,
					source: srcIdx(p.source),
					...(p.note ? { note: noteIdx(p.note) } : {}),
					hub: base,
					ownHub: true
				}
			]);
		}
	for (const { id, hub, years, value, source, note } of R174_OWN)
		for (let year = years[0]; year <= years[1]; year++)
			links.set(id, [
				...(links.get(id) ?? []),
				{
					year,
					span: 0,
					value: sig(value),
					tier: 'C',
					source: srcIdx(source),
					note: noteIdx(note),
					hub,
					ownHub: true
				}
			]);
	for (const p of R174_NOTES) {
		const pts = fxPoints.get(p.id)!;
		if (!pts.has(p.year)) throw new Error(`${p.id} ${p.year}: no rate to replace`);
		pts.set(p.year, { value: p.ratio, source: p.source, tier: p.tier, note: p.note });
	}

	// CPI per economy.
	const economies = new Set(
		catalog.currencies.map((c) => c.economy).filter((e): e is EconomyId => !!e)
	);
	const wbC = byArea(wbCpi);
	const deflators = byArea(wbDeflator);
	const bisC = byArea(bCpi);
	const clioC = byArea(cInfl);
	// Turkey's rates to 1801 give way to Pamuk's index, which they follow (R-041).
	for (const y of [...clioC.get('TR')!.keys()]) if (y <= ISTANBUL_JOIN) clioC.get('TR')!.delete(y);
	// Spain's rates to 1800 give way to New Castile's prices, whose table they follow from 1801 (R-152).
	for (const y of [...clioC.get('ES')!.keys()]) if (y <= CASTILE_TO) clioC.get('ES')!.delete(y);
	const castile = castilePrices(await vellonMaravedi());
	clioC.set('TR', redatedTurkey(clioC.get('TR')!));
	// Rates that Clio Infra has in the wrong year (R-156).
	for (const e of Object.keys(CLIO_MOVED)) clioC.set(e, redated(e, clioC.get(e)!));
	clioC.get('IE')!.delete(IE_DROPPED);
	const weoC = byArea(weo);
	const weoFiscal = new Set(weo.filter((o) => o.fiscal).map((o) => o.area));
	const cpi: Record<EconomyId, AnnualSeries> = {};
	const cpiPoints = new Map<EconomyId, Points>();
	/** Breaks declared by CPI_SPLITS (curation.ts), on top of CPI_BREAKS. */
	const curatedBreaks = new Map<EconomyId, number[]>();
	/** Breaks nothing bridges. */
	const breaksOf = (e: EconomyId) =>
		[...(CPI_BREAKS[e] ?? []), ...(curatedBreaks.get(e) ?? [])].filter(
			(y) => CPI_JOINS[e]?.at !== y
		);
	/** English prices before Clio Infra's start (sources/allen-unger.ts). */
	const medievalGB = await englishPrices();
	/** Japan's prices before the yen (sources/allen-unger.ts). */
	const japan = await japanPrices();
	/** Paris's prices before Clio Infra's France (sources/allen-unger.ts). */
	const paris = await parisPrices();
	/** The UK's prices 1660–1870 follow Clio Infra's rates, not BIS's (see below). */
	const [GB_CLIO_FROM, GB_CLIO_TO] = [GB_LONDON.years[0], 1870];
	/** The UK from 1950: the ONS's own CPI, not the World Bank's (sources/ons.ts). */
	const ukCpi = await onsCpi();
	for (const e of economies) {
		if (e === 'EA') continue;
		const base: Points = new Map();
		for (const [y, v] of wbC.get(e) ?? []) base.set(y, { value: v, source: 'wb-cpi', tier: 'A' });
		const bis = bisC.get(e);
		if (bis) {
			if (!base.size)
				for (const [y, v] of bis)
					base.set(y, { value: v, source: 'bis-cpi', tier: y >= 1960 ? 'A' : 'B' });
			else splice(base, bis, 'bis-cpi', (y) => (y >= 1960 ? 'A' : 'B'));
		}
		if (e === 'GB') {
			// 1771–1870: Clio Infra's yearly rates, not BIS's level. BIS's UK series rises 1.17-fold
			// over 1770–1870, where Clio's rises 1.54-fold and Feinstein's (in the Bank of England's
			// long-run data, used only to check) 1.55-fold. Chained back from BIS's 1870.
			// 1661–1770: the same rates, for another reason (GB_LONDON).
			const rates = clioC.get('GB')!;
			let v = base.get(GB_CLIO_TO)!.value;
			for (let y = GB_CLIO_TO; y > GB_CLIO_FROM; y--) {
				const r = rates.get(y);
				if (r === undefined) throw new Error(`Clio Infra: no UK inflation for ${y}`);
				v /= 1 + r / 100;
				base.set(y - 1, {
					value: v,
					source: 'clio-cpi',
					tier: y - 1 <= GB_LONDON.years[1] ? 'C' : 'B',
					note:
						y - 1 <= GB_LONDON.years[1]
							? GB_LONDON.note
							: 'Clio Infra’s yearly inflation rates for 1771–1870, in place of the BIS series, which shows a quarter less inflation over that century than Clio’s or Feinstein’s.'
				});
			}
			// Linked to what comes before (BIS) at the ONS's first year, and replacing it from there.
			const link = base.get(ONS_FROM)!.value / ukCpi.get(ONS_FROM)!.value;
			for (const y of [...base.keys()]) if (y >= ONS_FROM) base.delete(y);
			for (const [y, p] of ukCpi)
				base.set(y, { value: p.value * link, source: 'ons-cpi', tier: p.tier });
		}
		// Official rates for years the World Bank has wrong (R-001, R-115); later years keep their growth.
		for (const official of [CPI_RATES[e] ?? []].flat()) {
			const years = Object.keys(official.rates).map(Number);
			const [first, last] = [Math.min(...years), Math.max(...years)];
			const was = base.get(last);
			if (!was) throw new Error(`${e}: no prices to chain official rates on`);
			// Rates from before the index begins are chained back from their last year instead.
			if (!base.has(first - 1))
				base.set(first - 1, {
					value: years.reduce((x, y) => x / (1 + official.rates[y]! / 100), was.value),
					source: official.source,
					tier: official.tier,
					note: official.note
				});
			let v = base.get(first - 1)!.value;
			for (let y = first; y <= last; y++) {
				v *= 1 + official.rates[y]! / 100;
				base.set(y, {
					value: v,
					source: official.source,
					tier: official.tier,
					note: official.note
				});
			}
			for (const [y, p] of base)
				if (y > last) base.set(y, { ...p, value: (p.value * v) / was.value });
		}
		// An economy no database covers: a yearbook run marked `seed` is the base, extended below.
		// Years left out go first, so they neither block the seed nor anchor a chain through them.
		for (const y of [...base.keys()]) if (noPrices(e, y)) base.delete(y);
		const seed = YEARBOOK_CPI.find((x) => x.area === e && x.seed);
		if (seed && !base.size)
			for (const [y, v] of Object.entries(seed.values)) {
				const source = seed.sourceOf?.(Number(y)) ?? seed.source;
				base.set(Number(y), {
					value: v,
					source,
					tier: seed.tier(Number(y)),
					note: [`Source: ${SHORT[source]}, ${seed.where}.`, seed.scope?.(Number(y))]
						.filter(Boolean)
						.join(' ')
				});
			}
		const own = Math.min(...base.keys());
		const joined = DEFLATOR_BEFORE.has(e) ? deflators.get(e)?.get(own) : undefined;
		if (joined)
			for (const [y, value] of deflators.get(e)!)
				if (y < own)
					base.set(y, {
						value: (value * base.get(own)!.value) / joined,
						source: 'wb-deflator',
						tier: 'C',
						note: `No index was kept this year: it began in January 1961. These are the prices of everything the economy produces (the GDP deflator), joined to it. American prices would put the year 0.1% lower. ${citeText(BERMUDA_NO_INDEX)}`
					});
		// Places without a consumer price index: the prices of everything the economy produces.
		if (!base.size && DEFLATOR_ONLY.has(e))
			for (const [y, value] of deflators.get(e) ?? [])
				base.set(y, {
					value,
					source: 'wb-deflator',
					tier: 'C',
					note: 'Not a consumer price index: these are the prices of everything the economy produces (the GDP deflator), which can move differently from what households pay.'
				});
		const printed = CLIO_REPLACED[e] ?? [];
		const { rates: withUN, blank } = withPrinted(clioC.get(e), printed);
		const clio = clioC.get(e) && withUN;
		if (clio && base.size) {
			// Clio's export leaves zero-inflation years blank (checked against BIS: the blanks fall on
			// years of 0.00%), so gaps of up to two years are filled with 0%. Everything that depends
			// on such an assumption is rated C.
			const filled = new Map(clio);
			const assumed: number[] = [];
			const years = [...clio.keys()].sort((a, b) => a - b);
			for (let i = 1; i < years.length; i++) {
				const gap = years[i]! - years[i - 1]! - 1;
				// Not in war years or next to high inflation, where a blank means "unrecorded"
				// (Hungary 1946), not 0%: leave the gap.
				const calm =
					Math.abs(clio.get(years[i - 1]!)!) <= CALM_INFLATION &&
					Math.abs(clio.get(years[i]!)!) <= CALM_INFLATION;
				if (gap >= 1 && gap <= 2 && calm)
					for (let y = years[i - 1]! + 1; y < years[i]!; y++) {
						filled.set(y, 0);
						assumed.push(y);
					}
			}
			const lo = Math.min(...base.keys());
			const hi = Math.max(...base.keys());
			const assumedFor = (y: number) =>
				assumed.filter((a) => (y < lo ? a > y && a <= lo : y > hi ? a > hi && a <= y : false));
			// One note per side of the chain, listing every 0% assumption it crosses.
			const chainNote = (side: 'start' | 'end') => {
				const id = base.get(side === 'start' ? lo : hi)!.source;
				const src = SHORT[id] ?? id;
				const used = assumed.filter((a) => (side === 'start' ? a <= lo : a > hi));
				const head = `Extended year by year with Clio Infra's annual inflation rates from the ${side} of ${src.startsWith('the ') ? src : `the ${src}`} index.`;
				if (!used.length) return head;
				const shown =
					used.length > 6
						? `${used.slice(-6).join(', ')} and ${used.length - 6} earlier`
						: used.join(', ');
				return `${head} Clio Infra's data is blank in ${used.length} of those years (${shown}); they are taken as 0% inflation, since its blanks match 0% years in BIS data.`;
			};
			const loNote = chainNote('start');
			const hiNote = chainNote('end');
			extendWithRates(
				base,
				filled,
				'clio-cpi',
				(y) => (assumedFor(y).length || y < 1900 ? 'C' : 'B'),
				(y) => (y < lo ? loNote : hiNote)
			);
			for (const { source, index, note, tier } of printed) {
				const years = Object.keys(index).map(Number);
				// Where nothing comes before it, a run's first year is its own too.
				const start = base.get(years[0]!);
				if (start?.source === 'clio-cpi' && !base.has(years[0]! - 1))
					base.set(years[0]!, { ...start, source, note, tier: tier ?? start.tier });
				for (const y of years.slice(1)) {
					const p = base.get(y)!;
					if (p.source === 'clio-cpi') base.set(y, { ...p, source, note, tier: tier ?? p.tier });
					// The year itself is another source's; only the step to it is the yearbook's.
					else {
						const before = base.get(y - 1)!;
						if (before.note !== note)
							base.set(y - 1, { ...before, note: [note, before.note].filter(Boolean).join(' ') });
					}
				}
			}
			for (const y of blank) base.delete(y);
			if (e === 'TR')
				for (let y = TR_MOVED[0]; y <= TR_MOVED[1]; y++)
					base.set(y, { ...base.get(y)!, note: TR_NOTE });
			if (CLIO_MOVED[e]) {
				const [from, to] = movedYears(e);
				for (let y = from; y <= to; y++) {
					const p = base.get(y)!;
					if (p.source === 'clio-cpi')
						base.set(y, { ...p, note: [p.note, CLIO_MOVED[e].note].filter(Boolean).join(' ') });
				}
			}
		}
		// A run before the main series, kept apart by a break (CPI_BREAKS) or chained to it: the
		// yearbook's values, extended with Clio Infra's rates within the years `separate` allows.
		const addSeparate = (yb: YearbookCpi) => {
			const [from, to] = yb.separate!;
			if (yb.replaces) for (let y = yb.replaces[0]; y <= yb.replaces[1]; y++) base.delete(y);
			const name = SHORT[yb.source];
			const ys = Object.keys(yb.values)
				.map(Number)
				.sort((a, b) => a - b);
			// A second entry for the same run is chained to the first at their latest common year.
			const common = ys.filter((y) => base.has(y) && y < (CPI_BREAKS[e]?.[0] ?? Infinity));
			const at = common.at(-1);
			const scale = at === undefined ? 1 : base.get(at)!.value / yb.values[at]!;
			for (const y of ys)
				if (!base.has(y) || at === undefined)
					base.set(y, {
						value: yb.values[y]! * scale,
						source: yb.source,
						tier: yb.tier(y),
						note: [
							at === undefined
								? undefined
								: `Chained to ${SHORT[base.get(at)!.source] ?? base.get(at)!.source} at ${at}.`,
							`Source: ${name}, ${yb.where}.`,
							yb.replaces && y >= yb.replaces[0] ? yb.replaced : undefined,
							yb.scope?.(y)
						]
							.filter(Boolean)
							.join(' ')
					});
			const note = (side: string, assumed: boolean) =>
				`Extended year by year with Clio Infra's annual inflation rates from the ${side} of ${name}'s index (Clio Infra follows the same index where both have data).` +
				(assumed
					? ' Clio Infra is blank this year; taken as 0% inflation between calm neighbouring years.'
					: '');
			// Clio's rate for `y`; a single blank between calm years is 0% (as in the main series).
			const rate = (y: number): { r: number; assumed: boolean } | undefined => {
				const r = clio?.get(y);
				if (r !== undefined) return { r, assumed: false };
				const a = clio?.get(y - 1);
				const b = clio?.get(y + 1);
				return a !== undefined &&
					b !== undefined &&
					Math.abs(a) <= CALM_INFLATION &&
					Math.abs(b) <= CALM_INFLATION
					? { r: 0, assumed: true }
					: undefined;
			};
			const tierOf = (y: number, assumed: boolean): Tier => (assumed || y < 1900 ? 'C' : 'B');
			// Years another separate entry for this economy supplies are left to it (Budapest
			// 1925–29 from the 1931/32 yearbook, not Clio's rates).
			const claimed = new Set(
				YEARBOOK_CPI.filter((x) => x.area === e && x.separate && x !== yb).flatMap((x) =>
					Object.keys(x.values).map(Number)
				)
			);
			for (let y = ys[0]!; y > from; y--) {
				const g = rate(y);
				if (!g || claimed.has(y - 1)) break;
				base.set(y - 1, {
					value: base.get(y)!.value / (1 + g.r / 100),
					source: 'clio-cpi',
					tier: tierOf(y - 1, g.assumed),
					note: note('start', g.assumed)
				});
			}
			for (let y = ys.at(-1)! + 1; y <= to; y++) {
				const g = rate(y);
				if (!g || claimed.has(y)) break;
				base.set(y, {
					value: base.get(y - 1)!.value * (1 + g.r / 100),
					source: 'clio-cpi',
					tier: tierOf(y, g.assumed),
					note: note('end', g.assumed)
				});
			}
		};
		const separate = YEARBOOK_CPI.filter((x) => x.area === e && x.separate);
		separate.filter((x) => !x.late).forEach(addSeparate);
		// Taiwan's own index (R-023), ahead of the IMF's.
		if (e === 'TW')
			for (const [y, value] of Object.entries(DGBAS_CPI))
				base.set(Number(y), {
					value,
					source: 'dgbas-cpi',
					tier: Number(y) <= DGBAS_URBAN_TO ? 'B' : 'A',
					...(Number(y) <= DGBAS_URBAN_TO ? { note: DGBAS_URBAN_NOTE } : {})
				});
		// Gaps no other source fills: the IMF World Economic Outlook (1980 on).
		const weoE = weoC.get(e) && new Map([...weoC.get(e)!].filter(([y]) => !noPrices(e, y)));
		if (weoE && !base.size) {
			for (const [y, value] of weoE)
				base.set(y, { value, source: 'imf-weo', tier: 'B', note: WEO_ONLY });
		} else if (weoE) extendWithWeo(e, base, weoE, weoFiscal.has(e));
		// Indices that stop early, carried on from another source, ahead of the WEO (R-009).
		const tail = CPI_TAILS[e];
		if (tail) {
			const at = Math.min(...Object.keys(tail.values).map(Number));
			const from = base.get(at)!;
			for (const [k, v] of Object.entries(tail.values)) {
				const y = Number(k);
				if (y > at)
					base.set(y, {
						value: (v * from.value) / tail.values[at]!,
						source: tail.sourceOf?.(y) ?? tail.source,
						tier: tail.tier(y),
						note: [
							tail.lead ??
								`${SHORT[from.source] ?? from.source}’s index stops in ${at}; carried on with ${SHORT[tail.source]}’s, chained at ${at}.`,
							tail.note(y)
						]
							.filter(Boolean)
							.join(' ')
					});
			}
		}
		// Taiwan before that index: what households' purchases cost, from the national accounts.
		if (e === 'TW') {
			const at = Math.min(...base.keys());
			const scale = base.get(at)!.value / TAIWAN_DEFLATOR[at]!;
			for (const [y, v] of Object.entries(TAIWAN_DEFLATOR))
				if (Number(y) < at)
					base.set(Number(y), {
						value: v * scale,
						source: 'pwt-na',
						tier: 'C',
						note: `Before ${at}, prices are the household consumption deflator from Penn World Table 11.0’s national accounts, not a consumer price index; chained at ${at}.`
					});
			// Before the national accounts: Taipei's wholesale prices (R-174).
			const from = Math.min(...base.keys());
			const taipei = base.get(from)!.value / TAIPEI_PRICES[from]!.value;
			for (const [y, p] of Object.entries(TAIPEI_PRICES))
				if (Number(y) < from) base.set(Number(y), { ...p, value: p.value * taipei });
		}
		// England before 1500: an index of goods' prices in pence, chained over the years both cover.
		if (e === 'GB') chainMedievalGB(base, medievalGB);
		if (e === 'JP') japanBeforeYen(base, japan);
		if (e === 'FR') parisBeforeClio(base, paris);
		if (weoE && WEO_TAIL.includes(e)) {
			const end = Math.max(...base.keys());
			const scale = base.get(end)!.value / weoE.get(end)!;
			const note = `${SHORT[base.get(end)!.source]} stops in ${end}; extended with ${SHORT['imf-weo']}’s index, chained at ${end}.`;
			for (const [y, v] of weoE)
				if (y > end) base.set(y, { value: v * scale, source: 'imf-weo', tier: 'B', note });
		}
		// Djibouti's 1990s figures are an expatriate index (IMF Country Report 96/44): a proxy.
		const expat = (y: number) => e === 'DJ' && y < 2000;
		if (weoE && base.size)
			fillGaps(
				base,
				weoE,
				'imf-weo',
				(y) => (expat(y) || weoFiscal.has(e) ? 'C' : 'B'),
				(y) => (expat(y) ? EXPAT : weoFiscal.has(e) ? WEO_FISCAL : undefined)
			);
		// Then printed UN yearbooks, for years no database has.
		// Entries citing the IMF World Economic Outlook take its values from the dataset.
		const entries = YEARBOOK_CPI.filter((x) => x.area === e && !x.seed && !x.separate).map((x) =>
			x.source === 'imf-weo' ? { ...x, values: Object.fromEntries(weoE ?? []) } : x
		);
		for (const yb of entries) {
			const joined = yb.joinAt === undefined ? undefined : base.get(yb.joinAt);
			// Years the yearbook replaces (the database values are wrong), then filled like gaps.
			if (yb.replaces) for (let y = yb.replaces[0]; y <= yb.replaces[1]; y++) base.delete(y);
			// Chained at the year after the run only; the years before it are moved to join the
			// yearbook (the database's level across the run is wrong, its changes either side right).
			if (yb.chain === 'end' && yb.replaces) {
				const [r0, r1] = yb.replaces;
				const at = yb.joinAt ?? r1 + 1;
				const anchor = joined ?? base.get(at);
				if (!anchor || !yb.values[at])
					throw new Error(`${e} ${yb.source}: nothing to chain at ${at}`);
				const scale = anchor.value / yb.values[at];
				const name = SHORT[yb.source];
				const by = SHORT[anchor.source] ?? anchor.source;
				for (let y = r0; y <= r1; y++) {
					const v = yb.values[y];
					if (!v) throw new Error(`${e} ${yb.source}: no value for ${y}`);
					base.set(y, {
						value: v * scale,
						source: yb.source,
						tier: yb.tier(y),
						note: [
							`${r0 === r1 ? `${r0} uses` : `${r0}–${r1} use`} ${name}'s index, chained to ${by} at ${at}. Source: ${name}, ${yb.where}.`,
							yb.replaced,
							yb.scope?.(y)
						]
							.filter(Boolean)
							.join(' ')
					});
				}
				const join = r0 - 1;
				const old = base.get(join);
				if (yb.values[join] && old) {
					const f = (yb.values[join] * scale) / old.value;
					const why = `Moved (×${f.toPrecision(3)}) to join ${name}'s index at ${join}, which links them to the later years; the year-to-year changes are unchanged.`;
					for (const [y, p] of base)
						if (y <= join)
							base.set(y, { ...p, value: p.value * f, note: p.note ? `${p.note} ${why}` : why });
				}
				continue;
			}
			if (base.size)
				fillGaps(
					base,
					new Map(Object.entries(yb.values).map(([y, v]) => [Number(y), v])),
					yb.source,
					yb.tier,
					(y) =>
						[`Source: ${SHORT[yb.source]}, ${yb.where}.`, yb.replaced, yb.scope?.(y)]
							.filter(Boolean)
							.join(' '),
					!!yb.replaces,
					yb.empty
				);
			// A replaced run at the start of the series: chained to the first year left.
			const first = Math.min(...base.keys());
			const at = yb.values[first];
			if (yb.replaces && at && yb.replaces[1] === first - 1) {
				const by = SHORT[base.get(first)!.source] ?? base.get(first)!.source;
				for (let y = first - 1; yb.values[y] && y >= yb.replaces[0]; y--)
					base.set(y, {
						value: (base.get(first)!.value * yb.values[y]!) / at,
						source: yb.source,
						tier: yb.tier(y),
						note: [
							`Filled with ${SHORT[yb.source]}'s index, chained to ${by} at ${first}. Source: ${SHORT[yb.source]}, ${yb.where}.`,
							yb.replaced,
							yb.scope?.(y)
						]
							.filter(Boolean)
							.join(' ')
							.replace(/^./, (c) => c.toUpperCase())
					});
			}
		}
		separate.filter((x) => x.late).forEach(addSeparate);
		for (const y of [...base.keys()]) if (noPrices(e, y)) base.delete(y);
		// China 1950–77: the official consumer price index, joined to BIS at 1978 (R-019). Clio's
		// figures for 1962–77 are replaced; 1937–47 is the national retail
		// index (R-078), joined to 1950 by CPI_JOINS; 1948 and 1949 have months only.
		if (e === 'CN') {
			const join = base.get(CC_JOIN)!.value / CC_CPI[CC_JOIN]!;
			for (const [y, index] of Object.entries(CC_CPI))
				if (Number(y) < CC_JOIN)
					base.set(Number(y), {
						value: index * join,
						source: 'nbs-compendium',
						tier: 'A',
						note: CC_NOTE
					});
			for (const [y, value] of Object.entries(CN_RETAIL))
				base.set(Number(y), {
					value,
					source: 'china-handbook-1950',
					tier: 'C',
					note: CN_RETAIL_NOTE
				});
		}
		repairCpi(e, base);
		doubtCpi(e, base);
		// The earlier run of Poland is added further down, and joined there.
		if (e !== 'PL') joinRuns(e, base);
		if (e === 'BG') bulgaria1948(base);
		const splits = splitCpi(e, base);
		// Italy 1895–1901, blank in Clio Infra: Istat's index, scaled to Clio's 1902 (R-020).
		if (e === 'IT') {
			const scale = base.get(1902)!.value / ISTAT_FOI[1902]!;
			for (let y = ISTAT_FILL[0]; y <= ISTAT_FILL[1]; y++)
				base.set(y, {
					value: ISTAT_FOI[y]! * scale,
					source: 'istat-foi',
					tier: 'C',
					note: ISTAT_NOTE
				});
		}
		// United States before 1774: McCusker's composite index, which Clio Infra follows from 1774.
		if (e === 'US') {
			const scale = base.get(MCCUSKER_JOIN)!.value / mccuskerAt(MCCUSKER_JOIN)!;
			for (let y = MCCUSKER_FROM; y < MCCUSKER_JOIN; y++)
				base.set(y, {
					value: mccuskerAt(y)! * scale,
					source: 'mccusker-1992',
					tier: mccuskerTier(y),
					note: mccuskerNote(y)
				});
		}
		if (e === 'CN') {
			// 1739–98, rice in Hanyang in silver, for the Qing tael: a run of its own (R-024).
			for (const { year, value, filled } of hanyangRice())
				base.set(year, {
					value,
					source: 'cheung-2008',
					tier: 'D',
					note: riceNote(filled)
				});
			splits.push(1857);
		}
		// Russia 1885–1923: Gregory's retail index to 1912 (R-099), then Arnold's retail and Labour
		// Statistics indices (R-098), both 1913 = 100; Clio's rates before, joined at 1885.
		if (e === 'RU') {
			for (const { year, value, tier, note } of RU_PRICES_1885)
				base.set(year, { value, source: 'gregory-1982', tier, note });
			for (const { year, value, tier, note } of RU_PRICES)
				base.set(year, { value, source: 'arnold-1937', tier, note });
			splits.push(1953);
		}
		// Switzerland before 1914 (R-102): the Federal Statistical Office's consumer prices from
		// 1804, joined at 1914, in place of Clio's rates, which rise 1.78-fold over 1870–1913.
		if (e === 'CH') {
			const y1914 = base.get(1914)!.value;
			for (const y of [...base.keys()]) if (y < 1914) base.delete(y);
			for (const { year, index, tier, note } of CH_PRICES_BEFORE_1914)
				base.set(year, { value: (y1914 * index) / 100, source: 'bfs-hsso', tier, note });
		}
		// The Netherlands 1800–1899 (R-185): van Riel's index of what working families paid, joined at 1900, in
		// place of Clio's rates. The years to 1794 keep those, carried across 1795–1799 by van Zanden's index.
		if (e === 'NL') {
			const join = base.get(NL_JOIN)!.value / NL_PRICES.find((p) => p.year === NL_JOIN)!.index;
			for (const { year, index, tier, note } of NL_PRICES)
				if (year < NL_JOIN)
					base.set(year, { value: index * join, source: 'van-riel-2021', tier, note });
			const mean = (from: number, to: number) => {
				let sum = 0;
				for (let y = from; y <= to; y++) sum += Math.log(base.get(y)!.value);
				return Math.exp(sum / (to - from + 1));
			};
			const { before, after, years, source, tier, note } = NL_BRIDGE;
			const level = mean(after.from, after.to) / after.mean;
			const k = (before.mean * level) / mean(before.from, before.to);
			for (const [y, p] of base)
				if (y <= before.to)
					base.set(y, { ...p, value: p.value * k, note: `${p.note} ${NL_BEFORE_NOTE}` });
			for (const [year, index] of years)
				base.set(year, { value: index * level, source, tier, note });
		}
		// Spain 1830–1953 (R-103): Maluquer de Motes's index, joined at 1954, in place of Clio's
		// rates; the years before 1830 keep Clio's rates, rescaled to the new 1830.
		if (e === 'ES') {
			const y1954 = base.get(1954)!.value;
			const m1954 = ES_PRICES.find((p) => p.year === 1954)!.index;
			const old1830 = base.get(1830)!.value;
			for (const { year, index, tier, note } of ES_PRICES)
				if (year < 1954)
					base.set(year, {
						value: (y1954 * index) / m1954,
						source: 'maluquer-2013',
						tier,
						note
					});
			const k = base.get(1830)!.value / old1830;
			for (const [y, p] of base) if (y < 1830) base.set(y, { ...p, value: p.value * k });
			const join = base.get(CASTILE_TO)!.value / castile.at(-1)!.index;
			for (const { year, index, tier, note } of castile)
				base.set(year, { value: index * join, source: 'reher-ballesteros-1993', tier, note });
		}
		// The Philippines 1943–1944 (R-101): Manila's prices in pesos, not Clio's mix of the
		// military notes' prices and the peso's.
		if (e === 'PH') {
			const y1941 = base.get(1941)!.value;
			for (const { year, index, tier, note } of PH_PESO_PRICES)
				base.set(year, { value: (y1941 * index) / 100, source: 'bps-1945', tier, note });
		}
		// Cuba's prices of 1872–97 in the money of the time (R-160) and its food prices of 1903–57 (R-007),
		// apart from each other and from the deflator that starts in 1970.
		if (e === 'CU') {
			splits.push(CUBA_PRICES[0]!.year, Math.min(...base.keys()));
			for (const { year, value, tier, note } of [...CUBA_PRICES_BEFORE_1898, ...CUBA_PRICES])
				base.set(year, { value, source: 'santamaria-2000', tier, note });
		}
		// Colombia's prices in coin, 1886–1904: Pardo's index in paper at the coin's rate, joined at 1905, in place of Clio's
		// rates (R-007); the years before keep Clio's, rescaled to the new 1886.
		if (e === 'CO') {
			const [first, last] = [CO_COIN_PRICES[0]!, CO_COIN_PRICES.at(-1)!];
			const p1905 = base.get(CO_COIN_TO)!;
			const old = base.get(first.year)!.value;
			for (const { year, value, tier, note } of CO_COIN_PRICES)
				if (year < CO_COIN_TO)
					base.set(year, {
						value: (p1905.value * value) / last.value,
						source: 'meisel-1994',
						tier,
						note
					});
			const k = base.get(first.year)!.value / old;
			for (const [y, p] of base) if (y < first.year) base.set(y, { ...p, value: p.value * k });
			base.set(CO_COIN_TO, {
				...p1905,
				note: [p1905.note, CO_1905_NOTE].filter(Boolean).join(' ')
			});
		}
		// Older runs of Clio's rates, newest first so that each break lands on the run after it.
		for (const run of CLIO_PRICE_RUNS.filter((r) => r.economy === e).sort(
			(a, b) => b.years[0] - a.years[0]
		))
			splits.push(...addPriceRun(base, clio, run));
		// Warsaw in 1939, on the index of 1938, and the join across the war (R-020).
		if (e === 'PL') {
			base.set(1939, {
				value: (base.get(1938)!.value * 97) / 98,
				source: 'un-syb-1951',
				tier: 'C',
				note: 'Warsaw, part of the year, chained at 1938. Source: the UN Statistical Yearbook 1951, table 155, p. 429.'
			});
			polandOccupied(base);
			// 1922 and 1923 from wholesale prices (R-029).
			for (const [y, share] of Object.entries(PL_OF_1924))
				base.set(Number(y), {
					value: base.get(1924)!.value * share,
					source: 'lon-memorandum-1926-pl',
					tier: 'D',
					note: PL_YEAR_NOTE
				});
			joinRuns(e, base);
		}
		if (e === 'CN') china1912(base);
		if (e === 'GR') greeceBefore1914(base);
		if (e === 'ZA') capePrices(base);
		// Again, for the runs added since: a doubt about one of their years was ignored.
		doubtCpi(e, base);
		if (splits.length)
			curatedBreaks.set(
				e,
				splits.sort((a, b) => a - b)
			);
		if (base.size) cpiPoints.set(e, base);
	}

	// The World Bank's years that look wrong must be corrected or accepted with a reason (R-115).
	const priceYears = checkPriceYears(suspectPriceYears(wbCpi, iCpiM, weo), (area, year, growth) => {
		const points = cpiPoints.get(area);
		const [p, q] = [points?.get(year - 1), points?.get(year)];
		return !!p && !!q && Math.abs(q.value / p.value / (1 + growth / 100) - 1) < 1e-3;
	});
	if (priceYears.open.length || priceYears.stale.length)
		throw new Error(
			[
				'Price years to correct, or to accept in price-years-accepted.ts (rules: price-check.ts):',
				...priceYears.open.map(
					(f) =>
						`  ${f.area} ${f.year} [${f.rules.join('')}] ${Object.entries(f.growth)
							.map(([k, v]) => `${k} ${v.toFixed(2)}%`)
							.join(', ')}`
				),
				...priceYears.stale.map((s) => `  ${s}: accepted, but no longer flagged`)
			].join('\n')
		);
	console.log(`Extended with the IMF World Economic Outlook: ${weoExtended.join('; ')}`);

	// Euro area: HICP from 1996; BIS back data 1990–95; synthetic before (docs/spec.md §4.2, D9).
	const ea: Points = new Map();
	for (const o of hicp) ea.set(o.year, { value: o.value, source: 'eurostat-hicp', tier: 'A' });
	const bisXm = bisC.get('XM');
	if (bisXm) splice(ea, bisXm, 'bis-cpi', () => 'B');
	const FOUNDERS = ['DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'FI', 'IE', 'LU'];
	const gdp = byArea(wbGdp);
	const synth = new Map<number, number>();
	const firstEa = Math.min(...ea.keys());
	synth.set(firstEa, 100);
	for (let y = firstEa; y > 1960; y--) {
		// Weighted mean of log inflation from y-1 to y across founders with data.
		let num = 0;
		let den = 0;
		for (const m of FOUNDERS) {
			const p = cpiPoints.get(m);
			const w = gdp.get(m)?.get(y - 1);
			const a = p?.get(y - 1)?.value;
			const b = p?.get(y)?.value;
			if (a && b && w) {
				num += w * Math.log(b / a);
				den += w;
			}
		}
		if (!den) break;
		synth.set(y - 1, synth.get(y)! / Math.exp(num / den));
	}
	splice(ea, synth, 'ea-synthetic', () => 'C');
	for (const p of ea.values())
		if (p.source === 'ea-synthetic')
			p.note = `No official euro-area price index exists before 1990, so this year uses a synthetic one: each year's inflation is the GDP-weighted average of the 11 founding members' consumer-price inflation (Germany, France, Italy, Spain, the Netherlands, Belgium, Austria, Portugal, Finland, Ireland and Luxembourg; World Bank CPI and GDP), chained onto the BIS euro-area index at ${firstEa}.`;
	cpiPoints.set('EA', ea);

	// Scotland, for the pound Scots: its own basket for 1547–1706 (R-192, in place of Fife's bear
	// alone, R-040). It meets Britain's index in Scots money (times the pounds Scots to sterling) at the
	// average level of the years around the Union, as 1707 was cheap. Before 1547 that index stands in,
	// scaled to the basket over the years from 1503 that have a price.
	{
		const gb = cpiPoints.get('GB')!;
		const basket = scotsPrices();
		const inScots = (y: number) =>
			gb.get(y)!.value * scotsPerSterling(Math.min(y, SCOTS_PRICES[1]));
		const levelOver = ([from, to]: [number, number]) => {
			const logs = [...basket]
				.filter(([y]) => y >= from && y <= to)
				.map(([y, p]) => Math.log(p.value / inScots(y)));
			return Math.exp(logs.reduce((t, l) => t + l, 0) / logs.length);
		};
		const early = levelOver(SCOTS_EARLY_JOIN);
		const [first, union] = SCOTS_PRICES;
		const scot: Points = new Map();
		for (const [y, p] of gb)
			if (y < first)
				scot.set(y, {
					...p,
					value: inScots(y) * early,
					tier: worstTier([p.tier, 'C']),
					note: [p.note, BRITAIN_FOR_SCOTLAND].filter(Boolean).join(' ')
				});
		for (const [year, { value, tier, goods }] of basket)
			if (year >= first && year < union)
				scot.set(year, { value, source: 'gibson-smout-1995', tier, note: scotsNote(goods) });
		scot.set(union, {
			value: inScots(union) * levelOver(SCOTS_UNION_JOIN),
			source: 'gibson-smout-1995',
			tier: 'C',
			note: SCOTLAND_AT_UNION
		});
		cpiPoints.set('GB-SCT', scot);
	}
	// Istanbul's prices before Clio Infra's Turkey, for the akçe and the kuruş (R-041).
	{
		const tr = cpiPoints.get('TR')!;
		for (const { year, value, filled } of istanbulPrices(tr.get(ISTANBUL_JOIN)!.value))
			tr.set(year, {
				value,
				source: 'pamuk-istanbul',
				tier: filled ? 'D' : 'C',
				note: istanbulNote(filled)
			});
	}
	// Valencia, for its own pound: Hamilton's prices as a basket, an economy of its own (R-157).
	cpiPoints.set(
		VALENCIA,
		new Map(
			VALENCIA_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'allen-valencia', tier, note }
			])
		)
	);
	// Venice, for its lira, and for its gold ducat where its value in lire is known (R-153). Joined to nothing.
	for (const [economy, prices] of [
		[VENICE, VENICE_PRICES],
		[VENICE_DUCATS, VENICE_DUCAT_PRICES]
	] as const)
		cpiPoints.set(
			economy,
			new Map(
				prices.map(({ year, value, tier, note }) => [
					year,
					{ value, source: 'buscemi-ridolfi-2026', tier, note }
				])
			)
		);
	// Somaliland: its own statistics, never joined to Somalia's (R-165).
	cpiPoints.set(
		SO_SL,
		new Map(
			SOMALILAND_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'sl-door-cpi', tier, note }
			])
		)
	);
	// Transnistria: its own statistical service's index, never joined to Moldova's (R-162).
	cpiPoints.set(
		MD_SN,
		new Map(
			TRANSNISTRIA_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'prb-cpi', tier, note }
			])
		)
	);
	// Colombia's paper peso: prices in paper, an economy of its own beside the coin's (R-007).
	cpiPoints.set(
		CO_PAPER,
		new Map(
			CO_PAPER_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'meisel-1994', tier, note }
			])
		)
	);
	// The Confederacy, 1861–1865: Lerner's index, an economy of its own (R-092).
	cpiPoints.set(
		'US-CSA',
		new Map(
			CSA_PRICES.map(({ year, value, source, tier, note }) => [year, { value, source, tier, note }])
		)
	);
	// The occupied Philippines, 1942–1945: Manila's prices in military notes, an economy of its own (R-095).
	cpiPoints.set(
		PH_OCC,
		new Map(
			PH_OCC_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'bps-1945', tier, note }
			])
		)
	);
	// Occupied Malaya and Singapore, 1942–1945: Singapore's prices in occupation dollars (R-095).
	cpiPoints.set(
		MY_OCC,
		new Map(
			MY_OCC_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'kratoska-1997', tier, note }
			])
		)
	);
	// Occupied Burma, 1942–1945: Rangoon's prices in occupation rupees (R-095).
	cpiPoints.set(
		MM_OCC,
		new Map(
			MM_OCC_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'boj-1947', tier, note }
			])
		)
	);
	// Occupied Java, 1942–1945: Batavia's prices in occupation guilders (R-095).
	cpiPoints.set(
		ID_OCC,
		new Map(
			ID_OCC_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'boj-1947', tier, note }
			])
		)
	);
	// The Continental's own prices, 1775–1780: Philadelphia's, at wholesale (R-093).
	cpiPoints.set(
		US_CON,
		new Map(
			US_CON_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'hsus-1975', tier, note }
			])
		)
	);
	// North Korea's market prices, 2006–2025: the Bank of Korea's index (R-021).
	cpiPoints.set(
		'KP',
		new Map(
			KP_PRICES.map(({ year, value, tier, note }) => [
				year,
				{ value, source: 'bok-2026-32', tier, note }
			])
		)
	);
	// Occupied North and Central China, 1941–1945: Beijing's and Shanghai's wholesale prices (R-095).
	for (const [e, prices] of [
		[CN_NC, CN_NC_PRICES],
		[CN_CC, CN_CC_PRICES],
		[CN_MC, CN_MC_PRICES]
	] as const)
		cpiPoints.set(
			e,
			new Map(
				prices.map(({ year, value, source, tier, note }) => [year, { value, source, tier, note }])
			)
		);

	// Money of the lands Japan held, 1943–44: a known rate, moved by local prices against American ones (R-174).
	const usPrices = cpiPoints.get('US')!;
	for (const p of R174_FROM_PRICES) {
		const pts = fxPoints.get(p.id)!;
		const prices = cpiPoints.get(p.economy)!;
		const base = pts.get(p.base)!.value;
		for (const year of p.years ?? [1943, 1944]) {
			if (pts.has(year)) throw new Error(`${p.id} ${year} has a rate already`);
			const rise = (of: Points) => of.get(year)!.value / of.get(p.base)!.value;
			pts.set(year, {
				value: (base * rise(prices)) / rise(usPrices),
				source: p.source,
				tier: 'E',
				note: p.note
			});
			const peg = R174_YEN_PAR.includes(p.id)
				? FX_PEGS.find((x) => x.id === p.id && x.to === 'JPY' && x.years[1] >= year)!
				: undefined;
			const own = peg && {
				value: peg.ratio,
				source: fxPoints.get('JPY')!.get(1941)!.source,
				note: [peg.note, citeText(peg.cite)].join(' ')
			};
			if (own)
				links.set(p.id, [
					...(links.get(p.id) ?? []),
					{
						year,
						span: 0,
						value: sig(own.value),
						tier: 'C',
						source: srcIdx(own.source),
						note: noteIdx(own.note),
						hub: 'JPY',
						ownHub: true
					}
				]);
		}
	}

	for (const p of R174_TIED_TO_PRICES) {
		const pts = fxPoints.get(p.id)!;
		const other = fxPoints.get(p.to)!;
		for (const year of p.years) {
			if (pts.has(year)) throw new Error(`${p.id} ${year} has a rate already`);
			pts.set(year, {
				value: other.get(year)!.value * p.ratio,
				source: p.source,
				tier: 'E',
				note: p.note
			});
		}
	}

	const french = [...cpiPoints.get('FR')!].filter(([y]) => y >= MONACO_FROM);
	cpiPoints.set(
		'MC',
		new Map(
			french.map(([y, { value, source }]) => [
				y,
				{ value, source, tier: 'C', note: y < MONACO_EARLY ? MONACO_EARLY_NOTE : MONACO_NOTE }
			])
		)
	);

	// Bermuda before 1960: its wartime index, and American prices across the years without one (R-174).
	const american = cpiPoints.get('US')!;
	const bermuda = cpiPoints.get('BM')!;
	const scale = bermuda.get(1960)!.value / american.get(1960)!.value;
	for (let y = 1948; y < 1960; y++) {
		const { value, source } = american.get(y)!;
		bermuda.set(y, { value: value * scale, source, tier: 'D', note: BERMUDA_AMERICAN_NOTE });
	}
	const joint = (american.get(1947)!.value * scale) / BERMUDA_WARTIME[1947]!;
	for (const [y, value] of Object.entries(BERMUDA_WARTIME))
		bermuda.set(Number(y), {
			value: value * joint,
			source: 'bm-reports',
			tier: 'D',
			note: BERMUDA_WARTIME_NOTE
		});

	// docs/spec.md §6.4: inside a high-inflation year an annual figure says little about any date, so
	// that year's price index and the economy's exchange rates are rated D until monthly data
	// arrives (M6).
	const highInflation: string[] = [];
	const episodes: InflationEpisode[] = [];
	const monthlyPrices = monthlyPriceSources(bCpiM, iCpiM);
	for (const [e, pts] of cpiPoints) {
		// Four goods, two of them grain, leap in a bad harvest: that isn't high inflation.
		if (e === 'GB-SCT') continue;
		const years = highYears(pts, monthlyPrices.get(e) ?? []);
		if (e === 'AT') years.add(AUSTRIA_HIGH_YEAR);
		const curated = HYPERINFLATIONS.filter((h) => h.economy === e).flatMap(({ years: [a, b] }) =>
			Array.from({ length: b - a + 1 }, (_, i) => a + i)
		);
		if (!years.size && !curated.length) continue;
		const breaks = breaksOf(e);
		episodes.push(...episodesOf(e, new Set([...years, ...curated]), pts, breaks));
		highInflation.push(`${e}: ${[...years].sort((a, b) => a - b).join(', ')}`);
		for (const y of years) {
			const point = pts.get(y)!;
			point.inside = { tier: point.tier, ...(point.note ? { note: point.note } : {}) };
			downgrade(point, 'D', HIGH_INFLATION_NOTE);
			for (const c of catalog.currencies) {
				if (c.economy !== e || (c.validFrom ?? -Infinity) > y || y > (c.validTo ?? Infinity))
					continue;
				const p = fxPoints.get(c.id)?.get(y);
				if (p) downgrade(p, 'D', HIGH_INFLATION_NOTE);
			}
		}
	}

	for (const { economy, years, rates } of HYPERINFLATIONS)
		if (rates && !cpiPoints.has(economy)) episodes.push({ economy, from: years[0], to: years[1] });

	// Extreme moves no cited event explains are rated D (curation.ts).
	const unexplained: string[] = [];
	for (const [kind, map] of [
		['cpi', cpiPoints],
		['fx', fxPoints]
	] as const) {
		for (const [k, pts] of map) {
			const breaks = kind === 'cpi' ? breaksOf(k) : [];
			for (const y of unexplainedMoves(kind, k, pts, breaks)) {
				downgrade(pts.get(y)!, 'D', UNEXPLAINED_NOTE);
				delete pts.get(y)!.inside;
				unexplained.push(`${kind}.${k}:${y}`);
			}
		}
	}

	const monthly = buildMonthly(episodes, cpiPoints, fxPoints, monthlyPrices, bisMonths, imfMonths);

	for (const [e, pts] of cpiPoints) {
		const s = toSeries(pts);
		if (!s) continue;
		// North Korea's two runs meet with no empty year between (north-korea-prices.ts).
		const breaks = breaksOf(e).filter((y) => pts.has(y) && (!pts.has(y - 1) || e === 'KP'));
		cpi[e] = breaks.length ? { ...s, breaks } : s;
		// A gap across which prices "fall" by more than 10% hides a change of base: declare it.
		const years = [...pts.keys()].sort((a, b) => a - b);
		for (let i = 1; i < years.length; i++) {
			const [a, b] = [years[i - 1]!, years[i]!];
			// Not in Pamuk's index, one table on one base: Istanbul's prices did fall from 1528 to 1543.
			if (pts.get(a)!.source === 'pamuk-istanbul' && pts.get(b)!.source === 'pamuk-istanbul')
				continue;
			if (b - a > 1 && pts.get(b)!.value / pts.get(a)!.value < 0.9 && !breaks.includes(b))
				throw new Error(`CPI ${e}: ${a} → ${b} falls across a gap; add a CPI_BREAKS entry?`);
		}
	}
	for (const [id, pts] of fxPoints) {
		const s = toSeries(pts);
		if (s) fx[id] = s;
	}
	// Money older than any yearly rate: points quoted in ounces of its metal (sources/ancient.ts).
	// Wheat has both: points in silver in antiquity, yearly dollar prices from 1960; so has the
	// pound: its silver to 1788 (sources/allen-unger.ts), its dollar rate from 1789.
	for (const a of [...(await ancientSeries()), await poundSilver(), await guilderSilver()]) {
		const yearly = fx[a.id];
		// In year order: anchorAt finds the points either side of a year by it.
		const anchors = [...a.anchors].sort((x, y) => x.year - y.year);
		fx[a.id] = {
			...yearly,
			start: yearly?.start ?? Math.floor(anchors[0]!.year),
			values: yearly?.values ?? [],
			segments: yearly?.segments ?? [],
			anchors: anchors.map(({ source, note, value, low, high, ...p }) => ({
				...p,
				value: sig(value),
				...(low !== undefined && high !== undefined ? { low: sig(low), high: sig(high) } : {}),
				source: srcIdx(source),
				note: noteIdx(note)
			})),
			reach: a.reach,
			hub: a.hub
		};
	}

	for (const [id, own] of links)
		fx[id] = {
			...fx[id]!,
			anchors: [...(fx[id]!.anchors ?? []), ...own].sort((x, y) => x.year - y.year)
		};

	// Lineage sources are cited too.
	for (const l of LINEAGE) srcIdx(l.source);
	for (const e of CURRENCY_EVENTS) srcIdx(e.source);
	// So are those of the monthly file, which the Sources panel doesn't load.
	for (const s of monthly.data.sources) srcIdx(s.id);
	srcIdx(LONDON_BREAD.source);
	// GDP weights behind the synthetic euro-area index.
	srcIdx('wb-gdp');
	const quantities = [...QUANTITY_PRICES, DOJIMA_RICE, SUZHOU_RICE, YONGAM_RICE, NORTH_KOREA_RICE];
	for (const q of quantities) srcIdx(q.source);

	const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
	const economyNames: History['economies'] = {};
	for (const e of new Set([...Object.keys(cpi), ...economies])) {
		const own = OWN_NAMES[e];
		let name = own ?? e;
		try {
			if (!own) name = regionNames.of(e) ?? e;
		} catch {
			/* keep code */
		}
		economyNames[e] = { name };
	}

	const history: Omit<History, 'version' | 'generatedAt'> = {
		sources: usedSources,
		economies: economyNames,
		lineage: LINEAGE,
		events: CURRENCY_EVENTS,
		fx,
		cpi,
		notes,
		episodes,
		places: placesOf(cpi, usedSources),
		silverPrices: { DE: GERMANY_IN_SILVER },
		market,
		quantities: [...quantities, LONDON_BREAD]
	};

	const { changed, json } = writeDataFile<History>(OUT, 'history', history);
	if (!changed) console.log('History unchanged.');
	const months = writeDataFile<Monthly>(OUT_MONTHLY, 'monthly', monthly.data);
	if (!months.changed) console.log('Monthly data unchanged.');

	// Report.
	const yearsWith = (m: Record<string, AnnualSeries>, y: number) =>
		Object.values(m).filter((s) => s.values[y - s.start] != null).length;
	console.log(
		`FX: ${Object.keys(fx).length} currencies; with data in 1913/1938/1960/1990/2020:`,
		[1913, 1938, 1960, 1990, 2020].map((y) => yearsWith(fx, y)).join('/')
	);
	console.log(
		'FX currencies with data, 1946–1957:',
		Array.from({ length: 12 }, (_, i) => `${1946 + i}:${yearsWith(fx, 1946 + i)}`).join(' ')
	);
	console.log(
		`CPI: ${Object.keys(cpi).length} economies; with data in 1913/1938/1960/1990/2020:`,
		[1913, 1938, 1960, 1990, 2020].map((y) => yearsWith(cpi, y)).join('/')
	);
	console.log('Skipped observations:', Object.fromEntries(skipped));
	console.log(`IMF 1950–56 unit decisions: ${imfDecisions.join('; ') || 'none'}`);
	console.log(`Clio unit breaks: ${clioBreaks.join('; ') || 'none'}`);
	console.log(`Clio series dropped as inconsistent: ${droppedClio.join(', ') || 'none'}`);
	console.log(`Curated FX exclusions: ${excluded.length}`);
	for (const x of excluded) console.log('  ' + x);
	console.log(`High-inflation years rated D: ${highInflation.join('; ') || 'none'}`);
	console.log(`Periods of high inflation: ${episodes.length}`);
	for (const r of monthly.report) console.log('  ' + r);
	console.log(`Unexplained moves rated D: ${unexplained.join(', ') || 'none'}`);
	console.log(
		`Unit conventions detected from the data (overriding the source's rule): ${detections.length}`
	);
	for (const d of detections) console.log('  ' + d);
	console.log(`Short gaps filled with an unchanged exchange rate: ${steady.length}`);
	for (const d of steady) console.log('  ' + d);
	console.log(`Source disagreements >5%: ${disagreements.length}`);
	for (const d of disagreements.slice(0, 25)) console.log('  ' + d);
	if (process.argv.includes('--all')) for (const d of disagreements) console.log('  ' + d);
	for (const [file, text] of [
		[OUT, json],
		[OUT_MONTHLY, months.json]
	] as const)
		console.log(`Wrote ${file.replace(root + '/', '')} (${(text.length / 1024).toFixed(0)} KB)`);
}

await main();
