import { describe, expect, it } from 'vitest';
import { headingYears, leadParagraphs, pickSection } from './build-details.js';

describe('leadParagraphs', () => {
	it('rejoins lines broken mid-sentence and keeps whole paragraphs', () => {
		const text =
			'The mark (pronounced ) was the currency of\nGermany.\nIt had 100 pfennigs.\n== History ==\nMore.';
		expect(leadParagraphs(text)).toEqual([
			'The mark (pronounced ) was the currency of Germany.',
			'It had 100 pfennigs.',
			'More.'
		]);
		expect(leadParagraphs('A.\nB.', 1)).toEqual(['A.']);
	});
});

describe('pickSection', () => {
	const body = 'x'.repeat(300);
	const all = [
		{ heading: 'Etymology', body },
		{ heading: 'First kwanza, AOK, 1977–1990', body },
		{ heading: 'Novo kwanza, AON, 1990–1995', body },
		{ heading: 'History', body },
		{ heading: 'References', body }
	];
	it('prefers the section naming the currency’s code, then its years', () => {
		expect(
			pickSection(all, { code: 'AON', from: 1990, to: 2000, words: ['angola'] })?.heading
		).toBe('Novo kwanza, AON, 1990–1995');
	});
	it('never takes a section about another period', () => {
		const kingdom = [
			{ heading: '1920–41: dinars of the Yugoslav Kingdom', body },
			{ heading: 'Coins', body }
		];
		expect(pickSection(kingdom, { code: 'YUM', from: 1994, to: 2002, words: [] })).toBeUndefined();
	});
	it('takes the section naming the code even when its heading’s years are misread', () => {
		const heading = 'July 1992 – September 1993: Reformed dinar (YUR)';
		const list = [
			{ heading: 'History', body },
			{ heading, body }
		];
		expect(pickSection(list, { code: 'YUR', from: 1992, to: 1993, words: [] })?.heading).toBe(
			heading
		);
	});
	it('reads the years a heading names', () => {
		expect(headingYears('1920–41: dinars')).toEqual([1920, 1941]);
		expect(headingYears('Novo kwanza, AON, 1990–1995')).toEqual([1990, 1995]);
		expect(headingYears('History')).toBeUndefined();
	});
});

describe('unused series (R-027)', () => {
	it('dates each value in its currency’s years, in order, as ISO dates', async () => {
		const { unusedByCurrency } = await import('./sources/unused.js');
		const years: Record<string, number> = { 'X-YUO': 1993, 'X-YUG': 1994 };
		const all = unusedByCurrency();
		expect(Object.keys(all).sort()).toEqual(['X-YUG', 'X-YUO']);
		for (const [id, list] of Object.entries(all))
			for (const u of list) {
				const dates = u.points.map(([d]) => d);
				expect(dates).toEqual([...dates].sort());
				for (const [d, v] of u.points) {
					expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
					expect(Number(d.slice(0, 4))).toBe(years[id]);
					expect(v).toBeGreaterThan(0);
				}
			}
		expect(all['X-YUO']![0]!.points.at(-1)).toEqual(['1993-12-31', 1028727207263]);
		expect(all['X-YUG']![0]!.points).toHaveLength(15);
	});
});
