// @vitest-environment jsdom
import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Currency } from '#lib/domain/types.js';
import CurrencyPicker from './CurrencyPicker.svelte';

const c = (id: string, name: string, extra: Partial<Currency> = {}): Currency => ({
	id,
	iso: id,
	name,
	aliases: [],
	minorUnits: 2,
	issuers: [],
	region: 'europe',
	kind: 'national',
	...extra
});

const index = new CurrencyIndex([
	c('USD', 'US Dollar', { symbol: '$' }),
	c('EUR', 'Euro', { symbol: '€' }),
	c('GBP', 'British Pound', { symbol: '£', aliases: ['sterling'] }),
	c('DEM', 'Deutsche Mark', { validFrom: 1948, validTo: 2002 })
]);

Element.prototype.scrollIntoView = vi.fn();

// The list loads on first use. Load it now, so no test waits on how fast the machine is.
beforeAll(async () => void (await import('./CurrencyList.svelte')), 30_000);

function setup(filter?: (c: Currency) => boolean) {
	const onchange = vi.fn();
	render(CurrencyPicker, {
		id: 'p',
		label: 'Source currency',
		value: 'USD',
		index,
		common: ['EUR'],
		filter,
		onchange
	});
	return { onchange, trigger: screen.getByRole('button', { name: /Source currency/ }) };
}

/** Click it, and wait for the list, which loads apart from the button. */
async function open(trigger: HTMLElement) {
	await fireEvent.click(trigger);
	await waitFor(() => expect(screen.getByRole('combobox')).toHaveFocus());
}

describe('CurrencyPicker', () => {
	it('shows the selected currency', () => {
		const { trigger } = setup();
		expect(trigger).toHaveTextContent('USD');
		expect(trigger).toHaveAttribute('aria-expanded', 'false');
	});

	it('opens a combobox with grouped options (S2)', async () => {
		const { trigger } = setup();
		await open(trigger);
		const box = screen.getByRole('combobox');
		expect(box).toHaveFocus();
		const options = screen.getAllByRole('option');
		expect(options[0]).toHaveTextContent('EUR'); // common first
		expect(options).toHaveLength(4);
	});

	it('filters by query and selects with the keyboard (S1, S6)', async () => {
		const { trigger, onchange } = setup();
		await open(trigger);
		const box = screen.getByRole('combobox');
		await fireEvent.input(box, { target: { value: 'sterl' } });
		expect(screen.getAllByRole('option')).toHaveLength(1);
		await fireEvent.keyDown(box, { key: 'Enter' });
		expect(onchange).toHaveBeenCalledWith('GBP');
		expect(screen.queryByRole('combobox')).toBeNull();
	});

	it('moves the active option with arrow keys', async () => {
		const { trigger } = setup();
		await open(trigger);
		const box = screen.getByRole('combobox');
		await fireEvent.input(box, { target: { value: '' } });
		await fireEvent.keyDown(box, { key: 'ArrowDown' });
		const active = box.getAttribute('aria-activedescendant');
		expect(document.getElementById(active!)).toHaveAttribute('aria-selected', 'true');
	});

	it('closes on Escape', async () => {
		const { trigger } = setup();
		await open(trigger);
		await fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Escape' });
		expect(screen.queryByRole('combobox')).toBeNull();
		expect(trigger).toHaveFocus();
	});

	it('lists favorites, then recents, then common, each currency once (S2)', async () => {
		render(CurrencyPicker, {
			id: 'q',
			label: 'Target currency',
			value: 'USD',
			index,
			favorites: ['DEM'],
			recents: ['GBP', 'DEM'],
			common: ['EUR', 'GBP'],
			onchange: vi.fn()
		});
		await open(screen.getByRole('button', { name: /Target currency/ }));
		const labels = screen.getAllByRole('presentation').map((e) => e.textContent?.trim());
		expect(labels).toEqual(['Favorites', 'Recent', 'Common', 'Current']);
		expect(screen.getAllByRole('option').map((o) => o.textContent?.match(/[A-Z]{3}/)?.[0])).toEqual(
			['DEM', 'GBP', 'EUR', 'USD']
		);
	});

	it('offers the browse dialog', async () => {
		const onbrowse = vi.fn();
		render(CurrencyPicker, {
			id: 'r',
			label: 'Target currency',
			value: 'USD',
			index,
			onchange: vi.fn(),
			onbrowse
		});
		await open(screen.getByRole('button', { name: /Target currency/ }));
		await fireEvent.click(screen.getByRole('button', { name: /Browse all currencies/ }));
		expect(onbrowse).toHaveBeenCalled();
		expect(screen.queryByRole('combobox')).toBeNull();
	});

	it('respects the filter', async () => {
		const { trigger } = setup((x) => x.validTo === undefined);
		await open(trigger);
		await fireEvent.input(screen.getByRole('combobox'), { target: { value: 'mark' } });
		expect(screen.queryAllByRole('option')).toHaveLength(0);
		expect(screen.getByText(/No currencies match/)).toBeInTheDocument();
	});
});
