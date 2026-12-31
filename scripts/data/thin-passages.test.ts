import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import type { Catalog, Details } from '../../src/lib/domain/types.js';
import { sentencesOf } from './sources/histories.js';

const read = <T>(file: string) =>
	JSON.parse(readFileSync(new URL(`../../static/data/core/${file}`, import.meta.url), 'utf8')) as T;
const details = read<Details>('details.json');
const catalog = read<Catalog>('catalog.json');

/** One sentence that carries little: short, with fewer than two figures (sourcing-guide.md). */
const thin = (text: string) => {
	const chinese = /[\u3040-\u9fff]/.test(text);
	return (
		sentencesOf(text).length <= 1 &&
		text.length < (chinese ? 60 : 160) &&
		(text.match(/\d[\d.,/⁄]*/g) ?? []).length < 2
	);
};
/** How many were left on 2026-12-31. */
const LONE = 43;

const excerpts = (paragraphs: string[]) =>
	paragraphs.flatMap((p) => p.split('[…]').map((e) => e.trim())).filter(Boolean);

// A ratchet: lower the number as passages are extended, and never raise it.
it('has no more sources that give a page one thin sentence', () => {
	const lone = Object.entries(details.histories ?? {}).flatMap(([id, { quotes }]) =>
		quotes
			.map((q) => excerpts(q.paragraphs))
			.filter((e) => e.length === 1 && thin(e[0]!))
			.map((e) => `${id}: ${e[0]}`)
	);
	expect(lone.length, lone.join('\n')).toBeLessThanOrEqual(LONE);
});

it('adds a section or a passage to an article that opens with one thin sentence', () => {
	const bare = catalog.currencies.filter((c) => {
		const lead = details.articles[c.wiki ?? '']?.lead;
		return (
			lead !== undefined &&
			thin(lead.join(' ')) &&
			!details.extra?.[c.id] &&
			!details.histories?.[c.id]
		);
	});
	expect(bare.map((c) => c.id)).toEqual([]);
});

it('ends no section on a heading or a line that leads to a list', () => {
	const cut = Object.entries(details.extra ?? {}).filter(
		([, { paragraphs }]) => paragraphs.length > 1 && /[:\p{L}]$/u.test(paragraphs.at(-1)!)
	);
	expect(cut.map(([id]) => id)).toEqual([]);
});
