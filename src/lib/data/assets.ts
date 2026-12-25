/**
 * The digital assets on offer (R-148): what the pickers need to list them. Their prices are in a
 * pack loaded only when one is chosen (static/data/packs/digital-assets.json, loader.ts), so none
 * of its licensed data is here. The scope is the user's decision (docs/spec.md §2, D8).
 */
import type { AssetPack } from '#lib/domain/assets.js';
import type { Currency, CurrencySummary, Source, Summary, Year } from '#lib/domain/types.js';

const asset = (
	id: string,
	name: string,
	aliases: string[],
	minorUnits: number,
	key: string,
	sourceName: string,
	pricesFrom: string,
	/** How it is written, where it has a sign: with the document that writes it so. */
	sign?: Pick<Currency, 'symbol' | 'symbolCite' | 'symbolNote' | 'drawn' | 'notation'>
): Currency => ({
	id,
	name,
	aliases: [...aliases, 'crypto', 'cryptocurrency', 'digital asset'],
	// Decimals shown from one up; smaller amounts show their first four figures (number.ts).
	minorUnits,
	// No country's money.
	issuers: [],
	region: 'international',
	validFrom: Number(pricesFrom.slice(0, 4)),
	validFromIsDataStart: true,
	kind: 'digital',
	asset: { key, sourceName, pricesFrom },
	...(sign ? { ...sign, symbolSource: 'document' } : {})
});

/** Prices are the asset's as a whole: a wrapped or bridged token is not one of these. */
export const DIGITAL_ASSETS: readonly Currency[] = [
	// None has a home country, so the sign's side follows the reader's locale.
	asset('BTC', 'Bitcoin', [], 4, 'btc', 'Bitcoin', '2010-07-18', {
		// U+20BF, not the baht's ฿.
		symbol: '₿',
		symbolCite: {
			citation:
				'K. Shirriff, “Proposal for addition of bitcoin sign”, Unicode document L2/15-229 (2015), pp. 1–6',
			url: 'https://www.unicode.org/L2/L2015/15229-bitcoin-sign.pdf'
		}
	}),
	asset('ETH', 'Ether', ['Ethereum', 'Ξ'], 4, 'eth', 'Ethereum', '2015-08-08', {
		symbol: '⟠',
		drawn:
			'the Ethereum symbol, a kite over a chevron, after the proposal of 2024 to add it to Unicode (the text is ⟠, U+27E0)',
		symbolCite: {
			citation:
				'J. Rudolf and J. Drake, “Proposal to add the Ethereum symbol to Unicode”, Unicode document L2/24-023 (2024), pp. 1–16',
			url: 'https://www.unicode.org/L2/L2024/24023-ethereum-proposals.pdf'
		},
		symbolNote:
			'Unicode has no character for it, so the text holds ⟠, which the proposal counts as the character most used in its place (p. 15). Ξ is also used.'
	}),
	asset('DOGE', 'Dogecoin', [], 2, 'doge', 'Dogecoin', '2014-01-23', {
		symbol: 'Ð',
		symbolCite: {
			citation: 'Dogecoin Core, README: “DOGE, Ð”',
			url: 'https://github.com/dogecoin/dogecoin/blob/master/README.md'
		},
		notation: { space: false }
	}),
	asset('LTC', 'Litecoin', [], 4, 'ltc', 'Litecoin', '2013-04-01', {
		symbol: 'Ł',
		symbolCite: {
			citation:
				'K. Shirriff, “Proposal for addition of bitcoin sign”, Unicode document L2/15-229 (2015), p. 11: “Litecoin uses Ł”',
			url: 'https://www.unicode.org/L2/L2015/15229-bitcoin-sign.pdf'
		},
		notation: { space: false }
	}),
	asset('XRP', 'XRP', ['XRP Ledger'], 2, 'xrp', 'XRP', '2014-08-15'),
	asset('SOL', 'Solana', [], 4, 'sol', 'Solana', '2020-04-10', {
		symbol: '◎',
		symbolCite: {
			citation: 'Solana’s source code, native_token.rs, which writes amounts of SOL as “◎{}.{:09}”',
			url: 'https://github.com/solana-labs/solana/blob/master/sdk/program/src/native_token.rs'
		}
	}),
	asset('USDC', 'USD Coin', ['stablecoin'], 2, 'usdc', 'USDC (USD Coin)', '2018-09-28'),
	asset('USDT', 'Tether', ['stablecoin'], 2, 'usdt', 'Tether', '2014-10-06', {
		symbol: '₮',
		symbolCite: { citation: 'Tether, home page: “1 USD₮ = 1 USD”', url: 'https://tether.to/en/' },
		symbolNote: 'Unicode has it as the sign of the Mongolian tögrög.'
	})
];

export const ASSET_LICENCE: AssetPack['licence'] = {
	name: 'CC BY-NC 4.0',
	url: 'https://creativecommons.org/licenses/by-nc/4.0/',
	terms:
		'Creative Commons Attribution-NonCommercial 4.0 International. Credit Coin Metrics. Non-commercial use only. ChronoFX selects the closes and works out averages and cross rates.'
};

/** The source of every price in the pack. */
export const ASSET_SOURCE: Source = {
	id: 'coin-metrics',
	name: 'Coin Metrics, Community Data (PriceUSD)',
	url: 'https://github.com/coinmetrics/data',
	license: ASSET_LICENCE.name,
	ref: {
		type: 'dataset',
		author: 'Coin Metrics',
		date: '2026',
		title: 'Community network data',
		detail: 'PriceUSD, daily; CC BY-NC 4.0',
		url: 'https://github.com/coinmetrics/data'
	}
};

/** `summary` with the assets' years, for the browse cards and the reliability filter. */
export function withAssets(summary: Summary, now: Year): Summary {
	const own = DIGITAL_ASSETS.map((c): [string, CurrencySummary] => {
		const first = c.validFrom!;
		// A year's average needs all its days, and none of these begins on 1 January.
		const full = first + 1;
		return [c.id, { prices: [[first, now, 'B']], fx: full < now ? [[full, now - 1, 'C']] : [] }];
	});
	return { ...summary, currencies: { ...summary.currencies, ...Object.fromEntries(own) } };
}
