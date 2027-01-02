/**
 * Currency events before 1914, research task R-116: payments in coin suspended and resumed, parities
 * set in gold or in another currency, and coins made lighter by law, where no new currency came of it.
 *
 * The kinds are R-100's: `inconvertible` for a suspension; `peg` for a return to convertibility or a
 * parity set by law, as for the returns to gold of 1925–1929; `devaluation` for less metal in the coin
 * or a lower official rate. `standard` is for a metal dropped or added with no new parity set, as when the
 * mints closed to silver; a move from silver to gold that set a parity is a `peg` (the user's rule of
 * 2026-12-18; docs/research/investigations/R-116-early-events). Nearly all come from histories of the
 * time or since, so tier B. Russia and Greece kept the Julian calendar: their events are dated by the
 * year, with the day, where known, in the text as the source prints it.
 */
import { book, bookText, wiki, type BookId, type Citation } from './cite.js';
import type { CurrencyEvent } from '../../src/lib/domain/types.js';

export interface EarlyEvent {
	event: Omit<CurrencyEvent, 'source' | 'citation' | 'url'>;
	cites: [Citation, ...Citation[]];
}

const early = (
	currency: string,
	date: string,
	kind: CurrencyEvent['kind'],
	text: string,
	cites: Citation | [Citation, ...Citation[]],
	at?: { rate: number; against: string }
): EarlyEvent => ({
	event: { currency, date, kind, ...at, text, tier: 'B' },
	cites: Array.isArray(cites) ? cites : [cites]
});
const conant = (page: number, ...quote: string[]) => book('conant-1915', page, quote);
const b = (id: BookId, page: number, ...quote: string[]) => book(id, page, quote);
/** Units per pound sterling, from a rate in pence to the unit. */
const pence = (d: number) => ({ rate: 240 / d, against: 'GBP' });

export const EARLY_EVENTS: EarlyEvent[] = [
	// Britain and Ireland.
	early(
		'GBP',
		'1797-02-27',
		'inconvertible',
		'The Bank of England stopped paying its notes in cash, by an order in council of the day before. The “Restriction” lasted until 1821.',
		b(
			'cannan-1919-intro',
			11,
			'First thing on Sunday morning, February 26',
			'should forbear issuing any cash in payment',
			'Opening as usual on Monday morning'
		)
	),
	early(
		'GBP',
		'1821-05-01',
		'peg',
		'The Bank of England paid its notes in coin again, at the old gold parity.',
		[
			b('cannan-1919-intro', 34, 'full Resumption took place on May i, 1821'),
			conant(114, 'specie payments were resumed in coin at the date fixed by law')
		]
	),
	early(
		'X-IEO',
		'1797',
		'inconvertible',
		'The Bank of Ireland was told to stop paying its notes in coin when the Bank of England did.',
		conant(
			103,
			'The Bank of Ireland was directed to suspend specie payments at the same time as the Bank of England'
		)
	),
	// The United States.
	early(
		'USD',
		'1834-06-28',
		'devaluation',
		'An act cut the gold in the dollar by about 6%. The silver dollar kept its weight.',
		bookText('laughlin-1895', [
			'By the act of June 28, 1834, a new regulation of the weight and value of gold coins was adopted, and about 6 per cent taken from the weight of each dollar'
		])
	),
	early(
		'USD',
		'1861',
		'inconvertible',
		'The banks stopped paying in coin at the end of December, and the government followed. The “greenbacks”, notes not payable in coin, came in February 1862.',
		[
			conant(
				400,
				'the banks voted to suspend specie payments on',
				'The government necessarily followed'
			),
			bookText('laughlin-1895', [
				'The act of February 25, 1862, issued',
				'of United States legal-tender notes to the amount of $150,000,000'
			])
		]
	),
	early(
		'USD',
		'1879-01-01',
		'peg',
		'The Treasury paid its notes in coin again: the greenback back at par with the gold dollar.',
		[
			bookText('laughlin-1895', ['resumption of specie payments, January 1, 1879']),
			b('muhleman-1895', 28, 'A Resumption of Specie Payments')
		]
	),
	// France, Belgium and Italy.
	early(
		'X-FRR',
		'1848',
		'inconvertible',
		'After the February revolution the Bank of France’s notes were made legal tender and no longer paid in coin, in March.',
		conant(
			51,
			'specie payments by authority of the provisional government',
			'it was not until ten days later (March 25, 1848)'
		)
	),
	early(
		'X-FRR',
		'1850-08-06',
		'peg',
		'A law ended the notes’ forced currency: the Bank of France paid in coin again.',
		conant(53, 'legal tender of the bills came to an end by the law of August 6, 1850')
	),
	early(
		'X-FRR',
		'1870-08-12',
		'inconvertible',
		'The Bank of France was allowed to stop paying its notes in coin, in the war with Prussia.',
		b(
			'willis-1901',
			109,
			'specie payments were suspended by the Bank of France. That institution was authorized, on August 12, to cease redeeming its notes on demand'
		)
	),
	early(
		'X-FRR',
		'1878-01-01',
		'peg',
		'The notes’ forced currency ended, the state having paid down its debt to the Bank of France. The Bank had been paying out some coin since 1873.',
		[
			b(
				'willis-1901',
				175,
				'forct reached its close',
				'uary i, 1878, the debt of the state to the bank'
			),
			conant(55, 'francs on December 31, 1877', 'since November 7, 1873')
		]
	),
	early(
		'BEF',
		'1848-03-20',
		'inconvertible',
		'An act gave the notes of the two banks of issue forced currency, after both stopped paying in coin.',
		conant(
			278,
			'compelled both existing banks to suspend specie payments',
			'by an act of March 20, 1848, giving forced legal tender character to their bills'
		)
	),
	early(
		'ITL',
		'1866-04-30',
		'inconvertible',
		'Italy stopped payments in coin on the eve of war with Austria: the “corso forzoso”.',
		[
			bookText('shaw-1895', ['Italy to the suspension of cash payments on 30th April 1866']),
			conant(19, 'Suspension of specie payments was decreed at the outbreak of the war in 1866')
		]
	),
	early('ITL', '1883', 'peg', 'Italy paid its notes in coin again, with gold borrowed abroad.', [
		bookText('laughlin-1895', ['Italy has resumed specie payments, in 1883']),
		b('willis-1901', 207, 'by redeeming the notes in that metal')
	]),
	// The Netherlands' mint closures are not here: see the note at the top. Germany's and Austria's lands.
	early(
		'X-AHG',
		'1811-03-15',
		'devaluation',
		'State bankruptcy: the paper gulden was cut to a fifth of its value, and five were exchanged for one in new notes, the “Viennese money” (Wiener Währung), by a decree opened on this day.',
		[
			conant(
				223,
				'one-fifth of their original value and substituted redemption notes',
				'ing on March 15, 1811'
			),
			b('hubmann-jobst-maier-2020', 81, '1 Vienna standard florin = 5 paper florins')
		]
	),
	// R-192: the notes' rate to silver, and the new unit of 1858.
	early(
		'X-AHG',
		'1820',
		'peg',
		'The gulden’s notes (Wiener Währung), which had passed at a changing price, were held at 2½ to the silver gulden from this year. They were withdrawn in 1857.',
		[
			b(
				'hubmann-jobst-maier-2020',
				81,
				'initially at fluctuating market prices and from 1820 at a stable rate of 1:2.5'
			),
			b('hubmann-jobst-maier-2020', 73, 'moved from circulation in 1857')
		]
	),
	early(
		'X-AHG',
		'1858',
		'peg',
		'A new gulden of 100 kreuzer, 45 to the pound (500 g) of fine silver, took the place of the older ones. It was worth 2.38 of the notes used until then, and 1.05 went to the old silver gulden.',
		[
			b(
				'hubmann-jobst-maier-2020',
				73,
				'100 florins (Vienna standard) = 84 crowns',
				'100 florins (Austrian standard) = 200 crowns'
			),
			b('hubmann-jobst-maier-2020', 81, '1.05 Austrian standard florins = 1 Convention standard'),
			conant(233, 'at the rate of forty-five florins to the pound of fine silver')
		],
		{ rate: (45 * 31.1034768) / 500, against: 'XAG' }
	),
	early(
		'X-AHG',
		'1848',
		'inconvertible',
		'The National Bank was freed from paying its notes in coin, with Hungary in revolt.',
		conant(225, 'authorizing the bank to suspend')
	),
	early(
		'X-AHG',
		'1859-04-29',
		'inconvertible',
		'War with Italy ended the return to silver begun in November 1858: the bank was again freed from paying in coin. The gulden’s notes stayed inconvertible until the krone replaced it.',
		conant(
			228,
			'on April 29, 1859, the bank was again released from the obligation of coin redemption'
		)
	),
	// Russia and Finland.
	early(
		'X-RUE',
		'1855',
		'inconvertible',
		'Payments in coin stopped during the Crimean War.',
		b('muhleman-1895', 82, 'specie payments have been suspended since 1855')
	),
	early(
		'X-RUE',
		'1863',
		'inconvertible',
		'An attempt to pay the notes in coin again, on a scale rising to par by 1864, was given up (19 November, as printed).',
		conant(255, 'coin redemption was suspended by a ukase of November 19, 1863')
	),
	early(
		'X-RUE',
		'1885',
		'peg',
		'The gold rouble was made slightly lighter, to equal 4 French francs (17 December, as printed). The paper rouble stayed inconvertible, and below it.',
		wiki(
			'Russian ruble',
			'On 17 December 1885, a new standard was adopted which did not change the silver ruble but reduced the gold content to 1.161 grams, pegging the gold ruble to the French franc at a rate of 1 ruble = 4 francs.'
		),
		{ rate: 1 / 4, against: 'X-FRR' }
	),
	early(
		'X-RUE',
		'1897',
		'peg',
		'On the gold standard: the rouble set at two-thirds of the old gold rouble (2⅔ francs), near the paper rouble’s market rate, and the notes paid in gold (14 November, as printed).',
		[
			conant(
				267,
				'This was done by the ukase of November 14, 1897',
				'announce readiness to pay gold on demand'
			),
			wiki('Russian ruble', 'This rate was revised in 1897 to 1 ruble = 22⁄3 francs')
		],
		{ rate: 3 / 8, against: 'X-FRR' }
	),
	early(
		'X-FIR',
		'1878',
		'peg',
		'The markka was tied to gold, at the French franc’s weight, by a decree of August 1877 that also ended the free coinage of silver.',
		[
			wiki('Finnish markka', 'In 1878 the markka was tied to a gold standard'),
			conant(
				274,
				'the adoption by decree of August 9, 1877, of a gold-standard law and the suspension of free coinage of silver'
			)
		]
	),
	// Southern Europe and the Balkans.
	early(
		'X-PTR',
		'1854-07-29',
		'peg',
		'Portugal took the gold standard, with the British sovereign legal tender at 4,500 réis.',
		[
			b('muhleman-1895', 80, 'was superseded in 1854 (law of July 29) by the single-gold standard'),
			wiki(
				'Portuguese real',
				'from 1854 to 1891 the British gold sovereign or £1 coin was widely accepted in circulation with a value of 4$500'
			)
		],
		{ rate: 4500, against: 'GBP' }
	),
	early('X-PTR', '1891', 'inconvertible', 'Portugal left the gold standard.', [
		wiki('Portuguese real', "During Portugal's gold standard era from 1854 to 1891"),
		b(
			'muhleman-1895',
			81,
			'Specie payments were suspended some years ago and irredeemable notes circulate'
		)
	]),
	early(
		'X-GRR',
		'1877',
		'inconvertible',
		'A law gave the banks’ notes forced currency (20 June, as printed).',
		conant(326, 'A law of June 20, 1877, gave forced legal tender quality')
	),
	early(
		'X-GRR',
		'1884',
		'peg',
		'The notes were brought back to par with coin, for under two years.',
		conant(326, 'The money was restored to par in 1884')
	),
	early(
		'X-GRR',
		'1885',
		'inconvertible',
		'Payments in coin were suspended again, in October.',
		conant(326, 'suspension of specie payments was thought necessary again in October, 1885')
	),
	early(
		'X-RSN',
		'1873',
		'peg',
		'The dinar was pegged at par to the French franc, until 1894.',
		wiki(
			'Serbian dinar',
			'Between 1873 and 1894, the dinar was pegged at par to the French franc.'
		),
		{ rate: 1, against: 'X-FRR' }
	),
	...(
		[
			['1899', 'inconvertible', 'The gold standard was suspended, until 1906.'],
			['1906', 'peg', 'Back on the gold standard, after seven years.'],
			['1912', 'inconvertible', 'The gold standard was suspended again.']
		] as const
	).map(([date, kind, text]) =>
		early(
			'BGO',
			date,
			kind,
			text,
			wiki(
				'Bulgarian lev',
				'The gold standard was suspended between 1899 and 1906 and suspended again in 1912.'
			)
		)
	),
	// Latin America.
	early(
		'X-BRS',
		'1833',
		'devaluation',
		'A new legal par in sterling, of a little over 43 pence to the milréis. The old one was 67½.',
		conant(499, 'was five shillings seven and a half pence', 'basis of three shillings seven and')
	),
	early(
		'X-BRS',
		'1846',
		'devaluation',
		'The legal par was cut to 27 pence to the milréis (1,000 réis), where it stayed for the rest of the century. The paper milréis moved around it.',
		conant(
			500,
			'became necessary in 1846, by which the par of the milreis was fixed at twenty-seven pence'
		),
		{ rate: 240_000 / 27, against: 'GBP' }
	),
	early(
		'X-BRS',
		'1906-12-26',
		'peg',
		'The Conversion Office opened, giving notes for gold and gold for notes at 15 pence to the milréis (1,000 réis).',
		conant(
			505,
			'The Conversion Office was opened on December 26, 1906',
			'deliver paper for gold at the fixed rate of 15 pence'
		),
		{ rate: 240_000 / 15, against: 'GBP' }
	),
	early(
		'ARM',
		'1885-01-01',
		'inconvertible',
		'The National Bank stopped paying its notes in coin.',
		conant(518, 'of the National Bank of the Argentine Republic on January i, 1885')
	),
	early(
		'ARM',
		'1899',
		'peg',
		'A law of November fixed the paper peso at 44 gold centavos, and a Conversion Office exchanged notes and gold at that rate.',
		conant(
			510,
			'the nation will convert the total amount of bills in circulation into gold at the rate of forty',
			'From the opening of the Conversion Office'
		)
	),
	early(
		'X-CLS',
		'1865-09-24',
		'inconvertible',
		'A law let the banks’ notes go unpaid in coin, in the war with Spain.',
		[
			b('subercaseaux-1922', 81, 'The law of September 24, 1865, authorized the government'),
			b('subercaseaux-1922', 82, 'The notes were to be inconvertible until January 31, 1866')
		]
	),
	early(
		'X-CLS',
		'1866-08-31',
		'peg',
		'The banks paid their notes in coin again.',
		conant(513, 'was decreed in 1865, but was brought to an end on August 31, 1866')
	),
	early(
		'X-CLS',
		'1878-07-23',
		'inconvertible',
		'A law made the banks’ notes inconvertible, as their coin ran out. Chile stayed on paper until 1895.',
		b(
			'subercaseaux-1922',
			89,
			'On July 23, 1878, twenty-six days after the loan, the law declaring the bank notes inconvertible was promulgated'
		)
	),
	early(
		'X-CLS',
		'1895-06-01',
		'peg',
		'On gold, at 18 pence to the peso: notes paid in a lighter gold coin.',
		b(
			'subercaseaux-1922',
			111,
			'The conversion of the paper money was to commence on June 1, 1895',
			'was adopted as the exchange value of the peso constituting the monetary unit'
		),
		pence(18)
	),
	early(
		'X-CLS',
		'1898-07-31',
		'inconvertible',
		'Back to paper money after three years, with a run on the banks and war with Argentina feared.',
		[
			b(
				'subercaseaux-1922',
				118,
				'the law of July 31, 1898, re-established the regime of paper currency'
			),
			conant(514, 'caused a run upon the banks at Santiago')
		]
	),
	early(
		'COP',
		'1871',
		'peg',
		'Colombia took the gold standard, with the peso at 5 French francs.',
		wiki(
			'Colombian peso',
			'In 1871, Colombia adopted the gold standard, pegging the peso to the French franc at a rate of 1 peso = 5 francs.'
		),
		{ rate: 1 / 5, against: 'X-FRR' }
	),
	early(
		'COP',
		'1886',
		'inconvertible',
		'Convertibility was suspended, and paper money lost most of its value over the next years.',
		wiki('Colombian peso', 'This peg only lasted until 1886, when convertibility was suspended.')
	),
	early(
		'X-GTP',
		'1870',
		'peg',
		'The peso was pegged at 5 French francs.',
		wiki(
			'Guatemalan peso',
			'In 1870, the peso was pegged to the French franc at a rate of 1 peso = 5 francs.'
		),
		{ rate: 1 / 5, against: 'X-FRR' }
	),
	early(
		'X-GTP',
		'1895',
		'inconvertible',
		'Convertibility was suspended, and the paper peso fell.',
		wiki('Guatemalan peso', 'convertibility was suspended in 1895')
	),
	early(
		'ECS',
		'1898-11-03',
		'peg',
		'Ecuador went from silver to gold, with the sucre at 2 shillings sterling.',
		wiki(
			'Ecuadorian sucre',
			'prompted Ecuador to switch to the gold standard on 3 November 1898, with the sucre tied to 732.224 mg of fine gold (equivalent to 2 shillings sterling)'
		),
		pence(24)
	),
	early(
		'PES',
		'1897-04-09',
		'peg',
		'A law closed the mints to silver, and the sol was then held at 24 pence: a tenth of the new gold libra, which equalled the pound sterling.',
		conant(
			520,
			'to free coinage by a law of April 9, 1897',
			'The sole, the old silver unit, was to be made worth 24 pence, or one-tenth part of the libra'
		),
		pence(24)
	),
	early(
		'MXP',
		'1905-03-25',
		'peg',
		'Mexico went from silver to gold, with the peso at 0.75 g of fine gold, about half a US dollar.',
		[
			conant(
				493,
				'On March 25, 1905, therefore, although silver had then receded to about 26 pence, the new gold standard was put into effective operation'
			),
			wiki('Mexican peso', [
				'In 1905 the peso was solely defined as 0.75 g fine gold.',
				'The U.S. dollar was worth 2.00 silver pesos from 1905 to 1929'
			])
		],
		{ rate: 2, against: 'USD' }
	),
	// Asia.
	early(
		'INR',
		'1893-06-26',
		'standard',
		'India dropped silver: the mints closed to its free coinage. No parity was set, only a ceiling, 15 rupees for a gold sovereign (16 pence to the rupee), which the rupee reached later.',
		[
			b(
				'kemmerer-1916-text',
				35,
				'Indian mints to the free coinage of silver',
				'On June 26 it passed Act Number VIII of 1893'
			),
			b(
				'kemmerer-1916-text',
				108,
				'When the Indian mints were closed in 1893 the Indian Government offered to give'
			)
		]
	),
	early(
		'JPY',
		'1897-10-01',
		'peg',
		'Japan went from silver to gold, with half the gold of the old gold yen (49.8 US cents). The law is of March, and silver yen were exchanged from this day.',
		conant(
			562,
			'became law on March 26, 1897',
			'The amount of gold in the old standard yen was reduced by one-half',
			'The value of the new yen in United States currency was 49.8 cents'
		),
		{ rate: 1 / 0.498, against: 'USD' }
	),
	early(
		'X-SSD',
		'1906-01-29',
		'peg',
		'The Straits dollar was fixed at 2s 4d sterling: 60 dollars to 7 pounds.',
		b('kemmerer-1916-text', 417, 'at the rate of sixty dollars for seven pounds sterling'),
		pence(28)
	),
	early(
		'THB',
		'1908',
		'peg',
		'Siam went from silver to gold.',
		wiki('Thai baht', 'again in 1908, converting the baht to the gold standard')
	),
	early(
		'INR',
		'1899',
		'peg',
		'The British sovereign became legal tender in India, at the 16 pence to the rupee (15 rupees to the sovereign) that the rupee had reached the year before.',
		[
			b(
				'kemmerer-1916-text',
				108,
				'The Fowler Committee had recommended that the sovereign be made legal tender in India',
				'put into effect in 1899 (Act XXII)'
			),
			b(
				'kemmerer-1916-text',
				94,
				'The Fowler Committee favored (though not unanimously) the 1 6d. rate'
			),
			b('kemmerer-1916-text', 37, 'there would be exactly 15 rupees to the sovereign')
		],
		pence(16)
	),
	// Metals dropped with no new parity: silver everywhere but in the Netherlands of 1847.
	early(
		'GBP',
		'1816',
		'standard',
		'Britain dropped silver: gold became the only full legal tender, and silver coins were good for no more than 40 shillings. The notes weren’t paid in coin again until 1821.',
		bookText('shaw-1895', [
			'that statute of 1816 (56 Geo. III. c. 68), which established the gold standard in England',
			'should henceforth be the sole standard measure of value and legal tender for payment',
			'prescribes the limit of 40s. for the tender of silver'
		])
	),
	early(
		'NLG',
		'1847-11-26',
		'standard',
		'The Netherlands dropped gold: its gold coins stopped being legal tender, and the silver guilder kept its weight.',
		bookText('shaw-1895', [
			'This prescription was retained as to the gulden in the more important Act of 26th November 1847. This Act definitely established the silver standard',
			'The trade money was expressly declared to be no legal tender'
		])
	),
	early(
		'NLG',
		'1875-06-06',
		'peg',
		'The Netherlands went from silver to gold, with 6.048 g of fine gold to 10 guilders. The silver coins already struck stayed full money.',
		bookText('shaw-1895', [
			'the law of 6th June 1875, which introduced the gold standard',
			'the gold i o-gulden piece, .900 fine, containing 6.048 grs. fine gold'
		])
	),
	early(
		'USD',
		'1873-02-12',
		'standard',
		'An act dropped the silver dollar, leaving gold, which had been the metal in use for over twenty years.',
		bookText('laughlin-1895', [
			'The act of February 12, 1873',
			'is known as the act which demonetized the silver dollar',
			'had been in use thus for more than twenty years'
		])
	),
	early(
		'X-FRR',
		'1876-08-06',
		'standard',
		'France dropped silver: a decree stopped the coining of silver five-franc pieces, limited since 1874.',
		b(
			'willis-1901',
			165,
			'became a law on August 5, 1876, and by a decree of August 6',
			'the coinage of silver five-franc pieces was suspended at the French mint'
		)
	),
	...(
		[
			['BEF', 'Belgium'],
			['ITL', 'Italy'],
			['CHF', 'Switzerland'],
			['X-GRR', 'Greece']
		] as const
	).map(([currency, country]) =>
		early(
			currency,
			'1878-11-05',
			'standard',
			`${country} dropped silver, with the rest of the Latin Monetary Union: their treaty stopped the coining of silver five-franc pieces until all agreed to resume it.`,
			[
				bookText('laughlin-1895', [
					'a treaty of November 5, 1878',
					'in 1878 the final policy of complete suspension was accepted'
				]),
				b('willis-1901', 279, 'The coinage of silver five-franc pieces is provisionally suspended'),
				b('willis-1901', 280, 'The governments of Belgium, France, Greece, Italy, and Switzerland')
			]
		)
	),
	early(
		'ESP',
		'1878',
		'standard',
		'Spain dropped the free coinage of silver: only the state could have it coined.',
		b('muhleman-1895', 79, 'Silver coinage was suspended in 1878, except on Government account')
	),
	early(
		'X-AHG',
		'1879',
		'standard',
		'Austria-Hungary dropped the free coinage of silver: the mints closed to private silver in March. The notes stayed inconvertible.',
		bookText('shaw-1895', [
			'In March 1879 the Austrian and Hungarian Mints were closed to the coinage of silver on private account'
		])
	),
	early(
		'X-OTL',
		'1881',
		'standard',
		'The Ottoman Empire dropped silver: the lira, of gold and silver since 1844, was on gold alone.',
		wiki('Ottoman lira', [
			'Between 1844 and 1881, the lira was on a bimetallic standard',
			'In 1881, the gold standard was adopted and continued until 1914'
		])
	),
	early(
		'X-ROE',
		'1890',
		'standard',
		'Romania dropped silver: gold became the only standard, and surplus silver was sold. The coins kept their weights (law of 2 March, as printed).',
		[
			b(
				'muhleman-1895',
				84,
				'in 1890 the single-gold standard was adopted and the silver surplus sold',
				'The weight and fineness of the coins remain the same'
			),
			bookText('conant-1915', ['by the law of March 2, 1890'])
		]
	),
	early(
		'ESP',
		'1891',
		'inconvertible',
		'The Bank of Spain stopped paying its notes in gold for good; they could still be exchanged for silver. Gold payments had dwindled since the crisis of 1882–1883, and 1883 is often given as the date.',
		[
			b(
				'bde-estudios-66',
				28,
				'la literatura ha considerado el año 1883 como el momento',
				'Se trata de una fecha simbólica',
				'pasando de un 7 % en 1884 a un 3 % en 1891, momento a partir del cual dejó definitivamente de convertir los billetes por oro'
			),
			b('bde-estudios-66', 37, 'cuyos billetes eran convertibles solo en plata de facto')
		]
	)
];
