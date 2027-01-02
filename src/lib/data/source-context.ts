/**
 * Where each source is used, and how much confidence the app gives it, for the Sources panel
 * (docs/spec.md §6.3). Lineage citations get their context from the links themselves.
 */
import type { SourceId, Tier } from '#lib/domain/types.js';

export type SourceGroup = 'rates' | 'catalog' | 'map' | 'fx' | 'assets' | 'prices' | 'lineage';

export const GROUPS: { id: SourceGroup; title: string; blurb: string }[] = [
	{ id: 'rates', title: 'Current exchange rates', blurb: 'Fetched live when the page opens.' },
	{
		id: 'catalog',
		title: 'Currency catalog',
		blurb: 'Which currencies exist, and where and when.'
	},
	{
		id: 'map',
		title: 'Map',
		blurb: 'Borders, loaded only when the map is opened. The app simplified them all.'
	},
	{
		id: 'fx',
		title: 'Historical exchange rates',
		blurb: 'Annual average rates against the US dollar, for pinned years.'
	},
	{
		id: 'assets',
		title: 'Digital asset prices',
		blurb: 'Daily closing prices in US dollars, loaded only when one of these assets is chosen.'
	},
	{
		id: 'prices',
		title: 'Price indices',
		blurb: 'Consumer prices, for moving amounts through time.'
	},
	{
		id: 'lineage',
		title: 'Currency changes',
		blurb: 'Redenominations and replacements, with the ratio each source fixes.'
	}
];

/**
 * `tier` is the confidence values from the source get (TIER_INFO); `tierNote` says where it
 * differs. Sources of imagery rather than data (flags) have no tier.
 */
export const CONTEXT: Record<
	SourceId,
	{ group: SourceGroup; context: string; tier?: Tier; tierNote?: string }
> = {
	frankfurter: {
		group: 'rates',
		tier: 'A',
		context: 'Primary source of current rates: a blend of about 110 central banks’ reference rates.'
	},
	fawazahmed0: {
		group: 'rates',
		tier: 'B',
		context:
			'Fallback for current rates when Frankfurter is unavailable or lacks a currency. Its upstream sources are undocumented.'
	},
	'coin-metrics': {
		group: 'assets',
		tier: 'B',
		tierNote:
			'C for the average of a month or a year. D for today, where the last close is over a week older than the other rates.',
		context:
			'Closing prices of Bitcoin, Ether, Dogecoin, Litecoin, XRP, Solana, USD Coin and Tether, each day at 00:00 UTC of the next. Coin Metrics Community Data, licensed CC BY-NC 4.0: non-commercial use only. Averages and cross rates are worked out by ChronoFX.'
	},
	'rate-sudan-parallel-usd': {
		group: 'rates',
		tier: 'C',
		context:
			'Current rate of the Sudanese pound only: the midpoint of buy and sell quotes on the parallel market, which the site collects from informants and calls indicative. The official rate, which the other sources give, was a twentieth of it in December 2026. Used if no more than three days old.'
	},
	'wfp-market-rates': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on the market in Malawi, Yemen (Aden), South Sudan and Libya (Tripoli), from the World Food Programme’s monthly survey, because the other sources give only the official rate. Also used for the Sudanese pound when Rate Sudan can’t be reached. Used for up to 100 days from the figure’s own date; after that the official rate is shown.'
	},
	'fews-market-rates': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on the markets of Somalia, and of Somaliland in its own shilling, from the monthly survey by Somalia’s food-security unit (FSNAU) and FEWS NET, because the other sources give only the official rate. Used for up to 100 days from the figure’s own date; after that the official rate is shown.'
	},
	'wb-rtfx-somalia': {
		group: 'rates',
		tier: 'D',
		context:
			'What a dollar costs on Somalia’s markets, as the World Bank estimates it from surveys and a model. Used when the monthly survey by FSNAU and FEWS NET can’t be read. The file runs some months behind, so it is used for up to 180 days from the figure’s own date; after that the official rate is shown.'
	},
	'sl-official-rate': {
		group: 'rates',
		tier: 'C',
		context:
			'The shilling used in Somaliland, at the last official rate found. Used only when the market’s monthly rate can’t be read or is over 100 days old. It is not live, and its own date is shown.'
	},
	'prb-official': {
		group: 'rates',
		tier: 'A',
		context:
			'The rouble used in Transnistria, at the official rate of the bank that issues it; none of the other sources has it. It is read when the site is built, not live, and its own date is shown.'
	},
	'undp-eth-market': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on Ethiopia’s parallel market, because the other sources give only the official rate, about a sixth lower. It comes from the quarterly report of the UN Development Programme, as the newspaper Capital printed it. It is one figure, entered by hand, and used for up to 100 days from its own date; after that the official rate is shown.'
	},
	'wb-mmr-market': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on Burma’s parallel market, because the other sources give only the central bank’s fixed rate of 2,100 kyats, less than half of it. It is one figure from the World Bank’s report, entered by hand, and used for up to 100 days from its own date; after that the fixed rate is shown.'
	},
	'afdb-eri-market': {
		group: 'rates',
		tier: 'D',
		context:
			'Roughly what a dollar costs on Eritrea’s parallel market, because the other sources give only the official rate of about 15 nakfa. The African Development Bank says dollars cost around 40% more there, without saying when. No other source with a named origin was found, and an opposition paper claims far more. It is used until September 2027 at the latest.'
	},
	'hronikatm-market': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on Turkmenistan’s black market, because the other sources give only the official 3.5 manats, about a fifth of it. It is one figure from a news site run from exile, entered by hand, and used for up to 100 days from its own date; after that the official rate is shown.'
	},
	'asiapress-weekly': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on markets in North Korea’s northern provinces, from AsiaPress’s weekly reports by people there, because the other sources give only the official rate, about 500 times lower. Used for up to 30 days from the figure’s own date; after that the official rate is shown.'
	},
	'bcc-floating': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs at Cuba’s banks and exchange offices, at the floating rate the central bank has set for the public since 18 December 2025, because the other sources give only the fixed 24 pesos. Used for up to 30 days from the figure’s own date; after that the fixed rate is shown.'
	},
	'xjp-ve-daily': {
		group: 'rates',
		tier: 'C',
		context:
			'What a dollar costs on Venezuela’s parallel market, as DolarToday and EnParaleloVzla publish it, because the other sources give only the official rate. Used for up to 30 days from the figure’s own date; after that the official rate is shown.'
	},
	'event-dajokan-nisshi-1869-81': {
		group: 'lineage',
		tier: 'A',
		context: 'The order of 17 August 1869 that set the Japanese mon at 10,000 to the gold ryō.'
	},
	'event-mof-japan': {
		group: 'lineage',
		tier: 'A',
		context:
			'The date the yen was left to float, 14 February 1973, from the Japanese finance ministry’s history of its policy, marked on the currency’s line.'
	},
	'event-frus-1919-v2-314': {
		group: 'lineage',
		tier: 'A',
		context:
			'The agreement of 12 April 1919 between Haiti, its bank and the United States, which made the gourde exchangeable at five to the dollar, marked on the currency’s line.'
	},
	'event-cbbelize-peg-50': {
		group: 'lineage',
		tier: 'A',
		context:
			'The day the Belize dollar was pegged to the US dollar, from the country’s central bank, marked on the currency’s line.'
	},
	'event-bob-fx-chronology': {
		group: 'lineage',
		tier: 'A',
		context:
			'The pula’s first peg to the US dollar, in 1976, from the central bank’s chronology, marked on the currency’s line.'
	},
	'event-hansard-erm-1993': {
		group: 'lineage',
		tier: 'A',
		context:
			'The Irish pound’s devaluation of 1993, from the British Treasury’s answer to a question in Parliament, marked on the currency’s line.'
	},
	'event-imf': {
		group: 'lineage',
		tier: 'A',
		context:
			'Par values agreed with the IMF from December 1946, their changes to 1973, the floats, pegs and realignments its annual reports date to 1980, and the devaluations, pegs and floats of 1980–1999 and 2011–2015 from its yearly report on exchange arrangements, and later ones from its reports on single countries, marked on the currencies’ lines in the lineage timeline. Rates per SDR in the realignment of December 1971 are turned into dollar rates by the dollar’s own rate in the same table.'
	},
	'event-bundesbank': {
		group: 'lineage',
		tier: 'B',
		context:
			'The days when some pegs began and some currencies were left to float, from the German central bank’s list of each country’s arrangement as the IMF classed it; marked on the currencies’ lines in the lineage timeline. Changes of the IMF’s label alone are left out.'
	},
	'event-central-banks': {
		group: 'lineage',
		tier: 'A',
		context:
			'Pegs, devaluations, revaluations and floats, most of them since 1990, each from the central bank or government that made the change, marked on the currencies’ lines in the lineage timeline. Where only a study, a history or a market report dates the change, the event is rated B.'
	},
	'event-world-bank': {
		group: 'lineage',
		tier: 'B',
		context:
			'Some devaluations and floats since 1997 that the World Bank’s reports on the country date, marked on the currencies’ lines in the lineage timeline.'
	},
	'event-fed-bms': {
		group: 'lineage',
		tier: 'B',
		context:
			'The dates when some changes of parity took effect, from the footnotes to its exchange-rate tables, and the Reichsmark’s gold parity of 1924, from the 1914–1941 volume’s rates for gold reserves; marked on the currencies’ lines in the lineage timeline.'
	},
	'event-schuler': {
		group: 'lineage',
		tier: 'B',
		context:
			'Pegs, devaluations, revaluations and floats of African and Asian currencies that have ended, with their dates, from an economist’s draft tables of each country’s exchange-rate arrangements and the laws behind them, marked on the currencies’ lines in the lineage timeline.'
	},
	'event-nbs-official': {
		group: 'lineage',
		tier: 'A',
		context:
			'The devaluations of the Yugoslav dinars in 1992–1998 and the peg of 1994, from the central bank’s file of official rates by the day each took effect, marked on their lines in the lineage timeline. In 1993 the rate was lowered almost daily; only the great jumps are marked.'
	},
	'event-league': {
		group: 'lineage',
		tier: 'B',
		context:
			'The returns to gold of 1925–1929, from the notes to the 1929 year-book’s exchange table, and when about thirty currencies left the gold standard in 1929–1934, from the 1934/35 year-book’s table of currency depreciation; and, from the editions to 1942/44, changes of parity in central and eastern Europe in 1931–1940 and the pegs of China and occupied China in 1935–1942, marked on their lines in the lineage timeline.'
	},
	'event-conant-1915': {
		group: 'lineage',
		tier: 'B',
		context:
			'Payments in coin suspended and resumed, and parities set in gold, before 1914, in some fifteen currencies from Austria to Japan, from a history of the banks of issue, marked on the currencies’ lines in the lineage timeline.'
	},
	'event-cannan-1919-intro': {
		group: 'lineage',
		tier: 'B',
		context:
			'The Bank of England’s suspension of payments in cash in 1797 and their return in 1821, marked on sterling’s line.'
	},
	'event-bde-estudios-66': {
		group: 'lineage',
		tier: 'B',
		context:
			'The year the Bank of Spain stopped paying its notes in gold, 1891, from its own study of Spain’s exchange crises, marked on the peseta’s line.'
	},
	'event-hubmann-jobst-maier-2020': {
		group: 'lineage',
		tier: 'B',
		context:
			'Two changes in the Austrian gulden that made no new currency here, the notes’ fixed rate to silver from 1820 and the new unit of 1858, from the central bank’s study of Austrian prices, marked on its line in the lineage timeline.'
	},
	'event-laughlin-1895': {
		group: 'lineage',
		tier: 'B',
		context:
			'The dollar’s lighter gold coin of 1834, the silver dollar dropped in 1873 and the return to payments in coin in 1879, the Latin Monetary Union’s end to silver coining in 1878, and Italy’s return to coin in 1883, from a history of bimetallism, marked on the currencies’ lines.'
	},
	'event-muhleman-1895': {
		group: 'lineage',
		tier: 'B',
		context:
			'Portugal’s gold standard of 1854, Russia’s suspension of payments in coin from 1855, Spain’s end to private silver coining in 1878 and Romania’s gold standard of 1890, from a survey of the world’s money in 1895, marked on the currencies’ lines.'
	},
	'event-willis-1901': {
		group: 'lineage',
		tier: 'B',
		context:
			'The French franc’s suspension of payments in coin in 1870, its end to silver five-franc pieces in 1876 and the end of the notes’ forced currency in 1878, marked on its line.'
	},
	'event-arnold-1937': {
		group: 'lineage',
		tier: 'B',
		context:
			'The gold value the Soviet decree of October 1922 gave the chervonets, from a history of Soviet banking and money, marked on its line in the lineage timeline.'
	},
	'event-motta-1893': {
		group: 'lineage',
		tier: 'B',
		context:
			'Decrees of the dukes of Milan on what their coins were to pass for, from a register of the mint’s documents printed in 1893, marked on the Milanese lira’s line in the lineage timeline.'
	},
	'event-gridario-ligne-1678': {
		group: 'lineage',
		tier: 'A',
		context:
			'The governor of Milan’s edict of 2 April 1678, which raised the filippo to 7 lire, marked on the Milanese lira’s line in the lineage timeline.'
	},
	'event-gridario-osuna-1672': {
		group: 'lineage',
		tier: 'A',
		context:
			'The governor of Milan’s edict of 23 September 1672, which let the ducatone pass for up to 7 lire 5 soldi, marked on the Milanese lira’s line in the lineage timeline.'
	},
	'event-mulazzani-1888': {
		group: 'lineage',
		tier: 'B',
		context:
			'The silver in the Milanese lira before and after the coinage reform of 1778, from a numismatist’s study printed in 1888, marked on its line in the lineage timeline.'
	},
	'event-infobiro': {
		group: 'lineage',
		tier: 'B',
		context:
			'The Bosnian dinar’s official rate to the Deutsche Mark when its first notes came out in August 1992, from newspapers printed during the war, marked on its line in the lineage timeline.'
	},
	'event-volpi-2019': {
		group: 'lineage',
		tier: 'B',
		context:
			'The forced currency of the notes of Tuscany’s two discount banks in 1849, from a study of the government’s debts that year, marked on the Tuscan fiorino’s line in the lineage timeline.'
	},
	'event-feliu-1991': {
		group: 'lineage',
		tier: 'B',
		context:
			'Legal changes to the silver behind the pounds of account of Catalonia, Valencia and Majorca, 1554–1733, from a study of how much metal each pound stood for, marked on their lines in the lineage timeline.'
	},
	'event-mateos-royo-2011': {
		group: 'lineage',
		tier: 'B',
		context:
			'The kings’ cuts in the silver of Valencia’s real, 1522–1693, and Barcelona’s lighter real of 1674, from a study of royal policy on silver coin in the Crown of Aragon, marked on their lines in the lineage timeline.'
	},
	'event-metz-1991': {
		group: 'lineage',
		tier: 'B',
		context:
			'The two official devaluations of the raderalbus, in 1454 and 1511, from a study of Cologne’s money of account based on its valuation lists and mint accounts, marked on the albus’s line in the lineage timeline.'
	},
	'event-shaw-1895': {
		group: 'lineage',
		tier: 'B',
		context:
			'Britain’s and the Netherlands’ changes between silver and gold (1816, 1847 and 1875), the closing of Austria-Hungary’s mints to silver in 1879 and the day Italy stopped payments in coin, 30 April 1866, from a history of currency, marked on the currencies’ lines.'
	},
	'event-subercaseaux-1922': {
		group: 'lineage',
		tier: 'B',
		context:
			'Chile’s suspensions of 1865, 1878 and 1898 and its gold peso of 1895, with their laws, marked on the peso’s line.'
	},
	'event-kemmerer-1916-text': {
		group: 'lineage',
		tier: 'B',
		context:
			'The closing of India’s mints to silver in 1893 and the Straits dollar’s sterling rate of 1906, marked on the currencies’ lines.'
	},
	definition: {
		group: 'rates',
		tier: 'A',
		context: 'The US dollar is the base, so its rate is 1 by definition.'
	},
	cldr: {
		group: 'catalog',
		tier: 'A',
		context:
			'Currency names, symbols, decimal places and which territories used which currency when.'
	},
	'flag-icons': {
		group: 'catalog',
		context:
			'Flags of current currencies whose code names their issuer (JPY: Japan). Unions without a single issuer (XOF) show the glyph badge alone.'
	},
	wikidata: {
		group: 'catalog',
		context:
			'Which Wikipedia article covers each currency (by its ISO 4217 code), symbols that CLDR lacks, and the dates of historical flags: a historical currency shows its issuer’s flag of the time only when Wikidata dates one to the currency’s last year.'
	},
	'wikimedia-commons': {
		group: 'catalog',
		context:
			'Banknote and coin pictures, and historical flags. Only freely licensed files are used; each is credited in the currency’s details.'
	},
	'museum-collections': {
		group: 'catalog',
		context:
			'Banknote and coin pictures that Commons lacks, mostly for retired currencies: museums’ own photos (Museums Victoria; Auckland Museum; the American Numismatic Society; the Võrumaa Museum through MuIS) and photographers’ and collectors’ photos on Flickr and the Internet Archive. Some are licensed for non-commercial use only (NC), which the app is; each is credited in the currency’s details, with its licence and collection.'
	},
	'wikipedia-infobox': {
		group: 'catalog',
		context:
			'Symbols that CLDR and Wikidata lack, and banknote and coin pictures, from the infobox of an article about that currency alone.'
	},
	'wb-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context:
			'First choice for annual exchange rates from 1960. Its figures for Brazil 1960–1993 are 19% too high: Brazil’s central bank is used instead.'
	},
	'wb-dec-fx': {
		group: 'fx',
		tier: 'C',
		context:
			'The World Bank’s own estimate of the rate in use, without a published method. Used where the official average was nominal, covered part of the year or mixed two units (Iran, Lebanon, Myanmar, Sudan, Syria, Venezuela, Yemen, Zimbabwe 2024), and for the latest years where none is published yet.'
	},
	'bis-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'B before 1960 (back data). C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context:
			'Annual exchange rates where the World Bank has none (sterling back to 1791), and a cross-check.'
	},
	'imf-fx': {
		group: 'fx',
		tier: 'A',
		tierNote:
			'C for official rates under exchange controls (the market rate differed); D in years when prices more than doubled.',
		context: 'Annual exchange rates for 1950–1956, returned to the units of the time.'
	},
	'fed-bms-1914-1941': {
		group: 'fx',
		tier: 'B',
		context:
			'Yearly averages in New York, transcribed from the printed table: Hong Kong 1916–1941, Turkey 1926–1939, India 1916–1918, Canada 1915–1918, Colombia 1926–1941, and the Reichsmark’s 1924 and 1941, where Clio Infra’s figures are wrong. Also single years in which Clio Infra or the BIS is 6–13% off: Belgium 1926, France 1919 and 1927, Italy 1919, Portugal 1928–1930, Spain 1936 and Finland 1940.'
	},
	seemhn: {
		group: 'fx',
		tier: 'B',
		tierNote: 'C or D for wartime and official rates; prices are B or C.',
		context:
			'Yearly averages from the central banks of south-eastern Europe: rates for Greece 1877–1914, Romania 1882–1914 and the 1940s, Bulgaria 1890–1918, Serbia 1892–1913, Albania 1927–1939 and single Ottoman and Yugoslav years, Romania’s by month from May 1945 to July 1947, and prices for Greece 1914–1941, Bulgaria 1887–1941, Romania 1921–1940 and Albania 1928–1937. Those prices don’t connect to later ones.'
	},
	'williams-1920': {
		group: 'fx',
		tier: 'B',
		context:
			'The yearly premium on gold in Argentina for 1885–1898, when its paper peso floated: what makes a paper peso’s rate out of a gold one’s.'
	},
	'phillips-1866': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for 1775–76, at par before any scale, for Continental currency in 1781, five months, and for Maryland’s pound in 1780.',
		context:
			'Continental currency, 1777–1781: Pennsylvania’s legal scale of depreciation, the dollars of the Continental bills for one Spanish dollar, month by month; the year’s mean, valued at the Spanish dollar’s silver. Also the paper pounds of Pennsylvania and Delaware in 1779 and Maryland in 1777–1780, each by its own state’s scale.'
	},
	'nj-acts-1784': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1777, where the state’s two scales differ most, and for 1780, five months.',
		context:
			'New Jersey’s paper pound, 1777–1780: the state’s own scale of January 1781 for its soldiers’ pay, paper for one in coin, month by month.'
	},
	'hening-10-1822': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1781, when the paper lost more than nine-tenths of its value.',
		context:
			'Virginia’s paper pound, 1777–1781: the state’s own scale of November 1781, paper for one in coin, month by month.'
	},
	'quiroz-2014': {
		group: 'fx',
		tier: 'D',
		context:
			'The Mesoamerican cacao bean, 1718–1735: the yearly price of a pound of cacao in Mexico City, turned into beans to the real at 320 beans to the pound, the count a witness of the time gives. It is the price of cacao as goods; no count of beans given in change was found for these years.'
	},
	'lerdo-1853': {
		group: 'fx',
		tier: 'D',
		context:
			'The Mesoamerican cacao bean in 1802 and 1819–1821: fanegas of Tabasco’s cacao landed at Veracruz and their value, in the merchants’ consulate’s yearly trade balances, 45 pesos a fanega in 1802, 55 in 1819 and 72 in 1823. The same balances give Ruiz Abreu’s prices for 1811, 1812 and 1816–1818. 1820–21 are put midway between 1819 and 1823. A wholesale price, not a count of beans given in change.'
	},
	'ruiz-abreu-1994': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1748–1761 and 1812, when cacao cost several times as much in Mexico City.',
		context:
			'The Mesoamerican cacao bean, in 39 years from 1701 to 1818: the price of Tabasco’s cacao at the port of Veracruz, turned into beans to the real at 24,000 beans to the carga, or about 44,400 to the fanega of 50 kg. It is the wholesale price of cacao as goods, not a count of beans given in change. Cacao cost more in Mexico City.'
	},
	'covarrubias-2000': {
		group: 'fx',
		tier: 'C',
		context:
			'The Mesoamerican cacao bean, 1763–1768: 160 to the real in Mexico City’s small change, from a petition of 1766 and the merchants’ reply of 1768, as Covarrubias reports them.'
	},
	'mino-2013': {
		group: 'fx',
		tier: 'C',
		context:
			'The Mesoamerican cacao bean, 1777: 128 to the real in Mexico City, from Juan de Viera’s description of the city, as Miño quotes it. His pages also give the market’s rule for turning a pound’s price into beans, used for 1718–1735, and a tax valuation of 1741, an order of magnitude.'
	},
	'zepeda-2024': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1869, carried on from the years before.',
		context:
			'The Honduran peso, 1866–1869: a decree of October 1866 made Guatemala’s silver peso legal tender at face value. Two visitors of 1867–68 found silver in use, most of it cut coin.'
	},
	'cartago-protocolos': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for 1699–1715, 1722 and 1735: single contracts, early or low, or a middle of two rates.',
		context:
			'Costa Rica’s cacao peso against the silver peso, 1699–1817: sales, some of them of enslaved people, loans, dowries, endowments and purchases of freedom that state an amount in both. Most have about 1.5 from 1755; the treasury counted two for one. The silver peso is taken as the Spanish dollar, though worn or cut coin may have passed for less.'
	},
	'hening-4': {
		group: 'fx',
		tier: 'D',
		tierNote: 'Rates fixed by law, which could differ from the market’s.',
		context:
			'Virginia tobacco in the colony’s money: the rate for witnesses’ allowances in 1732, and what the owners of burnt tobacco were paid in 1736.'
	},
	'board-of-trade-journal': {
		group: 'fx',
		tier: 'D',
		tierNote: 'One witness’s round figure.',
		context: 'Virginia tobacco in 1720, in sterling. Also what public tobacco sold for in 1705–13.'
	},
	'nelson-letters': {
		group: 'fx',
		tier: 'D',
		tierNote: 'A merchant’s memory, nearly forty years later.',
		context: 'Virginia tobacco by the hundredweight about 1731.'
	},
	'csp-bahamas': {
		group: 'fx',
		tier: 'D',
		tierNote: 'Inferred from three reports by one governor, carried over seven years.',
		context:
			'The Bahamas pound, 1722–28: the pounds of the public accounts look like pounds sterling, with the Spanish piece of eight at 4s.'
	},
	'nc-records-24': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1781–82, when the paper was close to worthless, and for 1783, in new bills.',
		context:
			'North Carolina’s paper pound, 1777–1782: the state’s own scale of 1783, paper for one in coin, month by month. Also the rating of its new bills in 1783.'
	},
	'georgia-digest-1800': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1780, five months.',
		context:
			'Georgia’s paper pound, 1777–1780: the state’s own table of 1783 for settling debts, in paper pounds for £100 in coin, day by day.'
	},
	'sc-statutes-1838': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1780, five months, and for 1783.',
		context:
			'South Carolina’s paper pound, 1778–1780: the state’s own table of 1783 for settling debts, in paper pounds for £100 in coin, month by month. Also its rating of the Spanish dollar in 1783.'
	},
	'pogrebetsky-1924': {
		group: 'fx',
		tier: 'D',
		context:
			'Kolchak’s Siberian rouble, 1919–1920: the yen’s price in it by month in Vladivostok, through the notes’ collapse, as a Harbin economist recorded it in 1924; and the Primorye rouble’s that replaced it, June to December 1920, with the credit office’s average. The Siberian rouble’s year is the mean of its months, through the yen. Also the notes of Chita, April to August 1920, and of the Far Eastern Republic, October 1920 and January to August 1921, by month against the gold rouble.'
	},
	'slave-trade-evidence-1790': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for the war years, where a standing rate is carried back, and for the middle of a range.',
		context:
			'What witnesses who knew the islands said their currencies were worth in sterling, 1789–1790: Jamaica and Barbados 140 to £100, Antigua 175, Nevis and St Christopher 160 to 187½.'
	},
	'luffman-1789': {
		group: 'fx',
		tier: 'D',
		context:
			'A house’s rent in Antigua in 1786, given in the island’s currency and, roughly, in sterling.'
	},
	'oliver-1894': {
		group: 'fx',
		tier: 'C',
		context:
			'Two public sums of Antigua given in the island’s currency and in sterling, 1790 and 1791.'
	},
	'grenada-almanac-1787': {
		group: 'fx',
		tier: 'D',
		context:
			'A printed table turning sterling into Grenada’s currency at exchanges of 65 to 80 per cent: the range in use.'
	},
	'atwood-1791': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1778–1783, which the book looks back on.',
		context:
			'Dominica’s exchange in a history of the island: 80 per cent in 1791, and 85 under the French occupation.'
	},
	'hsus-1975': {
		group: 'prices',
		tier: 'C',
		context:
			'Prices in Continental money, 1775–1780: an index of wholesale prices, which for the war years rests on Philadelphia alone.'
	},
	'hai-nyzhnyk-1998': {
		group: 'fx',
		tier: 'C',
		context:
			'The karbovanets’s fixed rate in German and Austro-Hungarian money, by the agreements of 1918.'
	},
	'hai-nyzhnyk-2013': {
		group: 'fx',
		tier: 'E',
		context:
			'The gold rouble on Ukraine’s black market in January, July and November 1919. The State Bank’s rate for Polish marks in May 1920.'
	},
	'frus-1918-russia': {
		group: 'fx',
		tier: 'B',
		context:
			'The notes issued at Archangel from late 1918, fixed at 40 roubles to the pound against sterling in London.'
	},
	'frus-1920-russia': {
		group: 'fx',
		tier: 'E',
		context:
			'What the pound cost in South Russia’s notes on four dates in 1920, as an American admiral reported it from Crimea.'
	},
	'bechhofer-1921': {
		group: 'fx',
		tier: 'E',
		context:
			'A traveller’s prices for the pound in South Russia’s notes, Christmas 1919 and early 1920.'
	},
	'hansard-1919': {
		group: 'fx',
		tier: 'D',
		context:
			'The bazaar’s rate for the rouble in the Caucasus in August 1919, as put to the Secretary of State for War.'
	},
	'buxton-1926': {
		group: 'fx',
		tier: 'E',
		context:
			'A traveller’s figure for the Georgian rouble in December 1921, when it was losing value fast.'
	},
	'wb-fsu-1995': {
		group: 'fx',
		tier: 'D',
		context:
			'The National Bank of Georgia’s official rate for the coupon in 1994, as printed by the World Bank.'
	},
	'wb-fsu-1996': {
		group: 'fx',
		tier: 'C',
		context:
			'The National Bank of Georgia’s official rate for the coupon, averaged by the month from September 1993 to September 1995, as printed by the World Bank. Exchange offices asked 39–45% more in August and September 1994, and were mostly within a fifth of it otherwise.'
	},
	'nbg-coupon-days': {
		group: 'fx',
		tier: 'C',
		context:
			'The National Bank of Georgia’s official rate for each day from 7 August 1993. August 1993 is averaged from it; the later months were checked against it.'
	},
	'skrabo-2010': {
		group: 'fx',
		tier: 'D',
		context:
			'A collector’s article on Yugoslavia’s last notes. It gives the value Croatia set for its dinar on introducing it in December 1991, in German marks, and what exchange offices asked for a mark in the months before.'
	},
	'cribb-1981': {
		group: 'fx',
		tier: 'D',
		context:
			'A historian’s study of the rival moneys of Java after 1945, from Dutch archives. It follows the Republic’s rupiah against Dutch guilders at one Jakarta money-changer’s, from its issue in October 1946 to July 1947.'
	},
	'mk-nbrm-1993': {
		group: 'fx',
		tier: 'D',
		context:
			'The central bank’s own report. It has the official rate at the start of 1993, and says the parallel one was far higher, but not by how much. 1992 is worked out from it and the first rate of April 1992.'
	},
	'imf-wp-1999-65': {
		group: 'fx',
		tier: 'D',
		context:
			'An IMF economist’s study of Georgia’s inflation. It has the monthly change in the exchange offices’ rate for the coupon from May 1993, and the gap between that rate and the official one from June 1994.'
	},
	'statesmans-1921': {
		group: 'fx',
		tier: 'D',
		context: 'The Georgian rouble’s price in sterling at the end of its fall in 1920.'
	},
	'denizet-1899': {
		group: 'fx',
		tier: 'E',
		context:
			'Guadeloupe’s franc, 1862–1882: the bank’s premium on Paris, under 1% in 1861, carried to 1883 for want of any quotation between.'
	},
	'felt-1839': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for the new emission, and for Connecticut and Rhode Island, whose money Felt’s prices are taken for.',
		context:
			'Massachusetts’s paper money. The price of silver in old tenor bills in 1740–42 and 1749, and the state’s legal scale of what its war paper was worth in coin, 1777–80. Also the new emission of 1780, the bills the states issued under Congress’s guarantee in place of the old Continental bills: at par as issued in 1780, and in 1781 by a legal scale that Felt says was kinder than the market.'
	},
	'seine-1797': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1790, at par before any table, for 1796, to 8 June only, and for the mandat.',
		context:
			'The assignat and the mandat territorial, 1791–1796: the Seine department’s official table of the value in coin of 100 paper livres, by ten or five days, drawn up in 1797 for settling private debts; the year’s mean, valued at the coin livre’s silver.'
	},
	'bls-average-prices': {
		group: 'prices',
		tier: 'C',
		context:
			'What a pound of white bread, a pound of long-grain white rice and a kilowatt-hour cost in the United States: city averages, the mean of a year’s twelve months, in years that have them all (bread and rice from 1980, electricity from 1979). Used only by “In bread”, “In rice” and “In electricity”, for dollars against dollars.'
	},
	'de-zwart-2013': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D for 1806–1810, which have no prices.',
		context:
			'What a year’s subsistence cost at the Cape of Good Hope, 1653–1835, read from the chart in Pim de Zwart’s study. He gives it in silver; it is turned back into rix-dollars by his own rates.'
	},
	'gpih-cape': {
		group: 'prices',
		tier: 'C',
		context:
			'The same basket of goods year by year, 1836–1911, from Pim de Zwart’s workbook. It is South Africa’s price index until the official one of 1912.'
	},
	'gpih-allen-london': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D before 1700.',
		context:
			'What a four-pound loaf cost in London, year by year, 1545–1914, from Robert Allen’s compilation. The kind of bread isn’t named. Used only by “In bread”, for pounds against pounds.'
	},
	'gregory-1982': {
		group: 'prices',
		tier: 'B',
		context:
			'Russia’s prices, 1885–1913: Podtiagin’s index of average retail prices of 66 goods in various regional markets, weighted by workers’ budgets, 1913 = 100, as Gregory gives it from Strumilin. It joins Arnold’s index, also 1913 = 100.'
	},
	'arnold-1937': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for 1921 and 1922, which are partly interpolated; B for the chervonets in 1923, the Moscow exchange’s official quotes.',
		context:
			'Soviet paper money, 1918–1923: Moscow’s black-market price of the gold rouble by half-year to 1921, then the official prices of the dollar and the chervonets on the first of each month, as Arnold gives them from the Commissariat of Finance’s figures; the year’s mean, at 1.9434 gold roubles to the dollar. Gold lost much less than goods, so these rates value the rouble above what it bought. Also Russia’s prices, 1913–1923 (retail, then the Labour Statistics index, 1913 = 1), monthly from 1918.'
	},
	'burdekin-weidenmier-2002': {
		group: 'prices',
		tier: 'B',
		context:
			'The Confederacy’s prices, January 1861 to April 1865: Lerner’s monthly index of commodity prices in the leading cities of the eastern Confederacy (January–March 1861 = 100), as Burdekin and Weidenmier reprint it to January 1865; February to April 1865 from Historical Statistics of the United States. Wholesale prices; the year’s figure is the mean of its months.'
	},
	'hsus-2006': {
		group: 'prices',
		tier: 'C',
		context:
			'The Confederacy’s prices in 1865: the mean of Lerner’s index for January to April, its last four months, as Historical Statistics of the United States gives it (series Eh128). The months are in the Lerner series.'
	},
	'schwab-1901': {
		group: 'fx',
		tier: 'B',
		tierNote:
			'C for 1861, when the premium was only starting; D for 1865, three months crossed at the whole year’s price of gold.',
		context:
			'The Confederate dollar’s price of gold, month by month from February 1861 to March 1865, from the Richmond, Charleston and New Orleans papers: the year’s mean, crossed into greenbacks through gold.'
	},
	'allen-unger-colonial': {
		group: 'fx',
		tier: 'C',
		context:
			'Colonial pounds of account in grams of silver: McCusker’s rates of exchange on London, at sterling’s silver, for New York, Pennsylvania, Virginia, New Jersey, Maryland, North and South Carolina and Georgia, with gaps where his tables have none. Delaware’s is Pennsylvania’s (D). A market rate, not a coin’s standard.'
	},
	'metz-1990': {
		group: 'fx',
		tier: 'D',
		context:
			'Cologne’s albus of account in grams of silver, 1704–1790, from Metz’s tables of the Lower Rhine’s money, and to 1815 by his yearly rate of the thaler in albus.'
	},
	'allen-unger-europe': {
		group: 'fx',
		tier: 'C',
		context:
			'Units of account in grams of silver: Vienna’s pound of 240 pfennigs, 1354–1753 (Pribram; the convention gulden’s 11.7 g by 1754), and the Austrian paper gulden in the same series, 1797–1857; the Danish mark of 16 skilling, 1541–1712, the lire of Genoa (to 1797) and Milan (to 1806) from 1252 (Malanima), and the lliures of Catalonia, Valencia and Majorca, 20 sous each, from about 1500 (Feliu). The Brabant groot, 1363–1601 (van der Wee). In gold: the Wallachian leu of 40 para, 1774–1831 (Popa).'
	},
	'bullock-1900': {
		group: 'fx',
		tier: 'C',
		context:
			'New England’s exchange on London at 133 to £100 sterling in 1702, and Massachusetts’s redemption of its old bills in 1749.'
	},
	'love-1913': {
		group: 'fx',
		tier: 'C',
		context:
			'The Madras pagoda’s gold before the star pagoda: Fryer’s weight and fineness of 1673 and the Madras mint’s own table of 15 September 1692, from the East India Company’s records.'
	},
	'codrington-1924': {
		group: 'fx',
		tier: 'C',
		context:
			'The Ceylon rix-dollar in pence under the Dutch, 1785–1796, from the coins it was reckoned against, and at 9⅜ to the pound in 1800.'
	},
	'navarro-macuquina': {
		group: 'fx',
		tier: 'C',
		context:
			'Puerto Rico’s cut silver coin (macuquina) against the milled dollar: 12½% dearer in 1821, 25% in April 1823, 6½% in about 1828 and 12½% in 1831, and withdrawn in 1857 at a discount of 12½%. From documents of the Spanish overseas ministry and of Ponce, as the paper transcribes them.'
	},
	'bullion-report-1810': {
		group: 'fx',
		tier: 'C',
		context:
			'A West India merchant’s evidence to the House of Commons on 27 February 1810: £154 Jamaica currency to £100 sterling by his latest advices, after £168 at its highest in the two years before.'
	},
	'stewart-1823': {
		group: 'fx',
		tier: 'C',
		context:
			'A resident’s account of Jamaica: bills on Britain at a premium of 20 per cent on the legal £140 currency to £100 sterling.'
	},
	'martin-1839': {
		group: 'fx',
		tier: 'C',
		context:
			'The course of exchange at Jamaica in each month of 1836, from the colonial returns: 12 to 19 per cent above the legal £140 currency to £100 sterling. Also British Guiana’s exchange at the end of that year. Also the quantity and value of Newfoundland’s dried cod, which the book doesn’t say is in sterling.'
	},
	'chalmers-1893': {
		group: 'fx',
		tier: 'C',
		context:
			'Robert Morris’s ratings of the Spanish dollar in each state at Independence (1782): 6s in New England and Virginia, 7s 6d in Pennsylvania, New Jersey, Delaware and Maryland, 8s in New York and North Carolina, 5s in Georgia, 32s 6d in South Carolina’s paper. Also the livre of the Isles of France and Bourbon against the dollar.'
	},
	'eswiki-boliviano-1864': {
		group: 'fx',
		tier: 'D',
		context:
			'Bolivia’s boliviano of 1864, introduced at five French francs, taken at the five-franc piece’s 22.5 g of silver until the gold standard of 1908.'
	},
	'wiki-afghani': {
		group: 'fx',
		tier: 'D',
		context:
			'The afghani by the 9 g of silver of its first coins, 1927–1934, before the fixed rate of 1935.'
	},
	'rhodes-1989': {
		group: 'fx',
		tier: 'B',
		context:
			'Nepal’s silver mohar by its weight (about 5.4 g) and the fineness of dated assays, 1640–1834, through the debasements of 1735–1753 and 1808–1820; then 2.4 mohars to the Indian rupee, the Kathmandu rate.'
	},
	'dunlop-1847': {
		group: 'fx',
		tier: 'D',
		context: 'The copper money of Honduras in 1844–46, by a traveller there in those years.'
	},
	'squier-1855': {
		group: 'fx',
		tier: 'D',
		context: 'The copper money of Honduras about 1853, by a former US envoy who travelled there.'
	},
	'squier-1858': {
		group: 'fx',
		tier: 'D',
		context: 'The copper money of Honduras in 1858, by a former US envoy who had travelled there.'
	},
	'scherzer-1857': {
		group: 'fx',
		tier: 'C',
		context: 'The copper money of Honduras in 1854, by a traveller who changed money at Comayagua.'
	},
	'wells-1857': {
		group: 'fx',
		tier: 'D',
		context: 'The copper money of Honduras in 1854–55, by a traveller there in those years.'
	},
	'lazo-1888': {
		group: 'fx',
		tier: 'D',
		context: 'The silver ordered for Honduras’s coins in 1832, by a director of its mint.'
	},
	'heritage-3032': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for the copper peso of 1863–1865, an estimate.',
		context:
			'What Honduras’s copper money was worth in 1859–62. An auction catalogue’s note, which names no source. For 1863–65 no rate was found: the copper peso takes a rough estimate between this rate and the copper in the coin.'
	},
	'eckfeldt-1842': {
		group: 'fx',
		tier: 'C',
		context:
			'Coins of Peru, Central America and Colombia from the 1820s to the 1840s, weighed and assayed at the US Mint.'
	},
	'flatt-1988': {
		group: 'fx',
		tier: 'C',
		context:
			'Peru’s peso: its debased coin, what it fetched in London, and the rate at which the sol replaced it in 1863.'
	},
	'ocampo-1994': {
		group: 'fx',
		tier: 'C',
		context: 'What Colombia’s peso of 10 reales was worth in silver from 1847.'
	},
	'colombia-laws': {
		group: 'fx',
		tier: 'D',
		context: 'What Colombia’s coins of 1826 to 1846 were to weigh, and how fine they were to be.'
	},
	'simons-1868': {
		group: 'fx',
		tier: 'C',
		context:
			'Curaçao’s money of account, a peso of 8 reaal, until the Dutch guilder replaced it in 1827.'
	},
	'mitre-1986': {
		group: 'fx',
		tier: 'D',
		context:
			'Bolivia’s sol: the colonial real to 1829, then the debased moneda feble of two-thirds silver, until the boliviano of 1864.'
	},
	'crosby-1875': {
		group: 'fx',
		tier: 'C',
		context:
			'Virginia’s and New York’s pounds before McCusker’s tables, from their first legal ratings of the Spanish piece of eight (6s, then 5s in Virginia).'
	},
	'wiki-philippine-peso': {
		group: 'fx',
		tier: 'C',
		context:
			'The Spanish-Filipino peso at the Mexican peso’s 24.44 g of silver, 1857–1876 and 1898–1903.'
	},
	'wiki-swiss-franc': {
		group: 'fx',
		tier: 'C',
		context:
			'The Swiss franc before 1850 as the Helvetic franc of 6⅔ g of silver, and the cantonal francs modelled on it (D).'
	},
	'wiki-asian-silver-units': {
		group: 'fx',
		tier: 'C',
		context:
			'The Manchukuo yuan of 1932–1934 at 23.91 g of silver, and the Mongolian tögrög of 1925–1928 at the Soviet ruble’s 18 g.'
	},
	'leaming-spicer-1881': {
		group: 'fx',
		tier: 'C',
		context:
			'New Jersey’s pound before McCusker’s tables, from the Jerseys’ own ratings of English coin: West Jersey 1681, East Jersey 1686.'
	},
	'wiki-goa-rupia': {
		group: 'fx',
		tier: 'D',
		context:
			'Portuguese India’s rupia, the double xerafim of 1666, taken at par with the Mughal rupee’s silver until the Company’s rupee of 1835.'
	},
	'wiki-colonial-pounds': {
		group: 'fx',
		tier: 'C',
		context:
			'The pine-tree shilling, 22.5% lighter than sterling, and Rhode Island’s lawful money of 1763, which replaced old tenor.'
	},
	'allen-unger': {
		group: 'fx',
		tier: 'B',
		context:
			'Silver in old money of account, year by year, in Allen and Unger’s open database: the pound sterling of 240 pence, 1209–1791 (Robert Allen’s London series, carried back from 1259 along Gregory Clark’s); the Dutch guilder, 1450–1791 (van Zanden); the Florentine lira, 1252–1826 (Malanima); and the florin’s price in silver in Florence, 1252–1290 and 1324–1499 (Cipolla), which gives gold’s worth in silver. They let this money convert by weight of silver before a yearly rate to the dollar begins; each agrees with figures recorded elsewhere.'
	},
	'allen-unger-barley': {
		group: 'prices',
		tier: 'B',
		context:
			'The price of barley in Southern England, 1261–1280, as Thorold Rogers gathered it from manor and college accounts, in Allen and Unger’s open database. It is used only for money from the few ancient years with a barley price and no wheat price: barley carries the amount to England of about 1270, where a price index takes over.'
	},
	'allen-unger-wheat': {
		group: 'prices',
		tier: 'B',
		context:
			'The price of wheat in Southern England every harvest year from 1260 to 1914: to 1702 as Thorold Rogers gathered it from manor and college accounts, then B. R. Mitchell’s English averages, in grams of silver a litre in Allen and Unger’s open database. It prices wheat for the "in wheat" method in medieval years; one region’s wheat stands for the period’s prices.'
	},
	'allen-unger-clark-wheat': {
		group: 'prices',
		tier: 'C',
		context:
			'The price of wheat in England in the harvest years 1236–1259, before Thorold Rogers’s prices begin: Gregory Clark’s series in Allen and Unger’s open database, in grams of silver a litre. The database reads his shillings a bushel as pence, so its figures are taken twelve times over; his years end at Michaelmas, so each is placed a year earlier, as Rogers’s are; and they are raised about 7% to Rogers’s level, which they join in 1260. Years without a price between them are joined (E).'
	},
	'gpih-clark-wheat': {
		group: 'prices',
		tier: 'C',
		context:
			'The price of wheat in England in the harvest years 1208–1235: Gregory Clark’s shillings a bushel from his own file (no licence stated; cited as facts), at the 1.35 g of silver a penny that Allen and Unger use for his later years, placed a year earlier and raised about 7% as his 1236–1259 prices are. Years without a price between them are joined (E).'
	},
	'ers-wheat': {
		group: 'prices',
		tier: 'C',
		context:
			'The price US farmers received for wheat, dollars a bushel, each marketing year from June, as USDA records it. It prices wheat for the "in wheat" method from 1915 to 1959, between England’s wheat and the World Bank’s, raised by 11.8%: wheat cost that much more at market than at the farm gate, measured against both over 1900–1914 and 1960–1974.'
	},
	'allen-unger-prices': {
		group: 'prices',
		tier: 'C',
		context:
			'English prices from 1209 until Clio Infra’s series begins in 1500: an index we build from Gregory Clark’s yearly prices of grain, dairy, herring, drink, fuel, cloth, salt and iron, as Allen and Unger’s open database gives them, weighted towards food. It has no meat, ale or rent, but these don’t explain the gap below: cheap herring and imported wine account for most of it. From 1330 it is within 8% of Clark’s own index by decade; before 1330 it runs below it, by 11–17% from 1250 and by 2–27% before.'
	},
	'allen-unger-paris': {
		group: 'prices',
		tier: 'C',
		tierNote:
			'D in years with fewer than four groups of goods priced, mostly before 1600, in 1708–1709, when the beef price changes source, and in 1791–1796.',
		context:
			'France’s prices before 1798, from Paris: grain, bread, butter, beef, wine (some of the last two from d’Avenel), fuel, salt, sugar and other goods in livres tournois, as an index weighted by group and chained to Clio Infra over 1798–1870, where the two agree within 13% a decade. 1791–1796, when prices were paid in assignats, lie between 1790 and 1797, rated D.'
	},
	'allen-unger-japan': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D before 1818, when only Kyoto’s goods survive, without rice.',
		context:
			'Japanese prices before the yen, 1741–1870: an index we build from the Mitsui house’s prices in silver monme in Kyoto, Osaka and Edo (rice, wheat, miso, salt, soy sauce, vinegar, sake, tea, fuel, candles, tobacco), as Allen and Unger’s open database gives them, weighted towards rice. Before 1818 only Kyoto’s goods survive, without rice. No prices survive for 1763–1790.'
	},
	'gpih-korea': {
		group: 'prices',
		tier: 'C',
		context:
			'What 120 litres of unhulled rice cost at Yŏngam in Chŏlla, Korea, in yang of copper cash, 1745–1891, as the mean of a spring and an autumn price. Years with only one are left out. Used only by “In rice”, for the yang against the yang.'
	},
	'wang-1992': {
		group: 'prices',
		tier: 'C',
		context:
			'What a shi of second-grade rice (103.5 litres) cost in Suzhou, in taels of silver, 1696–1856, from officials’ reports, without the years Wang extrapolated. Another study of the same reports has nearly the same averages. Used only by “In rice”, for Qing taels against Qing taels.'
	},
	'us-mint-silver': {
		group: 'fx',
		tier: 'B',
		context:
			'The year’s average price of silver in New York, 1913–1959, as the US Mint compiled it from market quotations: asked prices to 1917, the mean of bid and asked to 1944, “official” prices from 1945. It closes the gap between the Mint’s earlier series and the World Bank’s from 1960.'
	},
	'tooke-1838': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'B in years with two plain quotations; D in 1803 and 1818 (no quotation) and 1813 (its peak only).',
		context:
			'Gold’s market price in London while the pound was inconvertible paper (1797–1820), from Tooke’s half-yearly quotations of standard gold, and the Bullion Report and Cannan where Tooke has none. It rose from the mint’s £3 17s 10½d to 110s in August 1813, and fell back by 1820.'
	},
	'us-mint-ratio': {
		group: 'fx',
		tier: 'C',
		context:
			'How many ounces of silver an ounce of gold was worth each year since 1687 (Soetbeer’s figures to 1832, then London’s). With the pound’s fixed gold it gives silver in 1789–1796 and 1821–1836, and with gold’s paper price in 1797–1820, worked out rather than a quoted price of silver.'
	},
	'us-mint-1912': {
		group: 'fx',
		tier: 'C',
		context:
			'The yearly value of silver, for currencies that were silver coins and have no market rate: Mexico 1858–1898, Ecuador 1884–1898 and Hong Kong 1895–1911. Within about 5% of the market where both are known.'
	},
	'us-mint-1921': {
		group: 'fx',
		tier: 'C',
		context:
			'The yearly value of silver, for the Hong Kong dollar in 1912–1915 and 1919–1920, when no market rate was found. In 1916–1918 the same sum is up to 10% from the market’s rate.'
	},
	'wb-cmo': {
		group: 'fx',
		tier: 'A',
		context:
			'Gold and silver prices in dollars an ounce from 1960, the yearly average of the monthly London fixing (gold since June 2025 the spot price). Silver before 1962 is the unrefined grade. Wheat, barley and rice by the tonne.'
	},
	'uk-guinea-1717': {
		group: 'fx',
		tier: 'B',
		context:
			'The pound’s gold, 7.32 g, from the guinea of 1717: the price of gold in 1789–1796 and 1821–1878, while sterling could be changed for it. Not 1797–1820, when it couldn’t.'
	},
	'us-gold-dollar': {
		group: 'fx',
		tier: 'B',
		context:
			'The dollar’s statutory price of gold, $20.67 an ounce, for 1879–1932. Dollars could be changed for gold at it, so the market kept close; not 1862–1878, when dollars were paper.'
	},
	'harper-2016': {
		group: 'fx',
		tier: 'C',
		context:
			'Prices of wheat in Roman Egypt from papyri, 1–700 CE, in grams of silver a hectolitre (from Rathbone and von Reden’s tables), accompanying Harper’s “People, plagues, and prices in the Roman world” (Journal of Economic History, 2016). Grouped here by quarter-century; for 1–24 CE, before the sheet has a price, Harper’s average of 8.1 drachmai an artaba for the years to about 165 (rated D). Egypt stands for the empire. From 375 its prices are in gold, artabas a solidus, which Harper states in silver at 14.4 to 1; here they are in gold again, so they join the caliphs’ dinar prices after 674. Its prices of gold in talents, 305–388 (from Bagnall’s Currency and Inflation), give the denarius after 301, when it was a unit of account: a talent of 6,000 drachmas is 1,500 denarii, and gold is taken at 12 to 14.4 times silver.'
	},
	'pipe-rolls-henry-ii': {
		group: 'fx',
		tier: 'D',
		context:
			'Wheat in England, 1157 and 1165–1185: what the Exchequer paid for wheat bought for the king, most of it sent to Ireland or to castles, by the seam, from the Pipe Rolls of Henry II. Each year is the median of its purchases; 1166, 1175, 1176, 1178, 1181 and 1185 have only one. The seam is taken as a quarter of 8 bushels and the penny as 1.35 g of silver, as for Clark’s later English prices; both are assumptions, so D. England stands for Europe from 1157; the years to 1165 and to Clark’s 1208 are joined (E), and so are 1075–1156, to the last Byzantine price.'
	},
	'bell-1910': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 699.',
		context:
			'Wheat in Egypt, 699–715, by the artaba, from papyri. These are rates for turning wheat owed as tax into money, so rated D. For 699 Ashtor’s table has a price two and a half times as high, so that year is E.'
	},
	'snell-1982': {
		group: 'fx',
		tier: 'E',
		context:
			'Wheat in Sumer in 2032 BCE: one merchant’s account, whose price in copper the editor converted into silver, in a year derived from the middle chronology, so rated E. It covers that year only. Its wheat cost 1.65 times its barley, the ratio also used to turn barley into wheat for 2100–416 BCE.'
	},
	'ashtor-1976': {
		group: 'fx',
		tier: 'E',
		context:
			'Wheat in Egypt under the Umayyads, 743 and the 8th century as a whole: prices from the papyri as fractions of a dinar for an “irdabb”, from Ashtor’s table. He takes the irdabb as about 109.7 kg; the papyri measured in the artaba of 38.8 litres, which continues Harper’s Egyptian prices before 674, so that is the value and his reading the range’s other end. Rated E because the measure is inferred. In gold, at the Umayyad dinar. Also gold’s worth in silver in the caliphate, 698–983 (D): Ashtor’s own ratios for the Umayyads and early Abbasids (1:8.5, 1:8.4), then the dinar’s rate in dirhams that his revenue tables imply, turned into ratios at the app’s dinar and dirham weights. These link gold and silver money in those centuries, everywhere, though they are Near Eastern and partly accounting conversions.'
	},
	'cdli-nbc-6641': {
		group: 'fx',
		tier: 'D',
		context:
			'Gold’s worth in silver under Ur III, about 2112–2004 BCE: an account from Drehem of silver spent on gold at 10 shekels a shekel (about 2030 BCE). Other texts of the period give 7 to 21, the top for the purest gold.'
	},
	'polybius-21': {
		group: 'fx',
		tier: 'E',
		context:
			'Gold’s worth in silver, 189–183 BCE: Rome’s treaty with the Aetolians let them pay a third of their indemnity in gold, a mina of gold for ten of silver. A legal payment term, not a market price.'
	},
	'rolfe-suetonius-julius': {
		group: 'fx',
		tier: 'E',
		context:
			'Gold’s worth in silver during the Gallic wars, 58–50 BCE: Caesar sold his plundered gold at 3,000 sesterces a pound, a glut price; turned into a ratio at the denarius’s silver and the Roman pound (derived).'
	},
	'goitein-1967': {
		group: 'fx',
		tier: 'E',
		context:
			'Gold’s worth in silver, 1005–1145, from four documents of the Cairo Geniza that price full silver in gold dinars (Qayrawan, Fustat, Alexandria). Most of Goitein’s exchange rates are for low-value dirhams of unknown silver and are not used. Rated E: the silver is taken as pure dirhams of 2.97 g, the markets are local, and two prices are of silver when it was scarce.'
	},
	'babylon-prices': {
		group: 'fx',
		tier: 'B',
		context:
			'Prices of barley in Babylon, 582–61 BCE, in grams of silver a hectolitre, mostly from the astronomical diaries, which recorded the market each month from the 4th century BCE. Each year’s median prices the "in barley" method; from 385 BCE they’re rated B, before that, with only a few prices, C.'
	},
	'zanetti-1775': {
		group: 'fx',
		tier: 'C',
		context:
			'The Florentine florin’s value in soldi di piccioli at dated points, from Zanetti’s table of 1775, which gives each value’s document in its notes. It sets Florence’s gold:silver ratio for 1350–1374 (68 to 69 soldi over the lira’s silver) and the lira’s silver for 1320–1336 (60 to 67 soldi over the ratio). C: a reported price, turned into metal with another series.'
	},
	'papadopoli-1893': {
		group: 'fx',
		tier: 'B',
		context:
			'The gold ducat’s value in Venetian lire at each dated change, 1328–1444, from the appendix of Papadopoli’s Le monete di Venezia: 3 lire 4 soldi from 1328, 4 lire 5 soldi or so in the War of Chioggia, 5 lire by 1417 and 5 lire 14 soldi by 1444. Each value is held until the next. Rated B where it is a decree, C where it is a reported price.'
	},
	'wiki-venlira': {
		group: 'fx',
		tier: 'B',
		context:
			'The Venetian lira’s silver, from the grosso of 2.1 g at 26, 32 and 48 piccoli (19.4 g in 1200, 15.8 g in 1284, 10.5 g in 1350), the gold ducat at 6.2 lire in 1472, the scudo of 30.1 g at 7 and then 12.4 lire (4.3 g in 1578, 2.4 g in 1739), and 2.4 g from 1750 until the Italian lira replaced it in 1848. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-tuscany': {
		group: 'fx',
		tier: 'C',
		context:
			'The Tuscan fiorino of 1826–1859: 1⅔ Tuscan lire, at the lira’s 3.78 g of silver (as Wikipedia gives it for 1803), 6.3 g; it was replaced at 1.4 Italian lire, the same 6.3 g at the lira’s 4.5 g.'
	},
	'wiki-guilder': {
		group: 'fx',
		tier: 'C',
		context:
			'The guilder’s first figure: the gulden of 1434, 20 stuivers, at 32.6 g of silver, within 0.6% of the 32.4 g Allen and Unger’s data gives from 1450; the years between are estimated.'
	},
	'enwiki-prussian-thaler': {
		group: 'fx',
		tier: 'B',
		context:
			'The Prussian thaler before its yearly rates (1821): Graumann’s standard of 1750, 14 thalers to the Cologne mark, 16.704 g of silver. The Seven Years’ War’s debased coins, Prussia’s own from 1757 and not announced (German Wikipedia, “Ephraimiten”), leave 1757–1763 without a value.'
	},
	'enwiki-zloty': {
		group: 'fx',
		tier: 'C',
		context:
			'The old Polish złoty by its silver: 2.784 g in the Duchy of Warsaw (a sixth of the Prussian thaler’s 16.704 g, 1807–1815) and almost 2.7 g in Congress Poland (15 kopecks, from the law of 1 December 1815 to 1841). Stanisław August’s złoty of 2.9232 g (a sixth of the North German thaler) is in the same article, but without the reform’s year, so the app has no value before 1807.'
	},
	'enwiki-mtt': {
		group: 'fx',
		tier: 'B',
		context:
			'The Maria Theresa thaler by its silver: 25.98 g in 1741–49, then 23.39 g from 1750, the standard every later thaler kept, restruck dated 1780 to this day. The app’s years end in 1945, when Ethiopia, its last main user, reintroduced the birr; Ethiopia’s law then took thalers at par only for sums written in laws, and bought the coins as bullion, so there is no link to the birr.'
	},
	'peng-1994': {
		group: 'fx',
		tier: 'D',
		context:
			'Chinese cash by the silver it fetched, in cash to the ounce (tael) of silver, at 37.301 g to the tael, taken as pure. Song (960–1249): Peng’s summary by half-century of the prices he collected, 700–800 at first and 3,000–3,300 by the late twelfth century, in cash as Song prices were written (“reduced hundreds”, probably 77 coins to the 100). Ming (1368–1638): the silver a string of standard coins fetched, from 1 ounce in 1368 to 2 in 1589, and 800 cash in Beijing in 1638. Qing: market prices by year and place, 1644–1867 (rough, D: one place or a few, each year the middle), then a figure a year for 1870–1907 (C). The Yuan used paper money, which has its own entry.'
	},
	'enwiki-tunisian-rial': {
		group: 'fx',
		tier: 'B',
		context:
			'The Tunisian rial by its legal standard from 1855: 2.7873 g of pure silver (or 0.17716 g of gold). From 1887 it is pegged at 60 French centimes instead, the rate at which the franc replaced it in 1891.'
	},
	'enwiki-thai-baht': {
		group: 'fx',
		tier: 'C',
		context:
			'The Thai baht by its silver before 27 November 1902: 15.16 g of silver, or of gold at 16 to 1, until the decree of 29 June 1874 put it on silver alone, then 15 g. The article dates nothing before 1856, the year of the peg to the Spanish dollar, so the app’s values start there.'
	},
	'crawfurd-1828': {
		group: 'fx',
		tier: 'D',
		context:
			'The Siamese tical before 1856, from Crawfurd’s assay at the Calcutta mint in 1822: 236 grains (15.29 g) of uncertain standard, worth about 1.2 sicca rupees, so 13.7–13.95 g of pure silver (derived). It stands for 1782–1855 (C for 1822, D otherwise).'
	},
	'loubere-siam': {
		group: 'fx',
		tier: 'D',
		context:
			'The Siamese tical in 1688–1690, as the French envoy who was there in 1687–88 gives it: the weight of half an ounce. The silver’s quality is from another Frenchman, the merchant Tavernier, who calls it as good as the French crown’s (11 parts in 12). That makes 14.0 g of silver (derived). Nobody is known to have assayed the coin then.'
	},
	'aragao-1875': {
		group: 'fx',
		tier: 'B',
		context:
			'The Portuguese real in 1457–1641, by the gold coins it was counted in. The cruzado of 1457 had 3.51 g of fine gold and passed for 253 réis, later for 324, 380, 390 and 400. From 1555 a mark of gold was coined into 30,000 réis. A 19th-century history of Portugal’s coins, from its laws and from coins the author weighed. From 1609 it is less sure (C), because gold was probably worth more than its legal price.'
	},
	'aragao-1877': {
		group: 'fx',
		tier: 'C',
		context:
			'The Portuguese real in 1642–1687, by its gold coins. The crown raised their price five times in these years, mostly to pay for the war with Spain. Uncoined gold was cheaper, so a real was worth between the coin’s gold and the somewhat larger weight it bought as metal; the range gives both. The second volume of a 19th-century history of Portugal’s coins, from its laws.'
	},
	'enwiki-hamburg-mark': {
		group: 'fx',
		tier: 'B',
		context:
			'The Hamburg mark banco by its silver: from 1770 the Hamburger Bank’s own prices for fine silver, 27⅝ marks banco to the Cologne mark (233.856 g) when buying and 27¾ when selling, so 8.43–8.47 g to the mark (B). Before 1770, a third of the Amsterdam rijksdaalder of 25.4 g that the article says prevailed (C).'
	},
	'cochran-patrick-1876': {
		group: 'fx',
		tier: 'C',
		context:
			'The pound Scots against sterling between 1475 and 1598, from the values Scottish acts, a deed of 1521 and a mint chronicle gave the English angel (6s 8d sterling, then 7s 6d from 1526 and 10s from 1550), and the chronicle’s pound sterling of about 1582. Gold was cried at its own rates, so C at best; 1475 and about 1539 are D.'
	},
	'prinsep-1834': {
		group: 'fx',
		tier: 'C',
		context:
			'The Mughal rupee by its silver, 1662–1754, from the Calcutta mint’s assays of the emperors’ coins as Prinsep lists them: Aurangzeb’s 175.5 grains of pure silver, Muhammad Shah’s 170.0 and Ahmad Shah’s 172.8. One coin a reign, so C, and D for Ahmad Shah’s. Also Bengal’s cowries in 1834, D: 5 pun of 80 to the anna, 6,400 to the rupee.'
	},
	'thurston-1890': {
		group: 'fx',
		tier: 'C',
		context:
			'The rupee in the East India Company’s territories before 1835, by its silver: Bombay’s, the Surat rupee struck from 1800 at 164.74 grains pure, and Madras’s from 1812 at 166½, against 165 in the Company’s rupee of 1835. Bengal’s sicca and the native mints’ rupees differed, so C.'
	},
	'haider-2024': {
		group: 'fx',
		tier: 'C',
		context:
			'The Mughal rupee by its silver: 178 grains (11.54 g), and the British Museum’s assays of ten rupees of 1569–1661 from Agra, Lahore, Ahmadabad and Surat, 97.9–99.2% silver, 98.8% on average, so 11.40 g of silver (derived). Sher Shah’s rupee of 1540 had the same weight but no assay here (D). The fineness fell in the eighteenth century, by how much the source doesn’t say, so the app gives no value from 1662 until the Company’s rupees of 1800 (Thurston).'
	},
	'enwiki-pound-scots': {
		group: 'fx',
		tier: 'B',
		context:
			'The pound Scots in pounds sterling: 4 at some time under James III (1460–1488, D), 5 in 1560 and 12 from 1603 to the Union of 1707, with the years between interpolated (E). The 12 was a reckoning for accounts, kept on after 1707, not the worth of every Scots coin. National Records of Scotland gives the same 1560 and 1603 ratios, under terms that allow private study only, so it is a check.'
	},
	'gibson-smout-1995': {
		group: 'prices',
		tier: 'C',
		context:
			'Scotland’s prices for the pound Scots, 1547–1707: an index of oatmeal, wheat bread, ale and malt, beef and mutton, butter and eggs, shoes and boots, and candles, made from Gibson and Smout’s tables and database and weighted by a family’s budget. Oatmeal, malt, butter, eggs and most of the beef are market prices; town councils set the others, about a tenth below the market by the authors’ estimate for bread. Shoes and boots stand for all clothing. Rent is missing. Few years have every good; 1565 has one (D). It meets Britain’s index at its average level over 1700–1714. Before 1547 that index stands in, in Scots money, at the level of the Scottish prices of 1503–1556.'
	},
	'buttikofer-1890': {
		group: 'fx',
		tier: 'D',
		context:
			'Liberia’s paper dollar in the 1880s: about half its face, by a Swiss zoologist who collected there in 1880–82 and 1886–87. He adds that it had no real market, since traders took only what they needed for customs and fees.'
	},
	'chen-silver-2026': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1856–58, when the sources disagree by more than two to one.',
		context:
			'Chinese cash to the tael of silver in 1798–99, in 20 of the years from 1800 to 1844 and in 1853–1869, read off a chart of Lin’s yearly series to the nearest ten. For 1801–40 the series is the ledger of a shop in Zhili province; before and after, it puts together local prices. For 1801–40 the reading has a mean of 1,240.5, where the paper prints 1,241.4. Rates elsewhere could differ by a quarter or more.'
	},
	'kruse-1808': {
		group: 'fx',
		tier: 'C',
		context:
			'The Polish złoty in 1772–1786, 80 to the Cologne mark of fine silver, and in 1796–1806, when Warsaw was Prussian: 84 to the mark, six to the Prussian thaler. It is the coins’ silver, not an exchange rate.'
	},
	'allen-2007': {
		group: 'fx',
		tier: 'C',
		context:
			'Chinese cash in the early 19th century: how many went to a tael of silver in 30 of the years from 1807 to 1852, worked out from the account books of a fuel store in a village near Peking: 979 in 1807, 1,553 in 1838, about 2,000 from 1846. The books of a merchant in Ningjin, 300 km away, show nearly the same trend. Rates elsewhere could differ by a quarter or more. Later years are left out, because Peking’s own debased coins and notes of 1853 on were counted in them.'
	},
	'von-glahn-1996': {
		group: 'fx',
		tier: 'D',
		context:
			'Chinese cash under the Ming: how many of the dynasty’s standard coins went to a tael of silver, from von Glahn’s table of the Veritable Records and other sources: 750 in 1480, 700 from 1506 to 1553 (550–600 in 1541), 800–900 in 1567, 500 in 1588 and 1598, 680 in 1608. Private and “old” coins passed at 1,400 or more. Years with one figure for standard coin only; between them and Peng’s points, interpolated.'
	},
	'pamuk-istanbul': {
		group: 'prices',
		tier: 'C',
		context:
			'Prices in Istanbul for the akçe and the kuruş, 1469–1800: a yearly index from what pious foundations and their kitchens paid, in akçe, with 120 to the kuruş. Pamuk trusts its level over decades more than its changes from year to year. Gaps of up to four years are filled between their neighbours (D); 1475–1488, 1491–1526, 1529–1542 and 1544–1554 have no figure. From 1801 Clio Infra’s rates for Turkey, which follow the same index, carry it on. The tables state no licence.'
	},
	'pamuk-2000': {
		group: 'fx',
		tier: 'C',
		context:
			'The Ottoman akçe by its pure silver, 1327–1687: 1.15–1.20 g to 1443, cut in steps to 0.73 g by 1491, 0.68 g from 1566, 0.38 g after the debasement of 1586 and 0.23 g from 1669, each figure held until the next. Before 1586 Pamuk’s figures come mostly from coins’ weights (C); the standards of 1600, 1618, 1624 and 1640 come from mint records (B), and 1624’s low of about 0.13 g is rated D. The kuruş by its silver, 1690–1843, from 15.6 g down to 0.53 g in 1831 (B), taking in Panzac’s assays. Karaman and Pamuk’s yearly table (2016), which may only be used as a check, agrees at the points. Also the Algerian budju in francs in the 1820s.'
	},
	'shimbo-1976': {
		group: 'fx',
		tier: 'C',
		context:
			'The Japanese copper mon, 1733 and 1736–1867: Edo’s market rate to the gold ryō, the middle of each year’s highest and lowest, valued by the gold in the ryō’s koban. Osaka’s rate for 1851, 1856, 1865 and 1866, when Edo’s isn’t recorded (D).'
	},
	'coin-walk-nenpyo': {
		group: 'fx',
		tier: 'D',
		context:
			'The Japanese mon, most years of 1694–1732, and 1734–1735: Edo’s market rate to the gold ryō, the middle of each year’s lowest and highest. It joins the later series exactly, so C from 1719. In 1710–1718 the ryō is the light gold coin of 1710.'
	},
	'kamiki-1985': {
		group: 'fx',
		tier: 'E',
		context:
			'The Japanese mon before the koban: gold prices in cash, mostly of Kyoto and Osaka, in 23 years or groups of years from 1432 to 1543 (D) and eight from 1549 to 1590 (E). Other years of 1336–1540 take the level it states, about 3,000 mon to the ryō (E). The ryō was a weight of gold, 4.5 monme, taken as 88% fine to 1572, as gold pieces and river gold of the time are, and 82% from 1588.'
	},
	'dokushi-biyo-1938': {
		group: 'fx',
		tier: 'D',
		context:
			'The Japanese mon, most years of 1625–1693 and five of 1704–1713: the price of cash in silver, turned into ryō at the year’s price of gold where one is recorded, and otherwise at the usual one, 60 monme. In 1622 and 1628, also gold coins changed into cash; in 1556, 1572, 1593 and 1598, gold by weight (E).'
	},
	'iwahashi-1998': {
		group: 'fx',
		tier: 'D',
		context:
			'The Japanese mon in most years of 1605–1624 and in 1639: Kyoto’s price of silver in worn copper cash, turned into ryō at the year’s price of gold in silver, recorded or taken from the years around it.'
	},
	'takekoshi-1920': {
		group: 'fx',
		tier: 'D',
		context:
			'The Japanese mon in 1663 and 1669, from the prices of gold and cash in silver. It also confirms 21 years of Osaka’s cash prices, and that two light ryō of 1710 made one new ryō.'
	},
	'kokusei-soran-1927': {
		group: 'fx',
		tier: 'D',
		context:
			'The Japanese mon, 1868–1870: Tokyo’s market rate to the gold ryō, the middle of the highest and lowest of the few days quoted in each year.'
	},
	'jawiki-koban': {
		group: 'fx',
		tier: 'C',
		context:
			'The Japanese ryō by the gold in its koban, from Japanese Wikipedia’s list of issues (legal weights and gold content, agreeing with Ueda’s 1993 table): 15.05–15.49 g from 1601, 10.25 g from 1695, 7.90 g from 1710, 15.49 g from 1714, 8.62 g from 1736, 7.40 g from 1819, 6.39 g from 1837, 5.11 g in 1859 and 1.88 g from 1860. Older coins circulated beside newer ones at their own prices, and the silver in the alloy is left out.'
	},
	'jawiki-chogin': {
		group: 'fx',
		tier: 'C',
		context:
			'The Japanese silver monme by the silver in its chōgin, from Japanese Wikipedia’s list of issues: 80% silver from 1601, 64% from 1695, 50% from 1706, 32% in 1710, 20% from 1711, 80% again from 1714, 46% from 1736, 36% from 1820, 26% from 1837 and 13–14% from 1859, so a monme (3.75 g) held from 3.0 g down to about 0.5 g of silver. Older silver passed beside newer at a premium.'
	},
	'dewiki-rhgulden': {
		group: 'fx',
		tier: 'C',
		context:
			'The Rhenish gulden’s gold, step by step from German Wikipedia: 3.469 g in 1354, 3.396 g from 1386, 3.322 g from 1399, 3.248 g from 1409, 2.952 g by 1417, 19 carats from 1420 (2.80 g falling to 2.723 g by 1490), 2.527 g from 1490. These are the ordinances’ ideal weights, worked out from Der Schlüßel zu des Teutschen Reichs Münz-Archiv; coins often fell short.'
	},
	'wiki-daric': {
		group: 'fx',
		tier: 'D',
		context:
			'Gold against silver in the Persian empire, c. 500–330 BCE: Darius’s gold daric of 8.4 g was worth 20 silver sigloi of 5.40–5.60 g, about 13 to one (12.7–13.8). An official ratio, with the coins’ fineness not given; it lets Greek and Babylonian silver money convert into gold in those years.'
	},
	'mccusker-1978': {
		group: 'fx',
		tier: 'C',
		context:
			'The currencies of Barbados, Jamaica, Antigua, St Christopher, Nevis, Grenada and Bermuda, 1675–1775: McCusker’s yearly average rates of exchange on London, in pounds of the colony’s currency per £100 sterling. D where a year rests on one quotation.'
	},
	'shortt-1925': {
		group: 'fx',
		tier: 'B',
		context:
			'New France’s livre against France’s, 1662–1759, from the colony’s own ordinances: four to three until the declaration of 1717, then equal.'
	},
	'deyell-1990': {
		group: 'fx',
		tier: 'C',
		context:
			'Early medieval North India, 750–1299: the net silver of the Gurjara-Pratihara dramma, the Shahis’ coins, Gujarat’s gadhaiyā dramma and Delhi’s billon, from modern assays and Thakkura Pheru’s of 1318.'
	},
	'olsen-1910': {
		group: 'fx',
		tier: 'C',
		context:
			'Iceland’s homespun (vaðmál) about 930 to 1300: ells to an ounce of silver in its law books.'
	},
	'icelandic-charters': {
		group: 'fx',
		tier: 'D',
		context:
			'Iceland’s homespun in 1474–80: ounces of silver counted for a hundred of 120 ells in contracts and a judgment.'
	},
	'mal-og-vog': {
		group: 'fx',
		tier: 'C',
		context: 'Iceland’s homespun in 1700–85: ells to the Danish specie dollar.'
	},
	'pires-suma': {
		group: 'fx',
		tier: 'C',
		context:
			'A Portuguese official at Malacca just after its conquest. He rates the sultans’ tin coins and Pasai’s gold ones in Portuguese money.'
	},
	'davis-1600': {
		group: 'fx',
		tier: 'D',
		context: 'An English pilot’s letter: what Aceh’s gold mas was worth in pence when he was there.'
	},
	'crosse-1613': {
		group: 'fx',
		tier: 'C',
		context: 'A ship’s purser: how many of Aceh’s gold mas went to the piece of eight.'
	},
	'dampier-1705': {
		group: 'fx',
		tier: 'C',
		context: 'A traveller’s account of Aceh: how many gold mas the piece of eight bought.'
	},
	'marsden-1783': {
		group: 'fx',
		tier: 'D',
		context:
			'An East India Company officer on Sumatra: what the mas and the Spanish dollar were worth in English money.'
	},
	'anderson-acheen': {
		group: 'fx',
		tier: 'D',
		context: 'A British agent’s note on a record of 1820: what Aceh’s mas was worth in dollars.'
	},
	'eic-letters': {
		group: 'fx',
		tier: 'C',
		context:
			'Letters of English merchants in the East, with the editor’s notes: what Aceh’s mas was worth in reals of eight.'
	},
	'tavernier-money': {
		group: 'fx',
		tier: 'C',
		context:
			'A French jewel merchant’s description of Asia’s coins, drawn and weighed, with what each passed for.'
	},
	'groslier-1921': {
		group: 'fx',
		tier: 'C',
		context:
			'A French scholar’s study of Cambodia’s coins: their weights and worth, with what earlier travellers wrote.'
	},
	'muller-1917': {
		group: 'fx',
		tier: 'B',
		context:
			'Journals of Dutch merchants in Cambodia: the king’s order on what foreign silver was worth in his coins.'
	},
	'hamilton-1727': {
		group: 'fx',
		tier: 'D',
		context: 'A Scottish sea captain’s table of Asian money: Cambodia’s coin in English pence.'
	},
	'lemire-1869': {
		group: 'fx',
		tier: 'C',
		context: 'A French official’s list of the money used in Cambodia, in francs.'
	},
	'dalrymple-sulu': {
		group: 'fx',
		tier: 'D',
		context:
			'An East India Company officer who lived at Sulu: how its people paid, and what the cloth was reckoned at.'
	},
	'forrest-1779': {
		group: 'fx',
		tier: 'C',
		context:
			'A sea captain’s account of Sulu and Maguindanao: the price of the cloth they used as money.'
	},
	'pope-1992': {
		group: 'fx',
		tier: 'C',
		context: 'Newfoundland’s cod, 1681–1702: shillings to the quintal there.'
	},
	'andrews-1851': {
		group: 'fx',
		tier: 'C',
		context:
			'Newfoundland’s dried cod, 1840–50: the colony’s export returns, as a US consul printed them. Value divided by quantity gives the average price, all grades together.'
	},
	'murray-1839': {
		group: 'fx',
		tier: 'D',
		context: 'Newfoundland’s cod in 1834 and 1835: round prices a quintal, from official tables.'
	},
	'ryan-1971': {
		group: 'fx',
		tier: 'C',
		context:
			'Newfoundland’s cod, 1801–1901: its price by the quintal, in shillings and then in dollars.'
	},
	'ryan-1983': {
		group: 'fx',
		tier: 'D',
		context: 'Newfoundland’s cod in 1790, 1792 and 1798: shillings to the hundredweight.'
	},
	'cspc-cod': {
		group: 'fx',
		tier: 'C',
		context:
			'Newfoundland’s cod, 1700–29: what the navy’s commodores reported fish was sold for there, mostly in rials of sixpence.'
	},
	'lydon-2008': {
		group: 'fx',
		tier: 'C',
		context:
			'Newfoundland’s cod, 1722–75: shillings to the quintal there, from the yearly returns. Its figures before 1720 are not used, as the returns themselves differ from them.'
	},
	'carlos-lewis-2008': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver, 1713–63: what a beaver skin fetched in London each year.'
	},
	'sessional-papers-1890': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1889–94, about 50 cents.'
	},
	'hmpps-capsules': {
		group: 'fx',
		tier: 'D',
		context:
			'The vape capsules prisoners in England and Wales use as money, 2017–26: what the prison shop charges for them, with what they bought in 2024 as its range.'
	},
	'us-prison-accounts': {
		group: 'fx',
		tier: 'D',
		context:
			'Mackerel pouches and stamps as money in US federal prisons, 2004–25: what prisoners say each passed for among them, not the shop’s price.'
	},
	'us-prison-cigarettes': {
		group: 'fx',
		tier: 'D',
		context:
			'Packs of cigarettes as money in two US state prisons, 1966–68 and 1976–77: what a carton passed for in cash among prisoners.'
	},
	'varella-carandiru': {
		group: 'fx',
		tier: 'D',
		context:
			'Packs of cigarettes as money in Carandiru prison, São Paulo, in the later 1990s: what one was worth inside, as a doctor who worked there wrote.'
	},
	'lopes-prison-money': {
		group: 'fx',
		tier: 'D',
		context:
			'Ounces of tobacco as payment in five Portuguese prisons in 2023: what one counted for in exchange, from interviews with prisoners and staff.'
	},
	'hilton-truck': {
		group: 'fx',
		tier: 'D',
		context:
			'Tickets that British employers gave in place of wages, 1829 and 1869: what a pound of them sold for in cash, not its face value, which only the employer’s shop gave.'
	},
	'us-coal-scrip': {
		group: 'fx',
		tier: 'D',
		context:
			'Scrip that US coal companies issued, 1890–1934: what a dollar of it sold for in cash, not its face value, which only the company’s own store gave. The figure for 1934 also covers lumber, steel and textile companies.'
	},
	'lodz-ghetto-books': {
		group: 'fx',
		tier: 'D',
		context:
			'The receipts that people imprisoned in the Łódź ghetto were forced to use as money. For 1940, the rate at which they had to give up their German marks. For March to May 1942, what German marks cost on a secret market.'
	},
	'podmore-1907': {
		group: 'fx',
		tier: 'C',
		context: 'Labour notes in 1832: what the London exchange took in coin for them.'
	},
	'kalinski-dwilewicz': {
		group: 'fx',
		tier: 'C',
		context:
			'The transferable rouble, 1964–89: its gold content, one for one with the Soviet rouble.'
	},
	'icelandic-charters-1496': {
		group: 'fx',
		tier: 'C',
		context:
			'Iceland’s homespun in 1496–1571: ells to an ounce of silver, then to a daler, in contracts, accounts and judgments.'
	},
	'lovsamling-island': {
		group: 'fx',
		tier: 'C',
		context: 'Iceland’s homespun in 1782: ells to the specie dollar, in a regulation on rents.'
	},
	'bruce-1804': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1769–70: how many a Maria Theresa thaler bought.'
	},
	'pearce-1820': {
		group: 'fx',
		tier: 'D',
		context: 'Ethiopia’s salt bars at Gondar, about 1814: how many a Maria Theresa thaler bought.'
	},
	'pearce-1831': {
		group: 'fx',
		tier: 'D',
		context: 'Ethiopia’s salt bars at Gondar, 1818: how many a Maria Theresa thaler bought.'
	},
	'gobat-1834': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1830: how many a Maria Theresa thaler bought.'
	},
	'ruppell-1840': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1833: how many a Maria Theresa thaler bought.'
	},
	'combes-tamisier-1838': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1836: how many a Maria Theresa thaler bought.'
	},
	'ferret-galinier-1847': {
		group: 'fx',
		tier: 'C',
		context:
			'Ethiopia’s salt bars at Gondar, 1839–43, with Lefebvre’s: how many a Maria Theresa thaler bought.'
	},
	'heuglin-1868': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1862: how many a Maria Theresa thaler bought.'
	},
	'raffray-1876': {
		group: 'fx',
		tier: 'D',
		context: 'Ethiopia’s salt bars at Gondar, 1873–74: how many a Maria Theresa thaler bought.'
	},
	'matteucci-1880': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1879: how many a Maria Theresa thaler bought.'
	},
	'rohlfs-1883': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1881: how many a Maria Theresa thaler bought.'
	},
	'powell-cotton-1902': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, 1900: how many a Maria Theresa thaler bought.'
	},
	'norden-1930': {
		group: 'fx',
		tier: 'C',
		context: 'Ethiopia’s salt bars at Gondar, about 1929: how many a Maria Theresa thaler bought.'
	},
	'southern-nigeria-1900': {
		group: 'fx',
		tier: 'C',
		context:
			'The manilla of south-eastern Nigeria in 1900: its average value in pence, by the government’s report.'
	},
	'southern-nigeria-1901': {
		group: 'fx',
		tier: 'C',
		context:
			'The manilla of south-eastern Nigeria in 1901: its approximate value in pence, by the government’s report.'
	},
	'naanen-1993': {
		group: 'fx',
		tier: 'C',
		context:
			'The manilla of south-eastern Nigeria in 1902–48, to the shilling: yearly averages of the highest and lowest rates in official reports. D for 1915–24, which share one figure.'
	},
	'tan-2017': {
		group: 'fx',
		tier: 'D',
		context:
			'What a bolt of plain silk was worth in Tang China’s coins in ten years of 725–838: official and market prices, from several places and books.'
	},
	'hansen-rong-2013': {
		group: 'fx',
		tier: 'D',
		context:
			'What a Persian silver coin and a bolt of silk were worth in Chinese cash at Turfan in 692, from a tax receipt and a price list found in tombs there.'
	},
	'hansen-wang-2013': {
		group: 'fx',
		tier: 'D',
		context: 'What a bolt of silk was worth in coins at Turfan in 731–732.'
	},
	'pallaver-2015': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1896–97.',
		context:
			'Cowries to the rupee in Uganda in 1893–97, 1900–02 and 1904–05, from colonial archives.'
	},
	'pasquier-1987': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1855.',
		context:
			'What a piece of guinée cloth was worth in Senegal in 1842–49, 1851–52 and 1855: prices and customs valuations, some of them a total over a count of pieces.'
	},
	'mage-1868': {
		group: 'fx',
		tier: 'D',
		context:
			'What a piece of guinée cloth cost Eugène Mage in 1863, and was worth beyond the upper Senegal in 1864.'
	},
	'rojas-1987': {
		group: 'fx',
		tier: 'D',
		context:
			'What an Aztec cotton cloak was worth in cacao beans, from the Florentine Codex and an inquiry of 1554.'
	},
	'hosler-2003': {
		group: 'fx',
		tier: 'D',
		context: 'The copper axe-money of Oaxaca in Spanish reales, from one letter of about 1548.'
	},
	'oberem-1980': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1577–94 and 1596–1604.',
		context:
			'What a string of the Quijos’ bone beads was worth in Spanish silver, from a report of about 1595, as a historian gives it.'
	},
	'oberem-1958': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E after 1577.',
		context:
			'What the Quijos paid for a day’s work in strings of bone beads, from a Spanish judge’s report of 1577.'
	},
	'salomon-2011': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1558–69 and 1571–1616.',
		context:
			'What a fathom of the Pastos’ bone beads was worth in gold, from a Spanish assessment of their tribute in 1570–71, as a historian gives it.'
	},
	'calero-1997': {
		group: 'fx',
		tier: 'E',
		context:
			'What forced workers about Pasto were paid for a day, in fathoms of bone beads, from the yearly pay in gold set in 1570.'
	},
	'harlow-1926': {
		group: 'fx',
		tier: 'D',
		context:
			'The going price of muscovado sugar in Barbados in 1652 and 1663–64, when sugar served as money.'
	},
	'bakewell-1989': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for years with fewer than five sales.',
		context:
			'Coca at Potosí in ten years from 1587 to 1649: average prices in sales before notaries.'
	},
	'saguier-peso-hueco': {
		group: 'fx',
		tier: 'D',
		tierNote: 'C for the legal rate of 1618.',
		context:
			'What Paraguay’s peso hueco, paid in goods, was worth in silver: by law in 1618, and in use in 1621 and at the end of the eighteenth century.'
	},
	'ruiz-de-montoya-1639': {
		group: 'fx',
		tier: 'C',
		context:
			'What Paraguay’s peso hueco was worth in silver in 1639, by a Jesuit who had worked in the province.'
	},
	'urbina-2011': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for about 1750 and 1788.',
		context: 'What a board of alerce wood was worth on Chiloé, from about 1750 to 1842.'
	},
	'vanegas-2018': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D outside the auctions of 1587–95.',
		context:
			'Muisca cotton cloths in gold pesos: Crown auctions of tribute in 1587–95, and single prices before and after.'
	},
	'mass-records-1853': {
		group: 'fx',
		tier: 'C',
		context:
			'What a bushel of Indian corn (maize) paid of the colony’s taxes, year by year, 1633–85. Corn was legal tender from 1631.'
	},
	'zeisberger-1910': {
		group: 'fx',
		tier: 'C',
		context: 'What a buckskin was worth in Spanish dollars in the Ohio country, 1779–80.'
	},
	'houck-1908': {
		group: 'fx',
		tier: 'C',
		context: 'What a pound of shaved deerskin was worth at St. Louis under Spain, 1776–99.'
	},
	'chaunu-1959': {
		group: 'fx',
		tier: 'D',
		context: 'The rate asked for pearls as money at Caracas in 1595, in the council’s minutes.'
	},
	'lima-2012-sugar': {
		group: 'fx',
		tier: 'D',
		context:
			'What an arroba of white sugar paid of debts in Rio de Janeiro and Bahia, 1614–98, by official rates.'
	},
	'biggs-1922': {
		group: 'fx',
		tier: 'D',
		context: 'What a buckskin was worth in dollars in 1788, from one settler’s ransom.'
	},
	'johnson-papers-5': {
		group: 'fx',
		tier: 'C',
		context:
			'What a buck was worth in Pennsylvania money, in merchants’ accounts of the Ohio trade, 1761–63.'
	},

	'alden-1976': {
		group: 'fx',
		tier: 'C',
		context:
			'The yearly price of cacao loaded for export at Belém, which a historian drew from the customs registers of Pará.'
	},
	'griswold-1927': {
		group: 'fx',
		tier: 'C',
		context:
			'What the United States trading house at Fort Wayne paid for buckskins in 1806, and what it put mixed lots of deerskins at to 1811.'
	},
	'pittsburgh-waste-book': {
		group: 'fx',
		tier: 'D',
		context: 'What deerskins were worth at Pittsburgh in 1759–60, in an agent’s ledger.'
	},
	'sc-indian-trade-1718': {
		group: 'fx',
		tier: 'C',
		context: 'What a pound of deerskin was worth in South Carolina’s money in 1716–18.'
	},
	'sc-indian-affairs-1754': {
		group: 'fx',
		tier: 'C',
		context: 'What a pound of deerskin was worth in South Carolina’s money in 1741–48.'
	},
	'sc-cherokee-trade-1765': {
		group: 'fx',
		tier: 'C',
		context: 'What a pound of deerskin was worth in South Carolina’s money in 1757–65.'
	},
	'fauvelle-2025': {
		group: 'fx',
		tier: 'E',
		context: 'What Chumash shell beads were worth in Spanish reales, as a sailor reported it.'
	},
	'swan-1855': {
		group: 'fx',
		tier: 'C',
		context: 'What a chalk, the Creek trade’s unit of account, was worth in dollars in 1791.'
	},
	'hawkins-1916': {
		group: 'fx',
		tier: 'C',
		context:
			'What a chalk was worth in dollars in 1796–97, in claims and accounts at an agent’s office.'
	},
	'haywood-1823': {
		group: 'fx',
		tier: 'C',
		context: 'The State of Franklin’s legal rate for the dollar in 1785.'
	},
	'lima-2006-cloth': {
		group: 'fx',
		tier: 'D',
		context:
			'What cotton cloth was worth in coin in Maranhão and Piauí, 1653–1741, and cacao in Pará, 1723–44.'
	},
	'hudson-1897': {
		group: 'fx',
		tier: 'D',
		context: 'How many clam-shell beads the Pomo gave for a silver dollar in 1897.'
	},
	'sc-gazette-1757': {
		group: 'fx',
		tier: 'C',
		context: 'What a pound of deerskin sold for in Charles Town, year by year, 1732–57.'
	},
	'powers-1877': {
		group: 'fx',
		tier: 'E',
		context:
			'What clam-shell beads were worth in dollars in California in the 1870s. Values ran from about 1 to 25 cents a bead with size and place.'
	},
	'spanoghe-1997': {
		group: 'fx',
		tier: 'D',
		context:
			'A labourer’s daily pay in the Valley of Mexico, 1530–1633. The government set it for labour that Indigenous towns were forced to supply, so it probably understates what the work was worth.'
	},
	'arroyo-abad-2012': {
		group: 'fx',
		tier: 'D',
		context:
			'An unskilled building worker’s daily pay in Mexico City, 1634–1815, mostly from Gibson and Quiroz, and what drafted miners were paid at Potosí, 1574–1649.'
	},
	'borah-cook-1958': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for wages before 1575, which are carried over whole periods.',
		context: 'Cacao by the load in Mexico in 1528, 1536 and 1540, and a day’s work in cacao beans.'
	},
	'masaki-2025': {
		group: 'fx',
		tier: 'D',
		context:
			'What a piece of guinée cloth was worth on the Senegal in 1881, and what the French army and tax offices took it at in 1884–95.'
	},
	'bell-1950': {
		group: 'fx',
		tier: 'B',
		context: 'What the government of Nigeria paid for manillas in 1948–49.'
	},
	'hsus-1975-tobacco': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D before 1711.',
		context:
			'Tobacco by the pound in sterling: the Chesapeake 1619–58, from a handful of prices (D), and Maryland 1711–75, from probate inventories.'
	},
	'menard-1973': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D before 1683, for years with few prices, and for Virginia.',
		context:
			'Tobacco by the pound in sterling in Maryland’s estate inventories, 1659–1710. Virginia borrows it.'
	},
	'brock-1880': {
		group: 'fx',
		tier: 'D',
		tierNote: 'C for 1746–54.',
		context:
			'Tobacco by the pound in Virginia’s money, 1739–1788: prices from account books, parish and Friends’ records and a diary.'
	},
	'va-act-1755': {
		group: 'fx',
		tier: 'C',
		context: 'Tobacco debts in Virginia, payable in money at 2d a pound in 1755.'
	},
	'va-act-1758': {
		group: 'fx',
		tier: 'D',
		context:
			'Tobacco debts in Virginia, payable in money at 2d a pound in 1758–59, when the market was far dearer.'
	},
	'iwahashi-1981': {
		group: 'fx',
		tier: 'C',
		context:
			'Japan: the koku of stipend rice at Edo in gold ryō, 1652–1863, and Higo rice at Osaka in silver monme, 1701–1867, for “In rice”.'
	},
	'tankyuclub-kuramai': {
		group: 'fx',
		tier: 'D',
		context: 'Japan: the koku of stipend rice at Edo in gold ryō in 1866.'
	},
	'carlos-1981': {
		group: 'fx',
		tier: 'D',
		context:
			'The Made Beaver in 1804–07: London prices of a higher grade of beaver, brought down to the usual grade by the two prices of 1808.'
	},
	'hbc-token-letter': {
		group: 'fx',
		tier: 'D',
		context:
			'The Made Beaver in 1896–1907: the company’s own later recollection that its tokens were worth about 50 cents until about 1910.'
	},
	'hope-2016': {
		group: 'fx',
		tier: 'D',
		context:
			'The Made Beaver in 1783–89, 1796–1801 and 1808: what beaver made at the company’s sales in London.'
	},
	'simpson-dispatch-1829': {
		group: 'fx',
		tier: 'D',
		context:
			'The Made Beaver in 1792–95: a contract’s price for the North West Company’s skins in London.'
	},
	'dall-1870': {
		group: 'fx',
		tier: 'C',
		context: 'The Made Beaver in 1862–68, as the Hudson’s Bay Company’s own unit, in shillings.'
	},
	'petitot-1889': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1878: a boatman’s pay in Made Beaver and in francs.'
	},
	'mcconnell-1891': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1888: a carrier’s pay in skins and in dollars.'
	},
	'whitney-1896': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1895, about 50 cents.'
	},
	'cameron-1909': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver about 1908: two to four to the dollar.'
	},
	'crisis-1833': {
		group: 'fx',
		tier: 'D',
		context:
			'Labour notes in 1833–34: a member’s estimate of their worth, and what the exchange took them for.'
	},
	'van-brabant-1985': {
		group: 'fx',
		tier: 'C',
		context: 'The transferable rouble in 1979–84: how far it stood from the Soviet rouble.'
	},
	'soviet-economy-1991': {
		group: 'fx',
		tier: 'B',
		context:
			'The transferable rouble in 1985–90: the Comecon bank’s own month-end rates to the dollar.'
	},
	'lenid-island-2020': {
		group: 'fx',
		tier: 'C',
		context: 'Iceland’s homespun in 1627–46: ells to the rigsdaler in the royal accounts.'
	},
	'ross-fur-hunters': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1818–20: a beaver skin’s price in England.'
	},
	'hbc-select-committee-1857': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1837–47, as the Hudson’s Bay Company’s own unit, in shillings.'
	},
	'davidson-1918': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1802: beaver from Canada at the London sales.'
	},
	'gray-1809': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1803: a beaver skin’s value at Quebec, bound for Britain.'
	},
	'mcloughlin-1941': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1827–36: what a beaver skin averaged in London.'
	},
	'innis-1930': {
		group: 'fx',
		tier: 'D',
		context: 'The Made Beaver in 1851, as the Hudson’s Bay Company’s own unit, in shillings.'
	},
	'hogendorn-1986': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E before 1591 at the Niger Bend and before 1700 on the coast.',
		context:
			'West African cowries, 1403–1895: cowries to an ounce of gold at the Niger Bend and on the coast by period, to about 1820, and the coast’s value in sterling at Lagos from 1853, at the sovereign’s gold.'
	},
	'gibson-1964': {
		group: 'fx',
		tier: 'D',
		context:
			'Mesoamerican cacao, 1540–1700: Gibson’s ratios of beans to the real by period (180–200 in the middle sixteenth century, 80–150 in the late sixteenth, 50–140 in the seventeenth), each valued at its geometric middle; and 50 to the real at Xochimilco in 1610 (400 to the peso).'
	},
	'gage-1648': {
		group: 'fx',
		tier: 'C',
		context:
			'Mesoamerican cacao in 1625: Gage’s 120 or 140 of the bigger beans, or 200 of the lesser, to the Spanish real; valued at 130.'
	},
	'gemelli-1699-6': {
		group: 'fx',
		tier: 'C',
		context:
			'Mesoamerican cacao in 1697: Gemelli Careri’s 60 or 80 beans to the real in Mexico City’s market, as the price of cacao was high or low.'
	},
	'humboldt-1811-3': {
		group: 'fx',
		tier: 'C',
		context:
			'Mesoamerican cacao in 1803–04: Humboldt’s six beans to the sou and twelve sous to the half real, so 144 beans to the real, each real an eighth of the 1772 dollar’s 24.443 g of silver.'
	},
	'seeger-1978': {
		group: 'fx',
		tier: 'C',
		context:
			'Mesoamerican cacao, 1555–1559: Viceroy Velasco’s official rate of 140 beans to the Spanish real, each real an eighth of the 25.561 g silver dollar. The only dated official rate found; other figures (80–100 to the real, undated; 40 in 1560) are not used.'
	},
	'wiki-carthaginian-currency': {
		group: 'fx',
		tier: 'D',
		context:
			'The Carthaginian electrum shekel’s gold, 350–270 BCE: 9.4 g at 95% (c. 350–320), 7.2 g at 72% (310s), 7.2 g at 45% (c. 270), from Jenkins and Lewis’s groups.'
	},
	'edvinsson-2010': {
		group: 'fx',
		tier: 'B',
		context:
			'The Swedish daler of account, 1534–1776: Edvinsson’s yearly rate of the riksdaler coin in marks, with his silver for the riksdaler.'
	},
	'ehrenkreutz-1959': {
		group: 'fx',
		tier: 'C',
		context:
			'The Abbasid dinar’s gold, 750–945 and 1099–1258: Ehrenkreutz’s measured fineness of dinars without a mint name and of Baghdad’s, on the dinar’s 4.25 g.'
	},
	'ehrenkreutz-1963': {
		group: 'fx',
		tier: 'C',
		context:
			'The Abbasid dinar’s gold under the Buyids and Seljuks, 946–1092: Ehrenkreutz’s measured fineness, as transcribed by Measuring the Medieval Islamic Economy.'
	},
	'iranica-dirham': {
		group: 'fx',
		tier: 'D',
		context: 'The Abbasid dirham, 750–999: 7/10 of the 4.25 g mithqal, taken as fine silver.'
	},
	'bacharach-1973': {
		group: 'fx',
		tier: 'C',
		context:
			'Egypt’s gold from Saladin to the Ottoman conquest: the dinar traded as a mithqal of 4.25 g, 1171–1424, and the ashrafi from 1425 at its average weights.'
	},
	'munro-2009': {
		group: 'fx',
		tier: 'B',
		context:
			'The Flemish groot’s pure silver at each mint ordinance, 1300–1482, from Munro’s study of the Flemish mints; the Flemish pound of 240 groten is valued from it.'
	},
	'rowiki-organic-leu': {
		group: 'fx',
		tier: 'C',
		context:
			'The Wallachian leu from 1832 to 1866 by the Organic Regulation’s rating of the gold ducat at 31 lei 20 para.'
	},
	'wiki-south-german-gulden': {
		group: 'fx',
		tier: 'B',
		context:
			'The gulden of southern Germany in silver: the Leipzig standard from 1690, the South German gulden of 1754, the Kronenthaler rating of 1807, the Munich treaty of 1837 and the Vereinsthaler of 1857, until the mark.'
	},
	'itwiki-two-sicilies-ducat': {
		group: 'fx',
		tier: 'B',
		context:
			'The ducat of the Two Sicilies by the law of 1818: 22.943 g of silver at 833.33 thousandths.'
	},
	'wiki-brazil-peca': {
		group: 'fx',
		tier: 'B',
		context:
			'The Brazilian real by the gold peça at 7,040 réis, 1747–1807, before the yearly rates begin.'
	},
	'wiki-portuguese-peca': {
		group: 'fx',
		tier: 'B',
		context:
			'The real by Portugal’s gold coin: the peça of 13.145 g of fine gold at 6$400 réis, 1722–1800, before the yearly rates begin.'
	},
	'wiki-convention-gulden': {
		group: 'fx',
		tier: 'B',
		context:
			'The gulden’s silver under the Convention of 1754: 1/20 of a Cologne mark, 11.6928 g, used for 1754–1796, before Austria’s paper money fell away from the coin.'
	},
	'wiki-grivna': {
		group: 'fx',
		tier: 'D',
		context:
			'Rus’ before the kopek: the grivna of silver, a Novgorod ingot of 204 g (11th–14th centuries); then the ruble of account, 216 dengas of 0.8 g (c. 1400), falling to 200 Moscow dengas of 0.4 g (late 15th – early 16th centuries). No fineness given.'
	},

	'fragner-1987': {
		group: 'fx',
		tier: 'C',
		context:
			'Iran’s tūmān of 10,000 silver dinars, valued by gold coins rated in dinars: 176 g of gold in 1552 (D), 19.4 g in 1718, 11.016 g from 1768 and 9.72 g from 1786, the gold taken as fine. Also the Mamluk ashrafi, 1407–1517: about 3.45 g on the ducat’s standard.'
	},
	'kelly-1997': {
		group: 'fx',
		tier: 'D',
		context:
			'Early Irish cattle money in the 7th- and 8th-century law texts: the milch cow equal to an ounce of silver, 24 scruples or 2 séts, and a third of a cumal; the ounce taken as Joyce’s 432 grains troy (about 28.0 g).'
	},
	'celt-au': {
		group: 'fx',
		tier: 'D',
		context:
			'Ireland, 1106: Cellach’s levy of a cow for every six people or half an ounce of silver for every four, which makes a cow three-quarters of an ounce (derived).'
	},
	'annals-of-ulster-1161': {
		group: 'fx',
		tier: 'E',
		context:
			'Ireland, 1161: a church’s tribute of 140 oxen from Ossory, paid as 420 ounces of silver, three ounces an ox. A cow’s worth is worked out from the ox’s.'
	},
	'irish-pipe-roll-1211': {
		group: 'fx',
		tier: 'C',
		context:
			'What cows fetched in King John’s accounts for Ireland, 1210–1212: 40 pence, the median of seven entries for 1,093 cows. The original is lost, and this is printed from a copy made in the 1660s.'
	},
	'ulster-exchequer-1260': {
		group: 'fx',
		tier: 'D',
		context:
			'What a cow was worth in Ulster in 1260–1261, in the English king’s accounts: 40 pence. The same roll lists over 3,000 cows owed by Brian O’Neill, without a price. The roll burned in 1922; this is a copy printed in 1855.'
	},
	'irish-pipe-rolls': {
		group: 'fx',
		tier: 'C',
		context:
			'What cows fetched when the English government in Ireland bought, seized or sold them, 1276–1294: 60 pence, the median of nine entries. The rolls burned in 1922; these are the summaries printed from them.'
	},
	'st-marys-dublin': {
		group: 'fx',
		tier: 'D',
		context:
			'What cows were worth to an abbey in Dublin: taken by the sheriff for debt in 1318, and owed as rent in 1537–1540.'
	},
	'holy-trinity-dublin': {
		group: 'fx',
		tier: 'D',
		context:
			'What a priory in Dublin paid for its plough oxen from 1337 to 1343. A cow’s worth is worked out from the ox’s.'
	},
	'ormond-deeds': {
		group: 'fx',
		tier: 'D',
		context:
			'What a cow was worth in the Earl of Ormond’s lands in Ireland, 1356–1452: 5 shillings to 6s 8d. Most are what jurors said of stolen cattle; one is a contract for 228 cows.'
	},
	'irish-justiciary-rolls': {
		group: 'fx',
		tier: 'C',
		context:
			'What a cow was worth in Ireland from 1295 to 1314, as the king’s courts valued stolen or seized cattle: 5 shillings, the median of 59 entries. The rolls themselves burned in 1922, except one; these are the summaries printed from them.'
	},
	'dublin-wills-1898': {
		group: 'fx',
		tier: 'D',
		context:
			'What a cow was worth near Dublin from 1457 to 1483, in lists of what people left at their death: most often 5 shillings of Irish money. Irish coins lost silver in these years.'
	},
	'bowrey-1905': {
		group: 'fx',
		tier: 'C',
		context:
			'Cowries in Bengal and Orissa in the 1670s: Bowrey’s 3,200 to the rupee, rarely moving more than 2 pun (160 shells); Marshall’s 2,480–3,200, in the editor’s note. Valued through Aurangzeb’s rupee of 175.5 grains of pure silver.'
	},
	'toynbee-1873': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1813–18, from a stated range and one tenant’s petition.',
		context:
			'Cowries in Orissa: the market’s rate at Cuttack in each year from 1805–06 to 1811–12, 5,000 to 8,320 to the sicca rupee, from the Collector’s letter of December 1812; then 6 to 8 kahans of 1,280. Valued through the sicca rupee’s 175.923 grains of pure silver.'
	},
	'caillie-1830': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries between Ségou and Timbuktu in 1828: René Caillié gives 300 for 1 franc 50 and 5,000 for 25 francs, 200 to the franc both times. 1821–27 is set between that and the gold rate of about 1820, which is within 7% of it. The French edition also prices guinée cloth in Senegal in 1824–25.'
	},
	'raffenel-1856': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries in Kaarta, north of the upper Niger, in 1847: Anne Raffenel changed five-franc pieces at 2,500. Carried to 1850.'
	},
	'burton-1863': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries at Abeokuta and Lagos in late 1861: Richard Burton has 18 shillings for a bag of 20,000. A head of 2,000 had varied from 2 shillings to 1 shilling 5 pence.'
	},
	'duncan-1847': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries in Dahomey in 1845: John Duncan counts a head of 2,000 as a Spanish dollar. Hugh Clapperton has the same inland from Badagry in 1826.'
	},
	'forbes-1851': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries in Dahomey in 1849–50: Frederick Forbes has the silver dollar eagerly taken at 2,400 to 2,600, against a nominal 2,000.'
	},
	'bouche-1885': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries on the Slave Coast in 1873–75: Pierre Bouche, a missionary there, has 8,000 to a dollar of five francs as the usual rate of his stay.'
	},
	'prinsep-1858': {
		group: 'fx',
		tier: 'C',
		context:
			'Cowries to the rupee from Elliot’s glossary: 2,400 in 1740, 2,660 in 1766 and 6,600 “at this time” (c. 1845), each valued through the rupee of the day.'
	},
	'gibb-1929': {
		group: 'fx',
		tier: 'D',
		context:
			'Cowries at Mali and Gao, 1352–1353: Ibn Battuta’s 1,150 shells to a gold dinar, the dinar taken as a mithqal of 4.25 g of gold. One traveller’s rate.'
	},
	'wiki-fatimid-coinage': {
		group: 'fx',
		tier: 'D',
		context:
			'The Fatimid dinar, 910–1171: a mithqal of 4.25 g, taken as fine gold, as the dynasty’s dinars were known for their purity (disputed by some studies; the Levant’s were often lighter).'
	},
	'wiki-aksumite-currency': {
		group: 'fx',
		tier: 'D',
		context:
			'The Aksumite gold coin, 270–600: half an aureus (2.725 g) at first, 1.70 g after Constantine’s reform, 1.5 g under Israel; taken at 90% gold, the lowest purity recorded.'
	},
	'tandon-swabi-2023': {
		group: 'fx',
		tier: 'C',
		context:
			'The Kushan gold dinara, c. 95–189: 7.95 g unworn, from a hoard of 120 coins, at 97–99% gold, as Blet-Lemarquand measured it by proton activation and Tandon reports it. The dates of the reigns are still argued over.'
	},
	'bracey-kushan-production': {
		group: 'fx',
		tier: 'C',
		context:
			'The Kushan gold dinara’s fineness by reign, c. 190–375, from the density of more than 100 coins: about 96% under Vasudeva I, 88–93% to about 311, then down to 9% (E). Density gives gold only roughly, since the copper in the alloy is not known. The figures come from the author’s draft, and from about 282 the years follow his reign lengths (D).'
	},
	'wiki-ptolemaic-coinage': {
		group: 'fx',
		tier: 'C',
		context:
			'The Ptolemaic silver drachm, 323–30 BCE: a quarter of the 14.2 g tetradrachm, of pure silver until 137 BCE (C); a third silver after Cleopatra VII’s reform of 51 BCE (D, its weight assumed). The years of debasement between are interpolated.'
	},
	'wiki-coinage-india': {
		group: 'fx',
		tier: 'C',
		context:
			'The Gupta gold coin, 320–467, by its gold: the 8 g dīnāra at 90% under Chandragupta I, and Skandagupta’s 9.2 g suvarṇa at 75–80%. Years between are interpolated (E).'
	},
	'wiki-tanka': {
		group: 'fx',
		tier: 'C',
		context:
			'The Delhi Sultanate’s silver tanka, 1210–1539: one tola of 96 rattis (11.2 g), all silver, from Iltutmish’s reform (C). After Muhammad bin Tughluq’s token coinage of about 1330–1332 the same weight is assumed (D).'
	},
	'turner-1841': {
		group: 'fx',
		tier: 'C',
		context:
			'What Queen Eleanor’s executors paid for gold florins in 1292: 30 pence each. With the penny’s silver it gives gold at 11.4 times its weight in silver.'
	},
	'patent-rolls-1313': {
		group: 'fx',
		tier: 'C',
		context:
			'Pope Clement V’s loan to Edward II, received in March 1314: 160,000 florins at 3s 1½d each, £25,000. With the penny’s silver it gives gold at 14.3 times its weight in silver.'
	},
	'schafer-1911': {
		group: 'fx',
		tier: 'C',
		context:
			'The florin’s price in silver coins, from the papal accounts Schäfer gathered: 12 gros tournois in 1302 (D) and 24 Venetian grossi in 1309, 1317 and 1321–1323 (C). They put gold at 13.5 and 14.4 times its weight in silver. Years between are interpolated (E).'
	},
	'hill-1899-staters': {
		group: 'fx',
		tier: 'C',
		context:
			'The staters of Aegina (580–431 and 404–320 BCE) and Corinth (570–243 BCE) by their silver: the usual full weight in grains, from Head, at the fineness Hill gives from old analyses, 0.960 for Aegina and 0.936–0.961 for Corinth. One figure stands for each whole period. Aegina’s later staters are rated D, as no analysis of them was found.'
	},
	'allen-unger-vellon': {
		group: 'fx',
		tier: 'C',
		context:
			'The Spanish real of 34 maravedís in grams of silver: 1501–1800 from Earl J. Hamilton’s study of Spanish prices (1934), within 2.6% of another scholar’s yearly figures for 1620–1680; 1814–1864 from a series whose own source was not traced.'
	},
	'kelly-vellon': {
		group: 'fx',
		tier: 'C',
		context:
			'The Spanish real as the silver coin of 1497 (1497–1500), and as a twentieth of the Spanish dollar (1801–1813), from a London handbook of 1821. The years between and after come from the Allen–Unger database.'
	},
	'gpih-pelc': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver in a grosz as counted in Kraków, 1369–1496, year by year, from Julian Pelc’s study of the city’s prices (1935). It is the money of everyday accounts, lighter than the grosz coin of 1367.'
	},
	'liganda-piedmont': {
		group: 'fx',
		tier: 'B',
		context:
			'The Piedmontese lira, 1755–1815, by the silver in the scudo of six lire: a royal edict of 1755, which a London handbook of 1821 matches within 0.1%. From 1794 it stands for the good coin only, so C.'
	},
	'egypt-tetradrachm': {
		group: 'fx',
		tier: 'C',
		context:
			'The drachma of Roman Egypt, 20–296 CE, at four to the denarius: the rate its tetradrachm passed at, not the silver in it, which was less, and from the 160s far less. Its value follows the denarius’s, with the same doubts.'
	},
	'ponting-butcher-tyre': {
		group: 'fx',
		tier: 'C',
		context:
			'The Tyrian shekel, 126 BCE – 66 CE: 14.17 g on average, at 96.0% silver, the mean of eight coins of 12 BCE – 52 CE drilled and measured for a university study (95.5–96.9%). One figure stands for the whole period, though no coin before 12 BCE was measured.'
	},
	'locatelli-2025-dinars': {
		group: 'fx',
		tier: 'C',
		context:
			'The Almohad dinar (2.30 g at 99%) and the crusaders’ Saracen bezant (3.44 g at 67.8%, about 1190–1270), by their gold, from a history of the florin.'
	},
	'yoon-2026-tremissis': {
		group: 'fx',
		tier: 'C',
		context:
			'The Visigothic tremissis by its gold, 584–710: 1.516 g in theory, at 75% gold at first, about 50% by 640, 70–75% again under Recceswinth, about 30% under Egica, and 70% at Toledo at the end. Measured by specific gravity, which errs low. The years between are estimates.'
	},
	'peng-1994-yuan': {
		group: 'fx',
		tier: 'C',
		context:
			'The Yuan dynasty’s paper money by the silver it was priced at, in guan of Zhongtong notes to the liang of 37.3 g, 1260–1346: 2 at first, 5 after the conquest of the south, 10 from 1287, 30 by 1330. The first price and that of 1287 have two scholars behind them (C); the others rest on one reading or an official price (D). Nothing after 1346.'
	},
	'shaw-1895-coins': {
		group: 'fx',
		tier: 'C',
		context:
			'Shaw’s tables of mint standards: the Reichsthaler from the imperial edict of 1566 (B) and as altered in 1622 (C), the Dutch lion dollar’s from 1606 (B), and the Lübeck mark’s for 1226–1325 (D, its weight uncertain), for 1609–1724 by Hamburg’s thaler rate and standards (D) and from 1725 (C). Grams are worked out from the Cologne mark of 233.856 g and the Dutch mark of 246.0839 g.'
	},
	'lse-late-medieval': {
		group: 'fx',
		tier: 'C',
		context:
			'The marks of Lübeck (1350–1515) and Prussia (1374–1528) by the silver in the largest coin of the year. A research project’s figures, so C. The Lübeck mark of 1539–1562 is worked out from the thaler’s rate on the same sheet (D), as its coins held more silver than it was worth.'
	},
	'jmp-leeuwendaalder': {
		group: 'fx',
		tier: 'C',
		context:
			'The Dutch lion dollar of 1575–1605: 27.68 g at 0.750 fine, from two articles in the Dutch numismatic yearbook.'
	},
	'zabinski-groschen': {
		group: 'fx',
		tier: 'D',
		context:
			'The Prague groschen’s silver, 1300–1526, read off a chart to about 0.03 g. The Polish handbook behind the chart was not seen, so D. The chart has nothing for 1420–1470.'
	},
	'posvar-1981': {
		group: 'fx',
		tier: 'C',
		context:
			'A study of Bohemia’s mint laws. It gives the Prague groschen’s silver under Wenceslas IV, which backs the chart’s figure for 1384–1407, and under the ordinance of 1469 (C). The figures for 1424–1426 and 1483–1484 are worked out from what it says of the fineness (D).'
	},
	'scirep-almoravid-2024': {
		group: 'fx',
		tier: 'C',
		context:
			'The Almoravid dinar’s gold: the mean weight of 58 coins and the mean fineness of 57, taken as the standard for the whole period.'
	},
	'codrington-1924-pagoda': {
		group: 'fx',
		tier: 'C',
		context:
			'The Vijayanagara pagoda’s gold, 1510–1565, from the coin Goa struck to equal it: 52.8 grains troy at 20¼ carats.'
	},
	'shaw-1895': {
		group: 'fx',
		tier: 'C',
		context:
			'The Castilian maravedí, 1312–1496, by its silver: Shaw’s table of maravedís to the Cologne mark of fine silver and grains of fine silver in each, from 25.85 grains in 1312 to 1.49 in 1454. A secondary table of mint ratings, so C; years between its dates are interpolated.'
	},
	'ruwiki-kopek': {
		group: 'fx',
		tier: 'C',
		context:
			'The Muscovite ruble of 100 silver kopeks, 1535–1703, by the kopek’s weight: 0.68 g from the 1535 reform, 0.47 g after the Time of Troubles, 0.42 g from 1681 and about 0.28 g by 1696, at 960 fine until 1626 (C) and of unstated fineness after (D, an upper bound).'
	},
	'ruwiki-rublevik': {
		group: 'fx',
		tier: 'C',
		context:
			'The Imperial silver ruble before its yearly rates (1839): about 25–26 g of silver from 1704 (Spasskii), 20.74 g by the standard of 1718 (derived from its fineness and the coins to the pound), and 18 g from 1764 (B). The years between are estimated: the silver fell gradually.'
	},
	'ruwiki-assignat': {
		group: 'fx',
		tier: 'C',
		context:
			'The paper assignat ruble, 1769–1843: the silver ruble’s 18 g divided by its yearly average price in paper kopecks, from Russian Wikipedia’s table (after Obruchev and Raeff): at par until 1785, 153 kopecks in 1800, 421 in 1815, and 350 from 1839, when the reform fixed it.'
	},
	'wiki-croeseid': {
		group: 'fx',
		tier: 'D',
		context:
			'The Lydian stater by its gold: the electrum stater of about 14.1 g, 45–55% gold (E), from about 650 BCE; Croesus’s gold stater of 10.7 g from about 550 BCE, then 8.1 g, struck until about 520 BCE (D). Also his silver stater of 10.7 g, ten to the gold one (D).'
	},
	'elayi-2016': {
		group: 'fx',
		tier: 'D',
		context:
			'The coins Tyre, Sidon, Byblos and Arwad struck under Persian rule, by median weight and measured silver. Sidon’s double shekel, 435–333 BCE: C, and D for 372–366, when it was debased, in the end to 74.2%. Tyre’s shekel, 450–333 BCE: C, and D for 393–358, when its silver fell from 98–99% to 66% at a pace that isn’t known. Byblos’s shekel, 450–333 BCE: C from 400, when it was of more than 99% silver; D before. Arwad’s, 440–333 BCE: C from 410, D before.'
	},
	'ashton-2002': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver of Caria, by median weight. The stater of Caunus, 490–390 BCE: C, as eleven small coins of the city were analysed, at about 98.9% silver, but no stater was. The tetradrachm of Hecatomnus, Mausolus and their heirs, 392–334 BCE: D, as no analysis of it is known; 96% is taken, between Caunus’s silver and that of other Persian governors.'
	},
	'silver-lycia': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver stater of Lycia’s dynasts, 520–362 BCE, by median weight, 8.4 to 9.75 g. D throughout: no analysis of its silver is known, and 98% is taken from the coins of Caunus next door and the Persian siglos. Two weights were in use at once, so the range is wide.'
	},
	'petac-2011': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver of the later Persian siglos, 400–330 BCE, from six coins: about 90% until 361, when one had only 78%, and 92.5% after. D, as the coins are few and their years are estimates. It also names the governors whose coins were assayed in 1874, for the Tarsus stater.'
	},
	'tarsus-staters': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver stater that Persian governors struck at Tarsus, 386–334 BCE: the median weight of 35 to 104 coins for each governor, 10.2 to 10.75 g. Its silver, about 94%, is from two assays of 1874 and the figure for the Persian siglos: C for Pharnabazus and Mazaeus, whose kinds of coin were assayed, and D for the others.'
	},
	'gordus-sasanian': {
		group: 'fx',
		tier: 'C',
		context:
			'The Sasanian silver drachm by reign, 224–651: its weight from the Vienna coin catalogues, and its silver from some 400 coins measured with neutrons, read from a figure. From about 3.3 g in the 220s to 3.7–4.0 g later. Shapur I also struck very poor coins. C; D for 224–229, 240–271, 602–621 and 632–651, where few coins were measured or their silver varied widely.'
	},
	'gordus-parthian': {
		group: 'fx',
		tier: 'C',
		context:
			'The Parthian silver drachm, 247 BCE–224 CE: the median silver of 190 coins, each weighed and measured, by reign. It falls from 3.7 g under Mithridates I to 2.3 g at the end. Caley’s chemical assays give nearly the same for Mithridates I and Gotarzes II. Under Orodes II it is the median of 144 coins of one hoard (Caley). C; D before 171 BCE and after 190, where coins are few.'
	},
	'wiki-karshapana': {
		group: 'fx',
		tier: 'D',
		context:
			'The punch-marked silver kārṣāpaṇa of ancient India, about 600 BCE to the start of the common era: 32 ratti, 3.3 g of silver. An approximate weight, so D.'
	},
	'wiki-statute-labourers': {
		group: 'fx',
		tier: 'D',
		context:
			'A labourer’s day in England before the Black Death: the Statute of Labourers (1351) held a mason’s servant to 1½ pence a day in summer, without food, the wage of 1346. A legal ceiling for the summer months, so it may overstate a year’s average day.'
	},
	'rogers-wages': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, 1351–1793: Thorold Rogers’ ten-year averages of what masons’ labourers (to 1582) and labourers to artisans (from 1583) were paid in cash, from many college, manor and building accounts, leaving out men who were fed. About 4 pence a day until the 1540s, 8 pence by the 1570s, 12 pence by the 1650s. Rated C; the 1690s D, as London entries raise their average. From 1703 the last volume, finished by his son, gives the entries without averages: the decade medians outside London (13 to 16 pence) are derived from them and rest on a few places, mostly Cambridge, and on Yorkshire alone after 1782, so rated D.'
	},
	'bowley-agricultural-wages': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England in 1795: A. L. Bowley’s general average of farm labourers’ ordinary weekly wages across England’s counties, 9s, without perquisites or harvest money. A sixth of the week is a day, 18 pence. His averages for eight later inquiries, 1824 to 1892–93, check the yearly series that the app uses from 1800, and his 13s 4d of 1892–93 is the base of the index for 1894–1913.'
	},
	'clark-farm-wages': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, year by year, 1800–1849: Gregory Clark’s estimate of men’s day wages on farms across the country, outside hay and harvest, from wages recorded in farm accounts: 17.6 pence in 1800, 25.4 in 1813, 20.5 in 1849. Within about 3% of Bowley’s averages for 1824–1837. Before 1824 no second source is as close (in 1795 Clark has 14 pence and Bowley 18), so those years are rated D.'
	},
	'bot-farm-wages-1850': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, year by year, 1850–1893: the average weekly cash wage of ordinary farm labourers on the same 69 farms in England and Wales, from the farms’ returns to the Board of Trade, without harvest money or allowances in kind. A sixth of the week is a day: 19 pence in 1850, 27 in the later 1870s. Bowley’s averages over all counties are the same or about 5% higher.'
	},
	'awb-foi-rates': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, 1962–2008, between the years stated elsewhere: the Agricultural Wages Board’s own tables of the minimum weekly wage of an ordinary, later standard, adult farm worker, for every award from 1961 to 2009, released under the Freedom of Information Act. The rate in force in July; a day is eight hours at the week’s hourly rate, the week’s hours taken from the tables’ notes or worked out from the overtime rate. A minimum, below what many earned.'
	},
	'west-1916': {
		group: 'fx',
		tier: 'D',
		context:
			'A labourer’s day in Roman Egypt, 215–259 CE: 2 drachmas, from two papyri, so half a denarius at four Egyptian drachmas to the denarius; rated D.'
	},
	'rasmussen-2024': {
		group: 'fx',
		tier: 'D',
		context:
			'A labourer’s day in Athens about 330 BCE: about one and a half drachmas, a round figure from a survey of the period; rated D.'
	},
	'pakkanen-2023': {
		group: 'fx',
		tier: 'D',
		context:
			'A labourer’s day in the Hellenistic Aegean, 3rd century BCE: about a drachma, a scholar’s estimate from the building accounts of Delos, where craftsmen had one and a half to two Attic drachmas a day; rated D.'
	},
	'jursa-2010': {
		group: 'fx',
		tier: 'C',
		context:
			'Barley in Babylonia, 617–487 BCE: Jursa’s table of dated prices in silver from temple and private archives, each year’s median a point, rated C. Also a letter of the late 8th century: barley at Nineveh in a good year, 100 litres a shekel, rated E. For 1069–416 BCE, where few wheat prices survive, wheat is taken as 1.5 to 1.8 times Mesopotamia’s barley prices (the ratio on a boundary stone of about 964 BCE), rated E. And cattle in 556–539 BCE at 9 shekels a head, Jursa’s own assumption for a temple’s purchases, rated D.'
	},
	'jursa-2015': {
		group: 'fx',
		tier: 'D',
		context:
			'Paid work in Babylonia, 610–539 BCE: a shekel of silver a month for light work (guards, shepherds) and unskilled temple labourers’ silver rations of 0.75 to 1.5 shekels, about 30 days a shekel; rated D. For 1625–632 BCE, when wages were mostly in barley, the traditional norm of a kurru of barley or a shekel a month stands in: 30 days a shekel, rated E.'
	},
	'banaji-2001': {
		group: 'fx',
		tier: 'D',
		context:
			'Casual labour in the late Roman empire: 400 to 650 drachmas a day in Egypt in 314 CE, and a keration (a 24th of a solidus) a day as the usual urban wage later, from 6th- and 7th-century sources; rated D.'
	},
	'farber-2021': {
		group: 'fx',
		tier: 'D',
		context:
			'Hired work in Babylon, 1749–1626 BCE: the mean silver wage of independent workers hired by the month, reign by reign, from one to five contracts each; about 22 to 70 days a shekel, rated D. For 2003–1850 BCE, the Laws of Eshnunna’s shekel a month for a hired man (about 1792 BCE), 30 days a shekel, rated E as it is later than those years. Also barley in 1749–1739 and 1729–1727 BCE, from six dated prices and one household’s account (D).'
	},
	'radner-2007': {
		group: 'fx',
		tier: 'D',
		context:
			'A day’s hired work in Assur, about 631–612 BCE: a shekel of silver for a month’s harvesting, the lowest wage in the city’s contracts, so about 30 days a shekel; rated D, as it rests on one city’s archives late in the Assyrian empire.'
	},
	'curtler-wages': {
		group: 'fx',
		tier: 'D',
		context:
			'A labourer’s day in England, 1351–1400: Curtler’s 3 pence a day without food for the whole half-century, a summary of earlier compilations, rated D. Westminster’s labourers had 3 pence in 1351–52. Rogers prices no unskilled man by the day before 1401; his thatcher, a little above a labourer, had 3½ to 4⅛ pence.'
	},
	'bowley-war-wages': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, 1915–1920: Bowley’s estimates of an ordinary farm labourer’s average weekly wage in England and Wales during the war, allowances included, a sixth of the week: from about 3s 1½d a day in April 1915 to 7s 1½d in May 1920.'
	},
	'bot-agricultural-wages': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, 1894–1913: the Board of Trade’s yearly index of ordinary farm labourers’ weekly cash wages in England and Wales, from the same 156 farms each year, carrying Bowley’s 13s 4d of 1892–93 forward: about 26 pence a day in the 1890s, 29 by 1913. The chaining is derived; the index and Bowley’s averages differ by a few per cent where they overlap.'
	},
	'awb-reports': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, 1953–1961 and 2009: the national minimum wage of an adult farm worker in England and Wales, from the government’s reports on the Agricultural Wages Board: eight hours at the week’s hourly rate (47 hours, 46 from 1960), and in 2009 at the grade 2 standard worker’s hourly rate. A minimum, below what many earned.'
	},
	'hansard-agricultural-wages': {
		group: 'fx',
		tier: 'C',
		context:
			'A labourer’s day in England, 1921–2007: the minimum wage of an ordinary adult farm worker in England and Wales, as stated in Parliament. Until 1939 an average of county committees’ rates; from 1940 one national rate. For 1922–26, 1929 and 1931 it is the average wage paid, as the Ministry of Agriculture or a member gave it. A sixth of the week is a day, or eight hours once the hours are given (1969 on). 1995 and 1997 come from House of Commons Library research papers and 1998 from the Wages Board’s report. Many earned more than the minimum. Years between statements are interpolated; 1953–1961 and 2009 come from the Board’s reports.'
	},
	'wiki-aureus': {
		group: 'fx',
		tier: 'D',
		context:
			'Gold against silver in Rome: the treasury’s 1 to 12 in the 3rd century BCE, and the aureus tariffed at 25 denarii, which with the denarius’s silver gives about 11.7 from Caesar to 63 CE and about 10 after Nero’s reform, to 99. Not later: the tariff held while the denarius lost its silver.'
	},
	'wiki-florin': {
		group: 'fx',
		tier: 'B',
		context:
			'The Florentine florin’s gold: 54 grains (3.499 g), struck without significant change from 1252 to 1533; and the Rhenish gulden that copied it: 3.54 g at 98% in 1354, 3.51 g at 79% by 1419, 3.240 g at 77% by 1626. Converted by weight of gold, and through gold into silver money, wheat and wages from 1284.'
	},
	'wiki-ducat': {
		group: 'fx',
		tier: 'B',
		context:
			'The Venetian ducat’s gold: 3.545 g at 99.47%, on the same standard from 1284 until Napoleon ended the Republic in 1797. Converted by weight of gold. Also Hungary’s gold florin from 1325, taken at Florence’s 3.5 g at 98.6% (D), and its ducat of 3.53133 g at 98.6% from 1526 (C).'
	},
	'wiki-spdollar': {
		group: 'fx',
		tier: 'B',
		context:
			'The Spanish dollar’s silver at each reform: 25.561 g from 1497, 24.809 g from 1728, 24.443 g from 1772 (perhaps less: its true fineness then is believed to have been 0.89). Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-kievan-rus-money': {
		group: 'fx',
		tier: 'D',
		context:
			'The grivna of kuna: 25 kuny of 2 g of silver in the tenth and eleventh centuries, 50 g; in the twelfth, 50 kuny of half the weight, taken as the same 50 g (rough). Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-colombian-real': {
		group: 'fx',
		tier: 'C',
		context:
			'The Colombian real of 1820–1837 at eight to the peso, the peso taken as the Spanish dollar’s silver (rough), to 1826. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-costa-rican-real': {
		group: 'fx',
		tier: 'C',
		context:
			'Costa Rica’s real of 1842–1850 at eight to the Central American peso’s silver. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-argentine-real': {
		group: 'fx',
		tier: 'D',
		context:
			'Argentina’s real at eight to the Spanish dollar’s silver, 1813–1826. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-salvadoran-real': {
		group: 'fx',
		tier: 'D',
		context:
			'El Salvador’s real at eight to the Central American peso’s silver, 1828–1858. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-north-german-thaler': {
		group: 'fx',
		tier: 'C',
		context:
			'The North German thaler of 1667–1857 by its mint standards: Zinna, Leipzig, the Convention and Prussia’s. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'itwiki-lira-lucchese': {
		group: 'fx',
		tier: 'B',
		context:
			'The Luccan lira of 1826–1847: 4.72 g at 666 thousandths, 3.14 g of fine silver. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-voc-guilder': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver in the guilder the Dutch East India Company counted in at Batavia, 1608–1816, worked out from the stuivers that the rijksdaalder, and later the Java rupee, passed for. From 1658 to 1742 “heavy” and “light” guilders were both in use, a quarter apart (D).'
	},
	'wiki-java-rupee': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver in the rupee struck in Java for the Dutch and then the British, 1747–1816: 10.41 g from 1800, by a coin of 1803 as an auction house describes it. Before that the Mughal rupee’s 11.44 g stands for it (D).'
	},
	'wiki-trinidadian-dollar': {
		group: 'fx',
		tier: 'C',
		context:
			'Trinidad’s dollar of 1798–1814: Spanish dollars, cut and countermarked, valued by the dollar’s silver. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-tobagonian-dollar': {
		group: 'fx',
		tier: 'C',
		context:
			'Tobago’s dollar of 1798–1814: Spanish dollars, cut and countermarked, valued by the dollar’s silver. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-livre-parisis': {
		group: 'fx',
		tier: 'C',
		context:
			'The livre parisis at 1¼ livres tournois, a notional rate, through the livre tournois’s silver. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-tuscan-fiorino': {
		group: 'fx',
		tier: 'C',
		context:
			'Tuscany’s provisional lira of 1859–60, “equal to the Sardinian lira”: 4.5 g of fine silver, the French franc’s. Converted by weight of silver, and through silver into wheat and wages.'
	},
	'wiki-achaemenid': {
		group: 'fx',
		tier: 'D',
		context:
			'A soldier’s month in the Persian empire about 500 BCE: one gold daric (25 Attic drachmas), so about 30 days a daric; a soldier’s pay standing for a labourer’s, from a single statement, so rated D.'
	},
	'silver-kbr': {
		group: 'fx',
		tier: 'C',
		context:
			'The Athenian drachma of the Wappenmünzen, Athens’ first coins, 546–516 BCE: half the didrachm’s median weight of 8.45 g, on the Attic standard, from the SILVER die-study database; the dates from Kroll (1993).'
	},
	'wiki-attic': {
		group: 'fx',
		tier: 'C',
		context:
			'The Athenian drachma on the Attic standard, about 4.31 g of silver, c. 515–42 BCE; with one wheat price (3 drachmas a medimnos, c. 400 BCE) and two day wages (a labourer’s third of a drachma before 431 BCE; a drachma on state projects after 429 BCE), each a single figure from a survey, so rated D.'
	},
	'wiki-shekel': {
		group: 'fx',
		tier: 'C',
		context:
			'The Babylonian shekel, a weight of about 8.4 g of silver rather than a coin, c. 2600–61 BCE (land was priced in shekels of silver by the Fara period, c. 2600 BCE); with Hammurabi’s wage for unskilled work, about ten shekels a year (c. 1800 BCE), rated D. Local shekels ran from 7 to 17 g, so these are rough.'
	},
	'wiki-solidus': {
		group: 'fx',
		tier: 'B',
		context:
			'The gold in the Roman and Byzantine solidus, from Constantine (c. 312) to Alexios I’s reform (1092): about 4.5 g for seven centuries, then each reign’s carats as it was debased. Converted by weight of gold, or through gold’s price in silver into wheat and wages.'
	},
	'laughlin-1895': {
		group: 'fx',
		tier: 'C',
		context:
			'Gold against silver by twenty-year averages, 1501–1686, from Soetbeer’s 1879 figures as Laughlin reprinted them: 10.75 at first, 14 by the 1620s and 15 by the 1660s, as American silver flooded Europe. Used to turn gold coins into silver prices, wheat and wages.'
	},
	'wiki-siliqua': {
		group: 'fx',
		tier: 'C',
		context:
			'Gold at about twelve times its weight in silver in Diocletian’s Edict on Maximum Prices (301 CE), for converting gold coins into silver prices before the 1:14.4 of late antiquity.'
	},
	'cripps-2017': {
		group: 'fx',
		tier: 'D',
		context:
			'A hired labourer under the Third Dynasty of Ur, 2100–2004 BCE: a third of a shekel of silver for 20 to 30 workdays, so 60 to 90 days a shekel; a secondary statement, rated D. Carried back to 2600 BCE, before any silver wage survives, rated E.'
	},
	'gov-nmw': {
		group: 'fx',
		tier: 'B',
		context:
			'Today’s day of unskilled work: eight hours at the UK’s national minimum wage for adults, the rate in force on 1 July of each year from 2010 (£5.80 an hour) to 2026 (£12.71). Used by the “in days of work” method, for money of 2009 or earlier.'
	},
	'englund-2011': {
		group: 'fx',
		tier: 'E',
		context:
			'Before silver was money, 3300–2601 BCE: a labourer’s daily ration of barley, the measure of a bevelled-rim bowl (0.78–1.21 litres), so about 100 days of work a hectolitre. A ration rather than a wage, so rated E.'
	},
	'englund-2012': {
		group: 'fx',
		tier: 'D',
		context:
			'Barley’s price in silver before Babylon’s recorded prices: the Ur III norm, a shekel of about 8.33 g for 300 litres (D under Ur III, 2100–2004 BCE), carried from 2600 to 583 BCE as the law codes’ shekel-or-gur keeps it (E). For 2100–2004 BCE wheat is taken as twice barley’s price (E), as the accounts of the time count it.'
	},
	'ross-2023': {
		group: 'fx',
		tier: 'E',
		context:
			'The gold deben of about 13.6 g, about 2700–1550 BCE, valued in silver at Egypt’s low gold:silver ratios before 1100 BCE, 2 to 3.33 (about 35 g of silver); few ratios survive, so rated E. Also gold’s worth in silver 680–500 BCE (Babylonia’s naltar gold, Ephesus, Croesus, the Persian darics, D and E), Sulla’s aureus, and 100–295 CE from the Roman tariff of 25 denarii an aureus at the denarius’s full silver weight (E, not a market price).'
	},
	'perrin-solon': {
		group: 'fx',
		tier: 'E',
		context:
			'Grain in Athens in Solon’s time, early 6th century BCE: Plutarch reports that a medimnos of grain was valued at a drachma for sacrifices. A valuation, not a price, written six centuries later, with the grain unnamed and the drachma a weight of silver before Athens had coins: an order of magnitude, rated E. Also the ox at 5 drachmas in Solon’s laws, which Plutarch took from Demetrius of Phalerum: E for the same reasons.'
	},
	'murray-dem34': {
		group: 'fx',
		tier: 'D',
		context:
			'Wheat in Athens, about 340–330 BCE: “the normal price of five drachmae a medimnus”, as a speech of Demosthenes calls it, against sixteen in a dearth. About 10 litres a drachma. From a lawcourt speech, and dated only roughly, so rated D.'
	},
	'rathbone-vonreden-2015': {
		group: 'fx',
		tier: 'D',
		context:
			'Wheat in Ptolemaic Egypt, 271–61 BCE: prices read in papyri of the Duke Databank, with von Reden’s model of how many bronze drachmas made a silver one. Single payments, so D; E where a price was set in a loan or a petition, or its year is uncertain. Also wheat in Egypt in 475–499, 625–649 and 675–698 CE, at the middle of the normal range in artabas to the solidus (D), and in Athens about 400 BCE, normally 5 to 6 drachmas a medimnos.'
	},
	'eyre-1999': {
		group: 'fx',
		tier: 'E',
		context:
			'Grain in New Kingdom Egypt, 1550–1070 BCE, in copper deben: at Deir el-Medina 2 deben of copper a khar (76.88 litres) of emmer or barley was the notional standard, as Eyre gives it from Janssen. Emmer is a hulled wheat and a notional value is not a market price, so it stands for wheat only in order of magnitude (E).'
	},
	'rademakers-2024': {
		group: 'fx',
		tier: 'D',
		context:
			'The copper deben: the Old and Middle Kingdoms’ of about 28 g from about 2700 BCE, at the New Kingdom’s ratio carried back (E); the New Kingdom’s, about 91 g (90–95 g), 1550–1070 BCE, valued in silver at about 100 of copper to 1 of silver, and 60 to 1 towards the end of the 20th Dynasty (Haring 2009): an average of values in texts, so rated D.'
	},
	'kleber-2016': {
		group: 'fx',
		tier: 'E',
		context:
			'Gold’s worth in silver in Babylonia: red gold, the finest, at 8 shekels of silver under the Kassites and 12 after them (about 1103–943 BCE), when ordinary gold was worth half as much; naltar gold at 12 in the Neo-Babylonian period. Gold was a standard of value under the Kassites, and the later figures come from a few boundary stones, so rated E. Also one price of barley, in 733 BCE (D).'
	},
	'gelb-1991': {
		group: 'fx',
		tier: 'E',
		context:
			'Gold’s worth in silver under the Akkad dynasty (about 2334–2154 BCE): two sales of gold, at 6 and 7.5 shekels of silver a shekel. Two dated texts of unknown purity, so rated E.'
	},
	'weszeli-2010': {
		group: 'fx',
		tier: 'D',
		context:
			'Wheat in Babylonia about 964 BCE: on a boundary stone, the goods paid for two fields are each valued in silver, wheat at 4 and 3 shekels a kurru and barley at 2.23 and 2. Valuations in a land sale rather than market prices, and the date is uncertain by about five years, so rated D. The wheat covers its own years only; the two grains’ ratio (1.5 to 1.8) also turns barley into wheat for 2100–416 BCE. The article also gives the norm of the Kassite and post-Kassite periods, 90 litres of barley a shekel (2 shekels a kurru), used for barley in 1069–723 BCE (E), and dated valuations of about 1034 and 954 BCE (D).'
	},
	'dubberstein-1938': {
		group: 'fx',
		tier: 'E',
		context:
			'Emmer in Babylonia in 571 BCE: one sale of 138 qa for 2 shekels of silver, from Dubberstein’s survey of later Babylonian prices. Emmer is a hulled grain, so this stands in for wheat, rated E, and covers that year only.'
	},
	'hallock-1969': {
		group: 'fx',
		tier: 'E',
		context:
			'Persepolis, 509–494 BCE: tarmu grain (perhaps wheat) was exchanged one for one with barley and at 7½ BAR a sheep; at the Treasury’s later 3 shekels a sheep that is 0.4 shekel a BAR of about 10 litres. Derived through sheep, so rated E; it covers those years only.'
	},
	'cameron-1948': {
		group: 'fx',
		tier: 'E',
		context:
			'Babylonia and Persia, 538–501 BCE: Persepolis’ lowest-paid Treasury workmen under Xerxes had ½ shekel a month in silver, a third to a half of their pay, so about 1 to 1.5 shekels in all; later than the years it stands for, so rated E.'
	},
	'wiki-denarius': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver in a Roman denarius from its introduction (211 BCE) to 200 CE, from its weight and purity. Converted by weight of silver, at a later year’s price of silver: what the metal is worth, not what the coin would buy. Also a day’s pay in Rome: a foot soldier’s third of a denarius about 150 BCE and a labourer’s denarius about 27 BCE (rated D).'
	},
	'marussi-2022': {
		group: 'fx',
		tier: 'C',
		context:
			'Caracalla’s antoninianus of 215, a coin tariffed at two denarii: its weight and its silver, from chemical analyses of Roman coins. It gives the denarius’s silver when the denarius was counted in these coins.'
	},
	'naismith-2017': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver of the pennies struck at Canterbury under Æthelwulf: at first 80–90% pure, falling to 50–60% between the mid-840s and the 850s. With Lyon’s weight of about 1.30 g, a penny of 840–845 held about 1.11 g of silver. Rated D: the weight and the silver come from different coins, and the fall isn’t dated closely.'
	},
	'naismith-2010': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of Offa’s pennies, the first English pennies: about 1.18 g in his Light coinage, 1.30 g in his Heavy coinage of 792/3. Their silver content wasn’t measured, so it is taken as an assayed Norman penny’s, 91%, between the 60% of the 850s and fine silver: rated D.'
	},
	'lyon-1969': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of the pennies struck in Kent in the early ninth century, about 1.36 g. MacKay (2015) gives the silver in Wessex’s coins before 840 as typically 90%, so a penny of 797–839 held about 1.22 g of silver.'
	},
	'mackay-2015': {
		group: 'fx',
		tier: 'C',
		context:
			'The English penny’s debasement of the 850s–870s, from metal analyses: Burgred of Mercia’s pennies at 60–70% silver, Æthelred I’s at 30–35%, Alfred’s of 871–876 at about 20%. A pound of 240 pence held about 200 g of silver in the 850s, about 50 g in the early 870s.'
	},
	'mackay-2019': {
		group: 'fx',
		tier: 'D',
		context:
			'Alfred’s heavier penny of about 1.60 g from c. 880, after the debased pennies of the 870s. Its silver content is taken as an assayed Norman penny’s (91%): rated D.'
	},
	'metcalf-northover-1986': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver content of pennies after Edgar’s reform of c. 973: five assayed pennies of the first issue at 95.1–96.1%. With the Winchester mint’s median weight, 1.55 g (Lyon), the penny of 973–975 held about 1.48 g of silver. Rated D: the weighed and assayed coins are from different mints. Its assays of later types, 976–1065 (medians of 91.2% to 94.6%, some 200 coins), give the silver of the pennies weighed by Lyon and Nightingale.'
	},
	'metcalf-1992': {
		group: 'fx',
		tier: 'D',
		context:
			'The English penny of 899–945, from a hoard buried in Rome about 945. The commonest weights point to a standard of about 1.55 g in most regions, and tests of a selection of the coins found silver falling from about 90% to about 85%. So a penny held about 1.40 g of silver under Edward the Elder, 1.36 g under Æthelstan and 1.32 g under Eadmund. Rated D: the weighed and tested coins are not matched, the silver of single reigns isn’t given, and some coins weighed only 1.25 to 1.35 g.'
	},
	'grueber-keary-1893': {
		group: 'fx',
		tier: 'D',
		context:
			'The English penny of 946–959, by the median weight of the British Museum’s whole coins: 21.5 grains (1.39 g) for Eadred’s 107 and 20.3 grains (1.32 g) for Eadwig’s 32. At the 85–90% and 85–95% silver that Wikipedia gives after Naismith, that is about 1.22 g and 1.18 g of silver. Rated D: the silver is of other coins, and some coins of these years were far baser.'
	},
	'lyon-2012': {
		group: 'fx',
		tier: 'D',
		context:
			'The median weights of the Winchester mint’s pennies, type by type, 976–1152: 1.47 g under Edward the Martyr, 1.40 to 1.63 g in the 980s, 1.44 and 1.34 g in 1003–1016, 1.38 g under William II, 1.29 to 1.36 g under Henry I to 1124 and 1.38 g under Stephen. Their silver comes from assays of other coins: Metcalf and Northover’s to 1016, and one penny of William I from 1088. Rated D, and perhaps high, as Winchester struck heavier than most mints in some issues.'
	},
	'lyon-2006': {
		group: 'fx',
		tier: 'C',
		context:
			'English penny weights from hoards, c. 990–1135: Æthelred II’s Crux and Long Cross at 1.65–1.74 g (991–1002), never above 1.15–1.19 g from Cnut to about 1051, William’s Paxs type of the 1080s at 1.371 g (641 coins), Henry I’s at 21.6 grains. With one assayed penny of William I (91.4% silver) the Paxs type is rated C; the rest D: before 1066 their silver comes from other coins’ assays, and Henry I’s from William’s penny.'
	},
	'nightingale-2008': {
		group: 'fx',
		tier: 'D',
		context:
			'English penny weights of about 1.33 g after 1053 (Edward the Confessor) and in 1153–1158. Silver content taken as an assayed Norman penny’s: rated D.'
	},
	'allen-2005': {
		group: 'fx',
		tier: 'C',
		context:
			'The weight of the English penny from Henry II’s reform of 1158: probably 240 to the Tower pound to 1180, then perhaps 246 (about 1.42 g) in the Short Cross coinage, of sterling silver (92.5%). The pound sterling’s own data starts in 1209.'
	},
	'round-1895': {
		group: 'fx',
		tier: 'D',
		context:
			'Soldiers’ pay in England from the Pipe Rolls of the 1160s: a serjeant a penny a day, a knight eight pence. A soldier’s wage stands in for a day of unskilled work: rated D.'
	},
	'wailly-1857': {
		group: 'fx',
		tier: 'B',
		context:
			'The livre tournois in silver from Saint Louis to 1513: the legal standard of France’s silver coins at each change, from Wailly’s tables of 1857, in grams of silver by his own conversion (a decimal franc of 4.5 g), averaged over each year. Transcribed from the page images and checked by eye, as the scan’s text can’t be read there. Rated B; C where Wailly calculated a standard himself, and in 1352–1360 and 1417–1438, when standards changed every few months.'
	},
	'devroey-2015': {
		group: 'fx',
		tier: 'C',
		context:
			'The Frankish silver denier from the 670s to 877: each period’s weight (1.35 g for the Merovingian denier, 1.24 g under Pepin, 1.7 g from Charlemagne’s reform of 793/4) times its silver content as assayed in the Bibliothèque nationale’s coins. Rated B for the two reformed coinages, C between, D for the Merovingian deniers (40% to 100% silver) and Charles the Bald’s irregular coins before 864. Also the Capitulary of Frankfurt’s ceiling for wheat in 794, 4 deniers a modius of 40 to 55 litres (no size is agreed), rated D.'
	},
	'merkel-2023': {
		group: 'fx',
		tier: 'D',
		context:
			'The Umayyad dirham’s silver, 698–750: about 6% copper at Wasit, the chief mint, until 717–721, then fine silver, in a coin of 2.97 g nominal that the early coins average 2.71 g. A single mint’s alloy and a weight range, so D.'
	},
	'jonson-2014': {
		group: 'fx',
		tier: 'C',
		context:
			'The Umayyad dinar’s gold, 697–750: Abd al-Malik’s standard of 4.25 g (Wikipedia, “Gold dinar”) at the 98% gold this Oxford thesis gives for the caliphate’s post-reform dinars. The legal weight and an average fineness, not a coin-by-coin series, so C.'
	},
	'blet-lemarquand-2010': {
		group: 'fx',
		tier: 'C',
		context:
			'Merovingian gold coins’ fineness by reign, from coins struck in Provence in the names of the emperors and then of the kings: about 95% gold to 613, 4 points less under Clotaire II and again under Dagobert, then a fall after about 640 to under half (rated D), with the hoards’ medians as a check. The solidus’s weight is the mean of the royal solidi the authors assayed, 3.67 g.'
	},
	'grierson-doc3-1973': {
		group: 'fx',
		tier: 'C',
		context:
			'The Byzantine gold coin’s fineness in the 1050s, when it “dropped to about 18 carats”: five histamena of Theodora to Isaac I (1056–58) assayed by specific gravity, 72% to 76% gold, rated C. Also the range of 920 to 975 thousandths for the tenth-century coin, beside Morrisson’s averages.'
	},
	'grierson-doc5-1999': {
		group: 'fx',
		tier: 'C',
		context:
			'The late Byzantine coins’ weights: the hyperpyron of about 4.35 g in the twelfth century, 4.10 g under Michael VIII and 3.6 g under Andronikos II, times Morrisson and Cheynet’s finenesses. And the silver stavraton from about 1367, worth half a hyperpyron: about 8.5 g at 91% to 95.5% silver, 7.2 g at 92.8% after Manuel II’s reform, and 7.09 g at 90.4% under John VIII, all rated C.'
	},
	'morrisson-cheynet-2002': {
		group: 'fx',
		tier: 'C',
		context:
			'Byzantine prices and wages in gold coins (nomismata, the solidus). Wheat “normally sold in Constantinople for 1⁄12 nomisma per modios” from the ninth to the eleventh century, a modios being 17.084 litres: about 2 hectolitres to the coin, rated C. A modest wage was about 10 nomismata a year, here over the authors’ own 250 working days: 25 days to the coin, rated D. Both are in the coin itself, so its gold carries them to other money. The last is Miletos’s of 1073, stated in gold and carried on to 1074 in silver, from which the years to England’s 1157 are joined (E). From then England’s prices stand for wheat, so three later ones aren’t used: Constantinople about 1170, Crete in 1176 and the Venetians’ ceiling at Dyrrachion in 1227. The first two made wheat four to eight times as dear as in England.'
	},
	'morrisson-2002': {
		group: 'fx',
		tier: 'C',
		context:
			'The gold in the Byzantine coin by reign, from assays. Used for Alexios I’s coins before his reform of 1092, at 10.6% gold.'
	},
	'kropff-2016': {
		group: 'fx',
		tier: 'B',
		context:
			'Diocletian’s Edict on Maximum Prices of 301, in Kropff’s translation: a pound of refined silver at 6,000 denarii, and a farm labourer’s day at 25 denarii with his keep. By then the denarius was a unit of account, and the Edict’s bullion price is what one was worth in silver. Its prices are maxima, so the wage is rated D.'
	},
	'estiot-mairat-2012': {
		group: 'fx',
		tier: 'C',
		context:
			'Estiot and Mairat’s account of the Roman coinage from 238 to 301: the antoninianus, worth 2 denarii, fell from about 2.2 g of silver to under 0.1 g by 268; Aurelian’s coin of 274 held 5% of 4.03 g; by 294 it traded at 4 denarii. These give the denarius’s silver through the collapse; years between are estimated.'
	},
	'butcher-ponting-2012': {
		group: 'fx',
		tier: 'C',
		context:
			'Laboratory assays of the Rome mint’s denarii from Trajan to Septimius Severus’s debasement of 194: how fine the silver was, issue by issue. With the coin’s weight, the silver in a denarius from 100 to 214. The authors warn that weights after Trajan are not well known, so most years are rated C, and D where the weight comes from an unsigned course table or a fineness is carried on. The assays count traces of gold, bismuth and lead as silver.'
	},
	'butcher-ponting-2015': {
		group: 'fx',
		tier: 'C',
		context:
			'The weight, fineness and silver of the Rome mint’s denarii by issue, from Augustus to Trajan’s reform. The table calls all its figures approximate, so years are rated B only where the authors’ assays of 2011 also give the fineness. The assays count traces of gold, bismuth and lead as silver.'
	},
	'pannekeet-antoninianus': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver in the antoninianus from Philip to Gallienus (244–267), averaged from assays of 1962 in a self-published paper. Halved here, as if the coin still passed for 2 denarii; its author thinks it had fallen well below that. Small groups of coins, so rated D.'
	},
	'vymazalova-2016': {
		group: 'fx',
		tier: 'E',
		context:
			'What a workman at Deir el-Medina was paid in the New Kingdom: 4 sacks of emmer and 1½ of barley a month. At the notional 2 deben of copper a sack, 11 deben, or 2.7 days’ work a deben. The men were skilled, the grain kept a household and the price is notional, so it gives only an order of magnitude (E).'
	},
	'km-nickel-coin': {
		group: 'fx',
		tier: 'D',
		context:
			'Korea’s nickel coin against the yen in Seoul, month by month from 1898 to 1905, as its value halved. The figures were read off a chart, so they are approximate.'
	},
	'nch-retrospect-1868': {
		group: 'fx',
		tier: 'C',
		context:
			'A yearly review of Shanghai’s trade by its English newspaper, with the tael’s average exchange on London in 1868. The app’s 1867 is an estimate beside it.'
	},
	'kemmerer-pr-silver': {
		group: 'fx',
		tier: 'D',
		context:
			'Puerto Rico’s money from 1879, when Mexican silver pesos were let in and the island’s money followed the price of silver. It gives no exchange rate before 1890, so the app uses the silver in the coin to 1889.'
	},
	'us-mint-gold-1933': {
		group: 'fx',
		tier: 'C',
		context:
			'What gold from American mines sold for in 1933, when the dollar left gold and the price rose by two thirds. The US Bureau of Mines weighted it by the gold sold.'
	},
	'us-gold-reserve-1934': {
		group: 'fx',
		tier: 'B',
		context:
			'The dollar’s statutory price of gold, $35 an ounce, for 1934–1959, which central banks kept the free market near. From 1960 the World Bank’s market prices are used.'
	},
	'young-1925': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C for years given as a high and a low, which take their geometric mean.',
		context:
			'Guatemala’s peso against the US gold dollar, 1871–1920, transcribed from the printed table: yearly averages to 1895, then each year’s high and low.'
	},
	'lon-fx-1929': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C for rates that weren’t always the free market’s.',
		context:
			'Yearly averages in New York for the 1920s, transcribed from the printed table, for years the databases leave out: Bolivia, Colombia, Costa Rica, Ecuador, Peru and Turkey.'
	},
	'lon-fx-1938-39': {
		group: 'fx',
		tier: 'B',
		context:
			'Yearly averages for 1928, and the Australian pound’s for 1928–1932, worked out from the printed percentages of each currency’s gold value.'
	},
	'lon-fx-1941-42': {
		group: 'fx',
		tier: 'B',
		context: 'The Icelandic króna 1926–1944, held to the pound sterling and then to the US dollar.'
	},
	'lon-fx-1942-44': {
		group: 'fx',
		tier: 'B',
		tierNote:
			'C where several rates applied; D for rates set by occupiers, which nobody could freely use, for Lithuania, Latvia and Estonia in 1941, and for Bolivia’s nominal rate of 1935–1936.',
		context:
			'Yearly averages for 1929–1944, worked out from the printed percentages of gold value, or printed in US cents for 1940 and 1941: Bolivia, Costa Rica, Peru, El Salvador, Venezuela, Cuba, Iran, Siam, Turkey, Bulgaria, Lithuania, Latvia and Estonia. Also the rates fixed in occupied Europe, French North Africa and the Belgian Congo.'
	},
	'stjb-1955': {
		group: 'fx',
		tier: 'C',
		context:
			'Official rates of Bulgaria 1948 and 1952–54, Romania 1948 and 1952–53, Czechoslovakia 1947–53 and Ecuador 1950. Read from the page scan. Nobody could freely change the Eastern bloc’s currencies.'
	},
	'stjb-1967': {
		group: 'fx',
		tier: 'C',
		context:
			'Official rates of Czechoslovakia 1953–66, Romania 1954–66, Hungary 1946–66, Poland 1951–66 and Albania 1965–66, with the dates they began. Read from the page scan. Nobody could freely change these currencies.'
	},
	'stjb-ddr-1957': {
		group: 'fx',
		tier: 'C',
		context:
			'Official rates of Bulgaria 1949–52 and 1955–61, Romania 1949–51, Albania 1949–65 and Mongolia 1955–61, with the periods they were in force. Read from the page scan. Nobody could freely change these currencies.'
	},
	'stjb-ddr-1970': {
		group: 'fx',
		tier: 'C',
		context:
			'Official rates of Czechoslovakia, Albania, Poland, Romania and Hungary (1967) to 1969, Mongolia 1962–69 and North Korea 1959–69. Read from the page scan. Nobody could freely change these currencies.'
	},
	'un-ama': {
		group: 'fx',
		tier: 'B',
		context:
			'Average rates for countries and years the other databases leave out: Yugoslavia 1970–1989, the Soviet Union, Czechoslovakia, Albania, Mongolia, Cambodia, South Yemen, North Yemen 1973–1989, Cuba, North Korea, Somalia, Djibouti 1970–1976, and the latest years for a few others. Official rates of currencies that couldn’t be freely exchanged are rated C or D.'
	},
	'bcb-fx': {
		group: 'fx',
		tier: 'A',
		context:
			'Brazil’s official yearly average rate for 1960–1994, in the currency of each year. Used instead of the World Bank’s and the IMF’s, which are 19% too high for those years.'
	},
	'oenb-dinar': {
		group: 'fx',
		tier: 'B',
		context:
			'The Yugoslav dinar’s legal parity against the dollar for 1961–1969, from a study published by the Austrian central bank. Rated C before 1966, when taxes and subsidies on trade made the rates actually paid differ from it.'
	},
	'wb-yugoslavia-1961': {
		group: 'fx',
		tier: 'C',
		context:
			'The rate of 632 dinars per dollar that most Yugoslav trade was based on in the late 1950s, and that the World Bank used itself. Each good had its own multiplier, so it is the middle of a wide range.'
	},
	'nby-lists': {
		group: 'fx',
		tier: 'C',
		context:
			'Official rates in Deutsche Marks: fixed in 1990 (by month), and the new dinar’s peg of 1994–2000 (by year). These replace the World Bank’s figures, which are year-end rates. Black-market rates were weaker by 2000.'
	},
	'oecd-yugoslavia': {
		group: 'prices',
		tier: 'B',
		context:
			'Yugoslavia’s official cost-of-living index for 1956–1989, transcribed from four surveys. Those from 1972 on share a base year and agree where they overlap, apart from a provisional 1971 figure; the 1965 one is joined to them at 1963–64, where both rise 11%.'
	},
	'panic-2023': {
		group: 'prices',
		tier: 'D',
		context:
			'Yugoslavia’s monthly retail price index from 1990 to 1994, through the hyperinflation. It reprints official figures from Bukvić and Ilić (1996); its yearly rises match those in Petrović, Bogetić and Vujošević (1999). Its link to 1989 is our estimate, from monthly changes in the OECD’s 1990 survey.'
	},
	'hjm-vpi-2020': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D in months when prices more than doubled within the year.',
		context:
			'Austria’s monthly retail prices in crowns, January 1921 to December 1924, through the hyperinflation: the statistical office’s index on 1926 weights, as the central bank’s historians publish it. Each year’s months are scaled to average to the yearly index.'
	},
	'frb-1928-01': {
		group: 'fx',
		tier: 'B',
		context:
			'The Austrian crown, the Hungarian korona and the Polish mark and złoty in New York, July 1921 to December 1924: the month’s average rate for cable transfers, in US cents. The crown from September 1922 and the korona from March 1924 are printed with two digits, so their rates are known only to within about 4%.'
	},
	'reichsamt-1925': {
		group: 'fx',
		tier: 'B',
		tierNote: 'D in 1920 and 1922, when prices more than doubled.',
		context:
			'Germany’s statistical office on the inflation it had just lived through: the dollar’s average price in Berlin for 1914–1922, and the national cost-of-living index for 1920–1922. Transcribed from the printed tables.'
	},
	'destatis-ddr': {
		group: 'prices',
		tier: 'C',
		context:
			'What East German households paid, 1985–1990, from Germany’s statistics office. It is joined to the official prices up to 1980, though the office says the country’s old indices can’t be compared.'
	},
	'destatis-1972': {
		group: 'prices',
		tier: 'C',
		context:
			'The official comparison of German prices in 1913/14 and 1924, which carries them across the hyperinflation.'
	},
	'hanke-kwok-2009': {
		group: 'prices',
		tier: 'D',
		context:
			'Zimbabwe’s hyperinflation month by month, 2007 and 2008: official rates to July 2008, then the authors’ estimates from the prices of shares traded in both Harare and London.'
	},
	'zw-parallel': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar cost on Zimbabwe’s parallel market, month by month from 2005 to 2008, from press reports. Used because the official rate was far below it, at times less than a hundredth.'
	},
	'frb-1919-21': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for the Austrian krone, which was collapsing.',
		context:
			'The Czechoslovak koruna and the Austrian krone in New York, July 1919 to December 1920: the average of the months, each halfway between its lowest and highest rate, as no average was published.'
	},
	'ch-stj-1918-20': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for Hungary and for Estonia’s nominal parity.',
		context:
			'Austria-Hungary’s krone in 1918 and Hungary’s korona in 1919 and 1920, which New York didn’t quote: monthly averages in Zurich, crossed with the dollar’s there. Also the Estonian mark’s first month.'
	},
	'haiti-letters-1868': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for the months with no reading, or a doubtful one.',
		context:
			'Haiti’s paper gourde in the civil war of 1868 and 1869, by month: the price of a dollar, in coin or in bills on Europe, in merchants’ letters from Port-au-Prince, as newspapers in the Netherlands and New York printed them.'
	},
	'eesti-majandus-1921': {
		group: 'fx',
		tier: 'D',
		context:
			'The Estonian mark in 1919 and 1920, by month: the pound’s rough price on Tallinn’s free market, put together in January 1921, and the pound’s rate in New York.'
	},
	'ee-statistika-1922': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C for 1921, printed as an index.',
		context: 'The Estonian mark in 1921 and 1922, by month: average buying rates in Tallinn.'
	},
	'ee-statistika-1928': {
		group: 'fx',
		tier: 'B',
		context: 'The Estonian mark from 1922 to 1927: the dollar’s yearly average in Tallinn.'
	},
	'hagstofa-sog18006': {
		group: 'fx',
		tier: 'D',
		context:
			'Iceland’s króna in 1921: a yearly average worked out later from its gold value, as nothing was quoted officially before June 1922.'
	},
	'hagstofa-1984': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1922, when official quotations began in June.',
		context:
			'Iceland’s króna in 1922–1925: Statistics Iceland’s yearly average of its gold value, turned into rates to the dollar.'
	},
	'karnups-lv': {
		group: 'fx',
		tier: 'D',
		context:
			'The Latvian rouble in 1920 and 1921: the pound’s monthly rate in Riga, measured on a chart that prints no figures.'
	},
	'lon-course-1946': {
		group: 'fx',
		tier: 'C',
		context: 'The Lithuanian litas’s parity of ten US cents in its first months, late 1922.'
	},
	'norges-bank-cpi': {
		group: 'prices',
		tier: 'C',
		context:
			'Norway’s prices from 1777 to 1830, and by month in 1812–13, when they averaged 4.5 times 1811’s by the second year. They are wholesale prices, mostly in Bergen, and count in one unit through two changes of money.'
	},
	'batson-1974': {
		group: 'prices',
		tier: 'C',
		context:
			'Bangkok’s cost of living in January, February and March 1944. Thailand’s government prepared the figures that year to argue against Japan’s demands for credit, and its foreign minister printed them in his memoir.'
	},
	'bancaditalia-1945': {
		group: 'prices',
		tier: 'D',
		context:
			'What food cost in Rome and Milan each month of 1944, when the front reached Rome and then divided them. The Bank of Italy printed a chart and no figures. They show how prices moved within a year known from another index.'
	},
	'skig-1947': {
		group: 'prices',
		tier: 'C',
		context:
			'Open-market prices in Seoul by month in 1946 and 1947, under the American military government. The Bank of Chosun averaged 26 everyday goods, from rice to soap. They show how prices moved within years known from another index.'
	},
	'bohlin-2010-ch7': {
		group: 'fx',
		tier: 'C',
		context:
			'What Finland’s mark and the dollar cost in Sweden each month of 1918, which gives marks to the dollar. Nothing was quoted from February to April, during the civil war.'
	},
	'miranda-2021': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Cuba’s informal market each month from January to October 2021, read off a chart. Used because the official rate, 24 pesos, was far below what people paid.'
	},
	'norges-bank-fx': {
		group: 'fx',
		tier: 'B',
		context:
			'What the pound cost at the Christiania exchange each month from April 1819, which gives Norway’s speciedaler to 1874, and the krone to the dollar in 1914 and 1945. Oslo quoted the dollar from September 1914.'
	},
	'michel-1959': {
		group: 'fx',
		tier: 'D',
		context:
			'An American geographer’s study of Afghanistan. It has the afghani’s free market rate on ten dates from 1953 to 1958, given by the central bank to the US Embassy in Kabul.'
	},
	'wb-afghanistan-bazaar': {
		group: 'fx',
		tier: 'C',
		context:
			'The afghani’s rate in Kabul’s bazaar, a legal free market, month by month from 1959 to 1976. The World Bank’s reports took it from Afghanistan’s central bank.'
	},
	'imf-restrictions-1962': {
		group: 'fx',
		tier: 'C',
		context:
			'The IMF’s survey of its members’ exchange rules at the end of 1961. It gives the share of dollars changed at each of several rates.'
	},
	'imf-restrictions-1977': {
		group: 'fx',
		tier: 'C',
		context:
			'The IMF’s surveys of its members’ exchange rules at the end of 1976 and 1977. They date each change of Egypt’s and Jamaica’s second legal rates, and say who used them.'
	},
	'wb-sri-lanka-certificates': {
		group: 'fx',
		tier: 'C',
		context:
			'What a dollar cost in Sri Lanka with the exchange certificate that most payments abroad needed, by year. A World Bank mission compiled it after the certificates were abolished in November 1977.'
	},
	'wagner-diaz-2008': {
		group: 'fx',
		tier: 'C',
		context:
			'Chile’s peso to the dollar, 1945–59, when several rates were in force at once: what importers paid on average, each rate weighted by the imports it paid for.'
	},
	'bcb-historia-monetaria': {
		group: 'fx',
		tier: 'C',
		context:
			'Bolivia’s boliviano to the pound, 1914–1916, 1918 and 1919, measured on a chart in the central bank’s history, which prints no figures; and to the dollar, 1950–52, from the shares of imports it gives for each official rate.'
	},
	'djoulizibaritch-1925': {
		group: 'fx',
		tier: 'D',
		context:
			'The Serbian dinar in the First World War: the premium on coin in October 1915, and what notes fetched privately in Corfu and Salonica in 1917 and 1918, after the drachma.'
	},
	'krstic-2017': {
		group: 'fx',
		tier: 'D',
		context:
			'The Serbian dinar in 1914, at gold par to July, and in 1916, at the National Bank’s own rate in exile. Neither is a market rate.'
	},
	'balan-1925': {
		group: 'fx',
		tier: 'D',
		context:
			'The Romanian leu on Bucharest’s free market, from the pound’s rate in June and December 1915 and June 1916, and what it fetched unofficially in France in 1917. The official and occupation rates are in the notes.'
	},
	'beyda-1921': {
		group: 'fx',
		tier: 'C',
		context:
			'Morocco’s rial in 1910–14 and 1917, from the pesetas hassani paid for 100 French francs, at five to the rial.'
	},
	'goulven-1921': {
		group: 'fx',
		tier: 'C',
		context:
			'Morocco’s rial in 1915 and 1916 by the market, and in 1920 by the official price at which its coins were bought back (D).'
	},
	'acs-liberia-1903': {
		group: 'fx',
		tier: 'D',
		context:
			'The Liberian paper dollar in 1903: what merchants paid for the treasury’s cheques and bills, by a writer’s complaint.'
	},
	'acs-liberia-1907': {
		group: 'fx',
		tier: 'D',
		context:
			'The Liberian paper dollar about 1905–06: its discount, from an American consul-general’s report.'
	},
	'lombard-1911': {
		group: 'fx',
		tier: 'C',
		context:
			'Morocco’s rial from 1892 to 1909: as five Spanish pesetas to 1903, then by the pesetas hassani paid in Tangier for 100 French francs.'
	},
	'schurz-1921': {
		group: 'fx',
		tier: 'C',
		context:
			'Bolivia’s boliviano to the pound in 1917: halfway between the Banco de la Nación’s highest and lowest rate of the year, as no average was published.'
	},
	'frb-1921': {
		group: 'fx',
		tier: 'C',
		context:
			'The Austrian crown and the Polish mark in New York, January to June 1921: halfway between each month’s lowest and highest rate, as no average was published.'
	},
	'lon-memorandum-1926-pl': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D for the yearly figures, and in months when prices more than doubled.',
		context:
			'Poland’s wholesale prices in the last week of each month, 1922 to 1924, through the hyperinflation. They aren’t what households paid.'
	},
	'shanghai-prices-1958': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D in months when prices more than doubled.',
		context:
			'What a US dollar cost on Shanghai’s market each month from January 1947 to May 1949, from a compilation of the city’s prices printed in 1958.'
	},
	'rocha-1991': {
		group: 'prices',
		tier: 'C',
		context:
			'Monthly rises in Yugoslavia’s retail prices, 1987 to 1989, read from a published graph to about one point. The yearly averages agree with the official index to within about 2%.'
	},
	'imf-cr-05-359': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar cost on Zimbabwe’s parallel market each month from 2001 to 2004, read off a chart in an IMF report, to about 50 dollars. Used because the official rate was kept far below it.'
	},
	'xjp-ve': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D in 2017–21, and in months when prices more than doubled.',
		context:
			'What a US dollar cost on Venezuela’s parallel market, day by day from 2010, as DolarToday and EnParaleloVzla published it. The app uses the averages of months and years. For 2012 to 2015 a study’s yearly averages, which agree, are used instead.'
	},
	'growthlab-2016': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Venezuela’s black market, 2012 to 2015: yearly averages from a study of the country’s firms. Used because the official rates were far below it.'
	},
	'wb-gnb-1982': {
		group: 'prices',
		tier: 'D',
		context:
			'Guinea-Bissau’s consumer prices for 1975–79. The report calls them rough, and probably too low.'
	},
	'wb-gnb-1992': {
		group: 'fx',
		tier: 'C',
		context:
			'How much more a US dollar cost on Guinea-Bissau’s parallel market than at the official rate, 1988 to 1990, applied to the official average.'
	},
	'guimaraes-1992': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for 1976, an estimate; for 1977–82, 1984 and 1985, where the World Bank’s reports have a wider gap, and for 1987, when prices more than doubled.',
		context:
			'What a US dollar cost on Guinea-Bissau’s parallel market from 1977 to 1987, as the Ministry of Economy recorded it, and an estimate for 1976 from the gap of 1977. Used because the official rate was less than half of it until 1986.'
	},
	'shindo-1954': {
		group: 'fx',
		tier: 'C',
		context:
			'What a one-yen silver coin cost in Japan’s paper money, 1877 to 1881, when the notes had lost up to two fifths of their value. Applied to the silver yen’s rate, as Japan’s prices of those years are in paper.'
	},
	'droppers-1898': {
		group: 'fx',
		tier: 'C',
		context:
			'What a one-yen silver coin cost in Japan’s paper money, 1882 to 1885, until the notes met silver again. Applied to the silver yen’s rate, as Japan’s prices of those years are in paper.'
	},
	'cesa-64-2002': {
		group: 'fx',
		tier: 'C',
		context:
			'How much more a US dollar cost on Guinea-Bissau’s parallel market than at the official rate in 1991 and 1992, applied to the official average. The study names no source, but its figure for 1991 is that of a thesis of 1992, which covers January to August.'
	},
	'cepal-cub-informal': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Cuba’s informal market from 2023 to 2025, the average the UN’s regional commission gives. Those of 2023 and 2025 leave out December. Used because almost nobody could buy dollars at the fixed official rates of 24 and 120 pesos.'
	},
	'luis-2023': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar cost on Cuba’s informal market in 2021 and 2022, halfway between the rates at the start and the end of each year. No published average was found.'
	},
	'masaoud-almhjobe-2021': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Libya’s parallel market from 2014 to 2017, a yearly average printed on the study’s chart. The study doesn’t say how it was collected. Used because the official rate was far lower.'
	},
	'imf-cr-17-73': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on South Sudan’s parallel market from 2013 to 2016, read off a chart in an IMF report. Averages for July to June read the same way agree with those the IMF prints for 2013/14 and 2014/15.'
	},
	'imf-cr-22-266': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on South Sudan’s parallel market from 2017 to 2020, read off a chart in an IMF report. Averages for July to June read the same way agree with the IMF’s own within 1%.'
	},
	'imf-cr-25-189': {
		group: 'fx',
		tier: 'C',
		context:
			'How much more than the official rate a US dollar cost on Ethiopia’s parallel market in 2018 and 2019, from the monthly figures in an IMF chart. Used where the World Food Programme’s survey covers only about half the year.'
	},
	'imf-cr-26-150': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Burundi’s parallel market in 2024 and 2025, the average of the month-end figures read off a chart in an IMF report. The survey used for earlier years stops in April 2024.'
	},
	'kdi-2024-06': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on North Korea’s markets from 2003 to 2022, because the official rate was far lower. From 2010 it is the year’s average in Pyongyang, Sinuiju and Hyesan, read off charts. Before that it is one or two reports a year, rated D. The reports come from people inside the country, and nobody can check them there. The price of rice in the same three cities, for “In rice”, comes from it too.'
	},
	'bezanson-1951': {
		group: 'prices',
		tier: 'C',
		context:
			'Prices in Continental money month by month, January 1775 to April 1781: a weighted average of fifteen goods at wholesale in Philadelphia, from merchants’ accounts. It is the same index as the yearly figures from Historical Statistics of the United States, on another base.'
	},
	'bok-2026-32': {
		group: 'prices',
		tier: 'C',
		context:
			'What goods and services cost on North Korea’s markets, 2006 to 2025: the Bank of Korea’s index, chained from the yearly changes it prints. State prices were far lower. No change is printed for 2010, after the currency reform of November 2009, so the years before and after can’t be compared. The reports come from people inside the country, and nobody can check them there.'
	},
	'kdi-review-2026-01': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on North Korea’s markets in 2023, 2024 and 2025, the yearly averages of AsiaPress’s reports from the northern provinces. The average of Daily NK’s reports from three cities is within 5% of it. Used because the official rate was far lower.'
	},
	'wfp-market-years': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on the market, averaged over the year from the World Food Programme’s monthly survey: Malawi (Lilongwe) and Sudan (Khartoum) from 2023 to 2025, Libya (Tripoli) from 2018 but for 2022, South Sudan in 2021, 2024 and 2025, Ethiopia (Addis Ababa) in 2017 and from 2020, and Burundi (Gitega) from 2015 to 2023. Used because the official rates were lower than what people paid.'
	},
	'ebrd-tr-2018-tkm': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar cost on Turkmenistan’s parallel market in September 2017 and September 2018, which stand for the two years for want of averages. Used because the official rate, 3.5, was far lower.'
	},
	'ebrd-tr-2019-tkm': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Turkmenistan’s parallel market in the first nine months of 2019. Used because the official rate, 3.5, was far lower.'
	},
	'ebrd-tr-2020-tkm': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar cost on Turkmenistan’s parallel market in January and September 2020. The year’s figure is halfway between them. Used because the official rate, 3.5, was far lower.'
	},
	'ebrd-tr-2021-tkm': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar cost on Turkmenistan’s parallel market in April and October 2021. The year’s figure is halfway between them. Used because the official rate, 3.5, was far lower.'
	},
	'ebrd-tr-2022-tkm': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Turkmenistan’s parallel market in 2022, once it had settled in March. Used because the official rate, 3.5, was far lower.'
	},
	'hronikatm-2026-11': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Turkmenistan’s black market in the years before 2026, used for 2023 to 2025. It comes from a news site run from exile. Used because the official rate, 3.5, was far lower.'
	},
	'afdb-eri-2025': {
		group: 'fx',
		tier: 'D',
		context:
			'Roughly what a US dollar cost on Eritrea’s parallel market in 2025: the official 15.075 nakfa raised by “around 40%”, the bank’s estimate, which it doesn’t date. Earlier years keep the official rate, as no figure was found for them.'
	},
	'wb-mmr-2025-12': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Burma’s parallel market from 2022 to 2024: the average of each year’s daily line, read off a chart in the World Bank’s report. Used because the central bank’s fixed rate was lower than what people paid.'
	},
	'wb-mmr-2026-12': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Burma’s parallel market in 2025: the average of the year’s daily line, read off a chart in the World Bank’s report. Used because the central bank’s fixed rate was less than half of it.'
	},
	'wb-mem-2022': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost in cash at Malawi’s exchange bureaux from 2020 to 2022, read off a chart in the World Bank’s report to about 5 kwacha. The survey used for later years starts in 2023.'
	},
	'nielsen-2004': {
		group: 'fx',
		tier: 'C',
		context:
			'What a Deutsche Mark cost on Belgrade’s black market at the end of each month, December 1990 to January 1994. No table of it has been published, so the values were read from this paper’s graph, whose price curve, read the same way, gives the known figures to within about 3%. The rates a Belgrade newspaper gave on 23 days of 1991–93 agree with it, half of them within 4%, and those another gave on most days of July to November 1993 average within 16% of it. The last three months are less exact (D).'
	},
	'borba-1993': {
		group: 'fx',
		tier: 'C',
		context:
			'What a dollar cost in cash on Belgrade’s streets on 166 days from July 1993 to January 1994, from a table in a daily newspaper of the time, read on scans. The middle of the dealers’ buying and selling prices is used. D on sixteen days whose date or price is less sure. Days without a table have no figure.'
	},
	'danyi-2022': {
		group: 'fx',
		tier: 'C',
		context:
			'What a dollar cost in pengő each day from March 1945 to July 1946, among private dealers and then on the black market. D from 14 July 1946, when it was quoted in tax pengő and is converted by estimate.'
	},
	'botos-2015': {
		group: 'prices',
		tier: 'C',
		context:
			'Prices in Budapest month by month, 1922 to 1924, from the trade unions’ index by Benő Gál. The app uses each year’s average. Rents were held down.'
	},
	'nicb-1927': {
		group: 'prices',
		tier: 'D',
		context:
			'The same index of prices in Budapest at the end of each year from 1914. The yearly averages for 1914–1921 are estimated from those levels. Rents were frozen and many prices controlled.'
	},
	'botos-2016': {
		group: 'prices',
		tier: 'C',
		context:
			'Hungary’s hyperinflation month by month, July 1945 to July 1946: István Varga’s price index and the black-market dollar, both for the last day of the month.'
	},
	'marton-2012': {
		group: 'prices',
		tier: 'B',
		context:
			'Official Hungarian consumer prices for 1953–71, and the comparison of 1938 with the forint’s opening prices in 1946 that carries prices across the hyperinflation. For 1946–52 it gives three years, between which Clio Infra’s changes are fitted (C).'
	},
	'rahlf-2015': {
		group: 'prices',
		tier: 'C',
		context:
			'German prices by Rainer Metz. For 1850–1912 the app weights his eight groups of goods, from food to rent, by what people consumed in 1913; for 1834–1849 it uses his own index, mostly of food, whose averages move as Pfister’s do.'
	},
	'pfister-2010': {
		group: 'prices',
		tier: 'D',
		context:
			'What a basket of goods cost in German towns, in grams of silver. Used for 1500–1833, as averages of five years with equal steps between them, so single bad years don’t show. Before 1800 the app also allows for changes in each coin’s own silver.'
	},
	'bundesbank-ppe': {
		group: 'prices',
		tier: 'C',
		context:
			'What a mark would buy, for 1914–1919, which the Bundesbank marks as highly uncertain. Printed to one decimal, so levels are rounded by up to 4%.'
	},
	'gi-irp': {
		group: 'prices',
		tier: 'B',
		context:
			'Gibraltar’s retail price index from 1974, from its government’s statistics office: the mean of the prices it records each January, April, July and October.'
	},
	'bm-reports': {
		group: 'prices',
		tier: 'B',
		context:
			'Bermuda’s wartime cost-of-living index to 1947 and its consumer price index of 1961–1971, from the British government’s reports on the colony. From 1961 each year is the average of its quarters, or of its months from 1970; four years have a date or two filled in.'
	},
	'bm-cpi': {
		group: 'prices',
		tier: 'B',
		context:
			'Bermuda’s consumer price index from 2006, from its government’s statistics office. Averages for 2006–15 are as printed; later years are the mean of the twelve months it publishes. The UN’s and the ILO’s yearbooks have the same index from 1961.'
	},
	'imf-areaer-1984': {
		group: 'fx',
		tier: 'C',
		context:
			'Ghana’s legal rates from 21 April 1983: two rates, 23.375 and 29.975 cedis per dollar, averaging 24.692, then one of 30 from 10 October.'
	},
	'ilo-ylb': {
		group: 'prices',
		tier: 'B',
		context:
			'The official retail price indices of the Falkland Islands (Stanley, 1973–1988 without rent and 1990–2002 with it) and Saint Helena (1981–2008), and the consumer price index of Bermuda (1973–2002), as the governments reported them to the International Labour Office, from printed editions chained where they overlap. From 1990 the two islands’ match their governments’ own annual means within 0.1% a year.'
	},
	'un-syb-2008': {
		group: 'prices',
		tier: 'B',
		context:
			'The Falkland Islands’ retail price index for 2003, the year after the ILO yearbooks stop, chained to them at 2002; its 2000–02 changes match the ILO’s to rounding. No later year is printed.'
	},
	'un-syb-2011': {
		group: 'prices',
		tier: 'B',
		context:
			'Saint Helena’s retail price index for 2009–2011, the years after the ILO yearbooks stop. It prints 2006–08 exactly as the ILO does, and its changes match the government’s own annual means within 0.1% a year.'
	},
	'sh-inflation': {
		group: 'prices',
		tier: 'B',
		context:
			'Saint Helena’s own retail price index for 2012–2023, the years after the UN yearbook stops: the mean of each year’s four quarters. Its changes match the yearbooks’ within 0.1% a year where the two overlap. 2024 and 2025 are left out, as the index changed from retail to consumer prices during 2024.'
	},
	'wong-2025': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D for 1941 (August to December) and 1945 (February to August).',
		context:
			'Wholesale prices by month in Japanese-occupied Beijing and Shanghai, August 1941 – August 1945, 1936 = 100, from the Bank of Japan’s wartime statistics: the prices of the occupation yuans of North and Central China. Official prices; the black market’s were higher.'
	},
	'hk-cap250-1950': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1944 and 1945, when the yen fell tenfold within the year.',
		context:
			'The Japanese military yen in occupied Hong Kong, 1942–1945: the value Hong Kong’s law of 1948 gave it month by month for settling debts, in Hong Kong dollars per 1,000 yen, through the Hong Kong dollar’s par in sterling. It values debts, not trade: well below the occupation’s official rate.'
	},
	'kratoska-1997': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for 1943–1945’s rates, which fill months the scale doesn’t print, and for 1942’s prices (two months); B for prices in 1943 and 1944.',
		context:
			'The Japanese occupation dollar of Malaya and Singapore, 1942–1945: the legal sliding scale of its value in Malayan dollars, set in 1948–1949 for settling debts, through the Malayan dollar’s par in sterling; and Singapore’s cost of living by month, December 1941 = 100, in occupation dollars.'
	},
	'santamaria-2000': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D for 1896 and 1897, when the war’s notes passed beside gold and silver.',
		context:
			'Prices in Cuba from 1872 to 1897, from what institutions and wholesalers paid for 32 goods: Santamaría’s own index, in gold pesos, turned here into the bank notes people used until 1892. Then food prices from 1903 to 1957: an index by Zanetti and García Álvarez, printed by Santamaría. They don’t say how they made it. Clio Infra’s rates for Cuba repeat it, without 1903, 1935 and 1936.'
	},
	'meisel-1994': {
		group: 'prices',
		tier: 'C',
		tierNote:
			'D for the war: from 1899 in coin and 1900 in paper, when paper prices soared and the sources differ.',
		context:
			'Prices in Colombia’s paper pesos from 1886 to 1905: Pardo’s index of some goods, printed by Meisel. Used for the paper peso, and to 1904 for the silver peso, divided by what a silver peso was worth in paper. Meisel also gives the exchange rate on London by month, used for 1901 to 1903.'
	},
	'buscemi-ridolfi-2026': {
		group: 'prices',
		tier: 'C',
		tierNote:
			'D before 1550, when wheat partly follows Florence’s. 1430–1449 are left out: almost nothing has a price.',
		context:
			'Prices in Venice from 1391 to 1789, as what a household’s basket cost: bread, legumes, meat, oil, wine, cloth, candles, firewood and rent. Published in grams of silver, and put back in lire by the authors’ own figures for the lira’s silver. Used for the Venetian lira, and for the gold ducat in years when its value in lire is known. Not joined to Italy’s prices. The same figures give the lira’s silver from 1473 to 1749: 6.18 g, falling to 2.42 g.'
	},
	'allen-valencia': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D before 1504, when eggs, soap and some cheese are worked out from other goods.',
		context:
			'Prices in Valencia from 1413 to 1785, in its own diners: Hamilton’s prices of wheat, meat, eggs, oil, wine, fuel, soap and cloth, as what a year’s basket cost. Bread is worked out from wheat and wages. Used for the Valencian lliura only, and not joined to Spain’s prices.'
	},
	'reher-ballesteros-1993': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D before 1551, when few goods have prices.',
		context:
			'Spain’s prices from 1501 to 1800, from New Castile: Hamilton’s prices of grain, meat, fish, cheese, wine, oil, fuel and cloth, as an index weighted by what households spent. The authors divided it by the premium on silver, so it is put back in vellón, the money people paid in, by the maravedí’s silver in Allen and Unger’s database. Valencia, Aragon and Navarre had their own money and prices, which it doesn’t cover.'
	},
	'van-riel-2021': {
		group: 'prices',
		tier: 'B',
		context:
			'Dutch prices from 1800 to 1899, from Arthur van Riel’s database (Utrecht University, 2021), built largely from the accounts of welfare institutions and the price lists of shops. The index follows what working families paid, weighed by household budgets of 1853–63, 1886–97 and 1910–11; before 1853 the weights stay the same. His index for all households, richer ones too, stands up to about a quarter higher, in the 1820s. It is joined at 1900 to the later series.'
	},
	'van-zanden-leeuwen-2018': {
		group: 'prices',
		tier: 'C',
		context:
			'Dutch prices for 1795–1799, from the consumer price index in van Zanden and van Leeuwen’s national accounts of Holland (Utrecht University, 2018). It also sets the level of the years before, whose yearly course is Clio Infra’s: that misses part of the rise of 1795. The workbook doesn’t say which goods the index is made from.'
	},
	'maluquer-2013': {
		group: 'prices',
		tier: 'B',
		context:
			'Spain’s consumer prices from 1830 to 1953, from Maluquer de Motes’s index for the Bank of Spain (2013): a new index for 1830–1936, built from prices paid in Spanish towns, and the INE’s urban index from 1936, joined at 1954 to the later series.'
	},
	'bfs-hsso': {
		group: 'prices',
		tier: 'B',
		context:
			'Switzerland’s consumer prices from 1804 to 1913, from the Federal Statistical Office’s Historical Statistics of Switzerland: an index reconstructed by Föllmi (2001) on 1914 = 100, joined at 1914 to the official index and its successors.'
	},
	'boj-1947': {
		group: 'prices',
		tier: 'C',
		tierNote:
			'D for Batavia, some of whose digits are hard to read; for Burma’s 1942, which the table doesn’t print and is filled between December 1941 and March 1943, and 1945; for Beijing’s 1939, August to December only; and for Hsinking’s 1937, July to December.',
		context:
			'Taipei’s wholesale prices for 1939, under Japanese rule. Prices in Manchukuo, occupied China, Burma and Java from the Bank of Japan’s wartime statistics: Hsinking’s, June 1937 = 100, by month from July 1937 to November 1944, in the Manchukuo yuan; Beijing’s wholesale prices, 1936 = 100, by month from August 1939 to November 1944, in the Federal Reserve Bank’s yuan; and Rangoon’s price index, December 1941 = 100, quarterly from March 1943 to August 1945, in the occupation notes, the months between filled log-linearly; and Batavia’s, on the same base, from March 1942. From 1945 the Bank’s Chinese figures are gold prices and are left out.'
	},
	'huff-2020': {
		group: 'fx',
		tier: 'C',
		context:
			'The Japanese occupation rupee of Burma in 1942: at par with the Burmese rupee, which circulated beside it at par in the occupation’s first year, and so at the rupee’s par of one shilling and sixpence. The Netherlands Indies’ occupation guilder that year, at par with the guilder in the same way (D).'
	},
	'gibbs-1949': {
		group: 'fx',
		tier: 'C',
		context:
			'The Japanese military peso of the occupied Philippines, 1942–1945: the Ballantyne scale of its value in Philippine pesos, month by month, which the Philippine courts used after the war; times the peso’s par of two to the US dollar.'
	},
	'bps-1945': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C for 1945, January only.',
		context:
			'Prices in the occupied Philippines, 1942–1945: the Bureau of the Census and Statistics’ cost of living of wage earners and low-salaried workers in Manila, 1941 = 100, by month, in the military notes then in use.'
	},
	'mccusker-1992': {
		group: 'prices',
		tier: 'C',
		tierNote: 'D for 1700–1719, five commodities only.',
		context:
			'Prices in the United States and its colonies, 1700–1773: McCusker’s composite index, wholesale prices at Philadelphia converted into silver, scaled to Clio Infra at 1774, where Clio Infra’s series is the same index.'
	},
	'abs-retail-prices': {
		group: 'prices',
		tier: 'B',
		context:
			'Retail prices by calendar year: in Sydney 1851–1900 (C), then in Australia’s six state capitals to 1921, the Bureau’s A series to 1914 and its C series after. Used instead of Clio Infra’s rates, which run about a year late from 1901 and before 1862 add up the prices of six foods without weights. Printed as whole numbers.'
	},
	'butlin-1986': {
		group: 'prices',
		tier: 'D',
		context:
			'Prices in New South Wales, 1818–1850: an index of eleven foods from Sydney’s newspapers, with no meat, clothing or rent. Used instead of Clio Infra’s rates, which add up nine of the same prices without weights. For 1818–24 we work the index out again, because the printed one undercounts goods without a price.'
	},
	'istat-foi': {
		group: 'prices',
		tier: 'C',
		context:
			'Italy’s prices 1895–1901, where Clio Infra has none: the national statistics office’s index for the households of workers and employees, scaled to Clio Infra at 1902.'
	},
	'enwiki-tael': {
		group: 'fx',
		tier: 'C',
		context:
			'The Qing silver tael by its weight: the treasury (Kuping) tael of 37.301 g, the definition the Republic’s law of 1915 kept, taken as pure silver. Taxes and large sums were paid in silver ingots (sycee) whose fineness varied, so C.'
	},
	'cheung-2008': {
		group: 'prices',
		tier: 'D',
		context:
			'China’s prices 1739–1798: the price of first-grade rice in Hanyang, in taels of silver a shi, a figure a year (1789–91 blank, filled between their neighbours). One good in one city stands in for all prices, so D. A run of its own: nothing links it to China’s prices from 1857.'
	},
	'nbs-compendium': {
		group: 'prices',
		tier: 'A',
		context:
			'China’s consumer prices 1950–1977: the National Bureau of Statistics’ national index, 1950 = 100, joined to BIS’s from 1978, with which it agrees year by year. Official figures, of prices the state set, so for these years they say what the state charged more than what goods fetched. The years before 1950 are joined by an estimate.'
	},
	'dgbas-cpi': {
		group: 'prices',
		tier: 'A',
		context:
			'Taiwan’s consumer price index from 1959, as its statistics office (DGBAS) publishes it. To 1980 it is an urban index, linked by the office to the later one, and to 1970 it covers Taiwan Province only, so those years are rated B.'
	},
	'pwt-na': {
		group: 'prices',
		tier: 'C',
		context:
			'Taiwan’s prices 1951–1958: what households’ purchases cost, from the national accounts. It stands in for a consumer price index, which Taiwan’s statistics office publishes from 1959.'
	},
	'pwt-xr': {
		group: 'fx',
		tier: 'C',
		tierNote: 'B for Taiwan 1957–1982, which agrees with other sources where they overlap.',
		context:
			'Taiwan 1957–1982, which the other databases leave out. Also Iraq 1991–2002, when the official rate (0.31 dinars per dollar) was nominal and the market paid hundreds to thousands. The Table’s “market+estimated” series doesn’t document how Iraq’s figures were made, so they are rated C as estimates.'
	},
	'reinhart-parallel': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D where a dollar cost five times the official rate or more on the parallel market; B where the parallel market asked no more, or there wasn’t one.',
		context:
			'Rates the reliability of official exchange rates for 1946–1998: where a dollar cost over 10% more on the parallel (black) market than the official rate shown, or one of several, it is rated C (Uncertain). Also gives the rate itself for about 200 years between 1942 and 1987 that no other source has or has right, or when few people could buy at the official one (China, Indonesia, Japan, Turkey, Bolivia, Ghana, Guinea, Suriname, Uganda and others), and by month in periods of high inflation in Austria, Iraq, Laos, Nicaragua, Paraguay and Uganda.'
	},
	'irr-unified': {
		group: 'fx',
		context:
			'Confirms a dual, multiple or parallel exchange market in a year before an official rate is rated C for a parallel premium (Reinhart and Rogoff).'
	},
	'bde-weighted-fx': {
		group: 'fx',
		tier: 'B',
		context:
			'Spain’s peseta per dollar for 1939–1958, when trade went through several official rates: the official rates weighted by the basic balance of payments (series 26b). The single official rate stood at 10.95 from 1941 to 1956, and the black market in Tangier was up to five times higher; each year’s note gives both.'
	},
	'pl-official-fx': {
		group: 'fx',
		tier: 'C',
		context:
			'The old złoty’s official rate: 100 to the dollar from April 1946, 400 from September 1947 until the reform of 1950. Black-market rates were several times higher.'
	},
	'lin-2013': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for the old Taiwan dollar, whose prices more than doubled every year.',
		context:
			'Taiwan’s money per US dollar, averaged from monthly figures: the Bank of Taiwan’s selling rate for the new dollar in 1949, 1950 and 1953, and the Taipei market’s for the old dollar, 1946–1949.'
	},
	'zunino-2009': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar earned Uruguay’s exporters on average in 1945–1959, when the state set several rates: a series by García Repetto, read off Zunino’s chart. The free market’s rate, up to two and a half times as high, was only for private services and transfers.'
	},
	'pitt-1981': {
		group: 'fx',
		tier: 'D',
		context:
			'What a US dollar earned Indonesia’s rubber exporters on average in 1962–1966, when the official rate was mostly on paper: the surrender rate, certificates, premiums and dollars they could keep. The free market’s rate was three to six times as high.'
	},
	'wb-as143a': {
		group: 'fx',
		tier: 'C',
		context:
			'Indonesia’s rupiah in 1967: the market rate of export certificates, the basic rate for foreign trade, by month from the central bank. The free market’s rate was about a tenth higher.'
	},
	'un-syb-1955-fx': {
		group: 'fx',
		tier: 'B',
		context:
			'Ceylon’s rupee in 1948, from the UN’s table of exchange rates, which the IMF supplied.'
	},
	'michaely-fx': {
		group: 'fx',
		tier: 'B',
		context:
			'Israel’s pound per dollar for 1952–1955, when several formal rates were in force: Michaely’s exporter’s and importer’s rates, each weighted by the transactions at each rate, combined by the year’s exports and imports in dollars (UN Statistical Yearbook 1955).'
	},
	'fed-bms-1941-1970': {
		group: 'fx',
		tier: 'A',
		tierNote: 'B for years with a caveat (Italy 1946–47, Mexico 1948).',
		context:
			'Annual New York exchange rates for 1946–1949 (16 countries), Canada 1945 and Mexico 1954, transcribed from the printed table and checked against the scans; outranks BIS, the IMF and Clio Infra for those years, so 1949 cross rates use one averaging convention.'
	},
	'imf-par': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C for currencies with multiple exchange rates, where the par may have been nominal.',
		context:
			'Official IMF par values for 1948–1949, filling about 35 currencies no market-rate source covers (Latin America, the Middle East, colonial currencies); 1949 weights the pre- and post-devaluation pars by days in force.'
	},
	'clio-fx': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C before 1900.',
		context:
			'Exchange rates before 1957 (Denzel; Währungen der Welt; IMF), with unit changes undone.'
	},
	'clio-gbp': {
		group: 'fx',
		tier: 'B',
		tierNote: 'C before 1900.',
		context:
			'Rates to the pound sterling (Denzel; Währungen der Welt) for 1790–1948, where no source has one to the dollar, and for 1862–78, when Clio Infra’s own dollar rates are in gold rather than paper dollars. Also the Irish pound against sterling each year from 1701 to 1825: the exchange between Dublin and London.'
	},
	'eurostat-ecu': {
		group: 'fx',
		tier: 'A',
		context: 'Rates of the ECU (1979–1998) and the European Unit of Account (1975–1978).'
	},
	'wb-cpi': {
		group: 'prices',
		tier: 'A',
		context: 'First choice for consumer price indices from 1960.'
	},
	cliopatria: {
		group: 'map',
		context:
			'The borders of states before 1886. They are approximate, the more so the older they are, and say which state held a place, not where its money reached. The app links a currency only to states it names one by one.'
	},
	cshapes: {
		group: 'map',
		context:
			'The borders of states and colonies from 1886 to 2011, as on 1 July. Most occupied countries keep their own borders in the world wars. Crimea, Western Sahara, the West Bank, Gaza, the Golan Heights, Sinai (1967–1979), Kashmir, Tibet (a state of its own from 1913 to 1950), East Timor (in Indonesia from 1976 to 2002) and the Baltic states (in the Soviet Union from 1940 to 1991) are drawn as this source has them. This takes no side.'
	},
	newberry: {
		group: 'map',
		context:
			'The borders of the thirteen colonies that became the United States, and of those states to 1793, as on 1 July: the counties each had that year, joined. Land that a charter gave a colony beyond its counties is left out.'
	},
	nsidc: {
		group: 'map',
		context:
			'The Arctic’s sea ice on the map in the 2010s, with the source below, and the 2020s: where there was ice in at least half of the Septembers of the decade, the month with the least of it.'
	},
	sibt1850: {
		group: 'map',
		context:
			'The Arctic’s sea ice on the map from the 1850s to the 2010s: where there was ice in at least half of the Septembers of the decade. It is put together from ships’ logs, whalers’ records and charts, and from 1979 from satellites; where a month has no record, its authors filled it in from others. Nothing gives the ice before 1850, so the map has that of the 1850s, paler.'
	},
	'natural-earth': {
		group: 'map',
		context:
			'Today’s borders, used from 2012, for small places the other two leave out, and where no border of the time is known; the parts of countries that some colonies’ money is shown by; the areas it lists as disputed; and where towns are. A disputed area has the money of the country that administers it, and a dotted outline. Crimea has the hryvnia to 2013 and the Russian rouble from 2014, and the Golan Heights have Israel’s money: those are the currencies used there. The parts of Donetsk and Luhansk held by Russian-backed forces since 2014 have both the hryvnia and the rouble from 2015, and the rouble alone from 2023. The Donetsk, Luhansk, Zaporizhzhia and Kherson regions are dotted with both from 2022: Russia holds part of them, and the front line isn’t mapped. The northern part of Cyprus has the pound and the lira for 1974–1983, then the lira. Abkhazia and South Ossetia have the rouble from 1993, when the rest of Georgia left it. In South Ossetia Georgia’s money is dotted beside it to 2010, for the Akhalgori district, which Georgia held until 2008. Kosovo has the mark from 1999 and the euro from 2002, dotted with the dinar used in areas with a Serb majority. Tibet has its own srang to 1959, dotted with silver dollars from 1951 to 1962, and the renminbi from 1959, with some of it from 1955 in the Chamdo area, so dotted. Western Sahara is dotted with the peseta to 1976, as how far inland it was used isn’t known, and with the dirham and the Algerian dinar after; from 2012 they are drawn on either side of the sand wall Morocco built. The far south has Mauritania’s ouguiya for 1976–1979. Ukraine’s law has the hryvnia as the only legal tender in Crimea and in these four regions. The UN General Assembly’s resolution 68/262 calls on states not to recognise any change in Crimea’s status, its resolution ES-11/4 does the same for the four regions, and the Security Council’s resolution 497 calls Israel’s extension of its law to the Golan Heights “null and void”. The Security Council’s resolution 541 considers the declaration of a state in northern Cyprus “legally invalid”. Most countries regard Abkhazia and South Ossetia as parts of Georgia. Serbia does not recognise Kosovo’s independence. Western Sahara’s status is unsettled. The colours show the money, not whose land it is.'
	},
	'wb-household-ppp': {
		group: 'prices',
		tier: 'C',
		tierNote:
			'B in a round of the International Comparison Program (2011, 2017, 2021), where the economy took part. D where imputed, more than ten years from a round, or in years when prices more than doubled.',
		context:
			'What household spending costs in each economy, for “Household purchasing power” only. Read by no other method.'
	},
	'wb-deflator': {
		group: 'prices',
		tier: 'C',
		context:
			'Prices of everything the economy produces, for Cuba to 2020, where no consumer price index was found, and for Bermuda in 1960, the year before its own starts.'
	},
	'gus-cpi': {
		group: 'prices',
		tier: 'A',
		context:
			'Poland’s official yearly inflation from 1951, used instead of the World Bank’s and Clio Infra’s. Up to 1989 most prices were set by the state, and shortages hid part of the rise.'
	},
	'beer-1877': {
		group: 'fx',
		tier: 'C',
		context:
			'What Vienna’s paper gulden was worth in silver coin in each month of 1811, the year the old notes were cut to a fifth. Beer took the figures from the Austrian archives.'
	},
	'wb-rtfx-syr': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Syria’s markets, from surveys in 19 to 55 towns: the year’s average for 2019, and by month for 2020–24. Used because the official rate was lower than what people paid.'
	},
	'gus-cpi-months': {
		group: 'prices',
		tier: 'A',
		context:
			'Poland’s official consumer prices by month in 1982, when the state raised most prices at once, in February. Shortages hid part of the rise.'
	},
	'un-syb-53': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Nepal, 2006–08, and Conakry (Guinea), 2007–08, where the World Bank’s index has some years wrong; and in Bermuda, 2003–05.'
	},
	'un-syb-1955': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Port-au-Prince 1951–1953, Caracas 1946–1951, Montevideo and Tegucigalpa 1951–1953, Quito 1952–1953, Santo Domingo in 1948, and seven towns of Iran in 1953. Used instead of Clio Infra’s rates, which are wrong in those years. Printed as whole numbers, so a year’s change can be a point out.'
	},
	'un-syb-1962': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Montevideo, Tegucigalpa and Quito 1954–1959, Lagos 1958–1959, and Iran in 1954, used instead of Clio Infra’s rates. The same table joins Bolivia’s earlier prices to 1960, and gives Mauritius’s for 1959–1960 and Yugoslavia’s for 1952–1955. Printed as whole numbers, so a year’s change can be a point out.'
	},
	'un-syb-1970': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Accra in 1962 and 1963, and in Caracas in 1964, used instead of Clio Infra’s rates, which have a rise in the wrong year or too large. Printed as whole numbers, so a year’s change can be a point out.'
	},
	'bcn-50-anios': {
		group: 'prices',
		tier: 'A',
		context:
			'Average yearly inflation in Managua for 1961–1999, from Nicaragua’s central bank. Used instead of Clio Infra’s rates, which are far too high in the 1960s and put the hyperinflation about a year early.'
	},
	'wb-uga-1995': {
		group: 'prices',
		tier: 'A',
		context:
			'Uganda’s inflation in 1992 and 1993 by its statistics department’s index, printed in a World Bank report of 1995. Used instead of Clio Infra’s rates, which show a fifth less inflation over the two years.'
	},
	'bsl-2023': {
		group: 'prices',
		tier: 'A',
		context:
			'Sierra Leone’s yearly inflation for 2008–2015, from its central bank. The World Bank’s index now shows about half this inflation up to 2014.'
	},
	'un-state-prices': {
		group: 'prices',
		tier: 'C',
		context:
			'Official prices in the USSR (1953–88), Bulgaria (1953–79), Romania (1961–69), East Germany (1950–80) and Czechoslovakia (1953–89). They were set by the state and leave out shortages and private markets, so money lost more value than they show.'
	},
	'statssa-cpi': {
		group: 'prices',
		tier: 'A',
		context:
			'South Africa’s official yearly inflation for 2004–2008, as its statistics office published it. Used instead of the World Bank’s, which shows 6.8% less over the five years and prices falling in 2004.'
	},
	'cbsl-2025': {
		group: 'prices',
		tier: 'B',
		context:
			'Sri Lanka’s average inflation in 2024 and 2025 by its national index. Used instead of the World Bank’s, which shows prices falling 5% over the two years.'
	},
	'wb-mwi-2020': {
		group: 'prices',
		tier: 'B',
		context:
			'Malawi’s average inflation in 2018, used instead of the World Bank’s own index, which is about 3 points higher that year.'
	},
	'ins-gn-2015': {
		group: 'prices',
		tier: 'A',
		context:
			'Average inflation in Conakry in 2014 and 2015, from Guinea’s statistics office. Used instead of the World Bank’s index, whose months for late 2014 repeat earlier ones in reverse order.'
	},
	'cso-lc': {
		group: 'prices',
		tier: 'A',
		context:
			'St Lucia’s yearly inflation for 2020–2025, as its statistics office revised it. Used instead of the World Bank’s, which is about 3% lower by 2021.'
	},
	'bceao-prix-2019': {
		group: 'prices',
		tier: 'B',
		context:
			'Mali’s average inflation in 2018 and 2019, reported by the region’s central bank from the statistics office. Used instead of the World Bank’s, which is 1.6% lower in 2018.'
	},
	'wb-gha-2019': {
		group: 'prices',
		tier: 'B',
		context:
			'Ghana’s average inflation in 2018, used instead of the World Bank’s own index, which is 2 points lower that year.'
	},
	'ons-cpi': {
		group: 'prices',
		tier: 'A',
		tierNote: 'B for 1950–1987, the ONS’s modelled estimates.',
		context:
			'The UK’s consumer prices from 1950: the ONS’s own CPI from 1988, and its modelled estimates of the CPI for 1950–1987, linked to the longer series before. Used instead of the World Bank’s UK series, which runs above it in 1974–2001; the Bank of England’s long-run data uses the ONS CPI too.'
	},
	'bis-cpi': {
		group: 'prices',
		tier: 'A',
		tierNote: 'B before 1960.',
		context:
			'Long consumer price series (many from the 1900s–1920s), spliced onto the World Bank’s. Britain’s is used from 1871.'
	},
	'clio-cpi': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C before 1900, and where blank years are taken as 0% inflation.',
		context:
			'Annual inflation rates used to extend price indices further back (e.g. the US to 1720).'
	},
	'imf-cpi': {
		group: 'prices',
		tier: 'A',
		tierNote:
			'C for months in which prices rose by more than half, or where it differs from the yearly index; D where they more than doubled.',
		context:
			'Monthly consumer prices during high inflation, for economies the BIS doesn’t cover (Bolivia, Russia, Ukraine, Zambia…). Each year’s months are scaled to average to its yearly value. Croatia’s yearly figures for 1986–92 are the averages of these months, as are Ethiopia’s for 1996–97, DR Congo’s for 1986–88 and 1996–97, Burma’s for 1961 and Libya’s for 1965. Libya’s for 1978–79 are estimated from them.'
	},
	'cbl-2009': {
		group: 'prices',
		tier: 'A',
		context:
			'Lesotho’s inflation in 2009, as its central bank reported it. It links prices before and after the change of base in March 2009.'
	},
	'cbn-2002': {
		group: 'prices',
		tier: 'B',
		context:
			'Nigeria’s composite consumer price index for 1983–87, from the Federal Office of Statistics (1985 = 100).'
	},
	'wb-rou-1991': {
		group: 'prices',
		tier: 'B',
		context: 'Romania’s average consumer price rise in 1990, the year price controls began to end.'
	},
	'imf-weo': {
		group: 'prices',
		tier: 'B',
		tierNote:
			'C for years before another index starts, which can be the IMF staff’s estimates, and for Djibouti 1991–1999, where the figures cover expatriate households only.',
		context:
			'The only index for Taiwan, Turkmenistan, Eritrea and Somalia; extends others backwards or to the latest year where the two move together in the years they share; fills gaps inside others; and bridges Lesotho 1997–98, where the World Bank index changes base. Actual years only, never projections.'
	},
	'escwa-sa-1989': {
		group: 'prices',
		tier: 'A',
		context:
			'Iraq’s official consumer price index for 1979–1987 (Central Statistical Organization), which no database carries; transcribed from the printed table and chained to the World Bank series at 1978. Iraq published nothing for 1988–1989, and the World Bank series restarts in 1990 on a different base, so conversions across those years are unavailable.'
	},
	'hcca-5-money': {
		group: 'fx',
		tier: 'D',
		context:
			'Bukhara’s tenga in 1785–1790, by the weight and fineness of the coin after the reform of 1785. It is the coin’s silver, not a rate anyone recorded.'
	},
	'liganda-itpp': {
		group: 'fx',
		tier: 'C',
		context:
			'The Roman scudo from 1753 and the Papal lira of 1866 by their silver, as Liganda works it out from the mint laws; within 2% of Kelly’s figure of 1821.'
	},
	'prammatiche-1804-v7': {
		group: 'fx',
		tier: 'B',
		context:
			'The Neapolitan ducat by its silver, 1734–1783: the usual fineness of Naples’s coins, as a decree of 1756 states it.'
	},
	'liganda-itsz': {
		group: 'fx',
		tier: 'B',
		context:
			'The Neapolitan ducat by its silver, 1784–1817: the mint’s standards of 1784 and 1794, which assays printed in London in 1821 confirm.'
	},
	'bianchini-sicilia-1841': {
		group: 'fx',
		tier: 'B',
		context:
			'The Sicilian onza by its silver, 1735–1839: the mint’s standard to 1820, which an assay printed in London in 1821 puts 2.4% lower, then three Neapolitan ducats.'
	},
	'liganda-itsa': {
		group: 'fx',
		tier: 'C',
		context: 'The Sardinian lira of 1816 by its silver: 4.5 g, the French franc’s.'
	},
	'liganda-itlv': {
		group: 'fx',
		tier: 'C',
		context:
			'The lira of Lombardy–Venetia by its silver, 1823–1858: 3.898 g, a third of Austria’s convention gulden.'
	},
	'liganda-mt': {
		group: 'fx',
		tier: 'C',
		context:
			'The Maltese scudo by its silver, about 1755–1800, which Kelly’s figure of 1821 confirms.'
	},
	'kelly-cambist-1821': {
		group: 'fx',
		tier: 'C',
		context:
			'The Maltese scudo, 1801–1825: two fifths of the Sicilian dollar, whose silver a London handbook for merchants gives in 1821.'
	},
	'syb-1913': {
		group: 'fx',
		tier: 'C',
		context:
			'Ethiopia’s birr of 1894–1936 by its silver: the weight and fineness of Menelik’s dollar, as a London yearbook gave them in 1913.'
	},
	'lon-memorandum-1926': {
		group: 'fx',
		tier: 'B',
		context:
			'The Danzig gulden’s first rates, December 1923 and 1924, and those of the Latvian rouble, the lats and the litas, 1922–1924, and the Estonian mark, 1923–1924: monthly rates on New York, as the League of Nations printed them.'
	},
	'lon-syb-1934-35': {
		group: 'prices',
		tier: 'B',
		context:
			'The cost of living in the Free City of Danzig, 1925–1934, transcribed from the printed table.'
	},
	'lon-syb-1931-32': {
		group: 'prices',
		tier: 'B',
		context:
			'Cost of living for Egypt 1921–1928 (Cairo), Colombia 1924–1931 (16 towns) and Italy 1929 (Milan), replacing Clio Infra’s figures, which diverge from these indices, and Hungary 1925–1928 (Budapest); transcribed from the printed table. Egypt is chained to the 1938/39 yearbook at 1929, Colombia at 1923, Italy at 1928 and 1930, Hungary to the 1942/44 yearbook at 1929.'
	},
	'lon-syb-1938-39': {
		group: 'prices',
		tier: 'B',
		context:
			'Egypt’s cost of living for 1929–1938 (Cairo), replacing Clio Infra’s figures, which fall far below the index after 1920; transcribed from the printed table and chained at 1939, where Clio Infra rejoins it. Egypt’s earlier years are moved to join the index at 1920. Also Danzig’s cost of living, 1935–1938.'
	},
	'asi-cost-of-living': {
		group: 'prices',
		tier: 'C',
		context:
			'French Indochina’s prices 1910–1930, in piastres: the cost of living of Hanoi’s working class to 1925, then Saigon’s, joined at 1925. One city stands in for the country, so C. 1923 and 1924 aren’t printed and are filled between their neighbours. Carried on to 1942 with the League of Nations’ figures for Saigon. A run of its own: nothing links it to Vietnam’s prices from 1980.'
	},
	'schuyler-1876': {
		group: 'prices',
		tier: 'D',
		context:
			'Prices for the Bukharan tenga 1862–1871: the mean of wheat, barley, rice, mutton and mutton tallow at Katta-Kurgan, near Samarkand, compiled by a Russian officer. Five foods in one town, so D. 1870 was a year of famine. A run of its own: nothing links it to Uzbekistan’s prices today.'
	},
	'lon-syb-1942-44': {
		group: 'prices',
		tier: 'B',
		context:
			'Cost of living for Southern Rhodesia 1929–1944 (six towns), the base of Rhodesian prices before 1980, which Clio Infra’s rates extend; Hungary 1929–1943 (Budapest), the pengő-era index; Colombia 1938–1943 (Bogotá), replacing Clio Infra’s figures, which leave 1941 blank, chained at 1937 and 1944; the link between Egypt’s 1938 and 1939; and Indochina 1931–1942 (Saigon), at C. Transcribed from the printed table.'
	},
	'diaz-wagner-cpi': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C before 1900. D inside 1972–1977, when prices more than doubled each year.',
		context:
			'Chile’s consumer prices for 1810–1927 and 1962–1980. To 1880 they rest on what convents and a school around Santiago paid, every five years, with the years between from wholesale and British prices; then on collected prices of 17 goods, 34 goods from 1900, and the statistics office’s from 1913. They are joined to the BIS’s index at 1928. For 1962–1980 they are by year, and by month for 1972–1977. The official index recorded set prices while many goods sold for more; this one follows two published corrections, by García and Freyhoffer (1970) for the 1960s and by Cortázar and Marshall (1980) for the 1970s. Joined to the World Bank’s index at 1981.'
	},
	'cendas-basket': {
		group: 'prices',
		tier: 'C',
		tierNote:
			'D inside 2015–2017, when prices more than doubled each year, and for the months of 2017.',
		context:
			'Venezuela’s consumer prices for 2014–2017, by year, and by month for 2015–2017, where the official index’s pattern of months is raised to this basket’s yearly level. The research centre of the teachers’ federation priced a family’s monthly needs in shops, where many goods sold for far more than the controlled prices in the official index. Read in press reports of its bulletins. Joined to the official index at 2017, and at 2013 for the years before.'
	},
	'san-luis-ipc': {
		group: 'prices',
		tier: 'B',
		context:
			'Argentina’s consumer prices for 2007–2015, from the province of San Luis. The national statistics office recommended it in January 2016 in place of its own index for those years’ methods, which it could not explain. Joined to the national index at 2016.'
	},
	'oenb-cpi': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C before 1820 and for 1915–1924 and 1939–1947.',
		context:
			'Austria’s consumer prices for 1800–1959, as its central bank chained them through the empire’s end, the hyperinflation of 1921–1922 and the changes of currency; joined to the World Bank’s index at 1960. The bank leaves changes of unit out of its index, so the gulden’s two, in 1811 and 1858, are added from the rates it gives.'
	},
	'banrep-revista': {
		group: 'prices',
		tier: 'C',
		context:
			'Food prices in 16 Colombian towns, 1932–1936, from the central bank’s review: 15 foods, unweighted. They link the League of Nations’ index, to 1931, with Bogotá’s cost of living from 1937.'
	},
	'ibrd-thailand-1950': {
		group: 'prices',
		tier: 'C',
		context:
			'The Bank of Thailand’s cost of living in Bangkok, 1938–1947, as a World Bank report printed it. The war years may be too low; 1939 and 1943 are rough.'
	},
	'th-syb-1945-55': {
		group: 'prices',
		tier: 'B',
		context:
			'The cost of living of low-paid workers in Bangkok, 1948–1952, from Thailand’s official yearbook; the app uses the mean of the months.'
	},
	'ine-ultramar-1953': {
		group: 'prices',
		tier: 'C',
		context:
			'Retail prices from 1939 to 1952 or 1953 in Macau and the capitals of Cape Verde, Guinea-Bissau, São Tomé, Angola and Mozambique, from Portugal’s yearbook of its overseas provinces. Food, fuel and household goods only.'
	},
	'un-city-prices': {
		group: 'prices',
		tier: 'C',
		context:
			'Prices in Saigon in 1949–73, and in Jakarta in 1948 and 1950–59 (food only to 1957). They cover one city each, and from 1955 Saigon’s are South Vietnam’s only. Jakarta’s are rated D.'
	},
	'statbel-1980': {
		group: 'prices',
		tier: 'B',
		context: 'Belgium’s official retail price index, 1920–39, with April 1914 as its base.'
	},
	'ires-leuven-1952': {
		group: 'prices',
		tier: 'C',
		context:
			'Retail prices in Belgium in 1945, from a university institute. It joins the prices before the war to those after.'
	},
	'bcs-manila-1954': {
		group: 'prices',
		tier: 'B',
		context:
			'What wage earners’ families paid in Manila, 1935–37, and the falls of 1946 and 1947 after the war.'
	},
	'hanke-gg-2020': {
		group: 'prices',
		tier: 'D',
		context:
			'Kraków’s retail prices by month under the German occupation, 1940–44, read off a chart. Prices in other cities could differ widely.'
	},
	'simeonova-2023': {
		group: 'prices',
		tier: 'D',
		context:
			'A study’s chart of consumer prices in Bulgaria, measured for 1948–1951, the only years with no printed index. The authors calculated it themselves.'
	},
	'dertilis-mitrofanis': {
		group: 'prices',
		tier: 'C',
		context:
			'A general price index for Greece before 1914, printed in a standard history of the Greek state. Its method isn’t published. Used instead of Clio Infra’s figures, which follow the whole economy rather than prices paid.'
	},
	'un-wes-romania': {
		group: 'prices',
		tier: 'D',
		context:
			'Romania’s official prices for 1950–1960, worked out from average pay, real wages, retail trade and the UN’s notes on retail prices. For 1952 the sources disagree on trade, so pay and real wages alone are used. Romania published no index for these years, and shortages and private markets are left out.'
	},
	'nsi-bg-1956': {
		group: 'prices',
		tier: 'C',
		context:
			'Bulgaria’s official retail prices for 1952, the year its currency was reformed. The state set them, so they leave out shortages and private markets.'
	},
	'allen-china-2011': {
		group: 'prices',
		tier: 'D',
		context:
			'The cost of a poor family’s goods in Beijing, for 1912 only, where Clio Infra’s figure looks wrong.'
	},
	'destatis-ydr-1970': {
		group: 'prices',
		tier: 'C',
		context: 'The cost of living in Aden, 1965–67, standing in for South Yemen.'
	},
	'wb-ydr-1976': {
		group: 'prices',
		tier: 'C',
		context: 'The cost of living in Aden, 1970–75, standing in for South Yemen.'
	},
	'wb-ydr-agriculture': {
		group: 'prices',
		tier: 'C',
		context: 'The cost of living in Aden, 1976–81, standing in for South Yemen.'
	},
	'escwa-sa-1987': {
		group: 'prices',
		tier: 'C',
		context: 'Consumer prices in Aden, 1982–84, standing in for South Yemen.'
	},
	'wb-yemen-1992': {
		group: 'prices',
		tier: 'C',
		context:
			'Consumer prices in Aden, 1985–89, standing in for South Yemen, and in Sana’a and the northern towns, 1985–90, for North Yemen.'
	},
	'un-syb-1948': {
		group: 'prices',
		tier: 'C',
		context:
			'Consumer prices from the first UN yearbook, joined to other years: Bulgaria 1942–47, Bucharest 1941–47, Iran 1936–47, Rangoon 1931–41, Saigon 1943–48 and Prague 1929–48. Official prices, at a time of shortage and black markets. Also Warsaw’s prices in 1945 against 1937, which join Poland’s across the war.'
	},
	'un-syb-1951': {
		group: 'prices',
		tier: 'C',
		context:
			'Warsaw’s cost of living in 1938 and 1939 (part of the year). With the 1948 yearbook’s figure for 1945, it joins Poland’s prices across the war.'
	},
	'faostat-cp': {
		group: 'prices',
		tier: 'A',
		context:
			'Consumer prices for Curaçao, the Cayman Islands, New Caledonia and Burma in the latest years, from the official indices FAO collects. It estimates Burma’s months from August 2022.'
	},
	'wb-mpo-er': {
		group: 'prices',
		tier: 'C',
		context: 'Eritrea’s inflation from 2020, as the World Bank’s staff estimate it for Asmara.'
	},
	'gbos-cpi-2025': {
		group: 'prices',
		tier: 'B',
		context:
			'Gambia’s consumer prices for the last two months of 2025, which the IMF’s index lacks.'
	},
	'snbs-cpi-2025': {
		group: 'prices',
		tier: 'B',
		context: 'Somalia’s average inflation in 2025, from its statistics office.'
	},
	'reach-jmmi-ssd': {
		group: 'prices',
		tier: 'D',
		context:
			'What a basic household basket cost on South Sudan’s markets from May 2025 to December 2026. Used because the official index stopped in May 2025.'
	},
	'frankfurter-years': {
		group: 'fx',
		tier: 'A',
		context:
			'Yearly average rates for 2026, which no database has yet. The app averages the months of central banks’ daily rates: of all of them together, or of the currency’s own bank where the two differ. B or C where the same sum for 2025 is further from the official average.'
	},
	'asiapress-2026': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on North Korea’s markets in 2026, the average of AsiaPress’s weekly reports from the northern provinces. Used because the official rate was far lower.'
	},
	'bcc-2026': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost the public in Cuba in 2026, at the central bank’s floating rate. Used because the fixed official rate was far lower.'
	},
	'onei-series-1996': {
		group: 'prices',
		tier: 'C',
		context:
			'What Cuban households spent in 1996–2007, at the prices of the day and at those of 1997. The ratio gives the rise in prices in every market.'
	},
	'onei-hogares-2008': {
		group: 'prices',
		tier: 'C',
		context:
			'What Cuban households spent in 2008–2019, at the prices of the day and at those of 1997, from four yearbooks. The ratio gives the rise in prices in every market.'
	},
	'mods-cpi-2026': {
		group: 'prices',
		tier: 'A',
		context: 'South Korea’s average consumer prices in 2026, which the databases lack.'
	},
	'surs-cpi-2026': {
		group: 'prices',
		tier: 'A',
		context: 'Slovenia’s average inflation in 2026, which the databases lack.'
	},
	'ubos-cpi-2026': {
		group: 'prices',
		tier: 'A',
		context: 'Uganda’s average consumer prices in 2026, which the databases lack.'
	},
	'statbel-cpi-2026': {
		group: 'prices',
		tier: 'B',
		context: 'Belgium’s inflation in December 2026, which completes the IMF’s months of the year.'
	},
	'knbs-cpi-2026': {
		group: 'prices',
		tier: 'B',
		context:
			'Kenya’s consumer prices in the last three months of 2026, which complete the IMF’s months of the year.'
	},
	'inei-cpi-2026': {
		group: 'prices',
		tier: 'A',
		context: 'Peru’s consumer prices in each month of 2026, for the whole country.'
	},
	'zamstats-cpi-2026': {
		group: 'prices',
		tier: 'B',
		context:
			'Zambia’s inflation in the last months of 2026, which completes the IMF’s months of the year.'
	},
	'onei-hogares-2024': {
		group: 'prices',
		tier: 'C',
		context:
			'What Cuban households spent in 2020–2024, at the prices of the day and at those of 1997. The ratio gives the rise in prices in every market, where the official consumer index mostly measures state shops.'
	},
	'onei-ipc-2025': {
		group: 'prices',
		tier: 'D',
		context:
			'Cuba’s official consumer price index, used for 2025 alone, as the national accounts aren’t out. It rises less than independent estimates do.'
	},
	'sy-psc-2026': {
		group: 'prices',
		tier: 'B',
		context:
			'Syria’s official consumer price index for 2011–2025, from a study its statistics commission published in 2026.'
	},
	'schuler-asia': {
		group: 'fx',
		tier: 'C',
		context:
			'Yemen’s silver riyal, 1924–64: the silver in it, the same as the Maria Theresa thaler’s.'
	},
	'quintessences-budju': {
		group: 'fx',
		tier: 'C',
		context:
			'What the Algerian budju passed for in private dealings from 1830. The page doesn’t say where it has the figure from.'
	},
	'rhodes-1983': {
		group: 'fx',
		tier: 'D',
		context:
			'What Tibet’s silver tangka passed for in 1879, six annas of the Indian rupee, from an explorer’s report. It is carried back to 1800.'
	},
	'poole-1887': {
		group: 'fx',
		tier: 'D',
		context:
			'What Persia’s silver ʿabbāsī weighed from 1629 to 1767, from Jonas Hanway’s tables and the British Museum’s own coins. The coins weren’t assayed, so the silver is counted as pure.'
	},
	'whitehead-1934': {
		group: 'fx',
		tier: 'D',
		context:
			'The standard weights of the Afghan rupee under the Durrani shahs, from the coins in the Lahore museum. The coins weren’t assayed, so the silver is counted as pure.'
	},
	'kann-1927': {
		group: 'fx',
		tier: 'D',
		context:
			'What the Shanghai tramways lost each year, 1908–1912, in changing their copper fares into silver dollars. It gives the cash to the dollar in one city, counting the ten-cash coin as ten cash.'
	},
	'slatin-1896': {
		group: 'fx',
		tier: 'B',
		context:
			'The silver in the Mahdist state’s dollars, and what they passed for at Omdurman about 1895, from an Austrian officer held there until that year.'
	},
	'china-year-book-1935': {
		group: 'fx',
		tier: 'A',
		context: 'What China’s customs gold unit was in law: its gold, and 40 US cents, from 1930.'
	},
	'becker-1938': {
		group: 'fx',
		tier: 'B',
		context:
			'China’s customs gold unit in US dollars, 1931–34: the customs’ own averages, copied from their returns of trade.'
	},
	'china-year-book-1939': {
		group: 'fx',
		tier: 'B',
		context:
			'China’s customs gold unit in US dollars, 1935–37, and at the customs’ rate in yuan for 1938.'
	},
	'china-handbook-1943': {
		group: 'fx',
		tier: 'C',
		context:
			'China’s imports in yuan and in customs gold units, 1939–41, which give the customs’ rate between the two.'
	},
	'cig-manchuria-1947': {
		group: 'fx',
		tier: 'D',
		context:
			'The Northeast yuan at Changchun on three days of autumn 1946, in US dollars, and its rate in ordinary yuan.'
	},
	'frus-1948-mukden': {
		group: 'fx',
		tier: 'C',
		context:
			'The Northeast yuan in ordinary yuan for 1947: a consul’s word on the rate of the two years before.'
	},
	'tw-archives-gold-yuan': {
		group: 'fx',
		tier: 'B',
		context:
			'The official rate of the Northeast yuan in 1948, and what the law of August 1948 gave for it, from images of the documents.'
	},
	'fisch-1988': {
		group: 'fx',
		tier: 'D',
		context: 'The B yen’s provisional rate of January 1945, which only the invading forces used.'
	},
	'ryukyu-ordinances': {
		group: 'fx',
		tier: 'A',
		context:
			'Okinawa’s B yen: at par with the Japanese yen in 1946, and 120 to the US dollar from April 1950 until dollars replaced it in 1958.'
	},
	'ryukyu-mission-1949': {
		group: 'fx',
		tier: 'C',
		context:
			'Okinawa’s B yen in 1947–49: the military rate of 50, and about 140 on the black market in late 1949.'
	},
	'laporte-1908': {
		group: 'fx',
		tier: 'B',
		context:
			'The livre of the Isles of France and Bourbon in Spanish dollars: the East India Company’s rate from 1729, its paper year by year in 1760–66, and the paper of the 1790s.'
	},
	'unienville-1838': {
		group: 'fx',
		tier: 'B',
		context:
			'What the Spanish dollar was rated at in the livres of the Isles of France and Bourbon, 1767–81, by the colony’s archivist.'
	},
	'prentout-1901': {
		group: 'fx',
		tier: 'B',
		context:
			'The colonial livre in coin from 1803, 10 to the Spanish dollar, after the paper of the Revolution.'
	},
	'liganda-reunion': {
		group: 'fx',
		tier: 'C',
		context:
			'What the Spanish dollar was first rated at in the Mascarenes, in 1723. The site doesn’t name its source.'
	},
	'kharunova-2019': {
		group: 'fx',
		tier: 'B',
		context:
			'The Tuvan akşa in Soviet roubles: at par when it was issued, and 3.5 when it was exchanged in 1945.'
	},
	'azerbaijan-baku-1920': {
		group: 'fx',
		tier: 'E',
		context:
			'The Azerbaijani rouble’s rate to the pound in January and February 1920, from the Baku exchange’s bulletin in a newspaper of the day.'
	},
	'zarya-vostoka-1922': {
		group: 'fx',
		tier: 'C',
		context:
			'The Azerbaijani and Armenian Soviet roubles’ rates to the dollar in 1922, from the Baku and Erivan exchanges’ bulletins in a newspaper of the day.'
	},
	'fo-416-1921': {
		group: 'fx',
		tier: 'D',
		context:
			'What the Azerbaijani rouble fetched across the border in Persia in November 1921, as British officers reported it.'
	},
	'commerce-reports-1920': {
		group: 'fx',
		tier: 'D',
		context:
			'What the Caucasus’s paper roubles were quoted at in 1919 and 1920, from an American trade report.'
	},
	'near-east-relief-1921': {
		group: 'fx',
		tier: 'E',
		context: 'The Armenian rouble’s fall in 1921, from two reports in a relief agency’s own paper.'
	},
	'cba-history': {
		group: 'fx',
		tier: 'D',
		context:
			'What 10 gold roubles cost in Armenian cheques in the summer of 1919, from the central bank’s history.'
	},
	'gelora-1964': {
		group: 'fx',
		tier: 'A',
		context:
			'The Riau rupiah’s rate to the US dollar, from the decree that created it, printed in full in a government book.'
	},
	'wb-yar-1978': {
		group: 'prices',
		tier: 'C',
		context: 'Consumer prices in Sana’a, 1972–75, standing in for North Yemen.'
	},
	'wb-yar-1989': {
		group: 'prices',
		tier: 'C',
		context:
			'Consumer prices in Sana’a, 1976–84, standing in for North Yemen. Before 1981 the table has years ending in June.'
	},
	'nguyen-anh-huy-2021': {
		group: 'fx',
		tier: 'B',
		context:
			'The first North Vietnamese đồng at par with the piastre in 1946, and the decrees on it, which the author quotes.'
	},
	'cia-vietnam': {
		group: 'fx',
		tier: 'D',
		context:
			'What the first two North Vietnamese đồng passed for in Indochinese piastres, 1947–52, a place and a month at a time. The reports call their information unevaluated.'
	},
	'tertrais-2002': {
		group: 'fx',
		tier: 'C',
		context:
			'The first North Vietnamese đồng by region about 1948, and the official rate of October 1954, from French army files.'
	},
	'garnaut-manning-1974': {
		group: 'fx',
		tier: 'C',
		context:
			'West Irian’s rupiah in US dollars and in national rupiah, 1963–71, from the Bank Indonesia at Jayapura, and what the black market did in 1966–67.'
	},
	'bi-papua-2025': {
		group: 'fx',
		tier: 'C',
		context:
			'What importers in West Irian paid for a US dollar in 1969, from the central bank’s own history.'
	},
	'keppres-irian-1970': {
		group: 'fx',
		tier: 'C',
		context:
			'West Irian’s rupiah at 20 to the US dollar from 17 April 1970, and at 18.90 national rupiah.'
	},
	'china-handbook-1950': {
		group: 'prices',
		tier: 'C',
		context:
			'China’s retail prices 1937–1947 and by month to June 1948: the Nationalist government’s index for the cities it could survey, not the occupied ones. From July 1948 to May 1949 the months follow wholesale prices in Shanghai, from its Institute of Economics’ compilation of 1958. Joined to 1950 by the prices of 22 goods in Shanghai, so a result across 1949 is rough. Also China’s customs gold unit at 20 yuan from 1942.'
	},
	'un-syb-1964': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Luanda, 1959–1962 (Angola), and Lourenço Marques, 1959–1963 (Mozambique), chained to the 1961 yearbook’s.'
	},
	'un-syb-1968': {
		group: 'prices',
		tier: 'B',
		context: 'Consumer prices in Praia, 1959–1963 (Cape Verde), chained to the 1961 yearbook’s.'
	},
	'un-syb-1974': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Praia (Cape Verde) and Lourenço Marques (Mozambique), 1964–1969, and in Bermuda, 1972, chained to earlier figures.'
	},
	'un-syb-1979': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices in Praia, 1970–1978 (Cape Verde), and Lourenço Marques, 1970–1976 (Mozambique), chained to the 1974 yearbook’s; in Damascus, 1975–1977 (Syria).'
	},
	'un-syb-1961': {
		group: 'prices',
		tier: 'B',
		context:
			'Consumer prices for Greece 1955–1957 (Athens) and South Korea 1952–1959 (Seoul), replacing Clio Infra’s figures for those years, which are out of line with the indices around them; transcribed from the printed table and chained to the neighbouring years (Greece at 1954 and 1958, Korea to the World Bank series at 1960). Also prices in the capitals of Cape Verde, Angola and Mozambique, 1954–1958, and in Bangkok, 1953–1959.'
	},
	'un-syb-1981': {
		group: 'prices',
		tier: 'B',
		context:
			'Brunei’s consumer price index for 1978–1979 (Bandar Seri Begawan, excluding rent), transcribed from the printed table and chained to the World Bank series at 1977.'
	},
	'un-syb-1985': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C for 1983, when the index covers Curaçao and Bonaire only.',
		context:
			'The Netherlands Antilles consumer price index, standing in for Aruba (then part of the Netherlands Antilles) in 1981–1983, chained to Aruba’s World Bank series at 1980 and 1984; the two agree within half a percent over 1980–84.'
	},
	'imf-cr-96-104': {
		group: 'prices',
		tier: 'D',
		context:
			'Bosnian retail prices for 1992–94, from the yearly changes the statistical office in Sarajevo gave the IMF, chained to the IMF World Economic Outlook at 1995. They cover the government-held area in wartime, so they show orders of magnitude only. The months from December 1993 are the Federation’s.'
	},
	'wb-arm-1996': {
		group: 'prices',
		tier: 'C',
		context:
			'Armenia’s monthly consumer prices, 1992–96, as printed by the World Bank. Used where the World Bank’s database has a wrong or missing year.'
	},
	'wb-kgz-1995': {
		group: 'prices',
		tier: 'C',
		context:
			'Kyrgyzstan’s monthly consumer prices, 1992–94, as printed by the World Bank. Also the yearly prices of 1992 and 1993, which the IMF’s index has wrong.'
	},
	'wb-fsu-1994': {
		group: 'prices',
		tier: 'C',
		context: 'Uzbekistan’s consumer prices by month in 1992, as printed by the World Bank.'
	},
	'wb-fsu-1996-prices': {
		group: 'prices',
		tier: 'C',
		context:
			'Consumer prices by month in Tajikistan from 1993 to May 1996, Turkmenistan from 1994 to July 1996 and Uzbekistan from 1993 to 1995, as printed by the World Bank. Also the Turkmen manat’s monthly rate for 1994 to July 1996.'
	},
	'wb-sle-1993': {
		group: 'prices',
		tier: 'B',
		context: 'Consumer prices in Freetown (Sierra Leone) by month, 1989–91.'
	},
	'wb-vnm-1990': {
		group: 'prices',
		tier: 'C',
		context: 'Vietnam’s free-market prices by month, 1987–88.'
	},
	'un-mbs-1948': {
		group: 'prices',
		tier: 'B',
		tierNote: 'C for Saigon, whose first two months of 1946 aren’t printed.',
		context:
			'The cost of living by month in Vienna in 1947 and in Saigon from March 1946. Vienna’s leaves out the black market.'
	},
	'un-mbs-1953': {
		group: 'prices',
		tier: 'B',
		context: 'The cost of living in Asunción (Paraguay) by month in 1952.'
	},
	'lon-mbs-1944': {
		group: 'prices',
		tier: 'B',
		context: 'The cost of living in Iran by month in 1943.'
	},
	'terzi-2023': {
		group: 'prices',
		tier: 'C',
		context:
			'Consumer prices in Istanbul by month, 1917–18, from the index of the Ottoman Public Debt Administration.'
	},
	'wb-khm-1999': {
		group: 'prices',
		tier: 'C',
		context:
			'Cambodia’s consumer prices by quarter, 1990–95, as printed by the World Bank. Used where the World Bank’s database has a wrong or missing year, and for single months in 1990–93.'
	},
	'wb-mng-1997': {
		group: 'prices',
		tier: 'C',
		context:
			'Mongolia’s consumer price index by month, 1991–96, as printed by the World Bank. Used where the World Bank’s database has a wrong or missing year.'
	},
	'wb-moz-1990': {
		group: 'prices',
		tier: 'C',
		context:
			'Mozambique’s consumer price index, 1980–89, as printed by the World Bank. Used where the World Bank’s database has a wrong or missing year.'
	},
	'imf-cr-96-44': {
		group: 'prices',
		tier: 'C',
		context:
			'Djibouti’s expatriate consumer price index for 1989–1990 (1990 derived from the 1991 change), chained to the IMF World Economic Outlook at 1991. It covers expatriate households only, standing in for national prices; nothing covers 1988, and the World Bank’s 1979–1987 values are on a different base, so conversions across 1988 are unavailable.'
	},
	'eurostat-hicp': {
		group: 'prices',
		tier: 'A',
		context: 'The euro-area price index from 1996.'
	},
	'ea-synthetic': {
		group: 'prices',
		tier: 'C',
		context:
			'No official euro-area price index exists before 1990, so the app builds one: each year’s inflation is the GDP-weighted average of the 11 founding members’ consumer-price inflation (Germany, France, Italy, Spain, the Netherlands, Belgium, Austria, Portugal, Finland, Ireland and Luxembourg; World Bank CPI and GDP), chained onto the BIS euro-area series at 1990. Used for the euro, via the ECU, before 1990.'
	},
	'wb-gdp': {
		group: 'prices',
		tier: 'A',
		context: 'GDP weights for the synthetic euro-area index.'
	},
	'peng-1994-huizi': {
		group: 'fx',
		tier: 'D',
		context:
			'The Southern Song’s paper money, a guan of notes in copper coins at market, 1166–1264: about its face of 770 coins to 1190, then 620 in 1195, 300–400 in 1210 and less after, with the new notes of each term. The figures of 1186, 1195 and 1210 have two scholars behind them; those after 1210 are single figures or a reckoning (E). The last notes were redeemed in 1276 at fifty to a guan of Yuan notes.'
	},
	'peng-1994-baochao': {
		group: 'fx',
		tier: 'C',
		context:
			'The Ming dynasty’s paper money by the silver a string fetched, 1375–1505, from Peng’s table of official and market prices: an ounce at issue, a fifth by 1386, an eightieth by 1407, about a thousandth from 1436. Market prices where he gives them, otherwise the rate the state paid and took the notes at. To 1436 another scholar’s figures agree (C); after it, single figures (D).'
	},
	'kelly-bremen': {
		group: 'fx',
		tier: 'B',
		context:
			'Bremen’s thaler of account, 1750–1862, as a fifth of a gold pistole: 18½ grains of fine gold, from a London handbook of 1821. A history of 1895 gives the pistole’s weight and fineness, which agree within 0.2%.'
	},
	'reichsgoldmuenzen-1871': {
		group: 'fx',
		tier: 'A',
		context:
			'The German Coinage Act of 1871 set what the new ten-mark gold piece was worth in each old currency, Bremen’s thaler gold among them. Bremen had rated gold at the same value from 1863.'
	},
	'kelly-geneva': {
		group: 'fx',
		tier: 'C',
		context:
			'The Genevan florin before the French annexation of 1798, by the silver in the écu of 10½ florins, from a London handbook of 1821. When the standard began is not known, and the florin is older.'
	},
	'liganda-geneva': {
		group: 'fx',
		tier: 'B',
		context:
			'The Genevan florin of 1816–1838 by the law that restored it: the livre of 3½ florins at 137 Paris grains of fine silver. Its rating of French coin agrees within 0.1%. Geneva did not take the Swiss franc of 1804.'
	},
	'yule-crawfurd-kyat': {
		group: 'fx',
		tier: 'C',
		context:
			'The Burmese kyat: a weight of 16.56 g of “flowered silver”, about 82% pure, in which Burmese accounts were kept, as two British missions to Ava described it in 1827 and 1855: about 13.5 g of silver, a rupee and a quarter. From 1857 the king’s coins made it equal to the rupee. Before 1795 the same standard is assumed (D).'
	},
	'galiani-naples': {
		group: 'fx',
		tier: 'C',
		context:
			'The Neapolitan ducat by its silver, 1442–1733: the carlino’s weight from a mint report of the 1620s, as Galiani quotes it in 1780, and the silver ducat of 1684, raised in value in 1688 and 1691. Before 1684 the fineness is taken to be eleven twelfths, the later coins’.'
	},
	'bianchini-sicilia-1841-v1': {
		group: 'fx',
		tier: 'C',
		context:
			'The Sicilian onza by its silver before 1735: the law of 1531 on the tarì (B), its lower fineness of 1545–1564, and a silver onza coin of the 1730s, which the gold sequin’s rate in tarì confirms. A Palermo historian’s summary of the laws, 1841. No value for 1607–1696.'
	},
	'edvinsson-2010-a31': {
		group: 'fx',
		tier: 'C',
		context:
			'The Swedish mark of 192 penningar, 1277–1533, year by year, in silver: the rate of the silver mark in marks, from about 800 charters, and the silver of that mark at an assumed fineness. Interpolated years are D. From the 1360s the mark’s own coins held less silver than this.'
	},
	'henriques-portuguese-libra': {
		group: 'fx',
		tier: 'C',
		context:
			'The Portuguese libra of 240 dinheiros, 1248–1434, by the silver in its coins, from a doctoral thesis that draws on the standard history of medieval Portuguese coinage: about 16 g under Afonso III, falling through Fernando I’s wars and João I’s to under a hundredth of a gram. Each of João I’s coins is given at its first and last striking; the years between are estimated, E. Before 1367, D.'
	},
	'cilicia-tram': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver tram of Cilician Armenia, 1198–1375: coin weights and X-ray analyses to 1271, about 94% silver; the debasements of 1272–1300, rougher; and from 1301 the takvorin at the Armenian mint’s standard as a Florentine merchant’s handbook records it, which matches hoard weights. 1351–1364 has no figure, and the last decade is a bound.'
	},
	'trebizond-asper': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver asper of the Empire of Trebizond: 1238–1297 by its rate at Caffa to the Golden Horde’s asper, which a coin of nearly 3 g supports; 1298–1348 and 1430–1461 by its rate to the Byzantine hyperpyron, roughly, as the coin was being debased and its fineness is not known. 1349–1429 has no figure.'
	},
	'bengal-tanka': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver tanka of the sultans of Bengal, 1338–1576: 166 grains, from the weights of a large hoard, at the fineness of nineteenth-century assays of its coins, nearly pure to 1389 and a little debased under Aʿzam Shah. No assays of the later sultans were found, so 1411–1576 holds the earlier figures, roughly.'
	},
	'jackson-1809': {
		group: 'fx',
		tier: 'C',
		context:
			'The Moroccan mithqal of account at eight-tenths of a Spanish dollar about 1800–08, from an English merchant there. A later book has the same rate at Saffi about 1817.'
	},
	'rennell-1948': {
		group: 'fx',
		tier: 'B',
		context:
			'Lord Rennell ran the administration’s finances, and his official history gives the lira’s fixed rate at its issue in 1943. Libya’s law of 1951 redeemed the notes at the same rate.'
	},
	'symes-biafra': {
		group: 'fx',
		tier: 'E',
		context:
			'What dealers paid for Biafran notes just after the war ended in January 1970, from a collector’s study of the notes.'
	},
	'wb-congo-1964': {
		group: 'fx',
		tier: 'C',
		context:
			'Katanga’s official rate, at par with the Belgian franc, from a World Bank report of 1964. The state wasn’t recognised, and the market paid less for its money.'
	},
	'gazetteer-cutch-1880': {
		group: 'fx',
		tier: 'C',
		context:
			'How many koris went to 100 rupees, in a footnote of the official gazetteer, about 1879.'
	},
	'gosbank-usd': {
		group: 'fx',
		tier: 'D',
		context:
			'The official rates of the Soviet State Bank, which the state fixed. Foreigners in the country had to use them; nobody could buy dollars freely at them, and the black market’s were far worse for the rouble.'
	},
	'frus-china-1944': {
		group: 'fx',
		tier: 'D',
		context:
			'Dated open-market rates in American telegrams and memoranda, a few in each year. In Chungking, US offices sold dollars at them to pay their way. The Nanking government’s yuan is valued by Swiss francs, dollars and gold in Shanghai. The yearly figures are drawn between the dates.'
	},
	'sakharet-1957': {
		group: 'fx',
		tier: 'C',
		context:
			'A thesis that gives the open market’s yearly average for 1947, with its first and last rates, and the black market’s in 1946 as a multiple of the official one.'
	},
	'tarling-1987': {
		group: 'fx',
		tier: 'D',
		context:
			'A study of British papers on Siam’s rice. It gives the sterling value British officials put on the tical in January 1946, before an official rate was set.'
	},
	'ziemke-1975': {
		group: 'fx',
		tier: 'D',
		context:
			'The US Army’s official history. It gives one round figure for the Reichsmark on Germany’s black market after the surrender of May 1945.'
	},
	'time-1945-franc': {
		group: 'fx',
		tier: 'D',
		context:
			'The range on the Paris black market when US soldiers were paid at 50 francs to the dollar, about August 1945.'
	},
	'bis-ar-notes-1944': {
		group: 'fx',
		tier: 'D',
		context:
			'What bank-notes of Germany, France, Belgium, the Netherlands, Italy and Hungary fetched in Switzerland in 1941–44, against dollar notes there. Read off a graph, to about one point in a hundred, and turned into money by the Swiss National Bank’s clearing rates.'
	},
	'southard-1946': {
		group: 'fx',
		tier: 'D',
		context:
			'What dollar notes and pounds fetched on Rome’s black market on four days between April and June 1945.'
	},
	'gatt-w7-16': {
		group: 'fx',
		tier: 'C',
		context:
			'What importers in Indonesia paid for a dollar in 1950–52: the official rate and the exchange certificate that went with it.'
	},
	'imf-kabul-bazaar': {
		group: 'fx',
		tier: 'D',
		context:
			'The afghani in Kabul’s bazaar, a legal free market, and at the commercial banks’ rate near it. The IMF’s reports give each once a year, at its end, so the yearly figures are averages of two dates.'
	},
	'maletta-2002': {
		group: 'fx',
		tier: 'C',
		context:
			'The afghani’s monthly rate in Kabul from 1996 to 2001. The World Food Programme collected it each week with the prices of food, and an FAO paper printed it.'
	},
	'cbl-ar-2025': {
		group: 'fx',
		tier: 'A',
		context: 'The Liberian dollar’s average in 2025, from the country’s central bank.'
	},
	'cia-factbook-1995': {
		group: 'fx',
		tier: 'D',
		context:
			'The afghani on Kabul’s free market in 1991 and from 1993 to 1995. The Factbook gives one date for each of these years at most, so the yearly figures are rough.'
	},
	'cia-factbook-1991': {
		group: 'fx',
		tier: 'C',
		context:
			'The Egyptian pound at the commercial banks’ rate, 1985–90, while the central bank kept a lower one for oil, cotton, the Suez Canal and basic food. The Factbook doesn’t name the rate; its figures fit those the IMF reports for the banks.'
	},
	'cbn-afem': {
		group: 'fx',
		tier: 'C',
		context:
			'The naira on the market where all but the government’s dealings took place, 1995–98, averaged by the central bank. The official rate stayed at 21.89.'
	},
	'us-treasury-rates': {
		group: 'fx',
		tier: 'D',
		context:
			'What US agencies paid for local money: the quetzal and the colón in 1985, and the gourde in 1990–91, while each country also had a lower official rate. The app averages a few dated rates a year.'
	},
	'martner-1962': {
		group: 'fx',
		tier: 'C',
		context:
			'The boliviano on Bolivia’s legal free market, month by month in 1953–56, from the central bank. The state’s mines and essential imports used a much lower official rate.'
	},
	'irwin-korea-2025': {
		group: 'fx',
		tier: 'D',
		context:
			'What importers bid for dollars in South Korea in 1954, 460 to 690 hwan, when the official rate was 180. The app takes the middle.'
	},
	'banguat-tc': {
		group: 'fx',
		tier: 'C',
		context: 'The quetzal in the banks’ own market in 1986, beside two official rates.'
	},
	'oenb-ws13-2007': {
		group: 'fx',
		tier: 'D',
		context:
			'What the dinar was worth in Yugoslavia’s foreign trade from 1946 to 1953, far from its official rate. Each year is the middle of the average for exports and the average for imports.'
	},
	'bsi-dinar-history': {
		group: 'fx',
		tier: 'C',
		context:
			'The rate Yugoslav trade was settled at from March 1954, when the official rate was used for little.'
	},
	'imes-2018-e-17': {
		group: 'fx',
		tier: 'E',
		context:
			'Black-market prices of five foods in Japan from October 1943 to February 1946, estimated from records of single purchases. The app uses them to take the dollar’s black-market price of March 1946 back to 1943–45: an order of magnitude only.'
	},
	'kutch-arya-samaj-1945': {
		group: 'fx',
		tier: 'D',
		context:
			'The Kutch kori in 1942–45: a local society’s printed accounts turn 225 rupees into koris at the market rate, 3.26 to the rupee. One exchange, without its day.'
	},
	'gazetteer-kutch-1971': {
		group: 'fx',
		tier: 'B',
		context:
			'The state’s own gazetteer on the Kutch kori: the lowest and highest rates it had known, without their years, and the fixed rate at which India exchanged it from April 1949.'
	},
	'cutch-administration-1909': {
		group: 'fx',
		tier: 'D',
		context:
			'The lowest and highest price in koris of bills on Bombay in each year from April 1908 to March 1918, by the state’s own reports. The app takes the middle of each range.'
	},
	'bertsch-1996': {
		group: 'fx',
		tier: 'D',
		context:
			'One quotation, for 1947 at Sakya, from a study of that principality. It is in silver dollars, so silver’s price turns it into other money.'
	},
	'cutch-administration-1903': {
		group: 'fx',
		tier: 'D',
		context:
			'The lowest and highest price in koris of bills on Bombay in each year from April 1902 to March 1908, by the state’s own reports. The app takes the middle of each range.'
	},
	'travancore-manual-1906': {
		group: 'fx',
		tier: 'B',
		context:
			'The state’s own fixed rate, 28½ chuckrams to the British rupee and 28 to Travancore’s. Its reports of 1929 and 1944 have the same.'
	},
	'noback-1858-lire': {
		group: 'fx',
		tier: 'B',
		context:
			'A German merchants’ handbook: the new liras of Parma and Modena were coined on the French standard and worth a franc.'
	},
	'hnb-money-croatia': {
		group: 'fx',
		tier: 'B',
		context:
			'The central bank’s history of money in Croatia, for the official rate of four krone to the dinar from January 1920 until the krone was withdrawn.'
	},
	'prb-fx': {
		group: 'fx',
		tier: 'A',
		context:
			'The rouble used in Transnistria, by year since 2000, from the bank that issues it. Its official rate was held far below the market’s in 1998 and 1999, so the app uses the price at the bank’s currency auction for 1999 and another source for 1998. The months of 1999 are the market’s too.'
	},
	'sl-early-fx': {
		group: 'fx',
		tier: 'D',
		context:
			'The official price of a dollar when Somaliland’s shilling was put into circulation in November 1994, and after the change of August 1995. No market average for those years was found.'
	},
	'sl-figures-fx': {
		group: 'fx',
		tier: 'B',
		context:
			'The Somaliland shilling by year, 2007–15, from the planning ministry’s yearbooks. They print a buying and a selling rate, and the app uses the middle.'
	},
	'so-fews-fx': {
		group: 'fx',
		tier: 'C',
		context:
			'What a US dollar cost on Somalia’s markets in 1995–2025, averaged over the year from the monthly survey by Somalia’s food-security unit (FSNAU) and FEWS NET. Used because today’s rate comes from the same survey. The UN’s rates before 2009 were up to about 10% lower, and far lower in 2007 and 2008; the World Bank’s since then are within about 5%, but for 2025.'
	},
	'sl-fews-fx': {
		group: 'fx',
		tier: 'C',
		context:
			'What a dollar cost on the market in Somaliland in 1996–2006 and 2026, from the monthly survey by Somalia’s food-security unit (FSNAU) and FEWS NET. Averaged over the year, and by the month in 1996 and 1997, when the shilling lost most of its value.'
	},
	'sl-wfp-fx': {
		group: 'fx',
		tier: 'C',
		context:
			'What a dollar cost on the markets of Hargeisa, Burao and Borama in 2016–20, from the World Food Programme’s monthly survey, averaged over the year. In 2012–15 the survey is within about 3% of the ministry’s own figures.'
	},
	'sl-door-fx': {
		group: 'fx',
		tier: 'B',
		context:
			'The Somaliland shilling by year, 2021–25, from Somaliland’s own statistics as a research centre in Hargeisa quotes them.'
	},
	'sl-door-cpi': {
		group: 'prices',
		tier: 'B',
		context:
			'Yearly inflation in Somaliland, 2021–25, from its own statistics as a research centre in Hargeisa quotes them. It is kept apart from Somalia’s.'
	},
	'wb-transnistria-1998': {
		group: 'fx',
		tier: 'C',
		context:
			'What commercial banks in Transnistria charged for a dollar in 1995–97, and the fall of the rouble in March 1998, from a World Bank report of that year.'
	},
	'prb-cpi': {
		group: 'prices',
		tier: 'A',
		context:
			'Prices in Transnistria by month, from its own statistical service. They are kept apart from Moldova’s, which has no figures for the area. The years before 1997 are left out, as the reports of them disagree.'
	},
	'edvinsson-2010-ch5': {
		group: 'fx',
		tier: 'B',
		context:
			'Sweden’s rates on London, 1789–1803, from quotations in Stockholm. For 1789–96 the app turns banknotes of the Bank into those of the Debt Office by his rates on Hamburg.'
	},
	'lobell-2010-ch6': {
		group: 'fx',
		tier: 'B',
		context:
			'Monthly rates on London from Swedish price lists, for two years Clio Infra lacks. The months of 1811 look filled in.'
	},
	'abildgren-2017': {
		group: 'fx',
		tier: 'C',
		context:
			'A yearly series by an economist at Denmark’s central bank, published as his own work. It gives kroner throughout, which the app turns back into the money of the time.'
	},
	'simon-1810': {
		group: 'fx',
		tier: 'C',
		context:
			'A Dublin merchant’s history of Irish coins, first printed in 1749, with the acts and proclamations in full. It gives what English coins were ordered to pass for in Ireland, which is the legal rate and not always the market’s.'
	},
	'mccullough-1983': {
		group: 'fx',
		tier: 'C',
		context:
			'A historian’s article in the Canadian archivists’ journal on the moneys of account of British North America. It gives the legal and customary pars, and only averages of the commercial exchange, so a rate taken from it is a par rather than a quotation of the year.'
	},
	'us-mint-haiti': {
		group: 'fx',
		tier: 'C',
		context:
			'The US Mint asked every country each year how much more than the local money American gold cost. In Haiti it cost several times the legal price, because the government kept printing paper gourdes.'
	},
	'dalton-1855': {
		group: 'fx',
		tier: 'C',
		context:
			'A history of British Guiana. Its table of the colony’s salaries for 1815 turns pounds sterling into guilders.'
	},
	'martin-1834': {
		group: 'fx',
		tier: 'D',
		context:
			'British Guiana’s exchange on London in the early 1830s, from a survey of the British colonies written at the time.'
	},
	'demerary-gazette': {
		group: 'fx',
		tier: 'C',
		context:
			'Demerara’s own newspaper. It gives the dollar’s value in sterling and guilders in 1812, and the rate at which the colony took bills on London for taxes in 1813.'
	},
	nouvelliste: {
		group: 'fx',
		tier: 'C',
		context:
			'A daily newspaper of Port-au-Prince. It printed the premium on American gold several times a week in 1903; 53 of its quotations make the year’s average. It also reprinted a French review’s average for 1901.'
	},
	'nc-colonial-records': {
		group: 'fx',
		tier: 'D',
		context:
			'Official papers and letters of colonial North Carolina: a governor’s account of the paper money since 1712, and letters of 1717 and 1721 on what it was worth.'
	},
	'nj-gazette-1781': {
		group: 'fx',
		tier: 'D',
		context:
			'A letter to New Jersey’s newspaper in May 1781, on what the state’s new paper money passed for in coin.'
	},
	'davis-1901': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for Connecticut and Rhode Island, whose money Boston’s prices are taken for, and for two years of New Hampshire’s.',
		context:
			'What an ounce of silver cost in Massachusetts’s paper money, 1703–39 and 1744–47: from a book kept by the sheriff of Suffolk county, and from Thomas Hutchinson’s own notes, made in 1770. The price rose from 7 shillings to 50 or 60.'
	},
	'belknap-1813': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for 1761–63, given together, and where Massachusetts borrows a price.',
		context:
			'New Hampshire’s paper money, by the price of silver each year to 1750 and of the Spanish dollar to 1764, and a scale of what the war’s paper was worth in coin, 1777–80.'
	},
	'potter-rider-1880': {
		group: 'fx',
		tier: 'C',
		tierNote:
			'D for 1777–80, where the months the book leaves out are Massachusetts’s, and for 1786–89, in straight lines between eight dates.',
		context:
			'Rhode Island’s old tenor bills to the Spanish dollar, 1751–62, by the table the colony made for its courts in 1763, and the state’s scales for the war’s paper and for its last paper money, of 1786.'
	},
	'bronson-1865': {
		group: 'fx',
		tier: 'C',
		tierNote: 'D for the old bills in 1753–54, and for the war’s paper.',
		context:
			'Connecticut’s change to lawful money in 1755, its old tenor bills at the value of its act of that year, and the scale it took from Congress for the war’s paper, 1777–80, which Bronson says flattered it.'
	},
	'behrens-1923': {
		group: 'fx',
		tier: 'D',
		context:
			'A study of Maryland’s paper money. It gives the rate at which the state took its bills of 1781 for taxes, and letters on what they bought.'
	},
	'deleage-1887': {
		group: 'fx',
		tier: 'D',
		context:
			'A French visitor to Haiti in 1886. He tells how new paper money pushed up the premium on foreign exchange, and how the National Bank brought it down.'
	},
	'marcelin-1892': {
		group: 'fx',
		tier: 'D',
		context:
			'A Haitian lawyer on his country’s troubles. He quotes another Haitian writer, Frédéric Marcelin, on the premium on foreign exchange in February 1890, used to estimate the years before it.'
	},
	'us-consuls-haiti': {
		group: 'fx',
		tier: 'C',
		context:
			'American consuls reported each year on trade in Haiti’s ports. They say how much more than paper money gold cost: a table of yearly averages for 1890–96, and one port’s average for 1901.'
	},
	'us-state-haiti-1914': {
		group: 'fx',
		tier: 'D',
		context:
			'The American minister in Port-au-Prince reported on the government’s finances in June 1914, and gave the day’s price of gold in paper gourdes.'
	},
	'us-senate-haiti-1922': {
		group: 'fx',
		tier: 'C',
		context:
			'Hearings on the American occupation of Haiti, which began in 1915. Officers who served there describe holding the gourde at five to the dollar.'
	},
	'siam-press-rates': {
		group: 'fx',
		tier: 'C',
		context:
			'Siam’s tical on London, 1903–07, while the government raised it step by step from 21.75 to the pound to 13. The averages are for Siam’s own years, April to March, so each calendar year here is made of two; no average was found for 1905–06 (D).'
	},
	'fo406-jedda': {
		group: 'fx',
		tier: 'C',
		context:
			'The Saudi riyal against the gold sovereign, 1929–38: a legal par of 10 to March 1931, then dated market figures from the Legation’s reports and its reports on the pilgrimage. The coin moved with the seasons, so a year rests on one to four figures.'
	},
	'mej-1947-riyal': {
		group: 'fx',
		tier: 'C',
		context:
			'The riyal in January of each year from the Netherlands Trading Society in Jidda, the official 30 US cents, and the market’s range in 1945. In the war sovereigns cost far more in Jidda than their gold, so 1940 and 1941 are estimates (D).'
	},
	'us-legation-jidda': {
		group: 'fx',
		tier: 'C',
		context:
			'One figure for the riyal in June 1942, 26.93 US cents. By June 1943 the market had it at 51.53.'
	},
	'young-1953-riyal': {
		group: 'fx',
		tier: 'B',
		context:
			'The riyal’s value in US dollars in the market at Jidda, in the middle of each month, by the adviser who set up the Saudi Arabian Monetary Agency. The app takes the average of the twelve.'
	},
	'syb-1896': {
		group: 'fx',
		tier: 'C',
		context:
			'A yearly average the year-book used to turn Persia’s customs revenue into pounds; the sums agree with its rates. The Persian years begin in March, so each calendar year is made of two, and 1887–88 is missing.'
	},
	'fo-persia-1896': {
		group: 'fx',
		tier: 'C',
		context:
			'British consuls’ remarks on the exchange in 1895: a few dated rates, not a series. Kerman dealt in sterling through Yezd.'
	},
	'spalding-1924': {
		group: 'fx',
		tier: 'C',
		context:
			'Persia’s kran on London in 1913 and 1915. 1913 is the average of the year from March; 1915 is made of six months’ quotations, which ran from 54½ to 69.'
	},
	'near-east-weekly': {
		group: 'fx',
		tier: 'C',
		context:
			'A weekly magazine’s figures from Tehran, Smyrna and Constantinople: the British Legation’s averages for Persian years, merchants’ letters, and from June 1920 a table of exchanges. The Persian years end in March, so each calendar year is made of two.'
	},
	'pamuk-2005': {
		group: 'fx',
		tier: 'D',
		context:
			'Istanbul’s price of the gold lira in paper money at the end of each year, 1915–18, with figures for early 1916 and mid-1917. The app draws lines between them. Paper was worth less in the provinces.'
	},
	'bnb-1952': {
		group: 'fx',
		tier: 'B',
		context:
			'The Belgian Congo’s franc in the First World War: fixed at 25.50 to the pound, and kept there.'
	},
	'bis-ar-1943': {
		group: 'fx',
		tier: 'D',
		context:
			'How Japan fixed the money of the lands it held, and of Thailand and Indochina, against the yen in 1942 and 1943. Practically nobody could change any of it into dollars, so the app’s dollar values are estimates.'
	},
	'jeon-2019': {
		group: 'prices',
		tier: 'C',
		context:
			'Consumer prices in Seoul from 1936 to 1951, worked out by Kim and Park from wholesale prices of consumer goods. They join the prices of the colonial years to those of today. They rose little until 1945, under Japan’s wartime controls, so they probably understate what people paid.'
	},
	'wu-1992': {
		group: 'prices',
		tier: 'C',
		context:
			'Wholesale prices in Taipei from 1940 to 1951, through the end of Japanese rule and the inflation that followed. They stand in for consumer prices. During the war they are mostly official prices, far below the black market’s.'
	},
	'cia-north-korea-1957': {
		group: 'fx',
		tier: 'D',
		context:
			'Two CIA reports of the 1950s. No official rate was announced, so they worked one out from trade recorded in two currencies, and from freight and train fares. The app’s 1950–53 is an estimate between their figures, rated E.'
	},
	'ragusa-ducat-rates': {
		group: 'fx',
		tier: 'C',
		context:
			'What the Venetian gold ducat cost in Ragusa’s silver dinars, by year, from the republic’s account books. The app values the ducat by its gold.'
	},
	'world-today-1952': {
		group: 'fx',
		tier: 'C',
		context:
			'A British review’s account of Trieste, for how the Yugoslav zone’s lira stood to the Italian lira in October 1945 and October 1946.'
	},
	'hamilton-1820': {
		group: 'fx',
		tier: 'D',
		context:
			'A description of India from official papers and travellers’ reports, for what the silver kori of Kutch was worth in rupees: four to one on average.'
	},
	'codrington-1895': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1838–1878, estimated from the rates on either side.',
		context:
			'A study of the coins of Kutch and its neighbours. It quotes a British officer’s table of 1837, which gives the kori’s worth in rupees of Surat.'
	},
	'gazetteer-baroda-1883': {
		group: 'fx',
		tier: 'C',
		context:
			'The range of the exchange between Baroda’s rupees and British ones, as the state’s chief minister gave it. The app takes the middle. For about 1844 to 1882 it uses what the gazetteer says the coin’s silver was worth, rated D.'
	},
	'gazetteer-baroda-1923': {
		group: 'fx',
		tier: 'B',
		context:
			'The state’s own gazetteer, for the usual range of the exchange and the fixed price of 1900, when its rupees were called in.'
	},
	'daily-excelsior-2024': {
		group: 'fx',
		tier: 'D',
		context:
			'A newspaper article by a professor in Jammu, for the price at which Kashmir called in its rupees. It names no source, but a gazetteer of 1909 agrees to within 6%.'
	},
	'enwiki-fiume-krone': {
		group: 'fx',
		tier: 'D',
		context:
			'One month’s black-market price, November 1919, which the article takes from a Croatian numismatic journal of 1963. The official price was nearly twice as high.'
	},
	'klinger-2011': {
		group: 'fx',
		tier: 'D',
		context:
			'Two days’ market prices, in November 1921 and March 1922, from the German consul’s reports to Berlin, printed in Italian translation.'
	},
	'fiume-decree-1924': {
		group: 'fx',
		tier: 'B',
		context:
			'The price at which Italy bought in the city’s stamped notes in March 1924, from the decree itself.'
	},
	'noback-1858': {
		group: 'fx',
		tier: 'C',
		context:
			'A German merchants’ handbook: how many ounces of ten to the mithqal the Spanish dollar passed for in Morocco, fixed at 20 in 1852. The earlier rates are given as “30 years ago” and “15 years ago”, so 1822 and 1837 are counted back.'
	},
	'windus-1725': {
		group: 'fx',
		tier: 'D',
		context:
			'The coins of Morocco as a member of the British embassy of 1721 met them, valued in round pence.'
	},
	'chenier-1787': {
		group: 'fx',
		tier: 'D',
		context:
			'A French diplomat’s table of Moroccan coins in livres, sols and deniers, from his years there to 1782.'
	},
	'lempriere-1793': {
		group: 'fx',
		tier: 'C',
		context:
			'What Moroccan coins were worth in English money, by a British surgeon who travelled there in 1789–90.'
	},
	'godard-1860': {
		group: 'fx',
		tier: 'C',
		context:
			'Gives both the sultan’s tariff and the price in trade about 1859, and explains why they parted.'
	},
	'rohlfs-1873': {
		group: 'fx',
		tier: 'C',
		context: 'The coins in use at Fez, where the German traveller stayed in 1861–62.'
	},
	'leared-1876': {
		group: 'fx',
		tier: 'B',
		context:
			'An Irish doctor’s appendix on trade and money, for his journey of 1872. The US consul at Tangier gives the same rate in 1871.'
	},
	'nasiri-istiqsa': {
		group: 'fx',
		tier: 'C',
		context:
			'A Moroccan historian and official of the time on the summer of 1877, when copper coin ran short at Marrakesh: what the dollar cost there and at Fez.'
	},
	'foucauld-1888': {
		group: 'fx',
		tier: 'C',
		context:
			'What the five-franc piece was worth in copper in each town and district the traveller crossed in 1883–84. Fez, Meknes and Tangier had the same rate as another French writer gives for 1882.'
	},
	'frus-1879-morocco': {
		group: 'fx',
		tier: 'B',
		context:
			'What the French five-franc piece passed for in the market in January and July 1879, reported by the American consul. The rate moved with the supply of copper coin.'
	},
	'gardner-2014': {
		group: 'fx',
		tier: 'C',
		context:
			'Liberia’s first dollar: issued at par with the American one in 1847, and its paper 75 per cent below par after the issue of 1893, a figure taken from a history of 1941. Most years between have none.'
	},
	'syb-1878': {
		group: 'fx',
		tier: 'C',
		context:
			'Liberia’s revenue of 1875–77 in paper dollars and in pounds, which gives the paper’s discount. The editions from 1881 turn the same dollars into more pounds, probably by a fixed rule, so they are not used.'
	},
	'frus-1879-liberia': {
		group: 'fx',
		tier: 'D',
		context:
			'The president of Liberia telling the legislature that its paper was nearly at par with gold, a year or two after a discount of about 30%. A claim by the issuer, with no rate.'
	},
	'theal-1889': {
		group: 'fx',
		tier: 'C',
		context:
			'What the South African Republic’s notes bought against gold: thirty per cent of their face in 1868 and no more than a quarter in 1870. Round figures from a historian of the time.'
	},
	'pelzer-papiergeld': {
		group: 'fx',
		tier: 'C',
		context:
			'One official’s complaint of April 1871 that a shopkeeper would take the notes only at 5 shillings in the pound, from the republic’s archives, and the laws of 1873 that redeemed them.'
	},
	'dartevelle-1953': {
		group: 'fx',
		tier: 'D',
		context:
			'The Kongo’s shell money in Portuguese money, from missionaries’ and officials’ reports of the 16th to 18th centuries, most collected by Mgr Cuvelier. The table calls them approximate; the size of the larger units varied.'
	},
	'hauberg-1884': {
		group: 'fx',
		tier: 'D',
		context:
			'How many marks of Danish pennies made a mark of silver, from charters of 1256–1314. The silver in the mark is derived from the weight of the mark of silver, and the rate varied between provinces.'
	},
	'galster-mark': {
		group: 'fx',
		tier: 'C',
		context:
			'The Danish mark by the mint ordinances of 1424–1524 and the debased coins of 1534–35, with two counts of pennies to silver in the 13th century. Where the mark is counted from a smaller coin or from debased ones it is rated D.'
	},
	'wilcke-mark': {
		group: 'fx',
		tier: 'C',
		context:
			'The Danish mark of King Hans’s reign by what it was of a Rhenish gulden: half about 1483, two-fifths by 1503, in silver.'
	},
	'altherr-1910': {
		group: 'fx',
		tier: 'C',
		context:
			'Two years of the Zurich gulden: 1425, by the small silver a Rhenish gulden passed for (D), and 1780, by the coin of 20 schillings. Nothing was found for the years between.'
	},
	'kelly-zurich': {
		group: 'fx',
		tier: 'B',
		context:
			'The Zurich gulden, or florin, as half an écu of eleven to the Cologne mark of fine silver, from a London handbook. The rate into francs of 1851 is within 1.5% of it.'
	},
	'zurich-1851': {
		group: 'fx',
		tier: 'A',
		context:
			'The canton’s own rating of its gulden when it changed to the new Swiss franc: 2⅓ francs.'
	},
	'goncharov-fedan-dang': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver coin of the Golden Horde by khan: weights from one museum collection, few for most khans, and fineness from a separate analysis of other coins. The fineness before 1346 is assumed.'
	},
	'azes-berlin': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of one Indo-Scythian tetradrachm of 51–35 BCE, counted as pure silver. Later ones were debased by an unknown amount.'
	},
	'western-satraps': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of one drachm of the Western Satraps, and the range of silver measured in theirs from the first century to the fourth.'
	},
	'davidovich-tanga': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of the tanga of the khans of Bukhara and the silver in it, by a historian who studied hoards and deeds. Most years have the standard weight, not that of coins, and the deeds name the silver only now and then.'
	},
	'khan-novgorod': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight that the first dengas of Novgorod were struck to, and the silver in those that another historian examined. It names neither how many she examined nor how much single coins differ.'
	},
	'federici-ganza': {
		group: 'fx',
		tier: 'D',
		context:
			'What a viss of ganza, the copper and lead money of Pegu, was worth to a Venetian merchant who was there in 1569. One man’s round figure, for one year.'
	},
	'wakae-qin-gold': {
		group: 'fx',
		tier: 'D',
		context:
			'The rates at which the laws of Qin and the early Han turned sums in gold into coins, from bamboo slips of the third and second centuries BCE. They are official rates, and markets may have paid others.'
	},
	'wiki-euthydemus': {
		group: 'fx',
		tier: 'D',
		context:
			'The usual weight of a king’s large silver coins, about 230–200 BCE. Their fineness isn’t given, so they are counted as pure silver.'
	},
	'jitals-collector': {
		group: 'fx',
		tier: 'E',
		context:
			'A coin collector’s account of the silver in the later Ghaznavids’ coins. It names no assay, so it is used only for the first reigns.'
	},
	'album-checklist': {
		group: 'fx',
		tier: 'E',
		context:
			'A standard catalogue’s remark that jitals usually held a few percent of silver. The app takes it as 3%, for want of a figure for each reign.'
	},
	'pheru-dravyapariksha': {
		group: 'fx',
		tier: 'D',
		context:
			'The fineness of Devagiri’s gold coins, tested at the Delhi mint and written down in 1318. It gives no weight for them, so the weight comes from a coin of the same line. For other centuries and kingdoms it is only a guide.'
	},
	'goryeosa-money': {
		group: 'fx',
		tier: 'D',
		context:
			'What Korean officials said a bolt of cloth was worth in silver, when they advised the king on money in 1356. For earlier years it is what they remembered.'
	},
	'met-lost-kingdoms': {
		group: 'fx',
		tier: 'D',
		context:
			'The usual weight of the Pyu cities’ coins. How much of it is silver comes from tests reported in another study.'
	},
	'kirfel-himyar': {
		group: 'fx',
		tier: 'E',
		context:
			'The silver found in a museum’s coins of ancient Yemen, tested without damage. The weight is a typical one from another source, and coins varied a lot.'
	},
	'album-yemen': {
		group: 'fx',
		tier: 'E',
		context:
			'The usual weight of the Rasulids’ silver coins, from a coin dealer’s standard catalogue. How much of it was silver isn’t known.'
	},
	'coinweek-thrymsas': {
		group: 'fx',
		tier: 'D',
		context:
			'A collectors’ magazine on England’s first gold coins, with their usual weight and the gold in the earliest. It gives its own reading, without tests.'
	},
	'hutcheson-2009': {
		group: 'fx',
		tier: 'E',
		context:
			'A thesis on coins found in East Anglia. Its figure for the gold in the last gold shillings is a rounded one, from older tests.'
	},
	'kushiki-2002': {
		group: 'fx',
		tier: 'D',
		context:
			'A historian’s table of rice prices at Nara between 711 and 772, from wooden tags and a temple’s accounts. Each is the middle of its year’s prices, and the measures’ sizes then are uncertain.'
	},
	'sceattas-jmp': {
		group: 'fx',
		tier: 'D',
		context:
			'Two specialists’ weights and silver content for the small silver pennies of England and Frisia, about 675–760. The silver fell by stages, whose years aren’t known.'
	},
	'robinson-arakan': {
		group: 'fx',
		tier: 'D',
		context:
			'A specialist’s weights for Arakan’s silver coins, with his tests of two early ones. One was nearly pure and the other mostly copper.'
	},
	'shoku-nihongi': {
		group: 'fx',
		tier: 'E',
		context:
			'The rates that Japan’s court set for its new coin: in grain in 711, and in silver in 721 and 722. They are what the state wished, not market prices, and the measures’ sizes then are uncertain.'
	},
	'van-vliet-1638': {
		group: 'fx',
		tier: 'C',
		context:
			'Siam’s money in 1638, by the chief of the Dutch East India Company’s factory at Ayutthaya. The tical passed for 0.6 of a Spanish real of eight, and for 4,800 to 5,600 cowries. These are the round rates he reckoned with, in an English translation of 1910.'
	},
	'kaempfer-siam': {
		group: 'fx',
		tier: 'D',
		context:
			'What a German doctor noted in Siam in 1690. He says that the shells’ value varied a lot.'
	},
	'nachtigal-wadai': {
		group: 'fx',
		tier: 'D',
		context:
			'What a traveller found at the market of Wadai’s capital in 1873. Sellers often wanted beads instead, and his own figures for the dollar differ.'
	},
	'hecquard-1853': {
		group: 'fx',
		tier: 'D',
		context:
			'A piece of guinée cloth at the French posts on the upper Senegal late in 1850: 18 francs, and often down to 15.'
	},
	'carrere-holle-1855': {
		group: 'fx',
		tier: 'D',
		context:
			'A piece of guinée cloth in Senegal about 1855: 12 to 14 francs by its quality. The customs valued it at 9.'
	},
	'desire-vuillemin-1962': {
		group: 'fx',
		tier: 'D',
		context:
			'A piece of guinée cloth on the Senegal in 1891: 6 to 8 francs, from the archives at Saint-Louis.'
	},
	'baillaud-1902': {
		group: 'fx',
		tier: 'D',
		context:
			'Guinée cloth brought into the French Sudan: the pieces and their value in francs for 1895–98, and its price at Nioro early in 1899.'
	},
	'senegal-soudan-1900': {
		group: 'fx',
		tier: 'D',
		context:
			'A piece of guinée cloth at Kayes about 1899–1900: 6 to 8.50 francs, by where it was made.'
	},
	'denham-1826': {
		group: 'fx',
		tier: 'D',
		context:
			'Bornu’s cotton strips in 1823–24: Dixon Denham has three to five to the rotl of account and ten rotls to the dollar. Hugh Clapperton, with him, names the Spanish dollar.'
	},
	'barth-bornu': {
		group: 'fx',
		tier: 'D',
		context:
			'What a traveller found at the market of Bornu’s capital in 1851. The rate of the dollar moved a lot, so the value is a middle one.'
	},
	'coinindia-indo-greek': {
		group: 'fx',
		tier: 'D',
		context:
			'The usual weight of the Indo-Greek kings’ drachms. Few have been tested for silver, so they are counted as pure.'
	},
	'wiki-kalachuri-rupaka': {
		group: 'fx',
		tier: 'E',
		context:
			'The weight of one king’s silver coins, which stayed in use for about 150 years. Their fineness isn’t known, so they are counted as pure silver.'
	},
	'wiki-nummus': {
		group: 'fx',
		tier: 'D',
		context:
			'The Roman state’s official rate for its smallest bronze coin, with the rates more usual in trade. One figure stands for 250 years.'
	},
	'lakdiva-deccan': {
		group: 'fx',
		tier: 'E',
		context:
			'The weights of three gold coins of the Deccan in a collection. Their fineness isn’t given; it is taken from a mint manual of 1318.'
	},
	'lakdiva-kahavanu': {
		group: 'fx',
		tier: 'D',
		context:
			'The gold in a collection’s coins of Sri Lanka, one of each kind, by X-ray. The kinds aren’t dated, so all the years share one wide range.'
	},
	'macdowall-heraus': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight and the silver of the coins of Heraus, an early Kushan ruler, by a numismatist. Those struck before him copied Greek kings’, and nothing says how much silver they held.'
	},
	'davidovich-masud': {
		group: 'fx',
		tier: 'D',
		context:
			'The one standard of weight and silver that the reform of 1271 gave to every mint, by a historian who studied the hoards. Coins that were weighed are a little lighter.'
	},
	'stein-dinnara': {
		group: 'fx',
		tier: 'E',
		context:
			'The translator of Kashmir’s chronicle worked out what its sums of money meant, from the coins and from Abu’l-Fazl’s account of about 1595. The silver value of the kings’ coins rests on the ratio of copper to silver in Delhi’s coins of 1318, and that of the sultans’ on Abu’l-Fazl’s rate.'
	},
	'groeneveldt-tin': {
		group: 'fx',
		tier: 'E',
		context:
			'A translator’s collection of Chinese accounts of the region. One of the early fifteenth century gives the weight of Malacca’s tin blocks, and one of about a century later the price of tin there in silver. The two are joined here, so the value is rough.'
	},
	'radner-copper': {
		group: 'fx',
		tier: 'E',
		context:
			'An Assyriologist’s rough rate for copper in silver, in the edition of a contract of 725 BCE. Its basis is the price of barley in both metals in 698 BCE. What people were sold for, in copper before and in silver after, agrees with it. The rate varied.'
	},
	'fedorov-karakhanid': {
		group: 'fx',
		tier: 'E',
		context:
			'A numismatist’s account of Karakhanid coins and hoards. The rate in gold is from documents of Samarkand, in the western khanate. Here it stands for coins of the same kind struck at Balasaghun, in the eastern one.'
	},
	'ming-horse-fair': {
		group: 'fx',
		tier: 'D',
		context:
			'What the Ming paid the Tümed for horses at one fair in 1571. It is a price at the border, partly paid in goods set above their worth, and a horse stands for any head of large livestock.'
	},
	'gellius-frank': {
		group: 'fx',
		tier: 'E',
		context:
			'What an ox was worth in early Rome’s fines, 100 pounds of bronze, from Gellius, who wrote six centuries later. Silver at 120 times bronze is a rate of the 3rd century BCE, so the value in silver is an order of magnitude.'
	},
	'welsh-law': {
		group: 'fx',
		tier: 'D',
		context:
			'The worth of a cow in medieval Welsh law, 60 pence. The law sets it, and the manuscripts are later than the laws, so what a cow sold for may have differed.'
	},
	'brets-and-scots': {
		group: 'fx',
		tier: 'D',
		context:
			'The worth of a cow in Scotland’s oldest laws, three ores of 16 pennies, from the scale of blood prices. Only a fragment survives, and its date is argued over.'
	},
	kugildi: {
		group: 'fx',
		tier: 'D',
		context:
			'That Iceland’s cow-value came to equal 120 ells of cloth. It ties the cow-value to cattle, head for head, and supports the figures by date.'
	},
	'mccooey-2017': {
		group: 'fx',
		tier: 'C',
		context:
			'Iceland’s cow-value in ells of cloth, by date, from a thesis that read the church charters, the laws and the price lists. It was fixed at 120 ells in the first half of the 14th century.',
		tierNote:
			'before 1301 it is rated D: district assemblies set the value, and the sources run from 72 to 198 ells.'
	},
	'vedic-index': {
		group: 'fx',
		tier: 'E',
		context:
			'That prices in the Vedas were probably counted in cows where no unit is named. It gives no value for one, so it only ties the cow of ancient India to cattle, head for head.'
	},
	'avasyaka-curni': {
		group: 'fx',
		tier: 'E',
		context:
			'A cow for fifty coins, in a Jain teaching story of the later 7th century. The coin isn’t named, and is taken as a silver rūpaka.'
	},
	'jataka-257': {
		group: 'fx',
		tier: 'E',
		context:
			'The price of two oxen, 24 kahāpaṇas, in a story of the Buddha’s former births. It is one of two prices of cattle found for ancient India. The stories are dated between 300 BCE and 400 CE, and the coin’s metal isn’t certain.'
	},
	'vendidad-1880': {
		group: 'fx',
		tier: 'D',
		context:
			'An ox in the Vendidad, the Avesta’s book of law, by its commentary in Middle Persian: 48 drachms. The commentary isn’t dated and may be later than the Sasanian empire, whose last drachms are used.'
	},
	'capitulare-saxonicum': {
		group: 'fx',
		tier: 'C',
		context:
			'The year-old ox that was the Saxons’ solidus, at 12 pence of silver, from Charlemagne’s capitulary of 797. The law set the value.'
	},
	'lex-ribuaria': {
		group: 'fx',
		tier: 'D',
		context:
			'What an ox counted for among the Ripuarian Franks when compensation was paid in goods: 2 gold solidi. The law set the value.'
	},
	'ridgeway-1892': {
		group: 'fx',
		tier: 'E',
		context:
			'That Homer and Draco counted worth in oxen. It gives no price for one, so it only ties the ox of early Greece to cattle, head for head.'
	},
	'aio-cattle': {
		group: 'fx',
		tier: 'C',
		context:
			'What cattle for sacrifice cost at Athens and in its villages, from inscriptions of the time: 40 to 50 drachmas about 440–400 BCE, 77 on average for 109 head in 377–373 BCE, and 70 and 90 in two lists of the 4th century BCE. These were animals fit for a god, so an ordinary one may have cost less.',
		tierNote:
			'the prices of about 440–400 BCE are rated D: they are a range set by one village, whose date is uncertain.'
	},
	'hittite-prices': {
		group: 'fx',
		tier: 'E',
		context:
			'Prices of animals in the laws of the Hittites, in shekels of silver. A law sets them, and the weight of the Hittite shekel is argued over.'
	},
	'russkaya-pravda': {
		group: 'fx',
		tier: 'D',
		context:
			'What the law of Rus had a thief pay for each animal, and beside it the average prices of 1882, which its editor gave to compare them.'
	},
	'juyan-horses': {
		group: 'fx',
		tier: 'E',
		context:
			'Prices of horses on wooden slips from a Han frontier post, gathered in a popular essay. The slip used here has no year.'
	},
	'juyan-sheep': {
		group: 'fx',
		tier: 'E',
		context:
			'Prices of sheep on wooden slips from a Han frontier post, gathered in a popular essay. It gives neither their years nor the slips’ numbers.'
	},
	'ding-horses': {
		group: 'fx',
		tier: 'D',
		context:
			'What a horse fetched in the markets of Dunhuang and Turfan, from contracts and accounts found there. The state paid far more.'
	},
	'battuta-horses': {
		group: 'fx',
		tier: 'D',
		context: 'A traveller’s word for what a fine horse cost near Azov about 1333.'
	},
	'trepavlov-horses': {
		group: 'fx',
		tier: 'D',
		context:
			'The least that a steppe horse cost in Russia’s markets in the first half of the 16th century, by historians who worked from its records.'
	},
	'trepavlov-sheep': {
		group: 'fx',
		tier: 'E',
		context:
			'What the Nogais took a sheep to be worth in 1557, from one payment in Russian goods that an envoy reported.'
	},
	'hsus-livestock': {
		group: 'fx',
		tier: 'B',
		context:
			'The average value of a sheep and of a head of cattle on American farms each 1 January, by the Department of Agriculture.'
	},
	'farber-cattle': {
		group: 'fx',
		tier: 'D',
		context:
			'Average prices of oxen and cows in Babylonia, from the few dated sales on clay tablets. Single oxen cost from 4.5 to 48 shekels.'
	},
	'pritchett-1956': {
		group: 'fx',
		tier: 'D',
		context:
			'The range of prices for cattle on Delos in the early 2nd century BCE, from the temple’s accounts cut in stone.'
	},
	'egypt-cow-sales': {
		group: 'fx',
		tier: 'D',
		context: 'What three cows cost near Hermopolis in Roman Egypt, by the contracts of sale.'
	},
	'diocletian-animals': {
		group: 'fx',
		tier: 'E',
		context:
			'The most that anyone could ask for the best animals in 301, by an emperor’s edict, not what people paid.'
	},
	'curtler-1909': {
		group: 'fx',
		tier: 'D',
		context:
			'Single prices of animals in England in the 10th century and in 1194, repeated by a historian from laws and a chronicle.'
	},
	'fitch-rogers': {
		group: 'fx',
		tier: 'C',
		context:
			'Averages of what colleges, abbeys and other large households paid for live animals, worked out by decade from Thorold Rogers’s books.'
	},
	'khalji-prices': {
		group: 'fx',
		tier: 'E',
		context:
			'Prices a sultan of Delhi fixed by force for his capital’s markets, low so that he could keep a large army.'
	},
	'kiel-1987': {
		group: 'fx',
		tier: 'D',
		context:
			'A traveller’s price of 1555 and an average of about 1570, given by a historian to value the tax on sheep.'
	},
	'cape-auctions': {
		group: 'fx',
		tier: 'C',
		context:
			'The middle price of each kind of animal sold at estate auctions in the Cape Colony each year.'
	},
	'tamu-cattle': {
		group: 'fx',
		tier: 'B',
		context:
			'The Department of Agriculture’s average value of a head of cattle each 1 January, copied by a university.'
	},
	'nass-livestock': {
		group: 'fx',
		tier: 'B',
		context:
			'The average value of a sheep and of a head of cattle in the United States on 1 January.'
	},
	'levshin-1832': {
		group: 'fx',
		tier: 'E',
		context:
			'The average price of the sheep that Kazakhs sold to Russians in 1827. The source doesn’t say which rouble it means: paper roubles are assumed, and in silver ones a sheep would be worth nearly four times as much.'
	},
	'valikhanov-1856': {
		group: 'fx',
		tier: 'D',
		context:
			'What traders counted a sheep as among the Kyrgyz of Issyk-Kul in 1856, in silver roubles. It is one traveller’s account, and the traders set the rate; a sheep sold for a third more at Kashgar.'
	},
	'millward-pul': {
		group: 'fx',
		tier: 'D',
		context:
			'What a tael of silver fetched in copper pul on the market in 1760, as two Qing officials reported. It is one rate, from just after the Dzungar Khanate’s end.'
	},
	'kostomarov-sable': {
		group: 'fx',
		tier: 'E',
		context:
			'What sable skins cost at Perm at the end of the 16th century, by a historian of 1857 from a merchants’ handbook. Skins varied widely in price, and none is known from inside the khanate of Sibir.'
	},
	'muller-cloth': {
		group: 'fx',
		tier: 'D',
		context:
			'What a piece of cotton cloth was worth in kopecks at the Dzungar khan’s camp, by a historian who was in Siberia from 1733 to 1743. One round figure; a traveller of about 1770 gives the same.'
	},
	'tounsy-darfour': {
		group: 'fx',
		tier: 'D',
		context:
			'What the cotton cloth of Darfur was worth in Spanish dollars, by an Egyptian who lived there from 1803 to 1811. One man’s round figure.'
	},
	'edict-brass': {
		group: 'fx',
		tier: 'E',
		context:
			'The top prices of brass and silver at Rome in 301, for a value of the brass that people at Adulis cut up as money. No price there is known, so it is only a rough guide.'
	},
	'miles-cordoba': {
		group: 'fx',
		tier: 'D',
		context:
			'The silver in Córdoba’s dirhams, ruler by ruler, from a few analyses made in the 19th century. The page itself calls them a very small basis.'
	},
	'barkay-malichus': {
		group: 'fx',
		tier: 'D',
		context:
			'The average weights of the coins of two kings, and the least silver found in them, by a numismatist.'
	},
	'laslett-macedonia': {
		group: 'fx',
		tier: 'D',
		context:
			'The weights and silver of the coins of Macedon’s kings, in a thesis. Between Archelaus and Philip II no value is given.'
	},
	'timurid-coinage': {
		group: 'fx',
		tier: 'D',
		context:
			'The Timurid tanga’s weight after each change, 1392–1507, retold from the Encyclopædia Iranica, which could not be opened. No fineness: the silver is counted as pure.'
	},
	'noble-kebek': {
		group: 'fx',
		tier: 'D',
		context:
			'An auction house’s round figure for the Chagatai dinar of 1318–26. The silver is counted as pure.'
	},
	'yule-balish': {
		group: 'fx',
		tier: 'D',
		context:
			'What a Persian historian of the time gives as the weight of the Mongols’ silver ingot. The weight of the mithqal is the gold dinar’s.'
	},
	'album-2011': {
		group: 'fx',
		tier: 'C',
		context:
			'Weight standards by ruler and year: Persia’s tūmān in 1501–1628 and 1787–1824, the akçe of the Crimean khans, the Chagatai dinar and the last caliphs’ dirham. The weights are converted to silver here, taken as pure where no fineness is given.'
	},
	'mikolajczyk-1980': {
		group: 'fx',
		tier: 'C',
		context:
			'The silver in each coin by the mint ordinances of 1604–1627, and the talar’s price in złoty from 1627. After 1663 prices were counted in copper money, which the app follows; the same talar in silver money is the other end of the range.'
	},
	'francisco-olmos-2003': {
		group: 'fx',
		tier: 'C',
		context:
			'How much silver the billon pennies that made a maravedí held, at each change of the coinage from 1252 to 1302.'
	},
	'desimoni-1887': {
		group: 'fx',
		tier: 'C',
		context:
			'The fine silver in Genoa’s soldo of account in 1139, 1172, 1201, 1220 and 1241, worked out from contracts of the time. Each is held until the next.'
	},
	'gianazza-2013': {
		group: 'fx',
		tier: 'D',
		context:
			'Silver found in the 19th century in pennies of Conrad II, Henry IV and Frederick I. Few coins were tested, and which ruler struck some of them is debated.'
	},
	'mulazzani-1888': {
		group: 'fx',
		tier: 'D',
		context:
			'Milan struck Charlemagne’s penny, so its lira is counted as 240 of the Franks’ pennies.'
	},
	'botet-1908': {
		group: 'fx',
		tier: 'C',
		context:
			'The weight and fineness of each issue of pennies from 1174, and before that the sous given for a gold mancus in deeds of 1000–1173. Each standard is held until the next.'
	},
	'campaner-1879': {
		group: 'fx',
		tier: 'C',
		context:
			'The laws of 1300, 1379 and 1422 on the silver real’s weight, fineness and value in pennies, turned into silver to the lliura at Barcelona’s mark.'
	},
	'schrotter-1910': {
		group: 'fx',
		tier: 'C',
		context:
			'How many thalers were struck from a mark of silver in each part of the war. An edict of 1763 settled old debts by the same periods.'
	},
	'ibanez-navarra-2': {
		group: 'fx',
		tier: 'D',
		context:
			'Pamplona’s accounts of 1244 put old and new sanchetes in deniers tournois, whose silver is known from 1258.'
	},
	'wiki-zurich-thaler': {
		group: 'fx',
		tier: 'D',
		context:
			'The gulden as a twenty-second of a Cologne mark in the 18th century, and the thaler’s weight and value in schillings in the 16th.'
	},
	'sillokwiki-sangpyeong': {
		group: 'fx',
		tier: 'D',
		context:
			'How many copper mun were given for a nyang of silver in the coin’s first three years. Its value fell fast.'
	},
	'wiki-tibet-money': {
		group: 'fx',
		tier: 'E',
		context:
			'The weight of the Nepalese coins that Tibet used and copied in the 18th century. Their silver was mixed and no assay is given, so the value is the middle of a wide range.'
	},
	'acoriano-oriental-2023': {
		group: 'fx',
		tier: 'D',
		context:
			'A newspaper’s account of a book on the money of the Azores: one silver coin passed for 240 réis on the mainland and 300 in the islands. That ratio is used from 1750, when the records begin, to 1792.'
	},
	'almeida-1954': {
		group: 'fx',
		tier: 'C',
		context:
			'A Jesuit who was in Ethiopia from 1624 to 1633 gives the price of a salt bar by region: 80 to 100 to the pataca near the mines, 25 or 30 round Lake Tana, 6 to 10 in the far south-west. Values between his and the next traveller’s are read in between.'
	},
	'leyten-2004': {
		group: 'fx',
		tier: 'C',
		context:
			'A study of surviving coins. It finds that they weighed about 0.6 g for four centuries, at 19 carats in Pasai until 1475 and 15 after, and 17 in Aceh. Single coins vary.'
	},
	'moreland-1923': {
		group: 'fx',
		tier: 'C',
		context:
			'An economic historian’s summary of the English company’s records. The old pagodas of Vijayanagara passed for a quarter more than new ones with the same gold.'
	},
	'ganesh-2009': {
		group: 'fx',
		tier: 'D',
		context:
			'A study of the coins and inscriptions. It gives the varaha’s weight from the kingdom’s founding, and no fineness, which is taken from later coins.'
	},
	'luschin-1876': {
		group: 'fx',
		tier: 'C',
		context:
			'A study of the Vienna pfennig from documents. It gives a steward’s exchange of 1203 and the pfennigs to a Prague groschen from 1302. Years between are read in between. In 1130–1299 it also stands for the German pfennig, as the middle of those known.'
	},
	'homan-1916': {
		group: 'fx',
		tier: 'C',
		context:
			'A history of Hungary’s coinage that weighed thousands of pennies and assayed a sample of each type. Its silver contents are the intended ones, a little above what worn coins hold. Kings struck several types, and few can be dated to a year.'
	},

	'wiki-poniatowski-coins': {
		group: 'fx',
		tier: 'C',
		context:
			'The last king of Poland’s coins, with the dates on which the złoty was made lighter: 83½ to the Cologne mark of fine silver from March 1787, and 84½ from June 1794.'
	},
	'sylhet-records': {
		group: 'fx',
		tier: 'C',
		context:
			'Bengal’s cowries in 1783–1785, from the letters of the East India Company’s collector at Sylhet. The Company took the district’s taxes in shells and sold them at Dacca for rupees.'
	},
	'colebrooke-1817': {
		group: 'fx',
		tier: 'E',
		context:
			'Bengal’s cowries in 850–1298, by the reckoning of an Indian textbook of 1150: 1,280 shells to a silver dramma, or purāṇa. It is a rule for accounts, not a market rate, and the coin’s silver is assumed.'
	},
	'crusafont-2013': {
		group: 'fx',
		tier: 'E',
		context:
			'Barcelona’s penny in 878–999: 1.2 g of silver, as under the last Franks to rule there, until the count’s new and much lighter penny of about 1000.'
	},
	'huffman-1995': {
		group: 'fx',
		tier: 'E',
		context:
			'The pfennig of Cologne in the 12th and 13th centuries, 1.4 g at 92% silver by Spufford, quoted here. It stands for the German pfennig in 1101–1129 and for Frankfurt’s in 1160–1249, which was struck after it. Most mints’ coins held less.'
	},
	'diepenbach-1940': {
		group: 'fx',
		tier: 'E',
		context:
			'That the pfennigs of Mainz, Frankfurt and the Wetterau had sunk to half their value in the later 13th century, while Cologne’s kept its own.'
	},
	'nordic-law-lexicon-2020': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1117–1200, when many coins were much lighter.',
		context:
			'Norway’s counted marks to a weighed mark of silver: two in the 12th century and three in the 13th. They give the penny’s silver in 1117–1274.'
	},
	'uio-magnus-penny': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of Norway’s penny after Magnus Bareleg’s reform (1093–1103), when it became nearly pure silver.'
	},
	'zamanillo-1988': {
		group: 'fx',
		tier: 'D',
		tierNote: 'E for 1194–1233, since the coins later passed for much less than their silver.',
		context:
			'Navarre’s penny in 1134–1233, by the weight of each king’s coins. That they were a third silver comes from other works.'
	},
	'carrasco-2011': {
		group: 'fx',
		tier: 'C',
		context:
			'Navarre’s penny in 1264: its fineness and its number to the mark, from the kingdom’s first surviving accounts.'
	},
	'herlihy-1954': {
		group: 'fx',
		tier: 'E',
		context:
			'The Pisan lira in 1151–1201: when Pisa’s money is first named, and how it lost half its silver after 1164. The weight of silver is derived.'
	},
	'herlihy-1958': {
		group: 'fx',
		tier: 'D',
		context:
			'The Pisan lira in 1202–1251. The book says the penny kept its value until about 1250, and the value itself is Malanima’s from 1252.'
	},
	'alvares-1881': {
		group: 'fx',
		tier: 'E',
		context:
			'A chaplain with Portugal’s embassy to Ethiopia wrote that six or seven bars of salt were worth a drachm of gold at court, and 120 or 130 where the salt was dug. A bar’s price depended on the distance, so the value for Gondar’s region is an estimate from his rate near the mines.'
	},
	'leo-africanus-1896': {
		group: 'fx',
		tier: 'E',
		context:
			'A traveller from Fez who saw Timbuktu about 1510 wrote that 400 shells were worth a ducat there, and that its gold pieces had no stamp. That is three times the older rate and is doubted, so it serves as the high end.'
	},
	'poncet-1709': {
		group: 'fx',
		tier: 'C',
		context:
			'A French physician who treated the emperor of Ethiopia at Gondar wrote that ten bars of salt were worth three French livres.'
	},

	'mangi-yoram-1808': {
		group: 'fx',
		tier: 'C',
		context:
			'A handbook of government made for the king of Korea. It shows what the treasury counted a tael of silver at: 2 yang of coin in 1752, 2.6 in 1769, and about 2.7 to 3.8 in three embassies’ accounts, whose years are read as 1776, 1777 and 1784. These are official rates, not market prices.'
	},

	'hafsid-dinar': {
		group: 'fx',
		tier: 'D',
		context:
			'The weights of two gold coins, of 1229–49 and 1435–88, counted as pure. Years between have no value.'
	},
	'umk-norway': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of Harald Hardrada’s penny, and its silver at the start and the end of his reign. The last is carried to 1092.'
	},
	'otto-adelheid': {
		group: 'fx',
		tier: 'D',
		context:
			'The weight of the commonest Saxon pfennig of about 983–1050, counted as pure silver. Every mint of the Empire had its own.'
	},
	'nusantara-massa': {
		group: 'fx',
		tier: 'D',
		context:
			'The unit of weight that Java’s silver coins began at, in the ninth century only: later ones held less silver, by an unknown amount.'
	},
	'khalili-ilkhanid': {
		group: 'fx',
		tier: 'D',
		context:
			'The Ilkhanid dinar, a unit of account of six dirhams, by the coins: medians worked out for this app from one collection’s catalogue, at the fineness one Florentine merchant gives for Tabriz about 1340, applied to every period.'
	},
	'peng-1994-sichuan': {
		group: 'fx',
		tier: 'D',
		context:
			'Sichuan’s own notes, backed by its iron coins, in copper cash: one law case of 1147, and a rate on the north-western border about 1210 whose year is inferred (E). No other year has a figure in copper.'
	},
	'radic-2016': {
		group: 'fx',
		tier: 'C',
		context:
			'The Serbian dinar’s weight and fineness in 1276–1459. Those to 1388 are quoted from Ivanišević’s catalogue of 2001 and older assays. From 1389 they are the thesis’s own average weights by type and its analyses of thirty coins.'
	},
	'vigne-1840': {
		group: 'fx',
		tier: 'C',
		context:
			'The ruler of Kabul’s revenue in rupees and in pounds, by an English traveller of 1836, who put the Kabul rupee at about two-thirds of the Indian.'
	},
	'bellew-1862': {
		group: 'fx',
		tier: 'C',
		context:
			'A soldier’s monthly pay in Kabul rupees and in shillings, by the British mission’s surgeon.'
	},
	'abdur-rahman-1900': {
		group: 'fx',
		tier: 'C',
		context:
			'An editor’s note that the Kabul rupee was worth twelve pence and the Indian sixteen, about 1898.'
	}
};

/**
 * Authority of the sources cited for currency changes, by kind: laws, central-bank and ISO
 * notices are official (A, the default); encyclopedias and reference books are secondary.
 * Each change keeps its own level (a C change is usually C because several ratios applied,
 * not because the source is weak).
 */
export const LINEAGE_SOURCE_TIER: Partial<Record<SourceId, Tier>> = {
	wikipedia: 'B',
	cbn: 'A',
	'loc-nicaragua': 'B'
};
