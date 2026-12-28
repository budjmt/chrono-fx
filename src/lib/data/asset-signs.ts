/**
 * The documents behind the digital assets' signs (assets.ts). Loaded with the pictures, as the other
 * currencies' are (loader.ts): only the dialogs show them (docs/spec.md N1).
 */
import type { SignSources } from '#lib/domain/types.js';

export const ASSET_SIGNS: Record<string, SignSources> = {
	BTC: {
		symbolCite: {
			citation:
				'K. Shirriff, “Proposal for addition of bitcoin sign”, Unicode document L2/15-229 (2015), pp. 1–6',
			url: 'https://www.unicode.org/L2/L2015/15229-bitcoin-sign.pdf'
		}
	},
	ETH: {
		symbolCite: {
			citation:
				'J. Rudolf and J. Drake, “Proposal to add the Ethereum symbol to Unicode”, Unicode document L2/24-023 (2024), pp. 1–16',
			url: 'https://www.unicode.org/L2/L2024/24023-ethereum-proposals.pdf'
		},
		symbolNote:
			'Unicode has no character for it, so the text holds ⟠, which the proposal counts as the character most used in its place (p. 15). Ξ is also used.'
	},
	DOGE: {
		symbolCite: {
			citation: 'Dogecoin Core, README: “DOGE, Ð”',
			url: 'https://github.com/dogecoin/dogecoin/blob/master/README.md'
		}
	},
	LTC: {
		symbolCite: {
			citation:
				'K. Shirriff, “Proposal for addition of bitcoin sign”, Unicode document L2/15-229 (2015), p. 11: “Litecoin uses Ł”',
			url: 'https://www.unicode.org/L2/L2015/15229-bitcoin-sign.pdf'
		}
	},
	SOL: {
		symbolCite: {
			citation: 'Solana’s source code, native_token.rs, which writes amounts of SOL as “◎{}.{:09}”',
			url: 'https://github.com/solana-labs/solana/blob/master/sdk/program/src/native_token.rs'
		}
	},
	USDT: {
		symbolCite: { citation: 'Tether, home page: “1 USD₮ = 1 USD”', url: 'https://tether.to/en/' },
		symbolNote: 'Unicode has it as the sign of the Mongolian tögrög.'
	}
};
