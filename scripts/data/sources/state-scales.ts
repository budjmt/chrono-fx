/**
 * Twelve American states' pounds in the Revolutionary War, 1775–1783 (R-136, 2026-12-28), where
 * McCusker's exchange on London has no rate, or, in Virginia, one in coin. The states paid their way in paper, their own and the
 * Continental Congress's, and it collapsed. Each state then set by law what the paper had been worth
 * in coin, month by month.
 *
 * - North Carolina, South Carolina and Georgia: their laws of 1783, for the state's own paper.
 * - Virginia: its act of November 1781, for debts "in the current money of this state or of the United
 *   States". Its paper replaces McCusker's rates in coin for 1777–81, as the user decided.
 * - New Jersey: its acts of 1781. The scale is for Continental money, but the act of 22 June 1781 used
 *   one for debts "payable in the Current lawful Money of this State" made before 9 June 1780, so it
 *   describes the state's pound until then.
 * - Pennsylvania, Delaware and Maryland: Phillips (1866), Appendix D, pp. 206–208, for Continental
 *   money. The state's own bills are taken to have passed alike (an inference), to 1780.
 * - New Jersey and Maryland in 1781: the state's own new bills, by a letter in the New Jersey Gazette and by
 *   Maryland's law for the taxes of 1782. They were worth far more than Continental money, which stood at
 *   280 for one in Maryland in May 1781.
 * - New England, 1777–80, in place of the coin shown before: Massachusetts's law of 1780 (Felt, p. 196),
 *   Belknap's scale for New Hampshire (p. 169), Rhode Island's law of November 1780 (Potter and Rider,
 *   pp. 114–115), and Connecticut's law of October 1780, which took Congress's table (Bronson, pp. 128
 *   and 135). From 1781 the four are in coin again (ancient.ts).
 *
 * Phillips reprints South Carolina's table with errors (832 for May 1779, where the law has 950). The
 * law starts in April 1777, but McCusker's rate is kept for that year.
 *
 * Read on the page images, but for North Carolina's act, which is a transcription. Each year is the
 * plain mean of its months (derived). Georgia's table is by the day: the 15th of each month is taken.
 * All the months: docs/research/investigations/R-136-silver-pesos/data/state-scales-1777-82.csv.
 */
import type { Tier, Year } from '../../../src/lib/domain/types.js';
import { book, citeText, read, type Citation } from '../cite.js';
import type { AncientAnchor } from './ancient.js';
import { TROY_OUNCE } from './bullion.js';

/** The Spanish dollar's silver at 4s 6d sterling, as the states' ratings after the war use it (allen-unger.ts). */
const DOLLAR_GRAMS = (111.3581 * 4.5) / 20;

const PHILLIPS = (pages: string, state: string): Citation =>
	read(
		`Phillips, H. (1866). Continental Paper Money: Historical Sketches of American Paper Currency, Second Series. Roxbury, Mass.: W. Elliot Woodward, pp. 206 and ${pages} (${state})`,
		'https://archive.org/details/continentalpaper00phil',
		'Scales of Depreciation for the Settlements with Individuals'
	);
const JERSEY_ACT = read(
	'New Jersey, Act of 6 January 1781, in Acts of the Council and General Assembly of the State of New-Jersey (1784), p. 160',
	'https://archive.org/details/bim_eighteenth-century_acts-of-the-council-and-_new-jersey_1784',
	'agreeably to the following Scale of Depreciation'
);
const JERSEY_LETTER = read(
	'New Jersey Gazette, 23 May 1781, in Documents Relating to the Revolutionary History of the State of New Jersey, 2nd ser., vol. 5 (1917), p. 251',
	'https://archive.org/details/ser2newjerseyrev05newjuoft',
	'our state money. The common conversation is, that it is already at two or more for one in hard money'
);
const MARYLAND_RED = read(
	'Behrens, K. L. (1923). Paper Money in Maryland, 1727–1789. Baltimore: Johns Hopkins Press, p. 74',
	'https://archive.org/details/IA41541116_0028',
	'one pound six shillings of the emission of 1781, “red money,” for one dollar of specie'
);
/** The yearly means (derived) of the daily table in chapter 296, pp. 246–248, taken at mid-month. */
const jerseyDebts = (ratio: string) =>
	`For private debts the state’s law of 25 December 1781 set less: ${ratio} for one.`;
const VIRGINIA_ACT = read(
	'Virginia, Act of November 1781, chapter XXII, in Hening, W. W., The Statutes at Large, vol. 10 (1822), pp. 471–473',
	'https://archive.org/details/statutesatlargeb10virg',
	'the following scale of depreciation shall be the rule to determine the value of the several debts, contracts and demands in this act mentioned, compared with silver and gold'
);
const GEORGIA_ACT = read(
	'Georgia, Act of 17 February 1783 “to ascertain the various periods of depreciation”, in A Digest of the Laws of the State of Georgia (1800), pp. 268–271',
	'https://archive.org/details/digestoflawsofst1800stat',
	'For settling contracts and debts made or due in Georgia currency'
);
const CAROLINA_SCALE = read(
	'North Carolina, Laws of 1783, chapter IV, in The State Records of North Carolina, vol. 24 (1905), p. 485, transcribed by Documenting the American South',
	'https://docsouth.unc.edu/csr/index.php/page/p24-485',
	'the only scale to determine the value of the depreciation of the paper currency of this State'
);
const CAROLINA_BILLS = read(
	'North Carolina, Laws of 1783, chapter I, in The State Records of North Carolina, vol. 24 (1905), p. 475, transcribed by Documenting the American South',
	'https://docsouth.unc.edu/csr/index.php/page/p24-475',
	'each pound of the emission aforesaid shall be deemed and held equal to two and an half Spanish Milled Dollars'
);
const CAROLINA_ACT = read(
	'South Carolina, Ordinance No. 1185 of 1783, in The Statutes at Large of South Carolina, vol. 4 (1838), p. 564',
	'https://archive.org/details/statutesatlargeo04edit',
	'Value of £100 specie in the depreciated paper currency'
);
const CAROLINA_COINS = read(
	'South Carolina, Act No. 1162 of 1783, in The Statutes at Large of South Carolina, vol. 4 (1838), p. 543',
	'https://archive.org/details/statutesatlargeo04edit',
	'four shillings and eight pence sterling to a Spanish milled dollar'
);
const MORRIS = (quote: string): Citation => book('chalmers-1893', 18, quote);

interface Scale {
	colony: string;
	/** Shillings to the Spanish dollar in coin. */
	rating: number;
	ratingText: string;
	/** Paper for one in coin, by month. */
	months: Record<Year, number[]>;
	cite: Citation;
	/** Where Morris's list has the rating (Chalmers, p. 18). */
	morris: string;
	law: string;
	/** The scale is for Continental money, not named for the state's own. */
	inferred?: true;
	tiers?: Record<Year, Tier>;
	notes?: Record<Year, string>;
	/** Years before the scale, taken at the old rating. */
	par?: [Year, Year];
	/** 1781, in the state's own new bills. */
	own?: { paper: number; how: string; cite: Citation; source: string };
	/** Years after the paper, back at the rating. */
	coin?: {
		years: [Year, Year];
		rating: number;
		text: string;
		cite: Citation;
		source?: string;
		more?: string;
	};
}

const MASSACHUSETTS_ACT = read(
	'Felt, J. B. (1839). An Historical Account of Massachusetts Currency. Boston: Perkins & Marvin, p. 196',
	'https://archive.org/details/historicalaccoun00feltuoft',
	'Agreeably to a Law of the State for the settling of Contracts, both public and private, made on and since the first Day of January, 1777'
);
export const BELKNAP_SCALE = read(
	'Belknap, J. (1813). The History of New-Hampshire, vol. 3. Boston: Bradford and Read, p. 169',
	'https://archive.org/details/historyofnewhamp03belkuoft',
	'Scale of depreciation of one hundred dollars'
);
const RHODE_ISLAND_ACT = read(
	'Potter, E. R., and Rider, S. S. (1880). Some Account of the Bills of Credit or Paper Money of Rhode Island. Providence: S. S. Rider, pp. 114–115',
	'https://archive.org/details/PaperMoneyOfRhodeIslandPotter1880',
	'100 Spanish milled dollars = 4,000 paper dollars'
);
const CONNECTICUT_ACT = read(
	'Bronson, H. (1865). A Historical Account of Connecticut Currency, in Papers of the New Haven Colony Historical Society, vol. 1, pp. 128 and 135',
	'https://archive.org/details/historicalaccoun00bron',
	'for the common currency of the United States or of this State, shall be rated in Spanish milled dollars'
);

const perCent = (xs: number[]) => xs.map((x) => x / 100);
/** Pennsylvania's and Delaware's scales for 1779 differ only in December. */
const PENNSYLVANIA_1779 = [8, 10, 10.5, 17, 24, 20, 19, 20, 24, 30, 38.5];

/**
 * Massachusetts's scale to 1779, in paper for 100 in coin on the first of the month, but for the months in
 * which Felt and Belknap differ. Each keeps his own figure, though Felt's 1125 for May 1779 and Belknap's 2393
 * for that December look like misprints of the other's.
 */
const EASTERN = (
	november1778: number,
	may1779: number,
	december1779: number
): Record<Year, number[]> => ({
	1777: perCent([105, 107, 109, 112, 115, 120, 125, 150, 175, 275, 300, 310]),
	1778: perCent([325, 350, 375, 400, 400, 400, 425, 450, 475, 500, november1778, 634]),
	1779: perCent([742, 868, 1000, 1104, may1779, 1342, 1477, 1630, 1800, 2030, 2308, december1779])
});
/** From April 1780 the law goes by the day: the value at mid-month is taken. */
const EASTERN_1780 = [29.34, 33.22, 37.36, 40, 49, 68, 69, 70, 71, 72, 73, 74];
/**
 * Congress's table: 100 paper dollars in coin, as dollars, ninetieths and eighths of a ninetieth. Bronson's
 * "6 12 9" for August 1779 can't be right, as there are only eight eighths: 0 is taken.
 */
const congress = (rows: [number, number, number][]) =>
	rows.map(([dollars, ninetieths, eighths]) => 100 / (dollars + (ninetieths + eighths / 8) / 90));
const EASTERN_STATES = 'Virgina and the four Eastern States';

export const STATE_SCALES: Record<string, Scale> = {
	'X-MAC': {
		colony: 'Massachusetts',
		rating: 6,
		ratingText: '6s',
		months: { ...EASTERN(543, 1125, 2593), 1780: EASTERN_1780 },
		cite: MASSACHUSETTS_ACT,
		law: 'the state’s scale of depreciation',
		morris: EASTERN_STATES,
		inferred: true
	},
	'X-NHC': {
		colony: 'New Hampshire',
		rating: 6,
		ratingText: '6s',
		months: {
			1777: perCent([100, 104, 106, 110, 114, 120, 125, 150, 175, 275, 300, 310]),
			1778: EASTERN(545, 1215, 2393)[1778]!,
			1779: EASTERN(545, 1215, 2393)[1779]!,
			1780: perCent([2934, 3322, 3736, 4000, 4800, 5700, 6000, 6300, 6500, 6700, 7000, 7300])
		},
		cite: BELKNAP_SCALE,
		law: 'the scale of depreciation Belknap prints for the state',
		morris: EASTERN_STATES,
		inferred: true
	},
	'X-RIC': {
		colony: 'Rhode Island',
		rating: 6,
		ratingText: '6s',
		months: { ...EASTERN(543, 1125, 2593), 1780: EASTERN_1780 },
		cite: RHODE_ISLAND_ACT,
		law: 'Massachusetts’s scale of depreciation',
		morris: EASTERN_STATES,
		inferred: true,
		tiers: { 1777: 'D', 1778: 'D', 1779: 'D', 1780: 'D' },
		notes: Object.fromEntries(
			[1777, 1778, 1779, 1780].map((y) => [
				y,
				'Rhode Island’s own law of November 1780 is known here only for some months, and nearly matches it in each.'
			])
		)
	},
	'X-CTC': {
		colony: 'Connecticut',
		rating: 6,
		ratingText: '6s',
		months: {
			1777: [
				...Array.from({ length: 8 }, () => 1),
				...congress([
					[100, 0, 0],
					[91, 12, 6],
					[82, 73, 0],
					[75, 42, 6]
				])
			],
			1778: congress([
				[68, 52, 0],
				[62, 27, 7],
				[57, 12, 6],
				[49, 64, 2],
				[43, 40, 0],
				[37, 71, 5],
				[33, 2, 5],
				[28, 66, 1],
				[25, 0, 0],
				[21, 43, 0],
				[18, 32, 1],
				[15, 69, 3]
			]),
			1779: congress([
				[13, 43, 2],
				[11, 47, 0],
				[10, 0, 0],
				[9, 5, 0],
				[8, 20, 5],
				[7, 40, 6],
				[6, 69, 4],
				[6, 12, 0],
				[5, 50, 0],
				[4, 83, 2],
				[4, 31, 4],
				[3, 77, 0]
			]),
			1780: congress([
				[3, 36, 3],
				[3, 0, 5],
				[2, 60, 7],
				...Array.from({ length: 9 }, (): [number, number, number] => [2, 45, 0])
			])
		},
		cite: CONNECTICUT_ACT,
		law: 'the state’s scale of depreciation, which was Congress’s',
		morris: EASTERN_STATES,
		tiers: { 1777: 'D', 1778: 'D', 1779: 'D', 1780: 'D' },
		notes: {
			1777: 'The table starts in September 1777; the months before it are taken at par. The paper was probably worth less: “The depreciation was usually much greater than is stated” (Bronson).',
			1778: 'The paper was probably worth less: “The depreciation was usually much greater than is stated” (Bronson).',
			1779: 'The paper was probably worth less: “The depreciation was usually much greater than is stated” (Bronson).',
			1780: 'The table stops at 40 for one from March; Massachusetts’s goes on to 74 by the end of the year.'
		}
	},
	'X-NJC': {
		colony: 'New Jersey',
		rating: 7.5,
		ratingText: '7s 6d',
		months: {
			// The same scale stands in the act on taxes, p. 188. Phillips (p. 207) gives another for 1777,
			// with odd entries ("1.10 or 1.9", "3.10"), and the same months from 1779.
			1777: [1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 4, 4],
			1778: [4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6],
			1779: [8, 10, 12, 16, 20, 20, 20, 24, 24, 30, 36, 40],
			1780: [42, 50, 60, 60, 60]
		},
		cite: JERSEY_ACT,
		law: 'the state’s scale of January 1781 for its soldiers’ pay',
		morris: 'All other States',
		tiers: { 1777: 'D', 1780: 'D' },
		notes: {
			1777: jerseyDebts('1.07'),
			1778: jerseyDebts('3.45'),
			1779: jerseyDebts('15.9'),
			1780: 'January to May only: by the state’s law, from 9 June 1780 the scale was for debts in Continental money, not in its own pound.'
		},
		par: [1775, 1776],
		own: {
			paper: 2,
			how: 'by common talk in May, as a letter in the state’s newspaper reported it: “two or more”, so the pound may be too high here',
			cite: JERSEY_LETTER,
			source: 'nj-gazette-1781'
		},
		coin: {
			years: [1782, 1783],
			rating: 7.5,
			text: '7s 6d',
			cite: MORRIS('All other States')
		}
	},
	'X-VAC': {
		colony: 'Virginia',
		rating: 6,
		ratingText: '6s',
		months: {
			1777: [1.5, 1.5, 2, 2.5, 2.5, 2.5, 3, 3, 3, 3, 3, 4],
			1778: [4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6],
			1779: [8, 10, 10, 16, 20, 20, 21, 22, 24, 28, 36, 40],
			1780: [42, 45, 50, 60, 60, 65, 65, 70, 72, 73, 74, 75],
			1781: [75, 80, 90, 100, 150, 250, 400, 500, 600, 700, 800, 1000]
		},
		cite: VIRGINIA_ACT,
		law: 'the state’s law of November 1781',
		morris: 'Virgina and the four Eastern States',
		tiers: { 1781: 'D' },
		notes: { 1781: 'The paper lost more than nine-tenths of its value within the year.' }
	},
	'X-PAC': {
		colony: 'Pennsylvania',
		rating: 7.5,
		ratingText: '7s 6d',
		months: { 1779: [...PENNSYLVANIA_1779, 41.5] },
		cite: PHILLIPS('207', 'Pennsylvania'),
		law: 'the state’s scale of depreciation',
		morris: 'All other States',
		inferred: true,
		notes: {
			1779: 'The years before it are from the exchange on London, which fell less; 1780 is the pound in coin.'
		}
	},
	'X-DEC': {
		colony: 'Delaware',
		rating: 7.5,
		ratingText: '7s 6d',
		months: { 1779: [...PENNSYLVANIA_1779, 41] },
		cite: PHILLIPS('207–208', 'Delaware'),
		law: 'the state’s scale of depreciation',
		morris: 'All other States',
		inferred: true,
		notes: {
			1779: 'The years before it are from the exchange on London, which fell less; 1780 is the pound in coin.'
		}
	},
	'X-MDC': {
		colony: 'Maryland',
		rating: 7.5,
		ratingText: '7s 6d',
		months: {
			1777: [1.5, 1.5, 2, 2.5, 2.5, 2.5, 3, 3, 3, 3, 3, 4],
			1778: [4, 5, 5, 6, 5, 4, 4, 5, 5, 5, 6, 6],
			1779: [8, 10, 10, 17, 24, 20, 20, 20, 24, 30, 38.5, 41.5],
			1780: [40, 47, 60, 60, 60, 60, 60, 65, 75, 85, 90, 100]
		},
		cite: PHILLIPS('208', 'Maryland'),
		law: 'the state’s scale of depreciation',
		morris: 'All other States',
		inferred: true,
		tiers: { 1780: 'D' },
		notes: {
			1780: 'By May 1781 Maryland’s own new bills stood at 7 for one, against 280 for Continental money, so 1781 is in the state’s own bills.'
		},
		own: {
			paper: 26 / 7.5,
			how: 'the “red money” of that summer, £1 6s to the Spanish dollar, as the state took it for the taxes of 1782. Rates that year ran from par to 7 for one, so this could be wrong either way: in May and June 7 of the state’s dollars went for one in coin (Phillips 1866, p. 208), while the red money was taken at par for the taxes of 1781, had “fallen a hundred per cent” in three months (read here as 2 for one) and in November bought a fifth of its face in goods at Frederick',
			cite: MARYLAND_RED,
			source: 'behrens-1923'
		},
		coin: {
			years: [1782, 1783],
			rating: 7.5,
			text: '7s 6d',
			cite: MORRIS('All other States')
		}
	},
	'X-NCC': {
		colony: 'North Carolina',
		rating: 8,
		ratingText: '8s',
		months: {
			// January and February 1777 are printed 0 in the scale: no depreciation.
			1777: [1, 1, 1.25, 1.5, 1.5, 1.75, 2, 2.125, 2.25, 2.5, 2.5, 3],
			1778: [3.5, 3.5, 3.75, 4, 4, 4, 4, 4.25, 4.5, 4.75, 5, 5.5],
			1779: [6, 6.5, 7.5, 10, 10, 12.25, 15, 18, 21, 25, 27, 30],
			1780: [32, 35, 40, 50, 60, 75, 90, 100, 125, 150, 175, 200],
			1781: [210, 225, 250, 260, 300, 350, 400, 500, 550, 600, 675, 725],
			1782: Array<number>(12).fill(800)
		},
		cite: CAROLINA_SCALE,
		morris: 'New York and Carolina',
		law: 'the state’s law of 1783',
		tiers: { 1781: 'D', 1782: 'D' },
		notes: { 1782: 'The law has the same figure for every month.' },
		par: [1776, 1776],
		coin: {
			years: [1783, 1783],
			rating: 8,
			text: '8s',
			cite: CAROLINA_BILLS,
			source: 'nc-records-24',
			more: 'New bills of May 1783 were made legal tender at that rate; what they fetched is not known.'
		}
	},
	'X-SCC': {
		colony: 'South Carolina',
		rating: 32.5,
		ratingText: '32s 6d',
		months: {
			1778: perCent([221.5, 211.5, 267.5, 317, 328.5, 347.5, 354.5, 361.5, 380.5, 405, 520.5, 629]),
			1779: perCent([
				761, 832, 893.5, 966.5, 950, 1177, 1457.5, 1637.5, 1618, 2040.5, 2596.5, 3233
			]),
			1780: perCent([3775, 4217, 4659, 5101, 5248.5])
		},
		cite: CAROLINA_ACT,
		law: 'the state’s law of 1783, which averaged the prices of rice, indigo and enslaved people with a British table',
		tiers: { 1780: 'D' },
		morris: 'South Carolina (paper)',
		notes: { 1780: 'January to 10 May only, where the law’s table ends.' },
		par: [1776, 1776],
		coin: {
			years: [1783, 1783],
			rating: 14 / 3,
			text: '4s 8d',
			cite: CAROLINA_COINS,
			source: 'sc-statutes-1838',
			more: 'That year the state made coin legal tender in sterling money. Its old pound, in which the dollar stood at 32s 6d, was worth a seventh as much.'
		}
	},
	'X-GAC': {
		colony: 'Georgia',
		rating: 5,
		ratingText: '5s',
		months: {
			1777: perCent([
				105.5, 117.6, 128.6, 139.6, 148.6, 157.9, 167.9, 178.8, 189.7, 209.4, 240.4, 270.4
			]),
			1778: perCent([
				315.1, 376.4, 433.2, 497.9, 530.1, 527.7, 529.3, 535.5, 540.9, 545.7, 605.8, 728.6
			]),
			1779: perCent([
				1738.6, 2079, 2402.8, 2580.2, 2605.6, 2850.2, 3328.8, 3815, 4010.2, 4396, 5251.6, 6155.8
			]),
			1780: perCent([7656.2, 9238.8, 10613.4, 13758.4, 16196.8])
		},
		cite: GEORGIA_ACT,
		law: 'the state’s law of 17 February 1783',
		morris: 'Georgia',
		tiers: { 1780: 'D' },
		notes: {
			1779: 'From January 1779 the law’s two tables put Georgia’s own bills at half the value of Continental money (derived).',
			1780: 'January to May only; the law’s table ends on 1 June.'
		},
		par: [1776, 1776],
		coin: {
			years: [1782, 1783],
			rating: 5,
			text: '5s',
			cite: MORRIS('Georgia')
		}
	}
};

const SCALE_SOURCES: Record<string, string> = {
	'X-MAC': 'felt-1839',
	'X-NHC': 'belknap-1813',
	'X-RIC': 'potter-rider-1880',
	'X-CTC': 'bronson-1865',
	'X-NJC': 'nj-acts-1784',
	'X-VAC': 'hening-10-1822',
	'X-NCC': 'nc-records-24',
	'X-SCC': 'sc-statutes-1838',
	'X-GAC': 'georgia-digest-1800'
};
/** "1.5", "21.7", "400": at most two decimals, one from ten up, none from a hundred. */
const ratio = (x: number) => String(Number(x.toFixed(x < 10 ? 2 : x < 100 ? 1 : 0)));
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const gramsAt = (shillings: number) => (DOLLAR_GRAMS * 20) / shillings;
const NO_EARLIER = read(
	'Bullock, C. J. (1895). The Finances of the United States from 1775 to 1789. Madison: University of Wisconsin, p. 133',
	'https://archive.org/details/cu31924014007516',
	'But it had begun by the middle of 1776; perhaps, even a little earlier.'
);

/** Paper pounds for one in coin, a year's mean. */
export const paperForOne = (id: string, year: Year): number =>
	mean(STATE_SCALES[id]!.months[year]!);

export const wartimeAnchors = (id: string): AncientAnchor[] => {
	const s = STATE_SCALES[id];
	if (!s) return [];
	const hard = gramsAt(s.rating);
	const out: AncientAnchor[] = [];
	const at = (from: Year, to: Year) => ({ year: (from + to) / 2, span: (to - from) / 2 });
	const label = (from: Year, to: Year) => (from === to ? `${from}` : `${from}–${to}`);
	if (s.par) {
		const [from, to] = s.par;
		out.push({
			...at(from, to),
			value: TROY_OUNCE / hard,
			tier: 'D',
			source: 'chalmers-1893',
			note: `The ${s.colony} pound, ${label(from, to)}: taken at its old rating of ${s.ratingText} to the Spanish dollar, ${hard.toFixed(2)} g of silver (derived). None of the scales used here has a fall before January 1777, but the paper’s had begun by the middle of 1776, so 1776 may be too high. ${citeText(MORRIS(s.morris))} ${citeText(NO_EARLIER)}`
		});
	}
	for (const [y, months] of Object.entries(s.months)) {
		const year = Number(y);
		const paper = mean(months);
		const more = s.notes?.[year];
		const moved = months[0] !== months.at(-1);
		out.push({
			year,
			span: 0,
			value: (TROY_OUNCE / hard) * paper,
			tier: s.tiers?.[year] ?? 'C',
			source: SCALE_SOURCES[id] ?? 'phillips-1866',
			note: `The ${s.colony} pound in paper, ${year}: ${ratio(paper)} for one in coin, the mean of ${months.length === 12 ? 'the year’s months' : `${months.length} months`} by ${s.law}${moved ? `, from ${ratio(months[0]!)} at the start to ${ratio(months.at(-1)!)} at the end` : ''}. In coin the pound was ${hard.toFixed(2)} g of silver, at ${s.ratingText} to the Spanish dollar; in paper, ${(hard / paper).toFixed(2)} g (derived).${s.inferred ? ' The scale is for Continental money; the state’s own bills are taken to have passed alike (an inference).' : ''}${more ? ` ${more}` : ''} New York’s pound is shown in coin for these years. ${citeText(s.cite)}`
		});
	}
	if (s.own) {
		const { paper, how, cite, source } = s.own;
		out.push({
			year: 1781,
			span: 0,
			value: (TROY_OUNCE / hard) * paper,
			tier: 'D',
			source,
			note: `The ${s.colony} pound in the state’s own new bills, 1781: about ${ratio(paper)} for one in coin, ${how}. In coin the pound was ${hard.toFixed(2)} g of silver, at ${s.ratingText} to the Spanish dollar; in these bills, ${(hard / paper).toFixed(2)} g (derived). The jump from 1780 is a change of money, not a recovery: ${s.inferred ? 'until then the scale is for Continental money' : 'the value for 1780 is for the older paper, which had collapsed'}. ${citeText(cite)}`
		});
	}
	if (s.coin) {
		const { years, rating, text, cite, more } = s.coin;
		const grams = gramsAt(rating);
		out.push({
			...at(...years),
			value: TROY_OUNCE / grams,
			tier: 'D',
			source: s.coin.source ?? 'chalmers-1893',
			note: `The ${s.colony} pound in coin, ${label(...years)}: ${text} to the Spanish dollar, ${grams.toFixed(2)} g of silver (derived). The war’s paper had failed. The jump from the values before is a change of money, from paper to coin, not a recovery.${more ? ` ${more}` : ''} ${citeText(cite)}`
		});
	}
	return out;
};

/** For the citation check: Morris's ratings, held in a book's own text. */
export const STATE_SCALE_CITES: { label: string; cite: Citation }[] = Object.entries(
	STATE_SCALES
).map(([id, s]) => ({ label: `${id} rating in the war`, cite: MORRIS(s.morris) }));
