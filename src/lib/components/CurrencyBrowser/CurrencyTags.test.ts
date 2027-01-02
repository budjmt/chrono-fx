// @vitest-environment jsdom
import { render, screen } from '@testing-library/svelte';
import { expect, it } from 'vitest';
import type { Currency } from '#lib/domain/types.js';
import CurrencyTags, { KIND_LABELS } from './CurrencyTags.svelte';

const currency = (kind: Currency['kind']) =>
	({
		id: 'X-TST',
		kind,
		region: 'africa',
		subregion: { code: '011', name: 'Western Africa' },
		issuers: []
	}) as unknown as Currency;

it.each([
	['union', 'Union'],
	['private', 'Private'],
	['camp', 'Ghetto/camp'],
	['account', 'Account unit']
] as const)('shortens the type %s to %s, with its full name kept', (kind, short) => {
	render(CurrencyTags, { currency: currency(kind) });
	expect(screen.getByText(short).getAttribute('aria-hidden')).toBe('true');
	expect(screen.getByTitle(KIND_LABELS[kind]).textContent).toContain(KIND_LABELS[kind]);
	expect(screen.getByTitle('Western Africa').textContent).toContain('W Africa');
});

it('leaves a short type as it is', () => {
	render(CurrencyTags, { currency: currency('national') });
	expect(screen.getByText('National').getAttribute('title')).toBeNull();
});
