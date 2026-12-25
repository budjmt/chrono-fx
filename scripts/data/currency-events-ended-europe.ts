/**
 * Currency events of European currencies that ended in 1800 or later and had none, with more for
 * the Yugoslav dinars of 1990–2003, research task R-125: pegs, devaluations, floats, payments in coin suspended and resumed.
 *
 * The rules are those of R-100, R-116 and R-117 (docs/research/investigations/R-125-ended-europe-events
 * has the reason for each currency that still has none). Laws, central banks and the IMF are tier A;
 * the League’s year-books, the BIS’s reports on other countries, histories and Wikipedia are B, and a
 * website’s table that names no source is C. Where a source gives only the month, the event has the year and the text names the month. Russia’s are
 * dated by the year, as its calendar was the Julian one.
 */
import { book, bookText, doc, read, wiki } from './cite.js';
import type { CurrencyEvent } from '../../src/lib/domain/types.js';
import type { OfficialEvent } from './currency-events-official.js';

const b = (id: Parameters<typeof book>[0], page: number, ...quote: string[]) =>
	book(id, page, quote);
const d = (id: string, ...quote: string[]) => doc(id, quote);
const w = (article: string, ...quote: string[]) => wiki(article, quote);

const ended = (
	currency: string,
	date: string,
	kind: CurrencyEvent['kind'],
	tier: CurrencyEvent['tier'],
	text: string,
	cites: OfficialEvent['cites'],
	at?: { rate: number; against: string }
): OfficialEvent => ({
	record: `R125-${currency}-${date}-${kind}`,
	event: { currency, date, kind, tier, ...at, text },
	cites
});

export const ENDED_EUROPE_EVENTS: OfficialEvent[] = [
	// Scandinavia before the krone.
	ended(
		'X-DKC',
		'1757',
		'inconvertible',
		'A',
		'The Kurantbank’s notes stopped being convertible into silver, for good.',
		[b('dk-nationalbank-200-app', 3, 'the silver convertibility was abolished permanently in 1757')]
	),
	ended(
		'X-DKR',
		'1845',
		'peg',
		'A',
		'On the silver standard: the central bank’s notes could be exchanged for silver coin.',
		[
			b(
				'dk-nationalbank-200-app',
				10,
				'introduced convertibility of its banknotes to silver coins in 1845, meaning that Denmark joined the silver standard'
			)
		]
	),
	ended(
		'X-NOR',
		'1818-08-13',
		'inconvertible',
		'A',
		'An act suspended the right to exchange the notes for silver, promised for 1819.',
		[d('no-norges-bank-history', 'by Act of 13 August 1818, the right of redemption was suspended')]
	),
	ended(
		'X-NOR',
		'1823-01-01',
		'peg',
		'A',
		'The notes could be exchanged for silver again, below their face value: at first 190 in paper for 100 in silver.',
		[
			d(
				'no-norges-bank-history',
				'silver redemption at rates below the previously decided par value should begin from January 1, 1823'
			),
			b('conant-1915', 297, '190 in paper should be redeemed in the proportion of 100 in silver')
		]
	),
	ended(
		'X-NOR',
		'1842-04-23',
		'peg',
		'A',
		'The notes were at last exchanged for silver at their face value, by law.',
		[
			d(
				'no-norges-bank-1842',
				'En speciedalerseddel fikk lovfestet samme verdi som en speciedaler',
				'lvmynt den 23. april 1842'
			)
		]
	),
	ended(
		'X-SER',
		'1809',
		'inconvertible',
		'B',
		'The Riksbank’s notes stopped being convertible into silver, after the war of 1808 swelled their number.',
		[
			b(
				'edvinsson-2010',
				187,
				'In 1809, the banco notes were finally made inconvertible',
				'The fiat standard prevailed until 1834'
			)
		]
	),
	ended(
		'X-SER',
		'1834',
		'peg',
		'B',
		'Back on the silver standard, at less silver than before: 4 riksdaler riksgälds, or 2⅔ riksdaler banco, to the silver riksdaler.',
		[
			b(
				'edvinsson-2010',
				187,
				'when the mono-currency, silver specie standard was reintroduced once more',
				'1 riksdaler specie = 2⅔ riksdaler banco = 4 riksdaler riksgälds'
			)
		]
	),

	// The German states and the empire.
	ended(
		'X-DEH',
		'1813-11-05',
		'inconvertible',
		'B',
		'French troops seized the bank of Hamburg, with the silver that backed the mark banco.',
		[
			b(
				'conant-1915',
				199,
				'when the French on November 5, 1813, took possession of the bank',
				'They removed a large part of the treasure'
			)
		]
	),
	ended(
		'X-DEH',
		'1814',
		'peg',
		'B',
		'The bank of Hamburg opened again, on silver as before, after the French left in June.',
		[b('conant-1915', 199, 'the bank resumed business with unimpaired credit')]
	),
	ended(
		'X-DES',
		'1837',
		'peg',
		'B',
		'The states of the south agreed one gulden, of 9.545 g of silver, at 1¾ to the Prussian thaler.',
		[
			w(
				'South German gulden',
				'resolved by the Munich Coinage Treaty of 1837 which redefined the Gulden at 2⁄49 Cologne mark or 9.545 g of silver. This allowed for an exchange rate of 1+3⁄4 Gulden to 1 Prussian Thaler'
			)
		],
		{ rate: 1.75, against: 'X-DET' }
	),
	ended(
		'X-DET',
		'1857',
		'peg',
		'B',
		'A convention with Austria set the thaler at 16⅔ g of silver (it had 16.704 g) and at 1½ Austrian gulden: the Vereinsthaler.',
		[
			w(
				'German mark (1871)',
				'A larger currency convention in 1857 replaced the Prussian thaler with the Vereinsthaler of 16+2⁄3 g fine silver'
			),
			w('Vereinsthaler', 'with 1+1⁄2 florins = 1 Vereinsthaler')
		],
		{ rate: 1 / 1.5, against: 'X-AHG' }
	),
	ended(
		'X-DEG',
		'1907-10-01',
		'standard',
		'B',
		'Germany dropped the last of its full legal-tender silver: the old thaler coins, good until then for 3 marks in any sum, stopped being money.',
		[
			w(
				'German mark (1871)',
				'German one-thaler pieces remained unlimited legal tender for 3 gold marks until 30 September 1907',
				'They ceased to be legal tender on 1 October 1907'
			)
		]
	),
	ended(
		'X-DEP',
		'1923-11-15',
		'peg',
		'B',
		'The inflation ended: the Papiermark was held at 10¹² to the new Rentenmark, so 4.2 × 10¹² to the US dollar.',
		[
			w(
				'Papiermark',
				'On 15 November 1923 the Papiermark was replaced by the Rentenmark at RM4.2 Rentenmark = US$1, or 1 trillion-ℳ︁ = RM1'
			)
		],
		{ rate: 4.2e12, against: 'USD' }
	),
	ended(
		'DDM',
		'1953-10-29',
		'peg',
		'B',
		'East Germany’s mark was given a gold content, 0.399902 g, and a rate of 1.80 roubles.',
		[
			b(
				'bis-ar-1954',
				131,
				'was given a gold content of 0.399902 grammes',
				'the rate of exchange being 1 Mark = 1.8 Roubles'
			)
		],
		{ rate: 1 / 1.8, against: 'X-SUL' }
	),

	// Austria, Hungary and Czechoslovakia.
	ended(
		'X-AHK',
		'1914-08-04',
		'float',
		'B',
		'At the outbreak of war the Bank Act was suspended, and with it the bank’s duty to hold the krone at its gold parity. Its notes had never been payable in gold by law.',
		[
			d(
				'mises-1922-austria',
				'On Aug. 4 1914 the Bank Act was suspended by imperial ordinance having the force of law',
				'The suspension of cash payment by the Austro-Hungarian Bank was continued, but the bank was bound to provide, by every means at its disposal, that the value of its notes as quoted on foreign bourses should be permanently secured'
			)
		]
	),
	ended(
		'X-ATK',
		'1922',
		'peg',
		'B',
		'The inflation ended with a loan through the League of Nations: the krone was held steady at 14,400 to the old gold krone.',
		[
			w(
				'Austro-Hungarian krone',
				'This stabilized the currency at a rate of 14,400 paper Kronen to 1 gold Krone'
			),
			b(
				'lon-memorandum-1926',
				55,
				'the Krone has been kept stable with the dollar since the end of 1922'
			)
		],
		{ rate: 14400, against: 'X-AHK' }
	),
	ended(
		'X-HUK',
		'1924-08-01',
		'peg',
		'B',
		'The korona was stabilised at 346,000 to the pound sterling.',
		[
			b(
				'lon-memorandum-1926',
				31,
				'when it was stabilised at the rate of 346,000 kr. to the £ paper'
			)
		],
		{ rate: 346000, against: 'GBP' }
	),
	ended(
		'X-HUP',
		'1927-01-01',
		'peg',
		'B',
		'The new pengő was set in gold, 3,800 to the kilogram, though its notes could not be exchanged for it.',
		[
			w(
				'Hungarian pengő',
				'defined as 3,800 to one kilogram of fine gold – which meant that the pengő was pegged to the gold standard, but was not convertible to gold'
			)
		]
	),
	ended(
		'X-HUP',
		'1935',
		'devaluation',
		'B',
		'In December, foreign money came to cost about half as much again as the official rate: a fixed premium of 50% to exporters and 53% from importers, in trade outside clearing agreements.',
		[
			b(
				'lon-yearbook-1936-37',
				222,
				'This system was replaced in December 1935 by premiums and surtaxes fixed at a uniform rate for all goods',
				'the export premiums are fixed at 50 % and the import surcharges at 53 % of the official rate of the pengo'
			)
		]
	),
	ended(
		'X-CZB',
		'1939-03-22',
		'peg',
		'B',
		'Fixed at 10 to the Reichsmark, instead of 11.62, by a decree of the day before. Other currencies kept their old rates.',
		[
			b(
				'bis-ar-1941',
				29,
				'when the rate between the Czecho-Slovak crown and the Reichsmark was fixed at K. 10= RM 1 (instead of the previous quotation of K. 11.62= RM 1)'
			),
			d(
				'geldscheine-slowakei',
				'vom 21. März 1939 legte den Wert der Krone ab dem folgenden Tag auf zehn Reichspfennig fest'
			)
		],
		{ rate: 10, against: 'X-DER' }
	),
	ended(
		'X-CZB',
		'1940-10-01',
		'revaluation',
		'B',
		'Raised by 17% against currencies other than the Reichsmark, when the customs border with Germany was abolished.',
		[
			b(
				'bis-ar-1941',
				30,
				'as from 1st October 1940: in relation to other currencies than the Reichsmark the exchange value of the Protectorate currency was raised by 17 per cent'
			)
		]
	),
	ended(
		'X-SKS',
		'1939-04-04',
		'peg',
		'A',
		'Fixed at 11.62 to the Reichsmark, Czechoslovakia’s old parity, when the currency was created. A rate of 10, as in the Protectorate, had been considered.',
		[
			b(
				'nbs-central-banking-2013',
				121,
				'in the rate of 1 RM:11.62 Ks',
				'rate of 1:10 was considered',
				'On 4 April the German party, however, left the old Czechoslovak gold parity'
			)
		],
		{ rate: 11.62, against: 'X-DER' }
	),

	// Montenegro (R-122).
	ended(
		'X-MEP',
		'1906-08-28',
		'peg',
		'B',
		'The first coins came out, equal to the Austro-Hungarian krone’s.',
		[b('fabris-2015', 9, 'tion on 28 August 1906', 'being 100 Para = 100 Hellers, i.e. 1 Krone')],
		{ rate: 1, against: 'X-AHK' }
	),
	ended(
		'X-MEP',
		'1916-06-16',
		'devaluation',
		'B',
		'The Austro-Hungarian army, occupying Montenegro, set paper perpera at two to the krone. Coins stayed at one.',
		[
			read(
				'K.u.k. Militärverwaltung in Montenegro, voucher for 1 perper, Cetinje, 5 July 1917, front',
				'https://web.archive.org/web/20251117132250/https://banknote.ws/COLLECTION/countries/EUR/MNG/MNGM0148.htm',
				'Nach dem in § 1 der Verordnung des Armeeoberkommandanten vom 16. Juni 1916, Nr. 8 V. Bl., festgesetzten Wertverhältnis beträgt der Wert dieser Anweisung FÜNFZIG PARA IN MÜNZEN oder FÜNFZIG HELLER'
			),
			d('novakovic-perper', 'ili dva papirna perpera')
		],
		{ rate: 2, against: 'X-AHK' }
	),

	// Italy.
	ended(
		'X-ITR',
		'1848',
		'inconvertible',
		'B',
		'The Pope’s finance minister gave the notes of the Banca Romana forced currency, at first for three months.',
		[
			d(
				'chigi-diario-1848',
				'si ordina il corso forzato dei Biglietti della Banca Romana per tre mesi'
			)
		]
	),
	ended(
		'X-ITR',
		'1865',
		'inconvertible',
		'B',
		'The notes of the Banca dello Stato Pontificio had forced currency for a time.',
		[b('de-matteo-2004', 380, 'Dopo un periodo di corso forzoso dei biglietti nel 1865')]
	),
	ended(
		'X-ITS',
		'1848',
		'inconvertible',
		'B',
		'War with Austria: the Bank of Genoa’s notes were made legal tender and no longer paid in coin.',
		[b('conant-1915', 18, 'Forced legal tender character was given to the bank-notes')]
	),
	ended(
		'X-ITS',
		'1849',
		'peg',
		'B',
		'The bank paid its notes in coin again, at the end of the year.',
		[b('conant-1915', 18, 'specie payments were resumed at the end of 1849')]
	),
	ended(
		'X-ITS',
		'1859-04-27',
		'inconvertible',
		'B',
		'War with Austria again: payments in coin were suspended, for some months.',
		[
			b(
				'conant-1915',
				18,
				'with suspension of cash payments on April 27, 1859, on the occasion of the war with Austria'
			),
			b('conant-1915', 19, 'The bank resumed specie payments')
		]
	),

	// Tuscany. Both discount banks' notes: Livorno's first, Florence's on 23 February.
	ended(
		'X-XTF',
		'1849-02-08',
		'inconvertible',
		'B',
		'Revolution: the new government gave the notes of Livorno’s discount bank forced currency, all but the 200-lire ones, and those of Florence’s on 23 February. It ended in the summer.',
		[
			b(
				'volpi-2019',
				27,
				'firmava il provvedimento che riconosceva il corso forzoso ai biglietti della Banca di sconto di Livorno',
				'restavano esclusi i tagli da 200 lire'
			),
			b(
				'volpi-2019',
				28,
				'il 23 febbraio concedeva il corso forzoso anche ai biglietti della Cassa di sconto di Firenze'
			),
			b(
				'volpi-2019',
				33,
				'le misure prese durante l’estate che avevano cancellato il corso forzoso dei biglietti delle Casse di sconto di Firenze e di Livorno'
			)
		]
	),

	// Poland and Danzig.
	ended(
		'X-PLO',
		'1815-12-01',
		'peg',
		'B',
		'A law of Congress Poland pegged the złoty at 15 kopecks, a little over a seventh of a rouble.',
		[
			w(
				'Polish złoty',
				'(1 December N.S.) 1815, the law regarding the monetary system of Congress Poland (in Russia) was passed, which pegged the złoty at 15 kopecks'
			)
		],
		{ rate: 1 / 0.15, against: 'X-RUE' }
	),
	ended(
		'X-PLD',
		'1923',
		'peg',
		'B',
		'The new gulden was set at 25 to the pound sterling.',
		[w('Danzig gulden', 'The gulden was introduced at a value of 25 gulden = 1 pound sterling')],
		{ rate: 25, against: 'GBP' }
	),
	ended(
		'X-PLD',
		'1935-05-02',
		'devaluation',
		'B',
		'Devalued by 42.37%, to par with the Polish złoty.',
		[
			b(
				'lon-yearbook-1934-35',
				220,
				'a new gold parity has been fixed on 2/V/35 to 1 gulden = 0.1687923 g of fine gold = 1 Polish zloty, involving a devaluation of 42.37 %'
			)
		],
		{ rate: 1, against: 'X-PLL' }
	),
	ended(
		'X-PLG',
		'1940-04-08',
		'peg',
		'B',
		'Fixed at 2 to the Reichsmark from the day its bank of issue opened in Kraków, the rate the occupation had already set for the old złoty.',
		[
			b(
				'bis-ar-1941',
				30,
				'mark and the zloty was fixed at RM 1 = ZI. 2. On 8th April 1940',
				'a new Bank of Issue for the Governor-Generalship'
			),
			b('bis-ar-1940', 33, 'an exchange rate of 1 Reichsmark to 2 zlotys was fixed')
		],
		{ rate: 2, against: 'X-DER' }
	),
	ended(
		'X-PLB',
		'1946-04-20',
		'peg',
		'A',
		'The first official rate after the war: 100 to the US dollar.',
		[
			b('nbp-of-2022-4', 22, 'kurs 1 dolar = 100 złotych'),
			b(
				'fed-rfd-37-1946',
				16,
				'was not established until April 20 of this',
				'100 zlotys to tho dollar and 403 zlotys'
			)
		],
		{ rate: 100, against: 'USD' }
	),
	ended(
		'X-PLB',
		'1947-09-01',
		'devaluation',
		'A',
		'The National Bank’s rate was cut from 100 to 400 to the US dollar.',
		[
			b(
				'nbp-of-2022-4',
				22,
				'Od 1 września 1947 r. kurs NBP wynosił już zatem 1 dolar = 400 złotych'
			)
		],
		{ rate: 400, against: 'USD' }
	),

	// The Baltic states.
	ended(
		'X-EEM',
		'1924',
		'peg',
		'B',
		'Foreign trade was reckoned in kroons of 100 marks, set at par with the Swedish krona, so 100 marks to the krona.',
		[
			w(
				'Estonian mark',
				'The mark was replaced in 1924 in foreign trade and 1928 in daily use by the Estonian kroon at a rate of 1 kroon = 100 marka'
			),
			w('Estonian kroon', 'In 1924, the kroon was pegged to the Swedish krona at par')
		],
		{ rate: 100, against: 'SEK' }
	),
	ended(
		'X-LTS',
		'1922-10-02',
		'peg',
		'B',
		'The new litas was set at 10 to the US dollar, with gold behind it.',
		[
			d(
				'ltwiki-litas',
				'1922 m. spalio 2 d. lito kursas su JAV doleriu buvo nustatytas santykiu 10:1'
			)
		],
		{ rate: 10, against: 'USD' }
	),
	ended(
		'LVR',
		'1992-07-20',
		'float',
		'B',
		'The Latvian rouble left its peg to the Soviet rouble, and floated.',
		[
			b(
				'bundesbank-metadata',
				142,
				'7 May 1992 - 19 July 1992: Pegged to the Soviet rouble',
				'20 July 1992 - 31 January 1994: Independ'
			)
		]
	),
	ended(
		'LTT',
		'1992-10-01',
		'float',
		'A',
		'The rouble became foreign money, and the talonas’s rate was left to supply and demand.',
		[
			b(
				'imf-areaer-1993',
				302,
				'On October 1, 1992, the Russian ruble was declared a foreign currency',
				'The exchange rate of the talonas for the U.S. dollar is determined by supply and demand conditions in the foreign exchange market'
			)
		]
	),

	// Russia and the Soviet Union.
	ended(
		'X-RUA',
		'1839',
		'peg',
		'B',
		'A decree fixed the paper rouble at 3½ to the silver rouble, near its market value (1 July, as printed).',
		[
			b(
				'conant-1915',
				253,
				'that the paper roubles should be valued at three and a half to a rouble of silver'
			)
		],
		{ rate: 3.5, against: 'X-RUE' }
	),
	ended(
		'X-SUD',
		'1922-10-11',
		'peg',
		'B',
		'Set by decree at 10 gold roubles of the old coinage. Its notes were not payable in gold.',
		[
			b('arnold-1937', 147, 'the October 11 decree'),
			b(
				'arnold-1937',
				148,
				'one chervonetz being equal to ten rubles of the former Russian coinage'
			)
		],
		{ rate: 0.1, against: 'X-RUE' }
	),
	ended(
		'X-SUB',
		'1936-04-01',
		'devaluation',
		'B',
		'Devalued by 77%: the rate for all foreign trade was set at 3 French francs to the rouble, instead of 13.13. Tourists had it from January.',
		[
			b('lon-yearbook-1936-37', 222, 'ce qui implique une devaluation de 77,2 %'),
			b(
				'bis-ar-1936',
				13,
				'a rate of one rouble equal to three French francs (instead of the previous legal rate of one rouble to 13.13 francs)',
				'the new rate was adopted for all foreign business'
			)
		],
		{ rate: 1 / 3, against: 'X-FRR' }
	),
	ended(
		'X-SUB',
		'1936-10-27',
		'peg',
		'B',
		'Set at 4.25 French francs after the franc was devalued.',
		[
			b(
				'lon-yearbook-1936-37',
				222,
				'the value of the rouble was fixed at 4.25 francs on October 27th, 1936'
			),
			b('bis-ar-1937', 21, 'to a rate of 4.25 francs to a rouble')
		],
		{ rate: 1 / 4.25, against: 'X-FRR' }
	),
	ended(
		'X-SUB',
		'1937-07-17',
		'peg',
		'B',
		'The State Bank’s rate was set in US dollars, at 5.30 to the dollar.',
		// The typescript’s OCR is poor; the page reads “The same rate (5.30 rubles to the dollar) has been
		// quoted for the ruble by the Russian State Bank since July 17, 1937.”
		[b('fed-rfd-37-1946', 15, '5.30 rubles to the dollar', 'July 17, 1937')],
		{ rate: 5.3, against: 'USD' }
	),
	ended(
		'SUR',
		'1961-01-01',
		'peg',
		'A',
		'The new rouble of 10 old ones was set at 0.90 to the US dollar. In gold it was worth only 4.44 old roubles, so it was devalued abroad.',
		[
			d(
				'ru-prlib-1961',
				'лишь в 4,44 раза и после реформы составил 90 копеек за 1 доллар',
				'0,987412'
			)
		],
		{ rate: 0.9, against: 'USD' }
	),
	ended(
		'SUR',
		'1990-11-01',
		'devaluation',
		'B',
		'A commercial rate for foreign trade, 1.80 to the US dollar, about a third of the official rouble’s value.',
		[
			d(
				'moscow-times-1990-rate',
				'on Nov. 1, 1990, the Soviet Union established a commercial rate for the ruble against foreign currencies'
			),
			w(
				'Soviet ruble',
				'In November 1990 a new commercial exchange rate of Rbls 1.80 per dollar was introduced'
			)
		],
		{ rate: 1.8, against: 'USD' }
	),
	ended(
		'X-UAO',
		'1942-07-06',
		'peg',
		'B',
		'Fixed at 10 to the Reichsmark, at par with the rouble, by an occupation decree of 4 July. Roubles were exchanged from the 6th.',
		[
			d(
				'geldscheine-ukraine',
				'Auf Grund der Verordnung über die Währung im Reichskommissariat Ukraine vom 4. Juli 1942',
				'Die neue Währung war wertgleich mit dem Rubel',
				'Der Umtausch erfolgte westlich des Dnjepr zwischen dem 6. und 25. Juli 1942',
				'bei einem amtlichen Umrechnungskurs von 1:10'
			),
			w(
				'Karbovanets',
				'It was pegged to the Reichsmark at a rate of 10 karbovantsiv = 1 Reichsmark'
			)
		],
		{ rate: 10, against: 'X-DER' }
	),
	ended(
		'UAK',
		'1993-08-16',
		'peg',
		'A',
		'The official rate was split from the auctions’ and fixed at 5,970 to the US dollar.',
		[
			b(
				'imf-areaer-1994',
				529,
				'The official exchange rate was differentiated from the auction rate and fixed at Krb 5,970 per US$1'
			)
		],
		{ rate: 5970, against: 'USD' }
	),
	ended(
		'UAK',
		'1993-11-01',
		'devaluation',
		'A',
		'Devalued, from 5,970 to the US dollar. The currency auctions were suspended.',
		[
			b(
				'imf-areaer-1994',
				529,
				'the official rate for the U.S. dollar was changed to Krb 6,975 per US$1'
			)
		],
		{ rate: 6975, against: 'USD' }
	),
	ended(
		'UAK',
		'1993-12-05',
		'devaluation',
		'A',
		'Devalued again, from 6,975 to the US dollar.',
		[
			b(
				'imf-areaer-1994',
				529,
				'The official rate of the U.S. dollar was changed to Krb 12,600 per US$1'
			)
		],
		{ rate: 12600, against: 'USD' }
	),
	ended(
		'MDC',
		'1993-08-09',
		'float',
		'B',
		'The Moldovan rouble left its peg to the Russian rouble, at first at 1.3 to it, and floated.',
		[
			b('bundesbank-metadata', 164, '9 August 1993 - 29 June 2002: Independently floating'),
			b(
				'imf-areaer-1994',
				334,
				'The NBM began to quote the exchange rate of 1.3 Moldovan rubles against 1 Russian ruble'
			)
		]
	),

	// The Balkans.
	ended(
		'X-GRP',
		'1831',
		'inconvertible',
		'B',
		'Greece, short of silver, issued 300,000 phoenixes in paper with nothing behind them. The public refused them.',
		[
			w(
				'Phoenix (currency)',
				'issued an additional 300,000 phoenixes as paper currency with no underlying assets to back them'
			)
		]
	),
	ended(
		'X-ROU',
		'1947-08-15',
		'peg',
		'B',
		'The new leu was set at 150 to the US dollar.',
		[w('Romanian leu', 'At the time of its introduction, 150 new lei equalled 1 US dollar')],
		{ rate: 150, against: 'USD' }
	),
	ended(
		'BGM',
		'1952-05-12',
		'peg',
		'B',
		'The new lev was pegged at 6.80 to the US dollar.',
		[
			w(
				'Bulgarian lev',
				'The new lev was pegged to the U.S. dollar at a rate of 6.8 leva = 1 dollar'
			)
		],
		{ rate: 6.8, against: 'USD' }
	),
	ended(
		'X-ALF',
		'1939-04-20',
		'peg',
		'A',
		'After Italy’s invasion, fixed at 6.25 Italian lire to the franc by a convention in force from its signature.',
		[
			b(
				'gazzetta-ufficiale-1939-178',
				3547,
				'ad una parità fissa di lire italiane 6,25 per ogni franco albanese'
			),
			b(
				'gazzetta-ufficiale-1939-178',
				3548,
				'entra in vigore alla data della sua firma',
				'Fatto a Tirana, in doppio esemplare, il 20 aprile 1939'
			)
		],
		{ rate: 1 / 6.25, against: 'ITL' }
	),
	// Poland’s mark, steadied like the Austrian krone and the Hungarian korona. The rate it opened at (10
	// to 10.25 million) isn’t the one it settled at, so there is no rate field.
	ended(
		'X-PLM',
		'1924-01-08',
		'peg',
		'B',
		'The inflation was stopped: the state loan bank was told to sell foreign money at fixed prices without limit. The mark then held steady until the złoty replaced it in April, at 9.33 million marks to the dollar.',
		[
			b(
				'nbp-wp-366',
				14,
				'Grabski instructed the PKKP to support the exchange rate of the Polish mark by selling foreign currencies at fixed prices in unlimited amounts',
				'until the Bank Polski was established in April',
				'equivalent to 9.329 million Polish marks to the dollar'
			)
		]
	),
	// Italy before its union. Naples dropped gold as the Netherlands did in 1847 (R-116).
	ended(
		'X-ITN',
		'1818-04-20',
		'standard',
		'B',
		'The new united kingdom dropped gold as money: by law the silver ducat was the only measure of value, and gold coins passed at the market’s price.',
		[
			b(
				'chiaruttini-2018-lira',
				3,
				'privates could freely trade gold – which was not legal tender – at its market value'
			),
			d(
				'metrologia-napoli',
				'legge di riforma borbonica del 20 aprile 1818, che statuì l’ultimo sistema monetario del regno',
				'non era vietato l’aggio del cambio dell’oro in argento e viceversa'
			),
			d(
				'bancaditalia-cronologia',
				'si ritorna nel 1818 al monometallismo argenteo pre-decimale con il ducato quale moneta di conto'
			)
		]
	),
	ended(
		'X-XFL',
		'1815',
		'standard',
		'B',
		'The restored Grand Duchy dropped gold, which the French franc had paired with silver: the silver lira was its only standard, and older coins went on without being legal tender.',
		[
			d(
				'bancaditalia-cronologia',
				'Nel Granducato di Toscana si sceglie un monometallismo argenteo puro incentrato sulla lira toscana d’argento decimale, mentre le monete preesistenti circolano senza corso legale'
			)
		]
	),
	ended(
		'X-XVL',
		'1807',
		'peg',
		'B',
		'Napoleon’s Kingdom of Italy set the old lira at 0.5116 of its own Italian lira. The old one stayed in use beside it.',
		[
			bookText('shaw-1895', [
				'the Venetian lira was computed at .5116 of the Italian, i.e. 51.16 centesimi',
				'the Venetian lira did not totally thereupon disappear from use'
			]),
			b(
				'pegrari-brescia',
				267,
				'La tariffa del 1807 indica il valore della lira di piccoli, o lira veneziana, in lire italiane 0,5116'
			)
		]
	),
	ended(
		'X-ITV',
		'1823-11-01',
		'peg',
		'B',
		'A patent put the new lira into use at a third of an Austrian florin. It was worth 87 centesimi of the Italian lira it replaced.',
		[
			d(
				'itwiki-lira-austriaca',
				'entrò in circolazione solo il 1º novembre 1823, quando con una patente sovrana Francesco I definì la nuova moneta',
				'corrispondevano ad ⅓ di fiorino austriaco',
				'gli 87 centesimi della lira austriaca'
			)
		]
	),
	ended(
		'X-ITV',
		'1848',
		'inconvertible',
		'B',
		'In the year of revolutions, the payment of banknotes in coin was suspended by decree. Paper money spread.',
		[
			d(
				'bancaditalia-cronologia',
				'Si decreta la sospensione della convertibilità nel Regno di Sardegna e nel Lombardo-Veneto; ciò conduce a una maggiore diffusione della carta moneta'
			)
		]
	),
	// “After the 24th June”. Sterling replaced the scudo at the same rate from 25 December.
	ended(
		'X-MTS',
		'1825-06-25',
		'peg',
		'B',
		'British coins were let pass after 24 June, at 1s. 8d. to the scudo: 12 scudi to the pound.',
		[
			b(
				'chalmers-1893',
				312,
				'On the 9th of June 1825 the Governor of Malta proclaimed the rates in Maltese currency at which the British coins should pass current after the 24th June'
			),
			b('chalmers-1893', 310, 'The ratings of 1825 assumed its sterling value as')
		],
		{ rate: 12, against: 'GBP' }
	),
	// The Azores, where the law valued the British sovereign as Portugal’s did in 1854 (R-116).
	ended(
		'X-PTI',
		'1830-03-16',
		'peg',
		'B',
		'A decree made the British sovereign legal tender at 5,175 réis of island money (4,150 of Portugal’s). This was suspended in November 1833.',
		[
			b(
				'sousa-unificacao-monetaria',
				8,
				'O decreto de 16 de Março de 1830 deu curso legal ao soberano sendo o seu valor de 4150 em moeda forte e de 5175 em moeda fraca',
				'em 16 de Novembro de 1833 foi suspenso o curso forçado aos soberanos de ouro'
			)
		],
		{ rate: 5175, against: 'GBP' }
	),
	ended(
		'X-PTI',
		'1859-04-16',
		'peg',
		'B',
		'A law made the British sovereign legal tender again, at 5,600 réis of island money.',
		[
			b(
				'sousa-unificacao-monetaria',
				8,
				'A Lei de 16 de Abril de 1859 declara que os soberanos de ouro teriam curso legal nos Açores pelo valor de 5 600 réis'
			)
		],
		{ rate: 5600, against: 'GBP' }
	),
	// Wallachia.
	ended(
		'X-ROW',
		'1831-07-13',
		'peg',
		'B',
		'The Organic Regulation fixed what coins were worth in lei: 31½ to the gold ducat and 2¼ to the Austrian silver 20 kreuzer.',
		[
			w(
				'United Principalities romanat',
				'The gold ducat was equivalent to 31 lei and 20 parale, and the Austrian 20 kreutzer silver coin was equivalent to 2 lei and 10 parale'
			),
			w('Regulamentul Organic', 'on 13 July 1831 (July 1, OS) in Wallachia')
		]
	),
	ended(
		'ALK',
		'1947',
		'peg',
		'A',
		'The new lek was set at 50 to the US dollar, in July.',
		[
			b(
				'bank-of-albania-history',
				88,
				'Kursi i këmbimit të valutave të huaja në lekë u caktua për 1 dollar amerikan 50 lekë'
			)
		],
		{ rate: 50, against: 'USD' }
	),
	// The National Bank's official rate. The day is the first of its lists at the new rate; the lists
	// are in the page's chart, so a second source gives the rate in its text (R-125's report).
	ended(
		'YUN',
		'1992-01-26',
		'devaluation',
		'A',
		'Devalued, from 13 to 65 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1992-01-25 13 20.9559',
				'1992-01-26 65 104.7799'
			),
			d(
				'kursna-yu',
				'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency'
			),
			d('sudskivestak-devalvacije', 'Devalvacije dinara', '26. januar 1992. 104,78 65,00')
		],
		{ rate: 65, against: 'DEM' }
	),
	ended(
		'YUN',
		'1992-02-04',
		'devaluation',
		'A',
		'Devalued again, from 65 to 84.2 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1992-02-01 65 105.0462',
				'1992-02-04 84.2 135.35149999999999'
			),
			d(
				'kursna-yu',
				'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency'
			),
			d('sudskivestak-devalvacije', 'Devalvacije dinara', '4. februar 1992. 104,14 84,20')
		],
		{ rate: 84.2, against: 'DEM' }
	),
	ended(
		'YUN',
		'1992-04-14',
		'devaluation',
		'A',
		'Devalued, from 85 to 200 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1992-04-11 85 137.89519999999999',
				'1992-04-14 200 328.49930000000001'
			),
			d(
				'kursna-yu',
				'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency'
			),
			d(
				'kunalipa-srj',
				'od 14.4. do 31.6.1992. fiksni tečaj 1 DEM = 200 dinara',
				'14.4.1992. 328,50 200,00'
			)
		],
		{ rate: 200, against: 'DEM' }
	),
	ended(
		'YUR',
		'1992-07-01',
		'devaluation',
		'A',
		'Devalued as the new dinar of ten old ones began: 130.91 to the Deutsche Mark, where the old rate of 200 would have been 20.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1992-06-30 200 305.69929999999999',
				'1992-07-01 130.906892 200'
			),
			d(
				'kursna-yu',
				'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency',
				'01/07/1992 10:1dinar (July 1992-Sept 1993) 200.00 130.91'
			)
		],
		{ rate: 130.91, against: 'DEM' }
	),
	ended(
		'YUR',
		'1992-11-17',
		'devaluation',
		'A',
		'Devalued, from 200 to 750 dinars to the US dollar.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1992-11-14 126.86301899999999 200',
				'1992-11-17 475.37447600000002 750'
			),
			d(
				'kursna-yu',
				'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency'
			),
			d(
				'kunalipa-srj',
				'od 1.7. do 14.11.1992. fiksni tečaj 1 USD = 200 dinara',
				'17.11.1992. 750,00 475,37'
			)
		],
		{ rate: 750, against: 'USD' }
	),
	ended(
		'YUR',
		'1993-04-11',
		'devaluation',
		'A',
		'The fixed rate of 750 to the US dollar given up: devalued, from 464 to 29,716 dinars to the Deutsche Mark, and lowered almost daily from then on.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1993-04-10 464.30898999999999 750',
				'1993-04-11 29716 48000'
			),
			d(
				'kursna-yu',
				'Official rate lists of the National Bank of Yugoslavia · middle rate per 1 unit of foreign currency'
			),
			d(
				'kunalipa-srj',
				'13.4.1993. devalvacija i prestanak fiksnog tečaja',
				'13.4.1993. 48.480,00 29.716,00'
			)
		],
		{ rate: 29716, against: 'DEM' }
	),
	ended(
		'YUR',
		'1993-06-17',
		'devaluation',
		'A',
		'Devalued ninefold in a day, from 70,773 to 667,555 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1993-06-16 70773 115084',
				'1993-06-17 667555 1100000'
			)
		],
		{ rate: 667555, against: 'DEM' }
	),
	ended(
		'YUR',
		'1993-07-24',
		'devaluation',
		'A',
		'Devalued nearly sixfold, from 1,406,069 to 7,986,828 dinars to the Deutsche Mark, after three weeks at one rate to the US dollar.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1993-07-03 1413624 2394259',
				'1993-07-23 1406069 2394259',
				'1993-07-24 7986828 13600000'
			)
		],
		{ rate: 7986828, against: 'DEM' }
	),
	ended(
		'X-YUO',
		'1993-11-10',
		'devaluation',
		'A',
		'Devalued 75-fold in a day, from 5,549 to 416,170 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1993-11-09 5548.84 9372.02',
				'1993-11-10 416170.29 700000'
			)
		],
		{ rate: 416170.29, against: 'DEM' }
	),
	ended(
		'YUM',
		'1994-01-24',
		'peg',
		'A',
		'The new dinar was introduced at par with the Deutsche Mark, which ended the hyperinflation.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1994-01-22 13373454 23257826',
				'1994-01-24 1 1.7391000000000001'
			),
			d(
				'kursna-yu',
				'The new dinar was introduced at 1 DEM = 1 dinar. The rate held until 26/11/1995, when it was set at 3.30 dinars, and from 02/04/1998 it was 6.00 dinars'
			)
		],
		{ rate: 1, against: 'DEM' }
	),
	ended(
		'YUM',
		'1995-11-26',
		'devaluation',
		'A',
		'Devalued, from 1 to 3.3 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1995-11-25 1 1.4123000000000001',
				'1995-11-26 3.3 4.6605999999999996'
			),
			d(
				'kursna-yu',
				'The new dinar was introduced at 1 DEM = 1 dinar. The rate held until 26/11/1995, when it was set at 3.30 dinars, and from 02/04/1998 it was 6.00 dinars'
			)
		],
		{ rate: 3.3, against: 'DEM' }
	),
	ended(
		'YUM',
		'1998-04-02',
		'devaluation',
		'A',
		'Devalued, from 3.3 to 6 dinars to the Deutsche Mark.',
		[
			d(
				'nbs-official-1990-2001',
				'Датум важења DEM/RSD USD/RSD',
				'1998-04-01 3.3 6.1132999999999997',
				'1998-04-02 6 11.085000000000001'
			),
			d(
				'kursna-yu',
				'The new dinar was introduced at 1 DEM = 1 dinar. The rate held until 26/11/1995, when it was set at 3.30 dinars, and from 02/04/1998 it was 6.00 dinars'
			)
		],
		{ rate: 6, against: 'DEM' }
	),
	ended(
		'X-YUA',
		'1931-05-13',
		'peg',
		'B',
		'A law put the dinar on gold, at 10.96 to the old gold dinar.',
		[b('lon-yearbook-1932-33', 264, 'Yugoslavia: 13.V.1931 (1 old dinar = 10.96 new dinars)')]
	),
	ended(
		'X-YUA',
		'1932',
		'devaluation',
		'B',
		'From October, foreign money cost a premium of 20% over the official rate, in trade outside clearing agreements.',
		[
			b(
				'lon-yearbook-1934-35',
				222,
				'the National Bank fixed, in X/32, a premium of 20 % on foreign exchange'
			)
		]
	),
	ended(
		'X-YUA',
		'1933',
		'devaluation',
		'B',
		'The premium on foreign money was raised to 28½% in January, for every country: the dinar was worth 22.2% less than its parity.',
		[
			b(
				'lon-yearbook-1934-35',
				222,
				'In 1/33, the premium was raised to',
				'which corresponds to a depreciation of 22.2 %'
			)
		]
	),
	ended(
		'X-YUA',
		'1939',
		'peg',
		'B',
		'Pegged to the US dollar instead of sterling, at 55 to the dollar, at the end of August.',
		[
			b(
				'bis-ar-1940',
				34,
				'At the end of August the dinar was detached from sterling and linked to the dollar at a rate of Din. 55 to the dollar'
			)
		],
		{ rate: 55, against: 'USD' }
	),
	ended(
		'X-RSO',
		'1941-05-29',
		'peg',
		'B',
		'The ordinance that began the occupation’s dinar valued it at 0.017921 g of gold, so 20 to the Reichsmark; the Yugoslav dinar had been at 17.82.',
		[
			d(
				'geldscheine-serbien',
				'In Serbien wurde durch Verordnung vom 29. Mai 1941 als neue Währungseinheit der Serbische Dinar',
				'Auf dem Papier entsprach er 0,017921 g Feingold',
				'1 RM = 20 Serbische Dinara'
			),
			b(
				'bis-ar-1942',
				25,
				'At the new parity the Reichsmark became equal to Din. 20 (and Kunas 20) instead of Din. 17.82 as previously'
			)
		],
		{ rate: 20, against: 'X-DER' }
	),
	ended(
		'X-HRN',
		'1941-07-07',
		'peg',
		'B',
		'A decree set the kuna’s value in gold, which made 20 a Reichsmark.',
		[
			b(
				'bis-ar-1942',
				25,
				'At the new parity the Reichsmark became equal to Din. 20 (and Kunas 20)'
			),
			b(
				'bis-ar-1942',
				24,
				'In July 1941 the gold contents of both the new Serbian dinar and the new kuna in Croatia were fixed'
			),
			b(
				'matic-2023',
				109,
				'Zakonska odredba od 7. srpnja 1941.',
				'1 kuna odgovara vrijednosti od 17,921 miligrama čistoga zlata'
			)
		],
		{ rate: 20, against: 'X-DER' }
	),
	ended(
		'HRD',
		'1993-10-22',
		'float',
		'A',
		'The rate was left to the market: an interbank market replaced the rate the National Bank set.',
		[
			b(
				'imf-areaer-1994',
				136,
				'An interbank market in which the exchange rates are determined by market conditions was introduced'
			)
		]
	),
	ended(
		'MKN',
		'1992-04-26',
		'peg',
		'B',
		'The new denar was pegged at 360 to the Deutsche Mark.',
		[
			w(
				'Macedonian denar',
				'The denar was introduced with a fixed exchange rate of 360 denars to the Deutsche Mark'
			)
		],
		{ rate: 360, against: 'DEM' }
	),
	ended(
		'MKN',
		'1992',
		'devaluation',
		'B',
		'Devalued twice, in October, when it was pegged to a basket of currencies instead, and in December.',
		[
			w(
				'Macedonian denar',
				'There was a devaluation in October 1992 and change to the basket peg, new devaluation in December 1992'
			)
		]
	),
	// Belarus. Its peg was the central bank's practice, not a law.
	ended(
		'BYB',
		'1995',
		'peg',
		'B',
		'Held at 11,500 to the US dollar through the year. The rate had hardly moved since January.',
		[
			d('nbrb-usd-1995', '"Date":"1995-04-05T00:00:00","Cur_OfficialRate":11500.00'),
			d(
				'kommersant-1996-01-18',
				'с января 1995 года фактически не менялся и держался на отметке 11 500 бел. руб./$'
			)
		],
		{ rate: 11_500, against: 'USD' }
	),
	ended(
		'BYB',
		'1996-01-17',
		'peg',
		'B',
		'The fixed rate replaced by a band of 11,300 to 13,100 to the US dollar, whose upper limit was later raised.',
		[
			b(
				'imf-areaer-1998',
				84,
				'managed within an exchange rate band established in January 1996 with a fixed upper limit through mid-1996 of Rbl 13,100 per dollar'
			),
			d(
				'kommersant-1996-01-18',
				'Вчера президент Белоруссии Александр Лукашенко ввел собственный валютный коридор',
				'11 300-13 100 бел. руб./$'
			)
		]
	),
	ended(
		'BYB',
		'1997-02-03',
		'float',
		'A',
		'The official and market rates unified, and the rate left to supply and demand under a managed float.',
		[
			b(
				'imf-areaer-1997',
				79,
				'The rates were reunified on February 3, 1997',
				'After the reunification of the rates, the rate has been established on the basis of supply and demand and the inflation rate'
			)
		]
	),

	ended(
		'BAD',
		'1992-08-17',
		'peg',
		'B',
		'Its new notes came out, at an official 350 to the Deutsche Mark. The black market in Tuzla asked 500.',
		[
			d(
				'infobiro-male-ratne-novine-1992',
				'čije je puštanje u opticaj najavljeno za danas (ponedjeljak, 17. avgusta)',
				'35.000 BH-dinara za 100 DM'
			),
			d(
				'infobiro-front-slobode-1992',
				'35.000 dinara za 100 njemačkih marki',
				'stotinu maraka plaćalo 50.000 bosanskih dinara'
			),
			d('goodhart-1995', 'pegged to the German mark at 350 to 1 (Reuters, 15 August 1992)'),
			b('schrotenboer-2014', 92, '17-8-1992 350 580.23')
		],
		{ rate: 350, against: 'DEM' }
	),
	// The National Bank's official rates, from Kreso (1997) through a thesis. They replaced Liganda's two
	// pegs of 1993 (30,000 and 650,000), which name no source and don't fit them (R-125's report). Only the
	// first step and the two that more than doubled the mark's price are marked.
	ended(
		'BAD',
		'1992-10-22',
		'devaluation',
		'B',
		'The first of many devaluations: the official rate went from 350 to 550 to the Deutsche Mark.',
		[b('schrotenboer-2014', 92, '22-10-1992 550 777.99')],
		{ rate: 550, against: 'DEM' }
	),
	ended(
		'BAD',
		'1993-02-08',
		'devaluation',
		'B',
		'The official rate went from 892 to 2,240 to the Deutsche Mark, the steepest of nine steps that year. By May it was 10,000, but a Tuzla newspaper counted 30,000.',
		[
			b('schrotenboer-2014', 92, '4-1-1993 892', '8-2-1993 2,240 3,684.80', '3-5-1993 10,000'),
			d('infobiro-front-slobode-1993', 'košta 0,20 DM ili prema sadašnjem kursu 6.000 dinara')
		],
		{ rate: 2240, against: 'DEM' }
	),
	// C: the table has nothing between 30 August and this, so the rate may have changed before it.
	ended(
		'BAD',
		'1994-01-01',
		'devaluation',
		'C',
		'Officially 120,000 to the Deutsche Mark, from 35,000 at the end of August. Regions had set rates of their own in between, from 65,000 to 450,000. By June it was 650,000.',
		[
			b(
				'schrotenboer-2014',
				92,
				'30-8-1993 35,000',
				'1-1-1994 120,000 204,480.00',
				'1-6-1994 650,000'
			),
			d(
				'infobiro-oslobodjenje-1993',
				'kurs marke u tuzlanskoj regiji bio 65 hiljada za marku, u zeničkoj je bio 450 hiljada'
			)
		],
		{ rate: 120_000, against: 'DEM' }
	),
	ended(
		'BAN',
		'1994-07-15',
		'peg',
		'A',
		'The new dinar was pegged at 100 to the Deutsche Mark from its start.',
		[
			b(
				'imf-areaer-1996',
				63,
				'which has been pegged to the deutsche mark at BDin 100 per DM 1 since its introduction in July 1994'
			),
			d('liganda-ba', '15.07.1994 Fixed German Mark at 1 : 100')
		],
		{ rate: 100, against: 'DEM' }
	),

	// Milan. Calling the coins down left more silver in the lira of account. Gian Galeazzo's edict of
	// January 1391, which called them up by a third, was withdrawn within weeks and is left out.
	ended(
		'X-ITM',
		'1400-03-01',
		'revaluation',
		'B',
		'Gian Galeazzo Visconti called down his new silver coins, the twelve-denaro piece to 8 denari, so a lira held more silver.',
		[
			d(
				'itwikisource-motta-1893',
				'a die lune que erit prima dies mensis Martij proxime venientis inclusive in antea, predicte monete nostre nove non curant nec cursum habeant nisi ad computa inferius limitata',
				'duodesini pro imperialibus octo'
			),
			d('itwikisource-mulazzani-dizionario', 'che è quanto a dire, sinonimo di soldo')
		]
	),
	ended(
		'X-ITM',
		'1436-10-24',
		'revaluation',
		'B',
		'Filippo Maria Visconti’s new money: a ducat was to pass for 40 new soldi in place of 60 old. The duke’s officers still listed it at 64 soldi for 1442.',
		[
			d(
				'itwikisource-motta-1893',
				'effectualiter ducatus reductus intelligatur ad soldos sexaginta monetae antiquae, qui facient soldos quadraginta monetae novae'
			),
			d('itwikisource-motta-1894', 'Mccccxlij lib. iij sol. iiij')
		]
	),
	ended(
		'X-ITM',
		'1465-10-31',
		'revaluation',
		'B',
		'Gold and silver coins called down: the Venetian ducat from 82 soldi to 65, the two-soldo grosso to 21 denari. By September 1467 the ducat was back at 82.',
		[
			d(
				'itwikisource-motta-1893',
				'Ducati dela testa ducali et venetiani boni de peso libre quatro, soldi dui imperiali per caduno',
				'Primo ducati veneti justi et gravis ponderis pro libr. iij sol. V. imper. pro singulo',
				'solummodo pro soldo uno et denariis novem imper. pro singulo'
			),
			d('itwikisource-motta-1894', 'El ducato de la testa ducale et venetiano bono lib. iiij s. ij')
		]
	),
	// Argelati's tables of the edicts. The ducatone's row has 1662 for the first, a misprint: the tables of
	// the filippo, the genovina, the Spanish real and the Roman testone all have 22 July 1665.
	// The tables are Ignazio Tadisi's, of 1736 (R-125's report).
	// C: the governor's printed edicts have no coin edict of 1665, so the tables stand alone.
	// The old values are Sitoni's, from the edicts he names. The tables of 1736 (R-125) are not used for 1665.
	ended(
		'X-ITM',
		'1672-09-23',
		'devaluation',
		'A',
		'The silver ducatone was allowed at up to 7 lire 5 soldi, from 5 lire 15, and the filippo at 6 lire 10, from 5 lire 6. Coins had long passed for more. Tables of 1736 put most of the rise in 1665, but no edict of that year has been found.',
		[
			b(
				'gridario-osuna-1672',
				81,
				'Et perche si riconosce eccessiuo il valore, à che è giunto il corso delle monete d’oro',
				'Il Filippo, ò sia Carlo di giusto peso à lire 6. 10. moneta comesopra',
				'Il Ducatone di Milano, Venetia, Parma, Piacenza, Sauoia, e Mantoua di giusto peso lire 7. 5. moneta come sopra'
			),
			b('gridario-osuna-1672', 83, '23. Settembre 1672'),
			b(
				'argelati-1750-2-sitoni',
				33,
				'1637. 8. Genaro per Grida',
				'Ducatone d’argento di Milano in peso di onze una',
				'novamente stampato - - - - - lire 5. ſs.15.'
			),
			b(
				'argelati-1750-2-sitoni',
				34,
				'1657 29. Giugno per Grida',
				'Filippi d’argento di Milano per Grida a fol 26. - - lire 5. ſs. 6.'
			)
		]
	),
	ended(
		'X-ITM',
		'1678-04-02',
		'devaluation',
		'A',
		'The silver filippo was called up from 6 lire 10 soldi to 7 lire, at first provisionally. That stayed its official value until 1729.',
		[
			b('gridario-ligne-1678', 119, 'Et il Filippo, ò sij Carlo di giuſto peſo à lire ſette'),
			b('gridario-ligne-1678', 120, 'Dat. in Milano li 2. d’Aprile 1678'),
			b(
				'argelati-1750-2',
				221,
				'1672 23. Settembre - - - l. 6. 10.',
				'1678. 2. Aprile - - - - l. 7.',
				'1729. 16. Luglio'
			)
		]
	),
	// Mulazzani's other figures are for sample years, not the dates of the edicts.
	ended(
		'X-ITM',
		'1778',
		'devaluation',
		'B',
		'Maria Theresa’s coinage reform: a new lira with 67.7 grains of pure silver, against 69.8 before.',
		[
			d(
				'itwikisource-mulazzani-1888',
				'la Lira Imperiale corrispose a Grani 69,766 d’argento puro',
				'Col sistema monetario di questo anno 1778 si creò la Lira Nazionale Milanese',
				'conteneva di Argento puro Grani 67,712'
			)
		]
	),

	// Latvia, three months before the lats at the same gold value.
	ended(
		'X-LVU',
		'1922-05-05',
		'peg',
		'B',
		'The state gave gold for roubles: 50 to the gold franc of 0.2903226 g, about where the rate had settled.',
		[
			d(
				'vestnesis-44852',
				'1 zelta franks = 0,2903226 g tīra zelta',
				'Saskaņā ar Kredīta departamenta 1922. gada 5. maija rīkojumu katrs, kas vēlējās, varēja dabūt pret 50 Latvijas rubļiem tik daudz zelta, cik tā bija vienā zelta frankā'
			)
		],
		// Roubles to a troy ounce of fine gold.
		{ rate: (50 * 31.1034768) / 0.2903226, against: 'XAU' }
	),

	// Malta, whose pound was sterling’s equal.
	ended(
		'MTP',
		'1949-09-18',
		'devaluation',
		'A',
		'Devalued with sterling, from 0.248 to the US dollar.',
		[b('imf-pr-1949-09', 2, 'Maltese Pound', '0.357143')],
		{ rate: 0.357143, against: 'USD' }
	),
	// Before 1800: legal cuts in the silver of a coin whose value in account stayed the same, or a coin
	// raised in account. No rate: none is against another currency of the app.
	ended(
		'X-ESB',
		'1640',
		'devaluation',
		'B',
		'At the start of the Reapers’ War the silver real was raised from 2 sous to 2⅓.',
		[
			b(
				'feliu-1991',
				459,
				"va ser elevat oficialment a 2.33 sous a l'inici de la guerra de Separació"
			),
			b('feliu-1991', 461, 'quan el 1640 el ral fou valorat en 2.33 sous')
		]
	),
	ended(
		'X-ESB',
		'1654',
		'devaluation',
		'B',
		'After the Reapers’ War the silver real was set at 3½ sous; it had been 2⅓ at the start. In the market it had reached ten in 1653.',
		[
			b(
				'feliu-1991',
				459,
				"va ser elevat oficialment a 2.33 sous a l'inici de la guerra de Separació i a 3.5 al final d'aquesta (1654)"
			)
		]
	),
	ended(
		'X-ESB',
		'1674',
		'devaluation',
		'B',
		'Barcelona began to strike a lighter silver real, agreed on in 1673, still at 3½ sous.',
		[
			b(
				'mateos-royo-2011',
				223,
				'Se acordó así bajo Carlos II en 1673 la acuñación de una nueva pieza de plata',
				'(1674-77, 1682, 1693)'
			),
			b('feliu-1991', 459, 'es donaria un valor de tres sous i mig')
		]
	),
	ended(
		'X-ESV',
		'1522',
		'devaluation',
		'B',
		'The silver real of 18 diners was made lighter: 88 to the marc.',
		[
			b(
				'mateos-royo-2011',
				212,
				'reducir el peso del dieciocheno fijado en 1480 un 25,25% en 1522',
				'sin alterar su valor nominal de 18 dineros'
			),
			b('feliu-1991', 462, '1522, 1554, 1609')
		]
	),
	ended(
		'X-ESV',
		'1554',
		'devaluation',
		'B',
		'The silver real of 18 diners was made lighter again: 91 to the marc instead of 88.',
		[
			b('feliu-1991', 463, "1554, amb una nova rebaixa de l'ordre del 4.7%"),
			b('mateos-royo-2011', 212, 'frente al emitido desde 1554')
		]
	),
	ended(
		'X-ESV',
		'1610',
		'devaluation',
		'B',
		'Philip III made the silver real of 18 diners lighter: 103 to the marc instead of 91.',
		[b('mateos-royo-2011', 212, 'Felipe III rebajó en 1610 el peso del dieciocheno')]
	),
	ended(
		'X-ESV',
		'1682',
		'devaluation',
		'B',
		'Charles II made the silver real of 18 diners lighter: 110 to the marc or a little more.',
		[
			b(
				'mateos-royo-2011',
				216,
				'Carlos II rebajó en 1682 un 8,13% y un 10,53% en 1693 el peso del dieciocheno'
			)
		]
	),
	ended(
		'X-ESV',
		'1693',
		'devaluation',
		'B',
		'Charles II made the silver real of 18 diners lighter again: 115 to the marc.',
		[
			b(
				'mateos-royo-2011',
				216,
				'Carlos II rebajó en 1682 un 8,13% y un 10,53% en 1693 el peso del dieciocheno'
			)
		]
	),
	ended(
		'X-ESV',
		'1733',
		'devaluation',
		'B',
		'Castile’s silver real was raised from 30 diners to 32, so that a diner was worth two maravedís.',
		[
			b(
				'feliu-1991',
				464,
				"es va fer coincidir el diner valencià amb l'ochavo",
				"una rebaixa del 6.66% de l'equivalent plata de la moneda valenciana de compte"
			)
		]
	),
	ended(
		'X-ESY',
		'1562',
		'devaluation',
		'B',
		'The silver real of 2 sous was made lighter: 102 to the marc instead of 96.',
		[b('feliu-1991', 464, "talla que s'incrementaria fins a 102 el 1562 i 115 el 1600")]
	),
	ended(
		'X-ESY',
		'1600',
		'devaluation',
		'B',
		'The silver real of 2 sous was made lighter again: 115 to the marc instead of 102.',
		[b('feliu-1991', 464, "talla que s'incrementaria fins a 102 el 1562 i 115 el 1600")]
	),
	ended(
		'X-DEA',
		'1454',
		'devaluation',
		'B',
		'The raderalbus, the heavier silver coin in use at Cologne, was officially devalued.',
		[
			b(
				'metz-1991',
				66,
				'the raderalbus was also officially devalued on two occasions: namely, in 1454 and 1511'
			)
		]
	),
	ended(
		'X-DEA',
		'1511',
		'devaluation',
		'B',
		'The raderalbus was officially devalued again, in a currency reform that Düren, Jülich and Koblenz shared.',
		[
			b(
				'metz-1991',
				66,
				'the raderalbus was also officially devalued on two occasions: namely, in 1454 and 1511',
				'The currency reform of 1511 was carried out not only in Cologne, but also in Düren, Jülich and Koblenz'
			)
		]
	),
	ended(
		'MTP',
		'1967-11-18',
		'devaluation',
		'B',
		'Devalued with sterling, from 0.357143 to the US dollar: the two stayed at par. The IMF agreed the same rate as Malta’s first par value in 1969.',
		[
			b('imf-ar-1968', 39, 'The 14.3 per cent devaluation of the pound sterling on November 18'),
			b('imf-ar-1970', 135, 'This did not involve any change in the existing rate of exchange')
		],
		{ rate: 0.416667, against: 'USD' }
	)
];
