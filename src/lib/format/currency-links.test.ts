import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CurrencyIndex } from '#lib/data/catalog.js';
import type { Catalog } from '#lib/domain/types.js';
import { CurrencyNames } from './currency-links.js';

const catalog = JSON.parse(readFileSync('static/data/core/catalog.json', 'utf8')) as Catalog;
const { lineage } = JSON.parse(readFileSync('static/data/core/history.json', 'utf8')) as {
	lineage: { from: string; to: string }[];
};
const names = new CurrencyNames(new CurrencyIndex(catalog.currencies), () => lineage);
const found = (text: string, ...rest: [near?: string[], except?: string]) =>
	names
		.split(text, ...rest)
		.filter((p) => p.id)
		.map((p) => `${p.text}=${p.id}`);

describe('currencies named in text', () => {
	it('finds codes, earlier ones too', () => {
		expect(found('1 GHS = 10,000 GHC, cross rate via USD.')).toEqual([
			'GHS=GHS',
			'GHC=GHC',
			'USD=USD'
		]);
	});

	it('takes a unit after a place’s name as that place’s currency', () => {
		expect(found('Portugal’s escudo of 1911 was 1,000 réis')).toEqual(['escudo=PTE']);
		expect(found('Venice’s ducat copied Florence’s florin')).toEqual([
			'ducat=X-XVD',
			'florin=X-XFF'
		]);
		// By the sentence's years, and a place's own before one it shared.
		expect(found('Trinidad’s dollar of 1798–1814')).toEqual(['dollar=X-TTS']);
		expect(found('Rwanda’s own franc had come on 24 April', ['X-XRU', 'BIF'])).toEqual([
			'franc=RWF'
		]);
		// Not sterling, nor a unit that belongs to something else.
		expect(found('Ireland’s pound had been at par since about 1210')).toEqual([]);
		expect(found('the Federal Reserve Bank of China’s yuan')).toEqual([]);
		expect(found('Argentina’s peso fuerte')).not.toContain('peso=ARS');
	});

	it('takes “the old” and “the new” by the changeover the lineage records', () => {
		expect(found('replaced the hyperinflated old shekel at 1000:1', [], 'ILS')).toEqual([
			'shekel=ILR'
		]);
		expect(found('on 1 January 1995, 10,000 old złoty became one new złoty', [], 'X-PLL')).toEqual([
			'złoty=PLZ',
			'złoty=PLN'
		]);
		expect(found('replacing the old peso in 1960', [], 'CLE')).toEqual(['peso=X-CLS']);
		// One page covers both sides: plain, not the Wallachian leu.
		expect(found('worth 20,000 old lei', [], 'X-ROE')).toEqual([]);
		expect(found('5,000 old manats to 1 new manat', [], 'TMT')).toEqual([]);
	});

	it('takes “the first” and “the second” by their dates', () => {
		expect(found('later replaced by the second Bolivian boliviano.', [], 'BOL')).toEqual([
			'Bolivian boliviano=BOB'
		]);
		expect(found('It replaced the second cruzeiro in 1986', [], 'BRC')).toEqual(['cruzeiro=BRB']);
		expect(found('In 1950, the third złoty (PLZ) was introduced', [], 'X-PLB')).toEqual([
			'złoty=PLZ',
			'PLZ=PLZ'
		]);
		expect(found('Unlike the first kwanza, this currency', [], 'AOA')).toEqual(['kwanza=AOK']);
		expect(found('because the first Saudi riyal had the same specifications', [], 'SAR')).toEqual([
			'Saudi riyal=X-SAN'
		]);
		// Coins, and states that struck side by side, have no first or second here.
		expect(found('the first lei were struck in 1870', [], 'X-ROE')).toEqual([]);
		expect(found('in 1534 coined the first lira', [], 'X-XFL')).toEqual([]);
	});

	it('takes the one the page’s currency is known to have replaced', () => {
		// Réunion's franc also ended about then, and Colombia's paper peso in 1905.
		expect(found('which in turn replaced the CFA franc at 5 francs', [], 'MRO')).toEqual([
			'CFA franc=XOF'
		]);
		expect(found('introduced on 1 March 1960 to replace the CFA franc', [], 'X-GNR')).toEqual([
			'CFA franc=XOF'
		]);
		expect(found('The balboa replaced the Colombian peso in 1904', [], 'PAB')).toEqual([
			'Colombian peso=COP'
		]);
		// Not where its years are far from the sentence's: Muscovy's ruble in 1991.
		expect(
			found('in 1991, the Soviet ruble was replaced with the Russian ruble', [], 'X-RUE')
		).not.toContain('Russian ruble=X-RUM');
	});

	it('opens an ISO code’s own currency, not an old one shown with the same letters', () => {
		expect(found('1 USD = 1,300 KRW')).toEqual(['USD=USD', 'KRW=KRW']);
		expect(found('Its ISO 4217 code was PEI', [], 'PEI')).toEqual([]);
		// But the old one where the text is about it: the Cape rix-dollar.
		expect(found('1 GBP = 13.33 ZAR', ['GBP', 'X-ZAR'])).toEqual(['GBP=GBP', 'ZAR=X-ZAR']);
		expect(found('KAZIMIRVS PRIMUS DEI GRATIA REX')).toEqual([]);
		// Letters that stand for something else: a catalogue, "standard", a volume, a token.
		expect(found('p. 52: “BMC type vi (Reformed)”, GRADE 2 - STD WRK')).toEqual([]);
		expect(found('(Serota Coll. A 10 and MAD IV 4), and USD Coin')).toEqual([]);
		expect(found('the Maldives Monetary Authority (MMA)')).toEqual([]);
		expect(found('BBS 9 II 35. III 11-12, and Dogecoin, Litecoin, XRP')).toEqual([]);
		expect(found('1 STN = 1,000 STD')).toEqual(['STN=STN', 'STD=STD']);
	});

	it('takes the assignat a note is about', () => {
		expect(found('fixed the assignat at 3½ to the silver ruble', ['X-RUA', 'X-RUE'])).toContain(
			'assignat=X-RUA'
		);
		expect(found('the assignats of 1792')).toEqual(['assignats=X-FRA']);
	});

	it('takes the first of a name where the text says "first the …, then"', () => {
		const text =
			'Since 1905, dollars have circulated on Tobago, first the Trinidad and Tobago dollar, then the British West Indies dollar, before the Trinidad and Tobago dollar was reintroduced.';
		expect(found(text, [], 'X-TTB').filter((f) => f.startsWith('Trinidad'))).toEqual([
			'Trinidad and Tobago dollar=X-TTD',
			'Trinidad and Tobago dollar=TTD'
		]);
	});

	it('takes a unit’s bare name for the page’s neighbour in the lineage', () => {
		expect(found('It replaced the escudo at par.', [], 'AOK')).toEqual(['escudo=X-AOE']);
		expect(found('In 1960 the peso was replaced by the escudo.', [], 'X-CLS')).toEqual([
			'escudo=CLE'
		]);
		// Not where another currency did the replacing, or the page's own was replaced.
		expect(found('The euro replaced the lev.', [], 'BGN')).not.toContain('lev=BGL');
		expect(found('replacing the pound with the dollar', [], 'X-NZP')).toEqual([]);
		// Nor a part of a longer name.
		expect(found('It also replaced the peso fuerte at par', [], 'ARM')).toEqual([
			'peso fuerte=X-ARF'
		]);
		// Any full-weight silver peso, outside Argentina's pages.
		expect(found('la suma de cien pesos fuertes', [], 'X-DOR')).toEqual([]);
	});

	it('takes names of the unit first', () => {
		expect(found('replaced by the cruzeiro real', [], 'BRE')).toEqual(['cruzeiro real=BRR']);
		expect(found('replacing the old Spanish colonial real', [], 'MXN')).toEqual([
			'Spanish colonial real=X-XSD'
		]);
		expect(found('The peso moneda nacional was replaced', [], 'UYP')).toEqual([
			'peso moneda nacional=X-UYN'
		]);
	});

	it('takes a shared name as other sources settle it for a page', () => {
		expect(found('In 1945 the islands adopted a franc tied to the CFA franc', [], 'X-PMF')).toEqual(
			['CFA franc=XAF']
		);
		const yuan =
			'the Japanese yen and the Chinese yuan, were initially based on the Spanish dollar';
		expect(found(yuan, [], 'X-XSD')).toContain('Chinese yuan=X-CNU');
	});

	it('takes the kuruş for the Ottoman lira’s hundredth from 1844', () => {
		expect(found('the same weight as the Ottoman 20 kuruş coin', [], 'X-SAH')).toEqual([
			'kuruş=X-OTL'
		]);
		expect(found('at a rate of 6 phoenixes = 1 kuruş', [], 'X-GRP')).toEqual(['kuruş=X-OTK']);
		// The page's own money.
		for (const page of ['TRY', 'X-OTL'])
			expect(found('One lira is divided into 100 kuruş.', [], page)).toEqual([]);
	});

	it('leaves a unit’s bare name in a passage about much earlier years', () => {
		expect(found('In 1380 there were new coins. There were gold dobra, worth 6 libras.')).toEqual(
			[]
		);
		expect(found('It was coined in 1892. It was worth 5 yang or 1 hwan.', [], 'X-KRJ')).toEqual([]);
		expect(found('fixed at 1 silver ruble = 3½ assignat rubles in 1839')).toContain(
			'assignat rubles=X-RUA'
		);
	});

	it('finds names, whatever their case, accents or number', () => {
		expect(found('pegged to the U.S. dollar, then to Swiss francs')).toEqual([
			'U.S. dollar=USD',
			'Swiss francs=CHF'
		]);
		expect(found('in 2000 the pound sterling, the Polish złoty and forints')).toEqual([
			'pound sterling=GBP',
			'Polish złoty=PLN',
			'forints=HUF'
		]);
	});

	it('takes the whole name, years included', () => {
		expect(found('converted from Brazilian Cruzeiro (1990–1993) at')).toEqual([
			'Brazilian Cruzeiro (1990–1993)=BRE'
		]);
		expect(found('the New Zealand dollar')).toEqual(['New Zealand dollar=NZD']);
	});

	it('takes an earlier code’s name as its currency’s, and leaves a possessive out', () => {
		expect(found('for Indonesian rupiah (1946–1965) yet')).toEqual([
			'Indonesian rupiah (1946–1965)=IDR'
		]);
		expect(found('the Deutsche Mark’s rate')).toEqual(['Deutsche Mark=DEM']);
	});

	it('leaves names that several currencies share', () => {
		for (const text of [
			'the dollar, the franc and the pound',
			'Fr, kr and $',
			'the Argentine peso',
			'the Brazilian cruzeiro',
			'the Yugoslav dinar',
			'they won real gold in Sucre'
		])
			expect(found(text), text).toEqual([]);
	});

	it('settles a shared name by what the text is about', () => {
		expect(found('Argentine Peso wasn’t in use', ['ARS', 'USD'])).toEqual(['Argentine Peso=ARS']);
		expect(found('the Brazilian cruzeiro', ['BRE', 'BRZ'])).toEqual([]);
	});

	it('settles a name several currencies carried by the years in its sentence or page', () => {
		expect(found('the Serbian dinar was replaced in 1920 by the Yugoslav dinar')).toEqual([
			'Serbian dinar=X-RSN',
			'Yugoslav dinar=X-YUA'
		]);
		expect(found('a Mexican peso in 1894')).toEqual(['Mexican peso=MXP']);
		expect(found('the Mexican peso today')).toEqual(['Mexican peso=MXN']);
		// A book of 1809: a Spanish dollar struck at Mexico City, as Mexico had no money of its own yet.
		expect(found('eighth-tenths of a Mexico dollar', [], 'X-MAM')).toEqual(['Mexico dollar=X-XSD']);
		expect(found('fixed at 100 peso moneda corriente', [], 'X-COB')).toEqual([]);
		// Hammurabi's wages in grain: not the Gulf rupee's code.
		expect(found('he shall give him six GUR of corn per year', [], 'X-XBL')).toEqual([]);
		expect(found('une peseta et quelques floûs', [], 'X-MAM')).toContain('floûs=X-MAF');
		expect(found('silver rupees circulated with copper fulus or falus', [], 'X-AFR')).toEqual([]);
		expect(found('Since 1860, Parma has used the Italian lira', [], 'X-ITA')).toEqual([
			'Italian lira=ITL'
		]);
		expect(found('payable in Mexican dollars in 1880')).toEqual(['Mexican dollars=MXP']);
		expect(found('Russian rubles circulated', [], 'X-EEM')).toEqual(['Russian rubles=X-RUE']);
		expect(found('The Mexican peso is the currency of Mexico', [], 'MXP')).toEqual([
			'Mexican peso=MXN'
		]);
		expect(found('worth 2 papiermarks and 1.5 imperial rubles in 1919')).toEqual([
			'papiermarks=X-DEP',
			'imperial rubles=X-RUE'
		]);
	});

	it('takes the nearest year where the sentence has none, and an ordinal by the years', () => {
		expect(
			found('independence in 1991. At the time, the country used the Yugoslav dinar.')
		).toEqual(['Yugoslav dinar=YUN']);
		expect(
			found(
				'It replaced the first Sudanese pound and was replaced by the second Sudanese pound.',
				[],
				'SDD'
			)
		).toEqual(['Sudanese pound=SDP', 'Sudanese pound=SDG']);
		expect(found('600 millions of Assignats and 1200 millions besides')).toEqual([
			'Assignats=X-FRA'
		]);
	});

	it('reads which one a change ended or began, and a year beside a colon', () => {
		// The gold mark ended in 1914, as the papiermark began.
		expect(found('In 1914 the pound sterling replaced the German mark in Samoa.')).toEqual([
			'pound sterling=GBP',
			'German mark=X-DEG'
		]);
		// Without a year, by the page's own: the syli of 1972–1985 replaced the franc of 1959–1972.
		expect(found('The syli replaced the Guinean franc at 1 syli = 10 francs.', [], 'GNS')).toEqual([
			'Guinean franc=X-GNR'
		]);
		// A year before a colon is read; on the peso ley's page its own name stays its own.
		expect(found('1 June 1984: the Argentine peso')).toEqual(['Argentine peso=ARP']);
		expect(found('1 June 1983: from the peso ley to the Argentine peso', [], 'ARL')).toEqual([]);
		expect(found('In 2003 the Serbian dinar replaced the Yugoslav dinar.', [], 'CSD')).toEqual([
			'Yugoslav dinar=YUM'
		]);
	});

	it('reads a version’s year, "current", "until" and "since", and leaves founding years out', () => {
		expect(
			found('It replaced the 1990 (Convertible) version of Yugoslav dinar at parity.')
		).toEqual(['Yugoslav dinar=YUN']);
		expect(found('The cruzeiro real was replaced with the current Brazilian real.')).toEqual([
			'cruzeiro real=BRR',
			'Brazilian real=BRL'
		]);
		expect(found('The system used until 1813 was the Danish rigsdaler.')).toEqual([
			'Danish rigsdaler=X-DKC'
		]);
		// Out of use since 2009, not the dollar of 2019.
		expect(found('In June 2015 the bank began to demonetise the Zimbabwean dollar.')).toEqual([
			'Zimbabwean dollar=X-ZWF'
		]);
		// The kip of today's page, in use since 1953; not the royal kip of 1955.
		expect(found('The kip is the currency of Laos since 1953.', [], 'LAK')).toEqual([]);
		// Not the złoty of before 1842, though the mint was founded in 1766.
		expect(
			found(
				'The mint of złoty coins is Mennica Polska, founded in Warsaw on 10 February 1766.',
				[],
				'PLN'
			)
		).toEqual([]);
	});

	it('takes a word explained in brackets as the page’s, and its own name in other years as another’s', () => {
		expect(found('or zloty (Polish: złoty reński; Czech: zlatý)', [], 'X-AHG')).toEqual([]);
		expect(
			found('On 1 January 1995, 10,000 old złoty (PLZ) became one new złoty (PLN).', [], 'X-PLO')
		).toEqual(['złoty=PLN', 'PLZ=PLZ', 'złoty=PLN', 'PLN=PLN']);
		expect(
			found(
				'The Reichsmark took the rate previously used by the German mark, 4.20 to the dollar.',
				[],
				'X-DER'
			)
		).toEqual([]);
		// The one its page's country used, and the nearest in time a few years off.
		expect(found('In 1997 Guinea-Bissau adopted the CFA franc.', [], 'GWP')).toEqual([
			'CFA franc=XOF'
		]);
		expect(found('Madagascar left the CFA franc zone in 1972.', [], 'MGF')).toEqual([
			'CFA franc=X-MGC'
		]);
		expect(
			found('In 1803 the Tuscan lira was equivalent to 0.84 French francs, 0.84 Italian lira.')
		).toEqual(['Tuscan lira=X-XFL', 'French francs=FRF', 'Italian lira=X-ITK']);
		expect(found('paper bills and a few Lyon dollars')).toEqual(['Lyon dollars=X-NLL']);
		// A list that shares the last one's noun.
		expect(found('Spanish, Mexican, and Colombian silver dollars continued to circulate')).toEqual([
			'Spanish=X-XSD',
			'Mexican=MXP',
			'Colombian silver dollars=COP'
		]);
		expect(
			found('the New Hebrides used the French franc and the British and Australian pounds')
		).toEqual(['French franc=FRF', 'British=GBP', 'Australian pounds=X-AUP']);
		expect(found('the ducat also replaced the Napoleonic lira')).toEqual(['Napoleonic lira=X-ITQ']);
		expect(found('the Dutch East Indies (as the Japanese gulden/roepiah)')).toEqual([
			'Japanese gulden=X-IDJ'
		]);
		// "Silver" inside a name.
		expect(found('the late Qing dynasty, to refer to Mexican silver dollars')).toEqual([
			'Mexican silver dollars=MXP'
		]);
		expect(found('in 1839 the relationship was fixed at 1 silver ruble = 3½ paper ones')).toEqual([
			'silver ruble=X-RUE'
		]);
		// A word of its own name settles it: the German gold mark's parity of 4.20 to the dollar.
		expect(
			found(
				'The Reichsmark was put on the gold standard at the rate previously used by the German mark.',
				[],
				'X-DER'
			)
		).toEqual(['German mark=X-DEG']);
	});

	it('settles the Italian lire, an ended currency, a present tense and a name used earlier', () => {
		expect(found('Venice until 1848, when it was replaced by the Italian lira.')).toEqual([
			'Italian lira=X-ITE'
		]);
		expect(found('replaced in 1859 by a provisional currency, the Italian lira')).toEqual([
			'Italian lira=X-ITT'
		]);
		expect(found('The Sardinian lira was replaced at par by the Italian lira in 1861.')).toEqual([
			'Sardinian lira=X-ITS',
			'Italian lira=ITL'
		]);
		// The dinar of 1990–1992 ended in 1992; that of 1992–1993 did not.
		expect(found('On 30 April 1992, the Yugoslav dinar ceased to be legal tender.')).toEqual([
			'Yugoslav dinar=YUN'
		]);
		expect(found('replaced by the 1944 issue of the Yugoslav dinar')).toEqual([
			'Yugoslav dinar=X-YUF'
		]);
		// "Yen", with no year, on the page of the ryō it followed.
		expect(
			found('It was eventually replaced with a system based on the yen.', [], 'X-JPR')
		).toEqual(['yen=JPY']);
		expect(
			found(
				'The yuan is the base unit of many currencies, such as the renminbi in China.',
				[],
				'X-CNU'
			)
		).toEqual(['renminbi=CNY']);
		expect(
			found(
				'Tuscany adopted the franc and its satellite Italian lira in 1808. Then the new Italian lira.'
			)
		).toEqual(['Italian lira=X-ITK', 'Italian lira=X-ITK']);
	});

	it('takes a unit its page’s own currency carried as that currency', () => {
		expect(found('the kuna was introduced', [], 'X-HRN')).toEqual([]);
		expect(found('the kroon was pegged', [], 'X-EER')).toEqual([]);
		expect(found('the kuna was introduced in 1994')).toEqual(['kuna=HRK']);
	});

	it('leaves a name the sentence’s years rule out', () => {
		expect(found('the Korean won in 1962')).toEqual([]);
		expect(found('replaced in 1806 by the Italian lira')).toEqual(['Italian lira=X-ITK']);
		expect(found('replaced in 1720 by the Italian lira')).toEqual([]);
		expect(found('replaced in 1861 by the Italian lira')).toEqual(['Italian lira=ITL']);
		expect(found('like the (post-1953) Japanese yen and the Tajikistani ruble')).toEqual([
			'Japanese yen=JPY',
			'Tajikistani ruble=TJR'
		]);
		expect(found('1000 réis = 1 Cape Verdean escudo')).toEqual(['Cape Verdean escudo=CVE']);
	});

	it('doesn’t take articles on a coin in general, or on wages', () => {
		for (const text of [
			'a thaler',
			'the dirham',
			'the shekel',
			'a pfennig',
			'a gold dinar',
			'wages'
		])
			expect(found(text), text).toEqual([]);
	});

	it('reads plurals not made with -s', () => {
		expect(found('six Italian lire in 1900, ten Danish kroner and two Roman denarii')).toEqual([
			'Italian lire=ITL',
			'Danish kroner=DKK',
			'Roman denarii=X-XRD'
		]);
	});

	it('reads "and" for "&", and "rouble" for "ruble"', () => {
		expect(found('the Trinidad and Tobago dollar in 2000')).toEqual([
			'Trinidad and Tobago dollar=TTD'
		]);
		expect(found('the Belarusian rouble in 2020')).toEqual(['Belarusian rouble=BYN']);
	});

	it('doesn’t take parts of other terms', () => {
		for (const text of [
			'EUR-Lex',
			'PA.NUS.FCRF',
			'ert_bil_eur_a',
			'at 3 PM',
			'RM 5',
			'to try all',
			'the BSP',
			'the Syro-Lebanese pound',
			'Indo-Sasanian coinage'
		])
			expect(found(text), text).toEqual([]);
	});

	it('knows the siglos by its plural, and not Spanish centuries', () => {
		expect(found('the minting of Darics and Sigloi', [], 'X-XLY')).toEqual([
			'Darics=X-XPD',
			'Sigloi=X-XPS'
		]);
		expect(found('1 Daric = 20 Siglos', [], 'X-XPD')).toEqual(['Siglos=X-XPS']);
		expect(found('En los siglos XVII y XVIII', [], 'X-CLT')).toEqual([]);
	});

	it('reads a name cut short before a coinage it shares, and nowhere else', () => {
		const text =
			'Design-wise, Parthian coinage was based on Seleucid and Achaemenid satrapal coinage.';
		// The governors' coins at Tarsus (R-182), not the Great King's siglos.
		expect(found(text, [], 'X-XPA')).toEqual([
			'Seleucid=X-XSE',
			'Achaemenid satrapal coinage=X-XCI'
		]);
		for (const other of [
			'The Parthians gradually challenged Seleucid rule over Iran',
			'the Seleucid and Parthian empires',
			'Seleucid and Parthian kings. Their coinage',
			'Seleucid, Parthian and Bactrian kings struck coinage',
			'Roman and Byzantine coinage'
		])
			expect(found(other, [], 'X-XPA'), other).toEqual([]);
		expect(found('based on the 0.5 Lydian Siglos of 10.73-10.92 grams', [], 'X-XPS')).toEqual([
			'Lydian Siglos=X-XLS'
		]);
	});

	it('opens the coin a weight standard is named for, also where its word is left out', () => {
		const head =
			'The coins are of silver and bronze, the former struck at first on the Attic standard, which was afterwards reduced, or, it may be, superseded by the Phoenician. The chief denomination is the drachm.';
		expect(found(head, [], 'X-XPA')).toEqual(['Attic standard=X-XAR', 'Phoenician=X-EGD']);
		expect(found('minted on the Attic weight standard', [], 'X-AFB')).toEqual([
			'Attic weight standard=X-XAR'
		]);
		for (const other of [
			'The city was taken from the Phoenician.',
			'superseded by the Phoenician traders, whose standard of living rose',
			'a high standard. It passed to the Phoenician.'
		])
			expect(found(other, [], 'X-XPA'), other).toEqual([]);
	});

	it('leaves out the currency whose own text it is, by any of its codes', () => {
		expect(found('AFA became AFN, worth one euro', [], 'AFN')).toEqual(['euro=EUR']);
	});

	it('gives the text back whole', () => {
		const text = 'In 1923, 1 US dollar (USD) = 4.2 × 10¹² Papiermarks.';
		expect(
			names
				.split(text)
				.map((p) => p.text)
				.join('')
		).toBe(text);
	});

	it('knows every currency it is told of by hand', () => {
		const index = new CurrencyIndex(catalog.currencies);
		for (const text of [
			'renminbi in 2000',
			'DM',
			'ECU',
			'RMB',
			'goldmark',
			'D-Mark',
			'Reichsmarks'
		])
			expect(found(text), text).toHaveLength(1);
		for (const c of index.all) expect(found(c.name, [c.id]), c.name).toEqual([`${c.name}=${c.id}`]);
	});
});
