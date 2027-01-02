import { describe, expect, it } from 'vitest';
import { EXPLAINED_MOVES } from './curation.js';
import { checkContinuity, loadDataFiles, validateData } from './validate.js';

/** A full check takes about half a second alone, but many times that on a busy machine. */
const FULL_CHECK = 30_000;

describe('committed data', () => {
	const files = loadDataFiles();

	it(
		'passes every invariant',
		() => {
			expect(validateData(files)).toEqual([]);
		},
		FULL_CHECK
	);

	it('only explains moves that are still in the data', () => {
		for (const key of Object.keys(EXPLAINED_MOVES)) {
			const [series, year] = key.split(':') as [string, string];
			const [kind, id] = series.split('.') as ['fx' | 'cpi', string];
			const s = files.history[kind][id];
			expect(s, key).toBeDefined();
			expect(s!.values[Number(year) - s!.start], key).not.toBeNull();
		}
	});
});

describe('validateData', () => {
	const files = loadDataFiles();
	const withFx = (values: (number | null)[]) => ({
		...files,
		history: {
			...files.history,
			fx: {
				...files.history.fx,
				USD: {
					start: 2000,
					values,
					segments: [[2000, 2001, 0, 'A'] as [number, number, number, 'A']]
				}
			}
		}
	});

	it(
		'catches a unit error (rate ×10¹²)',
		() => {
			expect(validateData(withFx([4.2, 4.2e12]))).toContain(
				'fx.USD[2001]: rate moved ×1.00e+12 in a year (unit error?)'
			);
		},
		FULL_CHECK
	);

	it(
		'catches bread priced by a loaf of no stated weight (R-149)',
		() => {
			const quantities = files.history.quantities!.map((q) =>
				q.measure === 'bread' && q.currency === 'USD' ? { ...q, unit: 'loaf' } : q
			);
			expect(validateData({ ...files, history: { ...files.history, quantities } })).toContain(
				'quantities.bread.USD: unit “loaf” gives no weight'
			);
		},
		FULL_CHECK
	);

	it(
		'catches a value no segment covers',
		() => {
			expect(validateData(withFx([1, 1, 1]))).toContain(
				'fx.USD[2002]: value not covered by any segment'
			);
		},
		FULL_CHECK
	);
});

describe('the lineage checks', () => {
	const files = loadDataFiles();
	const withLink = (l: object) => ({
		...files,
		history: { ...files.history, lineage: [...files.history.lineage, l as never] }
	});
	const link = (from: string, to: string) =>
		files.history.lineage.find((l) => l.from === from && l.to === to)!;

	it(
		'still catch a pair linked twice, though a side-by-side one may have a regional successor too',
		() => {
			expect(validateData(withLink({ ...link('X-XFF', 'X-XFL'), date: '1500' }))).toContain(
				'lineage X-XFF→X-XFL: linked twice'
			);
			expect(validateData(withLink({ ...link('X-XSD', 'X-ESR'), date: '1740' }))).toContain(
				'lineage X-XSD→X-ESR: linked twice'
			);
		},
		FULL_CHECK
	);

	it(
		'still catch a loop that does not run forward in time',
		() => {
			const back = { ...link('X-XFF', 'X-XFL'), from: 'X-XFL', to: 'X-XFF' };
			expect(validateData(withLink(back)).some((p) => p.startsWith('lineage cycle'))).toBe(true);
		},
		FULL_CHECK
	);
});

describe('checkContinuity', () => {
	const { catalog, history } = loadDataFiles();
	const without = (...ids: string[]) => ({
		...catalog,
		currencies: catalog.currencies.filter((c) => !ids.includes(c.id))
	});

	it(
		'finds no gap from 211 BCE to today',
		() => {
			expect(checkContinuity(catalog, history)).toEqual([]);
		},
		FULL_CHECK
	);

	it(
		'names the years a missing link in the chain leaves uncovered',
		() => {
			// Chinese cash covers 80 BCE on, through the Han and the dynasties after it (R-200), the Ptolemaic drachm to 30 BCE, Kushan gold 95–375,
			// Aksumite gold 270–600, the Sasanian drachm 224–651, and the Parthian drachm 247 BCE–224 CE
			// and the kārṣāpaṇa to 1 BCE (R-024), and the Tyrian shekel 126 BCE–66 CE (R-137)
			// and Roman Egypt's drachma, valued by the denarius, 20–296 CE (R-138), and the Western Satraps drachm 43–409
			// (R-166), and Himyar's silver 1–199 (R-175), and ancient India's ox 300 BCE – 400 CE (R-187), so those are left out too.
			expect(
				checkContinuity(
					without(
						'X-XWS',
						'X-XRD',
						'X-XPA',
						'X-XTY',
						'X-EGR',
						'X-XNB',
						'X-XBR',
						'X-XYU',
						'X-YEH',
						'X-INX'
					),
					history
				)
			).toEqual([]);
			expect(
				checkContinuity(
					without(
						'X-XWS',
						'X-XRD',
						'X-XPA',
						'X-XSN',
						'X-XTY',
						'X-EGR',
						'X-XNB',
						'X-XBR',
						'X-XYU',
						'X-YEH',
						'X-INX'
					),
					history
				)
			).toEqual([]);
			// Without Han cash, the Indo-Scythian drachm is the last before the gap, carried to 20 (R-200).
			expect(
				checkContinuity(
					without(
						'X-XWS',
						'X-XRD',
						'X-XPA',
						'X-INA',
						'X-CNW',
						'X-XSN',
						'X-XTY',
						'X-EGR',
						'X-XNB',
						'X-XBR',
						'X-XYU',
						'X-YEH',
						'X-INX'
					),
					history
				)
			).toEqual(['continuity: no currency converts to today in 21–94']);
			// The Sasanian drachm and Aksumite gold cover the solidus's years too; without all three, the
			// Gupta dinar (to 467, carried to 517, R-200) and Merovingian gold (575–674, R-050) still leave 518–574. The nummus,
			// a part of the solidus, Krishnaraja's rupaka (550–711) and the Pyu coin (500–832, R-175) are left out too,
			// and so are Sasanian Iran's ox (501–651, R-181), and Chinese cash and silk (R-200).
			expect(checkContinuity(without('X-XRS'), history)).toEqual([]);
			expect(checkContinuity(without('X-XRS', 'X-XSN'), history)).toEqual([]);
			expect(
				checkContinuity(
					without('X-XRS', 'X-XSN', 'X-ETA', 'X-XRN', 'X-INZ', 'X-MMP', 'X-IRO', 'X-CNW', 'X-XSK'),
					history
				)
			).toEqual(['continuity: no currency converts to today in 518–574']);
			// The hyperpyron covers 1093–1208 too, Chinese cash the Song (960–1249), and the Venetian
			// lira from 1200, the grivna of silver 1001–1399, the Fatimid dinar 910–1171 and the mithqal
			// from 1171: only without the penny, the hyperpyron, cash, the grivna and the dinar is there a
			// gap, and the mithqal (R-024) closes it from 1171. Gujarat's dramma (940–1299) and Delhi's
			// billon (1100–1210) would close it too, and the Irish milch cow (600–1106, R-089), so they are
			// left out as well, and so are the Almoravid (1058–1147, R-130) and Almohad dinars (1147–1269, R-137)
			// Iceland's homespun (930–1785, R-144), Korea's cloth (from 1101, R-175), Hungary's denár (1095–1116, R-166),
			// Lahore's jital (1031–1186), the Deccan's gadyāṇa (1015–1351) and Kashmir's dinnāra (855–1586, R-175), the Abbasid dinar (750–1258, R-194), and silk in China (to 1149, R-200).
			expect(checkContinuity(without('X-XEP'), history)).toEqual([]);
			expect(checkContinuity(without('X-XEP', 'X-XBH'), history)).toEqual([]);
			expect(checkContinuity(without('X-XEP', 'X-XBH', 'X-CNW'), history)).toEqual([]);
			expect(
				checkContinuity(
					without(
						'X-XEP',
						'X-XBH',
						'X-CNW',
						'X-CNH',
						'X-XSK',
						'X-CNQ',
						'X-RUG',
						'X-RUK',
						'X-EGF',
						'X-IND',
						'X-INC',
						'X-IEB',
						'X-XAM',
						'X-XAK',
						'X-ISV',
						'X-HUA',
						'X-GBB',
						'X-GBK',
						'X-ISG',
						'X-PKJ',
						'X-INU',
						'X-INR',
						'X-KRC',
						'X-XAD',
						// The pound Scots, at par with England's penny from 1136 (R-174).
						'X-GBS',
						// Given values in these years by R-200: the German and Norwegian pennies, and the pounds of
						// Barcelona, Genoa, Milan, Pisa and Venice, Navarre's penny, and Bengal's cowrie.
						'X-DEO',
						'X-DEF',
						'X-NOP',
						'X-ESB',
						'X-ESN',
						'X-ITG',
						'X-ITM',
						'X-ITP',
						'X-INW',
						'X-XVL'
					),
					history
				)
			).toEqual(['continuity: no currency converts to today in 1093–1170']);
			// Eight or more full continuity checks over the whole history: 1–2 s alone, more under load.
		},
		FULL_CHECK
	);
});
