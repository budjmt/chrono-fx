/**
 * The pound sterling's silver, year by year (docs/research/deep-history-backlog.md §2.1): from
 * Allen and Unger's Global Commodity Prices database (DANS edition, CC0), whose London series is
 * Robert Allen's, carried back from 1259 to 1209 along Gregory Clark's. The research behind it is in
 * docs/research/m5/medieval.md.
 *
 * Grams of silver in a pound of 240 pence, so the pound converts by weight of silver (and through
 * silver to anything priced in it) before its yearly rate to the dollar starts (1789). Checked
 * against Wikipedia's figures for the sterling penny of 1158 and the pound of 1601.
 */
import { wartimeAnchors } from './state-scales.js';
import type { SourceId, Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, ncColonialRecords, read, wiki } from '../cite.js';
import type { AncientAnchor, AncientSeries } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';
import { cachedCsv } from './csv.js';
import { metzCologneAlbus } from './metz.js';

/** The DANS edition's Currencies table (CC0): doi:10.17026/dans-zsu-xavf. */
export const ALLEN_UNGER_URL =
	'https://ssh.datastations.nl/api/access/datafile/183975?format=original';

/**
 * The pound's silver runs to 1791, a little past where its yearly rate to the dollar starts (1789):
 * the points after that fill only years the rate leaves empty (1790; history.ts pointAt).
 */
const UNTIL: Year = 1791;
/** Allen's own series starts in 1259; the years before are carried back along Clark's. */
const ALLEN_FROM: Year = 1259;

/** The sterling penny of 1158 and the pound of 1601, as Wikipedia gives them. */
export const POUND_SILVER_CITES = [
	wiki(
		'Pound sterling',
		'In 1158, a new coinage was introduced by King Henry II (known as the Tealby penny), with a Tower Pound (5,400 grains, 349.9 g) of 92.5% silver minted into 240 pennies, each penny containing 20.82 grains (1.349 g) of fine silver.'
	),
	wiki(
		'Gold standard',
		'Hence the pound sterling was originally 324 g fine silver, but fell to 111.36 g by 1601.'
	)
];

/** The Currencies table's rows. The files are Latin-1 ("ç" in French names). */
const currencyRows = () =>
	cachedCsv(
		'allen-unger-currencies.tab',
		ALLEN_UNGER_URL,
		['Geography', 'Name', 'Year', 'Factor', 'Metal', 'Source Location'],
		undefined,
		'latin1'
	);

/** The Commodities table's rows. */
const commodityRows = () =>
	cachedCsv(
		'allen-unger-commodities.tab',
		COMMODITIES_URL,
		[
			'Commodity',
			'Variety',
			'Market',
			'Original Measure',
			'Standard Measure',
			'Original Currency',
			'Standard Currency',
			'Item_Years',
			'Item_Value_Original',
			'Item_Value_Standardized',
			'Source_Raw'
		],
		undefined,
		'latin1'
	);

/**
 * The pound's grams of silver, 1209–1791, as anchors in ounces of silver: one per run of years at
 * the same standard (two where a run has an even number of years, so that none reaches into the
 * next). B from Allen's own series, C for 1209–1258, carried back.
 */
export async function poundSilver(): Promise<AncientSeries> {
	return silverSeries({
		id: 'GBP',
		geography: 'London',
		name: 'British Pound',
		from: 1209,
		until: UNTIL,
		tierOf: (y) => (y < ALLEN_FROM ? 'C' : 'B'),
		describe: (run, tier) => {
			const how =
				tier === 'C'
					? 'carried back from 1259 along Clark’s series'
					: 'Allen’s London series, from the mint’s standards';
			// Wikipedia's figure, where it confirms the run: 240 × 1.349 g, and 111.36 g.
			const confirms = POUND_SILVER_CITES.filter(
				(_, i) => Math.abs(run.grams - [240 * 1.349, 111.36][i]!) / run.grams < 0.005
			);
			return `The pound of 240 pence held ${run.grams.toFixed(2)} g of silver (${(run.grams / 240).toFixed(3)} g a penny), ${span(run)}: ${how} (Allen–Unger, Global Commodity Prices).${confirms.map((c) => ` ${citeText(c)}`).join('')}`;
		}
	});
}

/**
 * Cologne's albus: Ebeling and Irsigler's own table (GESIS ZA8014, read from a copy in the user's
 * cache) names the coin reforms behind its jumps and the Raderalbus from 1512; Metz checks its ends
 * and the inflation of 1511–1560.
 */
export const ALBUS_CITES = [
	read(
		'Ebeling, D. and Irsigler, F. (1976). Getreideumsatz, Getreide- und Brotpreise in Köln 1368–1797, part 1, pp. xxxviii ff., as GESIS gives it (data file ZA8014, sheet “Geldwerte”)',
		'https://search.gesis.org/research_data/ZA8014',
		[
			'Sprünge aufgrund von Münzreformen: 1494, Wert eventuell: 0,750; 1511, Wert eventuell : 0,520; 1566, Wert eventuell: 0,472.',
			'1512: Raderalbus'
		]
	),
	book('metz-1991', 66, [
		'the silver fine weight equivalent of the accounting albus sank from 1.737 (= 100%) to 0.178 (= 10%) grammes'
	]),
	book('metz-1991', 66, [
		'the periods 140Q-1452, 1452-1511 and 1511-1560 proved to be ones of extremely high inflation'
	])
];

/** The gulden of account: 60 kreuzer of 4 pfennigs, 240 pfennigs. */
export const GULDEN_PFENNIG_CITES = [
	wiki(
		'South German gulden',
		'It was divided into 60 kreuzer, with each kreuzer worth 4 pfennig or 8 heller.'
	)
];

/** The złoty of account, 30 grosz, from 1496 into the 19th century. */
export const ZLOTY_GROSZ_CITES = [
	wiki(
		'Polish złoty',
		'In 1496, the Sejm parliament debated on the creation of a domestic currency and approved the złoty, which until then acted as a unit of account.'
	),
	wiki(
		'Polish złoty',
		'An exchange rate of 30 grosz was imposed for one gold piece, which remained the traditional subdivision until the 19th century.'
	)
];

/** The real of account, 34 maravedís, as it parted from silver (R-138). */
export const VELLON_CITES = [
	wiki(
		'Spanish real',
		'The various financial crises under King Philip II gave rise starting in 1600 to the real de vellón'
	),
	book('garcia-de-paso-2000', 60, 'Premio de la plata (cociente maravedí de vellón')
];
export const VELLON_DOLLAR_CITES = [wiki('Spanish real', 'was finally fixed in 1737 at')];

/** The guilder's silver: Wikipedia's 1434 gulden, the 1541 Karolusgulden and the 1680 gulden. */
export const GUILDER_SILVER_CITES = [
	wiki(
		'Dutch guilder',
		'The gulden, equal to 20 stuiver or 32.6 g fine silver, and approximately equal to the French livre parisis.'
	),
	wiki('Dutch guilder', 'the silver Karolusgulden of 19.07 grams fine silver in 1541'),
	wiki(
		'Dutch guilder',
		'A silver 1-gulden denomination weighing 10.61 g, 0.91 fine, was minted by the States of Holland and West Friesland in 1680.'
	)
];
/** Before 1540 the series swings (the 1480s' debasements and recoinages): C. */
const GUILDER_B_FROM: Year = 1540;

/**
 * The Dutch guilder's grams of silver, 1450–1791 (van Zanden's Amsterdam series, from de Vries
 * and van der Woude), before its yearly rate to the dollar starts (1792). Within 1% of Wikipedia's
 * 32.6 g (1434) and 19.07 g (1541) and of the 1680 coin's 9.66 g; the 9.61 g of 1681–1791 is
 * within 3% of what the first dollar rate implies (24.06 g ÷ 2.577 = 9.34 g).
 */
export async function guilderSilver(): Promise<AncientSeries> {
	const series = await silverSeries({
		id: 'NLG',
		geography: 'Amsterdam',
		name: 'Dutch Guilder',
		from: 1450,
		until: 1791,
		tierOf: (y) => (y < GUILDER_B_FROM ? 'C' : 'B'),
		describe: (run, tier) =>
			`The guilder of 20 stuivers held ${run.grams.toFixed(2)} g of silver, ${span(run)}: van Zanden’s Amsterdam series (Allen–Unger, Global Commodity Prices)${tier === 'C' ? '; before 1540 the standard swung with debasements and recoinages' : ''}. ${GUILDER_SILVER_CITES.map(citeText).join(' ')}`
	});
	// 1434, the guilder's first figure (Wikipedia's 32.6 g, within 0.6% of 1450's 32.4 g): the
	// years between are estimated, so the series reaches 16 years.
	const first: AncientAnchor = {
		year: 1434,
		span: 0,
		value: TROY_OUNCE / 32.6,
		tier: 'C',
		source: 'wiki-guilder',
		note: `The gulden of 1434, 20 stuivers, held 32.6 g of silver. ${citeText(GUILDER_SILVER_CITES[0]!)}`
	};
	return { ...series, reach: 1450 - 1434, anchors: [first, ...series.anchors] };
}

interface Run {
	from: Year;
	to: Year;
	grams: number;
}
const span = (run: Run) => (run.from === run.to ? `${run.from}` : `${run.from}–${run.to}`);

/**
 * A currency's grams of silver, year by year from Allen–Unger's Currencies table, as anchors in
 * ounces of silver: one per run of years at the same standard (two where a run has an even number
 * of years, so that none reaches into the next).
 */
/**
 * A series' grams of silver from Allen–Unger's Currencies table, `from`–`until` without a gap, as
 * runs of years at the same value and tier.
 */
async function runsOf(o: {
	geography: string;
	name: string;
	from: Year;
	until: Year;
	tierOf: (year: Year) => Tier;
	/** Where a year has two rows that disagree, the one whose Source Location contains this. */
	prefer?: string;
	/** Only rows in this metal: Cologne's albus and Navarre's penny have a gold series as well. */
	metal?: 'Silver' | 'Gold';
	/** For a year listed twice, the value to keep (the other being the source's alternative). */
	keep?: Partial<Record<Year, number>>;
}): Promise<Run[]> {
	const years = (await currencyRows())
		.filter(
			(r) => r.Geography === o.geography && r.Name === o.name && (!o.metal || r.Metal === o.metal)
		)
		.map((r) => ({
			year: Number(r.Year),
			grams: Number(r.Factor),
			preferred: !!o.prefer && (r['Source Location'] ?? '').includes(o.prefer)
		}))
		.filter((r) => r.year >= o.from && r.year <= o.until && r.grams > 0)
		.filter((r) => o.keep?.[r.year] === undefined || Math.abs(r.grams - o.keep[r.year]!) < 1e-9)
		// The preferred copy first within a year, so it is the one kept.
		.sort((a, b) => a.year - b.year || Number(b.preferred) - Number(a.preferred))
		// Genoa's series lists each year twice, from two copies of Abad's file: keep one. Where the
		// two disagree the series must name the copy it prefers.
		.filter((r, i, all) => {
			const prev = all[i - 1];
			if (prev?.year !== r.year) return true;
			if (Math.abs(prev.grams - r.grams) > 1e-9 && !prev.preferred)
				throw new Error(`Allen–Unger: ${o.name} has two values for ${r.year}`);
			return false;
		});
	if (years[0]?.year !== o.from || years.length !== o.until - o.from + 1)
		throw new Error(
			`Allen–Unger: ${o.name}'s silver should run ${o.from}–${o.until} without a gap`
		);
	const runs: Run[] = [];
	for (const { year, grams } of years) {
		const last = runs.at(-1);
		if (last && Math.abs(last.grams - grams) < 1e-9 && o.tierOf(last.to) === o.tierOf(year))
			last.to = year;
		else runs.push({ from: year, to: year, grams });
	}
	return runs;
}

/**
 * Anchors for runs: [year − span, year + span] covers an odd number of years, so a run with an
 * even number takes two, and none reaches into the next.
 */
function anchorsOfRuns(
	runs: Run[],
	o: {
		tierOf: (year: Year) => Tier;
		value: (run: Run) => number;
		describe: (run: Run, tier: Tier) => string;
		source?: string;
	}
): AncientAnchor[] {
	const anchors: AncientAnchor[] = [];
	for (const run of runs) {
		const tier = o.tierOf(run.from);
		const note = o.describe(run, tier);
		const pieces: [Year, Year][] =
			(run.to - run.from) % 2 === 0
				? [[run.from, run.to]]
				: [
						[run.from, run.from],
						[run.from + 1, run.to]
					];
		for (const [from, to] of pieces)
			anchors.push({
				year: (from + to) / 2,
				span: (to - from) / 2,
				value: o.value(run),
				tier,
				source: o.source ?? 'allen-unger',
				note
			});
	}
	return anchors;
}

async function silverSeries(o: {
	id: string;
	geography: string;
	name: string;
	from: Year;
	until: Year;
	tierOf: (year: Year) => Tier;
	describe: (run: Run, tier: Tier) => string;
}): Promise<AncientSeries> {
	const runs = await runsOf(o);
	const anchors = anchorsOfRuns(runs, { ...o, value: (run) => TROY_OUNCE / run.grams });
	return { id: o.id, hub: 'XAG', reach: 0, anchors };
}

/** The New Castilian maravedí's grams of silver, 1501–1800, year by year. */
export async function vellonMaravedi(): Promise<Map<Year, number>> {
	const out = new Map<Year, number>();
	for (const run of await runsOf({
		geography: 'New Castile',
		name: 'New Castile vellon maravedis',
		from: 1501,
		until: 1800,
		tierOf: () => 'C'
	}))
		for (let y = run.from; y <= run.to; y++) out.set(y, run.grams);
	return out;
}

/** The florin's 3.499 g of gold (Wikipedia, "Florin"). */
const FLORIN_GOLD = 3.499;
export const FLORIN_GOLD_CITE = wiki(
	'Florin',
	"It had 54 grains (3.499 grams, 0.1125 troy ounces) of nominally pure or 'fine' gold"
);
/** Florence's ratio runs to 1499: Laughlin's 20-year averages take over from 1501 (ancient.ts). */
export const FLORENCE_RATIO_UNTIL: Year = 1499;

/**
 * Gold against silver in Florence, 1252–1499, year by year: the florin's price in silver
 * (Cipolla's series, in Allen–Unger's "Florentine Florin") over its 3.499 g of gold. As ounces of
 * gold per ounce of silver, the XAU series' unit. C: one market's price of its own gold coin.
 * 1291–1323 comes from FLORIN_PRICES (ancient.ts) instead (R-077, the user's choice 2026-12-17):
 * Cipolla's 10.0 and 10.8, held flat to 1323, put the florin at 18 Venetian grossi where the papal
 * accounts have 24, and at 28 pence where England's have 37½. 1350–1374 comes from Florence's own price
 * of the florin in soldi (Zanetti, FLORIN_PRICES) instead (R-105, the user's choice 2026-12-17):
 * Cipolla's 9.4 put the florin at 57 soldi where Zanetti has 68 to 69, and 15% low in sterling.
 * Checked: 10.6 in 1284, against 10.7 from Venice's ducat at 18 grossi; 10.8 in 1503, against
 * Soetbeer's 10.75 for 1501–1520.
 */
export async function florenceGoldRatios(): Promise<AncientAnchor[]> {
	const runs: Run[] = [];
	for (const [from, until] of [
		[1252, 1290],
		[1324, 1349],
		[1375, FLORENCE_RATIO_UNTIL]
	] as [Year, Year][])
		runs.push(
			...(await runsOf({
				geography: 'Florence',
				name: 'Florentine Florin',
				from,
				until,
				tierOf: () => 'C'
			}))
		);
	return anchorsOfRuns(runs, {
		tierOf: () => 'C',
		value: (run) => FLORIN_GOLD / run.grams,
		describe: (run) =>
			`Gold at ${(run.grams / FLORIN_GOLD).toFixed(2)} times its weight in silver, ${span(run)}: the florin at ${run.grams.toFixed(1)} g of silver in Florence (Cipolla, in Allen–Unger, Global Commodity Prices). ${citeText(FLORIN_GOLD_CITE)}`
	});
}

/** The florin "equal to the lira" in 1252, and the Tuscan lira's silver in 1803. */
export const FLORENTINE_LIRA_CITES = [
	wiki(
		'Florin',
		'At the time the value of the florin was equal to the lira of 20 shillings (soldi), with a shilling divided into 12 pfennigs (piccoli).'
	),
	wiki(
		'Tuscan lira',
		'In 1803 the Tuscan lira was equivalent to 0.84 French francs, 0.84 Italian lira, or 3.78 grams of fine silver.'
	)
];

/**
 * The Florentine (later Tuscan) lira's silver, 1252–1826, from Malanima's Florence series
 * (Allen–Unger, "Florentine Lira"), until the Tuscan fiorino replaced it. Checked: 35.0 g in 1252,
 * when the florin (37.5 g of silver in Florence) was "equal to the lira"; 3.80 g from 1791,
 * against Wikipedia's 3.78 g in 1803. C: decade benchmarks for most of it.
 * 1320–1336 comes from the florin's price in soldi (Zanetti, ancient.ts) instead (R-105, the user's
 * choice 2026-12-17): Malanima's 12.8 g and 14.4 g put the florin at 70–79 soldi where Zanetti has 60–67.
 * The years between those points are joined (reach 20), at E.
 */
export const LIRA_FROM_FLORIN: [Year, Year] = [1320, 1336];
export async function florentineLiraSilver(): Promise<AncientSeries> {
	const [from, to] = LIRA_FROM_FLORIN;
	const part = (a: AncientAnchor, lo: number, hi: number): AncientAnchor => ({
		...a,
		year: (lo + hi) / 2,
		span: (hi - lo) / 2
	});
	const s = await silverSeries({
		id: 'X-XFL',
		geography: 'Florence',
		name: 'Florentine Lira',
		from: 1252,
		until: 1826,
		tierOf: () => 'C',
		describe: (run) =>
			`The Florentine lira of 20 soldi held ${run.grams.toFixed(2)} g of silver, ${span(run)}: Malanima’s Florence series (Allen–Unger, Global Commodity Prices). ${FLORENTINE_LIRA_CITES.map(citeText).join(' ')}`
	});
	const anchors = s.anchors.flatMap((a) => {
		const [lo, hi] = [a.year - a.span, a.year + a.span];
		if (hi < from || lo > to) return [a];
		return [
			...(lo < from ? [part(a, lo, from - 1)] : []),
			...(hi > to ? [part(a, to + 1, hi)] : [])
		];
	});
	return { ...s, reach: 20, anchors };
}

/**
 * Pennsylvania's paper money against coin (R-170, 2026-12-25). The pound of account stays at the exchange
 * on London: that was a pound in coin, as the rate stayed near its par of 166.7 (147.5 to 180 in 1780–89) while the paper
 * passed at up to 5 for one (Bezanson, tables 4 and 6). The paper has scattered months only, so it gets
 * a note and no series.
 */
export const PENNSYLVANIA_CITES = [
	book('bezanson-1951', 326, [
		'was not rated above 3 to one in 1782 and even as late as January 1783',
		'state paper fell to 2.5 to 3 for one in exchange for specie',
		'the year was at a discount of not more than 5 to 11 per cent',
		'payments to tradesmen and laborers—it passes at full value'
	])
];
const paper = (ratios: string) =>
	` This is the pound in coin. The state’s paper pounds often passed for less: ${ratios} for one in coin, in the months known (Bezanson 1951, p. 345).`;
const PENNSYLVANIA_PAPER: Record<Year, string> = {
	1780: ' This is the pound in coin. In paper the year’s mean was 63 for one, by the state’s scale of depreciation (Phillips 1866, p. 207).',
	1781: paper('1.33 to 5'),
	1782: paper('3 to 4'),
	1783: paper('3 in January and 1.25 to 1.33 later'),
	1785: paper('1.12 to 3 from September on'),
	1786: paper('1.05 to 1.12'),
	1787: paper('1.10 to 1.75'),
	1788: paper('1.43 to 1.56'),
	1789: paper('1.13 to 1.43')
};

/**
 * Colonial pounds of account in silver (R-024, 2026-12-14), from Allen–Unger: McCusker's
 * exchange rates on London (Money and Exchange in Europe and America, 1600–1775), turned into
 * silver at sterling's silver by the database (Virginia after 1775 from Carr and Walsh). C: a
 * market rate on sterling, not a coin's standard. Massachusetts's series isn't used: its 29.8 g of
 * 1649 would put the colony's pound at nearly four to sterling.
 */
const COLONIAL_POUNDS: {
	id: string;
	geography: string;
	name: string;
	/** Unbroken runs of years in the table: Pennsylvania lacks 1779, Virginia 1692–1707. */
	ranges: [Year, Year][];
	colony: string;
	/** C unless given: Delaware's is Pennsylvania's, D. */
	tier?: Tier;
	/** Added to a year's note. */
	more?: Record<Year, string>;
	/** The first year back in coin after years shown in paper: the note says so. */
	coinAgain?: Year;
	/** What the note says in place of the colony's own rate (Delaware). */
	basis?: string;
}[] = [
	{
		id: 'X-NYC',
		geography: 'New York',
		name: 'New York Pound',
		ranges: [[1683, 1783]],
		colony: 'New York'
	},
	{
		id: 'X-PAC',
		geography: 'Pennsylvania',
		name: 'Pennsylvania Pound',
		ranges: [
			[1683, 1778],
			[1780, 1790]
		],
		colony: 'Pennsylvania',
		more: PENNSYLVANIA_PAPER
	},
	{
		id: 'X-VAC',
		geography: 'Chesapeake',
		name: 'Virginia Pound',
		ranges: [
			[1691, 1691],
			// 1777–81 are in paper, by the state's own scale (state-scales.ts); the table has them in coin.
			[1708, 1776],
			[1782, 1790]
		],
		colony: 'Virginia',
		coinAgain: 1782
	},
	{
		id: 'X-NJC',
		geography: 'New Jersey',
		name: 'New Jersey Pound',
		ranges: [
			[1703, 1703],
			[1716, 1721],
			[1737, 1766],
			[1774, 1774]
		],
		colony: 'New Jersey'
	},
	{
		id: 'X-MDC',
		geography: 'Maryland',
		name: 'Maryland Hard Pound',
		ranges: [
			[1702, 1702],
			[1709, 1709],
			[1715, 1776],
			[1784, 1784],
			[1787, 1787]
		],
		colony: 'Maryland'
	},
	{
		id: 'X-NCC',
		geography: 'North Carolina',
		name: 'North Carolina Pound',
		ranges: [
			[1715, 1715],
			[1722, 1729],
			[1731, 1731],
			[1735, 1741],
			[1745, 1750],
			[1754, 1775]
		],
		more: {
			1715: ' This is the rate the law set for the paper money. The market rates on either side show that it probably passed for less.'
		},
		colony: 'North Carolina'
	},
	{
		id: 'X-SCC',
		geography: 'South Carolina',
		name: 'South Carolina Pound',
		ranges: [
			[1699, 1775],
			[1777, 1777]
		],
		colony: 'South Carolina'
	},
	{
		id: 'X-GAC',
		geography: 'Georgia',
		name: 'Georgia Pound',
		ranges: [
			[1765, 1765],
			[1768, 1768],
			[1772, 1772],
			[1775, 1775]
		],
		colony: 'Georgia'
	},
	{
		// No table of its own: valued at Pennsylvania's rate, as both rated the dollar at 7s 6d
		// (Robert Morris, 1782, in Chalmers p. 18). An inference, so D.
		id: 'X-DEC',
		geography: 'Pennsylvania',
		name: 'Pennsylvania Pound',
		ranges: [
			[1723, 1778],
			[1780, 1790]
		],
		colony: 'Delaware',
		more: {
			1780: ' This is the pound in coin. In paper the mean of January to July was 56.6 for one, by the state’s scale of depreciation (Phillips 1866, p. 208).'
		},
		tier: 'D',
		basis:
			'Pennsylvania’s rate of exchange on London (McCusker, through Allen–Unger), taken for Delaware’s: both rated the Spanish dollar at 7s 6d (Robert Morris, 1782, quoted by Chalmers, History of Currency in the British Colonies, p. 18)'
	}
];
/**
 * Before McCusker's tables (R-024, 2026-12-17): the first legal ratings of the Spanish piece of
 * eight in three colonies. The pound of account held 20 shillings' worth of the piece of eight's
 * 25.561 g of silver (the Spanish dollar of 1497 to 1727, Wikipedia): 85.20 g at 6s, 102.24 g at
 * 5s (derived).
 */
const CROSBY = (page: number, quote: string) =>
	read(
		`Crosby, S. S. (1875). The Early Coins of America and the Laws Governing their Issue. Boston, p. ${page}`,
		'https://archive.org/details/earlycoinsofamer00cros',
		quote
	);
const EIGHT_G = 25.561;
/** Sterling's silver, 111.358 g to the pound from 1601 to 1816 (Allen–Unger). */
const STERLING_G = 111.3581;
const LEAMING = (page: number, quote: string) =>
	read(
		`Leaming, A., & Spicer, J. (1758; 2nd edn 1881). The Grants, Concessions, and Original Constitutions of the Province of New-Jersey. Somerville, NJ, p. ${page}`,
		'https://archive.org/details/grantsconcession00newj',
		quote
	);
const EARLY_RATINGS: Record<
	string,
	{
		years: [Year, Year];
		shillings: number;
		tier: Tier;
		how: string;
		cite: string;
		/** Grams of silver to the pound, where the rating is of sterling coin (New Jersey). */
		grams?: number;
		source?: string;
	}[]
> = {
	'X-VAC': [
		{
			years: [1645, 1654],
			shillings: 6,
			tier: 'C',
			how: 'Virginia’s legislature fixed the piece of eight at 6s in 1645',
			cite: citeText(
				CROSBY(
					22,
					'The legislature of Virginia [in 1645] prohibited dealing by barter, and established the Spanish piece of eight at six shillings, as the standard of currency for that colony.'
				)
			)
		},
		{
			years: [1655, 1690],
			shillings: 5,
			tier: 'D',
			how: 'in 1655 Virginia lowered it to 5s; Chalmers notes a 6s rating “temporarily in force again in 1679”, and tobacco remained the common money',
			cite: citeText(
				CROSBY(
					22,
					'the Virginian legislature changed the Spanish piece of eight from six shillings, and established it at five shillings sterling, as the standard of its currency.'
				)
			)
		}
	],
	'X-NYC': [
		{
			years: [1672, 1682],
			shillings: 6,
			tier: 'C',
			how: 'the Court of Assizes of October 1672 rated the piece of eight at 6s',
			cite: citeText(
				CROSBY(
					289,
					'a good piece of Eight Spanish Coine, whether of Mexico Sevill or a pillar piece shall be valued and go for six shillings in any payment'
				)
			)
		}
	],
	'X-NJC': [
		{
			years: [1681, 1681],
			shillings: 0,
			grams: STERLING_G / 1.5,
			tier: 'C',
			how: 'West Jersey’s Act of 1681 advanced “an old England shilling, at eighteen pence, this Province pay”, made void from May 1682',
			cite: citeText(
				LEAMING(
					434,
					'old England money shall advance in country pay, (viz.) an old England shilling, at eighteen pence, this Province pay'
				)
			),
			source: 'leaming-spicer-1881'
		},
		{
			years: [1686, 1686],
			shillings: 0,
			grams: STERLING_G * (5 / (7 + 1 / 12)),
			tier: 'C',
			how: 'East Jersey’s Act of 1686 passed the English crown of 5s sterling at 7s 1d (the shilling at 17d, the piece of eight of 14 dwt at 6s)',
			cite: citeText(
				LEAMING(
					287,
					'That an English crown, which is sterling money, shall pass at seven shillings and one penny each crown'
				)
			),
			source: 'leaming-spicer-1881'
		},
		{
			years: [1687, 1702],
			shillings: 0,
			grams: STERLING_G * (5 / (7 + 1 / 12)),
			tier: 'D',
			how: 'East Jersey’s rating of 1686 (the crown at 7s 1d), taken for the years until McCusker’s first rate; West Jersey had its own money',
			cite: citeText(
				LEAMING(
					287,
					'That an English crown, which is sterling money, shall pass at seven shillings and one penny each crown'
				)
			),
			source: 'leaming-spicer-1881'
		}
	],
	'X-GAC': [
		{
			years: [1735, 1740],
			shillings: 0,
			grams: STERLING_G,
			tier: 'C',
			how: 'Georgia’s money was in effect sterling: the Trustees’ sola bills of 1735 were worth their face in pounds sterling in England, and par was £100 Georgia for £100 sterling; the bill rate ran from £107 to £95 and back between 1735 and 1740 (read in a borrowed copy)',
			cite: citeText(
				read(
					'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, pp. 227–228',
					'https://archive.org/details/moneyexchangeine0000mccu',
					'Par was even at £100 Georgia money for £100 sterling.'
				)
			),
			source: 'mccusker-1978'
		},
		{
			years: [1741, 1764],
			shillings: 0,
			grams: STERLING_G,
			tier: 'D',
			how: 'the sola bills, and from 1755 the royal colony’s paper, were kept at a par equal to sterling; McCusker finds the evidence on their market value very poor (the sola bills at a premium in the 1740s and early 1750s, the paper perhaps somewhat depreciated). After 1764 the piece of eight rose to 5s, putting par at £111.11',
			cite: citeText(
				read(
					'McCusker, J. J. (1978). Money and Exchange in Europe and America, 1600–1775: A Handbook. Chapel Hill: University of North Carolina Press, pp. 227–228',
					'https://archive.org/details/moneyexchangeine0000mccu',
					'Par was even at £100 Georgia money for £100 sterling.'
				)
			),
			source: 'mccusker-1978'
		}
	],
	// R-136 (2026-12-28): the first bills of credit, before McCusker's first rate and between his of 1715 and 1722.
	'X-NCC': [
		{
			years: [1712, 1712],
			shillings: 0,
			grams: STERLING_G * (3 / 4),
			tier: 'D',
			how: 'the first paper money, taken at the value of “proclamation money”, £133⅓ to £100 sterling, as it passed “for some small time”; until then trade was mostly by barter',
			cite: citeText(
				ncColonialRecords(
					'IV',
					576,
					'supposed to be equal in value to so much proclamation money and past as such for some small time'
				)
			),
			source: 'nc-colonial-records'
		},
		{
			years: [1713, 1714],
			shillings: 0,
			grams: STERLING_G * (3 / 4) * 0.6,
			tier: 'D',
			how: 'a second issue took about 40% off the paper’s value, to £222 for £100 sterling. No rate for 1714 was found. 1713’s value is kept, though £24,000 more was issued, so 1714 may be too high. The £150 of 1715 is what the law set for the paper, not a sign of recovery',
			cite: citeText(
				ncColonialRecords(
					'IV',
					576,
					'This last emission depreciated the value of the whole about 40 ⅌ cent.'
				)
			),
			source: 'nc-colonial-records'
		},
		{
			years: [1716, 1720],
			shillings: 0,
			grams: STERLING_G / Math.sqrt((20 / 9) * 2.5),
			tier: 'D',
			how: 'an estimate, the middle (geometric mean) of £222 for £100 sterling in 1713 and £250 in early 1721. The £150 of 1715 was the law’s rate, not the market’s, and isn’t used. In January 1717 the governor wrote that the paper was “at a vast discount”',
			cite: citeText(
				ncColonialRecords('II', 270, 'public Bills of Credit which are at a vast discount')
			),
			source: 'nc-colonial-records'
		},
		{
			years: [1721, 1721],
			shillings: 0,
			grams: STERLING_G / 2.5,
			tier: 'D',
			how: '£250 for £100 sterling, from one letter of 5 February 1721: a missionary’s creditors had to take £250 of his local pay for each £100 sterling owed. The next rate, for 1722, is £500, so 1721 may be too high',
			cite: citeText(
				ncColonialRecords(
					'II',
					417,
					'my creditors were obliged to take parish pay with the advance of £150 ⅌ Ct in lieu of Stg money.'
				)
			),
			source: 'nc-colonial-records'
		}
	],
	'X-MDC': [
		{
			years: [1659, 1701],
			shillings: 6,
			tier: 'D',
			how: 'Lord Baltimore’s few shillings of 1659 weighed nine pence sterling, “equivalent to a 6 s. rating of the Piece of Eight” (Chalmers); no other rating is known before 1702',
			cite: citeText(
				book(
					'chalmers-1893',
					6,
					'This depreciation is equivalent to a 6 s. rating of the Piece of Eight.'
				)
			)
		}
	]
};
const earlyAnchors = (id: string, colony: string): AncientAnchor[] =>
	(EARLY_RATINGS[id] ?? []).map((r) => {
		const grams = r.grams ?? (20 / r.shillings) * EIGHT_G;
		const [from, to] = r.years;
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value: TROY_OUNCE / grams,
			tier: r.tier,
			source: r.source ?? (id === 'X-MDC' ? 'chalmers-1893' : 'crosby-1875'),
			note: `The ${colony} pound, ${from === to ? from : `${from}–${to}`}: ${r.how}. ${r.grams ? `At sterling’s 111.358 g of silver to the pound` : `At the piece of eight’s 25.561 g of silver`}, 20 shillings held ${grams.toFixed(2)} g (derived). ${r.cite}`
		};
	});

/**
 * After the war (R-136, 2026-12-25): what each state's pound was worth in the years McCusker and
 * his continuers leave out, up to 1793. Each state kept its own rating of the Spanish dollar (4s 6d
 * sterling): Jefferson and Morris give it in 1782–84 and Kelly's Cambist (1821) looks back on it.
 * D where the state's paper money of the 1780s may have passed below the rating.
 */
const KELLY_STATES = (quote: string) => citeText(book('kelly-cambist-1821', 353, quote));
const STATE_RATINGS: Record<
	string,
	{
		years: [Year, Year][];
		dollar: number;
		rating: string;
		tier: Tier;
		quote: string;
		more?: string;
	}
> = {
	'X-NYC': {
		years: [[1784, 1793]],
		dollar: 8,
		rating: '8s',
		tier: 'C',
		quote: 'In New York and North Carolina, the ratio is as 9 to 16',
		more: 'The state’s paper money of 1786 may have passed somewhat below this.'
	},
	'X-NCC': {
		years: [[1784, 1793]],
		dollar: 8,
		rating: '8s',
		tier: 'D',
		quote: 'In New York and North Carolina, the ratio is as 9 to 16',
		more: 'The state’s paper of the 1780s is said to have fallen well below this; no dated rate was found.'
	},
	'X-NJC': {
		years: [[1784, 1793]],
		dollar: 7.5,
		rating: '7s 6d',
		tier: 'D',
		quote: 'In New Jersey, Pensylvania, Delaware, and Maryland',
		more: 'The state’s paper money of 1786 may have passed below this.'
	},
	'X-PAC': {
		years: [[1791, 1793]],
		dollar: 7.5,
		rating: '7s 6d',
		tier: 'C',
		quote: 'In New Jersey, Pensylvania, Delaware, and Maryland'
	},
	'X-DEC': {
		years: [[1791, 1793]],
		dollar: 7.5,
		rating: '7s 6d',
		tier: 'C',
		quote: 'In New Jersey, Pensylvania, Delaware, and Maryland'
	},
	'X-MDC': {
		years: [
			[1785, 1786],
			[1788, 1793]
		],
		dollar: 7.5,
		rating: '7s 6d',
		tier: 'C',
		quote: 'In New Jersey, Pensylvania, Delaware, and Maryland'
	},
	'X-VAC': {
		years: [[1791, 1793]],
		dollar: 6,
		rating: '6s',
		tier: 'C',
		quote: 'In New Hampshire, Massachusetts, Connecticut, Rhode Island, Virginia'
	},
	'X-SCC': {
		years: [[1784, 1793]],
		dollar: 14 / 3,
		rating: '4s 8d',
		tier: 'D',
		quote: 'In South Carolina and Georgia, the ratio is as 27 to 28',
		more: 'The state had given up its old paper pound, in which the dollar stood at 32s 6d, and reckoned close to sterling; its new paper may have passed below this.'
	},
	'X-GAC': {
		years: [[1784, 1793]],
		dollar: 5,
		rating: '5s',
		tier: 'D',
		quote: 'In South Carolina and Georgia, the ratio is as 27 to 28',
		more: 'The 5s is Robert Morris’s, of 1782, quoted by Chalmers (1893), p. 18; Jefferson (1784) has it too. Kelly gives the later 4s 8d, 7% more silver. The state’s paper may have passed below either.'
	}
};
const stateAnchors = (id: string, colony: string): AncientAnchor[] => {
	const r = STATE_RATINGS[id];
	if (!r) return [];
	const grams = (STERLING_G * 4.5) / r.dollar;
	return r.years.map(([from, to]) => ({
		year: (from + to) / 2,
		span: (to - from) / 2,
		value: TROY_OUNCE / grams,
		tier: r.tier,
		source: 'kelly-cambist-1821',
		note: `The ${colony} pound, ${from}–${to}: the state’s own rating of the Spanish dollar, ${r.rating}, the dollar being 4s 6d sterling: ${grams.toFixed(2)} g of silver to the pound (derived).${r.more ? ` ${r.more}` : ''} ${KELLY_STATES(r.quote)}`
	}));
};

/**
 * Years McCusker found no rate for, between two he did (R-136, 2026-12-25). Only where the two agree
 * within a quarter or so. North Carolina's 1716–21, when the pound fell to under a third, are in EARLY_RATINGS.
 */
const UNRATED: Record<string, [from: Year, to: Year, more?: string][]> = {
	'X-NJC': [
		[1704, 1715],
		[1722, 1736],
		[1767, 1773]
	],
	'X-MDC': [
		[
			1703,
			1708,
			'The pound may have gone from the one to the other in a single step, but the year isn’t known.'
		],
		[1710, 1714]
	],
	'X-VAC': [[1692, 1707]],
	'X-NCC': [
		[1730, 1730],
		[1732, 1734],
		[1742, 1744],
		[1751, 1753]
	],
	'X-GAC': [
		[1766, 1767],
		[1769, 1771],
		[1773, 1774]
	]
};
const gapAnchors = (id: string, colony: string, rated: AncientAnchor[]): AncientAnchor[] =>
	(UNRATED[id] ?? []).map(([from, to, more]) => {
		const near = (y: Year) => {
			const a = rated.find((x) => x.year - (x.span ?? 0) <= y && y <= x.year + (x.span ?? 0));
			if (!a) throw new Error(`${id}: no rate in ${y}`);
			return a.value;
		};
		const [before, after] = [near(from - 1), near(to + 1)];
		const value = Math.sqrt(before * after);
		const grams = (v: number) => (TROY_OUNCE / v).toFixed(2);
		return {
			year: (from + to) / 2,
			span: (to - from) / 2,
			value,
			tier: 'D',
			source: 'allen-unger-colonial',
			note: `An estimate: McCusker found no rate for the ${colony} pound in ${from === to ? from : `${from}–${to}`}. This is the middle of the rates on either side, ${grams(before)} g of silver in ${from - 1} and ${grams(after)} g in ${to + 1} (derived).${more ? ` ${more}` : ''}`
		};
	});

export async function colonialPounds(): Promise<AncientSeries[]> {
	return Promise.all(
		COLONIAL_POUNDS.map(async (c) => {
			const parts = await Promise.all(
				c.ranges.map(([from, until]) =>
					silverSeries({
						id: c.id,
						geography: c.geography,
						name: c.name,
						from,
						until,
						tierOf: (year) => (c.id === 'X-NCC' && year === 1715 ? 'D' : (c.tier ?? 'C')),
						describe: (run) =>
							`The ${c.colony} pound of account held ${run.grams.toFixed(2)} g of silver, ${span(run)}: ${c.basis ?? 'McCusker’s rate of exchange on London (Money and Exchange in Europe and America, 1600–1775)'}, at sterling’s silver (Allen–Unger, Global Commodity Prices, “${c.name}”).${(run.from === run.to && c.more?.[run.from]) || ''}${run.from === c.coinAgain ? ' This is the pound in coin: the state’s act of November 1781 ended its paper, except for some taxes. The jump from 1781 is a change of money, not a recovery.' : ''}`
					})
				)
			);
			const rated = parts.flatMap((s) =>
				s.anchors.map((a) => ({ ...a, source: 'allen-unger-colonial' }))
			);
			return {
				id: c.id,
				hub: 'XAG' as const,
				reach: 0,
				anchors: [
					...earlyAnchors(c.id, c.colony),
					...rated,
					...gapAnchors(c.id, c.colony, rated),
					...wartimeAnchors(c.id),
					...stateAnchors(c.id, c.colony)
				]
			};
		})
	);
}

/**
 * Four European units of account in silver (R-024, 2026-12-14), from Allen–Unger's Currencies
 * table, C. Vienna's pound of 240 pfennigs (Pribram), which equals 60 kreuzer in every year and
 * the convention gulden's 11.7 g in 1754; Denmark's mark of 16 skilling (the skilling series of
 * Christiansen and Friis–Glamann, times 16, derived); and the lire of Genoa and Milan (Malanima).
 * Pribram's figures after 1796 follow Austria's paper money, and the 1811 reform changed the unit,
 * so Vienna's stops at 1753, where the gulden (X-AHG) begins. Added later the same day: the
 * lliures of Catalonia, Valencia and Majorca, 20 sous each, from Feliu's sueldos.
 */
const EUROPEAN_UNITS: {
	id: string;
	geography: string;
	name: string;
	ranges: [Year, Year][];
	/** Units of the series in one of the currency's (16 skilling to the mark). */
	factor: number;
	prefer?: string;
	/** The metal the series is in: silver unless given. */
	hub?: 'XAG' | 'XAU';
	/** C unless given. */
	tier?: Tier;
	/** Years listed twice: the value to keep. */
	keep?: Partial<Record<Year, number>>;
	/** 'allen-unger-europe' unless given. */
	source?: string;
	describe: (grams: number, years: string) => string;
}[] = [
	{
		id: 'X-ATP',
		geography: 'Vienna',
		name: 'Vienna Pfund',
		ranges: [
			[1354, 1457],
			[1461, 1618],
			[1624, 1753]
		],
		factor: 1,
		describe: (g, y) =>
			`Vienna’s pound of 240 pfennigs held ${g.toFixed(2)} g of silver, ${y}: Pribram, Materialien zur Geschichte der Preise und Löhne in Österreich (Allen–Unger, Global Commodity Prices, “Vienna Pfund”).`
	},
	{
		id: 'X-DKM',
		geography: 'Copenhagen',
		name: 'Danish Skilling',
		ranges: [
			[1541, 1563],
			[1572, 1699],
			[1701, 1712]
		],
		factor: 16,
		describe: (g, y) =>
			`The Danish mark of 16 skilling held ${g.toFixed(2)} g of silver, ${y} (16 times the skilling’s, derived): Christiansen’s and Friis and Glamann’s series (Allen–Unger, Global Commodity Prices, “Danish Skilling”).`
	},
	{
		id: 'X-ESB',
		geography: 'Barcelona',
		name: 'Cataluna Sueldo',
		ranges: [[1491, 1808]],
		factor: 20,
		describe: (g, y) =>
			`The Catalan lliura held ${g.toFixed(2)} g of silver, ${y} (20 sous, derived): Feliu, Precios y salarios en la Cataluña moderna (Allen–Unger, Global Commodity Prices, “Cataluna Sueldo”).`
	},
	{
		// R-024, 2026-12-15: Frankfurt's pfennig, as Metz measures it (Moatsos's yearly averages,
		// carried forward; flagged interpolated): D. Its own currency: Augsburg's and Munich's pfennigs
		// differ by 5% to over 50%. R-091, by the user's decision: the pfennig itself, not a gulden of
		// account of 240, which Frankfurt reckoned only from the ordinance of 1551; in the 15th century
		// its gulden of account was 216 heller (Schneider 2010, p. 106 n. 26). Whether Metz's unit is the
		// pfennig of 2 heller or the heller needs his Table A10.
		id: 'X-DEF',
		geography: 'Frankfurt',
		name: 'Frankfurt pfennig',
		ranges: [[1349, 1689]],
		factor: 1,
		tier: 'D',
		describe: (g, y) =>
			`Frankfurt’s pfennig held ${g.toFixed(3)} g of silver, ${y}: Metz, Geld, Währung und Preisentwicklung (1990), as Allen–Unger give it (Global Commodity Prices, “Frankfurt pfennig”: each year’s average of his observations, the last carried forward where there are none). Rated D for the carried-forward years. ${GULDEN_PFENNIG_CITES.map(citeText).join(' ')}`
	},
	{
		// R-024, 2026-12-15: the old Polish złoty of 30 grosz before 1807, from Jacks's grosz
		// series: Poznań's for 1497–1600, Lwów's for 1701–1771 (the city was Austrian from 1772).
		// Lwów's 1767–1771 gives 2.87–2.92 g, Stanisław August's złoty of 2.9232 g (Wikipedia).
		id: 'X-PLO',
		geography: 'Poznan',
		name: 'Poznan Grosz',
		ranges: [[1497, 1600]],
		factor: 30,
		describe: (g, y) =>
			`The Polish złoty of 30 grosz held ${g.toFixed(2)} g of silver, ${y} (30 times Poznań’s grosz, derived): Jacks, Silver content of currencies 1258–1979 (Allen–Unger, Global Commodity Prices, “Poznan Grosz”). ${ZLOTY_GROSZ_CITES.map(citeText).join(' ')}`
	},
	{
		id: 'X-PLO',
		geography: 'Lwow',
		name: 'Lwow Grosz',
		ranges: [[1701, 1771]],
		factor: 30,
		describe: (g, y) =>
			`The Polish złoty of 30 grosz held ${g.toFixed(2)} g of silver, ${y} (30 times Lwów’s grosz, derived): Jacks, Silver content of currencies 1258–1979 (Allen–Unger, Global Commodity Prices, “Lwow Grosz”). ${ZLOTY_GROSZ_CITES.map(citeText).join(' ')}`
	},
	{
		// R-138: the Spanish real of 34 maravedís. García de Paso's yearly premiums of silver over vellón,
		// 1620–1680, give the same silver within 2.6%. Other years are in before-1800.ts.
		id: 'X-ESR',
		source: 'allen-unger-vellon',
		geography: 'New Castile',
		name: 'New Castile vellon maravedis',
		ranges: [[1501, 1800]],
		factor: 34,
		describe: (g, y) =>
			`The Spanish real of 34 maravedís in billon (vellón) was worth ${g.toFixed(3)} g of silver, ${y} (34 times the maravedí’s, derived): Hamilton’s figures for New Castile, as Allen–Unger give them (Global Commodity Prices, “New Castile vellon maravedis”). ${VELLON_CITES.map(citeText).join(' ')}`
	},
	{
		// The source the database names for this one doesn't seem to be where it comes from (R-138).
		id: 'X-ESR',
		source: 'allen-unger-vellon',
		geography: 'Granada',
		name: 'Spanish Real',
		ranges: [[1814, 1864]],
		factor: 1,
		describe: (g, y) =>
			`The Spanish real de vellón held ${g.toFixed(2)} g of silver, ${y}: Allen–Unger, Global Commodity Prices, “Spanish Real”, whose own source was not traced. A twentieth of the old Spanish dollar would be 1.22 g. ${VELLON_DOLLAR_CITES.map(citeText).join(' ')}`
	},
	{
		// R-024, 2026-12-15: the Valencian lliura before Feliu, from Hamilton's penny, 240 to the
		// lliura. His 1495 penny (0.1674 g) makes 2.009 g a sou against Feliu's 2.012 g in 1501.
		id: 'X-ESV',
		geography: 'Valencia',
		name: 'Valencian Penny',
		ranges: [[1351, 1500]],
		factor: 240,
		describe: (g, y) =>
			`The Valencian lliura of 240 diners held ${g.toFixed(2)} g of silver, ${y} (240 times the diner’s, derived): Hamilton, Money, Prices, and Wages in Valencia, Aragon, and Navarre, 1351–1500 (1936), as Allen–Unger give it (Global Commodity Prices, “Valencian Penny”).`
	},
	{
		id: 'X-ESV',
		geography: 'Barcelona',
		name: 'Valencia Sueldo',
		ranges: [[1501, 1800]],
		factor: 20,
		describe: (g, y) =>
			`The Valencian lliura held ${g.toFixed(2)} g of silver, ${y} (20 sous, derived): Feliu, Precios y salarios en la Cataluña moderna (Allen–Unger, Global Commodity Prices, “Valencia Sueldo”).`
	},
	{
		id: 'X-ESY',
		geography: 'Barcelona',
		name: 'Mallorca Sueldo',
		ranges: [[1500, 1800]],
		factor: 20,
		describe: (g, y) =>
			`The Majorcan lliura held ${g.toFixed(2)} g of silver, ${y} (20 sous, derived): Feliu, Precios y salarios en la Cataluña moderna (Allen–Unger, Global Commodity Prices, “Mallorca Sueldo”).`
	},
	{
		// Van der Wee's Brabant groot. From 1435 it is a third of the 1.63 g stuiver, and 1466–1484
		// two-thirds of Munro's Flemish groot, within 3% (derived).
		id: 'X-BEB',
		geography: 'Antwerp',
		name: 'Brabant groat',
		ranges: [[1363, 1601]],
		factor: 1,
		describe: (g, y) =>
			`The Brabant groot held ${g.toFixed(3)} g of silver, ${y}: van der Wee, The Growth of the Antwerp Market and the European Economy (Allen–Unger, Global Commodity Prices, “Brabant groat”).`
	},
	{
		// Popa's leu is in gold: its value against the Ottoman kuruş's silver drifts from 1.3 to
		// 3 times over 1774–1831 (at 15.5 to 1, derived), so it is a money of its own.
		id: 'X-ROW',
		geography: 'Wallachia',
		name: 'Wallachian Leu',
		ranges: [[1774, 1831]],
		factor: 1,
		hub: 'XAU',
		describe: (g, y) =>
			`The Wallachian leu of account was worth ${g.toFixed(4)} g of gold, ${y}: Popa, La circulation monétaire et l’évolution des prix en Valachie (Allen–Unger, Global Commodity Prices, “Wallachian Leu”). Its para series is exactly a fortieth of it every year (derived).`
	},
	{
		id: 'X-ITG',
		geography: 'Genoa',
		name: 'Genoese Lira',
		ranges: [[1252, 1797]],
		factor: 1,
		// The two copies of Abad's file differ only in 1312–1314 (70 g or 39.4 g): when the
		// debasement came. The 2006 copy, the one Milan's series uses, puts it in 1315.
		prefer: 'Abad_2006',
		describe: (g, y) =>
			`The Genoese lira held ${g.toFixed(2)} g of silver, ${y}: Malanima’s Genoa series (Allen–Unger, Global Commodity Prices, “Genoese Lira”). Wikipedia gives 4.19 g in 1746.`
	},
	{
		// R-024, 2026-12-15, by the user's decision: Cologne's albus of account, 1386–1777, where
		// Ebeling and Irsigler's table ends (Allen–Unger repeats 1777's value to 1797). From 1704
		// Metz's table takes over (metz.ts, 2026-12-16, the user's choice). Its jumps in
		// 1494, 1511 and 1566 are coin reforms; from 1512 the albus of account is the Raderalbus.
		// Allen–Unger lists 1511 and 1566 twice: the source's value and its alternative. Its equal
		// yearly steps suggest values interpolated between benchmarks: D.
		id: 'X-DEA',
		geography: 'Cologne',
		name: 'Cologne Albus',
		ranges: [[1386, 1703]],
		factor: 1,
		tier: 'D',
		keep: { 1511: 1.032, 1566: 0.499 },
		describe: (g, y) =>
			`Cologne’s albus of account held ${g.toFixed(3)} g of silver, ${y}: Ebeling and Irsigler (1976), as Allen–Unger give it (Global Commodity Prices, “Cologne Albus”). Rated D: it moves by equal steps for years at a time, which suggests values interpolated between benchmarks. Its jumps in 1494, 1511 and 1566 are coin reforms; the source gives 0.750 g, 0.520 g and 0.472 g as possible values for those years. From 1512 the albus of account is the heavier Raderalbus, which then lost half its silver by 1565, as Metz’s high inflation of 1511–1560 has it. Metz gives 1.737 g in 1399 and 0.178 g in 1784; his yearly table is used from 1704. ${ALBUS_CITES.map(citeText).join(' ')}`
	},
	{
		// R-024, 2026-12-15: the kingdom of Navarre's penny (dinero), from Hamilton.
		id: 'X-ESN',
		geography: 'Navarre',
		name: 'Navarrese penny',
		ranges: [[1351, 1451]],
		factor: 1,
		describe: (g, y) =>
			`Navarre’s penny (dinero) held ${g.toFixed(4)} g of silver, ${y}: Hamilton, American Treasure and the Price Revolution in Spain, 1501–1650 (1965 edition), Table B, p. 318, and Table 10, p. 131, as Allen–Unger give it (Global Commodity Prices, “Navarrese penny”).`
	},
	{
		// R-024, 2026-12-15: Pisa's lira until Florence took the city in 1406. Malanima gives it by
		// period, in steps, where Florence's moves year by year.
		id: 'X-ITP',
		geography: 'Pisa',
		name: 'Pisa Lira',
		ranges: [[1252, 1406]],
		factor: 1,
		describe: (g, y) =>
			`Pisa’s lira held ${g.toFixed(2)} g of silver, ${y}: Malanima, L’economia italiana (2002), Table A.45–6, p. 409 (Allen–Unger, Global Commodity Prices, “Pisa Lira”). Malanima gives it by period, so a step may be dated only roughly.`
	},
	{
		id: 'X-ITM',
		geography: 'Milan',
		name: 'Milano Lire',
		ranges: [[1252, 1806]],
		factor: 1,
		describe: (g, y) =>
			`The Milanese lira held ${g.toFixed(2)} g of silver, ${y}: Malanima’s Milan series (Allen–Unger, Global Commodity Prices, “Milano Lire”). The conversion of 1806, 27 Milanese lire to 20.723 Italian lire of 4.5 g, gives 3.45 g (Wikipedia, derived).`
	}
];
/**
 * The Austrian gulden in paper, 1797–1857 (R-024, 2026-12-14; the user chose the paper over the
 * coin): Pribram's Vienna series, C. To 1810 it follows the Bancozettel, which fell against the
 * 11.69 g convention coin; from 1811 the gulden of Wiener Währung, the paper of the 1811 reform.
 * Each year's figure is the money of account then, so the series steps where the unit changed:
 * up about 2.2 times in 1811 (Bancozettel taken at a fifth), and up again in 1858, when the
 * yearly rates of the new Austrian currency begin (about 10.8 g, against Pribram's 4.44 g for 1857).
 */
export async function viennaPaperGulden(): Promise<AncientAnchor[]> {
	const runs = await runsOf({
		geography: 'Vienna',
		name: 'Vienna Pfund',
		from: 1797,
		until: 1857,
		tierOf: () => 'C'
	});
	return anchorsOfRuns(runs, {
		tierOf: () => 'C',
		value: (run) => TROY_OUNCE / run.grams,
		describe: (run) =>
			run.from < 1811
				? `The paper gulden (Bancozettel) was worth ${run.grams.toFixed(2)} g of silver, ${span(run)}, against the convention coin’s 11.69 g: Pribram (Allen–Unger, “Vienna Pfund”). The notes were fixed in 1811 at a fifth of their face value in coin.`
				: `The gulden of Wiener Währung, the paper money of the 1811 reform, was worth ${run.grams.toFixed(2)} g of silver, ${span(run)}: Pribram (Allen–Unger, “Vienna Pfund”); ${(11.6928 / run.grams).toFixed(2)} to the convention gulden (derived). The yearly rates from 1858 are of the new Austrian currency, worth about 2.4 of these.`,
		source: 'allen-unger-europe'
	});
}

export async function europeanUnits(): Promise<AncientSeries[]> {
	const series = await Promise.all(
		EUROPEAN_UNITS.map(async (u) => {
			const parts = await Promise.all(
				u.ranges.map(async ([from, until]) => {
					const runs = await runsOf({
						geography: u.geography,
						name: u.name,
						from,
						until,
						tierOf: () => 'C',
						prefer: u.prefer,
						metal: u.hub === 'XAU' ? 'Gold' : 'Silver',
						keep: u.keep
					});
					return anchorsOfRuns(runs, {
						tierOf: () => u.tier ?? 'C',
						value: (run) => TROY_OUNCE / (run.grams * u.factor),
						describe: (run) => u.describe(run.grams * u.factor, span(run)),
						source: u.source ?? 'allen-unger-europe'
					});
				})
			);
			return { id: u.id, hub: u.hub ?? ('XAG' as const), reach: 0, anchors: parts.flat() };
		})
	);
	// Cologne's albus goes on in Metz's table from 1704 (metz.ts).
	series.push({ id: 'X-DEA', hub: 'XAG', reach: 0, anchors: metzCologneAlbus() });
	// A currency may take two series in turn (Valencia's lliura: Hamilton's diner, then Feliu).
	return [...Map.groupBy(series, (s) => s.id).values()].map((group) => ({
		...group[0]!,
		anchors: group.flatMap((s) => s.anchors).sort((a, b) => a.year - b.year)
	}));
}

/** The DANS edition's Commodities table (CC0). */
const COMMODITIES_URL = 'https://ssh.datastations.nl/api/access/datafile/183974?format=original';

/**
 * Wheat in England, 1260–1914, as hectolitres a troy ounce of silver buys, in grams of silver a
 * litre as the database gives them: to 1702 Thorold Rogers's yearly prices for Southern England in
 * pence a quarter (at the year's penny and a Winchester quarter; his years are harvest years, from
 * Michaelmas), then B. R. Mitchell's English averages (from 1817 at the market price of silver, the
 * pound being on gold). B: a year's own price. The file's other English wheat isn't used: Clark's
 * "England" and Exeter's are 10–20 times below these, and its Winchester series is a steady
 * two-thirds of Mitchell's (another measure). Mitchell's matches England's average prices (about
 * 32s. a quarter in 1750: 63 g of silver a hectolitre; Mitchell's 66 g).
 */
export async function englishWheat(): Promise<AncientAnchor[]> {
	const rows = await commodityRows();
	const byYear = new Map<Year, { pence?: number; gramsPerLitre: number; rogers: boolean }>();
	for (const r of rows) {
		if (r.Commodity !== 'Wheat' || r.Market !== 'Southern England') continue;
		if (r['Standard Currency'] !== 'Silver' || r['Standard Measure'] !== 'Litre') continue;
		const year = Number(r.Item_Years);
		const gramsPerLitre = Number(r.Item_Value_Standardized);
		const rogers = !!r.Source_Raw?.includes('Thorold Rogers');
		const mitchell = !!r.Source_Raw?.includes('Mitchell');
		if (!Number.isInteger(year) || !(gramsPerLitre > 0)) continue;
		if (rogers ? year > 1702 : !mitchell || year < 1703 || year > 1914) continue;
		byYear.set(year, {
			...(rogers ? { pence: Number(r.Item_Value_Original) } : {}),
			gramsPerLitre,
			rogers
		});
	}
	if (byYear.size < 600) throw new Error(`Allen–Unger: only ${byYear.size} years of English wheat`);
	return [...byYear]
		.sort(([a], [b]) => a - b)
		.map(([year, { pence, gramsPerLitre, rogers }]) => ({
			year,
			span: 0,
			value: TROY_OUNCE / (gramsPerLitre * 100),
			tier: 'B' as Tier,
			source: 'allen-unger-wheat',
			note: rogers
				? `Wheat in Southern England, ${year}: ${pence} pence a quarter (Thorold Rogers, A History of Agriculture and Prices in England), ${(gramsPerLitre * 100).toFixed(1)} g of silver a hectolitre at that year’s penny (Allen–Unger, Global Commodity Prices). England’s prices stand for Europe’s.`
				: `Wheat in England, ${year}: ${(gramsPerLitre * 100).toFixed(1)} g of silver a hectolitre, from B. R. Mitchell’s average prices (Abstract of British Historical Statistics), as Allen and Unger’s Global Commodity Prices give them${year > 1816 ? ', at the market price of silver' : ''}. England’s prices stand for Europe’s.`
		}));
}

/** The years for which barley has a price in England: those of the hand-over (src/lib/domain/handover.ts). */
const ENGLISH_BARLEY: [from: Year, to: Year] = [1260, 1280];
/** A Winchester quarter, eight bushels, in hectolitres, as the database takes Rogers's quarter. */
const QUARTER_HECTOLITRES = (8 * 35.239) / 100;

/**
 * Barley in Southern England, 1260–1280, in hectolitres a pound: Thorold Rogers's yearly prices in
 * pence a quarter (1260 and 1265 have none). Only these years, and only for the hand-over from the
 * Near East's barley to England's prices, where no wheat price survives: "In barley" stays Babylon's.
 */
export async function englishBarley(): Promise<
	{ year: Year; value: number; tier: Tier; source: SourceId; note: string }[]
> {
	const [from, to] = ENGLISH_BARLEY;
	const out = new Map<Year, number>();
	for (const r of await commodityRows()) {
		if (r.Commodity !== 'Barley' || r.Market !== 'Southern England') continue;
		if (!r.Source_Raw?.includes('Thorold Rogers')) continue;
		const year = Number(r.Item_Years);
		const pence = Number(r.Item_Value_Original);
		if (year >= from && year <= to && pence > 0) out.set(year, pence);
	}
	if (out.size !== 19) throw new Error(`Allen–Unger: ${out.size} years of English barley, not 19`);
	return [...out]
		.sort(([a], [b]) => a - b)
		.map(([year, pence]) => ({
			year,
			value: (240 * QUARTER_HECTOLITRES) / pence,
			tier: 'B',
			source: 'allen-unger-barley',
			note: `Barley in Southern England, ${year}: ${pence} pence a quarter of ${(QUARTER_HECTOLITRES * 100).toFixed(0)} litres (Thorold Rogers, A History of Agriculture and Prices in England, through Allen and Unger’s Global Commodity Prices).`
		}));
}

/**
 * Clark's wheat as the database gives it is in shillings a bushel, not the pence its "Original
 * Currency" says: his own file heads the column "Wheat s/bu", and twelve times its values run with
 * Rogers's (derived). So the database's grams of silver a litre are 12 times too low.
 */
export const CLARK_WHEAT_CITE = read(
	'Clark, G. (2006). England, prices and wages since the 13th century (Global Price and Income History Group data file, sheet of prices in English units)',
	'https://gpih.ucdavis.edu/files/England_1209-1914_(Clark).xls',
	'Wheat s/bu'
);
/**
 * Clark's wheat in shillings a bushel for his years 1209–1236, before Allen–Unger's copy starts
 * (1237), from the GPIH file's "main data sheet", column 75 ("Wheat s/bu"), as it gives them. The file
 * states no licence; these are cited as facts. Where the two overlap (1237–1262) the file's values
 * are Allen–Unger's to the last digit.
 */
const CLARK_EARLY_WHEAT: [Year, number][] = [
	[1209, 0.2850402738620162],
	[1211, 0.35510871501822305],
	[1212, 0.28209527883469077],
	[1214, 0.24180866721057842],
	[1216, 0.3028512564226733],
	[1217, 0.46055536757913057],
	[1218, 0.5194178587608532],
	[1219, 0.524496147165798],
	[1220, 0.38720868370756123],
	[1221, 0.5412654814679224],
	[1223, 0.22233707408625314],
	[1224, 0.2868591079286227],
	[1225, 0.6120633450144466],
	[1226, 0.5048733885415623],
	[1227, 0.5818827588022437],
	[1231, 0.4570836346246183],
	[1232, 0.42912415475493815],
	[1233, 0.38364313405308215],
	[1235, 0.3823845134594328],
	[1236, 0.3784544348266296]
];
/**
 * The silver Allen–Unger count in a penny for Clark's English prices of 1237–1262 (their
 * standardised grams a litre over his value, times 35.239 litres a bushel; derived), used for his
 * earlier years too.
 */
const AU_PENNY_GRAMS = 1.3505868544600905;
const BUSHEL_LITRES = 35.239;
/** Clark's years before Rogers's first (1260), as Rogers's years (one earlier; see clarkWheat). */
const CLARK_WHEAT_LAST: Year = 1259;

/**
 * Wheat in England, 1236–1259, before Rogers's prices start: Gregory Clark's series in
 * Allen–Unger's database (from the GPIH file), its shillings taken as shillings (CLARK_WHEAT_CITE). Clark's year Y is Rogers's harvest year Y − 1: over 1260–1349
 * Rogers's price for a year follows Clark's for the next (log correlation 0.94 against 0.60 for
 * the same year, derived), so each is placed a year earlier. Raised to Rogers's level by the
 * geometric mean of Rogers's over Clark's on those 90 years (about 7%), so the series joins without
 * a jump. C: one series' level carried back along another, with its unit and years corrected.
 */
export async function clarkWheat(): Promise<AncientAnchor[]> {
	const rows = await commodityRows();
	const clark = new Map<Year, number>();
	const rogers = new Map<Year, number>();
	// Clark's earlier years, from his file, on Allen–Unger's terms (grams a litre, before the ×12).
	const early = new Set<Year>();
	for (const [year, shillings] of CLARK_EARLY_WHEAT) {
		clark.set(year - 1, ((shillings * AU_PENNY_GRAMS) / BUSHEL_LITRES) * 12);
		early.add(year - 1);
	}
	for (const r of rows) {
		if (r.Commodity !== 'Wheat') continue;
		if (r['Standard Currency'] !== 'Silver' || r['Standard Measure'] !== 'Litre') continue;
		const year = Number(r.Item_Years);
		const gramsPerLitre = Number(r.Item_Value_Standardized);
		if (!Number.isInteger(year) || !(gramsPerLitre > 0)) continue;
		if (r.Market === 'England' && r.Source_Raw?.includes('Gregory Clark'))
			clark.set(year - 1, gramsPerLitre * 12);
		else if (r.Market === 'Southern England' && r.Source_Raw?.includes('Thorold Rogers'))
			rogers.set(year, gramsPerLitre);
	}
	const logs: number[] = [];
	for (let y = 1260; y <= 1349; y++) {
		const [c, s] = [clark.get(y), rogers.get(y)];
		if (c && s) logs.push(Math.log(s / c));
	}
	if (logs.length < 80) throw new Error(`Allen–Unger: Clark and Rogers share ${logs.length} years`);
	const raise = Math.exp(logs.reduce((a, b) => a + b) / logs.length);
	if (raise < 0.9 || raise > 1.25)
		throw new Error(`Allen–Unger: Clark's wheat ×${raise} of Rogers's`);
	const years = [...clark.keys()].filter((y) => y <= CLARK_WHEAT_LAST).sort((a, b) => a - b);
	if (years.length < 10)
		throw new Error(`Allen–Unger: only ${years.length} years of Clark's wheat`);
	return years.map((year) => {
		const gramsPerHl = clark.get(year)! * raise * 100;
		return {
			year,
			span: 0,
			value: TROY_OUNCE / gramsPerHl,
			tier: 'C' as Tier,
			source: early.has(year) ? 'gpih-clark-wheat' : 'allen-unger-clark-wheat',
			note: `Wheat in England, harvest year ${year}: ${gramsPerHl.toFixed(1)} g of silver a hectolitre, from Gregory Clark’s series ${early.has(year) ? 'in his file for the Global Price and Income History Group, at Allen and Unger’s 1.35 g of silver a penny' : 'in Allen and Unger’s Global Commodity Prices'} (his year ${year + 1}, which runs with Rogers’s harvest year ${year}), its shillings a bushel read as shillings and raised ${Math.round((raise - 1) * 100)}% to Thorold Rogers’s level, which it joins in 1260. ${citeText(CLARK_WHEAT_CITE)} England’s prices stand for Europe’s.`
		};
	});
}

/**
 * The goods of the English price index before 1499, by group, from the database's English series
 * (Gregory Clark's, from manor, college and hospital accounts). Meat, ale and rent, large parts of
 * a household's spending, have no series here before 1400.
 */
const BASKET: Record<string, [market: string, commodity: string, variety: string][]> = {
	grain: [
		['England', 'Wheat', ''],
		['England', 'Barley', ''],
		['England', 'Oats', ''],
		['England', 'Peas', '']
	],
	dairy: [
		['England', 'Butter', ''],
		['England', 'Cheese', ''],
		['England', 'Eggs', '']
	],
	fish: [['England', 'Herring', '']],
	drink: [
		['England', 'Wine', 'Port'],
		['England', 'Cider', '']
	],
	fuel: [
		['England', 'Firewood', ''],
		['England', 'Charcoal', ''],
		['England', 'Tallow', 'Candle'],
		['England', 'Oil', 'Lamp'],
		['England', 'Coal', '']
	],
	cloth: [
		['England', 'Cloth', 'Linen'],
		['England', 'Cloth', 'Wool']
	],
	other: [
		['England', 'Salt', ''],
		['England', 'Iron', 'Manufactured'],
		['England', 'Nails', '']
	]
};

/**
 * Each group's weight: ours, leaning on food as households' spending did, and checked against
 * Clark's own index (Bank of England Millennium dataset v3.1, sheet A47 column D, used only to check;
 * the ratio by decade, set to 1 over 1330–1499): within 8% of it by decade from 1330; before, 11–17%
 * below in 1250–1329, 2–9% below in 1220–49 and about 25% below in 1209–19 (R-036, 2026-12-09). His has
 * meat, ale and rent, but taking them out of his doesn't close the gap: without meat or drink his early
 * index rises, and without rent it falls 5% at most. Cheap herring and imported wine account for
 * most of it: without them this index is level with his over 1250–1329 (R-036, 2026-12-24).
 */
const WEIGHTS: Record<string, number> = {
	grain: 4,
	dairy: 1.5,
	fish: 1,
	drink: 1.5,
	fuel: 1,
	cloth: 1,
	other: 0.5
};

/** The first year the index is within 8% of Clark's by decade; C from here, D before. */
export const ENGLISH_PRICES_C_FROM: Year = 1330;

type Observation = { item: string; year: Year; log: number };

/**
 * Log prices fitted as an item's own level plus a year's, each item weighted: alternate the two
 * fits until they settle. Returns each year's log level.
 */
function fitIndex(obs: Observation[], weight: Map<string, number>): Map<Year, number> {
	// Items and years by number, so that the rounds run over plain arrays.
	const items = new Map([...weight.keys()].map((item, i) => [item, i]));
	const years = new Map<Year, number>();
	for (const o of obs) if (!years.has(o.year)) years.set(o.year, years.size);
	const itemOf = obs.map((o) => items.get(o.item)!);
	const yearOf = obs.map((o) => years.get(o.year)!);
	const weightOf = obs.map((o) => weight.get(o.item)!);
	const den = new Float64Array(years.size);
	const count = new Float64Array(items.size);
	for (let i = 0; i < obs.length; i++) {
		den[yearOf[i]!]! += weightOf[i]!;
		count[itemOf[i]!]! += 1;
	}
	const level = new Float64Array(items.size);
	const year = new Float64Array(years.size);
	const sum = new Float64Array(items.size);
	for (let round = 0; round < 300; round++) {
		year.fill(0);
		for (let i = 0; i < obs.length; i++)
			year[yearOf[i]!]! += weightOf[i]! * (obs[i]!.log - level[itemOf[i]!]!);
		for (let y = 0; y < year.length; y++) year[y]! /= den[y]!;
		sum.fill(0);
		for (let i = 0; i < obs.length; i++) {
			const at = itemOf[i]!;
			sum[at] = sum[at]! + obs[i]!.log - year[yearOf[i]!]!;
		}
		for (let k = 0; k < level.length; k++) level[k] = sum[k]! / count[k]!;
	}
	return new Map([...years].map(([y, i]) => [y, year[i]!]));
}

/**
 * English consumer prices 1209–1520, an index (1490–1509 = 1): log prices fitted as an item's
 * own level plus a year's, each item weighted by its group's weight shared among the group's items
 * (so years with fewer goods aren't skewed by which goods they have). Years with no price at all
 * (fourteen before 1245) are left out.
 */
export async function englishPrices(): Promise<Map<Year, number>> {
	const rows = await commodityRows();
	const groupOf = new Map<string, string>();
	for (const [group, items] of Object.entries(BASKET))
		for (const i of items) groupOf.set(i.join('|'), group);
	const obs: Observation[] = [];
	for (const r of rows) {
		const item = [r.Market, r.Commodity, r.Variety].join('|');
		const year = Number(r.Item_Years);
		const pence = Number(r.Item_Value_Original);
		if (!groupOf.has(item) || !r.Source_Raw?.includes('Gregory Clark')) continue;
		if (!Number.isInteger(year) || year < 1209 || year > 1520 || !(pence > 0)) continue;
		obs.push({ item, year, log: Math.log(pence) });
	}
	const items = [...new Set(obs.map((o) => o.item))];
	if (items.length !== groupOf.size)
		throw new Error(
			`Allen–Unger: English prices lack ${[...groupOf.keys()].filter((i) => !items.includes(i)).join(', ')}`
		);
	const inGroup = (g: string) => items.filter((i) => groupOf.get(i) === g).length;
	const weight = new Map(
		items.map((i) => [i, WEIGHTS[groupOf.get(i)!]! / inGroup(groupOf.get(i)!)])
	);

	const year = fitIndex(obs, weight);
	const base = [...year].filter(([y]) => y >= 1490 && y <= 1509).map(([, v]) => v);
	const mean = base.reduce((a, b) => a + b, 0) / base.length;
	return new Map([...year].sort(([a], [b]) => a - b).map(([y, v]) => [y, Math.exp(v - mean)]));
}

/**
 * The Mitsui house's retail prices in silver monme, by group: its Kyoto, Osaka and Edo branches
 * (Mitsui Bunko, Trends of Major Prices in Early Modern Japan, 1989, tables 6–8; the year's mean of
 * spring and autumn, by way of Bassino's GPIH file). Kyoto's from 1741 (with a gap 1763–1790), Osaka's
 * and Edo's from 1818. Rice is Osaka's only: Allen–Unger leaves out the other tables' rice.
 */
const JAPAN_BASKET: Record<string, string[]> = {
	rice: ['Rice'],
	food: ['Miso', 'Salt', 'Soya Sauce', 'Vinegar', 'Wheat'],
	drink: ['Sake', 'Tea'],
	fuel: ['Firewood', 'Charcoal', 'Oil', 'Candles'],
	other: ['Tobacco']
};
/** Each group's weight, shared among its items in every city: ours, rice as the staple (R-068). */
const JAPAN_WEIGHTS: Record<string, number> = { rice: 4, food: 3, drink: 2, fuel: 2, other: 0.5 };

/** The index's first year, and the first with rice and three cities. */
export const KYOTO_FROM: Year = 1741;
export const JAPAN_RICE_FROM: Year = 1818;

/**
 * Prices in Japan 1741–1871, in silver monme, an index (1850 = 1), fitted as the English one is:
 * each city's good is an item, so the fit carries the level across 1818, where rice, Osaka and Edo
 * join Kyoto's goods. Kyoto's own goods agree with Osaka's and Edo's within about 15% a decade over
 * 1818–1871 (25–28% in the 1860s). 1713 stands alone and is left out.
 */
export async function japanPrices(): Promise<Map<Year, number>> {
	const rows = await commodityRows();
	const groupOf = new Map<string, string>();
	for (const [group, items] of Object.entries(JAPAN_BASKET))
		for (const i of items) groupOf.set(i, group);
	const obs: Observation[] = [];
	for (const r of rows) {
		if (!['Kyoto', 'Osaka', 'Edo'].includes(r.Market!) || !groupOf.has(r.Commodity!)) continue;
		if (!r.Source_Raw?.includes('Mitsui Bunko')) continue;
		const year = Number(r.Item_Years);
		const monme = Number(r.Item_Value_Original);
		if (!Number.isInteger(year) || year < KYOTO_FROM || !(monme > 0)) continue;
		obs.push({ item: [r.Market, r.Commodity, r.Variety].join('|'), year, log: Math.log(monme) });
	}
	const items = [...new Set(obs.map((o) => o.item))];
	const group = (item: string) => groupOf.get(item.split('|')[1]!)!;
	for (const g of Object.keys(JAPAN_BASKET))
		if (!items.some((i) => group(i) === g))
			throw new Error(`Allen–Unger: Japan's prices lack ${g}`);
	if (items.length < 30) throw new Error(`Allen–Unger: only ${items.length} Japanese series`);
	const inGroup = (g: string) => items.filter((i) => group(i) === g).length;
	const weight = new Map(items.map((i) => [i, JAPAN_WEIGHTS[group(i)]! / inGroup(group(i))]));
	const year = fitIndex(obs, weight);
	if (year.size < 100) throw new Error(`Allen–Unger: only ${year.size} years of Japanese prices`);
	const base = year.get(1850)!;
	return new Map([...year].sort(([a], [b]) => a - b).map(([y, v]) => [y, Math.exp(v - base)]));
}

/**
 * Paris's prices by group (R-046): the database's Paris series, in livres tournois to 1790 and in
 * francs from 1797 (Hoffman; Baulant and Meuvret; Hauser; Labrousse et al.; Lachiver; Husson; Chabert;
 * Singer-Kérel). Each source's good is an item, so a source that runs on into francs
 * (Labrousse's wheat, Lachiver's wine, Husson's beef, Chabert's salt and sugar) carries the level
 * across 1791–1796, when prices were in falling assignats and are left out. D'Avenel's beef and wine
 * are in livres of their time, as the database says: his tables print the old money ("prix en
 * monnaie de l'époque") beside his francs, and nine beef rows equal the old price exactly (Paris 1680,
 * 5 sous for 489 g, vol. IV p. 140). The wine rows are his livres times a constant 0.4235, Hoffman's
 * splice to Lachiver's wholesale series. His few vinegar and pepper rows weren't checked, and stay out.
 */
const PARIS_BASKET: Record<string, string[]> = {
	grain: ['Wheat', 'Barley', 'Oats', 'Rye', 'Peas', 'Rice', 'Bread'],
	dairy: ['Butter'],
	meat: ['Beef'],
	drink: ['Wine'],
	fuel: ['Candles', 'Charcoal', 'Coal'],
	other: ['Salt', 'Sugar', 'Soap', 'Vinegar', 'Pepper']
};
/** Each group's weight, shared among its items: ours, grain as the staple, as for England. */
const PARIS_WEIGHTS: Record<string, number> = {
	grain: 4,
	dairy: 1,
	meat: 1,
	drink: 1.5,
	fuel: 1,
	other: 0.5
};
export const PARIS_FROM: Year = 1500;
/** The last year in livres before the assignats, and the first in francs. */
export const PARIS_LIVRES_TO: Year = 1790;
export const PARIS_FRANCS_FROM: Year = 1797;
const PARIS_TO: Year = 1870;
/** The goods whose d'Avenel rows were checked against his printed tables (R-046, 2026-12-24). */
const AVENEL_GOODS = ['Beef', 'Wine'];
/**
 * Years kept at D whatever their groups: d'Avenel's Paris beef is 2s 6d a pound in 1708 (from Dupré
 * de Saint-Maur) and 6s in 1709 (from Bienaymé), so the source changes between them.
 */
export const PARIS_BEEF_BREAK: readonly Year[] = [1708, 1709];
/** A franc was 1 livre 3 deniers: 1.0125 livres. */
const LIVRES_PER_FRANC = 1.0125;
/** Years with prices in at least this many groups are C; others (mostly grain and wine) D. */
export const PARIS_C_GROUPS = 4;
export const PARIS_GROUP_COUNT = Object.keys(PARIS_BASKET).length;

/**
 * Prices in Paris 1500–1870 in livres tournois, an index (1789 = 1), fitted as the English one is,
 * with the number of groups priced each year. Against Clio Infra's France over 1798–1870 it is within
 * 13% a decade.
 */
export async function parisPrices(): Promise<Map<Year, { value: number; groups: number }>> {
	const rows = await commodityRows();
	const groupOf = new Map<string, string>();
	for (const [group, items] of Object.entries(PARIS_BASKET))
		for (const i of items) groupOf.set(i, group);
	const obs: Observation[] = [];
	for (const r of rows) {
		if (r.Market !== 'Paris' || !groupOf.has(r.Commodity!)) continue;
		// D'Avenel's beef and wine are in livres of the time; his other rows are unchecked (R-046).
		if (/avenel/i.test(r.Source_Raw ?? '') && !AVENEL_GOODS.includes(r.Commodity!)) continue;
		const year = Number(r.Item_Years);
		let price = Number(r.Item_Value_Original);
		if (!Number.isInteger(year) || year < PARIS_FROM || year > PARIS_TO || !(price > 0)) continue;
		if (r['Original Currency'] === 'Paris Livra') {
			if (year > PARIS_LIVRES_TO) continue;
		} else if (r['Original Currency'] === 'French Franc') {
			if (year < PARIS_FRANCS_FROM) continue;
			price *= LIVRES_PER_FRANC;
		} else continue;
		const item = [r.Commodity, r.Variety, r.Source_Raw?.slice(0, 40)].join('|');
		obs.push({ item, year, log: Math.log(price) });
	}
	const items = [...new Set(obs.map((o) => o.item))];
	const group = (item: string) => groupOf.get(item.split('|')[0]!)!;
	for (const g of Object.keys(PARIS_BASKET))
		if (!items.some((i) => group(i) === g))
			throw new Error(`Allen–Unger: Paris's prices lack ${g}`);
	if (items.length < 30) throw new Error(`Allen–Unger: only ${items.length} Paris series`);
	const inGroup = (g: string) => items.filter((i) => group(i) === g).length;
	const weight = new Map(items.map((i) => [i, PARIS_WEIGHTS[group(i)]! / inGroup(group(i))]));
	const year = fitIndex(obs, weight);
	if (year.size < 300) throw new Error(`Allen–Unger: only ${year.size} years of Paris prices`);
	const groups = new Map<Year, Set<string>>();
	for (const o of obs) groups.set(o.year, (groups.get(o.year) ?? new Set()).add(group(o.item)));
	const base = year.get(1789)!;
	return new Map(
		[...year]
			.sort(([a], [b]) => a - b)
			.map(([y, v]) => [y, { value: Math.exp(v - base), groups: groups.get(y)!.size }])
	);
}
