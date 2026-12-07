/**
 * CHECK ONLY, never shipped: Western University's terms forbid re-using the site's content "without
 * the express prior written permission of Western" (decided 2026-12-07; permission could be asked of
 * the project, maya@uwo.ca). Used by a golden test, where the files are cached, to check the
 * ratios the app does ship against an independent series.
 *
 * Gold against silver in the Islamic world, 698–1065, where Byzantium and the West leave no market
 * ratio (docs/research/deep-history-backlog.md): dirhams to the dinar from Ashtor's and Goitein's
 * rates, times a dirham's silver over a dinar's gold, from the coins' measured fineness. All from
 * the spreadsheets of "Measuring the Medieval Islamic Economy" (Western University; © Western
 * University, no licence: the figures are cited as facts):
 *
 * - Ashtor, Histoire des prix et des salaires dans l'orient médiéval (1969), and Goitein, A
 *   Mediterranean Society I (1967): dirhams to the dinar.
 * - Al-Saa'd (1999) and Noonan (1980): dirhams' fineness and silver; Ehrenkreutz (1963): dinars'.
 *
 * Only rates for good silver are used: from the 10th century many dirhams were debased (Goitein's
 * rates reach 1:200 and 1:1000 for base coins), so a rate for "high quality" or "full silver"
 * dirhams is taken at the dirham's legal 2.975 g of silver at 90–100% fine. Every point is D, with
 * the range its weights and fineness give; the years between are estimated (E).
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { citeText, wiki } from '../cite.js';
import type { AncientAnchor } from './ancient.js';
import { cached } from './fetch.js';
import { readSheets } from './xlsx.js';

const SITE = 'https://medievalislamiceconomy.uwo.ca';
const FILES = {
	iraq: ['mmie-ashtor-iraq.xlsx', '/money_coinage/exchange_rates/7th to 13th Century Ashtor.xlsx'],
	egypt: [
		'mmie-ashtor-goitein-egypt.xlsx',
		'/money_coinage/exchange_rates/9th to 14th Century Ashtor and Goitein.xlsx'
	],
	gold: [
		'mmie-gold-ehrenkreutz.xlsx',
		'/money_coinage/metal_fineness/Gold-Fineness-Ehrenkreutz.xlsx'
	],
	noonan: [
		'mmie-silver-noonan.xlsx',
		'/datasets/money_coinage/Silver/Fineness/2015 Update - Money Coinage - Silver Fineness Noonan.xlsx'
	],
	alsaad: [
		'mmie-silver-alsaad.xlsx',
		'/datasets/money_coinage/Silver/Fineness/2015 Update - Money Coinage - Silver Fineness Al-Saad.xlsx'
	]
} as const;
type Row = Record<string, unknown>;
const rowsOf = async (k: keyof typeof FILES): Promise<Row[]> =>
	readSheets(await cached(FILES[k][0], encodeURI(SITE + FILES[k][1]))).flat();

/** The dinar's 4.25 g and the dirham's 2.97 g (coins of 698–704 averaging 2.71 g). */
export const DINAR_DIRHAM_CITES = [
	wiki(
		'Gold dinar',
		'This type was used without appreciable change for the whole of the Umayyad period, the coins being struck to a new and carefully controlled standard of 4.25 grams.'
	),
	wiki(
		'Gold dinar',
		'a completely new type of silver coin was struck at 14 mints to a new nominal weight of 2.97 grams'
	),
	wiki(
		'Gold dinar',
		'The average weight of sixty undamaged specimens of AH 79–84 (698–704 CE) is only 2.71 grams'
	),
	wiki('Dirham', '10 dirham equals 7 mithqal (2.975 gm of silver).')
];
const DINAR = 4.25;
const DIRHAM = 2.97;
const DIRHAM_AVG = 2.71;
const DIRHAM_LEGAL = 2.975;

/** A rate cell: "1:20" as the fraction 0.05, or text such as "1:20-1:22" or "1:15 1/2 nuqra". */
function rateOf(r: Row, col: string): number {
	const v = r[col];
	if (typeof v === 'number' || /^[\d.]+(E-\d+)?$/i.test(String(v))) return 1 / Number(v);
	throw new Error(`MMIE: not a plain rate: ${JSON.stringify(v)}`);
}
/** The row whose first cell starts with `label` (and second with `place`, if given). */
function find(rows: Row[], label: string, place?: string): Row[] {
	const out = rows.filter(
		(r) =>
			String(r.A ?? '').trim() === label &&
			(place === undefined || String(r.B ?? '').trim() === place)
	);
	if (!out.length) throw new Error(`MMIE: no row "${label}"${place ? ` (${place})` : ''}`);
	return out;
}

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const yearOf = (a: unknown) => Number(/\d{3,4}/.exec(String(a))?.[0]);
/** Fineness (column D, a fraction) of the rows dated `from`–`to`. */
const fineness = (rows: Row[], from: Year, to: Year) => {
	const xs = rows
		.filter((r) => Number(r.D) > 0 && Number(r.D) <= 1 && yearOf(r.A) >= from && yearOf(r.A) <= to)
		.map((r) => Number(r.D));
	if (xs.length < 3) throw new Error(`MMIE: too few assays ${from}–${to}`);
	return { mean: mean(xs), min: Math.min(...xs), max: Math.max(...xs), n: xs.length };
};

interface Point {
	years: [Year, Year];
	rate: number;
	rateLow: number;
	rateHigh: number;
	/** Grams of silver in a dirham: mid, low, high. */
	silver: [number, number, number];
	/** Fineness of the dinar (its gold, × 4.25 g): mid, low, high. */
	gold: [number, number, number];
	what: string;
}

/** As XAU anchors, in ounces of gold per ounce of silver, D, with their ranges. */
export async function islamicGoldRatios(): Promise<AncientAnchor[]> {
	const [iraq, egypt, gold, noonan, alsaad] = [
		await rowsOf('iraq'),
		await rowsOf('egypt'),
		await rowsOf('gold'),
		await rowsOf('noonan'),
		await rowsOf('alsaad')
	];

	// Dinars' gold by period (Ehrenkreutz's assays start c. 800: the earliest stand for the 8th
	// century too).
	const g9 = fineness(gold, 800, 899);
	const g10 = fineness(gold, 900, 999);
	const g11 = fineness(gold, 1000, 1099);
	const dinar = (f: { mean: number; min: number; max: number }): [number, number, number] => [
		f.mean,
		Math.max(f.min, 0.9),
		1
	];
	// Umayyad dirhams (Al-Saa'd: Wasit, 708–749) at 2.71–2.97 g.
	const um = fineness(alsaad, 700, 749);
	// Abbasid dirhams of 775–799 (Noonan): grams of silver measured (column F).
	const ab = noonan
		.filter((r) => yearOf(r.A) >= 775 && yearOf(r.A) <= 799 && parseFloat(String(r.F)) > 0)
		.map((r) => parseFloat(String(r.F)));
	if (ab.length < 10) throw new Error('MMIE: too few Abbasid dirhams');
	const abbasid: [number, number, number] = [mean(ab), Math.min(...ab), Math.max(...ab)];
	const good: [number, number, number] = [DIRHAM_LEGAL * 0.95, DIRHAM_LEGAL * 0.9, DIRHAM_LEGAL];

	const fustat = rateOf(
		find(egypt, '7th Century-8th Century', 'Unspecified (assume Fustāt)')[0]!,
		'C'
	);
	const late8 = find(iraq, 'Late 8th Century').map((r) => rateOf(r, 'C'));
	const early9 = String(find(iraq, 'Early 9th Century')[0]!.C);
	if (early9 !== '1:20-1:22') throw new Error(`MMIE: early 9th century rate is ${early9}`);
	const mid9 = rateOf(find(iraq, 'Mid 9th Century')[0]!, 'C');
	const mid10 = String(find(egypt, 'Mid 10th Century')[0]!.C);
	if (mid10 !== '1:15 1/2 nuqra') throw new Error(`MMIE: mid 10th century rate is ${mid10}`);
	const qayrawan = String(find(egypt, '1045-1057', 'Qayrawan')[0]!.C);
	if (!qayrawan.startsWith('1:17 (Full silver)'))
		throw new Error(`MMIE: Qayrawan's rate is ${qayrawan}`);
	const mahdiyya = rateOf(find(egypt, '1064', 'al-Mahdiyya')[0]!, 'C');

	const points: Point[] = [
		{
			years: [698, 774],
			rate: fustat,
			rateLow: fustat,
			rateHigh: fustat,
			silver: [DIRHAM_AVG * um.mean, DIRHAM_AVG * um.min, DIRHAM * um.max],
			gold: dinar(g9),
			what: `In Egypt ${fustat.toFixed(0)} dirhams to the dinar “most of the time” in the 7th–8th centuries (Ashtor, p. 77), for Umayyad dirhams of 2.71–2.97 g at ${pct(um.min)}–${pct(um.max)} silver (Al-Saa'd, ${um.n} assays)`
		},
		{
			years: [775, 799],
			rate: mean(late8),
			rateLow: Math.min(...late8),
			rateHigh: Math.max(...late8),
			silver: abbasid,
			gold: dinar(g9),
			what: `In Baghdad ${late8.map((x) => x.toFixed(2)).join(' and ')} dirhams to the dinar in the late 8th century (Ashtor, p. 40), for Abbasid dirhams of ${abbasid[1].toFixed(2)}–${abbasid[2].toFixed(2)} g of silver (Noonan, ${ab.length} coins)`
		},
		{
			years: [800, 832],
			rate: 21,
			rateLow: 20,
			rateHigh: 22,
			silver: abbasid,
			gold: dinar(g9),
			what: 'In Baghdad 20–22 dirhams to the dinar in the early 9th century (Ashtor, p. 40), at the late 8th century’s dirham'
		},
		{
			years: [833, 865],
			rate: mid9,
			rateLow: mid9,
			rateHigh: mid9,
			silver: abbasid,
			gold: dinar(g9),
			what: `In Baghdad ${mid9.toFixed(2)} dirhams to the dinar in the mid 9th century (Ashtor, p. 40), at the late 8th century’s dirham`
		},
		{
			years: [930, 970],
			rate: 15.5,
			rateLow: 15.5,
			rateHigh: 15.5,
			silver: good,
			gold: dinar(g10),
			what: 'In Egypt 15½ dirhams of “high quality silver” (nuqra) to the dinar in the mid 10th century (Ashtor, p. 121), at the dirham’s legal 2.975 g, 90–100% fine'
		},
		{
			years: [1045, 1065],
			rate: (17 + mahdiyya) / 2,
			rateLow: 17,
			rateHigh: mahdiyya,
			silver: good,
			gold: dinar(g11),
			what: `In Ifriqiya 17 “full silver” dirhams to the dinar in 1045–1057 and ${mahdiyya.toFixed(2)} in 1064 (Goitein, pp. 375–377), at the dirham’s legal 2.975 g, 90–100% fine`
		}
	];
	return points.map((p) => {
		const ratio = (p.rate * p.silver[0]) / (DINAR * p.gold[0]);
		const lo = (p.rateLow * p.silver[1]) / (DINAR * p.gold[2]);
		const hi = (p.rateHigh * p.silver[2]) / (DINAR * p.gold[1]);
		const tier: Tier = 'D';
		return {
			year: (p.years[0] + p.years[1]) / 2,
			span: (p.years[1] - p.years[0]) / 2,
			value: 1 / ratio,
			low: 1 / hi,
			high: 1 / lo,
			tier,
			source: 'mmie (check only)',
			note: `Gold at about ${ratio.toFixed(1)} times its weight in silver (${lo.toFixed(1)}–${hi.toFixed(1)}), ${p.years[0]}–${p.years[1]} CE: ${p.what}, against dinars of 4.25 g at ${pct(p.gold[1])}–100% gold (Ehrenkreutz). Measuring the Medieval Islamic Economy (Western University). ${DINAR_DIRHAM_CITES.map(citeText).join(' ')}`
		};
	});
}
const pct = (x: number) => `${Math.round(x * 100)}%`;
