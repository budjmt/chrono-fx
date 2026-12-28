/**
 * What the digital assets' pages say about each (R-148), beside its article: when it began, who
 * creates new units, whether their number is limited, what backs it and its smallest unit. Kept with
 * the articles in details.json (Details.facts), which loads when a page is opened. No price is here.
 */
import type { CurrencyFact, CurrencyId } from '../../../src/lib/domain/types.js';
import { doc, wiki, type Citation } from '../cite.js';

/**
 * A further section of the article, shown after its lead. Its heading, checked when built. None for
 * ether: the plain text of the article's loses its exponents ("1018 wei" for 10¹⁸).
 */
export const ASSET_SECTIONS: Partial<Record<CurrencyId, string>> = {
	BTC: '2008–2009: Creation',
	DOGE: 'History',
	LTC: '2011–2016',
	XRP: 'Role of Ripple Labs',
	SOL: 'History',
	USDC: 'History',
	USDT: 'Creation'
};

interface Fact {
	label: string;
	text: string;
	cites: Citation[];
}

const TETHER = 'Tether (cryptocurrency)';
const USDC = 'USDC (cryptocurrency)';

export const ASSET_FACTS: Record<string, Fact[]> = {
	BTC: [
		{
			label: 'Began',
			text: '3 January 2009, when its first block of transactions was made',
			cites: [wiki('Bitcoin', 'On 3 January 2009, the bitcoin network was created')]
		},
		{
			label: 'Issued by',
			text: 'No one. New bitcoins go to the miners, whose computers add each block of transactions. The number created a year is halved over time.',
			cites: [
				doc(
					'bitcoin-faq',
					'The number of new bitcoins created each year is automatically halved over time until bitcoin issuance halts completely with a total of 21 million bitcoins in existence'
				)
			]
		},
		{
			label: 'Limit',
			text: '21 million bitcoins',
			cites: [doc('bitcoin-faq', 'only 21 million bitcoins will ever be created')]
		},
		{
			label: 'Divided into',
			text: '100,000,000 satoshis',
			cites: [doc('bitcoin-faq', 'there are 100,000,000 satoshis in 1 bitcoin')]
		}
	],
	ETH: [
		{
			label: 'Began',
			text: '30 July 2015, when the Ethereum network opened',
			cites: [wiki('Ethereum', 'the network went live on 30 July 2015')]
		},
		{
			label: 'Issued by',
			text: 'No one. New ether goes to validators, who lock up ether of their own to take part in adding blocks. Until 15 September 2022 it went to miners.',
			cites: [
				doc('ethereum-eth', 'New ETH is issued to reward network validators'),
				wiki(
					'Ethereum',
					'On 15 September 2022, Ethereum transitioned its consensus mechanism from proof-of-work (PoW) to proof-of-stake (PoS)'
				)
			]
		},
		{
			label: 'Limit',
			text: 'None fixed. Part of every transaction fee is destroyed, so the total can fall as well as rise.',
			cites: [
				doc('ethereum-eth', [
					"Unlike Bitcoin's fixed 21 million cap, ETH has dynamic supply mechanics",
					'A portion of every transaction fee is permanently "burned" (deleted from existence)'
				])
			]
		},
		{
			label: 'Divided into',
			text: '1,000,000,000 gwei, each of 1,000,000,000 wei',
			cites: [
				doc('ethereum-ether', 'Gwei, short for giga-wei'),
				wiki('Ethereum', '(1018 wei = 1 ether)')
			]
		}
	],
	DOGE: [
		{
			label: 'Began',
			text: '6 December 2013',
			cites: [wiki('Dogecoin', 'Dogecoin was officially launched on December 6, 2013')]
		},
		{
			label: 'Issued by',
			text: 'No one. Miners get 10,000 new dogecoins with each block, about one block a minute: some 5 billion a year (derived).',
			cites: [
				doc('dogecoin-faq', [
					'a target time of one minute per block',
					'a permanent reward of 10,000 Dogecoin per block will be issued'
				])
			]
		},
		{
			label: 'Limit',
			text: 'None. A limit of 100 billion was first intended, and passed by mid-2015.',
			cites: [
				wiki('Dogecoin', [
					'Dogecoin started with an intended supply limit of Ð100 billion',
					'By mid-2015, the 100 billionth Dogecoin had been mined'
				])
			]
		},
		{
			label: 'Smallest unit',
			text: '0.00000001 dogecoin',
			cites: [doc('dogecoin-amount', 'static const CAmount COIN = 100000000')]
		}
	],
	LTC: [
		{
			label: 'Began',
			text: '7 October 2011, when its program was released',
			cites: [
				wiki(
					'Litecoin',
					'Lee released Litecoin via an open-source client on GitHub on October 7, 2011'
				)
			]
		},
		{
			label: 'Issued by',
			text: 'No one. New litecoins go to miners, as with Bitcoin, whose program it was made from. A block is meant to take 2½ minutes, a quarter of Bitcoin’s 10.',
			cites: [
				wiki('Litecoin', [
					"Its software was derived from Bitcoin's codebase",
					"The targeted block time is every 2.5 minutes for Litecoin, as opposed to bitcoin's 10 minutes"
				])
			]
		},
		{
			label: 'Limit',
			text: '84 million litecoins',
			cites: [wiki('Litecoin', 'has a maximum supply of 84 million litecoins')]
		},
		{
			label: 'Divided into',
			text: '100,000,000 litoshis',
			cites: [
				doc('litecoin-amount', [
					'The amount of litoshis in one LTC',
					'static constexpr CAmount COIN = 100000000'
				])
			]
		}
	],
	XRP: [
		{
			label: 'Began',
			text: '2012, with the XRP Ledger',
			cites: [wiki('XRP Ledger', 'is a cryptocurrency platform launched in 2012')]
		},
		{
			label: 'Issued by',
			text: 'No one now. All of it was created at the start, and none is mined. Its makers gave 80 of the 100 billion to the company now called Ripple, which has sold some ever since.',
			cites: [
				doc('xrpl-what-is-xrp', [
					'At the time of its creation, there were 100 billion XRP',
					'decided to gift 80 billion XRP to Ripple',
					'the company has regularly sold XRP'
				])
			]
		},
		{
			label: 'Limit',
			text: '100 billion XRP',
			cites: [doc('xrpl-what-is-xrp', 'there were 100 billion XRP')]
		},
		{
			label: 'Divided into',
			text: '1,000,000 drops',
			cites: [doc('xrpl-formats', 'each drop is equal to 0.000001 XRP')]
		}
	],
	SOL: [
		{
			label: 'Began',
			text: '16 March 2020, the date of its first block',
			cites: [
				wiki('Solana (blockchain platform)', 'its first block being created on 16 March 2020')
			]
		},
		{
			label: 'Kind',
			text: 'The money of the Solana network, which its holders help to run by locking theirs up (“proof of stake”)',
			cites: [
				wiki('Solana (blockchain platform)', [
					'uses a proof-of-stake consensus mechanism',
					"The platform's native cryptocurrency is SOL"
				])
			]
		},
		{
			label: 'Divided into',
			text: '1,000,000,000 lamports',
			cites: [doc('solana-native-token', 'There are 10^9 lamports in one SOL')]
		}
	],
	USDC: [
		{
			label: 'Began',
			text: 'September 2018',
			cites: [wiki(USDC, 'it was subsequently launched in September of the same year by Centre')]
		},
		{
			label: 'Issued by',
			text: 'Circle, a company. Until August 2023 it was managed by Centre, which Circle set up with Coinbase.',
			cites: [
				doc(
					'circle-usdc-terms',
					'USDC is a digital token issued by Circle Internet Financial, LLC'
				),
				wiki(USDC, 'In August 2023, Circle and Coinbase dissolved the Centre Consortium')
			]
		},
		{
			label: 'Backed by',
			text: 'Assets in US dollars that Circle says it holds, equal to all the USDC in circulation. Only those with an account at Circle can change it there for dollars. Others sell it at the market’s price, which has been below a dollar.',
			cites: [
				doc('circle-usdc-terms', [
					'USDC is fully backed by an equivalent amount of U.S. Dollar-denominated assets',
					'You may not redeem USDC with Circle unless and until you open a Circle Mint account'
				]),
				wiki(USDC, 'On March 11, 2023, USDC temporarily lost its peg to the US dollar')
			]
		}
	],
	USDT: [
		{
			label: 'Began',
			text: '6 October 2014, as “Realcoin”; renamed Tether that November',
			cites: [
				wiki(TETHER, [
					'The first tokens were issued on 6 October 2014',
					'announced the project was being renamed to "Tether"'
				])
			]
		},
		{
			label: 'Issued by',
			text: 'Tether Limited, a company',
			cites: [wiki(TETHER, 'launched by Tether Limited in 2014')]
		},
		{
			label: 'Backed by',
			text: 'Reserves that Tether says equal all the USDT in circulation: cash and similar assets, and possibly loans, some to its affiliates. Only its verified customers can change it there for dollars. Others sell it at the market’s price, which has been below a dollar.',
			cites: [
				doc('tether-terms', [
					'Each Tether Token in circulation is 100% backed by an amount of assets',
					'may include loan receivables and other assets from Affiliates',
					'you must be a verified customer of Tether'
				])
			]
		}
	]
};

export function factsByAsset(): Record<CurrencyId, CurrencyFact[]> {
	return Object.fromEntries(
		Object.entries(ASSET_FACTS).map(([id, facts]) => [
			id,
			facts.map(({ label, text, cites }) => ({
				label,
				text,
				sources: cites.map((c) => ({ citation: c.citation, url: c.url }))
			}))
		])
	);
}
