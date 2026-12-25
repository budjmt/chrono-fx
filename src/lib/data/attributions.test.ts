import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { FAWAZAHMED0, FRANKFURTER, RATE_SUDAN } from '#lib/data/rates/providers.js';
import type { Catalog, History, Monthly, RateSnapshot } from '#lib/domain/types.js';
import { attributions, licenceUrl, pictureLicences } from './attributions.js';

const read = <T>(path: string) => JSON.parse(readFileSync(`static/data/${path}`, 'utf8')) as T;
const catalog = read<Catalog>('core/catalog.json');
const history = read<History>('core/history.json');
const monthly = read<Monthly>('core/monthly.json');
const rates = read<RateSnapshot>('rates/latest.json');
const live = [FRANKFURTER, FAWAZAHMED0, RATE_SUDAN];
const items = attributions({ catalog, rates, live, history, monthly }).flatMap((g) => g.items);

describe('attributions', () => {
	it('lists every source of the data, each once', () => {
		const wanted = new Set(
			[catalog, rates, history, monthly].flatMap((d) => d.sources.map((s) => s.id))
		);
		wanted.delete('definition');
		for (const s of live) wanted.add(s.id);
		expect(items.map((i) => i.source.id).sort()).toEqual([...wanted].sort());
	});

	it('lists every currency change under the source it cites', () => {
		expect(items.reduce((n, i) => n + i.links.length, 0)).toBe(history.lineage.length);
	});

	it('has a licence or terms for every source', () => {
		// Give a new source its `license`, or an entry in scripts/data/licences.ts.
		expect(items.filter((i) => !i.source.license?.trim()).map((i) => i.source.id)).toEqual([]);
	});

	it('gives each source and picture its licence as recorded', () => {
		for (const { source } of items)
			for (const d of [catalog, rates, history, monthly]) {
				const own = d.sources.find((s) => s.id === source.id);
				if (own?.license && source.license) expect(source.license).toBe(own.license);
			}
		const pictures = pictureLicences(catalog.imageCredits ?? []);
		expect(pictures.reduce((n, p) => n + p.count, 0)).toBe(catalog.imageCredits!.length);
	});

	it('links the licences that have a page of their own', () => {
		expect(licenceUrl('CC BY-SA 4.0')).toBe('https://creativecommons.org/licenses/by-sa/4.0/');
		expect(licenceUrl('CC0-1.0')).toBe('https://creativecommons.org/publicdomain/zero/1.0/');
		expect(licenceUrl('No licence stated')).toBeUndefined();
	});
});
