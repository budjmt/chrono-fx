/**
 * Hand-curated corrections to the history data, from the data audit. Each entry states why it
 * exists; the validation check (validate.ts) is there to catch new problems of the same kind.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { worstTier } from '../../src/lib/domain/reliability.js';
import { citeText, factbook, wiki, type Citation } from './cite.js';
import type { CurrencyId, EconomyId, Tier } from '../../src/lib/domain/types.js';

type Point = { value: number; source: string; tier: Tier; note?: string };
type Points = Map<number, Point>;

/**
 * Exchange-rate observations that are wrong in the source and have no sourced replacement yet.
 * Leaving the year out is better than a wrong number: conversions then say no rate is available.
 */
export const FX_EXCLUDE: {
	id: CurrencyId;
	years: [number, number];
	/** The source to drop, or '*' for every source (they share the error). */
	source: string;
	/** With '*': a source to keep, which supplies the replacement (pwt-xr). */
	keep?: string;
	/** Evidence from the data itself, or a claim supported by `cite`. */
	why: string;
	cite?: Citation;
}[] = [
	{
		// The registered par: 50, then 300 from 1952. Stojanović (2008, pp. 206–207) puts a realistic
		// rate at about 450 at the end of 1950 and free rates at 600 to 2,000 in 1952–54.
		id: 'X-YUF',
		years: [1950, 1960],
		source: 'imf-fx',
		why: 'The IMF gives the registered par, far from the rates most transactions used. The settlement rate replaces it from 1955 (wb-yugoslavia-1961).',
		cite: wiki('Yugoslav dinar', [
			'this was only applicable to a limited number of transactions',
			'a system of multiple exchange rates with differing levels of government intervention applied'
		])
	},
	{
		id: 'YUM',
		years: [1997, 2000],
		source: 'wb-fx',
		why: 'The World Bank’s values are year-end rates, not averages: 5.91, 10.03 and 11.66 are the National Bank’s last lists of 1997, 1998 and 1999. Averages of the official peg replace them (nby-lists).'
	},
	{
		id: 'X-RM',
		years: [1924, 1924],
		source: 'clio-fx',
		why: 'Clio Infra’s 1924 value (3.6 × 10¹² per dollar) is about 10¹² times its own 1925 value (4.2): a unit mix-up. The Federal Reserve’s 1943 table replaces it (fed-bms-1914-1941).'
	},
	{
		id: 'X-RM',
		years: [1941, 1941],
		source: 'clio-fx',
		why: 'Clio Infra’s 19.7 per dollar is about 8× its own 1940 value, far from New York’s 2.50 for the first half of 1941 (fed-bms-1914-1941), which replaces it.'
	},
	{
		// An annual average over the hyperinflation (Clio: 5.6×10¹¹ per dollar) says little about
		// any date in 1923; the year awaits monthly data (README §6.4, M6).
		id: 'X-PM',
		years: [1923, 1923],
		source: '*',
		why: 'An annual average across the 1923 hyperinflation, when the mark fell from about 18,000 to 4.2 trillion per dollar; left for monthly data (M6).',
		cite: wiki(
			'Rentenmark',
			'The conversion rate was set by Schacht on November 20, when the Papiermark fell to 4.2 trillion'
		)
	},
	{
		id: 'GWE',
		years: [1948, 1976],
		source: 'wb-fx',
		why: 'The World Bank gives the CFA franc’s rate (identical to Senegal’s), though Guinea-Bissau joined it only in 1997. The BIS has the country’s own rate.',
		cite: wiki(
			'Guinea-Bissau peso',
			'In 1997, in an effort to stop high inflation, Guinea-Bissau adopted the CFA franc'
		)
	},
	{
		id: 'GWE',
		years: [1948, 1976],
		source: 'imf-fx',
		why: 'The IMF gives the CFA franc’s rate (identical to Senegal’s), though Guinea-Bissau joined it only in 1997. The BIS has the country’s own rate.',
		cite: wiki(
			'Guinea-Bissau peso',
			'In 1997, in an effort to stop high inflation, Guinea-Bissau adopted the CFA franc'
		)
	},
	{
		id: 'GWP',
		years: [1975, 1997],
		source: 'wb-fx',
		why: 'The World Bank gives the CFA franc’s rate (identical to Senegal’s), though Guinea-Bissau joined it only in 1997. The BIS has the country’s own rate.',
		cite: wiki(
			'Guinea-Bissau peso',
			'In 1997, in an effort to stop high inflation, Guinea-Bissau adopted the CFA franc'
		)
	},
	{
		id: 'GWE',
		years: [1952, 1956],
		source: 'clio-fx',
		why: 'Clio Infra has 0.83 per dollar, where the Portuguese escudo, which it equalled, was 28.75 (as the BIS has it from 1957). The Portuguese rate replaces it (FX_PEGS).',
		cite: wiki('Portuguese Guinean escudo', 'It was equal to the Portuguese escudo')
	},
	{
		id: 'IQD',
		years: [1971, 1971],
		source: '*',
		why: 'The sources switch to a later unit during 1971 (see UNIT_RESTATEMENTS): the 1971 figure (935.6) mixes the two.'
	},
	{
		id: 'IQD',
		years: [1991, 2002],
		source: '*',
		keep: 'pwt-xr',
		why: 'After the Gulf War the official rate (0.31 per dollar) was nominal: the market paid hundreds to thousands of dinars per dollar. The Penn World Table’s market rates replace the official ones.',
		cite: factbook(
			1995,
			'Iraq',
			'black-market rate (March 1995) US$1 = 1200 Iraqi dinars; semi-official rate US$1 = 650 Iraqi dinars'
		)
	},
	{
		id: 'VEF',
		years: [2012, 2017],
		source: '*',
		keep: 'wb-dec-fx',
		why: 'The official rate was nominal: 9.975 per dollar in 2017, when the World Bank’s alternative factor is 3,003 and the parallel market asked 5,000 to 111,000. The World Bank’s factor replaces it.',
		cite: wiki('Venezuelan bolívar', [
			'The central bank stuck to the pegged subsidised exchange rate until January 2018, which was overpriced so people began using parallel exchange rates despite a ban on publishing them.',
			'In November 2013, it was almost one-tenth that of the official fixed exchange rate of Bs.F 6.30 per US dollar.'
		])
	},
	{
		id: 'X-VES-2018',
		years: [2018, 2019],
		source: '*',
		keep: 'wb-dec-fx',
		why: 'The BIS has no rates from August 2018 to May 2019, so its averages cover January to July 2018 (in the old unit) and June to December 2019 only.'
	},
	{
		id: 'VES',
		years: [2021, 2021],
		source: '*',
		keep: 'wb-dec-fx',
		why: 'The BIS average (2,104,581) mixes two units: nine months in the bolívar of 2018 and three in that of October 2021.'
	},
	{
		id: 'ZWG',
		years: [2024, 2024],
		source: '*',
		keep: 'wb-dec-fx',
		why: 'The official average (3,266) mixes two units: the dollar until April 2024 and the ZiG after.'
	},
	{
		id: 'LRD',
		years: [1974, 1974],
		source: '*',
		why: 'The sources switch to a later unit during 1974 (see UNIT_RESTATEMENTS): the 1974 figure (23.7) mixes the two.'
	},
	{
		id: 'LRD',
		years: [1992, 1994],
		source: '*',
		why: 'The official parity (1.00) was nominal: the market rate was 7 per dollar in January 1992 and 50 by October 1995, and no source gives an annual market rate for these years.',
		cite: factbook(
			1999,
			'Liberia',
			'market exchange rate: Liberian dollars (L$) per US$1--40 (December 1998), 50 (October 1995), 7 (January 1992)'
		)
	}
];

/**
 * Years for which the World Bank's alternative conversion factor (PA.NUS.ATLS) is used; FX_EXCLUDE
 * drops the official rates it replaces.
 */
export const DEC_YEARS: Record<string, number[]> = {
	VE: [2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2021],
	ZW: [2024]
};

/**
 * Economies whose index is extended past the World Bank's last year with the IMF World Economic
 * Outlook: without it, their recent history would stop in the middle of high inflation.
 */
export const WEO_TAIL = ['VE', 'ZW'];

/**
 * Currencies pegged to another at a cited ratio (units of `id` per unit of `to`), for years no
 * source covers: the rate is the anchor's, times the ratio, rated B (Secondary) at best, or `tier`.
 */
export const FX_PEGS: {
	id: CurrencyId;
	to: CurrencyId;
	ratio: number;
	years: [number, number];
	tier?: Tier;
	note: string;
	cite: Citation;
}[] = [
	{
		// The IMF par schedules don't list Israel (a member from 1954), so no source gives a rate.
		id: 'ILP',
		to: 'GBP',
		ratio: 1,
		years: [1948, 1949],
		note: 'Derived from the pound sterling’s rate: the Israeli pound kept the Palestine pound’s peg of one pound sterling (to 1954).',
		cite: wiki('Israeli pound', [
			'The Israeli pound replaced the Palestine pound and was initially pegged at par to £1 sterling.',
			"The Israeli pound retained the Palestine pound's sterling peg."
		])
	},
	{
		// The BIS has the escudo from 1957, at the same rate.
		id: 'GWE',
		to: 'PTE',
		ratio: 1,
		years: [1914, 1956],
		note: 'Derived from the Portuguese escudo’s rate: the two were equal.',
		cite: wiki('Portuguese Guinean escudo', 'It was equal to the Portuguese escudo')
	},
	{
		// January to mid-July 1994. 1993 had two pegs (30,000 from 11 April, 650,000 from 17 June) after
		// a rate tied to the Yugoslav dinar's, so it has no yearly average.
		id: 'BAD',
		to: 'DEM',
		ratio: 650_000,
		years: [1994, 1994],
		tier: 'C',
		note: 'Derived from the Deutsche Mark’s rate: officially 650,000 dinars to the mark until mid-July. Prices tripled while it held, so a mark was worth far more in practice. It circulated only in government-held areas.',
		cite: {
			citation: 'Liganda, “Monetary History: Bosnia-Herzegovina”',
			url: 'https://liganda.ch/ligmohi/BA_ccyunit.html',
			quote: "17.06.1993 Fixed German Mark at 1 : 650'000"
		}
	},
	{
		// The same peg as the next entry, when the parallel market was far from it.
		id: 'BAN',
		to: 'DEM',
		ratio: 100,
		years: [1994, 1995],
		tier: 'C',
		note: 'Derived from the Deutsche Mark’s rate: the dinar was fixed at 100 to the mark from 15 July 1994, but was worth less on the parallel market. It circulated only in government-held areas; others used Yugoslav dinars, Croatian kuna or Deutsche Marks.',
		cite: {
			citation:
				'International Monetary Fund, Bosnia and Herzegovina: Recent economic developments (Staff Country Report 96/104, 1996), p. 33',
			url: 'https://www.elibrary.imf.org/view/journals/002/1996/104/article-A001-en.xml',
			quote:
				'There is an illegal but tolerated parallel market, in which the discount has been large at times but currently about 5-10 percent.'
		}
	},
	{
		// 1997 comes from the World Bank, in convertible marks.
		id: 'BAN',
		to: 'DEM',
		ratio: 100,
		years: [1996, 1996],
		note: 'Derived from the Deutsche Mark’s rate: the dinar was fixed at 100 to the mark from 15 July 1994. It circulated only in government-held areas; others used Yugoslav dinars, Croatian kuna or Deutsche Marks.',
		cite: {
			citation: 'Liganda, “Monetary History: Bosnia-Herzegovina”',
			url: 'https://liganda.ch/ligmohi/BA_ccyunit.html',
			quote: '15.07.1994 Fixed German Mark at 1 : 100'
		}
	}
];

/**
 * Whole-area unit conventions found by comparing the sources (World Bank, BIS and IMF, which all
 * derive from IMF IFS) with known pegs: their figures for these years are in another unit, and
 * multiplying by `scale` gives units of `unit`. A scale given as a year and value is the factor
 * that makes the source's figure for that year equal the cited peg.
 */
export const UNIT_RESTATEMENTS: {
	area: string;
	years: [number, number];
	unit: CurrencyId;
	scale: number | { year: number; value: number };
	note: string;
	cite: Citation;
}[] = [
	{
		// Constant 1,902.3 for 1974–81 and 2,002.4 for 1983–92: the pegs of US$3.3862 and
		// US$3.2169 (5% lower) per dinar, both times the same factor (about 6,441).
		area: 'IQ',
		years: [1972, 2002],
		unit: 'IQD',
		scale: { year: 1985, value: 0.3109 },
		note: 'The World Bank, BIS and IMF give Iraq’s rates from 1971 to 2002 in a later unit, about 6,441 times the dinar of the time (the official 0.3109 dinars per dollar appears as 2,002.4): divided back to dinars.',
		cite: factbook(1990, 'Iraq', 'Iraqi dinars (ID) per US$1--0.3109 (fixed rate since 1982)')
	},
	{
		area: 'LR',
		years: [1975, 1994],
		unit: 'LRD',
		scale: { year: 1985, value: 1 },
		note: 'The World Bank, BIS and IMF give Liberia’s rates from 1974 to 1994 as a constant 46.44 per dollar: the official parity of 1.00, restated in a later unit. Divided back to the parity.',
		cite: factbook(1990, 'Liberia', 'Liberian dollars (L$) per US$1--1.00 (fixed rate since 1940)')
	},
	{
		// The World Bank series runs on smoothly across 2002 (47.5 in 2001, 47.26 in 2002), which
		// looks like a restatement into the new afghani (1,000 old), but the earlier years are the
		// old afghani's official rate: about 40–50 per dollar while the market rate reached 21,000
		// and then 36,000 (Wikipedia). Kept in old afghanis, not multiplied by 1,000.
		area: 'AF',
		years: [1955, 2001],
		unit: 'AFA',
		scale: 1,
		note: 'The World Bank, BIS and IMF give Afghanistan’s rates before 2002 as the old afghani’s official rate (about 40–50 per dollar); its continuity with the new afghani in 2002 is a coincidence, not a restatement.',
		cite: wiki('Afghan afghani', [
			'an official exchange rate which was fixed by the major banks in the country, and a free market exchange rate',
			'36,000 in January 2002.'
		])
	},
	{
		area: 'LA',
		years: [1979, 1979],
		unit: 'LAK',
		scale: 0.01,
		note: 'The 1979 average (367.5 per dollar) is in the liberation kip, which the new kip replaced at 100 to 1 in December 1979: divided by 100.',
		cite: wiki(
			'Lao kip',
			'On 16 December 1979, the former Pathet Lao "liberation kip" was replaced by the new Lao kip at a rate of 100 to 1.'
		)
	}
];

/**
 * Official rates under exchange controls: multiple rates, or a currency that couldn't be freely
 * bought, while a market rate diverged. The data holds the official rate, which may not reflect
 * what money was worth, so these years are rated C (Uncertain) with the source in the note. Each
 * period is the one its quote supports; periods without a supporting quote were left out (see
 * docs/research/data-backlog.md for a systematic source).
 */
export const EXCHANGE_CONTROLS: { ids: CurrencyId[]; from: number; to: number; cite: Citation }[] =
	[
		{
			ids: ['AFA'],
			from: 1980,
			to: 2001,
			cite: wiki(
				'Afghan afghani',
				'the gap between the official and free-market exchange rates widened in the 1980s and during the civil war thereafter'
			)
		},
		{
			// From the SDR peg of 1978 until the devaluation of 4 May 1987 (Wikipedia, “Guinea-Bissau peso”).
			ids: ['GWP'],
			from: 1978,
			to: 1986,
			cite: {
				citation:
					'World Bank, Guinea-Bissau: An introductory basic economic report (3529-GUB, 1982), para. 4.31',
				url: 'https://documents1.worldbank.org/curated/en/395661468034469765/pdf/multi0page.pdf',
				quote:
					'the disparity between the official exchange rate in official and parallel markets (1 to 5 in 1980)'
			}
		},
		{
			ids: ['VEB'],
			from: 2003,
			to: 2007,
			cite: wiki('Venezuelan bolívar', [
				'Exchange controls were imposed on February 5, 2003, to limit capital flight.'
			])
		},
		{
			ids: ['VEF'],
			from: 2008,
			to: 2011,
			cite: wiki(
				'Venezuelan bolívar',
				'The central bank stuck to the pegged subsidised exchange rate until January 2018, which was overpriced so people began using parallel exchange rates despite a ban on publishing them.'
			)
		},
		{
			ids: ['ZWD'],
			from: 1999,
			to: 2006,
			cite: wiki(
				'Zimbabwean dollar (1980–2009)',
				"The currency's official and parallel rates continued to plummet in the context in falling incomes from exports, the chaotic redistribution of land to inexperienced farmers, and Zimbabwe's involvement in the Second Congo War."
			)
		},
		{
			ids: ['X-ZWN'],
			from: 2006,
			to: 2007,
			cite: wiki('Zimbabwean dollar (1980–2009)', [
				'The second dollar started off with an official rate of 250 and a parallel rate of 550 to the US$.',
				'creating an official exchange rate of ZW$30000 to US$1, although the black market exchange rate was estimated to be ZW$600000 to US$1'
			])
		},
		{
			ids: ['ZWL'],
			from: 2019,
			to: 2023,
			cite: wiki(
				'Zimbabwean dollar (2019–2024)',
				'while the parallel rate fluctuated between Z$7.00 and Z$13.00 by 3 July'
			)
		},
		{
			ids: ['IQD'],
			from: 1989,
			to: 1990,
			cite: wiki(
				'Iraqi dinar',
				'in late 1989 the black market rate was reported at five to six times higher than the official rate'
			)
		},
		{
			ids: ['LRD'],
			from: 1989,
			to: 1991,
			cite: factbook(
				1990,
				'Liberia',
				'Liberian dollars (L$) per US$1--1.00 (fixed rate since 1940); unofficial parallel exchange rate of L$2.5 = US$1, January 1989'
			)
		},
		{
			ids: ['CNY'],
			from: 1980,
			to: 1993,
			cite: wiki(
				'Foreign exchange certificate',
				'This type of FECs was in use in Germany in 1931–1948 and China in 1980–1994.'
			)
		},
		{
			ids: ['MMK'],
			from: 2001,
			to: 2012,
			cite: wiki('Myanmar kyat', [
				'From 2001 to 2012, the official exchange rate varied between Ks. 5/75 and Ks. 6/70 per US dollar',
				'However, the street rate (black market rate), which more accurately took into account the standing of the national economy, has varied from Ks. 750/- to Ks. 1,335/- per USD'
			])
		},
		{
			ids: ['LBP'],
			from: 2020,
			to: 2022,
			cite: wiki('Lebanese pound', [
				'from December 1997 until February 2023, the official rate was fixed at LL 1,507.50 = USD1.00.',
				'In August 2019, due to the increasing supply of Lebanese pounds in the economy, pressure on the fixed exchange rate with the US dollar started, creating a parallel market rate.'
			])
		},
		{
			ids: ['SYP'],
			from: 1961,
			to: 1989,
			cite: wiki('Syrian pound', [
				'From 1961, a series of official exchange rates were in operation, alongside a parallel, black market rate',
				'The black market rate diverged dramatically from the official rate in the 1980s.'
			])
		},
		{
			ids: ['CUP'],
			from: 1994,
			to: 2020,
			cite: wiki('Cuban peso', [
				'From 1994 to 2020 the Cuban peso co-circulated with the Cuban convertible peso',
				'From 1 January 2021, Cuba implemented the so-called "Day Zero" of monetary unification, which abolished the Cuban convertible peso as well as the 1 CUP/USD rate for state enterprises.'
			])
		},
		{
			ids: ['KPW'],
			from: 1978,
			to: 2000,
			cite: wiki(
				'North Korean won',
				"From 1978 onwards, the North Korean government maintained a rate of ₩2.16 to each US dollar, which may have been based upon Kim Jong Il's birthday, February 16. Over the decades, however, rampant inflation eroded the currency's value, and from 2001 the government abandoned the rate in favor of those closer to the black market's."
			)
		},
		{
			ids: ['DDM'],
			from: 1948,
			to: 1990,
			cite: wiki('East German mark', [
				'However, due to limited convertibility and a restricted export profile, it was essentially worthless outside of East Germany.',
				'On the black market, the exchange rate was about 5 to 10 Mark der DDR to one Deutsche Mark.'
			])
		},
		{
			ids: ['BGL'],
			from: 1962,
			to: 1989,
			cite: wiki('Bulgarian lev', [
				"However, like other Communist countries' currencies, it was not freely convertible for Western funds.",
				'Consequently, black market rates were five to ten times higher than the official rate.'
			])
		},
		{
			ids: ['ROL'],
			from: 1970,
			to: 1989,
			cite: wiki('Romanian leu', [
				'Between 1970 and 1989, the official exchange rate was fixed by the government through law.',
				'This exchange rate was used by the government to calculate the value of foreign trade, but foreign currency was not available to be bought and sold by private individuals.'
			])
		}
	];

/**
 * Annual averages of Reinhart and Rogoff's monthly parallel-market premium over the official rate
 * (percent) and the official rate itself, 1946–1998, by country (ISO 3166 alpha-2). Derived once
 * from their workbook by scripts/data/derive/parallel-premia.py into sources/parallel-premia.json.
 */
const PARALLEL: {
	rows: Record<string, Record<string, [premium: number, official: number]>>;
	dual: Record<string, number[]>;
	dualCovered: Record<string, [number, number]>;
} = JSON.parse(
	readFileSync(
		resolve(dirname(fileURLToPath(import.meta.url)), 'sources/parallel-premia.json'),
		'utf8'
	)
);
const PREMIA = PARALLEL.rows;

/** A parallel premium above this marks the official rate as uncertain (C). */
export const PREMIUM_THRESHOLD = 10;

/**
 * The note for an official rate whose parallel-market premium that year exceeded the threshold
 * (rated C), else undefined. Applies only when `value` is that official rate (within 10% of
 * Reinhart and Rogoff's): a market rate, or one in another unit, is left alone. `area` is the
 * issuing country (ISO 3166 alpha-2); `value` is local units per US dollar.
 */
export function parallelPremium(area: string, year: number, value: number): string | undefined {
	const row = PREMIA[area]?.[String(year)];
	if (!row) return undefined;
	const [p, official] = row;
	if (p <= PREMIUM_THRESHOLD || Math.abs(Math.log(value / official)) > Math.log(1.1))
		return undefined;
	// Where Ilzetzki, Reinhart and Rogoff cover the year, they must also flag a dual or parallel
	// market (Reinhart and Rogoff's premium for Argentina's 1992–93 convertibility peso isn't
	// backed by one).
	const covered = PARALLEL.dualCovered[area];
	if (covered && year >= covered[0] && year <= covered[1] && !PARALLEL.dual[area]?.includes(year))
		return undefined;
	const band =
		p > 100 ? 'more than double' : p > 50 ? '50–100% more' : p > 25 ? '25–50% more' : '10–25% more';
	return `Official rate; on the parallel market a dollar cost ${band} on average that year (Reinhart and Rogoff, official and parallel exchange rates), so it may not reflect what the currency was worth. Treat as a rough guide.`;
}

export function exchangeControl(id: CurrencyId, year: number): string | undefined {
	const e = EXCHANGE_CONTROLS.find((x) => x.ids.includes(id) && year >= x.from && year <= x.to);
	return (
		e &&
		`Official rate under exchange controls, which may not reflect what the currency was worth; treat as a rough guide. ${citeText(e.cite)}.`
	);
}

/**
 * Clio Infra leaves 0% years blank (checked against BIS data when the pipeline was written), so
 * short blanks are filled with 0% and rated C. But a blank next to inflation (or deflation)
 * beyond this many percent a year, in Clio's own neighbouring values, is left as a gap: there it
 * means "unrecorded", not 0% (Hungary 1946, Zimbabwe 2008, Thailand 1942–43, all of which the
 * data audit found filled as 0%). Early series routinely swing ±25% with harvests, so the bar
 * is higher than that.
 */
export const CALM_INFLATION = 50;

/**
 * Index values inconsistent with their neighbours in every source we have, replaced by
 * log-linear interpolation and rated D (Rough).
 */
export const CPI_REPAIRS: { economy: EconomyId; year: number; why: string }[] = [];

export function repairCpi(e: EconomyId, points: Points): void {
	for (const r of CPI_REPAIRS) {
		if (r.economy !== e) continue;
		const a = points.get(r.year - 1);
		const b = points.get(r.year + 1);
		if (!a || !b) continue;
		points.set(r.year, {
			value: Math.sqrt(a.value * b.value),
			source: points.get(r.year)?.source ?? a.source,
			tier: 'D',
			note: `${r.why} Interpolated between ${r.year - 1} and ${r.year + 1}.`
		});
	}
}

/**
 * Changes of base inside a source, hidden by our own chaining across them: the years bridging
 * the change are dropped and the year declared a break, so no price ratio spans it.
 */
export const CPI_SPLITS: { economy: EconomyId; year: number; why: string }[] = [];

/** Apply CPI_SPLITS to `points`; returns the break years to declare. */
export function splitCpi(e: EconomyId, points: Points): number[] {
	const out: number[] = [];
	for (const s of CPI_SPLITS) {
		if (s.economy !== e || !points.has(s.year)) continue;
		const native = points.get(s.year)!.source;
		for (let y = s.year - 1; points.has(y) && points.get(y)!.source !== native; y--)
			points.delete(y);
		out.push(s.year);
	}
	return out;
}

/**
 * Years whose level rests on a source rate that disagrees with the neighbouring index, without
 * a way to tell which is right: rated D (Rough) with a note.
 */
export const CPI_DOUBTS: { economy: EconomyId; years: [number, number]; why: string }[] = [];

export function doubtCpi(e: EconomyId, points: Points): void {
	for (const d of CPI_DOUBTS) {
		if (d.economy !== e) continue;
		for (let y = d.years[0]; y <= d.years[1]; y++) {
			const p = points.get(y);
			if (p) downgrade(p, 'D', d.why);
		}
	}
}

/** Inflation above this (100% a year) makes an annual average a poor guide (README §6.4). */
export const HIGH_INFLATION = 2;

/** Years in which prices more than doubled, from an index. */
export function highInflationYears(points: Points): Set<number> {
	const out = new Set<number>();
	for (const [y, p] of points) {
		const prev = points.get(y - 1);
		if (prev && p.value / prev.value > HIGH_INFLATION) out.add(y);
	}
	return out;
}

export const HIGH_INFLATION_NOTE =
	'Prices more than doubled this year, so an annual average is a poor guide to any particular date. Treat as order-of-magnitude only.';

/** Lower a point's tier to at least `tier` and add a note (once). */
export function downgrade(p: Point, tier: Tier, note: string): void {
	p.tier = worstTier([p.tier, tier]);
	if (!p.note?.includes(note)) p.note = p.note ? `${p.note} ${note}` : note;
}

// ── Extreme one-year moves ──────────────────────────────────────────────────────

/** A one-year exchange-rate move beyond this factor is suspect (often a unit mix-up). */
export const MAX_FX_MOVE = 10;
/** A one-year price-index fall below this factor is suspect. */
export const MIN_CPI_RATIO = 0.8;
/**
 * Price-index falls are only checked from here: earlier series swing 20–50% a year with
 * harvests, so a fall says nothing about data quality there.
 */
export const CPI_CHECK_FROM = 1900;

/**
 * Extreme moves explained by a cited event (a reform, devaluation or float), keyed
 * "fx.<currency>:<year>" or "cpi.<economy>:<year>". Moves not listed are rated D.
 */
export const EXPLAINED_MOVES: Record<string, Citation> = {
	'fx.MMK:2012': wiki(
		'Myanmar kyat',
		'On 2 April 2012, the Central Bank of Myanmar announced that the value of the kyat against the US dollar would float, setting an initial rate of Ks.818/- per US dollar.'
	),
	// The 2001 figure is the official rate (47.5); 2002's comes from the new afghani at 1,000 old,
	// i.e. the market rate the official one had left behind.
	'fx.AFA:2002': wiki('Afghan afghani', [
		'the gap between the official and free-market exchange rates widened in the 1980s and during the civil war thereafter',
		'36,000 in January 2002.'
	]),
	// 1990 is the official 0.31; from 1991 the market rate (Penn World Table), which the
	// official rate no longer tracked.
	'fx.IQD:1991': factbook(
		1995,
		'Iraq',
		'black-market rate (March 1995) US$1 = 1200 Iraqi dinars; semi-official rate US$1 = 650 Iraqi dinars'
	),
	'fx.VNN:1985': wiki(
		'Vietnamese đồng',
		'On 14 September 1985, the dong was revalued again, with one new dong worth 10 old dong.'
	)
};

export const UNEXPLAINED_NOTE =
	'An unusually large one-year move (more than 10× for an exchange rate, or prices falling more than 20%) that no cited event explains, so it is not independently confirmed.';

/** Years in `points` whose move from the year before is extreme, unexplained and not D already. */
export function unexplainedMoves(
	kind: 'fx' | 'cpi',
	key: string,
	points: Points,
	breaks: readonly number[] = []
): number[] {
	const out: number[] = [];
	for (const [y, p] of points) {
		const prev = points.get(y - 1);
		if (!prev || breaks.includes(y) || EXPLAINED_MOVES[`${kind}.${key}:${y}`]) continue;
		if (p.tier === 'D' || prev.tier === 'D') continue;
		const r = p.value / prev.value;
		const extreme =
			kind === 'fx'
				? r > MAX_FX_MOVE || r < 1 / MAX_FX_MOVE
				: y >= CPI_CHECK_FROM && r < MIN_CPI_RATIO;
		if (extreme) out.push(y);
	}
	return out.sort((a, b) => a - b);
}
