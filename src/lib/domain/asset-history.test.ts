import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DIGITAL_ASSETS } from '#lib/data/assets.js';
import { priceStory } from './asset-history.js';
import type { AssetPack } from './assets.js';
import type { Details } from './types.js';

const read = <T>(p: string) => JSON.parse(readFileSync(p, 'utf8')) as T;
const pack = read<AssetPack>('static/data/packs/digital-assets.json');
const details = read<Details>('static/data/core/details.json');

describe('priceStory', () => {
	it('gives the turning points, and an average only for a whole year', () => {
		const values = Array.from({ length: 367 }, (_, i) => (i === 10 ? 9 : i === 20 ? 1 : 2));
		const s = priceStory({ key: 'x', start: '2022-12-31', values })!;
		expect(s.first).toEqual({ date: '2022-12-31', usd: 2 });
		expect(s.highest).toEqual({ date: '2023-01-10', usd: 9 });
		expect(s.lowest).toEqual({ date: '2023-01-20', usd: 1 });
		expect(s.last.date).toBe('2024-01-01');
		expect(s.years.map((y) => [y.year, y.average !== undefined])).toEqual([
			[2022, false],
			[2023, true],
			[2024, false]
		]);
		expect(s.years[1]!.average).toBeCloseTo((363 * 2 + 9 + 1) / 365, 10);
	});

	it('skips days without a price, and has nothing to say of none', () => {
		const s = priceStory({ key: 'x', start: '2023-01-01', values: [null, 3] })!;
		expect(s.first.date).toBe('2023-01-02');
		expect(priceStory({ key: 'x', start: '2023-01-01', values: [null] })).toBeUndefined();
	});

	it('covers every asset, from the day its page says', () => {
		for (const a of DIGITAL_ASSETS)
			expect(priceStory(pack.assets[a.id]!)?.first.date, a.id).toBe(a.asset!.pricesFrom);
	});
});

describe("a digital asset's page", () => {
	it('has an article, a further section and cited facts', () => {
		for (const a of DIGITAL_ASSETS) {
			expect(details.articles[a.wiki!]?.lead.length, a.id).toBeGreaterThan(0);
			// Ether's article has no section that survives as plain text.
			if (a.id !== 'ETH') expect(details.extra?.[a.id]?.paragraphs.length, a.id).toBeGreaterThan(0);
			const facts = details.facts?.[a.id] ?? [];
			expect(facts.length, a.id).toBeGreaterThan(2);
			for (const f of facts) expect(f.sources.length, `${a.id} ${f.label}`).toBeGreaterThan(0);
		}
	});
});
