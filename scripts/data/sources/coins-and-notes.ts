/**
 * Today's coins and banknotes read from the issuer's own pages, or the next best source, where the
 * currency's Wikipedia infobox has none or is out of date (R-127). Each list replaces the infobox's
 * (scripts/data/denominations.ts). Commemorative pieces are in COMMEMORATIVES. A group is `common`, `rare`
 * or `past` only where the source says so, and otherwise `current`.
 */
import type { CurrencyId, DenominationGroup } from '../../../src/lib/domain/types.js';
import { doc, read, wiki, type Citation } from '../cite.js';

export interface CuratedList {
	groups: DenominationGroup[];
	cites: Citation[];
	/** The day the source was read. */
	read: string;
}

const READ = '2026-12-19';
const list = (groups: DenominationGroup[], ...cites: Citation[]): CuratedList => ({
	groups,
	cites,
	read: READ
});
/** In use, the source not saying how commonly. */
const inUse = (...items: string[]): DenominationGroup => ({ use: 'current', items });

export interface CommemorativeList {
	items: string[];
	/** The group's heading, in place of "Commemorative". */
	note?: string;
	cites: Citation[];
	read: string;
}
const commemorative = (items: string[], cites: Citation[], note?: string): CommemorativeList => ({
	items,
	cites,
	read: READ,
	...(note ? { note } : {})
});

/**
 * Commemorative pieces the infobox doesn't mark as such, or a list above it lacks. Shown under a
 * heading of their own, before those it does mark ("$70 (commemorative)").
 */
export const COMMEMORATIVES: Partial<
	Record<CurrencyId, Partial<Record<'banknotes' | 'coins', CommemorativeList>>>
> = {
	FJD: {
		banknotes: commemorative(
			['88c', '100c', '$7', '$2000'],
			[
				wiki('Fijian dollar', [
					'2,000 Dollars – Millennium',
					'2017 7 Dollars – Victory of the Fijian rugby sevens team',
					'2022 88 Cents - Chinese God of Wealth',
					'2023 100 Cents - Lunar New Year and the Year of the Dragon'
				])
			]
		)
	},
	KHR: {
		banknotes: commemorative(
			['15,000៛', '30,000៛', '200,000៛'],
			[
				wiki(
					'Cambodian riel',
					'Commemorative issue; 2012-2024: 1,000 riels, 2,000 riels, 15,000 riels, 30,000 riels, 200,000 riels'
				)
			]
		)
	},
	KRW: {
		banknotes: commemorative(
			['₩2,000'],
			[
				doc(
					'bok-commemorative',
					'The Olympic Winter Games PyeongChang 2018 Commemorative Banknote(2,000-won note)'
				)
			]
		)
	},
	// Made to be spent, so the bank's pages count them both among commemoratives and in circulation.
	LKR: {
		banknotes: commemorative(
			['2000 rupees'],
			[
				doc('lakdiva-2000r', [
					'50 Million Notes or 100 Billion Rupees',
					'These notes will come into circulation only gradually as replacement to damaged notes'
				])
			],
			'Commemorative, but issued for circulation'
		),
		coins: commemorative(
			['20 rupees'],
			[
				doc('sundaytimes-lk-rs20', [
					'issued into circulation a new Rs.20 commemorative coin to mark the 70th Anniversary of the CB',
					'Five million coins have been minted'
				])
			],
			'Commemorative, but issued for circulation'
		)
	},
	MYR: {
		banknotes: commemorative(
			['RM60', 'RM600'],
			[
				wiki(
					'Malaysian ringgit',
					'The banknotes were in the denominations of 60 ringgit and 600 ringgit.'
				)
			]
		)
	},
	NAD: {
		banknotes: commemorative(
			['N$30', 'N$60'],
			[
				doc(
					'bon-n30',
					'The once-off print commemorative banknote is the first of its kind to be issued by the Bank of Namibia'
				),
				wiki('Namibian dollar', 'N$60 (commemorative)')
			]
		)
	},
	XCD: {
		banknotes: commemorative(
			['EC$2'],
			[
				wiki(
					'Eastern Caribbean dollar',
					'In 2023, a 2 dollar commemorative note was issued to celebrate the 40th anniversary of Eastern Caribbean Central Bank'
				)
			]
		)
	}
};

export const COINS_AND_NOTES: Partial<
	Record<CurrencyId, Partial<Record<'banknotes' | 'coins', CuratedList>>>
> = {
	// The infobox has the 2½ florin still in use.
	AWG: {
		coins: list(
			[inUse('5¢', '10¢', '25¢', '50¢', 'Afl. 1', 'Afl. 5'), { use: 'past', items: ['Afl. 2½'] }],
			wiki('Aruban florin', [
				'In 1986, coins were introduced in denominations of 5, 10, 25 and 50 cents and 1 and 2',
				'florin coin was removed from circulation'
			])
		)
	},
	// The infobox lists none. No page says any is rare, the 1000-franc note included.
	CHF: {
		banknotes: list(
			[inUse('10 francs', '20 francs', '50 francs', '100 francs', '200 francs', '1000 francs')],
			doc('snb-notes', [
				'The current banknote series',
				'The 10-franc note',
				'The 20-franc note',
				'The 50-franc note',
				'The 100-franc note',
				'The 200-franc note',
				'The 1000-franc note'
			])
		),
		coins: list(
			[
				{
					use: 'common',
					items: [
						'5 centimes',
						'10 centimes',
						'20 centimes',
						'50 centimes',
						'1 franc',
						'2 francs',
						'5 francs'
					]
				},
				{ use: 'past', items: ['1 centime', '2 centimes'] }
			],
			doc(
				'swissmint-circulation',
				'Images of Swiss coins in common circulation 5 centimes 10 centimes 20 centimes 50 centimes 1 franc 2 francs 5 francs'
			),
			doc('snb-coins', [
				'The 2-centime coins minted between 1948 and 1974 were withdrawn from circulation on 1 January 1978.',
				'The 1-centime coins were withdrawn from circulation on 1 January 2007.'
			])
		)
	},
	// The infobox adds notes of 1 centime to 20 francs, of 1997–98. No coins were issued.
	CDF: {
		banknotes: list(
			[
				inUse(
					'50 francs',
					'100 francs',
					'200 francs',
					'500 francs',
					'1,000 francs',
					'5,000 francs',
					'10,000 francs',
					'20,000 francs'
				)
			],
			doc('bcc-billets', '50 FC100 FC200 FC500 FC1.000 FC5.000 FC10.000 FC20.000 FC'),
			wiki('Congolese franc', 'The smallest note in use is 50 francs.')
		)
	},
	// The infobox adds 10, 25 and 50 centavos, which were the convertible peso's.
	CUP: {
		coins: list(
			[
				{ use: 'common', items: ['5¢', '20¢', '$1', '$3', '$5'] },
				{ use: 'rare', items: ['1¢', '2¢'] }
			],
			wiki(
				'Cuban peso',
				'Coins currently in common circulation are 5 and 20 centavos and 1, 3 and 5 pesos; 1 and 2 centavo coins are rarely seen (due to their tiny value) but are still valid.'
			)
		)
	},
	// "Only 25 and 50 bututs and 1 dalasi coins": no list of coins was found at the central bank.
	GMD: {
		coins: list(
			[
				inUse('25 bututs', '50 bututs', '1 dalasi'),
				{
					use: 'past',
					note: 'Disappeared from circulation',
					items: ['1 butut', '5 bututs', '10 bututs']
				}
			],
			wiki(
				'Gambian dalasi',
				'Only 25 and 50 bututs and 1 dalasi coins are currently in circulation, they are of the 1998 issue which also included 1, 5 and 10 bututs coins but have since disappeared due to their low value.'
			)
		)
	},
	// The common notes are the infobox's. It still has the 25 and 50 francs of 1985 as rare.
	GNF: {
		banknotes: {
			...list(
				[
					{
						use: 'common',
						items: [
							'100 francs',
							'500 francs',
							'1,000 francs',
							'2,000 francs',
							'5,000 francs',
							'10,000 francs',
							'20,000 francs'
						]
					},
					{ use: 'past', note: 'Withdrawn in 2025', items: ['25 francs', '50 francs'] }
				],
				wiki(
					'Guinean franc',
					'the Central Bank of the Republic of Guinea issued a 20,000 franc banknote'
				),
				doc('mediaguinee-bcrg-2024', [
					'démonétiser les billets de GNF 50 et GNF 25 de la série 1985',
					'La date limite de cette opération est fixée au 30 juin 2025. Passé ce délai, ces billets ne seront plus acceptés comme moyens de paiement'
				])
			),
			read: '2026-12-25'
		}
	},
	ISK: {
		banknotes: list(
			[inUse('500 krónur', '1,000 krónur', '2,000 krónur', '5,000 krónur', '10,000 krónur')],
			doc('cbi-notes', '10,000 kr. 5,000 kr. 2,000 kr. 1,000 kr. 500 kr.')
		),
		coins: list(
			[inUse('1 króna', '5 krónur', '10 krónur', '50 krónur', '100 krónur')],
			doc('cbi-coins', [
				'The following legal tender is valid in Iceland: coin to the value of 100, 50, 10, 5 and 1 kr.',
				'In 1996 a 10 krónur coin was put into circulation'
			])
		)
	},
	// The infobox lacks the 1 dinar and 2½ piastres. Its page heads the list "coins in circulation".
	JOD: {
		coins: list(
			[
				inUse(
					'1 piastre/qirsh',
					'2½ piastres/qirsh',
					'5 piastres/qirsh',
					'10 piastres/qirsh',
					'¼ dinar',
					'½ dinar',
					'1 dinar'
				)
			],
			doc('cbj-coins', [
				'المواصفات الفنية للمسكوكات المتداولة',
				'دينار دائري الشكل "نحاسي"',
				'نصف دينار ثنائي المعدن',
				'ربع دينار سباعي الشكل "نحاسي"',
				'عشرة قروش',
				'خمسة قروش',
				'قرشان ونصف',
				'قرش "فولاذ مطلي نحاس"'
			])
		)
	},
	// The infobox lacks the 50 cents and 40/=, which the bank counts among its coins. Currency History was read in the
	// user's browser: the site has a bot check.
	KES: {
		coins: {
			...list(
				[
					inUse('1/=', '5/=', '10/=', '20/=', '40/='),
					{ use: 'rare', note: 'Legal tender, but often refused', items: ['50 cents'] },
					{
						use: 'past',
						note: 'Withdrawn in 2010',
						items: ['5 cents', '10 cents', '25 cents', '2/=']
					}
				],
				doc('cbk-currency-services', [
					'that of coins range from 50 cents, 1, 5, 10, 20 and 40 shillings',
					'coins of a denomination of fifty cents shall be legal tender only for payments up to twenty shillings'
				]),
				read(
					'Central Bank of Kenya, “Currency History”',
					'https://www.centralbank.go.ke/currency-history/',
					'The 5 shilling banknote and the 2 shilling, 25 cent, 10 cent and 5 cent coins were withdrawn in 2010'
				),
				doc('enwiki-kenyan-shilling', [
					'have increasingly rejected the 50 cents and 1 shilling coins, despite assurances from the Central Bank of Kenya regarding their continued validity'
				])
			),
			read: '2026-12-24'
		}
	},
	// The infobox adds the 2,000 won of the 2018 Winter Olympics.
	KRW: {
		banknotes: list(
			[inUse('₩1,000', '₩5,000', '₩10,000', '₩50,000')],
			doc('bok-notes', [
				'50,000-won note',
				'Sixth Series of 10,000-won note',
				'Fifth Series of 5,000-won note',
				'Third series of 1,000-won note'
			]),
			doc(
				'bok-commemorative',
				'The Olympic Winter Games PyeongChang 2018 Commemorative Banknote(2,000-won note)'
			)
		)
	},
	// The infobox adds N$30 and N$60 notes, both commemorative, and coins of 20c and N$10 the bank's list lacks.
	NAD: {
		banknotes: list(
			[inUse('N$10', 'N$20', 'N$50', 'N$100', 'N$200')],
			doc(
				'bon-notes',
				'There are six denominations (values) of Bank of Namibia notes in circulation: N$10, N$20, N$30, N$50, N$100 and N$200.'
			),
			doc(
				'bon-n30',
				'The once-off print commemorative banknote is the first of its kind to be issued by the Bank of Namibia'
			)
		),
		coins: list(
			[
				inUse('10c', '50c', 'N$1', 'N$5'),
				{ use: 'past', note: 'No longer minted, but still legal tender', items: ['5c'] }
			],
			doc('bon-coins', [
				'The denominations of the coins are 5c, 10c, 50c N$1-00 and N$5.',
				'From January 2019, the Bank of Namibia discontinued the production of the 5-cent coin; however, they still remain legal tender in Namibia.'
			])
		)
	},
	// The bank contradicts itself on 1 and 10 kobo: its legal tender page has them among five coins.
	NGN: {
		coins: list(
			[
				inUse('50 kobo', '₦1', '₦2'),
				{
					use: 'past',
					note: 'Withdrawn in 2007, though the central bank’s list of legal tender still has them',
					items: ['1 kobo', '10 kobo']
				}
			],
			doc(
				'cbn-legal-tender',
				'The currency structure comprises of five coin denominations (1k, 10k, 50k, ₦1, and ₦2)'
			),
			doc('cbn-1991-issue', [
				'Ten Kobo Material: Nickel Withdrawn: 2007',
				'One Kobo Material: Copper Withdrawn: 2007'
			])
		)
	},
	// The infobox still has the 2 kina coin. The bank's own site refuses scripts.
	PGK: {
		coins: {
			...list(
				[
					inUse('5t', '10t', '20t', '50t', 'K1'),
					{
						use: 'past',
						note: '1t and 2t withdrawn in 2007, K2 in 2013',
						items: ['1t', '2t', 'K2']
					}
				],
				doc('thenational-png-2012', [
					'These bank paper notes and the K2 coin will cease as legal tender in PNG as of June 30 next year',
					'coins that include 5 toea, 10 toea, 20 toea, 50 toea and K1 remain as legal tender'
				]),
				doc('rnz-png-toea-2007', 'the withdrawal of one and two toeas as legal tender last week')
			),
			read: '2026-12-25'
		}
	},
	SCR: {
		banknotes: list(
			[inUse('R25', 'R50', 'R100', 'R500'), { use: 'past', items: ['R10'] }],
			doc(
				'cbs-notes-coins',
				'the Seychelles currency constitutes of four note denominations (SCR500, SCR100, SCR50 and SCR25) and seven coin denominations (SCR10, SCR5, SCR1, 25 cents, 10 cents, 5 cents and 1 cent)'
			),
			doc(
				'nation-sc-old-notes',
				'The 10, 25 and 50 rupee notes in the photographs will cease to be legal tender as from February 15, 2018'
			)
		)
	},
	// The LS 2,000 is in the infobox only. No list of the notes left was found at the central bank.
	SDG: {
		banknotes: list(
			[
				inUse('LS 100', 'LS 200', 'LS 500', 'LS 1,000', 'LS 2,000'),
				{
					use: 'past',
					note: 'Withdrawn on 30 July 2026',
					items: ['LS 1', 'LS 2', 'LS 5', 'LS 10', 'LS 20', 'LS 50']
				}
			],
			doc('mri-sudan-notes', [
				'it has withdrawn small currency banknotes from circulation as of 30 July 2026',
				'The demonetized notes are those of 1; 2; 5; 10; 20 and 50 pounds.'
			]),
			wiki('Sudanese pound', [
				'Sudanese pound banknotes of LS 100, LS 200 and LS 500 would be released that month',
				'a LS 1,000 banknote dated June 2019 was issued on 7 June 2022'
			])
		)
	},
	// The article's text has no 5,000 or 10,000, which the infobox lists; nothing was issued after 1990.
	SOS: {
		banknotes: list(
			[
				inUse(
					'5 shillings',
					'10 shillings',
					'20 shillings',
					'50 shillings',
					'100 shillings',
					'500 shillings',
					'1000 shillings'
				)
			],
			wiki('Somali shilling', [
				'These were followed in 1978 by notes of the same denominations issued by the Bankiga Dhexe Ee Soomaaliya (Central Bank of Somalia). 50 shilin/shillings notes were introduced in 1983, followed by 500 shilin/shillings in 1989 and 1000 shilin/shillings in 1990.',
				'Consumers also refused to accept bills larger than the 1991 denominations'
			])
		)
	},
	// The infobox adds a 1-pound coin and a 20-pound note the bank's page lacks.
	SSP: {
		banknotes: list(
			[inUse('SSP 1', 'SSP 5', 'SSP 10', 'SSP 25', 'SSP 50', 'SSP 100', 'SSP 500', 'SSP 1,000')],
			doc('ss-boss-notes', [
				'The 1 South Sudan Pound (SSP) banknote',
				'The 5 South Sudan Pound (SSP) banknote',
				'The 10 South Sudan Pound (SSP) banknote',
				'The 25 South Sudan Pound (SSP) banknote',
				'The 50 South Sudan Pounds banknote',
				'The 100 South Sudan Pound (SSP) banknote',
				'The 500 South Sudan Pound (SSP) banknote',
				'The 1,000 South Sudan Pound (SSP) banknote'
			])
		),
		coins: list(
			[inUse('10 piasters', '20 piasters', '50 piasters', 'SSP 2')],
			doc('ss-boss-notes', [
				'10 Piasters',
				'20 Piasters',
				'50 Piasters',
				'2 South Sudan Pounds (SSP) Bimetallic coin featuring the African shield'
			])
		)
	},
	// The infobox lacks the 5 cents.
	SZL: {
		coins: list(
			[inUse('5c', '10c', '20c', '50c', 'E1', 'E2', 'E5')],
			doc('cbe-currency', 'seven (7) denominations of coins (5c, 10c, 20c, 50c, E1, E2 and E5)')
		)
	},
	// The infobox adds a dollar coin the bank's page lacks.
	TTD: {
		coins: list(
			[inUse('5¢', '10¢', '25¢', '50¢')],
			doc('cbtt-coins', [
				'5 cents: Bird of Paradise',
				'10 cents: Flaming Hibiscus',
				'25 cents: Chaconia flower',
				'50 cents: Set of steelpans'
			])
		)
	},
	// The infobox adds the EC$2 of 2023.
	XCD: {
		banknotes: list(
			[inUse('EC$5', 'EC$10', 'EC$20', 'EC$50', 'EC$100')],
			wiki(
				'Eastern Caribbean dollar',
				'In 2023, a 2 dollar commemorative note was issued to celebrate the 40th anniversary of Eastern Caribbean Central Bank'
			)
		)
	}
};

type Lists = Partial<
	Record<CurrencyId, Partial<Record<'banknotes' | 'coins', { cites: Citation[] }>>>
>;
const citesOf = (name: string, all: Lists) =>
	Object.entries(all).flatMap(([id, lists]) =>
		Object.entries(lists!).flatMap(([of, list]) =>
			list!.cites.map((cite) => ({ label: `${name}.${id} ${of}`, cite }))
		)
	);

/** For the citation check. */
export const COINS_AND_NOTES_CITES = [
	...citesOf('COINS_AND_NOTES', COINS_AND_NOTES),
	...citesOf('COMMEMORATIVES', COMMEMORATIVES)
];
