/** Digital assets in the converter (R-148): listing, loading, links, dates and methods. */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ASSET_SIGNS } from '#lib/data/asset-signs.js';
import { DIGITAL_ASSETS, withAssets } from '#lib/data/assets.js';
import { currencySymbol, moneyOf, shortSymbol } from '#lib/format/currency.js';
import { formatMoney } from '#lib/format/number.js';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { AssetPack } from '#lib/domain/assets.js';
import type { Catalog, History, Monthly } from '#lib/domain/types.js';
import { snapshot } from '#lib/test/fixtures.js';
import { ConverterState } from './converter.svelte.js';
import { AppSession, ASSETS_ERROR } from './session.svelte.js';

const read = <T>(p: string) => JSON.parse(readFileSync(resolve('static/data', p), 'utf8')) as T;
const catalog = read<Catalog>('core/catalog.json').currencies;
const index = new CurrencyIndex([...catalog, ...DIGITAL_ASSETS]);
const history = read<History>('core/history.json');
const monthly = read<Monthly>('core/monthly.json');
const assets = read<AssetPack>('packs/digital-assets.json');
const flush = () => new Promise((r) => setTimeout(r, 0));

const make = (link: string) => {
	const s = new ConverterState(index, snapshot, 'en-US');
	s.applyLink(new URLSearchParams(link));
	s.history = history;
	s.monthly = monthly;
	s.assets = assets;
	return s;
};

describe('digital assets in the converter', () => {
	it('are found by code and name, under codes no currency has', () => {
		for (const c of DIGITAL_ASSETS) {
			expect(catalog.some((x) => x.id === c.id)).toBe(false);
			expect(index.search(c.id)[0]?.id).toBe(c.id);
			expect(index.search(c.name)[0]?.id).toBe(c.id);
			expect(c.economy).toBeUndefined();
		}
		expect(index.search('usd')[0]?.id).toBe('USD');
		expect(index.search('stavraton')[0]?.id).toBe('X-XBT');
	});

	it('write Bitcoin with its own sign, on the badge and beside amounts', () => {
		const btc = index.get('BTC')!;
		expect(btc.symbol).toBe('\u20bf');
		expect(ASSET_SIGNS.BTC?.symbolCite?.url).toMatch(/^https:\/\/www\.unicode\.org\//);
		expect(shortSymbol(btc.symbol)).toBe('₿');
		const money = { symbol: currencySymbol(btc, 2015), minorUnits: btc.minorUnits };
		expect(formatMoney(1.5, money, 'en-US')).toBe('₿1.5000');
		expect(formatMoney(1.5, money, 'de-DE')).toBe('1,5000\u00a0₿');
		expect(index.search('₿')[0]?.id).toBe('BTC');
	});

	it('write the others that have a sign with it, and XRP and USDC with their codes', () => {
		const written = DIGITAL_ASSETS.map((c) => [
			c.id,
			formatMoney(5, { ...moneyOf(c), minorUnits: 0 }, 'en-US')
		]);
		expect(Object.fromEntries(written)).toEqual({
			BTC: '₿5',
			ETH: '⟠5',
			DOGE: 'Ð5',
			LTC: 'Ł5',
			XRP: '5',
			SOL: '◎5',
			USDC: '5',
			USDT: '₮5'
		});
		for (const c of DIGITAL_ASSETS) expect(!!ASSET_SIGNS[c.id]?.symbolCite, c.id).toBe(!!c.symbol);
		expect(index.get('ETH')?.drawn).toContain('Ethereum symbol');
		for (const [q, id] of ['⟠ ETH', 'Ξ ETH', 'Ð DOGE', 'Ł LTC', '◎ SOL'].map((x) => x.split(' ')))
			expect(index.search(q!)[0]?.id, q).toBe(id);
		expect(index.search('₮').map((c) => c.id)).toEqual(expect.arrayContaining(['MNT', 'USDT']));
		expect(index.search('l')[0]?.id).not.toBe('LTC');
	});

	it('leave links to the Somali lira’s own code alone', () => {
		expect(make('from=X-SOL&to=USD').from).toBe('X-SOL');
		expect(make('from=SOL&to=USD').from).toBe('SOL');
	});

	it('keep their dates and small amounts through a link', () => {
		const link =
			'from=DOGE&fromYear=2025-06-01&to=BTC&toYear=2025-06-01&amount=0.00000123&method=cti';
		const s = make(link);
		expect(s.pin('from')).toEqual({ year: 2025, month: 6, day: 1 });
		expect(s.parsed).toBe(0.00000123);
		expect(new URLSearchParams(s.toSearchParams()).toString()).toBe(
			new URLSearchParams(link).toString()
		);
		const again = make(s.toSearchParams().toString());
		expect(again.result).toEqual(s.result);
	});

	it('offer the months and days that have prices, on both sides', () => {
		const s = make('from=BTC&fromYear=2010&to=USD&toYear=2010');
		expect(s.past!.monthsOn('from')).toEqual([7, 8, 9, 10, 11, 12]);
		expect(s.past!.monthsOn('to')).toEqual([7, 8, 9, 10, 11, 12]);
		s.setMonth('from', 7);
		expect(s.past!.daysOn('from')[0]).toBe(18);
		expect(s.past!.episode('from')).toBeUndefined();
		expect(s.past!.needsMonthly).toBe(false);
		// The dollar's own years are as they were without an asset.
		s.setCurrency('from', 'EUR');
		expect(s.past!.monthsOn('to')).toEqual([]);
	});

	it('leave the other side’s high inflation flagged as before', () => {
		const s = make('from=ARS&fromYear=1989&to=BTC');
		expect(s.past!.episode('from')).toMatchObject({ economy: 'AR' });
		expect(s.past!.monthsOn('from')).toHaveLength(12);
		expect(s.past!.needsMonthly).toBe(true);
	});

	it('don’t swap one question for the other when a price is missing', () => {
		const s = make('from=BTC&fromYear=2015&to=USD&toYear=2009');
		expect(s.effectiveMethod).toBe('itc');
		expect(s.result).toMatchObject({ ok: false, reason: 'no-asset-price' });
		const old = make('from=BTC&fromYear=2015&to=USD&method=wheat');
		expect(old.result).toMatchObject({ ok: false, reason: 'asset-method' });
	});

	it('compare keeping with selling', () => {
		const s = make('from=BTC&fromYear=2015&to=USD');
		expect(s.result.ok && s.result.steps[0]).toMatchObject({ operation: 'hold' });
		expect(s.alternative?.ok && s.alternative.steps.map((x) => x.operation)).toEqual([
			'fx',
			'inflate'
		]);
	});

	it('are rated on the cards, beside the summary’s own', () => {
		const s = withAssets({ version: 'v', generatedAt: '', currencies: {} }, 2026);
		expect(s.currencies.BTC).toEqual({ prices: [[2010, 2026, 'B']], fx: [[2011, 2025, 'C']] });
	});
});

describe('the pack', () => {
	const session = (loadAssets: () => Promise<AssetPack>) =>
		new AppSession(index, snapshot, { hasTemporal: () => false, loadAssets });

	it('loads only once an asset is chosen', async () => {
		const load = vi.fn(() => Promise.resolve(assets));
		const s = session(load);
		await s.start(new URLSearchParams('from=USD&to=EUR'), 'en-US');
		s.syncAssets();
		expect(load).not.toHaveBeenCalled();
		s.conv.setCurrency('from', 'BTC');
		expect(s.conv.result).toMatchObject({ reason: 'history-loading' });
		s.syncAssets();
		s.syncAssets();
		await flush();
		expect(load).toHaveBeenCalledTimes(1);
		expect(s.conv.result.ok).toBe(true);
	});

	it('says when it can’t be loaded, and tries again when asked', async () => {
		const load = vi
			.fn<() => Promise<AssetPack>>()
			.mockRejectedValueOnce(new Error('offline'))
			.mockResolvedValue(assets);
		const s = session(load);
		await s.start(new URLSearchParams('from=BTC&to=USD'), 'en-US');
		s.syncAssets();
		await flush();
		expect(s.blockingError).toBe(ASSETS_ERROR);
		s.retryHistory();
		await flush();
		expect(s.conv.result.ok).toBe(true);
	});
});
